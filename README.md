# One Line From Your Suitcase After the Trip

[![make.fun · u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d.svg)](https://make.fun/c/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d/Jhoni1098/makefun-suitcase-line-9af31c1d/rank.svg)](https://make.fun/c/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d/Jhoni1098/makefun-suitcase-line-9af31c1d/reward.svg)](https://make.fun/c/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d)

One deadpan line spoken by a suitcase right after the trip: sat on to
force the zip shut, stuffed with souvenir mugs and damp laundry, then
left unopened by the door for a week.

Run it (Node 22+, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# out/entry.txt holds the line (123 characters, one line)
```

Without `MAKEFUN_OUTPUT_DIR`, `main.ts` writes `/output/entry.txt`.
It validates the 1-160 character, one-line gate and the suitcase-only
beats before writing.
