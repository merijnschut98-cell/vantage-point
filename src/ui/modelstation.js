// The drawings of eng.gridplanning, eng.switchgear and eng.transformers: the coincidence curve, layers against a limit,
// four checks on one cable, one first step for three futures, the trip circuit, the Duval triangle, losses against load,
// ageing against temperature and a shifted fault current. Same pencil and rules as modelshapes.js: data in, plain nodes
// out, colours through the mc- classes. What follows from numbers is worked out, false data is refused.
import { need, r1, el, path, line, poly, rect, arrow, text, wrap } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { font: 13, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const bold = (x, y, label, o = {}) => text(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const full = (...list) => list.every((l) => l && l.nl && l.en);
const num = (n, L) => (Math.round(n * 100) / 100).toString().replace('.', L({ nl: ',', en: '.' })).replace(/\B(?=(\d{3})+(?!\d))/g, L({ nl: '.', en: ',' }));
const trace = (pts, cls) => path(`M${pts.map((p) => p.map(r1).join(' ')).join('L')}`, cls);
const span = (from, to, n) => Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n);

// Rusck's form: the factor starts at 1 for one home and falls with the square root of the number towards its end value.
export const together = (end, n) => end + (1 - end) / Math.sqrt(n);
export function coincidence(m, L) {
  const { end, single, marks, most } = m;
  need(end > 0 && end < 0.5, 'end: between 0 and 0.5');
  need(single > 0, 'single: the peak of one home, above zero');
  need(marks.length === 3 && marks[0] === 1 && marks.every((n, i) => n <= most / 5 && (!i || n > marks[i - 1])), 'marks: three, from 1 upwards, well inside the axis');
  const [x0, x1, y0, y1] = [28, 290, 262, 46];
  const X = (n) => x0 + ((x1 - x0) * Math.log10(n)) / Math.log10(most);
  const Y = (g) => y0 - (y0 - y1) * g;
  const out = [line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 8, 'mc-axis')];
  for (const g of [0.5, 1]) out.push(line(x0 - 4, Y(g), x0, Y(g), 'mc-axis'), ...small(x0 - (g === 1 ? 10 : 6), Y(g), num(g, L), { anchor: 'end', cls: 'mc-m' }));
  out.push(line(x0, Y(end), x1, Y(end), 'mc-dash'), ...small(x1, Y(end) + 14, `${L(m.floor)}: ${num(end, L)}`, { anchor: 'end', width: 240 }));
  out.push(trace(span(0, Math.log10(most), 80).map((e) => [X(10 ** e), Y(together(end, 10 ** e))]), 'mc-curve'));
  marks.forEach((n, i) => {
    const [x, y] = [X(n), Y(together(end, n))];
    const kva = num(Math.round(together(end, n) * single * 10) / 10, L);
    out.push(dot(x, y, 5, 'mc-dot-on'));
    // beside the first dot; the other two higher up, each on a thin line, the last one against the right edge
    const [lx, ly, anchor] = [[x + 20, y - 8, 'start'], [x + 9, y - 64, 'start'], [x1, y - 50, 'end']][i];
    if (i) out.push(line(x + 2, y - 6, x + (i === 1 ? 14 : 6), ly + 27, 'mc-line'));
    out.push(...bold(lx, ly, `${num(n, L)} ${L(i ? m.homes : m.home)}`, { anchor, width: 140 }));
    out.push(...small(lx, ly + 18, i ? `${kva} kVA ${L(m.per)}` : `${kva} kVA`, { anchor, width: 140 }));
  });
  for (let n = 1; n <= most; n *= 10) out.push(line(X(n), y0, X(n), y0 + 5, 'mc-axis'), ...small(X(n), y0 + 18, num(n, L), { anchor: n === most ? 'end' : 'middle', cls: 'mc-m' }));
  out.push(...small(2, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 290, cls: 'mc-m' }));
  out.push(...small(x1, y0 + 40, `${L(m.x)} →`, { anchor: 'end', width: 290, cls: 'mc-m' }));
  return [out, y0 + 52];
}

