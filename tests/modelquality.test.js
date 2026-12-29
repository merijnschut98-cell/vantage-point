// The drawings of src/ui/modelquality.js: positions and numbers follow from the data, wrong data is refused with a clear message.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { allModels, checkModelData } from '../src/content/courses/validatemodels.js';
import { drawing } from '../src/ui/modelshapes.js';

const models = Object.assign({}, ...Object.values(await allModels(fs)));
const nodesOf = (id, lang = 'nl', change = {}) => drawing({ ...models[id], draw: { ...models[id].draw, ...change } }, lang)[0];
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);
const has = (nodes, ...want) => { const t = texts(nodes); for (const w of want) assert.ok(t.includes(w), `${w} is not in ${t.join(' | ')}`); };
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.2, `${msg || ''} ${a} is not ${b}`);
const wrong = (id, change, message) => {
  const errs = [];
  checkModelData({ ...models[id], draw: { ...models[id].draw, ...change } }, 'card', errs);
  assert.match(errs.join(), message, id);
};
const points = (d) => d.match(/-?[\d.]+ -?[\d.]+/g).map((p) => p.split(' ').map(Number));

test('the file is small and in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelquality.js', import.meta.url)).size <= 25 * 1024);
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/ui/modelquality.js'"));
});

test('bells: two equal bells, the second one 1.5 sigma on, between limits at six sigma', () => {
  const id = 'eng.quality.sigma.shift';
  const nodes = nodesOf(id);
  const top = (cls) => points(ofClass(nodes, cls, 'path')[0].attrs.d).reduce((a, b) => (b[1] < a[1] ? b : a));
  const [a, b] = [top('mc-curve'), top('mc-dash')];
  const [low, high] = ofClass(nodes, 'mc-stop').map((n) => n.attrs.x1);
  const sigma = (high - low) / 12;
  near(a[0], (low + high) / 2, 'the first bell stands in the middle');
  near((b[0] - a[0]) / sigma, 1.5);
  near(a[1], b[1], 'equally high');
  near((high - b[0]) / sigma, 4.5);
  has(nodes, '6σ', '1,5σ', '4,5σ');
  has(nodesOf(id, 'en'), '1.5σ', '4.5σ');
  has(nodesOf(id, 'nl', { limits: 5 }), '5σ', '3,5σ');
  wrong(id, { shift: 5 }, /shift/);
  wrong(id, { limits: 0 }, /limits/);
});

test('choice: two questions deep, every chart under its own condition', () => {
  const id = 'eng.quality.chartchoice.tree';
  const nodes = nodesOf(id);
  const charts = ofClass(nodes, 'mc-cell-on', 'rect');
  assert.equal(charts.length, 4);
  assert.equal(ofClass(nodes, 'mc-node', 'rect').length, 2);
  const at = (t) => nodes.find((n) => n.text === t).attrs;
  assert.ok(at('I-MR').x < 150 && at('X-bar/R').x < 150 && at('p-kaart').x > 150 && at('c- of u-kaart').x > 150);
  assert.ok(at('Losse').y < at('I-MR').y && at('I-MR').y < at('X-bar/R').y);
  wrong(id, { branches: [models[id].draw.branches[0]] }, /two branches/);
});

test('legs: five whys on each leg, from one defect to two different ends', () => {
  const id = 'eng.quality.eightd.whys';
  const nodes = nodesOf(id);
  const whys = nodes.filter((n) => n.text === 'Waarom?');
  assert.equal(whys.length, 10);
  assert.equal(new Set(whys.map((n) => n.attrs.x)).size, 2);
  assert.equal(ofClass(nodes, 'mc-node-on', 'rect').length, 2);
  wrong(id, { legs: [models[id].draw.legs[0]] }, /two legs/);
  wrong(id, { times: 9 }, /times/);
});

test('band: the limits are worked out from the nominal size, the zones follow', () => {
  const id = 'eng.quality.tolerance.nominal';
  const nodes = nodesOf(id);
  has(nodes, '7,8', '8,0', '8,2', '0,4 mm');
  has(nodesOf(id, 'en'), '7.8', '8.0', '8.2', '0.4 mm');
  const [field] = ofClass(nodes, 'mc-go', 'rect');
  const [low, high] = ofClass(nodes, 'mc-stop').map((n) => n.attrs.x1);
  near(field.attrs.x, low); near(field.attrs.x + field.attrs.width, high);
  near(ofClass(nodes, 'mc-dash', 'line')[0].attrs.x1, (low + high) / 2);
  const skew = nodesOf(id, 'nl', { plus: 0.3, minus: 0.1 });
  near(ofClass(skew, 'mc-dash', 'line')[0].attrs.x1, low + (high - low) / 4, 'an unequal tolerance puts the nominal off the middle');
  has(skew, '7,9', '8,3', '0,4 mm');
  wrong(id, { plus: 0, minus: 0 }, /plus and minus/);
  wrong(id, { digits: 0 }, /digits/);
});

