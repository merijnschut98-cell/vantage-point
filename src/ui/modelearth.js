// The drawings of world.earth, topic map: two world maps at true area, five sea passages, a closed passage to a price, one
// clock in a wide country, the latitudes and four questions about a map. The climate drawings are in modelclimate.js.
// Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes; what is drawn to
// scale is worked out here from the data.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 }; // the small type
const has = (m, ...names) => names.forEach((n) => need(m[n], `no label ${n}`));
const dec = (x, L) => String(Math.round(x * 10) / 10).replace('.', L({ nl: ',', en: '.' }));
const rad = (deg) => (deg * Math.PI) / 180;

// Greenland and Africa as squares with their names, no coastlines from memory. Right: true area, Africa : Greenland =
// area : 1, so the side is 1 / sqrt(area). Left: Mercator blows an area up by 1 / cos(latitude)^2; at the middle of
// Greenland (`middle`, 72 degrees) that is 10.5, so Greenland is sqrt(10.5 / 14) = 0.87 of Africa's side. Africa lies
// round the equator, where it is about 1. Below: one patch of the globe as Mercator draws it at each latitude, side
// 1 / cos(latitude).
export function mercator(m, L) {
  has(m, 'greenland', 'africa', 'patch');
  need(m.ratio > 1 && m.middle > 0 && m.middle < 90, 'ratio above 1 and a latitude');
  const big = 100;
  const blown = big * Math.sqrt(1 / Math.cos(rad(m.middle)) ** 2 / m.ratio);
  const small = big / Math.sqrt(m.ratio);
  const out = [];
  [[2, m.left, blown], [154, m.right, small]].forEach(([x, head, side]) => {
    const cx = x + 72;
    out.push(...text(cx, 10, head.name, { width: 144, cls: 'mc-b' }), ...text(cx, 28, head.year, { width: 100, cls: 'mc-m mc-s', ...S }));
    out.push(rect(cx - side / 2, 128 - side, side, side, 'mc-cell-on', 4), rect(cx - big / 2, 136, big, big, 'mc-cell', 4));
    out.push(...text(cx, 186, L(m.africa), { width: big, cls: 'mc-b' }));
    if (side > 60) out.push(...text(cx, 128 - side / 2, L(m.greenland), { width: side, cls: 'mc-b mc-on' }));
    else out.push(...text(cx, 128 - side - 14, L(m.greenland), { width: 140, cls: 'mc-b' }));
  });
  out.push(line(150, 2, 150, 236, 'mc-thin'), line(2, 246, 298, 246, 'mc-thin'));
  out.push(...text(150, 262, L(m.patch), { width: 296, cls: 'mc-s', ...S }));
  const sides = m.latitudes.map((d) => 14 / Math.cos(rad(d)));
  const gap = (296 - 5 * 46) / 4;
  sides.forEach((s, i) => {
    const cx = 2 + 23 + i * (46 + gap);
    out.push(rect(cx - s / 2, 322 - s, s, s, 'mc-head', 2));
    const f = 1 / Math.cos(rad(m.latitudes[i])) ** 2;
    out.push(...text(cx, 334, `${m.latitudes[i]}°`, { width: 46, cls: 'mc-s', ...S }), ...text(cx, 352, `${f > 9 ? Math.round(f) : dec(f, L)}×`, { width: 46, cls: 'mc-b mc-s', ...S }));
  });
  return [out, 362];
}

// Five passages from west to east, one bar each on one scale: the oil that went through, in million barrels a day.
// A filled bar has no way round by sea, an open one has; the words say it too.
export function passages(m, L) {
  has(m, 'none', 'round', 'unit');
  need(m.list.length === 5 && m.list.every((p) => p.oil > 0 && typeof p.blocked === 'boolean'), 'five passages with oil and blocked');
  const k = 250 / Math.max(...m.list.map((p) => p.oil));
  const out = [];
  m.list.forEach((p, i) => {
    const y = 4 + i * 54;
    out.push(...text(2, y + 14, L(p.name), { width: 200, anchor: 'start', cls: 'mc-b', from: 'top' }));
    if (p.blocked) out.push(...text(298, y + 14, L(m.none), { width: 190, anchor: 'end', cls: 'mc-m mc-s', from: 'top', ...S }));
    out.push(rect(2, y + 22, p.oil * k, 20, p.blocked ? 'mc-cell-on' : 'mc-ext-solid', 3));
    out.push(...text(2 + p.oil * k + 8, y + 32, p.oil.toFixed(1).replace('.', L({ nl: ',', en: '.' })), { width: 40, anchor: 'start', cls: 'mc-b' }));
  });
  out.push(line(2, 282, 298, 282, 'mc-thin'));
  [[m.none, 'mc-cell-on', 298], [m.round, 'mc-ext-solid', 318]].forEach(([l, cls, y]) => {
    out.push(rect(2, y - 8, 22, 16, cls, 3), ...text(32, y, L(l), { width: 266, anchor: 'start', cls: 'mc-s', ...S }));
  });
  out.push(...text(2, 346, L(m.unit), { width: 296, anchor: 'start', cls: 'mc-m mc-s', from: 'top', ...S }));
  return [out, 366];
}

