// The drawings of pm.negotiate and pm.outside (src/ui/modeltalk.js): each says what is true, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allModels, checkModelData } from '../src/content/courses/validatemodels.js';
import { drawing } from '../src/ui/modelshapes.js';
import fs from 'node:fs';

const live = async (id) => (await allModels(fs))[id.split('.').slice(0, 2).join('.')][id];
const drawn = (m, lang = 'nl') => drawing(m, lang)[0];
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);
const refused = async (id, change, message) => {
  const m = await live(id);
  const errs = [];
  checkModelData({ ...m, draw: { ...m.draw, ...change(m.draw) } }, 'card', errs);
  assert.match(errs.join(), message, id);
};

test('zopa: the two ranges overlap above and miss each other below', async () => {
  const nodes = drawn(await live('pm.negotiate.batna.theirs'));
  const [a, b, c, d] = [...ofClass(nodes, 'mc-cell-on', 'rect'), ...ofClass(nodes, 'mc-cell', 'rect')].filter((r) => r.attrs.height === 30).sort((p, q) => p.attrs.y - q.attrs.y || p.attrs.x - q.attrs.x).map((r) => [r.attrs.x, r.attrs.x + r.attrs.width, r.attrs.y]);
  const overlap = (p, q) => Math.min(p[1], q[1]) - Math.max(p[0], q[0]);
  const rows = [[a, b], [c, d]].map(([p, q]) => overlap(p, q));
  assert.ok(rows.some((n) => n > 0) && rows.some((n) => n < 0), String(rows));
});

test('concede: each step down is smaller than the one before and ends above the walk-away point', async () => {
  const m = await live('pm.negotiate.concede.pattern');
  const nodes = drawn(m);
  const drops = ofClass(nodes, 'mc-arc', 'line').map((l) => l.attrs.y2 - l.attrs.y1);
  assert.deepEqual(drops, [96, 48, 24]);
  assert.ok(ofClass(nodes, 'mc-stop', 'line')[0].attrs.y1 > Math.max(...ofClass(nodes, 'mc-arc', 'line').map((l) => l.attrs.y2)));
  await refused('pm.negotiate.concede.pattern', (d) => ({ steps: [d.steps[2], d.steps[1], d.steps[0]] }), /smaller/);
});

test('cakes: the second cake is bigger', async () => {
  const circles = drawn(await live('pm.negotiate.package.value')).filter((n) => n.tag === 'circle');
  assert.ok(circles[1].attrs.r > circles[0].attrs.r);
});

test('modes: competing top left, collaborating top right, compromise in the middle, avoiding bottom left', async () => {
  const m = await live('pm.negotiate.assert.modes');
  for (const lang of ['nl', 'en']) {
    const at = (l) => drawn(m, lang).find((n) => n.text && l[lang].startsWith(n.text)).attrs;
    const d = m.draw;
    const [co, wo, mi, av, ac] = [d.competing, d.collaborating, d.compromising, d.avoiding, d.accommodating].map(at);
    assert.ok(co.y < mi.y && mi.y < av.y && co.x < mi.x && mi.x < wo.x && av.x < ac.x && Math.abs(wo.y - co.y) < 20 && Math.abs(ac.y - av.y) < 20, lang);
  }
});

test('quartiles: the real numbers of Kruger and Dunning 1999, study 2; no mountain', async () => {
  const m = await live('pm.outside.humility.trap');
  // The outer four are in the text of the paper, the inner four are read from its figure 2 (the line "perceived test score").
  assert.deepEqual([m.draw.actual, m.draw.guess], [[12, 32, 56, 86], [62, 64, 52, 68]]);
  assert.ok(m.draw.actual.every((v, i, a) => !i || v > a[i - 1]), 'real score rises with the quartile');
  for (const t of ['12', '62', '86', '68']) assert.ok(texts(drawn(m)).includes(t), t);
  await refused('pm.outside.humility.trap', (d) => ({ guess: [62, 64, 52, 120] }), /0 to 100/);
});

test('cloud: every dot is an earlier project and the plan stands left of the middle of them', async () => {
  const m = await live('pm.outside.estimates.reference');
  assert.equal(ofClass(drawn(m), 'mc-head', 'circle').length, m.draw.dots.length);
  const mid = [...m.draw.dots].sort((a, b) => a - b)[Math.floor(m.draw.dots.length / 2)];
  assert.ok(m.draw.at < mid);
});

test('doors: one door has two arrows, the other one', async () => {
  assert.equal(ofClass(drawn(await live('pm.outside.decide.doors')), 'mc-head', 'polygon').length, 3);
});

test('berg: one iceberg, cut by the waterline and not by a gap', async () => {
  const [top, below] = drawn(await live('pm.negotiate.interests.position')).filter((n) => n.tag === 'polygon').map((n) => n.attrs.points.split(' ').map((p) => p.split(',').map(Number)));
  const line = Math.max(...top.map((p) => p[1]));
  const at = (pts) => pts.filter((p) => p[1] === line).map((p) => p[0]).sort((a, b) => a - b);
  assert.equal(at(top).length, 2);
  assert.deepEqual(at(top), at(below));
});

test('concede: the note stands beside the last step, above the walk-away line', async () => {
  const m = await live('pm.negotiate.concede.pattern');
  const nodes = drawn(m);
  assert.ok(nodes.find((n) => n.text?.startsWith(m.draw.note.nl)).attrs.y < ofClass(nodes, 'mc-stop', 'line')[0].attrs.y1);
});

test('prep: "estimates" stands under the column of the other side', async () => {
  const m = await live('pm.negotiate.prepare.sheet');
  const at = (l) => drawn(m).find((n) => n.text === l.nl).attrs.x;
  assert.equal(at(m.draw.note), at(m.draw.them));
});

test('anchor: the anchor hangs at the first number on the line, and every estimate lies on that line and is pulled back to it', async () => {
  const nodes = drawn(await live('pm.negotiate.anchor.anchor'));
  const y = ofClass(nodes, 'mc-axis', 'line')[0].attrs.y1;
  const first = nodes.find((n) => n.tag === 'circle' && n.attrs.class === 'mc-node-on').attrs;
  const later = ofClass(nodes, 'mc-head', 'circle').map((n) => n.attrs);
  assert.equal(first.cy, y);
  assert.equal(later.length, 3);
  assert.ok(later.every((c) => c.cy === y && c.cx > first.cx));
  assert.equal(ofClass(nodes, 'mc-dash', 'path').filter((p) => p.attrs.d.endsWith(` ${first.cx} ${y}`)).length, 3);
});

test('the shape file is small and in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modeltalk.js', import.meta.url)).size <= 25 * 1024);
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/ui/modeltalk.js'"));
});
