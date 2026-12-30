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

## For the practice test

What the twelve lessons of this module already use, per topic. A test question takes a new situation, new numbers and, where it names someone, a new name. Taken from the final nl lessons (`talk` and `feedback` from the main branch, `hold` from this branch), including pictures, models and pushback.

### `talk` (Een gesprek over een cijfer en verder)

Names: Ron, Bram, Mark, Sara, Ahmed, Kees, Ingrid, Hans, Sandra. Street: Dorpsstraat.

| Lesson | Situations | Numbers |
|---|---|---|
| `purpose` | Kitchen cabinet factory, team lead Ron at the day board, sheet material late; "you are behind again"; boxes leaving without a label; line 3 standing still; pallets leaving on time; changeover time. Hockey: captain, Bram misses training | 7 of 10 orders on the planned day; 3 of 8 boxes; 3 of the last 6 trainings; 4 hours; 16 of 20 pallets; 50 minutes |
| `dialogue` | Grid operator, weekly talk with Mark: jobs started on the planned day, storm and material, spare pumps, no cable at the Dorpsstraat. Monthly talk at a parts maker: delivery reliability of a value stream drops, plant manager attacks the team lead | 24 weeks; average 84%, limits 76 and 92%; 70% (28 of 40); 12 missed, 5 storm, 7 material; 40 planned, 30 started, 4 weather, 6 material (60%); 81% against target 85%; 92% to 81% |
| `stuck` | Pump factory, team lead Kees and lead time: "it's purchasing", a part later than agreed, plant manager Ingrid bursts in; going to look together at the packing table | three late orders; a part two weeks late; ten minutes; half past eight; Wednesday nine o'clock |
| `person` | Metal company, plant manager Sandra: "the problem is Hans"; night shift makes fewer pieces (smaller series); Hans starting late; Hans says he goes to hospital; table passed to HR | six weeks; follow him three days |

### `feedback` (Feedback op resultaat)

Names: Sara, Ahmed, Mark, Kees, Ingrid, Peter, Sam. Researchers named: Kluger and DeNisi (1996), Amy Edmondson.

| Lesson | Situations | Numbers |
|---|---|---|
| `task` | Warehouse, five sentences rewritten (missing labels, order to the wrong address, last cart full, open boxes); workshop bins with wrong parts; measuring points left empty on a form; night shift less scrap; rush order; tool at a station; a planning shown for judgement; pallets labelled. Home: bicycle chain | 3 of 10 labels; order 12; 4 of 20 boxes; 2 of 5 points; 3 weeks; 3 of 8 bins; 50 minutes; station 4; 3 boxes without slip; 4 of 5 jobs |
| `teamnumbers` | Mark's crew and its chart of jobs started on the planned day, loading the van the evening before, warehouse sets things ready, one man short in week 4; "the chart is there to tell us off". Hockey: goals against from penalty corners | 12 weeks; about 71% then 80% (values 71, 70, 72, 70, 71, 71, 80, 81, 79, 81, 80, 80); week 4, week 7; 7 then 3 goals in six matches each; ten minutes |
| `nohelp` | Packing department, weekly count of late orders, orders arrive late from production (Ingrid); monthly figures on the twentieth; counting jobs per mechanic; league table of three crews | five months; after three o'clock; within an hour; the 20th; three crews; four weeks |
| `coach` | Plant manager of a plastics factory counted in the weekly meeting, "who was on that shift?"; metal company, press shop scrap red, threat about the team lead's job; line 4; hospital nursing teams and medication errors (Edmondson) | 30 minutes; 42 statements and 6 questions (12.5%); third month red; two weeks |

### `hold` (Afspraken en aanspreken)

Names: Sara, Mark, Kees, Ahmed, Ingrid, Sam, Wim.

| Lesson | Situations | Numbers and days |
|---|---|---|
| `owner` | Workshop board with four vague actions (stock of bearings, call planning, make an instruction, test a pump); check pumps; filters; new label; new cart; calling a supplier; maintenance crew and a rattling fan (Ingrid) | Thursday, Friday, Wednesday, today, tomorrow |
| `agree` | Parts list from planner Sara; fault list; a count; data from a system that is sometimes down; lead times for an improvement analysis (Mark, team lead Kees) | Tuesday, Wednesday, Thursday, Friday; three breakdowns |
| `promise` | Breakdown figures not sent on Tuesday (Mark); readings not sent (Kees); a list and an export broken since an update (Ahmed); older mechanic; machine without its guard; leak of hot oil. Hockey: Wim forgot the goalkeeper kit | Thursday, Friday, Monday; first, second, third time; twenty years older |
| `peers` | Assembly team, Monday reminders, team lead Sara; Ahmed's label on the cart; planning and warehouse and the call-off; a missed analysis; "that was yours, wasn't it?" | Mondays; two months; six weeks; Friday to Tuesday |

Recurring across the module: hockey captain scenes (training attendance, penalty corners, goalkeeper kit); warehouse, pumps, labels, pallets and carts; "Thursday" and "Friday" as deadlines. The everyday comparisons in the simpler texts (bike, bins, bus, dinner, babysitter, and so on) are also taken.
