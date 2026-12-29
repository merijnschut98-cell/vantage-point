// Drawings for the model cards of perf.dashboards: rows with a small picture each, five choices on one chart, the order in
// which the eye compares, sparklines in a table, the period a chart starts in, variance against variation, colour on a
// grey screen, house style against meaning, the phone version, statements to go down and a one-page story. Same pencil
// and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes. Every bar here starts at zero
// (but for the length judgement in dashcues, which is about bars that do not), and green and red only say good and bad.
import { need, path, line, rect, arrow, text, dot, down, person } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { width: 130, cls: 'mc-s', font: 13, ...o });
const muted = (x, y, label, o = {}) => small(x, y, label, { cls: 'mc-s mc-m', ...o });
const through = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('');

// The small pictures of dashrows, in a box of 92 by 64 with its corner at (x, y).
const SKETCH = {
  line(x, y) {
    const pts = [[8, 50], [24, 44], [40, 46], [56, 32], [72, 26], [86, 12]].map(([a, b]) => [x + a, y + b]);
    return [line(x + 6, y + 58, x + 88, y + 58, 'mc-axis'), path(through(pts), 'mc-run'), ...pts.map(([a, b]) => dot(a, b, 2.5, 'mc-run-dot'))];
  },
  bars: (x, y) => [...[74, 58, 39, 24].map((w, k) => rect(x + 10, y + 5 + k * 14, w, 10, 'mc-bin', 1)), line(x + 10, y + 2, x + 10, y + 62, 'mc-axis')],
  table: (x, y) => grid(x, y),
  lookup: (x, y) => [...grid(x, y), rect(x + 6, y + 23, 80, 17, 'mc-ext-solid', 2), line(x + 14, y + 31.5, x + 36, y + 31.5, 'mc-stop'), line(x + 58, y + 31.5, x + 72, y + 31.5, 'mc-stop')],
  number: (x, y, r) => [...text(x + 46, y + 24, r.big, { cls: 'mc-big' }), ...small(x + 46, y + 50, r.beside)],
  ask: (x, y) => text(x + 46, y + 33, '?', { cls: 'mc-big' }),
  round: (x, y) => [...person(x + 22, y + 36), dot(x + 62, y + 32, 20, 'mc-frame'), line(x + 62, y + 32, x + 62, y + 19, 'mc-stop'), line(x + 62, y + 32, x + 71, y + 37, 'mc-stop')],
  board(x, y) {
    const out = [rect(x + 8, y + 6, 76, 52, 'mc-frame', 3)];
    for (let k = 0; k < 6; k++) out.push(rect(x + 13 + (k % 3) * 23, y + 11 + (k > 2 ? 22 : 0), 20, 20, k === 4 ? 'mc-halt' : 'mc-go', 2));
    return [...out, ...text(x + 46, y + 43, '!', { cls: 'mc-b' })];
  },
  action: (x, y) => [...person(x + 18, y + 36), rect(x + 36, y + 10, 50, 44, 'mc-frame', 3), ...[21, 32, 43].map((d, k) => line(x + 43, y + d, x + (k === 2 ? 64 : 79), y + d, 'mc-rule'))],
  wall: (x, y) => [rect(x + 8, y + 6, 76, 46, 'mc-frame', 2), ...[0, 1, 2, 3].map((k) => line(x + 18 + k * 7, y + 15, x + 17 + k * 7, y + 30, 'mc-stop')), line(x + 13, y + 28, x + 44, y + 17, 'mc-stop'), path(`M${x + 18} ${y + 42}q5 -7 9 0t9 0t9 0t9 0`, 'mc-run'), line(x + 20, y + 52, x + 14, y + 62, 'mc-axis'), line(x + 72, y + 52, x + 78, y + 62, 'mc-axis')],
  screen: (x, y, r) => [rect(x + 8, y + 4, 76, 46, 'mc-frame', 4), ...text(x + 46, y + 27, r.big, { cls: 'mc-big' }), line(x + 46, y + 50, x + 46, y + 60, 'mc-axis'), line(x + 30, y + 60, x + 62, y + 60, 'mc-axis')],
  phone: (x, y) => [rect(x + 29, y + 3, 34, 58, 'mc-frame', 6), line(x + 41, y + 9, x + 51, y + 9, 'mc-rule'), ...[20, 32, 44].flatMap((d) => [rect(x + 35, y + d - 4, 7, 8, 'mc-bin', 1), line(x + 46, y + d, x + 57, y + d, 'mc-rule')])],
};
function grid(x, y) {
  const out = [];
  for (let k = 0; k <= 3; k++) out.push(line(x + 8, y + 6 + k * 17, x + 84, y + 6 + k * 17, 'mc-thin'));
  for (const c of [8, 46, 84]) out.push(line(x + c, y + 6, x + c, y + 57, 'mc-thin'));
  for (let k = 0; k < 3; k++) out.push(line(x + 14, y + 15 + k * 17, x + 36, y + 15 + k * 17, 'mc-rule'), line(x + 58, y + 15 + k * 17, x + 72, y + 15 + k * 17, 'mc-rule'));
  return out;
}

