// Drawings for model cards of mechanics and of transformers and cables: slings, stress in a beam, hardness indenters,
// fracture faces, a weld toe, two metals in water, a material chart, a clock, cable cross-sections and finding faults.
import { el, path, line, rect, poly, arrow, wrap, text, need, r1 } from './modeldraw.js';

const small = (x, y, s, o = {}) => text(x, y, s, { font: 13, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const dot = (x, y, r, cls) => el('circle', { class: cls, cx: r1(x), cy: r1(y), r });
const span = (from, to, n) => Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n);
const trace = (pts, cls) => path(`M${pts.map((p) => p.map(r1).join(' ')).join('L')}`, cls);

// The share of the load each of two legs carries, for an angle in degrees between them.
export const legShare = (angle) => 1 / (2 * Math.cos((angle * Math.PI) / 360));
export function slings(m, L) {
  need(m.angles.length === 3 && m.angles.every((a) => a >= 0 && a <= 120), 'angles: three, at most 120 degrees');
  const out = [];
  m.angles.forEach((a, i) => {
    const cx = 50 + i * 100;
    const half = (a * Math.PI) / 360;
    const len = 58;
    const [dx, dy] = [Math.max(7, Math.sin(half) * len * 0.82), Math.max(36, Math.cos(half) * len)];
    const by = 56 + dy;
    out.push(dot(cx, 52, 6, 'mc-node'), line(cx, 56, cx - dx, by, 'mc-bone'), line(cx, 56, cx + dx, by, 'mc-bone'));
    out.push(rect(cx - 45, by, 90, 24, 'mc-cell-on', 3));
    out.push(...text(cx, 18, `${a}°`, { width: 80, cls: 'mc-big' }));
    out.push(...text(cx, 160, `${Math.round(legShare(a) * 100)}%`, { width: 80, cls: 'mc-big' }));
  });
  out.push(...small(150, 190, L(m.per), { width: 290, cls: 'mc-m' }));
  return [out, 208];
}

// Where bending stresses a section: most at the top and bottom, nothing in the middle. Next to it an I-beam.
export function beamstress(m, L) {
  const out = [rect(34, 56, 34, 176, 'mc-cell', 2)];
  // the stress over the height: two triangles that meet at the neutral line
  out.push(poly([[96, 56], [156, 56], [96, 144]], 'mc-cell-on'), poly([[96, 144], [36 + 60, 232], [36, 232]], 'mc-cell'));
  out.push(line(96, 50, 96, 238, 'mc-axis'), line(20, 144, 168, 144, 'mc-hop'));
  out.push(...small(126, 40, L(m.push), { width: 110 }), ...small(76, 250, L(m.pull), { width: 130 }));
  out.push(...small(108, 160, L(m.neutral), { anchor: 'start', width: 76, cls: 'mc-m' }));
  // the I-beam: the material stands where the stress is
  out.push(rect(200, 56, 84, 24, 'mc-cell-on', 2), rect(233, 80, 18, 128, 'mc-cell', 0), rect(200, 208, 84, 24, 'mc-cell-on', 2));
  out.push(...text(242, 40, L(m.beam), { width: 100, cls: 'mc-b' }), ...small(150, 282, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 300];
}

// Three ways to press a dent: a ball, a pyramid, a cone.
export function indenters(m, L) {
  need(m.three.length === 3, 'three: exactly three');
  const out = [];
  m.three.forEach((t, i) => {
    const y = 4 + i * 96;
    out.push(rect(2, y, 296, 88, 'mc-cell', 8));
    const base = y + 62;
    const shape = i === 0 ? path(`M20 ${base - 8}H100V${y + 82}H20Z`, 'mc-gap') : rect(20, base - 8, 80, 28, 'mc-gap', 0);
    out.push(shape);
    if (i === 0) out.push(dot(60, base - 22, 22, 'mc-cell-on'));
    else if (i === 1) out.push(poly([[36, y + 24], [84, y + 24], [60, base + 4]], 'mc-cell-on'), line(60, y + 24, 60, base + 4, 'mc-rule'));
    else out.push(rect(42, y + 14, 36, 22, 'mc-cell-on', 0), poly([[42, y + 36], [78, y + 36], [64, base + 4], [56, base + 4]], 'mc-cell-on'));
    out.push(line(20, base - 8, 100, base - 8, 'mc-line'), arrow(12, base - 8, 0, 1, 'mc-head-m', 9), line(12, y + 14, 12, base - 16, 'mc-axis'));
    out.push(...text(116, y + 22, L(t.name), { anchor: 'start', width: 180, cls: 'mc-b' }));
    out.push(...small(116, y + 44, L(t.tool), { anchor: 'start', width: 176 }), ...small(116, y + 68, L(t.measure), { anchor: 'start', width: 176, cls: 'mc-m' }));
  });
  return [out, 292];
}

// Two round fracture faces after fatigue: a small piece that broke last, or a large one with steps round the rim.
export function fracfaces(m, L) {
  const out = [];
  const [r, cy] = [66, 108];
  [m.left, m.right].forEach((f, i) => {
    const cx = 74 + i * 152;
    out.push(dot(cx, cy, r, 'mc-node'));
    if (!i) {
      // one start at the bottom, rings from there, a small rest at the top
      for (const k of [22, 42, 62, 82]) out.push(path(`M${r1(cx - Math.min(k * 0.95, r - 6))} ${r1(cy + r - k * 0.45)}Q${cx} ${r1(cy + r - k * 1.55)} ${r1(cx + Math.min(k * 0.95, r - 6))} ${r1(cy + r - k * 0.45)}`, 'mc-frame'));
      out.push(path(`M${cx - 38} ${cy - 54}Q${cx} ${cy - 30} ${cx + 38} ${cy - 54}A${r} ${r} 0 0 0 ${cx - 38} ${cy - 54}Z`, 'mc-cell-on'), dot(cx, cy + r, 5, 'mc-dot-on'));
    } else {
      out.push(dot(cx, cy, 40, 'mc-cell-on'));
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * 2 * Math.PI;
        out.push(line(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx + Math.cos(a) * (r - 14), cy + Math.sin(a) * (r - 14), 'mc-spine'));
      }
    }
    out.push(...text(cx, 18, L(f.name), { width: 140, cls: 'mc-b' }), ...small(cx, 198, L(f.note), { width: 140 }));
  });
  out.push(rect(4, 238, 22, 16, 'mc-cell-on', 3), ...small(34, 246, L(m.rest), { anchor: 'start', width: 250 }));
  return [out, 262];
}

// A plate welded upright on another: the weld toe is the sharp change where cracks start.
export function weldtoe(m, L) {
  const out = [rect(2, 190, 296, 40, 'mc-cell', 3), rect(126, 44, 36, 146, 'mc-cell', 3)];
  out.push(path('M126 190L80 190Q108 172 126 138Z', 'mc-cell-on'), path('M162 190L208 190Q180 172 162 138Z', 'mc-cell-on'));
  out.push(path('M80 190L70 198L78 204L66 214', 'mc-spine'), dot(80, 190, 12, 'mc-lost'), dot(208, 190, 6, 'mc-dot-on'));
  for (const y of [203, 217]) out.push(line(10, y, 52, y, 'mc-line'), arrow(4, y, -1, 0, 'mc-head-m', 8), line(248, y, 290, y, 'mc-line'), arrow(296, y, 1, 0, 'mc-head-m', 8));
  out.push(line(80, 182, 48, 120, 'mc-axis'), line(206, 184, 236, 132, 'mc-axis'), line(176, 164, 210, 84, 'mc-axis'));
  out.push(...text(46, 104, L(m.toe), { width: 90, cls: 'mc-b' }), ...text(240, 118, L(m.pull), { width: 100, cls: 'mc-s' }), ...text(228, 70, L(m.weld), { width: 90, cls: 'mc-b' }));
  out.push(...small(70, 248, L(m.crack), { width: 130 }), ...small(230, 248, L(m.plate), { width: 110, cls: 'mc-m' }));
  return [out, 266];
}

// Two different metals that touch in a film of water: a small battery. The less noble one is eaten.
export function twometals(m, L) {
  const out = [path('M10 112Q40 84 90 92Q150 68 210 92Q260 84 290 112Z', 'mc-zone')];
  out.push(rect(10, 112, 140, 76, 'mc-cell-on', 0), rect(150, 112, 140, 76, 'mc-cell', 0), line(150, 112, 150, 188, 'mc-stop'));
  out.push(path('M118 112Q126 128 134 118Q140 134 150 122L150 112Z', 'mc-gap'));
  for (const [x, y] of [[112, 104], [126, 98], [138, 106]]) out.push(dot(x, y, 4, 'mc-dot-on'));
  out.push(line(106, 58, 190, 58, 'mc-arc'), arrow(198, 58, 1, 0, 'mc-head', 11), line(106, 58, 106, 82, 'mc-arc'), line(206, 58, 206, 82, 'mc-arc'));
  out.push(...small(152, 40, L(m.current), { width: 280 }), ...small(260, 100, L(m.water), { width: 68 }));
  out.push(...text(80, 160, L(m.base), { width: 130, cls: 'mc-b mc-on' }), ...text(220, 160, L(m.noble), { width: 130, cls: 'mc-b' }));
  out.push(...small(80, 208, L(m.eaten), { width: 130 }), ...small(220, 208, L(m.kept), { width: 130 }));
  return [out, 236];
}

// Families of material by weight and strength, both on a scale where each step is ten times. Sketched, without numbers.
export function chartblobs(m, L) {
  need(m.groups.length >= 3 && m.groups.length <= 5, 'groups: three to five');
  const out = [line(10, 232, 292, 232, 'mc-axis'), line(10, 232, 10, 28, 'mc-axis')];
  out.push(line(22, 196, 236, 40, 'mc-hop'));
  m.groups.forEach((g, i) => {
    out.push(el('ellipse', { class: i === m.on ? 'mc-cell-on' : 'mc-cell', cx: g.at[0], cy: g.at[1], rx: g.size[0], ry: g.size[1] }));
    out.push(...small(g.at[0], g.at[1], L(g.name), { width: g.size[0] * 2 + 16, cls: i === m.on ? 'mc-b mc-on' : 'mc-b' }));
  });
  out.push(...small(15, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 280, cls: 'mc-m' }), ...small(292, 248, `${L(m.x)} →`, { anchor: 'end', width: 280, cls: 'mc-m' }));
  out.push(line(12, 274, 38, 274, 'mc-hop'), ...small(46, 274, L(m.guide), { anchor: 'start', width: 250 }));
  return [out, 290];
}

