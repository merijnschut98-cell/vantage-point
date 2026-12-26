// The drawings of pm.agile and pm.formats (src/ui/modelagile.js): each says what is true, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawing } from '../src/ui/modelshapes.js';

const L = (s) => ({ nl: s, en: s });
const Ls = (...s) => s.map(L);
const labels = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v : L(v)]));
const nodes = (shape, draw) => drawing({ shape, draw }, 'nl')[0];
const ofClass = (ns, c, tag) => ns.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const refused = (shape, draw, message) => assert.throws(() => nodes(shape, draw), message, shape);

const falls = labels({ waterfall: 'waterval', phases: Ls('a', 'b', 'c', 'd', 'e'), rounds: 'rondes', cycle: Ls('maken', 'zien', 'sturen') });
test('falls: the phases step down, users see it once there and once every round', () => {
  const n = nodes('falls', falls);
  const ys = ofClass(n, 'mc-cell', 'rect').map((r) => r.attrs.y);
  assert.deepEqual([...ys].sort((a, b) => a - b), ys);
  assert.equal(ys.length, 5);
  assert.equal(n.filter((x) => x.tag === 'ellipse').length, 4);
  refused('falls', { ...falls, phases: Ls('a', 'b') }, /five/);
  refused('falls', { ...falls, cycle: Ls('a') }, /three/);
});

const balance = labels({ more: 'meer', also: 'ook', rows: [1, 2, 3, 4].map((i) => Ls(`l${i}`, `r${i}`)) });
test('balance: four pairs, the left side heavier and lower, the right side not empty', () => {
  const n = nodes('balance', balance);
  const [left, right] = ['mc-cell-on', 'mc-cell'].map((c) => ofClass(n, c, 'rect'));
  assert.equal(left.length, 4);
  assert.equal(right.length, 4);
  assert.ok(left[0].attrs.height > right[0].attrs.height);
  const beam = ofClass(n, 'mc-spine', 'line')[0].attrs;
  assert.ok(beam.y1 > beam.y2);
  refused('balance', { ...balance, rows: balance.rows.slice(1) }, /four/);
});

test('slice: a layer cuts across the cake, a slice goes through every layer', () => {
  const draw = labels({ layers: Ls('scherm', 'logica', 'data'), across: 'lagen', down: 'plakken', none: 'niets', works: 'iets' });
  const [layer, ...slice] = ofClass(nodes('slice', draw), 'mc-cell-on', 'rect');
  assert.equal(slice.length, 3);
  assert.ok(layer.attrs.width > 2 * slice[0].attrs.width);
  assert.equal(new Set(slice.map((r) => r.attrs.x)).size, 1);
  refused('slice', { ...draw, layers: Ls('a', 'b') }, /three/);
});

test('around: three around one goal, none above the others', () => {
  const draw = labels({ goal: 'doel', roles: [Ls('A', 'wat'), Ls('B', 'maken'), Ls('C', 'werkwijze')] });
  assert.equal(ofClass(nodes('around', draw), 'mc-cell', 'rect').length, 3);
  refused('around', { ...draw, roles: draw.roles.slice(1) }, /three/);
});

const ruler = labels({ sprint: 'sprint', note: 'hooguit', events: [['p', '8 uur', 8], ['d', '15 min', 0.25], ['r', '4 uur', 4], ['t', '3 uur', 3]].map(([a, b, hours]) => ({ name: L(a), time: L(b), hours })) });
test('ruler: the four meetings in order inside the sprint, with the timeboxes of the Guide', () => {
  const n = nodes('ruler', ruler);
  const [sprint] = ofClass(n, 'mc-frame', 'rect');
  const boxes = ofClass(n, 'mc-cell', 'rect');
  assert.equal(boxes.length, 3);
  for (const b of boxes) assert.ok(b.attrs.y > sprint.attrs.y && b.attrs.y + b.attrs.height < sprint.attrs.y + sprint.attrs.height);
  assert.ok(boxes[0].attrs.height > boxes[1].attrs.height);
  const days = ofClass(n, 'mc-node-on', 'circle');
  assert.ok(days.length > 5 && days.every((d) => d.attrs.cy > boxes[0].attrs.y && d.attrs.cy < boxes[1].attrs.y));
  refused('ruler', { ...ruler, events: ruler.events.slice(1) }, /four/);
  refused('ruler', { ...ruler, events: ruler.events.map((e, i) => (i === 1 ? { ...e, hours: 9 } : e)) }, /shortest/);
});

