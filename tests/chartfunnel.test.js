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
import { chartLayout } from '../src/ui/chart.js';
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
  const parts = chartText(translator('nl'), FUNNEL, 'nl'), nl = parts.join(' ');
  assert.deepEqual(parts.map((s) => s.split(' ')[0]), ['Vestigingen', 'vestiging', 'Lijn'], 'three paragraphs: the axes, the sites, the lines and the ring');
  assert.ok(nl.startsWith('Vestigingen op tijd: trechterplot. As van 50 tot 100 (%). Naar rechts: orders, van 0 tot 400.'), nl);
  assert.ok(nl.includes('vestiging (gevuld): 18 van 20 is 90,0% (grenzen 55,0% tot 100,0%); 24 van 30'), nl);
  assert.ok(nl.includes('122 van 180 is 67,8% (grenzen 76,1% tot 92,8%)'), nl);
  assert.ok(nl.includes('Lijn gemiddelde: 85,0% (1572 van 1850).'), nl);
  assert.ok(nl.includes('Lijn grenzen: bij elke stip hierboven.'), nl);
  assert.ok(nl.endsWith('Gemarkeerd buiten de grenzen: 122 van 180 is 67,8%.'), nl);
  const en = chartText(translator('en'), FUNNEL, 'en').join(' ');
  assert.ok(en.includes('Sites on time: funnel plot. Axis') && en.includes('To the right: orders, from 0 to 400.'), en);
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
  ['a ring on a site inside its limits', (c) => { c.marks[0].at = [7]; }, 'marks must ring exactly the sites outside their limits (8)'],
  ['a ring on a site too many', (c) => { c.marks[0].at = [1, 8]; }, 'marks must ring exactly the sites outside their limits (8)'],
  ['a site outside without its ring', (c) => { c.series[0].values[9] = 180; }, 'marks must ring exactly the sites outside their limits (8, 10)'],
  ['a ring where no site is outside', (c) => { c.series[0].values[7] = 153; }, 'marks must ring exactly the sites outside their limits (none)'],
  ['two sites on one dot', (c) => { c.series[0].of[1] = 20; c.series[0].values[1] = 18; }, 'sites 1 and 2 are both 18 of 20 and draw as one dot; change a count'],
  ['a site just outside, on the line to the eye', (c) => { c.series[0].values[11] = 306; c.marks[0].at = [8, 12]; }, 'site 12 (306 of 400) is outside but its dot touches the limit line, which reads as inside; change its count'],
  ['a hatched dot', (c) => { c.series[0].look = 'hatched'; }, 'dots have only the looks solid and outline'],
  ['panels', (c) => { c.panels = [{ title: c.title }, { title: c.title }]; }, 'panel 1 type funnel stands alone, without panels'],
];
for (const [name, change, message] of BAD) test(`refused: a funnel with ${name}`, () => assert.ok(errs(change).includes(`x: chart ${message}`), JSON.stringify(errs(change))));

test('a funnel without a ring is allowed, so that a question can ask, and rings may be split over two marks', () => {
  assert.deepEqual(errs((c) => { delete c.marks; }), []);
  assert.deepEqual(errs((c) => { c.series[0].values[9] = 180; c.marks.push({ at: [10], label: { nl: 'ook buiten', en: 'also outside' } }); }), []);
});
test('a list that is far too long is refused without computing its limits', () => {
  const many = Array.from({ length: 100000 }, () => 100000);
  assert.ok(errs((c) => { c.series[0].of = many; c.series[0].values = many.map(() => 50000); c.x = { ...c.x, max: 100000, step: 50000 }; }).includes('x: chart series 1 needs 2 to 40 values'));
});

