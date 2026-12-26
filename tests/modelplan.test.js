// The drawings of pm.plan (src/ui/modelplan.js): each says what is true, on one scale, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';

const L = (nl, en = nl) => ({ nl, en });
const GOOD = {
  activity: { es: 3, dur: 4, lf: 9, unit: L('weken'), esName: L('vroegste start'), efName: L('vroegste einde'), lsName: L('laatste start'), lfName: L('laatste einde'), durName: L('duur'), float: L('totale speling'), forward: L('heenrekening'), backward: L('terugrekening') },
  crashfast: { first: { name: L('bouwen'), weeks: 6 }, second: { name: L('testen'), weeks: 4 }, shorter: 2, overlap: 2, unit: L('weken'), earlier: L('eerder klaar'), planned: L('Zo gepland'), crash: L('Crashing: kost geld'), fast: L('Fast-tracking: kost risico'), risk: L('tegelijk') },
  hill: { o: 4, m: 6, p: 14, unit: L('dagen'), oName: L('optimistisch'), mName: L('meest waarschijnlijk'), pName: L('pessimistisch'), mean: L('PERT-gemiddelde') },
  scurve: { mean: 25, sd: 6, x: L('klaar na (weken)'), y: L('kans dat het af is') },
  pooled: { tasks: [{ with: 8, without: 5 }, { with: 6, without: 3 }, { with: 10, without: 6 }, { with: 4, without: 2 }], share: 0.5, unit: L('weken'), before: L('Marge in elke taak'), after: L('Kritieke keten'), task: L('taak'), margin: L('marge'), buffer: L('projectbuffer: helft van de marge') },
  fever: { amber: [15, 70], red: [35, 90], path: [[0, 0], [25, 15], [50, 48]], x: L('keten af'), y: L('buffer op'), green: L('groen: niets doen'), orange: L('oranje: plan maken'), halt: L('rood: ingrijpen') },
  raci: { people: [L('jij'), L('chef'), L('monteur')], rows: [{ what: L('meetplan'), letters: ['R', 'A', 'C'] }, { what: L('rooster'), letters: ['C', 'A', 'R'] }, { what: L('uitleg'), letters: ['R', 'A', 'I'] }], legend: [L('doet het werk'), L('is eigenaar'), L('geeft input'), L('hoort het')] },
  overload: { hours: [5, 9, 12, 4], available: 6, unit: L('uur'), week: L('week'), line: L('beschikbaar'), over: L('overbelasting') },
  horizon: { near: L('komende 6 tot 8 weken'), pack: L('werkpakketten: eigenaar en schatting'), moment: L('vast moment: werk de volgende golf uit'), far: L('later: grove blokken'), blocks: [L('golf 2'), L('golf 3')], rough: L('doel, omvang, budget') },
  fivefold: { ways: [['Vermijden', 'plan veranderen'], ['Overdragen', 'contract of verzekering'], ['Verminderen', 'kans of schade kleiner'], ['Accepteren', 'zelf dragen'], ['Escaleren', 'naar de sponsor']].map(([n, d]) => ({ name: L(n), does: L(d) })) },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change) => nodes(shape, change).map((n) => n.text).filter(Boolean);
const close = (a, b) => assert.ok(Math.abs(a - b) < 0.6, `${a} is not ${b}`);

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

test('activity: the finishes, the latest start and the float follow from the three numbers', () => {
  const t = texts('activity');
  for (const n of ['3', '4', '7', '5', '9', '5 − 3 = 2 weken']) assert.ok(t.includes(n), n);
  assert.throws(() => draw('activity', { lf: 6 }), /latest finish/);
  assert.throws(() => draw('activity', { dur: 0 }), /duration/);
});

test('crash or fast-track: every bar on one scale of weeks, and both end earlier than planned', () => {
  const list = nodes('crashfast');
  const bars = ofClass(list, 'mc-bar', 'rect');
  assert.equal(bars.length, 6);
  const unit = bars[0].attrs.width / 6;
  close(bars[1].attrs.width, 4 * unit);
  close(bars[1].attrs.x, bars[0].attrs.x + 6 * unit);
  close(bars[2].attrs.width, 4 * unit); // crashed: two weeks shorter
  close(bars[3].attrs.x, bars[2].attrs.x + 4 * unit);
  close(bars[4].attrs.width, 6 * unit);
  close(bars[5].attrs.x, bars[4].attrs.x + 4 * unit); // two weeks overlap
  const [both] = ofClass(list, 'mc-wait', 'rect');
  close(both.attrs.width, 2 * unit);
  assert.equal(texts('crashfast').filter((s) => s === '2 weken eerder klaar').length, 2);
  assert.throws(() => draw('crashfast', { shorter: 6 }), /shorter/);
  assert.throws(() => draw('crashfast', { overlap: 4 }), /overlap/);
});

test('hill: the top stands at the most likely, the dashed line at the PERT average', () => {
  const list = nodes('hill');
  const [curve] = ofClass(list, 'mc-curve', 'path');
  const pts = curve.attrs.d.slice(1).split('L').map((p) => p.split(' ').map(Number));
  const at = (days) => 14 + (272 * (days - 4)) / 10;
  const top = pts.reduce((a, p) => (p[1] < a[1] ? p : a));
  close(top[0], at(6));
  close(ofClass(list, 'mc-dash', 'line')[0].attrs.x1, at(7));
  assert.ok(texts('hill').some((s) => s.includes('(4 + 4 × 6 + 14) / 6 = 7')));
  assert.throws(() => draw('hill', { m: 3 }), /optimistic, most likely, pessimistic/);
});

