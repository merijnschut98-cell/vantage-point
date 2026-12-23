// badAxis: a second value axis on the right with a scale of its own. It is a bad example on purpose.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BADAXIS } from './fixtures/badaxis.js';
import { chartLayout } from '../src/ui/chart.js';
import { checkChart, checkChartQuestion, chartText, chartWords, keyRows, panelsOf, sharedKey } from '../src/core/chart.js';
import { translator } from '../src/i18n.js';

const errs = (change) => { const c = structuredClone(BADAXIS); change(c); const out = []; checkChart(c, 'x', out); return out; };

test('the chart passes, also as a panel next to a chart with one axis', () => {
  assert.deepEqual(errs(() => {}), []);
  const { kind, title, x, ...one } = BADAXIS;
  const pic = { kind, title, type: 'line', x, panels: [
    { title, axis: one.axis, badAxis: one.badAxis, series: one.series },
    { title, axis: { min: 0, max: 40, step: 10 }, series: [one.series[1]] },
  ] };
  const out = []; checkChart(pic, 'x', out);
  assert.deepEqual(out, []);
  for (const l of ['nl', 'en']) assert.equal(sharedKey(pic, l), null, 'each panel its own key, so "second axis" stays with its panel');
});

test('the words say which line reads where and that the axes are cut off', () => {
  const nl = chartText(translator('nl'), BADAXIS, 'nl').join(' ');
  assert.ok(nl.startsWith('Twee cijfers, twee schalen: lijngrafiek met twee assen. As links, voor overuren: van 100 tot 200 (uren), afgekapt: begint niet bij nul. Tweede as rechts, voor storingen: van 29 tot 34 (aantal), afgekapt: begint niet bij nul.'), nl);
  assert.ok(nl.includes('storingen (omlijnd): jan: 30;'), nl);
  const en = chartText(translator('en'), BADAXIS, 'en').join(' ');
  assert.ok(en.includes('line chart with two axes. Left axis, for overtime: from 100 to 200 (hours), cut off: does not start at zero. Second axis on the right, for faults: from 29 to 34 (number), cut off'), en);
});
test('an axis that holds zero is not called cut off', () => {
  const c = structuredClone(BADAXIS); c.badAxis = { ...c.badAxis, min: 0, max: 50, step: 10 };
  const nl = chartText(translator('nl'), c, 'nl').join(' ');
  assert.equal(nl.split('afgekapt').length, 2, nl);
});

test('the lesson must hold the words second axis', () => {
  assert.deepEqual(chartWords(BADAXIS, 'nl'), ['overuren', 'storingen', 'tweede as']);
  assert.deepEqual(keyRows(panelsOf(BADAXIS)[0], 'nl').map((r) => r.label), ['overuren', 'storingen: tweede as']);
});