// A clock face for a vector group: the high-voltage side at twelve, the low-voltage side at its digit.
export function clockface(m, L) {
  need(Number.isInteger(m.digit) && m.digit > 0 && m.digit < 12, 'digit: a whole hour from 1 to 11');
  const [cx, cy, R] = [150, 140, 92];
  const at = (h, r) => [cx + Math.sin((h * Math.PI) / 6) * r, cy - Math.cos((h * Math.PI) / 6) * r];
  const out = [dot(cx, cy, R, 'mc-node')];
  for (let h = 1; h <= 12; h++) out.push(...small(...at(h, R - 14), String(h), { width: 30, cls: h === 12 || h === m.digit ? 'mc-b' : 'mc-m' }));
  out.push(trace(span(0, m.digit, 24).map((h) => at(h, 30)), 'mc-dash'));
  out.push(line(cx, cy, ...at(0, 62), 'mc-spine'), arrow(...at(0, 72), 0, -1, 'mc-head', 13));
  const [x, y] = at(m.digit, 66);
  out.push(line(cx, cy, ...at(m.digit, 56), 'mc-bone'), arrow(x, y, x - cx, y - cy, 'mc-head', 13), dot(cx, cy, 5, 'mc-dot-on'));
  out.push(...text(150, 20, L(m.high), { width: 280, cls: 'mc-b' }), ...text(150, 254, L(m.low), { width: 280, cls: 'mc-b' }));
  out.push(...small(150, 284, L(m.turn), { width: 290, cls: 'mc-m' }));
  return [out, 302];
}

