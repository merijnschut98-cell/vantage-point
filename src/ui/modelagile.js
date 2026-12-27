// The drawings of pm.agile and pm.formats (agile, Scrum and group work). Same pencil and same rules as modelshapes.js:
// data in, plain nodes out, colours through the mc- classes.
import { need, r1, el, path, line, poly, rect, arrow, text, wrap } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const small = { cls: 'mc-s', font: 13 };
const has = (m, ...names) => names.forEach((n) => need(m[n], `no label ${n}`));
// An eye: here the users see something that works.
const eye = (x, y) => [el('ellipse', { class: 'mc-ext-solid', cx: x, cy: y, rx: 14, ry: 9 }), dot(x, y, 4, 'mc-head')];
// A round arrow, open at the top.
const ring = (cx, cy, r) => [path(`M${r1(cx + r * 0.5)} ${r1(cy - r * 0.87)}A${r} ${r} 0 1 1 ${r1(cx - r * 0.5)} ${r1(cy - r * 0.87)}`, 'mc-arc'), arrow(cx - r * 0.5 + 5, cy - r * 0.87 - 3, 0.87, -0.5, 'mc-head', 11)];

// Above: one long fall of five phases, seen once at the end. Below: short rounds, seen after each.
export function falls(m, L) {
  need(m.phases.length === 5, 'phases: exactly five');
  has(m, 'waterfall', 'rounds', 'cycle');
  const out = [...text(2, 12, L(m.waterfall), { width: 160, anchor: 'start', cls: 'mc-b' })];
  m.phases.forEach((p, i) => {
    const [x, y] = [2 + i * 45, 28 + i * 34];
    out.push(rect(x, y, 116, 30, 'mc-cell'), ...text(x + 58, y + 15, L(p), { width: 114, cls: 'mc-b' }));
    if (i < 4) out.push(path(`M${x + 116} ${y + 15}H${x + 130}V${y + 32}`, 'mc-link'), arrow(x + 130, y + 35, 0, 1, 'mc-head-m', 8));
  });
  out.push(...eye(150, 179), line(2, 212, 298, 212, 'mc-thin'));
  out.push(...text(2, 230, L(m.rounds), { width: 280, anchor: 'start', cls: 'mc-b' }), ...text(2, 250, L(m.cycle), { width: 296, anchor: 'start', ...small }));
  for (const x of [50, 150, 250]) out.push(...ring(x, 305, 32), ...eye(x, 305));
  for (const x of [91, 191]) out.push(line(x, 305, x + 12, 305, 'mc-link'), arrow(x + 19, 305, 1, 0, 'mc-head-m', 8));
  return [out, 342];
}

// Four pairs: the left one weighs more, the right one is smaller and still there; the beam below tips to the left.
export function balance(m, L) {
  need(m.rows.length === 4, 'rows: exactly four pairs');
  const out = [...text(2, 14, L(m.more), { width: 130, anchor: 'start', cls: 'mc-b' }), ...text(298, 14, L(m.also), { width: 150, anchor: 'end', cls: 'mc-m' })];
  m.rows.forEach(([a, b], i) => {
    const y = 28 + i * 60;
    out.push(rect(2, y, 120, 56, 'mc-cell-on'), ...text(62, y + 28, L(a), { width: 116, cls: 'mc-b mc-on' }));
    out.push(rect(126, y + 9, 172, 38, 'mc-cell'), ...text(212, y + 28, L(b), { width: 170, ...small }));
  });
  out.push(line(20, 298, 280, 274, 'mc-spine'), poly([[150, 288], [166, 312], [134, 312]], 'mc-head'));
  return [out, 314];
}

// Two cakes of three layers: one layer cut off across the whole cake, and one slice through all three.
export function slice(m, L) {
  need(m.layers.length === 3, 'layers: exactly three');
  has(m, 'across', 'down', 'none', 'works');
  const out = [];
  // on: the layer cut off whole
  const cake = (y, on) => m.layers.forEach((l, i) => {
    out.push(rect(2, y + i * 34, 296, 32, i === on ? 'mc-cell-on' : 'mc-zone', 3));
    out.push(...text(14, y + 16 + i * 34, L(l), { width: 140, anchor: 'start', cls: i === on ? 'mc-b mc-on' : 'mc-b' }));
  });
  out.push(...text(2, 14, L(m.across), { width: 280, anchor: 'start', cls: 'mc-b' }));
  cake(28, 2);
  out.push(...text(2, 146, L(m.none), { width: 290, anchor: 'start', cls: 'mc-m' }));
  out.push(...text(2, 188, L(m.down), { width: 280, anchor: 'start', cls: 'mc-b' }));
  cake(202);
  for (let i = 0; i < 3; i++) out.push(rect(192, 202 + i * 34, 74, 32, 'mc-cell-on', 3));
  out.push(arrow(229, 198, 0, 1, 'mc-head', 12), ...text(298, 320, L(m.works), { width: 290, anchor: 'end', cls: 'mc-b' }));
  return [out, 334];
}

