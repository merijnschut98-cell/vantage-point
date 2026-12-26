// The drawings of world.earth, topic climate: the tilted axis, rising and sinking air, the height where heat leaves, the
// bath, a cut through a polder, the sea in 2100 and three kinds of statement. The map drawings are in modelearth.js.
// Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 }; // the small type
const has = (m, ...names) => names.forEach((n) => need(m[n], `no label ${n}`));
const rad = (deg) => (deg * Math.PI) / 180;
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });

// The Earth on two sides of the sun. The axis leans the same way both times; the half away from the sun is shaded and
// hatched. The dot is a place at `lat` on the side where it is noon: computed, so the sun stands there at
// 90 - lat + tilt in June and 90 - lat - tilt in December.
export function tilt(m, L) {
  has(m, 'sun', 'axis', 'equator', 'june', 'december', 'summer', 'winter', 'here');
  need(m.tilt > 0 && m.tilt < 45 && m.lat > m.tilt && m.lat < 90 - m.tilt, 'a tilt and a latitude in the temperate zone');
  const [R, cy] = [40, 126];
  const n = [Math.sin(rad(m.tilt)), -Math.cos(rad(m.tilt))];
  const eq = [-n[1], n[0]];
  const out = [dot(150, cy, 17, 'mc-flame'), el('circle', { class: 'mc-stop', cx: 150, cy, r: 17, fill: 'none' })];
  for (const d of [-1, 1]) out.push(line(150 + d * 22, cy, 150 + d * 46, cy, 'mc-run'), arrow(150 + d * 52, cy, d, 0, 'mc-head', 9));
  [[54, 1], [246, -1]].forEach(([cx, sun], i) => {
    out.push(dot(cx, cy, R, 'mc-node'));
    out.push(path(`M${cx} ${cy - R}A${R} ${R} 0 0 ${sun > 0 ? 0 : 1} ${cx} ${cy + R}Z`, 'mc-bank'));
    for (let k = -30; k <= 30; k += 12) {
      const reach = Math.sqrt(R * R - k * k);
      out.push(line(cx - sun * reach, cy + k, cx, cy + k, 'mc-thin'));
    }
    out.push(el('circle', { class: 'mc-frame', cx, cy, r: R }));
    out.push(line(cx - n[0] * R * 1.35, cy - n[1] * R * 1.35, cx + n[0] * R * 1.35, cy + n[1] * R * 1.35, 'mc-stop'));
    out.push(line(cx - eq[0] * R, cy - eq[1] * R, cx + eq[0] * R, cy + eq[1] * R, 'mc-dash'));
    // the noon side: `side` points along the equator towards the sun
    const side = [eq[0] * sun, eq[1] * sun];
    const p = [cx + R * (Math.sin(rad(m.lat)) * n[0] + Math.cos(rad(m.lat)) * side[0]), cy + R * (Math.sin(rad(m.lat)) * n[1] + Math.cos(rad(m.lat)) * side[1])];
    out.push(dot(...p, 5, 'mc-dot-on'));
    out.push(...text(cx, 24, L(i ? m.december : m.june), { width: 100, cls: 'mc-big' }));
    out.push(...text(cx, 206, L(i ? m.winter : m.summer), { width: 96, cls: 'mc-b' }));
    if (!i) out.push(line(p[0] + 4, p[1] - 4, 100, 80, 'mc-axis'), ...text(150, 70, L(m.here), { width: 90, cls: 'mc-b mc-s', ...S }));
  });
  out.push(...text(150, 160, L(m.sun), { width: 60, cls: 'mc-b' }));
  out.push(...text(80, 62, L(m.axis), { width: 30, anchor: 'start', cls: 'mc-b mc-s', ...S }));
  out.push(line(93, 142, 112, 178, 'mc-axis'), ...text(118, 190, L(m.equator), { width: 70, cls: 'mc-b mc-s', ...S }));
  return [out, 222];
}

