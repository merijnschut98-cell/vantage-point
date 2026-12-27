// The drawings of eng.process (src/ui/modelprocess.js): each says what is true, numbers are worked out, wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import { composite, aim, streams } from '../src/ui/modelprocess.js';
import cards from '../src/content/courses/models/eng.process.js';

const byShape = Object.fromEntries(Object.values(cards).map((c) => [c.shape, c]));
const SHAPES = ['panpipe', 'zoomthree', 'cascade', 'squeeze', 'massbox', 'recycle', 'sankey', 'pinchcurves', 'cubes', 'capprofile'];
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...byShape[shape].draw, ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);
const d = (shape) => byShape[shape].draw;
const points = (n) => n.attrs.points.split(' ').map((p) => p.split(',').map(Number));

test('every drawing: plain safe nodes, within the height, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.deepEqual(Object.values(cards).map((c) => c.shape).sort(), [...SHAPES].sort());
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

test('squeeze and shift: the target stands three standard deviations under the limit, and the narrow hill is higher', () => {
  assert.equal(aim(16, 0.4), 14.8);
  assert.equal(aim(16, 0.2), 15.4);
  for (const v of ['14,8%', '15,4%', '16%']) assert.ok(texts('squeeze').some((t) => t.includes(v)), v);
  assert.ok(texts('squeeze', {}, 'en').some((t) => t.includes('14.8%')));
  const hills = ofClass(nodes('squeeze'), 'mc-curve').map((n) => n.attrs.d.slice(1).split('L').map((p) => p.split(' ').map(Number)));
  assert.equal(hills.length, 3);
  const shape = hills.map((h) => ({ wide: h.at(-1)[0] - h[0][0], mid: (h.at(-1)[0] + h[0][0]) / 2, right: h.at(-1)[0], high: h[0][1] - Math.min(...h.map((p) => p[1])) }));
  assert.ok(Math.abs(shape[0].wide - 2 * shape[1].wide) < 1 && shape[1].high > 1.9 * shape[0].high);
  assert.ok(Math.abs(shape[0].mid - shape[1].mid) < 1 && shape[2].mid > shape[1].mid + 5);
  const limit = nodes('squeeze').find((n) => n.tag === 'line' && n.attrs.class === 'mc-stop').attrs.x1;
  assert.ok(Math.abs(shape[0].right - limit) < 1 && Math.abs(shape[2].right - limit) < 1 && shape[1].right < limit - 5);
  refused('squeeze', { narrow: 0.4 }, /narrow/);
});

test('mass balance: what stays is worked out, and more out than in is refused', () => {
  assert.ok(texts('massbox').includes('1.000 = 850 + 150'));
  assert.ok(texts('massbox', {}, 'en').includes('1,000 = 850 + 150'));
  refused('massbox', { out: [{ ...d('massbox').out[0], kg: 1100 }] }, /more out/);
  refused('massbox', { in: d('massbox').in.slice(1) }, /two streams in/);
});

test('cascade: pipes are solid, every signal is dashed, the setpoint too', () => {
  const list = nodes('cascade');
  const starts = ofClass(list, 'mc-dash').map((n) => n.attrs.d || `M${n.attrs.x1} ${n.attrs.y1}`);
  assert.equal(starts.length, 4); // setpoint, to the valve, flow back, level back
  assert.ok(starts.some((s) => s.startsWith('M144 58')), 'the setpoint');
  assert.equal(ofClass(list, 'mc-arc').length, 2); // the pipe into the tank and the pipe out
  // no signal runs across a box: the flow comes back beside it
  const box = ofClass(list, 'mc-cell-on')[0].attrs;
  assert.ok(Number(starts.find((s) => / 219$/.test(s.split('V')[0])).match(/^M(\d+)/)[1]) < box.x);
});

test('three diagrams: the side branch on the P&ID is a pipe like the main one', () => {
  assert.ok(ofClass(nodes('zoomthree'), 'mc-arc', 'path').some((n) => /^M58 262V/.test(n.attrs.d)));
});

test('recycle: its number stands after the purge, where the loop carries that much', () => {
  const list = nodes('recycle');
  const at = (t) => list.find((n) => n.text === t).attrs.x;
  const purge = list.find((n) => n.tag === 'path' && /V246$/.test(n.attrs.d)).attrs.d.match(/^M(\d+)/)[1];
  assert.ok(at('200') < purge - 20 && at('terugvoer') < purge - 20);
});

test('recycle and purge: every meeting point closes', () => {
  const s = streams(1000, 200, 20);
  assert.equal(s.feed, s.fresh + s.back);
  assert.equal(s.feed, s.product + s.purge + s.back);
  assert.equal(s.fresh, s.product + s.purge);
  for (const v of ['1.000', '200', '20', '980', '1.200']) assert.ok(texts('recycle').some((t) => t.split(' ').includes(v)), v);
  refused('recycle', { purge: 0 }, /purge/);
  refused('recycle', { purge: 300 }, /purge/);
});

test('sankey: the widths are the numbers, and in equals out', () => {
  const total = (l) => l.reduce((a, x) => a + x.value, 0);
  assert.equal(total(d('sankey').in), total(d('sankey').out));
  const heads = (change) => nodes('sankey', change).filter((n) => n.tag === 'polygon');
  const widths = heads().map((n) => { const p = points(n); return p.at(-1)[1] - p[0][1]; });
  const values = [...d('sankey').in, ...d('sankey').out].map((x) => x.value);
  assert.equal(widths.length, values.length);
  widths.forEach((w, i) => assert.ok(Math.abs(w / values[i] - widths[0] / values[0]) < 0.02, `${w} ${values[i]}`));
  refused('sankey', { in: [d('sankey').in[0], { ...d('sankey').in[1], value: 99 }] }, /in and out/);
});

test('pinch: the composite curves come exactly ΔTmin apart at one spot, and the heat adds up', () => {
  const { hot, cold, dt } = d('pinchcurves');
  const c = composite(hot, cold, dt);
  const at = (curve, h) => {
    for (let i = 1; i < curve.length; i++) if (h <= curve[i][0] + 1e-9) return curve[i - 1][1] + ((h - curve[i - 1][0]) / (curve[i][0] - curve[i - 1][0])) * (curve[i][1] - curve[i - 1][1]);
    return NaN;
  };
  const lo = c.cold[0][0];
  const hi = c.hot.at(-1)[0];
  let gap = Infinity;
  for (let h = lo; h <= hi; h += 0.5) gap = Math.min(gap, at(c.hot, h) - at(c.cold, h));
  assert.ok(Math.abs(gap - dt) < 0.05, String(gap));
  assert.ok(Math.abs(c.pinch.hot - c.pinch.cold - dt) < 1e-9);
  const load = (l) => l.reduce((a, [from, to, cp]) => a + Math.abs(to - from) * cp, 0);
  assert.equal(c.reuse + c.cool, load(hot));
  assert.equal(c.reuse + c.heat, load(cold));
  // the textbook four-stream case: 20 to heat and 60 to cool at 10 K
  const k = composite(hot, cold, 10);
  assert.deepEqual([k.heat, k.cool, k.pinch.hot, k.pinch.cold], [20, 60, 90, 80]);
  refused('pinchcurves', { dt: 0 }, /dt/);
});

test('cubes: drawn to scale, and the numbers follow from edge and factor', () => {
  const fronts = nodes('cubes').filter((n) => n.tag === 'rect');
  assert.equal(fronts.length, 2);
  assert.ok(Math.abs(fronts[1].attrs.width / fronts[0].attrs.width - 4) < 0.02);
  assert.equal(texts('cubes').filter((t) => t === '4 m').length, 2); // under the cube and above its column
  for (const v of ['6 m²', '96 m²', '1 m³', '64 m³', '1,5 m²', '× 16', '× 64']) assert.ok(texts('cubes').includes(v), v);
  assert.ok(texts('cubes', {}, 'en').includes('1.5 m²'));
  refused('cubes', { factor: 1 }, /factor/);
});

test('capacity profile: the lowest step is marked, then the next one', () => {
  const list = nodes('capprofile');
  const bars = list.filter((n) => n.tag === 'rect' && /mc-(bank|cell-on|ext)/.test(n.attrs.class) && n.attrs.height === 22);
  const caps = d('capprofile').stages.map((s) => s.cap);
  assert.equal(bars.length, caps.length);
  assert.equal(bars.findIndex((b) => b.attrs.class === 'mc-cell-on'), caps.indexOf(Math.min(...caps)));
  assert.equal(bars.findIndex((b) => b.attrs.class === 'mc-ext'), caps.indexOf([...caps].sort((a, b) => a - b)[1]));
  bars.forEach((b, i) => assert.ok(Math.abs(b.attrs.width / caps[i] - bars[0].attrs.width / caps[0]) < 0.02));
  refused('capprofile', { demand: 30 }, /demand/);
});

test('the pictures with fixed places refuse another count', () => {
  refused('zoomthree', { steps: d('zoomthree').steps.slice(1) }, /three steps/);
  refused('panpipe', { temps: [20, 72] }, /temps/);
  refused('panpipe', { times: ['9:00'] }, /times/);
  refused('cascade', { loops: d('cascade').loops.slice(1) }, /two loops/);
});
