// The drawings of pm.negotiate and pm.outside (negotiating, and leading outside your field). Same pencil and same rules as
// modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, r1, el, path, line, poly, rect, arrow, text, wrap } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const small = { cls: 'mc-s', font: 13 };

// Two ranges of prices at which each side says yes: above they overlap (the zone), below they do not. batna leads to your limit.
export function zopa(m, L) {
  const [a, b] = [112, 196];
  const bar = (x0, x1, y, cls, label, [l0, l1] = [x0, x1]) => [rect(x0, y, x1 - x0, 30, cls, 4), ...text((l0 + l1) / 2, y + 15, L(label), { width: l1 - l0, cls: cls === 'mc-cell-on' ? 'mc-b mc-on' : 'mc-b' })];
  const out = [rect(a, 68, b - a, 84, 'mc-wait', 0)];
  out.push(rect(a - 56, 4, 112, 34, 'mc-ext'), ...text(a, 21, L(m.batna), { width: 108, cls: 'mc-b' }), line(a, 40, a, 58, 'mc-arc'), arrow(a, 68, 0, 1));
  out.push(...bar(a, 298, 76, 'mc-cell-on', m.you, [b, 298]), ...bar(2, b, 112, 'mc-cell', m.them, [2, a]));
  out.push(line(a, 68, a, 154, 'mc-stop'), line(b, 68, b, 154, 'mc-stop'));
  out.push(...text(52, 170, L(m.floor), { width: 96, cls: 'mc-b' }), ...text((a + b) / 2, 170, L(m.zone), { width: 70, cls: 'mc-big' }), ...text(250, 170, L(m.theirs), { width: 96, cls: 'mc-b' }));
  out.push(line(2, 198, 298, 198, 'mc-thin'), ...text(150, 214, L(m.none), { width: 280, cls: 'mc-b' }));
  out.push(...bar(2, 118, 226, 'mc-cell', m.them), ...bar(188, 298, 226, 'mc-cell-on', m.you));
  out.push(line(2, 266, 286, 266, 'mc-axis'), arrow(296, 266, 1, 0, 'mc-head-m'), ...text(296, 284, `${L(m.price)} →`, { width: 120, anchor: 'end', cls: 'mc-m' }));
  return [out, 296];
}

