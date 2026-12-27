// The drawings of eng.power, eng.gridbasics and eng.gridops: water as a picture for volts and amps, ten peaks and their sum,
// connection and contract, voltage along a feeder, the load duration curve, supply against demand, the power triangle, the
// energy baseline, a day's load profile, motor torque and the sum of waves. Same pencil and rules as modelshapes.js: data
// in, plain nodes out, colours through the mc- classes. What follows from numbers is worked out, false data is refused.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { font: 13, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const bold = (x, y, label, o = {}) => text(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const num = (n, L) => (Math.round(n * 100) / 100).toString().replace('.', L({ nl: ',', en: '.' })).replace(/\B(?=(\d{3})+(?!\d))/g, L({ nl: '.', en: ',' }));
const trace = (pts, cls) => path(`M${pts.map((p) => p.map(r1).join(' ')).join('L')}`, cls);

// A closed loop of pipe: a pump presses, the water runs round, the wheel does the work.
export function water(m, L) {
  const pipe = (x, y, w, h) => rect(x, y, w, h, 'mc-cell', 4);
  const out = [pipe(34, 92, 196, 24), pipe(34, 92, 24, 112), pipe(34, 180, 196, 24)];
  out.push(dot(228, 148, 46, 'mc-node'));
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; out.push(line(228, 148, 228 + 44 * Math.cos(a), 148 + 44 * Math.sin(a), 'mc-line')); }
  out.push(dot(228, 148, 7, 'mc-dot-on'), dot(46, 148, 26, 'mc-node-on'), ...bold(46, 148, 'V', { cls: 'mc-on' }));
  out.push(arrow(128, 104, 1, 0, 'mc-head', 14), arrow(172, 104, 1, 0, 'mc-head', 14), arrow(128, 192, -1, 0, 'mc-head', 14));
  out.push(...bold(136, 30, L(m.current.name), { width: 280 }), ...small(136, 58, L(m.current.note), { width: 280, cls: 'mc-m' }));
  out.push(...small(132, 148, L(m.loop), { width: 100, cls: 'mc-m' }));
  const under = (x, p) => [...bold(x, 232, L(p.name), { width: 140 }), ...small(x, 258, L(p.note), { width: 140, cls: 'mc-m', from: 'mid' })];
  out.push(...under(70, m.voltage), ...under(226, m.power), ...bold(150, 312, L(m.formula), { width: 290 }));
  return [out, 326];
}

// Ten small hills, one for each home, and their sum on the same scale. The dashed line is what all tops at once would be.
export function peaks(m, L) {
  const { times, peak, spread, from, to } = m;
  need(times.length === 10, 'times: ten homes');
  need(peak > 0 && spread > 0 && times.every((t) => t > from + spread && t < to - spread), 'times: every peak inside the evening');
  const [x0, x1, y0] = [8, 292, 262];
  const top = peak * times.length;
  const X = (t) => x0 + ((x1 - x0) * (t - from)) / (to - from);
  const Y = (v) => y0 - (200 * v) / top;
  const at = Array.from({ length: 161 }, (_, i) => from + ((to - from) * i) / 160);
  const one = (t, c) => peak * Math.exp(-(((t - c) / spread) ** 2) / 2);
  const sum = at.map((t) => times.reduce((n, c) => n + one(t, c), 0));
  const max = Math.max(...sum);
  need(max < top * 0.6, 'times: the peaks must miss each other');
  const out = [line(x0, Y(top), x1, Y(top), 'mc-lost'), ...bold(150, Y(top) - 18, `${L(m.all)}: ${num(top, L)} kW`, { width: 290 })];
  for (const c of times) out.push(trace(at.map((t) => [X(t), Y(one(t, c))]), 'mc-wave'));
  out.push(trace(at.map((t, i) => [X(t), Y(sum[i])]), 'mc-curve'));
  const tMax = at[sum.indexOf(max)];
  out.push(dot(X(tMax), Y(max), 5, 'mc-dot-on'), ...bold(X(tMax), Y(max) - 16, `${L(m.sum)}: ${num(Math.round(max), L)} kW`, { width: 200 }));
  out.push(line(x0, y0, x1, y0, 'mc-axis'));
  for (const h of [from, (from + to) / 2, to]) out.push(line(X(h), y0, X(h), y0 + 5, 'mc-axis'), ...small(X(h), y0 + 18, `${h}:00`, { anchor: h === from ? 'start' : h === to ? 'end' : 'middle', cls: 'mc-m' }));
  out.push(...small(150, y0 + 44, L(m.each), { width: 290, cls: 'mc-m' }));
  return [out, y0 + 58];
}

