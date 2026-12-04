insert into public.admin_invites (email)
values ('neuraaiadmin@gmail.com')
on conflict (email) do nothing;

delete from public.admin_invites
where lower(email) <> 'neuraaiadmin@gmail.com';

delete from public.user_roles as role
using auth.users as account
where role.role = 'admin'
  and account.id = role.user_id
  and lower(account.email) <> 'neuraaiadmin@gmail.com';

insert into public.user_roles (user_id, role)
select id, 'admin'
from auth.users
where lower(email) = 'neuraaiadmin@gmail.com'
  and email_confirmed_at is not null
on conflict (user_id, role) do nothing;

create or replace function public.protect_admin_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if TG_OP = 'INSERT' then
    if NEW.role = 'admin' and not exists (
      select 1 from auth.users
      where id = NEW.user_id and lower(email) = 'neuraaiadmin@gmail.com'
    ) then
      raise exception 'Only the invited owner can be an administrator';
    end if;
    return NEW;
  elsif TG_OP = 'UPDATE' then
    if OLD.role = 'admin' or NEW.role = 'admin' then
      raise exception 'Administrator access is fixed and cannot be changed';
    end if;
    return NEW;
  elsif OLD.role = 'admin' then
    raise exception 'The owner administrator cannot be removed';
  end if;
  return OLD;
end;
$$;

revoke execute on function public.protect_admin_role() from public, anon, authenticated;
grant execute on function public.protect_admin_role() to service_role;

drop trigger if exists lock_admin_roles on public.user_roles;
create trigger lock_admin_roles
before insert or update or delete on public.user_roles
for each row execute function public.protect_admin_role();

revoke insert, update, delete on public.user_roles from anon, authenticated;
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

drop policy if exists "Learners can view their own course registrations" on public.course_enrollments;
create policy "Learners can view their own course registrations"
on public.course_enrollments for select to authenticated
using ((select auth.uid()) = user_id and not public.has_role((select auth.uid()), 'admin'));

drop policy if exists "Learners can register themselves for a course" on public.course_enrollments;
create policy "Learners can register themselves for a course"
on public.course_enrollments for insert to authenticated
with check ((select auth.uid()) = user_id and not public.has_role((select auth.uid()), 'admin'));

drop policy if exists "Learners can update their own course progress" on public.course_enrollments;
create policy "Learners can update their own course progress"
on public.course_enrollments for update to authenticated
using ((select auth.uid()) = user_id and not public.has_role((select auth.uid()), 'admin'))
with check ((select auth.uid()) = user_id and not public.has_role((select auth.uid()), 'admin'));

drop policy if exists "Learners can remove their own course registration" on public.course_enrollments;
create policy "Learners can remove their own course registration"
on public.course_enrollments for delete to authenticated
using ((select auth.uid()) = user_id and not public.has_role((select auth.uid()), 'admin'));

drop policy if exists "Learners read own certificates" on public.certificates;
create policy "Learners read own certificates"
on public.certificates for select to authenticated
using ((select auth.uid()) = user_id and not public.has_role((select auth.uid()), 'admin'));

drop policy if exists "Learners read visible messages" on public.lesson_messages;
create policy "Learners read visible messages"
on public.lesson_messages for select to authenticated
using (not public.has_role((select auth.uid()), 'admin') and (hidden = false or user_id = (select auth.uid())));

drop policy if exists "Learners delete own messages" on public.lesson_messages;
create policy "Learners delete own messages"
on public.lesson_messages for delete to authenticated
using ((select auth.uid()) = user_id and not public.has_role((select auth.uid()), 'admin'));

drop policy if exists "Learners read own reports" on public.message_reports;
create policy "Learners read own reports"
on public.message_reports for select to authenticated
using ((select auth.uid()) = reporter_id and not public.has_role((select auth.uid()), 'admin'));

drop policy if exists "Learners report others' messages" on public.message_reports;
create policy "Learners report others' messages"
on public.message_reports for insert to authenticated
with check (
  (select auth.uid()) = reporter_id
  and not public.has_role((select auth.uid()), 'admin')
  and exists (
    select 1 from public.lesson_messages as message
    where message.id = message_reports.message_id
      and message.user_id <> (select auth.uid())
  )
);
