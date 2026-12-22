# Project Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One pull request that puts the tooling in the repo, with a README, onboarding files and hardened CI, so a new contributor can clone and be set up in minutes.

**Architecture:** No site code. The existing untracked tooling is committed as it is, minus local state. Docs and CI config are added on top. One test guards the CI rule this repo has already been bitten by.

**Tech Stack:** Node 24, npm, Biome, TypeScript, `node --test`, Lefthook, e2e (web), GitHub Actions, Dependabot, gitleaks, actionlint, answer-me-with-html.

**Spec:** `docs/superpowers/specs/2026-12-22-project-foundation-design.md`

## Global Constraints

- Branch `chore/project-foundation`, target `main`. Conventional Commit messages.
- The repo uses SHA-256 commits: `actions/checkout` must be v6.0.3 or newer.
- Every `uses:` in a workflow is pinned to a 40-character commit hash with a `# vX.Y.Z` comment.
- GitHub Free, private: no CODEOWNERS, CodeQL, dependency review or required checks.
- No program facts beyond the existing one-line description. No invented deploy target.
- Never commit `.claude/memory/`, `.claude/sessions/`, `.claude/state/`, `.claude/settings.local.json`, `.env*`.
- Never hand-edit `brain/`; use the `brain` CLI.
- `npm run check` passes before every commit.

## Review Focus

1. **A CI tool cannot read a SHA-256 repo** (gitleaks, actionlint, Dependabot). Expected: each job is green on this PR's own run. Pinned by Task 7.
2. **A generated workflow brings back an unpinned or old action.** Expected: `npm test` fails. Pinned by the test in Task 3.
3. **Local state or a secret is committed.** Expected: the staged file list holds none. Pinned by Task 1 step 3 and the gitleaks job.
4. **`npm ci` fails on a clean machine** after the dependency removal. Expected: it installs from the lockfile. Pinned by Task 2 step 4.
5. **The README names a tool that is not in the repo, or misses one.** Expected: every row is true on a fresh clone. No automated test; checked by hand in Task 6 step 3 and in review.

---

### Task 1: Commit the existing tooling, minus local state

**Files:**
- Modify: `.gitignore`
- Add as they are: `.agents/`, `.claude/` (rules, skills, commands, agents, `settings.json`, `open-effort.json`), `.mcp.json`, `.trail/`, `AGENTS.md`, `BRAIN.md`, `CLAUDE.md`, `biome.json`, `brain/`, `lefthook.yml`, `openspec/`, `package.json`, `package-lock.json`, `skills-lock.json`, `test/`, `tsconfig.json`

- [ ] **Step 1:** Append to `.gitignore`: `.claude/memory/`, `.claude/sessions/`, `.claude/state/`, `.claude/settings.local.json`, under a one-line comment "Local agent state. Each machine has its own."
- [ ] **Step 2:** `git add` the paths above (not `.github/`, `e2e.config.ts`, `tests/`; later tasks own them).
- [ ] **Step 3:** Run `git diff --cached --name-only`. Expected: no path under `memory/`, `sessions/`, `state/`, no `settings.local.json`, no `.env`. Then `git diff --cached | grep -inE 'api[_-]?key|secret|token|password'`. Expected: no real credential.
- [ ] **Step 4:** Run `npm run check`. Expected: exit 0.
- [ ] **Step 5:** Commit: `chore: add project tooling and agent setup`.

### Task 2: Keep the web e2e target only

**Files:**
- Modify: `e2e.config.ts`, `package.json`, `package-lock.json`
- Delete: `tests/mobile.e2e.ts`, `tests/desktop.e2e.ts`

- [ ] **Step 1:** In `e2e.config.ts`, remove the `ios` and `macos` targets and the `mobile` and `desktop` imports. Keep the web target unchanged.
- [ ] **Step 2:** Delete the two test files. Run `npm uninstall @e2e-dev/mobile @e2e-dev/desktop`.
- [ ] **Step 3:** Run `npx e2e doctor`. Expected: only `[web]` checks, none failed (a missing model is a note, not a failure).
- [ ] **Step 4:** Run `npm ci` in a fresh clone of the branch in a temp folder. Expected: exit 0. Then `npm run check` in the project. Expected: exit 0.
- [ ] **Step 5:** Commit: `chore(e2e): keep the web target only`.

### Task 3: Harden CI

**Files:**
- Modify: `test/harness.test.mjs`, `.github/workflows/ci.yml`, `.github/workflows/e2e.yml`
- Create: `.github/dependabot.yml`, `.nvmrc`

**Interfaces:**
- Consumes: `.nvmrc` does not exist yet; this task creates it (content `24`) because `ci.yml` reads it.
- Produces: `.nvmrc`, used by Task 4's `engines` field and docs.

- [ ] **Step 1: Write the failing test** in `test/harness.test.mjs`:

