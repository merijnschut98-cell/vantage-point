// The drawings of world.how (src/ui/modelworld.js): each says what is true, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';

const L = (nl, en = nl) => ({ nl, en });
const labels = (...names) => Object.fromEntries(names.map((n) => [n, L(n)]));
const GOOD = {
  triangle: { inside: L('Vuur', 'Fire'), sides: [L('brandstof'), L('zuurstof'), L('warmte')], under: [L('hout'), L('lucht'), L('genoeg')], note: L('haal er een weg') },
  fronts: labels('clear', 'high', 'cold', 'warm', 'coldFront', 'warmFront', 'showers', 'drizzle', 'move'),
  plume: { ...labels('y', 'from', 'to', 'narrow', 'wide', 'line', 'half', 'most'), days: [[48, 49, 50, 51, 52], [40, 46, 53, 57, 66], [20, 38, 52, 70, 90]] },
  circuit: labels('lungs', 'right', 'left', 'body', 'poor', 'rich', 'note'),
  dots: { total: 1000, groups: [{ on: 20, label: L('zonder'), count: L('20 van 1.000') }, { on: 10, label: L('met'), count: L('10 van 1.000') }], note: L('elke stip is een speler') },
  distances: { sats: [L('S1'), L('S2'), L('S3')], ...labels('distance', 'also', 'spot', 'fourth') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (list) => list.map((n) => n.text).filter(Boolean);
const points = (n) => n.attrs.points.split(' ').map((p) => p.split(',').map(Number));
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

test('every drawing: plain safe nodes, within the height, the same every time', () => {
  for (const shape of Object.keys(GOOD)) {
    const [list, height] = draw(shape);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    assert.deepEqual(draw(shape), [list, height]);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
    }
  }
});

test('every class of these drawings has a colour or type in the stylesheet', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const shape of Object.keys(GOOD)) for (const n of nodes(shape)) for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
});

test('triangle: three equal sides that do not touch, without an order', () => {
  const list = nodes('triangle');
  const sides = ofClass(list, 'mc-head', 'polygon').map(points);
  assert.equal(sides.length, 3);
  const long = sides.map((p) => dist(p[0], p[1]));
  long.forEach((l) => assert.ok(Math.abs(l - long[0]) < 0.5, long.join()));
  for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) assert.ok(Math.min(...sides[a].flatMap((p) => sides[b].map((q) => dist(p, q)))) > 3, 'a gap at the corner');
  assert.throws(() => draw('triangle', { sides: GOOD.triangle.sides.slice(1) }), /exactly three sides/);
  assert.throws(() => draw('triangle', { under: [L('a')] }), /under/);
});

test('fronts: the cold front is steep, the warm front shallow, the warm air lies over the cold', () => {
  const list = nodes('fronts');
  const [warmSide] = ofClass(list, 'mc-cold', 'polygon').map(points);
  const slope = Math.abs((warmSide[1][1] - warmSide[0][1]) / (warmSide[1][0] - warmSide[0][0]));
  assert.ok(slope < 1);
  const [, x0, x1, y1] = ofClass(list, 'mc-cold', 'path')[0].attrs.d.match(/H(\d+)C.* (\d+) (\d+)H2Z/).map(Number);
  assert.ok(Math.abs((230 - y1) / (x1 - x0)) > 2 * slope);
  assert.equal(ofClass(list, 'mc-run', 'path').length, 2, 'both fronts have a line, not only a colour');
  // the showers fall at the cold front, the drizzle ahead of the warm one
  const xs = (c) => ofClass(list, c, 'line').map((n) => n.attrs.x1);
  assert.ok(Math.max(...xs('mc-rain')) < warmSide[0][0] && Math.min(...xs('mc-drizzle')) > warmSide[0][0]);
  assert.equal(texts(list).filter((t) => t === 'cold').length, 2, 'cold air on both sides');
  assert.throws(() => draw('fronts', { drizzle: undefined }), /no label drizzle/);
});

