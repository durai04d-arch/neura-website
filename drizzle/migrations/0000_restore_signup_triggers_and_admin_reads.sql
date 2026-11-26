-- 1. Keep the learner's email on their profile so admins can identify accounts.
alter table public.profiles add column if not exists email text;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
BEGIN
  INSERT INTO public.profiles (id, display_name, email)
  VALUES (
    NEW.id,
    COALESCE(
      NULLIF(NEW.raw_user_meta_data ->> 'full_name', ''),
      NULLIF(NEW.raw_user_meta_data ->> 'name', ''),
      ''
    ),
    lower(coalesce(NEW.email, ''))
  )
  ON CONFLICT (id) DO UPDATE
    SET email = EXCLUDED.email,
        display_name = COALESCE(NULLIF(EXCLUDED.display_name, ''), public.profiles.display_name);
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  -- Never block a sign-up because of profile creation.
  RAISE WARNING 'handle_new_user failed: %', SQLERRM;
  RETURN NEW;
END;
$$;

-- 2. Re-attach the sign-up triggers that the remix dropped.
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

drop trigger if exists on_auth_user_confirmed on auth.users;
create trigger on_auth_user_confirmed
  after insert or update of email_confirmed_at on auth.users
  for each row execute function public.grant_invited_admin();

-- 3. The invited owner address becomes an admin when it confirms its email.
insert into public.admin_invites (email)
values ('neuraaiadmin@gmail.com')
on conflict (email) do nothing;

-- 4. Backfill profiles for any account that signed up while the trigger was missing.
insert into public.profiles (id, display_name, email)
select u.id,
       coalesce(nullif(u.raw_user_meta_data ->> 'full_name', ''), nullif(u.raw_user_meta_data ->> 'name', ''), ''),
       lower(coalesce(u.email, ''))
from auth.users u
on conflict (id) do update
  set email = EXCLUDED.email,
      display_name = COALESCE(NULLIF(EXCLUDED.display_name, ''), public.profiles.display_name);

-- 5. Admins may read the learning numbers; learners keep seeing only their own rows.
grant select on public.profiles, public.course_enrollments, public.certificates, public.user_roles to authenticated;
grant all on public.profiles, public.course_enrollments, public.certificates, public.user_roles to service_role;

alter table public.profiles enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.certificates enable row level security;
alter table public.user_roles enable row level security;

drop policy if exists "Admins read all profiles" on public.profiles;
create policy "Admins read all profiles" on public.profiles
  for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins read all registrations" on public.course_enrollments;
create policy "Admins read all registrations" on public.course_enrollments
  for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins read all certificates" on public.certificates;
create policy "Admins read all certificates" on public.certificates
  for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins read all roles" on public.user_roles;
create policy "Admins read all roles" on public.user_roles
  for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));