// A slip road to the motorway: the whole road is what the cable can carry, the lane in it is what the contract allows.
export function link(m, L) {
  const { connection, contract } = m;
  need(contract > 0 && contract < connection, 'contract: less than the connection can carry');
  const [w, cx] = [240, 150];
  const lane = (w * contract) / connection;
  const out = [rect(2, 4, 296, 34, 'mc-node'), ...bold(cx, 21, L(m.grid), { width: 280 })];
  out.push(rect(cx - w / 2, 46, w, 170, 'mc-cell'), rect(cx - lane / 2, 46, lane, 170, 'mc-cell-on'));
  out.push(arrow(cx, 58, 0, -1, 'mc-head-bone', 18));
  out.push(...bold(cx, 116, L(m.lane), { width: lane - 10, cls: 'mc-on' }), ...bold(cx, 164, `${num(contract, L)} kW`, { cls: 'mc-on' }));
  out.push(rect(cx - w / 2, 224, w, 34, 'mc-node'), ...bold(cx, 241, L(m.site), { width: 220 }));
  out.push(line(cx - w / 2, 272, cx + w / 2, 272, 'mc-axis'), line(cx - w / 2, 265, cx - w / 2, 279, 'mc-axis'), line(cx + w / 2, 265, cx + w / 2, 279, 'mc-axis'));
  out.push(...bold(cx, 292, `${L(m.road)}: ${num(connection, L)} kVA`, { width: 280, from: 'mid' }));
  return [out, 312];
}

// The voltage along a street cable. Homes spread evenly along it, so the change is steepest at the substation and flat at
// the far end: V(x) = start + change * (2x - x^2), x from 0 to 1.
export const feederVolt = (start, change, x) => start + change * (2 * x - x * x);
export function feeder(m, L) {
  const { start, rise, drop, low, high } = m;
  need(low < start && start < high, 'start: inside the band');
  need(rise > 0 && drop > 0, 'rise and drop: above zero');
  need(start + rise <= high && start - drop >= low, 'the two lines stay inside the band on this card');
  const [x0, x1] = [46, 292];
  const Y = (v) => 70 + (high - v) * 4.2;
  const out = [rect(x0, Y(high), x1 - x0, Y(low) - Y(high), 'mc-zone', 0)];
  for (const v of [high, low]) out.push(line(x0, Y(v), x1, Y(v), 'mc-line'), ...small(2, Y(v), `${v} V`, { anchor: 'start', width: 60, cls: 'mc-m' }));
  out.push(...small(2, Y(start), `${start} V`, { anchor: 'start', width: 60 }), ...small(x0 + 6, Y(high) + 14, L(m.band), { anchor: 'start', width: 200, cls: 'mc-m' }));
  const run = (change) => Array.from({ length: 41 }, (_, i) => [x0 + ((x1 - x0) * i) / 40, Y(feederVolt(start, change, i / 40))]);
  out.push(trace(run(rise), 'mc-curve'), trace(run(-drop), 'mc-run'));
  out.push(dot(x0, Y(start), 4, 'mc-run-dot'), dot(x1, Y(start + rise), 4, 'mc-dot-on'), dot(x1, Y(start - drop), 4, 'mc-run-dot'));
  out.push(...bold(x1, Y(high) - 30, `${L(m.summer)}: ${start + rise} V`, { anchor: 'end', width: 290 }));
  out.push(...bold(x1, Y(start - drop) + 18, `${L(m.winter)}: ${start - drop} V`, { anchor: 'end', width: 290 }));
  const y = Y(low) + 14;
  out.push(line(x0, y, x1, y, 'mc-axis'), arrow(x1 + 4, y, 1, 0, 'mc-head-m'));
  out.push(...small(x0, y + 18, L(m.station), { anchor: 'start', width: 120 }), ...small(x1, y + 18, L(m.last), { anchor: 'end', width: 140 }));
  return [out, y + 32];
}

