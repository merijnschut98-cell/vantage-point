// The drawings of eng.moulding, eng.joining and eng.machining (src/ui/modelmoulding.js, modeljoining.js, modelmachining.js):
// plain safe nodes, within the height, numbers that follow from the data, wrong data refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import moulding from '../src/content/courses/models/eng.moulding.js';
import joining from '../src/content/courses/models/eng.joining.js';
import machining from '../src/content/courses/models/eng.machining.js';

const OURS = ['presspace', 'turntable', 'chains', 'shortshots', 'ribsink', 'stackbar', 'scales', 'certline', 'weldreach', 'xray', 'throats', 'boltdim', 'stressarea', 'clampscatter', 'tolzone', 'profile', 'repeats', 'tiltchip', 'hothard', 'datums321', 'bondload'];
const cards = Object.values({ ...moulding, ...joining, ...machining }).filter((c) => OURS.includes(c.shape));
const first = (shape) => cards.find((c) => c.shape === shape);
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...first(shape).draw, ...change } }, lang);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);

test('every drawing of the three modules is used by a card', () => {
  for (const shape of OURS) assert.ok(first(shape), shape);
});

test('every drawing: plain safe nodes, within the height, the same every time, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const card of cards) {
    for (const lang of ['nl', 'en']) {
      const [list, height] = drawing(card, lang);
      assert.ok(height <= MAX_HEIGHT, `${card.shape} ${height}`);
      assert.deepEqual(drawing(card, lang), [list, height]);
      for (const n of list) {
        assert.match(n.tag, /^(path|line|polygon|rect|circle|text)$/);
        assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), card.shape);
        assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, card.shape);
        if (n.tag === 'path') assert.match(css, new RegExp(`\\.${n.attrs.class}[^{]*\\{[^}]*fill: none`), `${card.shape}: an open path in ${n.attrs.class} would be filled black`);
        for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${card.shape} ${c}`);
      }
    }
  }
});

test('stress area: the circles are to scale by area', () => {
  const [list] = draw('stressarea');
  const r = list.filter((n) => n.tag === 'circle').map((c) => c.attrs.r);
  const small = Math.min(...r);
  assert.ok(Math.abs((small / Math.max(...r)) ** 2 - 58 / 78.5) < 0.02);
  refused('stressarea', { thread: 90 }, /smaller/);
});

test('throats: the bigger fillet has the square of the ratio as area', () => {
  const [list] = draw('throats');
  const [a, b] = list.filter((n) => n.tag === 'polygon').map((n) => {
    const [[x1, y1], [x2], [, y3]] = n.attrs.points.split(' ').map((p) => p.split(',').map(Number));
    return ((x2 - x1) * (y1 - y3)) / 2;
  });
  assert.ok(Math.abs(b / a - (5 / 4) ** 2) < 0.02);
  refused('throats', { big: 9 }, /throats/);
});

test('refusals: data that would draw something false', () => {
  refused('shortshots', { steps: [50, 40, 90, 95] }, /rising/);
  refused('ribsink', { thin: 0.8 }, /thin/);
  refused('stackbar', { limit: 20 }, /under the limit/);
  refused('scales', { rows: [{ label: { nl: 'a', en: 'a' }, min: 0, max: 10, zones: [{ from: 0, to: 20, label: { nl: 'b', en: 'b' } }] }] }, /inside/);
  refused('clampscatter', { rough: 1.2 }, /factors/);
  refused('chains', { cuts: 9 }, /cuts/);
  refused('certline', { confirms: 9 }, /confirms/);
  refused('profile', { fine: 1 }, /fine/);
  refused('repeats', { values: [0, 1] }, /at least 8/);
  refused('repeats', { values: [0, 1, 2, 9, 0, 1, 2, 1] }, /within 3/);
});

const polygons = (list) => list.filter((n) => n.tag === 'polygon' && n.attrs.class === 'mc-node').map((n) => n.attrs.points.split(' ').map((p) => p.split(',').map(Number)));

test('tilted part: the side that stood on the chip comes out thinner, by as much as the chip lifted it', () => {
  const [inFixture, out] = polygons(draw('tiltchip')[0]);
  const lift = inFixture[1][1] - inFixture[0][1]; // the chip end is this much higher than the other end
  const [bottomLeft, bottomRight, topRight, topLeft] = out;
  const [left, right] = [bottomLeft[1] - topLeft[1], bottomRight[1] - topRight[1]];
  assert.ok(lift > 0);
  assert.equal(right - left, lift, `${left} left, ${right} right`);
});

test('clamp scatter: the highest preload over the lowest is the tightening factor, measured from zero', () => {
  const list = draw('clampscatter')[0];
  const zero = list.find((n) => n.tag === 'line' && n.attrs.class === 'mc-axis').attrs.x1;
  const bars = list.filter((n) => n.tag === 'rect').map((n) => n.attrs);
  const { fine, rough } = first('clampscatter').draw;
  [fine, rough].forEach((factor, i) => assert.ok(Math.abs((bars[i].x + bars[i].width - zero) / (bars[i].x - zero) - factor) < 0.02, `${factor}`));
});

test('3-2-1: three points on the main face, two on the side, one on the end', () => {
  const [list] = draw('datums321');
  const faces = list.filter((n) => n.tag === 'rect' && n.attrs.class === 'mc-frame').map((n) => n.attrs);
  const dots = list.filter((n) => n.tag === 'circle').map((c) => c.attrs);
  const on = faces.map((f) => dots.filter((d) => d.cx > f.x && d.cx < f.x + f.width && d.cy > f.y && d.cy < f.y + f.height).length);
  assert.deepEqual(on, [3, 1, 2]);
});

test('bond load: in shear every point of the line carries, in peel the edge carries far more than the rest', () => {
  const loads = draw('bondload')[0].filter((n) => n.attrs.class === 'mc-stop').map((n) => n.attrs.y2 - n.attrs.y1);
  const [shear, peel] = [loads.slice(0, 7), loads.slice(7)];
  assert.ok(Math.min(...shear) > Math.max(...shear) / 2);
  assert.ok(peel[0] > 2 * peel[1] && peel[1] > peel[2]);
});