test('sizes belong to a funnel only, and broken data never throws', () => {
  const c = structuredClone(CHARTS.fore); c.series[0].of = [1]; const out = []; checkChart(c, 'x', out);
  assert.ok(out.includes('x: chart series 1 has an unknown field of'));
  for (const change of [(x) => { x.series = null; }, (x) => { x.x = null; }, (x) => { x.axis = null; }, (x) => { x.refs = {}; }, (x) => { x.refs = [null]; }, (x) => { x.series[0].of = 5; }, (x) => { x.marks = [null]; }, (x) => { x.series[0].of = x.series[0].of.map(() => null); }]) assert.ok(errs(change).length > 0);
});

const items = () => chartLayout(FUNNEL, 'nl').items;
const of = (cls) => items().filter((i) => i.attrs.class.split(' ').includes(cls)).map((i) => i.attrs);
const points = (a) => a.points.split(' ').map((p) => p.split(',').map(Number));
// where a count of orders and a percentage stand, read from the grid lines and the tick labels of x
function scale() {
  const rows = of('ch-grid').map((a) => a.y1); // 50, 60 .. 100
  const [x0, x400] = of('ch-tick').map((a) => a.x1).filter((v, i, all) => i === 0 || i === all.length - 1);
  return { X: (n) => x0 + (n / 400) * (x400 - x0), Y: (v) => rows[0] + ((v - 50) / 50) * (rows.at(-1) - rows[0]) };
}
const near = (a, b) => assert.ok(Math.abs(a - b) < 0.2, `${a} ${b}`);

test('every dot stands at its size and rate, on a true size axis', () => {
  const { X, Y } = scale();
  const dots = of('ch-case-dot').slice(0, 12);
  assert.equal(of('ch-case-dot').length, 12 + 1, 'twelve sites and the sample in the key');
  SITES.forEach(([n, k], i) => { near(dots[i].cx, X(n)); near(dots[i].cy, Y((100 * k) / n)); });
});

test('the average is one straight line and the limits narrow through the computed points', () => {
  const { X, Y } = scale();
  const flat = of('ch-ref-average')[0];
  near(flat.y1, Y((100 * 1572) / 1850)); near(flat.y2, flat.y1); near(flat.x1, X(0)); near(flat.x2, X(400));
  const curves = items().filter((i) => i.tag === 'polyline' && i.attrs.class.includes('ch-ref-limit'));
  assert.equal(curves.length, 2);
  for (const c of curves) assert.ok(c.attrs.class.includes('ch-curve'), 'a polyline without fill: none is a black area');
  const [low, high] = curves.map((c) => points(c.attrs));
  SITES.forEach(([n, , lo, hi], i) => { near(low[i][0], X(n)); near(low[i][1], Y((100 * lo) / n)); near(high[i][1], Y((100 * hi) / n)); });
  assert.ok(high.at(-1)[1] - low.at(-1)[1] !== 0 && low.at(-1)[1] - high.at(-1)[1] < low[0][1] - high[0][1], 'narrower for large sites');
});

test('limits are drawn once per size, in order of size, whatever the order of the sites', () => {
  const pic = structuredClone(FUNNEL);
  pic.series[0].of = [400, 20, 20]; pic.series[0].values = [340, 18, 15]; delete pic.marks;
  const curve = chartLayout(pic, 'nl').items.find((i) => i.tag === 'polyline');
  const xs = points(curve.attrs).map((p) => p[0]);
  assert.equal(xs.length, 2);
  assert.ok(xs[0] < xs[1]);
});

test('the site outside gets the ring, and the x axis has its numbers and title', () => {
  const ring = of('ch-ring')[0], dot = of('ch-case-dot')[7];
  assert.deepEqual([ring.cx, ring.cy], [dot.cx, dot.cy]);
  assert.equal(of('ch-ring').length, 2, 'one site and the sample');
  const texts = items().filter((i) => i.tag === 'text').map((i) => i.text);
  for (const s of ['0', '100', '200', '300', '400', 'orders', '%', 'gemiddelde 85', 'grenzen', 'vestiging', 'buiten de grenzen']) assert.ok(texts.includes(s), s);
});
