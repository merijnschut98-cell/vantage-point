// The drawings of pm.consult and pm.stuck (src/ui/modelproject.js): each says what is true, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';

const L = (nl, en = nl) => ({ nl, en });
const GOOD = {
  trustsum: { result: L('Vertrouwen'), top: [L('geloofwaardigheid'), L('betrouwbaarheid'), L('nabijheid')], bottom: L('eigenbelang'), note: L('hoe groter, hoe minder') },
  seesaw: { left: L('klant'), right: L('jij'), load: L('risico'), tilts: [{ name: L('Dagtarief'), down: 0 }, { name: L('Vaste prijs'), down: 1 }], third: L('Waardeprijs'), note: L('de fee volgt het resultaat') },
  shares: { ask: L('Wie bedenkt de oplossing?'), client: L('klant'), you: L('jij'), roles: [{ name: L('Expertrol'), part: 85, note: L('a') }, { name: L('Extra handen'), part: 15, note: L('b') }, { name: L('Samenwerken'), part: 50, note: L('c') }] },
  helpers: { start: L('begin hier'), roles: [{ icon: 'shop', name: L('Expert'), does: L('geeft informatie') }, { icon: 'doctor', name: L('Doktersrol'), does: L('stelt een diagnose') }, { icon: 'walk', name: L('Procesadviseur'), does: L('helpt zelf zien') }] },
  leverage: { top: L('Partner'), base: L('Juniors'), rate: 1150, pay: 900, day: L('€ 1.150 per dag'), paid: L('€ 900 betaal je'), kept: L('€ 250 houd je') },
  gates: { gates: ['Doel', 'Weg', 'Mensen', 'Uren'].map((n) => ({ name: L(n), ask: L('Weten we het?') })), shut: 1, mark: L('eerste nee') },
  cynefin: { complex: { name: L('Complex'), act: L('proberen') }, complicated: { name: L('Gecompliceerd'), act: L('analyseren') }, chaotic: { name: L('Chaotisch'), act: L('handelen') }, clear: { name: L('Eenvoudig'), act: L('toepassen') }, middle: L('Wanorde') },
  tug: { sides: [{ team: L('Planning'), goal: L('stabiele weken') }, { team: L('Verkoop'), goal: L('spoed aannemen') }], knot: L('eigen KPI'), suffer: L('het geheel lijdt') },
  triple: { sources: [L('op papier'), L('wat je ziet'), L('wat mensen zeggen')], middle: L('waar ze botsen'), note: L('zoek daar') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));

test('every drawing: plain safe nodes, within the height and width, the same every time, with a colour for every class', () => {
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

test('trust: three parts above the line, one below, and exactly three', () => {
  const list = nodes('trustsum');
  const [bar] = ofClass(list, 'mc-spine', 'line');
  const above = ofClass(list, 'mc-cell', 'rect');
  assert.equal(above.length, 3);
  above.forEach((r) => assert.ok(r.attrs.y + r.attrs.height < bar.attrs.y1));
  assert.ok(ofClass(list, 'mc-ext-solid', 'rect')[0].attrs.y > bar.attrs.y1);
  assert.throws(() => draw('trustsum', { top: GOOD.trustsum.top.slice(1) }), /three parts above the line/);
});

test('seesaw: the side that carries the risk is the low one', () => {
  const beams = ofClass(nodes('seesaw'), 'mc-spine', 'line');
  assert.equal(beams.length, 2);
  assert.ok(beams[0].attrs.y1 > beams[0].attrs.y2, 'day rate: the client, on the left, is down');
  assert.ok(beams[1].attrs.y2 > beams[1].attrs.y1, 'fixed price: you are down');
  const loads = ofClass(nodes('seesaw'), 'mc-node-on', 'rect');
  assert.ok(loads[0].attrs.x < 150 && loads[1].attrs.x > 150);
  assert.throws(() => draw('seesaw', { tilts: [{ name: L('a'), down: 2 }, GOOD.seesaw.tilts[1]] }), /down: 0 or 1/);
});

test('shares: your part of each bar is on the scale of the data', () => {
  const list = nodes('shares');
  const whole = ofClass(list, 'mc-cell', 'rect');
  const mine = ofClass(list, 'mc-node-on', 'rect');
  assert.deepEqual(mine.map((r, i) => Math.round((100 * r.attrs.width) / whole[i].attrs.width)), [85, 15, 50]);
  assert.throws(() => draw('shares', { roles: [...GOOD.shares.roles.slice(0, 2), { ...GOOD.shares.roles[2], part: 101 }] }), /part: 0 to 100/);
  assert.throws(() => draw('shares', { roles: GOOD.shares.roles.slice(1) }), /three roles/);
});

test('helpers: three ways, the last one marked as the start, and an unknown sign refused', () => {
  assert.equal(ofClass(nodes('helpers'), 'mc-cell-on', 'rect').length, 1);
  assert.throws(() => draw('helpers', { roles: [{ ...GOOD.helpers.roles[0], icon: 'boat' }, ...GOOD.helpers.roles.slice(1)] }), /no icon boat/);
});

test('leverage: what you keep is the rate less what you pay, on one scale', () => {
  const list = nodes('leverage');
  const [paid] = ofClass(list, 'mc-cell', 'rect');
  const [kept] = ofClass(list, 'mc-node-on', 'rect');
  assert.ok(Math.abs(kept.attrs.width / (kept.attrs.width + paid.attrs.width) - 250 / 1150) < 0.001);
  assert.throws(() => draw('leverage', { pay: 1150 }), /pay is below the rate/);
  assert.throws(() => draw('leverage', { kept: L('€ 300 houd je') }), /kept does not say 250/);
  assert.throws(() => draw('leverage', { day: L('€ 1.000 per dag') }), /day does not say 1150/);
});

test('gates: the gates before the shut one are open, the ones after it are not yet tried', () => {
  const list = nodes('gates');
  assert.equal(ofClass(list, 'mc-node-on', 'rect').length, 1);
  assert.equal(ofClass(list, 'mc-arc', 'line').length, 1, 'one gate swung open before the shut one');
  assert.equal(ofClass(list, 'mc-lost', 'rect').length, 2);
  assert.throws(() => draw('gates', { shut: 4 }), /shut: 0 to 3/);
  assert.throws(() => draw('gates', { gates: GOOD.gates.gates.slice(1) }), /four gates/);
});

test('cynefin: ordered on the right, unordered on the left, the unknown in the middle', () => {
  const list = nodes('cynefin');
  const at = (s) => list.find((n) => n.text === s).attrs;
  for (const s of ['Gecompliceerd', 'Eenvoudig']) assert.ok(at(s).x > 150, s);
  for (const s of ['Complex', 'Chaotisch']) assert.ok(at(s).x < 150, s);
  assert.ok(at('Complex').y < at('Chaotisch').y && at('Gecompliceerd').y < at('Eenvoudig').y);
  assert.equal(at('Wanorde').x, 150);
});

test('tug: two teams, one rope', () => {
  assert.equal(ofClass(nodes('tug'), 'mc-ladder').length, 1);
  assert.throws(() => draw('tug', { sides: GOOD.tug.sides.slice(1) }), /two sides/);
});

test('triple: three sources, three links between them', () => {
  assert.equal(ofClass(nodes('triple'), 'mc-dash', 'line').length, 3);
  assert.throws(() => draw('triple', { sources: GOOD.triple.sources.slice(1) }), /three sources/);
});

test('the file stays small and is in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelproject.js', import.meta.url)).size <= 25 * 1024);
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/ui/modelproject.js'"));
});
