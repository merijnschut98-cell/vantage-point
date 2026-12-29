// Model cards of eng.machining: tolerance, surface, measuring and clamping. Same pencil and rules as modelshapes.js:
// data in, a plain tree of nodes and a height out, and data that would draw something false is refused.
import { el, path, line, poly, rect, arrow, text, need, r1 } from './modeldraw.js';

const circle = (x, y, r, cls) => el('circle', { class: cls, cx: r1(x), cy: r1(y), r: r1(r) });

// The round zone a position tolerance gives, beside the square a plus-minus would give.
export function tolzone(m, L) {
  const [cx, cy, R] = [132, 150, 86];
  const out = [rect(cx - R, cy - R, 2 * R, 2 * R, 'mc-frame', 0), circle(cx, cy, R, 'mc-zone'), circle(cx, cy, R, 'mc-curve')];
  out.push(line(cx - 14, cy, cx + 14, cy, 'mc-line'), line(cx, cy - 14, cx, cy + 14, 'mc-line'), line(cx, cy, cx + R - 12, cy - R + 12, 'mc-axis'));
  const [px, py] = [cx + R - 12, cy - R + 12];
  out.push(circle(px, py, 7, 'mc-dot-on'));
  out.push(...text(8, 14, L(m.square), { width: 250, anchor: 'start', cls: 'mc-m' }), ...text(cx, cy + R + 22, L(m.round), { width: 280, cls: 'mc-b' }));
  out.push(line(cx - 2, cy + 18, cx - 2, cy + 36, 'mc-thin'), ...text(cx, cy + 46, L(m.exact), { width: 130, cls: 'mc-b' }));
  out.push(...text(292, 40, L(m.hole), { width: 92, anchor: 'end', cls: 'mc-b' }), line(px + 8, py - 4, 246, 52, 'mc-thin'));
  return [out, cy + R + 40];
}

// Two surfaces with the mean line: Ra is the average distance from it.
export function profile(m, L) {
  need(m.heights.length >= 8 && m.fine > 0 && m.fine < 0.6, 'heights: at least 8, and fine well under 1');
  const out = [];
  const draw = (mid, k, label) => {
    const mean = m.heights.reduce((s, v) => s + v, 0) / m.heights.length;
    const X = (i) => 12 + (i * 276) / (m.heights.length - 1);
    const Y = (v) => mid - (v - mean) * k;
    const pts = m.heights.map((v, i) => `${i ? 'L' : 'M'}${r1(X(i))} ${r1(Y(v))}`).join('');
    out.push(path(pts, 'mc-curve'), line(12, mid, 288, mid, 'mc-dash'));
    m.heights.forEach((v, i) => out.push(line(X(i), mid, X(i), Y(v), 'mc-axis')));
    out.push(...text(12, mid - 62, L(label), { width: 276, anchor: 'start', cls: 'mc-b' }));
  };
  draw(96, 7, m.rough);
  draw(230, 7 * m.fine, m.smooth);
  out.push(line(84, 292, 108, 292, 'mc-dash'), ...text(114, 292, L(m.mean), { width: 170, anchor: 'start', cls: 'mc-m' }));
  return [out, 308];
}

// The same piece measured again and again: fine steps on the display, wide spread between readings.
export function repeats(m, L) {
  need(m.values.length >= 8 && m.values.every((v) => Number.isInteger(v) && Math.abs(v) <= 3), 'values: at least 8 whole steps, within 3 either side');
  const X = (v) => 150 + v * 40;
  const out = [...text(150, 14, L(m.title), { width: 280, cls: 'mc-b' })];
  const seen = {};
  for (const v of m.values) {
    seen[v] = (seen[v] || 0) + 1;
    out.push(circle(X(v), 130 - seen[v] * 17, 7, 'mc-dot-on'));
  }
  out.push(line(14, 130, 286, 130, 'mc-axis'));
  for (let i = -3; i <= 3; i += 1) out.push(line(X(i), 130, X(i), 140, 'mc-axis'));
  const [lo, hi] = [Math.min(...m.values), Math.max(...m.values)];
  out.push(line(X(lo), 168, X(hi), 168, 'mc-arc'), arrow(X(lo), 168, -1, 0), arrow(X(hi), 168, 1, 0));
  out.push(...text(X((lo + hi) / 2), 190, L(m.spread), { width: 250, cls: 'mc-b' }));
  out.push(line(X(-3), 148, X(-2), 148, 'mc-stop'), ...text(X(-3), 222, L(m.step), { width: 110, anchor: 'start', cls: 'mc-m' }), line(X(-2.5), 150, X(-2.5), 210, 'mc-thin'));
  return [out, 236];
}

