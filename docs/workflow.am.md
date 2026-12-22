---
title: How a change moves from proposal to merge
theme: blueprint
file: workflow
---

## A How we work {bare}

```flow LR
(Propose | OpenSpec change) -> Branch -> [Build | by hand or with an agent]
Build -> [Commit | pre-commit: lint, typecheck, test]
Commit -> *Pull request
Pull request -> CI & PR Lens & React Doctor
CI -> Review
PR Lens -> Review
React Doctor -> Review
Review -> [Merge | to main]
Merge --> (Deploy | not set up yet)
group Checks on GitHub: CI, PR Lens, React Doctor
```
