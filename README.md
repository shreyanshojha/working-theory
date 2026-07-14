# Working Theory — shreyanshojha.app

A static, fully hand-built site (no framework, no build step). Every page is real HTML, so it's fully crawlable by search engines and AI — exactly what we wanted for footprint. Just static files.

## Structure
```
index.html                     # homepage (hero, newsletter, writing, idea-map, all work, about, connect)
subscribe.html                 # Working Theory newsletter landing
writing/
  most-early-products-die-of-comfort.html
  you-never-remember-an-event.html
  growth-isnt-a-funnel.html
assets/
  site.css                     # all styles (honey-amber, light/sepia mode, reading styles)
  site.js                      # theme toggle, ember hero, idea-map, reveals, reading progress
  shreyansh-ojha-resume.pdf    # linked from nav + footer
```

## Deploy (you do this separately)
It's static, so any host works. On Vercel:
- **Fastest:** Vercel dashboard → Add New → Project → drag-drop this folder → Framework preset **Other** → no build command, output = root → Deploy → point your domain at it.
- **Repo route:** put these files in a repo, import to Vercel, framework **Other** (no build). Then repoint `shreyanshojha.app`.
- Local preview: open `index.html` in a browser (or `npx serve .`).

## Push to GitHub
Run these from inside the unzipped `site/` folder on your machine.

**Option A — brand-new repo (cleanest; recommended):**
```bash
cd site
git init
git add -A
git commit -m "Working Theory — new site"
# create the repo on github.com first (e.g. shreyanshojha/working-theory), then:
git remote add origin https://github.com/shreyanshojha/working-theory.git
git branch -M main
git push -u origin main
```
Or with the GitHub CLI (creates the repo for you):
```bash
cd site
git init && git add -A && git commit -m "Working Theory — new site"
gh repo create working-theory --public --source=. --remote=origin --push
```
Then in Vercel: Import the repo → Framework preset **Other** → no build command → Deploy → point `shreyanshojha.app` at it.

**Option B — replace your existing repo's contents** (this swaps out the old Vite app — make sure that's what you want):
```bash
# in a fresh clone of the old repo, on a new branch:
git checkout -b redesign
# delete old app files, copy the new site/ contents into the repo root, then:
git add -A
git commit -m "Redesign: static Working Theory site"
git push -u origin redesign
# open a PR, or merge to main when ready
```
In Vercel for the existing project: Settings → change Framework preset to **Other**, clear the build command, set output to the repo root. (It's static — no build.)

## Wire before/after launch (small, all optional to ship)
1. **Newsletter forms** — currently inert. Point them at **beehiiv** (paste your beehiiv embed, or set the `<form action>` to your beehiiv/Buttondown endpoint). Forms live in: index (2×), subscribe, and each article's end CTA.
2. **X / Twitter** — the "X / Twitter" links are placeholders; drop in your handle.
3. **Side-project links** — ReelSense / WhatNow / Job-Search Agent cards link to `#`; add real GitHub/demo URLs.
4. **Analytics** — add Plausible or Vercel Analytics snippet to `<head>` (recommended from day one).
5. **OG image** — add a share image + `<meta property="og:image">` (I can generate a branded one).

## Content
- 3 real essays live (Building, Psychology, Growth). "Worth Noticing" science column is teased and links to subscribe until the first issue.
- To add a post: copy a file in `writing/`, swap the content, and add a card to the stream in `index.html`. (Phase 2: move to Astro + MDX so new posts don't need hand-editing.)

Real content throughout — from your résumé + the project write-ups you sent. Metrics, employer (Cinequest/Creatics), and NDA handling all reflect what you gave me.