// Every value of a year from high to low (the shape sorts them), with the limit of the station across it.
export function duration(m, L) {
  const { limit } = m;
  const v = [...m.values].sort((a, b) => b - a);
  need(v.length >= 12, 'values: at least 12');
  need(v[0] > limit && v[v.length - 1] < limit, 'limit: the curve crosses it');
  const [x0, x1, y0] = [30, 292, 286];
  const top = v[0] + 5;
  const X = (i) => x0 + ((x1 - x0) * i) / (v.length - 1);
  const Y = (u) => y0 - (236 * u) / top;
  const n = v.filter((u) => u > limit).length;
  const cross = X(n - 1 + (v[n - 1] - limit) / (v[n - 1] - v[n]));
  const out = [poly([[x0, Y(limit)], ...v.slice(0, n).map((u, i) => [X(i), Y(u)]), [cross, Y(limit)]], 'mc-cell-on')];
  out.push(line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, 30, 'mc-axis'));
  out.push(trace(v.map((u, i) => [X(i), Y(u)]), 'mc-curve'), line(x0, Y(limit), x1, Y(limit), 'mc-run'));
  out.push(...bold(x1, Y(limit) - 12, `${L(m.limitName)}: ${num(limit, L)} MW`, { anchor: 'end', width: 200 }));
  // how far: from the limit to the top of the curve
  out.push(line(16, Y(limit), 16, Y(v[0]), 'mc-axis'), arrow(16, Y(v[0]), 0, -1, 'mc-head-m'), arrow(16, Y(limit), 0, 1, 'mc-head-m'));
  out.push(...bold(x0 + 30, Y(v[0]) - 6, L(m.far), { anchor: 'start', width: 140 }));
  // how long: from the left to where the curve crosses the limit
  const y = Y(limit) + 14;
  out.push(line(x0, y, cross, y, 'mc-axis'), line(cross, Y(limit), cross, y + 6, 'mc-axis'), arrow(x0, y, -1, 0, 'mc-head-m'), arrow(cross, y, 1, 0, 'mc-head-m'));
  out.push(...bold(x0 + 8, y + 40, L(m.long), { anchor: 'start', width: 120 }));
  out.push(...small(2, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 200, cls: 'mc-m' }));
  out.push(...small(x1, y0 + 20, `${L(m.x)} →`, { anchor: 'end', width: 280, cls: 'mc-m' }));
  return [out, y0 + 34];
}

// Three balances: the heavier side sinks, and the frequency follows the side that is heavier.
export function hertz(m, L) {
  need(m.states.length === 3, 'states: three');
  const out = [];
  m.states.forEach((s, i) => {
    need((s.use > s.make) === (s.hz < 50) && (s.use === s.make) === (s.hz === 50), 'states: below 50 Hz only when use is above make');
    const y = 46 + i * 104;
    const tilt = Math.sign(s.use - s.make) * 14;
    out.push(line(36, y + tilt, 166, y - tilt, 'mc-spine'), poly([[101, y + 2], [88, y + 34], [114, y + 34]], 'mc-node-on'));
    for (const [x, d, name] of [[46, tilt * 0.85, m.use], [156, -tilt * 0.85, m.make]]) {
      out.push(rect(x - 40, y + d - 30, 80, 24, 'mc-cell'), ...small(x, y + d - 18, L(name), { width: 80 }));
    }
    out.push(...text(250, y - 8, `${num(s.hz, L)} Hz`, { width: 110, cls: 'mc-big' }), ...bold(250, y + 20, L(s.note), { width: 96 }));
    if (i) out.push(line(2, y - 50, 298, y - 50, 'mc-thin'));
  });
  return [out, 46 + 2 * 104 + 42];
}