// A closed passage: one question, and what follows from each answer. yes and no: three short steps each.
export function detour(m, L) {
  has(m, 'ask', 'knobs');
  need(m.yes.steps.length === 3 && m.no.steps.length === 3, 'three steps on each side');
  const out = [rect(50, 2, 200, 36, 'mc-cell-on', 18), ...text(150, 20, L(m.ask), { width: 190, cls: 'mc-b mc-on' })];
  [[2, m.yes, 'mc-cell'], [154, m.no, 'mc-ext']].forEach(([x, side, cls]) => {
    const cx = x + 72;
    const from = 150 + (cx - 150) * 0.5;
    out.push(line(from, 40, cx, 57, 'mc-line'), arrow(cx, 57, cx - from, 17, 'mc-head', 10));
    out.push(...text(cx, 73, L(side.head), { width: 60, cls: 'mc-big' }));
    side.steps.forEach((s, i) => {
      const y = 88 + i * 66;
      out.push(rect(x, y, 144, 48, cls), ...text(cx, y + 24, L(s), { width: 138, cls: 'mc-b mc-s', ...S }));
      if (i) out.push(line(cx, y - 17, cx, y - 8, 'mc-arc'), arrow(cx, y - 1, 0, 1, 'mc-head', 9));
    });
  });
  out.push(rect(2, 292, 296, 56, 'mc-zone'), ...text(150, 320, L(m.knobs), { width: 280, cls: 'mc-b' }));
  return [out, 350];
}

// One clock time over a wide country. The clock is set for longitude `zone`; the sun is highest 4 minutes later for every
// degree a place lies west of it. Above each clock the sun's path, with the sun where it stands at 12.00 by the clock.
export function onezone(m, L) {
  has(m, 'clock', 'top', 'west', 'east');
  need(m.places.length === 3 && m.places.every((p) => p.lon > 60 && p.lon < 140), 'three places with a longitude');
  const out = [...text(150, 12, L(m.clock), { width: 290, cls: 'mc-b' })];
  m.places.forEach((p, i) => {
    const cx = 50 + i * 100;
    const noon = 720 + Math.round((m.zone - p.lon) * 4);
    // the sun moves 15 degrees an hour; before the highest point it stands to the left (east, for who looks south)
    const a = rad(((720 - noon) / 60) * 15);
    out.push(path(`M${cx - 40} 100A40 40 0 0 1 ${cx + 40} 100`, 'mc-lost'), line(cx, 53, cx, 62, 'mc-axis'));
    out.push(el('circle', { class: 'mc-sun', cx: r1(cx + 40 * Math.sin(a)), cy: r1(100 - 40 * Math.cos(a)), r: 10 }));
    out.push(el('circle', { class: 'mc-stop', cx: r1(cx + 40 * Math.sin(a)), cy: r1(100 - 40 * Math.cos(a)), r: 10, fill: 'none' }));
    out.push(line(cx - 46, 100, cx + 46, 100, 'mc-axis'));
    out.push(el('circle', { class: 'mc-node', cx, cy: 142, r: 30 }));
    for (let h = 0; h < 12; h++) out.push(line(cx + 25 * Math.sin(rad(h * 30)), 142 - 25 * Math.cos(rad(h * 30)), cx + 29 * Math.sin(rad(h * 30)), 142 - 29 * Math.cos(rad(h * 30)), 'mc-axis'));
    out.push(line(cx, 142, cx, 118, 'mc-run'), line(cx, 142, cx, 126, 'mc-spine'), el('circle', { class: 'mc-run-dot', cx, cy: 142, r: 3 }));
    out.push(...text(cx, 190, '12.00', { width: 60, cls: 'mc-b' }));
    out.push(...text(cx, 218, L(p.name), { width: 96, cls: 'mc-b', from: 'top' }));
    out.push(...text(cx, 262, L(m.top), { width: 96, cls: 'mc-m mc-s', ...S }));
    out.push(...text(cx, 306, `${Math.floor(noon / 60)}.${String(noon % 60).padStart(2, '0')}`, { width: 96, cls: 'mc-big' }));
  });
  out.push(line(60, 340, 240, 340, 'mc-axis'), arrow(248, 340, 1, 0, 'mc-head-m'), ...text(2, 340, L(m.west), { width: 56, anchor: 'start', cls: 'mc-m' }), ...text(298, 340, L(m.east), { width: 46, anchor: 'end', cls: 'mc-m' }));
  return [out, 354];
}

