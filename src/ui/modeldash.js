// Drawings for the model cards of perf.dashboards: a chooser of chart forms, the order in which the eye compares,
// sparklines in a table, the period a chart starts in, variance against variation, colour on a grey screen, house style
// against meaning, the phone version, the reading of a weekly number and a one-page story. Same pencil and rules as
// modelshapes.js: data in, plain nodes out, colours through the mc- classes. Every bar here starts at zero, and green
// and red only say good and bad.
import { need, path, line, rect, arrow, text, dot, down } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { width: 130, cls: 'mc-s', font: 13, ...o });
const muted = (x, y, label, o = {}) => small(x, y, label, { cls: 'mc-s mc-m', ...o });
const through = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('');

// Four questions, each with a small picture of the form that answers it: a line, bars, a table, one large number.
export function dashchoose(m, L) {
  need(m.rows.length === 4, 'four questions');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * 86;
    out.push(rect(2, y, 296, 80, 'mc-cell'), rect(8, y + 8, 92, 64, 'mc-gap', 4));
    if (i === 0) {
      const pts = [[16, 58], [32, 52], [48, 54], [64, 40], [80, 34], [94, 20]].map(([px, py]) => [px, y + py]);
      out.push(line(14, y + 66, 96, y + 66, 'mc-axis'), path(through(pts), 'mc-run'), ...pts.map(([px, py]) => dot(px, py, 2.5, 'mc-run-dot')));
    } else if (i === 1) {
      [74, 58, 39, 24].forEach((w, k) => out.push(rect(18, y + 13 + k * 14, w, 10, 'mc-bin', 1)));
      out.push(line(18, y + 10, 18, y + 70, 'mc-axis'));
    } else if (i === 2) {
      for (let k = 0; k <= 3; k++) out.push(line(16, y + 14 + k * 17, 92, y + 14 + k * 17, 'mc-thin'));
      [16, 54, 92].forEach((x) => out.push(line(x, y + 14, x, y + 65, 'mc-thin')));
      for (let k = 0; k < 3; k++) out.push(line(22, y + 23 + k * 17, 44, y + 23 + k * 17, 'mc-rule'), line(66, y + 23 + k * 17, 80, y + 23 + k * 17, 'mc-rule'));
    } else {
      out.push(...text(54, y + 32, '26', { cls: 'mc-big' }), ...small(54, y + 58, 'max. 20'));
    }
    out.push(...text(202, y + 27, L(r.ask), { width: 184, cls: 'mc-b' }), ...text(202, y + 61, L(r.form), { width: 184, cls: 'mc-m' }));
  });
  return [out, 344];
}

// The same two values four ways, from easy to compare at the top to hard at the bottom.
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
      [a, b].forEach((v, k) => out.push(rect(132, y + 17 + k * 22, v * s, 14, 'mc-bin', 1)));
      out.push(line(132, y + 10, 132, y + 60, 'mc-axis'));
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

// A table with a sparkline behind each number: the shape of the last weeks, no axis.
export function dashspark(m, L) {
  need(m.rows.length === 3 && m.rows.every((r) => r.points.length > 5), 'three rows with a line');
  const out = [...muted(14, 18, L(m.who), { anchor: 'start' }), ...muted(150, 18, L(m.value), { anchor: 'end' }), ...muted(232, 18, L(m.trend))];
  out.push(line(2, 34, 298, 34, 'mc-link'));
  m.rows.forEach((r, i) => {
    const y = 38 + i * 62;
    out.push(...text(14, y + 30, r.name, { anchor: 'start', cls: 'mc-b' }), ...text(150, y + 30, r.shown, { anchor: 'end', cls: 'mc-big' }));
    const [lo, hi] = [Math.min(...r.points), Math.max(...r.points)];
    const pts = r.points.map((v, k) => [180 + (k * 104) / (r.points.length - 1), y + 42 - ((v - lo) / (hi - lo || 1)) * 24]);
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
    out.push(path(through(pts), 'mc-curve'), dot(...pts[0], 6, 'mc-dot-on'), ...text(x + 73, 320, L(result), { width: 134 }));
  });
  return [out, 340];
}

