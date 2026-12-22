---
title: Briefproof run records stay on each machine and are not committed
author: BliztRipper
date: 2026-12-22
branch: docs/readme-tool-links
cost: { minutes: 15, tokens: 104588 }
id: l-2170ee7f
scope: repo
status: active
src: agent
touches:
  - ".briefproof/runs/20261222-1522-digihealthsite-readme-tool-links/1-brief/brief.md"
  - ".briefproof/runs/20261222-1522-digihealthsite-readme-tool-links/4-spec/spec.md"
  - ".briefproof/runs/20261222-1522-digihealthsite-readme-tool-links/4-spec/interfaces.md"
  - ".briefproof/runs/20261222-1522-digihealthsite-readme-tool-links/5-plan/01-ignore-run-folder.md"
  - ".briefproof/runs/20261222-1522-digihealthsite-readme-tool-links/5-plan/02-readme-tool-links.md"
  - biome.json
  - README.md
  - CONTRIBUTING.md
  - AGENTS.md
---

## Decided
Briefproof's run folder is git-ignored. The owner chose to keep run records (brief, spec, plan, proof) local to each machine, like the other local agent state, and not share them in the repository.

## Tried and ruled out
Committing the run folder and excluding it from Biome instead. It would let teammates see each brief and its proof, but the owner preferred to keep it local. Briefproof is listed in the README as a plugin on the maintainers' machines, not as something in the repository.

## Watch out
Biome checks every JSON file that Git does not ignore. Any new agent tool that writes a JSON file into the project makes the lint check, and with it the full check, fail on formatting until its folder is either git-ignored or excluded from Biome. The failure looks like a project problem and is not.

In the code:
- `.gitignore`: `.briefproof/` in the block "Local agent state. Each machine has its own."
- `biome.json`: `vcs.useIgnoreFile` is true, so ignored folders are skipped; tracked tool folders are excluded by `!` entries in `files.includes`.
- The failing file was `.briefproof/runs/<run>/state.json`; `./node_modules/.bin/biome check .` exited 1 before the ignore line and 0 after.
