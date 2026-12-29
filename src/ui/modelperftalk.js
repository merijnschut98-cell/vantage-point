// The drawings of perf.conversation (talking about a number: the meeting, feedback, agreements). Same pencil and same
// rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, el, path, line, poly, rect, arrow, text, dot, person } from './modeldraw.js';

const box = (x, y, w, h, label, cls = 'mc-cell') => [rect(x, y, w, h, cls), ...text(x + w / 2, y + h / 2, label, { width: w - 10, cls: cls === 'mc-cell-on' ? 'mc-b mc-on' : 'mc-b' })];
const curve = (d, x, y, dx, dy, cls = 'mc-arc', head = 'mc-head') => [path(d, cls), arrow(x, y, dx, dy, head, 10)];

// Two people at one table with the number on it; the guess and the opinion are in one cloud above your head only.
export function talktable(m, L) {
  const out = [el('ellipse', { class: 'mc-ext', cx: 92, cy: 42, rx: 90, ry: 40 }), ...text(92, 31, `${L(m.guess)} ?`, { width: 150, cls: 'mc-b' }), ...text(92, 54, `${L(m.view)} ?`, { width: 150, cls: 'mc-b' })];
  out.push(dot(58, 90, 5, 'mc-head-m'), dot(47, 103, 3.5, 'mc-head-m'), dot(39, 113, 2.5, 'mc-head-m'));
  out.push(...person(32, 136), ...person(268, 136), ...text(32, 160, L(m.you), { width: 50, cls: 'mc-b' }), ...text(264, 168, L(m.other), { width: 72, cls: 'mc-b' }));
  out.push(rect(108, 112, 84, 56, 'mc-gap', 4), rect(108, 112, 84, 56, 'mc-frame', 4));
  [22, 34, 16, 28].forEach((h, i) => out.push(rect(120 + i * 17, 160 - h, 10, h, 'mc-bin', 1)));
  out.push(line(76, 172, 224, 172, 'mc-spine'), line(88, 174, 88, 204, 'mc-stop'), line(212, 174, 212, 204, 'mc-stop'));
  out.push(line(48, 132, 96, 138, 'mc-arc'), arrow(106, 139, 1, 0.12), line(252, 132, 204, 138, 'mc-arc'), arrow(194, 139, -1, 0.12));
  out.push(line(150, 174, 150, 190, 'mc-link'), ...box(98, 190, 104, 36, L(m.fact), 'mc-cell-on'));
  return [out, 230];
}

// Three steps of the meeting, and the way back: the next one starts with the actions of this one.
export function talkround(m, L) {
  const node = (x, y, label, sub, on) => [rect(x, y, 136, 70, on ? 'mc-cell-on' : 'mc-cell', 10), ...text(x + 68, y + 20, L(label), { width: 128, cls: on ? 'mc-b mc-on' : 'mc-b' }), ...text(x + 68, y + 48, L(sub), { width: 128, font: 13, cls: on ? 'mc-s mc-on' : 'mc-s' })];
  const out = [...node(82, 2, m.facts, m.factsAsk, true), ...node(162, 160, m.cause, m.causeAsk), ...node(2, 160, m.deal, m.dealAsk)];
  out.push(...curve('M220 46Q272 76 252 148', 248, 158, -0.35, 1), ...curve('M178 232Q150 258 124 238', 118, 232, -0.8, -0.8));
  out.push(...curve('M48 156Q28 84 70 46', 80, 40, 1, -0.7, 'mc-hop', 'mc-head-on'));
  out.push(...text(50, 112, L(m.next), { width: 76, anchor: 'start', cls: 'mc-m' }));
  return [out, 254];
}

// The same eight weeks twice: a cause seen once, and one that keeps coming back, though not every week.
export function talkrepeat(m, L) {
  const out = [];
  const row = (y, head, then, marked) => {
    out.push(...text(2, y, L(head), { width: 296, anchor: 'start', cls: 'mc-b' }));
    for (let i = 0; i < 8; i += 1) {
      const on = marked.includes(i);
      out.push(rect(2 + i * 37.3, y + 16, 34, 34, on ? 'mc-cell-on' : 'mc-cell', 4));
      if (on) out.push(dot(19 + i * 37.3, y + 33, 5, 'mc-head-bone'));
    }
    out.push(...text(2, y + 68, `→ ${L(then)}`, { width: 296, anchor: 'start' }));
  };
  row(12, m.once, m.note, [2]);
  row(118, m.again, m.agree, [0, 2, 3, 5, 7]);
  out.push(line(2, 210, 228, 210, 'mc-axis'), arrow(238, 210, 1, 0, 'mc-head-m'), ...text(298, 210, L(m.weeks), { width: 60, anchor: 'end', cls: 'mc-m' }));
  return [out, 222];
}

