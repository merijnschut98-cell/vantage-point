// Model cards of eng.joining: welds, bolts and their scales. Same pencil and rules as modelshapes.js: data in, a plain
// tree of nodes and a height out, and data that would draw something false is refused.
import { el, path, line, poly, rect, arrow, text, need, r1 } from './modeldraw.js';

const circle = (x, y, r, cls) => el('circle', { class: cls, cx: r1(x), cy: r1(y), r: r1(r) });

// One or two scales with the part that counts filled, a mark on it, and its name.
export function scales(m, L) {
  need(m.rows.length >= 1 && m.rows.length <= 3, 'rows: 1 to 3');
  const out = [];
  let y = 8;
  for (const r of m.rows) {
    need(r.max > r.min && r.zones.every((z) => z.from >= r.min && z.to <= r.max && z.to > z.from), 'zones: inside the scale');
    const X = (v) => 12 + (276 * (v - r.min)) / (r.max - r.min);
    out.push(...text(12, y + 10, L(r.label), { width: 276, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(12, y + 30, 276, 30, 'mc-cell', 4));
    for (const z of r.zones) {
      out.push(rect(X(z.from), y + 30, X(z.to) - X(z.from), 30, 'mc-cell-on', 4));
      out.push(...text((X(z.from) + X(z.to)) / 2, y + 45, L(z.label), { width: Math.max(90, X(z.to) - X(z.from)), cls: 'mc-b mc-on' }));
    }
    (r.ticks || []).forEach((t) => out.push(line(X(t.at), y + 60, X(t.at), y + 68, 'mc-axis'), ...text(X(t.at), y + 80, L(t.label), { width: 70, cls: 'mc-m' })));
    if (r.mark) out.push(line(X(r.mark.at), y + 22, X(r.mark.at), y + 33, 'mc-stop'), line(X(r.mark.at), y + 57, X(r.mark.at), y + 68, 'mc-stop'), ...text(X(r.mark.at), y + 100, L(r.mark.label), { width: 140, cls: 'mc-m' }));
    y += r.mark ? 126 : 104;
  }
  return [out, y];
}

// The life of a welder's certificate on a line of time.
export function certline(m, L) {
  need(m.confirms >= 2 && m.confirms <= 5, 'confirms: 2 to 5 marks');
  const out = [];
  const at = (i) => 24 + (i * 252) / (m.confirms + 1);
  out.push(...text(24, 14, L(m.test), { width: 140, anchor: 'start', cls: 'mc-b' }), ...text(276, 14, L(m.renew), { width: 130, anchor: 'end', cls: 'mc-b' }));
  out.push(line(24, 70, 276, 70, 'mc-spine'), circle(24, 70, 10, 'mc-node-on'), circle(276, 70, 10, 'mc-node-on'));
  for (let i = 1; i <= m.confirms; i += 1) out.push(circle(at(i), 70, 6, 'mc-dot-on'), path(`M${at(i) - 8} 48L${at(i) - 2} 55L${at(i) + 9} 40`, 'mc-arc'));
  out.push(...text(150, 104, L(m.confirm), { width: 260, cls: 'mc-m' }));
  out.push(line(8, 134, 292, 134, 'mc-rule'));
  out.push(line(24, 176, 130, 176, 'mc-spine'), circle(24, 176, 10, 'mc-node-on'), line(130, 176, 232, 176, 'mc-thin'), path('M232 164L252 188M252 164L232 188', 'mc-curve'));
  out.push(...text(168, 158, L(m.still), { width: 240, cls: 'mc-m' }), ...text(276, 214, L(m.lapsed), { width: 250, anchor: 'end', cls: 'mc-b' }));
  return [out, 236];
}

// A cross-section of a butt weld with three depths, and which methods reach each.
export function weldreach(m, L) {
  const out = [rect(10, 30, 188, 24, 'mc-cell-on', 0), rect(10, 56, 188, 34, 'mc-zone', 0), rect(10, 92, 188, 90, 'mc-cell', 0)];
  out.push(poly([[70, 30], [138, 30], [112, 182], [96, 182]], 'mc-node'));
  out.push(line(104, 32, 108, 50, 'mc-stop'), line(108, 50, 102, 54, 'mc-stop'));
  out.push(path('M96 62Q90 72 98 82', 'mc-curve'));
  for (const [x, y, r] of [[106, 128, 7], [118, 112, 4]]) out.push(circle(x, y, r, 'mc-gap'), circle(x, y, r, 'mc-link'));
  out.push(line(84, 140, 98, 164, 'mc-curve'));
  [[42, m.surface], [73, m.near], [137, m.inside]].forEach(([y, label]) => out.push(line(198, y, 212, y, 'mc-thin'), ...text(218, y, L(label), { width: 80, anchor: 'start', cls: 'mc-b' })));
  return [out, 196];
}

// Rays from a source through a plate onto a film: which flaws leave a shadow.
export function xray(m, L) {
  const out = [circle(150, 24, 12, 'mc-node-on'), ...text(172, 24, L(m.source), { width: 120, anchor: 'start', cls: 'mc-b' })];
  for (const x of [56, 150, 244]) out.push(line(150, 36, x, 210, 'mc-dash'));
  out.push(rect(20, 108, 260, 60, 'mc-zone', 0), line(20, 108, 280, 108, 'mc-line'), line(20, 168, 280, 168, 'mc-line'));
  const t = (138 - 36) / 174;
  const [a, c] = [150 - 94 * t, 150 + 94 * t];
  out.push(circle(a, 138, 8, 'mc-gap'), circle(a, 138, 8, 'mc-link'));
  out.push(line(150, 122, 150, 154, 'mc-bone'), line(c - 14, 148, c + 14, 128, 'mc-bone'));
  out.push(rect(20, 210, 260, 28, 'mc-node', 2), circle(56, 224, 6, 'mc-dot-on'), line(150, 214, 150, 234, 'mc-stop'));
  out.push(...text(20, 92, L(m.round), { width: 110, anchor: 'start', cls: 'mc-b' }), ...text(144, 190, L(m.along), { width: 90, anchor: 'end', cls: 'mc-b' }), ...text(280, 92, L(m.slant), { width: 100, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(150, 260, L(m.film), { width: 280, cls: 'mc-m' }));
  return [out, 276];
}

// Two fillet welds drawn to scale: the area of the weld grows with the square of the throat.
export function throats(m, L) {
  need(m.small > 0 && m.big > m.small && m.big <= 2 * m.small, 'throats: the second bigger, at most twice the first');
  const out = [];
  const k = 100 / m.big;
  const draw = (x, a, label, share) => {
    // a fillet of throat a in a right corner: legs a × √2
    const leg = a * Math.SQRT2 * k * 0.8;
    out.push(rect(x, 30, 16, 190, 'mc-cell', 0), rect(x, 220, 130, 18, 'mc-cell', 0));
    out.push(poly([[x + 16, 220], [x + 16 + leg, 220], [x + 16, 220 - leg]], 'mc-node-on'));
    out.push(line(x + 16, 220, x + 16 + leg / 2, 220 - leg / 2, 'mc-dash'));
    out.push(...text(x + 70, 16, L(label), { width: 130, cls: 'mc-b' }), ...text(x + 70, 262, L(share), { width: 130, cls: 'mc-big' }));
  };
  draw(10, m.small, m.smallName, m.smallShare);
  draw(156, m.big, m.bigName, m.bigShare);
  return [out, 282];
}

// A bolt from the side with its three sizes, the washer and nut on it.
export function boltdim(m, L) {
  const out = [rect(40, 70, 30, 96, 'mc-cell-on', 3), rect(70, 100, 190, 36, 'mc-cell', 0)];
  for (let x = 160; x <= 252; x += 12) out.push(line(x, 100, x + 8, 136, 'mc-axis'));
  out.push(rect(176, 84, 8, 68, 'mc-gap', 1), rect(176, 84, 8, 68, 'mc-frame', 1), rect(184, 90, 30, 56, 'mc-gap', 2), rect(184, 90, 30, 56, 'mc-frame', 2));
  out.push(line(70, 190, 260, 190, 'mc-line'), line(70, 140, 70, 196, 'mc-thin'), line(260, 140, 260, 196, 'mc-thin'), arrow(70, 190, -1, 0), arrow(260, 190, 1, 0));
  out.push(...text(165, 208, L(m.length), { width: 250, cls: 'mc-b' }));
  out.push(line(108, 100, 108, 136, 'mc-line'), arrow(108, 100, 0, -1, 'mc-head', 7), arrow(108, 136, 0, 1, 'mc-head', 7));
  out.push(...text(108, 60, L(m.width), { width: 120, cls: 'mc-b' }), line(108, 72, 108, 96, 'mc-thin'));
  out.push(line(232, 100, 232, 70, 'mc-thin'), line(244, 100, 244, 70, 'mc-thin'), line(232, 76, 244, 76, 'mc-line'), ...text(258, 54, L(m.pitch), { width: 80, cls: 'mc-b' }));
  out.push(...text(150, 250, L(m.name), { width: 280, cls: 'mc-big' }));
  out.push(...text(198, 170, L(m.nut), { width: 140, cls: 'mc-m' }));
  return [out, 270];
}

// The full round of the bolt beside the smaller round that carries the load in the thread, to scale.
export function stressarea(m, L) {
  need(m.full > m.thread && m.thread > 0, 'areas: the thread smaller than the full round');
  const R = 62;
  const r = R * Math.sqrt(m.thread / m.full);
  const out = [circle(78, 84, R, 'mc-cell'), circle(78, 84, R, 'mc-link'), circle(222, 84, R, 'mc-dash'), circle(222, 84, r, 'mc-node-on')];
  out.push(...text(72, 172, L(m.fullName), { width: 144, cls: 'mc-b' }), ...text(222, 172, L(m.threadName), { width: 154, cls: 'mc-b' }));
  out.push(line(8, 208, 292, 208, 'mc-rule'), ...text(150, 232, L(m.yield), { width: 280, cls: 'mc-b' }));
  return [out, 262];
}

// Two ways of tightening with the same lowest force: the rough one reaches much higher.
export function clampscatter(m, L) {
  need(m.fine >= 1.1 && m.rough > m.fine && m.rough <= 3, 'factors: fine below rough, at most 3');
  const [zero, min] = [16, 100];
  const out = [];
  const band = (y, factor, label) => {
    const x2 = zero + (min - zero) * factor; // the bar runs from the lowest to the highest preload, on a scale from zero
    out.push(...text(min + 8, y - 28, L(label), { width: 190, anchor: 'start', cls: 'mc-b' }), line(min, y - 18, min, y + 28, 'mc-dash'));
    out.push(rect(min, y - 10, x2 - min, 24, 'mc-cell-on', 4), line(x2, y - 16, x2, y + 20, 'mc-stop'));
    return x2;
  };
  const a = band(68, m.fine, m.fineName);
  const b = band(158, m.rough, m.roughName);
  out.push(line(min, 186, min, 212, 'mc-dash'), ...text(min, 224, L(m.min), { width: 150, cls: 'mc-m' }));
  out.push(...text(a + 8, 70, L(m.high), { width: 292 - a - 8, anchor: 'start', cls: 'mc-m' }), ...text(b + 2, 196, L(m.high), { width: 292 - b, anchor: 'start', cls: 'mc-m' }));
  out.push(line(zero, 244, 286, 244, 'mc-axis'), line(zero, 238, zero, 250, 'mc-line'), arrow(292, 244, 1, 0, 'mc-head-m'), ...text(zero, 264, '0', { width: 20, cls: 'mc-m' }), ...text(286, 264, L(m.force), { width: 180, anchor: 'end', cls: 'mc-m' }));
  return [out, 276];
}

// Two glued joints and the load along the glue line: in shear every part of it pulls, in peel only the edge.
export function bondload(m, L) {
  const out = [];
  const load = (y, heights) => heights.map((v, i) => line(80 + i * 20, y, 80 + i * 20, y + v, 'mc-stop'));
  out.push(...text(150, 14, L(m.shear), { width: 280, cls: 'mc-b' }));
  out.push(rect(20, 40, 210, 14, 'mc-cell', 2), rect(70, 54, 160, 8, 'mc-cell-on', 0), rect(70, 62, 210, 14, 'mc-cell', 2));
  out.push(arrow(14, 47, -1, 0, 'mc-head'), arrow(286, 69, 1, 0, 'mc-head'), ...text(262, 32, L(m.glue), { width: 60, cls: 'mc-m' }), line(232, 58, 254, 40, 'mc-thin'));
  out.push(...load(88, [24, 20, 17, 16, 17, 20, 24]), ...text(150, 134, L(m.whole), { width: 280, cls: 'mc-m' }));
  out.push(line(8, 156, 292, 156, 'mc-rule'), ...text(150, 178, L(m.peel), { width: 280, cls: 'mc-b' }));
  out.push(rect(70, 252, 210, 14, 'mc-cell', 2), rect(130, 244, 150, 8, 'mc-cell-on', 0));
  out.push(path('M280 237L150 237C110 237 90 228 66 204', 'mc-curve'), arrow(62, 200, -0.7, -0.7, 'mc-head'));
  out.push(...[40, 16, 7, 3].map((v, i) => line(136 + i * 20, 274, 136 + i * 20, 274 + v, 'mc-stop')), ...text(150, 332, L(m.edge), { width: 280, cls: 'mc-m' }));
  return [out, 348];
}

