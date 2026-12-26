// The model cards of Lean and flow: clocks, stacked bars, the drum and its rope, the best batch, the product wheel, tables
// and sheets. Same pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
// What can be worked out is worked out here from the data (the lowest cost, the total above takt, the shortest round).
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const plus = (list) => Array.isArray(list) && list.length > 0 && list.every((n) => Number.isFinite(n) && n > 0);
const disc = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const oval = (cx, cy, rx, ry, cls) => el('ellipse', { class: cls, cx, cy, rx, ry });
const curved = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.map(r1).join(' ')}`).join('');
// lines of handwriting, for a cell that anybody may fill in
const scrawl = (x, y, w, n) => Array.from({ length: n }, (_, i) => line(x, y + i * 12, x + w * (i % 2 ? 0.6 : 0.9), y + i * 12, 'mc-rule'));

// Clocks on one scale, a tick for every product, and under them one long bar on a scale of its own.
// clocks: { name, who, every }; whole: { name, value, wait }; unit is the same word in every language (s).
export function clocks(m, L) {
  need(plus(m.clocks.map((c) => c.every)), 'every: a time above 0');
  const span = Math.max(...m.clocks.map((c) => c.every)) * 4.15;
  const X = (v) => 6 + (290 * v) / span;
  const out = [];
  m.clocks.forEach((c, i) => {
    const y = 12 + i * 98;
    out.push(...text(2, y, L(c.name), { width: 160, anchor: 'start', cls: 'mc-b' }), ...text(298, y, L(c.who), { width: 140, anchor: 'end', cls: 'mc-m' }));
    out.push(line(2, y + 36, 298, y + 36, 'mc-axis'));
    for (let v = 0; v <= span; v += c.every) out.push(line(X(v), y + 25, X(v), y + 47, 'mc-ladder'), disc(X(v), y + 36, 4.5, i ? 'mc-head-on' : 'mc-head'));
    out.push(...text(X(c.every / 2), y + 53, `${c.every} ${m.unit}`, { width: 70, cls: 'mc-b' }));
  });
  const y = 12 + m.clocks.length * 98;
  out.push(...text(2, y, L(m.whole.name), { width: 160, anchor: 'start', cls: 'mc-b' }), ...text(298, y, L(m.whole.value), { width: 140, anchor: 'end', cls: 'mc-b' }));
  out.push(rect(2, y + 18, 296, 40, 'mc-cell', 3), ...text(150, y + 38, L(m.whole.wait), { width: 120, cls: 'mc-m' }));
  for (const x of [30, 88, 212, 270]) out.push(rect(x, y + 18, 3, 40, 'mc-head', 0));
  out.push(...small(2, y + 74, L(m.note), { width: 290, anchor: 'start', cls: 'mc-m' }));
  return [out, y + 86];
}

// Yamazumi: a pile of tasks per station, bottom up, with the takt line through all of them. What sticks out is coloured,
// and the emptiest station shows the room it has left. Everything in seconds, on one scale.
export function piles(m, L) {
  need(plus(m.piles.flat()) && plus([m.takt]) && m.piles.length === 4, 'four piles of task times above 0, and a takt');
  const sums = m.piles.map((p) => p.reduce((a, b) => a + b, 0));
  need(sums.some((s) => s > m.takt) && sums.some((s) => s < m.takt), 'one pile above takt and one below it');
  const [y0, w, pitch] = [288, 58, 74];
  const k = 238 / Math.max(...sums, m.takt);
  const X = (i) => 10 + i * pitch;
  const Y = (v) => y0 - v * k;
  const out = [];
  const words = [];
  m.piles.forEach((p, i) => {
    let at = 0;
    p.forEach((t, j) => {
      const h = t * k;
      const y = Y(at + t);
      out.push(rect(X(i), y + 1, w, h - 2, 'mc-node', 2));
      if (at + t > m.takt) out.push(rect(X(i), y + 1, w, (at + t - Math.max(at, m.takt)) * k - 1, 'mc-node-on', 2));
      const mid = at + t > m.takt ? (Y(m.takt) + Y(at)) / 2 : y + h / 2;
      if (!i && !j) words.push(...text(X(i) + w / 2, mid - 9, L(m.task), { width: w, cls: 'mc-b' }), ...small(X(i) + w / 2, mid + 9, `${t} ${m.unit}`, { width: w }));
      else words.push(...small(X(i) + w / 2, mid, `${t} ${m.unit}`, { width: w }));
      at += t;
    });
    words.push(...text(X(i) + w / 2, y0 + 13, String(i + 1), { cls: 'mc-b' }));
  });
  const over = sums.indexOf(Math.max(...sums));
  const least = sums.indexOf(Math.min(...sums));
  const free = (Y(m.takt) + Y(sums[least])) / 2;
  out.push(rect(X(least), Y(m.takt) + 4, w, Y(sums[least]) - Y(m.takt) - 6, 'mc-lost', 2), ...words, ...text(X(least) + w / 2, free, L(m.room), { width: w, cls: 'mc-m' }));
  out.push(line(2, y0, 298, y0, 'mc-axis'), line(2, Y(m.takt), 298, Y(m.takt), 'mc-stop'));
  out.push(...text(2, Y(m.takt) - 10, `${L(m.line)} ${m.takt} ${m.unit}`, { width: 90, anchor: 'start', cls: 'mc-b' }), ...text(X(over) + w / 2, Y(sums[over]) - 12, L(m.over), { width: 120, cls: 'mc-b' }));
  out.push(...text(150, y0 + 32, L(m.station), { width: 200, cls: 'mc-m' }));
  return [out, y0 + 42];
}

// Drum, buffer, rope: a row of steps, the narrow one in colour with its drum, the stock before it, the rope to the start.
export function rope(m, L) {
  const [y, h] = [112, 52];
  const mid = y + h / 2;
  const [nx, nw] = [166, 82];
  const cx = nx + nw / 2;
  const out = [];
  for (const [x, w] of [[2, 42], [62, 42], [266, 32]]) out.push(rect(x, y, w, h, 'mc-node', 4), ...[14, 26, 38].map((d) => line(x + 9, y + d, x + w - (d === 26 ? 16 : 9), y + d, 'mc-rule')));
  for (const [a, b] of [[44, 60], [104, 120], [248, 264]]) out.push(line(a + 1, mid, b - 6, mid, 'mc-arc'), arrow(b, mid, 1, 0));
  for (let i = 0; i < 3; i++) out.push(rect(122 + i * 13, y + 10, 10, h - 20, 'mc-ext-solid', 2));
  out.push(rect(nx, y, nw, h, 'mc-node-on', 4), ...small(cx, mid, L(m.neck), { width: nw, cls: 'mc-b mc-on' }));
  // the drum stands on the bottleneck
  out.push(path(`M${cx - 30} 62V94A30 9 0 0 0 ${cx + 30} 94V62Z`, 'mc-cell'), path(`M${cx - 30} 62V94A30 9 0 0 0 ${cx + 30} 94V62M${cx - 30} 66L${cx - 18} 100L${cx - 6} 71L${cx + 6} 102L${cx + 18} 70L${cx + 30} 94`, 'mc-ladder'), oval(cx, 62, 30, 9, 'mc-ext-solid'));
  out.push(line(cx - 4, 58, cx - 34, 36, 'mc-ladder'), line(cx + 4, 58, cx + 34, 36, 'mc-ladder'), disc(cx - 3, 59, 3.5, 'mc-head'), disc(cx + 3, 59, 3.5, 'mc-head'));
  out.push(...text(cx, 16, L(m.drum), { width: 140, cls: 'mc-b' }), ...text(140, y - 14, L(m.buffer), { width: 74, cls: 'mc-b' }));
  const low = y + h + 58;
  out.push(path(`M${cx} ${y + h + 2}V${low - 12}Q${cx} ${low} ${cx - 12} ${low}H35Q23 ${low} 23 ${low - 12}V${y + h + 12}`, 'mc-dash'), arrow(23, y + h + 3, 0, -1, 'mc-head-on', 11));
  out.push(...text(116, low + 14, L(m.rope), { width: 150, cls: 'mc-b' }), ...text(34, y + h + 24, L(m.release), { width: 150, anchor: 'start', cls: 'mc-m' }));
  return [out, low + 26];
}

// Two costs over the size of a batch and their sum: one falls (fall / x), one rises (rise * x). The lowest point of the sum
// is worked out: x = root(fall / rise), which is also where the two lines cross.
export function costs(m, L) {
  need(plus([m.fall, m.rise]), 'fall and rise: numbers above 0');
  const best = Math.sqrt(m.fall / m.rise);
  need(best > 15 && best < 70, 'the lowest point stands at the edge of the drawing');
  const [x0, x1, y0, y1] = [10, 292, 282, 34];
  const X = (v) => x0 + ((x1 - x0) * v) / 100;
  const Y = (v) => y0 + ((y1 - y0) * v) / 100;
  const total = (v) => m.fall / v + m.rise * v;
  const from = (f) => { let v = 1; while (f(v) > 100) v += 0.25; return v; };
  const run = (f) => { const a = from(f); return curved(Array.from({ length: 49 }, (_, i) => a + ((100 - a) * i) / 48).map((v) => [X(v), Y(f(v))])); };
  const out = [line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 6, 'mc-axis'), line(X(best), y0, X(best), Y(total(best)), 'mc-dash')];
  out.push(path(run((v) => m.fall / v), 'mc-run'), path(run((v) => m.rise * v), 'mc-arc'), path(run(total), 'mc-curve'));
  out.push(disc(X(best), Y(total(best)), 6, 'mc-dot-on'));
  out.push(...text(X(62), Y(total(62)) - 18, L(m.total), { width: 120, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(x1, Y(m.rise * 62) + 16, L(m.rising), { width: 130, anchor: 'end', cls: 'mc-b' }), ...text(x1, Y(m.fall / 66) - 15, L(m.falling), { width: 130, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(X(best), y0 + 18, L(m.best), { width: 140, cls: 'mc-b' }));
  out.push(...text(x0, 14, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m' }), ...text(x1, y0 + 38, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m' }));
  return [out, y0 + 50];
}

// The product wheel: a slice per product, as long as its run, a dark wedge for every changeover, read clockwise from the top.
// slices: { name, run, change, slow }, together 100; legend: what the three kinds are.
export function wheel(m, L) {
  need(plus(m.slices.flatMap((s) => [s.run, s.change])) && m.slices.reduce((n, s) => n + s.run + s.change, 0) === 100, 'runs and changeovers together are 100');
  const [cx, cy, R, r] = [150, 142, 124, 52];
  const at = (v, q) => { const a = (v / 50 - 0.5) * Math.PI; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; };
  const wedge = (a, b, cls) => { const big = b - a > 50 ? 1 : 0; return path(`M${at(a, R).map(r1).join(' ')}A${R} ${R} 0 ${big} 1 ${at(b, R).map(r1).join(' ')}L${at(b, r).map(r1).join(' ')}A${r} ${r} 0 ${big} 0 ${at(a, r).map(r1).join(' ')}Z`, cls); };
  const [out, words] = [[], []];
  let v = 0;
  for (const s of m.slices) {
    out.push(wedge(v, v + s.run, s.slow ? 'mc-ext' : 'mc-node-on'), wedge(v + s.run, v + s.run + s.change, 'mc-stripe'));
    words.push(...text(...at(v + s.run / 2, (R + r) / 2), s.name, { cls: s.slow ? 'mc-b' : 'mc-big mc-on' }));
    v += s.run + s.change;
  }
  // which way round: an arrow outside the rim
  const [a, b] = [at(3, R + 11), at(13, R + 11)];
  out.push(path(`M${a.map(r1).join(' ')}A${R + 11} ${R + 11} 0 0 1 ${b.map(r1).join(' ')}`, 'mc-arc'), arrow(...at(15.4, R + 11), 0.6, 0.8, 'mc-head', 12));
  out.push(...words, ...text(cx, cy - 11, L(m.round), { width: 96, cls: 'mc-b' }), ...text(cx, cy + 12, L(m.time), { width: 96, cls: 'mc-m' }));
  m.legend.forEach((l, i) => { const y = 290 + i * 23; out.push(rect(62, y - 8, 22, 16, ['mc-node-on', 'mc-ext', 'mc-stripe'][i], 2), ...text(94, y, L(l), { width: 200, anchor: 'start' })); });
  return [out, 290 + m.legend.length * 23 - 8];
}

// From-to table: the row is where you come from, the column where you go. A long time stands out (from the number long on),
// and the shortest round past every name is worked out and written below.
export function fromto(m, L) {
  const n = m.names.length;
  need(n === 3 && m.minutes.length === n && m.minutes.every((row, i) => row.length === n && row.every((v, j) => (i === j ? v === null : plus([v])))), 'three names, a row of three numbers for each, and null from a name to itself');
  const [x0, y0, w, h] = [82, 56, 72, 58];
  const out = [...text(298, 12, `${L(m.to)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }), ...text(2, y0 - 18, `${L(m.from)} ↓`, { width: 78, anchor: 'start', cls: 'mc-m' })];
  m.names.forEach((name, i) => {
    out.push(...text(x0 + (i + 0.5) * w, y0 - 18, L(name), { width: w, cls: 'mc-b' }), ...text(2, y0 + (i + 0.5) * h, L(name), { width: 76, anchor: 'start', cls: 'mc-b' }));
    m.minutes[i].forEach((v, j) => {
      const on = v !== null && v >= m.long;
      out.push(rect(x0 + j * w, y0 + i * h, w - 3, h - 3, v === null ? 'mc-lost' : on ? 'mc-cell-on' : 'mc-cell', 3));
      out.push(...text(x0 + (j + 0.5) * w - 1.5, y0 + (i + 0.5) * h - 1.5, v === null ? '–' : String(v), { cls: v === null ? 'mc-m' : on ? 'mc-big mc-on' : 'mc-big' }));
    });
  });
  const cost = (t) => t.reduce((s, a, i) => s + m.minutes[a][t[(i + 1) % n]], 0);
  const best = [[0, 1, 2], [0, 2, 1]].sort((a, b) => cost(a) - cost(b))[0];
  const y = y0 + n * h + 22;
  out.push(...text(150, y, L(m.round), { width: 290, cls: 'mc-m' }), ...text(150, y + 22, `${[...best, best[0]].map((i) => L(m.names[i])).join(' → ')}: ${cost(best)} min`, { width: 298, cls: 'mc-b' }));
  return [out, y + 34];
}

