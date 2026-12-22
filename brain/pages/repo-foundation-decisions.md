---
id: repo-foundation-decisions
title: "Repository foundation: what was decided before any site code"
category: decision
status: active
tags: [ci, onboarding, e2e, deploy]
created: "2026-12-22T15:04:03"
updated: "2026-12-22T15:51:32"
---

<!-- compiled_truth -->
- **Entrypoint for newcomers is docs, not code.** README.md, CONTRIBUTING.md, .nvmrc and a pull request template. No placeholder site page, because that would imply a stack before one is chosen.
- **e2e keeps the web target only.** This is a website. The iOS and macOS targets that `e2e init` scaffolds were removed, and the e2e workflow runs by hand until a site exists.
- **CI cannot block a merge.** The organisation is on GitHub Free with a private repository, so required status checks, CODEOWNERS, CodeQL and dependency review are unavailable. CI uses npm audit, gitleaks and actionlint instead, and the rule is "do not merge on red". Revisit if the plan or visibility changes.
- **The README lists the whole stack**, including the maintainers' personal Claude Code plugins, so contributors know what the project is built with. Owner's decision.
- **Deploy and hosting are not chosen.** Nothing in the repo should assume a hosting target until the owner decides.


## Timeline

- time: 2026-12-22T15:04:03
  kind: decision
  summary: "First PR decisions: web-only e2e, onboarding docs as the entrypoint, CI that cannot block merges on GitHub Free, deploy not chosen"
  source: "session 2026-12-22, PR chore/project-foundation"
  affects: [repo-foundation-decisions]

- time: 2026-12-22T15:11:01
  kind: decision
  summary: "Filled in the decisions: the page was created with an empty body"
  source: "review of PR #2, 2026-12-22"
  affects: [repo-foundation-decisions]

- time: 2026-12-22T15:51:32
  kind: decision
  summary: "pnpm is the project's package manager (owner's choice, 2026-12-22), replacing npm. Version pinned in package.json packageManager; CI enables it through corepack; lefthook's install script is allowed in pnpm-workspace.yaml."
  source: "owner, chat 2026-12-22"
  affects: [repo-foundation-decisions]