// The northern half of the globe seen from the side: a parallel at latitude p lies R sin(p) above the equator and is
// R cos(p) wide each way. America on the left, Europe on the right, so that two places on one line can be seen.
export function latitude(m, L) {
  has(m, 'equator', 'pole', 'west', 'east');
  const [cx, base, R] = [142, 204, 112];
  const y = (p) => base - R * Math.sin(rad(p));
  const half = (p) => R * Math.cos(rad(p));
  const out = [path(`M${cx - R} ${base}A${R} ${R} 0 0 1 ${cx + R} ${base}Z`, 'mc-cold')];
  out.push(line(cx, y(90), cx, base, 'mc-thin'));
  for (const p of m.parallels) {
    need(p >= 0 && p < 90, 'a parallel from 0 to 89');
    out.push(line(cx - half(p), y(p), cx + half(p), y(p), p ? 'mc-run' : 'mc-spine'), ...text(cx - half(p) - 6, y(p) + (p > 50 ? -3 : 0), `${p}°`, { width: 30, anchor: 'end', cls: 'mc-b' }));
  }
  out.push(el('circle', { class: 'mc-head', cx, cy: r1(y(90)), r: 4 }), ...text(cx, y(90) - 16, `${L(m.pole)} 90°`, { width: 200, cls: 'mc-b' }));
  for (const c of m.cities) {
    need(m.parallels.includes(c.lat), 'a city lies on a parallel');
    const x = cx + c.dx;
    out.push(el('circle', { class: 'mc-dot-on', cx: x, cy: r1(y(c.lat)), r: 4.5 }));
    // beside: at the end of its parallel, right of the globe
    if (c.beside) out.push(...text(cx + half(c.lat) + 8, y(c.lat), L(c.name), { width: 80, anchor: 'start', cls: 'mc-b mc-s', ...S }));
    else out.push(...text(x, y(c.lat) + (c.below ? 18 : -11), L(c.name), { width: 90, cls: 'mc-b mc-s', ...S }));
  }
  out.push(...text(2, 46, L(m.west), { width: 80, anchor: 'start', cls: 'mc-m' }), ...text(298, 46, L(m.east), { width: 80, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(150, base + 20, `${L(m.equator)}`, { width: 120, cls: 'mc-b' }));
  return [out, base + 32];
}

// Four questions side by side: none first, none wins. who is a name and a year, the same in both languages, or ''.
// note: a line under all four.
export function lenses(m, L) {
  need(m.four.length === 4, 'exactly four questions');
  const [w, h] = [146, m.note ? 152 : 164];
  const out = [];
  m.four.forEach((q, i) => {
    const x = 2 + (i % 2) * (w + 4);
    const y = 2 + Math.floor(i / 2) * (h + 6);
    const cx = x + w / 2;
    out.push(rect(x, y, w, h, 'mc-cell'), rect(x + 8, y + 52, w - 16, 1.5, 'mc-bank', 0));
    out.push(...text(cx, y + 28, L(q.head), { width: w - 8, cls: 'mc-b' }));
    out.push(...text(cx, y + 80, L(q.ask), { width: w - 14 }));
    if (q.who) out.push(...text(cx, y + 136, q.who, { width: w - 12, cls: 'mc-m mc-s', ...S }));
  });
  if (!m.note) return [out, 2 * h + 10];
  out.push(rect(2, 2 * h + 14, 296, 30, 'mc-zone'), ...text(150, 2 * h + 29, L(m.note), { width: 290, cls: 'mc-b' }));
  return [out, 2 * h + 46];
}