// A network of tasks: a box per task with its time, and an arrow for "must come before". tasks: { time, at: [column, row],
// after: numbers of the tasks before it }, numbered from 1 in the order of the data. Four columns, three rows.
export function network(m, L) {
  const [w, h, px, py] = [46, 58, 83, 72];
  const pos = m.tasks.map((t) => [2 + t.at[0] * px, 2 + t.at[1] * py]);
  need(plus(m.tasks.map((t) => t.time)), 'a task without a time');
  need(m.tasks.every((t) => (t.after || []).every((b) => m.tasks[b - 1] && m.tasks[b - 1].at[0] < t.at[0])), 'an arrow runs from left to right, from a task that is there');
  const out = [];
  m.tasks.forEach((t, i) => (t.after || []).forEach((b) => {
    // an arrow from another row leaves and lands on that side of the box, so that two arrows never share a point
    const off = Math.sign(pos[i][1] - pos[b - 1][1]) * 14;
    const [from, to] = [[pos[b - 1][0] + w + 1, pos[b - 1][1] + h / 2 + off], [pos[i][0] - 1, pos[i][1] + h / 2 - off]];
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
    const l = Math.hypot(dx, dy);
    out.push(line(...from, to[0] - (dx / l) * 8, to[1] - (dy / l) * 8, 'mc-arc'), arrow(...to, dx, dy, 'mc-head', 11));
  }));
  m.tasks.forEach((t, i) => {
    const [x, y] = pos[i];
    out.push(rect(x, y, w, h, 'mc-node', 5), ...text(x + w / 2, y + 20, String(i + 1), { cls: 'mc-big' }), ...small(x + w / 2, y + 43, `${t.time} ${m.unit}`, { width: w }));
  });
  const y = 2 * py + h + 34;
  out.push(rect(2, y - 13, 30, 26, 'mc-node', 4), ...text(17, y, '1', { cls: 'mc-b' }), ...text(40, y, L(m.task), { width: 90, anchor: 'start' }));
  out.push(...small(2, y + 28, `${m.tasks[0].time} ${m.unit}`, { width: 40, anchor: 'start' }), ...text(40, y + 28, L(m.time), { width: 90, anchor: 'start' }));
  out.push(line(142, y, 166, y, 'mc-arc'), arrow(174, y, 1, 0, 'mc-head', 11), ...text(184, y, L(m.before), { width: 114, anchor: 'start' }));
  return [out, y + 38];
}

