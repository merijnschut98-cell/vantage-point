// The drawings of eng.ot (src/ui/modelot.js): each says what is true, numbers are worked out, wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import { kept } from '../src/ui/modelot.js';
import cards from '../src/content/courses/models/eng.ot.js';

const byShape = Object.fromEntries(Object.values(cards).map((c) => [c.shape, c]));
const SHAPES = ['pyramid', 'netlayers', 'nested', 'tasksite', 'twoway', 'deadband', 'nodetree', 'pubsub', 'spaghetti', 'itot'];
const draw = (shape, change = {}, lang = 'nl') => drawing({ shape, draw: { ...byShape[shape].draw, ...change } }, lang);
const nodes = (shape, change) => draw(shape, change)[0];
const ofClass = (list, c, tag) => list.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (shape, change, lang) => draw(shape, change, lang)[0].map((n) => n.text).filter(Boolean);
const refused = (shape, change, message) => assert.throws(() => draw(shape, change), message);

test('every drawing: plain safe nodes, within the height, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const shape of SHAPES) for (const lang of ['nl', 'en']) {
    const [list, height] = draw(shape, {}, lang);
    assert.ok(height <= MAX_HEIGHT, `${shape} ${height}`);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, shape);
      if (n.tag === 'path' && !/^mc-(cell|zone)/.test(n.attrs.class)) assert.match(css, new RegExp(`\\.${n.attrs.class}[^{]*\\{[^}]*fill: none`), `${shape}: ${n.attrs.class}`);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${shape} ${c}`);
    }
  }
});

test('pyramid: five levels, numbered 4 down to 0, each wider than the one above', () => {
  assert.deepEqual(texts('pyramid').filter((t) => /^\d$/.test(t)), ['4', '3', '2', '1', '0']);
  const widths = nodes('pyramid').filter((n) => n.tag === 'polygon').map((n) => n.attrs.points.split(' ').map((p) => Number(p.split(',')[0]))).map((x) => [x[1] - x[0], x[2] - x[3]]);
  for (const [top, bottom] of widths) assert.ok(bottom > top);
  for (let i = 1; i < widths.length; i++) assert.ok(widths[i][0] > widths[i - 1][0]);
  refused('pyramid', { levels: byShape.pyramid.draw.levels.slice(1) }, /five/);
  refused('pyramid', { times: byShape.pyramid.draw.times.slice(1) }, /times/);
});

test('network layers: the DMZ sits between office and plant, and the direct way is crossed out', () => {
  assert.deepEqual(texts('netlayers').filter((t) => /^[\d.]+$/.test(t)), ['5', '4', '3.5', '3', '2', '1', '0']);
  assert.equal(ofClass(nodes('netlayers'), 'mc-lost').length, 1);
  refused('netlayers', { dmz: { ...byShape.netlayers.draw.dmz, level: 4.5 } }, /between/);
});

test('hierarchy: five boxes, each inside the one before', () => {
  const b = nodes('nested').filter((n) => n.tag === 'rect').map((n) => n.attrs);
  assert.equal(b.length, 5);
  for (let i = 1; i < 5; i++) {
    assert.ok(b[i].x > b[i - 1].x && b[i].y > b[i - 1].y);
    assert.ok(b[i].x + b[i].width < b[i - 1].x + b[i - 1].width);
    assert.ok(b[i].y + b[i].height < b[i - 1].y + b[i - 1].height);
  }
  refused('nested', { levels: byShape.nested.draw.levels.slice(1) }, /five/);
});

test('where a task runs, two flows, publish and subscribe, the tree and the models: fixed counts', () => {
  refused('tasksite', { places: byShape.tasksite.draw.places.slice(1) }, /places/);
  refused('twoway', { up: byShape.twoway.draw.up.slice(1) }, /two messages/);
  refused('pubsub', { readers: byShape.pubsub.draw.readers.map((r) => ({ ...r, asked: true })) }, /two of them/);
  refused('nodetree', { objects: byShape.nodetree.draw.objects.slice(1) }, /two objects/);
  refused('itot', { names: byShape.itot.draw.names.slice(1) }, /three/);
  // two readers asked, so two arrows from the broker, and one into it
  assert.equal(ofClass(nodes('pubsub'), 'mc-head').length, 3);
  // OT is the same filled box in all three models: no model is marked as the right one
  assert.equal(ofClass(nodes('itot'), 'mc-node-on', 'rect').length, 3);
});

test('two flows: the confirmation goes from MES to ERP, the counts from PLC to MES', () => {
  const [systems, y] = [byShape.twoway.draw.systems.map((s) => s.nl), Object.fromEntries(nodes('twoway').filter((n) => n.text).map((n) => [n.text, n.attrs.y]))];
  const between = (label, top, bottom) => assert.ok(y[systems[top]] < y[label] && y[label] < y[systems[bottom]], label);
  for (const l of ['productieorder', 'terugmelding']) between(l, 0, 1);
  for (const l of ['recept', 'tellingen']) between(l, 1, 2);
});

test('deadband: the key shows the band filled, as in the drawing', () => {
  assert.equal(ofClass(nodes('deadband'), 'mc-zone', 'rect').filter((n) => n.attrs.class.includes('mc-lost')).length, 0, 'mc-lost takes the fill away');
});

test('deadband: a reading is stored when it differs more than the band from the last stored one', () => {
  const { readings, band } = byShape.deadband.draw;
  const want = [];
  let last;
  for (const v of readings) if (last === undefined || Math.abs(v - last) > band + 1e-9) { want.push(v); last = v; }
  assert.deepEqual(readings.filter((v, i) => kept(readings, band)[i]), want);
  assert.deepEqual(kept([1, 1.5, 1.6], 0.5), [true, false, true]);
  assert.equal(ofClass(nodes('deadband'), 'mc-dot-on', 'circle').length, want.length + 1);
  assert.equal(ofClass(nodes('deadband'), 'mc-gap', 'circle').length, readings.length - want.length + 1);
  assert.ok(texts('deadband').includes(`bewaard: ${want.length} / ${readings.length}`));
  refused('deadband', { band: 0 }, /band/);
  refused('deadband', { band: 9 }, /some kept/);
});

test('point-to-point against a hub: the number of links follows from the number of systems, and the card says it', () => {
  const k = byShape.spaghetti.draw.systems;
  const pairs = (k * (k - 1)) / 2;
  assert.ok(texts('spaghetti').includes(String(pairs)) && texts('spaghetti').includes(String(k)));
  assert.equal(nodes('spaghetti').filter((n) => n.tag === 'line').length, pairs + k);
  const back = byShape.spaghetti.parts.map(([, t]) => t.nl).join(' ');
  assert.ok(back.includes(String(pairs)), 'the back names the same number');
  refused('spaghetti', { systems: 12 }, /4 to 8/);
});
