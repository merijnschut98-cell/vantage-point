// The drawings of eng.drawings, eng.mechanics and eng.moulding: the two projections, the tolerance frame, P, I and D on
// one error line, the two fits, the cause and effect matrix, the bump test, Miner's damage and a steel name cut in
// pieces. Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes. What
// follows from numbers is worked out, false data is refused.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const bold = (x, y, label, o = {}) => text(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const circle = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
// Numbers as the reader writes them: a comma in Dutch, a point in English, groups of thousands the other way round.
const num = (v, L) => String(Math.round(v * 100) / 100).replace('.', L({ nl: ',', en: '.' }));
const big = (v, L) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, L({ nl: '.', en: ',' }));
const signed = (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
const points = (list) => `M${list.map((p) => p.map(r1).join(' ')).join('L')}`;

// Two layouts of the same stepped part, one under the other: the front view, the top view below it (first angle) or
// above it (third angle), and the symbol of the cone beside them.
export function projection(m, L) {
  need(m.ways.length === 2 && m.ways[0].angle === 1 && m.ways[1].angle === 3, 'ways: first and third angle, in that order');
  const out = [];
  m.ways.forEach((w, i) => {
    const y0 = 2 + i * 158;
    out.push(rect(2, y0, 296, 150, 'mc-cell', 10), ...bold(12, y0 + 18, L(w.name), { width: 280, anchor: 'start' }));
    const [front, top] = w.angle === 1 ? [y0 + 34, y0 + 94] : [y0 + 94, y0 + 34];
    out.push(poly([[14, front], [54, front], [54, front + 20], [94, front + 20], [94, front + 40], [14, front + 40]], 'mc-ghost'));
    out.push(rect(14, top, 80, 40, 'mc-ghost', 0), line(54, top, 54, top + 40, 'mc-run'));
    out.push(...text(102, front + 20, L(m.front), { width: 100, anchor: 'start' }), ...text(102, top + 20, L(m.top), { width: 100, anchor: 'start' }));
    // the cone lies on its side, narrow end left; its end view, two circles, stands on the side the rule puts it
    const [cone, ring] = w.angle === 1 ? [206, 271] : [254, 226];
    const cy = y0 + 84;
    out.push(poly([[cone, cy - 10], [cone + 36, cy - 19], [cone + 36, cy + 19], [cone, cy + 10]], 'mc-ghost'));
    out.push(circle(ring, cy, 19, 'mc-ghost'), circle(ring, cy, 10, 'mc-ghost'));
  });
  return [out, 312];
}

// The symbol of the profile of a surface: an arc closed by a straight line.
const profileSign = (cx, cy) => path(`M${cx - 13} ${cy + 7}A13 13 0 0 1 ${cx + 13} ${cy + 7}Z`, 'mc-run');

// A tolerance frame as on the drawing, then cut in its three pieces, each with what it says.
export function frame(m, L) {
  need(m.value > 0, 'value: the width of the zone, above 0');
  need(m.datums.length >= 1 && m.datums.length <= 3 && new Set(m.datums).size === m.datums.length, 'datums: one to three different letters');
  need(m.names.length === 3 && m.notes.length === 3, 'names and notes: symbol, value, datums');
  const out = [];
  const value = num(m.value, L);
  const boxes = (x, y, cells) => {
    let at = x;
    for (const c of cells) {
      out.push(rect(at, y, c.w, 40, 'mc-ghost', 0));
      if (c.sign) out.push(profileSign(at + c.w / 2, y + 20)); else out.push(...bold(at + c.w / 2, y + 20, c.text, { width: c.w }));
      at += c.w;
    }
  };
  const groups = [[{ w: 44, sign: true }], [{ w: 56, text: value }], m.datums.map((d) => ({ w: 34, text: d }))];
  const whole = groups.flat();
  boxes((300 - whole.reduce((n, c) => n + c.w, 0)) / 2, 8, whole);
  groups.forEach((cells, i) => {
    const y = 84 + i * 82;
    out.push(line(4, y - 18, 296, y - 18, 'mc-thin'));
    boxes(4, y, cells);
    const name = bold(118, y + 6, L(m.names[i]), { width: 178, anchor: 'start', from: 'top' });
    out.push(...name, ...small(118, y + 6 + 17 * name.length, L(m.notes[i]), { width: 176, anchor: 'start', from: 'top' }));
  });
  return [out, 306];
}

// One line of the error over time. At "now": P is the height of the gap, I the area under the line so far, D the
// slope, drawn on as a dashed line.
export function errorline(m, L) {
  const p = m.points;
  need(p.length >= 6 && p.every((q, i) => !i || (q[0] > p[i - 1][0] && q[1] < p[i - 1][1])), 'points: at least six, later in time, the gap falling');
  const last = p[p.length - 1];
  need(last[1] > 0 && last[0] < 70, 'points: a gap left at now, with room to the right');
  const [x0, zero] = [10, 272];
  const X = (t) => x0 + t * 2.8;
  const Y = (e) => zero - e * 2.2;
  const curve = p.map(([t, e]) => [X(t), Y(e)]);
  const [nx, ny] = curve[curve.length - 1].map(r1);
  const [bx, by] = curve[curve.length - 2].map(r1);
  const slope = (ny - by) / (nx - bx);
  const end = Math.min(292, nx + (zero - 8 - ny) / slope);
  const out = [];
  out.push(poly([[x0, zero], ...curve, [nx, zero]], 'mc-band'));
  out.push(line(x0, zero, 296, zero, 'mc-axis'), line(x0, zero, x0, 30, 'mc-axis'));
  out.push(path(points(curve), 'mc-run'));
  out.push(line(nx, zero, nx, ny, 'mc-arc'));
  out.push(line(nx, ny, end, ny + slope * (end - nx), 'mc-hop'), arrow(end, ny + slope * (end - nx), 1, slope, 'mc-head-on'));
  out.push(circle(nx, ny, 5, 'mc-dot-on'));
  out.push(...text(2, 16, `${L(m.error)} ↑`, { width: 140, anchor: 'start', cls: 'mc-m' }));
  out.push(...bold(X(18), Y(26), L(m.i), { width: 100 }));
  out.push(...bold(nx + 8, zero - 16, L(m.p), { width: 90, anchor: 'start' }));
  out.push(...bold(Math.min(296, nx + 40), ny - 6, L(m.d), { width: 110, anchor: 'start' }));
  out.push(...bold(nx, zero + 17, L(m.now), { width: 60 }));
  out.push(...small(x0, zero + 17, L(m.setpoint), { width: 100, anchor: 'start', cls: 'mc-m' }));
  out.push(...text(296, zero + 17, `${L(m.time)} →`, { width: 120, anchor: 'end', cls: 'mc-m' }));
  return [out, zero + 30];
}

// Hole and shaft zones against the zero line of the nominal size, in micrometres: a fit that slides and one that is pressed.
export function fits(m, L) {
  const { hole, shafts } = m;
  need(hole.low === 0 && hole.high > 0, 'hole: an H zone starts at zero and goes up');
  need(shafts.length === 2 && shafts[0].low < shafts[0].high && shafts[0].high < hole.low, 'clearance: the first shaft lies wholly under the hole');
  need(shafts[1].low < shafts[1].high && shafts[1].low > hole.high, 'press: the second shaft lies wholly above the hole');
  const scale = 4;
  const zero = 8 + 26 + shafts[1].high * scale;
  const bottom = zero - shafts[0].low * scale;
  const Y = (v) => zero - v * scale;
  const out = [];
  const zone = (x, z, cls, on) => {
    const [y, h] = [Y(z.high), (z.high - z.low) * scale];
    out.push(rect(x, y, 62, h, cls, 0));
    out.push(...small(x + 31, y + 10, signed(z.high), { cls: on }), ...small(x + 31, y + h - 9, signed(z.low), { cls: on }));
    out.push(...bold(x + 31, y + h / 2, z.code, { cls: on }));
  };
  shafts.forEach((s, i) => {
    const x = 10 + i * 152;
    out.push(...bold(x + 64, 14, `${hole.code}/${s.code}`, { cls: 'mc-big' }));
    zone(x, hole, 'mc-band', '');
    zone(x + 66, s, 'mc-node-on', 'mc-on');
    out.push(...small(x + 31, bottom + 17, L(m.holeName), { width: 62 }), ...small(x + 97, bottom + 17, L(m.shaftName), { width: 62 }));
    out.push(...bold(x + 64, bottom + 40, L(s.name), { width: 130 }));
  });
  out.push(line(2, zero, 298, zero, 'mc-axis'));
  out.push(...small(150, bottom + 66, L(m.unit), { width: 290, cls: 'mc-m' }));
  return [out, bottom + 78];
}

// Causes down the side, effects along the top, a cross where the cause gives the effect.
export function causes(m, L) {
  const { rows, cols, marks } = m;
  need(rows.length === 3 && cols.length === 3, 'rows and columns: three each');
  need(marks.every(([r, c]) => rows[r] && cols[c]), 'mark: outside the table');
  need(new Set(marks.map(String)).size === marks.length, 'mark: the same cross twice');
  need(rows.every((_, i) => marks.some(([r]) => r === i)) && cols.every((_, i) => marks.some(([, c]) => c === i)), 'every row and column has a cross');
  const [x0, y0, w, h] = [103, 82, 65, 62];
  const out = [...bold(x0 + 1.5 * w, 14, `${L(m.effect)} →`, { width: 180, cls: 'mc-m' })];
  out.push(...bold(4, y0 - 16, `${L(m.cause)} ↓`, { width: 98, anchor: 'start', cls: 'mc-m' }));
  cols.forEach((c, i) => out.push(...small(x0 + i * w + w / 2, 42, c.tag, { width: w, cls: 'mc-b' }), ...small(x0 + i * w + w / 2, 62, L(c.what), { width: w })));
  rows.forEach((row, r) => {
    const y = y0 + r * h;
    out.push(line(4, y - 2, 298, y - 2, 'mc-thin'));
    const what = small(4, y + 34, L(row.what), { width: 98, anchor: 'start', from: 'top' });
    out.push(...bold(4, y + 15, row.tag, { width: 98, anchor: 'start' }), ...what);
    cols.forEach((_, c) => out.push(rect(x0 + c * w, y, w - 3, h - 5, 'mc-cell', 4)));
  });
  for (const [r, c] of marks) {
    const [cx, cy] = [x0 + c * w + (w - 3) / 2, y0 + r * h + (h - 5) / 2];
    out.push(path(`M${r1(cx - 10)} ${cy - 10}L${r1(cx + 10)} ${cy + 10}M${r1(cx + 10)} ${cy - 10}L${r1(cx - 10)} ${cy + 10}`, 'mc-arc'));
  }
  return [out, y0 + 3 * h];
}

// The output steps once; the PV waits the dead time and then goes to its new value along 1 - e^(-t / tau).
export function bumpstep(m, L) {
  const { step, gain, dead, tau, start, duration } = m;
  need(step > 0 && gain > 0, 'step and gain: above 0');
  need(dead > 0 && tau > 0, 'dead time and time constant: above 0');
  need(duration - start - dead >= 4 * tau, 'duration: long enough for the PV to settle');
  const rise = Math.round(step * gain * 10) / 10;
  const [x0, x1, base, top] = [10, 292, 262, 142];
  const X = (t) => x0 + ((x1 - x0) * t) / duration;
  const Y = (share) => base - (base - top) * share;
  const pv = [[X(0), base]];
  for (let t = start + dead; t <= duration; t += 1) pv.push([X(t), Y(1 - Math.exp(-(t - start - dead) / tau))]);
  const out = [];
  out.push(line(x0, 82, x1, 82, 'mc-thin'), line(x0, base, x1, base, 'mc-axis'), line(x0, top, x1, top, 'mc-thin'));
  out.push(line(X(start), 30, X(start), base, 'mc-lost'));
  out.push(path(points([[X(0), 74], [X(start), 74], [X(start), 42], [X(duration), 42]]), 'mc-curve'));
  out.push(path(points(pv), 'mc-curve'));
  const [dx, dy] = [X(start + dead + tau), Y(1 - Math.exp(-1))];
  out.push(line(x0, dy, dx, dy, 'mc-hop'), line(dx, dy, dx, base + 12, 'mc-hop'), circle(dx, dy, 5, 'mc-dot-on'));
  out.push(...bold(x1, 24, `${L(m.output)} +${num(step, L)}%`, { width: 200, anchor: 'end' }));
  out.push(...bold(x1, top - 14, `${L(m.pv)} +${num(rise, L)}%`, { width: 120, anchor: 'end' }));
  out.push(...bold(dx + 9, dy + 12, '63%', { anchor: 'start' }));
  // the two times, each under its own piece of the axis
  const ends = (from, to, y) => out.push(line(X(from), y, X(to), y, 'mc-run'), line(X(from), y - 6, X(from), y + 6, 'mc-run'), line(X(to), y - 6, X(to), y + 6, 'mc-run'));
  ends(start, start + dead, base + 12);
  ends(start + dead, start + dead + tau, base + 12);
  out.push(...small(X(start), base + 30, `${L(m.deadName)}: ${num(dead, L)} s`, { width: 150, anchor: 'start' }));
  out.push(...small(X(start + dead), base + 47, `${L(m.tauName)}: ${num(tau, L)} s`, { width: 180, anchor: 'start' }));
  out.push(...bold(x0, base + 72, L(m.gainName), { width: 200, anchor: 'start' }));
  out.push(...text(x0, base + 91, `${num(rise, L)} / ${num(step, L)} = ${num(rise / step, L)}`, { width: 200, anchor: 'start' }));
  return [out, base + 102];
}

// A glass that fills with damage: each kind of load adds its cycles / cycles to failure, the full line stands at D = 1.
export function damage(m, L) {
  need(m.levels.length === 3, 'levels: three kinds of load');
  need(m.levels.every((l) => l.n > 0 && l.breaks > l.n), 'share: each above 0 and under 1');
  const sum = m.levels.reduce((a, l) => a + l.n / l.breaks, 0);
  need(sum < 1, 'levels: together under 1, or the part has already broken');
  const [base, whole, x, w] = [320, 270, 12, 84];
  const full = base - whole;
  const out = [];
  let y = base;
  m.levels.forEach((l, i) => {
    const share = l.n / l.breaks;
    const h = share * whole;
    y -= h;
    out.push(rect(x, y, w, h, ['mc-bin', 'mc-band-in', 'mc-band'][i], 0));
    out.push(line(x + w, y + h / 2, 108, y + h / 2, 'mc-line'));
    out.push(...bold(114, y + h / 2 - 9, `${L(l.name)}: ${num(share, L)}`, { width: 186, anchor: 'start' }));
    out.push(...small(114, y + h / 2 + 9, `${big(l.n, L)} / ${big(l.breaks, L)}`, { width: 186, anchor: 'start', cls: 'mc-m' }));
  });
  out.push(path(`M${x} ${full - 10}V${base}H${x + w}V${full - 10}`, 'mc-run'));
  out.push(line(x - 8, full, 200, full, 'mc-hop'));
  out.push(...bold(x, full - 24, L(m.full), { width: 280, anchor: 'start' }));
  out.push(line(x + w, y, 108, y - 24, 'mc-run'));
  out.push(...bold(114, y - 30, `${L(m.total)}: D = ${num(sum, L)}`, { width: 186, anchor: 'start', cls: 'mc-big' }));
  return [out, base + 6];
}

// A steel name cut in its pieces, each with its name and what it says.
export function namecut(m, L) {
  need(m.pieces.length === 4 && m.pieces.map((p) => p.text).join('') === m.name, 'pieces: four that together make the name');
  const out = [];
  let at = 30;
  for (const p of m.pieces) {
    const w = 22 + p.text.length * 16;
    out.push(rect(at, 4, w, 42, 'mc-cell', 6), ...bold(at + w / 2, 25, p.text, { width: 90, cls: 'mc-big' }));
    at += w + 8;
  }
  m.pieces.forEach((p, i) => {
    const y = 62 + i * 74;
    out.push(line(2, y - 6, 298, y - 6, 'mc-thin'), rect(2, y + 4, 56, 40, 'mc-cell', 6), ...bold(30, y + 24, p.text, { width: 56 }));
    const name = bold(68, y + 14, L(p.name), { width: 230, anchor: 'start', from: 'top' });
    out.push(...name, ...text(68, y + 14 + 17 * name.length, L(p.note), { width: 222, anchor: 'start', from: 'top' }));
  });
  return [out, 62 + 4 * 74 - 8];
}
