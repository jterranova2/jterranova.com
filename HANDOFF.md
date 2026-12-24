# HANDOFF: jterranova.com

## Dec 7, 2026: private Communications workspace

The signed-in Command Center and personal homepage menu now include Communications at /triage/#communications. It filters planned, drafted, and sent/published records and lets the admin add, edit, copy, and link to a reference. It never sends anything. The shell uses the existing admin-only jt_docs table and Communications section (plan, doc, decision map to the three statuses). No contact details, drafts, or actual outreach records in Git. Career owns the outreach strategy; this site owns the private record and interface. The signed-out homepage graphic is unchanged.

Current state, newest first. Update this after every meaningful change.

## Dec 6, 2026: git history rewritten (the owner's yes)

- One old line in HANDOFF.md (an inventory of private lists) was replaced in every past commit with `git filter-repo --replace-text`, then force-pushed: main went from 140ec26 to f4bdbe7. Site files are byte-identical (same tree). Nothing else in history changed.
- Any other clone of this repo still holds the old history. Don't pull, merge or push from it: save local work, then re-clone or run `git fetch origin && git reset --hard origin/main`, so the old commits don't come back.
- GitHub can still open the old commits by their exact id until GitHub Support purges cached views; that request is the owner's to make from his account.

## Dec 6, 2026: Windows-safe rename, demos shared with the portfolio site
- `grid/aux.webp` renamed to `grid/aux-map.webp` (d9764ea; the one reference in `grid/app.js` updated) because `aux` is a reserved file name on Windows and broke checkout. Local clone at `C:\Users\jterr\Projects\jterranova-com` is clean.
- The demos (Field jobs map, California grid concept, Battery fleet health) stay in `/demos/`, unlisted. Public or sample data only, never internal utility data.
- The owner (Dec 6, voice) also wants the same demos available on the portfolio site. Keep one source here; copy or sync into the portfolio repo, unlisted, until he picks where to show them. Nothing new goes public there without his own yes.

## Dec 6, 2026: demos gallery, grid concept, battery dashboard

- The owner (voice, Dec 5 evening): show the grid map as an idea, it doesn't need to be fully fleshed out; add a landing page showing all the demos at once; then "a clean corporate gallery page, not live miniature style".
- `/demos/`: plain gallery (white cards, real screenshot, tag, one line, "Open demo") for Field jobs map, California grid (concept) and Battery fleet health. Unlisted: noindex, not linked from the public front page; in the private menu as "Demos page".
- `/grid/`: copy of the grid miniature build `d` (shared drive `grid-miniature-v2/d/`), changed only in `index.html`: title and credit say "Concept", no links out, noindex and no-referrer added, About ends "A concept demo. Independent project, not affiliated with any utility or grid operator." Takes `#t=12:30&play=0` for a midday still.
- `/battery-health/`: copy of the Battery Fleet Health page (shared drive `battery-health-dashboard/page/`), noindex added, footer now the "Created by" line. Still loads Manrope from Google Fonts.
- Thumbnails: `demos/img/*.jpg`, 1200x750, from desktop shots at 1440x900. Reshoot if a demo changes a lot.
- Not done: the Wild Horse wind farm (shared drive `wind-farm-miniature/`) could be a fourth card; its saved snapshot shows a calm 0 MW moment, so it was left out.

## Dec 5, 2026: blank front page, private menu

The owner's ask (Dec 5): the homepage should be "basically blank to everyone except for me", professional, with a menu only he can see.

