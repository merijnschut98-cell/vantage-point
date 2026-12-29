// The drawings of world.how: the fire triangle, a warm and a cold front, a forecast plume, the double circulation, two
// groups of dots, and a position from distances. Same pencil and rules as modelshapes.js: data in, plain nodes out,
// colours through the mc- classes, and data that would draw something false is refused.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 }; // the small type
const has = (m, ...names) => names.forEach((n) => need(m[n], `no label ${n}`));

// Three equal sides around a middle, with a gap at every corner: each side is a part you can take away.
// inside: the name in the flame; sides: left, right, base; under: a line of text below each name; note: under it all.
export function triangle(m, L) {
  need(m.sides.length === 3, 'a triangle has exactly three sides');
  need(!m.under || m.under.length === 3, 'under: one line for each side');
  has(m, 'inside', 'note');
  const [w, top] = [210, 12];
  const base = top + (w * Math.sqrt(3)) / 2;
  const [A, B, C] = [[150 - w / 2, base], [150, top], [150 + w / 2, base]];
  const [gap, half] = [16, 7];
  const side = ([x0, y0], [x1, y1]) => {
    const [ux, uy] = [(x1 - x0) / w, (y1 - y0) / w];
    const at = (d, o) => [x0 + ux * d - uy * o, y0 + uy * d + ux * o];
    return poly([at(gap, -half), at(w - gap, -half), at(w - gap, half), at(gap, half)], 'mc-head');
  };
  const f = (x, y) => `${150 + x} ${top + y}`;
  const out = [side(A, B), side(B, C), side(C, A)];
  if (!m.plain) out.push(path(`M${f(2, 58)}C${f(8, 84)} ${f(36, 96)} ${f(36, 128)}A36 36 0 0 1 ${f(-36, 128)}C${f(-36, 110)} ${f(-24, 102)} ${f(-20, 86)}C${f(-14, 98)} ${f(-8, 96)} ${f(-6, 90)}C${f(-2, 80)} ${f(-3, 70)} ${f(2, 58)}Z`, 'mc-flame'));
  out.push(...text(150, top + 130, L(m.inside), { width: 66, cls: 'mc-b' }));
  [[84, 52, 'end', 88], [216, 52, 'start', 88], [150, base + 28, 'middle', 280]].forEach(([x, y, anchor, width], i) => {
    out.push(...text(x, y, L(m.sides[i]), { width, anchor, cls: 'mc-b', from: 'top' }));
    if (m.under) out.push(...text(x, y + 18, L(m.under[i]), { width, anchor, cls: 'mc-s', from: 'top', ...S }));
  });
  out.push(...text(150, base + 74, L(m.note), { width: 290, cls: 'mc-m mc-s', from: 'top', ...S }));
  return [out, r1(base + 86)];
}

// A low from the side, moving to the right: steep cold front on the left, shallow warm front on the right, warm air between.
export function fronts(m, L) {
  has(m, 'clear', 'high', 'cold', 'warm', 'coldFront', 'warmFront', 'showers', 'drizzle', 'move');
  const g = 230;
  const out = [rect(2, 30, 296, g - 30, 'mc-warm', 0)];
  out.push(path(`M2 ${g}H88C92 190 74 110 52 30H2Z`, 'mc-cold'), poly([[150, g], [298, 100], [298, g]], 'mc-cold'));
  // the two fronts themselves: a line, because the two tones differ in colour and hardly in lightness
  out.push(path(`M88 ${g}C92 190 74 110 52 30`, 'mc-run'), path(`M150 ${g}L298 100`, 'mc-run'));
  // the tower at the cold front, the layer on the slope, and the thin veil far ahead of the rain
  out.push(path('M60 128C44 128 44 110 56 106C46 96 52 80 64 80C58 62 72 48 86 54C96 42 116 50 112 66C124 72 122 90 112 94C122 104 116 128 102 128Z', 'mc-cloud'));
  out.push(path('M178 118C166 118 166 100 180 100C184 88 202 88 208 94C218 86 236 90 238 100C250 100 250 118 238 118Z', 'mc-cloud'));
  for (const [x, y] of [[214, 74], [244, 64], [226, 54]]) out.push(path(`M${x} ${y}q14 -8 28 -2t24 -4`, 'mc-veil'));
  for (const [x, y] of [[62, 136], [74, 138], [86, 136]]) for (const d of [0, 32, 64]) out.push(line(x, y + d, x - 4, y + d + 20, 'mc-rain'));
  // the drizzle falls through the cold air, ahead of the warm front on the ground
  for (const x of [200, 211, 222, 233]) for (const y of [127, 147, 167, 187, 207]) out.push(line(x, y, x - 1.5, y + 9, 'mc-drizzle'));
  out.push(line(2, g, 298, g, 'mc-stop'));
  out.push(path('M108 206C108 186 104 168 100 150', 'mc-dash'), arrow(98, 140, -2, -10, 'mc-head-on'));
  out.push(line(150, 214, 178, 189, 'mc-dash'), arrow(186, 182, 8, -7, 'mc-head-on'));
  const t = (x, y, k, o = {}) => out.push(...text(x, y, L(m[k]), { cls: 'mc-b', ...o }));
  t(4, 16, 'clear', { anchor: 'start', width: 120 });
  t(296, 16, 'high', { anchor: 'end', width: 160 });
  t(30, 190, 'cold', { width: 50 });
  t(147, 84, 'warm', { width: 60 });
  t(268, 190, 'cold', { width: 50 });
  t(80, 250, 'coldFront');
  t(210, 250, 'warmFront', { width: 100 });
  t(80, 268, 'showers', { cls: '' });
  t(210, 268, 'drizzle', { cls: '' });
  out.push(line(106, 296, 184, 296, 'mc-axis'), arrow(194, 296, 1, 0, 'mc-head-m'), ...text(150, 316, L(m.move), { width: 290, cls: 'mc-m' }));
  return [out, 328];
}