// Three or four rows, each with a small picture, a name and a line. flow: an arrow from row to row; base: a bar under all.
export function dashrows(m, L) {
  const n = m.rows.length;
  need(n === 3 || n === 4, 'three or four rows');
  need(!(n === 4 && (m.flow || m.base)), 'arrows or a base go with three rows');
  const pitch = m.flow ? 106 : 86;
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * pitch;
    need(Object.hasOwn(SKETCH, r.sketch), `sketch: one of ${Object.keys(SKETCH).join(', ')}`);
    need(r.sketch !== 'number' || (r.big && r.beside), 'a number never stands alone: big and beside');
    need(r.sketch !== 'screen' || r.big, 'a screen shows a number: big');
    out.push(rect(2, y, 296, 80, 'mc-cell'), rect(8, y + 8, 92, 64, 'mc-gap', 4), ...SKETCH[r.sketch](8, y + 8, r));
    out.push(...text(108, y + 23, L(r.head), { width: 190, anchor: 'start', cls: 'mc-b' }), ...text(108, y + 54, L(r.line), { width: 188, anchor: 'start' }));
    if (m.flow && i < n - 1) out.push(...down(54, y + 82, y + 104));
  });
  const end = 2 + (n - 1) * pitch + 80;
  if (!m.base) return [out, end + 2];
  out.push(rect(2, end + 6, 296, 54, 'mc-cell-on'), ...text(150, end + 22, L(m.base.head), { width: 284, cls: 'mc-b mc-on' }), ...text(150, end + 43, L(m.base.line), { width: 290, cls: 'mc-on' }));
  return [out, end + 62];
}

// A finished bar chart with the five choices numbered where they show, and their names below.
export function dashfive(m, L) {
  need(m.bars.length === 4 && m.bars.every(([, v], i) => v > 0 && (!i || v < m.bars[i - 1][1])), 'four bars from large to small');
  need(m.names.length === 5, 'five choices');
  const mark = (x, y, n) => [dot(x, y, 10, 'mc-ext-solid'), ...small(x, y, String(n), { cls: 'mc-s mc-b' })];
  const out = [rect(2, 2, 296, 44, 'mc-cell'), ...mark(20, 24, 1), ...text(160, 24, L(m.question), { width: 250 })];
  out.push(rect(2, 54, 296, 192, 'mc-frame'), ...mark(20, 76, 5), ...text(38, 76, L(m.title), { width: 230, anchor: 'start', cls: 'mc-b' }));
  m.bars.forEach(([name, v], i) => {
    const y = 98 + i * 29;
    const w = (v / m.bars[0][1]) * 142;
    out.push(...text(70, y + 10, name, { width: 66, anchor: 'end' }), rect(78, y, w, 20, 'mc-bin', 1), ...text(84 + w, y + 10, String(v), { anchor: 'start', cls: 'mc-b' }));
  });
  out.push(line(78, 92, 78, 214, 'mc-axis'), ...small(78, 230, '0'), ...mark(56, 229, 3), ...mark(149, 108, 2));
  out.push(...mark(276, 104, 4), line(276, 116, 276, 200, 'mc-arc'), arrow(276, 210, 0, 1, 'mc-head', 11));
  m.names.forEach((t, i) => {
    const [x, y] = [i % 2 ? 160 : 12, 264 + Math.floor(i / 2) * 26];
    out.push(...mark(x, y, i + 1), ...text(x + 16, y, L(t), { width: i === 4 ? 260 : 124, anchor: 'start' }));
  });
  return [out, 330];
}

