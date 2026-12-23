# perf.data practice test draft (23 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js` (9 charts, all values made up). 43 items, all new, no variants. The review of 23 Dec is applied (`docs/superpowers/content/reviews/perf-data-bank-review.md`).

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `collect` | b1-b3 | b4-b6 | b7-b9 | b10-b11 | 3/3/3/2 = 11 |
| `trust` | b12-b13 | b14-b16 | b17-b19 | b20-b21, b43 | 2/3/3/3 = 11 |
| `source` | b22-b23 | b24-b26 | b27-b29 | b30-b31 | 2/3/3/2 = 10 |
| `shape` | b32-b34 | b35-b37 | b38-b40 | b41-b42 | 3/3/3/2 = 11 |

Kinds: 28 mc, 2 best (b10, b26), 6 select-all, 4 match, 1 order, 2 gap with a tap bank (b1 a word, b34 a number). One basic one-step calculation item (b34, the median of five). No `num` item, so the validator keeps warning "no num item in the bank"; that is fine, b34 is a number that the learner taps.

## Chart items

| Item | Topic, level | Task | Chart | What the learner does |
|---|---|---|---|---|
| b12 | trust, 1 | Choose A-D | four dot panels, true value 20 | which spread gets to the true value with more data |
| b20 | trust, 4 | Read | paired bars, two assessors | who comes last depends on the assessor, so do not choose yet |
| b32 | shape, 1 | Choose A-D | four dot panels, average 15 | where one number is true for most cases |
| b33 | shape, 1 | Read | dots, ten quotes | how many lie above the average |
| b35 | shape, 2 | Choose A-D | four dot panels, promised 10 days | which branch kept the promise best (not the fastest average) |
| b36 | shape, 2 | Put together (select-all) | dots, delivered orders only | what has to be added so open orders are not lost |
| b38 | shape, 3 | Read | paired bars per kind | parts or mix |
| b40 | shape, 3 | Read | paired bars per kind, two branches | the lower total is better for both kinds |
| b41 | shape, 4 | Repair | two lines, board and recalculated average | where the break belongs |

3 choose, 4 read, 1 repair, 1 put together; 7 of the 9 in `shape`.

## Closest pairs, with a judgement

### Lesson questions (word overlap by script, at most 0.29, then by reading)

| Bank | Near to | Judgement |
|---|---|---|
| b18 | `goodenough#c2` | No longer the same: the group selected itself (customers who phoned in). |
| b20 | `ratings#r1` | No longer the same: r1 sharpens the description, b20 asks what the difference does to a decision. |
| b35 | `summary` pre question, `summary#r0` | Those ask which figure answers the promise. b35 asks which cases kept it. |
| b40 | `mix#r1` | No longer the same: r1 asks what to request when a total moves, b40 compares two branches by the mix. |
| b41 | `blindspot#r2` | r2 asks what to say at a switch; b41 asks where the switch was. |
| b29 | `reconcile#r4` | r4: a small known gap may stay. b29 is the exception (danger: the supervisor first), which no lesson question asks. |
| b36 | `summary#r3` | Both about open orders. b36 builds the chart; r3 writes a weekly line. |
| b38 | `mix#p0`, `mix#r0` | Those ask whether the mix can explain a fall. In b38 it cannot: the counts are equal. |
| b2 | `record#r2` | Both ask what is lost; other subject and other loss (which and when, not how late). |
| b24 | `extract#r0` | r0 picks the best request; b24 spots the one part missing from a request. |
| b17 | `goodenough` situation | The situation has an unknown direction around a line; b17 is already past the line. |
| b31 | `corrections` example | Same idea (the check protects him), in new words, with one friendly wrong option. |
| b32 | `average#p0` | p0 says one average tells little; b32 asks in which shape it does tell something. |

### The three other banks

| Bank | Near to | Judgement |
|---|---|---|
| b12, b13 | `pm.measure` b33 (all errors one way) | b33 corrects a shifted date. b12 asks what more data repairs, b13 what a wrong category distorts. |
| b20 | `pm.measure` b34, b36; `eng.industry40` b37 | Those are about agreement between raters on codes. b20 reads a score chart. |
| b31 | `pm.measure` b40 (audit trail) | b40 lists the trail; b31 is the talk with the person being checked. |
| b4, b6 | `pm.measure` b16 (try before a baseline) | b16 is the order before a baseline; b4 and b6 are about a record that keeps running. |
| b7, b8 | `pm.measure` b15, b18 (sample size) | Those compute or size a sample; b7 and b8 ask about fairness and need. |
| b27 | `eng.industry40` b21 (MES against SCADA) | Same first move (check what each counts). b27 is two lists that count by a different date. |
| b23 | `eng.itbasics` b24, b28 | Those are about a query filter and freshness; b23 is rounding on a board. |
| b25 | `eng.industry40` b1 (quality dimensions) | b1 matches dimensions; b25 matches the four plain checks on one extract. |

## Sources

No study is named in any item. Every item rests on the sentence quoted in its `source`, from the lesson of its topic and level; the claims and their grades are in the four topic READMEs.

## Checks

Script (outside the repo): `checkBank` (blueprint included) with the lessons flattened by `normaliseModule`, `checkChart` on every chart, no lesson-picture values reused, no unused chart, `lintBank` and `lintQuestion`, nl and en the same shape: 0 errors, 0 lint findings, 1 warning (`num`). Right-answer positions 1-4 (mc and best): 6, 9, 7, 8. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest. Two `lintOk` (b5, b42: select-all with everyday wrong options outside the lesson words). All 9 chart questions rendered at 320 px in nl and en, light and dark: no overlap, nothing outside the box, no sideways scroll; screenshots of the changed ones (and b33) looked at. The reviewer answered the items of the first draft blind; the rewritten items have not had a second blind pass. `npm test`, `validate.js` and browser suites not run; `validate.js` does not read drafts.

## For the integrator

- The test screen needs one line that says the cases are made up (the review of `perf.variation` asked for the same). Only a code comment says so now.

## Doubts

1. b36 counts the delivered order of 16 days as late; no option depends on it.
2. b29: the key is the only option about today. That is the house rule for danger; one wrong option also goes to the supervisor, but later.
3. In Dutch the right answer is often second longest (8 of 27 longest, 8 second, 7 third, 4 shortest; no action, see the review).

## Blind round (23 Dec)

A reader without the key answered all 27 choice items without a chart: all agreed with the key. The stem of b42 was made clearer.
