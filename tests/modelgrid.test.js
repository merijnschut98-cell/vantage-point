// The drawings of eng.power, eng.gridbasics and eng.gridops (src/ui/modelgrid.js): each says what is true, numbers are
// worked out, wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import { triangleSides, fit, motorTorque, fanTorque, waveAt, feederVolt } from '../src/ui/modelgrid.js';
import power from '../src/content/courses/models/eng.power.js';
import basics from '../src/content/courses/models/eng.gridbasics.js';

const byShape = Object.fromEntries([...Object.values(power), ...Object.values(basics)].map((c) => [c.shape, c]));
const SHAPES = ['water', 'peaks', 'link', 'feeder', 'duration', 'hertz', 'powertri', 'baseline', 'dayload', 'torque', 'waves'];
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...byShape[shape].draw, ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);
const points = (d) => d.slice(1).split('L').map((p) => p.split(' ').map(Number));
const close = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} is not ${b}`);

test('every drawing: plain safe nodes, within the height, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const shape of SHAPES) for (const lang of ['nl', 'en']) {
    const [list, height] = draw(shape, {}, lang);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      if (n.tag === 'path') assert.match(css, new RegExp(`\\.${n.attrs.class}[^{]*\\{[^}]*fill: none`), `${shape}: ${n.attrs.class}`);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('power triangle: kVA squared is kW squared plus kvar squared, and the drawn sides are to scale', () => {
  const { kvar, kva } = triangleSides(80, 0.8);
  close(kvar, 60);
  close(kva, 100);
  close(kva ** 2, 80 ** 2 + kvar ** 2);
  const [x0, y0, x1, , , y2] = nodes('powertri').find((n) => n.tag === 'polygon').attrs.points.split(' ').flatMap((p) => p.split(',').map(Number));
  close((y0 - y2) / (x1 - x0), 60 / 80, 0.01);
  for (const t of ['80 kW', '60 kvar', '100 kVA']) assert.ok(texts('powertri').includes(t), t);
  refused('powertri', { pf: 1 }, /pf/);
  refused('powertri', { kw: -3 }, /pf/);
});

test('torque: nothing at the synchronous speed, the start and the top as given, the working point where the lines cross', () => {
  const m = byShape.torque.draw;
  close(motorTorque(m, 0), m.start);
  close(motorTorque(m, m.sync), 0);
  close(motorTorque(m, m.rated), 1);
  close(fanTorque(m, m.rated), 1);
  const speeds = Array.from({ length: 15001 }, (_, i) => i / 10);
  const max = Math.max(...speeds.map((n) => motorTorque(m, n)));
  close(max, m.top, 0.001);
  const nTop = speeds.find((n) => motorTorque(m, n) === max);
  assert.ok(nTop > m.sync * 0.8 && nTop < m.rated, `top at ${nTop}`);
  for (const n of speeds) {
    if (n < m.rated) assert.ok(motorTorque(m, n) > fanTorque(m, n), `the motor pulls harder than the fan below the working point, at ${n}`);
    if (n > m.rated) assert.ok(motorTorque(m, n) < fanTorque(m, n), `and less above it, at ${n}`);
  }
  refused('torque', { rated: 1500 }, /rated/);
  refused('torque', { start: 3 }, /top above start/);
});

test('waves: the sum is the sum of the three, at every point', () => {
  const parts = [{ times: 1, amp: 1 }, ...byShape.waves.draw.small];
  const lines = nodes('waves').filter((n) => n.tag === 'path').map((n) => points(n.attrs.d));
  assert.equal(lines.length, 4);
  lines[3].forEach(([, y], k) => close(y - 262, (lines[0][k][1] - 46) + (lines[1][k][1] - 100) + (lines[2][k][1] - 156), 0.3));
  // six pulses: two humps with a dip between them in each half
  assert.ok(waveAt(parts, 1 / 4) < waveAt(parts, 1 / 6) && waveAt(parts, 1 / 4) < waveAt(parts, 1 / 3));
  refused('waves', { small: [{ times: 5, amp: -0.3 }] }, /two waves/);
  refused('waves', { small: [{ times: 1.5, amp: 0.1 }, { times: 7, amp: 0.1 }] }, /two waves/);
});

test('load duration curve: whatever the order of the values, the line only goes down', () => {
  const mixed = [...byShape.duration.draw.values].reverse();
  const ys = points(ofClass(nodes('duration', { values: mixed }), 'mc-curve', 'path')[0].attrs.d).map((p) => p[1]);
  assert.equal(ys.length, mixed.length);
  for (let i = 1; i < ys.length; i++) assert.ok(ys[i] >= ys[i - 1], `point ${i}`);
  // the coloured part is exactly what lies above the limit
  const limit = ofClass(nodes('duration'), 'mc-run', 'line')[0].attrs.y1;
  const above = ofClass(nodes('duration'), 'mc-cell-on', 'polygon')[0].attrs.points.split(' ').map((p) => Number(p.split(',')[1]));
  assert.ok(above.every((y) => y <= limit + 0.1));
  refused('duration', { limit: 40 }, /crosses/);
  refused('duration', { values: [1, 2, 3] }, /12/);
});

test('ten small peaks: the sum is drawn from them and stays far below all tops at once', () => {
  const m = byShape.peaks.draw;
  const list = nodes('peaks');
  const small = ofClass(list, 'mc-wave', 'path').map((n) => points(n.attrs.d));
  const sum = points(ofClass(list, 'mc-curve', 'path')[0].attrs.d);
  assert.equal(small.length, 10);
  sum.forEach(([, y], k) => close(262 - y, small.reduce((n, p) => n + (262 - p[k][1]), 0), 0.6));
  assert.ok(texts('peaks').some((t) => t.includes('40 kW')));
  const top = 262 - Math.min(...sum.map((p) => p[1]));
  assert.ok(top * 40 / 200 < m.peak * 10 * 0.4);
  refused('peaks', { times: m.times.slice(1) }, /ten/);
  refused('peaks', { times: m.times.map(() => 19) }, /miss/);
});

test('feeder: inside the band, down in winter and up in summer, steepest at the substation', () => {
  close(feederVolt(234, 15, 0), 234);
  close(feederVolt(234, 15, 1), 249);
  assert.ok(feederVolt(234, 15, 0.5) - 234 > 249 - feederVolt(234, 15, 0.5));
  assert.ok(texts('feeder').some((t) => t.endsWith('249 V')) && texts('feeder').some((t) => t.endsWith('216 V')));
  refused('feeder', { rise: 25 }, /band/);
  refused('feeder', { drop: -1 }, /above zero/);
});

test('baseline: the months scatter as real ones do, and the saving is larger than that scatter', () => {
  const m = byShape.baseline.draw;
  const { slope, fixed } = fit(m.months);
  const off = m.months.map(([x, y]) => y - fixed - slope * x);
  const mean = m.months.reduce((s, p) => s + p[1], 0) / m.months.length;
  const r2 = 1 - off.reduce((s, d) => s + d * d, 0) / m.months.reduce((s, p) => s + (p[1] - mean) ** 2, 0);
  assert.equal(m.months.length, 12);
  assert.ok(r2 > 0.75 && r2 < 0.95, `R2 ${r2}`);
  assert.ok(fixed + slope * m.after[0] - m.after[1] > Math.max(...off.map(Math.abs)));
});

test('baseline: the line is the least squares line, and the month after lies below it', () => {
  close(fit([[0, 3], [1, 5], [2, 7]]).slope, 2);
  close(fit([[0, 3], [1, 5], [2, 7]]).fixed, 3);
  const m = byShape.baseline.draw;
  const { slope, fixed } = fit(m.months);
  assert.ok(m.after[1] < fixed + slope * m.after[0]);
  refused('baseline', { after: [800, 700] }, /below/);
  refused('baseline', { months: m.months.slice(0, 2) }, /at least 4/);
});

test('a day, the balances and the contract: what would draw something false is refused', () => {
  refused('dayload', { shift: [8, 18] }, /shift/); // the peak lies outside the production hours
  refused('dayload', { shift: [18, 6] }, /shift/);
  refused('dayload', { shift: [3, 18] }, /shift/); // an hour at the base load is not production
  refused('dayload', { hours: [1, 2] }, /24/);
  assert.ok(texts('dayload').some((t) => t.includes('400 kW')) && texts('dayload').some((t) => t.includes('1.000 kW')));
  refused('hertz', { states: byShape.hertz.draw.states.map((s) => ({ ...s, hz: 50.05 })) }, /below 50 Hz/);
  refused('hertz', { states: byShape.hertz.draw.states.slice(1) }, /three/);
  refused('link', { contract: 2500 }, /less than/);
});

test('what is left: false data for each drawing, and marks that stand where the numbers put them', () => {
  refused('peaks', { times: [16.1, ...byShape.peaks.draw.times.slice(1)] }, /inside the evening/);
  refused('baseline', { months: [[500, 700], [600, 640], [700, 600], [800, 500]], after: [800, 300] }, /rising line/);
  refused('baseline', { yMax: 600 }, /inside the axes/);
  refused('torque', { rated: 1355, start: 2 }, /upper half/);
  refused('waves', { names: byShape.waves.draw.names.slice(1) }, /names/);
  // the lane is as wide a part of the road as the contract is of the connection
  const link = nodes('link');
  const [road] = ofClass(link, 'mc-cell', 'rect');
  const [lane] = ofClass(link, 'mc-cell-on', 'rect');
  close(lane.attrs.width / road.attrs.width, 1200 / 2000);
  // a steep triangle stays within its height
  const ys = nodes('powertri', { pf: 0.6 }).find((n) => n.tag === 'polygon').attrs.points.split(' ').map((q) => Number(q.split(',')[1]));
  close(Math.max(...ys) - Math.min(...ys), 170, 0.2);
  // use on the left is heavier in the first balance: the left end is lower (a larger y)
  const beams = ofClass(nodes('hertz'), 'mc-spine', 'line').map((n) => Math.sign(n.attrs.y1 - n.attrs.y2));
  assert.deepEqual(beams, [1, 0, -1]);
  // the fan asks a quarter of the torque at half the speed
  close(fanTorque(byShape.torque.draw, 735), 0.25);
  // the dot of the day stands in the highest hour, the dot of the ten homes on the top of the sum
  const day = ofClass(nodes('dayload'), 'mc-dot-on', 'circle')[0];
  close(day.attrs.cx, 8 + (284 * 7.5) / 24, 0.1);
  const sum = points(ofClass(nodes('peaks'), 'mc-curve', 'path')[0].attrs.d);
  const top = sum.reduce((a, b) => (b[1] < a[1] ? b : a));
  const dot = ofClass(nodes('peaks'), 'mc-dot-on', 'circle')[0];
  close(dot.attrs.cx, top[0], 2);
  close(dot.attrs.cy, top[1], 0.2);
});
