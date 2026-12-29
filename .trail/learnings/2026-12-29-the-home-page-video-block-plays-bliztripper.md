---
title: "The home page video block plays the program's own YouTube intro video; the 3D film drawn in the page is no longer shown"
author: BliztRipper
date: 2026-12-29
branch: main
cost: { minutes: 5, tokens: 91843 }
id: l-d9ecdb4a
scope: repo
status: active
replaces: l-8bccf3a8
src: agent
touches:
  - "app/[lang]/program-video.tsx"
  - "app/[lang]/program-video.css"
  - "app/[lang]/dictionaries/th.ts"
  - "app/[lang]/dictionaries/en.ts"
  - test/home-content.test.ts
  - tests/web.e2e.ts
  - AGENTS.md
---

## Decided
On 2026-12-29 the owner asked for the program's own intro video on YouTube (Digital Health Center Chula channel) to take the place of the 45-second 3D film in the home page video block, on both the Thai and English pages. It starts at 1:25 because the owner's link did. The block has only a heading and the player: the "video is in English" note and the fold-out transcript described the old film and were removed.

## Tried and ruled out
Keeping the 3D film as the block's content: the owner replaced it. Its code was left in the repo unwired, because it was never committed and deleting it could not be undone; the owner has been asked whether to delete it.

## Watch out
- The embed needs `referrerPolicy="strict-origin-when-cross-origin"`, or YouTube can refuse to play it.
- Nobody on the agent side watched the video, so the page says nothing about its language. Add a note only when the owner confirms it.
- The heading wording ("วิดีโอแนะนำหลักสูตร" / "Introduction to the program") was chosen by the agent, not the owner.

In the code:
- app/[lang]/program-video.tsx: iframe to https://www.youtube-nocookie.com/embed/4rbLItJWFps?start=85
- app/[lang]/dictionaries/th.ts, en.ts: `video` now holds only `title`
- Unwired, still present: app/[lang]/program-film.tsx, app/[lang]/film-scene.ts, video/, test/video-film.test.ts, test/video-script.test.ts, the `.film` rules in app/[lang]/program-video.css, the `three` dependency
- tests/web.e2e.ts: one test per language checks the iframe sits between the hero and the program section