// Three around one goal, on the same footing. roles: [name, what they look after].
export function around(m, L) {
  need(m.roles.length === 3, 'roles: exactly three');
  has(m, 'goal');
  const at = [[76, 2], [2, 232], [160, 232]];
  const out = [line(150, 90, 150, 122, 'mc-link'), line(116, 190, 80, 232, 'mc-link'), line(184, 190, 220, 232, 'mc-link')];
  out.push(dot(150, 165, 48, 'mc-cell-on'), ...text(150, 165, L(m.goal), { width: 84, cls: 'mc-b mc-on' }));
  m.roles.forEach(([name, does], i) => {
    const [x, y] = at[i];
    out.push(rect(x, y, 138 + (i ? 0 : 10), 88, 'mc-cell'));
    const cx = x + (i ? 69 : 74);
    out.push(...text(cx, y + 31, L(name), { width: 132, cls: 'mc-b' }), ...text(cx, y + 58, L(does), { width: 130, ...small }));
  });
  return [out, 322];
}

// The sprint as a frame with its four meetings in order: planning, a short one every day, review, retrospective.
export function ruler(m, L) {
  need(m.events.length === 4, 'events: exactly four');
  has(m, 'sprint', 'note');
  const [plan, daily, review, retro] = m.events;
  need(m.events.every((e) => e === daily || daily.hours < e.hours), 'the daily one is the shortest');
  need(plan.hours > review.hours && review.hours > retro.hours, 'planning is longer than the review, the review longer than the retrospective');
  const out = [rect(2, 2, 296, 322, 'mc-frame', 10), ...text(150, 20, L(m.sprint), { width: 280, cls: 'mc-b' })];
  const box = (e, y, h) => out.push(rect(12, y, 276, h, 'mc-cell'), ...text(22, y + h / 2, L(e.name), { width: 190, anchor: 'start', cls: 'mc-b' }), ...text(278, y + h / 2, L(e.time), { width: 70, anchor: 'end', cls: 'mc-b' }));
  box(plan, 38, 64);
  out.push(...text(22, 126, L(daily.name), { width: 190, anchor: 'start', cls: 'mc-b' }), ...text(278, 126, L(daily.time), { width: 70, anchor: 'end', cls: 'mc-b' }));
  for (let i = 0; i < 9; i++) out.push(dot(30 + i * 30, 154, 7, 'mc-node-on'));
  box(review, 176, 50);
  box(retro, 234, 42);
  out.push(...text(150, 298, L(m.note), { width: 270, cls: 'mc-m mc-s', font: 13 }));
  return [out, 326];
}

// Three artefacts, each with the commitment that belongs to it straight below.
export function commits(m, L) {
  need(m.pairs.length === 3, 'pairs: exactly three');
  const out = [...text(2, 14, L(m.top), { width: 280, anchor: 'start', cls: 'mc-m' })];
  m.pairs.forEach(([a, b], i) => {
    const x = 2 + i * 100;
    out.push(rect(x, 28, 96, 78, 'mc-cell'), ...text(x + 48, 67, L(a), { width: 92, cls: 'mc-b' }));
    out.push(line(x + 48, 106, x + 48, 150, 'mc-arc'), arrow(x + 48, 160, 0, 1, 'mc-head', 11));
    out.push(rect(x, 160, 96, 96, 'mc-cell-on'), ...text(x + 48, 208, L(b), { width: 92, cls: 'mc-b mc-on' }));
  });
  out.push(...text(2, 276, L(m.bottom), { width: 290, anchor: 'start', cls: 'mc-m' }));
  return [out, 290];
}

// A story card: three openings, each with a line to fill in and what goes there.
export function storycard(m, L) {
  need(m.blanks.length === 3, 'blanks: exactly three');
  const out = [rect(2, 2, 296, 252, 'mc-frame', 10)];
  m.blanks.forEach(([start, hint], i) => {
    const y = 40 + i * 78;
    out.push(...text(18, y, L(start), { width: 100, anchor: 'start', cls: 'mc-big' }), line(112, y + 12, 280, y + 12, 'mc-rule'), ...text(196, y + 30, L(hint), { width: 160, cls: 'mc-m' }));
  });
  return [out, 256];
}

