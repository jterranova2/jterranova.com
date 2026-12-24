# AGENTS.md: jterranova.com

Read `VISION.md` for why, `HANDOFF.md` for the current state. This file is the working rules for any AI (Claude, GPT, Grok) or person touching this repo.

## What this repo is

Static site on GitHub Pages, branch `main`, custom domain `jterranova.com` (`CNAME`). GoDaddy DNS: four GitHub A records plus `www` CNAME to `jterranova2.github.io`. No build step: plain HTML, CSS and JS.

| Path | What |
| --- | --- |
| `/index.html` | Front page: blank to the public (one slow ring graphic, no text, no links). After the owner's admin sign-in it shows his private menu. See HANDOFF Dec 5 |
| `/style.css`, `/assets/` | Shared styles for `/triage/` and `/diary/`; `assets/` holds the old hub's images, now unused |
| `/triage/` | Private triage area: static shell, Google sign-in, data fetched after sign-in |
| `/triage/jt_triage.sql` | Database setup for the triage area (no data in it) |
| `/diary/` | Private Diary: static shell, same sign-in as triage; lists entries and opens each one in a sandboxed reader |
| `/diary/jt_diary.sql` | Database setup for the Diary (table `jt_diary`, no data in it) |
| `/diary/jt_diary_readers.sql` | Diary reader list (tables `jt_diary_readers`, `jt_diary_shares`, read policies; no data in it). Apply after `jt_diary.sql` |
| `/field-jobs/` | Sample field-jobs map on a 3D model of San Francisco. Made-up data, noindex, direct link only; listed only in the owner's private menu (the owner's call, Dec 5) |
| `/grid/` | California grid concept: 3D replay of public grid data, labeled "Concept", noindex, direct link only. Built from the grid miniature (shared drive `grid-miniature-v2/d/`); copy, don't edit there |
| `/battery-health/` | Battery fleet health dashboard on public cell-test data (CC BY 4.0, credited in its footer), noindex, direct link only |
| `/demos/` | Clean gallery of the demos above (screenshots in `demos/img/`), noindex, direct link only; listed in the owner's private menu. New demos get a card here only if they use sample or public data and pass a fresh risk review |
| (removed) | `/sf-demo/` was taken off the public site on Dec 4 |

## The triage rule (the most important one)

**In-progress work lands in the triage list, not in previews.** When you start, change or finish anything the owner should be able to see (a miniature, an app build, a page, a doc), add or update its row in `jt_projects` in the same session:

- `status`: `building` (being worked on), `review` (ready for the owner to look at or decide), `live` (public and done for now), `parked`, `dropped`.
- `summary`: what it is, one or two plain sentences. `next_step`: what it waits on, in plain words.
- `link`: where to open it (`https://...` or a path on this site). `machine`: Desktop, Laptop, MacBook or Cloud.
- A rough single-file HTML build can be uploaded to the private bucket `jt-private` as `<slug>/<file>.html` and set as `file_path`; `/triage/` opens it in a sandboxed frame after sign-in.
- Read `decision` before you continue a project: `ship`, `keep`, `park` or `drop` is the owner's call from the triage page (`decided_at` says when). Act on it, then clear or update the row.

How to write a row: The owner can add or edit rows himself on `/triage/` (Add / Edit). Sessions with Supabase access (the Desktop, Supabase CLI linked to the Soulflake project) upsert with SQL, for example:

```sql
insert into public.jt_projects (slug, title, area, status, summary, next_step, link, link_label, machine, sort)
values ('my-project', 'My project', 'Live Miniatures', 'building', 'What it is.', 'What it waits on.', 'https://example.com/', 'Open', 'Desktop', 100)
on conflict (slug) do update set status = excluded.status, summary = excluded.summary, next_step = excluded.next_step,
  link = excluded.link, link_label = excluded.link_label, machine = excluded.machine;
```

Cloud sessions can't reach supabase.co through their proxy: hand the row to the main chat or the Desktop session instead of skipping it.

## Diary

The owner's personal diary: passages he dictates and Claude writes up with him, each one an essay he could share some day. Private by default.

