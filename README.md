# The Most Honest Warning Label for Humans

[![Competition](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/jehan771/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/jehan771/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

## The entry

> WARNING: Knows exactly what to do and does the opposite anyway, on purpose.

75 characters, 13 words, one line of plain text.

## How it works

`main.ts` holds a shortlist of 24 candidate warning labels, each scored with a local rubric (truth/universality 30, wit 25, label-voice 20, quotability 15, brevity 10 — local DEV scores only, not server scores). It picks the highest-scoring candidate, validates it against the gate (1–180 characters, at most 25 words, one line, printable ASCII, not whitespace-only), writes exactly that line — with no trailing newline — to `/output/entry.txt`, then reads the file back and verifies it is byte-identical and exactly one line. The program is deterministic: the same line every run.

The winning premise survived four upgrade iterations: start from "knows exactly what to do and will do the opposite anyway" (local 91), tighten the verb to "does", and add "on purpose" so the self-sabotage reads as a deliberate joke (local 92). Two further iterations (best 91, then 90) failed to improve it, so the search stopped there.

## About

- Competition: https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
- Topic: makefun