const person = (x, y, cls = 'mc-stone', k = 1) => [disc(x, y - 17 * k, 9 * k, cls), path(`M${r1(x - 15 * k)} ${r1(y + 14 * k)}a${15 * k} ${20 * k} 0 0 1 ${30 * k} 0z`, cls)];
const SCENES = {
  // one worker and a sheet that says what, in which order, how long and with which outcome
  work: (x, y) => [...person(x - 36, y + 6), rect(x - 8, y - 34, 58, 62, 'mc-ext-solid', 3), ...[0, 1, 2, 3].flatMap((i) => [disc(x + 2, y - 23 + i * 13, 2.6, 'mc-head'), line(x + 10, y - 23 + i * 13, x + (i % 2 ? 32 : 41), y - 23 + i * 13, 'mc-rule')])],
  // two people, a request one way and an answer back
  link: (x, y) => [...person(x - 46, y + 6), ...person(x + 46, y + 6), line(x - 24, y - 10, x + 15, y - 10, 'mc-arc'), arrow(x + 24, y - 10, 1, 0, 'mc-head', 11), line(x + 24, y + 10, x - 15, y + 10, 'mc-arc'), arrow(x - 24, y + 10, -1, 0, 'mc-head', 11)],
  // one straight way past every step
  path: (x, y) => [line(x - 66, y, x + 56, y, 'mc-arc'), arrow(x + 66, y, 1, 0, 'mc-head', 12), ...[-44, -6, 32].map((d) => rect(x + d - 13, y - 14, 26, 28, 'mc-ext-solid', 3))],
  // a learner who tries, with a teacher beside him
  teach: (x, y) => [path(`M${x - 58} ${y - 16}A27 27 0 1 1 ${x - 50} ${y + 21}`, 'mc-arc'), arrow(x - 58.5, y + 15, -0.72, -0.7, 'mc-head', 12), ...person(x - 34, y + 5, 'mc-stone', 0.72), ...person(x + 40, y + 2, 'mc-ext-solid', 1.15)],
};
// Small scenes two by two, numbered: one per rule. panels: { scene, label, note }, note a word inside the scene.
export function scenes(m, L) {
  const [w, h] = [146, 150];
  const out = [];
  m.panels.forEach((p, i) => {
    need(SCENES[p.scene], `no scene ${p.scene}`);
    const [x, y] = [2 + (i % 2) * (w + 4), 2 + Math.floor(i / 2) * (h + 4)];
    out.push(rect(x, y, w, h, 'mc-cell'), ...text(x + 14, y + 17, String(i + 1), { cls: 'mc-big' }), ...SCENES[p.scene](x + w / 2, y + 70));
    if (p.note) out.push(...small(x + w / 2, y + 108, L(p.note), { width: w - 8, cls: 'mc-m' }));
    out.push(...text(x + w / 2, y + h - 18, L(p.label), { width: w - 8, cls: 'mc-b' }));
  });
  return [out, 2 + Math.ceil(m.panels.length / 2) * (h + 4)];
}

