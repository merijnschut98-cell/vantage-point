# perf.kpis: the four old lessons reworked (23 Dec)

Draft only, not registered in the app. Files: `old.nl.js`, `old.en.js` (same keys and structure), `pictures.old.js`. The live `pm.perform` files are not touched.

| Lesson | From | Topic, level | Parts | Recall / practice |
|---|---|---|---|---|
| `perf.kpis.steer` A few indicators that steer | `pm.perform.kpis` | few, Basis | 4: steer, leadlag, pair, views | 5 / 4 |
| `perf.kpis.tree` From strategy to a team's numbers | `pm.perform.tree` | tree, Werkkennis | 4: kinds, factors, owner, stop | 4 / 3 |
| `perf.kpis.kpicard` Defining a KPI so nobody argues | `pm.perform.kpicard` | define, Werkkennis | 4: card, ratio, tail, break | 4 / 3 |
| `perf.kpis.strategymap` Strategy maps and testing the links | `pm.perform.strategymap` | tree, Expert | 4: arrow, test, clean, gaps | 4 / 3 |

## Level step and what left each lesson

- **steer (Basis):** what a KPI is, the three-to-seven rule of thumb, lead and lag and pairing in one block each, the four views (the block of `kpis-basis-scorecard.md`, verbatim). Out: the written definition (meaning), growing boards (prune), standardising (basket), the closing "when this went red" question (prune).
- **tree (Werkkennis):** math tree or logic tree, relative change in a product, owner and own team number, test with data and stop where a team can act weekly. Out: the definition of a driver tree and of "driver" (drivers). Cascading is one line with a pointer to Goals and targets; its term is dropped. "Use math where you can" is now "use a formula where it is how the result is made". The sentence about drivers nobody owns and overlapping branches is reduced to the owner line (drivers teaches no overlap, shape teaches a shared branch).
- **kpicard (Werkkennis, was level 3):** the card field by field, numerator and denominator, percentile, break in the series. Out: the term "Operational definition" and the "on time" opening (meaning), Deming 1986 (meaning), ERP changes and comparing plants (change), group or local (dictionary). OEE detail stays a pointer to Capacity and flow. The faded example is now a worked one (level 2) and holds the filled card.
- **strategymap (Expert):** every arrow is a bet, Nørreklit, testing an arrow with a lag stated up front, orphans, duplicates, gaps, "every director wants a box". The recap of the four views points to the Basis lesson. Out: the term "Time lag" (predict teaches the delay), the "forty-six KPIs" line (prune), "as in the first lesson of this topic" (the Basis lesson is in another topic now).

## Deviations from the proposal

- 4 parts each instead of 4 or 5. Every part needs its own recall question and there are no more slots. steer: "why only a few" is in the first part; the worked example sits in the pairing part. tree: "test a branch" and "where you stop" are one part; calculation tree and logic tree come first. strategymap: "the arrow is a guess" and "the critique" are one part; the fourth part joins gaps with boxes for every department.
- `pre`, `gist`, `said`, `sayIt`, `situation`, `title` are identical to the live lessons (checked by script). The `kpicard` situation is now one level lower than it was written for, see Doubts.
- Term lists: steer keeps five; tree gets `Teamcijfer / Team number` and loses three; kpicard loses one and renames "KPI definition card" to "KPI card" (as in `define.en.js`), with shorter card and percentile definitions (checklist item 12); strategymap gets `Gat / Gap`.

## Recall slots

| Old slot | New slot | State |
|---|---|---|
| pm.perform.kpis#r0 to #r3 | perf.kpis.steer#r0 to #r3 | carried, identical (r3 stays num: the one basic sum of the lesson) |
| none | perf.kpis.steer#r4 | appended, text of `kpis-basis-scorecard.md` |
| pm.perform.tree#r0 | perf.kpis.tree#r0 | changed, num to mc, text of `old-calc-rewrites.md`; key moved to position 4; `lintOk` added (the absolutes are the misconceptions) |
| pm.perform.tree#r1 | perf.kpis.tree#r1 | changed, num to mc, same source; key position 1 |
| pm.perform.tree#r2, #r3 | same index | carried, identical |
| pm.perform.kpicard#r0 to #r3 | same index | carried, identical (r0 stays num: the one basic sum) |
| pm.perform.strategymap#r0 | perf.kpis.strategymap#r0 | changed, num to mc, same source; key moved to position 3 |
| pm.perform.strategymap#r1 to #r3 | same index | carried, identical |