// A talk that is stuck, and four ways out: go on, go and look, stop and set a time, the two of you.
export function talkfork(m, L) {
  need(m.ways.length === 4, 'ways: exactly four');
  const out = [rect(76, 126, 148, 50, 'mc-cell-on', 25), ...text(150, 151, L(m.stuck), { width: 132, cls: 'mc-b mc-on' })];
  [[75, 40], [225, 40], [75, 242], [225, 242]].forEach(([x, y], i) => {
    const [side, up] = [i % 2 ? 1 : -1, i < 2];
    out.push(rect(x - 73, y - 38, 146, 96, 'mc-zone', 10), ...text(x, y + 32, L(m.ways[i]), { width: 138, cls: 'mc-b' }));
    const [x1, y1, x2, y2] = [150 + side * 34, up ? 126 : 176, 150 + side * 52, up ? 101 : 201];
    out.push(line(x1, y1, x2 - side * 4, y2 + (up ? 6 : -6), 'mc-arc'), arrow(x2, y2, x2 - x1, y2 - y1, 'mc-head', 11));
  });
  // the four signs: an arrow on, an eye, a clock, two people
  out.push(line(52, 32, 88, 32, 'mc-spine'), arrow(100, 32, 1, 0, 'mc-head', 14));
  out.push(path('M201 32q24 -28 48 0q-24 28 -48 0Z', 'mc-frame'), dot(225, 32, 7, 'mc-head'));
  out.push(dot(75, 232, 17, 'mc-frame'), line(75, 232, 75, 221, 'mc-stop'), line(75, 232, 84, 236, 'mc-stop'));
  out.push(...person(211, 236), ...person(239, 236));
  return [out, 304];
}

// Five signposts: what it is about, and whose it is. The first is yours; the rest stand below a dashed line.
export function talksign(m, L) {
  need(m.signs.length === 5 && m.signs.every((s) => s.length === 2), 'signs: exactly five, each a subject and a person');
  const out = [line(2, 58, 298, 58, 'mc-dash')];
  m.signs.forEach(([what, who], i) => {
    const y = 2 + i * 52 + (i ? 14 : 0);
    out.push(...box(2, y, 134, 44, L(what)));
    out.push(poly([[142, y], [282, y], [298, y + 22], [282, y + 44], [142, y + 44]], i ? 'mc-ext-solid' : 'mc-cell-on'));
    out.push(...text(214, y + 22, L(who), { width: 136, cls: i ? 'mc-b' : 'mc-b mc-on' }));
  });
  return [out, 272];
}

// From the task to the person: the help of feedback runs down. A sketch of the finding, without numbers.
export function talkfocus(m, L) {
  const out = [...text(2, 14, L(m.help), { width: 280, anchor: 'start', cls: 'mc-m' })];
  out.push(poly([[2, 32], [298, 120], [298, 132], [2, 132]], 'mc-zone'), line(2, 32, 298, 120, 'mc-curve'), line(2, 132, 298, 132, 'mc-axis'), ...text(8, 120, L(m.note), { width: 230, anchor: 'start', cls: 'mc-m' }));
  out.push(line(52, 152, 236, 152, 'mc-arc'), arrow(250, 152, 1, 0, 'mc-head', 12), ...text(150, 170, L(m.attention), { width: 200, cls: 'mc-m' }));
  out.push(...text(2, 196, L(m.task), { width: 140, anchor: 'start', cls: 'mc-b' }), ...text(298, 196, L(m.self), { width: 140, anchor: 'end', cls: 'mc-b' }));
  out.push(...box(2, 212, 140, 62, L(m.taskSay)), ...box(158, 212, 140, 62, L(m.selfSay)));
  return [out, 278];
}