// Columns built from the same layers, against one line: a forecast per station, or work against what the crews can do.
const FILLS = ['mc-cell-on', 'mc-cold', 'mc-warm', 'mc-ext'];
export function stackline(m, L) {
  const { columns, layers, limit, unit } = m;
  need(columns.length >= 3 && columns.length <= 5, 'columns: three to five');
  need(layers.length >= 2 && layers.length <= FILLS.length && layers.every((l) => full(l.name) && l.values.length === columns.length && l.values.every((v) => v >= 0)), 'layers: two to four, each with a value of zero or more for every column');
  const totals = columns.map((_, i) => layers.reduce((s, l) => s + l.values[i], 0));
  need(totals.some((t) => t > limit), 'limit: at least one column goes over it');
  need(totals[0] < limit, 'limit: the first column stays under it');
  const [y0, high] = [218, 172];
  const unitY = high / Math.max(limit, ...totals);
  const pitch = 296 / columns.length;
  const w = Math.min(52, pitch - 14);
  // two layers: the second is an outline, so the two stay apart on a dark card too
  const fills = layers.length === 2 ? [FILLS[0], 'mc-ext-solid'] : FILLS;
  const out = [line(2, y0, 298, y0, 'mc-axis')];
  columns.forEach((c, i) => {
    const x = 2 + i * pitch + (pitch - w) / 2;
    let y = y0;
    layers.forEach((l, k) => {
      const h = l.values[i] * unitY;
      y -= h;
      if (h) out.push(rect(x, y, w, h, `mc-layer ${fills[k]}`, 0));
    });
    out.push(...small(x + w / 2, y0 + 15, typeof c === 'string' ? c : L(c), { width: pitch }));
  });
  const yl = y0 - limit * unitY;
  out.push(line(2, yl, 298, yl, 'mc-stop'));
  out.push(...small(2, 14, unit ? `${L(m.y)} (${unit})` : L(m.y), { anchor: 'start', width: 290, cls: 'mc-m' }));
  // the names, from the top layer down, as they lie in the columns
  let y = y0 + 40;
  [...layers.keys()].reverse().forEach((k) => {
    const lines = wrap(L(layers[k].name), 262, 13).length;
    out.push(rect(4, y - 8, 22, 16, fills[k], 3), ...small(34, y + (lines - 1) * 8, L(layers[k].name), { anchor: 'start', width: 262 }));
    y += 6 + lines * 16;
  });
  out.push(line(4, y, 26, y, 'mc-stop'), ...small(34, y, unit ? `${L(m.limitName)}: ${num(limit, L)} ${unit}` : L(m.limitName), { anchor: 'start', width: 262 }));
  return [out, y + 14];
}

// One street cable and where on it each of the four checks bites first: warmth at the start, where the current is
// largest; voltage in the last home; a short circuit strong at the station and weak at the far end; reserve another way.
export function cablechecks(m, L) {
  const names = [m.thermal, m.voltage, m.short, m.reserve];
  need(names.every((n) => full(n)) && full(m.station, m.far), 'four checks, the station and the far home');
  const Y = 122;
  const out = [];
  out.push(path(`M30 ${Y - 24}V${Y - 70}H278V${Y - 24}`, 'mc-lost'));
  out.push(line(58, Y, 262, Y, 'mc-spine'));
  for (const x of [120, 165, 210]) out.push(line(x, Y, x, Y + 16, 'mc-line'), rect(x - 9, Y + 16, 18, 16, 'mc-node', 2));
  out.push(rect(2, Y - 24, 56, 48, 'mc-node'), ...small(30, Y, L(m.station), { width: 54 }));
  out.push(poly([[262, Y - 8], [279, Y - 22], [296, Y - 8], [296, Y + 18], [262, Y + 18]], 'mc-node'), ...small(298, Y + 38, L(m.far), { anchor: 'end', width: 70 }));
  const mark = (x, y, n) => out.push(dot(x, y, 11, 'mc-dot-on'), ...bold(x, y, String(n), { cls: 'mc-on' }));
  mark(104, Y, 1);
  mark(279, Y + 2, 2);
  mark(72, Y, 3);
  mark(246, Y, 3);
  mark(122, Y - 70, 4);
  names.forEach((n, i) => {
    const [x, y] = [i % 2 ? 162 : 13, 190 + Math.floor(i / 2) * 30];
    out.push(dot(x, y, 11, 'mc-dot-on'), ...bold(x, y, String(i + 1), { cls: 'mc-on' }));
    out.push(...text(x + 19, y, L(n), { anchor: 'start', width: 120 }));
  });
  return [out, 234];
}

