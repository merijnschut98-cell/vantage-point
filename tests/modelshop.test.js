// The drawings of eng.lines, eng.machining and eng.joining (src/ui/modelshop.js): numbers are recomputed here, wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';

const L = (nl, en = nl) => ({ nl, en });
const Ls = (...a) => a.map((x) => L(x));
const P = (name, note) => ({ name: L(name), note: L(note) });
const GOOD = {
  gatecatch: { without: L('zonder poka-yoke'), with: L('met poka-yoke'), mistake: L('vergissing'), gate: L('stop'), defect: L('defect'), none: L('geen defect') },
  riskgraph: { heads: Ls('letsel', 'hoe vaak', 'ontwijken', 'PL'), severity: Ls('licht', 'ernstig'), often: Ls('zelden', 'vaak'), escape: Ls('kan', 'nauwelijks') },
  escapes: { made: 2000, caught: 90, dots: 20, madeName: L('gemaakt'), checkName: L('de check vangt'), outName: L('escapes') },
  scancycle: { ms: 20, read: L('ingangen lezen'), run: L('programma doorlopen'), write: L('uitgangen schrijven'), scan: L('één scan'), per: L('keer per seconde') },
  automap: { x: L('volume'), y: L('variatie'), auto: L('automatiseren'), people: L('mensen met mallen'), weigh: L('weeg ook'), labour: L('arbeid'), quality: L('kwaliteit') },
  taylor: { n: 0.25, speed: 200, life: 20, marks: [160, 200, 240], from: 150, to: 260, x: L('snijsnelheid (m/min)'), y: L('standtijd (min)') },
  toolopt: { n: 0.25, speed: 200, life: 25, cut: 1, rate: 60, change: 2, edge: 4, from: 140, to: 340, x: L('snijsnelheid'), y: L('kosten per stuk'), machine: L('machinetijd'), swap: L('wissels'), tool: L('gereedschap'), total: L('totaal'), best: L('laagst') },
  weldpaper: { steps: [P('pLMB', 'hoe je wilt lassen'), P('proefstuk', 'getest'), P('LMK', 'testbewijs'), P('LMB', 'recept')], welder: { name: L('lascertificaat') }, weld: L('de las') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);
const points = (p) => p.attrs.d.slice(1).split(/[LM]/).map((s) => s.replace('h0', '').split(' ').map(Number));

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
      if (n.tag === 'path') assert.match(css, new RegExp(`\\.${n.attrs.class}[^{]*\\{[^}]*fill: none`), `${shape}: an open path in ${n.attrs.class} would be filled black`);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('gate: without it the mistake becomes a defect, with it the product stops', () => {
  const list = nodes('gatecatch');
  assert.equal(ofClass(list, 'mc-halt', 'rect').length, 1, 'one defect, in the row without');
  assert.equal(ofClass(list, 'mc-stop').length, 1, 'one gate');
  refused('gatecatch', { gate: undefined }, /gate/);
});

// ISO 13849-1, Figure A.1 as printed in IFA Report 2/2017e, figure 5.9
test('risk graph: the eight paths end in the letters of the standard', () => {
  const letters = nodes('riskgraph').filter((n) => /^[a-e]$/.test(n.text || '')).map((n) => n.text);
  assert.equal(letters.join(''), 'abbccdde');
  refused('riskgraph', { often: Ls('vaak') }, /two answers/);
});

test('escapes: what gets through is made times missed, and so are the dots', () => {
  const list = nodes('escapes');
  const dots = ofClass(list, 'mc-halt', 'circle').map((c) => c.attrs.cy);
  const sieve = ofClass(list, 'mc-dash', 'line')[0].attrs.y1;
  assert.equal(dots.filter((y) => y < sieve).length, 20);
  assert.equal(dots.filter((y) => y > sieve).length, 2);
  assert.ok(texts('escapes').includes('escapes: 200 ppm'));
  assert.ok(texts('escapes').includes('gemaakt: 2.000 ppm'));
  assert.ok(texts('escapes', {}, 'en').includes('gemaakt: 2,000 ppm'));
  refused('escapes', { caught: 92 }, /whole dots/);
});

test('scan cycle: the number of scans per second follows from the scan time', () => {
  assert.ok(texts('scancycle').includes('20 ms'));
  assert.ok(texts('scancycle').includes('50 keer per seconde'));
  refused('scancycle', { ms: 30 }, /whole number/);
});

test('automation map: two corners, none filled as the right one', () => {
  assert.equal(ofClass(nodes('automap'), 'mc-cell-on').length, 0);
  assert.equal(ofClass(nodes('automap'), 'mc-lost', 'rect').length, 2, 'the two boxes without an answer look empty');
  refused('automap', { people: undefined }, /people/);
});

test('taylor: every mark obeys V times T to the n is C', () => {
  const T = (v) => 20 * (200 / v) ** 4;
  const list = texts('taylor');
  for (const v of [160, 200, 240]) assert.ok(list.includes(`${Math.round(T(v))} min`), `${v}`);
  assert.ok(list.includes('V × Tⁿ = C, C = 423'));
  const dots = ofClass(nodes('taylor'), 'mc-dot-on', 'circle').map((c) => c.attrs.cy);
  assert.ok(Math.abs((dots[1] - dots[0]) / (dots[2] - dots[1]) - (T(160) - T(200)) / (T(200) - T(240))) < 0.05);
  refused('taylor', { n: 0.7 }, /n:/);
});

test('tool cost: the lowest total stands where the formula puts it, and is the sum of the three', () => {
  const [eur, n, v0, t0] = [1, 0.25, 200, 25];
  const eco = 3 * (2 + 4 / eur);
  const best = v0 * (t0 / eco) ** n;
  const t = (1 * v0) / best;
  const total = eur * t + (eur * 2 * t) / eco + (4 * t) / eco;
  assert.ok(texts('toolopt').includes(`laagst: € ${total.toFixed(2).replace('.', ',')}`));
  const curves = nodes('toolopt').filter((x) => x.tag === 'path' && /mc-(curve|run|hop|dots)/.test(x.attrs.class)).map(points).filter((c) => c.length > 10); // without the sample in the key
  assert.equal(curves.length, 4);
  // at every speed the total line is the sum of the three others (heights measured from the axis)
  const [tot, a, b, c] = curves;
  const base = ofClass(nodes('toolopt'), 'mc-axis', 'line')[0].attrs.y1;
  tot.forEach(([, y], i) => assert.ok(Math.abs((base - y) - (base - a[i][1]) - (base - b[i][1]) - (base - c[i][1])) < 0.5));
  refused('toolopt', { from: 260 }, /lowest/);
});

test('tool cost: the four lines differ in more than thickness, and the key shows each of them', () => {
  const kinds = ['mc-curve', 'mc-run', 'mc-hop', 'mc-dots'];
  const list = nodes('toolopt');
  assert.equal(ofClass(list, 'mc-arc').length, 0, 'teal is the colour of the total only');
  for (const k of kinds) assert.equal(ofClass(list, k).length, 2, `${k}: the line and its sample in the key`);
  // drawn, dashed and dotted: only the total and the machine time are both unbroken, and they have another colour
  assert.ok(ofClass(list, 'mc-dots').every((n) => /^(M[\d.]+ [\d.]+h0)+$/.test(n.attrs.d)));
});

test('weld paper: four steps in a row, the welder beside them, both end in the weld', () => {
  assert.equal(ofClass(nodes('weldpaper'), 'mc-node', 'rect').length, 5);
  refused('weldpaper', { steps: GOOD.weldpaper.steps.slice(1) }, /four steps/);
});
