---
title: "The old site's mirror is complete for public content; the dead staging host and login-only URLs are not gaps"
author: BliztRipper
date: 2026-12-22
branch: chore/legacy-site-scrape
cost: { minutes: 5, tokens: 20066 }
id: l-bc47bb9a
scope: repo
status: active
src: agent
touches:
  - AGENTS.md
  - biome.json
  - legacy-site/.DS_Store
  - legacy-site/inventory.json
  - legacy-site/mirror/digihealth.md.chula.ac.th/about-program/embed/index.html
  - legacy-site/mirror/digihealth.md.chula.ac.th/about-program/index.html
  - legacy-site/mirror/digihealth.md.chula.ac.th/academic/embed/index.html
  - legacy-site/mirror/digihealth.md.chula.ac.th/academic/index.html
  - legacy-site/mirror/digihealth.md.chula.ac.th/admission/embed/index.html
  - legacy-site/mirror/digihealth.md.chula.ac.th/admission/index.html
---

## Decided
The old site was mirrored on 2026-12-22 as the source material for the revamp. Take page copy and images from the mirror, not from the live site. Program facts still need the owner's confirmation before they go on the new site; the old site can be out of date.

## Tried and ruled out
Chasing the 192 failed downloads from the old staging host. That host no longer resolves, and every one of those files was saved from the same path on the main host.
Chasing the 160 login-only responses. They are edit views and plugin admin endpoints; the public version of each page is in the mirror.

## Watch out
The live server lists its upload folders openly, which is how the crawl found every uploaded file, including ones no page links to. Expect unused and draft images in the mirror; a file being there does not mean the old site showed it.
The crawler does not run JavaScript, so anything a page loaded client-side is missing.
A fresh crawl gives a cleaner result than the first one did: duplicate directory listings and repeat video downloads are now skipped by the script, where the first run needed them removed by hand.
The mirror is excluded from Biome. Leave it excluded, or lint fails on scraped files.

In the code:
- Mirror: `legacy-site/mirror/`, text: `legacy-site/text/`, index: `legacy-site/inventory.json` (2,512 rows, 147 real pages, 31 under `/en`)
- Crawler: `scripts/scrape-legacy-site.mjs` (`--self-test` checks its parsing)
- Dead host: `dhc.catweb.in.th`
- Lint exclusion: `!legacy-site` in `biome.json`
