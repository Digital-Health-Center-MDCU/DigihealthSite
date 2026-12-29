---
title: "The home page video block plays the program's own YouTube intro video; the 3D film drawn in the page is no longer shown"
author: BliztRipper
date: 2026-12-29
branch: main
cost: { minutes: 59, tokens: 272201 }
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
  - ".github/workflows/pages.yml"
  - "app/[lang]/intro.tsx"
  - "app/[lang]/layout.tsx"
---

## Decided
On 2026-12-29 the owner asked for the program's own intro video on YouTube (Digital Health Center Chula channel) to take the place of the 45-second 3D film in the home page video block, on both the Thai and English pages. It starts at 1:25 because the owner's link did. The block has only a heading and the player: the "video is in English" note and the fold-out transcript described the old film and were removed.
On 2026-12-29 the owner chose GitHub Pages for the site, at the github.io project address for now, and chose to make the repository public so that Pages works on the organization's Free plan. Every push to main publishes it. The normal server build is unchanged; Pages gets a separate static-export mode.

## Tried and ruled out
Keeping the 3D film as the block's content: the owner replaced it. Its code was left in the repo unwired, because it was never committed and deleting it could not be undone; the owner has been asked whether to delete it.
- Upgrading the organization to a paid plan to keep the repo private: the owner picked the free route.
- Another host that runs Next.js as-is (redirects included): the owner asked for GitHub Pages.
- The program's own domain as the address: not now, it needs a DNS change by whoever runs that domain.
- Exporting without trailing slashes: the export then has th.html beside a th/ folder, a request for /th is sent to the folder, and the page is lost.

## Watch out
- The embed needs `referrerPolicy="strict-origin-when-cross-origin"`, or YouTube can refuse to play it.
- Nobody on the agent side watched the video, so the page says nothing about its language. Add a note only when the owner confirms it.
- The heading wording ("วิดีโอแนะนำหลักสูตร" / "Introduction to the program") was chosen by the agent, not the owner.

In the code:
- app/[lang]/program-video.tsx: iframe to https://www.youtube-nocookie.com/embed/4rbLItJWFps?start=85
- app/[lang]/dictionaries/th.ts, en.ts: `video` now holds only `title`
- Unwired, still present: app/[lang]/program-film.tsx, app/[lang]/film-scene.ts, video/, test/video-film.test.ts, test/video-script.test.ts, the `.film` rules in app/[lang]/program-video.css, the `three` dependency
- tests/web.e2e.ts: one test per language checks the iframe sits between the hero and the program section
- On Pages there is no server: the redirects from the old WordPress addresses do not exist, and pictures are served as files, not resized.
- A plain link or fetch to a site path does not get the repo path added by Next.js. Only next/link does. Menu links, the intro file and the "full size" poster link had to be fixed by hand; any new one must be too.
- next/image also does not add the repo path; a custom loader does it for every picture in the export.
- The canonical address in the page metadata still points at the program's domain, not github.io.
- Check the export locally under the repo path, not at the root, or path mistakes do not show.

- next.config.ts: `STATIC_EXPORT=true` selects `output: "export"`, `trailingSlash: true`, `basePath` from `NEXT_PUBLIC_BASE_PATH`, custom image loader
- app/base-path.ts: `basePath`, `pageHref()`; image-loader.ts; public/index.html (opens /th/ in place of the redirect)
- .github/workflows/pages.yml: configure-pages gives the base path; uploads `out/`
- Local build: `STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/DigihealthSite pnpm run build`
- Live: https://digital-health-center-mdcu.github.io/DigihealthSite/