// Is / is not: a row per question, what is so next to what is not so, and in the last column what sets the two apart.
// rows: { label, cells }: one row may be filled in as an example, the others show handwriting.
export function contrast(m, L) {
  need(m.columns.length === 3 && m.rows.length === 4, 'three columns and four rows');
  const [x0, w, h, y0] = [70, 76.5, 64, 32];
  const out = [];
  m.columns.forEach((c, i) => out.push(...small(x0 + (i + 0.5) * w - 1.5, 14, L(c), { width: w, cls: 'mc-b' })));
  m.rows.forEach((row, k) => {
    const y = y0 + k * h;
    need(!row.cells || row.cells.length === 3, 'a filled row has three cells');
    out.push(...small(2, y + h / 2 - 2, L(row.label), { width: 66, anchor: 'start', cls: 'mc-b' }));
    m.columns.forEach((c, i) => {
      const x = x0 + i * w;
      const last = i === 2;
      out.push(rect(x, y, w - 3, h - 4, last ? (row.cells ? 'mc-cell-on' : 'mc-ext') : 'mc-cell', 3));
      if (row.cells) out.push(...small(x + w / 2 - 1.5, y + h / 2 - 2, L(row.cells[i]), { width: w - 8, cls: last ? 'mc-b mc-on' : '' }));
      else if (!last) out.push(...scrawl(x + 10, y + 19, w - 24, i ? 2 : 3));
      else out.push(...text(x + w / 2 - 1.5, y + h / 2 - 2, '?', { cls: 'mc-big' }));
    });
  });
  return [out, y0 + 4 * h];
}

