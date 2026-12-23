// The funnel plot: sites of different size on one rate, with exact binomial limits computed from the data.
// Design: docs/superpowers/specs/2026-12-22-chart-component-design.md, section 10.
//
// How the expected limits were worked out, apart from the code under test: Python with whole numbers only
// (math.comb, no floats). For p = a/b and size n the weight of k is comb(n,k) * a^k * (b-a)^(n-k), out of b^n.
// Lowest inside = the first k with sum(weights 0..k) * 1000 > b^n; highest inside = the last k with
// sum(weights k..n) * 1000 > b^n. Run for p = 1572/1850 (the sites together) and for p = 17/20; both give the
// counts below, and they are the percentages of the table in drafts/perf.variation/compare.README.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHARTS } from './fixtures/charts.js';
import { FUNNEL } from './fixtures/funnel.js';
import { binomialLimits, funnelOf, checkChart, chartText, chartValues, keyRows, panelsOf } from '../src/core/chart.js';
import { translator } from '../src/i18n.js';

// orders, on time, lowest and highest count inside
const SITES = [[20, 18, 11, 20], [30, 24, 19, 30], [40, 35, 26, 40], [60, 51, 42, 58], [80, 66, 57, 77], [100, 87, 73, 95],
  [140, 122, 105, 131], [180, 122, 137, 167], [220, 193, 170, 202], [260, 228, 202, 238], [320, 278, 251, 291], [400, 348, 317, 361]];
const errs = (change) => { const c = structuredClone(FUNNEL); change(c); const out = []; checkChart(c, 'x', out); return out; };

test('the sample holds the twelve sites of the draft', () => {
  assert.deepEqual(FUNNEL.series[0].of, SITES.map((s) => s[0]));
  assert.deepEqual(FUNNEL.series[0].values, SITES.map((s) => s[1]));
  assert.deepEqual(errs(() => {}), []);
});

test('exact binomial limits, 0.1 percent on each side, as worked out with whole numbers', () => {
  for (const [n, , lo, hi] of SITES) for (const p of [0.85, 1572 / 1850]) assert.deepEqual(binomialLimits(n, p), [lo, hi], `${n} at ${p}`);
  assert.deepEqual(binomialLimits(5, 0.85), [1, 5]);
  assert.deepEqual(binomialLimits(1000, 0.5), [451, 549]);
  assert.deepEqual(binomialLimits(5000, 0.01), [30, 73], 'no underflow on a large site');
});
test('a tail of exactly 0.1 percent is outside, also where floats round it up', () => {
  assert.deepEqual(binomialLimits(3, 0.9), [1, 3]); // P(0) = 0.1^3, which floats give as 0.0010000000000000002
  assert.deepEqual(binomialLimits(3, 0.1), [0, 2]);
});
test('a rate of nothing or everything leaves no room', () => {
  assert.deepEqual(binomialLimits(10, 0), [0, 0]);
  assert.deepEqual(binomialLimits(10, 1), [10, 10]);
});

test('the overall rate comes from the counts, and each site has its rate and limits', () => {
  const f = funnelOf(panelsOf(FUNNEL)[0]);
  assert.deepEqual([f.on, f.all], [1572, 1850]);
  assert.ok(Math.abs(f.rate - 84.97297) < 1e-4);
  assert.deepEqual(f.sites.map((s) => [s.n, s.k]), SITES.map((s) => [s[0], s[1]]));
  SITES.forEach(([n, , lo, hi], i) => assert.deepEqual([f.sites[i].lo, f.sites[i].hi], [(100 * lo) / n, (100 * hi) / n]));
  assert.deepEqual(f.sites.filter((s) => s.rate < s.lo || s.rate > s.hi).map((s) => s.n), [180], 'one site outside, the one the sample rings');
  assert.deepEqual(FUNNEL.marks[0].at, [8]);
});

test('the words give every site with its counts, rate and limits, in both languages', () => {
  const [nl] = chartText(translator('nl'), FUNNEL, 'nl');
  assert.ok(nl.startsWith('Vestigingen op tijd: trechterplot, één stip per geval. As van 50 tot 100 (%). Naar rechts: orders, van 0 tot 400.'), nl);
  assert.ok(nl.includes('vestiging (gevuld): 18 van 20 is 90,0% (grenzen 55,0% tot 100,0%); 24 van 30'), nl);
  assert.ok(nl.includes('122 van 180 is 67,8% (grenzen 76,1% tot 92,8%)'), nl);
  assert.ok(nl.includes('Lijn gemiddelde: 85,0% (1572 van 1850).'), nl);
  assert.ok(nl.includes('Lijn grenzen: bij elke stip hierboven.'), nl);
  assert.ok(nl.endsWith('Gemarkeerd buiten de grenzen: 122 van 180 is 67,8%.'), nl);
  const [en] = chartText(translator('en'), FUNNEL, 'en');
  assert.ok(en.includes('funnel plot, one dot per case') && en.includes('To the right: orders, from 0 to 400.'), en);
  assert.ok(en.includes('122 of 180 is 67.8% (limits 76.1% to 92.8%)') && en.includes('Line average: 85.0% (1572 of 1850).'), en);
});

