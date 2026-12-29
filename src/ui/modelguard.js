// Drawings of the model cards of eng.safety. Data in, plain nodes out, like modelshapes.js; labels are {nl, en}.
// The pencil is modeldraw.js. A drawing shows the shape of an idea, never a distance or a setting to work by.
import { need, el, path, line, poly, rect, arrow, wrap, text } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx, cy, r });
const person = (x, y) => [dot(x, y, 9, 'mc-stone'), path(`M${x - 16} ${y + 44}a16 30 0 0 1 32 0z`, 'mc-stone')];
const wall = (x, y, h = 44) => rect(x - 6, y - h / 2, 12, h, 'mc-head', 3);

// Three factors that are multiplied into one score.
export function factors(m, L) {
  need(m.three.length === 3, 'three factors');
  const out = [];
  m.three.forEach((f, i) => {
    const y = 2 + i * 70;
    out.push(rect(30, y, 240, 50, 'mc-cell'), ...text(150, y + (f.note ? 17 : 25), L(f.name), { width: 230, cls: 'mc-b' }));
    if (f.note) out.push(...text(150, y + 36, L(f.note), { width: 230, cls: 'mc-s', font: 13 }));
    if (i < 2) out.push(...text(150, y + 60, '×', { cls: 'mc-big' }));
  });
  out.push(line(30, 204, 270, 204, 'mc-stop'), rect(60, 216, 180, 44, 'mc-cell-on'), ...text(150, 238, L(m.score), { width: 170, cls: 'mc-b mc-on' }));
  out.push(...text(150, 286, L(m.note), { width: 290, cls: 'mc-b' }));
  return [out, 310];
}

// The knot: two causes on the left, two consequences on the right, the barriers across every line.
export function knot(m, L) {
  const out = [];
  for (const y of [74, 234]) {
    out.push(path(`M50 ${y}L150 154`, 'mc-line'), path(`M150 154L250 ${y}`, 'mc-line'));
    const mid = (y + 154) / 2;
    out.push(wall(84, (y * 66 + 154 * 34) / 100), wall(216, (y * 66 + 154 * 34) / 100));
    need(Number.isFinite(mid), 'a line without an end');
    out.push(rect(2, y - 24, 66, 48, 'mc-gap'), rect(2, y - 24, 66, 48, 'mc-cell'), ...text(35, y, L(m.cause), { width: 66, cls: 'mc-b' }));
    out.push(rect(232, y - 24, 66, 48, 'mc-gap'), rect(232, y - 24, 66, 48, 'mc-cell'), ...text(265, y, L(m.effect), { width: 66, cls: 'mc-b' }));
  }
  out.push(dot(150, 154, 46, 'mc-node-on'), ...text(150, 154, L(m.top), { width: 70, cls: 'mc-b mc-on' }));
  out.push(...text(2, 16, L(m.prevent), { width: 140, anchor: 'start', cls: 'mc-b' }), ...text(298, 16, L(m.recover), { width: 140, anchor: 'end', cls: 'mc-b' }));
  return [out, 260];
}

// One barrier on the line to the top event, what eats it away from below, and the barrier against that.
export function escalation(m, L) {
  const out = [line(62, 66, 224, 66, 'mc-spine'), arrow(234, 66, 1, 0, 'mc-head', 13)];
  out.push(rect(2, 42, 64, 48, 'mc-cell'), ...text(34, 66, L(m.cause), { width: 62, cls: 'mc-b' }));
  out.push(dot(260, 66, 30, 'mc-node-on'), ...text(260, 118, L(m.top), { width: 74, cls: 'mc-b' }));
  out.push(wall(150, 66, 76), ...text(150, 14, L(m.barrier), { width: 200, cls: 'mc-b' }));
  out.push(path('M150 252V118', 'mc-dash'), arrow(150, 108, 0, -1, 'mc-head-on', 12));
  out.push(rect(116, 178, 68, 14, 'mc-head', 3), ...text(194, 185, L(m.guard), { width: 104, anchor: 'start', cls: 'mc-b' }));
  out.push(rect(52, 254, 196, 48, 'mc-warn'), ...text(150, 278, L(m.factor), { width: 186, cls: 'mc-b' }));
  return [out, 304];
}

