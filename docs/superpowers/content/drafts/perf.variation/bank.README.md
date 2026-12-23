# perf.variation practice test draft (23 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js` (14 charts, all values made up). 35 items.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `signal` | b1-b4 | b5-b7, b35 | b8-b10 | b11-b13 | 4/4/3/3 = 14 |
| `compare` | b14-b16 | b17-b19 | b20-b22 | b23-b24 | 3/3/3/2 = 11 |
| `decide` | b25-b27 | b28-b29 | b30-b32 | b33-b34 | 3/2/3/2 = 10 |

Kinds: 28 mc, 1 best (b23), 2 select-all, 2 match, 1 order, 1 gap with a word bank (b1). No `num` item and no calculation, so the validator warns "no num item in the bank". Variants: none.

## Chart items per form

15 chart items, 7 of them in `signal`. 14 carry a `chart`; b7 is a put-together item in words.

| Form | Items | Count |
|---|---|---|
| Read | b3, b11, b18, b20, b31, b33, b35 | 7 |
| Choose (charts A to D) | b4, b5, b23 | 3 |
| Repair | b6, b14, b17 | 3 |
| Put together | b7 (match), b30 (select-all) | 2 |

Every chart was recalculated by the module's rules (point outside average plus or minus 2.66 times the average moving range, or eight in a row on one side; the jump rule was checked too). Signals are where the item needs one and nowhere else: b3 (week 6), b4 A, B and D (C is the noise), b5 A and D (D, the run, is the key), b11 (the last eight weeks), b35 (week 15 above the upper limit, week 17 lowest and inside), b31 (week 14, short of the action line), b33 (run of nine below the average). None in b6, b17, b23 and b30.

## The three old items

At wiring they leave `banks/pm.perform.*` under these ids.

| Old | New | Change |
|---|---|---|
| b38 | b8 | Rewritten as a jump-rule item: weeks 13 and 14 are 50 and 73, both inside the printed limits (44 and 76), the jump of 23 above the upper range limit of about 20. |
| b39 | b9 | Options shortened; a plain `mc`, as no second answer is defensible. |
| b40 | b10 | Reworked: ten weeks above the average, cause unknown. The old form matched the `signals` recall question on recomputing limits after a known lasting change. |

## Sources of variants

None.

## Closest pairs, with a judgement

Word overlap by script (at most 0.23), then by reading.

| Bank | Near to | Judgement |
|---|---|---|
| b1 | `normal#r4` | Both rest on noise. b1 asks for the word, r4 judges one week. |
| b8 | `signals` teach (jump rule) | The review found the first version too close to `readchart` recall 1. It now tests the jump rule, which no lesson question asks. |
| b35 | `readchart#r0` | Low word overlap (0.2); b35 reads a drawn chart and has a signal in the good direction. |
| b34 | `pressure#r1` | r1: the sponsor names what would change his mind; b34: he says nothing would. Two options let the point rest, so the card sentence alone does not pick the key. |
| b21 | `signals#c0` | Both ask an order; other steps and another subject. |
| b30 | `threshold#c0` (match) | Same rule (cost of a miss against cost of an alarm). b30 turns it round for complaints, with numbers on a chart. |
| b31 | `threshold` teach | Near the lesson's point that a late line puts off the costly step. |
| b5 | `regress#r1` | Both "it got better"; b5 asks which chart supports it. |
| b12 | `culture#c1` | c1 orders the steps; b12 only picks the figure. |
| b22 | `smallcounts#r3` | r3: one small site inside the limits; b22: too few orders to place at all. |
| b28 | `nextdata#r3` | r3 picks a rule; b28 asks what a good-looking rule lacks. |
| b16 | `fair#p0` | A first version was too close to p0 and was replaced: it now asks what calling in the bottom store every week leads to. |

The near-miss case and the evening mechanic are not used.

## Checks

Script (outside the repo): `checkBank` with the lesson and test charts and the lessons flattened by `normaliseModule`, `checkChart` on every test chart, no lesson-picture values reused, no unused chart, `lintBank` and `lintQuestion`, nl and en the same shape: 0 errors, 0 lint findings, 1 warning (`num`). Right answer positions 1-4 (mc and best): 7, 7, 8, 7. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest. All 14 chart questions rendered at 320 px in both languages, light and dark, no overlap, nothing outside the box, no sideways scroll; screenshots looked at. `npm test` and browser suites not run; `validate.js` does not read drafts.

## Doubts

1. The proposal's "read the funnel plot" (V2) cannot be drawn: that chart type is not built. b20 gives bars with the order count and the chance range at each name; b21 asks the steps of reading one in words, where the grammar links some steps. Replace b21 by a real reading question once the funnel plot is built.
2. b17: the proposal has "the chart starts at the worst week". It starts at an unusually good week here, to stay away from the `regress` question "compared with what".
3. b30 puts the early and late action line on complaints (high is bad), because the plain form copies the `threshold` match question.
4. b23: A and D carry the same "12-month average" line, so the legend does not give A away. C is marked as second-best.
5. b23 mixes lines (axis from 70) and columns (from zero) in one set; the stem says so.
6. `signal` Werkkennis is all chart work (b5 to b7 and b35).
7. b11 draws a target line and a lower limit, no upper limit (at most three lines); the explanation says so.

## For the integrator

- The bank does not say that its cases are made up; only a code comment does. Check that the test screen says so, or add it there once for all tests.
- The spoken chart text gives "14: 85" without the word "week" (`chartText` in `src/core/chart.js` leaves out the axis title). Shared code.
- Look through the `close` texts of the other banks: each one is shown to the learner as "Ook verdedigbaar".

Notes for the writers of the next chart tests: `docs/superpowers/content/chart-test-writer-notes.md`.
