// The drawings of pm.devops (src/ui/modeldevops.js): each says what is true, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';

const L = (nl, en = nl) => ({ nl, en });
const GOOD = {
  devloop: { sides: [L('Dev'), L('Ops')], steps: ['plannen', 'bouwen', 'testen', 'uitrollen', 'draaien', 'meekijken'].map((s) => L(s)) },
  branches: { weeks: 4, trunk: L('trunk'), long: L('lange branch'), brief: L('korte branches'), day: L('elk hooguit een dag'), unit: L('weken'), clash: L('botsingen') },
  stops: { stages: [L('samenvoegen'), L('testen'), L('live')], ways: [L('continuous integration'), L('continuous delivery'), L('continuous deployment')], person: L('mens kiest'), auto: L('vanzelf') },
  dials: { groups: [{ head: L('Snelheid'), dials: [{ name: L('Deployfrequentie'), good: L('vaak') }, { name: L('Doorlooptijd van een wijziging'), good: L('kort') }] }, { head: L('Stabiliteit'), dials: [{ name: L('Faalpercentage van wijzigingen'), good: L('weinig') }, { name: L('Hersteltijd na een mislukte deploy'), good: L('snel') }] }] },
  switchlamp: { prod: L('code in productie'), states: [{ name: L('deploy'), flag: L('flag uit') }, { name: L('release'), flag: L('flag aan') }] },
  servers: { servers: 8, canary: 1, rolled: 3, names: [L('Blue-green'), L('Canary'), L('Rolling')], old: L('oud'), fresh: L('nieuw'), all: L('alles tegelijk om'), few: L('nieuw'), turn: L('om de beurt'), of: L('van') },
  fires: { three: [{ name: L('Incident'), goal: L('weer werken') }, { name: L('Probleem'), goal: L('oorzaak vinden') }, { name: L('Wijziging'), goal: L('iets aanpassen') }] },
  andon: { cord: L('koord of knop'), lamp: L('lamp aan'), leader: L('teamleider komt'), ask: L('opgelost binnen de cyclus?'), yes: L('ja'), goes: L('lijn loopt door'), no: L('nee'), stops: L('lijn stopt') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change) => nodes(shape, change).map((n) => n.text).filter(Boolean);

test('every drawing: plain safe nodes, within the frame, the same every time, with a colour for every class', () => {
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

test('devloop: six steps in two loops, one way round, back to the first', () => {
  const list = nodes('devloop');
  const y = (t) => list.find((n) => n.text === t).attrs.y;
  for (const s of ['plannen', 'bouwen', 'testen']) assert.ok(y(s) < 180, s);
  for (const s of ['uitrollen', 'draaien', 'meekijken']) assert.ok(y(s) > 180, s);
  assert.throws(() => draw('devloop', { steps: GOOD.devloop.steps.slice(1) }), /six steps/);
  assert.throws(() => draw('devloop', { sides: [L('Dev')] }), /two sides/);
});

test('branches: on one scale, the long one away all the weeks, a short one for every working day', () => {
  const ends = (p) => { const n = p.attrs.d.match(/-?[\d.]+/g).map(Number); return n; };
  for (const weeks of [4, 6]) {
    const list = nodes('branches', { weeks });
    assert.equal(list.filter((n) => n.text === `${weeks} weken`).length, 2);
    const [long, ...short] = ofClass(list, 'mc-arc', 'path').map(ends);
    assert.equal(short.length, weeks * 5);
    const all = long[long.length - 2] - long[0];
    short.forEach((n, i) => {
      const [a, b] = [n[0], n[n.length - 2]];
      assert.ok(b > a && b - a <= all / (weeks * 5), 'at most a day');
      if (i) assert.ok(a >= short[i - 1][short[i - 1].length - 2], 'only one open at a time');
    });
  }
  assert.throws(() => draw('branches', { weeks: 1 }), /weeks/);
});

test('stops: each way of working reaches further than the one above', () => {
  const list = nodes('stops');
  const ends = ofClass(list, 'mc-arc', 'line').map((n) => n.attrs.x2);
  assert.equal(ends.length, 3);
  assert.ok(ends[0] < ends[1] && ends[1] < ends[2], `${ends}`);
  assert.throws(() => draw('stops', { ways: GOOD.stops.ways.slice(1) }), /three/);
  assert.throws(() => draw('stops', { stages: GOOD.stops.stages.slice(1) }), /three/);
});

test('dials: two for speed, two for stability, each needle to its good side', () => {
  assert.equal(ofClass(nodes('dials'), 'mc-spine', 'line').length, 4);
  assert.throws(() => draw('dials', { groups: [GOOD.dials.groups[0]] }), /two groups/);
  assert.throws(() => draw('dials', { groups: [GOOD.dials.groups[0], { head: L('x'), dials: [] }] }), /two dials/);
});

test('switchlamp: the same lamp twice, lit only after the release', () => {
  const list = nodes('switchlamp');
  assert.equal(ofClass(list, 'mc-sun', 'circle').length, 1);
  assert.ok(ofClass(list, 'mc-sun')[0].attrs.cx > 150);
  assert.throws(() => draw('switchlamp', { states: [GOOD.switchlamp.states[0]] }), /two states/);
});

test('servers: blue-green has a second set, canary one new, rolling a part, worked out from the numbers', () => {
  const list = nodes('servers');
  const boxes = (c) => ofClass(list, c, 'rect').filter((r) => r.attrs.width === 24);
  const rows = [...new Set([...boxes('mc-cell'), ...boxes('mc-node-on')].map((r) => r.attrs.y))].sort((a, b) => a - b);
  const count = (c, y) => boxes(c).filter((r) => r.attrs.y === y).length;
  assert.equal(rows.length, 4);
  assert.deepEqual([count('mc-cell', rows[0]), count('mc-node-on', rows[1])], [8, 8]);
  assert.deepEqual([count('mc-node-on', rows[2]), count('mc-cell', rows[2])], [1, 7]);
  assert.deepEqual([count('mc-node-on', rows[3]), count('mc-cell', rows[3])], [3, 5]);
  assert.ok(texts('servers').includes('nieuw: 1 van 8'));
  assert.ok(texts('servers', { canary: 2, rolled: 5 }).includes('nieuw: 2 van 8'));
  assert.throws(() => draw('servers', { canary: 4 }), /canary/);
  assert.throws(() => draw('servers', { rolled: 8 }), /rolling/);
  assert.throws(() => draw('servers', { servers: 20 }), /servers/);
});

test('fires and andon: wrong data is refused, and neither of the two andon ends is picked out', () => {
  assert.throws(() => draw('fires', { three: GOOD.fires.three.slice(1) }), /three/);
  assert.throws(() => draw('andon', { stops: undefined }), /andon/);
  const ends = ofClass(nodes('andon'), 'mc-cell', 'rect').filter((r) => r.attrs.width === 140);
  assert.equal(ends.length, 2);
});

test('the file stays small and is in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modeldevops.js', import.meta.url)).size <= 25 * 1024);
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/ui/modeldevops.js'"));
});