// The outcomes of many calculations over time. days: from left to right, each [5%, 25%, middle, 75%, 95%] on a scale of 0 to
// 100 (warmer is higher). Half of the outcomes lie in the dark band, 90 percent in the light one.
export function plume(m, L) {
  has(m, 'y', 'from', 'to', 'narrow', 'wide', 'line', 'half', 'most');
  const { days } = m;
  need(days.length > 1, 'at least two days');
  need(days.every((d) => d.length === 5 && d.every((v) => v >= 0 && v <= 100)), 'a day has five values from 0 to 100');
  need(days.every((d) => d.every((v, i) => !i || v >= d[i - 1])), 'the five values of a day go from low to high');
  const last = days[days.length - 1];
  need(last[4] - last[0] > days[0][4] - days[0][0] && last[3] - last[1] > days[0][3] - days[0][1], 'the bands widen with time');
  const [x0, x1, y0, y1] = [22, 290, 262, 58];
  const at = (k) => days.map((d, i) => [x0 + 2 + ((x1 - x0 - 2) * i) / (days.length - 1), y0 - ((y0 - y1) * d[k]) / 100]);
  const out = [poly([...at(4), ...at(0).reverse()], 'mc-band'), poly([...at(3), ...at(1).reverse()], 'mc-band-in')];
  out.push(path(`M${at(2).map((p) => p.map(r1).join(' ')).join('L')}`, 'mc-run'));
  out.push(line(x0, 30, x0, y0, 'mc-axis'), line(x0, y0, x1 + 6, y0, 'mc-axis'));
  out.push(...text(2, 14, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' }));
  out.push(...text(x0, 278, L(m.from), { width: 120, anchor: 'start', cls: 'mc-m' }), ...text(298, 278, `${L(m.to)} →`, { width: 180, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(30, 214, L(m.narrow), { width: 90, anchor: 'start', cls: 'mc-b mc-s', ...S }), ...text(292, 42, L(m.wide), { width: 110, anchor: 'end', cls: 'mc-b mc-s', ...S }));
  [['line', 308], ['half', 330], ['most', 352]].forEach(([k, y]) => {
    out.push(k === 'line' ? line(22, y, 48, y, 'mc-run') : poly([[22, y - 7], [48, y - 7], [48, y + 7], [22, y + 7]], k === 'half' ? 'mc-band-in' : 'mc-band'));
    out.push(...text(58, y, L(m[k]), { width: 238, anchor: 'start' }));
  });
  return [out, 364];
}

// The double circulation, as in a body that faces you: the right half of the heart is on the left of the drawing.
// Oxygen-poor blood is dashed, oxygen-rich is a full line, so the two differ without their colour.
export function circuit(m, L) {
  has(m, 'lungs', 'right', 'left', 'body', 'poor', 'rich', 'note');
  const out = [];
  const vessel = (d, end, dir, rich) => out.push(path(d, rich ? 'mc-rich' : 'mc-poor'), arrow(...end, ...dir, rich ? 'mc-head-rich' : 'mc-head', 15));
  vessel('M108 120C62 106 42 78 72 46', [82, 35], [9, -9], false);
  vessel('M80 294C14 278 34 212 78 192', [90, 187], [12, -5], false);
  vessel('M213 34C262 58 246 92 212 106', [200, 111], [-10, 4], true);
  vessel('M214 190C272 212 280 272 230 290', [218, 294], [-12, 4], true);
  out.push(rect(86, 4, 128, 48, 'mc-cell', 22), rect(84, 272, 132, 44, 'mc-cell', 10));
  // the heart in two halves; the wall between them runs from the notch to the tip
  out.push(path('M150 138C140 108 84 108 86 154C88 190 126 210 150 236Z', 'mc-cold'), path('M150 138C160 108 216 108 214 154C212 190 174 210 150 236Z', 'mc-rich-fill'), line(150, 138, 150, 236, 'mc-stop'));
  const t = (x, y, k, o = {}) => out.push(...text(x, y, L(m[k]), { cls: 'mc-b', ...o }));
  t(150, 28, 'lungs');
  t(150, 294, 'body');
  t(118, 164, 'right');
  t(182, 164, 'left');
  t(2, 164, 'poor', { anchor: 'start', width: 74 });
  t(298, 164, 'rich', { anchor: 'end', width: 74 });
  out.push(...text(150, 340, L(m.note), { width: 270, cls: 'mc-m', from: 'top' }));
  return [out, 364];
}

// Two groups of the same size, a dot for each person, the ones it happened to filled. One path per colour, so a phone
// draws four shapes and not two thousand. Twenty in a row: 20 is a whole row, 10 is half of one.
export function dots(m, L) {
  const [cols, pitch, top] = [20, 5.7, 50];
  need(m.groups.length === 2, 'exactly two groups');
  need(Number.isInteger(m.total / cols) && m.total > 0 && m.total <= 1000, 'the total fills rows of 20, up to 1000');
  has(m, 'note');
  const out = [];
  m.groups.forEach((g, k) => {
    need(Number.isInteger(g.on) && g.on >= 0 && g.on <= m.total, `on: 0 to ${m.total}`);
    need(Number.parseInt(L(g.count), 10) === g.on, `"${L(g.count)}" does not say ${g.on}`);
    const cx = k ? 226 : 74;
    const x0 = cx - ((cols - 1) * pitch) / 2;
    // the filled dots come first, row by row; each row starts at its own place, so nothing adds up
    const from = (a, b) => {
      let d = '';
      for (let i = a; i < b; i++) d += i === a || i % cols === 0 ? `M${r1(x0 + (i % cols) * pitch)} ${r1(top + Math.floor(i / cols) * pitch)}h0` : `m${pitch} 0h0`;
      return d;
    };
    if (g.on < m.total) out.push(path(from(g.on, m.total), 'mc-dots'));
    if (g.on) out.push(path(from(0, g.on), 'mc-dots-on'));
    out.push(...text(cx, 10, L(g.label), { width: 146, cls: 'mc-b' }), ...text(cx, 29, L(g.count), { width: 146 }));
  });
  const end = top + (m.total / cols - 1) * pitch;
  out.push(...text(150, end + 22, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, r1(end + 34)];
}

// Where am I, from three distances: every circle is all the places at one distance from its satellite.
export function distances(m, L) {
  need(m.sats.length === 3, 'exactly three satellites');
  has(m, 'distance', 'also', 'spot', 'fourth');
  const me = [150, 171];
  const sats = [[95, 111], [215, 126], [160, 248]];
  const out = sats.map(([x, y]) => el('circle', { class: 'mc-range', cx: x, cy: y, r: r1(Math.hypot(x - me[0], y - me[1])) }));
  sats.forEach((s) => out.push(line(...s, ...me, 'mc-lost')));
  // the other point where the first two circles meet: the phone, mirrored in the line between the two satellites
  const [[ax, ay], [bx, by]] = sats;
  const [dx, dy] = [bx - ax, by - ay];
  const f = ((me[0] - ax) * dx + (me[1] - ay) * dy) / (dx * dx + dy * dy);
  const other = [2 * (ax + f * dx) - me[0], 2 * (ay + f * dy) - me[1]];
  out.push(line(other[0], other[1] - 7, other[0], 22, 'mc-axis'), el('circle', { class: 'mc-ghost', cx: r1(other[0]), cy: r1(other[1]), r: 5.5 }));
  sats.forEach(([x, y]) => out.push(rect(x - 6, y - 6, 12, 12, 'mc-head', 2), line(x - 13, y, x + 13, y, 'mc-ladder')));
  out.push(line(54, 222, 141, 176, 'mc-axis'), el('circle', { class: 'mc-dot-on', cx: me[0], cy: me[1], r: 8 }));
  const t = (x, y, l, o = {}) => out.push(...text(x, y, L(l), { cls: 'mc-s', width: 90, ...S, ...o }));
  t(95, 92, m.sats[0]);
  t(222, 107, m.sats[1]);
  t(160, 270, m.sats[2]);
  t(162, 224, m.distance, { anchor: 'start' });
  t(150, 10, m.also, { width: 290 });
  t(40, 234, m.spot, { cls: 'mc-b mc-s', width: 78 });
  t(150, 347, m.fourth, { width: 280, cls: 'mc-b mc-s' });
  return [out, 366];
}
