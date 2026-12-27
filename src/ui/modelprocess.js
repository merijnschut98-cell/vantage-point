// The drawings of eng.process (process technology): a pan beside a pipe, three diagrams of one pump, a cascade, squeeze
// and shift, a mass balance, recycle with purge, a Sankey, the composite curves of pinch analysis, two cubes and a capacity
// profile. Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes. What follows
// from numbers is worked out, false data is refused.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { font: 13, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const bold = (x, y, label, o = {}) => text(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const circle = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
// A number as the language writes it: 1.000 and 1,5 in Dutch, 1,000 and 1.5 in English.
const fmt = (L) => (v) => {
  const [dot, comma] = [L({ nl: '.', en: ',' }), L({ nl: ',', en: '.' })];
  const [whole, part] = String(Math.round(v * 100) / 100).split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, dot) + (part ? comma + part : '');
};
const to = (x, y, dx, dy, cls = 'mc-head') => arrow(x, y, dx, dy, cls, 10);
const valve = (x, y, cls = 'mc-gap mc-line') => [poly([[x - 9, y - 7], [x, y], [x - 9, y + 7]], cls), poly([[x + 9, y - 7], [x, y], [x + 9, y + 7]], cls)];

// Above: one vessel three times (fill, work, empty), one lot. Below: a pipe that flows on; at each point the same
// temperature at nine o'clock and at three.
export function panpipe(m, L) {
  need(m.temps.length === 3 && m.temps.every((t, i) => !i || t > m.temps[i - 1]), 'temps: three, rising along the pipe');
  need(m.times.length === 2, 'times: two moments');
  const out = [...bold(2, 12, L(m.pan), { width: 296, anchor: 'start' })];
  [m.fill, m.work, m.empty].forEach((name, i) => {
    const x = 20 + i * 104;
    const level = [22, 44, 14][i];
    out.push(rect(x, 82 - level, 52, level, 'mc-node-on', 2), path(`M${x} 30V82H${x + 52}V30`, 'mc-frame'));
    out.push(...text(x + 26, 98, L(name), { width: 90 }));
    if (i < 2) out.push(line(x + 60, 58, x + 86, 58, 'mc-arc'), to(x + 96, 58, 1, 0));
  });
  out.push(line(14, 36, 40, 36, 'mc-link'), to(44, 46, 0, 1, 'mc-head-m'), line(280, 76, 290, 76, 'mc-link'), to(300, 76, 1, 0, 'mc-head-m'), ...small(150, 120, L(m.lot), { width: 290, cls: 'mc-m' }));
  out.push(line(2, 138, 298, 138, 'mc-thin'), ...bold(2, 158, L(m.pipe), { width: 296, anchor: 'start' }));
  out.push(rect(40, 178, 220, 30, 'mc-node-on', 4));
  out.push(line(4, 193, 28, 193, 'mc-arc'), to(38, 193, 1, 0), line(262, 193, 284, 193, 'mc-arc'), to(296, 193, 1, 0));
  const xs = [78, 150, 222];
  for (const x of xs) out.push(circle(x, 193, 5, 'mc-gap'), line(x, 210, x, 222, 'mc-link'));
  m.times.forEach((time, row) => {
    const y = 234 + row * 22;
    out.push(...small(2, y, time, { width: 50, anchor: 'start', cls: 'mc-m' }));
    m.temps.forEach((t, i) => out.push(...text(xs[i], y, `${t} °C`, { width: 60 })));
  });
  out.push(...small(150, 280, L(m.same), { width: 290, cls: 'mc-m' }));
  return [out, 292];
}