// One first stretch that every future needs, then three roads that differ in pace and all arrive.
export function roads(m, L) {
  need(m.roads.length === 3 && m.roads.every((r) => full(r.when, r.then)), 'three roads, each with the growth and what follows');
  need(full(m.now, m.first, m.goal), 'now, the first step and the goal');
  const out = [];
  [52, 150, 248].forEach((x) => out.push(trace([[150, 100], [x, 138], [x, 262], [150, 300]], 'mc-arc')));
  out.push(trace([[150, 30], [150, 100]], 'mc-curve'), arrow(150, 96, 0, 1, 'mc-head', 12));
  out.push(rect(100, 4, 100, 30, 'mc-node'), ...bold(150, 19, L(m.now), { width: 96 }));
  out.push(...bold(162, 66, L(m.first), { anchor: 'start', width: 136 }));
  m.roads.forEach((r, i) => {
    const x = [52, 150, 248][i];
    out.push(rect(x - 46, 150, 92, 102, 'mc-gap'), rect(x - 46, 150, 92, 102, 'mc-node'));
    out.push(...bold(x, 176, L(r.when), { width: 88 }), ...small(x, 224, L(r.then), { width: 88 }));
  });
  out.push(rect(84, 300, 132, 34, 'mc-node-on'), ...bold(150, 317, L(m.goal), { width: 128, cls: 'mc-on' }));
  return [out, 336];
}

// The trip circuit in its quiet state: the relay's contact is open, and the supervision lets a current too small to trip
// run around it and through the coil. That current stops when a wire or the coil breaks.
export function tripchain(m, L) {
  need(full(m.battery, m.contact, m.coil, m.breaker, m.watch, m.small, m.trips), 'battery, contact, coil, breaker, watch, small current and what the coil does');
  const [top, bottom, coil] = [70, 224, 182];
  const out = [path(`M30 ${top}H110M142 ${top}H${coil}V${bottom}H30V166M30 134V${top}`, 'mc-frame'), path(`M84 ${top}V124H168V${top}`, 'mc-frame')];
  // the battery: a long and a short plate
  out.push(line(12, 144, 48, 144, 'mc-stop'), line(20, 156, 40, 156, 'mc-spine'), line(30, 134, 30, 144, 'mc-line'), line(30, 156, 30, 166, 'mc-line'));
  out.push(trace([[30, 134], [30, top], [84, top], [84, 124], [168, 124], [168, top], [coil, top], [coil, bottom], [30, bottom], [30, 166]], 'mc-hop'));
  out.push(dot(110, top, 4, 'mc-run-dot'), dot(142, top, 4, 'mc-run-dot'), line(110, top, 138, top - 20, 'mc-stop'));
  out.push(rect(84, 109, 84, 30, 'mc-node-on'), ...small(126, 124, L(m.watch), { width: 90, cls: 'mc-on' }));
  out.push(rect(coil - 14, 144, 28, 48, 'mc-ext-solid', 4));
  for (const y of [156, 168, 180]) out.push(line(coil - 9, y, coil + 9, y - 6, 'mc-line'));
  // the coil moves the breaker open
  out.push(line(270, 92, 270, 132, 'mc-spine'), line(270, 132, 270, 176, 'mc-bone'), line(270, 176, 270, 216, 'mc-spine'), dot(270, 132, 4, 'mc-dot-on'));
  out.push(path(`M${coil + 14} 168H262`, 'mc-lost'), arrow(266, 168, 1, 0, 'mc-head-m'));
  out.push(...small(231, 148, L(m.trips), { width: 70, cls: 'mc-m' }));
  out.push(...bold(126, 26, L(m.contact), { width: 180 }));
  out.push(...small(2, 248, L(m.battery), { anchor: 'start', width: 110 }));
  out.push(...small(coil, 248, L(m.coil), { width: 110 }));
  out.push(...small(298, 74, L(m.breaker), { anchor: 'end', width: 100 }));
  out.push(line(4, 288, 34, 288, 'mc-hop'), ...small(42, 288, L(m.small), { anchor: 'start', width: 254 }));
  return [out, 312];
}

