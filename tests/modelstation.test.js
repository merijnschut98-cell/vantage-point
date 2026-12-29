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
  const arm = ofClass(list, 'mc-stop', 'line').find((n) => n.attrs.x1 === a.cx && n.attrs.y1 === a.cy).attrs;
  assert.ok(Math.hypot(arm.x2 - b.cx, arm.y2 - b.cy) > 12, 'its arm does not touch the other side');
  const wire = ofClass(list, 'mc-frame', 'path')[0].attrs.d;
  assert.ok(wire.includes(`H${a.cx}M${b.cx} `), 'and the wire stops on both sides of it');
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

test('wrong data: every check of every drawing refuses its own mistake', () => {
  const no = L('', '');
  const layer = (values, name = L('a')) => ({ name, values });
  const two = [layer([1, 9, 9]), layer([1, 9, 9])];
  const names = DATA.duval.names;
  const roads3 = DATA.roads.roads;
  const wrong = {
    coincidence: [
      [{ end: 0 }, /end/], [{ end: 0.5 }, /end/], [{ single: -1 }, /single/], [{ marks: [1, 10] }, /marks/], [{ marks: [2, 10, 100] }, /marks/],
      [{ marks: [1, 100, 10] }, /marks/], [{ marks: [1, 10, 201] }, /marks/],
    ],
    stackline: [
      [{ columns: ['a', 'b'], layers: [layer([1, 40]), layer([1, 40])] }, /columns/], [{ columns: [...'abcdef'], layers: [layer([1, 9, 9, 9, 9, 40]), layer([1, 1, 1, 1, 1, 1])] }, /columns/],
      [{ layers: [layer([1, 9, 40])] }, /layers/], [{ layers: [...two, ...two, layer([1, 1, 1])] }, /layers/],
      [{ layers: [layer([1, 9, 40], no), layer([1, 9, 9])] }, /layers/], [{ layers: [layer([1, 9, 40, 9]), layer([1, 9, 9])] }, /layers/], [{ layers: [layer([1, 9, 40]), layer([1, -1, 9])] }, /layers/],
      [{ limit: 33 }, /goes over/], [{ limit: 22 }, /first column/],
    ],
    cablechecks: ['thermal', 'voltage', 'short', 'reserve', 'station', 'far'].map((k) => [{ [k]: no }, /four checks/]),
    roads: [
      ...['now', 'first', 'goal'].map((k) => [{ [k]: no }, /now, the first/]), [{ roads: [...roads3, roads3[0]] }, /three/],
      [{ roads: [{ ...roads3[0], when: no }, ...roads3.slice(1)] }, /three/], [{ roads: [{ ...roads3[0], then: no }, ...roads3.slice(1)] }, /three/],
    ],
    tripchain: Object.keys(DATA.tripchain).map((k) => [{ [k]: no }, /battery/]),
    duval: [
      [{ point: [30, 60, 11] }, /100/], [{ point: [-10, 60, 50] }, /100/], [{ names: names.slice(1) }, /seven/], [{ names: [['X', L('x')], ...names.slice(1)] }, /seven/],
      [{ names: [names[1], ...names.slice(1)] }, /seven/], [{ names: [['PD', no], ...names.slice(1)] }, /seven/],
    ],
    losscurve: [[{ iron: 5000 }, /above the iron/], [{ iron: -1 }, /above zero/], [{ to: 101 }, /axis/], [{ to: 45 }, /axis/]],
    ageing: [[{ temps: [92, 98, 104] }, /four to six/], [{ temps: [86, 92, 98, 104, 110, 116, 122] }, /four to six/], [{ temps: [104, 110, 116, 122] }, /98/], [{ temps: [86, 92, 98, 105] }, /6 degrees/]],
    offsetwave: [[{ tau: 19 }, /tau/], [{ tau: 121 }, /tau/]],
  };
  assert.deepEqual(Object.keys(wrong).sort(), [...SHAPES].sort());
  for (const [shape, list] of Object.entries(wrong)) for (const [change, message] of list) assert.throws(() => draw(shape, change), message, `${shape} ${JSON.stringify(change)}`);
});

// Where a text stands, on the estimated width of modeldraw.js.
const box = (n) => {
  const w = n.text.length * (n.attrs.class.includes('mc-s') ? 13 : 14) * 0.54;
  const x = n.attrs.x - (n.attrs['text-anchor'] === 'end' ? w : n.attrs['text-anchor'] === 'middle' ? w / 2 : 0);
  return { left: x, right: x + w, top: n.attrs.y - 7, bottom: n.attrs.y + 7 };
};