// One pump, three drawings: the block it belongs to, the main equipment around it, and every valve and instrument.
export function zoomthree(m, L) {
  need(m.names.length === 3 && m.steps.length === 3, 'three drawings and three steps');
  const pump = (x, y) => [circle(x, y, 13, 'mc-cell-on'), poly([[x - 5, y - 8], [x + 9, y], [x - 5, y + 8]], 'mc-gap')];
  const head = (i, y) => bold(2, y, `${i + 1}. ${L(m.names[i])}`, { width: 296, anchor: 'start' });
  const out = [...head(0, 10)];
  m.steps.forEach((s, i) => {
    const x = 2 + i * 101;
    out.push(rect(x, 24, 94, 36, i === 1 ? 'mc-cell-on' : 'mc-cell', 4), ...small(x + 47, 42, L(s), { width: 94, cls: i === 1 ? 'mc-b mc-on' : '' }));
    if (i < 2) out.push(line(x + 94, 42, x + 96, 42, 'mc-arc'), to(x + 101, 42, 1, 0));
  });
  out.push(line(103, 62, 2, 76, 'mc-lost'), line(197, 62, 298, 76, 'mc-lost'));
  // the main equipment: balance tank, pump, heat exchanger
  out.push(...head(1, 88), path('M50 135H91', 'mc-arc'), path('M117 135H196', 'mc-arc'), path('M228 135H288', 'mc-arc'), to(298, 135, 1, 0));
  out.push(rect(14, 114, 36, 42, 'mc-cell', 4), ...pump(104, 135), circle(212, 135, 16, 'mc-cell'), path('M196 135L204 126L212 143L220 126L228 135', 'mc-frame'));
  out.push(...small(32, 166, L(m.tank), { width: 60 }), ...small(104, 164, m.pump, { width: 70 }), ...small(212, 164, m.exchanger, { width: 70 }));
  out.push(...small(157, 120, m.flow, { width: 90, cls: 'mc-m' }), ...small(268, 120, m.temp, { width: 60, cls: 'mc-m' }));
  out.push(line(91, 172, 2, 190, 'mc-lost'), line(117, 172, 298, 190, 'mc-lost'));
  // every pipe, valve and instrument around the same pump
  out.push(...head(2, 204), path('M2 262H137', 'mc-arc'), path('M163 262H290', 'mc-arc'), to(298, 262, 1, 0));
  out.push(...pump(150, 262), ...valve(96, 262), ...valve(202, 262));
  out.push(path('M58 262V294', 'mc-arc'), ...valve(58, 294), line(256, 262, 256, 244, 'mc-link'), circle(256, 228, 18, 'mc-gap mc-line'));
  m.meter.split(' ').forEach((t, i) => out.push(...small(256, 220 + i * 16, t, { width: 34 })));
  out.push(...small(150, 290, m.pump, { width: 70 }), ...small(96, 240, m.valves[0], { width: 60 }), ...small(202, 240, m.valves[1], { width: 60 }));
  out.push(...small(58, 316, m.valves[2], { width: 60 }));
  return [out, 328];
}

// The outer loop sets the setpoint of the inner one; the inner one works the valve. Each gets its own reading back.
// Solid is a pipe, dashed is a signal.
export function cascade(m, L) {
  need(m.loops.length === 2, 'two loops: the outer one first');
  const out = [];
  m.loops.forEach((l, i) => {
    const y = 4 + i * 96;
    out.push(rect(52, y, 184, 54, i ? 'mc-cell-on' : 'mc-cell'));
    out.push(...bold(144, y + 17, L(l.name), { width: 178, cls: i ? 'mc-on' : '' }), ...text(144, y + 38, L(l.what), { width: 178, cls: i ? 'mc-on' : 'mc-m' }));
  });
  out.push(path('M144 58V88', 'mc-dash'), to(144, 99, 0, 1, 'mc-head-on'), ...small(154, 78, L(m.setpoint), { width: 100, anchor: 'start' }));
  // inner loop: down to the valve, the flow meter back up beside the box
  out.push(path('M144 154V212', 'mc-dash'), to(144, 222, 0, 1, 'mc-head-on'));
  out.push(path('M0 232H190V252', 'mc-arc'), to(190, 262, 0, 1), ...valve(144, 232), ...small(144, 254, L(m.valve), { width: 60 }));
  out.push(circle(28, 232, 13, 'mc-gap mc-line'), ...small(28, 232, 'FT', { width: 24 }), path('M28 219V127H42', 'mc-dash'), to(52, 127, 1, 0, 'mc-head-on'));
  // outer loop: the level in the tank back up, the long way
  out.push(rect(158, 296, 78, 40, 'mc-node', 0), path('M158 272V336H236V272', 'mc-frame'), line(158, 296, 236, 296, 'mc-line'), ...small(197, 317, L(m.tank), { width: 74 }));
  out.push(path('M236 320H268', 'mc-arc'), to(278, 320, 1, 0));
  out.push(circle(270, 280, 13, 'mc-gap mc-line'), ...small(270, 280, 'LT', { width: 24 }), line(236, 290, 258, 284, 'mc-link'));
  out.push(path('M270 267V31H246', 'mc-dash'), to(236, 31, -1, 0, 'mc-head-on'));
  return [out, 340];
}

