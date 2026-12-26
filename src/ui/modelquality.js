// The model cards of the Quality module: the two bells of the 1.5 sigma shift, the choice of a control chart, the two legs
// of an 8D, the tolerance band, adding tolerances up, three histograms and the zones of pre-control.
// Same pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
// Every place on an axis and every number that follows from another one is worked out here from the data.
import { need, r1, el, path, line, rect, arrow, text } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const above0 = (n) => Number.isFinite(n) && n > 0;
// A number as people write it: a comma in Dutch, a point in English. digits: how many to show, or as many as there are.
const num = (L, v, digits) => { const s = digits == null ? String(Math.round(v * 100) / 100) : v.toFixed(digits); return L({ nl: s.replace('.', ','), en: s }); };
// A measure between two points: a line with a small foot at each end, the feet pointing down (or up).
const span = (x1, x2, y, foot = 6) => path(`M${r1(x1)} ${r1(y + foot)}V${r1(y)}H${r1(x2)}V${r1(y + foot)}`, 'mc-frame');

// Two equal bells between the spec limits: one in the middle, one moved towards the upper limit. limits: how many standard
// deviations fit between the middle and a limit; shift: how many the second bell has moved.
export function bells(m, L) {
  need(above0(m.limits) && m.limits >= 4, 'limits: at least 4 standard deviations, for a tail that fits');
  need(above0(m.shift) && m.shift <= m.limits - 3, 'shift: above 0, and at least 3 standard deviations from the limit');
  const [cx, base, high] = [150, 238, 128];
  const k = 120 / m.limits;
  const X = (z) => cx + z * k;
  const bell = (at, cls) => path(Array.from({ length: 73 }, (_, i) => -3.6 + i / 10).map((z, i) => `${i ? 'L' : 'M'}${r1(X(at + z))} ${r1(base - high * Math.exp(-z * z / 2))}`).join(''), cls);
  const sigma = (v) => `${num(L, v)}σ`;
  const [low, top, mid] = [X(-m.limits), X(m.limits), X(m.shift)];
  const out = [line(cx, 24, cx, base, 'mc-thin'), line(mid, 60, mid, base, 'mc-thin')];
  out.push(bell(0, 'mc-curve'), bell(m.shift, 'mc-dash'), line(8, base, 292, base, 'mc-axis'));
  for (const x of [low, top]) out.push(line(x, 18, x, base, 'mc-stop'));
  out.push(span(cx, top, 24), ...text((cx + top) / 2, 11, sigma(m.limits), { cls: 'mc-b' }));
  out.push(span(mid, top, 60), ...text((mid + top) / 2, 47, sigma(m.limits - m.shift), { cls: 'mc-b' }));
  out.push(line(cx, 94, mid - 7, 94, 'mc-arc'), arrow(mid, 94, 1, 0), ...text(cx - 8, 94, sigma(m.shift), { anchor: 'end', cls: 'mc-b' }));
  out.push(...text(low, base + 15, L(m.lsl), { cls: 'mc-b' }), ...text(top, base + 15, L(m.usl), { cls: 'mc-b' }));
  [[m.short, 'mc-curve'], [m.long, 'mc-dash']].forEach(([l, cls], i) => { const y = base + 44 + i * 24; out.push(line(62, y, 96, y, cls), ...text(108, y, L(l), { width: 186, anchor: 'start' })); });
  return [out, base + 82];
}

// A tree of two questions: which kind of data, then how it comes in. branches: two of { label, leaves: two of { when, label } }.
export function choice(m, L) {
  need(m.branches.length === 2 && m.branches.every((b) => b.leaves.length === 2), 'two branches with two leaves each');
  const [w, y0, pitch] = [144, 22, 106];
  const out = [];
  const boxes = [];
  m.branches.forEach((b, i) => {
    const x = 2 + i * 152;
    out.push(path(`M150 10V14H${x + w / 2}V${y0}`, 'mc-link'));
    boxes.push(rect(x, y0, w, 40, 'mc-node'), ...text(x + w / 2, y0 + 20, L(b.label), { width: w - 10, cls: 'mc-b' }));
    b.leaves.forEach((l, j) => {
      const y = y0 + 52 + j * pitch;
      const mid = y + 64;
      if (j === b.leaves.length - 1) out.push(path(`M${x + 8} ${y0 + 40}V${mid}`, 'mc-link'));
      out.push(line(x + 8, mid, x + 15, mid, 'mc-link'), arrow(x + 20, mid, 1, 0, 'mc-head-m', 7));
      boxes.push(...text(x + 22, y + 18, L(l.when), { width: w - 22, anchor: 'start' }));
      boxes.push(rect(x + 20, y + 42, w - 20, 44, 'mc-cell-on'), ...text(x + 10 + w / 2, mid, L(l.label), { width: w - 26, cls: 'mc-b mc-on' }));
    });
  });
  out.push(el('circle', { class: 'mc-head-m', cx: 150, cy: 7, r: 5 }));
  return [[...out, ...boxes], y0 + 52 + pitch + 90];
}