test('coincidence: the dots stand on the curve at their own group size, and no label lies on the curve', () => {
  const change = { marks: [1, 20, 200] };
  const list = nodes('coincidence', change);
  const curve = points(ofClass(list, 'mc-curve', 'path')[0].attrs.d);
  const [x0, x1] = [curve[0][0], curve[curve.length - 1][0]];
  const [one, floor] = [curve[0][1], ofClass(list, 'mc-dash', 'line')[0].attrs.y1];
  const at = (n) => floor - (floor - one) / Math.sqrt(n); // 1 at one home, the floor at very many
  ofClass(list, 'mc-dot-on', 'circle').forEach((d, i) => {
    close(d.attrs.cx, x0 + ((x1 - x0) * Math.log10(change.marks[i])) / 3, 0.1);
    close(d.attrs.cy, at(change.marks[i]), 0.2);
  });
  for (const [x, y] of curve) close(y, at(10 ** ((3 * (x - x0)) / (x1 - x0))), 1);
  for (const b of list.filter((n) => n.text).map(box)) assert.ok(!curve.some(([x, y]) => x > b.left && x < b.right && y > b.top && y < b.bottom));
  const all = texts('coincidence', change);
  for (const t of ['1 huis', '20 huizen', '200 huizen', '6 kVA', '2 kVA per huis', '1,3 kVA per huis', 'ondergrens: 0,15', '0,5']) assert.ok(all.includes(t), t);
  assert.ok(texts('coincidence', change, 'en').includes('1.3 kVA per huis'));
});

test('layers: the first layer lies at the bottom, the legend names them from the top down with the same colours', () => {
  const list = nodes('stackline');
  const bars = ofClass(list, 'mc-layer', 'rect');
  const x = Math.max(...bars.map((b) => b.attrs.x));
  const colours = bars.filter((b) => b.attrs.x === x).sort((a, b) => a.attrs.y - b.attrs.y).map((b) => b.attrs.class.split(' ')[1]);
  const legend = list.filter((n) => n.tag === 'rect' && !n.attrs.class.includes('mc-layer'));
  assert.deepEqual(legend.map((n) => n.attrs.class), colours);
  assert.equal(new Set(colours).size, 4);
  legend.forEach((k, i) => assert.equal(list.find((n) => n.text && n.attrs.x === 34 && Math.abs(n.attrs.y - k.attrs.y - 8) < 1).text, 'dcba'[i]));
  assert.ok(texts('stackline').includes('grens: 30 MVA') && texts('stackline').includes('piek (MVA)'));
  assert.ok(texts('stackline', { columns: ['2027', '2030', '2033'] }).includes('2030'), 'a plain year is the same in both languages');
  const pair = nodes('stackline', { layers: DATA.stackline.layers.slice(0, 2).map((l) => ({ ...l, values: [10, 20, 20] })) });
  assert.deepEqual([...new Set(ofClass(pair, 'mc-layer', 'rect').map((b) => b.attrs.class.split(' ')[1]))], ['mc-cell-on', 'mc-ext-solid']);
});

test('Duval: the points Duval published in 2002 fall in the zones he gives them', () => {
  // IEEE Electrical Insulation Magazine 18 (3), tables I to III: CH4, C2H4, C2H2
  const cases = [[4637, 448, 0, 'T1'], [224, 67, 2, 'T2'], [34, 112, 0, 'T3'], [3600, 14, 0, 'PD'], [230, 170, 480, 'D1'], [5, 6, 29, 'D1'], [4000, 8500, 16000, 'D2'], [56, 55, 43, 'D2']]; // the last one: IJEE vol. 4 no. 5
  for (const [a, b, c, zone] of cases) assert.equal(zoneOf(...[a, b, c].map((v) => (100 * v) / (a + b + c))), zone, `${a} ${b} ${c}`);
  // both ways to tell the zone, the rule and the drawn corners, agree everywhere
  for (let c4 = 0.713; c4 < 100; c4 += 1.9) for (let c2 = 0.309; c2 < 100 - c4; c2 += 1.7) {
    assert.ok(inside([c4, c2], DUVAL[zoneOf(c4, c2, 100 - c4 - c2)].map(([x, y]) => [x, y])), `${c4} ${c2}`);
  }
});

