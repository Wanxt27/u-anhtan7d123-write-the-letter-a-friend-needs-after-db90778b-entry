# The Letter a Friend Needs After Their First Crypto Mistake

[![Make.fun](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/Wanxt27/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b-entry/rank.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/Wanxt27/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b-entry/reward.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

A single short, warm letter to a friend who has just made their first
crypto mistake: it names how the mistake feels, passes on one honest
lesson worth keeping, and leaves the friend steadier and more willing
to keep going. Warmth beats cleverness — it sounds like it came from
someone who has been there, not from a market explainer.

## How it works

`main.ts` writes exactly one text file, `/output/entry.txt` — a letter
of 625 characters, inside the 700-character cap. Before writing, it
gate-checks the letter: it must be non-empty and no longer than 700
characters, or the program refuses to write anything.

## Run

```sh
node main.ts
```

The letter is written to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`
when set). Repeated runs produce byte-identical output.