At wiring: add the three entries of `old-calc-rewrites.md` to `micro-retyped-slots.json`. `strategymap#r0` is listed there as carried; the migration table (3.2) says "seeded unless the wave review judges it the same concept", so the reviewer must choose. The pinned `pm.perform.kpis#r1` gives a lint `offtopic` finding in English inside this module (weak rule): `lintOk` or baseline at wiring.

## Pictures

All four are data pictures of existing kinds, in `pictures.old.js`; no painting and no code change.

| Id | Kind | Note |
|---|---|---|
| `perf.kpis.steer.four` | tree | imports `pictures.basis.js` under the final lesson id |
| `perf.kpis.tree.press` | tree | four factors with the owning department under each |
| `perf.kpis.kpicard.card` | table | the filled card, nine fields, same words as the example |
| `perf.kpis.strategymap.map` | flow | four boxes; the "not yet tested" note sits in the customer box, because a flow arrow cannot carry a mark. The arrows point down from cause to effect, so finance is at the bottom (a published map usually has it on top) |

## Sources and grades

Grades: A experiments, meta-analysis or standard; B peer-reviewed or expert support; C practitioner books and cases.

| Claim | Source | Grade | Status |
|---|---|---|---|
| Three to seven numbers | practice rule of thumb | C | labelled "not a law" |
| Scorecard 1992, four questions, "innovation and learning", guard against gaining at another's cost | Kaplan and Norton 1992, HBR | C | verified on 21 Dec (README of this folder) |
| Strategy map | Kaplan and Norton 2000 (HBR), 2004 (Strategy Maps) | C | article and year confirmed by search; not opened |
| Many arrows are logical rather than causal; time lag ignored | Nørreklit 2000, Management Accounting Research 11(1), 65-88 | B | [check] resolved through secondary summaries only (search, 23 Dec); the article itself was not opened. Her own example is not used; "lower costs give more margin" is ours |
| Defenders and critics of the map | carried from the live lesson | C | not re-checked |
| Roughly fifteen to twenty-five measures for a business unit | linked to Kaplan and Norton (1993 article and 1996 book, as reported) | C | [check] softened as the README asks; books not opened |
| Lueg 2015 (mixed evidence) | not used in any lesson | - | abstract-level search: maps go with more successful scorecards, the related 2014 review calls the evidence thin |
| 10% on four factors gives about 46% | arithmetic | - | carried |
| Percentile, ratios, break in the series | common practice | C | carried |

All cases and numbers in them are made up.

## Conflicts in the drafted lessons (not edited)

Each old string occurs exactly once (checked). Also to know, without a text change: `few` defines "Reporting number" as a number someone else needs or manages, while its own first block and the Basis lesson say "a number nobody acts on"; the two fit, but a reviewer may want one wording. `meaning` names the KPI card before `kpicard` (one level up) defines it. The cross-links "Projecten, Meten", "Doelen en targets" and "Gedrag en prikkels" follow the module titles of today.

