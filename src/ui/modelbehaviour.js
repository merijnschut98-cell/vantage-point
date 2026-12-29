// Drawings for the model cards of perf.behaviour: what a number does to people, pay, bad news and a blame culture. Same
// pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, el, path, line, rect, arrow, poly, text, wrap, dot, person } from './modeldraw.js';

const B = 'mc-b';
const small = (x, y, label, o = {}) => text(x, y, label, { font: 13, ...o, cls: o.cls ? `mc-s ${o.cls}` : 'mc-s' });
const box = (x, y, w, h, label, on, o = {}) => [rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h / 2, label, { width: w - 10, ...o, cls: on ? 'mc-b mc-on' : 'mc-b' })];
const down = (x, y0, y1) => [line(x, y0, x, y1 - 9, 'mc-arc'), arrow(x, y1, 0, 1, 'mc-head', 11)];

// The same working day twice, the two bars equally long: the counted work grows, the rest gets less.
export function behaveday(m, L) {
  need(m.before > 0 && m.after > m.before && m.after < 1, 'the counted share grows');
  const out = [];
  const bar = (y, head, share) => {
    const w = 296 * share;
    out.push(...text(2, y, L(head), { width: 296, anchor: 'start', cls: 'mc-m' }));
    out.push(rect(2, y + 14, w - 3, 66, 'mc-cell-on'), ...text(2 + (w - 3) / 2, y + 47, L(m.counted), { width: w - 10, cls: 'mc-b mc-on' }));
    out.push(rect(2 + w, y + 14, 296 - w, 66, 'mc-ext'), ...text(2 + w + (296 - w) / 2, y + 47, L(m.rest), { width: 296 - w - 6, cls: B }));
  };
  bar(12, m.first, m.before);
  bar(134, m.then, m.after);
  out.push(...text(150, 244, L(m.note), { width: 290, cls: B }));
  return [out, 262];
}

// Two panels. Before the number is a target it moves with the work; after that the number climbs and the work stays.
export function behavesplit(m, L) {
  const out = [];
  const lines = [['M20 84L90 70L160 58L276 34', 'M20 98L90 84L160 72L276 48'], ['M20 84L90 66L160 46L276 22', 'M20 98L90 94L160 98L276 102']];
  need(m.panels.length === 2, 'two panels');
  m.panels.forEach((p, i) => {
    const y = 2 + i * 150;
    out.push(rect(2, y, 296, 138, i ? 'mc-zone' : 'mc-frame', 6), ...text(14, y + 18, L(p), { width: 276, anchor: 'start', cls: B }));
    out.push(el('g', { transform: `translate(0 ${y + 22})` }, [path(lines[i][0], 'mc-curve'), path(lines[i][1], 'mc-dash')]));
  });
  out.push(line(16, 316, 48, 316, 'mc-curve'), ...small(56, 316, L(m.number), { width: 90, anchor: 'start' }));
  out.push(line(152, 316, 184, 316, 'mc-dash'), ...small(192, 316, L(m.work), { width: 108, anchor: 'start' }));
  return [out, 334];
}

// Four ways side by side, two by two, under the period that is measured.
export function behaveways(m, L) {
  need(m.ways.length === 4, 'four ways');
  const out = [...box(2, 2, 296, 40, L(m.top), true)];
  m.ways.forEach((w, i) => {
    const x = 2 + (i % 2) * 150;
    const y = 58 + Math.floor(i / 2) * 134;
    out.push(rect(x, y, 146, 124, 'mc-cell'), ...text(x + 73, y + 98, L(w), { width: 138, cls: B }));
    const cx = x + 73;
    const cy = y + 40;
    if (i === 0) out.push(rect(cx - 46, cy - 18, 56, 36, 'mc-frame', 3), line(cx - 4, cy, cx + 38, cy, 'mc-arc'), arrow(cx + 46, cy, 1, 0, 'mc-head', 11));
    if (i === 1) for (let j = 0; j < 4; j += 1) out.push(j % 2 ? rect(cx - 46 + j * 25, cy - 14, 18, 28, 'mc-ext', 3) : rect(cx - 46 + j * 25, cy - 8, 18, 16, 'mc-node-on', 3));
    if (i === 2) out.push(line(cx - 44, cy + 12, cx + 44, cy + 12, 'mc-dash'), line(cx - 44, cy - 12, cx + 44, cy - 12, 'mc-spine'), line(cx, cy + 6, cx, cy - 4, 'mc-arc'), arrow(cx, cy - 10, 0, -1, 'mc-head', 9));
    if (i === 3) out.push(rect(cx - 22, cy - 22, 44, 44, 'mc-ext', 4), ...text(cx, cy, '?', { width: 20, cls: 'mc-big' }));
  });
  return [out, 318];
}

