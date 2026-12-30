# Practice test perf.kpis, draft (23 December 2026)

Draft only: not wired (not in `banklist.js`). Reviewed once (`../../reviews/perf-kpis-bank-review.md`); the review fixes and three new items are not re-reviewed. Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js`.

## Split

| Topic | L1 | L2 | L3 | L4 | Total |
|---|---|---|---|---|---|
| few | b2, b3, b11 | b12, b13, b14 | b15, b16, b17 | b18, b19 | 11 |
| lead | b20, b21 | b1, b22, b23 | b24, b25, b26 | b27, b28 | 10 |
| tree | b29, b30, b42 | b4, b5, b31 | b32, b33, b34, b44 | b9, b10 | 12 |
| define | b35, b36 | b6, b7, b37, b43 | b8, b38, b39 | b40, b41, b45 | 12 |

45 items: 32 multiple choice, 1 best (b27), 8 select-all (b5, b7, b10, b14, b17, b23, b43, b45), 2 match (b3, b40), 2 order (b1, b30). No gap or num item; no calculation item; no variant.

## Changes after the review (23 December)

- All 20 Important and 13 Minor points applied with the review's texts, including the b24 series name ("orders checked"). Some were changed again for the blind reader, below. b27 is now the bank's `best` item.
- m13, coverage, three new items: b43 (percentile beside an average, select-all), b44 (two branches that may push each other, how to test it), b45 (which plans break the steps for changing a dictionary entry, select-all). Blueprint aims and traps extended to match.
- Blind reader (on the old texts), what still held after the review:
  - b14: the technical-department option now says it wants to see the number, so it is clearly right; "within the norm" became "another laundry reports it too"; "cannot move" became "has no influence on".
  - b16: new case, the answer is now "do not add a third guard" (Neely's third test), so b2, b15 and b16 no longer all say "add a guard". It replaces the review's m4 text.
  - b10: the orphan measures (review I8 wording) were replaced by plausible ones (power yield, recycled packaging, social media followers).
  - Wrong options with more care: b9 (second careful answer), b12 (a second option that records something), b18 (second option about use), b32 (stem no longer states the cause; better distractors), b35 (two people who do calculate together).
  - Dutch read twice: b4 ("gasten per stoel"), b20 and b22 stems; b23 lost "last month" and "this quarter".

## The ten old items (from pm.perform)

| Item | Now | Tested idea | Change |
|---|---|---|---|
| b1 | lead L2, findlead | earliest warning to latest result | kept; items without day words, so only one order holds |
| b2 | few L1, steer | guard for a push number | new case (warehouse picking), because tickets and callbacks are now lesson cards |
| b3 | few L1, steer (was higher; the scorecard is taught at Basis) | four views | kept the match; new case (one finance department) and new quote |
| b4 | tree L2, tree | biggest gap first | options shortened and evened in length |
| b5 | tree L2, tree | what is a math tree | all five options now have the "=" form, so the form does not give the key |
| b6 | define L2, kpicard | a denominator moves the number | was `best` with "leave the week out" as second; now mc, the lesson does not accept that |
| b7 | define L2, kpicard | choices that change the number | new quote; a fourth right option (transferred calls) |
| b8 | define L3, change | one rule and recalculate | one desk without raw data added; new options and quote |
| b9 | tree L4, strategymap | an arrow is a hypothesis | mc; the "wait two quarters" close is gone |
| b10 | tree L4, strategymap | orphan measures | kept; orphan options are now plausible measures |

When this bank is wired, the pm.perform bank still holds its own b1 to b10: the integrator retires or keeps them, as with perf.rhythm.

## Closest pairs with lesson cards

| Item | Card | Judgement |
|---|---|---|
| b38 | change#r1 (constant 4-point difference) | opposite case (swinging gap), read from a chart |
| b23 | findlead#c2 | same skill, new case; the card asks requirements of a leading number, the item picks candidates |
| b3 | steer#c3 | same form and skill (four views); now one finance department, so it tests "a view is not a department". Still the closest pair by form |
| b1 | findlead#c0 | order in the chain, other case (the old item) |
| b5 | tree#c3, tree#r1 | card: which tree type; item: which formulas are real |
| b42 | drivers#r2 | card: overlap; item: which level a team acts on |
| b2 | basket#r0, steer#c2 | guard choice; the wrong options are numbers that rise with speed by themselves |
| b16 | steer (the nineteenth number, report it) | both refuse an extra number; here a guard that doubles another |
| b43 | kpicard#r2, #c2 | cards: add a percentile, compare two lines; item: what one average and one percentile do and do not say |
| b44 | shape#r1 | card: the multiplied gain does not arrive; item: how to test whether two branches push, other sector and measures |
| b45 | dictionary#c2 (order), #c1 | card: put the steps in order; item: spot plans that break them in a new case |
| b25 | predict#r1, r4 | third cause (weather); r4 is two causes hiding a link |
| b13 | choose#r3 | "for certainty" answer; the card is the generic best step and has the trial as second |
| b8 | change#r3 | both: convert to one rule. Item adds kept raw data and three wrong routes |
| b39 | change#r2 | target after parallel run; the card is about restating history |

Word overlap (check script) is at most 0.28 with any card. No item repeats a lesson question's situation.

## Closest pairs with other banks

perf.data, perf.dashboards, perf.goals and perf.rhythm drafts: highest word overlap 0.15, no shared trap and key found in the pairs looked at (perf.goals b15 and b46 touch guards and lagging numbers from the side of target behaviour and 4DX execution). pm.perform: b1, b3, b7 to b10 overlap because they are the moved items.

## Pictures

- `perf.kpis.test.delay` (b24): two weekly lines (orders checked, result) over 14 weeks; the result follows about three weeks later, up and down. The stem does not give the delay.
- `perf.kpis.test.rules` (b38): old and new rule, gap swinging between 2 and 18 points.

Both charts start above zero (line charts, axis shown). Values differ from the lesson charts. Rendered at 320 px, light and dark, nl and en: no text outside the box or overlapping.

No tree picture: questions only support `chart:`. The tree items (b29, b33, b42) describe the tree in words.

## Sources

Only what the lessons say: Kaplan and Norton (1992, 1996), Nørreklit (2000), Hubbard (2014), Neely (1995), HSE HSG254 (2006) and the note on 4DX. b28 states no more than the lesson: practitioner advice, no independent evaluation found.

## Checks

Script `write-kpis-bank/check.mjs` in the session scratchpad; the bank files themselves are now the source (`spec.mjs` and `build.mjs` are stale). checkBank: 0 errors; warnings only "no num item" and "no gap item". Lint: 0 findings in nl and en. Same shape in nl and en. Right-answer position in file order for the single-answer items: 6, 10, 10, 7. No key is clearly (15 percent) the longest or shortest. b24 and b38 rendered at 320 px, nl and en, light and dark: no text outside the box or overlapping. No new blind round.

## Open points

- b1 and b3 have the same form as lesson cards (order, match). They are old items with tested ideas.
- b11 and b22: the right option is easy for someone who read the card sentence.
- b28 rests on one sentence in the activity lesson; check it after the lesson re-reviews.

## Second blind round (23 Dec)

A reader without the key answered all 41 choice items as the key. The re-review then changed b10, b14, b16, b18 and b44; b17 and b27 got a clearer stem. The bank is approved.
