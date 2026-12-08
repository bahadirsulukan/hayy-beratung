-- HAYY Beratung: Terminbuchung
-- Im Supabase SQL Editor ausführen.

create extension if not exists pgcrypto;

-- ── Tabellen ────────────────────────────────────────────────────────────────

create table if not exists appointments (
  id              uuid primary key default gen_random_uuid(),
  client_name     text not null,
  email           text not null,
  phone           text not null,
  service_type    text not null,
  session_format  text not null check (session_format in ('online','dreieich','mannheim')),
  requested_date  date not null,
  requested_time  time not null,
  status          text not null default 'pending'
                    check (status in ('pending','confirmed','rejected','cancelled')),
  notes           text,
  locale          text not null default 'tr',
  created_at      timestamptz not null default now()
);

-- Doppelbuchung wird auf DB-Ebene verhindert, nicht nur im UI.
-- Pro Ort, Datum und Uhrzeit darf es nur einen aktiven Termin geben.
create unique index if not exists appointments_no_double_booking
  on appointments (session_format, requested_date, requested_time)
  where status in ('pending','confirmed');

create index if not exists appointments_date_idx
  on appointments (requested_date, status);

create table if not exists availability (
  id           uuid primary key default gen_random_uuid(),
  weekday      smallint not null check (weekday between 0 and 6), -- 0 = Sonntag
  start_time   time not null,
  end_time     time not null,
  location     text not null check (location in ('online','dreieich','mannheim')),
  slot_minutes smallint not null default 60,
  check (end_time > start_time)
);

create table if not exists blocked_slots (
  id           uuid primary key default gen_random_uuid(),
  blocked_date date not null,
  start_time   time,
  end_time     time,
  location     text check (location in ('online','dreieich','mannheim')),
  reason       text,
  created_at   timestamptz not null default now()
);

create index if not exists blocked_slots_date_idx on blocked_slots (blocked_date);

-- IP wird nur gehasht gespeichert, damit kein Personenbezug entsteht.
create table if not exists booking_rate_limits (
  ip_hash      text primary key,
  attempts     int not null default 1,
  window_start timestamptz not null default now()
);

-- ── Personal ────────────────────────────────────────────────────────────────
-- Nur wer hier eingetragen ist, darf Termine und Anfragen sehen.
-- "Eingeloggt" allein reicht bewusst NICHT: Ist in Supabase die öffentliche
-- Registrierung offen, könnte sich sonst jeder ein Konto anlegen und alle
-- Klientendaten lesen. Eintragen nur im SQL Editor (siehe Ende der Datei).

create table if not exists staff (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table staff enable row level security;

-- Jeder sieht höchstens seinen eigenen Eintrag. Schreiben nur per SQL Editor.
drop policy if exists staff_self_read on staff;
create policy staff_self_read on staff
  for select to authenticated using (user_id = auth.uid());

create or replace function is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from staff where user_id = auth.uid());
$$;

revoke all on function is_staff from public;
grant execute on function is_staff to authenticated;

-- ── RLS ─────────────────────────────────────────────────────────────────────

alter table appointments        enable row level security;
alter table availability        enable row level security;
alter table blocked_slots       enable row level security;
alter table booking_rate_limits enable row level security;

-- Anonyme Besucher dürfen Termine WEDER lesen NOCH direkt schreiben.
-- Das Anlegen läuft ausschließlich über die security-definer Funktion unten.
-- Bewusst keine select/insert/update/delete Policy für anon auf appointments.

-- Freie Zeiten und Sperrungen müssen lesbar sein, um Slots anzuzeigen.
drop policy if exists availability_read on availability;
create policy availability_read on availability
  for select to anon, authenticated using (true);

drop policy if exists blocked_slots_read on blocked_slots;
create policy blocked_slots_read on blocked_slots
  for select to anon, authenticated using (true);

-- Nur eingetragenes Personal (Tabelle staff) sieht und verwaltet Termine.
drop policy if exists appointments_staff_all on appointments;
create policy appointments_staff_all on appointments
  for all to authenticated using ((select is_staff())) with check ((select is_staff()));

drop policy if exists availability_staff_write on availability;
create policy availability_staff_write on availability
  for all to authenticated using ((select is_staff())) with check ((select is_staff()));

drop policy if exists blocked_slots_staff_write on blocked_slots;
create policy blocked_slots_staff_write on blocked_slots
  for all to authenticated using ((select is_staff())) with check ((select is_staff()));

-- ── Buchungsfunktion ────────────────────────────────────────────────────────
-- security definer: prüft Rate-Limit, Sperrzeiten und Verfügbarkeit und legt
-- den Termin an. Anonyme Clients bekommen nur EXECUTE, keinen Tabellenzugriff.