// The same two values four ways, from easy to compare at the top to hard at the bottom. The bars of the length row do not
// start on one line: bars that do are compared by the position of their ends (Cleveland and McGill).
export function dashcues(m, L) {
  const [a, b] = m.values;
  need(a > 0 && b > a && b < 100 && m.names.length === 4, 'two rising values below 100 and four names');
  const out = [...muted(14, 12, L(m.easy), { width: 280, anchor: 'start' })];
  out.push(line(16, 28, 16, 316, 'mc-arc'), arrow(16, 326, 0, 1, 'mc-head', 11), ...muted(14, 344, L(m.hard), { width: 280, anchor: 'start' }));
  m.names.forEach((n, i) => {
    const y = 26 + i * 76;
    out.push(rect(30, y, 268, 70, 'mc-cell'), ...text(40, y + 35, L(n), { width: 84, anchor: 'start', cls: 'mc-b' }));
    const s = 3.6;
    if (i === 0) {
      out.push(line(132, y + 50, 132 + 100 * 1.55, y + 50, 'mc-axis'));
      [a, b].forEach((v, k) => out.push(line(132, y + 20 + k * 16, 132 + 100 * 1.55, y + 20 + k * 16, 'mc-thin'), dot(132 + v * s, y + 20 + k * 16, 5, 'mc-dot-on')));
    } else if (i === 1) {
      [a, b].forEach((v, k) => out.push(rect(k ? 132 : 158, y + 17 + k * 22, v * s, 14, 'mc-bin', 1)));
    } else if (i === 2) {
      [a, b].forEach((v, k) => {
        const [cx, cy, r] = [166 + k * 90, y + 35, 28];
        const t = (v / 100) * 2 * Math.PI;
        out.push(dot(cx, cy, r, 'mc-bank'), path(`M${cx} ${cy}V${cy - r}A${r} ${r} 0 ${v > 50 ? 1 : 0} 1 ${Math.round((cx + r * Math.sin(t)) * 10) / 10} ${Math.round((cy - r * Math.cos(t)) * 10) / 10}Z`, 'mc-bin'));
      });
    } else {
      const R = 30;
      out.push(dot(166, y + 35, R * Math.sqrt(a / b), 'mc-bin'), dot(256, y + 35, R, 'mc-bin'));
    }
  });
  return [out, 354];
}

// A table with a sparkline behind each number: the shape of the last weeks, no axis, one scale for all rows.
export function dashspark(m, L) {
  need(m.rows.length === 3 && m.rows.every((r) => r.points.length > 5), 'three rows with a line');
  const out = [...muted(14, 18, L(m.who), { anchor: 'start' }), ...muted(150, 18, L(m.value), { anchor: 'end' }), ...muted(232, 18, L(m.trend))];
  out.push(line(2, 34, 298, 34, 'mc-link'));
  const all = m.rows.flatMap((r) => r.points);
  const [lo, hi] = [Math.min(...all), Math.max(...all)];
  need(hi > lo && m.rows.every((r) => r.shown === `${r.points[r.points.length - 1]}%`), 'each line ends at the number shown');
  m.rows.forEach((r, i) => {
    const y = 38 + i * 62;
    out.push(...text(14, y + 30, r.name, { anchor: 'start', cls: 'mc-b' }), ...text(150, y + 30, r.shown, { anchor: 'end', cls: 'mc-big' }));
    const pts = r.points.map((v, k) => [180 + (k * 104) / (r.points.length - 1), y + 48 - ((v - lo) / (hi - lo)) * 36]);
    out.push(path(through(pts), 'mc-run'), dot(...pts[pts.length - 1], 3, 'mc-run-dot'), line(2, y + 60, 298, y + 60, 'mc-thin'));
  });
  out.push(rect(2, 232, 296, 48, 'mc-zone'), ...text(150, 256, L(m.note), { width: 280, cls: 'mc-b' }));
  return [out, 282];
}

// One line, and two cuts out of it: from its highest point it falls, from its lowest it rises.
export function dashperiod(m, L) {
  const v = m.values;
  const peak = v.indexOf(Math.max(...v));
  const low = v.indexOf(Math.min(...v));
  const n = m.span;
  need(peak + n < v.length && low + n < v.length && v[peak + n] < v[peak] && v[low + n] > v[low], 'a cut after the peak and one after the low');
  const [lo, hi] = [v[low], v[peak]];
  const plot = (from, to, x0, x1, y0, y1) => v.slice(from, to + 1).map((p, k) => [x0 + (k * (x1 - x0)) / (to - from), y1 - ((p - lo) / (hi - lo)) * (y1 - y0)]);
  const all = plot(0, v.length - 1, 14, 286, 42, 130);
  const out = [rect(2, 2, 296, 142, 'mc-cell'), ...text(150, 20, L(m.all), { width: 280, cls: 'mc-b' }), path(through(all), 'mc-run')];
  out.push(dot(...all[peak], 6, 'mc-dot-on'), dot(...all[low], 6, 'mc-dot-on'));
  [[peak, m.peak, m.falls], [low, m.low, m.rises]].forEach(([from, head, result], i) => {
    const x = 2 + i * 150;
    const pts = plot(from, from + n, x + 14, x + 132, 222, 300);
    out.push(rect(x, 152, 146, 186, 'mc-cell'), ...text(x + 73, 182, L(head), { width: 134, cls: 'mc-b' }));
    out.push(path(through(pts), 'mc-curve'), dot(...pts[0], 6, 'mc-dot-on'), ...text(x + 73, 318, L(result), { width: 142 }));
  });
  return [out, 340];
}