// One defect, two questions, and the same "why" again and again down both legs. legs: two of { head, end }; times: how often.
export function legs(m, L) {
  need(m.legs.length === 2, 'exactly two legs');
  need(Number.isInteger(m.times) && m.times >= 3 && m.times <= 5, 'times: 3 to 5');
  const [w, h, pitch, y0] = [144, 24, 35, 124];
  const out = [];
  const end = y0 + m.times * pitch;
  m.legs.forEach((g, i) => {
    const x = 2 + i * 152;
    const cx = x + w / 2;
    out.push(path(`M150 42V52H${cx}V62`, 'mc-link'), rect(x, 62, w, 46, 'mc-cell-on'), ...text(cx, 85, L(g.head), { width: w - 12, cls: 'mc-b mc-on' }));
    for (let j = 0; j < m.times; j++) {
      const y = y0 + j * pitch;
      out.push(line(cx, y - (j ? pitch - h : 16), cx, y - 6, 'mc-axis'), arrow(cx, y - 1, 0, 1, 'mc-head-m', 7));
      out.push(rect(x + 26, y, w - 52, h, 'mc-cell', 12), ...text(cx, y + h / 2, L(m.why), { width: w - 56 }));
    }
    out.push(line(cx, end - pitch + h, cx, end - 6, 'mc-axis'), arrow(cx, end - 1, 0, 1, 'mc-head-m', 7));
    out.push(rect(x, end, w, 48, 'mc-node-on'), ...text(cx, end + 24, L(g.end), { width: w - 12, cls: 'mc-b mc-on' }));
  });
  out.push(rect(50, 2, 200, 40, 'mc-node'), ...text(150, 22, L(m.top), { width: 190, cls: 'mc-b' }));
  return [out, end + 50];
}

// A size with its tolerance on a ruler: the limits and the width of the band are worked out from the nominal size, plus and
// minus. An unequal tolerance puts the nominal size off the middle. digits: decimals to show; unit is a word in any language.
export function band(m, L) {
  const [a, b] = [70, 230];
  need(above0(m.nominal) && m.plus >= 0 && m.minus >= 0 && m.plus + m.minus > 0, 'plus and minus: together above 0');
  const shown = (v) => Math.abs(Number(v.toFixed(m.digits)) - v) < 1e-9;
  need([m.plus, m.minus, m.nominal].every(shown), 'digits: too few to show this tolerance');
  const wide = m.plus + m.minus;
  const X = (v) => a + ((b - a) * (v + m.minus)) / wide;
  const [y, h] = [64, 66];
  const out = [rect(2, y, a - 2, h, 'mc-lost', 0), rect(b, y, 298 - b, h, 'mc-lost', 0), rect(a, y, b - a, h, 'mc-go', 0)];
  out.push(...text(150, y + h + 72, L(m.field), { width: 200, cls: 'mc-b' }), ...text(150, y + h + 92, `${num(L, wide, m.digits)} ${m.unit}`, { cls: 'mc-b' }));
  for (const x of [34, 266]) out.push(...small(x, y + h / 2, L(m.out), { width: 60 }));
  for (const x of [a, b]) out.push(line(x, y - 16, x, y + h + 10, 'mc-stop'));
  out.push(line(X(0), y - 34, X(0), y + h + 10, 'mc-dash'), line(2, y + h, 298, y + h, 'mc-axis'));
  out.push(...text(a, y - 27, L(m.lsl), { cls: 'mc-b' }), ...text(b, y - 27, L(m.usl), { cls: 'mc-b' }), ...text(X(0), 14, L(m.name), { width: 160, cls: 'mc-b' }));
  [-m.minus, 0, m.plus].forEach((v) => { if (v || (m.plus && m.minus)) out.push(...text(X(v), y + h + 22, num(L, m.nominal + v, m.digits), { width: 70 })); });
  out.push(span(a, b, y + h + 50, -8));
  return [out, y + h + 104];
}

