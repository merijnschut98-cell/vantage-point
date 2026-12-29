// The model cards that are a chart, a table or a map: tiles, swimlanes, a pareto, a fork, scatter plots and a sheet.
// Same pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { W, need, r1, el, path, line, rect, arrow, wrap, text } from './modeldraw.js';

// A small sign per tile, around a middle point.
const box = (x, y, cls = 'mc-ladder') => rect(x, y, 12, 11, cls, 1);
const SIGNS = {
  truck: (x, y) => [path(`M${x - 22} ${y - 13}H${x + 4}V${y + 8}H${x - 22}ZM${x + 4} ${y - 6}H${x + 13}L${x + 21} ${y + 1}V${y + 8}H${x + 4}Z`, 'mc-ladder'), ...[x - 12, x + 11].map((cx) => el('circle', { class: 'mc-ext-solid', cx, cy: y + 10, r: 5 }))],
  pile: (x, y) => [box(x - 6, y - 17), box(x - 13, y - 4), box(x + 1, y - 4), box(x - 20, y + 9), box(x - 6, y + 9), box(x + 8, y + 9)],
  walk: (x, y) => [el('circle', { class: 'mc-head', cx: x + 3, cy: y - 13, r: 4.5 }), path(`M${x + 1} ${y - 5}L${x - 1} ${y + 6}L${x - 9} ${y + 17}M${x - 1} ${y + 6}L${x + 7} ${y + 10}L${x + 8} ${y + 18}M${x + 1} ${y - 4}L${x - 9} ${y + 2}M${x + 1} ${y - 4}L${x + 11} ${y + 1}`, 'mc-ladder')],
  clock: (x, y) => [el('circle', { class: 'mc-ladder', cx: x, cy: y, r: 16 }), path(`M${x} ${y - 10}V${y}L${x + 7} ${y + 4}`, 'mc-ladder')],
  extra: (x, y) => [box(x - 32, y - 5, 'mc-head'), ...[-15, 2, 19].map((d) => rect(x + d, y - 5, 12, 11, 'mc-ext', 1))],
  twice: (x, y) => [rect(x - 14, y - 17, 28, 34, 'mc-ladder', 2), path(`M${x - 7} ${y - 6}l4 4l8 -8M${x - 7} ${y + 7}l4 4l8 -8`, 'mc-ladder')],
  cross: (x, y) => [rect(x - 15, y - 15, 30, 30, 'mc-ladder', 2), path(`M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`, 'mc-ladder')],
  bulb: (x, y) => [path(`M${x - 5} ${y + 8}C${x - 5} ${y + 2} ${x - 12} ${y} ${x - 12} ${y - 7}A12 12 0 0 1 ${x + 12} ${y - 7}C${x + 12} ${y} ${x + 5} ${y + 2} ${x + 5} ${y + 8}ZM${x - 4} ${y + 13}H${x + 4}M${x - 2} ${y + 17}H${x + 2}`, 'mc-ladder')],
};

// Equal parts of one list, two by two: no arrows and no levels. tiles: { label, sign, later }; later: a word under the
// name of a part that joined the list afterwards.
export function tiles(m, L) {
  const [w, h, gap] = [146, 82, 4];
  const out = [];
  m.tiles.forEach((t, i) => {
    need(SIGNS[t.sign], `no sign ${t.sign}`);
    const [x, y] = [2 + (i % 2) * (w + gap), 2 + Math.floor(i / 2) * (h + gap)];
    out.push(rect(x, y, w, h, t.later ? 'mc-ext' : 'mc-cell'), ...SIGNS[t.sign](x + w / 2, y + (t.later ? 23 : 28)));
    out.push(...text(x + w / 2, y + (t.later ? 53 : 65), L(t.label), { width: w - 8, cls: 'mc-b' }));
    if (t.later) out.push(...text(x + w / 2, y + 70, L(t.later), { width: w - 8, cls: 'mc-s mc-m', font: 13 }));
  });
  return [out, 4 + Math.ceil(m.tiles.length / 2) * (h + gap) - gap];
}

const hourglass = (x, y) => [el('circle', { class: 'mc-warn', cx: x, cy: y, r: 10 }), path(`M${x - 5} ${y - 6}H${x + 5}L${x - 5} ${y + 6}H${x + 5}Z`, 'mc-head-on')];