// Weeks as dots: the earlier six beside these six of the same crew, each with its own middle. Another crew is crossed out.
export function talkpast(m, L) {
  need(m.values.length === 12 && Math.min(...m.values.slice(6)) > Math.max(...m.values.slice(0, 6)), 'values: twelve weeks, the last six all above the first six');
  const y = (v) => 190 - v * 1.5;
  const x = (i) => 18 + i * 24 + (i > 5 ? 2 : 0);
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const out = [line(4, 190, 298, 190, 'mc-axis'), line(150, 46, 150, 190, 'mc-lost')];
  m.values.forEach((v, i) => out.push(dot(x(i), y(v), 5, i > 5 ? 'mc-head' : 'mc-head-m')));
  out.push(line(12, y(mean(m.values.slice(0, 6))), 144, y(mean(m.values.slice(0, 6))), 'mc-twig'), line(156, y(mean(m.values.slice(6))), 292, y(mean(m.values.slice(6))), 'mc-arc'));
  out.push(...text(78, 208, L(m.before), { width: 136, cls: 'mc-b' }), ...text(224, 208, L(m.now), { width: 136, cls: 'mc-b' }), ...text(150, 14, L(m.title), { width: 290, cls: 'mc-b' }));
  out.push(rect(68, 232, 164, 36, 'mc-lost', 8), line(82, 243, 96, 257, 'mc-stop'), line(96, 243, 82, 257, 'mc-stop'), ...text(164, 250, L(m.other), { width: 124, cls: 'mc-m' }));
  return [out, 272];
}

// Number, crew, action and back to the number: a ring, with the four places where it breaks. breaks: 4,
// numbered along the ring: on the way to the crew, at the crew, on the way to action, on the way back to the number.
export function talkloop(m, L) {
  need(m.breaks.length === 4, 'breaks: exactly four');
  const mark = (x, y, n) => [dot(x, y, 12, 'mc-warn'), ...text(x, y, String(n), { width: 20, cls: 'mc-b' })];
  const out = [...box(98, 2, 104, 36, L(m.number), 'mc-cell-on'), ...box(176, 112, 104, 36, L(m.crew), 'mc-cell-on'), ...box(8, 112, 104, 36, L(m.act), 'mc-cell-on')];
  out.push(...curve('M204 20Q252 40 244 100', 242, 110, -0.15, 1), ...curve('M224 150Q150 204 76 156', 66, 150, -1, -0.6), ...curve('M54 110Q50 40 86 24', 96, 20, 1, -0.4));
  out.push(...mark(243, 56, 1), ...mark(286, 130, 2), ...mark(150, 178, 3), ...mark(55, 58, 4));
  m.breaks.forEach((b, i) => out.push(...mark(16, 212 + i * 28, i + 1), ...text(38, 212 + i * 28, L(b), { width: 258, anchor: 'start', cls: 'mc-b' })));
  return [out, 310];
}

// An observation sheet, filled in: strokes for who talks, the first words at red, and yes or no for something new.
export function talktally(m, L) {
  need(m.rows.length === 3 && m.who.length === 2, 'rows: exactly three, who: exactly two');
  const out = [rect(2, 16, 296, 288, 'mc-gap', 10), rect(2, 16, 296, 288, 'mc-frame', 10), rect(116, 6, 68, 20, 'mc-cell-on', 5), ...text(150, 44, L(m.title), { width: 280, cls: 'mc-m' })];
  const tops = [62, 146, 214];
  m.rows.forEach((r, i) => out.push(line(14, tops[i], 286, tops[i], 'mc-thin'), ...text(16, tops[i] + (i < 2 ? 17 : 26), L(r), { width: 272, anchor: 'start', cls: 'mc-b' })));
  const fives = (x, y, n) => Array.from({ length: n }, (_, k) => [0, 1, 2, 3].map((i) => line(x + k * 40 + i * 7, y - 9, x + k * 40 + i * 7 - 2, y + 9, 'mc-bone')).concat(line(x + k * 40 - 5, y + 5, x + k * 40 + 26, y - 5, 'mc-bone'))).flat();
  m.who.forEach((w, i) => out.push(...text(16, 104 + i * 25, L(w), { width: 130, anchor: 'start' })));
  out.push(...fives(158, 104, 3), ...[0, 1, 2].map((i) => line(158 + i * 7, 120, 156 + i * 7, 138, 'mc-bone')));
  out.push(...text(16, 190, L(m.quote), { width: 272, anchor: 'start' }));
  const tickbox = (x, l, on) => [rect(x, 270, 20, 20, 'mc-frame', 3), ...(on ? [line(x + 4, 274, x + 16, 286, 'mc-bone'), line(x + 16, 274, x + 4, 286, 'mc-bone')] : []), ...text(x + 28, 281, L(l), { width: 60, anchor: 'start' })];
  out.push(...tickbox(18, m.yes, false), ...tickbox(108, m.no, true));
  return [out, 308];
}

