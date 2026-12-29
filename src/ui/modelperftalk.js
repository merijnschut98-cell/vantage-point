// The drawings of perf.conversation (talking about a number: the meeting, feedback, agreements). Same pencil and same
// rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, el, path, line, poly, rect, arrow, text, dot, person } from './modeldraw.js';

const box = (x, y, w, h, label, cls = 'mc-cell') => [rect(x, y, w, h, cls), ...text(x + w / 2, y + h / 2, label, { width: w - 10, cls: cls === 'mc-cell-on' ? 'mc-b mc-on' : 'mc-b' })];
const curve = (d, x, y, dx, dy, cls = 'mc-arc', head = 'mc-head') => [path(d, cls), arrow(x, y, dx, dy, head, 10)];

// Two people at one table with the number on it; the guess and the opinion are in your head only.
export function talktable(m, L) {
  const out = [];
  out.push(el('ellipse', { class: 'mc-ext', cx: 66, cy: 34, rx: 64, ry: 30 }), ...text(66, 34, `${L(m.guess)} ?`, { width: 120, cls: 'mc-b' }));
  out.push(el('ellipse', { class: 'mc-ext', cx: 214, cy: 34, rx: 64, ry: 30 }), ...text(214, 34, L(m.view), { width: 116, cls: 'mc-b' }));
  out.push(dot(56, 74, 5, 'mc-head-m'), dot(46, 90, 3.5, 'mc-head-m'), dot(38, 104, 2.5, 'mc-head-m'));
  out.push(dot(172, 68, 5, 'mc-head-m'), dot(132, 82, 4, 'mc-head-m'), dot(92, 94, 3, 'mc-head-m'), dot(62, 106, 2.5, 'mc-head-m'));
  out.push(...person(32, 134), ...person(268, 134), ...text(32, 166, L(m.you), { width: 60, cls: 'mc-b' }), ...text(258, 166, L(m.other), { width: 80, cls: 'mc-b' }));
  out.push(rect(108, 112, 84, 56, 'mc-gap', 4), rect(108, 112, 84, 56, 'mc-frame', 4));
  [22, 34, 16, 28].forEach((h, i) => out.push(rect(120 + i * 17, 160 - h, 10, h, 'mc-bin', 1)));
  out.push(line(70, 172, 230, 172, 'mc-spine'), line(86, 174, 86, 204, 'mc-stop'), line(214, 174, 214, 204, 'mc-stop'));
  out.push(line(48, 130, 96, 137, 'mc-arc'), arrow(106, 138, 1, 0.15), line(252, 130, 204, 137, 'mc-arc'), arrow(194, 138, -1, 0.15));
  out.push(...box(96, 214, 108, 36, L(m.fact), 'mc-cell-on'), line(150, 168, 150, 214, 'mc-link'));
  return [out, 254];
}

// Three steps of the meeting, and the way back: the next one starts with the actions of this one.
export function talkround(m, L) {
  const node = (x, y, label, sub, on) => [rect(x, y, 136, 70, on ? 'mc-cell-on' : 'mc-cell', 10), ...text(x + 68, y + 20, L(label), { width: 128, cls: on ? 'mc-b mc-on' : 'mc-b' }), ...text(x + 68, y + 48, L(sub), { width: 128, font: 13, cls: on ? 'mc-s mc-on' : 'mc-s' })];
  const out = [...node(82, 2, m.facts, m.factsAsk, true), ...node(162, 160, m.cause, m.causeAsk), ...node(2, 160, m.deal, m.dealAsk)];
  out.push(...curve('M220 46Q272 76 252 148', 248, 158, -0.35, 1), ...curve('M178 232Q150 258 124 238', 118, 232, -0.8, -0.8));
  out.push(...curve('M48 156Q28 84 70 46', 80, 40, 1, -0.7, 'mc-hop', 'mc-head-on'));
  out.push(...text(150, 116, L(m.next), { width: 150, cls: 'mc-m' }));
  return [out, 254];
}

// The same eight weeks twice: a cause seen once, and one that keeps coming back.
export function talkrepeat(m, L) {
  const out = [];
  const row = (y, head, then, marked) => {
    out.push(...text(2, y, L(head), { width: 296, anchor: 'start', cls: 'mc-b' }));
    for (let i = 0; i < 8; i += 1) {
      const on = marked.includes(i);
      out.push(rect(2 + i * 37.3, y + 16, 34, 34, on ? 'mc-cell-on' : 'mc-cell', 4));
      if (on) out.push(dot(19 + i * 37.3, y + 33, 5, 'mc-head-bone'));
    }
    out.push(...text(2, y + 70, `→ ${L(then)}`, { width: 296, anchor: 'start', cls: 'mc-m' }));
  };
  row(12, m.once, m.note, [2]);
  row(130, m.again, m.agree, [0, 1, 2, 3, 4, 5, 6, 7]);
  out.push(...text(298, 226, L(m.weeks), { width: 200, anchor: 'end', cls: 'mc-m' }), line(2, 110, 298, 110, 'mc-thin'));
  return [out, 236];
}