- `/` (`index.html`): public visitors get a dark page with nine slow contour rings and one mint dot (SVG drawn once, turned by CSS; stops for reduced motion). No text, no links, no fonts or other requests. The old link hub is gone from public view.
- Private menu: only if the browser holds a saved sign-in (`jt-triage-auth` in localStorage) does the page load `/triage/supabase-2.118.0.js`, then `getSession` and `am_i_admin()`. Only on `true` does it add a menu button (top right): Feed, Lists, Projects, Diary, Field jobs map, his other sites, Sign out. Visitors without a saved sign-in load and contact nothing.
- Way in on a new browser: tap the page five times within 2.5 s. That sets `jt-return` to `/` and opens `/triage/`; after Google sign-in, `triage.js` (v5) sends him back to `/`. The return regex allows only `/` and `/diary/...`.
- To add a page to the menu, edit `GROUPS` in `index.html`. Unlisted pages (like `/field-jobs/`) still work by direct link.
- Shots: `/mnt/project-files/jterranova/home-public-*.png` and `home-menu-*.png` (the signed-in shot is a local copy with the admin check stubbed).

## Dec 5, 2026: /field-jobs/ sample map

- `/field-jobs/`: a sample field-jobs map on the 3D San Francisco model. Six crews, one week, all jobs made up. the "Created by" line on the page.
- Unlisted: no public link to it from any page here (only in the owner's private menu), `noindex, nofollow`, robots.txt still blocks crawlers. Direct link only (the owner's call, Dec 5).
- Built from the private source in the project folder (`portfolio/field-jobs/`); rebuild there and copy `out-jt/field-jobs` here. Don't edit the bundle by hand.

## Dec 5, 2026: Diary reader list

**Built (in this repo)**
- `diary/jt_diary_readers.sql`: tables `jt_diary_readers` (email, name) and `jt_diary_shares` (entry slug, email), admin-only to manage. A signed-in reader can select only the `jt_diary` rows and `jt-private` `diary/` files shared with their email, matched on a verified Google identity (`auth.identities`), so a password sign-up with the same address doesn't count.
- `/diary/`: a non-admin who has shared entries sees "Shared with you" and only those; anyone else sees "Nothing here yet". Admin gets `#readers`: add a reader by Google email, tick which entries they can read, remove them. Each entry in the admin list shows who it's shared with.
- `/triage/` (v3) sends anyone who signed in from the Diary back to `/diary/`, admin or not.

**Done on the Desktop (Dec 4, ~7:10-7:20 PM PT, Claude)**
- `diary/jt_diary_readers.sql` applied to Soulflake with the Supabase CLI (`-f`). Checked: `jt_diary_readers` and `jt_diary_shares` exist with row-level security on; policies "readers read shared diary" (`jt_diary`, select), "JT diary readers see shared entries" (`storage.objects`, select) and the two admin-only "manage" policies are there; both `private.jt_diary_*shared_with_me` functions are security definer.
- `email_verified`: all 24 Google rows in `auth.identities` have it (24 true), so the condition in `private.jt_diary_shared_with_me` stays. No SQL change, nothing to commit.
- First reader added with the CLI and given entry No. 1 only (1 reader, 1 share). The address is only in the database. Nobody was emailed or notified; the owner tells them himself.
- Access test, rolled back (a DO block that ends in an exception, so nothing is kept): as a real non-admin, non-reader user with a Google identity (`role authenticated`, `request.jwt.claims.sub` set), 0 `jt_diary` rows, 0 `jt-private` objects (0 under `diary/`), 0 reader and 0 share rows. As the owner's user with a temporary share to his own Google email, `jt_diary_shared_with_me('what-it-was-worth')` and the file check returned true and an unshared slug false. Afterwards still 1 reader, 1 share.
- Shots at 1440 and 390 px of `/diary/` (the entry shows "read by" the first reader) and `/diary/#readers` are `readers-*.png` in the private Drive folder "Diary review shots", owner only. At 390 px the nav fits since `c9c72b3` (no sideways scroll).