// Plan as a dashed line, the usual variation as a band, and one month above plan that stays inside the band.
export function dashvary(m, L) {
  const { values, plan, from, to } = m;
  const last = values[values.length - 1];
  need(values.every((v) => v >= from && v <= to) && last > plan && from < plan && plan < to, 'every month in the band and the last one above plan');
  const Y = (v) => 190 - (v - from) * 5;
  const X = (k) => 24 + (k * 196) / (values.length - 1);
  const top = Y(to);
  const bottom = Y(from);
  const out = [rect(2, top, 236, bottom - top, 'mc-zone', 4), line(2, Y(plan), 238, Y(plan), 'mc-dash')];
  out.push(path(through(values.map((v, k) => [X(k), Y(v)])), 'mc-run'), ...values.map((v, k) => dot(X(k), Y(v), 3, 'mc-run-dot')));
  const x = X(values.length - 1);
  out.push(line(x + 9, Y(plan), x + 9, Y(last) + 2, 'mc-arc'), arrow(x + 9, Y(last) - 4, 0, -1, 'mc-head', 9));
  out.push(...text(298, Y(last) - 22, L(m.gap), { width: 90, anchor: 'end', cls: 'mc-b' }), ...muted(298, Y(plan) + 14, L(m.planName), { width: 56, anchor: 'end' }));
  out.push(path(`M2 ${bottom + 8}v8h236v-8`, 'mc-line'), ...text(120, bottom + 34, L(m.spread), { width: 260, cls: 'mc-b' }), ...muted(120, bottom + 54, L(m.note), { width: 290 }));
  return [out, bottom + 68];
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

// A report page: house style in the head, calm numbers, green and red only beside the variance, with the word.
export function dashhouse(m, L) {
  need(m.rows.length === 3, 'three rows');
  const out = [rect(2, 2, 296, 244, 'mc-frame'), rect(2, 2, 296, 48, 'mc-cell-on'), dot(28, 26, 12, 'mc-head-bone'), ...text(52, 26, L(m.head), { width: 240, anchor: 'start', cls: 'mc-b mc-on' })];
  m.rows.forEach(([name, plan, actual], i) => {
    const y = 62 + i * 60;
    const d = actual - plan;
    out.push(...text(14, y + 24, name, { anchor: 'start' }), line(44, y, 44, y + 48, 'mc-axis'));
    out.push(rect(44, y + 6, plan * 1.7, 16, 'mc-frame', 1), rect(44, y + 26, actual * 1.7, 16, 'mc-head-m', 1));
    out.push(rect(212, y + 10, 78, 28, d > 0 ? 'mc-go' : 'mc-halt'), ...text(251, y + 24, `${d > 0 ? '+' : '−'}${Math.abs(d)} ${L(d > 0 ? m.good : m.bad)}`, { width: 90, cls: 'mc-b' }));
  });
  out.push(...text(150, 266, L(m.brand), { width: 290, cls: 'mc-b' }), ...text(150, 292, L(m.calm), { width: 290 }), ...text(150, 318, L(m.colour), { width: 290 }));
  return [out, 330];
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

// A weekly or monthly number, read in three questions from the top, with one more check below.
export function dashreact(m, L) {
  need(m.ask.length === 3 && m.end.length === 4, 'three questions and four ends');
  const out = [];
  const exit = (y, word, end) => {
    out.push(line(142, y + 33, 158, y + 33, 'mc-link'), arrow(166, y + 33, 1, 0, 'mc-head-m', 8), ...muted(154, y + 20, L(word)));
    out.push(rect(168, y, 130, 66, 'mc-cell'), ...text(233, y + 33, L(end), { width: 124, cls: 'mc-s', font: 13 }));
  };
  m.ask.forEach((q, i) => {
    const y = 2 + i * 88;
    out.push(rect(2, y, 140, 66, 'mc-node'), ...text(72, y + 33, L(q), { width: 130, cls: 'mc-b' }));
    exit(y, i === 1 ? m.no : m.yes, m.end[i]);
    out.push(...down(40, y + 66, y + 86, 'mc-link', 'mc-head-m'), ...muted(54, y + 77, L(i === 1 ? m.yes : m.no), { anchor: 'start' }));
  });
  out.push(rect(2, 266, 140, 44, 'mc-cell'), ...text(72, 288, L(m.end[3]), { width: 134, cls: 'mc-s', font: 13 }));
  out.push(rect(2, 318, 296, 48, 'mc-cell-on'), ...text(150, 342, L(m.level), { width: 282, cls: 'mc-b mc-on' }));
  return [out, 368];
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
