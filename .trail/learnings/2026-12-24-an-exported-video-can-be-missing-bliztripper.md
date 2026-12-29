---
title: "An exported video can be missing every picture with no warning, so check frames taken from the video file itself"
author: BliztRipper
date: 2026-12-24
branch: main
cost: { minutes: 59, tokens: 399624 }
id: l-1ab1fb34
scope: repo
status: active
src: agent
touches:
  - docs/superpowers/specs/2026-12-24-program-video-design.md
  - docs/superpowers/plans/2026-12-24-program-video.md
  - test/video-script.test.ts
  - video/script.ts
  - test/video-document.test.ts
  - video/cards.ts
  - video/scenes.ts
  - video/document.ts
  - video/build.ts
  - DESIGN.md
---

## Decided
- The program video is exported with the drawing forced onto the CPU. With the default setting the export chose the GPU in a headless browser, and the finished MP4 had no logo and no student photos. The export still reported zero errors and zero warnings.
- After any export, pull a few frames out of the MP4 and look at them. That is the only check that showed the problem.
- The owner saw the first cut of the home page program video (flat blue cards, text and three student photos) and rejected the look on 2026-12-24: it must be an animation that looks like a cinematic movie.
- The owner picked the direction "the card stunt as a real place, filmed": a 3D stand of cards with depth, light and a moving camera, as a 3D animation.
- "Student should be chula student" meant the Chulalongkorn students in the video are to be generated, not taken from photos of real students.
- Unchanged: on the home page under the card stunt, on both language pages, English only, 16:9, a real MP4 in the browser's own player, words taken whole from the English page copy.

## Tried and ruled out
- Trusting single frames rendered straight from the animation document, or the motion review: both draw the pictures correctly, so they looked fine while the MP4 was wrong.
- Trusting the file size limit: a video with no pictures is smaller, so it passes.
- A flat motion-graphics cut in the site's card style: built in full, then rejected by the owner as not cinematic.
- Real student photos from the site's articles: the owner wants generated students instead.

## Watch out
- A sign of it: the MP4 was exactly the same size across three exports although the photo layout had changed.
- With the photos drawn, the default quality came to 7.3 MB, over the 6 MB limit, so the quality is set lower.

In the code:
- `video/build.ts`: `clayzo export ... --backend cpu --quality 75`; clayzo 0.3.28.
- Check: `ffmpeg -ss 36 -i public/video/program.mp4 -frames:v 1 frame.png`, and the same at a time when the logo is on screen (44).
- Ask what a visual brief means before building: "student should be chula student" was read as a rule about real photos and cost a whole build.
- Generated students should read as animated-film characters, not as photographs of real people, and should not show the Phra Kiao emblem close up. This is the agent's proposal, not yet confirmed by the owner.
- Picture generation is paid from the Clayzo workspace's credits; it held 50 credits on 2026-12-24, about five pictures.

- The block sits in `app/[lang]/page.tsx` (`HomePage`), between the hero and the program section; its rules are in `DESIGN.md` under "Program video".
- Design: `docs/superpowers/specs/2026-12-24-program-video-design.md` (written for the flat cut; to be revised).
- Decision record: `brain/pages/home-program-video.md`.
- Flat cut source: `video/`; page block: `app/[lang]/program-video.tsx`.