**What the first reader's sign-in sets off (looked, nothing changed)**
- No triggers on any `auth` table, no database webhooks, no Postgres auth-hook functions. The only hosted Edge Functions are `printful-order` and `stripe`. So signing in at `/diary/` writes only Supabase Auth's own rows (session, identity, last sign-in) and sends nothing.
- The first reader already has a confirmed email-only Soulflake account (created Oct 15, no Google identity yet), so the Diary doesn't match them yet. Their first Google sign-in with that same address should link Google to the existing account (Supabase links identities with the same verified email), not create a new one. After that the share check passes. If their Google account uses a different address, the share has to use that one.
- Not checked: the hosted Auth settings (HTTP auth hooks, security notification emails such as "identity linked") aren't readable from SQL. Look in the dashboard under Auth > Hooks and Auth > Emails if it matters. Soulflake's own app mail (`email_log`, `welcome_links`, `notifications`) is written by the Soulflake app, not by sign-in, so it only runs if they open Soulflake.

**Open**
- Dec 4 (~11:35 PM PT, Claude): the reader list is empty (0 readers, 0 shares, entry No. 1 still `shared` false, removed with the CLI, nobody notified); the "confirm the first sign-in" follow-up is dropped.
- The list's "Only you can see this" kicker is no longer strictly true once an entry is shared. Wording change only on the owner's yes.

## Dec 5, 2026: private Diary added

**Built (in this repo)**
- `/diary/`: private Diary. Same Google sign-in and admin check as `/triage/` (shared session). Signed out it shows only the sign-in button. Signed in it lists entries, opens each in a sandboxed reader at `/diary/#<slug>`, and has an Add form (`#add`) that reads an entry file's head tags and uploads it.
- Sign-in from the Diary goes out and back through `/triage/` (the one allowed redirect URL), which then returns to `/diary/`.
- `/triage/` nav has a Diary link.
- Entry format and rules: the Diary section of `AGENTS.md`.

**Done on the Desktop (Dec 4, 6:30-6:45 PM PT, Claude)**
- `diary/jt_diary.sql` applied to Soulflake with the Supabase CLI (`supabase db query --linked --project-ref ... -f`). Checked: row-level security on, 4 admin-only policies, no `anon` access.
- Entry No. 1 (Dec 4, 2026) added from `/diary/#add` in the owner's signed-in Chrome. Its file is in private `jt-private` at `diary/<date>-<slug>.html` (1,856,559 bytes, matches the transfer copy's sha256), with a `jt_diary` row, `shared` false. The Drive transfer copy is in the Drive trash.
- Review shots of the list and the entry (top, texts, LinkedIn, screenshot grid, lightbox) at 1440 and 390 px are in the owner's private Drive folder "Diary review shots" (owner only, no link). Images load; the lightbox opens and closes with Esc. Signed out, `/diary/`, `/diary/#<slug>` and `/diary/#add` show only the sign-in card.

**Entry No. 1 revised (Dec 4, ~7:05 PM PT, Claude)**
- v2 of entry No. 1 adds how it started (the opening paragraphs and the first row of "The record"); the summary (dek) changed with it. Uploaded from `/diary/#add` with the same slug and date, so it replaced the stored file: `jt-private` `diary/<date>-<slug>.html` is now 1,857,852 bytes (the v2 size, sha256 checked on the transfer copy before upload). The `jt_diary` row has the new dek and is still `shared` false.
- v2 review shots (list, entry opening at desktop and 390 px, top of "The record" at desktop) are in the same private Drive folder as `v2-*.png`, owner only. The v2 Drive transfer copy is in the Drive trash.
- Entry No. 1 v3 (Dec 4, ~8:15 PM PT, Claude): the monitor photo is replaced with a homepage screenshot; stored file now 1,836,314 bytes, `shared` still false, reader share intact (1 reader, 1 share); shots `v3-*.png`, owner only. Known issue in the v3 file: the new image tag is cut short (no `data-zoom`, so no lightbox) and a fragment of the old caption shows under the new one; a corrected file is ready on the Desktop, not uploaded (the owner to decide).
- Entry No. 1 v3b (Dec 4, ~8:25 PM PT, Claude): corrected v3 build replaces the live one, same slug and date. Stored file 1,836,314 bytes (v3b transfer copy sha256-checked), `shared` still false, reader share intact (1 reader, 1 share). The stray caption fragment is gone and the homepage screenshot opens in the lightbox, sharp. Shots `v3b-*.png`, owner only. Drive transfer copy trashed; local copies of the entry removed (Downloads copies to the Recycle Bin). This supersedes the v3 known issue above.