const BAD = [
  ['that is not an object', (c) => { c.badAxis = true; }, 'badAxis needs min, max, step and label'],
  ['that is null', (c) => { c.badAxis = null; }, 'badAxis needs min, max, step and label'],
  ['without a scale', (c) => { delete c.badAxis.step; }, 'badAxis needs min, max, step and label'],
  ['without its name', (c) => { delete c.badAxis.label; }, 'badAxis label needs text in nl and en'],
  ['with markup in its name', (c) => { c.badAxis.label = { nl: '<i>', en: 'a' }; }, 'badAxis label may not contain < or >'],
  ['with an unknown field', (c) => { c.badAxis.cut = true; }, 'badAxis has an unknown field cut'],
  ['with two long units', (c) => { c.axis.unit = c.badAxis.unit = { nl: 'twaalf tekens', en: 'twelve chars' }; }, 'badAxis: the units of the two axes are over 22 characters together'],
  ['with another number of steps', (c) => { c.badAxis.max = 33; }, 'badAxis needs as many whole steps as axis, so that both share the grid lines'],
  ['with numbers that need decimals', (c) => { c.badAxis = { ...c.badAxis, min: 29, max: 34.5, step: 1.1 }; }, 'badAxis numbers need more decimals'],
  ['with long numbers', (c) => { c.badAxis = { ...c.badAxis, min: 0, max: 5000000, step: 1000000 }; }, 'badAxis numbers are longer than 6 characters; use a larger unit'],
  ['while both axes start at zero', (c) => { c.axis = { min: 0, max: 200, step: 40 }; c.badAxis = { ...c.badAxis, min: 0, max: 40, step: 8 }; }, 'badAxis is for axes that are cut off; both of these hold zero'],
  ['with one series', (c) => { c.series.pop(); }, 'badAxis needs 2 series: the first on axis, the second on badAxis'],
  ['with a value off its own axis', (c) => { c.series[1].values[0] = 120; }, 'series 2 value 1 must be a number on the axis'],
  ['with a line', (c) => { c.refs = [{ role: 'target', at: 150, label: { nl: 'a', en: 'a' } }]; }, 'a chart with badAxis has no refs or marks'],
  ['with a ring', (c) => { c.marks = [{ at: [1], label: { nl: 'a', en: 'a' } }]; }, 'a chart with badAxis has no refs or marks'],
  ['on columns', (c) => { c.type = 'columns'; c.axis = { min: 0, max: 200, step: 40 }; }, 'data has an unknown field badAxis'],
  ['in a small chart', (c) => { c.small = true; c.panels = [{ title: { nl: 'a', en: 'a' } }, { title: { nl: 'b', en: 'b' } }]; }, 'panel 1 data has an unknown field badAxis'],
];
for (const [name, change, message] of BAD) test(`refused: badAxis ${name}`, () => assert.ok(errs(change).includes(`x: chart ${message}`), JSON.stringify(errs(change))));

test('a question may not use it: it belongs in a lesson that says what is wrong', () => {
  const out = [];
  checkChartQuestion({ q: 'q', chart: 'm.a', options: ['x', 'y'], answer: 'x' }, { 'm.a': BADAXIS }, 'nl', 'at', out);
  assert.deepEqual(out, ['at: a chart with badAxis belongs in a lesson only']);
});

test('each line stands on its own scale, with numbers left and right and a sample of the line at each axis', () => {
  const items = chartLayout(BADAXIS, 'nl').items;
  const of = (cls) => items.filter((i) => i.attrs.class.split(' ').includes(cls));
  const near = (a, b) => assert.ok(Math.abs(a - b) < 0.3, `${a} ${b}`);
  const grid = of('ch-grid').map((i) => i.attrs.y1), Y = (share) => grid[0] + share * (grid.at(-1) - grid[0]);
  assert.equal(grid.length, 6);
  const [left, right] = [of('ch-line-solid'), of('ch-line-outline')].map((l) => l.find((i) => i.tag === 'polyline' && i.attrs.points.split(' ').length === 6));
  const ys = (l) => l.attrs.points.split(' ').map((p) => +p.split(',')[1]);
  BADAXIS.series[0].values.forEach((v, i) => near(ys(left)[i], Y((v - 100) / 100)));
  BADAXIS.series[1].values.forEach((v, i) => near(ys(right)[i], Y((v - 29) / 5)));
  const axisX = of('ch-axis').filter((i) => i.attrs.x1 === i.attrs.x2).map((i) => i.attrs.x1).sort((a, b) => a - b);
  assert.equal(axisX.length, 2);
  const ticks = (s) => items.find((i) => i.text === s);
  assert.ok(ticks('100').attrs.x < axisX[0] && ticks('29').attrs.x > axisX[1]);
  assert.ok(ticks('uren') && ticks('aantal'));
  const samples = items.filter((i) => i.tag === 'polyline' && i.attrs.points.split(' ').length === 2);
  assert.equal(samples.length, 4, 'one at each axis and one in the key for each line');
  assert.ok(ticks('storingen: tweede as'));
});