test('Duval drawing: each gas is 100% at the corner with its name, and each zone name stands at its zone', () => {
  const list = nodes('duval');
  const zones = list.filter((n) => n.tag === 'polygon');
  const by = Object.fromEntries(Object.keys(DUVAL).map((k, i) => [k, corners(zones[i])]));
  const dotAt = (point) => { const d = ofClass(nodes('duval', { point }), 'mc-dot-on', 'circle')[0].attrs; return [d.cx, d.cy]; };
  const [top, right, left] = [dotAt([100, 0, 0]), dotAt([0, 100, 0]), dotAt([0, 0, 100])];
  const where = (t) => list.find((n) => n.text === t).attrs;
  assert.ok(top[1] < right[1] && right[1] === left[1] && left[0] < top[0] && top[0] < right[0]);
  assert.ok(Math.abs(where('100% methaan').x - top[0]) < 5 && where('100% methaan').y < top[1]);
  assert.ok(where('100% acetyleen').x < 20 && where('100% ethyleen').x > 280);
  const mid = dotAt([20, 30, 50]);
  [0, 1].forEach((i) => close(mid[i], 0.2 * top[i] + 0.3 * right[i] + 0.5 * left[i], 0.1));
  for (const z of ['D1', 'D2', 'DT', 'T3']) { const t = where(z); assert.ok(inside([t.x, t.y], by[z]), z); }
  const pointers = ofClass(list, 'mc-line', 'line').map((n) => [n.attrs.x1, n.attrs.y1]);
  ['PD', 'T1', 'T2'].forEach((z, i) => assert.ok(inside(pointers[i], by[z]), z));
  // the dot never covers the name of a zone on the live card
  const d = ofClass(nodes('duval', { point: [20, 30, 50] }), 'mc-dot-on', 'circle')[0].attrs;
  for (const z of ['D1', 'D2', 'DT', 'T3']) assert.ok(Math.hypot(where(z).x - d.cx, where(z).y - d.cy) > 20, z);
  // the legend: every code with its own name beside it
  for (const [code, name] of DATA.duval.names) assert.ok(list.some((n) => n.text === code && list.some((m) => m.text === name.nl && m.attrs.y === n.attrs.y && m.attrs.x - n.attrs.x === 28)), code);
});

test('losses, ageing and the shifted current: the words and lines say what the curves do', () => {
  assert.ok(texts('losscurve').includes('ijzer: 540 W') && texts('losscurve').includes('gelijk 34%'));
  const ages = nodes('ageing');
  const bars = ofClass(ages, 'mc-cell-on', 'rect').map((n) => n.attrs);
  const one = bars[2]; // 98 degrees
  close(ofClass(ages, 'mc-dash', 'line')[0].attrs.y1, one.y, 0.1);
  bars.forEach((b, i) => assert.ok(ages.some((n) => n.text === `${86 + 6 * i} °C` && Math.abs(n.attrs.x - b.x - b.width / 2) < 0.2)));

  const list = nodes('offsetwave');
  const [steady, shifted, shift] = [['mc-run'], ['mc-curve'], ['mc-dash']].map(([c]) => points(ofClass(list, c, 'path')[0].attrs.d));
  const axis = ofClass(list, 'mc-axis', 'line')[0].attrs.y1;
  const amp = axis - Math.min(...steady.map((p) => p[1]));
  close(shifted[0][1], axis, 0.1);
  close(axis - shift[0][1], amp, 0.3); // the DC part starts as high as the top of the steady wave
  shifted.forEach((p, i) => { const t = (40 * i) / 160; close(axis - p[1], axis - shift[i][1] - amp * Math.cos((Math.PI * t) / 10), 0.3); });
  close(axis - shift[160][1], amp * Math.exp(-40 / 45), 0.3);
  const cx = ofClass(list, 'mc-dot-on', 'circle')[0].attrs.cx;
  close((40 * (cx - shifted[0][0])) / (shifted[160][0] - shifted[0][0]), firstZero(45), 0.05);
  close(faultAt(firstZero(45), 45), 0, 1e-6);
  assert.ok(texts('offsetwave').includes('piek: 2,5×'));
});