// A talk that is stuck, and four ways out: go on, go and look, stop and set a time, the two of you.
export function talkfork(m, L) {
  need(m.ways.length === 4, 'ways: exactly four');
  const out = [rect(80, 118, 140, 54, 'mc-cell-on', 27), ...text(150, 145, L(m.stuck), { width: 132, cls: 'mc-b mc-on' })];
  const at = [[75, 40], [225, 40], [75, 250], [225, 250]];
  at.forEach(([x, y], i) => {
    const up = i < 2;
    out.push(rect(x - 73, y - 38, 146, 96, 'mc-zone', 10));
    out.push(...text(x, y + 32, L(m.ways[i]), { width: 138, cls: 'mc-b' }));
    out.push(line(i % 2 ? 190 : 110, up ? 118 : 172, x, up ? y + 66 : y - 46, 'mc-arc'), arrow(x, up ? y + 60 : y - 40, x - (i % 2 ? 190 : 110), up ? -20 : 20));
  });
  // the four signs: an arrow on, an eye, a clock, two people
  out.push(line(52, 32, 88, 32, 'mc-spine'), arrow(100, 32, 1, 0, 'mc-head', 14));
  out.push(path('M201 32q24 -28 48 0q-24 28 -48 0Z', 'mc-frame'), dot(225, 32, 7, 'mc-head'));
  out.push(dot(75, 242, 17, 'mc-frame'), line(75, 242, 75, 231, 'mc-stop'), line(75, 242, 84, 246, 'mc-stop'));
  out.push(...person(211, 243), ...person(239, 243));
  return [out, 312];
}

// Your side and theirs, with a line between them; health stands under both.
export function talkline(m, L) {
  need(m.asks.length === 3, 'asks: exactly three questions');
  const out = [...box(2, 4, 130, 34, L(m.you), 'mc-cell-on'), ...box(168, 4, 130, 34, L(m.them), 'mc-cell-on')];
  out.push(line(150, 2, 150, 216, 'mc-dash'));
  out.push(...box(2, 50, 130, 54, L(m.work)), ...box(168, 50, 130, 36, L(m.person)));
  let y = 98;
  for (const ask of m.asks) {
    out.push(rect(168, y, 130, 38, 'mc-gap', 6), rect(168, y, 130, 38, 'mc-frame', 6), ...text(233, y + 19, L(ask), { width: 126, font: 13, cls: 'mc-s' }));
    y += 42;
  }
  out.push(...curve('M58 114Q70 178 154 180', 164, 179, 1, -0.15), ...text(58, 196, L(m.over), { width: 110, cls: 'mc-m' }));
  out.push(rect(2, 230, 296, 44, 'mc-ext', 8), ...text(150, 252, L(m.health), { width: 284, cls: 'mc-b' }));
  return [out, 278];
}

// From the task to the person: the help of feedback runs down. A sketch of the finding, without numbers.
export function talkfocus(m, L) {
  const out = [...text(2, 14, L(m.help), { width: 280, anchor: 'start', cls: 'mc-m' })];
  out.push(poly([[2, 32], [298, 120], [298, 132], [2, 132]], 'mc-zone'), line(2, 32, 298, 120, 'mc-curve'), line(2, 132, 298, 132, 'mc-axis'));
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
  out.push(rect(74, 232, 152, 36, 'mc-lost', 8), ...text(150, 250, L(m.other), { width: 140, cls: 'mc-m' }), line(80, 262, 220, 238, 'mc-stop'));
  return [out, 272];
}

// Number, crew, action and back to the number: a ring, with the four places where it breaks. breaks: 4, numbered.
export function talkloop(m, L) {
  need(m.breaks.length === 4, 'breaks: exactly four');
  const mark = (x, y, n) => [dot(x, y, 12, 'mc-warn'), ...text(x, y, String(n), { width: 20, cls: 'mc-b' })];
  const out = [...box(98, 2, 104, 36, L(m.number), 'mc-cell-on'), ...box(188, 112, 104, 36, L(m.crew), 'mc-cell-on'), ...box(8, 112, 104, 36, L(m.act), 'mc-cell-on')];
  out.push(...curve('M204 20Q252 40 244 100', 242, 110, -0.15, 1), ...curve('M224 150Q150 204 76 156', 66, 150, -1, -0.6), ...curve('M54 110Q50 40 86 24', 96, 20, 1, -0.4));
  out.push(...mark(243, 56, 1), ...mark(266, 130 - 32, 2), ...mark(150, 178, 3), ...mark(55, 58, 4));
  m.breaks.forEach((b, i) => out.push(...mark(16, 210 + i * 26, i + 1), ...text(38, 210 + i * 26, L(b), { width: 258, anchor: 'start', cls: 'mc-b' })));
  return [out, 304];
}

