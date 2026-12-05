-- jterranova.com command center (jterranova.com/triage/), Dec 5 2026. Run after jt_triage.sql.
-- Same Soulflake Supabase project and the same admin check (private.is_admin()). New objects only (jt_...),
-- changes nothing that exists. Safe to run more than once. Holds no data: rows are loaded after sign-in.
--
-- jt_docs     Justin's lists, plans and ideas (title, section, summary, a markdown body and/or a link). Admins only.
-- jt_signals  feed items a session or Justin adds by hand: alerts, dated reminders, things ready for him. Admins only.
-- jt_pulse()  admin-only counts the feed shows (new accounts in this project). Raises for anyone else.

create or replace function public.jt_touch_updated()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create table if not exists public.jt_docs (
  slug        text primary key check (slug ~ '^[a-z0-9][a-z0-9-]{1,59}$'),
  title       text not null check (length(title) between 1 and 120),
  section     text not null default 'Other' check (length(section) <= 40),
  kind        text not null default 'list' check (kind in ('plan', 'list', 'idea', 'decision', 'doc')),
  summary     text check (summary is null or length(summary) <= 600),
  body        text check (body is null or length(body) <= 60000),
  link        text check (link is null or (length(link) <= 500 and link ~ '^(https://|/)')),
  link_label  text check (link_label is null or length(link_label) <= 60),
  source      text check (source is null or length(source) <= 200),
  pinned      boolean not null default false,
  sort        int not null default 100,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists jt_docs_section on public.jt_docs (section, sort);
drop trigger if exists jt_docs_touch on public.jt_docs;
create trigger jt_docs_touch before update on public.jt_docs for each row execute function public.jt_touch_updated();

create table if not exists public.jt_signals (
  id          bigint generated always as identity primary key,
  slug        text unique check (slug is null or slug ~ '^[a-z0-9][a-z0-9-]{1,59}$'),
  level       text not null default 'info' check (level in ('alert', 'warn', 'good', 'ready', 'info')),
  title       text not null check (length(title) between 1 and 140),
  detail      text check (detail is null or length(detail) <= 400),
  link        text check (link is null or (length(link) <= 500 and link ~ '^(https://|/)')),
  link_label  text check (link_label is null or length(link_label) <= 60),
  site        text check (site is null or length(site) <= 80),
  due_on      date,
  created_at  timestamptz not null default now(),
  resolved_at timestamptz
);
create index if not exists jt_signals_open on public.jt_signals (resolved_at, created_at desc);

do $$
declare t text;
begin
  foreach t in array array['jt_docs', 'jt_signals'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('drop policy if exists "admins read %1$s" on public.%1$I', t);
    execute format('create policy "admins read %1$s" on public.%1$I for select to authenticated using ((select private.is_admin()))', t);
    execute format('drop policy if exists "admins add %1$s" on public.%1$I', t);
    execute format('create policy "admins add %1$s" on public.%1$I for insert to authenticated with check ((select private.is_admin()))', t);
    execute format('drop policy if exists "admins change %1$s" on public.%1$I', t);
    execute format('create policy "admins change %1$s" on public.%1$I for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()))', t);
    execute format('drop policy if exists "admins remove %1$s" on public.%1$I', t);
    execute format('create policy "admins remove %1$s" on public.%1$I for delete to authenticated using ((select private.is_admin()))', t);
  end loop;
end $$;
grant usage on sequence public.jt_signals_id_seq to authenticated;

create or replace function public.jt_pulse()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not coalesce((select private.is_admin()), false) then raise exception 'not allowed'; end if;
  return jsonb_build_object(
    'now', now(),
    'accounts_1d', (select count(*) from auth.users where created_at >= now() - interval '1 day' and not coalesce(is_anonymous, false)),
    'accounts_7d', (select count(*) from auth.users where created_at >= now() - interval '7 days' and not coalesce(is_anonymous, false)),
    'accounts_all', (select count(*) from auth.users where not coalesce(is_anonymous, false)));
end;
$$;
revoke all on function public.jt_pulse() from public, anon;
grant execute on function public.jt_pulse() to authenticated;
