# Review: chart component, stage 1, Tasks 1 to 3 (2a310f7..c11d642)

**Overall: changes needed before Task 4.** 0 Critical, 9 Important, 8 Minor. The format's structure is sound and can grow; the fixes tighten it, so make them before any lesson has a chart.

| Task | Meets the requirements | Code quality |
|---|---|---|
| 1 Format and checks | No: I1, I2, I3 let a misleading chart pass | Good, after the fixes; several checks have no test (I9) |
| 2 Drawing | Follows the plan's code, but no: I4 to I8 draw something wrong or unreadable | Changes needed; the position of points, columns and lines has no test (I9) |
| 3 Validator and lesson screen | Yes | Good |

How checked: diff, plan, spec and report read; all four contact sheets and other samples looked at; own edge cases run through check, drawing and text; the fixes below tried in a scratch copy and rendered in Chromium, light, dark and forced colours; 15 deliberate breaks run against `tests/chart.test.js` and `tests/chartdraw.test.js`. Not checked: a real Windows machine, a real screen reader, Safari, a chart inside a full lesson. The full suite was not run.

## The six questions

1. **Security: good.** Content reaches the page only through `textContent`, `createTextNode` and `setAttribute` (aria-label). No style attribute, id, url or handler. `ch-*` classes take look and role from the content, but only as a class name, and the validator fixes the values. The policy on `security-combined` breaks nothing: no inline script, no new host, no frame page, so its hashes do not change. The two branches merge without a conflict (merge-tree).
2. **Format.** Fine: negative numbers, zero, one point, equal values, 900000, decimal commas, holes. Not fine: I1, I2, I3, I7, M1, M2, M3. No accepted chart in my cases threw.
3. **Honesty.** Bars must start at zero unless `cut: true`. **There is no mark for a cut-off axis**, on bars or on lines; only the axis numbers show it. The spec does not ask for one. Ruling: leave it so. A mark would give away the answer in the "tap what is wrong" questions of stage 2, and the first axis number is always drawn. The writer names it in the title or text. Time: see I3. Reference lines: I4, I5.
4. **Accessibility.** The svg is `role="img"` with the alt text as its name, and the fold has every value. Measured contrast with the card (light / dark): text 15.4 / 13.2, muted text 6.8 / 7.2, solid look 7.9 / 5.3. High contrast: M4.
5. **Visual doubts.** Both are right: I6 (ring) and I8 (lighter line).
6. **Existing pictures and lessons: unchanged.** `pictureFigure` makes the same `h('figure', ...)` call for the six older kinds, and every new style is `ch-*`, `.chart-svg` or `.chart-numbers`. The tests do not fail when the drawing breaks: I9.

## Important

Exact code for I1 to I8 is in the appendix.

**I1. A small chart can lose its whole key in English.** `src/core/chart.js:89` checks the shared key in `nl` only; `src/ui/chart.js:128` draws no key when it is null. Two small panels, both named "levering" in nl but "delivery" and "on time" in en: accepted, and the English chart has no key. Fix: check both languages.

**I2. In a dots chart, `light` and `hatched` are the same dot.** `src/ui/chart.js:103,111` draws every look as a circle of radius 4, and both looks have the same fill. Two such series, and their key rows, cannot be told apart. `solid` and `light` differ in colour only, which the design forbids. Fix: dots accept only `solid` and `outline`, which covers every need in the spec.

**I3. Uneven time is drawn as even.** `src/core/chart.js:148` accepts any labels; `src/ui/chart.js:39,89` gives each the same room. A line with 2015, 2020, 2021, 2022 shows five years as wide as one. Columns are worse: `null` is refused there, so a missing month can only be dropped or written as 0. Fix: refuse month or number labels with unequal steps (line and columns), and allow `null` in columns. The fold then says "no value" for a gap; add to `src/i18n.js` `chartNoValue: 'no value'` / `'geen waarde'`, and change the "empty points are left out" assertion in `tests/chart.test.js`.

**I4. A target line strikes through the number on a column.** `src/ui/chart.js:90,93` draws the numbers first and the lines, with a card-coloured edge, over them. Value 72 with a target of 80 on an axis from 0 to 100: the 72 is unreadable. This is the most common use of a target. Fix: draw the numbers after the lines.

**I5. The edge around a reference line hides where a bar ends.** `styles.css` `.ch-case` is 5 units wide, about 2.5 points on a bar axis from 0 to 100. In `regress`, 86 and 84 look the same next to the average of 85. In `months`, January (72) looks as if it stops at the floor of 70, and that chart shows no numbers. Fix: `.ch-case` 3 wide and `.ch-ref-target` 2 wide. Rendered: 86 now sticks out past the line and 72 rises above 70.

