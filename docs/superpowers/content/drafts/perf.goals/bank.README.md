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

Kinds: 33 mc, 1 best (b18), 8 select-all, 3 order (b2, b40, b46), 2 match (b10, b29), 1 gap with a word bank (b19). Right answer of the mc and best items: positions 9, 9, 8, 8.

## The ten old items

They are still in `banks/pm.perform.*` on this branch; there is no waiting folder yet. They keep their numbers b11 to b20 (the full id changes with the source lesson). At wiring they leave `pm.perform`; do not copy the old texts over these.

| Item | Level | Change |
|---|---|---|
| b11 missing target | `smart`, Basis | Stem and options shortened. Same key. |
| b12 who answers | `smart`, Basis | Shortened. "Assignable" left out of the stem (odd for a person). |
| b13 team proposes 68% | `targets`, Werkkennis | Was `best`; the old runner-up (accept 68%, below the average of 71) is not second best under the lesson, so now `mc`. New distractor that also asks a question, so the key is not the only one. |
| b14 trigger | `targets`, Werkkennis | Same numbers and key; options shortened. |
| b15 four teams | `targets`, Werkkennis | Changed. The old stem asked which reported figure to check, but a team that reports a miss has not overstated. Now: own sample, teams still have to report, where is overstating most likely. Same key (team D). |
| b16 breakthroughs | `hoshin`, Gevorderd | Wrong options no longer all start with "Keep". |
| b17 means become objectives | `hoshin`, Gevorderd | Shortened. |
| b18 scanners missing | `hoshin`, Gevorderd | Still `best`; shortened, one distractor replaced. |
| b19 gap "data" | `deming`, Expert | The word is still taught (part "ways"). Hospital lab replaced by a parcel depot, so no patient matter in the scene. |
| b20 whom a hard goal helps | `deming`, Expert | "Four people, one goal" made clear; two distractors now have a method too, so the key is not the only one. |

The blueprint cells of `goal` 1, 2 and 4 and `cascade` 3 are built from the `targets` part of `pm.perform.blueprint.js`.

## Closest pairs with lesson questions

Compared on trap and key with the pre, recall, practice, situation and term cards of the 20 lessons. No stem is a near duplicate (validator).

| Item | Card | Why it is still a different question |
|---|---|---|
| b20 | `deming` recall 3 (when hard targets help) | Same rule, now applied to four people. Old item, kept as the proposal asks. |
| b19 | `deming` practice 0 (match Joiner) | Same idea (changed counting). Old item. |
| b17 | `ogsmrun` recall 4, `hoshin` practice 0 | Same rule (means become objectives), other case. Old item. |
| b38 | `okrstretch` practice 1 and recall 0 | Those read signs or choose a type; b38 asks what to do in week 8. |
| b46 | `wigfit` recall 3 | That asks what to check after weeks; b46 orders the reading with a delay. |
| b31 | `ogsmtest` recall 3 | That answers "it is proven"; b31 asks which part has research. |
| b30 | `ogsmtest` practice 1 | That reads signs of a poster; b30 asks what to agree beforehand. |
| b48 | `wiglast` recall 2, practice 2 | Those are about chairing; b48 asks for the other arrangements. |
| b2 | `stretch` pre | That picks the first goal; b2 adds the switch. |
| b22 | `ownership` pre | That names the finding; b22 asks what a director does. |

## Closest pairs with other banks

- `pm.perform` b2 (guard: share of tickets reopened): a first draft of b1 had the same trap. b1 now tests that not every objective needs a number.
- `pm.perform` b39 (target outside the limits), b24 to b26 (gaming): no item here tests the same rule.
- `perf.behaviour` (bonuses, gaming) and `perf.rhythm` (reviews, stopping a count): no item with the same key. b40 (ending OKR openly) is nearest to `perf.rhythm` b32 (stopping a daily count): both end something openly, on different lessons.

## Sources

Every item quotes a teach, example or term sentence of its lesson, in nl and en. Research claims go no further than the lessons: no framework is said to work.

## Doubts for the reviewer

1. b19 keeps its word bank at Expert; the question standard allows `choices` at Basis only, CLAUDE.md prefers tap answers. Drop the choices or keep?
2. b20 and b17 are close to lesson cards (table above); they are old items.
3. b4 and b21: is the key the most friendly option?
4. b7 and b16 (select-all): are the wrong options fair, or could one be argued as right?
5. b41 to b48: the framework items lean on the lesson's own advice ("as our advice"); check that no key states it as research.
