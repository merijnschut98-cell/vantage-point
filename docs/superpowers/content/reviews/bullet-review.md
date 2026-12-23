# Review: the bullet graph (`type: 'bullet'`) and the second axis (`badAxis`), commits 8f157908e, 765e481aa, 441431906

**Verdict: approved with fixes.** Existing charts are unchanged, broken data is refused, and both drawings teach what the lessons need. Before it goes live: the diff below, the two entries in the form below, and the lesson text and alt texts that go with them.

## Findings

| # | Severity | Finding | Reproduction | Fix |
|---|---|---|---|---|
| 1 | Medium | In dark mode the bar of a bullet graph is too close in tone to the strongest band, on which most of it lies: contrast 2.21 to 1, under the 3 to 1 for graphics. Light mode has 4.18. | `--petrol-300` on 30% `--bone` over `--brand-3` | A thin edge in the card colour around the bar (5.3 to 1 against the bar in dark). Looked at in both modes. In the diff |
| 2 | Medium (content) | The lesson text and both alt texts describe the old stand-ins ("two dotted lines", "in the middle are the faults"). If only the entries are replaced, the text is false, and no check reports it. | `charts.nl.js` and `charts.en.js`, parts `bullet` and `twoaxes`, second card | New text below. Replace it together with the entries |
| 3 | Low | A browser without `color-mix` drops the only fill of the three bands, so they turn black. In light mode the target line then disappears and the bar hardly shows. `.ch-dot-light` does have a fallback. | Remove the three `color-mix` lines: a rect without a fill is black | `.ch-shade { fill: none; }`; lines, key and numbers remain. It also shortens the high contrast rule. In the diff |
| 4 | Low | A value exactly on a boundary cannot be read: the key says "fair 75–85" and "good 85–100". Only the text version says that 85 is good, and a sighted learner in a question does not see that text. | `BULLET` with value 85 passes the check | The check refuses it, as the funnel plot does for a dot on its limit. In the diff |
| 5 | Low | For a number where low is good (complaints, waiting time) the strongest shade falls on the good band. The code cannot see this and the design says it only in passing. | Bands good, fair, poor from low to high | The design now says: only for a number where low is bad. No code. In the diff |
| 6 | Low (content) | The bullet graph never says what the 82 percent is. | Entry `dense.target`, row "this week" | Row name "on time this week / op tijd deze week" |
| 7 | Low (content) | The first panel of `mislead.measures` has two number columns without a unit, although the code draws units there and has the room. | Entry `mislead.measures` | Units hours / uren and number / aantal; the drawing gets no taller |

**Too much code:** nothing to remove. `badAxis.unit` was the one part that the proposal did not use; finding 7 uses it.

## Seen and left as it is

- The band shades differ little from each other (1.34 and 1.23 to 1 in light, 1.50 and 1.35 in dark). A line at every boundary parts them, and the key gives each band its range, so nobody has to match shades.
- In high contrast the three band samples in the key are the same empty box. Ranges and boundary lines carry the meaning. The target is thicker than a boundary line and the key gives its number.
- `checkChart` can still throw on a `bands` list with an empty place *and* an extra named property. A list written in a content file cannot have that.
- The check compares only titles and marks with the right answer. A bullet graph needs no more: the key lists every band and the words do not say in which one the value lies. `badAxis` is refused in questions.

## What was checked

- **Existing charts:** own script over 111 charts (live content, drafts, samples), nl and en: drawing data, words, key, values and errors are identical before and after, also with the fixes. One of them is an invalid test sample, with the same error on both sides.
- **Broken data:** 120,000 random corruptions of the samples and proposals. The 2,453 that passed drew without NaN, missing text, negative sizes or anything outside the drawing. 94 threw, all from the unreachable case above.
- **Markup:** no `innerHTML`; `<` and `>` are refused in band and axis names.
- **Screens, with the fixes and the final entries:** 320 px (light, dark, high contrast, greyscale) and 384 px (light, dark). No text overlaps or leaves the drawing, nothing scrolls sideways, smallest text 12.3 px. Also with 6-character numbers on both axes, two long units and 40-character names. Which line belongs to which axis is clear without colour: a filled dot against an open ring, repeated above each axis.
- **Numbers:** 82 lies in the band 75 to 85 and below 90. Overtime 120 to 180 is half as much again, faults 30 to 33 a tenth more. On 100 to 200 and on 29 to 34 both lines run from 0.2 to 0.8 of the height.
- **Browser check:** `e2e/chart.mjs` run once, with the fixes: all eight combinations ok.
- **Tests:** chart and picture tests on the tip 238 passed, 0 failed, 1 skipped; with the fixes 240, 0, 1. The band, line and axis names of both entries occur in the old and the new lesson text, in both languages.
- **Not checked:** The full `npm test` was not run. The entries were not put into the draft files, so the draft checks (`perfwire`, drift) were not run on them.

