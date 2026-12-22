---
title: "GitHub Actions must use actions/checkout v6.0.3 or newer, because this repo uses SHA-256 commits"
author: BliztRipper
date: 2026-12-22
branch: main
cost: { minutes: 1, tokens: 1404 }
id: l-f29f4f87
scope: repo
status: active
src: agent
---

## Decided
Every workflow checks out the code with actions/checkout v7.0.1, pinned to its commit hash.

## Tried and ruled out
- Treating the failed React Doctor check as a React Doctor problem. The job died in the checkout step, before React Doctor ran.

## Watch out
- This repository uses Git's SHA-256 object format (64-character commit ids). Older actions/checkout versions run a plain `git init`, then cannot fetch a 64-character id and fail with "couldn't find remote ref <sha>", exit code 128.
- Tools that generate a workflow (React Doctor's installer wrote `actions/checkout@v5`) will bring the old version back. Check every new workflow file.
- Anything else that assumes 40-character commit ids can break the same way.

In the code:
- `.github/workflows/ci.yml`, `.github/workflows/e2e.yml`, `.github/workflows/react-doctor.yml`: `actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1`
- Check the format with `git rev-parse --show-object-format`
- Fix upstream: actions/checkout pull request 2439, released in v6.0.3
