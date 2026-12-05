-- jterranova.com Diary (jterranova.com/diary/), Dec 4 2026.
-- Justin's private diary: one essay per entry, each a single self-contained HTML file (images embedded) kept in the
-- private bucket jt-private under diary/, with one row here per entry. Admins only, same check as jt_projects
-- (private.is_admin()). Adds new objects only (all named jt_...), changes nothing that exists. Safe to run more than once.
-- Needs triage/jt_triage.sql first (it creates the jt-private bucket and its admin-only storage policies).
--
-- jt_diary   one row per entry. Nothing in this table, and no entry file, is ever in the public repo.
--            shared: true only once Justin has said yes to sharing that entry AND a fresh risk review has passed.
--            Setting it publishes nothing by itself.

create table if not exists public.jt_diary (
  slug        text primary key check (slug ~ '^[a-z0-9][a-z0-9-]{1,79}$'),
  title       text not null check (length(title) between 1 and 160),
  entry_date  date not null,
  dek         text check (dek is null or length(dek) <= 400),
  file_path   text not null check (length(file_path) <= 300 and file_path ~ '^diary/[a-z0-9][a-z0-9._-]*\.html$'),
  number      int check (number is null or number > 0),
  shared      boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists jt_diary_date on public.jt_diary (entry_date desc);

create or replace function public.jt_diary_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists jt_diary_touch on public.jt_diary;
create trigger jt_diary_touch before update on public.jt_diary for each row execute function public.jt_diary_touch();

alter table public.jt_diary enable row level security;
revoke all on public.jt_diary from anon, authenticated;
grant select, insert, update, delete on public.jt_diary to authenticated;
drop policy if exists "admins read diary" on public.jt_diary;
create policy "admins read diary" on public.jt_diary for select to authenticated
  using ((select private.is_admin()));
drop policy if exists "admins add diary" on public.jt_diary;
create policy "admins add diary" on public.jt_diary for insert to authenticated
  with check ((select private.is_admin()));
drop policy if exists "admins change diary" on public.jt_diary;
create policy "admins change diary" on public.jt_diary for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
drop policy if exists "admins remove diary" on public.jt_diary;
create policy "admins remove diary" on public.jt_diary for delete to authenticated
  using ((select private.is_admin()));

notify pgrst, 'reload schema';