- **One entry, one file.** Each entry is a single self-contained HTML file, images embedded as data URIs, so it opens anywhere and can later be published as a static page. Copy the layout of entry No. 1 (Dec 4, 2026): masthead, essay, then the record, the evidence and the screenshots, each with a factual caption.
- **Head tags the Add form reads:** `og:title` (the share title), `og:description` (one-line dek), `diary:slug`, `diary:date` (YYYY-MM-DD), `diary:number`, plus `robots noindex, nofollow, noarchive` and `referrer no-referrer`.
- **Voice and facts:** written in the owner's voice from his own words. Other people's messages are quoted exactly, with no editorializing; captions say what an image shows and when, nothing more. Leave out email addresses and phone numbers.
- **Where it lives:** the private bucket `jt-private` at `diary/<date>-<slug>.html`, plus a `jt_diary` row (admin-only by row-level security). Add one from `/diary/#add` while signed in as admin, or with the Supabase CLI (upload, then upsert the row).
- **Never in this repo:** no entry files, screenshots, names or texts in git. The repo holds only the shell and the SQL.
- **Going public:** only on the owner's yes for that entry and after a fresh risk review (family, real people, employer). `shared = true` records that; setting it publishes nothing by itself.
- **Readers:** the owner can let named people read chosen entries. A reader is a Google email on `jt_diary_readers`; `jt_diary_shares` pairs a reader with an entry. A reader signs in at `/diary/` with Google and sees only the entries shared with them (row-level security matches their verified Google sign-in email). Admin stays the owner only: readers can't add, share or see the reader list. The owner manages it at `/diary/#readers`. Nobody is emailed or told by the site; the owner tells them himself. Reader emails live only in the database, never in this repo.

## The command center rule (Dec 5)
`/triage/` opens on the **Signal feed** (the owner's pick, C2): only what changed or needs him, loudest first, with a numbers rail and a Lists rail. Code in `triage/feed.js`, schema in `triage/jt_intel.sql`.
- **Any list, plan or idea worth keeping goes into `jt_docs`**, so the owner stops digging through tasks: `slug`, `title`, `section` (Money, Career, People and outreach, Business, Live Miniatures, Ideas, Creative), `kind` (plan, list, idea, decision, doc), a one or two sentence `summary`, and a markdown `body` and/or an `https://` `link`. `pinned` puts it at the top of the feed. Update the row when the list changes; don't add a second one.
- **Anything that needs his eye goes into `jt_signals`**: `level` alert (broken), warn (slow or at risk), ready (waiting on him), good (a win, a spike), info. Give it a `slug` so a later run updates it instead of duplicating it, a `due_on` date when there is one, and set `resolved_at` when it no longer holds. The owner can mark one Done on the feed.
- How to load rows without pasting them: write a bundle `{"jt_import": 1, "docs": [...], "signals": [...]}` outside the repo, and load it with the "Load a bundle" picker on the Lists page in the owner's signed-in Chrome (it upserts by slug). Delete the bundle file afterwards. Never commit a bundle.
- The feed also reads live: Live Miniatures traffic (`lm_control(7)`), new accounts (`jt_pulse()`), projects in `review`, and pings the portfolio site and liveminiatures.com from his browser when he opens it.

## Privacy and safety

- This repo is **public**. Never commit private data: project lists, work data, employer or client names, keys other than the Supabase publishable key, screenshots of private work. The seed list lives outside the repo.
- Private pages must not be readable signed-out. Don't hide private content in static files; put it in `jt_projects`, `jt_docs`, `jt_signals` or `jt-private`, all admin-only by row-level security (`private.is_admin()`, Soulflake's admin list).
- Every page under `/triage/` and `/diary/` keeps `noindex, nofollow, noarchive` and `referrer: no-referrer`.
- Database changes: new objects only, named `jt_...`, idempotent SQL committed next to the page that uses it. Apply them yourself (Supabase CLI on the Desktop, or the SQL editor); don't hand the owner SQL to run.
- Sign-in reuses the Soulflake Supabase project (`bbrznvcfsrkdcppsphfi`) and Google provider. The redirect URL `https://jterranova.com/triage/` must stay in Supabase Auth > URL Configuration.

## Style

Graphite `#0a0c0d`, ink `#eef2f1`, mint `#8ff5cf`, Geist and Geist Mono. Calm, plenty of room, real images over illustrations. Check phone (390 px) and desktop before you push.

## Publishing

Live since Dec 4, 2026. Since Dec 5 the public homepage stays blank (graphic only): add no text, links or tiles to it without the owner's yes; new places go in the private menu (`GROUPS` in `index.html`). Update `HANDOFF.md` after every meaningful change.
