# perf.dashboards B2 `charts` (De juiste grafiek / Choosing the chart): draft

Four lessons, one per level: `question` (Basis), `clean` (Werkkennis), `dense` (Gevorderd), `mislead` (Expert). Files: `charts.nl.js`, `charts.en.js`, `charts.pictures.js`. Not wired, no bank items. All cases and numbers are made up and marked as such. No calculations, no gap or number questions.

Lesson pictures (at most two): `question.forms` (line and columns) and `question.table`; `clean.beforeafter`; `dense.target` and `dense.teams`; `mislead.axis` and `mislead.measures`. Charts in practice questions only: `question.pick` (A to D), `clean.two` (cut axis, to repair), `dense.four` (A to D), `mislead.year`.

## Missing drawings and what stands in their place

| Proposal asks | Component | In this draft |
|---|---|---|
| Bullet graph (`dense` picture 1) | no background ranges | one bar with a target line (`dense.target`); the ranges are given in the text (below 75 poor, 75 to 85 fair, from 85 good), and the text says they are missing from the drawing |
| Second vertical axis (`mislead` picture 2, drawn twice) | none | two panels, each with its own scale from zero; the text says in words how a second axis (120 to 180 next to 30 to 33) would make both lines run from bottom to top. The learner never sees the mistake itself |
| Sparkline (`dense` part 3) | no word-sized line | described in words ("Team A 84%" followed by a little line) |
| Separate legend in the "before" chart (`clean`) | the key and the labels at the bars are fixed | the legend is taught in part `labels` in words; before and after differ in order and axis only |
| 3D, shadows, pie (`clean`), gauge (`dense`) | none | words only, as the proposal allows for 3D and pies |

With the ranges or a second axis built, `dense.target` and `mislead.measures` can be replaced without changing the questions.

## Sources

Checked on 23 Dec through web search result summaries only; no full text was opened. The reviewer should not treat these as read in the source.

| Used in | Claim | Source |
|---|---|---|
| `clean` part `eye` | position and length on a shared line are judged better than angle and area | Cleveland and McGill (1984), JASA 79; repeated by Heer and Bostock (2010). The finer ranking is disputed; the lesson does not give it |
| `clean` part `pie` | for parts of one whole, pies and bars differ little and both beat a table | Spence and Lewandowsky (1991), Applied Cognitive Psychology 5:61-77, abstract as reported |
| `clean` part `labels` | 3D costs a little accuracy | Zacks et al. (1998), as given in the proposal (abstract); not searched again. Not named in the lesson |
| `mislead` part `warning` | five studies; cut-off bars look like a bigger difference, also after an explanation | Yang et al. (2021), J. of Applied Research in Memory and Cognition 10(2):298-311 |
| `dense` part `bullet` | designed to replace gauges; value, target, ranges | Few, Bullet Graph Design Specification |
| `dense` part `spark` | word-sized line; Tufte made the name known | Tufte, Beautiful Evidence (2006) |

Left out on purpose: Wu et al. (bullet graphs against gauges, one study, abstract only), Brehmer et al. (tested scatterplots), Isenberg et al. (did not test two different measures). The lesson says "we found no experiment" for the sparkline.

## Recalculated

- `question.forms` and table: North 14 16 19 21 24 26, South 22 21 23 20 22 21. The lines cross between March (19 against 23) and April (21 against 20).
- `clean` pre question: axis from 90, bars 93 and 96: lengths 3 and 6, twice as long, gap 3 points.
- `clean.two`: axis from 80, 82 and 86: lengths 2 and 6, three times.
- `clean.beforeafter`: 72 88 66 91 79 84; sorted 91 88 84 79 72 66. From 60: shafts 31, motors 6, "about five times"; 91 against 66 is 25 points.
- `dense.target`: 82 against 90; in the fair band 75 to 85.
- `dense.teams`: only team D falls (86 to 71); `dense.four`: only C falls (89 to 72).
- `mislead.axis`: from 70 the lengths are 2 and 5, two and a half times; gap 3 points.
- `mislead.measures`: overtime 120 to 180 is +50 percent; faults 30 to 33 is +10 percent.
- `mislead` recall 1: axis from 45, 48 and 52: 3 and 7, more than twice.
- `mislead.year`: January to December 18 22 31 27 23 19 21 24 20 22 19 21; July to December average 21.2. March and April stand out.
- `mislead` situation: axis from 40, 48 and 44: 8 and 4, half; really 4 of 48, about 8 percent.

## Choices and departures

- **Part title** `dense` part 3 is "Trend zo klein als een woord" / "Trend as small as a word": the proposal's title has seven words and the validator allows six. The proposal line now has the new title.
- **The line chart from 60** (`dense.teams`) says so in the text; `dense.four` says so in its question.
- **`mislead` part `period`** also carries the groups that are left out (in the proposal's description of the level, not in its part list).
- **The conversation** is not taught: `mislead` links to "De vergelijking die de directie maakt". Other links by title: "Wat een goed KPI-dashboard is" (live).
- **Not repeated:** the data-ink ratio (`eng.industry40.kpi`), red and green (`eng.industry40.floor`), the cut axis of a run chart (`pm.close.runchart`); the axis questions here are about bars.
- **Faded example** of `mislead` uses another case (a missing line and a cut axis) than the practice question, so the answer is not shown before it is asked.
- **Terms** defined here: Lijngrafiek, Staafgrafiek, Kolommen, Afgekapte as, Taartgrafiek, Legenda, Bulletgrafiek, Small multiples, Sparkline, Tweede as, Uitsnede.

## Doubts

- "Bars always start at zero" also holds for columns; bars of differences around zero belong to `notation`.
- `question.pick` panel B does not say which month it shows, so the question does not name a month.
- The key of the small charts shows a line sample also for the bar panels (component behaviour).
- The `clean` pre question, `clean` practice question 2 and the `clean` situation all end at "start at zero"; so do `mislead` parts `axis` and `warning` at another level.
- The five choices and their order, and the gauge advice, are working practice, not research.
- The `mislead` bullet "lines that move together are read as cause and effect" is craft; no experiment on two different measures was found (proposal, section 5).
