# Bitcoin Next Friday: One Number, One Reason

[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/aangerk/bitcoin-next-friday-20261213/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/aangerk/bitcoin-next-friday-20261213/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

One exact BTC/USD number for next Friday, with the single sharpest reason
behind it. See the bounty:
https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c

## The entry (156 characters)

> BTC/USD prints $47,240 on Friday, December 18, after the December 16 FOMC holds rates citing inflation risk, draining the liquidity behind the relief rally.

## Why this line

- **One checkable number:** a single exact dollar figure, $47,240 — no
  range, no direction-only call, nothing to hide behind after the print.
- **One dated catalyst:** the December 16 FOMC decision lands two days
  before the Friday being called. A hold that cites inflation risk keeps
  financial conditions tight and starves a relief rally of the liquidity
  it needs — a reason a trader can disagree with but still price.
- **Anchored to the tape:** BTC/USD was trading near $47,700 on Sunday,
  December 13, 2026, bouncing off the December 10 low under $47,000
  after a roughly 30% one-month slide. The call sits just under spot,
  fading the relief bounce into the FOMC rather than chasing it.
- **No second number, no hedge:** the line never quotes another price
  level, so the single figure is unambiguous when the Friday print lands.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is a single line of
1–160 characters carrying exactly one dollar figure and naming both the
Friday date and the December 16 FOMC catalyst.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 156 characters (157 bytes UTF-8 with trailing
  newline), inside the 1–160 character gate.
- Two local runs into separate output directories produce byte-identical
  output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
