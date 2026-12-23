# perf.rhythm practice test draft (23 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js`. 37 items, no variants, all tap answers.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `cadence` | b1-b3 | b4, b5, b34, b35 | b6-b8 | b9, b10 | 3/4/3/2 |
| `daystart` | b11-b14 | b15-b18 | b19-b21 | b22, b23 | 4/4/3/2 |
| `review` | b24-b26 | b27, b28, b36, b37 | b29-b31 | b32, b33 | 3/4/3/2 |

Kinds: 27 mc, 1 best (b9), 5 select-all (b5, b8, b14, b32, b37), 2 order (b19, b24), 1 match (b10), 1 gap with a word bank (b3). No `num` item, so the validator warns "no num item in the bank". b36 prints its totals, so it asks what the row means; there is no other sum.

There are 37 items, not 36: the old ids b34 to b37 are kept and the validator allows no holes, so 33 items are new. The extra one is in `daystart` Werkkennis.

Charts (b25, b27, b29, b30), all in `review`: read two series of a bowling row, read a signal in weekly figures, read which part is the forecast, repair a June page.

## The four old items

They are still in `banks/pm.perform.*` on this branch. At wiring they leave it. The number stays; the full id changes with the source lesson (`perf.rhythm.cadence#b34` and so on). The proposal says "a new id": if the integrator renumbers, only the numbers change.

| Item | New place | Tested idea | Change |
|---|---|---|---|
| b34 slow number | `cadence` Werkkennis | unchanged: look about as often as it can change | "stand-up" is "dagstart"; all options shorter; the monthly review is named in the explanation, not in the key |
| b35 escalation | `cadence` Werkkennis | unchanged: an owner and a date for the answer | options and stem shorter; one wrong option reworded |
| b36 415 against 400 | `review` Werkkennis (was level 3) | year to date against the plan so far | totals printed; new Dutch quote "het werkelijke cijfer tot nu toe dit jaar tegenover het plan tot nu toe"; options shorter; the explanation no longer reads a downward trend in four months |
| b37 exceptions | `review` Werkkennis (was level 3) | red rows, and green too good to be true | options shorter; the explanation no longer says a red April needs a countermeasure: the signal question follows. Judged fair for Werkkennis: it applies one rule to five rows |

## Closest pairs, with a judgement

Word overlap by script, then by reading.

| Item | Near to | Judgement |
|---|---|---|
| b1 | `meetings#c1` | c1 asks the follow-up question to "we talk about quality"; b1 asks which written sentence is good. Same card. |
| b8 | `followup#r3` (match keep, renew, drop, hand over) | b8 asks which questions decide, not which of the four. |
| b13 | `tenminutes#c3` | Both about actions inside the day start; c3 is safety before actions, b13 actions before numbers. |
| b17 | `leadstart#c2` (order) | b17 is the branch without a breath, which the order question leaves out. |
| b18 | `leadstart#r0` | r0: a latecomer's figures; b18: a danger she missed. |
| b22 | `calendar#c1` (0.32) | Same move ("ask HR, do not judge") on another rule, taught in `moreteams`. |
| b23 | `moreteams#r3` | r3: two empty weeks, investigate; b23: one quiet morning, do not conclude. Mirror images. |
| b24 | `decidemonth#c0` | c0 asks what is missing from a row; b24 asks the order of reading it. |
| b26 | `decidemonth#r0` | Both "why a monthly review"; b26 asks who sits at it. |
| b36 | `decidemonth#r1`, `monthly#r0` (0.32) | The returning old item, asked for by the proposal. r1 is the mirror image (month green, year red). |
| b37 | `monthly#r1` | Old item: the same rule on five rows. |
| b27 | `perf.variation` b11 | Both a run on one side of the average. b11: everything green; b27: a red row, and what comes first. Reviewer to judge. |
| `perf.conversation` | b22, b35 by words only | No shared scene. |
| `pm.land`, `pm.run`, `pm.formats` | at most 0.19 overlap | `pm.land` has a day start that ran to 45 minutes; b14 is near it (reporting round, too long). |
| `pm.people` | no bank or draft with that id on this branch | not compared. |

## Sources

Each item carries its lesson and a quote that occurs in that lesson in both languages. No new fact or study is used. b11 (healthcare, weak studies), b22 (works council) and b2 (the four rhythms are a habit) repeat what the lessons say, with the same caution.

## Checks

Scripts in `/tmp/claude-0/s/442179695426/scratchpad/write-rhythm-bank/` (`spec.mjs` and `build.mjs` wrote the bank files, `check.mjs` checks them): `checkBank` with the twelve draft lessons, `checkChart`, `lintBank` and `lintQuestion`: 0 errors, 0 lint findings, 1 warning (`num`), nl and en the same shape. Right answer positions 1-4 (mc and best): 7, 7, 7, 7. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest. b27 recalculated: average of the weeks 86.5 (drawn at 87), limits about 78 to 96, no week outside, the last nine below the average. b29: 150 by June, 25 a month, 300 in December. The choice items were answered once more without the key list beside them, with no mismatch; the writer is the same, so this is no blind test. `npm test` and browser suites not run; the charts were not rendered.

## Doubts

- 37 items and kept numbers against the proposal's "new id".
- Only one `best` item: elsewhere I saw no second answer the lesson would accept.
- b23 against `moreteams#r3`, b22 against `calendar#c1`, b27 against `perf.variation` b11.
- b36 is easy with the totals printed.
- b10 (match) needs four longish pairs on a phone.
- b30: "a line from June to the goal" is wrong here as a forecast; a fair reader might want both lines.