```js
test("every workflow action is pinned to a commit hash", () => {
  const dir = join(root, ".github/workflows");
  for (const name of readdirSync(dir)) {
    const lines = readFileSync(join(dir, name), "utf8").split("\n");
    for (const line of lines.filter((l) => /^\s*-?\s*uses:/.test(l))) {
      assert.match(line, /uses: [\w./-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+/, `${name}: ${line.trim()}`);
    }
  }
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL on `ci.yml`, `actions/setup-node@v4`.
- [ ] **Step 3:** Rewrite `ci.yml`: triggers `pull_request` and `push` to `main`; top-level `permissions: contents: read`; `concurrency` cancelling superseded pull request runs; `timeout-minutes: 10` on every job; `actions/checkout` and `actions/setup-node` pinned as in `e2e.yml`, with `node-version-file: .nvmrc` and `cache: npm`. Four jobs:
  - `check`: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`.
  - `audit`: `npm ci`, `npm audit --audit-level=high`.
  - `secrets`: checkout with `fetch-depth: 0`, then gitleaks from its container image, pinned by digest, `detect --source . --redact`.
  - `workflows`: actionlint from its container image, pinned by digest.
  Resolve the latest release tag and image digest of each tool at build time and write both in a comment.
- [ ] **Step 4:** In `e2e.yml`: delete the `ios` job, change `on:` to `workflow_dispatch:` only, add a comment "Run by hand until the site exists."
- [ ] **Step 5:** Create `.github/dependabot.yml`: version 2, ecosystems `npm` and `github-actions`, directory `/`, weekly, one group per ecosystem.
- [ ] **Step 6:** Run `npm run check`. Expected: exit 0, 4 tests pass. Run actionlint locally through the same image on `.github/workflows`. Expected: no findings.
- [ ] **Step 7:** Commit: `ci: harden workflows and add security checks`.

### Task 4: Onboarding files

**Files:**
- Create: `CONTRIBUTING.md`, `.github/pull_request_template.md`
- Modify: `package.json` (`"engines": { "node": ">=24" }`), `AGENTS.md`

- [ ] **Step 1:** Write `CONTRIBUTING.md` with these sections, in order: Setup (Node 24 via `.nvmrc`, `npm install`, `npm run check`), How we work (the steps of the spec's workflow graph), Commits (Conventional Commits), Pull request checklist, Where decisions go (brain, OpenSpec), For coding agents (points to `AGENTS.md`).
- [ ] **Step 2:** Write the pull request template with three headings: What changed, Why, How it was checked.
- [ ] **Step 3:** In `AGENTS.md`, add `docs/` and `tests/` to "Current state" and `npm run test:e2e` to the commands, with "needs a running site".
- [ ] **Step 4:** Run `npm run check`. Expected: exit 0.
- [ ] **Step 5:** Commit: `docs: add contributing guide and pull request template`.

### Task 5: Workflow graph

**Files:**
- Create: `docs/workflow.am.md`, `docs/workflow.png`

- [ ] **Step 1:** Write `docs/workflow.am.md`: one `flow LR` panel with the nodes propose (OpenSpec), branch, build with the agent, commit (pre-commit: lint, typecheck, test), pull request, checks (CI, PR Lens, React Doctor), review, merge to `main`, and a dashed edge to "Deploy | not set up yet".
- [ ] **Step 2:** Render with `am render docs/workflow.am.md -o <temp>/workflow.html --no-open`. Expected: a `✓` line, no warnings.
- [ ] **Step 3:** Capture the diagram panel in light mode to `docs/workflow.png` with the Playwright browser tool (element screenshot); fall back to headless Chrome `--screenshot`. Open the PNG and confirm every node label is readable and nothing is cropped.
- [ ] **Step 4:** Commit: `docs: add the workflow graph`.

### Task 6: README

**Files:**
- Modify: `README.md`

- [ ] **Step 1:** Collect each tool's own description: `package.json` dependencies, `.claude/` files, and each enabled plugin's manifest under `~/.claude/plugins`.
- [ ] **Step 2:** Write the README in the spec's seven sections. The stack is three tables with columns Tool, What it does here, Why we use it. React Doctor is marked "in PR #1, not merged yet". The CI section states that checks cannot block a merge on the current GitHub plan. The graph is `![How a change moves from proposal to merge](docs/workflow.png)`.
- [ ] **Step 3:** Check every row of the first two tables against the branch: the tool is in `package.json`, a committed file, or installed on GitHub. Remove or fix any row that is not.
- [ ] **Step 4:** Run the `content-reviewer` subagent on `README.md` and `CONTRIBUTING.md`. Expected: no program claim without a source.
- [ ] **Step 5:** Run `npm run check`. Commit: `docs: write the project README`.

### Task 7: Record decisions, open the pull request, prove CI

- [ ] **Step 1:** With the `brain` CLI, create one page for the foundation decisions: web-only e2e, onboarding docs as the entrypoint, CI cannot block merges on GitHub Free, deploy not chosen. Commit `brain/` with `docs(brain): record foundation decisions`.
- [ ] **Step 2:** Run `trail check`. Expected: exit 0. Push the branch.
- [ ] **Step 3:** Open the pull request with the template filled in and the workflow graph in the body.
- [ ] **Step 4:** Watch the run. Expected: `check`, `audit`, `secrets`, `workflows` all green. If a tool fails because of SHA-256, fix it or replace it, and say so in the pull request.
- [ ] **Step 5:** Confirm PR Lens posted its comment.
