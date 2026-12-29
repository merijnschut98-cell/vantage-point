// The drawings of src/ui/modellean.js: what is worked out from the data is right, wrong data is refused with a clear message.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { allModels, checkModelData } from '../src/content/courses/validatemodels.js';
import { drawing } from '../src/ui/modelshapes.js';

const models = Object.assign({}, ...Object.values(await allModels(fs)));
const nodesOf = (id, lang = 'nl') => drawing(models[id], lang)[0];
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);
const wrong = (id, change, message) => {
  const m = models[id];
  const errs = [];
  checkModelData({ ...m, draw: { ...m.draw, ...change(m.draw) } }, 'card', errs);
  assert.match(errs.join(), message, id);
};
const has = (nodes, ...want) => { const t = texts(nodes); for (const w of want) assert.ok(t.includes(w), `${w} is not in ${t.join(' | ')}`); };

test('the file is small and in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modellean.js', import.meta.url)).size <= 25 * 1024);
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/ui/modellean.js'"));
});

test('loop: a ring of five starts at the top and goes back to the first, four stay as they were', () => {
  const nodes = nodesOf('eng.flow.toc.steps');
  const c = ofClass(nodes, 'mc-node', 'circle');
  assert.equal(c.length, 5);
  assert.equal(ofClass(nodes, 'mc-arc').length, 5);
  assert.equal(c[0].attrs.cx, 150);
  assert.ok(c.every((n) => n.attrs.cy >= c[0].attrs.cy) && c[1].attrs.cx > 150 && c[4].attrs.cx < 150, 'clockwise from the top');
  assert.deepEqual(texts(nodes).filter((t) => /^\d$/.test(t)), ['1', '2', '3', '4', '5']);
  assert.ok(!texts(nodesOf('eng.improve.pdca.cycle')).some((t) => /^\d$/.test(t)));
  wrong('eng.flow.toc.steps', (d) => ({ steps: [...d.steps, d.steps[0]] }), /steps: exactly 4 or 5/);
});

test('clocks: the ticks of both clocks stand on one scale', () => {
  const nodes = nodesOf('eng.flow.takt.lead');
  const at = (cls) => ofClass(nodes, cls, 'circle').map((n) => n.attrs.cx);
  const [a, b] = [at('mc-head'), at('mc-head-on')];
  const [x, y] = models['eng.flow.takt.lead'].draw.clocks.map((c) => c.every);
  assert.ok(Math.abs((a[1] - a[0]) / (b[1] - b[0]) - x / y) < 0.01);
  wrong('eng.flow.takt.lead', (d) => ({ clocks: [{ ...d.clocks[0], every: 0 }, d.clocks[1]] }), /above 0/);
});

test('piles: every block and the takt line are on one scale, and only what is above takt is coloured', () => {
  const m = models['eng.flow.balance.yamazumi'].draw;
  const nodes = nodesOf('eng.flow.balance.yamazumi');
  const base = ofClass(nodes, 'mc-axis')[0].attrs.y1;
  const takt = ofClass(nodes, 'mc-stop')[0].attrs.y1;
  const k = (base - takt) / m.takt;
  const blocks = ofClass(nodes, 'mc-node', 'rect');
  assert.equal(blocks.length, m.piles.flat().length);
  m.piles.flat().forEach((t, i) => assert.ok(Math.abs(blocks[i].attrs.height + 2 - t * k) < 0.2));
  const over = m.piles.flatMap((p) => p.reduce((a, b) => a + b, 0)).filter((s) => s > m.takt);
  const on = ofClass(nodes, 'mc-node-on', 'rect');
  assert.equal(on.length, over.length);
  assert.ok(Math.abs(on[0].attrs.height + 1 - (over[0] - m.takt) * k) < 0.2);
  wrong('eng.flow.balance.yamazumi', () => ({ takt: 100 }), /above takt/);
  wrong('eng.flow.balance.yamazumi', (d) => ({ piles: [[20, -5], ...d.piles.slice(1)] }), /above 0/);
});

test('rope: the stock stands before the bottleneck, the rope ends at the first step', () => {
  const nodes = nodesOf('eng.flow.toc.subordinate');
  const [neck] = ofClass(nodes, 'mc-node-on', 'rect');
  const [first] = ofClass(nodes, 'mc-node', 'rect');
  const stock = ofClass(nodes, 'mc-ext-solid', 'rect');
  assert.equal(stock.length, 3);
  assert.ok(stock.every((s) => s.attrs.x + s.attrs.width < neck.attrs.x && s.attrs.x > first.attrs.x));
  const [end] = ofClass(nodes, 'mc-head-on', 'polygon')[0].attrs.points.split(' ')[0].split(',').map(Number);
  assert.ok(end > first.attrs.x && end < first.attrs.x + first.attrs.width);
});

