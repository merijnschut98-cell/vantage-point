# Charts in lessons and tests: design

Written 22 Dec 2026. Plan: `docs/superpowers/plans/2026-12-22-chart-component.md`.

## 1. Why, and what is fixed

The Performance modules teach people to read, choose and judge charts, and the app cannot draw one. Merijn, 22 Dec: "If you mean that we test building charts and the like, then yes. I want that. We start building images into the lessons."

Fixed before this design: tap answers only; no text from the content reaches `innerHTML`; same-origin scripts only and no inline script (security plan, Task 9); readable at 320 px wide; at most two pictures per lesson; review decks show no pictures.

The needs come from the picture lists in the proposals for `perf.data`, `perf.variation` and `perf.dashboards`, and the shorter ones for `perf.behaviour` and `perf.conversation`. Section 7 checks them one by one.

## 2. Home-made or a library

| | Home-made svg | Library |
|---|---|---|
| Size in the offline cache | about 30 kB of source in two files | tens to hundreds of kB for a general chart library, and a file to vendor and update |
| Colours, dark mode | our tokens, through classes | its own theme to map; canvas libraries cannot use classes at all |
| Teaching | four fixed looks, a cut-off axis on purpose | made to avoid exactly the bad examples we need |
| Text for screen readers without giving the answer away | ours | we would write it anyway |

**Choice: home-made.** The data is small (24 points, six bars) and nothing moves. The library's strengths (zoom, tooltips, large data) are things we leave out.

## 3. The data

A chart sits in the module's picture file, `src/content/courses/pictures/<moduleId>.js`, under an id like every other picture, with `kind: 'chart'`.

**One rule for panels:** a chart without `panels` is one panel. With `panels`, each panel takes every field it does not have itself from the chart. So three panels on one scale write the axis once, and two panels with different axes each write their own.

```js
'perf.variation.readchart': {
  kind: 'chart', type: 'line',
  title: L('Three teams, 20 weeks', 'Drie teams, 20 weken'),
  axis: { min: 70, max: 95, step: 5, unit: L('%', '%') },
  x: { from: 1, title: L('Week', 'Week') },
  refs: [{ role: 'average', at: 85, label: L('average', 'gemiddelde') }],
  panels: [
    { title: L('Only noise', 'Alleen ruis'), series: [{ look: 'solid', label: L('on-time delivery', 'levering op tijd'), values: [86, 83 /* ... */] }] },
    { title: L('One point outside', 'Een punt erbuiten'), series: [/* ... */], marks: [{ at: [17], label: L('outside the limits', 'buiten de grenzen') }] },
  ],
}
```

| Field | Meaning | Limits |
|---|---|---|
| `title` | above the chart; every panel has its own as well | 60 characters; 14 in a small chart |
| `small: true` | panels two by two, one key below | 2 to 6 panels, one series each; without it 2 to 4 panels, one under the other |
| `type` | `line`; `columns` (upright, for time); `bars` (lying, for names); `dots` (one dot per case); `funnel` and `bullet`: sections 10 and 11 | a panel may have its own type |
| `axis` | `min`, `max`, `step`, optional `unit` | 2 to 5 whole steps (dots 6), numbers of at most 6 characters, unit 14 |
| `decimals` | 0 or 1 | a value, axis number or step that needs more is an error |
| `x` | `from` (week 1, 2, 3...) or `labels`; `title` on a line chart. Dots have no `x` | label length: line 5, bars 22 (small 7), columns 28 divided by the number of groups, at most 12. Month or number labels on a line or column chart go in even steps, so time is never squeezed |
| `series` | `look`, `label`, `values` | line and dots 1 or 2, bars and columns up to 4; line 24 points, bars and columns 6 groups, dots 40 cases. `null` is a missing value on a line or column chart: it leaves a gap, and the words say "no value". No two series with one name |
| `look` | `solid` actual, `outline` plan, `hatched` forecast, `light` last year | two series never share a look; dots have only `solid` and `outline` |
| `refs` | labelled straight lines: `role` `average`, `limit`, `target` or `action`, and `at` | 3; two limits at most, one of the others |
| `marks` | `at: [17]` rings points or bars (a second one is a square); `from` and `to` shade a stretch; `after: 6` breaks the line | 3; stretch and break only on a line chart; on bars and columns one ring per bar |
| `cut: true` | bars or columns whose axis does not hold zero, as a bad example | an error on an axis that does hold zero |

