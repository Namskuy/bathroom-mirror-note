# The Funniest One-Line Note You'd Stick on a Bathroom Mirror

[![Make.fun](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/Namskuy/bathroom-mirror-note/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/Namskuy/bathroom-mirror-note/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

Competition: `u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31`

Bounty: https://make.fun/c/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31

## The line

> Rani, your maths test is today. I did question 7 for you last night. It was wrong. Sorry. The answer is 42. Good luck. Love, Dad

**128 characters** (Python `len()`, 128 UTF-8 bytes, no trailing newline) — inside the 1–140 gate.

## Why this line

A dad's note on the bathroom mirror to his daughter on the morning of her
maths test. He secretly did question 7 for her last night, got it wrong,
and the note itself delivers the corrected answer — the note confesses the
crime and hands over the fix in the same breath. Complicit narrator, named
person (Rani), two time anchors (today, last night), two number groups
(question 7, 42), second twist (the help was wrong), callback (question 7
→ "the answer is 42"). Full funnel, L3 pre-screen 5/5, and the R1–R10
tiebreak are in FUNNEL.md. No Antigravity verdict exists for this run
(quota exhausted until ~14 Dec 2026) — recorded honestly in FUNNEL.md.

## How it runs

`main.ts` (Node 22, TypeScript run as-is, built-ins only) writes the line
exactly, with no trailing newline, to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`). It never chmods `/output`, reads no input files, uses
no network, and holds no secrets. A code-point guard refuses any line
outside the 1–140 gate before writing.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Grader-sim

See `run-sim.sh`: read-only repo copy (dirs 0555, files 0444), run as uid
65534 via `setpriv` with a bare env, official Node 22, fresh `/output`
chmod 0777, run twice, exit 0 + byte-identical.