create or replace function create_appointment(
  p_client_name    text,
  p_email          text,
  p_phone          text,
  p_service_type   text,
  p_session_format text,
  p_date           date,
  p_time           time,
  p_notes          text,
  p_locale         text,
  p_ip_hash        text
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_attempts int;
  v_id       uuid;
begin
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

  -- 3) Slot darf nicht gesperrt sein
  if exists (
    select 1 from blocked_slots b
    where b.blocked_date = p_date
      and (b.location is null or b.location = p_session_format)
      and (b.start_time is null or p_time >= b.start_time)
      and (b.end_time   is null or p_time <  b.end_time)
  ) then
    raise exception 'SLOT_BLOCKED' using errcode = 'P0003';
  end if;

  -- 4) Slot muss in den Öffnungszeiten liegen
  if not exists (
    select 1 from availability a
    where a.location = p_session_format
      and a.weekday  = extract(dow from p_date)
      and p_time >= a.start_time
      and p_time <  a.end_time
  ) then
    raise exception 'SLOT_UNAVAILABLE' using errcode = 'P0004';
  end if;

  -- 5) Anlegen. Der partielle Unique-Index fängt Doppelbuchungen ab.
  begin
    insert into appointments (
      client_name, email, phone, service_type, session_format,
      requested_date, requested_time, notes, locale, status
    ) values (
      p_client_name, p_email, p_phone, p_service_type, p_session_format,
      p_date, p_time, nullif(p_notes, ''), p_locale, 'pending'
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

-- Freie Slots eines Tages, ohne dass anon die Termine selbst lesen kann.
create or replace function free_slots(p_date date, p_location text)
returns table (slot time)
language sql
security definer
set search_path = public
as $$
  with grid as (
    select generate_series(
             (p_date + a.start_time)::timestamp,
             (p_date + a.end_time)::timestamp - (a.slot_minutes || ' minutes')::interval,
             (a.slot_minutes || ' minutes')::interval
           )::time as slot
    from availability a
    where a.location = p_location
      and a.weekday = extract(dow from p_date)
  )
  select g.slot
  from grid g
  where not exists (
      select 1 from appointments ap
      where ap.requested_date = p_date
        and ap.session_format = p_location
        and ap.requested_time = g.slot
        and ap.status in ('pending','confirmed')
    )
    and not exists (
      select 1 from blocked_slots b
      where b.blocked_date = p_date
        and (b.location is null or b.location = p_location)
        and (b.start_time is null or g.slot >= b.start_time)
        and (b.end_time   is null or g.slot <  b.end_time)
    )
    and (p_date > current_date or g.slot > current_time)
  order by g.slot;
$$;

revoke all on function free_slots from public;
grant execute on function free_slots to anon, authenticated;

-- ── Anfragen ────────────────────────────────────────────────────────────────
-- Drei Formulare in einer Tabelle, damit der Admin-Bereich eine Liste hat:
--   availability = Wunschtermin außerhalb des Kalenders (auch sonntags)
--   seminar      = Seminaranfrage einer Einrichtung
--   contact      = allgemeine Nachricht über das Kontaktformular

create table if not exists requests (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null check (kind in ('availability','seminar','contact')),
  name         text not null,
  email        text not null,
  phone        text,
  organization text,
  participants text,
  message      text not null,
  status       text not null default 'new' check (status in ('new','done','archived')),
  locale       text not null default 'tr',
  created_at   timestamptz not null default now()
);

create index if not exists requests_status_idx on requests (status, created_at desc);

alter table requests enable row level security;

-- Anonyme Besucher dürfen Anfragen WEDER lesen NOCH direkt schreiben;
-- das Anlegen läuft nur über create_request unten.
drop policy if exists requests_staff_all on requests;
create policy requests_staff_all on requests
  for all to authenticated using ((select is_staff())) with check ((select is_staff()));

create or replace function create_request(
  p_kind         text,
  p_name         text,
  p_email        text,
  p_phone        text,
  p_organization text,
  p_participants text,
  p_message      text,
  p_locale       text,
  p_ip_hash      text
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_attempts int;
  v_id       uuid;
begin
  -- Gleiches Rate-Limit wie bei Terminen: max. 5 pro Stunde je IP-Hash.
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

  insert into requests (kind, name, email, phone, organization, participants, message, locale)
  values (
    p_kind, p_name, p_email,
    nullif(p_phone, ''), nullif(p_organization, ''), nullif(p_participants, ''),
    p_message, p_locale
  )
  returning id into v_id;

  return v_id;
end;
$$;

revoke all on function create_request from public;
grant execute on function create_request to anon, authenticated;

-- ── Öffnungszeiten ──────────────────────────────────────────────────────────
-- 10:00-19:00, Raster 60 Minuten (50 Minuten Sitzung + 10 Minuten Puffer).
--
-- Donnerstag ist Mannheim-Tag: dann ist Dreieich zu und umgekehrt.
-- Online ist an keinen Standort gebunden und läuft Montag bis Samstag.
--
-- Achtung: setzt die Zeiten auf diesen Stand zurück. Wenn im Admin bereits
-- abweichende Zeiten gepflegt wurden, diesen Block nicht erneut ausführen.
delete from availability;

insert into availability (weekday, start_time, end_time, location, slot_minutes)
select w, '10:00'::time, '19:00'::time, 'online', 60
from generate_series(1, 6) as w;

-- Dreieich: Montag, Dienstag, Mittwoch, Freitag, Samstag
insert into availability (weekday, start_time, end_time, location, slot_minutes)
select w, '10:00'::time, '19:00'::time, 'dreieich', 60
from unnest(array[1, 2, 3, 5, 6]) as w;

-- Mannheim: nur Donnerstag
insert into availability (weekday, start_time, end_time, location, slot_minutes)
values (4, '10:00'::time, '19:00'::time, 'mannheim', 60);

-- ── Personal eintragen ──────────────────────────────────────────────────────
-- Erst unter Authentication > Users den Benutzer anlegen, dann hier die
-- E-Mail-Adresse einsetzen und NUR diesen Block ausführen:
--
--   insert into staff (user_id)
--   select id from auth.users where email = 'name@beispiel.de'
--   on conflict do nothing;
