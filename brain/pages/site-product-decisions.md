---
id: site-product-decisions
title: "The new site: who it is for, what it is called, languages and stack"
category: decision
status: active
tags: [product, audience, i18n, stack]
created: "2026-12-22T20:25:45"
updated: "2026-12-29T12:17:28"
---

<!-- compiled_truth -->
- **Prospective applicants come first.** Health sciences and technology graduates deciding whether to apply. Current students and faculty are secondary audiences.
- **The site is the MSc program's**, not the Digital Health Center's. The center appears as the unit that runs the program. The old site carried the center's name in its title; the new one does not lead with it.
- **Thai and English at full parity.** Every page exists in both languages. The old site had English for only 31 of 147 pages, so most English content is new work that the owner approves.
- **Next.js is the stack**, chosen by the owner over Astro (the recommendation for a static content site) and plain HTML.
- **The domain stays `digihealth.md.chula.ac.th`**, the old site's. The owner publishes the site themselves. Because the domain is reused, old WordPress addresses redirect to the matching new page or section, and canonical and language-pair links are built on this domain.
- **Still undecided:** where it is hosted, repo-edited content versus a CMS, whether the site takes applications or links out, what is kept from the old news archive.
- The full product record is `PRODUCT.md` at the repo root. The old site's mirror (`legacy-site/`) was removed from the repo on 2026-12-23 and stays in git history; program facts taken from it need the owner's confirmation before launch.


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

- time: 2026-12-23T11:36:05
  kind: decision
  summary: "Owner decided (2026-12-23): the new site keeps the old site's domain, digihealth.md.chula.ac.th, and the owner publishes it themselves. Old addresses redirect to the new pages (next.config.ts); canonical and language-pair links use this domain."
  source: "owner, chat 2026-12-23"
  affects: [site-product-decisions]

- time: 2026-12-29T12:17:28
  kind: decision
  summary: "Owner supplied confirmed facts on 2026-12-28, now on the site in Thai and English: the admission schedule for the 2570 BE (2027) intake (applications 1 Feb to 21 Mar 2570, first semester Aug 2570); the program office contact (Ananda Mahidol Building floor 5, 09.00-16.00, phone and digitalhealth@chula.md), shown in the footer; a new eligibility route for graduates of unrelated fields who have work experience in medical innovation and digital health or related competition work; and three Google Drive documents (program details, application steps, CU-TEP 2027 schedule). These replace the old site's drafts; other program facts still need owner confirmation."
  source: "owner document เนื้อหาแก้ไขเว็บหลักสูตร.docx (2026-12-28)"
  affects: [site-product-decisions]