// Three boxes downwards, the arrows between them: one thing brings the next.
export function behavechain(m, L) {
  need(m.steps.length === 3, 'three steps');
  const out = [];
  m.steps.forEach((s, i) => {
    const y = 2 + i * 108;
    out.push(...box(20, y, 260, 70, L(s), i === 2));
    if (i < 2) out.push(...down(150, y + 70, y + 108));
  });
  return [out, 290];
}

// One number on top, two uses below it: one looks at the work, the other at the people.
export function behavetwouses(m, L) {
  const out = [...box(70, 2, 160, 48, L(m.number), true), path('M150 50V70H74V90', 'mc-arc'), path('M150 70H226V90', 'mc-arc'), arrow(74, 98, 0, 1, 'mc-head', 11), arrow(226, 98, 0, 1, 'mc-head', 11)];
  [[m.left, 2], [m.right, 154]].forEach(([s, x], i) => {
    const cx = x + 72;
    out.push(rect(x, 100, 144, 210, 'mc-cell'), ...text(cx, 124, L(s.name), { width: 138, cls: B }), ...text(cx, 168, L(s.aim), { width: 136 }));
    if (!i) out.push(el('circle', { class: 'mc-frame', cx: cx - 8, cy: 242, r: 26 }), line(cx + 11, 261, cx + 32, 282, 'mc-spine'), dot(cx - 8, 242, 7, 'mc-dot-on'));
    else out.push(...person(cx - 24, 252), ...person(cx + 24, 252));
  });
  return [out, 312];
}

// The number in the middle of the page, with two things beside it that look where it does not.
export function behaveguards(m, L) {
  const out = [...box(60, 2, 180, 50, L(m.number), true)];
  out.push(path('M110 52V74H74V96', 'mc-arc'), path('M190 52V74H226V96', 'mc-arc'), arrow(74, 104, 0, 1, 'mc-head', 11), arrow(226, 104, 0, 1, 'mc-head', 11));
  [[m.second, m.shows, 2], [m.spot, m.sees, 154]].forEach(([name, what, x]) => {
    out.push(rect(x, 106, 144, 130, 'mc-cell'), ...text(x + 72, 134, L(name), { width: 138, cls: B }), ...text(x + 72, 188, L(what), { width: 132 }));
  });
  return [out, 238];
}

// A line of time: start, a dashed place where you may stop early, and the end date with its three choices.
export function behavetrial(m, L) {
  need(m.choices.length === 3, 'three choices');
  const out = [line(16, 70, 284, 70, 'mc-spine'), dot(16, 70, 7, 'mc-head'), dot(284, 70, 8, 'mc-head-on')];
  out.push(...text(2, 44, L(m.start), { width: 100, anchor: 'start', cls: B }), ...text(298, 44, L(m.end), { width: 120, anchor: 'end', cls: B }));
  out.push(line(130, 40, 130, 124, 'mc-stop'), ...text(130, 22, L(m.stop), { width: 110, cls: B }), ...text(130, 144, L(m.early), { width: 180, cls: 'mc-m' }));
  out.push(...down(284, 80, 190));
  m.choices.forEach((c, i) => out.push(...box(2 + i * 101, 192, 94, 48, L(c), false)));
  out.push(path('M284 180H49V192', 'mc-link'), line(150, 180, 150, 192, 'mc-link'));
  return [out, 242];
}

