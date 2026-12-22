---
id: site-product-decisions
title: "The new site: who it is for, what it is called, languages and stack"
category: decision
status: active
tags: [product, audience, i18n, stack]
created: "2026-12-22T20:25:45"
updated: "2026-12-23T01:01:28"
---

<!-- compiled_truth -->
- **Prospective applicants come first.** Health sciences and technology graduates deciding whether to apply. Current students and faculty are secondary audiences.
- **The site is the MSc program's**, not the Digital Health Center's. The center appears as the unit that runs the program. The old site carried the center's name in its title; the new one does not lead with it.
- **Thai and English at full parity.** Every page exists in both languages. The old site had English for only 31 of 147 pages, so most English content is new work that the owner approves.
- **Next.js is the stack**, chosen by the owner over Astro (the recommendation for a static content site) and plain HTML. Not installed yet.
- **Still undecided:** hosting and deploy, repo-edited content versus a CMS, whether the site takes applications or links out, the domain, what is kept from the old news archive.
- The full product record is `PRODUCT.md` at the repo root. The old site's content is mirrored in `legacy-site/` as draft material; program facts from it need the owner's confirmation before reuse.


## Timeline

- time: 2026-12-22T20:25:45
  kind: decision
  summary: "Owner's answers during product setup: applicants first, program-named site, Thai and English at parity, Next.js"
  source: "owner, chat 2026-12-22 (impeccable init)"
  affects: [site-product-decisions]

- time: 2026-12-22T20:25:45
  kind: decision
  summary: Recorded the four product decisions and what stays undecided
  source: "owner, chat 2026-12-22 (impeccable init)"
  affects: [site-product-decisions]

- time: 2026-12-22T23:25:46
  kind: decision
  summary: "Owner decided (2026-12-22): the old About Program and Academic content (who it is for, careers, Program Committee, course descriptions, FAQ) lives on the home page, opened on tap where long. Separate About and Academics pages were ruled out: more to build and an extra click to reach important content."
  source: "owner, chat 2026-12-22"
  affects: [site-product-decisions]

- time: 2026-12-23T00:00:29
  kind: decision
  summary: "Owner decided (2026-12-23): student work becomes a small blog. The home page shows one image and a short description per item; each links to its own article page in Thai and English, with text and images from the old site. Articles are stored as text in the code; posting without a developer (a CMS) is out of scope for now. English for the two articles the old site lacks is translated from Thai, pending owner approval."
  source: "owner, chat 2026-12-23"
  affects: [site-product-decisions]

- time: 2026-12-23T01:01:28
  kind: decision
  summary: "Owner removed legacy-site/ (the mirror of the old site, source of all program facts) from the repo on 2026-12-23. It stays in git history (last present in commit 07cafa5) and can be re-created with scripts/scrape-legacy-site.mjs while the old site is online. Facts still unconfirmed at removal: admission dates, contact and apply details, fee, English committee titles, two translated articles."
  source: "owner, chat 2026-12-23"
  affects: [site-product-decisions]
