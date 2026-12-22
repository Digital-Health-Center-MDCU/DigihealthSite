# DigihealthSite

## Project overview

Main website for the Master of Science Program in Digital and AI Technologies in Health Systems.
Audience: prospective students, current students and faculty.

## Current state

No site code yet. The stack is chosen (Next.js) but not installed. Product facts (audience, positioning, languages, constraints) are in `PRODUCT.md`. The repo holds planning scaffolding and its own checks:

- `openspec/` — spec-driven change proposals (`changes/`) and accepted specs (`specs/`).
- `brain/` and `BRAIN.md` — the Project Brain: durable decisions, requirements and constraints.
- `.trail/` — Trail learnings and code map.
- `.claude/` — Claude Code settings, rules, skills, commands and subagents.
- `test/` — tests that guard the agent setup.
- `tests/` — e2e tests (web). They need a running site, so they do not run yet.
- `docs/` — the workflow graph and design notes.
- `legacy-site/` — a mirror of the old site (digihealth.md.chula.ac.th), taken 2026-12-22, as source material for the revamp: `mirror/` (pages and assets as served), `text/` (plain text per page), `inventory.json` (one row per URL). Read-only reference; re-create it with `node scripts/scrape-legacy-site.mjs`.
- `CONTRIBUTING.md` — setup and workflow for people.

## Build and test commands

- `pnpm install` — install tools and the pre-commit hook (lefthook). pnpm is the package manager; do not use npm or yarn here.
- `pnpm test` — run the tests (`node --test`).
- `pnpm run lint` — Biome lint and format check.
- `pnpm run format` — Biome format, writes files.
- `pnpm run typecheck` — TypeScript, strict, no emit.
- `pnpm run check` — all three checks. Run it before calling work done.
- `pnpm run test:e2e` — e2e tests. Needs a running site at `APP_URL`.

There is no build or dev server yet. When Next.js is installed, add its commands here in the same
change. Do not guess commands.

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
