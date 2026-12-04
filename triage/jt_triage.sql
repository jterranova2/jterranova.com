-- jterranova.com triage area (jterranova.com/triage/), Dec 4 2026.
-- Lives in the Soulflake Supabase project so it reuses Soulflake's admin list (private.admins / private.is_admin())
-- and the Google sign-in already used by liveminiatures.com/admin/. Adds new objects only (all named jt_...),
-- changes nothing that exists. Safe to run more than once.
--
-- jt_projects   one row per project that is being built, waiting on Justin, live, parked or dropped.
--               Admins only, for reading and writing. Nothing in this table is ever in the public repo.
-- jt-private    private storage bucket for single-file builds and screenshots shown inside /triage/. Admins only.
--
-- The Google redirect URL https://jterranova.com/triage/ must be in Supabase Auth > URL Configuration > Redirect URLs.

create table if not exists public.jt_projects (
  slug        text primary key check (slug ~ '^[a-z0-9][a-z0-9-]{1,59}$'),
  title       text not null check (length(title) between 1 and 120),
  area        text not null default 'Other' check (length(area) <= 40),
  status      text not null default 'building' check (status in ('building', 'review', 'live', 'parked', 'dropped')),
  summary     text check (summary is null or length(summary) <= 600),
  next_step   text check (next_step is null or length(next_step) <= 400),
  link        text check (link is null or (length(link) <= 500 and link ~ '^(https://|/)')),
  link_label  text check (link_label is null or length(link_label) <= 60),
  file_path   text check (file_path is null or length(file_path) <= 300),
  thumb_path  text check (thumb_path is null or length(thumb_path) <= 300),
  machine     text check (machine is null or length(machine) <= 40),
  decision    text check (decision is null or decision in ('ship', 'keep', 'park', 'drop')),
  decision_note text check (decision_note is null or length(decision_note) <= 600),
  decided_at  timestamptz,
  sort        int not null default 100,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists jt_projects_status on public.jt_projects (status, sort);

create or replace function public.jt_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if new.decision is distinct from old.decision then new.decided_at := case when new.decision is null then null else now() end; end if;
  return new;
end;
$$;
drop trigger if exists jt_projects_touch on public.jt_projects;
create trigger jt_projects_touch before update on public.jt_projects for each row execute function public.jt_touch();

alter table public.jt_projects enable row level security;
revoke all on public.jt_projects from anon, authenticated;
grant select, insert, update, delete on public.jt_projects to authenticated;
drop policy if exists "admins read triage" on public.jt_projects;
create policy "admins read triage" on public.jt_projects for select to authenticated
  using ((select private.is_admin()));
drop policy if exists "admins add triage" on public.jt_projects;
create policy "admins add triage" on public.jt_projects for insert to authenticated
  with check ((select private.is_admin()));
drop policy if exists "admins change triage" on public.jt_projects;
create policy "admins change triage" on public.jt_projects for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
drop policy if exists "admins remove triage" on public.jt_projects;
create policy "admins remove triage" on public.jt_projects for delete to authenticated
  using ((select private.is_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('jt-private', 'jt-private', false, 26214400,
  array['text/html', 'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "JT admins see private builds" on storage.objects;
create policy "JT admins see private builds" on storage.objects for select to authenticated
  using (bucket_id = 'jt-private' and (select private.is_admin()));
drop policy if exists "JT admins add private builds" on storage.objects;
create policy "JT admins add private builds" on storage.objects for insert to authenticated
  with check (bucket_id = 'jt-private' and (select private.is_admin()));
drop policy if exists "JT admins change private builds" on storage.objects;
create policy "JT admins change private builds" on storage.objects for update to authenticated
  using (bucket_id = 'jt-private' and (select private.is_admin()))
  with check (bucket_id = 'jt-private' and (select private.is_admin()));
drop policy if exists "JT admins remove private builds" on storage.objects;
create policy "JT admins remove private builds" on storage.objects for delete to authenticated
  using (bucket_id = 'jt-private' and (select private.is_admin()));

notify pgrst, 'reload schema';
