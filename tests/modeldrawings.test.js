// The drawings of eng.drawings, eng.mechanics and eng.moulding (src/ui/modeldrawings.js): each says what is true,
// what follows from numbers is worked out, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import drawings from '../src/content/courses/models/eng.drawings.js';
import mechanics from '../src/content/courses/models/eng.mechanics.js';
import moulding from '../src/content/courses/models/eng.moulding.js';

const cards = [drawings, mechanics, moulding].flatMap((m) => Object.values(m));
const byShape = Object.fromEntries(cards.map((c) => [c.shape, c]));
const SHAPES = ['projection', 'frame', 'errorline', 'fits', 'causes', 'bumpstep', 'damage', 'namecut'];
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...byShape[shape].draw, ...change } }, lang);
const nodes = (shape, change, lang) => draw(shape, change, lang)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => nodes(shape, change, lang).map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);
const pts = (n) => n.attrs.points.split(' ').map((p) => p.split(',').map(Number));

test('every drawing: plain safe nodes, within the height, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const shape of SHAPES) for (const lang of ['nl', 'en']) {
    const [list, height] = draw(shape, {}, lang);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('projection: first angle puts the top view below the front view, third angle above, each with its own symbol', () => {
  const list = nodes('projection');
  const fronts = ofClass(list, 'mc-ghost', 'polygon').filter((p) => pts(p).length === 6);
  const tops = ofClass(list, 'mc-ghost', 'rect');
  assert.equal(fronts.length, 2);
  assert.equal(tops.length, 2);
  const fy = fronts.map((p) => Math.min(...pts(p).map(([, y]) => y)));
  assert.ok(tops[0].attrs.y > fy[0], 'Europe: top view below');
  assert.ok(tops[1].attrs.y < fy[1], 'US: top view above');
  // the top view stands straight under or over the front view
  fronts.forEach((p, i) => assert.equal(tops[i].attrs.x, Math.min(...pts(p).map(([x]) => x))));
  // the symbol: the same cone, narrow end on the left; circles right of it in first angle, left of it in third angle
  const cones = ofClass(list, 'mc-ghost', 'polygon').filter((p) => pts(p).length === 4);
  const circles = ofClass(list, 'mc-ghost', 'circle').filter((c) => c.attrs.r > 12);
  assert.equal(cones.length, 2);
  cones.forEach((c) => {
    const p = pts(c);
    const xs = p.map(([x]) => x);
    const high = (x) => { const ys = p.filter((q) => q[0] === x).map(([, y]) => y); return Math.max(...ys) - Math.min(...ys); };
    assert.ok(high(Math.min(...xs)) < high(Math.max(...xs)));
  });
  assert.ok(circles[0].attrs.cx > Math.max(...pts(cones[0]).map(([x]) => x)), 'first angle: circles right');
  assert.ok(circles[1].attrs.cx < Math.min(...pts(cones[1]).map(([x]) => x)), 'third angle: circles left');
  // cone and circles stand clear of each other
  assert.ok(circles[0].attrs.cx - circles[0].attrs.r - Math.max(...pts(cones[0]).map(([x]) => x)) >= 8);
  assert.ok(Math.min(...pts(cones[1]).map(([x]) => x)) - circles[1].attrs.cx - circles[1].attrs.r >= 8);
  const { ways } = byShape.projection.draw;
  refused('projection', { ways: [ways[0], ways[0]] }, /first and third/);
  refused('projection', { ways: ways.slice(1) }, /first and third/);
});

test('frame: symbol, value and the datums in their order; the datums are one to three different letters', () => {
  const t = texts('frame');
  assert.deepEqual(t.filter((x) => /^[ABC]$/.test(x)), ['A', 'B', 'C', 'A', 'B', 'C']);
  assert.ok(t.includes('0,2'));
  assert.ok(texts('frame', {}, 'en').includes('0.2'));
  refused('frame', { datums: ['A', 'A'] }, /datums/);
  refused('frame', { datums: [] }, /datums/);
  refused('frame', { value: 0 }, /value/);
  refused('frame', { names: byShape.frame.draw.names.slice(1) }, /names/);
});

test('error line: P is the gap now, I the area up to now, D the slope at now', () => {
  const list = nodes('errorline');
  const curve = ofClass(list, 'mc-run', 'path')[0].attrs.d.slice(1).split('L').map((p) => p.split(' ').map(Number));
  const [now, before] = [curve.at(-1), curve.at(-2)];
  const [p] = ofClass(list, 'mc-arc', 'line');
  assert.deepEqual([p.attrs.x1, p.attrs.x2], [now[0], now[0]]);
  assert.equal(Math.min(p.attrs.y1, p.attrs.y2), now[1]);
  const [zero] = ofClass(list, 'mc-axis', 'line');
  assert.equal(Math.max(p.attrs.y1, p.attrs.y2), zero.attrs.y1, 'from the setpoint to the line');
  const area = pts(ofClass(list, 'mc-band', 'polygon')[0]);
  assert.equal(Math.max(...area.map(([x]) => x)), now[0], 'the area stops at now');
  const [d] = ofClass(list, 'mc-hop', 'line');
  assert.deepEqual([d.attrs.x1, d.attrs.y1], now);
  const slope = (a, b) => (b[1] - a[1]) / (b[0] - a[0]);
  assert.ok(Math.abs(slope(now, [d.attrs.x2, d.attrs.y2]) - slope(before, now)) < 0.02);
  refused('errorline', { points: [[0, 50], [10, 60]] }, /points/);
  refused('errorline', { points: [[0, 90], [10, 80], [20, 60], [30, 40], [40, 20], [50, 0]] }, /gap left/);
});

test('fits: the ISO 286 zones for 20 mm; the clearance shaft lies under the hole, the press shaft above it', () => {
  const { hole, shafts } = byShape.fits.draw;
  assert.deepEqual([hole.code, hole.low, hole.high], ['H7', 0, 21]);
  assert.deepEqual(shafts.map((s) => [s.code, s.low, s.high]), [['g6', -20, -7], ['p6', 22, 35]]);
  const zones = ofClass(nodes('fits'), 'mc-node-on', 'rect'); // the fill light letters can be read on, also in the dark theme
  const holes = ofClass(nodes('fits'), 'mc-band', 'rect');
  const zero = ofClass(nodes('fits'), 'mc-axis', 'line')[0].attrs.y1;
  assert.equal(holes.length, 2);
  for (const h of holes) assert.equal(h.attrs.y + h.attrs.height, zero, 'the hole zone starts at zero');
  assert.ok(zones[0].attrs.y > zero, 'g6 below zero');
  assert.ok(zones[1].attrs.y + zones[1].attrs.height < holes[1].attrs.y, 'p6 above the hole zone');
  const t = texts('fits');
  for (const n of ['+21', '0', '−7', '−20', '+35', '+22']) assert.ok(t.includes(n), n);
  refused('fits', { shafts: [{ ...shafts[0], high: 1 }, shafts[1]] }, /clearance/);
  refused('fits', { shafts: [shafts[0], { ...shafts[1], low: 20 }] }, /press/);
  refused('fits', { shafts: shafts.slice(1) }, /clearance/);
  refused('fits', { hole: { ...hole, low: 2 } }, /hole/);
});

test('cause and effect: a cross where the data says, every row and column used', () => {
  const list = nodes('causes');
  const crosses = ofClass(list, 'mc-arc', 'path');
  const cells = ofClass(list, 'mc-cell', 'rect');
  const { marks, rows, cols } = byShape.causes.draw;
  assert.equal(cells.length, rows.length * cols.length);
  assert.equal(crosses.length, marks.length);
  marks.forEach(([r, c], i) => {
    const cell = cells[r * cols.length + c].attrs;
    const [x, y] = crosses[i].attrs.d.match(/-?[\d.]+/g).map(Number);
    assert.ok(x > cell.x && x < cell.x + cell.width && y > cell.y && y < cell.y + cell.height);
  });
  refused('causes', { rows: rows.slice(1), marks: [[0, 0], [1, 1], [1, 2]] }, /three each/);
  refused('causes', { marks: [[0, 3]] }, /mark/);
  refused('causes', { marks: [[0, 0], [1, 1], [2, 1]] }, /column/);
  refused('causes', { marks: [...marks, marks[0]] }, /twice/);
});

test('bump test: the PV waits the dead time and has made 63 percent one time constant later', () => {
  const m = byShape.bumpstep.draw;
  const list = nodes('bumpstep');
  const [out, pv] = ofClass(list, 'mc-curve', 'path').map((p) => p.attrs.d.slice(1).split('L').map((q) => q.split(' ').map(Number)));
  const step = out.find(([, y], i) => i && y !== out[i - 1][1])[0];
  const base = pv[0][1];
  const moves = pv.find(([, y]) => y < base - 0.05)[0];
  const [dot] = ofClass(list, 'mc-dot-on', 'circle');
  const perSecond = (dot.attrs.cx - step) / (m.dead + m.tau);
  assert.ok(Math.abs((moves - step) / perSecond - m.dead) <= 1.1);
  const final = base - (base - pv.at(-1)[1]) / (1 - Math.exp(-(m.duration - m.start - m.dead) / m.tau));
  assert.ok(Math.abs((base - dot.attrs.cy) / (base - final) - 0.632) < 0.005);
  const t = texts('bumpstep').join(' ');
  assert.match(t, /\+5%/);
  assert.match(t, /\+8%/);
  assert.match(t, /8 \/ 5 = 1,6/);
  refused('bumpstep', { gain: 0 }, /gain/);
  refused('bumpstep', { dead: 0 }, /dead/);
  refused('bumpstep', { duration: 40 }, /settle/);
});

test('damage: each layer is as high as its share, the shares add up and stay under the full line', () => {
  const m = byShape.damage.draw;
  const list = nodes('damage');
  const layers = list.filter((n) => n.tag === 'rect' && /mc-(bin|band)\b/.test(n.attrs.class));
  const [full] = ofClass(list, 'mc-hop', 'line');
  const bottom = layers[0].attrs.y + layers[0].attrs.height;
  const whole = bottom - full.attrs.y1;
  m.levels.forEach((l, i) => assert.ok(Math.abs(layers[i].attrs.height / whole - l.n / l.breaks) < 0.001));
  for (let i = 1; i < layers.length; i++) assert.equal(layers[i].attrs.y + layers[i].attrs.height, layers[i - 1].attrs.y);
  assert.equal(new Set(layers.map((l) => l.attrs.class)).size, 3, 'every kind of load its own colour');
  const sum = m.levels.reduce((a, l) => a + l.n / l.breaks, 0);
  assert.equal(Math.round(sum * 100) / 100, 0.6);
  assert.ok(texts('damage').some((t) => t.includes('D = 0,6')));
  refused('damage', { levels: m.levels.map((l) => ({ ...l, n: l.breaks })) }, /under 1/);
  refused('damage', { levels: m.levels.slice(1) }, /three kinds/);
  refused('damage', { levels: m.levels.map((l) => ({ ...l, n: l.breaks * 0.4 })) }, /together under 1/);
  refused('damage', { levels: [{ ...m.levels[0], n: 0 }, ...m.levels.slice(1)] }, /share/);
});

test('steel name: the pieces together are the name', () => {
  const m = byShape.namecut.draw;
  assert.equal(m.pieces.map((p) => p.text).join(''), 'S355J2+N');
  const t = texts('namecut').join(' ');
  assert.match(t, /355 MPa/);
  assert.match(t, /16 mm/);
  assert.match(t, /27 J/);
  assert.match(t, /−20 °C/);
  refused('namecut', { pieces: m.pieces.slice(1) }, /pieces/);
});
