# Practice test perf.kpis, draft (23 December 2026)

Draft only: not wired (not in `banklist.js`), not reviewed. Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js`.

## Split

| Topic | L1 | L2 | L3 | L4 | Total |
|---|---|---|---|---|---|
| few | b2, b3, b11 | b12, b13, b14 | b15, b16, b17 | b18, b19 | 11 |
| lead | b20, b21 | b1, b22, b23 | b24, b25, b26 | b27, b28 | 10 |
| tree | b29, b30, b42 | b4, b5, b31 | b32, b33, b34 | b9, b10 | 11 |
| define | b35, b36 | b6, b7, b37 | b8, b38, b39 | b40, b41 | 10 |

42 items: 32 multiple choice, 6 select-all (b14, b17, b23, b5, b10, b7), 2 match (b3, b40), 2 order (b1, b30). No best, gap or num item; no calculation item; no variant.

## The ten old items (from pm.perform)

| Item | Now | Tested idea | Change |
|---|---|---|---|
| b1 | lead L2, findlead | earliest warning to latest result | kept; new quote |
| b2 | few L1, steer | guard for a push number | new case (warehouse picking), because tickets and callbacks are now lesson cards |
| b3 | few L1, steer (was higher; the scorecard is taught at Basis) | four views | kept; new quote |
| b4 | tree L2, tree | biggest gap first | options shortened and evened in length |
| b5 | tree L2, tree | what is a math tree | all five options now have the "=" form, so the form does not give the key |
| b6 | define L2, kpicard | a denominator moves the number | was `best` with "leave the week out" as second; now mc, the lesson does not accept that |
| b7 | define L2, kpicard | choices that change the number | new quote; a fourth right option (transferred calls) |
| b8 | define L3, change | one rule and recalculate | kept, shortened |
| b9 | tree L4, strategymap | an arrow is a hypothesis | mc; the "wait two quarters" close is gone |
| b10 | tree L4, strategymap | orphan measures | kept; options reworded for the lint |

When this bank is wired, the pm.perform bank still holds its own b1 to b10: the integrator retires or keeps them, as with perf.rhythm.

## Closest pairs with lesson cards

| Item | Card | Judgement |
|---|---|---|
| b38 | change#r1 (constant 4-point difference) | opposite case (swinging gap), read from a chart |
| b23 | findlead#c2 | same skill, new case; the card asks requirements of a leading number, the item picks candidates |
| b3 | steer#c3 | same form and skill (four views), other organisation and measures. The closest pair by form |
| b1 | findlead#c0 | order in the chain, other case (the old item) |
| b5 | tree#c3, tree#r1 | card: which tree type; item: which formulas are real |
| b42 | drivers#r2 | card: overlap; item: which level a team acts on |
| b2 | basket#r0, steer#c2 | guard choice; new pair (picking, wrong orders) |
| b25 | predict#r1, r4 | third cause (weather); r4 is two causes hiding a link |
| b13 | choose#r3 | "for certainty" answer; the card is the generic best step and has the trial as second |
| b8 | change#r3 | both: convert to one rule. Item adds kept raw data and three wrong routes |
| b39 | change#r2 | target after parallel run; the card is about restating history |

Word overlap (check script) is at most 0.29 with any card. No item repeats a lesson question's situation.

## Closest pairs with other banks

perf.data, perf.dashboards, perf.goals and perf.rhythm drafts: highest word overlap 0.15, no shared trap and key found in the pairs looked at (perf.goals b15 and b46 touch guards and lagging numbers from the side of target behaviour and 4DX execution). pm.perform: b1, b3, b7 to b10 overlap because they are the moved items.

## Pictures

- `perf.kpis.test.delay` (b24): two weekly lines over 14 weeks; the result follows about three weeks later, up and down. The stem does not give the delay.
- `perf.kpis.test.rules` (b38): old and new rule, gap swinging between 2 and 18 points.

Both charts start above zero (line charts, axis shown). Values differ from the lesson charts. Rendered at 320 px, light and dark, nl and en: no text outside the box or overlapping.

No tree picture: questions only support `chart:`. The tree items (b29, b33, b42) describe the tree in words.

## Sources

Only what the lessons say: Kaplan and Norton (1992, 1996), Nørreklit (2000), Hubbard (2014), Neely (1995), HSE HSG254 (2006) and the note on 4DX. b28 states no more than the lesson: practitioner advice, no independent evaluation found.

## Checks

Scripts in the session scratchpad, `write-kpis-bank/` (`spec.mjs` + `build.mjs` generate the two bank files; `check.mjs`, `render.mjs`). checkBank: 0 errors; warnings only "no num / best / gap item". Lint: 0 findings in nl and en. Same shape in nl and en. Key position in file order for multiple choice: 6, 9, 11, 6. Key is the longest option in 11 of 38 nl items, by at most 8 percent. Select-all keys: b14 2,4,5 of 6; b17 2,3,5 of 5; b23 1,4 of 5; b5 2,5 of 5; b10 3,4,6 of 6; b7 1,4,5,6 of 6. No sums to recalculate apart from b4 (given figures only), b19 (7+6+12+5) and the chart values.

`blind.mjs`: the writer answered blind.md and matched all 38 keys. This is not a real blind round: the writer knows the keys. One flaw was found and fixed on this reading (b42 had a second defensible option).

## Doubts

- b1 and b3 have the same form as lesson cards (order, match). They are old items with tested ideas; the reviewer may prefer a new form.
- b11 and b22: the right option is easy for someone who read the card sentence.
- b19 is long for a phone and close to prune#c1 (order of a cleanup).
- b26: the lesson also allows "keep and extend the test"; the stem rules that out (thirty weeks against a delay of two, no other cause).
- b28 rests on one sentence in the activity lesson; check it after the lesson re-reviews.
- The four old lessons changed in the second review (commit feb6bbc3 on the development branch, after this branch started). The check script was run once against those files too: 0 errors, so every quote holds there.
- No `best` item: I found no second choice the lessons clearly accept that did not make the item vague.