// Sketches in the boxes of the sheet, inside x, y, w, h.
const SKETCH = {
  words: (x, y, w, h) => scrawl(x, y + 5, w, Math.max(1, Math.floor(h / 12))),
  bars: (x, y, w, h) => [line(x, y + h, x + w, y + h, 'mc-axis'), ...[0.95, 0.6, 0.4, 0.25].map((f, i) => rect(x + 8 + i * 30, y + h - h * f, 22, h * f, i ? 'mc-gap' : 'mc-head', 0))],
  goal: (x, y, w, h) => [line(x, y + h / 2, x + w - 26, y + h / 2, 'mc-arc'), arrow(x + w - 16, y + h / 2, 1, 0, 'mc-head', 11), disc(x + w - 7, y + h / 2, 6, 'mc-ext-solid')],
  bones: (x, y, w, h) => [line(x + 6, y + h / 2, x + w - 18, y + h / 2, 'mc-bone'), poly([[x + w, y + h / 2], [x + w - 18, y + h / 2 - 9], [x + w - 18, y + h / 2 + 9]], 'mc-head'), ...[0, 1, 2].flatMap((i) => [-1, 1].map((u) => line(x + 34 + i * 32, y + h / 2, x + 20 + i * 32, y + h / 2 + (u * h) / 2, 'mc-twig')))],
  gantt: (x, y, w, h) => [0, 1, 2].flatMap((i) => [line(x, y + 7 + (i * h) / 3, x + 26, y + 7 + (i * h) / 3, 'mc-rule'), rect(x + 36 + i * 28, y + 2 + (i * h) / 3, 32, 10, 'mc-head', 2)]),
  trend: (x, y, w, h) => [line(x, y + h, x + w, y + h, 'mc-axis'), line(x, y + h * 0.72, x + w, y + h * 0.72, 'mc-dash'), path(curved([[x + 4, y + 2], [x + w * 0.3, y + h * 0.2], [x + w * 0.6, y + h * 0.66], [x + w - 4, y + h * 0.8]]), 'mc-run')],
};
// One landscape sheet in two halves with its boxes in place. halves: { head, boxes: { label, sketch, part } }, part the share
// of the height; the boxes are numbered in reading order, down the left half and then down the right one.
export function a3(m, L) {
  need(m.halves.length === 2 && m.halves.every((s) => s.boxes.reduce((n, b) => n + b.part, 0) === 100), 'two halves, the boxes of each together 100');
  const [y0, h, w] = [28, 246, 146];
  const out = [rect(1, y0 - 3, 298, h + 4, 'mc-gap', 2), rect(1, y0 - 3, 298, h + 4, 'mc-frame', 2)];
  let n = 0;
  m.halves.forEach((half, i) => {
    const x = 3 + i * (w + 2);
    let y = y0;
    out.push(...text(x + w / 2, 11, L(half.head), { width: w, cls: 'mc-m' }));
    for (const b of half.boxes) {
      const bh = (h * b.part) / 100;
      need(SKETCH[b.sketch], `no sketch ${b.sketch}`);
      n += 1;
      out.push(rect(x, y, w, bh - 2, 'mc-cell', 1), ...small(x + 6, y + 12, `${n} ${L(b.label)}`, { width: w, anchor: 'start', cls: 'mc-b' }), ...SKETCH[b.sketch](x + 10, y + 25, w - 24, bh - 34));
      y += bh;
    }
  });
  return [out, y0 + h + 4];
}