test('s-curve: P50 at the average, P80 0,84 spreads later, and the line rises all the way', () => {
  const list = nodes('scurve');
  const [curve] = ofClass(list, 'mc-curve', 'path');
  const pts = curve.attrs.d.slice(1).split('L').map((p) => p.split(' ').map(Number));
  assert.ok(pts.every((p, i) => !i || (p[0] > pts[i - 1][0] && p[1] <= pts[i - 1][1])));
  const dots = ofClass(list, 'mc-dot-on', 'circle');
  close(dots[0].attrs.cx, (pts[0][0] + pts.at(-1)[0]) / 2);
  close((dots[1].attrs.cx - dots[0].attrs.cx) / ((pts.at(-1)[0] - pts[0][0]) / 5), 0.84);
  for (const s of ['P50: 25', 'P80: 30']) assert.ok(texts('scurve').includes(s), s);
  assert.throws(() => draw('scurve', { sd: 0 }), /spread/);
  assert.throws(() => draw('scurve', { sd: 5 }), /whole number of weeks/);
});

test('pooled: the buffer is half the margin taken out, on the same scale as the tasks', () => {
  const list = nodes('pooled');
  const tasks = ofClass(list, 'mc-node-on', 'rect').filter((r) => r.attrs.height > 20);
  const margins = ofClass(list, 'mc-wait', 'rect').filter((r) => r.attrs.height > 20);
  const [buffer] = ofClass(list, 'mc-go', 'rect').filter((r) => r.attrs.height > 20);
  const unit = tasks[0].attrs.width / 5;
  close(margins.reduce((n, r) => n + r.attrs.width, 0), 12 * unit);
  close(buffer.attrs.width, 6 * unit);
  close(buffer.attrs.x, tasks.at(-1).attrs.x + tasks.at(-1).attrs.width);
  for (const s of ['Marge in elke taak: 28 weken', 'Kritieke keten: 22 weken']) assert.ok(texts('pooled').join(' ').includes(s), s);
  assert.throws(() => draw('pooled', { tasks: [{ with: 3, without: 5 }] }), /margin/);
  assert.throws(() => draw('pooled', { share: 1 }), /share/);
});

test('fever: green under orange under red, and the dots in order of the work done', () => {
  const list = nodes('fever');
  assert.equal(ofClass(list, 'mc-go', 'polygon').length, 1);
  assert.equal(ofClass(list, 'mc-wait', 'polygon').length, 1);
  assert.equal(ofClass(list, 'mc-halt', 'polygon').length, 1);
  assert.equal(ofClass(list, 'mc-dot-on', 'circle').length, 3);
  assert.throws(() => draw('fever', { red: [10, 90] }), /red lies above/);
  assert.throws(() => draw('fever', { path: [[50, 10], [20, 30]] }), /more work done/);
});

test('raci: exactly one A in every row and somebody who does the work', () => {
  assert.equal(ofClass(nodes('raci'), 'mc-cell-on', 'rect').length, 3);
  const row = (letters) => ({ rows: [{ what: L('x'), letters }] });
  assert.throws(() => draw('raci', row(['A', 'A', 'R'])), /exactly one A/);
  assert.throws(() => draw('raci', row(['R', 'C', 'I'])), /exactly one A/);
  assert.throws(() => draw('raci', row(['A', 'C', 'I'])), /an R/);
  assert.throws(() => draw('raci', row(['R', 'A', 'Z'])), /R, A, C, I/);
});

test('overload: bar heights on one scale, only the part above the line is coloured', () => {
  const list = nodes('overload');
  const bars = ofClass(list, 'mc-cell', 'rect');
  const over = ofClass(list, 'mc-node-on', 'rect').filter((r) => r.attrs.width === bars[0].attrs.width);
  assert.equal(over.length, 2);
  const [line] = ofClass(list, 'mc-stop', 'line');
  const unit = bars[0].attrs.height / 5;
  close(bars[1].attrs.height, 6 * unit);
  close(over[0].attrs.height, 3 * unit);
  close(over[1].attrs.height, 6 * unit);
  for (const r of over) close(r.attrs.y + r.attrs.height, line.attrs.y1);
  assert.throws(() => draw('overload', { available: 12 }), /above the line/);
});

test('horizon: near is many small packages, far is a few big blocks below them', () => {
  const list = nodes('horizon');
  const packs = ofClass(list, 'mc-cell', 'rect');
  const blocks = ofClass(list, 'mc-ext', 'rect');
  assert.equal(packs.length, 4);
  assert.equal(blocks.length, 2);
  assert.ok(packs.every((p) => p.attrs.y < blocks[0].attrs.y && p.attrs.width < blocks[0].attrs.width));
  assert.throws(() => draw('horizon', { blocks: [L('a')] }), /two rough blocks/);
});

test('five responses: five boxes around one risk', () => {
  assert.equal(ofClass(nodes('fivefold'), 'mc-cell', 'rect').length, 5);
  assert.throws(() => draw('fivefold', { ways: GOOD.fivefold.ways.slice(1) }), /five responses/);
});

test('the file stays small and is in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelplan.js', import.meta.url)).size <= 25 * 1024);
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/ui/modelplan.js'"));
});
