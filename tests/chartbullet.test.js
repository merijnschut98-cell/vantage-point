// The bullet graph: a number, its target and quiet bands, rows below each other on one scale.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BULLET, BULLETS } from './fixtures/bullet.js';
import { chartLayout } from '../src/ui/chart.js';
import { checkChart, chartText, chartWords, keyRows, panelsOf } from '../src/core/chart.js';
import { translator } from '../src/i18n.js';

const errs = (change, base = BULLET) => { const c = structuredClone(base); change(c); const out = []; checkChart(c, 'x', out); return out; };

test('one row and three rows pass', () => {
  assert.deepEqual(errs(() => {}), []);
  assert.deepEqual(errs(() => {}, BULLETS), []);
  assert.deepEqual(errs((c) => { c.bands.splice(1, 1); }), [], 'two bands');
});

test('the words give the value, the target and every band, without saying in which band the value is', () => {
  assert.deepEqual(chartText(translator('nl'), BULLET, 'nl'), ['Eén cijfer tegen het doel: bulletgrafiek. As van 0 tot 100 (%). werkelijk (gevuld): deze week: 82. Lijn doel: 90. Banden: slecht: onder 75; matig: vanaf 75, onder 85; goed: 85 en hoger.']);
  const en = chartText(translator('en'), BULLETS, 'en').join(' ');
  assert.ok(en.includes('bullet graph.') && en.includes('North: 82; South: 93; East: 68.') && en.includes('Bands: poor: below 75; fair: from 75, below 85; good: 85 and up.'), en);
});

test('the key names the number, the target and each band with its range, and the lesson must hold the names', () => {
  assert.deepEqual(keyRows(panelsOf(BULLET)[0], 'nl').map((r) => r.label), ['werkelijk', 'doel 90', 'slecht 0–75', 'matig 75–85', 'goed 85–100']);
  assert.deepEqual(chartWords(BULLET, 'nl'), ['werkelijk', 'doel', 'slecht', 'matig', 'goed']);
});

const BAD = [
  ['no bands', (c) => { delete c.bands; }, 'bands needs 2 or 3 entries'],
  ['one band', (c) => { c.bands = [{ label: c.bands[0].label }]; }, 'bands needs 2 or 3 entries'],
  ['four bands', (c) => { c.bands.unshift({ to: 10, label: { nl: 'a', en: 'a' } }); }, 'bands needs 2 or 3 entries'],
  ['bands that are no list', (c) => { c.bands = {}; }, 'bands needs 2 or 3 entries'],
  ['a band that is null', (c) => { c.bands[0] = null; }, 'bands needs 2 or 3 entries'],
  ['a last band with an end', (c) => { c.bands[2].to = 100; }, 'band 3 is the last and has no to'],
  ['a band without an end', (c) => { delete c.bands[0].to; }, 'band 1 needs to: a number on the axis, above the band before'],
  ['bands out of order', (c) => { c.bands[1].to = 70; }, 'band 2 needs to: a number on the axis, above the band before'],
  ['an end as text', (c) => { c.bands[0].to = '75'; }, 'band 1 needs to: a number on the axis, above the band before'],
  ['an end off the axis', (c) => { c.bands[1].to = 100; }, 'band 3 is too narrow to see'],
  ['a value on a boundary', (c) => { c.series[0].values = [85]; }, 'a value ends exactly where band 2 does, and the drawing does not show which band it is in; change the value'],
  ['a sliver', (c) => { c.bands[1].to = 76; }, 'band 2 is too narrow to see'],
  ['an end that needs a decimal', (c) => { c.bands[0].to = 70.5; }, 'band 1 end needs more decimals'],
  ['two bands with one name', (c) => { c.bands[1].label = c.bands[0].label; }, 'bands need different names'],
  ['a band without a name', (c) => { delete c.bands[0].label; }, 'band 1 label needs text in nl and en'],
  ['markup in a band name', (c) => { c.bands[0].label = { nl: '<b>', en: 'a' }; }, 'band 1 label may not contain < or >'],
  ['an unknown field on a band', (c) => { c.bands[0].colour = 'red'; }, 'band 1 has an unknown field colour'],
  ['no target', (c) => { delete c.refs; }, 'a bullet graph needs one target in refs, and no other line'],
  ['a second line', (c) => { c.refs.push({ role: 'average', at: 80, label: { nl: 'a', en: 'a' } }); }, 'a bullet graph needs one target in refs, and no other line'],
  ['a target off the axis', (c) => { c.refs[0].at = 110; }, 'ref 1 must be a number on the axis'],
  ['an axis that does not start at zero', (c) => { c.axis = { min: 50, max: 100, step: 25 }; }, 'a bullet graph starts at zero'],
  ['cut', (c) => { c.cut = true; }, 'cut may only be true, on bars or columns'],
  ['two series', (c) => { c.series.push({ ...c.series[0], look: 'outline', label: { nl: 'b', en: 'b' } }); }, 'needs 1 to 1 series with values'],
  ['another look', (c) => { c.series[0].look = 'hatched'; }, 'the bar of a bullet graph has the look solid'],
  ['seven rows', (c) => { c.series[0].values = Array(7).fill(1); c.x.labels = Array(7).fill(c.x.labels[0]); }, 'series 1 needs 1 to 6 values'],
  ['a value off the axis', (c) => { c.series[0].values = [101]; }, 'series 1 value 1 must be a number on the axis'],
  ['no value', (c) => { c.series[0].values = [null]; }, 'series 1 value 1 must be a number on the axis'],
  ['no row name', (c) => { delete c.x; }, 'x needs from or labels, not both'],
  ['a row name from a number', (c) => { c.x = { from: 1 }; }, 'x needs labels with bars and columns'],
  ['marks', (c) => { c.marks = [{ at: [1], label: { nl: 'a', en: 'a' } }]; }, 'a bullet graph has no marks'],
  ['panels', (c) => { c.panels = [{ title: c.title }, { title: c.title }]; }, 'panel 1 type bullet stands alone, without panels'],
];
for (const [name, change, message] of BAD) test(`refused: a bullet graph with ${name}`, () => assert.ok(errs(change).includes(`x: chart ${message}`), JSON.stringify(errs(change))));
test('bands belong to a bullet graph only', () => {
  assert.ok(errs((c) => { c.type = 'bars'; }).includes('x: chart data has an unknown field bands'));
});

