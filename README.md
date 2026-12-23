# DigihealthSite

The official website of the **Master of Science Program in Digital and AI Technologies in Health
Systems** (Interdisciplinary Program), Chulalongkorn University, run by the Digital Health Center,
Faculty of Medicine. It serves prospective students, current students and faculty, in Thai and
English.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Development tooling](#development-tooling)
- [How we work](#how-we-work)
- [What CI checks](#what-ci-checks)

## Features

- **Bilingual.** Every page exists in Thai (`/th`) and English (`/en`); `/` redirects to `/th`.
  The English copy is type-checked against the Thai copy, so a missing translation fails the build.
- **Program home page.** The program, its curriculum, committee and frequently asked questions.
- **Student work.** One article page per project at `/<lang>/work/<slug>`.
- **Light and dark mode.** Follows the device setting, with a button to pin either mode.
- **Accessible by default.** Semantic HTML, keyboard navigation, a skip link, and motion that
  stops when the visitor asks for reduced motion.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router) with [React](https://react.dev) 19 |
| Language | [TypeScript](https://www.typescriptlang.org), strict mode |
| Styling | Plain CSS with design tokens in `app/globals.css`; no CSS framework |
| Lint and format | [Biome](https://biomejs.dev) |
| Tests | Node's test runner (unit) and [e2e](https://github.com/e2e-inc/e2e) (browser) |
| Package manager | [pnpm](https://pnpm.io), version pinned in `package.json` |

Hosting has not been chosen yet.

## Getting started

You need [Node.js](https://nodejs.org) 24 (pinned in `.nvmrc`) and [pnpm](https://pnpm.io). Run
`corepack enable` once and the pnpm version pinned in `package.json` is used.

```bash
pnpm install     # installs the dependencies and the pre-commit hook
pnpm run dev     # starts the site at http://localhost:3000
```

New here? Read [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents start at [AGENTS.md](AGENTS.md).

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm run dev` | Starts the development server at http://localhost:3000. |
| `pnpm run build` | Builds the site for production. |
| `pnpm run start` | Serves the production build. |
| `pnpm run check` | Runs lint, typecheck and the unit tests. Run it before opening a pull request. |
| `pnpm run lint` | Checks lint and formatting with Biome. |
| `pnpm run format` | Formats the files with Biome. |
| `pnpm run typecheck` | Type-checks with TypeScript. |
| `pnpm test` | Runs the unit tests. |
| `pnpm run test:e2e` | Runs the browser tests. Starts the site itself, or uses one already running at `APP_URL` (default http://localhost:3000). |
| `pnpm run intro:build` | Rebuilds the intro animation in `intro/` into `public/intro.clayzo`. Run it after changing `intro/` and commit the file. |

## Project structure

```text
app/
  globals.css        design tokens, base styles, header and footer
  [lang]/            the pages, one tree for both languages
    dictionaries/    all site copy: th.ts and en.ts
    work/            student work articles
public/              logos, photos and article images
test/                unit tests
tests/               browser (e2e) tests
openspec/            change proposals and accepted specs
brain/               the Project Brain: lasting decisions and constraints
docs/                the workflow graph and design notes
```

Product facts are in [PRODUCT.md](PRODUCT.md) and the design system is in [DESIGN.md](DESIGN.md).
Program facts (curriculum, fees, dates, faculty) come from the program owner and are never guessed.

## Development tooling

### In the repository

The project's tools install with `pnpm install`. For OpenSpec, the Project Brain and Trail, the files
are in the repository but their command-line tools are separate; see
[CONTRIBUTING.md](CONTRIBUTING.md#optional-tools).

| Tool | What it does here | Why we use it |
| --- | --- | --- |
| [pnpm](https://pnpm.io) | Installs the dependencies and runs the scripts (`pnpm install`, `pnpm run check`). | The one package manager for this project; its version is pinned in `package.json`. |
| [Biome](https://biomejs.dev) | Lints and formats the code (`pnpm run lint`, `pnpm run format`). | One fast tool for both jobs, with one config file. |
| [TypeScript](https://www.typescriptlang.org) | Type-checks in strict mode, no emit (`pnpm run typecheck`). | Catches mistakes before the code runs. |
| Node's test runner | Runs the tests in `test/` (`pnpm test`). | Built into Node, so there is no test framework to install. |
| [Lefthook](https://lefthook.dev) | Runs lint, typecheck and tests before every commit. | A broken change is stopped on your machine, not in review. |
| [e2e](https://github.com/e2e-inc/e2e) | Browser tests for the site (`pnpm run test:e2e`). | The pages are checked the way a visitor uses them. |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | Holds change proposals and accepted specs in `openspec/`. | A feature is agreed in writing before it is built. |
| [Project Brain](https://github.com/mindmuxai/brain.md) | Keeps lasting decisions, requirements and limits in `brain/`. See `BRAIN.md`. | The reasons behind the project survive after the chat that produced them. |
| [Trail](https://github.com/trailhq/Trail-Code) | Keeps what coding sessions worked out in `.trail/learnings/`. | The next session, yours or a teammate's, does not dig for the same answer again. |
| `AGENTS.md` and `CLAUDE.md` | The project overview, commands and rules that coding agents read first. | Every agent starts from the same facts. |
| `.claude/` rules | Scoped rules for the brain and OpenSpec files. | An agent gets the right rule when it opens those files. |
| `check` skill and command | Runs all three checks for an agent. | One name for "prove it works". |
| [`modern-web-guidance`](https://github.com/GoogleChrome/modern-web-guidance) skill | Current web platform guidance from the Chrome team. | Site code follows today's HTML, CSS and browser APIs, not outdated habits. |
| [`e2e`](https://github.com/e2e-inc/e2e) skill | Teaches an agent to write and run e2e tests. | Tests are written the way the tool expects. |
| `content-reviewer` subagent | Flags any claim about the program that has no source from the owner. | Curriculum, fees, dates and faculty are never guessed. |
| Superpowers Flow (`.claude/open-effort.json`) | Sets the stages for larger changes: brainstorm, plan, build, review, finish. It only takes effect with the superpowers and open-effort plugins listed below. | Bigger changes get a design and a review, not just code. |

### On GitHub

| Tool | What it does here | Why we use it |
| --- | --- | --- |
| CI (`.github/workflows/ci.yml`) | Runs the checks below on every pull request and every push to `main`. | Every change is checked the same way, on a clean machine. |
| [Dependabot](https://docs.github.com/code-security/dependabot) | Opens a weekly pull request for package and GitHub Actions updates. | Dependencies do not quietly fall behind. |
| [PR Lens](https://prlens.dev) | Comments on each pull request with a map of the change and a code review. | A reviewer understands the change before reading the diff. |
| [React Doctor](https://github.com/millionco/react-doctor) | Scans React code for security, performance and correctness problems. | Problems in the components are caught before review. |

### Claude Code plugins the maintainers use

These are optional. They live on each person's machine, not in this repository, and the project
works without them. They are listed so you know what the maintainers' agents run with.

| Plugin | What it does | Why we use it |
| --- | --- | --- |
| [superpowers](https://github.com/obra/superpowers) | Skills for brainstorming, planning, test-driven development, debugging and review. | It supplies the stages of our Superpowers Flow. |
| [open-effort](https://github.com/JakkapatB/open-effort) | Sets the agent's effort to fit the work, stage by stage. | It runs the flow in `.claude/open-effort.json`. |
| [ponytail](https://github.com/DietrichGebert/ponytail) | Pushes the agent toward the smallest change that fully works. | Less code to review and maintain. |
| [claude-mem](https://github.com/thedotmack/claude-mem) | Persistent memory across agent sessions. | A new session starts where the last one stopped. |
| [context-mode](https://github.com/mksglu/context-mode) | Keeps large command output out of the conversation. | Long sessions stay within the model's context. |
| [harness](https://github.com/Chachamaru127/claude-code-harness) | A plan, work and review harness for solo developers. | Enabled in the maintainers' sessions; it tracks and guards what a session changes. |
| [token-optimizer](https://github.com/alexgreensh/token-optimizer) | Audits and trims context window usage. | Lower cost per session. |
| playwright | Lets the agent drive a browser. | The agent can look at a page instead of guessing. |
| [vercel](https://github.com/vercel/vercel-plugin) | Tools for building and deploying on Vercel. | Available to the maintainers. Hosting for this site is not chosen yet. |
| [flightdeck](https://github.com/scasella/claude-flightdeck) | A live dashboard of what the agent is doing. | The maintainer can watch a session's steps and permission checks. |
| [briefproof](https://github.com/dmitribogatenkov/briefproof) | Turns a brief into numbered requirements and checks each one against the finished work. | What was asked for is verified line by line, not assumed. |

Skills and tools used on this repository alongside those plugins:

| Tool | What it does | Why we use it |
| --- | --- | --- |
| [answer-me-with-html](https://github.com/QingYunA/answer-me-with-html) | Turns an answer into a one-page visual explainer. | It drew the workflow graph below. |
| [security-audit](https://github.com/cloudflare/security-audit-skill) | Multi-phase security review with verified findings. | For security reviews of the site code. |
| graphify | Turns code and documents into a knowledge graph. | For questions about how the codebase fits together. |
| [100x](https://github.com/DeadInternetStudios/100x-engineer-skill) | Runs a brief through to a reviewed prototype. | Used to set the model roles for this project. |
| Context7 | Fetches current library documentation. | The agent reads today's docs instead of relying on memory. |

## How we work

![How a change moves from proposal to merge: propose, branch, build, commit, pull request, checks, review, merge, and a deploy step that is not set up yet](docs/workflow.png)

1. **Propose** the change as an OpenSpec change.
2. **Branch** off `main`.
3. **Build** it, by hand or with a coding agent.
4. **Commit.** The pre-commit hook runs lint, typecheck and the tests.
5. **Open a pull request.**
6. **Checks run** on GitHub: CI, PR Lens and React Doctor.
7. **Review.**
8. **Merge** to `main`.
9. **Deploy.** Not set up yet. Hosting has not been chosen.

The graph's source is `docs/workflow.am.md`. Re-render it with answer-me-with-html when the
workflow changes.

## What CI checks

| Job | What it runs |
| --- | --- |
| `check` | `pnpm install --frozen-lockfile`, lint, typecheck, tests, production build |
| `audit` | `pnpm audit --audit-level=high` |
| `secrets` | gitleaks over the full history |
| `workflows` | actionlint on the workflow files |

A second workflow, `e2e.yml`, starts the site and runs the browser tests on every pull request
and every push to `main`.

Every action is pinned to a commit hash. The CI and e2e workflows have read-only permissions.
React Doctor can also write comments and statuses on pull requests, so its npm version is pinned
in `.github/workflows/react-doctor.yml`.

This is a private repository on GitHub's free plan, so a failing check **cannot block a merge**.
Do not merge on red.

The repository uses Git's SHA-256 commit format, so `actions/checkout` must stay at v6.0.3 or newer.
A test in `test/harness.test.mjs` fails if a workflow uses an unpinned action or an older checkout.
Dependabot updates the pinned actions, but not the gitleaks and actionlint images in `ci.yml`;
bump those by hand.