// The power triangle: active power flat, reactive power upright, apparent power as the long side. kW and the power factor
// are given; kvar and kVA follow.
export const triangleSides = (kw, pf) => ({ kvar: (kw * Math.sqrt(1 - pf * pf)) / pf, kva: kw / pf });
export function powertri(m, L) {
  const { kw, pf } = m;
  need(kw > 0 && pf > 0.5 && pf < 0.95, 'pf: between 0.5 and 0.95, so that the triangle can be seen');
  const { kvar, kva } = triangleSides(kw, pf);
  const scale = Math.min(200 / kw, 170 / kvar);
  const [x0, y0] = [8, 244];
  const [x1, y1] = [x0 + kw * scale, y0 - kvar * scale];
  const out = [poly([[x0, y0], [x1, y0], [x1, y1]], 'mc-cell'), path(`M${r1(x1 - 14)} ${y0}V${y0 - 14}H${r1(x1)}`, 'mc-line')];
  out.push(line(x0, y0, x1, y0, 'mc-curve'), line(x1, y0, x1, y1, 'mc-dash'), line(x0, y0, x1, y1, 'mc-spine'));
  const side = (x, y, p, value, o) => [...bold(x, y, `${value} ${p.unit}`, o), ...small(x, y + 20, L(p.note), { ...o, cls: 'mc-m' })];
  out.push(...side(x0 + (x1 - x0) / 2, y0 + 20, { unit: 'kW', note: m.work }, num(kw, L), { width: 190 }));
  out.push(...side(x1 + 8, (y0 + y1) / 2 - 10, { unit: 'kvar', note: m.magnet }, num(kvar, L), { width: 296 - x1, anchor: 'start' }));
  // the long side's name stands left of its upper end, above the line
  out.push(...side(x1 - 36, y1 - 2, { unit: 'kVA', note: m.cable }, num(kva, L), { width: x1 - 36, anchor: 'end' }));
  out.push(...bold(150, 312, `${L(m.factor)} = kW / kVA = ${num(pf, L)}`, { width: 290 }));
  return [out, 328];
}

// The straight line through months before the project (least squares), and one month after it below the line.
export function fit(points) {
  const n = points.length;
  const [mx, my] = [0, 1].map((i) => points.reduce((s, p) => s + p[i], 0) / n);
  const slope = points.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / points.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  return { slope, fixed: my - slope * mx };
}
export function baseline(m, L) {
  const { months, after, xMax, yMax } = m;
  need(months.length >= 4, 'months: at least 4 before the project');
  const { slope, fixed } = fit(months);
  need(slope > 0 && fixed > 0, 'months: a fixed part and a rising line');
  const expected = fixed + slope * after[0];
  need(after[1] < expected, 'after: below the line');
  need([...months, after].every(([x, y]) => x <= xMax && y <= yMax), 'months: inside the axes');
  const [x0, x1, y0] = [30, 292, 262];
  const X = (v) => x0 + ((x1 - x0) * v) / xMax;
  const Y = (v) => y0 - (222 * v) / yMax;
  const out = [line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, 30, 'mc-axis')];
  out.push(line(X(0), Y(fixed), X(xMax), Y(fixed + slope * xMax), 'mc-arc'));
  for (const [x, y] of months) out.push(dot(X(x), Y(y), 4, 'mc-run-dot'));
  out.push(line(X(after[0]), Y(expected), X(after[0]), Y(after[1]), 'mc-dash'), dot(X(after[0]), Y(after[1]), 6, 'mc-dot-on'));
  out.push(dot(X(after[0]), Y(expected), 4, 'mc-gap'));
  out.push(...bold(X(after[0]) + 10, Y((expected + after[1]) / 2) + 4, L(m.saving), { anchor: 'start', width: 292 - X(after[0]) - 10 }));
  out.push(...bold(x1, Y(fixed + slope * xMax) - 12, L(m.line), { anchor: 'end', width: 140 }));
  out.push(...bold(x0 + 8, Y(fixed) + 24, L(m.fixed), { anchor: 'start', width: 140 }));
  out.push(...small(2, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 250, cls: 'mc-m' }));
  out.push(...small(x1, y0 + 18, `${L(m.x)} →`, { anchor: 'end', width: 250, cls: 'mc-m' }));
  out.push(dot(10, y0 + 42, 4, 'mc-run-dot'), ...small(20, y0 + 42, L(m.before), { anchor: 'start', width: 140 }));
  out.push(dot(170, y0 + 42, 6, 'mc-dot-on'), ...small(182, y0 + 42, L(m.afterName), { anchor: 'start', width: 116 }));
  return [out, y0 + 56];
}

