// The drawings of world.earth, topic people (modelpeople.js): what a card draws to scale is on scale, and wrong data is
// refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawing } from '../src/ui/modelshapes.js';
import models from '../src/content/courses/models/world.earth.js';

const of = (id, lang = 'nl') => ({ m: models[`world.earth.${id}`], nodes: drawing(models[`world.earth.${id}`], lang)[0] });
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);
const near = (a, b, by = 0.15) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`);
const refuses = (id, change) => { const m = models[`world.earth.${id}`]; assert.throws(() => drawing({ ...m, draw: { ...m.draw, ...change(m.draw) } }, 'nl'), id); };

test('grid: a town is not a city, and the data must meet the rule of the UN', () => {
  const { m, nodes } = of('population.define');
  assert.equal(ofClass(nodes, 'mc-cell-on', 'rect').length, m.draw.cells.join('').split('S').length - 1 + 1, 'the city cells and one in the legend');
  refuses('population.define', () => ({ cityPer: 1000 }));
  refuses('population.define', () => ({ townPer: 15000 }));
  refuses('population.define', () => ({ townPer: 200, cells: ['TTTTTTTT', 'TSSSTTTT', 'TSSSTTTT', 'TTTTTTTT', 'TTTTTTTT', 'TTTTTTTT'] })); // 300 a cell is the least
});

test('transition: deaths fall first, then births; deaths are never above births', () => {
  const { nodes } = of('ageing.why');
  assert.ok(ofClass(nodes, 'mc-band', 'polygon').length === 1);
  refuses('ageing.why', (d) => ({ deaths: d.births.map((v) => v + 1) }));
  refuses('ageing.why', (d) => ({ births: d.births.slice(1) }));
});

test('stacks: every bar is as wide as its number of people; the ratio is worked out', () => {
  const { m, nodes } = of('demography.ratio');
  const bars = ofClass(nodes, 'mc-cell-on', 'rect');
  const n = m.draw.years.flatMap((y) => [y.old, y.mid, y.young]);
  bars.forEach((b, i) => near(b.attrs.width / n[i], bars[0].attrs.width / n[0], 0.1));
  assert.ok(texts(nodes).some((t) => t.startsWith('5,0')) && texts(nodes).some((t) => t.startsWith('2,8')));
  refuses('demography.ratio', (d) => ({ years: [{ ...d.years[0], old: 0 }, d.years[1]] }));
});

test('left: the bars are percentages of one scale', () => {
  const { m, nodes } = of('migration.both');
  const bars = ofClass(nodes, 'mc-cell-on', 'rect');
  bars.forEach((b, i) => near(b.attrs.width, m.draw.rows[i].pct * 2.4, 0.06));
  refuses('migration.both', (d) => ({ rows: [{ ...d.rows[0], pct: 140 }, ...d.rows.slice(1)] }));
});

test('variants: three equal columns, the numbers as given', () => {
  const { nodes } = of('demography.places');
  const cols = ofClass(nodes, 'mc-cell', 'rect');
  assert.equal(new Set(cols.map((c) => `${c.attrs.width}x${c.attrs.height}`)).size, 1);
  for (const t of ['43', '36', '31', '16,6', '19,8', '22,8']) assert.ok(texts(nodes).includes(t), t);
  // every column has its name above it: the two ends, and the forecast between them
  const heads = nodes.filter((n) => ['laag uiterste', 'prognose 2022', 'hoog uiterste'].includes(n.text));
  assert.deepEqual(heads.map((n) => n.attrs.x), cols.slice(0, 3).map((c) => c.attrs.x + c.attrs.width / 2));
  refuses('demography.places', (d) => ({ cols: d.cols.slice(1) }));
  refuses('demography.places', (d) => ({ heads: d.heads.slice(1) }));
});

test('fan: the forecast starts at the last count, the bands widen and hold the middle', () => {
  const { m, nodes } = of('demography.forecast');
  const Y = (mln) => 262 - ((mln - 14) * 210) / 8;
  const [outer, inner] = [ofClass(nodes, 'mc-band', 'polygon')[0], ofClass(nodes, 'mc-band-in', 'polygon')[0]].map((p) => p.attrs.points.split(' ').map((s) => s.split(',').map(Number)));
  near(Math.min(...outer.map((p) => p[1])), Y(20.9), 0.1);
  near(Math.max(...outer.filter((p) => p[0] === Math.max(...outer.map((q) => q[0]))).map((p) => p[1])), Y(18.11), 0.1);
  near(Math.min(...inner.map((p) => p[1])), Y(20.21), 0.1);
  refuses('demography.forecast', (d) => ({ ahead: d.ahead.map((r, i) => (i ? [r[0], r[1], r[3], r[2], r[4], r[5]] : r)) }));
  assert.equal(m.draw.ahead[m.draw.ahead.length - 1][1], 19.57);
  assert.ok(texts(nodes).includes('prognose 2026'), 'the other card of 2050 has a forecast of another year');
  refuses('demography.forecast', () => ({ made: undefined }));
});

test('homes and pushpull: four people make one household or four', () => {
  const { nodes } = of('demography.births');
  assert.equal(ofClass(nodes, 'mc-run-dot', 'circle').length, 8, 'four heads on each side');
  assert.equal(ofClass(nodes, 'mc-ext-solid', 'polygon').length, 5, 'one roof left, four right');
  refuses('demography.births', () => ({ people: 9 }));
  refuses('migration.paradox', () => ({ barriers: [] }));
  refuses('migration.kinds', (d) => ({ parts: [{ ...d.parts[0], n: -1 }, ...d.parts.slice(1)] }));
});

test('arrivals: the pieces of the bar are to scale and make 316,000 together', () => {
  const { m, nodes } = of('migration.kinds');
  const bars = ofClass(nodes, 'mc-cell-on', 'rect');
  const all = m.draw.parts.reduce((s, p) => s + p.n, 0);
  assert.equal(all, 316);
  bars.forEach((b, i) => near((b.attrs.height + 2) / 280, m.draw.parts[i].n / all, 0.005));
  assert.ok(texts(nodes).some((t) => t.includes('68.000')));
});
