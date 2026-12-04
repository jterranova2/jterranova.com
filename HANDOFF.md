# HANDOFF: jterranova.com

Current state, newest first. Update this after every meaningful change.

## Dec 4, 2026: hub and triage area set up

**Live**
- `/`: personal link hub with Live Miniatures, Art, Music, Work and a LinkedIn link. It replaces the blank black page that was there before.
- `/triage/`: private triage area. Signed out, it shows only a Google sign-in button. After sign-in it checks the Soulflake admin list (`am_i_admin()`), then loads `jt_projects`.
- `/sf-demo/`: SF paving demo. Unchanged, still `noindex`.

**Database** (Soulflake Supabase project `bbrznvcfsrkdcppsphfi`)
- `triage/jt_triage.sql` has been applied: table `public.jt_projects`, trigger `jt_touch`, admin-only row-level security, and private bucket `jt-private`.
- Verified signed out on Dec 4: reading and inserting `jt_projects` both return 401 (42501), and `jt-private` has no public access.
- The first list of 21 projects was loaded from a private seed file kept outside this repo (4 waiting for review, 7 building, 8 live, 2 parked).
- `https://jterranova.com/triage/` was added to Supabase Auth > URL Configuration > Redirect URLs.

**Next**
- Justin is signed in at jterranova.com/triage/ in his Chrome (Dec 4, 9:59 AM PT): the admin check passed and the real list of 21 loads. Other devices need their own Google sign-in there.
- Sessions keep `jt_projects` current, per the triage rule in `AGENTS.md`.
- Wind farm and factory are still private previews and are not on liveminiatures.com (checked Dec 4). They are listed as `building`.

**Open**
- The whole site is `noindex` and robots `Disallow: /`. That stays until Justin says the hub should show up in search.
- Supabase shows that the organization went over its quota last billing cycle, and that projects will be restricted from Dec 19, 2026 if it stays over. Sign-in and the triage list depend on that project.
