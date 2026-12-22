// The chart format: src/core/chart.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHARTS } from './fixtures/charts.js';
import { checkChart, chartText, chartWords, panelsOf, sharedKey } from '../src/core/chart.js';

const errs = (pic) => { const out = []; checkChart(pic, 'x', out); return out; };
const like = (name, change) => { const c = structuredClone(CHARTS[name]); change(c); return errs(c); };
const L = (s) => ({ nl: s, en: s });
const t = (k, ...a) => [k, ...a].join(' ');

test('every sample is a valid chart', () => { for (const [k, c] of Object.entries(CHARTS)) assert.deepEqual(errs(c), [], k); });

const BAD = [
  ['unknown field', 'fore', (c) => { c.colour = 'red'; }, 'data has an unknown field colour'],
  ['unknown field in a series', 'fore', (c) => { c.series[0].color = 1; }, 'series 1 has an unknown field color'],
  ['a second axis', 'fore', (c) => { c.axis2 = c.axis; }, 'data has an unknown field axis2'],
  ['unknown type', 'fore', (c) => { c.type = 'pie'; }, 'type must be one of line, bars, columns, dots'],
  ['a missing language', 'fore', (c) => { delete c.title.nl; }, 'title needs text in nl and en'],
  ['markup in a label', 'fore', (c) => { c.title = L('<img src=x>'); }, 'title may not contain < or >'],
  ['a title that is too long', 'fore', (c) => { c.title = L('x'.repeat(61)); }, 'title has 61 characters in nl (max 60)'],
  ['too many points', 'fore', (c) => { c.series = [{ look: 'solid', label: L('a'), values: Array(25).fill(1) }]; delete c.marks; }, 'series 1 needs 1 to 24 values'],
  ['a value that is text', 'fore', (c) => { c.series[0].values[0] = '1'; }, 'series 1 value 1 must be a number on the axis'],
  ['a value off the axis', 'fore', (c) => { c.series[0].values[0] = 11; }, 'series 1 value 1 must be a number on the axis'],
  ['a value with too many decimals', 'fore', (c) => { c.series[0].values[0] = 1.25; }, 'series 1 value 1 needs more decimals'],
  ['an axis step that does not fit', 'fore', (c) => { c.axis.step = 3; }, 'axis needs 2 to 5 whole steps from min to max'],
  ['bars that do not start at zero', 'pairs', (c) => { c.axis = { min: 1, max: 5, step: 1 }; }, 'bars start at zero; a chart that is wrong on purpose says cut: true'],
  ['cut on an axis with zero', 'pairs', (c) => { c.cut = true; }, 'has cut: true but its axis holds zero'],
  ['two series with one look', 'pairs', (c) => { c.series[1].look = 'solid'; }, 'series need different looks'],
  ['a mark on an empty point', 'fore', (c) => { c.marks = [{ at: [1], series: 2, label: L('a') }]; }, 'mark 1 at must list 1 to 12 different points that have a value'],
  ['a stretch on bars', 'pairs', (c) => { c.marks = [{ from: 1, to: 2, label: L('a') }]; }, 'mark 1: only a line chart has a stretch or a break'],
  ['a month name too wide for six columns', 'months', (c) => { c.x.labels[0] = L('januari'); }, 'x label 1 has 7 characters in nl (max 4)'],
  ['a panel title too wide for a small chart', 'dense', (c) => { c.panels[0].title = L('Team Zuid-Holland'); }, 'panel 1 title has 17 characters in nl (max 14)'],
  ['one name with two looks in a small chart', 'dense', (c) => { c.panels[0].series[0].look = 'outline'; }, 'small has one key for all panels, but a name or a look means two things; use the same look for the same name'],
];
for (const [name, from, change, message] of BAD) test(`refused: ${name}`, () => assert.ok(like(from, change).includes(`x: chart ${message}`), JSON.stringify(like(from, change))));

test('broken data gives errors and never throws', () => {
  for (const pic of [null, 1, [], {}, { ...CHARTS.fore, series: null }, { ...CHARTS.fore, series: [null] }, { ...CHARTS.fore, axis: null }, { ...CHARTS.fore, x: null }, { ...CHARTS.fore, marks: [null] }, { ...CHARTS.fore, refs: {} }, { ...CHARTS.fore, panels: [1, 2] }, { ...CHARTS.fore, x: { labels: [null] } }]) assert.ok(errs(pic).length > 0, JSON.stringify(pic));
});

test('a list with an empty place (a double comma) is refused, not skipped or thrown on', () => {
  const holes = [
    ['months', (c) => { delete c.series[1].values[2]; }],
    ['months', (c) => { delete c.x.labels[2]; }],
    ['months', (c) => { delete c.series[0]; }],
    ['readchart', (c) => { delete c.refs[1]; }],
    ['readchart', (c) => { delete c.panels[1].marks[0].at[0]; }],
  ];
  for (const [name, change] of holes) assert.deepEqual(like(name, change), ['x: chart has an empty place in a list']);
});

test('a panel takes from the chart what it does not say itself', () => {
  const [a, b] = panelsOf(CHARTS.mislead);
  assert.equal(a.series, CHARTS.mislead.series);
  assert.deepEqual([a.axis.min, b.axis.min, a.cut, b.cut], [70, 0, true, undefined]);
  assert.equal(panelsOf(CHARTS.fore).length, 1);
});

test('one shared key, unless a name or a look means two things', () => {
  assert.equal(sharedKey(CHARTS.swapped, 'nl'), null);
  assert.deepEqual(sharedKey(CHARTS.readchart, 'en').map((r) => r.label), ['on-time delivery', 'average 85', 'upper limit 93', 'lower limit 77', 'outside the limits', 'eight above the average']);
});

test('the lesson text must hold series, line and mark names, not titles, units or x labels', () => {
  assert.deepEqual(chartWords(CHARTS.blind, 'nl'), ['doorlooptijd', 'vanaf hier: mediaan, geen gemiddelde']);
});

test('the chart in words has every value, the axis and the look, with a Dutch comma and a real minus', () => {
  assert.deepEqual(chartText(t, CHARTS.vari, 'en'), ['Difference with plan: chartType_columns. chartAxis −20 20. difference (chartLook_solid): jan: −8; feb: 0; mrt: −16; apr: +6; mei: +3; jun: +15.']);
  const two = chartText(t, CHARTS.swapped, 'nl');
  assert.equal(two.length, 3, 'the title, then one text per panel');
  assert.ok(two[1].includes('werkelijk (chartLook_solid)') && two[2].includes('werkelijk (chartLook_outline)'));
  assert.ok(chartText(t, CHARTS.fore, 'nl')[0].includes('chartAxis 0,0 10,0'));
  assert.ok(chartText(t, CHARTS.fore, 'nl')[0].includes('verwachting (chartLook_hatched): 11: 5,0;'), 'empty points are left out');
});
