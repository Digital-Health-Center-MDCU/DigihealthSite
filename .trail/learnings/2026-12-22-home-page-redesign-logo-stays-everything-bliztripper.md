---
title: "Home page redesign: logo stays, everything else is open, and the main button leads to eligibility and dates"
author: BliztRipper
date: 2026-12-22
branch: chore/legacy-site-scrape
cost: { minutes: 50, tokens: 247955 }
id: l-5a4cbc79
scope: repo
status: active
src: agent
touches:
  - ".impeccable/config.json"
  - legacy-site/text/digihealth.md.chula.ac.th/academic/index.html.txt
  - PRODUCT.md
  - legacy-site/mirror/digihealth.md.chula.ac.th/wp-content/uploads/2025/04/logo-main.png
---

## Decided
The owner answered four questions before the redesign started (2026-12-22):
- The home page is designed and built first. It sets the look every later page inherits.
- The one action on the home page is "check eligibility and dates", leading to the admission page on this site. It works even when no application window is open.
- The current Digihealth and MDCU logos are fixed. Colours, typefaces and layout are free to change.
- A finished site feels wrong if it looks like a generic university site, a hospital or clinic, or too casual for a Chulalongkorn master's degree.
- After two hands of directions the owner asked for something in the spirit of craft.wild.as (white graph-paper ground, large light type, one field of coloured cells) but in the logo's own blue and grey. The final direction was not picked in this session.

## Tried and ruled out
- Main action "apply via Chula's system": needs a live link and a current intake, which are not available.
- Main action "contact the program": not chosen.
- Staying inside Chulalongkorn pink and the faculties' colours: not required by the owner.
- Redrawing the logo: not allowed.
- Directions the owner passed on: evening timetable, conference poster session, annotated technical plate, giant type with tiles, journal article front page, and the usual university hero page.

## Watch out
- "AI startup hype" was not on the owner's wrong-feel list, so a bold digital look is acceptable.
- The old site does publish class times (online Tue–Fri 17:00–20:00, on-site Sat–Sun 9:00–18:00 about 5–6 days a month, at most 20% absence). They need owner confirmation before reuse, like every other program fact.
- Thai lettering drawn on a coarse cell grid loses its vowel marks; a card-stunt style headline has to be drawn by hand and needs a real text twin.

In the code:
- Decision sketches: `.impeccable/mocks/decision/*.html` (git-ignored).
- Class times: `legacy-site/text/digihealth.md.chula.ac.th/academic/index.html.txt`.
- Roll reference for the direction round: `seed:40550f99d8c24a6b`.