// Plan as a dashed line, the usual variation as a band with its height marked, and one month above plan that stays inside the band.
export function dashvary(m, L) {
  const { values, plan, from, to } = m;
  const last = values[values.length - 1];
  need(values.every((v) => v >= from && v <= to) && last > plan && from < plan && plan < to, 'every month in the band and the last one above plan');
  const Y = (v) => 8 + (to - v) * 11;
  const X = (k) => 94 + (k * 110) / (values.length - 1);
  const [top, bottom, x] = [Y(to), Y(from), 219];
  const out = [rect(84, top, 128, bottom - top, 'mc-zone', 4), line(84, Y(plan), 226, Y(plan), 'mc-dash')];
  out.push(path(through(values.map((v, k) => [X(k), Y(v)])), 'mc-run'), ...values.map((v, k) => dot(X(k), Y(v), 3, 'mc-run-dot')));
  out.push(path(`M82 ${top}h-6V${bottom}h6`, 'mc-line'), ...text(70, (top + bottom) / 2, L(m.spread), { width: 70, anchor: 'end', cls: 'mc-b' }));
  out.push(line(x, Y(plan), x, Y(last) + 8, 'mc-arc'), arrow(x, Y(last), 0, -1, 'mc-head', 10));
  out.push(...text(229, (Y(plan) + Y(last)) / 2, L(m.gap), { width: 70, anchor: 'start', cls: 'mc-b' }), ...muted(231, Y(plan) + 2, L(m.planName), { anchor: 'start' }));
  out.push(...muted(148, bottom + 20, L(m.time)));
  return [out, bottom + 32];
}

// Costs and sales, both above plan: green and red on a screen, the same grey without colour, readable with a word.
export function dashgrey(m, L) {
  need(m.rows.length === 3 && m.amount > 0 && m.kinds.length === 2, 'three rows, two kinds');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * 116;
    out.push(rect(2, y, 296, 110, 'mc-cell'), ...text(150, y + 18, L(r), { width: 280, cls: 'mc-b' }));
    m.kinds.forEach((k, j) => {
      const x = 52 + j * 134;
      const cls = i ? 'mc-head-m' : j ? 'mc-go' : 'mc-halt';
      out.push(rect(x, y + 38, 36, 46, cls, 1), line(x - 12, y + 84, x + 48, y + 84, 'mc-axis'), ...small(x + 18, y + 98, L(k.name)));
      if (i === 2) out.push(...text(x + 42, y + 52, `+${m.amount}`, { anchor: 'start', cls: 'mc-b' }), ...text(x + 42, y + 70, L(k.verdict), { width: 70, anchor: 'start', cls: 'mc-b' }));
    });
  });
  return [out, 348];
}

// A report page: house style in the head, calm bars, green and red only at the variance, with the word.
export function dashhouse(m, L) {
  need(m.rows.length === 3 && m.rows.every(([, plan, actual]) => plan > 0 && actual > 0 && actual !== plan), 'three rows, each with a variance');
  const out = [rect(2, 2, 296, 286, 'mc-frame'), rect(2, 2, 296, 48, 'mc-cell-on'), dot(28, 26, 12, 'mc-head-bone'), ...text(52, 26, L(m.head), { width: 240, anchor: 'start', cls: 'mc-b mc-on' })];
  out.push(...text(14, 70, L(m.title), { width: 270, anchor: 'start', cls: 'mc-b' }));
  m.rows.forEach(([name, plan, actual], i) => {
    const y = 86 + i * 52;
    const d = actual - plan;
    out.push(...text(14, y + 24, name, { anchor: 'start' }), line(44, y, 44, y + 48, 'mc-axis'));
    out.push(rect(44, y + 6, plan * 1.7, 16, 'mc-frame', 1), rect(44, y + 26, actual * 1.7, 16, 'mc-head-m', 1));
    out.push(rect(212, y + 10, 78, 28, d > 0 ? 'mc-go' : 'mc-halt'), ...text(251, y + 24, `${d > 0 ? '+' : '−'}${Math.abs(d)} ${L(d > 0 ? m.good : m.bad)}`, { width: 90, cls: 'mc-b' }));
  });
  out.push(path('M44 246v6h140v-6M212 246v6h78v-6', 'mc-line'), ...muted(114, 270, L(m.calm), { width: 160 }), ...muted(243, 270, L(m.colour), { width: 108 }));
  return [out, 290];
}