// The target sits three standard deviations under the limit, so that hardly anything goes over it.
export const aim = (limit, sd) => Math.round((limit - 3 * sd) * 100) / 100;

// Three hills on one scale: now, after squeezing, after shifting. Same area, so half the spread is twice as high.
export function squeeze(m, L) {
  need(m.sd > 0 && m.narrow > 0 && m.narrow < m.sd, 'narrow: a smaller spread than now');
  const n = fmt(L);
  const [lo, hi] = [aim(m.limit, m.sd) - 3 * m.sd - 0.1, m.limit + 0.2];
  const X = (v) => 8 + ((v - lo) / (hi - lo)) * 252;
  const rows = [[m.sd, aim(m.limit, m.sd)], [m.narrow, aim(m.limit, m.sd)], [m.narrow, aim(m.limit, m.narrow)]];
  const out = [];
  rows.forEach(([sd, mid], i) => {
    const [top, base] = [12 + i * 104, 96 + i * 104];
    const high = (28 * m.sd) / sd;
    const d = Array.from({ length: 41 }, (_, k) => { const z = -3 + k * 0.15; return `${r1(X(mid + z * sd))} ${r1(base - high * Math.exp((-z * z) / 2))}`; });
    out.push(...bold(2, top, `${i + 1}. ${L(m.rows[i])}`, { width: 200, anchor: 'start' }));
    out.push(line(8, base, 292, base, 'mc-axis'), path(`M${d.join('L')}`, 'mc-curve'), line(X(mid), base, X(mid), base - high, 'mc-dash'));
    out.push(...small(X(mid), base + 11, `${n(mid)}%`, { width: 60 }));
  });
  // the shift itself: from the old target to the new one
  out.push(line(X(rows[1][1]), 236, X(rows[2][1]) - 9, 236, 'mc-arc'), to(X(rows[2][1]), 236, 1, 0));
  out.push(line(X(m.limit), 26, X(m.limit), 304, 'mc-stop'), ...small(298, 14, `${L(m.limitName)} ${n(m.limit)}%`, { width: 110, anchor: 'end' }));
  out.push(...small(150, 340, L(m.x), { width: 290, cls: 'mc-m' }));
  return [out, 350];
}

// A box with two streams in and one out; what is left stays inside and is worked out.
export function massbox(m, L) {
  need(m.in.length === 2 && m.out.length === 1, 'two streams in and one out');
  const n = fmt(L);
  const sum = (l) => l.reduce((a, s) => a + s.kg, 0);
  const stays = sum(m.in) - sum(m.out);
  need(stays >= 0, 'more out than in: the box started empty');
  const out = [rect(96, 36, 108, 150, 'mc-cell'), ...bold(150, 54, L(m.box), { width: 104 })];
  // the part that stays, as a level in the box, to scale with what went in
  const h = (stays / sum(m.in)) * 100;
  out.push(rect(97, 140, 106, 45, 'mc-bank mc-line', 0), rect(97, 140 - h, 106, h, 'mc-node-on', 0), line(97, 140, 203, 140, 'mc-lost'));
  out.push(...bold(150, 84, L(m.stays), { width: 104 }), ...text(150, 104, `${n(stays)} kg`, { width: 100 }));
  m.in.forEach((s, i) => {
    const y = 70 + i * 74;
    out.push(line(4, y, 84, y, 'mc-arc'), to(95, y, 1, 0), ...text(44, y - 16, L(s.name), { width: 86 }), ...text(44, y + 18, `${n(s.kg)} kg`, { width: 86 }));
  });
  out.push(line(205, 107, 286, 107, 'mc-arc'), to(297, 107, 1, 0), ...text(251, 90, L(m.out[0].name), { width: 90 }), ...text(251, 126, `${n(m.out[0].kg)} kg`, { width: 90 }));
  out.push(...bold(150, 208, `${L(m.inName)} = ${L(m.outName)} + ${L(m.stays)}`, { width: 296 }));
  out.push(...text(150, 232, `${n(sum(m.in))} = ${n(sum(m.out))} + ${n(stays)}`, { width: 280, cls: 'mc-big' }));
  return [out, 248];
}

