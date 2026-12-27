// The drawings of eng.gridplanning, eng.switchgear and eng.transformers (src/ui/modelstation.js): each follows from its
// data with the right physics, and data that would draw something false is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import { together, ageRate, faultAt, firstZero, zoneOf, DUVAL } from '../src/ui/modelstation.js';

const L = (nl, en = nl) => ({ nl, en });
const DATA = {
  coincidence: { end: 0.15, single: 6, marks: [1, 10, 100], most: 1000, y: L('factor'), x: L('huizen'), home: L('huis'), homes: L('huizen'), per: L('per huis'), floor: L('ondergrens') },
  stackline: {
    columns: [L('nu'), L('+3'), L('+6')],
    layers: [{ name: L('a'), values: [22, 22, 22] }, { name: L('b'), values: [0, 3, 4] }, { name: L('c'), values: [0, 1, 2] }, { name: L('d'), values: [0, 2, 5] }],
    limit: 30, limitName: L('grens'), unit: 'MVA', y: L('piek'),
  },
  cablechecks: { thermal: L('warmte'), voltage: L('spanning'), short: L('kortsluiting'), reserve: L('reserve'), station: L('station'), far: L('verste huis') },
  roads: { now: L('nu'), first: L('vergunning'), roads: [{ when: L('snel'), then: L('gauw') }, { when: L('verwacht'), then: L('later') }, { when: L('traag'), then: L('veel later') }], goal: L('station') },
  tripchain: { battery: L('batterij'), contact: L('contact'), coil: L('spoel'), breaker: L('schakelaar'), watch: L('bewaking'), small: L('kleine stroom'), trips: L('schakelt') },
  duval: { point: [30, 60, 10], ch4: L('methaan'), c2h4: L('ethyleen'), c2h2: L('acetyleen'), names: [['PD', L('vonkjes')], ['D1', L('boog')], ['D2', L('zware boog')], ['T1', L('warm')], ['T2', L('heet')], ['T3', L('zeer heet')], ['DT', L('mengsel')]] },
  losscurve: { iron: 540, copper: 4600, to: 60, x: L('belasting'), ironName: L('ijzer'), copperName: L('koper'), best: L('gelijk'), y: L('verlies') },
  ageing: { temps: [86, 92, 98, 104, 110, 116], x: L('heetste punt'), y: L('tempo'), ref: L('gewoon') },
  offsetwave: { tau: 45, steady: L('zonder'), shifted: L('met'), shift: L('verschuiving'), zero: L('nuldoorgang'), peak: L('piek'), x: L('tijd'), y: L('stroom') },
};
const SHAPES = Object.keys(DATA);
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...DATA[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);
const points = (d) => d.slice(1).replace(/Z$/, '').split('L').map((p) => p.split(' ').map(Number));
const corners = (n) => n.attrs.points.split(' ').map((p) => p.split(',').map(Number));
const close = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} is not ${b}`);
const inside = ([x, y], poly) => poly.reduce((hit, [ax, ay], i) => {
  const [bx, by] = poly[(i + 1) % poly.length];
  return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !hit : hit;
}, false);

test('every drawing: plain safe nodes, within the height and width, with a colour for every class', () => {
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

test('coincidence: the factor falls as the group grows and never goes under its end value', () => {
  close(together(0.15, 1), 1);
  let last = 1;
  for (let n = 2; n < 100000; n *= 1.3) {
    const g = together(0.15, n);
    assert.ok(g < last && g > 0.15, `at ${n}`);
    last = g;
  }
  close(together(0.15, 1e12), 0.15, 0.001);
  const curve = points(ofClass(nodes('coincidence'), 'mc-curve', 'path')[0].attrs.d);
  for (let i = 1; i < curve.length; i++) assert.ok(curve[i][1] >= curve[i - 1][1], `point ${i}`);
  const floor = ofClass(nodes('coincidence'), 'mc-dash', 'line')[0].attrs.y1;
  assert.ok(curve.every(([, y]) => y < floor), 'the curve stays above the floor');
  // the dots stand on the curve and carry the peak per home: 6, then about 2.5, then about 1.4 kVA
  const all = texts('coincidence').join(' | ');
  for (const v of ['6 kVA', '2,5 kVA', '1,4 kVA']) assert.ok(all.includes(v), v);
  refused('coincidence', { end: 1 }, /end/);
  refused('coincidence', { single: 0 }, /single/);
  refused('coincidence', { marks: [1, 10, 5000] }, /marks/);
});

test('layers: each column is as high as its layers together, and the line stands at the limit', () => {
  const list = nodes('stackline');
  const limit = ofClass(list, 'mc-stop', 'line')[0].attrs.y1;
  const bars = list.filter((n) => n.tag === 'rect' && n.attrs.class.includes('mc-layer'));
  const byColumn = [...new Set(bars.map((b) => b.attrs.x))].map((x) => bars.filter((b) => b.attrs.x === x));
  assert.equal(byColumn.length, 3);
  const base = Math.max(...bars.map((b) => b.attrs.y + b.attrs.height));
  const unit = (base - limit) / 30;
  byColumn.forEach((col, i) => {
    const total = DATA.stackline.layers.reduce((s, l) => s + l.values[i], 0);
    close(base - Math.min(...col.map((b) => b.attrs.y)), total * unit, 0.2);
    close(col.reduce((s, b) => s + b.attrs.height, 0), total * unit, 0.4);
  });
  // the third column, and only that one, goes through the line
  assert.deepEqual(byColumn.map((c) => Math.min(...c.map((b) => b.attrs.y)) < limit), [false, false, true]);
  refused('stackline', { limit: 40 }, /limit/);
  refused('stackline', { limit: 20 }, /first column/);
  refused('stackline', { layers: [{ name: L('a'), values: [1, 2] }] }, /value/);
  refused('stackline', { layers: DATA.stackline.layers.map((l) => ({ ...l, values: [-1, 40, 40] })) }, /value/);
});

test('one cable, four checks: thermal at the start of the cable, voltage and fuse at the end, reserve on another route', () => {
  const list = nodes('cablechecks');
  const marks = ofClass(list, 'mc-dot-on', 'circle');
  const numbers = (cx, cy) => list.find((n) => n.tag === 'text' && n.attrs.x === cx && Math.abs(n.attrs.y - cy) < 1).text;
  const at = {};
  for (const m of marks) if (m.attrs.cy < 180) (at[numbers(m.attrs.cx, m.attrs.cy)] ||= []).push(m.attrs);
  assert.ok(at['1'][0].cx < at['2'][0].cx, 'the current is largest at the start, the voltage lowest at the end');
  assert.equal(at['3'].length, 2); // strong current at the station, weak current at the far end
  assert.ok(at['4'][0].cy < at['1'][0].cy, 'the other route lies beside the cable');
  assert.equal(ofClass(list, 'mc-lost', 'path').length, 1);
});

test('no-regret: the first stretch is one, every road starts at its end and every road reaches the station', () => {
  const list = nodes('roads');
  const stem = points(ofClass(list, 'mc-curve', 'path')[0].attrs.d);
  const ways = ofClass(list, 'mc-arc', 'path').map((n) => points(n.attrs.d));
  assert.equal(ways.length, 3);
  for (const w of ways) {
    assert.deepEqual(w[0], stem[stem.length - 1]);
    assert.deepEqual(w[w.length - 1], ways[0][ways[0].length - 1]);
  }
  refused('roads', { roads: DATA.roads.roads.slice(1) }, /three/);
});

test('trip circuit: the small current runs through the watch and the coil, not through the open contact', () => {
  const list = nodes('tripchain');
  const flow = points(ofClass(list, 'mc-hop', 'path')[0].attrs.d);
  const coil = ofClass(list, 'mc-ext-solid', 'rect')[0].attrs;
  const watch = ofClass(list, 'mc-node-on', 'rect')[0].attrs;
  const through = (r) => flow.some(([x, y], i) => {
    if (!i) return false;
    const [px, py] = flow[i - 1];
    for (let k = 0; k <= 20; k++) {
      const [qx, qy] = [px + ((x - px) * k) / 20, py + ((y - py) * k) / 20];
      if (qx > r.x && qx < r.x + r.width && qy > r.y && qy < r.y + r.height) return true;
    }
    return false;
  });
  assert.ok(through(coil), 'coil');
  assert.ok(through(watch), 'watch');
  const [a, b] = ofClass(list, 'mc-run-dot', 'circle').map((n) => n.attrs);
  assert.ok(b.cx - a.cx > 12, 'the contact is open');
  assert.ok(!flow.some(([x, y], i) => i && y === a.cy && flow[i - 1][1] === a.cy && Math.min(x, flow[i - 1][0]) <= a.cx && Math.max(x, flow[i - 1][0]) >= b.cx));
});

test('Duval triangle 1: the zone borders as published, and the zones fill the triangle without a gap', () => {
  // [CH4, C2H4, C2H2] in percent
  for (const [p, zone] of [[[99, 0.5, 0.5], 'PD'], [[90, 8, 2], 'T1'], [[60, 38, 2], 'T2'], [[30, 68, 2], 'T3'], [[30, 60, 10], 'T3'], [[50, 10, 40], 'D1'], [[30, 30, 40], 'D2'], [[60, 30, 10], 'DT'], [[20, 55, 25], 'DT'], [[10, 45, 45], 'D2']]) assert.equal(zoneOf(...p), zone, p.join());
  const area = (poly) => Math.abs(poly.reduce((s, [, ax, ay], i) => { const [, bx, by] = poly[(i + 1) % poly.length]; return s + ax * by - bx * ay; }, 0)) / 2;
  close(Object.values(DUVAL).reduce((s, p) => s + area(p), 0), 5000, 0.001);
  for (let c4 = 1.3; c4 < 100; c4 += 3.7) for (let c2 = 0.6; c2 < 100 - c4; c2 += 3.3) {
    assert.equal(Object.values(DUVAL).filter((p) => inside([c4, c2], p.map(([x, y]) => [x, y]))).length, 1, `${c4} ${c2}`);
  }
});

test('Duval drawing: the point lies in the zone the data say, with methane at the top', () => {
  const list = nodes('duval');
  const dot = ofClass(list, 'mc-dot-on', 'circle')[0].attrs;
  const zones = list.filter((n) => n.tag === 'polygon' && n.attrs.class.includes('mc-duval'));
  assert.equal(zones.length, 7);
  const hit = zones.filter((n) => inside([dot.cx, dot.cy], corners(n)));
  assert.equal(hit.length, 1);
  assert.equal(corners(hit[0]).join(), corners(zones[Object.keys(DUVAL).indexOf('T3')]).join());
  const pd = corners(zones[Object.keys(DUVAL).indexOf('PD')]);
  assert.ok(Math.max(...pd.map((p) => p[1])) < dot.cy, 'PD is the tip at the top');
  refused('duval', { point: [30, 30, 30] }, /100/);
});

test('losses: iron flat, copper with the square of the load, equal where the efficiency is best', () => {
  const list = nodes('losscurve');
  const [iron, copper] = ['mc-run', 'mc-curve'].map((c) => points(ofClass(list, c, 'path')[0].attrs.d));
  assert.ok(iron.every((p) => p[1] === iron[0][1]));
  const zero = copper[0][1];
  const half = (copper.length - 1) / 2;
  close((zero - copper[copper.length - 1][1]) / (zero - copper[half][1]), 4, 0.05);
  const x0 = copper[0][0];
  const x1 = copper[copper.length - 1][0];
  const dot = ofClass(list, 'mc-dot-on', 'circle')[0].attrs;
  const load = ((dot.cx - x0) / (x1 - x0)) * 60;
  close(load, 100 * Math.sqrt(540 / 4600), 0.2);
  close(dot.cy, iron[0][1], 0.2);
  // loss for every kWh delivered is lowest there
  const per = (k) => (540 + 4600 * k * k) / k;
  const best = Math.sqrt(540 / 4600);
  assert.ok(per(best) < per(best - 0.02) && per(best) < per(best + 0.02));
  refused('losscurve', { to: 30 }, /axis/);
  refused('losscurve', { iron: 0 }, /above zero/);
});

test('ageing: 1 at 98 degrees, double for every 6 degrees, and the bars say so', () => {
  assert.equal(ageRate(98), 1);
  assert.equal(ageRate(110), 4);
  assert.equal(ageRate(86), 0.25);
  const bars = nodes('ageing').filter((n) => n.tag === 'rect' && /mc-(cell-on|node-on)/.test(n.attrs.class));
  assert.equal(bars.length, 6);
  for (let i = 1; i < 6; i++) close(bars[i].attrs.height / bars[i - 1].attrs.height, 2, 0.05);
  for (const v of ['0,25×', '1×', '8×']) assert.ok(texts('ageing').includes(v), v);
  assert.ok(texts('ageing', {}, 'en').includes('0.25×'));
  refused('ageing', { temps: [90, 100, 110, 120] }, /98/);
  refused('ageing', { temps: [92, 98, 108, 114] }, /6 degrees/);
});

test('shifted current: peak about 2.5 times the steady value, and its first zero comes later', () => {
  const steady = firstZero(0);
  close(steady, 10, 0.01);
  const late = firstZero(45);
  assert.ok(late > 16 && late < 19, `${late}`);
  const peak = Math.max(...Array.from({ length: 4000 }, (_, i) => faultAt(i / 100, 45)));
  close(peak, 2.55, 0.03);
  close(Math.max(...Array.from({ length: 4000 }, (_, i) => faultAt(i / 100, 0))), Math.SQRT2, 0.001);
  const list = nodes('offsetwave');
  const axes = ofClass(list, 'mc-axis', 'line').filter((n) => n.attrs.y1 === n.attrs.y2);
  const dots = [...ofClass(list, 'mc-run-dot', 'circle'), ...ofClass(list, 'mc-dot-on', 'circle')].map((n) => n.attrs);
  assert.equal(dots.filter((d) => d.cy < 260).length, 2); // and one in the line that says what a dot is
  dots.splice(0, dots.length, ...dots.filter((d) => d.cy < 260));
  for (const d of dots) assert.ok(axes.some((a) => a.attrs.y1 === d.cy), 'a zero lies on the axis');
  assert.ok(dots[1].cx > dots[0].cx);
  assert.ok(texts('offsetwave').some((t) => t.includes('2,5')));
  refused('offsetwave', { tau: 0 }, /tau/);
});
