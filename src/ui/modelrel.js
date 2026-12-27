// The drawings of eng.reliability: load against strength, series and parallel, the risk matrix, the falling line of MTBF,
// economic life, the margin above what is needed, the questions that pick a task, one stop with its waiting, and risk
// removed against cost. Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc-
// classes. What follows from numbers is worked out here, and data that would draw something false is refused.
import { need, r1, el, path, line, rect, arrow, text, wrap } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const dot = (cx, cy, cls = 'mc-dot-on', r = 5) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
// comma in Dutch, point in English, at most one decimal
const num = (n, L) => String(Math.round(n * 10) / 10).replace('.', L({ nl: ',', en: '.' }));
const pathOf = (pts) => `M${pts.map((p) => p.map(r1).join(' ')).join('L')}`;
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

// Two bells on one scale of force, new above and after years below. The shaded part is where a load can exceed a strength.
export function loadfit(m, L) {
  const { load, fresh, worn } = m;
  need(fresh.mean - load.mean >= 2.5 * (fresh.sd + load.sd), 'a new part must stand clear of the load');
  need(worn.mean < fresh.mean && worn.mean - load.mean < 2 * (worn.sd + load.sd), 'the old part must be weaker and reach the load');
  const X = (v) => 2 + 2.96 * v;
  const g = (b, v) => Math.exp(-(((v - b.mean) / b.sd) ** 2) / 2);
  const out = [];
  const panel = (title, base, strong, hurt) => {
    const curve = (f) => span(0, 100, 100).map((v) => [X(v), base - 74 * f(v)]);
    out.push(...text(2, base - 106, L(title), { width: 120, anchor: 'start', cls: 'mc-m' }));
    out.push(path(`${pathOf(curve((v) => g(load, v)))}Z`, 'mc-band'));
    if (hurt) out.push(path(`${pathOf(curve((v) => Math.min(g(load, v), g(strong, v))))}Z`, 'mc-halt'));
    out.push(path(pathOf(curve((v) => g(strong, v))), 'mc-arc'), line(2, base, 298, base, 'mc-axis'));
    out.push(...text(X(load.mean), base - 88, L(m.loadName), { width: 120, cls: 'mc-b' }));
    out.push(...text(X(strong.mean), base - 88, L(m.strength), { width: 120, cls: 'mc-b' }));
  };
  panel(m.fresher, 118, fresh, false);
  panel(m.later, 274, worn, true);
  const cross = X((load.mean * worn.sd + worn.mean * load.sd) / (load.sd + worn.sd));
  out.push(line(cross, 274 - 10, cross, 290, 'mc-axis'), ...text(cross, 304, L(m.overlap), { width: 200, cls: 'mc-b' }));
  out.push(...text(298, 330, `${L(m.x)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  return [out, 344];
}

// A reliability block diagram of two parts: in a row and side by side. Both totals follow from the two availabilities.
export function rbd(m, L) {
  need([m.a, m.b].every((v) => v > 0 && v < 100), 'an availability between 0 and 100');
  const [a, b] = [m.a / 100, m.b / 100];
  const out = [];
  const box = (x, y, v) => [rect(x, y, 92, 50, 'mc-node', 5), ...text(x + 46, y + 16, L(m.block), { width: 88, cls: 'mc-s' }), ...text(x + 46, y + 36, `${num(v, L)}%`, { cls: 'mc-b' })];
  const total = (y, v) => [rect(60, y, 180, 30, 'mc-cell-on', 4), ...text(150, y + 15, `${L(m.both)} ${num(v * 100, L)}%`, { width: 176, cls: 'mc-b mc-on' })];
  out.push(...text(2, 14, L(m.series), { width: 200, anchor: 'start', cls: 'mc-b' }));
  out.push(line(6, 52, 294, 52, 'mc-link'), dot(6, 52, 'mc-head-m'), dot(294, 52, 'mc-head-m'), ...box(40, 27, m.a), ...box(168, 27, m.b), ...total(88, a * b));
  out.push(line(2, 134, 298, 134, 'mc-thin'), ...text(2, 154, L(m.parallel), { width: 200, anchor: 'start', cls: 'mc-b' }));
  out.push(path('M6 238H60V203H104M60 238V273H104M196 203H240V238H294M196 273H240V238', 'mc-link'), dot(6, 238, 'mc-head-m'), dot(294, 238, 'mc-head-m'));
  out.push(...box(104, 178, m.a), ...box(104, 248, m.b), ...total(310, 1 - (1 - a) * (1 - b)));
  return [out, 342];
}

// Five by five: chance to the right, consequence upwards, in every cell their product. From `from` on a cell is filled.
// same: two cells with one score, ringed. [chance, consequence].
export function riskmatrix(m, L) {
  const [a, b] = m.same;
  need(a[0] * a[1] === b[0] * b[1] && !(a[0] === b[0] && a[1] === b[1]), 'two different cells with the same score');
  need(a[0] * a[1] < m.from, 'the ringed score lies below the border of the filled corner');
  const [x0, y0, w, h] = [40, 26, 48, 44];
  const X = (c) => x0 + (c - 1) * w;
  const Y = (k) => y0 + (5 - k) * h;
  const out = [...text(2, 13, `${L(m.y)} ↑`, { width: 150, anchor: 'start', cls: 'mc-m' })];
  for (let k = 1; k <= 5; k++) {
    out.push(...text(24, Y(k) + h / 2, String(k), { cls: 'mc-m' }), ...text(X(k) + 23, y0 + 5 * h + 12, String(k), { cls: 'mc-m' }));
    for (let c = 1; c <= 5; c++) {
      const on = c * k >= m.from;
      out.push(rect(X(c), Y(k), 46, h - 2, on ? 'mc-cell-on' : 'mc-cell', 3), ...text(X(c) + 23, Y(k) + h / 2 - 1, String(c * k), { cls: on ? 'mc-b mc-on' : 'mc-b' }));
    }
  }
  for (const [c, k] of m.same) out.push(rect(X(c) + 3, Y(k) + 3, 40, h - 8, 'mc-lost', 8));
  const foot = y0 + 5 * h;
  out.push(...text(278, foot + 30, `${L(m.x)} →`, { width: 150, anchor: 'end', cls: 'mc-m' }));
  out.push(rect(4, foot + 46, 18, 18, 'mc-cell-on', 3), ...text(30, foot + 55, L(m.high), { width: 260, anchor: 'start' }));
  out.push(rect(4, foot + 72, 18, 18, 'mc-lost', 5), ...text(30, foot + 81, L(m.twin), { width: 260, anchor: 'start' }));
  return [out, foot + 92];
}

// The share of units without a failure after time t, at random failures: e to the power of -t / MTBF, up to 3 x MTBF.
export function survival(m, L) {
  need(m.mtbf > 0, 'an MTBF above zero');
  const [x0, x1, y0, y1] = [30, 280, 268, 62];
  const X = (k) => x0 + ((x1 - x0) * k) / 3;
  const Y = (v) => y0 - (y0 - y1) * v;
  const out = [line(x0, y0, 294, y0, 'mc-axis'), line(x0, y0, x0, y1 - 12, 'mc-axis')];
  out.push(line(X(1), y0, X(1), y1, 'mc-dash'), ...text(X(1), y1 - 12, L(m.name), { width: 120, cls: 'mc-b' }));
  out.push(path(pathOf(span(0, 3, 90).map((k) => [X(k), Y(Math.exp(-k))])), 'mc-curve'));
  for (let k = 0; k <= 3; k++) {
    const v = Math.exp(-k);
    out.push(dot(X(k), Y(v)), ...text(X(k) + 6, Y(v) - 14, `${Math.round(v * 100)}%`, { anchor: k === 3 ? 'middle' : 'start', cls: k === 1 ? 'mc-big' : 'mc-b' }));
    out.push(...text(X(k), y0 + 16, num(k * m.mtbf, L), { cls: 'mc-s', font: S }));
  }
  out.push(...text(2, 14, `${L(m.y)} ↑`, { width: 296, anchor: 'start', cls: 'mc-m' }));
  out.push(...text(294, y0 + 40, `${L(m.x)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  return [out, y0 + 52];
}

// Costs a year against the years an asset is kept (no interest, no value left): the price spread over the years, the
// average yearly use cost that rises by `grow` a year, and their sum. The year with the lowest sum is worked out.
export function econlife(m, L) {
  need(m.grow > 0, 'the yearly use cost has to rise');
  const own = (n) => m.price / n;
  const run = (n) => m.first + (m.grow * (n - 1)) / 2;
  const years = Array.from({ length: m.to - m.from + 1 }, (_, i) => m.from + i);
  const total = (n) => own(n) + run(n);
  const best = years.reduce((a, b) => (total(b) < total(a) ? b : a));
  need(best > m.from && best < m.to && years.filter((n) => total(n) - total(best) < 1e-9).length === 1, 'one lowest year, inside the axis');
  const [x0, x1, y0, y1] = [10, 290, 244, 40];
  const top = Math.max(...years.map(total)) * 1.05;
  const X = (n) => x0 + ((x1 - x0) * (n - m.from)) / (m.to - m.from);
  const Y = (v) => y0 - ((y0 - y1) * v) / top;
  const curve = (f, cls) => path(pathOf(years.map((n) => [X(n), Y(f(n))])), cls);
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 296, anchor: 'start', cls: 'mc-m' }), line(x0, y0, x1 + 4, y0, 'mc-axis'), line(x0, y0, x0, y1 - 8, 'mc-axis')];
  out.push(line(X(best), y0, X(best), Y(total(best)), 'mc-axis'), curve(own, 'mc-hop'), curve(run, 'mc-run'), curve(total, 'mc-curve'), dot(X(best), Y(total(best))));
  out.push(...text(X(best), Y(total(best)) - 18, num(total(best), L), { cls: 'mc-big' }));
  for (const n of [m.from, best, m.to]) out.push(...text(X(n), y0 + 15, String(n), { cls: n === best ? 'mc-b' : 'mc-s', font: n === best ? 14 : S }));
  out.push(...text(x1, y0 + 36, `${L(m.x)} →`, { width: 240, anchor: 'end', cls: 'mc-m' }));
  const key = (x, y, cls, label) => [line(x, y, x + 24, y, cls), ...text(x + 30, y, L(label), { width: 118, anchor: 'start', cls: 'mc-s', font: S })];
  out.push(...key(4, 306, 'mc-curve', m.total), ...key(156, 306, 'mc-hop', m.own), ...key(4, 332, 'mc-run', m.run));
  out.push(dot(168, 332), ...text(186, 332, L(m.best), { width: 110, anchor: 'start', cls: 'mc-s', font: S }));
  return [out, 346];
}