// Coming late, read two ways: something you owe a person, or something you buy.
export function behaveprice(m, L) {
  need(m.panels.length === 2, 'two panels');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 150;
    out.push(rect(2, y, 296, 130, i ? 'mc-zone' : 'mc-frame', 6), ...text(14, y + 20, L(p.head), { width: 276, anchor: 'start', cls: 'mc-m' }));
    out.push(...text(196, y + 78, L(p.means), { width: 188, cls: B }));
    if (!i) out.push(...person(34, y + 80), ...person(76, y + 80, 'mc-ext-solid'));
    else out.push(poly([[24, y + 56], [72, y + 56], [92, y + 78], [72, y + 100], [24, y + 100]], 'mc-cell-on'), el('circle', { class: 'mc-gap', cx: 78, cy: y + 78, r: 5 }), ...text(46, y + 78, '€', { width: 30, cls: 'mc-big mc-on' }));
  });
  return [out, 282];
}

// A list of questions or reasons, one a row, with a number or a plain dot in front.
export function behaverows(m, L) {
  need(m.rows.length >= 3 && m.rows.length <= 5, 'three to five rows');
  const out = [];
  if (m.head) out.push(...text(2, 14, L(m.head), { width: 296, anchor: 'start', cls: 'mc-m' }));
  const top = m.head ? 32 : 2;
  m.rows.forEach((r, i) => {
    const y = top + i * 60;
    out.push(rect(2, y, 296, 52, 'mc-cell'), el('circle', { class: 'mc-dot-on', cx: 28, cy: y + 26, r: m.numbered ? 15 : 7 }));
    if (m.numbered) out.push(...text(28, y + 26, String(i + 1), { width: 24, cls: 'mc-b mc-on' }));
    out.push(...text(52, y + 26, L(r), { width: 240, anchor: 'start', cls: B }));
  });
  return [out, top + m.rows.length * 60 - 8];
}