test('plume: the dark band in the light one, the line in the dark one, and both widen', () => {
  const list = nodes('plume');
  assert.equal(ofClass(list, 'mc-band', 'polygon').length, 2, 'one in the drawing, one in the legend');
  assert.equal(ofClass(list, 'mc-band-in', 'polygon').length, 2);
  const flip = (d) => [d[1], d[0], ...d.slice(2)];
  const { days } = GOOD.plume;
  assert.throws(() => draw('plume', { days: [days[0], flip(days[1]), days[2]] }), /low to high/);
  assert.throws(() => draw('plume', { days: [...days].reverse() }), /widen/);
  assert.throws(() => draw('plume', { days: [days[0], [40, 46, 53, 57, 120]] }), /0 to 100/);
  assert.throws(() => draw('plume', { days: [days[0]] }), /two days/);
});

test('circuit: two rounds that meet in the heart only, told apart without colour', () => {
  const list = nodes('circuit');
  const [poor, rich] = ['mc-poor', 'mc-rich'].map((c) => ofClass(list, c, 'path').filter((n) => n.attrs.d.includes('C')));
  assert.equal(poor.length, 2);
  assert.equal(rich.length, 2);
  // as in a body facing you: oxygen-poor (the right half of the heart) on the left of the drawing
  const xs = (n) => n.attrs.d.match(/-?[\d.]+/g).map(Number).filter((_, i) => i % 2 === 0);
  poor.forEach((n) => assert.ok(Math.max(...xs(n)) < 150));
  rich.forEach((n) => assert.ok(Math.min(...xs(n)) > 150));
  const at = (t) => list.find((n) => n.text === t).attrs.x;
  assert.ok(at('right') < 150 && at('left') > 150);
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.mc-poor \{[^}]*stroke-dasharray/);
  assert.doesNotMatch(css.match(/\.mc-rich \{[^}]*/)[0], /dasharray/);
});

test('dots: exactly as many as the numbers say, in one path per colour', () => {
  const list = nodes('dots');
  const count = (c) => ofClass(list, c, 'path').map((n) => n.attrs.d.match(/h0/g).length);
  assert.deepEqual(count('mc-dots-on'), [20, 10]);
  assert.deepEqual(count('mc-dots'), [980, 990]);
  assert.ok(list.length < 20, String(list.length));
  assert.ok(ofClass(list, 'mc-dots', 'path')[0].attrs.d.length < 9000);
  const [a, b] = GOOD.dots.groups;
  assert.throws(() => draw('dots', { groups: [{ ...a, on: 30 }, b] }), /"20 van 1\.000" does not say 30/);
  assert.throws(() => draw('dots', { groups: [a] }), /two groups/);
  assert.throws(() => draw('dots', { groups: [{ ...a, on: 1001 }, b] }), /0 to 1000/);
  assert.throws(() => draw('dots', { total: 990.5 }), /rows of 20/);
});

test('distances: three circles meet at the phone, and only two of them at the other point', () => {
  const list = nodes('distances');
  const rings = ofClass(list, 'mc-range', 'circle').map((n) => [n.attrs.cx, n.attrs.cy, n.attrs.r]);
  const on = (p) => rings.map(([x, y, r]) => Math.abs(dist(p, [x, y]) - r) < 0.2);
  const [phone] = ofClass(list, 'mc-dot-on', 'circle').map((n) => [n.attrs.cx, n.attrs.cy]);
  const [other] = ofClass(list, 'mc-ghost', 'circle').map((n) => [n.attrs.cx, n.attrs.cy]);
  assert.deepEqual(on(phone), [true, true, true]);
  assert.deepEqual(on(other), [true, true, false]);
  assert.ok(rings.every(([x, y, r]) => x - r > 0 && x + r < 300 && y - r > 0));
  // no circle runs through the word for the distance, in the longer language too
  const word = nodes('distances').find((n) => n.text === 'distance');
  const [left, right] = [word.attrs.x, word.attrs.x + word.text.length * 13 * 0.54];
  for (const [x, y, r] of rings) for (let a = 0; a < 360; a += 1) {
    const [px, py] = [x + r * Math.cos((a * Math.PI) / 180), y + r * Math.sin((a * Math.PI) / 180)];
    assert.ok(!(px > left && px < right && Math.abs(py - word.attrs.y) < 7), `circle through "distance" at ${px.toFixed(0)} ${py.toFixed(0)}`);
  }
  assert.throws(() => draw('distances', { sats: [L('a'), L('b')] }), /exactly three/);
});

test('a label can never become markup', () => {
  const [t] = drawing({ shape: 'triangle', draw: { ...GOOD.triangle, inside: L('<b>') } }, 'nl')[0].filter((n) => n.text === '<b>');
  assert.equal(t.tag, 'text');
});
