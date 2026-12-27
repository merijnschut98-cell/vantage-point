// The drawings of eng.cost (src/ui/modelcost.js): every number follows from the card's data, on one scale, and wrong data
// is refused. The sums are worked out again here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import { costLines, todayOf, bridgeSteps } from '../src/ui/modelcost.js';
import cards from '../src/content/courses/models/eng.cost.js';

const L = (nl, en = nl) => ({ nl, en });
const byShape = Object.fromEntries(Object.values(cards).map((c) => [c.shape, c.draw]));
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...byShape[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const says = (shape, ...list) => { const all = nodes(shape).map((n) => n.text).filter(Boolean).join(' '); for (const s of list) assert.ok(all.includes(s), `${shape}: ${s} in ${all}`); };
const close = (a, b, d = 0.6) => assert.ok(Math.abs(a - b) < d, `${a} is not ${b}`);

test('every drawing: plain safe nodes, within the height, the same every time, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.equal(Object.keys(byShape).length, 12);
  for (const shape of Object.keys(byShape)) for (const lang of ['nl', 'en']) {
    const [list, height] = draw(shape, {}, lang);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    assert.deepEqual(draw(shape, {}, lang), [list, height]);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('costpile: setup over the batch, scrap on the direct cost, overhead on the total', () => {
  const m = byShape.costpile;
  const [big, little] = m.batches.map((b) => costLines(m, b).reduce((a, v) => a + v, 0));
  close(big, ((3 + 2.5 + 100 / 500) / 0.95) * 1.2, 1e-9);
  close(little, ((3 + 2.5 + 100 / 50) / 0.95) * 1.2, 1e-9);
  says('costpile', '€ 7,20', '€ 9,47', 'serie van 500', 'serie van 50', '€ 0,20', '€ 2,00');
  assert.equal((little - big).toFixed(2), '2.27'); // the back says so
  const bars = nodes('costpile').filter((n) => n.tag === 'rect' && n.attrs.height === 28);
  close(bars.slice(5).reduce((a, r) => a + r.attrs.width, 0), 270); // one scale, the dearest bar stops short of the edge
  close(bars.slice(0, 5).reduce((a, r) => a + r.attrs.width, 0), (270 * big) / little);
  assert.throws(() => draw('costpile', { batches: [50, 500] }), /large one first/);
});

test('drivers: pool divided by count, one of each a batch, shared over the parts', () => {
  says('drivers', '€ 60.000 : 1.500', '€ 40', '€ 90.000 : 3.000', '€ 30', '€ 40 + € 30 = € 70', '€ 70 : 10 = € 7,00', '€ 70 : 1.000 = € 0,07');
  assert.throws(() => draw('drivers', { pools: [] }), /two pools/);
});

test('doubling: each doubling keeps the same share of the time', () => {
  says('doubling', '125 min', '100 min', '80 min', '64 min', '100', '200', '400', '800', '× 80%');
  const bars = ofClass(nodes('doubling'), 'mc-cold', 'rect');
  bars.forEach((b, i) => close(b.attrs.height, (190 * 0.8 ** i), 0.2));
  assert.throws(() => draw('doubling', { rate: 100 }), /curve/);
});

test('breakeven: the lines cross at fixed cost divided by what a unit leaves', () => {
  says('breakeven', 'break-even: 7.500');
  const dot = ofClass(nodes('breakeven'), 'mc-dot-on', 'circle')[0];
  close(dot.attrs.cx, 16 + (274 * 7500) / 12000);
  close(dot.attrs.cy, 270 - (236 * 7500 * 20) / (20 * 12000));
  assert.equal((8500 - 7500) * (20 - 12), 8000); // the back says so
  assert.throws(() => draw('breakeven', { price: 12 }), /above the variable/);
  assert.throws(() => draw('breakeven', { fixed: 200000 }), /inside/);
});

test('twoways: cost plus adds the margin to the price, target costing takes it off the market price', () => {
  says('twoways', 'kosten € 44', 'marge € 11', 'prijs € 55', 'marktprijs € 50', 'marge € 10', 'kostprijs € 40', 'gat € 4');
  assert.throws(() => draw('twoways', { estimate: 38 }), /estimate/);
});

test('whale: added up from the best customer, the peak and the end as a share of the total', () => {
  says('whale', '193%', '100%', '€ 150k', 'A', 'H');
  const p = byShape.whale.profits;
  assert.equal(p.reduce((a, v) => a + v, 0), 150);
  assert.equal(p.filter((v) => v > 0).reduce((a, v) => a + v, 0), 290);
  assert.equal(ofClass(nodes('whale'), 'mc-dot-on', 'circle').length, p.length);
  assert.throws(() => draw('whale', { profits: [...p].reverse() }), /most to least/);
});

test('spiral: the same cost over fewer parts, bars on one scale', () => {
  says('deathspiral', '€ 10 per stuk', '€ 15 per stuk', '€ 30 per stuk');
  const bars = ofClass(nodes('deathspiral'), 'mc-cold', 'rect').map((r) => r.attrs.width);
  close(bars[0] * 3, bars[2]);
  close(bars[1] * 2, bars[2]);
  assert.throws(() => draw('deathspiral', { parts: [2000, 4000, 6000] }), /fewer/);
});

test('cashline: what is left after each year, zero after investment divided by saving', () => {
  says('cashline', '−40k', '−24k', '−8k', '+8k', '+24k', '+40k', '+56k', 'terug na', '2,5 jaar');
  const d = ofClass(nodes('cashline'), 'mc-dot-on', 'circle');
  assert.equal(d.length, 8);
  close(d[7].attrs.cx, 22 + (256 * 2.5) / 6);
  assert.throws(() => draw('cashline', { saving: 1000 }), /inside/);
});

test('discount: each year counted back, and the purchase taken off', () => {
  assert.deepEqual(todayOf(byShape.discount), [1, 2, 3].map((n) => Math.round(10000 / 1.08 ** n)));
  says('discount', '€ 9.259', '€ 8.573', '€ 7.938', '€ 25.770', '−€ 22.000', '€ 3.770');
  assert.throws(() => draw('discount', { invest: 30000 }), /more than the rate/);
});

test('qualitycost: two piles on one scale with their totals', () => {
  says('qualitycost', '€ 70.000', '€ 140.000');
  const blocks = nodes('qualitycost').filter((n) => n.tag === 'rect');
  const h = blocks.map((r) => r.attrs.height);
  close((h[2] + h[3]) / (h[0] + h[1]), 2, 0.02);
  assert.throws(() => draw('qualitycost', { piles: [] }), /two piles/);
});

test('boxscore: the capacity makes 100% in both weeks', () => {
  says('boxscore', 'week 1', 'week 12', '82%', '91%', '12', '8', '10%', '21%', '€ 46k');
  const blocks = structuredClone(byShape.boxscore.blocks);
  blocks[1].rows[0].values = [60, 60];
  assert.throws(() => draw('boxscore', { blocks }), /100%/);
});

test('costbridge: the steps add up to the new bill, the effect is use times parts times price of now', () => {
  const m = byShape.costbridge;
  const [old, volume, price, effect, now] = bridgeSteps(m.old, m.now);
  assert.equal(old + volume + price + effect, now);
  close(effect, (0.4 - 0.5) * 5000 * 12, 1e-6);
  says('costbridge', '€ 20.000', '+€ 5.000', '−€ 6.000', '€ 24.000', 'jouw effect: 0,10 l × 5.000 stuks × € 12');
  assert.throws(() => draw('costbridge', { now: m.old }), /less used/);
});

test('the file stays under the size limit', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelcost.js', import.meta.url)).size <= 25 * 1024);
});
