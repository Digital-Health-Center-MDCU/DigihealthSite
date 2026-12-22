# Project foundation PR: design

Date: 2026-12-22. Branch: `chore/project-foundation`. Target: `main`.

## Why

Only `README.md` and `.gitignore` are committed. All the tooling exists on one machine.
A new contributor, or their coding agent, should be able to clone the repo, be set up in
minutes, see the whole stack and why each tool is in it, and get the same checks on every
pull request.

## Goals

- A README that explains the project, its status, the quick start, the stack and the workflow.
- Onboarding files for someone who has just cloned the repo.
- CI that follows common good practice and passes on its own pull request.
- Everything the README describes is in the repo.

## Non-goals

- Site code, or a choice of site stack or hosting.
- A deploy pipeline. None exists yet, and none is invented here.
- Merging or changing PR #1 (React Doctor), beyond the checkout fix already pushed.

## Anti-goals

- Program facts (curriculum, fees, dates, faculty) that the owner has not supplied.
- CI jobs that fail by design.
- Local session files, state or secrets in the repo.

## Constraints

- **GitHub Free, private repo.** Required status checks, CODEOWNERS, CodeQL and dependency
  review are unavailable. CI reports a result but cannot block a merge.
- **SHA-256 repository.** `actions/checkout` must be v6.0.3 or newer. Every other tool in
  CI must be proven on this repo by the PR's own run, not assumed.
- **Owner's choice:** entrypoint files are onboarding docs; e2e keeps the web target only;
  the README lists all plugins, including the maintainers' Claude Code plugins; the workflow
  graph comes from the answer-me-with-html tool.

## Approaches

1. **One PR with everything (chosen).** The README is only true if the tooling it describes
   is in the repo, and CI needs `package.json` to run at all.
2. **Three stacked PRs (tooling, CI, docs).** Smaller reviews, but with one maintainer, no
   required checks and no site, it is ceremony.
3. **README-only PR.** Describes tools a contributor would not get on clone. Rejected.

For the workflow graph:

1. **Image rendered by answer-me-with-html (chosen, owner's request).** The page is rendered
   locally, the graph is captured as a PNG, and the draft source is committed next to it so
   anyone can re-render it.
2. **Mermaid block in the README.** Renders on GitHub with no image to keep in sync. Not
   chosen because the owner asked for the answer-me-with-html graph.

## Design

### README.md

1. What the project is: the existing one-line description, nothing added.
2. Status: no site code yet, stack not chosen.
3. Quick start: Node 24, `npm install`, `npm run check`.
4. Our stack, in three tables, each row: tool, what it does here, why we use it.
   - **In the repo** (you get these on clone): Biome, TypeScript, Lefthook, `node --test`,
     e2e (web), OpenSpec, Project Brain, Trail, the `check`, `e2e` and
     `modern-web-guidance` skills, the `content-reviewer` subagent, the Superpowers Flow
     config.
   - **On GitHub:** the CI workflow, Dependabot, PR Lens (installed, already commenting),
     React Doctor (PR #1, not merged yet, marked as such).
   - **Claude Code plugins the maintainers use** (optional for contributors): the plugins
     enabled for this project (superpowers, open-effort, ponytail, claude-mem, context-mode,
     harness, token-optimizer, playwright, vercel, flightdeck) and the global skills used on
     this repo (answer-me-with-html, security-audit, graphify, 100x, context7). Installed
     but disabled plugins are left out.
   - The "why" text is taken from each tool's own description and from how it is used in
     this repo. The owner corrects it in review.
5. How we work: the workflow graph, then the same steps in a short list.
6. What CI checks, and the note that it cannot block a merge on the current plan.
7. Links: `CONTRIBUTING.md`, `AGENTS.md`.

### Workflow graph

Steps: propose (OpenSpec) → branch → build with the agent → commit (pre-commit: lint,
typecheck, test) → pull request → CI, PR Lens, React Doctor → review → merge to `main` →
deploy. The deploy step is drawn dashed and labelled "not set up yet".

Files: `docs/workflow.png` and its source draft `docs/workflow.am.md`.

### Onboarding files

- `CONTRIBUTING.md`: setup, the workflow, commit style (Conventional Commits, as the
  existing commits use), the pull request checklist, where decisions go (brain, OpenSpec).
- `.nvmrc` with `24`, and `engines.node` in `package.json`.
- `.github/pull_request_template.md`: what changed, why, how it was checked.

### CI

`ci.yml`, on pull requests and pushes to `main`:

- `contents: read` only, a timeout on every job, superseded runs cancelled.
- Every action pinned to a commit hash with a version comment. Node read from `.nvmrc`.
- Jobs: **check** (`npm ci`, lint, typecheck, test), **audit**
  (`npm audit --audit-level=high`), **secrets** (gitleaks over the full history, pinned
  version, run from its container, since its Action needs a paid licence for organisations),
  **workflows** (actionlint).

`dependabot.yml`: weekly, grouped updates for npm and GitHub Actions.

`e2e.yml`: the web job only, run by hand (`workflow_dispatch`) until a site exists.

### e2e clean-up

`e2e.config.ts` keeps the web target. `tests/mobile.e2e.ts`, `tests/desktop.e2e.ts`, and the
`@e2e-dev/mobile` and `@e2e-dev/desktop` dependencies are removed.

### What is committed

Everything now untracked, except local state. Added to `.gitignore`: `.claude/memory/`,
`.claude/sessions/`, `.claude/state/`, `.claude/settings.local.json`. The Trail learning
about `actions/checkout` goes in.

## Left to the builder

- Wording of the README and `CONTRIBUTING.md`, within the rules above.
- How the PNG is captured from the rendered page.
- The exact pinned versions of gitleaks and actionlint.

## Not included

A commit-message or PR-title format check, zizmor, CODEOWNERS, a licence file, badges.