// What the machine can do against what the users need, over time. It wears, upkeep brings it back, and it stays above the
// need. The margin is the difference at the start.
export function margin(m, L) {
  need(m.can > m.need, 'what it can do must exceed the need: otherwise it is a design problem');
  need(m.low > m.need && m.low < m.can, 'the lowest point stays above the need and below what it can');
  const [y1, y0] = [56, 228];
  const top = m.can + 4;
  const bot = m.need - 14;
  const Y = (v) => y0 - ((y0 - y1) * (v - bot)) / (top - bot);
  const out = [line(12, 262, 294, 262, 'mc-axis'), line(12, 262, 12, 36, 'mc-axis')];
  const X = (t) => 12 + 270 * t;
  const pts = [0, 1, 2].flatMap((i) => span(0, 1, 20).map((s) => [X((i + s) / 3), Y(m.can - (m.can - m.low) * s * s)]));
  out.push(path(pathOf(pts), 'mc-curve'), line(12, Y(m.need), 294, Y(m.need), 'mc-dash'));
  out.push(line(30, Y(m.can) + 2, 30, Y(m.need) - 2, 'mc-axis'), arrow(30, Y(m.can) + 2, 0, -1, 'mc-head-m', 8), arrow(30, Y(m.need) - 2, 0, 1, 'mc-head-m', 8));
  out.push(...text(40, (Y(m.low) + Y(m.need)) / 2, `${L(m.room)}: ${num(m.can - m.need, L)} ${L(m.unit)}`, { width: 250, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(2, 20, L(m.canName), { width: 280, anchor: 'start', cls: 'mc-b' }));
  out.push(line(X(2 / 3), Y(m.low), X(2 / 3), Y(m.can), 'mc-axis'), arrow(X(2 / 3), Y(m.can) - 1, 0, -1, 'mc-head-m', 8));
  out.push(...text(X(2 / 3), Y(m.can) - 12, L(m.upkeep), { width: 100, cls: 'mc-m' }));
  out.push(...text(294, Y(m.need) + 18, L(m.needName), { width: 260, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(294, 280, `${L(m.x)} →`, { width: 120, anchor: 'end', cls: 'mc-m' }));
  return [out, 292];
}

// Three questions down the left, each with an end to the right, and a last end below. ask[0] leaves on "no".
export function taskask(m, L) {
  need(m.ask.length === 3 && m.out.length === 4, 'three questions and four ends');
  const out = [];
  const [w, h, pitch] = [160, 62, 96];
  m.ask.forEach((q, i) => {
    const y = 4 + i * pitch;
    const mid = y + h / 2;
    out.push(rect(2, y, w, h, 'mc-node', 6), ...text(2 + w / 2, mid, L(q), { width: w - 14, cls: 'mc-b' }));
    out.push(line(w + 2, mid, 190, mid, 'mc-link'), arrow(196, mid, 1, 0, 'mc-head-m', 8), ...small(w + 17, mid - 10, L(i ? m.yes : m.no)));
    out.push(rect(198, y, 100, h, 'mc-cell-on', 6), ...text(248, mid, L(m.out[i]), { width: 96, cls: 'mc-b mc-s mc-on', font: S }));
    out.push(line(30, y + h, 30, y + pitch - 6, 'mc-link'), arrow(30, y + pitch - 1, 0, 1, 'mc-head-m', 8), ...small(40, y + h + 16, L(i ? m.no : m.yes), { anchor: 'start' }));
  });
  const y = 4 + 3 * pitch;
  out.push(rect(2, y, 200, 44, 'mc-cell-on', 6), ...text(102, y + 22, L(m.out[3]), { width: 190, cls: 'mc-b mc-on' }));
  return [out, y + 46];
}

// One stop, from failure to running again, to scale from top to bottom: the waits and then the hands-on repair. Below it
// the two availabilities: MTBF / (MTBF + repair) and MTBF / (MTBF + whole stop).
export function downtime(m, L) {
  need(m.waits.length > 0 && m.mtbf > 0 && m.repair.hours > 0, 'a time between failures, waiting and repair');
  const parts = [...m.waits, m.repair];
  const sum = parts.reduce((n, p) => n + p.hours, 0);
  const unit = 228 / sum;
  need(parts.every((p) => p.hours * unit >= 17), 'a piece too short to carry its name');
  const out = [];
  let y = 4;
  parts.forEach((p, i) => {
    const h = p.hours * unit;
    const last = i === parts.length - 1;
    out.push(rect(2, y, 84, h, last ? 'mc-cell-on mc-bar' : 'mc-cell mc-bar', 0));
    out.push(...text(44, y + h / 2, `${num(p.hours, L)} ${L(m.unit)}`, { width: 80, cls: last ? 'mc-b mc-on' : 'mc-b' }));
    out.push(...text(96, y + h / 2, L(p.name), { width: 200, anchor: 'start' }));
    y += h;
  });
  const pct = (down) => `${((100 * m.mtbf) / (m.mtbf + down)).toFixed(1).replace('.', L({ nl: ',', en: '.' }))}%`;
  [[m.inherent, m.repair.hours, 'mc-cell-on', ' mc-on'], [m.whole, sum, 'mc-cell', '']].forEach(([name, down, cls, on], i) => {
    const x = 2 + i * 150;
    out.push(rect(x, 244, 146, 84, cls, 6), ...text(x + 73, 270, L(name), { width: 138, cls: `mc-b${on}` }), ...text(x + 73, 308, pct(down), { cls: `mc-big${on}` }));
  });
  return [out, 330];
}

// Risk a year before and after an intervention, the difference, and the yearly cost of it, all on one scale. It is only
// drawn when the risk removed is bigger than the cost.
export function payoff(m, L) {
  need(m.after < m.before, 'the risk after is lower than before');
  const removed = m.before - m.after;
  need(removed > m.cost, 'the intervention does not pay: the verdict would be false');
  const unit = 250 / m.before;
  const out = [...text(2, 13, L(m.unit), { width: 296, anchor: 'start', cls: 'mc-m' })];
  const bar = (y, x, v, cls, label, value) => {
    out.push(...text(2, y, label, { width: 296, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(x, y + 12, v * unit, 30, `${cls} mc-bar`, 3), ...text(x + v * unit + 6, y + 27, value, { anchor: 'start', cls: 'mc-b' }));
  };
  bar(40, 2, m.before, 'mc-cell', L(m.now), num(m.before, L));
  bar(104, 2, m.after, 'mc-cell', L(m.then), num(m.after, L));
  const x = 2 + m.after * unit;
  out.push(line(x, 146, x, 168, 'mc-axis'));
  bar(168, x, removed, 'mc-cell-on', L(m.removed), num(removed, L));
  bar(232, 2, m.cost, 'mc-halt', L(m.costName), num(m.cost, L));
  out.push(rect(2, 292, 296, 34, 'mc-ext-solid', 6), ...text(150, 309, `${num(removed, L)} > ${num(m.cost, L)}: ${L(m.verdict)}`, { width: 290, cls: 'mc-b' }));
  return [out, 328];
}
