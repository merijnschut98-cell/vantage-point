# perf.data practice test draft (23 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js` (9 charts, all values made up). 42 items, all new, no variants.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `collect` | b1-b3 | b4-b6 | b7-b9 | b10-b11 | 3/3/3/2 = 11 |
| `trust` | b12-b13 | b14-b16 | b17-b19 | b20-b21 | 2/3/3/2 = 10 |
| `source` | b22-b23 | b24-b26 | b27-b29 | b30-b31 | 2/3/3/2 = 10 |
| `shape` | b32-b34 | b35-b37 | b38-b40 | b41-b42 | 3/3/3/2 = 11 |

Kinds: 26 mc, 3 best (b10, b26, b27), 6 select-all, 4 match, 1 order, 2 gap with a word bank (b1, b34). No `num` item and no calculation, so the validator warns "no num item in the bank".

## Chart items

| Item | Topic, level | Task | Chart | What the learner does |
|---|---|---|---|---|
| b12 | trust, 1 | Choose A-D | four dot panels, true value 20 | which spread gets to the true value with more data |
| b20 | trust, 4 | Read | paired bars, two assessors | where they differ, and what that says |
| b32 | shape, 1 | Choose A-D | four dot panels, average 15 | where one number is true for most cases |
| b33 | shape, 1 | Read | dots, ten quotes | how many lie above the average |
| b35 | shape, 2 | Choose A-D | four column panels | which chart answers "did we keep the promise" |
| b36 | shape, 2 | Put together (select-all) | dots, delivered orders only | what has to be added so open orders are not lost |
| b38 | shape, 3 | Read | paired bars per kind | parts or mix |
| b40 | shape, 3 | Repair | columns, total only | which figure must stand next to it |
| b41 | shape, 4 | Read | two lines, switch in July | switched calculation or real change |

3 choose, 4 read, 1 repair, 1 put together; 6 of the 9 in `shape`.

## Closest pairs, with a judgement

### Lesson questions (word overlap by script, at most 0.29, then by reading)

| Bank | Near to | Judgement |
|---|---|---|
| b41 | `blindspot#r2` | The nearest pair. r2: the board drops at the switch, say it may be the calculation and ask for the average. b41 gives the average: it fell too, so "only the calculation" is now wrong. The reviewer decides. |
| b20 | `ratings#r1` | Both end in looking at the description together. r1 has two scores for one line; b20 first asks to find from a chart where the two differ. |
| b29 | `reconcile#r4` | r4: a small known gap may stay. b29 is the exception (safety), which no lesson question asks. |
| b36 | `summary#r3` | Both about open orders. b36 builds the chart; r3 writes a weekly line. |
| b38 | `mix#p0`, `mix#r0` | Those ask whether the mix can explain a fall. In b38 it cannot: the counts are equal. |
| b2 | `record#r2` | Both ask what is lost; other subject and other loss (which and when, not how late). |
| b24 | `extract#r0` | r0 picks the best request; b24 spots the one part missing from a request. |
| b17 | `goodenough` situation | The situation has an unknown direction around a line; b17 is already past the line. |
| b31 | `corrections` example | Uses the example's "it protects you", which no question asks. |
| b32 | `average#p0` | p0 says one average tells little; b32 asks in which shape it does tell something. |

### The three other banks

| Bank | Near to | Judgement |
|---|---|---|
| b12, b13 | `pm.measure` b33 (all errors one way) | b33 corrects a shifted date. b12 asks what more data repairs, b13 what a wrong category distorts. |
| b20 | `pm.measure` b34, b36; `eng.industry40` b37 | Those are about agreement between raters on codes. b20 reads a score chart. |
| b31 | `pm.measure` b40 (audit trail) | b40 lists the trail; b31 is the talk with the person being checked. |
| b4, b6 | `pm.measure` b16 (try before a baseline) | b16 is the order before a baseline; b4 and b6 are about a record that keeps running. |
| b7, b8 | `pm.measure` b15, b18 (sample size) | Those compute or size a sample; b7 and b8 ask about fairness and need. |
| b27 | `eng.industry40` b21 (MES against SCADA) | Same first move (check what each counts). b27 is two lists by date and asks for matching after it. |
| b23 | `eng.itbasics` b24, b28 | Those are about a query filter and freshness; b23 is rounding on a board. |
| b25 | `eng.industry40` b1 (quality dimensions) | b1 matches dimensions; b25 matches the four plain checks on one extract. |

## Sources

No study is named in any item. Every item rests on the sentence quoted in its `source`, from the lesson of its topic and level; the claims and their grades are in the four topic READMEs.

## Checks

Script (outside the repo): `checkBank` with the lessons flattened by `normaliseModule`, `checkChart` on every chart, no lesson-picture values reused, no unused chart, `lintBank` and `lintQuestion`, nl and en the same shape: 0 errors, 0 lint findings, 1 warning (`num`). Right-answer positions 1-4 (mc and best): 6, 10, 7, 6. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest. Two `lintOk` (b5, b42: select-all with everyday wrong options outside the lesson words). All 9 chart questions rendered at 320 px in nl and en, light and dark: no overlap, nothing outside the box, no sideways scroll; screenshots looked at. All choice items answered once from the question text only: no disagreement with the key (by the writer, so not an independent test). `npm test`, `validate.js` and browser suites not run; `validate.js` does not read drafts.

## Doubts

1. b41 against `blindspot#r2`, and b20 against `ratings#r1` (see above).
2. The proposal's "where the break belongs on this line" is not built: with the switch month in the stem the answer is read straight off, without it the chart cannot tell. b41 asks about the switch in its place.
3. b41 names the switch in the chart title and draws no break mark (checklist 15), unlike the lesson picture.
4. b35: small panels show no unit or values; the unit is in the legend, and the percentages are in the folded numbers. The key is found by the legend "% op tijd", which is the knowledge tested but also a short route.
5. b36 counts the delivered order of 16 days as late; no option depends on it.
6. b12 rests on "noise averages out"; a reader could object that "gets to 20" is only near 20.
7. In Dutch the right answer is often second longest (14 of 26).
8. b1 and b34 are easy; b34 recognises a term.
