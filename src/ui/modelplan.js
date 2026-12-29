// The drawings of pm.plan (planning): an activity box, two ways to speed up, a three-point hill, an S-curve, a pooled
// buffer, a fever chart, a RACI table, hours over the line, planning in waves and five answers to a risk. Same pencil and
// rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes. Numbers that follow from other
// numbers are worked out here, and data that would draw something false is refused.
import { need, r1, el, path, line, poly, rect, arrow, text, wrap } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
// comma in Dutch, point in English, at most one decimal
const num = (n, L) => String(Math.round(n * 10) / 10).replace('.', L({ nl: ',', en: '.' }));
const pathOf = (pts) => `M${pts.map((p) => p.map(r1).join(' ')).join('L')}`;

// One activity of a network. es, dur and lf are given; the rest follows.
export function activity(m, L) {
  need(m.dur > 0 && m.es >= 0, 'a duration and an earliest start');
  const [ef, ls] = [m.es + m.dur, m.lf - m.dur];
  need(ls >= m.es, 'the latest finish is at least the earliest finish');
  const cell = (i, y, value, name, on) => [rect(2 + i * 100, y, 96, 78, on ? 'mc-node-on' : 'mc-node', 5),
    ...text(50 + i * 100, y + 24, String(value), { cls: on ? 'mc-big mc-on' : 'mc-big' }),
    ...small(50 + i * 100, y + 55, L(name), { width: 94, cls: on ? 'mc-on' : '' })];
  const out = [...text(2, 13, `${L(m.forward)} →`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  out.push(...cell(0, 26, m.es, m.esName, true), ...cell(1, 26, m.dur, m.durName), ...cell(2, 26, ef, m.efName));
  out.push(rect(2, 108, 296, 64, 'mc-ext-solid', 5), ...text(150, 128, L(m.float), { width: 280, cls: 'mc-b' }));
  out.push(...text(150, 152, `${ls} − ${m.es} = ${ls - m.es} ${L(m.unit)}`, { width: 280, cls: 'mc-big' }));
  out.push(...cell(0, 176, ls, m.lsName, true), ...cell(2, 176, m.lf, m.lfName));
  out.push(...text(298, 270, `← ${L(m.backward)}`, { width: 280, anchor: 'end', cls: 'mc-m' }));
  return [out, 282];
}

// The same two tasks three times on one scale of weeks: as planned, the first one crashed, the second one started early.
export function crashfast(m, L) {
  const [a, b] = [m.first.weeks, m.second.weeks];
  need(m.shorter > 0 && m.shorter < a, 'shorter: less than the first task takes');
  need(m.overlap > 0 && m.overlap < Math.min(a, b), 'overlap: less than either task takes');
  const unit = 280 / (a + b);
  const X = (w) => 2 + w * unit;
  const end = X(a + b);
  const out = [];
  [[m.planned, a, a, 0], [m.crash, a - m.shorter, a - m.shorter, m.shorter], [m.fast, a, a - m.overlap, m.overlap]].forEach(([title, len, start, gain], i) => {
    const y = 4 + i * 106;
    out.push(...text(2, y + 9, L(title), { width: 290, anchor: 'start', cls: 'mc-b' }));
    const both = len - start; // weeks in which the two run at once
    [[0, len, m.first.name, y + 24, 'mc-node-on', 'mc-on', 0], [start, b, m.second.name, y + 50, 'mc-cold', '', both]].forEach(([from, w, name, ty, cls, on, skip]) => {
      out.push(rect(X(from), ty, w * unit, 24, `${cls} mc-bar`, 3), ...small(X(from + (w + skip) / 2), ty + 12, L(name), { width: (w - skip) * unit, cls: on }));
    });
    if (both) out.push(rect(X(start), y + 50, both * unit, 24, 'mc-wait mc-edge', 3), ...small(X(start) - 6, y + 62, L(m.overlaps), { width: 90, anchor: 'end', cls: 'mc-b' }));
    out.push(line(end, y + 22, end, y + 76, 'mc-stop'), ...small(end, y + 88, gain ? `${gain} ${L(m.unit)} ${L(m.earlier)}` : `${a + b} ${L(m.unit)}`, { width: 170, anchor: 'end', cls: 'mc-b' }));
  });
  return [out, 314];
}

// Three-point estimate as the hill it stands for (the beta-PERT curve): its top is at m, its average is (o + 4m + p) / 6.
export function hill(m, L) {
  need(m.o >= 0 && m.o < m.m && m.m < m.p, 'optimistic, most likely, pessimistic in that order');
  const span = m.p - m.o;
  const [alpha, beta] = [1 + (4 * (m.m - m.o)) / span, 1 + (4 * (m.p - m.m)) / span];
  const f = (t) => t ** (alpha - 1) * (1 - t) ** (beta - 1);
  const top = f((m.m - m.o) / span);
  const [x0, w, base, high] = [14, 272, 230, 170];
  const X = (d) => x0 + (w * (d - m.o)) / span;
  const Y = (t) => base - (high * f(t)) / top;
  const ts = [...new Set([...Array.from({ length: 61 }, (_, i) => i / 60), (m.m - m.o) / span])].sort((p, q) => p - q);
  const pts = ts.map((t) => [x0 + w * t, Y(t)]);
  const mean = (m.o + 4 * m.m + m.p) / 6;
  const out = [path(`${pathOf(pts)}Z`, 'mc-zone'), path(pathOf(pts), 'mc-curve'), line(2, base, 298, base, 'mc-axis')];
  out.push(line(X(m.m), 46, X(m.m), base, 'mc-axis'), ...text(Math.max(2, X(m.m) - 6), 12, `M = ${m.m}: ${L(m.mName)}`, { width: 280, anchor: 'start', cls: 'mc-b' }));
  out.push(line(X(mean), Y((mean - m.o) / span), X(mean), 298, 'mc-dash'));
  out.push(...text(x0 - 10, 250, `O = ${m.o}`, { width: 70, anchor: 'start', cls: 'mc-b' }), ...small(x0 - 10, 270, L(m.oName), { width: 100, anchor: 'start' }));
  out.push(...text(292, 250, `P = ${m.p}`, { width: 70, anchor: 'end', cls: 'mc-b' }), ...small(292, 270, L(m.pName), { width: 100, anchor: 'end' }));
  out.push(...text(150, 310, `${L(m.mean)}:`, { width: 280, cls: 'mc-b' }));
  out.push(...text(150, 332, `(${m.o} + 4 × ${m.m} + ${m.p}) / 6 = ${num(mean, L)} ${L(m.unit)}`, { width: 296 }));
  return [out, 346];
}

// Chance that the work is done by a date, for a normal spread: an S-curve with P50 and P80 read off it.
export function scurve(m, L) {
  need(m.sd > 0 && m.mean > 2.5 * m.sd, 'a mean and a spread');
  const Z80 = 0.8416;
  const p80 = m.mean + Z80 * m.sd;
  need(Math.abs(p80 - Math.round(p80)) < 0.15, 'choose a spread that puts P80 on a whole number of weeks');
  const phi = (z) => { // Abramowitz and Stegun 26.2.17
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const q = (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - q : q;
  };
  const [x0, x1, base, high] = [44, 290, 258, 214];
  const X = (z) => x0 + ((x1 - x0) * (z + 2.5)) / 5;
  const Y = (p) => base - high * p;
  const pts = Array.from({ length: 51 }, (_, i) => -2.5 + i / 10).map((z) => [X(z), Y(phi(z))]);
  const out = [...text(2, 13, `${L(m.y)} ↑`, { width: 290, anchor: 'start', cls: 'mc-m' })];
  out.push(line(x0, base, x1 + 6, base, 'mc-axis'), line(x0, base, x0, Y(1), 'mc-axis'));
  out.push(path(pathOf(pts), 'mc-curve'));
  [[0, 0.5, 'P50', m.mean], [Z80, 0.8, 'P80', Math.round(p80)]].forEach(([z, p, name, weeks]) => {
    const [x, y] = [X(z), Y(p)];
    out.push(line(x0, y, x, y, 'mc-dash'), line(x, y, x, base, 'mc-dash'), dot(x, y, 5, 'mc-dot-on'));
    out.push(...text(x0 - 4, y, `${p * 100}%`, { width: 40, anchor: 'end', cls: 'mc-b' }));
    out.push(...text(x - 8, y - 14, `${name}: ${weeks}`, { width: 90, anchor: 'end', cls: 'mc-b' }));
    out.push(...text(x, base + 18, String(weeks), { width: 40, cls: 'mc-b' }));
  });
  out.push(...text(x1, base + 42, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m' }));
  return [out, base + 56];
}

// The margins of every task taken out and a share of them put back as one buffer at the end. Both rows on one scale.
export function pooled(m, L) {
  need(m.tasks.every((t) => t.without > 0 && t.with > t.without), 'every task has a margin');
  need(m.share > 0 && m.share < 1, 'share: between 0 and 1');
  const sum = (k) => m.tasks.reduce((n, t) => n + t[k], 0);
  const [before, after] = [sum('with'), sum('without')];
  const buffer = (before - after) * m.share;
  const unit = 296 / before;
  const out = [];
  const title = (y, label, weeks) => out.push(...text(2, y, `${L(label)}: ${weeks} ${L(m.unit)}`, { width: 296, anchor: 'start', cls: 'mc-b' }));
  const bar = (x, y, w, cls) => out.push(rect(x, y, w, 46, `${cls} mc-edge`, 3));
  title(14, m.before, before);
  let x = 2;
  for (const t of m.tasks) { bar(x, 30, t.without * unit, 'mc-node-on'); bar(x + t.without * unit, 30, (t.with - t.without) * unit, 'mc-wait'); x += t.with * unit; }
  out.push(arrow(150, 112, 0, 1, 'mc-head', 12), line(150, 86, 150, 102, 'mc-arc'));
  title(132, m.after, after + buffer);
  x = 2;
  for (const t of m.tasks) { bar(x, 148, t.without * unit, 'mc-node-on'); x += t.without * unit; }
  bar(x, 148, buffer * unit, 'mc-go');
  out.push(line(298, 76, 298, 200, 'mc-lost'));
  [['mc-node-on', m.task, after], ['mc-wait', m.margin, before - after], ['mc-go', m.buffer, buffer]].forEach(([cls, label, weeks], i) => {
    const y = 222 + i * 30;
    out.push(rect(2, y - 10, 26, 20, cls, 3), ...text(36, y, `${L(label)} (${num(weeks, L)} ${L(m.unit)})`, { width: 262, anchor: 'start' }));
  });
  return [out, 300];
}

// Buffer used against critical chain done, in three colours. amber, red: where the border starts at 0% and ends at 100%.
export function fever(m, L) {
  need(m.red[0] > m.amber[0] && m.red[1] > m.amber[1] && m.amber[0] >= 0 && m.red[1] <= 100, 'red lies above amber, inside the chart');
  need(m.path.every((p, i) => !i || p[0] > m.path[i - 1][0]), 'every dot with more work done than the one before');
  const [x0, x1, base, top] = [34, 296, 236, 30];
  const X = (v) => x0 + ((x1 - x0) * v) / 100;
  const Y = (v) => base - ((base - top) * v) / 100;
  const [a, r] = [m.amber, m.red];
  const at = (pairs) => pairs.map(([x, y]) => [X(x), Y(y)]);
  const out = [poly(at([[0, 0], [100, 0], [100, a[1]], [0, a[0]]]), 'mc-go'), poly(at([[0, a[0]], [100, a[1]], [100, r[1]], [0, r[0]]]), 'mc-amber'), poly(at([[0, r[0]], [100, r[1]], [100, 100], [0, 100]]), 'mc-halt')];
  out.push(line(x0, base, x1, base, 'mc-axis'), line(x0, base, x0, top, 'mc-axis'));
  out.push(path(pathOf(at(m.path)), 'mc-run'), ...at(m.path).map(([x, y]) => dot(x, y, 5, 'mc-dot-on')));
  out.push(...text(2, 13, `${L(m.y)} (%) ↑`, { width: 290, anchor: 'start', cls: 'mc-m' }));
  for (const v of [0, 100]) out.push(...small(X(v), base + 14, String(v), { width: 30, anchor: v ? 'end' : 'middle', cls: 'mc-m' }));
  out.push(...small(x0 - 6, top + 6, '100', { width: 30, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(x1, base + 34, `${L(m.x)} (%) →`, { width: 280, anchor: 'end', cls: 'mc-m' }));
  [['mc-go', m.green], ['mc-amber', m.orange], ['mc-halt', m.halt]].forEach(([cls, label], i) => {
    const y = base + 62 + i * 26;
    out.push(rect(2, y - 10, 26, 20, cls, 3), ...text(36, y, L(label), { width: 262, anchor: 'start' }));
  });
  return [out, base + 126];
}

// Roles per result. letters: one a person, in the order of people; exactly one A a row.
export function raci(m, L) {
  need(m.people.length === 3 && m.legend.length === 4, 'three people and four letters');
  for (const row of m.rows) {
    need(row.letters.length === 3 && row.letters.every((c) => ['R', 'A', 'C', 'I'].includes(c)), 'letters: R, A, C, I, one a person');
    need(row.letters.filter((c) => c === 'A').length === 1, 'every row has exactly one A');
    need(row.letters.includes('R'), 'every row has an R');
  }
  const [x0, w, h] = [104, 65, 50];
  const out = m.people.flatMap((p, i) => text(x0 + i * w + w / 2, 18, L(p), { width: w, cls: 'mc-b' }));
  m.rows.forEach((row, k) => {
    const y = 38 + k * h;
    out.push(line(2, y - 2, 298, y - 2, 'mc-thin'), ...text(2, y + h / 2 - 2, L(row.what), { width: 98, anchor: 'start' }));
    row.letters.forEach((c, i) => {
      out.push(rect(x0 + i * w + 8, y + 3, w - 16, h - 10, c === 'A' ? 'mc-cell-on' : 'mc-cell', 5));
      out.push(...text(x0 + i * w + w / 2, y + h / 2 - 2, c, { cls: c === 'A' ? 'mc-big mc-on' : 'mc-big' }));
    });
  });
  const end = 38 + m.rows.length * h + 8;
  ['R', 'A', 'C', 'I'].forEach((c, i) => {
    const y = end + 14 + i * 24;
    out.push(...text(14, y, c, { cls: 'mc-big' }), ...text(34, y, L(m.legend[i]), { width: 262, anchor: 'start' }));
  });
  return [out, end + 100];
}

// Planned project hours a week against what is really free. The part above the line is coloured.
export function overload(m, L) {
  need(m.available > 0 && m.hours.some((h) => h > m.available) && m.hours.length <= 5, 'at least one week above the line, five weeks at most');
  const [base, high] = [266, 210];
  const unit = high / Math.max(...m.hours);
  const pitch = 290 / m.hours.length;
  const y = base - m.available * unit;
  const out = [];
  m.hours.forEach((h, i) => {
    const x = 6 + i * pitch + 8;
    const w = pitch - 16;
    out.push(rect(x, base - Math.min(h, m.available) * unit, w, Math.min(h, m.available) * unit, 'mc-cell', 0));
    if (h > m.available) out.push(rect(x, base - h * unit, w, (h - m.available) * unit, 'mc-node-on', 0));
    out.push(...text(x + w / 2, base - h * unit + (h > m.available ? -10 : 15), `${h} ${L(m.unit)}`, { width: w + 12, cls: 'mc-b' }));
    out.push(...text(x + w / 2, base + 16, `${L(m.week)} ${i + 1}`, { width: w + 12 }));
  });
  out.push(line(2, base, 298, base, 'mc-axis'), line(2, y, 298, y, 'mc-stop'));
  out.push(rect(2, 298, 26, 20, 'mc-node-on', 3), ...text(36, 308, L(m.over), { width: 262, anchor: 'start' }));
  out.push(line(2, 334, 28, 334, 'mc-stop'), ...text(36, 334, `${L(m.line)}: ${m.available} ${L(m.unit)}`, { width: 262, anchor: 'start' }));
  return [out, 348];
}

// Planning in waves: now in small packages, later in a few rough blocks, and a moment to open the next one.
export function horizon(m, L) {
  need(m.blocks.length === 2, 'two rough blocks');
  const out = [...text(2, 13, L(m.near), { width: 296, anchor: 'start', cls: 'mc-b' })];
  for (let i = 0; i < 4; i++) {
    const x = 2 + i * 75;
    out.push(rect(x, 28, 70, 58, 'mc-cell', 4), dot(x + 14, 42, 5, 'mc-stone'), ...[56, 68].map((y) => line(x + 10, y, x + 58, y, 'mc-rule')));
  }
  out.push(...small(150, 104, L(m.pack), { width: 296 }));
  const lines = wrap(L(m.moment), 250, 14).length;
  out.push(line(2, 132, 298, 132, 'mc-dash'), poly([[18, 138], [30, 150], [18, 162], [6, 150]], 'mc-node-on'));
  out.push(...text(40, 150 + (lines - 1) * 2, L(m.moment), { width: 250, anchor: 'start' }));
  out.push(...text(2, 190, L(m.far), { width: 296, anchor: 'start', cls: 'mc-b' }));
  m.blocks.forEach((b, i) => {
    const y = 204 + i * 62;
    out.push(rect(2, y, 296, 56, 'mc-ext', 6), ...text(150, y + 18, L(b), { width: 280, cls: 'mc-b' }), ...small(150, y + 40, L(m.rough), { width: 280, cls: 'mc-m' }));
  });
  return [out, 328];
}

// One risk and five ways to answer it, around it. ways: { name, does }, clockwise from the top.
export function fivefold(m, L) {
  need(m.ways.length === 5, 'five responses');
  const C = [150, 211]; // midway between the boxes above and below
  const at = [[150, 38], [235, 124], [222, 298], [78, 298], [65, 124]];
  const out = at.flatMap(([x, y]) => {
    const [dx, dy] = [x - C[0], y - C[1]];
    const l = Math.hypot(dx, dy);
    const far = dx ? 54 : l - 46; // the way to the top box is longer: the arrow goes between the other two
    const on = (d) => [C[0] + (dx / l) * d, C[1] + (dy / l) * d];
    return [line(...on(34), ...on(far - 8), 'mc-arc'), arrow(...on(far), dx, dy)];
  });
  out.push(poly([[126, 195], [146, 181], [170, 187], [182, 211], [168, 237], [138, 239], [118, 219]], 'mc-stone'), ...text(150, 211, '!', { cls: 'mc-big mc-on' }));
  at.forEach(([x, y], i) => {
    out.push(rect(x - 63, y - 38, 126, 76, 'mc-cell', 8), ...text(x, y - 20, L(m.ways[i].name), { width: 120, cls: 'mc-b' }));
    out.push(...small(x, y + 12, L(m.ways[i].does), { width: 116 }));
  });
  return [out, 340];
}
