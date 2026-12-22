# perf.conversation C3 drafts (22 Dec): "Afspraken en aanspreken / Agreements and holding people to them" (`hold`)

Draft only, not registered in the app. Files: `hold.nl.js`, `hold.en.js` (same shape), `hold.pictures.js`. No bank items.

| Level | Lesson | Parts | Recall / practice | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.conversation.owner` | 4 | 4 / 4 | the start: one name, one day, something to see |
| Werkkennis | `perf.conversation.agree` | 5 | 6 / 4 | getting a real yes from a person |
| Gevorderd | `perf.conversation.promise` | 6 | 6 / 5 | what a broken agreement calls for, first to third time |
| Expert | `perf.conversation.peers` | 5 | 5 / 4 | handing it to the team and stepping back |

All four are new lessons; no old lesson moves in.

## Choices

- Learner: junior Lean consultant in the first line of every lesson. He holds others only to agreements made with him; the team lead holds his own crew to theirs.
- One captain scene: the situation of `promise` (hockey, goalkeeper kit).
- The example of `agree`, `promise` and `peers` sits inside a teaching part (`repeat`, `twice`, `back`). `owner` has its own example part, as the proposal lists.
- Pictures: the table on `owner` and the flow on `promise`, as the proposal lists. No film.
- Linked conversation questions: `c0` then `c1` in each lesson.
- Danger means someone can get hurt. It does not wait for a third time and is not the same as a late action or a cost to the client: the supervisor on the floor at once (`promise`, `peers`).
- The action list itself is left to `perf.rhythm.followup` ("Acties die echt dicht gaan / Actions that really close"), linked from `owner` and `peers`.
- All names and examples are made up and marked so in each example.

## Sources, and how far each was read (22 Dec)

| Claim in the lessons | Source | Read |
|---|---|---|
| An if-then thought out in advance helps people do what they meant to (`agree`), said to be mostly about personal goals, the work case our own step | Gollwitzer and Sheeran (2006), *Advances in Experimental Social Psychology* 38:69-119 | The meta-analysis itself not opened. The reviewer read the relevant passage of the same authors' [overview chapter](https://cancercontrol.cancer.gov/brp/constructs/implementation_intentions/goal_intent_attain.pdf) (94 studies, d = .65, health examples) |
| In group tasks people often do less when nobody sees their share (`peers`) | Karau and Williams (1993), *JPSP* 65:681-706 | The reviewer read the [abstract](https://api.openalex.org/works/doi:10.1037/0022-3514.65.4.681) (78 studies; loafing robust; evaluation potential an especially strong influence). Full text not opened |
| Whether teams that hold each other to it perform better is not known for sure; the research is thin (`peers`) | [65 student teams](https://pmc.ncbi.nlm.nih.gov/articles/PMC8600914) | Abstract: more effort in established teams, no significant gain in task performance |

Not used: Sheeran et al. (2024) and Rashid's Harvard dissertation, neither opened. No number from any study is in a lesson.

Practice, not research, and said so where it matters: first, second and third time (`promise`); saying the agreement back (`agree`); that chasing teaches the team you guard the agreements (`peers`).

## Checks

`validateModule` on the topic alone: only "needs 2-8 topics" (the module has one topic in that run). `checkModulePictures`, select-all order and `lintQuestion` (pre, recall, practice; nl and en): no findings. `validate.js` passes but does not read drafts. `npm test` not run.