const layout = (pic) => chartLayout(pic, 'nl').items;
const of = (items, cls) => items.filter((i) => i.attrs.class.split(' ').includes(cls)).map((i) => i.attrs);
test('bands, bar and target stand on one scale in every row', () => {
  const items = layout(BULLETS), bars = of(items, 'ch-bar-solid').slice(0, 3), shades = of(items, 'ch-shade'), targets = of(items, 'ch-ref-target');
  assert.equal(shades.length, 9 + 3, 'three rows and three samples');
  assert.equal(targets.length, 3 + 1);
  const x0 = shades[0].x, w = shades[0].width / 0.75;
  const near = (a, b) => assert.ok(Math.abs(a - b) < 0.2, `${a} ${b}`);
  BULLETS.series[0].values.forEach((v, i) => {
    near(bars[i].x, x0); near(bars[i].width, (v / 100) * w);
    near(targets[i].x1, x0 + 0.9 * w);
    assert.ok(bars[i].height < shades[3 * i].height, 'the bands show above and below the bar');
    assert.ok(targets[i].y2 - targets[i].y1 > bars[i].height, 'the target is taller than the bar');
  });
  near(shades[1].x, x0 + 0.75 * w); near(shades[2].x + shades[2].width, x0 + w);
  assert.deepEqual([0, 1, 2].map((k) => shades[k].class), ['ch-shade ch-shade-1', 'ch-shade ch-shade-2', 'ch-shade ch-shade-3']);
  assert.equal(of(items, 'ch-edge').length, 6, 'a line at every boundary, so bands do not rest on shade alone');
});
test('the bar has a light edge against the strongest shade, and a shade without color-mix is not black', async () => {
  const items = layout(BULLET), [edge] = of(items, 'ch-case').filter((a) => 'width' in a), [bar] = of(items, 'ch-bar-solid');
  assert.deepEqual([edge.x, edge.y, edge.width, edge.height], [bar.x, bar.y, bar.width, bar.height]);
  const css = (await import('node:fs')).readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.ok(css.indexOf('.ch-shade { fill: none; }') < css.indexOf('.ch-shade-1 {'));
});
test('two bands take the strongest and the faintest shade', () => {
  const c = structuredClone(BULLET); c.bands.splice(1, 1);
  assert.deepEqual(of(layout(c), 'ch-shade').slice(0, 2).map((a) => a.class), ['ch-shade ch-shade-1', 'ch-shade ch-shade-3']);
});
