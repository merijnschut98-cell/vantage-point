// The drawings of eng.fluids (src/ui/modelfluids.js): each is worked out from its numbers, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import { colebrook } from '../src/ui/modelfluids.js';

const L = (nl, en = nl) => ({ nl, en });
const GOOD = {
  regimes: { low: 2300, high: 4000, max: 6000, laminar: L('laminair'), turbulent: L('turbulent'), between: L('overgang'), axis: L('getal van Reynolds') },
  moody: { rough: [{ k: 0, label: L('glad') }, { k: 0.001, label: L('0,001') }, { k: 0.01, label: L('0,01') }], head: L('ruwheid ÷ diameter'), laminar: L('laminair'), x: L('getal van Reynolds'), y: L('wrijvingsfactor f'), spot: { re: 100000, k: 0.001 } },
  pipesizes: { power: 120, sizes: [{ name: 'DN80', bore: 80, pipe: 30 }, { name: 'DN100', bore: 100, pipe: 40 }, { name: 'DN125', bore: 125, pipe: 52 }, { name: 'DN150', bore: 150, pipe: 66 }], unit: L('duizend euro, 20 jaar'), pipe: L('aanschaf'), pump: L('pompstroom'), best: L('laagst') },
  duty: { shutoff: 50, a: 0.002, static: 10, k: 0.004, bep: 100, max: 140, pump: L('pompkarakteristiek'), system: L('leidingkarakteristiek'), staticName: L('statisch'), duty: L('werkpunt'), bepName: L('BEP'), x: L('debiet'), y: L('opvoerhoogte') },
  affinity: { speed: 80, speedName: L('toerental'), flow: L('debiet'), head: L('opvoerhoogte'), power: L('vermogen') },
  npsh: { surface: 10.7, height: 3, friction: 0.8, vapour: 7.4, required: 4, unit: L('m'), surfaceName: L('druk op het water'), heightName: L('hoogte boven de inlaat'), frictionName: L('wrijving'), vapourName: L('dampspanning'), have: L('NPSHa'), needName: L('NPSHr'), margin: L('marge') },
  wirewater: { stages: [{ name: L('frequentieregelaar'), eff: 97 }, { name: L('motor'), eff: 94 }, { name: L('pomp'), eff: 60 }], grid: L('uit het net'), loss: L('verlies') },
  threeways: { conduction: L('geleiding'), convection: L('convectie'), radiation: L('straling'), inside: L('stoom') },
  exchange: { hot: 80, cold: 20, ntu: 2, counter: L('tegenstroom'), parallel: L('meestroom'), hotName: L('warm'), coldName: L('koud'), x: L('lengte van de wisselaar') },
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
      assert.ok(!Object.keys(n.attrs).some((k) => ['style', 'href', 'fill', 'stroke'].includes(k) || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('flow regimes: fastest in the middle, a flatter profile when turbulent, limits in order', () => {
  const tips = ofClass(nodes('regimes'), 'mc-head', 'polygon').map((n) => Number(n.attrs.points.split(',')[0]));
  assert.equal(tips.length, 10);
  const [lam, turb] = [tips.slice(0, 5), tips.slice(5)];
  for (const p of [lam, turb]) assert.ok(p[2] > p[1] && p[1] > p[0] && p[2] > p[3] && p[3] > p[4]);
  assert.ok((turb[2] - turb[0]) < (lam[2] - lam[0]) / 2);
  assert.ok(texts('regimes').includes('2.300'));
  assert.ok(texts('regimes', {}, 'en').includes('4,000'));
  assert.throws(() => draw('regimes', { low: 5000 }), /limits/);
});

test('Moody chart: the laminar line is 64 / Re, the turbulent curves follow Colebrook', () => {
  close(colebrook(100000, 0.001), 0.0222, 0.0003);
  close(colebrook(100000, 0), 0.0180, 0.0003);
  close(colebrook(1e7, 0.01), 0.0379, 0.0005);
  const list = nodes('moody');
  const curves = ofClass(list, 'mc-arc', 'path');
  assert.equal(curves.length, 3);
  // a rougher wall lies higher (smaller y) everywhere
  for (let i = 1; i < 3; i++) points(curves[i]).forEach(([, y], j) => assert.ok(y < points(curves[i - 1])[j][1]));
  assert.ok(texts('moody').includes('f ≈ 0,022'));
  // every tick is ten times the one before it, and the heading stands just above the first of its numbers
  assert.equal(ofClass(list, 'mc-axis', 'line').filter((n) => n.attrs.x1 === n.attrs.x2 && n.attrs.y2 - n.attrs.y1 === 4).length, 5);
  const y = (t) => list.filter((n) => n.text === t).at(-1).attrs.y;
  assert.ok(y('0,01') - y('ruwheid ÷ diameter') > 14 && y('0,01') - y('ruwheid ÷ diameter') < 40);
  assert.throws(() => draw('moody', { spot: { re: 3000, k: 0.001 } }), /turbulent/);
  assert.throws(() => draw('moody', { rough: [...GOOD.moody.rough].reverse() }), /rising/);
});

test('pipe sizes: power falls with the fifth power of the bore, the lowest total is inside', () => {
  const t = texts('pipesizes');
  for (const v of ['150', '79', '65', '71']) assert.ok(t.includes(v), v);
  assert.equal(t.filter((s) => s === 'laagst').length, 1);
  const bars = ofClass(nodes('pipesizes'), 'mc-cell-on', 'rect').filter((n) => n.attrs.width > 20);
  close(bars[1].attrs.height / bars[0].attrs.height, (80 / 100) ** 5, 0.01);
  assert.throws(() => draw('pipesizes', { power: 5 }), /inside/);
});

test('duty point: where pump curve and system curve cross, left of the BEP here', () => {
  const list = nodes('duty');
  const [pump] = ofClass(list, 'mc-curve', 'path');
  const [system] = ofClass(list, 'mc-run', 'path');
  const dot = ofClass(list, 'mc-dot-on', 'circle')[0].attrs;
  // both lines pass through the dot
  for (const line of [pump, system]) {
    const p = points(line);
    const i = p.findIndex(([x]) => x >= dot.cx);
    const [[x1, y1], [x2, y2]] = [p[i - 1], p[i]];
    close(y1 + ((y2 - y1) * (dot.cx - x1)) / (x2 - x1), dot.cy, 0.8);
  }
  assert.ok(dot.cx < ofClass(list, 'mc-dash', 'line')[0].attrs.x1);
  // pump falls, system rises
  assert.ok(points(pump)[0][1] < points(pump).at(-1)[1]);
  assert.ok(points(system)[0][1] > points(system).at(-1)[1]);
  assert.throws(() => draw('duty', { static: 55 }), /shut-off/);
});

test('affinity: flow with the speed, head with its square, power with its cube', () => {
  const t = texts('affinity');
  for (const v of ['80%', '64%', '51%']) assert.ok(t.includes(v), v);
  assert.equal(t.filter((s) => s === '80%').length, 2);
  assert.ok(texts('affinity', { speed: 50 }).includes('13%'));
  assert.throws(() => draw('affinity', { speed: 120 }), /below full speed/);
});

test('NPSH: what the installation gives is worked out and must stay above what the pump asks', () => {
  assert.ok(texts('npsh').includes('5,5 m'));
  assert.ok(texts('npsh').includes('marge 1,5 m'));
  assert.ok(texts('npsh', {}, 'en').includes('5.5 m'));
  const list = nodes('npsh');
  const name = list.find((n) => n.text === 'NPSHr').attrs.y;
  for (const d of ofClass(list, 'mc-dash', 'line')) assert.ok(d.attrs.y1 > name + 8, 'the dashes start below the name');
  assert.throws(() => draw('npsh', { vapour: 9 }), /above what the pump asks/);
});

test('wire to water: each link passes on a share of what it got', () => {
  const t = texts('wirewater');
  for (const v of ['100', '97', '91', '55']) assert.ok(t.includes(v), v);
  const bars = ofClass(nodes('wirewater'), 'mc-cell-on', 'rect');
  close(bars.at(-1).attrs.width / bars[0].attrs.width, 0.97 * 0.94 * 0.6, 0.01);
  assert.throws(() => draw('wirewater', { stages: GOOD.wirewater.stages.map((s) => ({ ...s, eff: 101 })) }), /efficiency/);
});

test('three ways: each with its own sign and name', () => {
  const t = texts('threeways');
  for (const v of ['geleiding', 'convectie', 'straling', 'stoom']) assert.ok(t.includes(v), v);
  // conduction runs through the wall: it starts at the steam and ends at the outside, not in the middle of the steam
  const list = nodes('threeways');
  const [steam] = ofClass(list, 'mc-rich-fill', 'circle');
  const [heat] = ofClass(list, 'mc-rich', 'line');
  const from = Math.hypot(heat.attrs.x1 - steam.attrs.cx, heat.attrs.y1 - steam.attrs.cy);
  assert.ok(from >= steam.attrs.r && from < steam.attrs.r + 8, String(from));
  assert.throws(() => draw('threeways', { radiation: undefined }), /names/);
});

test('counterflow keeps a gap, parallel flow closes in; the cold side leaves hotter only in counterflow', () => {
  const t = texts('exchange');
  for (const v of ['80°', '40°', '60°', '20°', '51°', '49°']) assert.ok(t.includes(v), v);
  const list = nodes('exchange');
  const [hc, hp] = ofClass(list, 'mc-rich', 'path').map(points);
  const [cc, cp] = ofClass(list, 'mc-curve', 'path').map(points);
  close(cc[0][1] - hc[0][1], cc.at(-1)[1] - hc.at(-1)[1]);
  assert.ok(cp.at(-1)[1] - hp.at(-1)[1] < 3);
  assert.ok(cp[0][1] - hp[0][1] > 40);
  assert.ok(t.includes('lengte van de wisselaar'));
  assert.throws(() => draw('exchange', { cold: 90 }), /hotter/);
});

test('the file stays small and is in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelfluids.js', import.meta.url)).size <= 25 * 1024);
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.ok(sw.includes("'src/ui/modelfluids.js'") && sw.includes("'src/content/courses/models/eng.fluids.js'"));
});