// Duval triangle 1. Each zone as its corners in percent [CH4, C2H4, C2H2], as published.
export const DUVAL = {
  PD: [[98, 2, 0], [100, 0, 0], [98, 0, 2]],
  D1: [[0, 0, 100], [0, 23, 77], [64, 23, 13], [87, 0, 13]],
  D2: [[0, 23, 77], [0, 71, 29], [31, 40, 29], [47, 40, 13], [64, 23, 13]],
  T1: [[76, 20, 4], [80, 20, 0], [98, 2, 0], [98, 0, 2], [96, 0, 4]],
  T2: [[46, 50, 4], [50, 50, 0], [80, 20, 0], [76, 20, 4]],
  T3: [[0, 85, 15], [0, 100, 0], [50, 50, 0], [35, 50, 15]],
  DT: [[0, 71, 29], [0, 85, 15], [35, 50, 15], [46, 50, 4], [96, 0, 4], [87, 0, 13], [64, 23, 13], [47, 40, 13], [31, 40, 29]],
};
export function zoneOf(ch4, c2h4, c2h2) {
  if (ch4 >= 98) return 'PD';
  if (c2h2 < 4) return c2h4 < 20 ? 'T1' : c2h4 < 50 ? 'T2' : 'T3';
  if (c2h4 >= 50 && c2h2 < 15) return 'T3';
  if (c2h2 >= 13 && c2h4 < 23) return 'D1';
  if (c2h2 >= 13 && c2h4 >= 23 && (c2h4 < 40 || c2h2 >= 29)) return 'D2';
  return 'DT';
}
export function duval(m, L) {
  const [ch4, c2h4, c2h2] = m.point;
  need(m.point.every((v) => v >= 0) && ch4 + c2h4 + c2h2 === 100, 'point: three shares that make 100');
  need(new Set(m.names.map(([code]) => code)).size === 7 && m.names.every(([code, name]) => DUVAL[code] && full(name)), 'names: the seven zones');
  const at = ([a, b, c]) => [(a * 150 + b * 280 + c * 20) / 100, 250 - a * 2.25];
  const out = [];
  for (const [code, corners] of Object.entries(DUVAL)) out.push(poly(corners.map(at), `mc-duval ${code[0] === 'T' ? 'mc-warm' : code === 'DT' ? 'mc-cell' : 'mc-cold'}`));
  const name = (p, code) => out.push(...bold(...at(p), code));
  name([24, 11, 65], 'D1');
  name([12, 50, 38], 'D2');
  name([17, 74, 9], 'T3');
  name([15, 63, 22], 'DT');
  // the three small zones have their name beside the triangle
  for (const [p, code, x, y] of [[[99.3, 0.4, 0.3], 'PD', 108, 36], [[90, 8, 2], 'T1', 204, 46], [[64, 34, 2], 'T2', 232, 100]]) {
    const [px, py] = at(p);
    out.push(line(px, py, x + (x < 150 ? 12 : -12), y, 'mc-line'), ...bold(x, y, code));
  }
  const [x, y] = at(m.point);
  out.push(dot(x, y, 5, 'mc-dot-on'));
  out.push(...small(150, 12, `100% ${L(m.ch4)}`, { width: 200 }), ...small(2, 265, `100% ${L(m.c2h2)}`, { anchor: 'start', width: 140 }), ...small(298, 265, `100% ${L(m.c2h4)}`, { anchor: 'end', width: 140 }));
  m.names.forEach(([code, label], i) => {
    const [lx, ly] = [i < 4 ? 2 : 152, 290 + (i % 4) * 19];
    out.push(...bold(lx, ly, code, { anchor: 'start', width: 30 }), ...small(lx + 28, ly, L(label), { anchor: 'start', width: 124 }));
  });
  return [out, 358];
}