// A phone with what carries meaning on it, and beside it what may go.
export function dashphone(m, L) {
  need(m.gone.length === 4, 'four things that may go');
  const out = [...text(80, 14, L(m.keep), { width: 150, cls: 'mc-b' }), rect(2, 30, 156, 300, 'mc-frame', 20), line(62, 42, 98, 42, 'mc-rule')];
  out.push(...text(80, 70, L(m.period), { width: 140, cls: 'mc-b' }));
  out.push(rect(20, 90, 14, 12, 'mc-frame', 1), ...small(40, 96, L(m.plan), { anchor: 'start' }), rect(20, 110, 14, 12, 'mc-head-m', 1), ...small(40, 116, L(m.actual), { anchor: 'start' }));
  out.push(line(30, 260, 130, 260, 'mc-axis'), rect(46, 160, 30, 100, 'mc-frame', 1), rect(84, 138, 30, 122, 'mc-head-m', 1));
  out.push(rect(20, 278, 120, 32, 'mc-halt'), ...text(80, 294, `+11 ${L(m.verdict)}`, { width: 110, cls: 'mc-b' }));
  out.push(...text(233, 14, L(m.drop), { width: 130, cls: 'mc-b' }));
  m.gone.forEach((g, i) => {
    const y = 30 + i * 76;
    out.push(rect(168, y, 130, 68, 'mc-gap'), rect(168, y, 130, 68, 'mc-lost'), ...text(233, y + 34, L(g), { width: 114, cls: 'mc-m' }));
  });
  return [out, 332];
}

// Two or three statements down: what fits leaves on yes. After the last no comes a last end, where the data has one;
// level is a check that stands apart from the rest.
export function dashask(m, L) {
  const n = m.ask.length;
  need(n === 2 || n === 3, 'two or three statements');
  need(m.end.length === n || m.end.length === n + 1, 'an end for each statement, and one more at most');
  const out = [];
  m.ask.forEach((q, i) => {
    const y = 2 + i * 88;
    out.push(rect(2, y, 140, 66, 'mc-cell'), ...text(72, y + 33, L(q), { width: 134 }));
    out.push(line(142, y + 33, 162, y + 33, 'mc-link'), arrow(172, y + 33, 1, 0, 'mc-head-m', 9), ...muted(157, y + 20, L(m.yes)));
    out.push(rect(174, y, 124, 66, 'mc-node-on'), ...text(236, y + 33, L(m.end[i]), { width: 118, cls: 'mc-b mc-on' }));
    if (i < m.end.length - 1) out.push(...down(40, y + 66, y + 86, 'mc-link', 'mc-head-m'), ...muted(54, y + 77, L(m.no), { anchor: 'start' }));
  });
  let y = 2 + n * 88;
  if (m.end.length > n) { out.push(rect(2, y, 140, 44, 'mc-node-on'), ...text(72, y + 22, L(m.end[n]), { width: 134, cls: 'mc-b mc-on' })); y += 52; } else y -= 14;
  if (m.level) { out.push(rect(2, y, 296, 48, 'mc-ext-solid'), ...text(150, y + 24, L(m.level), { width: 284 })); y += 50; }
  return [out, y];
}

// One page for senior management: the message on top, one chart, what else changes the picture, the question.
export function dashpage(m, L) {
  need(m.values.length === 6, 'six months');
  const out = [rect(2, 2, 296, 296, 'mc-frame'), rect(10, 10, 280, 48, 'mc-cell-on'), ...text(150, 34, L(m.title), { width: 264, cls: 'mc-b mc-on' })];
  const pts = m.values.map((v, k) => [30 + k * 48, 160 - v * 0.8]);
  out.push(rect(10, 66, 280, 122, 'mc-cell'), line(22, 160, 278, 160, 'mc-axis'), line(22, 160 - m.target * 0.8, 278, 160 - m.target * 0.8, 'mc-dash'));
  out.push(path(through(pts), 'mc-run'), ...pts.map(([x, y]) => dot(x, y, 3, 'mc-run-dot')), ...small(150, 176, L(m.chart), { width: 270 }));
  [m.change, m.ask].forEach((t, i) => out.push(rect(10, 196 + i * 50, 280, 44, i ? 'mc-ext-solid' : 'mc-cell'), ...text(150, 218 + i * 50, L(t), { width: 268, cls: 'mc-b' })));
  out.push(rect(2, 308, 296, 46, 'mc-lost'), ...muted(150, 331, L(m.limit), { width: 280 }));
  return [out, 356];
}
