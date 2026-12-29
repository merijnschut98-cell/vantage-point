// The model cards of perf.goals: goals, weekly figures, the cascade, hoshin, OGSM, OKR and 4DX. Same pencil and same
// rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, r1, path, line, poly, rect, arrow, wrap, text, dot, person, tick } from './modeldraw.js';

const B = 'mc-b';
const S = { cls: 'mc-s', font: 13 };
const M = 'mc-s mc-m';
const small = (x, y, label, o = {}) => text(x, y, label, { font: 13, ...o, cls: o.cls ? `mc-s ${o.cls}` : 'mc-s' });
const flag = (x, y, cls = 'mc-head') => [line(x, y, x, y - 26, 'mc-spine'), poly([[x + 2, y - 26], [x + 22, y - 19], [x + 2, y - 12]], cls)];
const comma = (L) => L({ nl: ',', en: '.' });
const full = (n) => Number.isFinite(n);

// A memory word, one row per letter: the letter, what it stands for and one line under it.
export function letterrows(m, L) {
  need(m.rows.length >= 4 && m.rows.length <= 6, 'four to six letters');
  need(m.rows.every((r) => L(r.word)[0] === r.letter), 'each word starts with its letter');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * 58;
    out.push(rect(2, y, 52, 52, 'mc-cell-on'), ...text(28, y + 26, r.letter, { cls: 'mc-big mc-on' }), rect(58, y, 240, 52, 'mc-cell'));
    out.push(...text(68, y + 17, L(r.word), { width: 225, anchor: 'start', cls: B }), ...small(68, y + 37, L(r.means), { width: 232, anchor: 'start', cls: 'mc-m' }));
  });
  return [out, 2 + m.rows.length * 58];
}

// One goal in words, the figure that shows it, the level aimed at and the date.
export function goalchart(m, L) {
  need(m.values.length >= 4 && m.values.every((v) => v >= 0 && v <= 100) && m.aim > 0 && m.values[m.values.length - 1] > m.aim, 'a figure above its aim');
  const [x0, x1, y0, y1, end] = [10, 292, 296, 102, 232];
  const Y = (v) => y0 - ((y0 - y1) * v) / 100;
  const X = (i) => x0 + 8 + ((150 - x0) * i) / (m.values.length - 1);
  const pts = m.values.map((v, i) => [X(i), Y(v)]);
  const out = [rect(2, 2, 296, 56, 'mc-cell-on'), ...text(150, 30, L(m.goal), { width: 280, cls: 'mc-b mc-on' })];
  out.push(line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 10, 'mc-axis'));
  out.push(path(`M${pts.map((p) => p.map(r1).join(' ')).join('L')}`, 'mc-curve'), ...pts.map(([x, y]) => dot(x, y, 4, 'mc-dot-on')));
  out.push(...text(18, y1 - 4, L(m.kpi), { width: 200, anchor: 'start', cls: B }));
  out.push(line(x0, Y(m.aim), end, Y(m.aim), 'mc-dash'), ...text(end - 4, Y(m.aim) + 16, L(m.target), { width: 150, anchor: 'end', cls: B }));
  out.push(line(end, y1 - 8, end, y0, 'mc-stop'), ...flag(end, y1 - 8), ...text(end + 2, y0 + 20, L(m.deadline), { width: 120, cls: B }));
  return [out, 328];
}