test('the key names the average with its value, the limits, the ring and the dot', () => {
  assert.deepEqual(keyRows(panelsOf(FUNNEL)[0], 'nl').map((r) => r.label), ['vestiging', 'gemiddelde 85', 'grenzen', 'buiten de grenzen']);
});

test('two funnels are the same numbers only with the same sizes', () => {
  const other = structuredClone(FUNNEL);
  other.series[0].of[0] = 21;
  assert.notDeepEqual(chartValues(other), chartValues(FUNNEL));
});

const BAD = [
  ['a second series', (c) => { c.series.push({ ...c.series[0], look: 'outline', label: { nl: 'b', en: 'b' } }); }, 'needs 1 to 1 series with values'],
  ['no sizes', (c) => { delete c.series[0].of; }, 'series 1 needs of: the size of every site'],
  ['a size too few', (c) => { c.series[0].of.pop(); }, 'series 1 needs of: the size of every site'],
  ['a size that is text', (c) => { c.series[0].of[0] = '20'; }, 'series 1 size 1 must be a whole number from 1 to 100000'],
  ['a size of zero', (c) => { c.series[0].of[0] = 0; }, 'series 1 size 1 must be a whole number from 1 to 100000'],
  ['a huge size', (c) => { c.series[0].of[0] = 1e7; }, 'series 1 size 1 must be a whole number from 1 to 100000'],
  ['more on time than there are', (c) => { c.series[0].values[0] = 21; }, 'series 1 value 1 must be a whole number from 0 to its size'],
  ['part of an order', (c) => { c.series[0].values[0] = 17.5; }, 'series 1 value 1 must be a whole number from 0 to its size'],
  ['a missing count', (c) => { c.series[0].values[0] = null; }, 'series 1 value 1 must be a whole number from 0 to its size'],
  ['one size only', (c) => { c.series[0].of = [20, 20]; c.series[0].values = [18, 17]; delete c.marks; }, 'needs sites of at least 2 different sizes'],
  ['one site', (c) => { c.series[0].of = [20]; c.series[0].values = [18]; delete c.marks; }, 'series 1 needs 2 to 40 values'],
  ['an axis that is not a percentage', (c) => { c.axis = { min: 50, max: 150, step: 25 }; }, 'axis is a percentage: from 0 up to at most 100'],
  ['a rate off the axis', (c) => { c.series[0].values[0] = 9; }, 'site 1 (45.0%) is off the axis'],
  ['a limit off the axis', (c) => { c.axis = { min: 60, max: 100, step: 10 }; }, 'the limits of size 20 run off the axis (55.0% to 100.0%)'],
  ['no x', (c) => { delete c.x; }, 'x needs min, max, step and title'],
  ['x with labels', (c) => { c.x = { from: 1 }; }, 'x needs min, max, step and title'],
  ['x without a title', (c) => { delete c.x.title; }, 'x title needs text in nl and en'],
  ['x below zero', (c) => { c.x.min = -100; }, 'x needs 2 to 5 whole steps of whole numbers, from 0 up'],
  ['x in too many steps', (c) => { c.x.step = 50; }, 'x needs 2 to 5 whole steps of whole numbers, from 0 up'],
  ['x numbers that do not fit', (c) => { c.x.max = 100000; c.x.step = 20000; }, 'x numbers do not fit next to each other; use fewer steps'],
  ['a site off x', (c) => { c.x.max = 300; c.x.step = 100; }, 'series 1 size 11 is not on the x axis'],
  ['a given average', (c) => { c.refs[0].at = 85; }, 'ref 1 has an unknown field at'],
  ['no limit line', (c) => { c.refs.pop(); }, 'refs of a funnel are one average and one limit'],
  ['a target', (c) => { c.refs.push({ role: 'target', label: { nl: 'd', en: 'd' } }); }, 'refs of a funnel are one average and one limit'],
  ['no refs', (c) => { delete c.refs; }, 'refs of a funnel are one average and one limit'],
  ['a stretch', (c) => { c.marks = [{ from: 1, to: 2, label: { nl: 'a', en: 'a' } }]; }, 'mark 1: only a line chart has a stretch or a break'],
  ['a ring on no site', (c) => { c.marks[0].at = [13]; }, 'mark 1 at must list 1 to 12 different points that have a value'],
  ['a hatched dot', (c) => { c.series[0].look = 'hatched'; }, 'dots have only the looks solid and outline'],
  ['panels', (c) => { c.panels = [{ title: c.title }, { title: c.title }]; }, 'panel 1 type funnel stands alone, without panels'],
];
for (const [name, change, message] of BAD) test(`refused: a funnel with ${name}`, () => assert.ok(errs(change).includes(`x: chart ${message}`), JSON.stringify(errs(change))));

test('sizes belong to a funnel only, and broken data never throws', () => {
  const c = structuredClone(CHARTS.fore); c.series[0].of = [1]; const out = []; checkChart(c, 'x', out);
  assert.ok(out.includes('x: chart series 1 has an unknown field of'));
  for (const change of [(x) => { x.series = null; }, (x) => { x.x = null; }, (x) => { x.axis = null; }, (x) => { x.refs = {}; }, (x) => { x.refs = [null]; }, (x) => { x.series[0].of = 5; }, (x) => { x.marks = [null]; }, (x) => { x.series[0].of = x.series[0].of.map(() => null); }]) assert.ok(errs(change).length > 0);
});
