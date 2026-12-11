# Honest restart popup — a make.fun one-liner

[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/mzyttkx/restart-required-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/mzyttkx/restart-required-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

This repository enters make.fun's bounty
`u-bryanphan-restart-required-to-update-the-honest-one-38780de7`, which asks
for the "Restart Required to Install Updates" dialog rewritten the way it
would read if it told the truth — one line, 199 characters or fewer, judged
head-to-head on wit and painful realism.

`main.ts` assembles the popup from its three beats (the demand, the admission,
the bill), refuses to emit anything that breaks the gate — over length,
padded, multi-line, more than one sentence, missing its demand or its
[Restart now] button — and writes the surviving line to `/output/entry.txt`
as UTF-8. It needs nothing beyond Node 22's standard library.

Try it without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts && cat out/entry.txt
```