// A vague line on the action board: three questions stay open, and behind each one what was filled in.
export function talkaction(m, L) {
  need(m.fields.length === 3 && m.filled.length === 3, 'fields and filled: exactly three');
  const out = [...box(2, 4, 296, 38, L(m.vague), 'mc-zone')];
  m.fields.forEach((f, i) => {
    const y = 56 + i * 58;
    out.push(...box(2, y, 108, 48, L(f)), rect(116, y + 9, 30, 30, 'mc-lost', 5), ...text(131, y + 24, '?', { width: 24, cls: 'mc-m' }));
    out.push(line(150, y + 24, 158, y + 24, 'mc-arc'), arrow(167, y + 24, 1, 0), ...box(172, y, 126, 48, L(m.filled[i]), 'mc-cell-on'));
  });
  return [out, 224];
}

// A yes as a stool: it only stands on three legs.
export function talkstool(m, L) {
  need(m.legs.length === 3, 'legs: exactly three');
  const out = [rect(40, 24, 220, 40, 'mc-cell-on', 12), ...text(150, 44, L(m.seat), { width: 210, cls: 'mc-big mc-on' })];
  [[78, 50], [150, 150], [222, 250]].forEach(([top, foot], i) => {
    const [name, ask] = m.legs[i];
    out.push(line(top, 66, foot, 176, 'mc-spine'), ...text(foot, 198, L(name), { width: 94, cls: 'mc-b' }), ...text(foot, 232, L(ask), { width: 92, font: 13, cls: 'mc-s mc-m' }));
  });
  out.push(line(14, 178, 286, 178, 'mc-axis'));
  return [out, 264];
}

// The road to the day, a block on it, and the way round that was chosen beforehand.
export function talkdetour(m, L) {
  const out = [dot(18, 92, 8, 'mc-head'), line(28, 92, 120, 92, 'mc-spine'), line(180, 92, 258, 92, 'mc-lost'), line(268, 40, 268, 100, 'mc-stop'), poly([[268, 40], [298, 50], [268, 62]], 'mc-head')];
  out.push(...[0, 1, 2].map((i) => line(132 + i * 18, 70, 122 + i * 18, 114, 'mc-stop')), line(116, 70, 186, 70, 'mc-stop'), line(116, 114, 186, 114, 'mc-stop'));
  out.push(...text(150, 30, L(m.block), { width: 190, cls: 'mc-b' }));
  out.push(...curve('M88 98C96 190 224 190 262 106', 264, 100, 0.35, -1, 'mc-hop', 'mc-head-on'));
  out.push(...text(150, 196, L(m.detour), { width: 280, cls: 'mc-b' }), ...text(2, 68, L(m.now), { width: 60, anchor: 'start', cls: 'mc-m' }), ...text(298, 28, L(m.goal), { width: 64, anchor: 'end', cls: 'mc-m' }));
  return [out, 224];
}

// Above, every line starts with you; below, each pair of the team has its own line and you stand beside them.
export function talknet(m, L) {
  const out = [...text(2, 12, L(m.chase), { width: 296, anchor: 'start', cls: 'mc-b' })];
  const up = [[40, 100], [112, 128], [188, 128], [260, 100]];
  for (const [x, y] of up) {
    const [dx, dy] = [x - 150, y - 8 - 50];
    const k = 1 - 14 / Math.hypot(dx, dy);
    out.push(line(150, 50, 150 + dx * (k - 0.07), 50 + dy * (k - 0.07), 'mc-arc'), arrow(150 + dx * k, 50 + dy * k, dx, dy), ...person(x, y));
  }
  out.push(dot(150, 44, 15, 'mc-cell-on'), ...text(174, 40, L(m.you), { width: 110, anchor: 'start', cls: 'mc-b' }));
  out.push(line(2, 152, 298, 152, 'mc-thin'), ...text(2, 170, L(m.each), { width: 296, anchor: 'start', cls: 'mc-b' }));
  const low = [[40, 208], [172, 208], [40, 268], [172, 268]];
  low.forEach((a, i) => low.slice(i + 1).forEach((b) => out.push(line(a[0], a[1], b[0], b[1], 'mc-arc'))));
  out.push(...low.flatMap(([x, y]) => [dot(x, y, 17, 'mc-gap'), ...person(x, y)]));
  out.push(dot(256, 230, 15, 'mc-ext'), ...text(256, 258, L(m.you), { width: 60, cls: 'mc-b' }));
  return [out, 290];
}