// Losses against load: the iron loses the same all year, the copper with the square of the load. Where the two are equal
// the loss per delivered kWh is lowest.
export function losscurve(m, L) {
  const { iron, copper, to } = m;
  need(iron > 0 && copper > iron, 'losses: above zero, and the copper at full load above the iron');
  const equal = 100 * Math.sqrt(iron / copper);
  need(to <= 100 && equal < to * 0.75, 'axis: the point where the two are equal lies well inside it');
  const loss = (k) => copper * (k / 100) ** 2;
  const [x0, x1, y0] = [10, 290, 270];
  const top = loss(to) * 1.08;
  const X = (k) => x0 + ((x1 - x0) * k) / to;
  const Y = (w) => y0 - (228 * w) / top;
  const out = [line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, 30, 'mc-axis')];
  out.push(trace([[X(0), Y(iron)], [X(to), Y(iron)]], 'mc-run'), trace(span(0, to, 60).map((k) => [X(k), Y(loss(k))]), 'mc-curve'));
  out.push(line(X(equal), y0, X(equal), Y(iron), 'mc-dash'), dot(X(equal), Y(iron), 6, 'mc-dot-on'));
  out.push(...bold(x0 + 8, Y(iron) - 27, `${L(m.ironName)}: ${num(iron, L)} W`, { anchor: 'start', width: 180 }));
  // left of the copper curve, at the height where the name stands
  out.push(...bold(X(100 * Math.sqrt((((y0 - 84) / 228) * top) / copper)) - 10, 84, L(m.copperName), { anchor: 'end', width: 170 }));
  out.push(...bold(X(equal) + 8, Y(iron) + 24, `${L(m.best)} ${Math.round(equal)}%`, { anchor: 'start', width: 290 - X(equal) }));
  for (let k = 0; k <= to; k += 20) out.push(line(X(k), y0, X(k), y0 + 5, 'mc-axis'), ...small(X(k), y0 + 18, `${k}%`, { anchor: k === 0 ? 'start' : k === to ? 'end' : 'middle', cls: 'mc-m' }));
  out.push(...small(2, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 290, cls: 'mc-m' }));
  out.push(...small(x1, y0 + 40, `${L(m.x)} →`, { anchor: 'end', width: 290, cls: 'mc-m' }));
  return [out, y0 + 52];
}