## Fixes (on 441431906)

```diff
diff --git a/docs/superpowers/specs/2026-12-22-chart-component-design.md b/docs/superpowers/specs/2026-12-22-chart-component-design.md
index 2375c89..964acb1 100644
--- a/docs/superpowers/specs/2026-12-22-chart-component-design.md
+++ b/docs/superpowers/specs/2026-12-22-chart-component-design.md
@@ -45,7 +45,7 @@ A chart sits in the module's picture file, `src/content/courses/pictures/<module
 |---|---|---|
 | `title` | above the chart; every panel has its own as well | 60 characters; 14 in a small chart |
 | `small: true` | panels two by two, one key below | 2 to 6 panels, one series each; without it 2 to 4 panels, one under the other |
-| `type` | `line`; `columns` (upright, for time); `bars` (lying, for names); `dots` (one dot per case) | a panel may have its own type |
+| `type` | `line`; `columns` (upright, for time); `bars` (lying, for names); `dots` (one dot per case); `funnel` and `bullet`: sections 10 and 11 | a panel may have its own type |
 | `axis` | `min`, `max`, `step`, optional `unit` | 2 to 5 whole steps (dots 6), numbers of at most 6 characters, unit 14 |
 | `decimals` | 0 or 1 | a value, axis number or step that needs more is an error |
 | `x` | `from` (week 1, 2, 3...) or `labels`; `title` on a line chart. Dots have no `x` | label length: line 5, bars 22 (small 7), columns 28 divided by the number of groups, at most 12. Month or number labels on a line or column chart go in even steps, so time is never squeezed |
@@ -136,7 +136,7 @@ Computed, never given: the overall rate (all counts over all sizes) and, for eac
 
 ## 11. The bullet graph (`type: 'bullet'`)
 
-A number, its target and quiet bands. One series with the look `solid`: 1 to 6 rows (`x.labels`), all on one scale from zero, with one target and the same bands for every row. `refs` is exactly one `target`; `bands` is 2 or 3 entries `{ to, label }` from the low end up, the last without `to`, each at least 5 percent of the axis. A value equal to a boundary lies in the higher band. No panels, no marks, no cut axis. The strongest shade is at the low end (for a number where low is bad), with a line at every boundary; the key and the words give each band its range, and do not say in which band a value lies.
+A number, its target and quiet bands. One series with the look `solid`: 1 to 6 rows (`x.labels`), all on one scale from zero, with one target and the same bands for every row. `refs` is exactly one `target`; `bands` is 2 or 3 entries `{ to, label }` from the low end up, the last without `to`, each at least 5 percent of the axis. A value equal to a boundary is refused: the drawing does not show in which band it lies. No panels, no marks, no cut axis. The strongest shade is at the low end, so use it only for a number where low is bad; the check cannot see this. A line stands at every boundary, and the bar has a light edge, because in dark mode it is close in tone to the strongest shade; the key and the words give each band its range, and do not say in which band a value lies.
 
 ## 12. A second axis (`badAxis`)
 
diff --git a/src/core/chart.js b/src/core/chart.js
index 0cb660e..25a446d 100644
--- a/src/core/chart.js
+++ b/src/core/chart.js
@@ -300,6 +300,7 @@ export function checkChart(pic, at, errs) {
       if (!last && !(onAxis(to) && to > from)) { e(`${what} needs to: a number on the axis, above the band before`); return; }
       if (!fits(to)) e(`${what} end needs more decimals`);
       if (to - from < NARROW_BAND * (p.axis.max - p.axis.min)) e(`${what} is too narrow to see`);
+      if (!last && p.series[0].values.includes(to)) e(`a value ends exactly where ${what} does, and the drawing does not show which band it is in; change the value`);
       from = to;
     }
     for (const k of ['nl', 'en']) if (new Set(b.map((x) => x.label && x.label[k])).size !== b.length) { e('bands need different names'); break; }