// A chip under one end: the cutter cuts level, and the part comes out thinner on the side that stood on the chip.
export function tiltchip(m, L) {
  const out = [];
  out.push(...text(150, 14, L(m.in), { width: 280, cls: 'mc-b' }));
  out.push(rect(20, 118, 260, 14, 'mc-cell', 2), rect(52, 106, 14, 12, 'mc-cell-on', 1));
  out.push(poly([[52, 106], [248, 118], [248, 60], [52, 48]], 'mc-node'));
  out.push(line(40, 62, 262, 62, 'mc-dash'), rect(196, 36, 40, 26, 'mc-cell-on', 3), arrow(182, 49, -1, 0, 'mc-head'));
  out.push(...text(58, 148, L(m.chip), { width: 100, cls: 'mc-b' }), line(58, 138, 58, 122, 'mc-thin'));
  out.push(line(8, 172, 292, 172, 'mc-rule'), ...text(150, 194, L(m.out), { width: 280, cls: 'mc-b' }));
  out.push(rect(20, 298, 260, 14, 'mc-cell', 2));
  // unclamped and flat on its base: 56 high on the free side, 44 on the chip side; the dashed line is level
  out.push(poly([[52, 298], [248, 298], [248, 242], [52, 254]], 'mc-node'), line(52, 240, 248, 240, 'mc-dash'));
  out.push(...text(150, 332, L(m.skew), { width: 280, cls: 'mc-m' }));
  return [out, 348];
}

// Hardness against the heat of the edge: one material gives way early, the other late.
export function hothard(m, L) {
  const out = [line(34, 250, 292, 250, 'mc-axis'), line(34, 250, 34, 30, 'mc-axis')];
  out.push(path('M38 108C90 110 108 124 128 152C152 190 178 228 214 244', 'mc-curve'), path('M38 56C130 62 196 74 232 104C258 126 272 160 284 206', 'mc-dash'));
  out.push(...text(52, 134, L(m.hss), { width: 90, anchor: 'start', cls: 'mc-b' }), ...text(160, 46, L(m.carbide), { width: 130, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(34, 16, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' }), ...text(292, 270, `${L(m.x)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  return [out, 286];
}

// The block unfolded into its three datum faces, with the points that hold it: three under the main face, two on a side, one on the end.
export function datums321(m, L) {
  const out = [];
  const dot = (x, y) => circle(x, y, 8, 'mc-dot-on');
  out.push(...text(108, 16, L(m.main), { width: 180, cls: 'mc-b' }), rect(18, 30, 180, 110, 'mc-frame', 2), dot(50, 58), dot(50, 112), dot(166, 85));
  out.push(...text(250, 16, L(m.end), { width: 90, cls: 'mc-b' }), rect(222, 30, 56, 110, 'mc-zone', 0), rect(222, 30, 56, 110, 'mc-frame', 0), dot(250, 85));
  out.push(rect(18, 162, 180, 52, 'mc-zone', 0), rect(18, 162, 180, 52, 'mc-frame', 0), dot(54, 188), dot(162, 188), ...text(108, 232, L(m.side), { width: 180, cls: 'mc-b' }));
  out.push(line(8, 256, 292, 256, 'mc-rule'), ...text(150, 280, L(m.sum), { width: 280, cls: 'mc-b' }));
  return [out, 300];
}