test('commits: each artefact has its own commitment under it', () => {
  const draw = labels({ top: 'artefact', bottom: 'toezegging', pairs: [Ls('a', 'x'), Ls('b', 'y'), Ls('c', 'z')] });
  const n = nodes('commits', draw);
  const [up, down] = ['mc-cell', 'mc-cell-on'].map((c) => ofClass(n, c, 'rect'));
  assert.deepEqual(up.map((r) => r.attrs.x), down.map((r) => r.attrs.x));
  assert.equal(up.length, 3);
  refused('commits', { ...draw, pairs: draw.pairs.slice(1) }, /three/);
});

test('storycard: three blanks', () => {
  const draw = labels({ blanks: [Ls('Als', 'wie'), Ls('wil ik', 'wat'), Ls('zodat', 'waarom')] });
  assert.equal(ofClass(nodes('storycard', draw), 'mc-rule', 'line').length, 3);
  refused('storycard', { blanks: draw.blanks.slice(1) }, /three/);
});

const velocity = labels({ y: 'punten', x: 'sprint', band: 'bandbreedte', values: [12, 15, 11, 17, 14, 13] });
test('velocity: the band runs from the lowest to the highest of six sprints', () => {
  const n = nodes('velocity', velocity);
  const [band] = ofClass(n, 'mc-wait', 'rect');
  const ys = ofClass(n, 'mc-head', 'circle').map((c) => c.attrs.cy);
  assert.equal(ys.length, 6);
  assert.equal(band.attrs.y, Math.min(...ys));
  assert.equal(Math.round(band.attrs.y + band.attrs.height), Math.round(Math.max(...ys)));
  refused('velocity', { ...velocity, values: [1, 2, 3] }, /six/);
  refused('velocity', { ...velocity, values: [5, 5, 5, 5, 5, 5] }, /range/);
});

test('joins: eight people alone, in pairs, in fours and all together', () => {
  const draw = labels({ steps: Ls('alleen', 'tweetallen', 'viertallen', 'allen') });
  const n = nodes('joins', draw);
  assert.equal(ofClass(n, 'mc-head', 'circle').length, 32);
  assert.equal(ofClass(n, 'mc-zone', 'rect').length, 8 + 4 + 2 + 1);
  refused('joins', { steps: draw.steps.slice(1) }, /four/);
});

test('diamond: narrow at the start and the end, wide in the middle', () => {
  const draw = labels({ open: 'openen', wide: 'divergeren', narrow: 'convergeren', close: 'afsluiten', gather: 'verzamelen', choose: 'kiezen' });
  const [shape] = ofClass(nodes('diamond', draw), 'mc-zone', 'polygon');
  const pts = shape.attrs.points.split(' ').map((p) => p.split(',').map(Number));
  const widest = pts.reduce((a, b) => (b[0] > a[0] ? b : a));
  const ys = pts.map((p) => p[1]);
  assert.ok(widest[1] > Math.min(...ys) && widest[1] < Math.max(...ys));
  refused('diamond', { ...draw, close: undefined }, /close/);
});

test('scrum: from the list through a sprint with its daily round to the increment', () => {
  const draw = labels({ backlog: 'Product Backlog', sprint: 'sprint', daily: 'Daily Scrum', increment: 'Increment' });
  const rings = nodes('scrum', draw).filter((n) => n.tag === 'path' && n.attrs.class === 'mc-arc');
  assert.equal(rings.length, 2);
  refused('scrum', { ...draw, daily: undefined }, /daily/);
});