// Money against the score with one jump at the threshold: far below, just below and well above it.
export function behavethreshold(m, L) {
  const out = [line(20, 214, 292, 214, 'mc-axis'), line(20, 214, 20, 30, 'mc-axis')];
  out.push(path('M20 206H170', 'mc-curve'), path('M170 206V70', 'mc-dash'), path('M170 70H288', 'mc-curve'));
  out.push(...text(22, 14, `${L(m.money)} ↑`, { width: 120, anchor: 'start', cls: 'mc-m' }), ...text(292, 232, `${L(m.score)} →`, { width: 150, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(170, 46, L(m.limit), { width: 180, cls: B }));
  [[52, 1], [150, 2], [260, 3]].forEach(([x, n]) => out.push(el('circle', { class: 'mc-dot-on', cx: x, cy: n === 3 ? 70 : 206, r: 11 }), ...text(x, n === 3 ? 70 : 206, String(n), { width: 20, cls: 'mc-b mc-on' })));
  [m.far, m.near, m.above].forEach((t, i) => {
    const y = 252 + i * 34;
    out.push(el('circle', { class: 'mc-dot-on', cx: 16, cy: y, r: 11 }), ...text(16, y, String(i + 1), { width: 20, cls: 'mc-b mc-on' }), ...text(36, y, L(t), { width: 262, anchor: 'start' }));
  });
  return [out, 334];
}

// Two things that each say something else about the work: what each mostly predicts.
export function behavepredict(m, L) {
  need(m.pairs.length === 2, 'two pairs');
  const out = [...text(150, 14, L(m.note), { width: 296, cls: 'mc-m' })];
  m.pairs.forEach(([from, to], i) => {
    const y = 36 + i * 108;
    out.push(...box(2, y, 122, 78, L(from), false), line(128, y + 39, 164, y + 39, 'mc-arc'), arrow(174, y + 39, 1, 0, 'mc-head', 11), ...box(178, y, 120, 78, L(to), true));
  });
  return [out, 222];
}

// Four choices, each with the case it fits.
export function behavechoice(m, L) {
  need(m.rows.length === 4, 'four choices');
  const out = [];
  m.rows.forEach(([when, what], i) => {
    const y = 2 + i * 72;
    out.push(rect(2, y, 150, 62, 'mc-zone'), ...text(77, y + 31, L(when), { width: 140 }), line(156, y + 31, 168, y + 31, 'mc-arc'), arrow(178, y + 31, 1, 0, 'mc-head', 10), ...box(180, y, 118, 62, L(what), false));
  });
  return [out, 282];
}

// Two columns: what you bring to the table, and what others decide.
export function behavesides(m, L) {
  need(m.left.items.length === 3 && m.right.items.length === 3, 'three items a side');
  const out = [];
  [[m.left, 2, true], [m.right, 154, false]].forEach(([s, x, on]) => {
    out.push(...box(x, 2, 144, 54, L(s.head), on));
    s.items.forEach((t, i) => out.push(rect(x, 64 + i * 66, 144, 58, 'mc-cell'), ...text(x + 72, 93 + i * 66, L(t), { width: 134 })));
  });
  return [out, 256];
}

// Two questions, each with the answer it gets.
export function behavebubbles(m, L) {
  need(m.pairs.length === 2, 'two pairs');
  const out = [];
  m.pairs.forEach((p, i) => {
    const y = 2 + i * 164;
    const on = i === 1;
    out.push(rect(2, y, 244, 64, on ? 'mc-cell-on' : 'mc-cell', 22), poly([[30, y + 62], [56, y + 62], [26, y + 80]], on ? 'mc-head-on' : 'mc-head-m'));
    out.push(...text(124, y + 32, L(p.ask), { width: 224, cls: on ? 'mc-b mc-on' : 'mc-b' }));
    out.push(rect(54, y + 82, 244, 60, 'mc-zone', 22), ...text(176, y + 112, L(p.gets), { width: 224 }));
  });
  return [out, 310];
}

// Time from the first doubt to being sure; the room to do something shrinks along the way.
export function behaveroom(m, L) {
  const out = [poly([[20, 60], [280, 142], [280, 150], [20, 150]], 'mc-zone'), line(20, 60, 280, 142, 'mc-curve'), line(20, 150, 286, 150, 'mc-axis'), arrow(296, 150, 1, 0, 'mc-head-m', 9)];
  out.push(...text(24, 30, L(m.room), { width: 180, anchor: 'start', cls: 'mc-m' }));
  out.push(dot(52, 150, 8, 'mc-head-on'), line(52, 76, 52, 150, 'mc-dash'), ...text(2, 176, L(m.doubt), { width: 130, anchor: 'start', cls: B }), ...text(298, 176, L(m.sure), { width: 120, anchor: 'end', cls: B }));
  out.push(dot(252, 150, 6, 'mc-head'), line(252, 136, 252, 150, 'mc-dash'));
  out.push(...box(2, 208, 140, 54, L(m.early), true), ...box(158, 208, 140, 54, L(m.late), false));
  return [out, 264];
}

// Three people above each other: what comes from above goes on downwards.
export function behavelevels(m, L) {
  need(m.who.length === 3 && m.arrows.length === 2, 'three levels and two arrows');
  const out = [];
  m.who.forEach((w, i) => {
    const y = 2 + i * 118;
    out.push(rect(2, y, 296, 56, i === 1 ? 'mc-cell-on' : 'mc-cell'), ...person(32, y + 26, i === 1 ? 'mc-gap' : 'mc-head'), ...text(166, y + 28, L(w), { width: 220, cls: i === 1 ? 'mc-b mc-on' : 'mc-b' }));
    if (i < 2) out.push(...down(40, y + 58, y + 116), ...text(62, y + 87, L(m.arrows[i]), { width: 230, anchor: 'start' }));
  });
  return [out, 294];
}
