# BTC Tomorrow: The Sharpest One-Line Call

![Bounty](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)
![Rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/ban10ultra-ui/btc-tomorrow/rank.svg)
![Reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/ban10ultra-ui/btc-tomorrow/reward.svg)

Entry for the make.fun FREE bounty **BTC Tomorrow: The Sharpest One-Line Call**
(`u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76`).

`main.ts` (Node 22, standard library only) writes one sentence — an exact
BTC/USD close call for tomorrow with the single catalyst behind it — to
`/output/entry.txt` (local `output/` fallback). It validates the gate
(UTF-8, 1–160 characters, single sentence, dated price, named catalyst,
technical level, no hedging) before writing, then reads the file back and
verifies it before printing the line. The output is deterministic.

## The call

> BTC/USD closes tomorrow at $44,980 as Waller and Cook defend the Dec 9 Fed hike, breaking the $46,000 realised-price floor in thin Saturday trade.

## Run

```sh
node main.ts
```
