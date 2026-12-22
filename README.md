# Sparkle Under Protest

[![make.fun](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5)
[![rank](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/Chi1111111/makefun-christmas-tree-1223/rank.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5)
[![reward](https://make.fun/badge/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5/Chi1111111/makefun-christmas-tree-1223/reward.svg)](https://make.fun/bounty/u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-christmas-tree-s-complaint-on-bbee01d5)

One line, under 200 characters, in the tree's own voice on Christmas
morning: hooks, lights, a month of judgement, and a cat with plans.

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback:
current directory), asserts the cap and single-line rule, then verifies the
file by reading it back.

```sh
bun main.ts        # or: node main.ts
```

MIT licensed — see `LICENSE`.