// A goal that rests on three things, and what it brings above it.
export function supports(m, L) {
  need(m.pillars.length === 3, 'three pillars');
  const out = [rect(40, 2, 220, 52, 'mc-cell-on'), ...text(150, 28, L(m.result), { width: 210, cls: 'mc-b mc-on' })];
  out.push(line(150, 104, 150, 66, 'mc-arc'), arrow(150, 58, 0, -1, 'mc-head', 11));
  out.push(rect(2, 106, 296, 52, 'mc-ext-solid'), ...text(150, 132, L(m.goal), { width: 280, cls: B }));
  m.pillars.forEach((p, i) => {
    const x = 2 + i * 101;
    out.push(rect(x, 162, 94, 110, 'mc-cell'), ...text(x + 47, 217, L(p), { width: 92, cls: 'mc-b mc-s', font: 13 }));
  });
  out.push(line(2, 278, 298, 278, 'mc-axis'), ...text(150, 298, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 318];
}

// Weekly figures with level lines and, if asked, a band. mark: the dots that get the colour, "best" (the three highest
// or, with low: true, the three lowest) or "below" (under the average).
export function weeks(m, L) {
  need(m.values.length >= 8 && m.values.every(full) && m.max > m.min && m.values.every((v) => v >= m.min && v <= m.max), 'at least eight weeks inside the axis');
  const [x0, x1, y0, y1] = [10, 292, 268, 36];
  const Y = (v) => y0 - ((y0 - y1) * (v - m.min)) / (m.max - m.min);
  const X = (i) => x0 + 12 + ((x1 - x0 - 24) * i) / (m.values.length - 1);
  const out = [];
  if (m.band) {
    need(m.min <= m.band.from && m.band.from < m.band.to && m.band.to <= m.max, 'a band from low to high, inside the axis');
    out.push(rect(x0, Y(m.band.to), x1 - x0, Y(m.band.from) - Y(m.band.to), 'mc-zone', 0));
  }
  const ranked = [...m.values.keys()].sort((a, b) => (m.low ? m.values[a] - m.values[b] : m.values[b] - m.values[a]));
  const mean = m.values.reduce((a, b) => a + b, 0) / m.values.length;
  const on = (i) => (m.mark === 'best' ? ranked.indexOf(i) < 3 : m.mark === 'below' && m.values[i] < mean);
  out.push(line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 8, 'mc-axis'));
  out.push(path(`M${m.values.map((v, i) => `${r1(X(i))} ${r1(Y(v))}`).join('L')}`, 'mc-line'));
  for (const k of m.lines || []) {
    const at = k.at === 'mean' ? mean : k.at;
    need(at >= m.min && at <= m.max, 'a line inside the axis');
    const y = Y(at);
    out.push(line(x0, y, x1, y, k.kind === 'stop' ? 'mc-stop' : k.kind === 'aim' ? 'mc-dash' : 'mc-link'));
  }
  m.values.forEach((v, i) => out.push(dot(X(i), Y(v), on(i) ? 6 : 4, on(i) ? 'mc-head-on' : 'mc-head')));
  out.push(...text(x0, 16, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' }));
  out.push(...text(x1, y0 + 20, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m', from: 'top' }));
  let y = y0 + 44;
  for (const k of m.keys) {
    const sign = k.sign === 'dot' ? [dot(18, y - 1, 6, 'mc-head-on')] : k.sign === 'band' ? [rect(8, y - 8, 22, 14, 'mc-zone', 2)] : [line(8, y - 1, 30, y - 1, k.sign === 'stop' ? 'mc-stop' : k.sign === 'aim' ? 'mc-dash' : 'mc-link')];
    out.push(...sign, ...text(40, y - 1, L(k.label), { width: 256, anchor: 'start', ...S }));
    y += 20;
  }
  return [out, y - 8];
}

// The same four people twice: each to a flag of their own, and all to one flag.
export function aims(m, L) {
  need(m.panels.length === 2, 'two panels');
  const out = [];
  m.panels.forEach((p, k) => {
    const y = k * 172;
    out.push(rect(2, y + 2, 296, 164, k ? 'mc-cell-on' : 'mc-cell'), ...text(150, y + 20, L(p.name), { width: 280, cls: k ? 'mc-b mc-on' : 'mc-b' }));
    [0, 1, 2, 3].forEach((i) => {
      const x = 50 + i * 67;
      out.push(rect(x - 20, y + 118, 40, 40, 'mc-gap', 8), ...person(x, y + 140, 'mc-head'));
      const [tx, ty] = k ? [150 + (x - 150) * 0.22, y + 78] : [x, y + 76];
      const len = Math.hypot(tx - x, ty - y - 112);
      const [ux, uy] = [(tx - x) / len, (ty - y - 112) / len];
      const head = k ? 'mc-head-bone' : 'mc-head';
      const [bx, by, sx, sy] = [tx - ux * 7, ty - uy * 7, uy * 1.2, ux * 1.2];
      out.push(poly([[x - sx, y + 112 + sy], [bx - sx, by + sy], [bx + sx, by - sy], [x + sx, y + 112 - sy]], head), arrow(tx, ty, ux, uy, head, 9));
      if (!k) out.push(...flag(x - 8, y + 66));
    });
    if (k) out.push(rect(132, y + 34, 36, 38, 'mc-gap'), ...flag(142, y + 68));
  });
  return [out, 340];
}

// A cascade read both ways: how downwards on the left, why upwards on the right.
export function whyhow(m, L) {
  need(m.levels.length >= 3 && m.levels.length <= 4, 'three or four levels');
  const [w, h, pitch] = [196, 64, 80];
  const n = m.levels.length;
  const end = 30 + n * pitch - 16;
  const out = [];
  m.levels.forEach((l, i) => {
    const y = 30 + i * pitch;
    out.push(rect(52, y, w, h, i ? 'mc-cell' : 'mc-cell-on'), ...text(150, y + h / 2, L(l), { width: w - 12, cls: i ? B : 'mc-b mc-on' }));
    if (i) out.push(line(150, y - 16, 150, y, 'mc-link'));
  });
  out.push(line(22, 34, 22, end - 8, 'mc-arc'), arrow(22, end, 0, 1, 'mc-head', 12), line(278, end, 278, 40, 'mc-arc'), arrow(278, 32, 0, -1, 'mc-head', 12));
  out.push(...text(2, 14, L(m.how), { width: 140, anchor: 'start', cls: B }), ...text(298, 14, L(m.why), { width: 140, anchor: 'end', cls: B }));
  return [out, end + 4];
}

// The goal above as a bar, the team goals under it on the same scale, and what is left over.
export function rollup(m, L) {
  const sum = m.parts.reduce((a, p) => a + p.n, 0);
  need(m.parts.length >= 2 && m.parts.length <= 3 && m.parts.every((p) => p.n > 0) && sum < m.goal.n, 'two or three parts that add up to less than the goal');
  const u = 292 / m.goal.n;
  const out = [...text(4, 14, `${L(m.goal.name)}: ${m.goal.n} ${L(m.unit)}`, { width: 290, anchor: 'start', cls: B }), rect(4, 28, 292, 44, 'mc-cell-on', 4)];
  let x = 4;
  m.parts.forEach((p, i) => {
    out.push(rect(x, 112, p.n * u, 44, 'mc-cell mc-edge', 4), ...text(x + (p.n * u) / 2, 134, String(p.n), { cls: 'mc-big' }));
    const y = 190 + i * 24;
    out.push(line(x + (p.n * u) / 2, 156, x + (p.n * u) / 2, 162, 'mc-link'), ...text(x + (p.n * u) / 2, 174, String(i + 1), { cls: 'mc-m' }), ...text(4, y + 8, `${i + 1}. ${L(p.name)}: ${p.n}`, { width: 290, anchor: 'start', ...S }));
    x += p.n * u;
  });
  out.push(rect(x, 112, 296 - x, 44, 'mc-ext', 4), ...text((x + 296) / 2, 134, String(m.goal.n - sum), { cls: 'mc-big' }));
  out.push(...text(4, 96, L(m.teams), { width: 200, anchor: 'start', cls: 'mc-m' }));
  const y = 190 + m.parts.length * 24;
  out.push(rect(4, y, 16, 16, 'mc-ext', 3), ...text(28, y + 8, `${L(m.gap)}: ${m.goal.n - sum}`, { width: 266, anchor: 'start', cls: B }));
  return [out, y + 22];
}

// Two kinds of work: holding a level, and a step up to a new one.
export function stepline(m, L) {
  const out = [];
  [[m.hold, m.holdNote], [m.leap, m.leapNote]].forEach(([name, note], k) => {
    const y = k * 170;
    const on = k ? ' mc-on' : '';
    out.push(rect(2, y + 2, 296, 160, k ? 'mc-cell-on' : 'mc-cell'), ...text(16, y + 22, L(name), { width: 270, anchor: 'start', cls: `mc-b${on}` }), ...text(16, y + 52, L(note), { width: 270, anchor: 'start', cls: `mc-s${on}`, font: 13 }));
    out.push(rect(10, y + 80, 280, 74, 'mc-gap'));
  });
  out.push(line(20, 118, 280, 118, 'mc-dash'), path('M20 118q16 -12 32 0t33 0t32 0t33 0t32 0t33 0t32 0t33 0', 'mc-curve'));
  out.push(line(20, 310, 140, 310, 'mc-dash'), line(160, 272, 280, 272, 'mc-dash'), path('M20 310q20 -9 40 0t40 0t40 0C152 310 148 272 162 272q20 -9 39 0t39 0t40 0', 'mc-curve'));
  return [out, 334];
}

// The means of one level become the goal of the level below.
export function handdown(m, L) {
  need(m.levels.length >= 2 && m.levels.length <= 3, 'two or three levels');
  const pitch = m.levels.length > 2 ? 118 : 150;
  const out = [];
  m.levels.forEach((lv, i) => {
    const y = 2 + i * pitch;
    const h = pitch - (i < m.levels.length - 1 ? 28 : 8);
    out.push(rect(2, y, 296, h, 'mc-node'), ...small(288, y + 14, L(lv.who), { width: 190, anchor: 'end', cls: 'mc-m' }));
    out.push(rect(10, y + 28, 136, h - 36, i ? 'mc-ext-solid' : 'mc-gap'), ...text(78, y + 28 + (h - 36) / 2, L(lv.goal), { width: 130, cls: 'mc-b mc-s', font: 13 }));
    out.push(rect(154, y + 28, 136, h - 36, 'mc-cell-on'), ...text(222, y + 28 + (h - 36) / 2, L(lv.means), { width: 130, cls: 'mc-s mc-on', font: 13 }));
    out.push(line(146, y + 28 + (h - 36) / 2, 154, y + 28 + (h - 36) / 2, 'mc-link'));
    if (i < m.levels.length - 1) {
      out.push(path(`M222 ${y + h - 8}V${y + h + 10}H78V${y + pitch + 18}`, 'mc-arc'), arrow(78, y + pitch + 28, 0, 1, 'mc-head', 10));
    }
  });
  return [out, m.levels.length * pitch - 6];
}

// A plan goes down, an answer comes up, the ball goes back and forth.
export function catchball(m, L) {
  const out = [rect(40, 2, 220, 48, 'mc-cell-on'), ...text(150, 26, L(m.top), { width: 210, cls: 'mc-b mc-on' }), rect(40, 292, 220, 48, 'mc-cell'), ...text(150, 316, L(m.bottom), { width: 210, cls: B })];
  out.push(path('M62 56Q6 170 62 280', 'mc-arc'), arrow(64, 286, 0.5, 1, 'mc-head', 12), path('M238 286Q294 170 238 62', 'mc-arc'), arrow(236, 56, -0.5, -1, 'mc-head', 12));
  out.push(dot(34, 172, 11, 'mc-head-on'));
  out.push(...text(102, 112, L(m.down), { width: 110, cls: B }), ...text(202, 208, L(m.up), { width: 110, cls: B }), ...text(150, 160, L(m.again), { width: 130, cls: 'mc-m' }));
  return [out, 342];
}

// The X-matrix: four lists around a cross, dots where two lists meet, the owners below.
export function xmatrix(m, L) {
  need(m.sides.length === 4, 'four sides');
  const [x, y, s] = [30, 6, 240];
  const out = [rect(x, y, s, s, 'mc-cell'), line(x, y, x + s, y + s, 'mc-stop'), line(x + s, y, x, y + s, 'mc-stop')];
  const [cx, cy] = [x + s / 2, y + s / 2];
  [[cx, y + s - 34], [x + 48, cy], [cx, y + 36], [x + s - 48, cy]].forEach(([px, py], i) => {
    out.push(...text(px, py, L(m.sides[i]), { width: i % 2 ? 84 : 140, cls: 'mc-b mc-s', font: 13 }));
  });
  for (const [px, py] of [[x + 14, y + s - 14], [x + 14, y + 14], [x + s - 14, y + 14], [x + s - 14, y + s - 14]]) out.push(dot(px, py, 6, 'mc-head'));
  out.push(dot(x + 34, y + s - 14, 6, 'mc-head'), dot(x + s - 34, y + 14, 6, 'mc-head'));
  out.push(rect(x, y + s + 8, s, 36, 'mc-cell-on'), ...text(cx, y + s + 26, L(m.owners), { width: s - 10, cls: 'mc-b mc-on' }));
  out.push(dot(10, y + s + 66, 6, 'mc-head'), ...text(24, y + s + 66, L(m.key), { width: 270, anchor: 'start', ...S }));
  return [out, y + s + 78];
}

// One sheet: the objective, the goals, three strategies and under each the two sides of the measures. marks: numbered
// faults on the page, with a legend.
export function ogsm(m, L) {
  const out = [rect(2, 2, 296, 250, 'mc-frame', 4)];
  const row = (y, h, letter, name, cls, on) => out.push(rect(8, y, 284, h, cls), ...text(22, y + h / 2, letter, { cls: on ? 'mc-big mc-on' : 'mc-big' }), ...text(40, y + h / 2, L(name), { width: 246, anchor: 'start', cls: on ? 'mc-b mc-on' : 'mc-b' }));
  row(8, 46, 'O', m.objective, 'mc-cell-on', true);
  row(60, 42, 'G', m.goals, 'mc-cell');
  row(108, 42, 'S', m.strategies, 'mc-cell');
  out.push(...text(22, 208, 'M', { cls: 'mc-big' }));
  for (let i = 0; i < 2; i++) {
    const y = 156 + i * 46;
    out.push(rect(40, y, 252, 40, 'mc-gap'), rect(40, y, 252, 40, 'mc-frame', 6), ...text(52, y + 20, L(i ? m.action : m.dash), { width: 240, anchor: 'start', ...S }));
  }
  if (!m.marks) return [out, 254];
  need(m.marks.length === 4, 'four marks');
  [[270, 129], [270, 81], [270, 176], [280, 242]].forEach(([x, y], i) => out.push(dot(x, y, 11, 'mc-head-on'), ...text(x, y, String(i + 1), { cls: 'mc-b mc-on' })));
  let y = 272;
  m.marks.forEach((t, i) => { out.push(...text(4, y, `${i + 1}. ${L(t)}`, { width: 292, anchor: 'start', ...S })); y += 20; });
  return [out, y];
}

// Three one-page forms, each with a small sketch and the question it answers.
const SKETCH = {
  grid: (x, y) => [rect(x + 8, y + 10, 40, 10, 'mc-node-on', 2), ...[0, 1, 2].map((i) => rect(x + 8 + i * 14, y + 28, 10, 40, 'mc-cell', 2))],
  map: (x, y) => [...[[28, 16], [14, 42], [42, 42], [28, 66]].map(([a, b]) => dot(x + a, y + b, 6, 'mc-head')), line(x + 16, y + 37, x + 25, y + 21, 'mc-line'), line(x + 40, y + 37, x + 31, y + 21, 'mc-line'), line(x + 25, y + 62, x + 17, y + 47, 'mc-line'), line(x + 31, y + 62, x + 39, y + 47, 'mc-line')],
  a3: (x, y) => [line(x + 28, y + 8, x + 28, y + 74, 'mc-line'), ...[14, 30, 46, 62].flatMap((d) => [line(x + 7, y + d, x + 22, y + d, 'mc-rule'), line(x + 34, y + d, x + 49, y + d, 'mc-rule')])],
};
export function pages3(m, L) {
  need(m.pages.length === 3 && m.pages.every((p) => SKETCH[p.kind]), 'three pages with a sketch each');
  const out = [];
  m.pages.forEach((p, i) => {
    const y = 2 + i * 112;
    out.push(rect(2, y, 296, 104, 'mc-cell'), rect(12, y + 10, 56, 82, 'mc-gap', 3), rect(12, y + 10, 56, 82, 'mc-frame', 3), ...SKETCH[p.kind](12, y + 10));
    out.push(...text(80, y + 24, L(p.name), { width: 210, anchor: 'start', cls: B }), ...text(80, y + 66, L(p.ask), { width: 208, anchor: 'start', ...S }));
  });
  return [out, 338];
}

// One objective, its key results from a level to a level, and the actions underneath.
export function okr(m, L) {
  need(m.results.length === 3 && m.results.every((r) => full(r.from) && full(r.to) && r.from !== r.to), 'three results, each from a number to another');
  const out = [rect(2, 2, 296, 58, 'mc-cell-on'), ...text(150, 31, L(m.objective), { width: 280, cls: 'mc-b mc-on' })];
  m.results.forEach((r, i) => {
    const y = 68 + i * 66;
    out.push(rect(2, y, 296, 58, 'mc-cell'), ...text(12, y + 29, L(r.name), { width: 172, anchor: 'start', ...S }));
    out.push(...text(218, y + 29, String(r.from), { cls: 'mc-big' }), arrow(250, y + 29, 1, 0, 'mc-head', 11), line(232, y + 29, 242, y + 29, 'mc-arc'), ...text(276, y + 29, String(r.to), { cls: 'mc-big' }));
  });
  out.push(rect(2, 270, 296, 50, 'mc-ext'), ...text(150, 295, L(m.actions), { width: 280, ...S }));
  return [out, 322];
}

// The share of the way from the starting level to the level aimed at, on a scale from 0.0 to 1.0.
export function scorebar(m, L) {
  const share = (m.reached - m.from) / (m.to - m.from);
  need(full(share) && share > 0 && share < 1, 'a level reached between the start and the aim');
  const u = L(m.unit);
  const [x0, x1] = [22, 278];
  const x = x0 + (x1 - x0) * share;
  const num = (n) => n.toFixed(1).replace('.', comma(L));
  const out = [];
  const tag = (px, y, n, name) => out.push(...text(px, y, `${n} ${u}`, { width: 100, cls: B }), ...small(px, y + 20, L(name), { width: 100, cls: 'mc-m' }));
  out.push(line(x0, 90, x1, 90, 'mc-axis'), line(x0, 90, x, 90, 'mc-spine'), dot(x0, 90, 7, 'mc-head'), dot(x, 90, 9, 'mc-head-on'), ...flag(x1, 90));
  tag(x0 + 20, 118, m.from, m.start);
  tag(x1 - 26, 118, m.to, m.end);
  out.push(...text(x, 40, `${m.reached} ${u}`, { width: 100, cls: B }), ...small(x, 60, L(m.now), { width: 120, cls: 'mc-m' }));
  const done = Math.abs(m.reached - m.from);
  const whole = Math.abs(m.to - m.from);
  out.push(rect(2, 168, 296, 64, 'mc-cell'), ...text(150, 188, `${done} / ${whole} ${u}`, { cls: B }), ...text(150, 214, `${L(m.score)} ${num(share)}`, { width: 280, cls: 'mc-big' }));
  out.push(rect(x0, 258, x1 - x0, 14, 'mc-zone', 4), rect(x0, 258, (x1 - x0) * share, 14, 'mc-node-on', 4));
  out.push(...text(x0, 290, num(0), { cls: 'mc-m' }), ...text(x1, 290, num(1), { cls: 'mc-m' }));
  return [out, 302];
}

// Two kinds of key result on the same scale of scores: the one expected, and how widely it spreads.
export function expect(m, L) {
  need(m.rows.length === 2 && m.rows.every((r) => r.at >= r.low && r.at <= r.high && r.low >= 0 && r.high <= 1), 'two rows with the expected score inside its spread');
  const [x0, x1] = [22, 278];
  const X = (v) => x0 + (x1 - x0) * v;
  const num = (n) => n.toFixed(1).replace('.', comma(L));
  const out = [];
  m.rows.forEach((r, i) => {
    const y = i * 168;
    out.push(rect(2, y + 2, 296, 156, 'mc-cell'), ...text(14, y + 24, L(r.name), { width: 270, anchor: 'start', cls: 'mc-big' }));
    out.push(...text(14, y + 56, L(r.note), { width: 270, anchor: 'start', ...S }));
    out.push(line(x0, y + 114, x1, y + 114, 'mc-axis'), rect(X(r.low), y + 106, Math.max(4, X(r.high) - X(r.low)), 16, 'mc-gap', 4), rect(X(r.low), y + 106, Math.max(4, X(r.high) - X(r.low)), 16, 'mc-ext', 4), dot(X(r.at), y + 114, 9, 'mc-head-on'));
    out.push(...text(X(r.at), y + 94, num(r.at), { cls: B }), ...text(x0, y + 140, num(0), { cls: 'mc-m' }), ...text(x1, y + 140, num(1), { cls: 'mc-m' }));
  });
  return [out, 328];
}

// Four disciplines in the middle of the daily whirlwind.
export function fourdx(m, L) {
  need(m.four.length === 4, 'four disciplines');
  const out = [...text(150, 18, L(m.wind), { width: 280, cls: 'mc-m' })];
  out.push(path('M30 60Q150 16 270 60', 'mc-veil'), path('M50 74Q150 40 250 74', 'mc-wave'), path('M30 326Q150 370 270 326', 'mc-veil'), path('M50 312Q150 346 250 312', 'mc-wave'));
  m.four.forEach((f, i) => {
    const y = 80 + i * 56;
    out.push(rect(26, y, 248, 48, i ? 'mc-cell' : 'mc-cell-on'), ...text(46, y + 24, String(i + 1), { cls: i ? 'mc-big' : 'mc-big mc-on' }), ...text(66, y + 24, L(f), { width: 200, anchor: 'start', cls: i ? B : 'mc-b mc-on' }));
  });
  return [out, 354];
}

// A team scoreboard: the goal on top, the result so far, and the two figures the team drives, week by week.
export function wigboard(m, L) {
  need(m.leads.length === 2 && m.lag.values.length >= 4, 'two leading figures and at least four weeks');
  const out = [rect(2, 2, 296, 326, 'mc-frame', 6), rect(10, 10, 280, 38, 'mc-cell-on'), ...text(150, 29, L(m.goal), { width: 270, cls: 'mc-b mc-on' })];
  const vals = m.lag.values;
  const [lo, hi] = [m.lag.min, m.lag.aim];
  need(vals.every((v) => v >= lo && v < hi), 'weeks below the aim');
  const Y = (v) => 156 - ((v - lo) / (hi - lo)) * 76;
  const X = (i) => 20 + (i * 200) / (vals.length - 1);
  out.push(...text(14, 64, L(m.lag.name), { width: 260, anchor: 'start', cls: B }), line(14, Y(hi), 244, Y(hi), 'mc-dash'), ...text(284, Y(hi), L(m.aimName), { width: 60, anchor: 'end', ...S }));
  out.push(path(`M${vals.map((v, i) => `${r1(X(i))} ${r1(Y(v))}`).join('L')}`, 'mc-curve'), ...vals.map((v, i) => dot(X(i), Y(v), 4, 'mc-dot-on')), line(14, 172, 286, 172, 'mc-thin'));
  m.leads.forEach((l, i) => {
    const y = 180 + i * 74;
    out.push(...text(14, y + 10, L(l.name), { width: 270, anchor: 'start', cls: B }));
    need(l.hits.length === vals.length, 'a mark for every week');
    l.hits.forEach((h, k) => out.push(rect(14 + k * 46, y + 26, 38, 34, h ? 'mc-node-on' : 'mc-ext', 4), ...(h ? [tick(33 + k * 46, y + 43)] : [])));
  });
  return [out, 330];
}

// What the team does rises, the result does not move.
export function twolines(m, L) {
  need(m.lead.length === m.lag.length && m.lead.length >= 6, 'two series of the same weeks');
  const out = [];
  [[m.lead, m.leadName, 'mc-curve'], [m.lag, m.lagName, 'mc-run']].forEach(([v, name, cls], k) => {
    const y = k * 150;
    out.push(rect(2, y + 2, 296, 140, k ? 'mc-cell' : 'mc-zone'), ...text(12, y + 22, L(name), { width: 276, anchor: 'start', cls: B }));
    const X = (i) => 20 + (i * 260) / (v.length - 1);
    const Y = (n) => y + 128 - (n / 100) * 78;
    need(v.every((n) => n >= 0 && n <= 100), 'between 0 and 100');
    out.push(line(12, y + 128, 288, y + 128, 'mc-axis'), path(`M${v.map((n, i) => `${r1(X(i))} ${r1(Y(n))}`).join('L')}`, cls), ...v.map((n, i) => dot(X(i), Y(n), 3, k ? 'mc-run-dot' : 'mc-head')));
  });
  out.push(...text(150, 310, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 330];
}

// One question with two answers, and what follows from each.
export function yesno(m, L) {
  need(m.ways.length === 2, 'two ways');
  const out = [rect(30, 2, 240, 66, 'mc-node-on'), ...text(150, 35, L(m.question), { width: 228, cls: 'mc-b mc-on' })];
  m.ways.forEach((w, i) => {
    const x = 2 + i * 152;
    const cx = x + 72;
    out.push(path(`M150 68V86H${cx}V112`, 'mc-link'), arrow(cx, 118, 0, 1, 'mc-head-m', 8), ...text(cx + (i ? 10 : -10), 98, L(w.say), { width: 50, anchor: i ? 'start' : 'end', cls: B }));
    out.push(rect(x, 120, 144, 50, 'mc-ext-solid'), ...text(cx, 145, L(w.name), { width: 136, cls: B }));
    out.push(rect(x, 176, 144, 130, 'mc-cell'), ...text(cx, 241, L(w.example), { width: 132, ...S }));
  });
  return [out, 308];
}