test('corner: the sum and the slanted side are worked out, everything on one scale', () => {
  const id = 'eng.quality.stackup.rss';
  const nodes = nodesOf(id);
  has(nodes, '±0,7 mm', '±0,5 mm');
  const [a, b] = ofClass(nodes, 'mc-node', 'rect').map((n) => n.attrs.width);
  const [slant] = ofClass(nodes, 'mc-curve', 'line');
  const length = Math.hypot(slant.attrs.x2 - slant.attrs.x1, slant.attrs.y2 - slant.attrs.y1);
  near(length, Math.hypot(a, b));
  near(length / (a + b), 5 / 7);
  near(ofClass(nodes, 'mc-node-on', 'rect')[0].attrs.width, length, 'the bar below is as long as the slanted side');
  has(nodesOf(id, 'en', { sides: [0.1, 0.1], digits: 2 }), '±0.20 mm', '±0.14 mm');
  wrong(id, { sides: [0.3] }, /two sides/);
  wrong(id, { sides: [0.1, 0.9] }, /two sides/);
});

test('histos: every bar as high as its count, the bars touch, the shapes are what their names say', () => {
  const id = 'eng.quality.datatools.histogram';
  const { panels } = models[id].draw;
  const bars = ofClass(nodesOf(id), 'mc-bin', 'rect');
  const counts = panels.flatMap((p) => p.bars);
  assert.equal(bars.length, counts.length);
  const unit = Math.max(...bars.map((b) => b.attrs.height)) / Math.max(...counts);
  counts.forEach((n, i) => near(bars[i].attrs.height, n * unit));
  near(bars[1].attrs.x, bars[0].attrs.x + bars[0].attrs.width, 'touching');
  const tops = (b) => b.filter((n, i) => n > (b[i - 1] ?? 0) && n > (b[i + 1] ?? 0)).length;
  assert.deepEqual(panels.map((p) => tops(p.bars)), [1, 1, 2]);
  assert.deepEqual(panels[0].bars, [...panels[0].bars].reverse(), 'the bell is the same on both sides');
  const mean = (b) => b.reduce((s, n, i) => s + n * i, 0) / b.reduce((s, n) => s + n, 0);
  assert.ok(mean(panels[1].bars) > panels[1].bars.indexOf(Math.max(...panels[1].bars)) + 0.5, 'a tail to the right');
  wrong(id, { panels: panels.slice(0, 2) }, /three histograms/);
  wrong(id, { panels: [{ ...panels[0], bars: [1, -2, 3] }, ...panels.slice(1)] }, /counts/);
});

test('zones: green is the middle half of the tolerance, yellow a quarter on each side, red outside', () => {
  const id = 'eng.quality.spcpractice.precontrol';
  const nodes = nodesOf(id);
  const [low, high] = ofClass(nodes, 'mc-stop').map((n) => n.attrs.x1);
  const bar = (cls) => ofClass(nodes, cls, 'rect').filter((n) => n.attrs.height > 40);
  const [go] = bar('mc-go');
  near(go.attrs.width, (high - low) / 2);
  near(go.attrs.x + go.attrs.width / 2, (low + high) / 2);
  assert.equal(bar('mc-wait').length, 2);
  for (const n of bar('mc-wait')) near(n.attrs.width, (high - low) / 4);
  const [r1, r2] = bar('mc-halt');
  near(r1.attrs.x + r1.attrs.width, low); near(r2.attrs.x, high);
  assert.equal(texts(nodes).filter((t) => t === 'Geel').length, 2, 'the word stands in the zone, not only the colour');
  has(nodes, 'Stoppen'); // not "and adjust": with one yellow on each side adjusting does not help
  wrong(id, { stops: [] }, /signs/);
  wrong(id, { stops: [{ signs: ['blue'], label: { nl: 'x', en: 'x' } }] }, /signs/);
});