// Concessions as drops on one scale: each one smaller, ending above the walk-away line. steps: { size in days, label }.
export function concede(m, L) {
  need(m.steps.length === 3 && m.steps.every((s, i) => !i || s.size < m.steps[i - 1].size), 'three steps, each smaller than the one before');
  const k = 48;
  const out = [...text(2, 14, L(m.open), { width: 140, anchor: 'start', cls: 'mc-b' })];
  let [x, y] = [2, 40];
  for (const s of m.steps) {
    const next = y + s.size * k;
    out.push(line(x, y, x + 72, y, 'mc-spine'), line(x + 72, y, x + 72, next, 'mc-arc'), arrow(x + 72, next, 0, 1, 'mc-head', 8));
    out.push(...text(x + 82, (y + next) / 2, L(s.label), { width: 70, anchor: 'start', cls: 'mc-b' }));
    [x, y] = [x + 72, next];
  }
  out.push(line(x, y, 298, y, 'mc-spine'));
  const floor = y + 30;
  out.push(line(2, floor, 298, floor, 'mc-stop'), ...text(2, floor + 18, L(m.floor), { width: 200, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(x - 8, y + 12, `${L(m.note)} →`, { width: 206, anchor: 'end', cls: 'mc-m' }));
  return [out, floor + 34];
}

// Two cakes: the small one is only cut, the bigger one is made bigger first by swapping.
export function cakes(m, L) {
  const half = (cx, cy, r) => [line(cx, cy - r, cx, cy + r, 'mc-dash'), ...text(cx - r / 2, cy, L(m.you), { width: r, cls: 'mc-b' }), ...text(cx + r / 2, cy, L(m.them), { width: r, cls: 'mc-b' })];
  const out = [...text(2, 14, L(m.claim), { width: 280, anchor: 'start', cls: 'mc-b' })];
  out.push(dot(62, 70, 43, 'mc-cell'), ...half(62, 70, 43), ...text(126, 70, L(m.cut), { width: 160, anchor: 'start' }));
  out.push(line(62, 120, 62, 132, 'mc-arc'), arrow(62, 144, 0, 1), ...text(80, 131, L(m.trade), { width: 190, anchor: 'start', cls: 'mc-m' }));
  out.push(...text(2, 164, L(m.create), { width: 280, anchor: 'start', cls: 'mc-b' }));
  out.push(dot(74, 242, 64, 'mc-wait'), ...half(74, 242, 64), ...text(152, 242, L(m.bigger), { width: 140, anchor: 'start' }));
  return [out, 310];
}

// A tree read from the ground up: the yes in the roots, the no as the trunk, the offers as branches. offers: 3.
export function tree(m, L) {
  need(m.offers.length === 3, 'offers: exactly three branches');
  const out = [line(2, 222, 298, 222, 'mc-stop')];
  for (const d of ['M150 222Q140 244 92 258', 'M150 222Q154 246 146 266', 'M150 222Q166 242 214 256', 'M146 232Q124 250 128 264', 'M156 232Q178 248 176 264']) out.push(path(d, 'mc-arc'));
  for (const [x, y] of [[46, 72], [150, 46], [254, 72]]) out.push(path(`M150 134Q${(150 + x) / 2} ${y + 44} ${x} ${y + 24}`, 'mc-arc'));
  out.push(rect(122, 122, 56, 100, 'mc-cell-on', 8), ...text(150, 172, L(m.no), { width: 54, cls: 'mc-big mc-on' }));
  [[46, 72], [150, 46], [254, 72]].forEach(([x, y], i) => out.push(el('ellipse', { class: 'mc-cell', cx: x, cy: y, rx: 45, ry: 24 }), ...text(x, y, L(m.offers[i]), { width: 82, cls: 'mc-b' })));
  out.push(...text(150, 12, L(m.third), { width: 280, cls: 'mc-b' }));
  out.push(...text(190, 172, L(m.clear), { width: 100, anchor: 'start', cls: 'mc-m' }), ...text(150, 282, L(m.first), { width: 280, cls: 'mc-b' }));
  return [out, 294];
}

// Two axes and five modes: the four corners and one in the middle.
export function modes(m, L) {
  const [w, h] = [128, 62];
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m' }), rect(2, 30, 296, 250, 'mc-zone', 8)];
  for (const [k, x, y] of [['competing', 8, 36], ['collaborating', 164, 36], ['compromising', 86, 124], ['avoiding', 8, 212], ['accommodating', 164, 212]]) {
    const on = k === 'compromising';
    out.push(rect(x, y, w, h, on ? 'mc-node-on' : 'mc-gap'), ...text(x + w / 2, y + h / 2, L(m[k]), { width: w - 8, cls: on ? 'mc-b mc-on' : 'mc-b' }));
  }
  out.push(...text(298, 298, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m' }));
  return [out, 310];
}

// A preparation sheet: five lines, your column filled in, theirs as estimates with what is still open.
export function prep(m, L) {
  need(m.rows.length === 5, 'rows: exactly five lines');
  const out = [rect(2, 2, 296, 252, 'mc-frame', 8)];
  out.push(...text(168, 20, L(m.you), { width: 60, cls: 'mc-b' }), ...text(246, 20, L(m.them), { width: 100, cls: 'mc-b' }));
  m.rows.forEach((r, i) => {
    const y = 34 + i * 44;
    out.push(line(2, y, 298, y, 'mc-thin'), ...text(12, y + 22, L(r), { width: 130, anchor: 'start', cls: 'mc-b' }));
    for (const [dy, len] of [[16, 40], [29, 28]]) out.push(line(148, y + dy, 148 + len, y + dy, 'mc-rule'));
    out.push(rect(198, y + 6, 92, 32, 'mc-ext', 4), ...text(244, y + 22, '?', { cls: 'mc-big' }));
  });
  out.push(...text(246, 270, L(m.note), { width: 104, cls: 'mc-m' }));
  return [out, 286];
}

// An anchor hangs at the first number on the line; later estimates are tied to it and get pulled back along the line.
export function anchor(m, L) {
  const [x, y] = [66, 78];
  const out = [line(2, y, 288, y, 'mc-axis'), arrow(298, y, 1, 0, 'mc-head-m'), ...text(298, y + 48, `${L(m.axis)} →`, { width: 100, anchor: 'end', cls: 'mc-m' })];
  for (const [cx, sag] of [[150, 46], [204, 82], [258, 118]]) {
    out.push(path(`M${cx} ${y}Q${(cx + x) / 2} ${y + sag} ${x} ${y}`, 'mc-dash'), line(cx - 10, y, cx - 24, y, 'mc-spine'), arrow(cx - 34, y, -1, 0, 'mc-head', 13), dot(cx, y, 9, 'mc-head'));
  }
  const b = y + 160; // the lowest point of the anchor
  out.push(path(`M${x} ${y}V${b}M${x - 24} ${y + 44}H${x + 24}M${x - 48} ${b - 46}Q${x - 40} ${b} ${x} ${b}Q${x + 40} ${b} ${x + 48} ${b - 46}`, 'mc-ladder'));
  for (const s of [-1, 1]) out.push(arrow(x + 50 * s, b - 60, 0.2 * s, -1, 'mc-head', 20));
  out.push(dot(x, y, 11, 'mc-node-on'));
  out.push(...text(x, 34, L(m.first), { width: 124, cls: 'mc-b' }), ...text(204, 34, L(m.guesses), { width: 150, cls: 'mc-b' }), ...text(150, b + 28, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, b + 46];
}

// A golden bridge over the water, from their no to a yes. planks: three things that make it easy to cross.
export function bridge(m, L) {
  need(m.planks.length === 3, 'planks: exactly three');
  const out = [path('M2 120H66Q84 124 82 146V162H2Z', 'mc-bank'), path('M298 120H234Q216 124 218 146V162H298Z', 'mc-bank')];
  out.push(path('M74 160q19 -8 38 0t38 0t38 0t38 0', 'mc-wave'));
  out.push(path('M56 120Q150 28 244 120L228 120Q150 62 72 120Z', 'mc-wait'), dot(28, 84, 9, 'mc-head'), path('M14 118a14 20 0 0 1 28 0z', 'mc-head'), path('M56 120Q150 28 244 120M72 120Q150 62 228 120', 'mc-ladder'));
  for (const t of [0.25, 0.5, 0.75]) {
    const x = r1(56 + 188 * t);
    const top = r1(120 - 184 * t * (1 - t));
    const u = (x - 72) / 156; // the lower arch starts further in, so the same x lies elsewhere on it
    out.push(line(x, top, x, r1(120 - 116 * u * (1 - u)), 'mc-ladder'));
  }
  out.push(...text(2, 24, L(m.from), { width: 90, anchor: 'start', cls: 'mc-b' }), ...text(298, 24, L(m.to), { width: 90, anchor: 'end', cls: 'mc-b' }));
  m.planks.forEach((p, i) => {
    const y = 174 + i * 44;
    out.push(rect(2, y, 296, 38, 'mc-cell'), dot(24, y + 19, 12, 'mc-node-on'), ...text(24, y + 19, String(i + 1), { cls: 'mc-b mc-on' }), ...text(46, y + 19, L(p), { width: 248, anchor: 'start', cls: 'mc-b' }));
  });
  return [out, 302];
}

// Real score and own estimate per quartile, in percentiles. Only the outer quartiles carry their numbers.
export function quartiles(m, L) {
  need([m.actual, m.guess].every((v) => v.length === 4 && v.every((n) => n >= 0 && n <= 100)), 'actual and guess: four percentiles from 0 to 100');
  const [y0, k] = [206, 1.7];
  const X = (i) => 52 + i * 74;
  const Y = (v) => y0 - v * k;
  const out = [...text(2, 12, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' })];
  for (const v of [0, 50, 100]) out.push(line(30, Y(v), 298, Y(v), v ? 'mc-thin' : 'mc-axis'), ...text(26, Y(v), String(v), { width: 40, anchor: 'end', cls: 'mc-m mc-s', font: 13 }));
  const draw = (v, cls, mark) => [path(`M${v.map((n, i) => `${X(i)} ${r1(Y(n))}`).join('L')}`, cls), ...v.map((n, i) => dot(X(i), Y(n), 5, mark))];
  out.push(...draw(m.guess, 'mc-dash', 'mc-head-on'), ...draw(m.actual, 'mc-curve', 'mc-head'));
  for (const i of [0, 3]) {
    out.push(...text(X(i), Y(m.actual[i]) + (i ? -17 : -19), String(m.actual[i]), { cls: 'mc-b' }), ...text(X(i), Y(m.guess[i]) + (i ? 19 : -17), String(m.guess[i]), { cls: 'mc-b' }));
  }
  out.push(...text(X(0), 224, L(m.low), { width: 80, cls: 'mc-s', font: 13, from: 'top' }), ...text(X(1), 224, '2', small), ...text(X(2), 224, '3', small), ...text(X(3), 224, L(m.high), { width: 70, cls: 'mc-s', font: 13, from: 'top' }));
  out.push(line(30, 266, 62, 266, 'mc-curve'), ...text(68, 266, L(m.real), { width: 90, anchor: 'start', ...small }));
  out.push(line(168, 266, 200, 266, 'mc-dash'), ...text(206, 266, L(m.own), { width: 90, anchor: 'start', ...small }));
  return [out, 282];
}

// Stand at the end, where it has failed, and look back to today: each writes down why.
export function lookback(m, L) {
  need(m.notes === 3, 'notes: three');
  const out = [line(20, 112, 204, 112, 'mc-spine'), dot(20, 112, 9, 'mc-head')];
  out.push(rect(204, 80, 94, 64, 'mc-cell-on'), ...text(251, 112, L(m.failed), { width: 90, cls: 'mc-b mc-on' }));
  out.push(dot(251, 40, 11, 'mc-head'), path('M235 78a16 20 0 0 1 32 0z', 'mc-head'));
  out.push(path('M232 52Q130 26 30 94', 'mc-dash'), arrow(24, 102, -0.6, 0.8, 'mc-head-on', 11));
  out.push(...text(20, 140, L(m.now), { width: 80, anchor: 'start', cls: 'mc-b' }), ...text(110, 20, L(m.back), { width: 100, cls: 'mc-m' }));
  [2, 102, 202].forEach((x, i) => {
    out.push(rect(x, 176, 96, 78, 'mc-ext'), ...text(x + 48, 196, L(m.why), { width: 90, cls: 'mc-b' }));
    for (const dy of [34, 48, 62]) out.push(line(x + 12, 176 + dy, x + 84 - (dy === 62 ? 22 : i * 4), 176 + dy, 'mc-rule'));
  });
  out.push(...text(150, 280, L(m.note), { width: 290, cls: 'mc-b' }));
  return [out, 296];
}

// Earlier projects as dots on the time they took, and this plan as one more mark on the same scale. dots and at: 0 to 100.
export function cloud(m, L) {
  need(m.dots.every((v) => v >= 0 && v <= 100) && m.at >= 0 && m.at <= 100, 'dots: from 0 to 100');
  const X = (v) => r1(14 + 2.7 * v);
  const out = [line(2, 222, 288, 222, 'mc-axis'), arrow(298, 222, 1, 0, 'mc-head-m'), ...text(296, 240, `${L(m.x)} →`, { width: 200, anchor: 'end', cls: 'mc-m' })];
  const high = {};
  for (const v of m.dots) {
    high[v] = (high[v] || 0) + 1;
    out.push(dot(X(v), 222 - 20 * high[v] + 6, 8, 'mc-head'));
  }
  const x = X(m.at);
  out.push(line(x, 52, x, 222, 'mc-dash'), poly([[x, 196], [x + 13, 214], [x - 13, 214]], 'mc-warn'), ...text(x, 32, L(m.plan), { width: 90, cls: 'mc-b' }));
  const [lo, hi] = [X(Math.min(...m.dots)) - 8, X(Math.max(...m.dots)) + 8];
  out.push(path(`M${lo} 250V258H${hi}V250`, 'mc-frame'), ...text((lo + hi) / 2, 280, L(m.group), { width: 230, cls: 'mc-b', from: 'top' }));
  return [out, 280 + 17 * wrap(L(m.group), 230).length];
}

// Two doorways: one swings both ways, the other lets you through once and has no handle on the far side.
export function doors(m, L) {
  need(m.doors.length === 2, 'doors: two');
  const out = [];
  m.doors.forEach((d, i) => {
    const x = 6 + i * 154;
    out.push(...text(x + 66, 18, L(d.name), { width: 136, cls: 'mc-b' }));
    out.push(rect(x + 20, 46, 92, 150, 'mc-gap', 2), path(`M${x + 20} 196V46H${x + 112}V196`, 'mc-ladder'), line(x, 196, x + 132, 196, 'mc-stop'));
    out.push(poly([[x + 24, 50], [x + 70, 66], [x + 70, 210], [x + 24, 192]], i ? 'mc-cell-on' : 'mc-cell'));
    if (i) out.push(line(x + 62, 228, x + 96, 228, 'mc-arc'), arrow(x + 108, 228, 1, 0, 'mc-head', 13));
    else out.push(dot(x + 60, 134, 5, 'mc-head'), line(x + 40, 228, x + 92, 228, 'mc-arc'), arrow(x + 108, 228, 1, 0, 'mc-head', 13), arrow(x + 24, 228, -1, 0, 'mc-head', 13));
    out.push(...text(x + 66, 256, L(d.note), { width: 134, from: 'top' }));
  });
  return [out, 308];
}

// A small iceberg for two layers: what is said above the water, the reason below it.
export function berg(m, L) {
  const water = 116;
  const out = [poly([[104, 24], [146, 4], [196, 26], [250, water], [50, water]], 'mc-cell'), poly([[50, water], [250, water], [286, 178], [226, 256], [136, 276], [52, 228], [16, 172]], 'mc-cell-on')];
  out.push(path(`M2 ${water}q18 -8 37 0${'t37 0'.repeat(7)}`, 'mc-wave'));
  out.push(...text(150, 48, L(m.above.label), { width: 100, cls: 'mc-b' }), ...text(150, 82, L(m.above.note), { width: 116, cls: 'mc-s', font: 13 }));
  out.push(...text(150, 176, L(m.below.label), { width: 200, cls: 'mc-b mc-on' }), ...text(150, 204, L(m.below.note), { width: 210, cls: 'mc-s mc-on', font: 13 }));
  return [out, 280];
}