**Open**
- Phone nav at 390 px, signed in: the nav stays on one line (checked Dec 4, ~7:05 PM PT), but brand + DIARY tag + admin nav measured 403 px, so "Sign out" sat 13 px past the edge. Fixed Dec 5 (`diary.css` v5): the DIARY tag hides at 420 px and below. Re-checked Dec 4, ~7:15 PM PT, signed in: at 390 px the page is exactly 390 px wide and "Sign out" fits (`readers-list-390.png`).
- Neither the entry file nor any shot, name or text from it goes in this repo.

**Rule**
- Entries stay private. One goes public only on the owner's yes and after a fresh risk review.

## Dec 5, 2026: command center (Signal feed) behind the triage sign-in
- **Live:** `/triage/` opens on the Signal feed (the owner picked C2 of three sketches). Menu: Feed, Lists, Projects, Add, Diary. Code `triage/feed.js`; schema `triage/jt_intel.sql` (applied in the SQL editor Dec 5; `jt_docs`, `jt_signals`, `jt_pulse()`).
- **Checked signed out:** select on `jt_docs` and `jt_signals`, insert, and `jt_pulse()` are all refused (42501 / permission denied).
- **Loaded:** 21 private lists and 3 signals from a private seed file kept outside this repo (`/mnt/project-files/jterranova/jt_intel_seed.json`); never commit it.
- **Feed reads live:** signals, triage rows in `review`, Live Miniatures traffic (`lm_control(7)`, spike when a day is 3x the week's average and 15+ visitors), new accounts (`jt_pulse()`), and a ping of the portfolio site and liveminiatures.com from his browser.
- **Can't read yet:** LinkedIn post stats (no API; tagged links and referrers only), Claude plan usage, Supabase billing (needs an access token he'd create).
- **Next, if he wants:** a visit counter and error beacon on the portfolio site and jterranova.com; scheduled uptime checks (pg_cron + pg_net, not checked yet); Soulflake-specific counts. Screens: `/mnt/project-files/jterranova/command-feed-phone.png`, `command-feed-desktop.jpg`.

## Dec 4, 2026: hub and triage area set up

**Live**
- `/`: personal link hub with Live Miniatures, Art, Music, Work and a LinkedIn link. It replaces the blank black page that was there before.
- `/triage/`: private triage area. Signed out, it shows only a Google sign-in button. After sign-in it checks the Soulflake admin list (`am_i_admin()`), then loads `jt_projects`.
- `/sf-demo/`: removed from the public site on Dec 4. Recoverable from git history if the owner wants it back.

**Database** (Soulflake Supabase project `bbrznvcfsrkdcppsphfi`)
- `triage/jt_triage.sql` has been applied: table `public.jt_projects`, trigger `jt_touch`, admin-only row-level security, and private bucket `jt-private`.
- Verified signed out on Dec 4: reading and inserting `jt_projects` both return 401 (42501), and `jt-private` has no public access.
- The first list of projects was loaded from a private seed file kept outside this repo.
- `https://jterranova.com/triage/` was added to Supabase Auth > URL Configuration > Redirect URLs.

**Next**
- The owner has signed in at jterranova.com/triage/ and the admin check passed. Other devices need their own Google sign-in there.
- Sessions keep `jt_projects` current, per the triage rule in `AGENTS.md`.
- Wind farm and factory are still private previews and are not on liveminiatures.com (checked Dec 4). They are listed as `building`.

**Open**
- The whole site is `noindex` and robots `Disallow: /`. That stays until the owner says the site should show up in search.
- Watch Supabase usage on that project: sign-in and the triage list depend on it.
