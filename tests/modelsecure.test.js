// The drawings of eng.cyber (src/ui/modelsecure.js): each says what is true, on one scale, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';

const L = (nl, en = nl) => ({ nl, en });
const P = (name, ask) => ({ name: L(name), ask: L(ask) });
const D = (name, does) => ({ name: L(name), does: L(does) });
const GOOD = {
  triad: { top: P('beschikbaarheid', 'werkt het?'), left: P('integriteit', 'klopt het?'), right: P('vertrouwelijkheid', 'wie ziet het?') },
  conduits: { office: L('kantoor'), dmz: L('DMZ'), plant: L('fabriekssystemen'), cell: L('celzone'), safety: L('veiligheidssysteem'), conduit: L('conduit') },
  cycleback: { phases: [L('voorbereiding'), L('detectie en analyse'), L('indamming, uitroeiing, herstel'), L('evaluatie')], back: L('wat je leert') },
  threeroles: { machine: L('installatie'), roles: [D('asseteigenaar', 'beveiligingsprogramma'), D('dienstverlener', 'bouwt en onderhoudt'), D('productleverancier', 'componenten')] },
  reportline: { early: 24, notify: 72, aware: L('je weet ervan'), hours: L('uur'), earlyName: L('vroegtijdige waarschuwing'), notifyName: L('incidentmelding'), finalName: L('eindrapport'), finalWhen: L('een maand later') },
};
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...GOOD[shape], ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change) => nodes(shape, change).map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);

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

test('triad: three corners of one kind, availability on top, none filled as the right one', () => {
  const boxes = ofClass(nodes('triad'), 'mc-node', 'rect');
  assert.equal(boxes.length, 3);
  assert.ok(boxes[0].attrs.y < boxes[1].attrs.y && boxes[1].attrs.y === boxes[2].attrs.y);
  assert.equal(ofClass(nodes('triad'), 'mc-node-on').length, 0);
  const base = ofClass(nodes('triad'), 'mc-link').find((n) => n.attrs.y1 === n.attrs.y2);
  assert.ok(base.attrs.x2 - base.attrs.x1 >= 24, 'the base of the triangle is a visible line, not a stub');
  refused('triad', { right: undefined }, /three corners/);
});

test('conduits: every zone is reached by a conduit', () => {
  const list = nodes('conduits');
  assert.equal(ofClass(list, 'mc-node', 'rect').length, 5);
  assert.equal(ofClass(list, 'mc-ext-solid', 'rect').length, 4, 'a guard on each of the four conduits');
  refused('conduits', { safety: undefined }, /safety/);
});

test('cycle: four phases and one way back to the first', () => {
  assert.equal(ofClass(nodes('cycleback'), 'mc-node', 'rect').length, 4);
  assert.equal(ofClass(nodes('cycleback'), 'mc-arc').length, 4);
  refused('cycleback', { phases: GOOD.cycleback.phases.slice(1) }, /four phases/);
});

test('roles: three of them around one installation', () => {
  assert.equal(ofClass(nodes('threeroles'), 'mc-node', 'rect').length, 3);
  assert.ok(texts('threeroles', { roles: [D('asset owner', 'security programme'), D('service provider', 'builds and maintains'), D('product supplier', 'makes components')] }).includes('builds and maintains'), 'the English note stays on one line');
  const top = ofClass(nodes('threeroles'), 'mc-node', 'rect')[0].attrs;
  assert.ok(top.width >= 164 && top.x + top.width / 2 === 150, 'the long note of the first role keeps air on both sides');
  refused('threeroles', { roles: GOOD.threeroles.roles.slice(1) }, /three roles/);
});

test('report line: 24 and 72 hours on one scale, the month after a break', () => {
  const dots = ofClass(nodes('reportline'), 'mc-dot-on', 'circle').map((c) => c.attrs.cy);
  assert.equal(dots.length, 4);
  assert.ok(Math.abs((dots[2] - dots[0]) / (dots[1] - dots[0]) - 3) < 0.02);
  assert.ok(texts('reportline').includes('24 uur'));
  assert.ok(texts('reportline').includes('72 uur'));
  assert.equal(ofClass(nodes('reportline'), 'mc-dash').length, 1, 'the break');
  refused('reportline', { notify: 20 }, /after the early warning/);
});