// What flows where: the loop adds to the feed of the unit; in a steady state the product and the purge make the fresh feed.
export function streams(fresh, back, purge) {
  return { fresh, back, purge, feed: fresh + back, product: fresh - purge };
}
export function recycle(m, L) {
  need(m.purge > 0 && m.purge < m.back && m.purge < m.fresh, 'purge: a small stream, above zero and smaller than the recycle');
  need(m.back > 0, 'back: above zero');
  const s = streams(m.fresh, m.back, m.purge);
  const n = fmt(L);
  const out = [rect(114, 78, 80, 64, 'mc-node-on'), ...bold(154, 110, L(m.box), { width: 76, cls: 'mc-on' })];
  out.push(line(4, 110, 62, 110, 'mc-arc'), circle(70, 110, 6, 'mc-cell-on'), line(76, 110, 102, 110, 'mc-arc'), to(113, 110, 1, 0));
  out.push(line(194, 110, 285, 110, 'mc-arc'), to(297, 110, 1, 0));
  out.push(path('M230 110V210H70V128', 'mc-arc'), to(70, 117, 0, -1), circle(230, 110, 6, 'mc-cell-on'));
  out.push(path('M150 210V246', 'mc-link'), ...valve(150, 232), to(150, 258, 0, 1, 'mc-head-m'));
  out.push(...bold(36, 74, L(m.freshName), { width: 70 }), ...text(36, 92, n(s.fresh), { width: 70 }));
  out.push(...bold(262, 74, L(m.outName), { width: 74 }), ...text(262, 92, n(s.product), { width: 74 }));
  out.push(...bold(92, 38, L(m.feed), { width: 150 }), ...text(92, 58, n(s.feed), { width: 80 }), line(92, 68, 92, 102, 'mc-lost'));
  out.push(...bold(110, 178, L(m.backName), { width: 74 }), ...text(110, 196, n(s.back), { width: 60 }));
  out.push(...bold(168, 260, `${L(m.purgeName)} ${n(s.purge)}`, { width: 130, anchor: 'start' }));
  out.push(...small(298, 12, L(m.unit), { width: 120, anchor: 'end', cls: 'mc-m' }));
  return [out, 272];
}

// Bands as wide as the energy: two streams in, four out, and in equals out. The first one out is the useful one.
export function sankey(m, L) {
  need(m.in.length === 2 && m.out.length === 4, 'two streams in and four out');
  const sum = (l) => l.reduce((a, x) => a + x.value, 0);
  need(sum(m.in) === sum(m.out) && sum(m.in) > 0, 'in and out must be equal');
  const k = 200 / sum(m.in);
  // a band: flat, a smooth bend from (xa, y0) to (xb, y1), flat again; with a point when it leaves
  const band = (x0, xa, xb, x1, y0, y1, h, cls, point) => {
    const bend = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [xa + (xb - xa) * t, y0 + (y1 - y0) * t * t * (3 - 2 * t)]; });
    const top = [[x0, y0], ...bend, [x1, y1]];
    return poly([...top, ...(point ? [[x1 + 12, y1 + h / 2]] : []), ...top.map(([x, y]) => [x, y + h]).reverse()], cls);
  };
  const out = [];
  let [left, mid] = [9, 21];
  m.in.forEach((s) => {
    const h = s.value * k;
    out.push(band(2, 104, 138, 140, left, mid, h, 'mc-bank'), ...text(10, left + h / 2, `${L(s.name)} ${s.value}`, { width: 130, anchor: 'start' }));
    [left, mid] = [left + h + 24, mid + h];
  });
  let [from, at] = [21, 0];
  m.out.forEach((s, i) => {
    const h = s.value * k;
    out.push(band(138, 140, 178, 286, from, at, h, i ? 'mc-bank' : 'mc-node-on', true));
    out.push(...(i ? text : bold)(184, at + h / 2, `${L(s.name)} ${s.value}`, { width: 108, anchor: 'start', cls: i ? '' : 'mc-on' }));
    [from, at] = [from + h, at + h + 14];
  });
  out.push(...small(2, 262, L(m.unit), { width: 200, anchor: 'start', cls: 'mc-m' }));
  return [out, 272];
}

