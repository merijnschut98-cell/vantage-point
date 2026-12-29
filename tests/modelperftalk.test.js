// The drawings of perf.conversation (src/ui/modelperftalk.js): each says what is true, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { allModels, checkModelData } from '../src/content/courses/validatemodels.js';
import { drawing, SHAPE_NAMES } from '../src/ui/modelshapes.js';
import * as perftalk from '../src/ui/modelperftalk.js';

const cards = (await allModels(fs))['perf.conversation'];
const live = (id) => cards[`perf.conversation.${id}`];
const drawn = (id, lang = 'nl') => drawing(live(id), lang)[0];
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const refused = (id, change, message) => {
  const m = live(id);
  const errs = [];
  checkModelData({ ...m, draw: { ...m.draw, ...change(m.draw) } }, 'card', errs);
  assert.match(errs.join(), message, id);
};

test('every talk drawing is a shape and is used by a card', () => {
  for (const name of Object.keys(perftalk)) {
    assert.ok(name.startsWith('talk') && SHAPE_NAMES.includes(name), name);
    assert.ok(Object.values(cards).some((m) => m.shape === name), name);
  }
});

test('talkrepeat: a one-off fills one week, a pattern more than half of them but not all', () => {
  const on = ofClass(drawn('dialogue.cause'), 'mc-cell-on', 'rect');
  const top = Math.min(...on.map((r) => r.attrs.y));
  assert.equal(on.filter((r) => r.attrs.y === top).length, 1);
  assert.equal(on.filter((r) => r.attrs.y > top).length, 5);
});

test('talkfocus: the help runs down from the task to the person', () => {
  const [l] = ofClass(drawn('task.work'), 'mc-curve', 'line');
  assert.ok(l.attrs.x2 > l.attrs.x1 && l.attrs.y2 > l.attrs.y1);
});

test('talkpast: these weeks lie above the weeks before, and weeks that overlap are refused', () => {
  const nodes = drawn('teamnumbers.past');
  const dots = ofClass(nodes, 'mc-head', 'circle');
  const old = ofClass(nodes, 'mc-head-m', 'circle');
  assert.equal(dots.length, 6);
  assert.equal(old.length, 6);
  assert.ok(Math.max(...dots.map((d) => d.attrs.cy)) < Math.min(...old.map((d) => d.attrs.cy)));
  refused('teamnumbers.past', (d) => ({ values: [...d.values].reverse() }), /above/);
});

test('talkfork, talkstool, talkloop, talktally, talksign and talkaction refuse another number of parts', () => {
  refused('stuck.boss', (d) => ({ ways: d.ways.slice(1) }), /four/);
  refused('agree.no', (d) => ({ legs: d.legs.slice(1) }), /three/);
  refused('nohelp.reasons', (d) => ({ breaks: d.breaks.slice(1) }), /four/);
  refused('coach.look', (d) => ({ rows: d.rows.slice(1) }), /three/);
  refused('coach.look', (d) => ({ who: d.who.slice(1) }), /two/);
  refused('person.handover', (d) => ({ signs: d.signs.slice(1) }), /five/);
  refused('person.handover', (d) => ({ signs: d.signs.map((s) => s.slice(1)) }), /five/);
  refused('owner.arrange', (d) => ({ filled: d.filled.slice(1) }), /three/);
});

test('talknet: above every line starts at you, below each pair of the team has one', () => {
  const lines = ofClass(drawn('peers.back'), 'mc-arc', 'line');
  const star = lines.filter((l) => l.attrs.x1 === 150 && l.attrs.y1 === 50);
  assert.equal(star.length, 4);
  assert.equal(lines.length - star.length, 6);
});

test('talksign: only the first sign is yours, and it stands above the dashed line', () => {
  const nodes = drawn('person.handover');
  const [dash] = ofClass(nodes, 'mc-dash', 'line');
  const [mine, ...more] = ofClass(nodes, 'mc-cell-on', 'polygon');
  assert.equal(more.length, 0);
  const ys = (n) => n.attrs.points.split(' ').map((p) => Number(p.split(',')[1]));
  assert.ok(Math.max(...ys(mine)) < dash.attrs.y1);
  for (const n of ofClass(nodes, 'mc-ext-solid', 'polygon')) assert.ok(Math.min(...ys(n)) > dash.attrs.y1);
});

test('talktally: the leader has more strokes than the others', () => {
  const strokes = ofClass(drawn('coach.look'), 'mc-bone', 'line').filter((l) => l.attrs.x1 >= 150);
  const boss = strokes.filter((l) => l.attrs.y1 < 116).length;
  assert.equal(boss, 15);
  assert.equal(strokes.length - boss, 3);
});

test('the file stays small and is in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelperftalk.js', import.meta.url)).size <= 25 * 1024);
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/ui/modelperftalk.js'"));
});