| # | File | Old | New | Why |
|---|---|---|---|---|
| 1 | `lead.nl.js` | De uitgebreide definitiekaart komt later in deze module. | De KPI-kaart komt later in deze module. | one name for the card |
| 2 | `lead.en.js` | The full definition card comes later in this module. | The KPI card comes later in this module. | one name for the card |
| 3 | `lead.nl.js` | Een cijfer op het bord waar het team niets mee doet of dat het resultaat niet beweegt. | Een cijfer op het bord dat een van de twee eisen mist: het team kan het niet bewegen, of het beweegt het resultaat niet. | term "Bordcijfer" reads as a double of "Rapportagecijfer" (choose) |
| 4 | `lead.en.js` | A number on the board that the team does nothing with or that does not move the result. | A number on the board that misses one of the two requirements: the team cannot move it, or it does not move the result. | same |
| 5 | `tree.nl.js` | en kan het bord elk vakje controleren | en kan het bord de vakjes controleren | lint rule absolute: at wiring the module would start with a finding |
| 6 | `tree.en.js` | and the board can check every box | and the board can check the boxes | lint rule absolute: at wiring the module would start with a finding |
| 7 | `tree.nl.js` | Ja: in een rekenboom werkt elke winst in een tak volledig door tot bovenaan | Ja: in een rekenboom werkt een winst in een tak volledig door tot bovenaan | lint rule absolute: at wiring the module would start with a finding |
| 8 | `tree.en.js` | Yes: in a math tree every gain in a branch carries through to the top in full | Yes: in a math tree a gain in a branch carries through to the top in full | lint rule absolute: at wiring the module would start with a finding |
| 9 | `tree.nl.js` | en er geen enkele tak onverklaard overblijft | en er geen tak onverklaard overblijft | lint rule absolute: at wiring the module would start with a finding |
| 10 | `tree.en.js` | Split it further, so the tree is complete | Split it up, so the tree is complete | lint rule absolute: at wiring the module would start with a finding |
| 11 | `define.nl.js` | het maandrapport voor het bestuur rekent | het maandrapport voor de directie rekent | "bestuur" beside "directie" |
| 12 | `define.nl.js` | in het bestuursverslag, in een vergelijking | in het directieverslag, in een vergelijking | "bestuur" beside "directie" |
| 13 | `define.nl.js` | of aan het bestuur getoond | of aan de directie getoond | "bestuur" beside "directie" |
| 14 | `define.nl.js` | Voor een cijfer naar het bestuur gaat, loop | Voor een cijfer naar de directie gaat, loop | "bestuur" beside "directie" |
| 15 | `define.nl.js` | Schrijf hem voor het bestuur op | Schrijf hem voor de directie op | "bestuur" beside "directie" |
| 16 | `define.nl.js` | Het bestuur beslist op een cijfer | De directie beslist op een cijfer | "bestuur" beside "directie" |
| 17 | `define.nl.js` | waar een bestuurder verkeerd uit kan lezen | waar de directie verkeerd uit kan lezen | "bestuur" beside "directie" |
| 18 | `define.nl.js` | stuurt het bestuur een leverbetrouwbaarheid | stuurt de directie een leverbetrouwbaarheid | "bestuur" beside "directie" |
| 19 | `define.nl.js` | Het stuk gaat morgen naar het bestuur. | Het stuk gaat morgen naar de directie. | "bestuur" beside "directie" |
| 20 | `define.nl.js` | Dat uit het bestuursverslag of dat | Dat uit het directieverslag of dat | "bestuur" beside "directie" |
| 21 | `define.nl.js` | in een vierde rapport voor het bestuur | in een vierde rapport voor de directie | "bestuur" beside "directie" |
| 22 | `define.nl.js` | Een cijfer voor het bestuur heeft een definitie | Een cijfer voor de directie heeft een definitie | "bestuur" beside "directie" |
| 23 | `define.nl.js` | wat een bestuurder verkeerd kan lezen | wat de directie verkeerd kan lezen | "bestuur" beside "directie" |
| 24 | `define.nl.js` | leverbetrouwbaarheid voor het bestuur. | leverbetrouwbaarheid voor de directie. | "bestuur" beside "directie" |
| 25 | `define.nl.js` | wat je controleert voor een cijfer naar het bestuur gaat | wat je controleert voor een cijfer naar de directie gaat | "bestuur" beside "directie" |
| 26 | `define.nl.js` | Eén zin bij een cijfer voor het bestuur | Eén zin bij een cijfer voor de directie | "bestuur" beside "directie" |
| 27 | `define.en.js` | Does the board want to know | Does senior management want to know | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 28 | `define.en.js` | can be a success for the board | can be a success for senior management | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 29 | `define.en.js` | The target the board wants to reach next year | The target senior management wants to reach next year | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 30 | `define.en.js` | the monthly board report calculates | the monthly management report calculates | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 31 | `define.en.js` | in the board report, in a comparison | in the management report, in a comparison | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 32 | `define.en.js` | or shown to the board | or shown to senior management | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 33 | `define.en.js` | The check before the board | The check before senior management | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 34 | `define.en.js` | Before a number goes to the board, you go | Before a number goes to senior management, you go | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 35 | `define.en.js` | Write it for the board in plain words | Write it for senior management in plain words | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 36 | `define.en.js` | The board decides on a number | Senior management decides on a number | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 37 | `define.en.js` | sends the board a delivery reliability | sends senior management a delivery reliability | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 38 | `define.en.js` | The paper goes to the board tomorrow | The paper goes to senior management tomorrow | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 39 | `define.en.js` | The one in the board report or | The one in the management report or | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 40 | `define.en.js` | in a fourth report for the board | in a fourth report for senior management | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 41 | `define.en.js` | A number for the board has a definition | A number for senior management has a definition | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 42 | `define.en.js` | to the check before the board that | to the check before senior management that | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 43 | `define.en.js` | one delivery reliability for the board every quarter | one delivery reliability for senior management every quarter | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 44 | `define.en.js` | before a number goes to the board. | before a number goes to senior management. | checklist item 11: "senior management" for directors, "board" for the thing on the wall |
| 45 | `define.en.js` | One sentence with a number for the board about | One sentence with a number for senior management about | checklist item 11: "senior management" for directors, "board" for the thing on the wall |