// Two cables cut through, the layers named from the outside in.
export function cablecut(m, L) {
  need(m.cables.length === 2 && m.cables.every((c) => c.layers.length >= 3 && c.layers.length <= 4), 'cables: two, three or four layers each');
  const out = [];
  const cls = { jacket: 'mc-node', armour: 'mc-lost', lead: 'mc-cell-on', paper: 'mc-zone', plastic: 'mc-zone', screen: 'mc-cell', core: 'mc-stripe' };
  m.cables.forEach((c, i) => {
    const y = 4 + i * 150;
    out.push(...text(150, y + 12, L(c.name), { width: 290, cls: 'mc-b' }));
    const [cx, cy] = [62, y + 82];
    const k = c.layers.length;
    c.layers.forEach((l, j) => {
      const r = 58 - j * (k > 3 ? 12 : 16);
      out.push(dot(cx, cy, r, l.kind === 'core' ? 'mc-node-on' : cls[l.kind]));
      if (l.kind === 'armour') for (const a of span(0, 2 * Math.PI, 20)) out.push(dot(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5), 3, 'mc-dot-on'));
      const ty = y + 44 + j * 27;
      out.push(line(cx + Math.sqrt(Math.max(0, (r - 5) ** 2 - (cy - ty) ** 2)), ty, 136, ty, 'mc-axis'), ...small(142, ty, L(l.name), { anchor: 'start', width: 156 }));
    });
  });
  return [out, 298];
}

