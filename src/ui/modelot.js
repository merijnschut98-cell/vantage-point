// The drawings of eng.ot (plant automation, IT and OT): the ISA-95 pyramid, the Purdue network layers, the equipment
// hierarchy, where a task runs, orders down and confirmations up, the deadband, the OPC UA tree, publish and subscribe,
// point-to-point against a hub, management of change and the three IT/OT models. Same pencil and rules as
// modelshapes.js: data in, plain nodes out, colours through the mc- classes. What follows from numbers is worked out,
// false data is refused.
import { need, r1, el, path, line, rect, arrow, text } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const bold = (x, y, label, o = {}) => text(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const trapezium = (cx, y, top, bottom, h, cls) => el('polygon', { class: cls, points: [[cx - top / 2, y], [cx + top / 2, y], [cx + bottom / 2, y + h], [cx - bottom / 2, y + h]].map((p) => p.map(r1).join(',')).join(' ') });
const cross = (x, y, s = 8) => path(`M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}`, 'mc-arc');

// Five levels, the widest at the bottom, numbered from the number of levels; the timescale beside them.
export function pyramid(m, L) {
  need(m.levels.length === 5, 'levels: five, from level 4 down to level 0');
  need(m.times.length === 3, 'times: level 4, level 3 and levels 1 and 2 together');
  const [y0, h, cx] = [24, 56, 98];
  const wide = (i) => 68 + i * 25;
  const out = [...bold(248, 10, L(m.scale), { width: 100, cls: 'mc-m' })];
  m.levels.forEach((name, i) => {
    const y = y0 + i * h;
    out.push(trapezium(cx, y, wide(i), wide(i + 1) - 3, h - 3, 'mc-node'));
    out.push(...bold(cx, y + 17, String(m.levels.length - 1 - i), { cls: 'mc-m' }));
    out.push(...bold(cx, y + 36, L(name), { width: wide(i) + 30 }));
  });
  out.push(...text(248, y0 + h / 2, L(m.times[0]), { width: 96 }), ...text(248, y0 + h * 1.5, L(m.times[1]), { width: 96 }));
  out.push(path(`M194 ${y0 + 2 * h + 6}h6V${y0 + 4 * h - 8}h-6`, 'mc-link'), ...text(252, y0 + 3 * h, L(m.times[2]), { width: 92 }));
  return [out, y0 + 5 * h];
}

// The network as layers: two office layers, the DMZ, the plant layers. Both sides reach the DMZ, never each other.
export function netlayers(m, L) {
  need(m.office.length === 2 && m.plant.length === 4, 'two office layers and four plant layers');
  need(m.office[1].level > m.dmz.level && m.dmz.level > m.plant[0], 'dmz: between office and plant');
  const out = [];
  const row = (y, h, level, name, cls, on = '') => {
    out.push(rect(2, y, 214, h, cls), ...bold(24, y + h / 2, String(level), { cls: on }));
    if (name) out.push(...bold(128, y + h / 2, name, { width: 170, cls: on }));
  };
  m.office.forEach((o, i) => row(4 + i * 46, 42, o.level, L(o.name), 'mc-cell'));
  row(116, 48, m.dmz.level, L(m.dmz.name), 'mc-cell-on', 'mc-on');
  out.push(rect(2, 184, 214, 118, 'mc-cell'));
  m.plant.forEach((level, i) => { out.push(...bold(24, 199 + i * 29, String(level))); if (i) out.push(line(8, 184.5 + i * 29, 42, 184.5 + i * 29, 'mc-thin')); });
  out.push(...bold(128, 243, L(m.plantName), { width: 160 }));
  out.push(line(109, 92, 109, 105, 'mc-arc'), arrow(109, 115, 0, 1, 'mc-head', 11), line(109, 184, 109, 175, 'mc-arc'), arrow(109, 165, 0, -1, 'mc-head', 11));
  out.push(path('M216 71H238V198H216', 'mc-lost'), rect(228, 130, 20, 20, 'mc-gap', 0), cross(238, 140), ...small(275, 140, L(m.no), { width: 50 }));
  return [out, 304];
}

// Boxes in boxes, the largest outside: each with its level and, at the right, an example name.
export function nested(m, L) {
  need(m.levels.length === 5, 'levels: five, from enterprise to work unit');
  const [h, inset] = [46, 9];
  const total = 5 * h + 4 * 8 + 14;
  const out = [];
  m.levels.forEach((l, i) => {
    const [x, y] = [2 + i * inset, 2 + i * h];
    const w = 296 - 2 * i * inset;
    const last = i === m.levels.length - 1;
    out.push(rect(x, y, w, total - i * h - i * 8, last ? 'mc-cell-on' : i % 2 ? 'mc-gap' : 'mc-cell', 8));
    out.push(...bold(x + 9, y + 22, L(l.name), { width: 130, anchor: 'start', cls: last ? 'mc-on' : '' }));
    out.push(...text(x + w - 9, y + 22, L(l.example), { width: 110, anchor: 'end', cls: last ? 'mc-on' : 'mc-m' }));
  });
  return [out, total + 4];
}

// Three places, far to near; the internet line between the cloud and the plant is broken.
export function tasksite(m, L) {
  need(m.places.length === 3, 'places: cloud, edge and controller');
  const out = [];
  const ys = [4, 134, 236];
  m.places.forEach((p, i) => {
    const y = ys[i];
    out.push(rect(14, y, 272, 82, i ? 'mc-cell' : 'mc-ext'));
    out.push(...bold(150, y + 18, L(p.name), { width: 260, cls: 'mc-big' }));
    out.push(...small(150, y + 42, L(p.where), { width: 260, cls: 'mc-m' }), ...text(150, y + 64, L(p.job), { width: 260 }));
  });
  out.push(line(150, 86, 150, 99, 'mc-dash'), cross(150, 109), line(150, 119, 150, 134, 'mc-dash'));
  out.push(...bold(168, 109, L(m.cut), { width: 120, anchor: 'start' }));
  out.push(line(150, 216, 150, 236, 'mc-arc'));
  return [out, 320];
}

// Three systems; orders go down on the left, confirmations up on the right.
export function twoway(m, L) {
  need(m.systems.length === 3 && m.down.length === 2 && m.up.length === 2, 'three systems, two messages each way');
  const out = [];
  m.systems.forEach((s, i) => out.push(rect(2, 4 + i * 128, 296, 40, 'mc-node-on', 8), ...bold(150, 24 + i * 128, L(s), { width: 280, cls: 'mc-on' })));
  for (let i = 0; i < 2; i++) {
    const y = 44 + i * 128;
    out.push(line(22, y + 6, 22, y + 72, 'mc-arc'), arrow(22, y + 84, 0, 1, 'mc-head', 12));
    out.push(line(278, y + 84, 278, y + 18, 'mc-arc'), arrow(278, y + 6, 0, -1, 'mc-head', 12));
    out.push(...text(34, y + 44, L(m.down[i]), { width: 112, anchor: 'start' }));
    out.push(...text(266, y + 44, L(m.up[1 - i]), { width: 112, anchor: 'end' }));
  }
  out.push(...small(34, 62, L(m.downName), { width: 110, anchor: 'start', cls: 'mc-m' }), ...small(266, 62, L(m.upName), { width: 110, anchor: 'end', cls: 'mc-m' }));
  return [out, 304];
}

// Which readings are kept: one that differs more than the band from the last kept one. In hundredths, so 0.5 is 0.5.
export function kept(readings, band) {
  let last = null;
  return readings.map((v) => {
    const keep = last === null || Math.round(Math.abs(v - last) * 100) > Math.round(band * 100);
    if (keep) last = v;
    return keep;
  });
}

// Readings over time with the band around the last kept one, on one scale.
export function deadband(m, L) {
  need(m.readings.length >= 8 && m.readings.length <= 16, 'readings: 8 to 16');
  need(m.band > 0, 'band: above zero');
  const keep = kept(m.readings, m.band);
  const n = keep.filter(Boolean).length;
  need(n > 1 && n < m.readings.length, 'readings: some kept and some not');
  const num = (v) => String(v).replace('.', L({ nl: ',', en: '.' }));
  const [lo, hi] = [Math.min(...m.readings) - m.band - 0.1, Math.max(...m.readings) + m.band + 0.1];
  const X = (i) => 54 + (i * 236) / (m.readings.length - 1);
  const Y = (v) => 226 - ((v - lo) / (hi - lo)) * 200;
  const out = [...bold(2, 11, `${L(m.value)} (${m.unit}) ↑`, { width: 260, anchor: 'start', cls: 'mc-m' })];
  let from = 0;
  keep.forEach((k, i) => {
    if (i && !k && i < keep.length - 1) return;
    const to = i;
    const v = m.readings[from];
    out.push(rect(X(from), Y(v + m.band), X(to) - X(from), Y(v - m.band) - Y(v + m.band), 'mc-zone', 0));
    out.push(line(X(from), Y(v + m.band), X(to), Y(v + m.band), 'mc-lost'), line(X(from), Y(v - m.band), X(to), Y(v - m.band), 'mc-lost'));
    from = i;
  });
  out.push(line(44, 232, 298, 232, 'mc-axis'), line(44, 232, 44, 24, 'mc-axis'));
  for (const v of [m.readings[0], Math.max(...m.readings)]) out.push(line(40, Y(v), 44, Y(v), 'mc-axis'), ...small(38, Y(v), num(v), { width: 38, anchor: 'end', cls: 'mc-m' }));
  m.readings.forEach((v, i) => out.push(dot(X(i), Y(v), keep[i] ? 6 : 4, keep[i] ? 'mc-dot-on' : 'mc-gap mc-line')));
  out.push(...small(298, 246, `${L(m.time)} →`, { width: 120, anchor: 'end', cls: 'mc-m' }));
  out.push(dot(12, 270, 6, 'mc-dot-on'), ...text(26, 270, `${L(m.stored)}: ${n} / ${m.readings.length}`, { width: 260, anchor: 'start' }));
  out.push(dot(12, 292, 4, 'mc-gap mc-line'), ...text(26, 292, `${L(m.skipped)}: ${m.readings.length - n}`, { width: 260, anchor: 'start' }));
  out.push(rect(4, 306, 16, 14, 'mc-zone mc-lost', 0), ...text(26, 314, `${L(m.name)} ± ${num(m.band)} ${m.unit}`, { width: 270, anchor: 'start' }));
  return [out, 326];
}

// A tree of objects with their values, and below it the same value as a bare line in a list.
export function nodetree(m, L) {
  need(m.objects.length === 2 && m.objects.every((o) => o.values.length >= 1) && m.objects.reduce((k, o) => k + o.values.length, 0) === 3, 'two objects with three values together');
  const out = [rect(2, 2, 110, 32, 'mc-node-on', 6), ...bold(57, 18, L(m.root), { width: 104, cls: 'mc-on' })];
  let y = 46;
  let trunk = 34;
  for (const o of m.objects) {
    out.push(path(`M14 ${trunk}V${y + 15}H30`, 'mc-link'), rect(30, y, 150, 30, 'mc-cell', 6), ...bold(38, y + 15, L(o.name), { width: 140, anchor: 'start' }));
    trunk = y + 15;
    let from = y + 30;
    y += 36;
    for (const v of o.values) {
      out.push(path(`M44 ${from}V${y + 18}H56`, 'mc-link'), rect(56, y, 242, 36, 'mc-cell', 4));
      out.push(...text(64, y + 18, L(v.name), { width: 160, anchor: 'start' }), ...bold(292, y + 18, v.value, { width: 70, anchor: 'end' }));
      from = y + 18;
      y += 42;
    }
    y += 4;
  }
  out.push(line(2, y + 4, 298, y + 4, 'mc-thin'), ...bold(2, y + 22, L(m.bare), { width: 280, anchor: 'start', cls: 'mc-m' }));
  out.push(rect(2, y + 34, 296, 30, 'mc-ext', 4), ...text(150, y + 49, `${L(m.register)} = ${m.number}`, { width: 280 }));
  return [out, y + 68];
}

// One sender, the broker, three readers: two asked for this topic and get the message, one did not.
export function pubsub(m, L) {
  need(m.readers.length === 3 && m.readers.filter((r) => r.asked).length === 2, 'three readers, two of them subscribed');
  const out = [...small(42, 14, L(m.sends), { width: 84, cls: 'mc-m' }), ...small(256, 14, L(m.reads), { width: 84, cls: 'mc-m' })];
  out.push(rect(2, 108, 80, 52, 'mc-cell'), ...bold(42, 134, L(m.sender), { width: 76 }));
  out.push(dot(148, 134, 40, 'mc-node-on'), ...bold(148, 134, L(m.broker), { width: 76, cls: 'mc-on' }));
  out.push(line(84, 134, 96, 134, 'mc-arc'), arrow(106, 134, 1, 0, 'mc-head', 11));
  m.readers.forEach((r, i) => {
    const y = 52 + i * 82;
    out.push(rect(214, y - 26, 84, 52, r.asked ? 'mc-cell' : 'mc-ext'), ...bold(256, y, L(r.name), { width: 82 }));
    const [dx, dy] = [212 - 184, y - 134];
    const d = Math.hypot(dx, dy);
    const [ax, ay] = [148 + (40 * (212 - 148)) / Math.hypot(64, dy), 134 + (40 * dy) / Math.hypot(64, dy)];
    if (r.asked) out.push(line(ax, ay, 212 - (9 * dx) / d, y - (9 * dy) / d, 'mc-arc'), arrow(212, y, dx, dy, 'mc-head', 11));
  });
  out.push(...small(256, 262, L(m.none), { width: 88, cls: 'mc-m' }));
  out.push(...small(2, 284, L(m.address), { width: 100, anchor: 'start', cls: 'mc-m' }));
  out.push(rect(2, 296, 296, 32, 'mc-cell', 4), ...bold(150, 312, L(m.topic), { width: 290 }));
  return [out, 330];
}

// The same systems twice: every pair linked, and all linked to one hub. The numbers follow from the number of systems.
export function spaghetti(m, L) {
  need(m.systems >= 4 && m.systems <= 8, 'systems: 4 to 8');
  const k = m.systems;
  const pairs = (k * (k - 1)) / 2;
  const ring = (cy) => Array.from({ length: k }, (_, i) => [150 + 62 * Math.cos((i / k) * 2 * Math.PI), cy + 62 * Math.sin((i / k) * 2 * Math.PI)]);
  const [a, b] = [ring(96), ring(254)];
  const out = [...bold(2, 14, L(m.pair), { width: 140, anchor: 'start' }), ...bold(2, 172, L(m.star), { width: 90, anchor: 'start' })];
  a.forEach((p, i) => a.slice(i + 1).forEach((q) => out.push(line(...p, ...q, 'mc-line'))));
  for (const p of b) out.push(line(150, 254, ...p, 'mc-line'));
  for (const p of [...a, ...b]) out.push(dot(...p, 9, 'mc-gap mc-line'));
  out.push(dot(150, 254, 24, 'mc-node-on'), ...bold(150, 254, L(m.hub), { width: 46, cls: 'mc-on' }));
  out.push(...text(298, 96, String(pairs), { anchor: 'end', cls: 'mc-big' }), ...small(298, 120, L(m.links), { width: 80, anchor: 'end' }));
  out.push(...text(298, 254, String(k), { anchor: 'end', cls: 'mc-big' }), ...small(298, 278, L(m.links), { width: 80, anchor: 'end' }));
  return [out, 328];
}

// Four steps of a change, and the approved version they end in.
export function moc(m, L) {
  need(m.steps.length === 4, 'four steps');
  const out = [];
  m.steps.forEach((s, i) => {
    const y = 2 + i * 68;
    out.push(rect(2, y, 296, 52, 'mc-cell'), ...bold(150, y + 26, L(s), { width: 290 }));
    out.push(arrow(150, y + 67, 0, 1, 'mc-head', 13));
  });
  const y = 2 + 4 * 68;
  out.push(rect(2, y, 296, 56, 'mc-node-on'), ...bold(150, y + 18, L(m.base), { width: 290, cls: 'mc-on' }), ...small(150, y + 40, L(m.note), { width: 290, cls: 'mc-on' }));
  return [out, y + 58];
}

// Three ways to organise: OT inside IT, OT inside engineering with IT's standards, and one team from both. OT is filled in all three.
export function itot(m, L) {
  need(m.names.length === 3, 'names: three models');
  const out = [];
  const head = (i) => out.push(...bold(2, 12 + i * 112, `${i + 1}. ${L(m.names[i])}`, { width: 296, anchor: 'start' }));
  const box = (x, y, w, h, label, cls = 'mc-cell', on = '') => out.push(rect(x, y, w, h, cls), ...bold(x + w / 2, y + h / 2, label, { width: w - 4, cls: on }));
  head(0);
  out.push(rect(2, 24, 296, 74, 'mc-cell'), ...bold(40, 61, L(m.it)));
  box(160, 36, 126, 50, L(m.ot), 'mc-node-on', 'mc-on');
  head(1);
  box(2, 136, 62, 74, L(m.it));
  out.push(rect(152, 136, 146, 74, 'mc-cell'), ...bold(225, 151, L(m.engineering), { width: 140 }));
  box(175, 166, 100, 36, L(m.ot), 'mc-node-on', 'mc-on');
  out.push(line(66, 180, 138, 180, 'mc-dash'), arrow(150, 180, 1, 0, 'mc-head-on', 11), ...small(108, 162, L(m.standards), { width: 84 }));
  head(2);
  box(2, 248, 62, 74, L(m.it));
  box(236, 248, 62, 74, L(m.plants));
  box(92, 254, 116, 62, L(m.team), 'mc-node-on', 'mc-on');
  out.push(line(66, 285, 80, 285, 'mc-arc'), arrow(90, 285, 1, 0, 'mc-head', 11), line(234, 285, 220, 285, 'mc-arc'), arrow(210, 285, -1, 0, 'mc-head', 11));
  return [out, 324];
}