// Heat below each temperature, all hot streams or all cold streams added. A stream is [from, to, cp].
function cumulative(list) {
  const ts = [...new Set(list.flatMap(([a, b]) => [a, b]))].sort((a, b) => a - b);
  let h = 0;
  return ts.map((t, i) => {
    if (i) h += list.filter(([a, b]) => Math.min(a, b) <= ts[i - 1] && Math.max(a, b) >= t).reduce((s, [, , cp]) => s + cp, 0) * (t - ts[i - 1]);
    return [h, t];
  });
}
// The heat of a curve below temperature t, and the temperature of a curve at heat h.
const heatAt = (c, t) => {
  if (t <= c[0][1]) return c[0][0];
  for (let i = 1; i < c.length; i++) if (t <= c[i][1]) return c[i - 1][0] + ((t - c[i - 1][1]) / (c[i][1] - c[i - 1][1])) * (c[i][0] - c[i - 1][0]);
  return c.at(-1)[0];
};
const tempAt = (c, q) => {
  for (let i = 1; i < c.length; i++) if (q <= c[i][0]) return c[i - 1][1] + ((q - c[i - 1][0]) / (c[i][0] - c[i - 1][0])) * (c[i][1] - c[i - 1][1]);
  return c.at(-1)[1];
};
// The composite curves: the cold one is pushed to the right until it comes no closer than dt to the hot one.
export function composite(hot, cold, dt) {
  const [h, c] = [cumulative(hot), cumulative(cold)];
  const tries = [
    ...c.filter(([, t]) => t + dt > h[0][1] && t + dt < h.at(-1)[1]).map(([q, t]) => ({ shift: heatAt(h, t + dt) - q, cold: t })),
    ...h.filter(([, t]) => t - dt > c[0][1] && t - dt < c.at(-1)[1]).map(([q, t]) => ({ shift: q - heatAt(c, t - dt), cold: t - dt })),
  ];
  const best = tries.reduce((a, b) => (b.shift > a.shift ? b : a));
  const shift = Math.max(0, best.shift);
  const reuse = h.at(-1)[0] - shift;
  return { hot: h, cold: c.map(([q, t]) => [q + shift, t]), cool: shift, reuse, heat: c.at(-1)[0] - reuse, pinch: { q: heatAt(h, best.cold + dt), hot: best.cold + dt, cold: best.cold } };
}
export function pinchcurves(m, L) {
  need(m.dt > 0, 'dt: above zero');
  const c = composite(m.hot, m.cold, m.dt);
  need(c.cool > 0 && c.heat > 0 && c.reuse > 0, 'the streams must leave heating and cooling over');
  const end = c.cold.at(-1)[0];
  const ts = [...c.hot, ...c.cold].map((p) => p[1]);
  const [lo, hi] = [Math.min(...ts), Math.max(...ts)];
  const X = (q) => 24 + (q / end) * 270;
  const Y = (t) => 236 - ((t - lo) / (hi - lo)) * 204;
  const d = (curve) => `M${curve.map(([q, t]) => `${r1(X(q))} ${r1(Y(t))}`).join('L')}`;
  const out = [...small(2, 12, `${L(m.y)} ↑`, { width: 120, anchor: 'start', cls: 'mc-m' })];
  out.push(line(24, 244, 298, 244, 'mc-axis'), line(24, 244, 24, 24, 'mc-axis'), ...small(298, 236, `${L(m.x)} →`, { width: 70, anchor: 'end', cls: 'mc-m' }));
  out.push(path(d(c.hot), 'mc-rich'), path(d(c.cold), 'mc-curve'));
  const [px, y1, y2] = [X(c.pinch.q), Y(c.pinch.hot), Y(c.pinch.cold)];
  out.push(line(px, y1, px, y2, 'mc-stop'), circle(px, y1, 4.5, 'mc-head-rich'), circle(px, y2, 4.5, 'mc-head'));
  out.push(...bold(px + 14, y2 + 14, `${L(m.pinch)}: ΔTmin = ${m.dt} K`, { width: 200, anchor: 'start' }));
  const [hq, cq] = [c.hot.at(-1)[0] - 70, c.cold.at(-1)[0] - 90];
  out.push(...bold(X(hq) - 8, Y(tempAt(c.hot, hq)) - 14, L(m.hotName), { width: 80, anchor: 'end' }));
  out.push(...bold(X(cq) + 6, Y(tempAt(c.cold, cq)) + 18, L(m.coldName), { width: 60, anchor: 'start' }));
  // below the axis: which part of the heat goes where
  const span = (a, b, y) => [line(X(a), y, X(b), y, 'mc-stop'), line(X(a), y - 5, X(a), y + 5, 'mc-stop'), line(X(b), y - 5, X(b), y + 5, 'mc-stop')];
  out.push(...span(0, c.cool, 256), ...small(X(0), 274, L(m.cool), { width: 100, anchor: 'start' }));
  out.push(...span(c.cool, c.hot.at(-1)[0], 294), ...small(X((c.cool + c.hot.at(-1)[0]) / 2), 312, L(m.reuse), { width: 200 }));
  out.push(...span(c.hot.at(-1)[0], end, 256), ...small(298, 274, L(m.heat), { width: 110, anchor: 'end' }));
  return [out, 322];
}