// Bars on a time line. zones: { label, slots } from left to right, the middle one with its days numbered; bars: { from, to,
// label } in slots, each on a line of its own, its name on the side with the most room.
export function timeline(m, L) {
  const slots = m.zones.reduce((n, z) => n + z.slots, 0);
  need(m.zones.length === 3 && m.bars.every((b) => b.from >= 0 && b.from < b.to && b.to <= slots), 'three zones, and every bar inside them');
  const edge = [2, 66, 228, 298];
  const X = (s) => { let i = 0; let from = 0; while (i < 2 && s > from + m.zones[i].slots) { from += m.zones[i].slots; i += 1; } return edge[i] + ((s - from) / m.zones[i].slots) * (edge[i + 1] - edge[i]); };
  const [y0, h] = [62, 40];
  const end = y0 + m.bars.length * h;
  const out = m.zones.map((z, i) => rect(edge[i], 2, edge[i + 1] - edge[i], end, i === 1 ? 'mc-zone' : 'mc-lane', 3));
  m.zones.forEach((z, i) => {
    out.push(...text((edge[i] + edge[i + 1]) / 2, i === 1 ? 14 : 22, L(z.label), { width: edge[i + 1] - edge[i], cls: 'mc-b' }));
    if (i === 1) for (let d = 0; d < z.slots; d++) out.push(...small(edge[1] + (d + 0.5) * ((edge[2] - edge[1]) / z.slots), 40, String(d + 1), { cls: 'mc-m' }));
  });
  out.push(line(2, 54, 298, 54, 'mc-axis'));
  m.bars.forEach((b, k) => {
    const [a, c, y] = [X(b.from + 1e-6), X(b.to), y0 + k * h];
    const right = 298 - c > a;
    const inEvent = b.from >= m.zones[0].slots && b.to <= m.zones[0].slots + m.zones[1].slots;
    out.push(rect(a + 2, y + 5, c - a - 4, h - 12, inEvent ? 'mc-node-on' : 'mc-ext-solid', 3));
    out.push(...text(right ? c + 6 : a - 6, y + h / 2 - 1, L(b.label), { width: right ? 292 - c : a - 8, anchor: right ? 'start' : 'end', cls: 'mc-b' }));
  });
  return [out, end + 4];
}

