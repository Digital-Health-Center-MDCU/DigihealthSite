---
title: "In browser tests, pick an element by its text with a filter on a locator, and point the run at the port the site is really on"
author: BliztRipper
date: 2026-12-22
branch: feat/home-redesign
cost: { minutes: 19, tokens: 140264 }
id: l-e8a592e7
scope: repo
status: active
src: agent
touches:
  - docs/superpowers/specs/2026-12-22-home-content-and-parallax-design.md
  - docs/superpowers/plans/2026-12-22-home-content-and-parallax.md
  - test/home-content.test.ts
  - "app/[lang]/sections.tsx"
  - tests/web.e2e.ts
  - AGENTS.md
  - legacy-site/text/digihealth.md.chula.ac.th/about-program/index.html.txt
  - legacy-site/text/digihealth.md.chula.ac.th/academic/index.html.txt
  - "app/[lang]/dictionaries/th.ts"
  - "app/[lang]/sections.css"
---

## Decided
Browser tests find an element by text with `locator(selector).filter({ hasText: /^exact start/ })`. Run them against the port the dev server is actually using.

## Tried and ruled out
- `browser.locator("summary", { hasText: "..." })`: the option is ignored, so the locator matched all 21 rows and failed with LOCATOR_AMBIGUOUS.
- `browser.getByText(...)`: not a function on `browser` in this runner.

## Watch out
- `hasText` checks the whole subtree's text, so anchor the pattern (`^...$`) and scope the selector (`#faq summary`) to get exactly one match.
- `next dev` refuses to start a second server for the same folder and exits 1. If one is already running on another port (it was 3210), the tests fail with APP_UNREACHABLE on 3000.

In the code:
- tests/web.e2e.ts
- `APP_URL=http://localhost:3210 pnpm run test:e2e`