// Two cubes to scale, the second one factor times as long, and what that does to surface and content.
export function cubes(m, L) {
  need(m.factor > 1 && m.edge > 0, 'factor: above 1, edge: above 0');
  const n = fmt(L);
  const big = 144;
  const s = big / m.factor;
  const cube = (x, y, a) => {
    const d = a * 0.38;
    return [poly([[x, y], [x + d, y - d], [x + a + d, y - d], [x + a, y]], 'mc-gap mc-line'), poly([[x + a, y], [x + a + d, y - d], [x + a + d, y + a - d], [x + a, y + a]], 'mc-bank mc-line'), rect(x, y, a, a, 'mc-gap mc-line', 0)];
  };
  const floor = 200;
  const out = [...cube(16, floor - s, s), ...cube(96, floor - big, big)];
  const long = [m.edge, m.edge * m.factor];
  out.push(...bold(16 + s / 2, floor + 14, `${n(long[0])} m`, { width: 70 }), ...bold(96 + big / 2, floor + 14, `${n(long[1])} m`, { width: 70 }));
  const rows = [
    [m.area, long.map((a) => 6 * a * a), 'm²', `× ${n(m.factor ** 2)}`],
    [m.content, long.map((a) => a ** 3), 'm³', `× ${n(m.factor ** 3)}`],
    [m.per, long.map((a) => 6 / a), 'm²', `÷ ${n(m.factor)}`],
  ];
  long.forEach((a, k) => out.push(...small(146 + k * 66, 238, `${n(a)} m`, { width: 60, cls: 'mc-m' })));
  rows.forEach(([name, values, unit, times], i) => {
    const y = 266 + i * 37;
    out.push(line(2, y - 18, 298, y - 18, 'mc-thin'), ...(i === 2 ? bold : text)(2, y, L(name), { width: 104, anchor: 'start' }));
    values.forEach((v, k) => out.push(...text(146 + k * 66, y, `${n(v)} ${unit}`, { width: 70 })));
    out.push(...bold(298, y, times, { width: 50, anchor: 'end' }));
  });
  return [out, 358];
}

// The capacity of every step beside the demand: the lowest is the bottleneck, the next lowest comes after it.
export function capprofile(m, L) {
  const caps = m.stages.map((s) => s.cap);
  need(caps.length >= 4 && caps.length <= 5 && new Set(caps).size === caps.length, 'stages: 4 or 5, all different');
  const [low, next] = [...caps].sort((a, b) => a - b);
  need(m.demand > low && m.demand < Math.max(...caps), 'demand: above the lowest step and below the highest');
  const max = Math.max(...caps);
  const X = (v) => 92 + (v / max) * 168;
  const out = [...small(2, 14, L(m.unit), { width: 120, anchor: 'start', cls: 'mc-m' }), ...bold(X(m.demand), 14, `${L(m.demandName)} ${m.demand}`, { width: 110 })];
  m.stages.forEach((s, i) => {
    const y = 36 + i * 40;
    const cls = s.cap === low ? 'mc-cell-on' : s.cap === next ? 'mc-ext' : 'mc-bank mc-line';
    out.push(rect(92, y, X(s.cap) - 92, 22, cls, 3), ...(s.cap === low ? bold : text)(2, y + 11, L(s.name), { width: 86, anchor: 'start' }));
    out.push(...text(298, y + 11, String(s.cap), { width: 30, anchor: 'end' }));
  });
  const bottom = 36 + caps.length * 40;
  out.push(line(X(m.demand), 26, X(m.demand), bottom, 'mc-dash'));
  out.push(rect(2, bottom + 10, 20, 14, 'mc-cell-on', 3), ...text(30, bottom + 17, L(m.neck), { width: 260, anchor: 'start' }));
  out.push(rect(2, bottom + 36, 20, 14, 'mc-ext', 3), ...text(30, bottom + 43, L(m.next), { width: 260, anchor: 'start' }));
  return [out, bottom + 56];
}
