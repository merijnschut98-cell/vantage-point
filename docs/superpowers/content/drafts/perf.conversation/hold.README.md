# perf.conversation C3 drafts (22 Dec): "Afspraken en aanspreken / Agreements and holding people to them" (`hold`)

Draft only, not registered in the app. Files: `hold.nl.js`, `hold.en.js` (same shape), `hold.pictures.js`. No bank items.

| Level | Lesson | Parts | Recall / practice | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.conversation.owner` | 4 | 4 / 4 | the start: one name, one day, something to see |
| Werkkennis | `perf.conversation.agree` | 6 | 6 / 4 | getting a real yes from a person |
| Gevorderd | `perf.conversation.promise` | 7 | 7 / 5 | what a broken agreement calls for, first to third time |
| Expert | `perf.conversation.peers` | 6 | 6 / 4 | handing it to the team and stepping back |

All four are new lessons; no old lesson moves in.

## Choices

- Learner: junior Lean consultant in the first line of every lesson. He holds others only to agreements made with him; the team lead holds his own crew to theirs.
- One captain scene: the situation of `promise` (hockey, goalkeeper kit).
- `agree`, `promise` and `peers` end with an example part that the proposal's part list does not name. The validator asks for exactly one example per lesson (worked at levels 1 and 2, faded at 3 and 4). Each example part asks one recall question.
- Pictures: the table on `owner` and the flow on `promise`, as the proposal lists. No film.
- Linked conversation questions: `c0` then `c1` in each lesson.
- Safety does not wait for a third time: the supervisor on the floor at once (`promise`), and the same person in `peers`.
- The action list itself is left to `perf.rhythm.followup` ("Acties die echt dicht gaan / Actions that really close"), linked from `owner` and `peers`.
- All names and examples are made up and marked so in each example.

## Sources, and how far each was read (22 Dec)

| Claim in the lessons | Source | Read |
|---|---|---|
| An if-then thought out in advance helps people do what they meant to (`agree`), said to be mostly about personal goals, the work case our own step | Gollwitzer and Sheeran (2006), *Advances in Experimental Social Psychology* 38:69-119 | The abstract as reproduced in a search result (94 tests, d = .65). The full text returned 403 |
| In group tasks people often do less when nobody sees their share (`peers`) | Karau and Williams (1993), *JPSP* 65:681-706 | A search summary of the abstract (78 studies; evaluation potential a strong moderator). Full text not opened |
| Whether teams that hold each other to it perform better is not known for sure; the research is thin (`peers`) | [65 student teams](https://pmc.ncbi.nlm.nih.gov/articles/PMC8600914) | Abstract: more effort in established teams, no significant gain in task performance |

Not used: Sheeran et al. (2024) and Rashid's Harvard dissertation, neither opened. No number from any study is in a lesson.

Practice, not research, and said so where it matters: first, second and third time (`promise`); saying the agreement back (`agree`).

## Checks

`validateModule` on the topic alone: only "needs 2-8 topics" (the module has one topic in that run). `checkModulePictures`, select-all order and `lintQuestion` (pre, recall, practice; nl and en): no findings. `validate.js` passes but does not read drafts. `npm test` not run.
