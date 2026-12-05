# HANDOFF: jterranova.com

Current state, newest first. Update this after every meaningful change.

## Dec 5, 2026: Diary reader list

**Built (in this repo)**
- `diary/jt_diary_readers.sql`: tables `jt_diary_readers` (email, name) and `jt_diary_shares` (entry slug, email), admin-only to manage. A signed-in reader can select only the `jt_diary` rows and `jt-private` `diary/` files shared with their email, matched on a verified Google identity (`auth.identities`), so a password sign-up with the same address doesn't count.
- `/diary/`: a non-admin who has shared entries sees "Shared with you" and only those; anyone else sees "Nothing here yet". Admin gets `#readers`: add a reader by Google email, tick which entries they can read, remove them. Each entry in the admin list shows who it's shared with.
- `/triage/` (v3) sends anyone who signed in from the Diary back to `/diary/`, admin or not.

**Open**
- Apply `diary/jt_diary_readers.sql` on the Desktop with the Supabase CLI, then check: a signed-in account not on the list sees 0 `jt_diary` rows and no `jt-private` files.
- Justin's first reader (his ask, Dec 5) gets entry No. 1 only. Add from `/diary/#readers` or the CLI; never commit the address. Don't email or notify anyone.

## Dec 5, 2026: private Diary added

**Built (in this repo)**
- `/diary/`: private Diary. Same Google sign-in and admin check as `/triage/` (shared session). Signed out it shows only the sign-in button. Signed in it lists entries, opens each in a sandboxed reader at `/diary/#<slug>`, and has an Add form (`#add`) that reads an entry file's head tags and uploads it.
- Sign-in from the Diary goes out and back through `/triage/` (the one allowed redirect URL), which then returns to `/diary/`.
- `/triage/` nav has a Diary link.
- Entry format and rules: the Diary section of `AGENTS.md`.

**Done on the Desktop (Dec 4, 6:30-6:45 PM PT, Claude)**
- `diary/jt_diary.sql` applied to Soulflake with the Supabase CLI (`supabase db query --linked --project-ref ... -f`). Checked: row-level security on, 4 admin-only policies, no `anon` access.
- Entry No. 1 (Dec 4, 2026) added from `/diary/#add` in Justin's signed-in Chrome. Its file is in private `jt-private` at `diary/<date>-<slug>.html` (1,856,559 bytes, matches the transfer copy's sha256), with a `jt_diary` row, `shared` false. The Drive transfer copy is in the Drive trash.
- Review shots of the list and the entry (top, texts, LinkedIn, screenshot grid, lightbox) at 1440 and 390 px are in Justin's private Drive folder "Diary review shots" (owner only, no link). Images load; the lightbox opens and closes with Esc. Signed out, `/diary/`, `/diary/#<slug>` and `/diary/#add` show only the sign-in card.

**Entry No. 1 revised (Dec 4, ~7:05 PM PT, Claude)**
- v2 of entry No. 1 adds how it started (the opening paragraphs and the first row of "The record"); the summary (dek) changed with it. Uploaded from `/diary/#add` with the same slug and date, so it replaced the stored file: `jt-private` `diary/<date>-<slug>.html` is now 1,857,852 bytes (the v2 size, sha256 checked on the transfer copy before upload). The `jt_diary` row has the new dek and is still `shared` false.
- v2 review shots (list, entry opening at desktop and 390 px, top of "The record" at desktop) are in the same private Drive folder as `v2-*.png`, owner only. The v2 Drive transfer copy is in the Drive trash.

**Open**
- Phone nav at 390 px, signed in (checked Dec 4, ~7:05 PM PT, live `diary.css` v3): it now stays on one line and "Sign out" no longer wraps. But the header row is still too wide: the brand plus nav measure 403 px, so "Sign out" is clipped 13 px past the right edge and the page scrolls sideways a little. Not fixed; needs Justin's yes (for example a smaller nav gap, or dropping the DIARY pill at phone width).
- Neither the entry file nor any shot, name or text from it goes in this repo.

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
