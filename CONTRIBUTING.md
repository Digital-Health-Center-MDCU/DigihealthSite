# Contributing

Welcome. This page gets you from a fresh clone to your first pull request.

## Setup

You need [Node.js](https://nodejs.org) 24 and [pnpm](https://pnpm.io). Run `corepack enable` once to
get the pnpm version pinned in `package.json`. The Node version is pinned in `.nvmrc`, so
`nvm use` or `fnm use` picks it up.

```bash
pnpm install     # installs the tools and the pre-commit hook
pnpm run check   # lint, typecheck and tests; all three must pass
```

Start the site locally with `pnpm run dev`, then open `http://localhost:3000/th`.

## How we work

1. **Propose.** Describe a feature as an OpenSpec change in `openspec/changes/` before you build it.
2. **Branch.** Work on a branch, never on `main`.
3. **Build.** Write the change, by hand or with a coding agent.
4. **Commit.** The pre-commit hook runs lint, typecheck and the tests. A failing check stops the commit.
5. **Open a pull request.** Fill in the template.
6. **Checks run.** CI, PR Lens and React Doctor report on the pull request.
7. **Review.** Someone else reads the change.
8. **Merge** to `main`.
9. **Deploy.** Not set up yet. Hosting has not been chosen.

The same steps are drawn in the [README](README.md#how-we-work).

## Commits

We use [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `docs:`,
`chore:`, `ci:`, `test:`. Keep the subject line short and say what changed.

## Pull request checklist

- `pnpm run check` passes on your machine.
- The pull request does one thing.
- New behaviour has a test.
- No secrets, and no `.env` files.
- Facts about the program (curriculum, fees, dates, faculty) come from the program owner. Never guess them.

CI runs on every pull request. On the current GitHub plan a failing check cannot block a merge,
so do not merge on red.

## Where decisions go

- **A lasting decision, requirement or limit** goes in the Project Brain, through the `brain` CLI.
  Never edit `brain/` by hand. See `BRAIN.md`.
- **A feature proposal** goes in `openspec/changes/`.
- **Something a session worked out the hard way** goes in `.trail/learnings/`, through `trail note`.

## Optional tools

`pnpm install` gives you everything the checks need. These command-line tools are separate, and
you only need them for the steps that name them:

| Tool | Needed for | Install |
| --- | --- | --- |
| OpenSpec | Writing a change proposal | `npm install -g @fission-ai/openspec` |
| Trail | Saving a learning with `trail note` | `npm install -g @trailhq/trail-code` |
| `brain` CLI | Recording a decision in `brain/` | It ships with the brain skills for coding agents; see `BRAIN.md`. |

If you do not have a tool, do not edit its files by hand. Describe the decision or proposal in
your pull request and ask a maintainer to record it.

## For coding agents

Read `AGENTS.md` first. It holds the project overview, the commands and the conventions.
`CLAUDE.md` points there too.