## Doubts for the reviewer

1. `kpicard` pre (two managers, 2.1% and 3.4% scrap) asks nearly what `meaning` teaches and asks one level below; `kpicard#r0` (340 of 400) sits close to `meaning`'s worked example. Both carried because pre and slots stay.
2. `kpicard` situation compares two plants with different rules and needs a two-step sum in the model answer. That is what `change` ("Comparing plants") and `dictionary` teach higher up. Kept as carried; a new Werkkennis situation about one card may be better.
3. `strategymap#r0`: the card "gaps" says to agree a measure and an owner, so the pinned key is close to the card. `strategymap#r2`: batch size is no longer named on the card, so the learner has to infer it from the chain.
4. `tree#r1` is nearly given by the card (one step gains, the total gains the same). It applies it to halving, but it is easy.
5. The worked example of `tree` shows the sum that `tree#r1` asks about; it sits in the last part, after the question.
6. Carried texts say "board" for senior management (`tree` pre, `kpis` situation, `strategymap` situation), against checklist item 11. Not changed.
7. `steer#r1` (carried) has a longest key in both languages.
8. `strategymap` practice: the arrow-test match and `predict`'s two-line test are related; check that they do not feel like the same exercise.

## Checks

Own scripts (scratchpad `write-kpis-old/`): `checkLesson`, `checkParts` (why and simpler included), dangling phrases, question lint, select-all order and spread, at most one calculation item per lesson, pictures and labels, nl/en shape, kinds and key positions; unique terms, lesson ids, question texts and option sets over all sixteen lessons; slots, pre and situation against `pm/perform.{nl,en}.js`. Zero errors. Key positions of the four lessons (nl): 3 / 8 / 6 / 6; the carried slots lean to position 2. `validate.js` and browser suites do not read drafts and were not run.

## After the review (23 Dec)

Review: `docs/superpowers/content/reviews/perf-kpis-old-review.md`. All its texts are applied, with the 45 changes listed above (8 with a different new text: 5, 6, 11, 12, 17, 20, 33, 42) and five more in `tree.*.js`. The conflict list above is therefore done.

For the wave 1 wiring, this replaces what this file and `old-calc-rewrites.md` say about the slots:

- `tests/fixtures/micro-retyped-slots.json` gets only `pm.perform.tree#r1`.
- `tree#r0` and `strategymap#r0` are marked `{ seed: 'r0' }` in the wave block: they ask about another concept than the live question.
- `steer#r4` is appended, with the new text.
- `steer#r1` gets `lintOk` (`offtopic` in English, pinned text).
- `tree` and `strategymap` have a fourth practice item (c3).
- The situations of `steer` (en) and `kpicard` and the English `sayIt` of `kpicard` differ from live; these are not pinned.