// Points finished in six sprints as bars, and the band their tops lie in, from the lowest to the highest: a range, not one line.
export function velocity(m, L) {
  need(m.values.length === 6 && m.values.every((v) => Number.isInteger(v) && v > 0), 'values: six whole numbers of points');
  const [lo, hi] = [Math.min(...m.values), Math.max(...m.values)];
  need(hi > lo, 'a range needs a difference between the lowest and the highest');
  need(lo * 3 >= hi, 'the lowest bar has no room for its number');
  const y0 = 250;
  const Y = (v) => r1(y0 - (v * 180) / hi);
  const X = (i) => 14 + i * 48;
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' }), rect(2, Y(hi), 296, Y(lo) - Y(hi), 'mc-wait', 0)];
  out.push(...text(298, Y(hi) - 14, `${L(m.band)} ${lo}\u2013${hi}`, { width: 200, anchor: 'end', cls: 'mc-b' }));
  m.values.forEach((v, i) => out.push(rect(X(i), Y(v), 32, y0 - Y(v), 'mc-cell-on', 2), ...text(X(i) + 16, y0 - 18, String(v), { cls: 'mc-b mc-on' }), ...text(X(i) + 16, y0 + 16, String(i + 1), small)));
  out.push(line(2, y0, 298, y0, 'mc-axis'), ...text(298, y0 + 40, `${L(m.x)} →`, { width: 120, anchor: 'end', cls: 'mc-m' }));
  return [out, y0 + 52];
}

// Eight people in four rows: alone, in pairs, in fours, all together.
export function joins(m, L) {
  need(m.steps.length === 4, 'steps: exactly four');
  const out = [];
  [1, 2, 4, 8].forEach((size, row) => {
    const y = 2 + row * 78;
    out.push(...text(2, y + 14, L(m.steps[row]), { width: 230, anchor: 'start', cls: 'mc-b' }), ...text(298, y + 46, row < 3 ? String(size) : 'All', { width: 40, anchor: 'end', cls: 'mc-big' }));
    const step = 32;
    const x0 = 18;
    // one plate under each group of this size
    for (let g = 0; g < 8 / size; g++) out.push(rect(x0 + g * size * step - 14, y + 30, (size - 1) * step + 28, 34, 'mc-zone', 17));
    for (let i = 0; i < 8; i++) out.push(dot(x0 + i * step, y + 47, 10, 'mc-head'));
  });
  return [out, 312];
}

// A diamond from top to bottom: open, one idea becomes many, open dots drop out while choosing, close.
export function diamond(m, L) {
  has(m, 'open', 'wide', 'narrow', 'close', 'gather', 'choose');
  const c = 90;
  const out = [poly([[c, 32], [c + 88, 170], [c, 308], [c - 88, 170]], 'mc-zone'), line(c - 88, 170, c + 88, 170, 'mc-dash')];
  // One row of ideas a line: 1 is kept, 0 drops out.
  for (const [y, row] of [[64, [1]], [90, [1, 1]], [118, [1, 1, 1, 1]], [146, [1, 1, 1, 1, 1, 1]], [194, [1, 0, 1, 0, 0, 1]], [222, [1, 0, 1]], [250, [1, 1]]]) {
    row.forEach((on, i) => out.push(dot(c + (i - (row.length - 1) / 2) * 20, y, on ? 6 : 5.5, on ? 'mc-head' : 'mc-ghost')));
  }
  out.push(...text(c, 14, L(m.open), { width: 170, cls: 'mc-b' }), ...text(c, 326, L(m.close), { width: 170, cls: 'mc-b' }));
  out.push(...text(184, 98, L(m.wide), { width: 114, anchor: 'start', cls: 'mc-b' }), ...text(184, 117, L(m.gather), { width: 114, anchor: 'start', ...small }));
  out.push(...text(184, 218, L(m.narrow), { width: 114, anchor: 'start', cls: 'mc-b' }), ...text(184, 237, L(m.choose), { width: 114, anchor: 'start', ...small }));
  return [out, 340];
}

// The list on top, the sprint as a round with the daily round inside it, and what comes out: the increment.
export function scrum(m, L) {
  has(m, 'backlog', 'sprint', 'daily', 'increment');
  const out = [...[0, 1, 2].map((i) => rect(92, 2 + i * 14, 116, 11, i ? 'mc-cell' : 'mc-cell-on', 3)), ...text(150, 56, L(m.backlog), { width: 200, cls: 'mc-b' })];
  out.push(line(150, 68, 150, 80, 'mc-arc'), arrow(150, 92, 0, 1, 'mc-head', 12));
  out.push(...ring(150, 182, 84), ...ring(150, 164, 26), ...text(150, 214, L(m.daily), { width: 130, cls: 'mc-b' }), ...text(12, 112, L(m.sprint), { width: 72, anchor: 'start', cls: 'mc-big' }));
  out.push(line(150, 268, 150, 280, 'mc-arc'), arrow(150, 292, 0, 1, 'mc-head', 12));
  out.push(rect(92, 294, 116, 44, 'mc-cell-on'), ...text(150, 316, L(m.increment), { width: 112, cls: 'mc-b mc-on' }));
  return [out, 340];
}
