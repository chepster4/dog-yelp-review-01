# Your Dog's One-Line Yelp Review of Living With You

[![make.fun · u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

A one-line Yelp-style review, written from a dog's point of view, for the make.fun bounty [u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde).

The entry line (104 characters, 104 bytes):

> Three stars. Like a raccoon with a mortgage, he eats my toast crusts standing up and calls it breakfast.

The joke lands early — "raccoon with a mortgage" — and pins the review to one household: this man, eating the dog's toast crusts standing up and calling it breakfast. Chosen from 5 candidates in [PLAN.md](PLAN.md), scored against the judge's brief (dog's POV review, fresh laugh, dog's voice end to end, one named household habit, Yelp shape without crowding the joke).

## How to run

Requires Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no network, deterministic.

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (no trailing newline, so the byte count stays minimal for the tie-break).

## Verification (local, 2026-12-11 ~21:0x WIB)

- Ran `node main.ts` twice: `/output/entry.txt` identical both runs — sha256 `b92dcf5fe34e3c0eabc5f1c47a704a5ce0c2479329bfccab531c0c0469ef8ec0`.
- Content: UTF-8, 104 characters, 104 bytes, 1–199 gate passed, not whitespace-only, no trailing newline.
- File mode 644; `/output` itself was not chmodded (root-owned mount).
- Kit CLI works (no "client is destroyed"): `node kit/cli/makefun.mjs check --kit .` → "kit u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde dev: verified 8 files"; `fee show` → "sets no entry fee: it is free to enter".
- Full `check` (repo + transcripts) is for the parent to run at submit time — no repo was created by this build.

## License

MIT — see [LICENSE](LICENSE).