**I6. The ring cuts a bar in two (builder's doubt 1: confirmed).** `src/ui/chart.js:92` (columns) and `:78` (bars that reach the axis end) put a filled 17 by 17 box behind the ring. March looks like two pieces. On a low column it is worse: with value 3 the box covers most of the bar and its number. Fix: replace the box with a card-coloured outline around the ring (`ch-case-ring`), so the bar runs on inside it. On a column lower than 24 units the ring goes above the number, or above the base for a negative value.

**I7. A single point between gaps disappears in a small line chart.** `src/ui/chart.js:48-50`: with more than 12 points no dots are drawn, and a run of one point has no line. A panel with one value in 13 weeks is empty, yet passes. Fix: always draw a dot for a point without neighbours.

**I8. "Lighter" is not lighter (builder's doubt 2: confirmed).** `styles.css` gives a `light` line the same colour as `outline` and `hatched`, while the fold says "lichter". Without dots (small chart, more than 12 points) `light` and `outline` are identical. Fix: make line and diamond `color-mix(in srgb, var(--ink-2) 70%, var(--card))`. Contrast stays above 3: 3.4 light, 4.2 dark. Keep the diamond.

**I9. The tests do not notice a wrong drawing.** Of 15 deliberate breaks, 13 passed both chart test files, among them: a line chart upside down, uneven time spacing, a line drawn across a gap, a reference line at the wrong height, a ring on the wrong point, and seven validator checks switched off. Fix: add the tests in the appendix. They pass on the present code and catch 14 of the 15; the last one (columns at half height) scales the axis along with the bars, so that drawing is still correct.

## Minor

- **M1. Zero on the axis can read "−0,0" or "+0,0".** `src/core/chart.js:24`: min −0.9 with step 0.3 gives −0,0; min −0.3 with step 0.1 gives +0,0 on bars. Fix in the appendix (`ticksOf`).
- **M2. A tiny scale shows 0, 0, 0, 0.** `src/core/chart.js:124`: the tolerance is fixed, so a step of 0.0000001 passes. Fix in the appendix.
- **M3. A cut axis below zero is drawn the wrong way round.** `src/ui/chart.js:69,86`: from −80 to −60, −61 gets the long bar and −79 the short one. Fix: `p.cut ? (p.axis.max < 0 ? p.axis.max : p.axis.min) : 0` in both places.
- **M4. High contrast (the builder's three).** The charts stay readable, and the values and edges are system colours, so this does not block. Fix in the appendix: the light bar gets `CanvasText` at its existing 35 percent, the grid `CanvasText` at 35 percent, and the band no fill, because its bracket already marks it.
- **M5. The fold does not say which series a mark belongs to.** `src/core/chart.js:206-210`: "Gemarkeerd ander teken: 12." with two lines. Fix: after `spot`, add `${m.at && p.series.length > 1 ? ` (${s.label[lang]})` : ''}`.
- **M6. Two things under one name.** Two series in one panel may both be called "a", and two marks may sit on the same bar, one over the other. Fix in `checkPanel`: refuse a repeated series label per language, and a repeated `at` within one series on bars and columns.
- **M7. Very long words in capitals run off the drawing.** `src/ui/chart.js:110,117`: `wrap` allows a word 25 percent more than the line. A 43-letter word in capitals is cut off; a normal long Dutch word (35 letters, lower case) fits. Fix: refuse a single word over 30 characters in titles and names.
- **M8. In the key, an upright average or action line looks like an exclamation mark.** `src/ui/chart.js:112`: the sample is 16 units high and the dash pattern 14 or 18. The label has the number, so it stays clear. Fix: draw the sample lying down for every type, `line(..., 2, cy, 30, cy)`, and drop `up`.

The builder's extra check `hasHole` is right and tested.

## Appendix: the fixes as tried

With this diff, the existing chart tests pass except the one assertion named in I3. M3, M5, M6, M7 and M8 are not in it and were not tried.

```diff
```

Add to `BAD` in `tests/chart.test.js`:

```js
```

Add to `tests/chartdraw.test.js`:

```js
```

Also add one refused chart each for I1, I2, I3 and M2, and one drawing test each for I4 (numbers come after `ch-ref`), I6 (no `ch-case-box`) and I7.

---

# Re-review 1 (7d360d6 against 7f49b08)

**Approved. 0 Critical, 0 Important, 2 Minor open.** Tasks 1, 2 and 3 now meet the requirements and the code is good. Task 4 can start.

Checked: the whole diff, own edge cases through check, drawing and text, renders in Chromium at one card width, and the four lesson sheets. Not run, as asked: the suites. Not checked: a real phone, Safari, a screen reader, Windows.

## 1. The findings

I1 to I9 and M1 to M8 are solved. The ones I had only described:

- **M3**: base is the axis maximum when the whole cut axis is below zero, for bars and columns. −61 now has the shorter bar. It leaves N1 below.
- **M5**: the fold says "12 (verwachting)", and nothing extra with one series.
- **M6**: a repeated series name is refused per language, and a second ring on one bar too. Leaving line charts out is right: a circle and a square on one point are both visible.
- **M7**: a long word is refused, and a capital counts 1.4. Names of several words in capitals (30 and 33 characters) also fit when rendered.
- **M8**: every line sample in the key lies flat. The dash patterns can now be told apart.

The builder's own additions are right: Dutch month names, both languages checked, and a plain fill before `color-mix` on the diamond. The line needs none, because it falls back to `.ch-line`.

## 2. Pictures in a reel lesson (`src/ui/lesson.js:806`)

Right for every kind. All kinds go through `pictureFigure`, so the list holds the same `figure` nodes; `flat(Infinity)` also covers the nested lists of a film card. The faded example passes its pictures to `h()`, which already flattens. No new route for markup: only the list is unpacked, and the older kinds still use the one counted `trustedSvg`. The test fails without the fix, according to the builder's red run.

## 3. Less padding with `:has()` (`styles.css:1782`)

It changes only a `.reel-card` that holds a `.chart`, under 350 px. No other element in `src/` has the class `chart`. The Back and Next row moves along with the card, and it looks right on the sheet. The rule stands alone, so a browser without `:has()` skips only this rule. 11.6 px there is acceptable: it needs both a screen under 350 px and a browser older than Safari 15.4, Chrome 105 or Firefox 121, and the numbers are also in the fold.

## 4. Ruling: names such as Jan, Mar and Jun

**No fix.** The check covers only line charts and columns, which are for time. Names belong on `bars`, and those are exempt. It needs at least three labels that all start like a month, and then it gives an error to the writer, never a wrong chart to a learner. The way out is the type the design already asks for.

## 5. Ruling: gaps in quarters or "wk 1"

**Yes, one line for the writers before they start; no code.** Q1, Q2, Q4 and wk 1, wk 2, wk 5 pass and are drawn evenly. Refusing them in code would also refuse "Team 1, Team 3". Weeks on a line chart should use `x.from`, which cannot skip. Add to "For the writers, once stage 1 is live" in `docs/superpowers/plans/2026-12-22-chart-component.md`:

> - Time goes in even steps. The validator sees a skipped month or year, but not a skipped quarter or a label like "wk 1". Give a missing period its own label with `null` as its value. For weeks on a line chart use `x: { from: 1 }`. The content reviewer checks this.

## 6. The lesson sheets

Good at 320 and 390 px, light and dark: the bar runs on inside the ring, 72 stands above the floor of 70, the fold wraps within the card, and nothing runs off the side.

## Open, both Minor

- **N1. A ring can cover a panel title.** `src/ui/chart.js`, `columnPlot`: a low marked column on an axis that does not go above zero gets its ring above the plot. In a small chart with a cut axis from −80 to −60 it touches the title "Noord". Fix, tried and rendered: replace `neg ? base - 11 : yy - (show ? LH : 0) - 10` with `neg && p.axis.max > 0 ? base - 11 : neg ? yy + (show ? LH : 0) + 10 : yy - (show ? LH : 0) - 10`.
- **N2. The writers' line of point 5**, before the first content piece with a chart.

---

# Whole stage (Tasks 1 to 5, chart-stage1 at dd2fc47)

**Ready to ship**, after Task 6, step 2: raise `CACHE` in `sw.js` to v768, after the merge. The branch says v766 and the main branch v767, so a bump on the branch alone gives v767 again, the number already in use. 0 Critical, 0 Important, 3 Minor. None of them blocks the push. The stage meets sections 3 to 5 of the design. N1 and N2 are solved.

Checked on a scratch merge of the main branch (c0c5ed1) and chart-stage1, which merges without a conflict. Not checked: a real phone, Safari, a screen reader, Windows; the upgrade from an installed v767; the suites, as asked.

## 1. The browser check

It draws all sixteen samples with the real styles, font and strings, at 390 and 320 px, and measures the text as drawn: size, overlap, cut off at the left, right or bottom, and sideways scroll. That is what a learner sees in a plain card. It does not see a line through a number or a wrong height; the unit tests cover those.

**Random failure: unlikely.** Two runs here passed in about 11 seconds each. It waits on nothing outside: the start page made no request to another host. It also passes with the font blocked, so a late font does not matter. The port is free by choice. The one weak spot is W2.

## 2. Live risk

No way found in which this stage changes or breaks a lesson that is live.

| Part | Checked |
|---|---|
| `lesson.js` | All 137 live pictures in both languages (274 drawings) give exactly the same html through `pictureFigure` as the old call. No live picture is a chart. The only reel module, `eng.gridbasics`, has no pictures, so unpacking the lists changes nothing visible there |
| Styles | Every new rule is on `.ch-*`, `.chart-svg`, `.chart-numbers` or `.reel-card:has(.chart)`. No other element has those classes |
| Validator | Older kinds take the same path; only the list in one error message is longer |
| Service worker | The only change to the list is the two new files, and both are in the cache after install |
| Start-up offline | Installed, server stopped, offline, reloaded: the app starts, `lesson.js` and `chart.js` load, no page errors |

`CACHE` must go up, so that a phone gets the new `lesson.js` and the chart files together.

## 3. Security

No. Chart text reaches the page only through `textContent`, text nodes and the `aria-label` attribute. The changes since 7d360d6 add no route. `tests/domsinks.test.js` passes on the merged tree. `e2e/`, `tests/` and `docs/` are not copied to the site.

## 4. The draft picture

Yes, in both languages. The lesson asks for the leading number and the result per week, one under the other, over at least a quarter: two panels, 13 weeks. The leading number passes 70 in week 5 and the result passes 85 in week 8. That is three weeks, as in the part on the delay ("ik verwacht drie weken"). The alt text fits: one rises first, the other a few weeks later in the same shape. The names "voorlopend cijfer" and "resultaat" ("leading number", "result") are in the lesson text.

The new panel titles are better than the plan's, which suggested that the second panel shows later weeks. "Beweegt eerst" and "Beweegt later" say what the alt text says and do not claim a cause. The two axes differ (60 to 90 and 80 to 95) and both are printed; that is allowed, and the lesson compares moments, not heights.

## 5. The dashed line through the rings

Good enough to ship, since no lesson uses it yet. Fix it before wave 2 (W1): in the `regress` sample the dash inside the ring looks like an exclamation mark. The line and the value stay readable either way.

## Open, all Minor

- **W1. A dash inside the ring** (before wave 2). `src/ui/chart.js`, `barPlot`: when the ring stands beside the bar, put a card-coloured disc under it. The bar stays whole, because a ring on the bar gets no disc. Tried and rendered in light. Replace `casedRing(m.n, c, b0 + j * (bh + 2) + bh / 2); }` with:

  ```js
  const cy = b0 + j * (bh + 2) + bh / 2; if ((c - X(v)) * d > 0) add(m.n === 0 ? 'circle' : 'rect', 'ch-case-fill', m.n === 0 ? { cx: c, cy, r: 7.5 } : { x: c - 7, y: cy - 7, width: 14, height: 14 }); casedRing(m.n, c, cy); }
  ```

  In `styles.css` add `.ch-case-fill { fill: var(--card); }`, and in the forced-colours block `.ch-case-fill { fill: Canvas; }`.
- **W2. `networkidle` in a check that gates every deploy.** `e2e/chart.mjs:60`: a later background request at start-up could make it wait until it times out. `look.mjs` waits for the app instead. Replace the line with `await page.waitForFunction(() => window.__app);`. Tried: passes.
- **W3. The check does not measure a reel card**, which is narrower than a plain card. If the rule for less padding stops working, only a test on the css text notices. Tried: 12.15 px now, and without the rule the check fails. In `measure`, replace the loop head and the lines up to `card.id` with:

  ```js
  for (const reel of window.innerWidth < 350 ? [false, true] : [false]) for (const [name, pic] of Object.entries(CHARTS)) {
    const card = document.createElement('section');
    card.className = reel ? 'card reel-card' : 'card';
    if (reel) card.style.width = '268px'; // the reel card on a 320 px phone
    card.id = `${reel ? 'reel' : 'chart'}-${name}`;
  ```
