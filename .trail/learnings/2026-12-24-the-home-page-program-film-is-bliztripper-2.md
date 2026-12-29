---
title: The home page program film is points of light drawn live in 3D at no cost; it must not repeat the card stunt
author: BliztRipper
date: 2026-12-24
branch: main
cost: { minutes: 15, tokens: 114906 }
id: l-8bccf3a8
scope: repo
status: active
replaces: l-aeae2e16
src: agent
touches:
  - video/film.ts
  - "app/[lang]/film-scene.ts"
  - test/video-film.test.ts
  - DESIGN.md
  - tests/web.e2e.ts
---

## Decided
- The program film on the home page is drawn live in the page in 3D, with no video file and at no cost.
- Its subject is "data becoming care": points of light form a heartbeat, two spheres that become one, a network, six columns, a city with hospitals, then the logo. The owner chose this because the hero right above the film already shows the card stunt.
- The whole film is one function of time: it draws the frame for a given second. Pause, replay and the tests' jump to a second rest on that.

## Tried and ruled out
- A flat motion-graphics cut exported as an MP4: rejected by the owner as not cinematic. Its export also dropped every picture without a warning when drawn on the GPU, so check an exported video on frames taken from the file itself.
- Paid generation (Higgsfield, picture credits): the owner needs no cost.
- A 3D card stunt with generated students: built in full and working, then dropped. The owner asked why the film stuck to the card stunt. A site's signature is not automatically the subject of everything on it; offer other subjects before building.
- Filling a shape's inside with points (the city): it was a blur. Drawing only its edges reads.

## Watch out
- The film is only built when its block comes within 400px of the screen. On the Thai page the block is further down, so a browser test must scroll to it first.
- A jump to a second while the film plays must call off the frame already queued, or the old clock draws over the jump.
- Going to the same address again in a browser does not reload the page, so anything a check added to the page is still there in the next screenshot.
- Only one `next dev` runs per folder. When the owner's is up on port 3000, use it.

In the code:
- `video/script.ts` (words), `video/film.ts` (direction: `BEATS`, `cloud`, `flightAt`, `litAt`, `cameraAt`, `captionsAt`), `app/[lang]/film-scene.ts` (three.js 0.188 `Points`), `app/[lang]/program-film.tsx` (frame, button, clock, `film:seek` test hook), `app/[lang]/program-video.tsx` (page block).
- Rules: "Program film" in `DESIGN.md`. Design: `docs/superpowers/specs/2026-12-24-program-video-design.md`. Decision record: `brain/pages/home-program-video.md`.
- Tests: `test/video-film.test.ts`, `test/video-script.test.ts`, and the film tests at the end of `tests/web.e2e.ts`.
