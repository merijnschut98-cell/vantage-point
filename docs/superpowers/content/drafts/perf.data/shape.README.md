# perf.data D3 drafts: "Wat één cijfer verbergt / What one number hides" (`shape`)

Draft only, not registered in the app. Files: `shape.nl.js`, `shape.en.js`, `shape.pictures.js` (at wiring it joins `src/content/courses/pictures/perf.data.js`).

| Level | Lesson | Parts | Pre / recall / practice | Picture |
|---|---|---|---|---|
| Basis | `perf.data.average` | 3 | 1 / 4 / 2 | chart: dots, three panels, same average of 20 days |
| Werkkennis | `perf.data.summary` | 3 | 1 / 4 / 2 | chart: dots, median and promised line, open cases outlined, slowest ringed |
| Gevorderd | `perf.data.mix` | 4 | 1 / 5 / 2 | chart: paired bars; table: jobs on time |
| Expert | `perf.data.blindspot` | 4 | 1 / 5 / 2 | two charts: line with a break after June; average and median over the whole year |

All questions are tap answers: no `num`, no `gap`, no sums asked. All companies, cases and numbers are made up and marked as examples.

## Numbers

- `average` and `mix` use the proposal's "Worked numbers for the writer" unchanged.
- `summary` and `blindspot` use the values of the chart samples (`tests/fixtures/charts.js`, `summary` and `blind`). From the `summary` values the text reads: 14 of the 16 delivered orders within 20 days, three open orders already past 20, slowest delivered 46.

## Claims

| Claim | Grade | Note |
|---|---|---|
| A total can move the other way from its parts when the mix shifts | A as arithmetic | shown on made-up numbers; no real case cited |
| Percentages of unequal groups and percentiles of groups cannot simply be averaged | A as mathematics | |
| Finished cases alone flatter the result | logic | shown with an example, not attributed to research |
| Put the worst cases next to the summary; show old and new summary side by side | C | the lesson calls the first a way of working from practice |
| A median often lies below an average | holds for long-tailed times | the lesson says "often", and that the drop can come from it |

## Links and choices

- Links are plain names: "Spreiding en besluiten / Variation and decisions" (small numbers; contradicting someone's number; its lessons are not written yet), Agile flow metrics (age of open work), "the module on KPIs" (what a number hides).
- `perf.dashboards` is not linked: no lesson here touches the choice of chart or layout.
- A suspicion that a summary was switched on purpose goes to the learner's own project lead (checklist rule 13).
- `blindspot` has two pictures: part 3 shows the switched series, part 4 both lines over the whole year.
- Changed after the review of 22 Dec (all 26 findings applied).
- No bank items.

## Checks

Own script over both languages (lesson, parts, links, select-all spread, question lint, key positions, key length (not clearly, about 15 percent, the longest or shortest), picture checks, nl/en parity): 0 findings. Key positions 6/5/5/6. `node src/content/courses/validate.js` passed (it does not read drafts). `tests/chart.test.js` passed. All six pictures were rendered at 390 and 320 px, light and dark, nl and en, with the number folds open, using the measuring code of `e2e/chart.mjs`: no findings.
