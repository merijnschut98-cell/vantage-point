// The drawings of world.earth (modelearth.js, modelclimate.js): what a card draws to scale is on scale.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawing } from '../src/ui/modelshapes.js';
import models from '../src/content/courses/models/world.earth.js';

const of = (id, lang = 'nl') => ({ m: models[`world.earth.${id}`], nodes: drawing(models[`world.earth.${id}`], lang)[0] });
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);
const near = (a, b, by = 0.15) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`);

test('mercator: Africa is 14 times Greenland in area at true size, and one patch grows as 1 / cos(latitude)', () => {
  const { nodes } = of('projection.choose');
  const [greenland, africa] = ofClass(nodes, 'mc-cell-on', 'rect').slice(1).concat(ofClass(nodes, 'mc-cell', 'rect').slice(1));
  near((africa.attrs.width / greenland.attrs.width) ** 2, 14, 0.2);
  const sides = ofClass(nodes, 'mc-head', 'rect').map((r) => r.attrs.width);
  assert.equal(sides.length, 5);
  [0, 40, 52, 60, 72].forEach((d, i) => near(sides[i] / sides[0], 1 / Math.cos((d * Math.PI) / 180), 0.03));
  assert.deepEqual(texts(nodes).filter((t) => t.endsWith('×')), ['1×', '1,7×', '2,6×', '4×', '10×']);
});

test('passages: the bars are on one scale with the barrels', () => {
  const { m, nodes } = of('chokepoints.gulf');
  const bars = nodes.filter((n) => n.tag === 'rect' && n.attrs.height === 20);
  bars.forEach((b, i) => near(b.attrs.width / bars[4].attrs.width, m.draw.list[i].oil / 23.2, 0.005));
  assert.equal(bars.filter((b) => b.attrs.class === 'mc-cell-on').length, 2, 'the Bosporus and Hormuz');
});

test('onezone: the times of the highest sun follow from the longitude', () => {
  assert.deepEqual(texts(of('projection.time').nodes).filter((t) => /^\d\d\.\d\d$/.test(t)), ['12.00', '14.56', '12.00', '12.14', '12.00', '11.00']);
});

test('latitude: New York and Madrid on one line, Amsterdam above it', () => {
  const [ny, madrid, ams] = ofClass(of('globe.latitude').nodes, 'mc-dot-on', 'circle').map((c) => c.attrs.cy);
  assert.equal(ny, madrid);
  assert.ok(ams < ny);
  near((214 - ny) / 122, Math.sin((40 * Math.PI) / 180), 0.002);
});

test('tilt: at noon the sun stands 61 degrees high in June and 15 in December', () => {
  const [june, december] = ofClass(of('zones.seasons').nodes, 'mc-dot-on', 'circle');
  // the sun is level with the middle of both Earths, so the height is the angle of the dot's direction
  const height = (dot, cx) => 90 - (Math.acos(Math.abs(dot.attrs.cx - cx) / 40) * 180) / Math.PI;
  near(height(june, 54), 90 - 52 + 23.4, 0.5);
  near(height(december, 246), 90 - 52 - 23.4, 0.5);
});

test('searise: both ranges and the extreme stand on the ruler', () => {
  const { nodes } = of('delta.rise');
  const [low, high] = nodes.filter((n) => n.tag === 'rect' && n.attrs.width === 56);
  const cm = (y) => ((296 - y) * 250) / (296 - 56);
  [[low, 26, 73], [high, 59, 124]].forEach(([b, lo, hi]) => { near(cm(b.attrs.y + b.attrs.height), lo, 0.2); near(cm(b.attrs.y), hi, 0.2); });
  near(cm(ofClass(nodes, 'mc-ghost')[0].attrs.cy), 250, 0.2);
});

test('bath: the drain stream is half the tap stream, and wrong data is refused', () => {
  const [tap, drain] = ofClass(of('greenhouse.bath').nodes, 'mc-bin', 'rect');
  assert.equal(drain.attrs.width * 2, tap.attrs.width);
  const m = models['world.earth.greenhouse.bath'];
  assert.throws(() => drawing({ ...m, draw: { ...m.draw, drain: 3 } }, 'nl'));
});

test('the sun has a colour of its own, in both themes', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.equal(css.match(/^\s*--sun:/gm).length, 3);
  for (const id of ['zones.seasons', 'projection.time']) assert.ok(ofClass(of(id).nodes, 'mc-sun', 'circle').length, id);
});