// Two tolerances added in two ways, on one scale: end to end (the worst case), and as the two sides of a right angle, where
// the slanted side is the root of the sum of the squares. The last bar lays that side next to the length of the worst case.
export function corner(m, L) {
  need(Array.isArray(m.sides) && m.sides.length === 2 && m.sides.every(above0) && Math.min(...m.sides) / Math.max(...m.sides) >= 0.5, 'two sides above 0, the short one at least half of the long one');
  const [p, q] = m.sides;
  const [x0, h] = [30, 28];
  const k = 240 / (p + q);
  const root = Math.hypot(p, q);
  const say = (v) => `±${num(L, v, m.digits)} ${m.unit}`;
  const out = [...text(2, 11, L(m.worst), { width: 296, anchor: 'start', cls: 'mc-b' })];
  out.push(rect(x0, 26, p * k, h, 'mc-node', 2), rect(x0 + p * k, 26, q * k, h, 'mc-node', 2));
  out.push(...text(x0 + (p * k) / 2, 40, say(p)), ...text(x0 + p * k + (q * k) / 2, 40, say(q)));
  out.push(span(x0, x0 + 240, 68, -8), ...text(x0 + 120, 81, say(p + q), { cls: 'mc-b' }));
  out.push(...text(2, 116, L(m.rss), { width: 296, anchor: 'start', cls: 'mc-b' }));
  // the long side lies, the short one stands
  const [lie, stand] = [Math.max(p, q), Math.min(p, q)];
  const [ax, y, bx] = [70, 134 + stand * k, 70 + lie * k];
  out.push(line(ax, y, bx, y, 'mc-run'), line(bx, y, bx, y - stand * k, 'mc-run'), path(`M${r1(bx - 11)} ${r1(y)}v-11h11`, 'mc-frame'));
  out.push(line(ax, y, bx, y - stand * k, 'mc-curve'));
  out.push(...text((ax + bx) / 2, y + 14, say(lie)), ...text(bx + 8, y - (stand * k) / 2, say(stand), { anchor: 'start' }));
  out.push(...text((ax + bx) / 2 - 12, y - (stand * k) / 2 - 14, say(root), { anchor: 'end', cls: 'mc-b' }));
  const low = y + 34;
  out.push(rect(x0, low, 240, h, 'mc-lost', 2), rect(x0, low, root * k, h, 'mc-node-on', 2), ...text(x0 + (root * k) / 2, low + 14, say(root), { cls: 'mc-b mc-on' }));
  return [out, low + h + 4];
}

// Three histograms under each other between the same two limits. panels: { label, bars: the count in each class }.
export function histos(m, L) {
  need(m.panels.length === 3, 'exactly three histograms');
  const k = m.panels[0].bars.length;
  need(k >= 7 && m.panels.every((p) => p.bars.length === k && p.bars.every((n) => Number.isInteger(n) && n > 0)), 'counts above 0, as many classes in every histogram');
  const [x0, x1, first, pitch, tall] = [40, 260, 114, 104, 66];
  const w = (x1 - x0) / k;
  const unit = tall / Math.max(...m.panels.flatMap((p) => p.bars));
  const out = [];
  m.panels.forEach((p, i) => {
    const base = first + i * pitch;
    p.bars.forEach((n, j) => out.push(rect(x0 + j * w, base - n * unit, w, n * unit, 'mc-bin', 0)));
    out.push(line(10, base, 290, base, 'mc-axis'), ...text(32, base - tall - 14, L(p.label), { width: 236, anchor: 'start', cls: 'mc-b' }));
  });
  const end = first + 2 * pitch;
  for (const x of [22, 278]) out.push(line(x, 20, x, end, 'mc-dash'));
  out.push(...text(22, 10, L(m.lsl), { cls: 'mc-b' }), ...text(278, 10, L(m.usl), { cls: 'mc-b' }));
  out.push(...text(290, end + 15, `${L(m.x)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  return [out, end + 26];
}

// Pre-control: the tolerance as a traffic light. Green is the middle half, yellow the quarter on each side of it, red all
// that lies outside. stops: { signs: the parts measured one after the other, label }; then: what each of them leads to.
const LIGHT = { green: 'mc-go', yellow: 'mc-wait', red: 'mc-halt' };
export function zones(m, L) {
  need(m.stops.length > 0 && m.stops.every((s) => s.signs.length > 0 && s.signs.every((c) => LIGHT[c])), `signs: only ${Object.keys(LIGHT).join(', ')}`);
  const [low, high, y, h] = [52, 248, 46, 62];
  const q = (high - low) / 4;
  const out = [];
  const zone = (a, b, c) => out.push(rect(a, y, b - a, h, LIGHT[c], 0), ...small((a + b) / 2, y + h / 2, L(m[c]), { width: b - a, cls: 'mc-b' }));
  zone(2, low, 'red'); zone(low, low + q, 'yellow'); zone(low + q, high - q, 'green'); zone(high - q, high, 'yellow'); zone(high, 298, 'red');
  for (const x of [low, high]) out.push(line(x, y - 8, x, y + h + 8, 'mc-stop'));
  out.push(...text(low, y - 18, L(m.lsl), { cls: 'mc-b' }), ...text(high, y - 18, L(m.usl), { cls: 'mc-b' }));
  out.push(span(low + q, high - q, y - 14, 8), ...text(150, y - 34, L(m.half), { width: 160, cls: 'mc-b' }));
  let at = y + h + 40;
  for (const s of m.stops) {
    s.signs.forEach((c, i) => out.push(rect(10 + i * 26, at - 10, 20, 20, LIGHT[c], 10)));
    out.push(...text(70, at, L(s.label), { width: 226, anchor: 'start' }));
    at += 32;
  }
  out.push(line(150, at - 12, 150, at - 2, 'mc-axis'), arrow(150, at + 5, 0, 1, 'mc-head-m'), rect(60, at + 6, 180, 40, 'mc-node-on'), ...text(150, at + 26, L(m.then), { width: 172, cls: 'mc-b mc-on' }));
  return [out, at + 48];
}