**The validator** checks all of this, plus: unknown fields at every level, both languages everywhere, no `<` or `>`, no list with an empty place, no word too long to wrap in a title or name, values on the axis, bars from zero unless `cut`, and a mark on a point that has a value. In a small chart one name has one look. Broken data gives errors and never throws.

**Labels and the lesson text.** Series, reference line and mark names must occur in the lesson, like today's picture labels. Titles, units, x labels and numbers are exempt.

## 4. The drawing

Two files. `src/core/chart.js` knows the format, checks it and puts it into words; it has no DOM. `src/ui/chart.js` turns the data into a flat list of svg primitives (`chartLayout`, pure) and builds nodes with `createElementNS`, `setAttribute` and `textContent`. There is no `innerHTML`, no `trustedSvg`, no style attribute and no id in the svg.

- The drawing is 288 units wide. In a card on a 320 px phone that gives text of 12.3 px. The six older kinds are 340 wide and stay as they are.
- Bars have their name and value on a line above them, or beside them when all names are short. Columns show their value on top when it fits. The key sits below the plot. When a name or a look means two things in two panels, each panel gets its own key.
- Contrast with the card: solid look 7.9 light and 5.3 dark; the other looks 6.8 and 7.2; lines and marks 15.4 and 13.2.
- **Colour is never the only sign.** The looks differ in fill, dash and point shape, the lines in dash, the marks in shape. The two main hues are close to each other for every reader, so nothing may rely on them. No red and green for bad and good: write the word in the label ("Cost: bad").
- Nothing moves, so reduced motion needs no rule. Windows high contrast has its own colours.

## 5. Stage 1: charts in lessons

A lesson lists a chart like any picture: `id`, `after`, `alt` (30 words at most). The reader sees the drawing and a fold, "The numbers in this chart", with every value, look and axis range in sentences. That fold is there for everyone. No live lesson changes in stage 1. The first user is `perf.kpis.twolines`, which the plan adds as a draft next to its lesson.

## 6. Stage 2: charts in questions

A practice question or bank item gets one new field: `chart: '<moduleId>.<name>'`. The picture is the same in both languages. Recall and pre questions may not have it, because they come back in the card decks.

| Form | How it is asked | New code |
|---|---|---|
| Read | the chart under the question; `mc`, `best` or `all` | showing the chart |
| Repair ("tap what is wrong") | the chart; the options name the fault or the first change | none beyond that |
| Choose | one chart with panels titled A to D; the options are the letters | three options allowed when there is a chart; letters stay in order in the repeat series |
| Put together | the parts (`all`), the steps (`order`) or part and job (`match`), with or without a chart | none |

**Why letters below the chart and not charts as buttons.** Panels already exist for the lessons, so this needs no second drawing size and no new way to mark, strike or review an option. The learner taps a button of 48 px. The cost is that he taps the letter and not the drawing.

- **For screen readers** the svg says only that the numbers follow. Then the sentences of section 5 follow, hidden from sight. They name every look, because "which page breaks the notation" cannot be answered without it, and they do not judge.
- **The answer does not leak.** The validator refuses a title or mark that holds the right option. It cannot see a title that hints, so the content reviewer checks that.
- **No reuse.** A bank chart with the same values as a chart in a lesson is an error.
- After the answer, the chart returns in a fold.
- **Loading.** A test loads the picture file only when its bank has charts. If that fails, the known "check your connection" note appears and a new tap tries again. In a lesson, a question whose chart did not load is not asked; every part still has its recall question.
- **Extra tests written by the model** have no charts. Chart items are not sent as examples or used to fill up a set, and a stored set that holds one is dropped, because storage is not trusted.

## 7. Check against the proposals

| Need | Answer |
|---|---|
| Lines of 24 points, one or two series, three labelled lines, points and a stretch marked by shape | yes |
| Four looks side by side (`perf.dashboards.samelook`) | yes, four columns in one group |
| Panels in one picture; six teams over three weeks (`regress`), six small lines (`dense`) | yes |
| Two measures, each on its own scale (`perf.kpis.twolines`, `mislead`) | yes, two panels |
| Bars above and below zero, paired bars, axis from 60 or 70 | yes |
| Dots in three panels, open cases outlined, one case marked (`perf.data`) | yes |
| A line with a labelled break (`blindspot`) | yes |
| Results per band (`perf.behaviour.gaming`) | yes, as five columns |