// The load of one day, hour by hour: the base that is always there, the highest hour and the hours of production above it.
export function dayload(m, L) {
  const { hours, shift: [on, off] } = m;
  need(hours.length === 24, 'hours: 24');
  const [base, peak] = [Math.min(...hours), Math.max(...hours)];
  need(base > 0 && on < off && hours.indexOf(peak) >= on && hours.indexOf(peak) < off && hours.slice(on, off).every((v) => v > base), 'shift: from and to, with the peak in it and no hour at the base load');
  const [x0, x1, y0] = [8, 292, 270];
  const top = peak * 1.28;
  const X = (h) => x0 + ((x1 - x0) * h) / 24;
  const Y = (v) => y0 - (224 * v) / top;
  const out = [rect(x0, Y(base), x1 - x0, y0 - Y(base), 'mc-zone', 0), line(x0, y0, x1, y0, 'mc-axis')];
  // the hours in which something is made, as a bar over the day
  const y = Y(peak) - 26;
  for (const h of [on, off]) out.push(line(X(h), y - 5, X(h), y + 5, 'mc-axis'));
  out.push(line(X(on), y, X(off), y, 'mc-axis'), ...bold((X(on) + X(off)) / 2, y - 14, L(m.making), { width: 160 }));
  out.push(trace(hours.flatMap((v, h) => [[X(h), Y(v)], [X(h + 1), Y(v)]]), 'mc-curve'));
  const at = hours.indexOf(peak);
  out.push(dot(X(at + 0.5), Y(peak), 5, 'mc-dot-on'), ...bold(X(at + 1) + 4, Y(peak) - 2, `${L(m.peak)}: ${num(peak, L)} kW`, { anchor: 'start', width: 290 - X(at + 1) }));
  out.push(...bold(150, (Y(base) + y0) / 2, `${L(m.base)}: ${num(base, L)} kW`, { width: 280 }));
  for (const h of [0, 6, 12, 18, 24]) out.push(line(X(h), y0, X(h), y0 + 5, 'mc-axis'), ...small(X(h), y0 + 18, `${h}:00`, { anchor: h === 0 ? 'start' : h === 24 ? 'end' : 'middle', cls: 'mc-m' }));
  out.push(...small(x0, 16, `${L(m.y)} ↑`, { anchor: 'start', width: 200, cls: 'mc-m' }));
  return [out, y0 + 30];
}