test('trip circuit: the coil acts on the breaker, and the battery feeds the loop', () => {
  const list = nodes('tripchain');
  const flow = points(ofClass(list, 'mc-hop', 'path')[0].attrs.d);
  const plates = [...ofClass(list, 'mc-stop', 'line'), ...ofClass(list, 'mc-spine', 'line')].map((n) => n.attrs).filter((a) => a.y1 === a.y2 && a.x2 < 60);
  assert.equal(plates.length, 2);
  for (const p of plates) assert.ok(p.x1 < flow[0][0] && p.x2 > flow[0][0], 'the loop starts and ends at the battery');
  assert.deepEqual([flow[0][0], flow[flow.length - 1][0]], [30, 30]);
  const coil = ofClass(list, 'mc-ext-solid', 'rect')[0].attrs;
  const [tip] = corners(ofClass(list, 'mc-head-m', 'polygon')[0]);
  const arm = ofClass(list, 'mc-bone', 'line')[0].attrs;
  assert.ok(tip[0] > coil.x + coil.width && tip[0] < arm.x1 && tip[1] > arm.y1 && tip[1] < arm.y2, 'the arrow ends at the arm of the breaker');
});

test('the live cards: every figure on a back follows from its own drawing', async () => {
  const load = async (m) => (await import(`../src/content/courses/models/eng.${m}.js`)).default;
  const [plan, gear, trafo] = [await load('gridplanning'), await load('switchgear'), await load('transformers')];
  const back = (c) => [...c.parts.map((p) => p[1].nl), c.work.nl].join(' ');
  const says = (c, ...list) => list.forEach((t) => assert.ok(back(c).includes(t), `${c.name.nl}: ${t}`));

  const group = plan['eng.gridplanning.demand.group'];
  const last = group.draw.marks[2];
  says(group, `groep van ${last}`, `${(Math.round(together(group.draw.end, last) * group.draw.single * 10) / 10).toString().replace('.', ',')} kVA per woning`, `op ${group.draw.single} kVA`);
  const layers = plan['eng.gridplanning.forecast.layers'];
  says(layers, `${layers.draw.layers.reduce((s, l) => s + l.values[2], 0)} MVA`, `grens van ${layers.draw.limit}`, `${layers.draw.layers[0].values[2]} MVA; de rest`);
  const defer = plan['eng.gridplanning.deferral.cost'];
  assert.equal(4000 * 0.05, defer.draw.available);
  says(defer, '4 miljoen', '5% rente', '200.000 euro', `Hier is dat jaar ${defer.draw.hours.findIndex((h) => h > defer.draw.available) + 1}.`);
  assert.deepEqual(gear['eng.switchgear.safety.rules'].draw.steps.map((s) => s.label.nl), ['Vrijschakelen', 'Beveiligen', 'Meten', 'Aarden en kortsluiten', 'Afschermen']);
  assert.equal(16 * 2.5, 40);
  says(gear['eng.switchgear.interruption.dc'], '16 kA', '40 kA', '2,5');
  const loss = trafo['eng.transformers.losses.balance'];
  assert.equal(loss.parts[2][0].nl, `Gelijk bij ${Math.round(100 * Math.sqrt(loss.draw.iron / loss.draw.copper))}%`);
  const gas = trafo['eng.transformers.dga.duval'];
  assert.deepEqual([40, 60, 100].map((v) => (100 * v) / 200), gas.draw.point);
  says(gas, '40, 60 en 100 ppm', `valt in ${zoneOf(...gas.draw.point)}`, `${gas.draw.point[0]}% methaan, ${gas.draw.point[1]}% etheen en ${gas.draw.point[2]}% acetyleen`);
  // two waves: over the line only in the two middle columns, as the picture's description says
  const wave = trafo['eng.transformers.wave.waves'].draw;
  assert.deepEqual(wave.columns.map((_, i) => wave.layers[0].values[i] + wave.layers[1].values[i] > wave.limit), [false, true, true, false]);
});

test('no label lies on a house of the cable or on the border of a Duval zone', () => {
  for (const far of ['laatste woning', 'last home']) {
    const list = nodes('cablechecks', { far: L(far) });
    const homes = list.filter((n) => n.tag === 'rect' && n.attrs.width === 18).map((n) => n.attrs);
    assert.equal(homes.length, 3);
    for (const b of list.filter((n) => n.text).map(box)) for (const r of homes) assert.ok(b.left > r.x + r.width + 2 || b.right < r.x - 2 || b.top > r.y + r.height || b.bottom < r.y, far);
  }
  const list = nodes('duval');
  const zones = list.filter((n) => n.tag === 'polygon').map(corners);
  ['D1', 'D2', 'DT', 'T3'].forEach((z) => {
    const b = box(list.find((n) => n.text === z));
    const zone = zones[Object.keys(DUVAL).indexOf(z)];
    for (const x of [b.left, b.right]) for (const y of [b.top + 2, b.bottom - 2]) assert.ok(inside([x, y], zone), z);
  });
});
