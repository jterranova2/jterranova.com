-- jterranova.com Diary readers, Dec 5 2026.
-- Lets Justin share a private Diary entry with a few people he names. A reader signs in with Google and sees only
-- the entries shared with them; everything else stays admin-only (private.is_admin()). Readers can't add, change or
-- see who else reads. Adds new objects only (named jt_...), changes nothing that exists. Safe to run more than once.
-- Needs diary/jt_diary.sql first. No reader emails are in this file or anywhere in the public repo.
--
-- jt_diary_readers  people Justin has added (email as Google reports it, lower case).
-- jt_diary_shares   which reader can read which entry. Removing a reader removes their shares.
--
-- A reader is matched by a Google sign-in whose Google-verified email is on the list, never by an email someone
-- typed into a password sign-up, so nobody can claim a reader's address without that Google account.

create table if not exists public.jt_diary_readers (
  email       text primary key check (email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 254),
  name        text check (name is null or length(name) <= 120),
  created_at  timestamptz not null default now()
);

create table if not exists public.jt_diary_shares (
  slug        text not null references public.jt_diary (slug) on delete cascade on update cascade,
  email       text not null references public.jt_diary_readers (email) on delete cascade on update cascade,
  created_at  timestamptz not null default now(),
  primary key (slug, email)
);
create index if not exists jt_diary_shares_email on public.jt_diary_shares (email);

-- True when the signed-in user has a Google identity with a verified email that has been given this entry.
create or replace function private.jt_diary_shared_with_me(p_slug text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.jt_diary_shares s
    join auth.identities i on lower(i.identity_data ->> 'email') = s.email
    where s.slug = p_slug
      and i.user_id = (select auth.uid())
      and i.provider = 'google'
      and coalesce((i.identity_data ->> 'email_verified')::boolean, false)
  );
$$;

-- Same check for an entry's file in the jt-private bucket.
create or replace function private.jt_diary_file_shared_with_me(p_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.jt_diary d
    where d.file_path = p_name and private.jt_diary_shared_with_me(d.slug)
  );
$$;

revoke all on function private.jt_diary_shared_with_me(text) from public, anon;
revoke all on function private.jt_diary_file_shared_with_me(text) from public, anon;
grant execute on function private.jt_diary_shared_with_me(text) to authenticated;
grant execute on function private.jt_diary_file_shared_with_me(text) to authenticated;

-- Readers and shares: admins only.
alter table public.jt_diary_readers enable row level security;
alter table public.jt_diary_shares enable row level security;
revoke all on public.jt_diary_readers from anon, authenticated;
revoke all on public.jt_diary_shares from anon, authenticated;
grant select, insert, update, delete on public.jt_diary_readers to authenticated;
grant select, insert, update, delete on public.jt_diary_shares to authenticated;

drop policy if exists "admins manage diary readers" on public.jt_diary_readers;
create policy "admins manage diary readers" on public.jt_diary_readers for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
drop policy if exists "admins manage diary shares" on public.jt_diary_shares;
create policy "admins manage diary shares" on public.jt_diary_shares for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

-- A reader can read the rows and files of entries shared with them, and nothing else.
drop policy if exists "readers read shared diary" on public.jt_diary;
create policy "readers read shared diary" on public.jt_diary for select to authenticated
  using (private.jt_diary_shared_with_me(slug));

drop policy if exists "JT diary readers see shared entries" on storage.objects;
create policy "JT diary readers see shared entries" on storage.objects for select to authenticated
  using (bucket_id = 'jt-private' and name like 'diary/%' and private.jt_diary_file_shared_with_me(name));

notify pgrst, 'reload schema';