// Motor torque against speed, in times the nominal torque. Near the synchronous speed it follows Kloss's formula,
// T = 2 top / (s / sk + sk / s), with the slip at the top (sk) worked out from the nominal speed; from the top down to
// standstill it runs smoothly to the starting torque. The load is a fan (torque rises with the square of the speed) that
// asks the nominal torque at the nominal speed, so the two lines cross there.
export function motorTorque({ sync, rated, top, start }, rpm) {
  const s = (sync - rpm) / sync;
  const sr = (sync - rated) / sync;
  const sk = sr * (top + Math.sqrt(top * top - 1));
  if (s <= sk) return s <= 0 ? 0 : (2 * top) / (s / sk + sk / s);
  const u = (s - sk) / (1 - sk);
  return top - (top - start) * u * u * (3 - 2 * u);
}
export const fanTorque = ({ rated }, rpm) => (rpm / rated) ** 2;
export function torque(m, L) {
  const { sync, rated, top, start } = m;
  need(rated < sync && rated > sync * 0.9, 'rated: a little below the synchronous speed');
  need(start > 1 && top > start, 'top above start, start above nominal');
  need((sync - rated) / sync * (top + Math.sqrt(top * top - 1)) < 0.5, 'top: the top lies in the upper half of the speed');
  const [x0, x1, y0] = [30, 290, 280];
  const X = (n) => x0 + ((x1 - x0) * n) / sync;
  const Y = (t) => y0 - 80 * t;
  const speeds = [...Array.from({ length: 76 }, (_, i) => (sync * 0.9 * i) / 75), ...Array.from({ length: 30 }, (_, i) => sync * (0.9 + (i + 1) / 300))];
  const sk = ((sync - rated) / sync) * (top + Math.sqrt(top * top - 1));
  const nTop = sync * (1 - sk);
  const out = [line(x0, y0, x1 + 8, y0, 'mc-axis'), line(x0, y0, x0, Y(3), 'mc-axis')];
  for (const t of [1, 2]) out.push(line(x0 - 4, Y(t), x0, Y(t), 'mc-axis'), ...small(x0 - 6, Y(t), `${t}×`, { anchor: 'end', width: 30, cls: 'mc-m' }));
  out.push(trace(speeds.map((n) => [X(n), Y(fanTorque(m, n))]), 'mc-run'), trace(speeds.map((n) => [X(n), Y(motorTorque(m, n))]), 'mc-curve'));
  out.push(dot(X(0), Y(start), 5, 'mc-dot-on'), dot(X(nTop), Y(top), 5, 'mc-dot-on'), dot(X(rated), Y(1), 6, 'mc-dot-on'));
  out.push(...bold(x0 + 8, Y(start) + 20, `${L(m.startName)}: ${num(start, L)}×`, { anchor: 'start', width: 200 }));
  out.push(...bold(x1, Y(top) - 14, `${L(m.topName)}: ${num(top, L)}×`, { anchor: 'end', width: 250 }));
  out.push(...bold(X(rated) - 10, Y(1) - 14, L(m.point), { anchor: 'end', width: 120 }));
  out.push(...small(x0 + 16, y0 - 54, L(m.load), { anchor: 'start', width: 180 }));
  out.push(...small(x0 - 2, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 220, cls: 'mc-m' }));
  out.push(...small(x0, y0 + 18, '0', { cls: 'mc-m' }), ...small(x1 + 8, y0 + 18, num(sync, L), { anchor: 'end', cls: 'mc-m' }));
  out.push(...small(150, y0 + 40, `${L(m.x)} →`, { width: 250, cls: 'mc-m' }));
  return [out, y0 + 52];
}

// A smooth wave, two small fast ones and their sum, on one scale, over one turn of the first.
export const waveAt = (parts, x) => parts.reduce((n, p) => n + p.amp * Math.sin(p.times * 2 * Math.PI * x), 0);
export function waves(m, L) {
  const parts = [{ times: 1, amp: 1 }, ...m.small];
  need(m.small.length === 2 && m.small.every((p) => Number.isInteger(p.times) && p.times > 1 && Math.abs(p.amp) < 0.5 && p.amp), 'small: two waves, faster and smaller than the first');
  need(m.names.length === 4, 'names: the first, the two small ones and the sum');
  const [x0, x1] = [8, 292];
  const out = [];
  [[parts[0]], [parts[1]], [parts[2]], parts].forEach((set, i) => {
    const top = i < 3 ? [2, 70, 126][i] : 188;
    const mid = top + [44, 30, 30, 74][i];
    const pts = Array.from({ length: 201 }, (_, k) => [x0 + ((x1 - x0) * k) / 200, mid - 30 * waveAt(set, k / 200)]);
    out.push(line(x0, mid, x1, mid, 'mc-thin'), trace(pts, i === 3 ? 'mc-curve' : 'mc-run'));
    out.push(...bold(x0, top + 6, L(m.names[i]), { anchor: 'start', width: 290 }));
    if (i === 3) out.push(line(2, top - 8, 298, top - 8, 'mc-line'));
  });
  return [out, 302];
}
