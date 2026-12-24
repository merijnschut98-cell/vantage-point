# Weak wrong options in the practice test banks, and contradictions in eight modules

24 December 2026, branch bank-weak. Two jobs: the `offtopic` findings in the practice test banks, and worked examples that say something else than the questions around them.

## A. Wrong options that are off the subject

34 lint findings in 29 questions. Each question was answered blind first; all 29 answers matched the key. After that:

| Outcome | Count |
|---|---|
| Wrong option rewritten (nl and en) | 2 |
| Text repaired | 3 |
| Questions with `lintOk` and a reason | 28 (33 language entries) |

pm.lead.kata#b25 is in the first and the last row. The bank baseline (`tests/fixtures/v18-bank-lint-baseline.json`) is now empty.

- pm.stuck.experiment#b15: the option about one depot testing for a year became the depot that wants it most, with extra support.
- pm.lead.kata#b25: the runner-up named "somewhere this year" where the question asks for the next two weeks; it now has no date at all. The explanation names the option by its words, not by its place.
- pm.lead.listen#b23: the explanation said three closed questions; there are two.
- pm.perform.hoshin#b18: the Dutch runner-up had an extra clause that the English lacks and that gave it away. Removed.

No general sharpening: a harder live test is a choice for the app's owner (`docs/superpowers/plans/2026-12-24-bank-strength.md`).

Doubts left as they are, because the explanation deals with them: the runner-up of pm.outside.disagree#b25 and the director's statement in pm.outside.trust#b21.

**What is stored.** `applyTest` in `src/core/practicetest.js` stores percentages, attempts, the last day, counts per topic and item ids, never an option's text. A running test lives in memory only. Lesson reviews are kept by lesson and index (`#r0`). Changed option texts break nothing saved.

## B. Contradictions between an example and its questions

Read in full in Dutch, with every sum recalculated: eng.flow, eng.quality, eng.lines, eng.maintenance, eng.reliability, eng.improve, pm.measure, pm.analyse. pm.improve does not exist; eng.improve was read in its place. The English was checked only where something was found.

Repaired, nl and en; none of these lessons has a film:

| Place | It said | Against | Now |
|---|---|---|---|
| eng.reliability.rca r0 | second failure this year is a repeat failure; "three in a year" is a wrong option | eng.reliability.program, text and r4: a repeat failure is the same failure mode three times or more in a year | third time this year in the same way; the wrong option asks for a fourth |
| eng.reliability.riskbased example | €27,000 removed for €25,000 a year "nearly pays for itself" | the lesson's rule and r1: act when the risk removed is larger than the annual cost | "just pays for itself" |
| pm.measure.map p0 | seven steps, nine days, every step under an hour | the example with the same seven steps and nine days: design takes 1.5 hours | under two hours |
| pm.analyse.outside example | the Monday rule was introduced by the management team | same example, its answer and r0: the sponsor introduced it | the clause is gone |
| eng.lines.risk r4 | "which two assumptions" move the case most: ramp-up loss and residual value | the text: extra years of saving often count more than any other assumption | "which of these pairs"; key unchanged |
| eng.lines.variants example | 340 instead of 420 is "more than a fifth fewer" | 80 ÷ 420 = 19% | "almost a fifth" |
| eng.quality.stackup example | play "a good 0.5 mm" | 60 − 20 − 25 − 14.5 = 0.5, and 0.25 to 0.75 in the same example | "0.5 mm" |
| eng.quality.gauges example | "a good 0.0028 mm" too big | 0.0115 × 0.03 × 8 = 0.00276 | "almost 0.0028 mm" |

Left:

- eng.lines.linechange: known, a film uses the numbers.
- eng.quality.tolerance: the 1-10-100 rule, against an example where the customer stage costs about ten times as much. A rule of thumb; the order question still holds.
- eng.flow.changeover: adjusting is "often half of a changeover" (text, r4, bank b33); in the example it is 30 of 90 minutes. "Often" allows it, and it is still the largest part.

## Seen, not changed

- Bank explanations that point to an option by its place: eng.improve.breakdown#b14, eng.improve.whys#b2 (en), pm.analyse.tollgate#b30, pm.stuck.buytime#b11 (en), pm.stuck.sponsor#b32, pm.lead.feedback#b12, pm.portfolio.msp#b4. Lesson questions that do the same: pm.intake.problemstatement p0, pm.analyse.hypothesis r0, pm.negotiate.concede p0, pm.agile.flowmetrics r1.
- Dutch and English differ slightly: the runner-up of pm.agile.principles#b4 and pm.outside.disagree#b23.

## Review and option places (24 December)

Every changed text was read again against its lesson, nl and en: sums right, one right answer each. Three wordings were made more natural (eng.quality.gauges example, pm.lead.kata#b25 why, pm.stuck.experiment#b15 why in Dutch).

Lessons show multiple-choice options in file order the first time and reordered on a repeat, so an explanation that says "the first answer" can point at the wrong one. In pm.lead#b5 it was already wrong the first time. Explanations now name the option by its words:

- Banks: eng.improve#b2 b4 b14, eng.transformers#b19, eng.lines#b40, pm.analyse#b30, pm.intake#b40 b44, pm.measure#b26, pm.plan#b19, pm.stuck#b11 b32, pm.lead#b5 b12 b18, pm.portfolio#b4 b26.
- Lessons: pm.intake.problemstatement p0, pm.analyse.hypothesis r0, pm.negotiate.concede p0, pm.agile.flowmetrics r1, pm.land.sdca r1 r2, pm.close.claim r1, pm.close.stop r2.
- Reworded so the new lint rule does not mistake them: pm.outside.fail#b13, speak.structure.shape r4.

New lint rule `byplace` (src/core/questionlint.js): an ordinal right before "answer" or "option" in `why` or `hint`. It also runs beside `lintOk`. It does not see "the first and the third".

Still to repair, in modules others are working on: eng.cost.cashflow r4, pm.agile.stories p0, pm.agile.flowmetrics r2 (these three are in the lint baseline), pm.negotiate.assert p0 r3, pm.consult.practice c1.

The options that differed between nl and en are level: pm.agile.principles#b4 (en now names integration too), pm.outside.disagree#b23 (en "Own servers are safer").
