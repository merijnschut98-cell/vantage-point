# perf.data D2 drafts (22 Dec): "Waar komt het cijfer vandaan? / Where does the number come from?" (`source`)

Draft only, not registered in the app. Files: `source.nl.js`, `source.en.js` (same keys and structure), `source.pictures.js`.

| Level | Lesson | Parts | Recall / practice / pre | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.data.path` | 3 (steps, loss, walk) | 4 / 2 / 1 | five steps of one number, what is lost at each, walking one number back |
| Werkkennis | `perf.data.extract` | 4 (ask, total, edges, original) | 4 / 2 / 1 | a request IT can carry out, four checks, keeping the original |
| Gevorderd | `perf.data.reconcile` | 5 (side, piles, leads, excel, gap) | 5 / 3 / 1 | matching record by record, choosing the leading source, when a gap is fine |
| Expert | `perf.data.corrections` | 4 (normal, rules, trace, justfix) | 4 / 2 / 1 | rules for changing a number inside an organisation |

All questions are tap answers: no `num`, no `gap`. Levels 1 and 2 have a worked example, 3 and 4 a faded one.

## Deviations from the proposal

- `extract` has no picture, although the proposal lists a table: a picture cannot sit on the example card, so the eight rows would show twice. The worked example carries them (review E5).
- The other pictures are drafted in `source.pictures.js`; at wiring it moves to `src/content/courses/pictures/perf.data.js`.
- `reconcile` uses a table of the four piles, not a grid: the piles do not form two axes.
- The `path` flow sits in the part `loss`, not in `steps`, so its notes follow the text that explains them.
- `extract` recall 3 and `corrections` recall 2 are about the part that asks them (the original, the trace).

## Sources per claim

Grades as in the proposal, section 4: A, B, C. All cases, names and numbers in them are made up.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| Empty fields in maintenance work orders affect the results (path) | Conte, Bolland, Phan, Brundage and Sexton 2021, PHM Society European Conference 6(1) | B, one study | abstract page read (summary). "Not random" is not used |
| Maintenance system data have problems that can distort calculations; six cases in one company (path) | Gitzel, Subbiah and Ganz 2018, ICORES, pp. 170-177 | B/C | abstract and introduction read in the PDF |
| Four causes of two reports differing (reconcile) | the app's own lesson `eng.itbasics.reports` | - | recalled in one part, not taught again |
| Completeness, uniqueness, validity (extract) | the app's own lesson `eng.industry40.dimensions` | C | linked |
| Data owner (corrections) | the app's own lesson `eng.industry40.ownership` | - | linked, one line of explanation |
| The correction rules (corrections) | none | C | the lesson says it is good practice, not proven in trials |
| Walking a number back, checking an extract, matching lists (path, extract, reconcile) | none | C | taught as practice, no research claimed |

## Checks (scratch script, 22 Dec)

- `validateModule` with a stand-in index entry: no errors except "needs 2-8 topics" (the stand-in holds one topic).
- `checkPictureData` and `checkModulePictures`: no errors.
- Question lint on the drafts (`lintModule`), after the review fixes: five findings from the review's own wording, left as given. `reconcile#r4` absolute (nl, en), `corrections#r1` absolute and off-topic (en), `extract#r1` off-topic (nl). `scripts/lintquestions.js` reads only registered modules.
- nl and en have the same structure and the same key positions. Keys of single-answer questions: position 1: 4, 2: 6, 3: 6, 4: 5.

## For wiring

- Links are written as module or lesson names without ids: "Data en digitale productie" (`eng.industry40`).
- Not written: bank items (10 for this topic, proposal section 5).
