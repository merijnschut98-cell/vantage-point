# perf.goals practice test draft (23 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`. 48 items, no variants, no charts, no `num` item (the validator warns "no num item in the bank"; there are no sums in this bank).

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `goal` | b1, b11, b12 | b13-b15 | b2-b4 | b5, b19, b20 | 3/3/3/3 |
| `cascade` | b6, b7 | b8-b10 | b16-b18 | b21, b22 | 2/3/3/2 |
| `ogsm` | b23, b24 | b25-b27 | b28, b29 | b30, b31 | 2/3/2/2 |
| `okr` | b32, b33 | b34-b36 | b37, b38 | b39, b40 | 2/3/2/2 |
| `execution` | b41, b42 | b43, b44 | b45, b46 | b47, b48 | 2/2/2/2 |

Kinds: 33 mc, 1 best (b18), 8 select-all (b7, b16, b19, b22, b30, b33, b43, b45), 3 order (b2, b40, b46), 3 match (b10, b29, b31), no gap (the validator warns about it, accepted). Right answer of the mc and best items: positions 9, 8, 9, 8. Select-all keys: 2,5; 1,4,5; 2,4; 3,4; 2,3,6; 1,4; 2,5; 3,4,6 (the test shows options in file order).

## The ten old items

They are still in `banks/pm.perform.*` on this branch; there is no waiting folder yet. They keep their numbers b11 to b20 (the full id changes with the source lesson). At wiring they leave `pm.perform`; do not copy the old texts over these.

| Item | Level | Change |
|---|---|---|
| b11 missing target | `smart`, Basis | Stem and options shortened. Same key. |
| b12 who answers | `smart`, Basis | Shortened. "Assignable" left out of the stem (odd for a person). |
| b13 team proposes 68% | `targets`, Werkkennis | Was `best`; the old runner-up (accept 68%, below the average of 71) is not second best under the lesson, so now `mc`. New distractor that also asks a question, so the key is not the only one. |
| b14 trigger | `targets`, Werkkennis | Same numbers and key; options shortened. |
| b15 four teams | `targets`, Werkkennis | Changed. The old stem asked which reported figure to check, but a team that reports a miss has not overstated. Now: own sample of last month, teams report that month now, where is an overstated figure most likely. Same key (team D). |
| b16 breakthroughs | `hoshin`, Gevorderd | Wrong options are daily management without the word "keep"; keys name a bigger step. |
| b17 means become objectives | `hoshin`, Gevorderd | Shortened. |
| b18 scanners missing | `hoshin`, Gevorderd | Still `best`; shortened, one distractor replaced. |
| b19 distorted data | `deming`, Expert | Was a gap with a word bank, also `deming` practice 0. Now a select-all under the same number (agreed by the integrator): what you do when a figure lands exactly on target six months running. Parcel depot. |
| b20 whom a hard goal helps | `deming`, Expert | "Four people, one goal" made clear; two distractors have a method too, and one now lacks the method with control, so the item tests both conditions. |

The blueprint cells of `goal` 1, 2 and 4 and `cascade` 3 are built from the `targets` part of `pm.perform.blueprint.js`.

## Closest pairs with lesson questions

Compared on trap and key with the pre, recall, practice, situation and term cards of the 20 lessons. No stem is a near duplicate (validator).

| Item | Card | Why it is still a different question |
|---|---|---|
| b20 | `deming` recall 3 (when hard targets help) | Same rule, now applied to four people. Old item, kept as the proposal asks. |
| b17 | `ogsmrun` recall 4, `hoshin` practice 0 | Same rule (means become objectives), other case. Old item. |
| b38 | `okrstretch` practice 1 and recall 0 | Those read signs or choose a type; b38 asks what to do in week 8. |
| b46 | `wigfit` recall 3 | That asks what to check after weeks; b46 orders the reading with a delay. |
| b30 | `ogsmtest` practice 1 | That reads signs of a poster; b30 asks what to agree beforehand. |
| b43 | `wigrun` recall 3 | That covers the vague and the handed-out promise; b43 adds daily work and a hoped-for result. |
| b26, b27 | `ogsmrun` cards, `ogsmtest` pre | Still close to a card; accepted by the review. |
| b35, b37, b39 | `okr` lessons | Each recalls one card sentence; accepted by the review. |
| b2 | `stretch` pre | That picks the first goal; b2 adds the switch. |
| b22 | `ownership` pre | That names the finding; b22 asks what a director does. |

## Closest pairs with other banks

- `pm.perform` b2 (guard: share of tickets reopened): a first draft of b1 had the same trap. b1 now tests that not every objective needs a number.
- `pm.perform` b39 (target outside the limits), b24 to b26 (gaming): no item here tests the same rule.
- `perf.behaviour` (bonuses, gaming) and `perf.rhythm` (reviews, stopping a count): no item with the same key. b40 (ending OKR openly) is nearest to `perf.rhythm` b32 (stopping a daily count): both end something openly, on different lessons.

## Sources

Every item quotes a teach, example or term sentence of its lesson, in nl and en. Research claims go no further than the lessons: no framework is said to work.

## Changes after the review (23 Dec)

`docs/superpowers/content/reviews/perf-goals-bank-review.md`: all 18 Important and 18 Minor points applied with its texts (m17 and m18 ask for no change). Main reasons: select-all keys followed "every other option"; b6, b31, b43 and b48 were lesson questions in other clothes; keys could be guessed from tone or card wording; b19 was replaced.

Then a blind reader's notes (all answers right on the old texts, several guessable from the form). Still holding after the review and changed here:

- Guessable: b13 (a second option also asks first), b16 (wrong options no longer say "keep", keys no longer say "another way"), b24 (two wrong options also start with agreeing together), b25 (wrong options carry names and a date), b43 (wrong options no longer plain opposites), b45 (wrong options are habits of the method, not a ranking and a prize).
- b15: a second answer was defensible (team C near the limit); the month is now over, so C already met the target.
- Read twice: b9, b20, b27, b35, b36.

Wording that departs from the review's texts: b9, b16, b20, b25, b27, b35, b36, b43, b45, and the first sentences of b15.

Not changed: b22 (the video option; the stem asks what shows that it comes first), m18 (coverage) for a later round.

## Second blind round (23 Dec)

A reader without the key answered 41 of the 42 choice items as the key. b43 had a third option that could count as a promise; the re-review replaced it. Four Dutch phrases that had to be read twice were rewritten (b6, b12, b13, b36).