// Steps in order, top to bottom, with a temporary measure beside them: from the step that starts it to the last step that
// still needs it. steps: { mark, label }; aside: { from, to, label } in numbers of steps, from 0.
export function ladder(m, L) {
  const [h, k] = [38, m.steps.length];
  need(k <= 9 && m.aside.from < m.aside.to && m.aside.to < k, 'at most nine steps, and the measure ends at one of them');
  const y = (i) => 2 + i * h;
  const out = [line(23, y(0) + 10, 23, y(k - 1) + 10, 'mc-arc')];
  const [a, b] = [y(m.aside.from), y(m.aside.to) + h - 4];
  out.push(rect(206, a, 92, b - a, 'mc-ext', 4), line(130, a + 17, 204, a + 17, 'mc-dash'));
  out.push(...text(252, (a + b) / 2, L(m.aside.label), { width: 88, cls: 'mc-b' }));
  m.steps.forEach((s, i) => {
    const on = i === m.aside.from;
    out.push(rect(2, y(i), 42, h - 4, on ? 'mc-gap' : 'mc-node-on', 5));
    if (on) out.push(rect(2, y(i), 42, h - 4, 'mc-ext', 5));
    out.push(...text(23, y(i) + h / 2 - 2, s.mark, { cls: on ? 'mc-b' : 'mc-b mc-on' }));
    const lab = text(52, y(i) + h / 2 - 2, L(s.label), { width: i >= m.aside.from && i <= m.aside.to ? 152 : 244, anchor: 'start', cls: 'mc-b' });
    out.push(...lab);
  });
  return [out, y(k)];
}

