# HANDOFF: jterranova.com

Current state, newest first. Update this after every meaningful change.

## Dec 5, 2026: private Diary added

**Built (in this repo)**
- `/diary/`: private Diary. Same Google sign-in and admin check as `/triage/` (shared session). Signed out it shows only the sign-in button. Signed in it lists entries, opens each in a sandboxed reader at `/diary/#<slug>`, and has an Add form (`#add`) that reads an entry file's head tags and uploads it.
- Sign-in from the Diary goes out and back through `/triage/` (the one allowed redirect URL), which then returns to `/diary/`.
- `/triage/` nav has a Diary link.
- Entry format and rules: the Diary section of `AGENTS.md`.

**Waiting on the Desktop (cloud sessions can't reach supabase.co)**
- Apply `diary/jt_diary.sql` with the Supabase CLI.
- Add entry No. 1 (Dec 4, 2026). Its file is kept outside this repo; add it from `/diary/#add` in Justin's signed-in Chrome, or upload it to `jt-private` under `diary/` and upsert its row.
- Take review shots of the list and the entry, desktop and 390 px.

**Rule**
- Entries stay private. One goes public only on Justin's yes and after a fresh risk review.

## Dec 4, 2026: hub and triage area set up

**Live**
- `/`: personal link hub with Live Miniatures, Art, Music, Work and a LinkedIn link. It replaces the blank black page that was there before.
- `/triage/`: private triage area. Signed out, it shows only a Google sign-in button. After sign-in it checks the Soulflake admin list (`am_i_admin()`), then loads `jt_projects`.
- `/sf-demo/`: removed from the public site on Dec 4 in a risk sweep (its data model read too much like day-job work). Recoverable from git history if Justin wants it back; if so, keep it in the private `jt-private` bucket behind `/triage/`, not in this public repo.

**Database** (Soulflake Supabase project `bbrznvcfsrkdcppsphfi`)
- `triage/jt_triage.sql` has been applied: table `public.jt_projects`, trigger `jt_touch`, admin-only row-level security, and private bucket `jt-private`.
- Verified signed out on Dec 4: reading and inserting `jt_projects` both return 401 (42501), and `jt-private` has no public access.
- The first list of projects was loaded from a private seed file kept outside this repo.
- `https://jterranova.com/triage/` was added to Supabase Auth > URL Configuration > Redirect URLs.

**Next**
- Justin has signed in at jterranova.com/triage/ and the admin check passed. Other devices need their own Google sign-in there.
- Sessions keep `jt_projects` current, per the triage rule in `AGENTS.md`.
- Wind farm and factory are still private previews and are not on liveminiatures.com (checked Dec 4). They are listed as `building`.

**Open**
- The whole site is `noindex` and robots `Disallow: /`. That stays until Justin says the hub should show up in search.
- Watch Supabase usage on that project: sign-in and the triage list depend on it.