// The relative ageing rate of paper that is not thermally upgraded (IEC 60076-7): 1 at 98 degrees, double per 6 degrees.
export const ageRate = (t) => 2 ** ((t - 98) / 6);
export function ageing(m, L) {
  const { temps } = m;
  need(temps.length >= 4 && temps.length <= 6 && temps.includes(98), 'temps: four to six, with 98 among them');
  need(temps.every((t, i) => !i || t - temps[i - 1] === 6), 'temps: 6 degrees apart');
  const y0 = 272;
  const unit = 222 / ageRate(temps[temps.length - 1]);
  const pitch = 294 / temps.length;
  const out = [line(2, y0, 298, y0, 'mc-axis')];
  temps.forEach((t, i) => {
    const x = 3 + i * pitch + 6;
    const w = pitch - 12;
    const h = ageRate(t) * unit;
    out.push(rect(x, y0 - h, w, h, 'mc-cell-on', 0), ...bold(x + w / 2, y0 - Math.max(h, unit) - 11, `${num(ageRate(t), L)}×`), ...small(x + w / 2, y0 + 17, `${t} °C`, { width: pitch }));
  });
  out.push(line(2, y0 - unit, 298, y0 - unit, 'mc-dash'), ...small(2, y0 - unit - 52, L(m.ref), { anchor: 'start', width: 180 }));
  out.push(...small(2, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 290, cls: 'mc-m' }));
  out.push(...small(298, y0 + 39, `${L(m.x)} →`, { anchor: 'end', width: 294, cls: 'mc-m' }));
  return [out, y0 + 50];
}

// A fault current at 50 Hz that starts at zero, in times the rms value of its steady wave. tau 0: it starts at its own
// current zero and swings evenly. Otherwise it starts at the worst moment: shifted up by a DC part that dies away.
export const faultAt = (t, tau) => Math.SQRT2 * (tau ? Math.exp(-t / tau) - Math.cos((Math.PI * t) / 10) : Math.sin((Math.PI * t) / 10));
export function firstZero(tau) {
  let lo = 1;
  while (faultAt(lo + 0.25, tau) > 0) lo += 0.25;
  let hi = lo + 0.25;
  for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (faultAt(mid, tau) > 0) lo = mid; else hi = mid; }
  return lo;
}
export function offsetwave(m, L) {
  const { tau } = m;
  need(tau >= 20 && tau <= 120, 'tau: the time constant of the DC part, 20 to 120 ms');
  const [x0, x1, mid, unit, T] = [8, 292, 186, 54, 40];
  const X = (t) => x0 + ((x1 - x0) * t) / T;
  const Y = (i) => mid - unit * i;
  const times = span(0, T, 160);
  const peak = Math.max(...times.map((t) => faultAt(t, tau)));
  const at = times.find((t) => faultAt(t, tau) === peak);
  const out = [line(x0, mid, x1, mid, 'mc-axis')];
  out.push(trace(times.map((t) => [X(t), Y(Math.SQRT2 * Math.exp(-t / tau))]), 'mc-dash'));
  out.push(trace(times.map((t) => [X(t), Y(faultAt(t, 0))]), 'mc-run'), trace(times.map((t) => [X(t), Y(faultAt(t, tau))]), 'mc-curve'));
  out.push(dot(X(firstZero(0)), mid, 5, 'mc-run-dot'), dot(X(firstZero(tau)), mid, 6, 'mc-dot-on'));
  out.push(...bold(X(at) + 14, Y(peak) - 4, `${L(m.peak)}: ${num(Math.round(peak * 10) / 10, L)}×`, { anchor: 'start', width: 290 - X(at) }));
  out.push(line(x0, 268, x1, 268, 'mc-axis'));
  for (const t of [10, 20, 30, 40]) out.push(line(X(t), 268, X(t), 273, 'mc-axis'), ...small(X(t), 284, `${t} ms`, { anchor: t === T ? 'end' : 'middle', cls: 'mc-m' }));
  out.push(...small(2, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 200, cls: 'mc-m' }));
  [['mc-run', m.steady], ['mc-curve', m.shifted], ['mc-dash', m.shift]].forEach(([cls, name], i) => {
    out.push(line(4, 304 + i * 17, 30, 304 + i * 17, cls), ...small(38, 304 + i * 17, L(name), { anchor: 'start', width: 258 }));
  });
  out.push(dot(17, 357, 5, 'mc-dot-on'), ...small(38, 357, L(m.zero), { anchor: 'start', width: 258, cls: 'mc-m' }));
  return [out, 366];
}
