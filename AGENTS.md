# DigihealthSite

## Project overview

Main website for the Master of Science Program in Digital and AI Technologies in Health Systems.
Audience: prospective students, current students and faculty.

## Current state

The site is a Next.js 16 app (App Router, React 19) in `app/`. It has the home page in Thai (`/th`) and English (`/en`), and one article page per student work item at `/<lang>/work/<slug>`; `/` redirects to `/th`. Article text and images are in `app/[lang]/work/` (`articles.ts`, `articles-th.ts`, `articles-en.ts`) and `public/work/`. Product facts (audience, positioning, languages, constraints) are in `PRODUCT.md`. The repo also holds planning scaffolding and its own checks:

- `app/[lang]/` — the pages. `dictionaries/th.ts` and `en.ts` hold all copy; `en.ts` is typed against `th.ts`, so a missing key fails the type check.
- `app/globals.css` — the design tokens, base styles, header and footer (plain CSS, no framework). Colours are light and dark pairs; `app/[lang]/theme.css`, `theme-switch.tsx` and `particles.tsx` hold the mode button and the dot-field background. Home page styles are in `app/[lang]/hero.css` and `app/[lang]/sections.css`; the sections below the hero are components in `app/[lang]/sections.tsx`.
- `public/` — logos and photos taken from the old site.
- `openspec/` — spec-driven change proposals (`changes/`) and accepted specs (`specs/`).
- `brain/` and `BRAIN.md` — the Project Brain: durable decisions, requirements and constraints.
- `.trail/` — Trail learnings and code map.
- `.claude/` — Claude Code settings, rules, skills, commands and subagents.
- `test/` — tests that guard the agent setup.
- `tests/` — e2e tests (web). The runner starts the site itself; CI runs them on every pull request (`.github/workflows/e2e.yml`).
- `docs/` — the workflow graph and design notes.
- `legacy-site/` — removed by the owner on 2026-12-23. It was a mirror of the old site (digihealth.md.chula.ac.th), taken 2026-12-22, and the source of every program fact on the new site. It is still in git history (last present in commit `07cafa5`); `node scripts/scrape-legacy-site.mjs` re-creates it while the old site is online. The images the new site uses are already in `public/`.
- `CONTRIBUTING.md` — setup and workflow for people.

## Build and test commands

- `pnpm install` — install tools and the pre-commit hook (lefthook). pnpm is the package manager; do not use npm or yarn here.
- `pnpm test` — run the tests (`node --test`).
- `pnpm run lint` — Biome lint and format check.
- `pnpm run format` — Biome format, writes files.
- `pnpm run typecheck` — TypeScript, strict, no emit.
- `pnpm run check` — all three checks. Run it before calling work done.
- `pnpm run test:e2e` — e2e tests. Starts the site itself, or uses one already running at `APP_URL`.
- `pnpm run intro:build` — rebuilds the intro animation (`intro/`) into `public/intro.clayzo`. Run it after any change under `intro/` and commit the result; a test fails when the file is stale.

- `pnpm run dev` — Next.js dev server at http://localhost:3000.
- `pnpm run build` — production build.
- `pnpm run start` — serve the production build.
- `STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/DigihealthSite pnpm run build` — the GitHub Pages build: a static export in `out/`. `.github/workflows/pages.yml` runs it on every push to `main` and publishes it. In this mode pages are folders (`/th/`), pictures are not resized, and the redirects in `next.config.ts` do not exist; `public/index.html` opens the Thai site instead. A plain link or `fetch` to a site path must go through `app/base-path.ts`.

## Conventions

- Propose a feature as an OpenSpec change before building it.
- Never hand-edit `brain/`; use the `brain` CLI (see below).
- Never commit secrets. `.env*` files are git-ignored and agents may not read them.
- Program facts (curriculum, fees, dates, faculty) come from the owner. Never invent them.
- Scoped rules live in `.claude/rules/`.

<!-- BEGIN brain.md -->
## Project Brain

This project keeps a **Project Brain**: a persistent memory layer of its durable decisions, requirements, and constraints. Read `./BRAIN.md` for the full read/write contract.

The `brain` CLI is not guaranteed to be on `PATH`. From the project root, invoke it as `node <brain-page-skill-dir>/bin/brain.mjs <subcommand> [flags]`, resolving `<brain-page-skill-dir>` to the installed `brain-page` skill directory.

Maintain the brain as part of normal coding work — not as a separate task. While discussing or implementing features:
- **Start of a task:** load relevant context with the `brain` CLI (`list-pages`, `read-page`, `read-root`). Prefer a narrow read over scanning everything.
- **When a decision, requirement, constraint, or durable insight settles** (in chat or while coding): capture it immediately via the `brain` CLI. Do not wait to be asked and do not batch it for later.
- **Language:** write compiled_truth, root pages, and timeline summaries in the user's working language, and pass `--summary` in that language on `create-page` and `update-truth`.
- **Pure implementation with no new decision:** do not write to the brain.
- **When overturning a prior conclusion:** update the page (`update-truth` and/or `append-timeline` with `kind: reversal`, or `archive-page`).
- Only store what will still matter in six months and is hard to reconstruct from the code alone.
- Never hand-edit brain files. If a brain MCP server is connected and authenticated, prefer it; otherwise use the `brain` CLI.

The brain skills (`brain-setup`, `brain-page`, `brain-ingest`, `brain-bootstrap`) are installed in your global skills directory. To scaffold a new project, run `node <brain-page-skill-dir>/bin/brain.mjs init` from its root.

If native notes/history are available, keep relevant brain page IDs and unresolved task state in notes; search history for earlier task evidence. After context rollover, re-read relevant pages through the CLI for current project facts. Do not copy task history into the brain.
<!-- END brain.md -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
