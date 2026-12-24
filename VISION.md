# jterranova.com: vision

The owner's own site. Two jobs, one domain.

1. **A blank front door (public).** Since Dec 5 (the owner's call) the homepage shows the public nothing but one calm moving graphic: no text, no links, nothing that suggests there's more here. The site is his hosting and private base. Once he's signed in as admin, the same page shows a small menu to everything here and his other sites.
2. **Private staging and triage (signed in).** `/triage/` is where the owner reviews everything being built right now, sees where each piece lives and what it waits on, and makes the call: ship it, keep building, park or drop. It can also host private single-file builds so he can open them without hunting through previews and chat threads.

## Why

The owner uses the sites as his gauge of where things are. Work that sits in previews, branches and Claude Code threads is invisible to him. Every in-progress project gets a row here instead, so one page answers "what's in the works and what needs me?"

## Scope

- The homepage says only what already exists. No "coming soon", no roadmaps, no sales or services wording, and no company names.
- `the portfolio site` stays the professional portfolio. `liveminiatures.com` stays the public collection, with its own admin for rough miniatures. This site links to both and never duplicates them.
- Private means private: nothing private goes in this repo (it's public). Private content lives in the database and the private storage bucket and is fetched only after an admin sign-in.

## Non-goals

- No public blog, shop or contact form.
- No analytics on the hub for now.
- No search indexing yet: the whole site is `noindex` and `robots.txt` disallows everything until the owner says otherwise.