// From a vague problem to its root cause: a wide mouth, the steps that narrow it, the place where it starts, and below it the
// narrow part with a "why" at every step. wide, steps, place, whys, root: the names from top to bottom.
export function sieve(m, L) {
  need(m.steps.length === 2, 'two steps between the mouth and the place');
  const [cx, top, mid, low] = [150, 32, 180, 300];
  const out = [line(cx - 142, top, cx - 66, mid, 'mc-bone'), line(cx + 142, top, cx + 66, mid, 'mc-bone')];
  out.push(poly([[cx - 66, mid], [cx + 66, mid], [cx + 36, low], [cx - 36, low]], 'mc-zone'), line(cx - 66, mid, cx - 36, low, 'mc-bone'), line(cx + 66, mid, cx + 36, low, 'mc-bone'));
  out.push(oval(cx, top, 142, 24, 'mc-ext-solid'), ...text(cx, top, L(m.wide), { width: 230, cls: 'mc-b' }));
  m.steps.forEach((s, i) => out.push(line(cx, 62 + i * 46, cx, 70 + i * 46, 'mc-arc'), arrow(cx, 79 + i * 46, 0, 1), ...text(cx, 92 + i * 46, L(s), { width: 160, cls: 'mc-b' })));
  out.push(oval(cx, mid, 66, 27, 'mc-ext-solid'), ...text(cx, mid, L(m.place), { width: 104, cls: 'mc-b' }));
  for (let i = 0; i < 5; i++) { const x = 40 + i * 9; const y = 208 + i * 17; out.push(path(`M${x} ${y - 9}V${y}H${x + 38}`, 'mc-arc'), arrow(x + 48, y, 1, 0)); }
  out.push(...[0, 1, 2, 3].map((i) => line(cx - 34 + i * 5, 222 + i * 19, cx + 34 - i * 5, 222 + i * 19, 'mc-rule')));
  out.push(...text(220, 250, L(m.whys), { width: 78, anchor: 'start', cls: 'mc-b' }));
  out.push(arrow(cx, low + 14, 0, 1, 'mc-head', 13), rect(cx - 68, low + 17, 136, 36, 'mc-node-on', 6), ...text(cx, low + 35, L(m.root), { width: 134, cls: 'mc-b mc-on' }));
  return [out, low + 55];
}
