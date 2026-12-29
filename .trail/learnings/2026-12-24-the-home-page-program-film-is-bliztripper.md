---
title: The home page program film is drawn live in 3D in the browser at no cost; an exported flat video and paid generation were both dropped
author: BliztRipper
date: 2026-12-24
branch: main
cost: { minutes: 39, tokens: 372695 }
id: l-aeae2e16
scope: repo
status: active
replaces: l-1ab1fb34
src: agent
touches:
  - docs/superpowers/specs/2026-12-24-program-video-design.md
  - docs/superpowers/plans/2026-12-24-program-video.md
  - video/scenes.ts
  - test/video-film.test.ts
  - video/film.ts
  - "app/[lang]/film-scene.ts"
  - "app/[lang]/program-film.tsx"
  - DESIGN.md
---

## Decided
- The program film on the home page is drawn live in the page in 3D, with no video file. The owner wanted a cinematic 3D animation of the card stunt with generated students, and wanted it to cost nothing.
- The students are simple figures built in code (white shirt, head, dark hair), not photos of real people.
- Cards are held upright in front of each student on steep tiers, so the stand reads as rows of people.
- The whole film is one function of time: it draws the frame for a given second. Pause, replay and the tests' jump to a second all rest on that.

## Tried and ruled out
- A flat motion-graphics cut in the site's card style, exported as an MP4: built in full, then rejected by the owner as not cinematic. Its export also dropped every picture without a warning when the drawing ran on the GPU, so an exported video must be checked on frames taken from the file itself.
- Paid generation (Higgsfield, picture credits): the owner needs no cost. One video clip was estimated at 22.5 to 35 credits and the account held 0.1.
- Cards lying flat in the slope of the stand: from the camera it read as a tilted board, with the students hidden under it.
- Reading "student should be chula student" as "use real photos of program students". The owner meant generated students. Ask what a visual brief means before building.

## Watch out
- The film is only built when its block comes within 400px of the screen. On the Thai page the block is further down, so a browser test must scroll to it first or it waits forever.
- A jump to a second while the film plays must call off the frame already queued, or the old clock draws over the jump and the film goes on from the old second.
- A texture uploaded flipped leaves a setting behind on the canvas; a second renderer on the same canvas (hot reload, React's double mount in dev) then logs `texImage3D: FLIP_Y or PREMULTIPLY_ALPHA isn't allowed`. The sky texture is uploaded unflipped for this.
- Only one `next dev` runs per folder. When the owner's is up on port 3000, use it; a second one exits.

In the code:
- `video/script.ts` (words), `video/film.ts` (direction: `BEATS`, `stageAt`, `cameraAt`, `captionsAt`, `waveAt`), `app/[lang]/film-scene.ts` and `film-set.ts` (three.js 0.188), `app/[lang]/program-film.tsx` (frame, button, clock, `film:seek` test hook), `app/[lang]/program-video.tsx` (page block).
- Rules: "Program film" in `DESIGN.md`. Design: `docs/superpowers/specs/2026-12-24-program-video-design.md`. Decision record: `brain/pages/home-program-video.md`.
- Tests: `test/video-film.test.ts`, `test/video-script.test.ts`, and the film tests at the end of `tests/web.e2e.ts`.
- three.js is a lazy chunk of about 138 KB compressed; it is not in the page's first load.
