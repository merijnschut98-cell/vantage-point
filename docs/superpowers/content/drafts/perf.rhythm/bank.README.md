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

Charts (b25, b27, b29, b30), all in `review`: read two series of a bowling row, see that seven weekly points are too few to judge, read which part is the forecast, repair a June page.

## The four old items

They are still in `banks/pm.perform.*` on this branch. At wiring they leave it. The number stays; the full id changes with the source lesson (`perf.rhythm.cadence#b34` and so on). The review accepted the kept numbers.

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
| b22 | `calendar` practice (working hours) | Both end at HR. b22 now tests asking before the start, and that a trial or another name is not yours to judge. |
| b23 | `moreteams` recall (two empty weeks) and select-all (form only) | b23 gives a count with two calls that changed the work: the start does something. Inverse of the select-all. |
| b24 | `decidemonth#c0` | c0 asks what is missing from a row; b24 asks the order of reading it. |
| b26 | `decidemonth#r0` | Both "why a monthly review"; b26 asks who sits at it. |
| b36 | `decidemonth#r1` and `r3`, `monthly#r0` (0.32) | The returning old item, asked for by the proposal. r1 is the mirror image (month green, year red); r3 (select-all) shares the trap that red months turn green because the year is ahead. |
| b37 | `monthly#r1` | Old item: the same rule on five rows. |
| b27 | `followup` practice (effect not yet visible) | Same key shape ("too early", a name and a date), other rule and traps: here the rule for red with seven points (`monthly`). No longer near `perf.variation` b11. |
| b12 | `tenminutes` pre question | Same purpose of the day start (the team, not a report to the boss); b12 applies it to a scene. |
| `perf.conversation` | b22, b35 by words only | No shared scene. |
| `pm.land`, `pm.run`, `pm.formats` | at most 0.19 overlap | `pm.land` has a day start that ran to 45 minutes; b14 is near it (reporting round, too long). |
| `pm.people` | no bank or draft with that id on this branch | not compared. |

## Sources

Each item carries its lesson and a quote that occurs in that lesson in both languages. No new fact or study is used. b11 (healthcare, weak studies), b22 (works council, quote now "Of een dagstart daaronder valt, is een vraag voor HR. Stel die vroeg.") and b2 (the four rhythms are a habit) repeat what the lessons say, with the same caution.

## Checks

Scripts in `/tmp/claude-0/s/442179695426/scratchpad/write-rhythm-bank/`. The review of 23 Dec (`docs/superpowers/content/reviews/perf-rhythm-bank-review.md`) is applied to the `.js` files by hand; `spec.mjs` and `build.mjs` are out of date and must not be run. `check.mjs`: `checkBank` with the twelve draft lessons, `checkChart`, `lintBank` and `lintQuestion`: 0 errors, 0 lint findings, 1 warning (`num`), nl and en the same shape. Right answer positions 1-4 (mc and best): 7, 7, 7, 7. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest. Recalculated: b27: seven weeks 89, 85, 91, 84, 87, 83, 81, average 85.7, under the ten or so points needed to judge, no run of eight, no limits or average drawn. b25: actual minus plan +6, +3, -16, -19. b29: 150 by June, 25 a month, 300 in December. b30: 33 by June, 5.5 a month, 66 in December against a goal of 84. All four charts rendered at 320 px, nl and en, light and dark. `npm test` and browser suites not run.

## Settled by the review

- 37 items and the kept numbers b34 to b37 are accepted; no new numbers.
- One `best` item.

## Blind round (23 Dec)

A reader without the key answered all 34 choice items: 33 agreed with the key. b6 had a second defensible answer and was changed.
