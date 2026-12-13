-- Gesprächsdauer pro Termin: 50 (Sitzung), 75 oder 100 Minuten (Erstgespräch).
-- Slots liegen im 60-Minuten-Raster. Ein 75- oder 100-Minuten-Termin ragt in
-- den nächsten Slot hinein, deshalb prüfen beide Funktionen jetzt Überlappung
-- statt nur gleiche Startzeit. Bestehende Termine gelten als 50 Minuten.

alter table appointments
  add column if not exists session_minutes smallint not null default 50
  check (session_minutes in (50, 75, 100));

-- Alte Signaturen entfernen, sonst gibt es zwei Überladungen und
-- PostgREST kann den Aufruf nicht eindeutig zuordnen.
drop function if exists create_appointment(text, text, text, text, text, date, time, text, text, text);
drop function if exists free_slots(date, text);

create or replace function create_appointment(
  p_client_name     text,
  p_email           text,
  p_phone           text,
  p_service_type    text,
  p_session_format  text,
  p_date            date,
  p_time            time,
  p_notes           text,
  p_locale          text,
  p_ip_hash         text,
  p_session_minutes integer default 50
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_attempts int;
  v_id       uuid;
  v_start    timestamp := p_date + p_time;
  v_end      timestamp := p_date + p_time + make_interval(mins => p_session_minutes);
begin
  if p_session_minutes not in (50, 75, 100) then
    raise exception 'SLOT_UNAVAILABLE' using errcode = 'P0004';
  end if;

  -- 1) Rate-Limit: max. 5 Anfragen pro Stunde je IP-Hash
  insert into booking_rate_limits (ip_hash, attempts, window_start)
  values (p_ip_hash, 1, now())
  on conflict (ip_hash) do update
    set attempts     = case
                         when booking_rate_limits.window_start < now() - interval '1 hour'
                         then 1
                         else booking_rate_limits.attempts + 1
                       end,
        window_start = case
                         when booking_rate_limits.window_start < now() - interval '1 hour'
                         then now()
                         else booking_rate_limits.window_start
                       end
  returning attempts into v_attempts;

  if v_attempts > 5 then
    raise exception 'RATE_LIMIT' using errcode = 'P0001';
  end if;

  -- 2) Termin darf nicht in der Vergangenheit liegen
  if p_date < current_date then
    raise exception 'PAST_DATE' using errcode = 'P0002';
  end if;

  -- 3) Keine Sperre darf den Zeitraum berühren
  if exists (
    select 1 from blocked_slots b
    where b.blocked_date = p_date
      and (b.location is null or b.location = p_session_format)
      and (b.start_time is null or v_end   > p_date + b.start_time)
      and (b.end_time   is null or v_start < p_date + b.end_time)
  ) then
    raise exception 'SLOT_BLOCKED' using errcode = 'P0003';
  end if;

  -- 4) Beginn und Ende müssen in den Öffnungszeiten liegen
  if not exists (
    select 1 from availability a
    where a.location = p_session_format
      and a.weekday  = extract(dow from p_date)
      and p_time >= a.start_time
      and v_end  <= p_date + a.end_time
  ) then
    raise exception 'SLOT_UNAVAILABLE' using errcode = 'P0004';
  end if;

  -- 5) Kein aktiver Termin darf sich mit dem Zeitraum überschneiden
  if exists (
    select 1 from appointments ap
    where ap.requested_date = p_date
      and ap.session_format = p_session_format
      and ap.status in ('pending','confirmed')
      and v_start < ap.requested_date + ap.requested_time + make_interval(mins => ap.session_minutes)
      and ap.requested_date + ap.requested_time < v_end
  ) then
    raise exception 'SLOT_TAKEN' using errcode = 'P0005';
  end if;

  -- 6) Anlegen. Der partielle Unique-Index fängt gleichzeitige Buchungen ab.
  begin
    insert into appointments (
      client_name, email, phone, service_type, session_format,
      requested_date, requested_time, session_minutes, notes, locale, status
    ) values (
      p_client_name, p_email, p_phone, p_service_type, p_session_format,
      p_date, p_time, p_session_minutes, nullif(p_notes, ''), p_locale, 'pending'
    )
    returning id into v_id;
  exception when unique_violation then
    raise exception 'SLOT_TAKEN' using errcode = 'P0005';
  end;

  return v_id;
end;
$$;

revoke all on function create_appointment from public;
grant execute on function create_appointment to anon, authenticated;

-- Freie Startzeiten für eine gewünschte Dauer.
create or replace function free_slots(p_date date, p_location text, p_minutes integer default 50)
returns table (slot time)
language sql
security definer
set search_path = public
as $$
  with grid as (
    select g::time as slot, a.end_time
    from availability a,
         generate_series(
           (p_date + a.start_time)::timestamp,
           (p_date + a.end_time)::timestamp - (a.slot_minutes || ' minutes')::interval,
           (a.slot_minutes || ' minutes')::interval
         ) as g
    where a.location = p_location
      and a.weekday = extract(dow from p_date)
  )
  select g.slot
  from grid g
  where p_minutes in (50, 75, 100)
    -- Termin muss vor Feierabend enden
    and p_date + g.slot + make_interval(mins => p_minutes) <= p_date + g.end_time
    and not exists (
      select 1 from appointments ap
      where ap.requested_date = p_date
        and ap.session_format = p_location
        and ap.status in ('pending','confirmed')
        and p_date + g.slot < ap.requested_date + ap.requested_time + make_interval(mins => ap.session_minutes)
        and ap.requested_date + ap.requested_time < p_date + g.slot + make_interval(mins => p_minutes)
    )
    and not exists (
      select 1 from blocked_slots b
      where b.blocked_date = p_date
        and (b.location is null or b.location = p_location)
        and (b.start_time is null or p_date + g.slot + make_interval(mins => p_minutes) > p_date + b.start_time)
        and (b.end_time   is null or g.slot < b.end_time)
    )
    and (p_date > current_date or g.slot > current_time)
  order by g.slot;
$$;

revoke all on function free_slots from public;
grant execute on function free_slots to anon, authenticated;
