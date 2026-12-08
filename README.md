# Boost make.fun's newest posts on X — 2026-12-08 edition

[![make.fun](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/qsc985/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/qsc985/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261208-2000) (slug `boost-x-daily-20261208-2000`, $100 pot, entries close 2026-12-10 04:00 CST).

## The entry

Up to four quote posts from the public X account [@music199512](https://x.com/music199512), each quoting a different post from [@makefunai](https://x.com/makefunai)'s pool — the pool starting at the floor post <https://x.com/makefunai/status/2129903139817922825> — and each carrying make.fun / @makefunai and the play code `makefun-monsoon-comet-mule`. Each quote is written in its own fresh words about the specific make.fun post it answers. The same account likes each @makefunai post it answers.

The posts stay up, and the account stays public, until the results are out.

## Files

- `main.ts` — Node 22, standard library only. Reads `POSTS.json` from the repository root, checks it is a JSON object with a `posts` array of at most 4 X post addresses (`https://x.com/<handle>/status/<digits>`, no repeats), and copies it byte-for-byte to the output directory (`MAKEFUN_BOT_DIR`, default `/bot`; `MAKEFUN_OUTPUT_DIR`, default `/output`). Exits 0 on success, 1 with a clear error otherwise.
- `POSTS.json` — the addresses of the quote posts on X.
- `quote-drafts.md` — the four draft quote texts, each tied to a different pool post.

## Status

`POSTS.json` currently holds an empty list. The X posts have not been made yet; once they are posted, `POSTS.json` will be replaced with their real addresses and the entry submitted with the full list.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POSTS.json` to `out/POSTS.json` and exits 0.