**Not met in the first version**

| Lesson | What is missing | What it uses instead |
|---|---|---|
| `perf.variation.smallcounts`, part 4 | funnel plot | **This part teaches reading that plot, so it cannot go live without it.** Built before wave 3: section 10. Picture 1 (bars) works |
| `perf.data.goodenough` | a point with a range | a table, as the proposal allows |
| `perf.dashboards.clean` and `convert` | a separate legend, clutter, another tool's style | order, axis start and look can differ between the panels; the rest in words |

**How the format leaves room.** `type` belongs to a panel, and each type is one drawing function plus one row in the limits. `funnel` and `bullet` were added that way (sections 10 and 11), and the second axis as the panel field `badAxis`, so that the name says what it is for (section 12). A range can become an optional field on a series.

## 8. Left out, and why

- **Ranges:** one lesson; see section 7. The funnel plot, the bullet graph and the second axis came later (sections 10 to 12).
- **Pie, stacked bars, 3D, gauges:** the lessons only talk about them.
- **Zoom, tooltips, animation:** the numbers are in the fold, and still pictures were chosen on 22 Dec.
- **A chart that changes while the learner taps choices:** a new question kind with its own scoring, hints and review. The four tap forms cover choosing, reading, repairing and putting together.
- **Charts in review decks:** the decks stay in words.

## 9. How this was checked

The plan was followed step by step in a throw-away copy of the repo at v764; nothing in the repo itself was changed. After stage 1 alone the full suite gave 2368 passed and 0 failed, and after stage 2 it gave 2391 passed and 0 failed (2 skipped both times). Both times the content validator passed, and so did the new browser check at 390 and 320 px, light and dark, in both languages. The high contrast colours have not been looked at in a browser yet; that is in the plan's review list.

## 10. The funnel plot (`type: 'funnel'`)

Sites of different size on one rate. One series: `values` are the counts on the rate (18 on time), `of` the size of each site (of 20 orders); 2 to 40 sites, sizes 1 to 100000, at least two different. `axis` is the rate as a percentage (0 to 100, it may start above 0), `x` is the size axis: `min`, `max`, `step` (whole numbers) and a `title`. `refs` are one `average` and one `limit`, with a label and no `at`. `marks` ring sites: when there is a ring, the rings together are exactly the sites outside their limits, and the check compares them; without rings a question can ask which site is outside. Two sites with the same count and size are refused (they draw as one dot), and so is a site outside whose dot touches the limit line. No panels, not small.

Computed, never given: the overall rate (all counts over all sizes) and, for each size, the exact binomial limits around it, 0.1 percent on each side (`binomialLimits`). A count is inside when both tails from it are more than 0.1 percent, so a dot on a line is inside. The limit lines run straight between the limits of the sizes that have a site; the exact limits move in steps, so between two sites the line is only a guide, and at every site it is exact. In words, in three paragraphs (axes, sites, lines and rings), every site has its counts, rate and limits. A dot is a circle, the average dashed, the limits dotted and the mark a ring, so nothing rests on colour.

## 11. The bullet graph (`type: 'bullet'`)

A number, its target and quiet bands. One series with the look `solid`: 1 to 6 rows (`x.labels`), all on one scale from zero, with one target and the same bands for every row. `refs` is exactly one `target`; `bands` is 2 or 3 entries `{ to, label }` from the low end up, the last without `to`, each at least 5 percent of the axis. A value equal to a boundary is refused: the drawing does not show in which band it lies. No panels, no marks, no cut axis. The strongest shade is at the low end, so use it only for a number where low is bad; the check cannot see this. A line stands at every boundary, and the bar has a light edge, because in dark mode it is close in tone to the strongest shade; the key and the words give each band its range, and do not say in which band a value lies.

## 12. A second axis (`badAxis`)

A bad example on purpose: a field of a line chart or of one panel with exactly two series. The first reads on `axis`, the second on `badAxis: { min, max, step, unit, label }` on the right, with the same number of steps so that the grid lines are shared. At least one of the two axes does not hold zero. `label` (for instance "second axis") is drawn in the key behind the second series and must occur in the lesson text, so a lesson cannot show it without saying so; a question may not use it. Above each axis stands a sample of the line that reads on it. No lines, no marks, not small. The words name both axes, the line that reads on each, and say of a cut axis that it does not start at zero.
