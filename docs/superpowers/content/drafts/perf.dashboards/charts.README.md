# perf.dashboards B2 `charts` (De juiste grafiek / Choosing the chart): draft

Four lessons, one per level: `question` (Basis), `clean` (Werkkennis), `dense` (Gevorderd), `mislead` (Expert). Files: `charts.nl.js`, `charts.en.js`, `charts.pictures.js`. Not wired, no bank items. All cases and numbers are made up and marked as such. No calculations, no gap or number questions.

Lesson pictures (at most two): `question.forms` (line and columns) and `question.table`; `clean.beforeafter`; `dense.target` and `dense.teams`; `mislead.axis` and `mislead.measures`. Charts in practice questions only: `question.pick` (A to D), `clean.two` (cut axis, to repair), `dense.four` (A to D), `mislead.year`.

## Missing drawings and what stands in their place

| Proposal asks | Component | In this draft |
|---|---|---|
| Bullet graph (`dense` picture 1) | no background ranges | one bar with the target line and two dotted `limit` lines where fair (75) and good (85) start (`dense.target`); the text says a real bullet graph colours the bands |
| Second vertical axis (`mislead` picture 2) | none (`badAxis` is reserved, not built) | three panels: overtime on 100 to 200, faults on 29 to 34 (the two lines look alike), then the same faults on 0 to 40; the text asks the learner to lay the first two over each other |
| Sparkline (`dense` part 3) | no word-sized line | described in words (the line of team A from the part before, as tall as the letters, after "Team A 86%") |
| Separate legend in the "before" chart (`clean`) | the key and the labels at the bars are fixed | the legend is taught in part `labels` in words; before and after differ in order and axis only |
| 3D, shadows, pie (`clean`), gauge (`dense`) | none | words only, as the proposal allows for 3D and pies |

With a second axis built, `mislead.measures` can be replaced without changing the questions: panel 1 both lines on 100 to 200 (steps of 20) and 29 to 34 (steps of 1), panel 2 overtime from 0 to 200, panel 3 faults from 0 to 40; the second card of `twoaxes` then says where each line is read.

`question.pick` has the order A kinds of parts (bars), B districts (bars, the answer), C months (columns), D months (line), so that the sample in the key is a filled bar.

## Sources

What the reviewer opened on 23 Dec (the review holds the detail).

| Used in | Claim | Source and what was opened |
|---|---|---|
| `clean` part `eye` | position and length on a shared line are judged better than angle and area | Cleveland and McGill (1986), "An experiment in graphical perception", PDF; Heer and Bostock (2010), PDF (there angle was not worse than length). The 1984 article could not be opened |
| `clean` part `pie` | experiments disagree on pies against bars | Spence and Lewandowsky (1991): refused, only a search summary of the abstract; Siirtola (2014), abstract: stacked bars better than pies. No names in the lesson |
| `clean` part `labels` | 3D costs a little accuracy | Zacks et al. (1998), PDF |
| `mislead` part `warning` | cut-off bars look like a bigger difference; an explanation beforehand made this smaller, not gone | Yang et al. (2021), full article (five studies). A note below a chart was not tested |
| `mislead` part `warning` | a cut axis exaggerates on lines too | Correll, Bertini and Franconeri (2020), full preprint |
| `dense` part `bullet` | designed to replace gauges; value, target, ranges | Few, Bullet Graph Design Specification, PDF. A design, not a test |
| `dense` part `spark` | judging was faster with sparklines than with a table | Torsvik et al. (2013), full article (PMC3638193): 20 medical students; clearest for chronic and complex patients |
| `dense` part `spark` | word-sized line; Tufte made the name known | Tufte, Beautiful Evidence (2006) |

The five choices, sorting, the trial with two charts side by side, the advice on gauges and "two lines that climb together are read as cause and effect" are craft; no experiment on two different measures was found. Left out on purpose: Wu et al. (bullet graphs against gauges, one study, abstract only), Brehmer et al. (tested scatterplots), Isenberg et al. (did not test two different measures).

## Recalculated

- `question.forms` and table: North 14 16 19 21 24 26, South 22 21 23 20 22 21. The lines cross between March (19 against 23) and April (21 against 20).
- `clean` pre question: axis from 90, bars 93 and 96: lengths 3 and 6, twice as long, gap 3 points.
- `clean.two`: axis from 80, 82 and 86: lengths 2 and 6, three times.
- `clean.beforeafter`: 72 88 66 91 79 84; sorted 91 88 84 79 72 66. From 60: shafts 31, motors 6, "about five times"; 91 against 66 is 25 points.
- `dense.target`: 82 against 90; in the fair band 75 to 85.
- `dense` recall 1: 71 against a target of 80; fair from 60 to 75.
- `dense` part `spark`: "Team A 86%" is the last value of team A.
- `dense.teams`: only team D falls (86 to 71); `dense.four`: only C falls (89 to 72).
- `mislead.axis`: from 70 the lengths are 2 and 5, two and a half times; gap 3 points.
- `mislead.measures`: overtime 120 to 180 is +50 percent; faults 30 to 33 is +10 percent. On 100 to 200 and on 29 to 34 both lines run from 0.2 to 0.8 of the height.
- `mislead` recall 1: axis from 45, 48 and 52: 3 and 7, more than twice.
- `mislead.year`: January to December 18 22 31 27 23 19 21 24 20 22 19 21; July to December average 21.2. March and April stand out; without them the year averages 20.9. January 18, June 19.
- `mislead` situation: overtime 200 to 260 is +30 percent (60 hours); faults 50 to 52 is +4 percent.

## Choices and departures

- **Part title** `dense` part 3 is "Trend zo klein als een woord" / "Trend as small as a word": the proposal's title has seven words and the validator allows six. The proposal line now has the new title.
- **"Start at zero"** is the answer four times over `clean` and `mislead` (the `clean` pre question and `c1`, and in `mislead` the match pair and the example).
- **The line chart from 60** (`dense.teams`) says so in the text; `dense.four` says so in its question.
- **`mislead` part `period`** also carries the groups that are left out (in the proposal's description of the level, not in its part list).
- **The conversation** is not taught: `mislead` links to "De vergelijking die de directie maakt". Other links by title: "Wat een goed KPI-dashboard is" (live).
- **Not repeated:** the data-ink ratio (`eng.industry40.kpi`), red and green (`eng.industry40.floor`), the cut axis of a run chart (`pm.close.runchart`); the axis questions here are about bars.
- **Faded example** of `mislead` uses another case (a missing line and a cut axis) than the practice question, so the answer is not shown before it is asked.
- **Terms** defined here: Lijngrafiek, Staafgrafiek, Kolommen, Afgekapte as, Taartgrafiek, Legenda, Bulletgrafiek, Small multiples, Sparkline, Tweede as, Uitsnede.

## Doubts

- "Bars always start at zero" also holds for columns; bars of differences around zero belong to `notation`.
- `question.pick` panel B does not say which month it shows, so the question does not name a month.
- The key of the small charts takes its sample from the first panel (component behaviour), so line panel D has a filled-bar sample.
- The five choices and their order, and the gauge advice, are working practice, not research.
