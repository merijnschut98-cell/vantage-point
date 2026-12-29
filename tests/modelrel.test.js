// The drawings of eng.reliability (src/ui/modelrel.js): each is worked out from its numbers, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import cards from '../src/content/courses/models/eng.reliability.js';

const L = (nl, en = nl) => ({ nl, en });
const GOOD = {
  loadfit: { load: { mean: 30, sd: 7 }, fresh: { mean: 75, sd: 7 }, worn: { mean: 52, sd: 10 }, fresher: L('nieuw'), later: L('na jaren'), loadName: L('belasting'), strength: L('sterkte'), overlap: L('hier faalt het'), x: L('kracht') },
  rbd: { a: 90, b: 90, series: L('in serie'), parallel: L('parallel'), block: L('machine'), both: L('samen') },
  riskmatrix: { x: L('kans'), y: L('gevolg'), from: 15, same: [[2, 5], [5, 2]], high: L('eerst aanpakken'), twin: L('even hoge score') },
  survival: { mtbf: 8, x: L('jaren'), y: L('nog niet uitgevallen'), name: L('MTBF') },
  econlife: { price: 64, first: 4, grow: 2, from: 3, to: 14, x: L('jaren in gebruik'), y: L('duizend euro per jaar'), own: L('bezit'), run: L('gebruik'), total: L('samen'), best: L('laagst') },
  margin: { can: 80, need: 60, low: 70, unit: L('dozen'), canName: L('wat de band kan'), needName: L('wat nodig is'), room: L('marge'), upkeep: L('onderhoud'), x: L('tijd') },
  taskask: { ask: [L('Merkt iemand het?'), L('Is er een taak die loont?'), L('Gevaar voor mensen?')], out: [L('test op vaste tijden'), L('doe die taak'), L('wijzig het ontwerp'), L('laat het lopen')], yes: L('ja'), no: L('nee') },
  downtime: { mtbf: 500, waits: [{ name: L('opmerken'), hours: 2 }, { name: L('monteur'), hours: 3 }, { name: L('vergunning'), hours: 2 }, { name: L('onderdeel'), hours: 8 }], repair: { name: L('repareren'), hours: 5 }, unit: L('uur'), inherent: L('alleen repareren'), whole: L('hele stop') },
  payoff: { before: 24, after: 6, cost: 11, unit: L('duizend euro per jaar'), now: L('risico nu'), then: L('risico daarna'), removed: L('weggenomen'), costName: L('kosten van de ingreep'), verdict: L('dus doen') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean);
const close = (a, b, d = 0.6) => assert.ok(Math.abs(a - b) < d, `${a} is not ${b}`);
const points = (p) => p.attrs.d.slice(1).split(/[LZ]/).filter(Boolean).map((s) => s.split(' ').map(Number));

test('every drawing: plain safe nodes, within the height, the same every time, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const shape of Object.keys(GOOD)) {
    const [list, height] = draw(shape);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    assert.deepEqual(draw(shape), [list, height]);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('load and strength: no overlap when new, an overlap once the strength has dropped', () => {
  const list = nodes('loadfit');
  assert.equal(ofClass(list, 'mc-halt').length, 1);
  // the shaded part lies under both bells of the lower panel, nowhere in the upper one
  const [hurt] = ofClass(list, 'mc-halt');
  assert.ok(Math.min(...points(hurt).map((p) => p[1])) > 150);
  assert.throws(() => draw('loadfit', { fresh: { mean: 45, sd: 7 } }), /new part/);
  assert.throws(() => draw('loadfit', { worn: { mean: 75, sd: 7 } }), /weaker/);
});

test('series and parallel: the two totals follow from the two availabilities', () => {
  assert.ok(texts('rbd').includes('samen 81%'));
  assert.ok(texts('rbd').includes('samen 99%'));
  assert.ok(texts('rbd', { a: 95, b: 95 }).includes('samen 90,3%'));
  assert.ok(texts('rbd', { a: 95, b: 95 }).includes('samen 99,8%'));
  assert.ok(texts('rbd', { a: 95, b: 95 }, 'en').includes('samen 90.3%'));
  assert.throws(() => draw('rbd', { a: 100 }), /between 0 and 100/);
});

test('risk matrix: 25 cells with chance times consequence, the high corner filled, two equal scores ringed', () => {
  const list = nodes('riskmatrix');
  const cells = list.filter((n) => n.tag === 'rect' && n.attrs.width === 46);
  assert.equal(cells.length, 25);
  assert.equal(ofClass(cells, 'mc-cell-on').length, 6); // 15, 15, 16, 20, 20, 25
  const t = texts('riskmatrix');
  assert.equal(t.filter((s) => s === '10').length, 2);
  assert.equal(t.filter((s) => s === '25').length, 1);
  assert.throws(() => draw('riskmatrix', { same: [[2, 5], [5, 3]] }), /same score/);
  assert.throws(() => draw('riskmatrix', { same: [[3, 5], [5, 3]] }), /below the border/);
});

test('falling line: e to the power of minus time over MTBF, 37 percent left at the MTBF', () => {
  const list = nodes('survival');
  const pts = points(ofClass(list, 'mc-curve')[0]);
  const [x0, y100] = pts[0];
  const [x3, y3] = pts.at(-1);
  const floor = ofClass(list, 'mc-axis', 'line')[0].attrs.y1;
  for (const [x, y] of pts) close((floor - y) / (floor - y100), Math.exp((-3 * (x - x0)) / (x3 - x0)), 0.01);
  close((floor - y3) / (floor - y100), Math.exp(-3), 0.01);
  for (const s of ['100%', '37%', '14%', '5%', '8', '16', '24']) assert.ok(texts('survival').includes(s), s);
  assert.throws(() => draw('survival', { mtbf: 0 }), /MTBF/);
});

test('economic life: owning falls, use rises, and the lowest sum is worked out', () => {
  const { price, first, grow, from, to } = GOOD.econlife;
  const total = (n) => price / n + first + (grow * (n - 1)) / 2;
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const best = years.reduce((a, b) => (total(b) < total(a) ? b : a));
  assert.equal(best, 8);
  assert.ok(texts('econlife').includes('laagst: jaar 8') || texts('econlife').join(' ').includes('laagst'));
  assert.ok(texts('econlife').includes('19'));
  const list = nodes('econlife');
  const curve = points(ofClass(list, 'mc-curve')[0]);
  const low = curve.reduce((a, b) => (b[1] > a[1] ? b : a));
  close(curve.indexOf(low), best - from, 0.1);
  const own = points(ofClass(list, 'mc-hop')[0]).map((p) => p[1]);
  const run = points(ofClass(list, 'mc-run')[0]).map((p) => p[1]);
  own.forEach((y, i) => assert.ok(!i || y > own[i - 1], 'owning falls')); // y grows downwards
  run.forEach((y, i) => assert.ok(!i || y < run[i - 1], 'use rises'));
  assert.throws(() => draw('econlife', { price: 4 }), /lowest/);
  assert.throws(() => draw('econlife', { grow: 0 }), /rise/);
});

test('margin: the machine stays above what is needed, the margin is the difference', () => {
  const list = nodes('margin');
  assert.ok(texts('margin').includes('marge: 20 dozen'));
  const need = ofClass(list, 'mc-dash', 'line')[0].attrs.y1;
  for (const [, y] of points(ofClass(list, 'mc-curve')[0])) assert.ok(y < need);
  // the name of the line stands just above it, beside the word at the upkeep
  const curve = points(ofClass(list, 'mc-curve')[0]);
  const top = Math.min(...curve.map((p) => p[1]));
  const at = (s) => list.find((n) => n.text === s).attrs;
  assert.ok(top - at('wat de band kan').y > 8 && top - at('wat de band kan').y < 20);
  assert.ok(at('onderhoud').x - 40 > at('wat de band kan').x + 15 * 7);
  // one arrowhead at every time upkeep lifts the line, and no second line over the curve
  const lifts = curve.filter((p, i) => i && p[0] === curve[i - 1][0]).map((p) => p[0]);
  assert.equal(lifts.length, 2);
  assert.deepEqual(ofClass(list, 'mc-head').map((n) => Number(n.attrs.points.split(',')[0])), lifts);
  assert.throws(() => draw('margin', { can: 50 }), /design/);
  assert.throws(() => draw('margin', { low: 55 }), /above/);
});

test('task questions: three questions, four ends, every exit labelled', () => {
  const t = texts('taskask');
  assert.equal(t.filter((s) => s === 'ja').length, 3);
  assert.equal(t.filter((s) => s === 'nee').length, 3);
  assert.throws(() => draw('taskask', { ask: GOOD.taskask.ask.slice(0, 2) }), /three/);
});

test('downtime: the pieces of one stop on one scale, and both availabilities follow', () => {
  const list = nodes('downtime');
  const bars = ofClass(list, 'mc-bar', 'rect');
  assert.equal(bars.length, 5);
  const unit = bars[0].attrs.height / 2;
  [2, 3, 2, 8, 5].forEach((h, i) => close(bars[i].attrs.height, h * unit));
  const t = texts('downtime');
  assert.ok(t.includes('99,0%'), '500 / 505');
  assert.ok(t.includes('96,2%'), '500 / 520');
  assert.throws(() => draw('downtime', { waits: [] }), /waiting/);
});

test('risk removed against cost: bars on one scale, the removed part is before minus after', () => {
  const list = nodes('payoff');
  const w = ofClass(list, 'mc-bar', 'rect').map((r) => r.attrs.width);
  const unit = w[0] / 24;
  [24, 6, 18, 11].forEach((v, i) => close(w[i], v * unit));
  assert.ok(texts('payoff').join(' ').includes('18'));
  assert.throws(() => draw('payoff', { cost: 20 }), /pay/);
  assert.throws(() => draw('payoff', { after: 30 }), /lower/);
});

test('the cards of the module: fourteen, each with a maker and a source or our own', () => {
  assert.equal(Object.keys(cards).length, 14);
  for (const [id, m] of Object.entries(cards)) assert.ok(m.own === true || (m.by && /^https:\/\//.test(m.source)), id);
});

test('the cards: the numbers on the back are the numbers of the drawing', () => {
  const of = (end) => Object.entries(cards).find(([id]) => id.endsWith(end))[1];
  const back = (m) => `${m.parts.map((p) => `${p[0].nl} ${p[1].nl}`).join(' ')} ${m.work.nl}`;
  const rbd = of('redundancy.parallel');
  for (const n of [`${rbd.draw.a}%`, '81%', '99%']) assert.ok(back(rbd).includes(n), n);
  assert.ok(back(of('mtbf.const')).includes('37'));
  const life = of('lcc.replace').draw;
  assert.ok(back(of('lcc.replace')).includes(`${life.price}.000`));
  assert.ok(back(of('lcc.replace')).includes('8 aanschaf + 11 gebruik = 19 duizend euro'));
  assert.deepEqual([life.price / 8, life.first + (life.grow * 7) / 2], [8, 11]);
  const run = of('riskbased.case').draw;
  assert.ok(back(of('riskbased.case')).length > 0 && run.before - run.after > run.cost);
});

test('the card of the three layers: the lowest line stays inside the ice, a longer one is refused', () => {
  const m = cards['eng.reliability.rca.levels'];
  const long = { ...m, draw: { ...m.draw, below: [...m.draw.below.slice(0, 2), { ...m.draw.below[2], note: L('geen tekening van de route') }] } };
  for (const lang of ['nl', 'en']) assert.ok(drawing(m, lang)[0].length);
  assert.throws(() => drawing(long, 'nl'), /ice/);
});

test('the lesson on life-cycle cost says what economic life is before its card shows it', async () => {
  for (const [lang, term] of [['nl', 'economische levensduur'], ['en', 'economic life']]) {
    const part = (await import(`../src/content/courses/eng/reliability.${lang}.js`)).default.lessons.find((l) => l.id === 'eng.reliability.lcc').parts.find((p) => p.model);
    assert.ok(part.teach[part.model.after].includes(term), lang);
  }
});

test('the drawing file stays small', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelrel.js', import.meta.url)).size <= 25 * 1024);
});
