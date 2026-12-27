// The drawings of eng.fluids: smooth and swirling flow, the Moody chart, pipe sizes with their lifetime cost, pump and
// system curve, the affinity laws, suction head, wire to water, three ways heat moves and two heat exchanger layouts.
// Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes. Every curve follows
// from the numbers of the card, and data that would draw something false is refused.
import { need, r1, el, path, line, rect, arrow, text } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const dot = (cx, cy, cls = 'mc-dot-on', r = 5) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const comma = (L) => L({ nl: ',', en: '.' });
const num = (n, L, d = 1) => n.toFixed(d).replace('.', comma(L));
const thousands = (n, L) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, L({ nl: '.', en: ',' }));
const pathOf = (pts) => `M${pts.map((p) => p.map(r1).join(' ')).join('L')}`;
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const shaft = (x1, y1, x2, y2, head = 'mc-head', cls = 'mc-link') => [line(x1, y1, x2 - (x2 - x1) / Math.hypot(x2 - x1, y2 - y1) * 6, y2 - (y2 - y1) / Math.hypot(x2 - x1, y2 - y1) * 6, cls), arrow(x2, y2, x2 - x1, y2 - y1, head, 9)];

// Two pipes seen from the side, each with the speed at five heights, and below them the number of Reynolds with its limits.
export function regimes(m, L) {
  need(0 < m.low && m.low < m.high && m.high < m.max, 'limits in order: low, high, max');
  const out = [];
  const places = [-0.8, -0.45, 0, 0.45, 0.8];
  const pipe = (top, title, speed, swirls) => {
    const mid = top + 62;
    out.push(...text(2, top + 9, L(title), { width: 200, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(2, top + 22, 296, 80, 'mc-zone', 0), line(2, top + 22, 298, top + 22, 'mc-stop'), line(2, top + 102, 298, top + 102, 'mc-stop'));
    for (const r of places) out.push(...shaft(14, mid + 36 * r, 14 + 190 * speed(r), mid + 36 * r));
    for (const [x, y] of swirls) out.push(path(`M${x} ${mid + y}a9 9 0 1 1 -9 -9`, 'mc-veil'), arrow(x - 7, mid + y - 9, 1, 0.1, 'mc-head-m', 7));
  };
  pipe(0, m.laminar, (r) => 1 - r * r, []);
  pipe(114, m.turbulent, (r) => (1 - Math.abs(r)) ** (1 / 7), [[232, -18], [268, -2], [238, 24], [280, 28], [276, -26]]);
  const [x0, x1, y] = [2, 298, 262];
  const X = (re) => x0 + ((x1 - x0) * re) / m.max;
  out.push(rect(x0, y, X(m.low) - x0, 34, 'mc-node', 0), rect(X(m.high), y, x1 - X(m.high), 34, 'mc-node', 0), rect(X(m.low), y, X(m.high) - X(m.low), 34, 'mc-lost', 0));
  out.push(...small((x0 + X(m.low)) / 2, y + 17, L(m.laminar), { width: 110 }), ...small((X(m.low) + X(m.high)) / 2, y + 17, L(m.between), { width: 76 }), ...small((X(m.high) + x1) / 2, y + 17, L(m.turbulent), { width: 90 }));
  for (const v of [m.low, m.high]) out.push(...text(X(v), y + 49, thousands(v, L), { cls: 'mc-b' }));
  out.push(...text(298, y + 74, `${L(m.axis)} →`, { width: 290, anchor: 'end', cls: 'mc-m' }));
  return [out, y + 86];
}

// The friction factor of turbulent flow: 1/sqrt(f) = -2 log10(k / 3.7 + 2.51 / (Re sqrt(f))), solved by repeating.
export function colebrook(re, k) {
  let x = 7;
  for (let i = 0; i < 30; i++) x = -2 * Math.log10(k / 3.7 + (2.51 * x) / re);
  return 1 / (x * x);
}

// f against Re on two logarithmic scales: the laminar line 64 / Re and one curve for every relative roughness.
export function moody(m, L) {
  const ks = m.rough.map((c) => c.k);
  need(ks.length === 3 && ks[0] >= 0 && ks[0] < ks[1] && ks[1] < ks[2], 'three roughnesses, rising');
  need(m.spot.re >= 4000 && m.spot.re <= 1e7, 'the example point lies in turbulent flow');
  const [x0, x1, y0, y1] = [40, 240, 276, 56];
  const X = (re) => x0 + ((x1 - x0) * (Math.log10(re) - 3)) / 4;
  const Y = (f) => y0 - ((y0 - y1) * Math.log10(f / 0.007)) / Math.log10(0.09 / 0.007);
  const out = [...text(2, 13, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' })];
  out.push(rect(X(2300), Y(0.06), X(4000) - X(2300), y0 - Y(0.06), 'mc-zone', 0), line(x0, y0, 296, y0, 'mc-axis'), line(x0, y0, x0, y1 - 12, 'mc-axis'));
  for (const f of [0.01, 0.02, 0.04, 0.08]) out.push(line(x0 - 4, Y(f), x0, Y(f), 'mc-axis'), ...small(x0 - 6, Y(f), num(f, L, 2), { anchor: 'end', cls: 'mc-m' }));
  for (const re of [1e4, 1e6]) out.push(line(X(re), y0, X(re), y0 + 4, 'mc-axis'));
  for (const [re, label] of [[1e3, thousands(1000, L)], [1e5, thousands(100000, L)], [1e7, L({ nl: '10 mln', en: '10 million' })]]) out.push(line(X(re), y0, X(re), y0 + 4, 'mc-axis'), ...small(X(re), y0 + 17, label, { width: 90, cls: 'mc-m' }));
  out.push(path(pathOf(span(3, Math.log10(2300), 20).map((e) => [X(10 ** e), Y(64 / 10 ** e)])), 'mc-run'));
  out.push(...small(x0 + 6, Y(0.075), L(m.laminar), { width: 70, anchor: 'start', cls: 'mc-b' }));
  out.push(...small(298, Y(colebrook(1e7, ks[2])) - 26, L(m.head), { width: 160, anchor: 'end', cls: 'mc-b' }));
  for (const c of m.rough) {
    out.push(path(pathOf(span(Math.log10(4000), 7, 60).map((e) => [X(10 ** e), Y(colebrook(10 ** e, c.k))])), 'mc-arc'));
    out.push(...small(x1 + 6, Y(colebrook(1e7, c.k)), L(c.label), { width: 56, anchor: 'start' }));
  }
  const f = colebrook(m.spot.re, m.spot.k);
  const [sx, sy] = [X(m.spot.re), Y(f)];
  out.push(line(sx, y0, sx, sy, 'mc-dash'), line(x0, sy, sx, sy, 'mc-dash'), dot(sx, sy), ...text(X(20000), Y(0.0165), `f ≈ ${num(f, L, 3)}`, { width: 90, cls: 'mc-b' }));
  out.push(...text(298, y0 + 40, `${L(m.x)} →`, { width: 290, anchor: 'end', cls: 'mc-m' }));
  return [out, y0 + 52];
}

// Lifetime cost of one line in four pipe sizes. Power is given for the smallest and falls with the fifth power of the bore.
export function pipesizes(m, L) {
  const sizes = m.sizes;
  need(sizes.length === 4 && sizes.every((s, i) => !i || (s.bore > sizes[i - 1].bore && s.pipe > sizes[i - 1].pipe)), 'four sizes, wider and dearer each step');
  const bars = sizes.map((s) => ({ ...s, pump: m.power * (sizes[0].bore / s.bore) ** 5 }));
  const totals = bars.map((b) => b.pipe + b.pump);
  const best = totals.indexOf(Math.min(...totals));
  need(best > 0 && best < 3, 'the lowest total lies inside the row of sizes');
  const [y0, high] = [262, 210];
  const unit = high / Math.max(...totals);
  const out = [...text(2, 13, L(m.unit), { width: 296, anchor: 'start', cls: 'mc-m' }), line(2, y0, 298, y0, 'mc-axis')];
  bars.forEach((b, i) => {
    const x = 14 + i * 72;
    const [h1, h2] = [b.pipe * unit, b.pump * unit];
    out.push(rect(x, y0 - h1, 54, h1, 'mc-cell mc-bar', 0), rect(x, y0 - h1 - h2, 54, h2, 'mc-cell-on mc-bar', 0));
    out.push(...text(x + 27, y0 - h1 - h2 - 12, String(Math.round(totals[i])), { cls: 'mc-b' }));
    out.push(...text(x + 27, y0 + 15, b.name, { width: 70 }));
    if (i === best) out.push(rect(x - 6, y0 + 28, 66, 22, 'mc-ext-solid', 11), ...small(x + 27, y0 + 39, L(m.best), { width: 66, cls: 'mc-b' }));
  });
  out.push(rect(4, 326, 18, 18, 'mc-cell mc-bar', 0), ...text(28, 335, L(m.pipe), { width: 120, anchor: 'start' }));
  out.push(rect(152, 326, 18, 18, 'mc-cell-on mc-bar', 0), ...text(176, 335, L(m.pump), { width: 124, anchor: 'start' }));
  return [out, 348];
}

// Pump curve H = shutoff - a Q^2 and system curve H = static + k Q^2 cross at the duty point; the BEP is a dashed line.
export function duty(m, L) {
  need(m.a > 0 && m.k > 0 && m.static >= 0 && m.static < m.shutoff, 'the static head lies below the shut-off head, both curves bend');
  const q = Math.sqrt((m.shutoff - m.static) / (m.a + m.k));
  need(q < m.max && m.bep < m.max, 'duty point and BEP inside the axis');
  const top = m.shutoff * 1.18;
  const [x0, x1, y0, y1] = [14, 290, 270, 40];
  const X = (v) => x0 + ((x1 - x0) * v) / m.max;
  const Y = (h) => y0 - ((y0 - y1) * h) / top;
  const pumpEnd = Math.min(m.max, Math.sqrt(m.shutoff / m.a));
  const sysEnd = Math.min(m.max, Math.sqrt((top * 0.96 - m.static) / m.k));
  const sys = (v) => m.static + m.k * v * v;
  const h = sys(q);
  const out = [...text(2, 13, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' }), line(x0, y0, 296, y0, 'mc-axis'), line(x0, y0, x0, y1 - 12, 'mc-axis')];
  out.push(line(X(m.bep), y0, X(m.bep), Y(m.shutoff - m.a * m.bep ** 2) - 26, 'mc-dash'), ...text(X(m.bep), y0 + 15, L(m.bepName), { cls: 'mc-b' }));
  out.push(path(pathOf(span(0, pumpEnd, 60).map((v) => [X(v), Y(m.shutoff - m.a * v * v)])), 'mc-curve'));
  out.push(path(pathOf(span(0, sysEnd, 60).map((v) => [X(v), Y(sys(v))])), 'mc-run'));
  out.push(dot(X(q), Y(h), 'mc-dot-on', 7), ...text(X(q) - 14, Y(h), L(m.duty), { width: 100, anchor: 'end', cls: 'mc-b' }));
  out.push(...small(x0 + 6, Y(m.shutoff) - 16, L(m.pump), { width: 200, anchor: 'start', cls: 'mc-b' }));
  out.push(...small(298, Y(sys(sysEnd)) - 12, L(m.system), { width: 200, anchor: 'end', cls: 'mc-b' }));
  out.push(line(x0 + 6, Y(0) - 2, x0 + 6, Y(m.static) + 2, 'mc-axis'), ...small(x0 + 14, Y(m.static / 2), L(m.staticName), { width: 200, anchor: 'start' }));
  out.push(...text(298, y0 + 40, `${L(m.x)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  return [out, y0 + 52];
}

// Four bars against full speed: speed, flow (same share), head (share squared) and power (share cubed).
export function affinity(m, L) {
  need(m.speed > 0 && m.speed < 100, 'a speed below full speed');
  const s = m.speed / 100;
  const out = [];
  [[m.speedName, 1, 'mc-stripe'], [m.flow, 1, 'mc-cell-on'], [m.head, 2, 'mc-cell-on'], [m.power, 3, 'mc-cell-on']].forEach(([name, n, cls], i) => {
    const y = 4 + i * 74;
    const share = s ** n;
    out.push(...text(2, y + 10, L(name), { width: 150, anchor: 'start', cls: 'mc-b' }));
    out.push(...small(240, y + 10, Array(n).fill(num(s, L, 1)).join(' × '), { width: 130, anchor: 'end', cls: 'mc-m' }));
    out.push(rect(2, y + 22, 238, 30, 'mc-lost', 3), rect(2, y + 22, 238 * share, 30, cls, 3));
    out.push(...text(298, y + 37, `${Math.round(share * 100)}%`, { anchor: 'end', cls: 'mc-big' }));
  });
  return [out, 290];
}

// NPSHa built up from left to right: surface pressure and height add, suction friction and vapour pressure take away.
export function npsh(m, L) {
  const have = m.surface + m.height - m.friction - m.vapour;
  need([m.surface, m.friction, m.vapour, m.required].every((v) => v > 0) && m.height >= 0, 'surface pressure, friction, vapour pressure and need above zero');
  need(have > m.required, 'what the installation gives must stay above what the pump asks');
  const unit = 228 / (m.surface + m.height);
  const X = (v) => 2 + v * unit;
  const out = [];
  const m1 = L(m.unit);
  const row = (y, from, to, cls, name, value) => {
    out.push(...text(2, y + 8, name, { width: 296, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(X(from), y + 18, (to - from) * unit, 24, `${cls} mc-bar`, 2), ...text(298, y + 30, value, { anchor: 'end', cls: 'mc-b' }));
  };
  const top = m.surface + m.height;
  row(0, 0, m.surface, 'mc-node-on', L(m.surfaceName), `+ ${num(m.surface, L)} ${m1}`);
  row(48, m.surface, top, 'mc-node-on', L(m.heightName), `+ ${num(m.height, L)} ${m1}`);
  row(96, top - m.friction, top, 'mc-halt', L(m.frictionName), `− ${num(m.friction, L)} ${m1}`);
  row(144, have, top - m.friction, 'mc-halt', L(m.vapourName), `− ${num(m.vapour, L)} ${m1}`);
  out.push(line(2, 196, 298, 196, 'mc-thin'));
  row(202, 0, have, 'mc-cell-on', L(m.have), `${num(have, L)} ${m1}`);
  row(250, 0, m.required, 'mc-stripe', L(m.needName), `${num(m.required, L)} ${m1}`);
  // the margin is measured beside the lower bar; higher up the dashes would run through its name
  for (const v of [m.required, have]) out.push(line(X(v), 268, X(v), 298, 'mc-dash'));
  out.push(...text(X((m.required + have) / 2), 310, `${L(m.margin)} ${num(have - m.required, L)} ${m1}`, { width: 140, cls: 'mc-b' }));
  return [out, 322];
}

// The power from the grid through three links; each bar is what is left, the red piece behind it what that link lost.
export function wirewater(m, L) {
  need(m.stages.length === 3 && m.stages.every((s) => s.eff > 0 && s.eff <= 100), 'three links, each with an efficiency up to 100');
  const out = [];
  const full = 250;
  let left = 100;
  const row = (i, name, was, now) => {
    const y = 2 + i * 62;
    out.push(...text(2, y + 9, name, { width: 296, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(2, y + 20, (full * now) / 100, 28, 'mc-cell-on', 2));
    if (was > now) out.push(rect(2 + (full * now) / 100, y + 20, (full * (was - now)) / 100, 28, 'mc-halt', 2));
    out.push(...text(298, y + 34, String(Math.round(now)), { anchor: 'end', cls: 'mc-b' }));
  };
  row(0, L(m.grid), 100, 100);
  m.stages.forEach((s, i) => { const now = (left * s.eff) / 100; row(i + 1, L(s.name), left, now); left = now; });
  out.push(rect(2, 256, 18, 18, 'mc-halt', 2), ...text(28, 265, L(m.loss), { width: 200, anchor: 'start' }));
  return [out, 278];
}

// A hot pipe seen on its end: through the wall by conduction, with the rising air by convection, as rays by radiation.
export function threeways(m, L) {
  need(['conduction', 'convection', 'radiation', 'inside'].every((k) => m[k]), 'the names of the three ways and of what is inside');
  const out = [];
  const [cx, cy] = [104, 190];
  out.push(el('circle', { class: 'mc-node', cx, cy, r: 72 }), el('circle', { class: 'mc-rich-fill', cx, cy, r: 46 }), el('circle', { class: 'mc-frame', cx, cy, r: 72 }));
  out.push(...text(cx, cy - 4, L(m.inside), { width: 80, cls: 'mc-b' }));
  // conduction: from the steam to the outside, straight through the wall (45 degrees down)
  out.push(...shaft(cx - 34, cy + 34, cx - 58, cy + 58, 'mc-head-rich', 'mc-rich'));
  out.push(...text(2, cy + 100, L(m.conduction), { width: 130, anchor: 'start', cls: 'mc-b' }));
  for (const dx of [-42, 0, 42]) out.push(path(`M${cx + dx} 112c-10 -8 -10 -14 0 -22c10 -8 0 -16 0 -24`, 'mc-arc'), arrow(cx + dx, 56, 0, -1, 'mc-head', 11));
  out.push(...text(cx, 30, L(m.convection), { width: 180, cls: 'mc-b' }));
  for (const [dx, dy] of [[1, -0.35], [1, 0], [1, 0.35]]) {
    const l = Math.hypot(dx, dy);
    const at = (r) => [cx + (dx / l) * r, cy + (dy / l) * r];
    out.push(line(...at(84), ...at(158), 'mc-dash'), arrow(...at(168), dx, dy, 'mc-head-on', 10));
  }
  out.push(...text(298, cy + 82, L(m.radiation), { width: 130, anchor: 'end', cls: 'mc-b' }));
  return [out, cy + 114];
}

// Temperatures along an exchanger with two equal streams, against each other (top) and the same way (below).
export function exchange(m, L) {
  need(m.hot > m.cold && m.ntu > 0, 'the warm stream enters hotter than the cold one');
  const gap = m.hot - m.cold;
  const mean = (m.hot + m.cold) / 2;
  const counter = (x) => { const h = m.hot - ((gap * m.ntu) / (1 + m.ntu)) * x; return [h, h - gap / (1 + m.ntu)]; };
  const parallel = (x) => { const d = gap * Math.exp(-2 * m.ntu * x); return [mean + d / 2, mean - d / 2]; };
  const out = [];
  const panel = (top, title, temps, back) => {
    const X = (x) => 44 + 212 * x;
    const Y = (t) => top + 120 - (90 * (t - m.cold)) / gap;
    out.push(...text(2, top + 9, L(title), { width: 200, anchor: 'start', cls: 'mc-b' }), line(36, top + 138, 264, top + 138, 'mc-axis'));
    const xs = span(0, 1, 40);
    out.push(path(pathOf(xs.map((x) => [X(x), Y(temps(x)[0])])), 'mc-rich'), path(pathOf(xs.map((x) => [X(x), Y(temps(x)[1])])), 'mc-curve'));
    for (const [i, cls, dir] of [[0, 'mc-head-rich', 1], [1, 'mc-head', back ? -1 : 1]]) {
      const x = 0.5 + 0.03 * dir;
      out.push(arrow(X(x), Y(temps(x)[i]), X(x) - X(x - 0.06 * dir), Y(temps(x)[i]) - Y(temps(x - 0.06 * dir)[i]), cls, 15));
    }
    const at = (x, i, dy) => { const t = temps(x)[i]; return text(x ? 262 : 38, Y(t) + dy, `${Math.round(t)}°`, { anchor: x ? 'start' : 'end', cls: 'mc-b' }); };
    const tight = Math.abs(Y(temps(1)[0]) - Y(temps(1)[1])) < 16;
    out.push(...at(0, 0, 0), ...at(0, 1, 0), ...at(1, 0, tight ? -9 : 0), ...at(1, 1, tight ? 9 : 0));
  };
  panel(0, m.counter, counter, true);
  panel(150, m.parallel, parallel, false);
  out.push(...small(150, 302, L(m.x), { width: 212, cls: 'mc-m' }));
  out.push(line(40, 328, 66, 328, 'mc-rich'), ...text(74, 328, L(m.hotName), { width: 80, anchor: 'start' }));
  out.push(line(170, 328, 196, 328, 'mc-curve'), ...text(204, 328, L(m.coldName), { width: 80, anchor: 'start' }));
  return [out, 342];
}