// A pulse goes into a cable, bounces at the break and comes back: the time covers the distance twice.
export function echo(m, L) {
  const out = [rect(4, 92, 50, 60, 'mc-cell-on', 6), line(54, 122, 214, 122, 'mc-spine'), line(232, 122, 296, 122, 'mc-bone')];
  out.push(path('M222 100L212 124H224L214 146', 'mc-warn'));
  out.push(line(66, 92, 194, 92, 'mc-arc'), arrow(204, 92, 1, 0, 'mc-head', 11));
  out.push(line(204, 154, 76, 154, 'mc-dash'), arrow(64, 154, -1, 0, 'mc-head-on', 11));
  out.push(...text(135, 74, `1. ${L(m.out)}`, { width: 160, cls: 'mc-b' }), ...text(135, 174, `2. ${L(m.back)}`, { width: 160, cls: 'mc-b' }));
  out.push(...small(30, 70, L(m.tool), { width: 90 }), ...small(250, 70, L(m.fault), { width: 90 }));
  out.push(line(54, 208, 214, 208, 'mc-line'), line(54, 200, 54, 216, 'mc-line'), line(214, 200, 214, 216, 'mc-line'));
  out.push(...small(134, 226, L(m.distance), { width: 200 }), ...small(150, 258, L(m.rule), { width: 290, cls: 'mc-m' }));
  return [out, 278];
}

// A cable with a listener at each end; a small spark nearer the first end is heard there first.
export function twoends(m, L) {
  need(m.at > 0 && m.at < 50, 'at: the spark lies nearer the first end (0 to 50)');
  const x = 30 + (240 * m.at) / 100;
  const out = [rect(4, 96, 32, 46, 'mc-cell-on', 6), rect(264, 96, 32, 46, 'mc-cell', 6), line(36, 118, 264, 118, 'mc-spine')];
  out.push(path(`M${x + 4} 96L${x - 8} 118H${x + 3}L${x - 6} 140L${x + 16} 112H${x + 6}L${x + 13} 96Z`, 'mc-warn'));
  out.push(line(x - 14, 84, 52, 84, 'mc-arc'), arrow(40, 84, -1, 0, 'mc-head', 11), line(x + 18, 84, 248, 84, 'mc-arc'), arrow(260, 84, 1, 0, 'mc-head', 11));
  out.push(...text(20, 120, 'A', { width: 30, cls: 'mc-big mc-on' }), ...text(280, 120, 'B', { width: 30, cls: 'mc-big' }));
  out.push(...small(x, 46, L(m.spark), { width: 160 }));
  out.push(...small(4, 168, L(m.first), { anchor: 'start', width: 140 }), ...small(296, 168, L(m.later), { anchor: 'end', width: 140 }));
  out.push(...small(150, 214, L(m.rule), { width: 290, cls: 'mc-m' }));
  return [out, 236];
}

// A cable in the ground: its heat goes out through the soil, and the soil next to it can dry out.
export function trench(m, L) {
  const out = [line(2, 34, 298, 34, 'mc-stop'), rect(2, 36, 296, 230, 'mc-zone', 0)];
  const [cx, cy] = [128, 162];
  out.push(dot(cx, cy, 58, 'mc-lost'), dot(cx, cy, 24, 'mc-cell-on'), dot(cx, cy, 9, 'mc-stripe'));
  for (const a of [-90, -150, -30, 150, 90, 30]) {
    const [ux, uy] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
    out.push(line(cx + ux * 30, cy + uy * 30, cx + ux * 68, cy + uy * 68, 'mc-arc'), arrow(cx + ux * 78, cy + uy * 78, ux, uy, 'mc-head', 11));
  }
  out.push(dot(250, 204, 18, 'mc-node'), dot(250, 204, 7, 'mc-cell-on'));
  out.push(...small(150, 18, L(m.ground), { width: 280, cls: 'mc-m' }), ...small(2, 54, L(m.dry), { anchor: 'start', width: 90 }));
  out.push(line(52, 72, 82, 122, 'mc-axis'), ...small(248, 64, L(m.heat), { width: 100 }), ...small(248, 160, L(m.neighbour), { width: 96 }));
  out.push(line(cx + 22, cy + 10, 186, 250, 'mc-axis'), ...small(190, 250, L(m.cable), { anchor: 'start', width: 100 }));
  return [out, 268];
}