// An observation sheet: three things to note, each with strokes or a line to write on.
export function talktally(m, L) {
  need(m.rows.length === 3, 'rows: exactly three');
  const out = [rect(2, 16, 296, 278, 'mc-gap', 10), rect(2, 16, 296, 278, 'mc-frame', 10), rect(116, 6, 68, 20, 'mc-cell-on', 5), ...text(150, 46, L(m.title), { width: 280, cls: 'mc-b' })];
  m.rows.forEach((r, i) => {
    const top = 70 + i * 72;
    out.push(line(14, top, 286, top, 'mc-thin'), ...text(16, top + 20, L(r), { width: 272, anchor: 'start', cls: 'mc-b' }));
  });
  const strokes = (x, y, n) => Array.from({ length: n }, (_, i) => line(x + i * 9, y, x + i * 9 - 3, y + 18, 'mc-bone'));
  out.push(...strokes(22, 112, 4), line(16, 126, 54, 114, 'mc-bone'), ...strokes(70, 112, 3));
  out.push(path('M20 190q10 -10 20 0t20 0t20 0t20 0t20 0t20 0', 'mc-wave'), line(16, 198, 276, 198, 'mc-thin'));
  out.push(rect(20, 260, 22, 22, 'mc-frame', 3), path('M25 270l5 6l9 -12', 'mc-arc'), rect(56, 260, 22, 22, 'mc-frame', 3));
  return [out, 298];
}

// One line on the action board, vague and then with its three things filled in.
export function talkaction(m, L) {
  need(m.fields.length === 3 && m.filled.length === 3, 'fields and filled: exactly three');
  const out = [...box(2, 4, 296, 36, L(m.vague), 'mc-zone')];
  out.push(...[0, 1, 2].map((i) => rect(2 + i * 101, 48, 94, 30, 'mc-lost', 5)), ...[0, 1, 2].flatMap((i) => text(49 + i * 101, 63, '?', { width: 30, cls: 'mc-m' })));
  out.push(line(150, 90, 150, 104, 'mc-arc'), arrow(150, 114, 0, 1));
  m.fields.forEach((f, i) => {
    const y = 122 + i * 56;
    out.push(rect(2, y, 120, 48, 'mc-cell-on', 6), ...text(62, y + 24, L(f), { width: 112, cls: 'mc-b mc-on' }));
    out.push(rect(128, y, 170, 48, 'mc-cell', 6), ...text(213, y + 24, L(m.filled[i]), { width: 160, cls: 'mc-b' }));
  });
  return [out, 284];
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
  out.push(...text(150, 196, L(m.detour), { width: 280, cls: 'mc-b' }), ...text(2, 68, L(m.now), { width: 60, anchor: 'start', cls: 'mc-m' }), ...text(298, 130, L(m.goal), { width: 64, anchor: 'end', cls: 'mc-m' }));
  return [out, 224];
}

// Above, everything runs through you; below, they ask each other and you stand aside.
export function talknet(m, L) {
  const team = (y) => [[50, y], [116, y + 30], [184, y + 30], [250, y]];
  const out = [...text(2, 12, L(m.chase), { width: 296, anchor: 'start', cls: 'mc-b' })];
  const up = team(92);
  out.push(...up.map(([x, y]) => line(150, 50, x, y - 8, 'mc-arc')), ...up.map(([x, y]) => arrow(x, y - 12, x - 150, y - 62)));
  out.push(dot(150, 44, 15, 'mc-cell-on'), ...text(184, 44, L(m.you), { width: 110, anchor: 'start', cls: 'mc-b' }), ...up.flatMap(([x, y]) => person(x, y)));
  out.push(line(2, 142, 298, 142, 'mc-thin'), ...text(2, 160, L(m.each), { width: 296, anchor: 'start', cls: 'mc-b' }));
  const low = team(196);
  low.forEach((a, i) => low.slice(i + 1).forEach((b) => out.push(line(a[0], a[1], b[0], b[1], 'mc-arc'))));
  out.push(...low.flatMap(([x, y]) => [dot(x, y, 14, 'mc-gap'), ...person(x, y)]));
  out.push(dot(24, 262, 12, 'mc-ext'), ...text(44, 262, L(m.you), { width: 50, anchor: 'start', cls: 'mc-b' }));
  return [out, 280];
}
