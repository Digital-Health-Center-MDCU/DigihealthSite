---
id: site-design-direction
title: "The new site's look: a card-stunt stand in the logo's blue"
category: decision
status: active
tags: [design, home-page, brand]
created: "2026-12-22T22:16:58"
updated: "2026-12-23T14:45:50"
---

<!-- compiled_truth -->
<current best understanding — replace this with the real content>

## Timeline

- time: 2026-12-22T22:16:58
  kind: decision
  summary: "Owner picked the card-stunt direction for the home page on 2026-12-22; logos fixed, colours stay with the logo's blue and grey"
  source: "owner answers and decision page, 2026-12-22"
  affects: [site-design-direction]

- time: 2026-12-23T00:25:37
  kind: reversal
  summary: "Owner reversed two points (2026-12-23): the graph-paper ground with drifting cards is replaced by a light particle background (reference: futuristic-creative-82.aura.build, but a small 2D canvas, not WebGL), because the squares blended with the text; and the site gets a light and a dark mode with a header switch. The logo is still fixed: in dark mode the header stays a white bar so the logo is shown unchanged. The hero card stand and admission band stay blue in both modes."
  source: "owner, chat 2026-12-23"
  affects: [site-design-direction]

- time: 2026-12-23T14:14:58
  kind: decision
  summary: "Owner decided (2026-12-23): a first-time visitor sees a card-stunt intro of about five seconds over the page, once per browser and skippable. The stand flips through six pictures (medicine, clinical, engineering, AI, data, bioinformatics) and lands on the logo. It is made with Clayzo and played live with the WebGL player. It is a written exception to the 500ms motion rule. Rejected: a separate landing page with an Enter button, replay on every visit, a video export, hand-coded canvas."
  source: "owner, chat 2026-12-23"
  affects: [site-design-direction]

- time: 2026-12-23T14:45:50
  kind: decision
  summary: "Hero card stand no longer wipes column by column: every card flips on its own (300ms, edge-on halfway) on a rotating cue (ripple, snap, diagonal, rows); a change takes 800ms. Stays hand-coded canvas, not Clayzo, because it spells live Thai and English text at any size."
  source: "owner request 2026-12-23: make the card stunt more stunning and realistic"
  affects: [site-design-direction]