// A swimlane map: a lane per person or department, the steps from left to right. Every arrow goes to another lane, and a
// crossing gets an hourglass, because work waits there. steps: { lane: number of the lane, label }; wait: what the sign means.
export function lanes(m, L) {
  const [h, bw, bh] = [Math.min(82, 328 / m.lanes.length), 80, 34];
  need(m.steps.every((s) => m.lanes[s.lane]), 'a step in a lane that is not there');
  need(m.steps.every((s, i) => !i || s.lane !== m.steps[i - 1].lane), 'a step in the same lane as the one before');
  const pitch = (W - 24 - bw) / (m.steps.length - 1);
  const [arrows, marks, boxes] = [[], [], []];
  const at = m.steps.map((s, i) => [18 + i * pitch, 2 + s.lane * h + h - bh - 22]);
  const out = m.lanes.flatMap((l, i) => [rect(2, 2 + i * h, W - 4, h - 3, i % 2 ? 'mc-gap' : 'mc-zone', 4), rect(2, 2 + i * h, W - 4, h - 3, 'mc-lane', 4), ...text(9, 13 + i * h, L(l), { width: 200, anchor: 'start', cls: 'mc-m mc-s', font: 13 })]);
  m.steps.forEach((s, i) => {
    const [x, y] = at[i];
    boxes.push(rect(x, y, bw, bh, 'mc-node-on', 4), ...text(x + bw / 2, y + bh / 2, L(s.label), { width: bw, cls: 'mc-b mc-s mc-on', font: 13 }));
    const next = m.steps[i + 1];
    if (!next) return;
    const down = next.lane > s.lane;
    const nx = at[i + 1][0] + bw / 2;
    const end = at[i + 1][1] + (down ? 0 : bh);
    arrows.push(path(`M${r1(x + bw)} ${r1(y + bh / 2)}H${r1(nx)}V${r1(end - (down ? 8 : -8))}`, 'mc-arc'), arrow(nx, end, 0, down ? 1 : -1));
    marks.push(...hourglass(nx, 2 + Math.max(s.lane, next.lane) * h - 1.5));
  });
  const y = 2 + m.lanes.length * h + 14;
  return [[...out, ...arrows, ...boxes, ...marks, ...hourglass(15, y), ...text(34, y, L(m.wait), { width: 260, anchor: 'start' })], y + 14];
}