// A cut from the equator to 60 degrees north, 4 units a degree: air goes up at 0 with cloud and rain, north high up,
// down at 30 under a clear sky, and back over the ground.
export function aircell(m, L) {
  has(m, 'equator', 'thirty', 'up', 'down', 'forest', 'desert');
  const X = (lat) => 34 + lat * 4;
  const [a, b, g] = [X(0), X(30), 262];
  const out = [rect(2, g, X(15) - 2, 14, 'mc-cold', 0), rect(X(15), g, X(45) - X(15), 14, 'mc-warm', 0), rect(X(45), g, 298 - X(45), 14, 'mc-zone', 0), line(2, g, 298, g, 'mc-stop')];
  // trees at the equator, dunes at 30 degrees
  for (const x of [8, 56, 70]) out.push(line(x, g, x, g - 14, 'mc-twig'), dot(x, g - 19, 8, 'mc-go'), dot(x, g - 19, 8, 'mc-frame'));
  out.push(path(`M${b - 40} ${g}q14 -20 30 0q10 -13 24 0q12 -9 22 0`, 'mc-frame'));
  out.push(line(a, 232, a, 80, 'mc-arc'), arrow(a, 68, 0, -1, 'mc-head', 14));
  out.push(path(`M${a} 62Q${a} 40 ${a + 24} 40H${b - 22}`, 'mc-arc'), arrow(b - 8, 41, 1, 0.1, 'mc-head', 14));
  out.push(path(`M${b - 6} 42Q${b} 46 ${b} 64V226`, 'mc-arc'), arrow(b, 240, 0, 1, 'mc-head', 14));
  out.push(line(b - 12, 244, a + 18, 244, 'mc-arc'), arrow(a + 6, 244, -1, 0, 'mc-head', 14));
  out.push(path('M46 108C34 108 34 92 46 90C40 78 56 68 66 76C70 62 94 64 96 78C110 76 114 100 98 108Z', 'mc-cloud'));
  for (const x of [56, 70, 84]) out.push(line(x, 116, x - 5, 134, 'mc-rain'));
  out.push(dot(236, 76, 16, 'mc-flame'), el('circle', { class: 'mc-stop', cx: 236, cy: 76, r: 16, fill: 'none' }));
  for (let k = 0; k < 8; k++) out.push(line(236 + 22 * Math.cos(rad(k * 45)), 76 + 22 * Math.sin(rad(k * 45)), 236 + 30 * Math.cos(rad(k * 45)), 76 + 30 * Math.sin(rad(k * 45)), 'mc-veil'));
  out.push(...text(46, 176, L(m.up), { width: 96, anchor: 'start', cls: 'mc-b' }), ...text(b + 12, 176, L(m.down), { width: 104, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(a, 296, L(m.equator), { width: 70, cls: 'mc-m' }), ...text(b, 296, L(m.thirty), { width: 90, cls: 'mc-m' }));
  out.push(...text(2, 318, L(m.forest), { width: 100, anchor: 'start', cls: 'mc-b' }), ...text(b, 318, L(m.desert), { width: 90, cls: 'mc-b' }));
  out.push(line(X(60), g + 14, X(60), g + 20, 'mc-axis'), ...text(298, 296, '60°', { width: 30, anchor: 'end', cls: 'mc-m' }));
  return [out, 330];
}

// Twice the same column: sun comes in all the way to the ground, heat leaves from the dashed height on. With more CO2
// that height is higher (colder) and the arrow out is thinner. Heights and widths are not to scale.
export function blanket(m, L) {
  has(m, 'before', 'after', 'sun', 'heat', 'escape', 'ground');
  const ground = 300;
  const down = (x, w) => poly([[x - w / 2, 66], [x + w / 2, 66], [x + w / 2, ground - 18], [x + w, ground - 18], [x, ground - 2], [x - w, ground - 18], [x - w / 2, ground - 18]], 'mc-flame');
  const up = (x, from, w) => poly([[x - w / 2, from], [x + w / 2, from], [x + w / 2, 84], [x + w / 2 + 7, 84], [x, 66], [x - w / 2 - 7, 84], [x - w / 2, 84]], 'mc-rich-fill');
  const out = [rect(2, ground, 296, 30, 'mc-bank', 4), line(150, 24, 150, ground - 4, 'mc-thin')];
  [[2, m.before, 160, 16], [154, m.after, 118, 8]].forEach(([x, head, at, w], i) => {
    out.push(rect(x, at, 144, ground - at, 'mc-zone', 0), line(x, at, x + 144, at, 'mc-stop'));
    for (let k = x + 4; k < x + 140; k += 16) out.push(line(k, at, k + 8, at, 'mc-gap'), line(k, at - 1, k + 8, at - 1, 'mc-gap'), line(k, at + 1, k + 8, at + 1, 'mc-gap'));
    out.push(down(x + 34, 14), up(x + 108, at, w));
    out.push(...text(x + 72, 12, L(head), { width: 140, cls: 'mc-b' }));
    out.push(...text(x + 34, 44, L(m.sun), { width: 54, cls: 'mc-s', ...S }), ...text(x + 108, 44, L(m.heat), { width: 58, cls: 'mc-s', ...S }));
    if (!i) out.push(...text(x + 72, at + 46, L(m.escape), { width: 64, cls: 'mc-b mc-s', ...S }), arrow(x + 72, at + 4, 0, -1, 'mc-head-m', 9), line(x + 72, at + 12, x + 72, at + 18, 'mc-axis'), ...text(x + 2, at - 12, m.height, { width: 40, anchor: 'start', cls: 'mc-m' }));
  });
  out.push(...text(150, ground + 15, L(m.ground), { width: 100, cls: 'mc-b' }));
  return [out, ground + 32];
}

// A bath from the side: the drain stream is half as thick as the stream from the tap (about half of the CO2 is taken up).
export function bath(m, L) {
  has(m, 'emissions', 'air', 'sinks', 'rises');
  need(m.tap > 0 && m.drain > 0 && m.drain < m.tap, 'the drain runs less than the tap');
  const t = 20;
  const d = (t * m.drain) / m.tap;
  const out = [rect(42, 154, 172, 98, 'mc-cold', 0)];
  out.push(path('M40 110V236Q40 254 58 254H196Q216 254 216 236V110', 'mc-frame'), line(32, 110, 48, 110, 'mc-stop'), line(208, 110, 224, 110, 'mc-stop'));
  out.push(path('M42 154q11 -8 22 0t22 0t22 0t22 0t22 0t22 0t22 0t18 0', 'mc-wave'));
  // the tap, its stream (width t) and the drain stream (width d)
  out.push(path('M2 40H72Q90 40 90 58V66H62V62H2Z', 'mc-node-on'), rect(16, 26, 26, 8, 'mc-node-on', 2), rect(26, 34, 6, 8, 'mc-node-on', 0));
  out.push(rect(76 - t / 2, 66, t, 86, 'mc-bin', 0));
  out.push(rect(182 - d / 2, 254, d, 44, 'mc-bin', 0), arrow(182, 314, 0, 1, 'mc-head', 16));
  out.push(line(240, 196, 240, 130, 'mc-arc'), arrow(240, 116, 0, -1, 'mc-head', 15), line(218, 154, 262, 154, 'mc-lost'));
  out.push(...text(110, 40, L(m.emissions), { width: 150, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(128, 204, L(m.air), { width: 130, cls: 'mc-b' }));
  out.push(...text(262, 184, L(m.rises), { width: 56, cls: 'mc-b' }));
  out.push(...text(150, 340, L(m.sinks), { width: 200, cls: 'mc-b' }));
  return [out, 354];
}

// A cut through a polder from the sea to the river. NAP is one dashed line over the whole width; the sea stands on it,
// the river a little above it, the land in the polder well below it. Heights are drawn much larger than they are.
export function polder(m, L) {
  has(m, 'sea', 'dune', 'polder', 'peat', 'pump', 'dike', 'river', 'nap');
  const nap = 150;
  const [land, deep] = [192, 244];
  const out = [rect(2, deep, 296, 40, 'mc-warm', 0)];
  out.push(rect(2, nap, 70, deep - nap, 'mc-cold', 0));
  out.push(poly([[52, deep], [84, 112], [98, 100], [112, 116], [134, land], [134, deep]], 'mc-flame'));
  out.push(rect(134, land, 68, deep - land, 'mc-bank', 0));
  for (const y of [land + 14, land + 30, land + 44]) for (let x = 140; x < 196; x += 16) out.push(line(x, y, x + 8, y, 'mc-twig'));
  // the ditch in the polder, with its water
  out.push(rect(156, land, 18, 14, 'mc-cold', 0), path(`M156 ${land}V${land + 14}H174V${land}`, 'mc-frame'));
  out.push(poly([[196, deep], [200, land], [218, 118], [230, 118], [248, 196], [248, deep]], 'mc-cell-on'));
  out.push(rect(246, 136, 52, deep - 136, 'mc-cold', 0), line(246, 136, 298, 136, 'mc-run'), line(2, nap, 72, nap, 'mc-run'));
  out.push(line(134, land, 156, land, 'mc-stop'), line(174, land, 200, land, 'mc-stop'));
  out.push(line(2, nap, 298, nap, 'mc-dash'));
  // water that seeps from the sea under the dune into the ditch
  out.push(path('M40 232C60 270 140 272 164 214', 'mc-lost'), arrow(165, 208, 0.25, -1, 'mc-head-m', 10));
  // the pumping station lifts it from the ditch over the dike into the river
  out.push(rect(188, 166, 22, 26, 'mc-ext-solid', 2), line(174, 196, 190, 184, 'mc-arc'));
  out.push(path('M200 166C200 92 254 92 260 122', 'mc-arc'), arrow(262, 134, 0.2, 1, 'mc-head', 12));
  const t = (x, y, k, o = {}) => out.push(...text(x, y, L(m[k]), { cls: 'mc-b', width: 90, ...o }));
  t(2, 128, 'nap', { anchor: 'start', width: 40 });
  t(26, 176, 'sea', { width: 50 });
  t(94, 84, 'dune', { width: 60 });
  t(140, 172, 'polder', { width: 60 });
  t(166, 260, 'peat', { width: 60 });
  t(172, 74, 'pump', { width: 80 });
  t(246, 60, 'dike', { width: 50 });
  t(274, 172, 'river', { width: 48 });
  out.push(line(178, 84, 196, 164, 'mc-axis'), line(244, 70, 226, 116, 'mc-axis'));
  return [out, 286];
}

// How much higher the sea may stand in 2100: two ranges and a dashed line to the extreme, all on one ruler (0 to 250 cm).
export function searise(m, L) {
  has(m, 'unit', 'title', 'low', 'high', 'to', 'chance');
  const [top, max] = [56, 250];
  const base = 296;
  const Y = (cm) => base - ((base - top) * cm) / max;
  need(m.bars.length === 2 && m.bars.every((r) => r[0] < r[1] && r[1] < max), 'two ranges inside the ruler');
  const out = [...text(150, 12, L(m.title), { width: 290, cls: 'mc-b' }), ...text(2, 34, L(m.unit), { width: 120, anchor: 'start', cls: 'mc-m' })];
  out.push(line(46, top - 6, 46, base, 'mc-axis'), line(46, base, 292, base, 'mc-axis'));
  for (let cm = 0; cm <= max; cm += 50) out.push(line(40, Y(cm), 46, Y(cm), 'mc-axis'), line(46, Y(cm), 292, Y(cm), 'mc-thin'), ...text(36, Y(cm), String(cm), { width: 34, anchor: 'end', cls: 'mc-m mc-s', ...S }));
  [['low', 100, 'mc-ext-solid'], ['high', 194, 'mc-cell-on']].forEach(([k, x, cls], i) => {
    const [lo, hi] = m.bars[i];
    out.push(rect(x - 28, Y(hi), 56, Y(lo) - Y(hi), cls, 3));
    out.push(...text(x, Y(hi) - 10, `${lo} ${L(m.to)} ${hi}`, { width: 90, cls: 'mc-b' }));
    out.push(...text(x, base + 20, L(m[k]), { width: 76, cls: 'mc-b' }));
  });
  const x = 194;
  out.push(line(x, Y(m.bars[1][1]) - 22, x, Y(max) + 8, 'mc-dash'), dot(x, Y(max), 6, 'mc-ghost'));
  out.push(...text(x + 14, Y(max - 30), L(m.chance), { width: 80, anchor: 'start', cls: 'mc-s', ...S }));
  return [out, 348];
}

// Three kinds of statement, each with a sign, the verb and the question you ask. No order and no arrows.
export function sorts(m, L) {
  need(m.three.length === 3 && m.three.every((s) => ['measured', 'expected', 'chosen'].includes(s.sign)), 'three kinds, each with a sign');
  const h = 100;
  const out = [];
  m.three.forEach((s, i) => {
    const y = 2 + i * (h + 8);
    out.push(rect(2, y, 296, h, 'mc-cell'));
    if (s.sign === 'measured') out.push(line(50, y + 28, 50, y + 72, 'mc-run'), line(42, y + 28, 58, y + 28, 'mc-run'), line(42, y + 72, 58, y + 72, 'mc-run'), dot(50, y + 50, 8, 'mc-dot-on'));
    if (s.sign === 'expected') out.push(poly([[18, y + 50], [84, y + 18], [84, y + 82]], 'mc-band'), line(18, y + 50, 84, y + 50, 'mc-dash'), dot(18, y + 50, 5, 'mc-dot-on'));
    if (s.sign === 'chosen') out.push(path(`M18 ${y + 50}H44L70 ${y + 26}`, 'mc-arc'), path(`M44 ${y + 50}L70 ${y + 74}`, 'mc-lost'), arrow(80, y + 17, 1, -0.9, 'mc-head', 13), dot(76, y + 80, 6, 'mc-ghost'), dot(18, y + 50, 5, 'mc-dot-on'));
    out.push(...text(104, y + 28, L(s.head), { width: 190, anchor: 'start', cls: 'mc-big' }));
    out.push(...text(104, y + 60, L(s.how), { width: 190, anchor: 'start', cls: 'mc-b' }));
    out.push(...text(104, y + 82, L(s.ask), { width: 190, anchor: 'start' }));
  });
  return [out, 3 * h + 20];
}