test('costs: the point is the lowest of the sum, and it stands where the two lines cross', () => {
  const { fall, rise } = models['eng.flow.batch.eoq'].draw;
  const [dot] = ofClass(nodesOf('eng.flow.batch.eoq'), 'mc-dot-on');
  const best = ((dot.attrs.cx - 10) / 282) * 100;
  const total = (v) => fall / v + rise * v;
  for (let v = 5; v <= 100; v += 1) assert.ok(total(v) >= total(best) - 0.01, String(v));
  assert.ok(Math.abs(fall / best - rise * best) < 0.2);
  const ys = ofClass(nodesOf('eng.flow.batch.eoq'), 'mc-curve')[0].attrs.d.match(/[\d.]+ [\d.]+/g).map((p) => Number(p.split(' ')[1]));
  assert.ok(Math.abs(Math.max(...ys) - dot.attrs.cy) < 0.5, 'the drawn line has its lowest point there too');
  wrong('eng.flow.batch.eoq', () => ({ rise: 0 }), /above 0/);
  wrong('eng.flow.batch.eoq', () => ({ rise: 90 }), /at the edge/);
});

test('wheel: a dark wedge after every slice, and the round is full', () => {
  const m = models['eng.flow.wheel.wheel'].draw;
  const nodes = nodesOf('eng.flow.wheel.wheel');
  assert.equal(ofClass(nodes, 'mc-stripe', 'path').length, m.slices.length);
  assert.equal(ofClass(nodes, 'mc-ext', 'path').length, m.slices.filter((s) => s.slow).length);
  wrong('eng.flow.wheel.wheel', (d) => ({ slices: d.slices.slice(1) }), /together are 100/);
});

test('fromto: the shortest round is worked out, long times stand out', () => {
  const m = models['eng.flow.wheel.matrix'].draw;
  const nodes = nodesOf('eng.flow.wheel.matrix');
  const c = m.minutes;
  const [a, b] = [c[0][1] + c[1][2] + c[2][0], c[0][2] + c[2][1] + c[1][0]];
  assert.ok(texts(nodes).some((t) => t.endsWith(`: ${Math.min(a, b)} min`)));
  assert.equal(ofClass(nodes, 'mc-cell-on', 'rect').length, c.flat().filter((v) => v >= m.long).length);
  wrong('eng.flow.wheel.matrix', (d) => ({ minutes: [[5, 5, 5], ...d.minutes.slice(1)] }), /null from a name to itself/);
});

test('network: an arrow per "must come before", never back or to a task that is not there', () => {
  const m = models['eng.flow.precedence.diagram'].draw;
  const nodes = nodesOf('eng.flow.precedence.diagram');
  assert.equal(ofClass(nodes, 'mc-head', 'polygon').length, m.tasks.flatMap((t) => t.after || []).length + 1, 'and one in the legend');
  wrong('eng.flow.precedence.diagram', (d) => ({ tasks: [{ ...d.tasks[0], after: [6] }, ...d.tasks.slice(1)] }), /left to right/);
  wrong('eng.flow.precedence.diagram', (d) => ({ tasks: [...d.tasks.slice(0, 5), { ...d.tasks[5], after: [9] }] }), /left to right/);
});

test('scenes, sheet, table: an unknown sketch or a missing row is refused', () => {
  assert.equal(models['eng.improve.system.rules'].draw.panels.length, 4);
  wrong('eng.improve.system.rules', (d) => ({ panels: [{ ...d.panels[0], scene: 'boat' }, ...d.panels.slice(1)] }), /no scene boat/);
  const sheet = models['eng.improve.a3.sheet'].draw;
  assert.deepEqual(sheet.halves.map((h) => h.boxes.length), [4, 3]);
  has(nodesOf('eng.improve.a3.sheet'), '1 achtergrond', '4 analyse', '5 tegenmaatregelen', '7 opvolging');
  wrong('eng.improve.a3.sheet', (d) => ({ halves: [{ ...d.halves[0], boxes: d.halves[0].boxes.slice(1) }, d.halves[1]] }), /together 100/);
  wrong('eng.improve.isisnot.distinction', (d) => ({ rows: d.rows.slice(1) }), /four rows/);
});

test('timeline: five numbered days, preparation before them and the list after them', () => {
  const m = models['eng.improve.kaizen.shape'].draw;
  has(nodesOf('eng.improve.kaizen.shape'), '1', '2', '3', '4', '5');
  assert.deepEqual([m.bars[0].from, m.bars[0].to, m.bars[m.bars.length - 1].from], [0, 1, 6]);
  assert.ok(m.bars.every((b, i) => !i || b.from === m.bars[i - 1].to), 'each starts where the one before ends');
  wrong('eng.improve.kaizen.shape', (d) => ({ bars: [{ ...d.bars[0], to: 12 }] }), /inside them/);
});

test('ladder: containment runs from D3 to D6 and is drawn as something temporary', () => {
  const m = models['eng.improve.8d.steps'].draw;
  assert.deepEqual([m.steps[m.aside.from].mark, m.steps[m.aside.to].mark], ['D3', 'D6']);
  assert.equal(ofClass(nodesOf('eng.improve.8d.steps'), 'mc-ext', 'rect').length, 2);
  wrong('eng.improve.8d.steps', (d) => ({ aside: { ...d.aside, to: 9 } }), /ends at one of them/);
});

test('sieve: five times why, below the place where the problem starts', () => {
  const nodes = nodesOf('eng.improve.breakdown.gap');
  assert.equal(ofClass(nodes, 'mc-arc', 'path').length, 5);
  wrong('eng.improve.breakdown.gap', (d) => ({ steps: d.steps.slice(1) }), /two steps/);
});
