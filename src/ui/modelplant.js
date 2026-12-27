// The drawings of eng.itbasics and eng.industry40: who runs which layer, recovery after a failure, three copies, keys, a
// join, fan-out, a queue, a version number, the six checks, the clocks of a data chain, ETL and ELT, three stores, the data
// flow of twins, a star schema and overfitting. Same pencil and rules as modelshapes.js: data in, plain nodes out,
// colours through the mc- classes. What follows from the data is worked out here, and data that would draw something
// false is refused.
import { need, r1, el, path, line, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 };
const small = (x, y, label, o = {}) => text(x, y, label, { ...S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const bold = (x, y, label, o = {}) => text(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const dot = (cx, cy, cls = 'mc-dot-on', r = 5) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const num = (n, L) => String(Math.round(n * 10) / 10).replace('.', L({ nl: ',', en: '.' }));
const pathOf = (pts) => `M${pts.map((p) => p.map(r1).join(' ')).join('L')}`;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const down = (x, y1, y2, cls = 'mc-link') => [line(x, y1, x, y2 - 6, cls), arrow(x, y2, 0, 1, 'mc-head-m', 8)];
const right = (x1, x2, y, cls = 'mc-link') => [line(x1, y, x2 - 6, y, cls), arrow(x2, y, 1, 0, 'mc-head-m', 8)];

// Layers from top to bottom, one column a model. In column i the top mine[i] layers are yours, the rest the provider's.
export function whoruns(m, L) {
  need(m.layers.length === 3 && m.columns.length === 3 && m.mine.length === 3, 'three layers and three columns');
  need(m.mine.every((n) => n >= 0 && n <= 3), 'more own layers than there are layers');
  need(m.mine.every((n, i) => !i || n < m.mine[i - 1]), 'your part must get smaller');
  const out = m.columns.flatMap((c, i) => bold(52 + i * 98, 14, c));
  m.layers.forEach((l, j) => {
    const y = 32 + j * 90;
    out.push(...bold(150, y + 9, L(l), { width: 290, cls: 'mc-m' }));
    m.mine.forEach((n, i) => {
      const own = j < n;
      out.push(rect(4 + i * 98, y + 22, 96, 58, own ? 'mc-cell' : 'mc-cell-on', 5), ...bold(52 + i * 98, y + 51, L(own ? m.you : m.them), { width: 92, cls: own ? '' : 'mc-on' }));
    });
  });
  return [out, 302];
}

// One failure on a line of time, to scale. Above: what was lost since the last backup and how long it stood still. Below:
// the two limits from the failure, RPO back and RTO forward.
export function recovery(m, L) {
  need(m.lost > 0 && m.lost <= m.rpo, 'the data lost goes over the RPO');
  need(m.down > 0 && m.down <= m.rto, 'the time down goes over the RTO');
  const u = 280 / (m.rpo + m.rto);
  const zero = 10 + m.rpo * u;
  const [a, b] = [zero - m.lost * u, zero + m.down * u];
  const t = (n) => `${num(n, L)} ${L(m.unit)}`;
  const out = [line(4, 126, 296, 126, 'mc-axis'), arrow(299, 126, 1, 0, 'mc-head-m', 8)];
  out.push(rect(a, 86, zero - a, 34, 'mc-cell-on', 3), rect(zero, 86, b - zero, 34, 'mc-cell-on mc-bar', 3));
  out.push(...bold(zero - 8, 72, `${t(m.lost)} ${L(m.gone)}`, { width: 170, anchor: 'end' }), ...bold(zero + 8, 72, `${t(m.down)} ${L(m.still)}`, { width: 110, anchor: 'start' }));
  out.push(line(zero, 16, zero, 196, 'mc-stop'), ...bold(zero, 8, L(m.fail), { width: 120 }));
  out.push(dot(a, 126), ...small(Math.max(34, a), 146, L(m.last), { width: 90 }), dot(b, 126), ...small(Math.min(262, b), 146, L(m.up), { width: 90 }));
  out.push(rect(10, 196, m.rpo * u, 30, 'mc-cell', 3), rect(zero, 196, m.rto * u, 30, 'mc-cell', 3));
  out.push(...bold(10 + (m.rpo * u) / 2, 244, L(m.rpoName), { width: m.rpo * u }), ...small(10 + (m.rpo * u) / 2, 263, `≤ ${t(m.rpo)}`));
  out.push(...bold(zero + (m.rto * u) / 2, 244, L(m.rtoName), { width: m.rto * u + 20 }), ...small(zero + (m.rto * u) / 2, 263, `≤ ${t(m.rto)}`));
  return [out, 274];
}

const disk = (x, y) => [path(`M${x - 16} ${y - 12}v24c0 9 32 9 32 0v-24`, 'mc-frame'), el('ellipse', { class: 'mc-frame', cx: x, cy: y - 12, rx: 16, ry: 6 })];
const tape = (x, y) => [rect(x - 22, y - 14, 44, 28, 'mc-frame', 3), dot(x - 9, y, 'mc-head-m', 6), dot(x + 9, y, 'mc-head-m', 6)];

// Three copies: those in the building inside the house, the others outside. The three numbers below are counted.
export function copies(m, L) {
  need(m.copies.length === 3, 'three copies');
  const kinds = new Set(m.copies.map((c) => c.on)).size;
  const away = m.copies.filter((c) => c.away);
  need(kinds >= 2, 'at least two kinds of storage');
  need(away.length === 1, 'one copy outside the building');
  const out = [path('M6 46L88 8L170 46V236H6Z', 'mc-cell'), ...bold(88, 50, L(m.building), { width: 150, cls: 'mc-m' })];
  const put = (c, x, y) => out.push(...(c.on === 'tape' ? tape : disk)(x, y), ...bold(x, y + 40, L(c.name), { width: 112 }));
  m.copies.filter((c) => !c.away).forEach((c, i) => put(c, 88, 90 + i * 88));
  put(away[0], 236, 128);
  [3, kinds, away.length].forEach((n, i) => {
    const x = 50 + i * 100;
    out.push(...text(x, 264, String(n), { cls: 'mc-big' }), ...small(x, 300, L(m.counts[i]), { width: 92 }));
  });
  return [out, 326];
}

// A small table: a name, a head row, rows. widths: of the columns. marked(r, c): the cells in colour.
function table(x, y, t, widths, L, marked = () => false) {
  const out = [...bold(x, y + 8, L(t.name), { width: 200, anchor: 'start' })];
  [t.heads.map(L), ...t.rows].forEach((row, r) => {
    let at = x;
    row.forEach((v, c) => {
      const on = r > 0 && marked(r - 1, c);
      out.push(rect(at, y + 20 + r * 26, widths[c], 26, on ? 'mc-cell-on' : r ? 'mc-gap mc-edge' : 'mc-cell', 0), rect(at, y + 20 + r * 26, widths[c], 26, 'mc-lane', 0));
      out.push(...small(at + widths[c] / 2, y + 33 + r * 26, String(v), { width: widths[c] + 6, cls: on ? 'mc-b mc-on' : r ? '' : 'mc-m' }));
      at += widths[c];
    });
  });
  return out;
}

// Two tables: the first column of the upper one is its primary key, the second column of the lower one points to it.
export function keys(m, L) {
  const ids = m.one.rows.map((r) => r[0]);
  need(new Set(ids).size === ids.length, 'a primary key is unique');
  need(m.many.rows.every((r) => ids.includes(r[1])), 'a foreign key that names no row');
  const key = m.many.rows[0][1];
  const top = ids.indexOf(key);
  const out = [...table(2, 0, m.one, [112, 100], L, (r, c) => r === top && c === 0)];
  const y2 = 156;
  out.push(...table(2, y2, m.many, [56, 112, 72], L, (r, c) => r === 0 && c === 1));
  const [from, to] = [y2 + 59, 59 + top * 26];
  out.push(path(`M242 ${from}H270V${to}H222`, 'mc-arc'), arrow(214, to, -1, 0));
  const end = y2 + 20 + 26 * (m.many.rows.length + 1);
  const under = 20 + 26 * (m.one.rows.length + 1);
  out.push(...bold(80, under + 16, `↑ ${L(m.pk)}`, { width: 200 }), ...bold(114, end + 16, `↑ ${L(m.fk)}`, { width: 200 }));
  return [out, end + 30];
}

// Two tables put together on the machine. A row of the first one without a match drops out, and the totals show it.
export function joinrows(m, L) {
  const names = new Map(m.right.rows);
  const kept = m.left.rows.filter((r) => names.has(r[0]));
  const gone = m.left.rows.filter((r) => !names.has(r[0]));
  need(gone.length > 0 && kept.length > 0, 'the picture needs a row without a match and rows with one');
  const total = (rows) => sum(rows.map((r) => r[1]));
  const out = [...table(2, 0, m.left, [64, 60], L, (r) => !names.has(m.left.rows[r][0])), ...table(160, 0, m.right, [68, 70], L)];
  const y = 20 + 26 * (m.left.rows.length + 1) + 12;
  out.push(...bold(2, y + 4, `${L(m.before)}: ${total(m.left.rows)} ${L(m.unit)}`, { width: 290, anchor: 'start' }), ...down(150, y + 14, y + 36));
  const res = { name: m.result, heads: [m.right.heads[1], m.left.heads[1]], rows: kept.map((r) => [names.get(r[0]), r[1]]) };
  out.push(...table(70, y + 40, res, [96, 64], L));
  const z = y + 40 + 20 + 26 * (kept.length + 1);
  out.push(...bold(150, z + 18, `${L(m.result)}: ${total(kept)} ${L(m.unit)}`, { width: 290 }));
  out.push(rect(2, z + 34, 296, 28, 'mc-halt', 5), ...bold(150, z + 48, `${gone[0][0]}: ${total(gone)} ${L(m.unit)} ${L(m.gone)}`, { width: 290 }));
  return [out, z + 64];
}

// Every stop joined to every operator: the grid has stops times operators rows, and the sum grows with the operators.
export function fanout(m, L) {
  const [k, n] = [m.operators.length, m.stops.length];
  need(k >= 2 && k <= 3 && n >= 2 && n <= 4, 'two or three operators and two to four stops');
  const w = 210 / k;
  const out = [...bold(188, 12, L(m.opName), { width: 200, cls: 'mc-m' })];
  m.operators.forEach((o, i) => out.push(rect(84 + i * w, 24, w - 4, 30, 'mc-cell', 4), ...small(84 + i * w + (w - 4) / 2, 39, o)));
  m.stops.forEach((v, j) => {
    const y = 62 + j * 40;
    out.push(rect(2, y, 78, 34, 'mc-cell', 4), ...small(41, y + 17, `${L(m.stopName)} ${j + 1}`, { width: 76 }));
    for (let i = 0; i < k; i++) out.push(rect(84 + i * w, y, w - 4, 34, 'mc-cell-on', 4), ...bold(84 + i * w + (w - 4) / 2, y + 17, `${v} ${L(m.unit)}`, { cls: 'mc-on' }));
  });
  const y = 62 + n * 40 + 14;
  out.push(...bold(150, y, `${L(m.rowsName)}: ${n} × ${k} = ${n * k}`, { width: 290 }));
  out.push(rect(2, y + 18, 146, 56, 'mc-cell', 6), ...bold(75, y + 34, L(m.real), { width: 140 }), ...text(75, y + 57, `${sum(m.stops)} ${L(m.unit)}`, { cls: 'mc-big' }));
  out.push(rect(152, y + 18, 146, 56, 'mc-halt', 6), ...bold(225, y + 34, L(m.joined), { width: 140 }), ...text(225, y + 57, `${sum(m.stops) * k} ${L(m.unit)}`, { cls: 'mc-big' }));
  return [out, y + 76];
}

// Above: the sender waits for a receiver that is down. Below: the messages wait in a queue and the sender goes on.
export function mailtray(m, L) {
  need(m.waiting >= 1 && m.waiting <= 5, '1 to 5 messages waiting');
  const box = (x, y, name, note, cls = 'mc-node') => [rect(x, y, 76, 54, cls, 6), ...bold(x + 38, y + 18, name), ...small(x + 38, y + 39, note, { width: 74 })];
  const out = [...bold(2, 14, L(m.sync), { width: 200, anchor: 'start' })];
  out.push(...box(2, 30, m.sender, L(m.waits)), ...right(80, 220, 57), ...box(222, 30, m.receiver, L(m.down), 'mc-ext'));
  out.push(line(2, 104, 298, 104, 'mc-thin'), ...bold(2, 124, L(m.async), { width: 200, anchor: 'start' }));
  out.push(...box(2, 140, m.sender, L(m.goes)), ...right(80, 98, 167), rect(100, 138, 100, 58, 'mc-zone', 6));
  for (let i = 0; i < m.waiting; i++) {
    const x = 106 + i * (88 / m.waiting);
    out.push(rect(x, 153, 88 / m.waiting - 4, 28, 'mc-node-on', 2), path(`M${r1(x + 3)} 155l${r1((88 / m.waiting - 10) / 2)} 10l${r1((88 / m.waiting - 10) / 2)} -10Z`, 'mc-gap'));
  }
  out.push(...bold(150, 212, L(m.queue), { width: 100 }), line(202, 167, 218, 167, 'mc-dash'), ...box(222, 140, m.receiver, L(m.down), 'mc-ext'));
  return [out, 226];
}

// A version number cut in three, what each number stands for, and the next version after a change of that kind.
export function semver(m, L) {
  const v = m.version;
  need(v.length === 3 && v.every((n) => Number.isInteger(n) && n >= 0), 'three whole numbers');
  const out = [...text(150, 26, v.join('.'), { cls: 'mc-big', width: 200 })];
  v.forEach((n, i) => {
    const y = 56 + i * 88;
    const next = v.map((x, j) => (j < i ? x : j === i ? x + 1 : 0)).join('.');
    out.push(rect(2, y, 76, 78, 'mc-cell-on', 6), ...text(40, y + 28, String(n), { cls: 'mc-big mc-on' }), ...small(40, y + 58, m.names[i], { cls: 'mc-b mc-on' }));
    out.push(...bold(88, y + 24, L(m.what[i]), { width: 212, anchor: 'start' }));
    out.push(...small(88, y + 60, `${L(m.next)}: `, { width: 90, anchor: 'start', cls: 'mc-m' }), ...bold(180, y + 60, next, { anchor: 'start' }));
  });
  return [out, 56 + 3 * 88 - 8];
}

const SIGNS = {
  empty: (x, y) => [rect(x - 14, y - 9, 28, 18, 'mc-lost', 2)],
  twice: (x, y) => [rect(x - 15, y - 11, 22, 16, 'mc-frame', 2), rect(x - 7, y - 3, 22, 16, 'mc-gap', 2), rect(x - 7, y - 3, 22, 16, 'mc-frame', 2)],
  clock: (x, y) => [el('circle', { class: 'mc-frame', cx: x, cy: y, r: 13 }), path(`M${x} ${y - 8}V${y}H${x + 7}`, 'mc-frame')],
  range: (x, y) => [path(`M${x - 16} ${y - 9}V${y + 9}M${x + 6} ${y - 9}V${y + 9}M${x - 16} ${y}H${x + 6}`, 'mc-frame'), dot(x + 15, y, 'mc-head-m', 4)],
  target: (x, y) => [el('circle', { class: 'mc-frame', cx: x, cy: y, r: 13 }), el('circle', { class: 'mc-frame', cx: x, cy: y, r: 6 }), dot(x, y, 'mc-head-m', 2)],
  differ: (x, y) => [path(`M${x - 11} ${y - 4}H${x + 11}M${x - 11} ${y + 4}H${x + 11}M${x + 6} ${y - 11}L${x - 6} ${y + 11}`, 'mc-frame')],
};
// One record and the six questions to put to it, two by three.
export function sixchecks(m, L) {
  need(m.checks.length === 6, 'six checks');
  need(m.checks.every(([s]) => SIGNS[s]), 'no such sign');
  const out = [rect(2, 2, 296, 40, 'mc-node-on', 6), ...bold(150, 22, L(m.record), { width: 290, cls: 'mc-on' }), line(150, 42, 150, 52, 'mc-link')];
  m.checks.forEach(([s, name], i) => {
    const [x, y] = [2 + (i % 2) * 150, 54 + Math.floor(i / 2) * 90];
    out.push(rect(x, y, 146, 84, 'mc-cell', 6), ...SIGNS[s](x + 73, y + 30), ...bold(x + 73, y + 64, L(name), { width: 140 }));
  });
  return [out, 320];
}

const clock = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
const since = (from, to) => (to - from + 24) % 24;
// Five steps in a chain with the clock at which the newest data pass each, and their age at the meeting.
export function chainclock(m, L) {
  need(m.steps.length === 5, 'five steps');
  const start = m.steps[0][1];
  const spans = m.steps.map(([, h]) => since(start, h));
  need(spans.every((v, i) => !i || v >= spans[i - 1]), 'a step before the one above it');
  const age = since(start, m.meet);
  need(age > spans[4], 'the meeting comes after the last step');
  const out = [];
  m.steps.forEach(([name, h], i) => {
    const y = 2 + i * 54;
    out.push(rect(2, y, 206, 40, 'mc-cell', 5), ...bold(105, y + 20, L(name), { width: 200 }), ...bold(254, y + 20, clock(h)));
    out.push(...down(105, y + 40, y + 54));
  });
  out.push(rect(2, 272, 206, 40, 'mc-node-on', 5), ...bold(105, 292, L(m.meeting), { width: 200, cls: 'mc-on' }), ...bold(254, 292, clock(m.meet)));
  out.push(...text(150, 336, `${num(age, L)} ${L(m.unit)} ${L(m.age)}`, { cls: 'mc-big', width: 290 }));
  return [out, 350];
}

// Two orders of the same three steps. The platform begins where the data are loaded into it.
export function elt(m, L) {
  need(m.ways.every(([, o]) => o.length === 3 && o[0] === 'e' && o.includes('t') && o.includes('l')), 'extract first, then transform and load');
  const WORD = { e: 'extract', t: 'transform', l: 'load' };
  const out = [];
  m.ways.forEach(([name, order], k) => {
    const top = k * 140;
    const from = order.indexOf('l') * 102;
    out.push(...bold(2, top + 13, name, { anchor: 'start' }));
    if (order === 'elt') out.push(...bold((from + 298) / 2, top + 128, L(m.raw), { width: 190 })); // under the platform that keeps it
    out.push(rect(from, top + 28, 298 - from, 82, 'mc-ext', 8), ...small((from + 298) / 2, top + 98, L(m.platform), { width: 298 - from, cls: 'mc-m' }));
    [...order].forEach((c, i) => {
      const x = 7 + i * 102;
      out.push(rect(x, top + 38, 80, 40, c === 't' ? 'mc-node-on' : 'mc-node', 5), ...small(x + 40, top + 58, WORD[c], { width: 90, cls: c === 't' ? 'mc-b mc-on' : 'mc-b' }));
      if (i) out.push(arrow(x - 9, top + 58, 1, 0, 'mc-head-m', 11));
    });
  });
  return [out, 282];
}

// Shelves with boxes, a pool with files of all kinds, and shelves standing over such a pool.
const shelves = (y) => [0, 1].flatMap((r) => [...[0, 1, 2, 3].map((c) => rect(14 + c * 29, y + 8 + r * 28, 25, 21, 'mc-cell-on', 2)), line(10, y + 31 + r * 28, 132, y + 31 + r * 28, 'mc-axis')]);
const pool = (y) => [rect(10, y, 122, 40, 'mc-band', 16), rect(24, y + 9, 16, 20, 'mc-gap', 2), dot(62, y + 22, 'mc-gap', 10), path(`M80 ${y + 30}l11 -20l11 20Z`, 'mc-gap'), path(`M108 ${y + 20}q5 -10 10 0t10 0`, 'mc-arc')];
export function stores(m, L) {
  need(m.three.length === 3, 'three stores');
  const art = [shelves(16), pool(120), [...shelves(206), ...pool(268)]];
  const out = art.flat();
  [40, 140, 258].forEach((y, i) => out.push(...bold(220, y - 12, m.three[i][0], { width: 150 }), ...small(220, y + 16, L(m.three[i][1]), { width: 150 })));
  out.push(line(2, 94, 298, 94, 'mc-thin'), line(2, 188, 298, 188, 'mc-thin'));
  return [out, 312];
}

// The real line on the left, three models on the right: no data, data put in once (dashed), or data all the time.
export function feeds(m, L) {
  need(m.rows.map((r) => r[1]).join() === 'none,once,live', 'the rows are none, once, live');
  const out = [rect(2, 2, 80, 300, 'mc-node-on', 8), ...bold(42, 152, L(m.real), { width: 70, cls: 'mc-on' })];
  m.rows.forEach(([name, feed, note], i) => {
    const y = 14 + i * 100;
    out.push(rect(182, y, 116, 76, 'mc-cell', 6), ...bold(240, y + 38, L(name), { width: 108 }), ...small(132, y + 22, L(note), { width: 94 }));
    if (feed === 'none') return;
    out.push(line(84, y + 44, 170, y + 44, feed === 'once' ? 'mc-dash' : 'mc-arc'), arrow(180, y + 44, 1, 0, feed === 'once' ? 'mc-head-on' : 'mc-head', 11));
  });
  return [out, 304];
}

// A fact table in the middle with four dimension tables around it.
export function star(m, L) {
  need(m.dims.length === 4, 'four dimensions');
  const at = [[4, 2], [186, 2], [4, 222], [186, 222]];
  const out = [];
  at.forEach(([x, y]) => out.push(line(x < 100 ? 96 : 204, y < 100 ? 98 : 178, x < 100 ? 66 : 234, y < 100 ? 58 : 222, 'mc-link')));
  at.forEach(([x, y], i) => out.push(rect(x, y, 110, 56, 'mc-cell', 6), ...bold(x + 55, y + 28, L(m.dims[i]), { width: 104 })));
  out.push(rect(78, 98, 144, 80, 'mc-node-on', 8), ...bold(150, 124, L(m.fact), { width: 138, cls: 'mc-on' }), ...small(150, 154, L(m.events), { width: 138, cls: 'mc-on' }));
  out.push(...bold(150, 300, L(m.dim), { width: 290, cls: 'mc-m' }));
  return [out, 312];
}

// The same dots twice: a straight line fitted through the dots seen, and a line through every one of them. Below each:
// how far the dots seen and new dots lie from the line, on average, in the units of the data.
export function overfit(m, L) {
  const seen = [...m.seen].sort((a, b) => a[0] - b[0]);
  need(seen.length > 2 && m.fresh.length > 2 && [...seen, ...m.fresh].every((p) => p.every((v) => v >= 0 && v <= 100)), 'points from 0 to 100');
  const mean = (i) => sum(seen.map((p) => p[i])) / seen.length;
  const [mx, my] = [mean(0), mean(1)];
  const slope = sum(seen.map((p) => (p[0] - mx) * (p[1] - my))) / sum(seen.map((p) => (p[0] - mx) ** 2));
  const fit = (x) => my + slope * (x - mx);
  const chase = (x) => {
    const i = Math.max(1, seen.findIndex((p) => p[0] >= x));
    const [a, b] = [seen[i - 1], seen[i]];
    return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  };
  need(m.fresh.every((p) => p[0] >= seen[0][0] && p[0] <= seen.at(-1)[0]), 'a new dot outside the range seen');
  const miss = (f, pts) => Math.round(sum(pts.map((p) => Math.abs(p[1] - f(p[0])))) / pts.length);
  need(miss(chase, m.fresh) > miss(fit, m.fresh), 'the chasing line is not worse on new dots');
  need(miss(fit, m.fresh) >= miss(fit, seen), 'the calm line does better on new dots than on the ones it learned from');
  const out = [];
  [[m.calm, fit, [seen[0][0], seen.at(-1)[0]].map((x) => [x, fit(x)])], [m.chase, chase, seen]].forEach(([title, f, pts], i) => {
    const x0 = 2 + i * 150;
    const at = ([x, y]) => [x0 + 6 + 1.34 * x, 190 - 1.4 * y];
    out.push(rect(x0, 44, 146, 150, 'mc-zone', 4), ...bold(x0 + 73, 20, L(title), { width: 140 }), path(pathOf(pts.map(at)), 'mc-arc'));
    for (const p of seen) out.push(dot(...at(p), 'mc-head', 4.5));
    for (const p of m.fresh) out.push(dot(...at(p), 'mc-ghost', 4));
    out.push(...bold(x0 + 73, 240, `${L(m.seenName)}: ${miss(f, seen)}`), ...bold(x0 + 73, 262, `${L(m.freshName)}: ${miss(f, m.fresh)}`));
  });
  out.push(...small(150, 217, L(m.miss), { width: 290, cls: 'mc-m' }));
  out.push(dot(56, 292, 'mc-head', 4.5), ...small(66, 292, L(m.seenName), { anchor: 'start' }), dot(188, 292, 'mc-ghost', 4), ...small(198, 292, L(m.freshName), { anchor: 'start' }));
  return [out, 304];
}
