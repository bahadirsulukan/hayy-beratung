-- Weitere Admins per E-Mail-Adresse freischalten, bevor das Konto existiert.
-- Sobald sich die Person zum ersten Mal mit Google anmeldet, landet sie
-- automatisch in staff. Nur Google: dort ist die Adresse bestätigt. Ein
-- Passwortkonto mit derselben Adresse bekommt keine Rechte.
--
-- Weitere Person freischalten:
--   insert into staff_invites (email) values ('name@beispiel.de');

create table if not exists staff_invites (
  email      text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);
alter table staff_invites enable row level security;

insert into staff_invites (email) values ('serdarkulcur@gmail.com') on conflict do nothing;

create or replace function grant_staff_from_invite()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email_confirmed_at is not null
     and coalesce(new.raw_app_meta_data->>'provider', '') = 'google'
     and exists (select 1 from staff_invites i where i.email = lower(new.email)) then
    insert into staff (user_id) values (new.id) on conflict do nothing;
  end if;
  return new;
end;
$$;

revoke all on function grant_staff_from_invite() from public, anon, authenticated;

drop trigger if exists on_auth_user_staff_invite on auth.users;
create trigger on_auth_user_staff_invite
  after insert or update of email_confirmed_at, raw_app_meta_data on auth.users
  for each row execute function grant_staff_from_invite();