diff --git a/src/ui/chart.js b/src/ui/chart.js
index 47c8c85..0bcad82 100644
--- a/src/ui/chart.js
+++ b/src/ui/chart.js
@@ -146,6 +146,7 @@ export function chartLayout(pic, lang) {
       text(say(l), ox, t0); text(num(p, v), ox + w, t0, 'ch-bold', 'end');
       bands.forEach((b, k) => add('rect', `ch-shade ch-shade-${shadeOf(p, k)}`, { x: X(b.from), y: b0, width: X(b.to) - X(b.from), height: high }));
       for (const b of bands.slice(1)) line('ch-edge', X(b.from), b0, X(b.from), b0 + high);
+      add('rect', 'ch-case', { x: x0, y: b0 + 8, width: X(v) - x0, height: 8 }); // the bar is too close in tone to the strongest shade
       bar(x0, b0 + 8, X(v) - x0, 8, p.series[0].look);
       line('ch-axis', x0, b0, x0, b0 + high);
       for (const r of p.refs) casedRef(r, X(r.at), b0 + 2, X(r.at), b0 + high - 2);
diff --git a/styles.css b/styles.css
index fe74ee3..2199f74 100644
--- a/styles.css
+++ b/styles.css
@@ -1808,6 +1808,7 @@ button.order-slot.locked { cursor: default; opacity: 0.75; }
 .ch-ring, .ch-bracket { fill: none; stroke: var(--ink); stroke-width: 2; }
 .ch-band { fill: var(--tint); }
 /* The bands of a bullet graph: three quiet shades of ink, parted by a line. The key outlines its sample. */
+.ch-shade { fill: none; } /* where color-mix is not known: the lines and the key still say it, and nothing turns black */
 .ch-shade-1 { fill: color-mix(in srgb, var(--ink) 30%, var(--card)); }
 .ch-shade-2 { fill: color-mix(in srgb, var(--ink) 17%, var(--card)); }
 .ch-shade-3 { fill: color-mix(in srgb, var(--ink) 7%, var(--card)); }
@@ -1830,7 +1831,7 @@ button.order-slot.locked { cursor: default; opacity: 0.75; }
   .ch-bar-light { fill: CanvasText; }
   .ch-grid { stroke: CanvasText; stroke-opacity: 0.35; }
   .ch-band { fill: none; }
-  .ch-shade-1, .ch-shade-2, .ch-shade-3 { fill: none; }
+  .ch-shade { fill: none; }
 }
 /* End of charts */
 .film-end { margin: 16px 0 0; }