// Two barriers that each stand alone, and two that hang on one sensor.
export function layers(m, L) {
  const out = [];
  const row = (y, head) => {
    out.push(...text(2, y, L(head), { width: 290, anchor: 'start', cls: 'mc-b' }));
    out.push(line(2, y + 56, 252, y + 56, 'mc-spine'), arrow(262, y + 56, 1, 0, 'mc-head', 13));
    out.push(wall(96, y + 56), wall(178, y + 56), dot(284, y + 56, 13, 'mc-node-on'));
    out.push(...text(96, y + 92, '1', { cls: 'mc-b' }), ...text(178, y + 92, '2', { cls: 'mc-b' }));
  };
  row(14, m.alone);
  row(146, m.shared);
  out.push(path('M96 180L137 262L178 180', 'mc-dash'), rect(82, 264, 110, 36, 'mc-warn'), ...text(137, 282, L(m.sensor), { width: 100, cls: 'mc-b' }));
  out.push(...text(150, 324, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 344];
}

// One machine with every kind of energy that can sit in it around it.
export function sources(m, L) {
  const k = m.list.length;
  need(k === 7, 'seven kinds of energy');
  const at = [[52, 26], [248, 26], [52, 104], [248, 104], [52, 182], [248, 182], [150, 258]];
  const out = [];
  for (const [x, y] of at) out.push(line(150, 140, x, y, 'mc-link'));
  out.push(rect(104, 112, 92, 56, 'mc-cell-on'), ...text(150, 140, L(m.machine), { width: 90, cls: 'mc-b mc-on' }));
  m.list.forEach((s, i) => {
    const [x, y] = at[i];
    out.push(rect(x - 50, y - 22, 100, 44, 'mc-gap'), rect(x - 50, y - 22, 100, 44, 'mc-cell'), ...text(x, y, L(s), { width: 98, cls: 'mc-b' }));
  });
  return [out, 282];
}

// Who goes about what: the whole installation, one job inside it, two kinds of worker, and everybody else outside.
export function fence(m, L) {
  const out = [rect(2, 2, 296, 248, 'mc-frame'), ...text(12, 20, L(m.plant), { width: 270, anchor: 'start', cls: 'mc-b' }), ...text(12, 42, L(m.iv), { width: 276, anchor: 'start' })];
  out.push(rect(14, 62, 272, 176, 'mc-cell'), ...text(24, 82, L(m.job), { width: 250, anchor: 'start', cls: 'mc-b' }), ...text(24, 104, L(m.wv), { width: 254, anchor: 'start' }));
  out.push(...person(84, 140), ...person(216, 140), ...text(84, 208, L(m.vp), { width: 118, cls: 'mc-b' }), ...text(216, 208, L(m.vop), { width: 118, cls: 'mc-b' }));
  out.push(...person(34, 270), ...text(64, 290, L(m.lay), { width: 228, anchor: 'start', cls: 'mc-b' }));
  return [out, 318];
}

// Three ways to keep people out: a fence that needs a tool, a door with a switch, a curtain of light.
export function guards(m, L) {
  need(m.three.length === 3, 'three guards');
  const out = [];
  const machine = (y) => [rect(238, y + 24, 56, 60, 'mc-cell-on', 5), path(`M252 ${y + 54}a14 14 0 1 1 14 14M266 ${y + 68}l-8 -2M266 ${y + 68}l-2 -8`, 'mc-head-bone')];
  m.three.forEach((g, i) => {
    const y = i * 108;
    out.push(...text(2, y + 12, L(g), { width: 290, anchor: 'start', cls: 'mc-b' }), ...machine(y));
    if (i < 2) out.push(rect(150, y + 24, 14, 60, 'mc-frame', 2));
    if (i === 0) out.push(path(`M150 ${y + 36}h14M150 ${y + 48}h14M150 ${y + 60}h14M150 ${y + 72}h14`, 'mc-thin'), dot(157, y + 30, 4, 'mc-head'), dot(157, y + 78, 4, 'mc-head'));
    if (i === 1) out.push(path(`M150 ${y + 24}L112 ${y + 40}V${y + 94}L150 ${y + 84}`, 'mc-frame'), rect(164, y + 42, 14, 22, 'mc-warn', 3), line(178, y + 53, 238, y + 53, 'mc-dash'));
    if (i === 2) {
      out.push(rect(150, y + 22, 10, 66, 'mc-head', 3));
      for (let b = 0; b < 5; b++) out.push(line(160, y + 30 + b * 12, 182, y + 30 + b * 12, 'mc-dash'));
      out.push(rect(182, y + 22, 8, 66, 'mc-head', 3));
    }
    out.push(...person(64, y + 34));
    if (i < 2) out.push(line(2, y + 100, 298, y + 100, 'mc-thin'));
  });
  return [out, 318];
}

// Both hands on the buttons protect their owner; the colleague on the other side can still reach in.
export function twohands(m, L) {
  const out = [rect(112, 40, 76, 40, 'mc-cell-on', 5), rect(130, 80, 40, 34, 'mc-cell-on', 2), rect(112, 176, 76, 24, 'mc-cell', 3), arrow(150, 148, 0, 1, 'mc-head', 14), line(150, 122, 150, 138, 'mc-arc')];
  out.push(...person(40, 86), ...person(260, 86));
  out.push(path('M48 118L76 158M36 118L42 158', 'mc-ladder'), rect(28, 160, 26, 14, 'mc-head', 5), rect(68, 160, 26, 14, 'mc-head', 5), rect(20, 174, 82, 26, 'mc-cell', 3));
  out.push(path('M248 120L168 166', 'mc-ladder'), dot(166, 167, 7, 'mc-warn'));
  out.push(...text(62, 222, L(m.operator), { width: 118, cls: 'mc-b' }), ...text(238, 222, L(m.other), { width: 118, cls: 'mc-b' }));
  out.push(...text(62, 250, L(m.safe), { width: 118 }), ...text(238, 250, L(m.open), { width: 118 }));
  return [out, 278];
}

// The same curtain twice: a longer stopping time asks for more distance, and the old place is then too close.
export function reach(m, L) {
  const out = [];
  const press = (y) => [rect(238, y + 26, 60, 56, 'mc-cell-on', 5)];
  const curtain = (x, y, cls = 'mc-head') => rect(x, y + 22, 9, 64, cls, 3);
  const span = (a, b, y, label) => [line(a, y + 54, b, y + 54, 'mc-stop'), arrow(a, y + 54, -1, 0, 'mc-head-m'), arrow(b, y + 54, 1, 0, 'mc-head-m'), ...text((a + b) / 2, y + 40, label, { width: 60, cls: 'mc-big' })];
  out.push(...text(2, 12, L(m.before), { width: 290, anchor: 'start', cls: 'mc-b' }), ...press(0), curtain(134, 0), ...span(145, 236, 0, 'S'), ...person(70, 30));
  out.push(line(2, 112, 298, 112, 'mc-thin'));
  out.push(...text(2, 132, L(m.after), { width: 290, anchor: 'start', cls: 'mc-b' }), ...press(130), curtain(74, 130), rect(134, 152, 9, 64, 'mc-ext', 3), ...span(85, 236, 130, 'S'), ...person(30, 160));
  out.push(...text(150, 244, L(m.note), { width: 280, cls: 'mc-m' }));
  out.push(rect(4, 268, 292, 40, 'mc-cell'), ...text(150, 288, m.formula, { width: 280, cls: 'mc-big' }));
  return [out, 310];
}

// A door with two switches on two roads to one relay, which compares them. Drawn with the door open: one contact open, the other closed.
export function twochannels(m, L) {
  const out = [rect(2, 76, 50, 128, 'mc-frame'), ...text(27, 222, L(m.door), { width: 60, cls: 'mc-b' })];
  const road = (y, label, closed) => {
    out.push(path(`M52 ${y}H82M142 ${y}H176`, 'mc-arc'), rect(82, y - 17, 60, 34, 'mc-cell'), path(closed ? `M94 ${y + 6}H136` : `M94 ${y + 6}H106L128 ${y - 8}M130 ${y + 6}H136`, 'mc-ladder'));
    out.push(...text(112, y + (y < 140 ? -34 : 34), L(label), { width: 130, cls: 'mc-b' }));
  };
  road(100, m.one);
  road(180, m.two, true);
  out.push(rect(176, 72, 62, 136, 'mc-cell-on'), ...text(207, 140, L(m.relay), { width: 60, cls: 'mc-b mc-on' }));
  out.push(path('M238 140H250', 'mc-arc'), arrow(258, 140, 1, 0, 'mc-head', 10), rect(260, 116, 38, 48, 'mc-cell'), ...text(279, 182, L(m.robot), { width: 42, cls: 'mc-b' }));
  out.push(...text(150, 260, L(m.note), { width: 290, cls: 'mc-b' }));
  return [out, 288];
}

// An incident on top, and what added to it in four layers below.
export function levels(m, L) {
  const out = [line(12, 44, 232, 44, 'mc-axis'), arrow(242, 44, 1, 0, 'mc-head-m')];
  for (const x of [40, 100, 160]) out.push(dot(x, 44, 7, 'mc-dot-on'));
  out.push(dot(270, 44, 24, 'mc-node-on'), ...text(2, 14, L(m.time), { width: 220, anchor: 'start', cls: 'mc-b' }), ...text(298, 86, L(m.event), { width: 110, anchor: 'end', cls: 'mc-b' }));
  out.push(path('M150 116V62', 'mc-dash'), arrow(150, 54, 0, -1, 'mc-head-on', 11));
  m.layers.forEach((l, i) => {
    const y = 118 + i * 48;
    out.push(rect(2 + i * 8, y, 296 - i * 16, 42, i % 2 ? 'mc-cell' : 'mc-node'), ...text(150, y + 21, L(l), { width: 250, cls: 'mc-b' }));
  });
  return [out, 118 + m.layers.length * 48];
}

// The same road seen from above, with the end known, and from inside, with only the next bit in sight.
export function tunnel(m, L) {
  const out = [...text(2, 12, L(m.outside), { width: 290, anchor: 'start', cls: 'mc-b' })];
  out.push(...person(22, 36), path('M60 76H96L124 46H160L192 76H252', 'mc-arc'), dot(266, 76, 14, 'mc-warn'), path('M260 70l12 12M272 70l-12 12', 'mc-ladder'), ...text(266, 40, L(m.end), { width: 66, cls: 'mc-b' }));
  out.push(line(2, 112, 298, 112, 'mc-thin'), ...text(2, 134, L(m.inside), { width: 290, anchor: 'start', cls: 'mc-b' }));
  out.push(path('M20 302V220A130 72 0 0 1 280 220V302', 'mc-frame'), path('M80 302V236A70 46 0 0 1 220 236V302', 'mc-frame'), rect(122, 228, 56, 50, 'mc-cell-on', 26), ...text(150, 254, '?', { cls: 'mc-big mc-on' }));
  out.push(path('M96 302L140 278M204 302L160 278', 'mc-line'), ...person(56, 256));
  out.push(...text(150, 324, L(m.sees), { width: 290, cls: 'mc-m' }));
  return [out, 342];
}

// A bell of how work ends: the thin tail that goes wrong and the broad middle that goes right. A sketch, not data.
export function bell(m, L) {
  const Y = 232;
  const f = (x) => Y - 170 * Math.exp(-(((x - 176) / 56) ** 2) / 2);
  const pts = Array.from({ length: 71 }, (_, i) => [4 + i * 4.1, Math.round(f(4 + i * 4.1) * 10) / 10]);
  const cut = 80;
  const part = (a, cls) => poly([[a[0][0], Y], ...a, [a[a.length - 1][0], Y]], cls);
  const out = [part(pts.filter(([x]) => x <= cut), 'mc-halt'), part(pts.filter(([x]) => x >= cut - 4), 'mc-go'), path(`M${pts.map((p) => p.join(' ')).join('L')}`, 'mc-arc'), line(2, Y, 298, Y, 'mc-axis')];
  out.push(...text(2, 112, L(m.wrong), { width: 100, anchor: 'start', cls: 'mc-b' }), line(30, 136, 56, 224, 'mc-axis'));
  out.push(...text(150, 26, L(m.right), { width: 280, cls: 'mc-b' }));
  out.push(...text(2, 260, 'Safety-I', { width: 90, anchor: 'start', cls: 'mc-big' }), ...text(176, 260, 'Safety-II', { width: 120, cls: 'mc-big' }));
  out.push(...text(150, 298, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 320];
}

// The straight road of the procedure, and the road that is walked, around what was in the way.
export function roadsdone(m, L) {
  const out = [...text(150, 18, L(m.imagined), { width: 290, cls: 'mc-b' })];
  out.push(line(34, 118, 260, 118, 'mc-dash'), dot(24, 118, 11, 'mc-node-on'), dot(274, 118, 11, 'mc-node-on'));
  out.push(path('M24 118C46 190 72 210 96 178S118 74 150 82S178 206 208 200S250 150 274 118', 'mc-arc'));
  const block = (x, y, label, ty) => [rect(x - 13, y - 13, 26, 26, 'mc-warn', 4), ...text(x, y, '!', { cls: 'mc-big' }), ...text(x - 20, ty, label, { width: 104, cls: 'mc-s', font: 13 })];
  out.push(...block(92, 118, L(m.a), 70), ...block(188, 134, L(m.b), 62));
  out.push(...text(150, 232, L(m.done), { width: 290, cls: 'mc-b' }), rect(4, 250, 292, 50, 'mc-warn'), ...text(150, 275, L(m.rule), { width: 280, cls: 'mc-b' }));
  return [out, 302];
}