// Pareto: bars from high to low on the left scale (0 to the total), the added share on the right scale (0 to 100%), so the
// line starts at the top of the first bar. bars: the counts; few: how many of them are the vital few.
export function pareto(m, L) {
  const total = m.bars.reduce((a, b) => a + b, 0);
  need(m.bars.every((n, i) => n > 0 && (!i || n <= m.bars[i - 1])), 'the bars go from high to low');
  need(m.few >= 1 && m.few < m.bars.length, 'few: at least one bar, and not all of them');
  const [base, high] = [270, 226];
  const slot = (W - 20) / m.bars.length;
  const X = (i) => 12 + (i + 0.5) * slot;
  const out = [line(4, base - high - 8, 4, base, 'mc-axis'), line(4, base, 296, base, 'mc-axis'), line(296, base - high - 8, 296, base, 'mc-axis')];
  let sum = 0;
  const points = [];
  const labels = [];
  m.bars.forEach((n, i) => {
    const bh = (high * n) / total;
    const on = i < m.few;
    sum += n;
    const y = base - (high * sum) / total;
    out.push(rect(X(i) - slot / 2 + 2, base - bh, slot - 4, bh, on ? 'mc-cell-on' : 'mc-cell', 0));
    const inside = bh >= 22;
    labels.push(...text(X(i), base - bh + (inside ? 11 : -9), String(n), { width: slot, cls: `mc-s${on && inside ? ' mc-on' : ''}`, font: 13 }));
    points.push([X(i), y]);
    labels.push(...text(X(i) + 4, y - 12, `${Math.round((100 * sum) / total)}%`, { width: 60, anchor: 'end', cls: i === m.few - 1 ? 'mc-b' : 'mc-s', font: i === m.few - 1 ? 14 : 13 }));
  });
  out.push(path(`M${points.map((p) => p.map(r1).join(' ')).join('L')}`, 'mc-run'), ...points.map(([x, y]) => el('circle', { class: 'mc-run-dot', cx: r1(x), cy: r1(y), r: 4 })), ...labels);
  const group = (a, b, label, on) => {
    const [x0, x1] = [X(a) - slot / 2 + 3, X(b) + slot / 2 - 3];
    out.push(path(`M${r1(x0)} ${base + 7}V${base + 14}H${r1(x1)}V${base + 7}`, on ? 'mc-ladder' : 'mc-frame'), ...text((x0 + x1) / 2, base + 32, L(label), { width: x1 - x0 + 4, cls: on ? 'mc-b' : 'mc-m', from: 'top' }));
  };
  group(0, m.few - 1, m.vital, true);
  group(m.few, m.bars.length - 1, m.rest, false);
  out.push(...text(2, 10, `${L(m.y)} ↑`, { width: 120, anchor: 'start', cls: 'mc-m' }), ...text(298, 10, `${L(m.share)} ↑`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  return [out, base + 56];
}

// One thing pushes two others, and those two move together without one causing the other: the dashed line.
export function fork(m, L) {
  const out = [...text(150, 12, L(m.role), { width: 280, cls: 'mc-m' })];
  const x = [2, 160];
  for (const [i, a] of [[0, 104], [1, 196]]) {
    const to = [x[i] + 69, 176];
    const [dx, dy] = [to[0] - a, to[1] - 88];
    out.push(line(a, 88, to[0] - dx * 0.09, to[1] - dy * 0.09, 'mc-arc'), arrow(...to, dx, dy, 'mc-head', 13));
  }
  out.push(rect(74, 28, 152, 60, 'mc-node-on', 30), ...text(150, 58, L(m.top), { width: 136, cls: 'mc-b mc-on' }));
  m.pair.forEach((p, i) => out.push(rect(x[i], 180, 138, 66, 'mc-cell'), ...text(x[i] + 69, 213, L(p), { width: 134, cls: 'mc-b' })));
  out.push(path('M71 250C71 292 229 292 229 250', 'mc-dash'), ...text(150, 302, L(m.between), { width: 280, cls: 'mc-b' }));
  return [out, 316];
}

// Scatter plots side by side, with the dots of the data. panels: { title, note, dots: [x, y] from 0 to 100, line: two ends }.
export function scatter(m, L) {
  const [w, h, top] = [142, 168, 68];
  const out = [];
  m.panels.forEach((p, i) => {
    const x0 = 3 + i * (W - 6 - w);
    need([...p.dots, ...(p.line || [])].every((d) => d.length === 2 && d.every((v) => v >= 0 && v <= 100)), 'a dot outside 0 to 100');
    const at = ([x, y]) => [x0 + (w * x) / 100, top + h - (h * y) / 100];
    out.push(rect(x0, top, w, h, 'mc-zone', 0), ...text(x0 + w / 2, 18, L(p.title), { width: w, cls: 'mc-b' }));
    if (p.line) out.push(line(...at(p.line[0]), ...at(p.line[1]), 'mc-dash'));
    for (const d of p.dots) { const [cx, cy] = at(d); out.push(el('circle', { class: 'mc-head', cx: r1(cx), cy: r1(cy), r: 4.5 })); }
    out.push(line(x0, top - 6, x0, top + h, 'mc-axis'), line(x0, top + h, x0 + w, top + h, 'mc-axis'));
    out.push(...text(x0, top - 18, `${L(m.y)} ↑`, { width: w, anchor: 'start', cls: 'mc-m mc-s', font: 13 }), ...text(x0 + w, top + h + 14, `${L(m.x)} →`, { width: w, anchor: 'end', cls: 'mc-m mc-s', font: 13 }));
    out.push(...text(x0 + w / 2, top + h + 40, L(p.note), { width: w + 4, from: 'top' }));
  });
  return [out, top + h + 64];
}

// A sheet: rows of cells, the first column holds the names. A cell is a label or a number. head: a row on top.
// weights: one per number column; then every number is a score, multiplied by its weight, and the last column adds them up.
export function sheet(m, L) {
  const S = 13;
  const xs = m.widths.reduce((a, w) => [...a, a[a.length - 1] + w], [2]);
  const out = [];
  let y = 2;
  if (m.head) {
    m.head.forEach((c, i) => { if (!c) return; const cx = xs[i] + m.widths[i] / 2; const w = m.weights[i - 1];
      out.push(...text(cx, y + (w ? 10 : 20), L(c), { width: m.widths[i], cls: 'mc-b mc-s', font: S }), ...(w ? text(cx, y + 28, `${L(m.weight)} ${w}`, { width: m.widths[i], cls: 'mc-m mc-s', font: S }) : [])); });
    y += 42;
  }
  for (const r of m.rows) {
    need(r.cells.length === m.widths.length - (m.weights ? 1 : 0), 'a row with too few or too many cells');
    const sum = m.weights ? r.cells.slice(1).reduce((n, s, i) => n + s * m.weights[i], 0) : 0;
    const cells = m.weights ? [...r.cells, sum] : r.cells;
    const h = Math.max(m.weights ? 78 : 58, ...cells.filter((c) => c.nl).map((c) => wrap(L(c), m.widths[cells.indexOf(c)] - 12, S).length * 16 + 16));
    cells.forEach((c, i) => {
      const [x, w] = [xs[i], m.widths[i]];
      const strong = m.weights ? r.on && i === cells.length - 1 : i === 0;
      out.push(rect(x, y, w - 3, h - 3, strong ? 'mc-cell-on' : 'mc-cell', 3));
      const cls = `mc-b${strong ? ' mc-on' : ''}`;
      if (typeof c !== 'number') out.push(...text(x + 6, y + h / 2 - 1.5, L(c), { width: w - 12, anchor: 'start', cls: i ? 'mc-s' : `${cls} mc-s`, font: S }));
      else if (i === cells.length - 1) out.push(...text(x + w / 2 - 1.5, y + h / 2 - 1.5, String(c), { width: w, cls }));
      else out.push(...text(x + w / 2 - 1.5, y + h / 2 - 12, String(c), { width: w, cls: 'mc-big' }), ...text(x + w / 2 - 1.5, y + h / 2 + 14, `× ${m.weights[i - 1]} = ${c * m.weights[i - 1]}`, { width: w, cls: 'mc-m mc-s', font: S }));
    });
    y += h;
  }
  return [out, y];
}