diff --git a/tests/chartbullet.test.js b/tests/chartbullet.test.js
index 323bbee..a05bfa5 100644
--- a/tests/chartbullet.test.js
+++ b/tests/chartbullet.test.js
@@ -36,6 +36,7 @@ const BAD = [
   ['bands out of order', (c) => { c.bands[1].to = 70; }, 'band 2 needs to: a number on the axis, above the band before'],
   ['an end as text', (c) => { c.bands[0].to = '75'; }, 'band 1 needs to: a number on the axis, above the band before'],
   ['an end off the axis', (c) => { c.bands[1].to = 100; }, 'band 3 is too narrow to see'],
+  ['a value on a boundary', (c) => { c.series[0].values = [85]; }, 'a value ends exactly where band 2 does, and the drawing does not show which band it is in; change the value'],
   ['a sliver', (c) => { c.bands[1].to = 76; }, 'band 2 is too narrow to see'],
   ['an end that needs a decimal', (c) => { c.bands[0].to = 70.5; }, 'band 1 end needs more decimals'],
   ['two bands with one name', (c) => { c.bands[1].label = c.bands[0].label; }, 'bands need different names'],
@@ -80,6 +81,12 @@ test('bands, bar and target stand on one scale in every row', () => {
   assert.deepEqual([0, 1, 2].map((k) => shades[k].class), ['ch-shade ch-shade-1', 'ch-shade ch-shade-2', 'ch-shade ch-shade-3']);
   assert.equal(of(items, 'ch-edge').length, 6, 'a line at every boundary, so bands do not rest on shade alone');
 });
+test('the bar has a light edge against the strongest shade, and a shade without color-mix is not black', async () => {
+  const items = layout(BULLET), [edge] = of(items, 'ch-case').filter((a) => 'width' in a), [bar] = of(items, 'ch-bar-solid');
+  assert.deepEqual([edge.x, edge.y, edge.width, edge.height], [bar.x, bar.y, bar.width, bar.height]);
+  const css = (await import('node:fs')).readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
+  assert.ok(css.indexOf('.ch-shade { fill: none; }') < css.indexOf('.ch-shade-1 {'));
+});
 test('two bands take the strongest and the faintest shade', () => {
   const c = structuredClone(BULLET); c.bands.splice(1, 1);
   assert.deepEqual(of(layout(c), 'ch-shade').slice(0, 2).map((a) => a.class), ['ch-shade ch-shade-1', 'ch-shade ch-shade-3']);
```

## Final entries

These replace the two entries in `charts.pictures.js`. The helper names `months`, `overtime` and `faults` are written out at the top.

```js
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const pct = L('%');
const months = [L('jan'), L('feb'), L('mar', 'mrt'), L('apr'), L('may', 'mei'), L('jun')];
const overtime = L('overtime', 'overuren'), faults = L('faults', 'storingen');
const ov = [120, 130, 145, 150, 170, 180], fv = [30, 31, 31, 32, 33, 33];
export default {
  'perf.dashboards.dense.target': {
    kind: 'chart', type: 'bullet', title: L('One number against its target', 'Eén cijfer tegen het doel'),
    x: { labels: [L('on time this week', 'op tijd deze week')] }, axis: { min: 0, max: 100, step: 25, unit: pct },
    refs: [{ role: 'target', at: 90, label: L('target', 'doel') }],
    bands: [{ to: 75, label: L('poor', 'slecht') }, { to: 85, label: L('fair', 'matig') }, { label: L('good', 'goed') }],
    series: [s('solid', L('actual', 'werkelijk'), [82])],
  },
  'perf.dashboards.mislead.measures': {
    kind: 'chart', type: 'line', title: L('The scale makes the line steep', 'De schaal maakt de lijn steil'),
    x: { labels: months },
    panels: [
      { title: L('Together, with a second axis', 'Samen, met een tweede as'), axis: { min: 100, max: 200, step: 20, unit: L('hours', 'uren') }, badAxis: { min: 29, max: 34, step: 1, unit: L('number', 'aantal'), label: L('second axis', 'tweede as') }, series: [s('solid', overtime, ov), s('outline', faults, fv)] },
      { title: L('Overtime hours from zero', 'Overuren vanaf nul'), axis: { min: 0, max: 200, step: 50 }, series: [s('solid', overtime, ov)] },
      { title: L('Faults from zero', 'Storingen vanaf nul'), axis: { min: 0, max: 40, step: 10 }, series: [s('outline', faults, fv)] },
    ],
  },
};
```

## Lesson text that goes with them

Replaces the second card and the alt text of each part. The README rows on the two stand-ins ("Missing drawings") can then go. The bank's own stand-in, `perf.dashboards.test.kept` (question b18), can become a bullet graph later; its explanation speaks of "three marks" and would change with it.

**Dutch, `dense`, part `bullet`**

> Hieronder zie je er een. De balk is werkelijk: 82 procent op tijd. De streep is doel, 90. Op de achtergrond liggen drie banden: slecht tot 75, matig van 75 tot 85, daarboven goed. De balk eindigt in de band matig en haalt de streep niet. Dus: matig, en nog niet op doel.

Alt: Bulletgrafiek: de balk eindigt op 82 procent, in de band matig (75 tot 85), vóór de doelstreep op 90.

**Dutch, `mislead`, part `twoaxes`**

> Boven liggen overuren en storingen over elkaar. Het lijntje boven elke as laat zien welke lijn daar hoort: links de overuren, van 100 tot 200, rechts de storingen, van 29 tot 34. De lijnen lijken samen op te lopen.
> 
> Daaronder staan dezelfde cijfers, elk vanaf nul. De storingen zijn nu bijna vlak: van 30 naar 33, een tiende erbij. De overuren gingen van 120 naar 180, de helft erbij. Geef dus elk cijfer een eigen paneel, vanaf nul.

Alt: Drie lijngrafieken: overuren en storingen lopen met twee afgekapte assen bijna gelijk op; vanaf nul stijgen de overuren duidelijk en zijn de storingen bijna vlak.

**English, `dense`, part `bullet`**

> Below is one. The bar is actual: 82 percent on time. The upright line is target, 90. Behind them lie three bands: poor up to 75, fair from 75 to 85, good above that. The bar ends in the fair band and does not reach the line. So: fair, and not yet on target.

Alt: Bullet graph: the bar ends at 82 percent, in the fair band (75 to 85), before the target line at 90.

**English, `mislead`, part `twoaxes`**

> At the top, overtime and faults lie on top of each other. The short line above each axis shows which line belongs there: overtime on the left, from 100 to 200, faults on the right, from 29 to 34. The lines seem to climb together.
> 
> Below are the same figures, each from zero. The faults are now almost flat: from 30 to 33, a tenth more. Overtime went from 120 to 180, half as much again. So give each number its own panel, from zero.

Alt: Three line charts: with two cut-off axes overtime and faults climb almost alike; from zero, overtime clearly rises and the faults are almost flat.
