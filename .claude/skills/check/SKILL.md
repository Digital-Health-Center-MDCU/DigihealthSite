---
name: check
description: Use when a change in this repo is about to be called done, committed or pushed, or when the user says "check it" or "is it green". Runs lint, type check and tests and reports each result.
---

# Check

1. Run `pnpm run lint`, `pnpm run typecheck` and `pnpm test`, in that order.
2. A lint failure that is only formatting: run `pnpm run format`, then lint again.
3. Fix the cause of any other failure. Never skip a test or loosen a rule to pass.
4. Report each of the three as passed or failed, with the failing output. Do not say "done" on a red result.
