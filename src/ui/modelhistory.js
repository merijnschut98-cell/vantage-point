// The drawings of world.history, first half: lines over time and the order of things. The second half (who stands
// where, sources and views) is in modelhistory2.js. Same pencil and rules as modelshapes.js: data in, plain nodes out.
// No flags, no faces, no maps, and no count of people.
import { need, r1, path, line, rect, arrow, text, dot, wrap } from './modeldraw.js';

// A block of text lines that starts at y; gives the nodes and the height it took.
export function block(x, y, label, { width = 280, anchor = 'start', cls = '', font = 14 } = {}) {
  const nodes = text(x, y + font - 2, label, { width, anchor, cls, font, from: 'top' });
  return [nodes, wrap(label, width, font).length * (font + 3)];
}

// Income per person on a true time axis: three estimates, a line that bends upward, and where growth began.
export function whbend(m, L) {
  const p = m.points;
  need(p.length === 3 && p.every((q, i) => !i || (q.year > p[i - 1].year && q.value > p[i - 1].value)), 'points: three, later and higher each time');
  need(m.start < p[0].year, 'start: before the first point');
  const X = (year) => 26 + ((year - m.start) / (p[2].year - m.start)) * 244;
  const Y = (v) => 278 - (v / p[2].value) * 220;
  const rate = (i) => (p[i + 1].value - p[i].value) / (p[i + 1].year - p[i].year);
  need(rate(1) > rate(0), 'the line has to bend upward');
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' })];
  out.push(line(8, 278, 292, 278, 'mc-axis'), line(X(m.start), 278, X(m.start), 236, 'mc-dash'));
  out.push(path(`M${r1(X(m.start))} ${r1(Y(p[0].value) + 12)}Q${r1(X(p[0].year) - 16)} ${r1(Y(p[0].value) + 8)} ${r1(X(p[0].year))} ${r1(Y(p[0].value))}C${r1(X(p[0].year) + 50)} ${r1(Y(p[0].value) - 16)} ${r1(X(p[1].year) - 40)} ${r1(Y(p[1].value) + 18)} ${r1(X(p[1].year))} ${r1(Y(p[1].value))}S${r1(X(p[2].year) - 16)} ${r1(Y(p[2].value) + 30)} ${r1(X(p[2].year))} ${r1(Y(p[2].value))}`, 'mc-curve'));
  p.forEach((q, i) => {
    const [x, y] = [X(q.year), Y(q.value)];
    out.push(dot(x, y, 5, 'mc-dot-on'), ...text(x - (i === 2 ? 8 : 6), y - 14, L(q.text), { width: 60, anchor: 'end', cls: 'mc-b' }));
    out.push(...text(x, 296, String(q.year), { width: 40, cls: 'mc-s', font: 13 }));
  });
  out.push(...text(X(m.start), 220, L(m.grows), { width: 100, anchor: 'start', cls: 'mc-s', font: 13 }));
  out.push(...text(150, 326, L(m.note), { width: 290, cls: 'mc-m mc-s', font: 13 }));
  return [out, 350];
}

// Two lines from the same start: what each person makes rises at once, the wage stays flat and rises later. A sketch.
export function whwait(m, L) {
  need(m.from < m.low && m.low < m.high && m.high < m.to, 'years: from, low, high, to');
  const X = (year) => 14 + ((year - m.from) / (m.to - m.from)) * 270;
  const [a, b] = [X(m.low), X(m.high)];
  const out = [rect(a, 34, b - a, 236, 'mc-zone', 0), line(14, 270, 292, 270, 'mc-axis')];
  out.push(path(`M14 228C90 208 190 140 284 56`, 'mc-curve'), arrow(286, 54, 8, -7, 'mc-head', 10));
  out.push(path(`M14 232H${r1(a)}C${r1(a + 24)} 232 ${r1(b)} 214 ${r1(b + 8)} 204L284 160`, 'mc-arc'), arrow(286, 158, 8, -6, 'mc-head', 10));
  out.push(...text(14, 100, L(m.output), { width: 130, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(14, 254, L(m.wage), { width: 120, anchor: 'start', cls: 'mc-b' }));
  out.push(...text((a + b) / 2, 22, L(m.rise), { width: 150, cls: 'mc-b' }));
  [m.from, m.low, m.high].forEach((year) => out.push(...text(X(year), 288, String(year), { width: 40, anchor: year === m.from ? 'start' : 'middle', cls: 'mc-s', font: 13 })));
  out.push(...text(150, 312, L(m.gap), { width: 290, cls: 'mc-b' }), ...text(150, 340, L(m.sketch), { width: 290, cls: 'mc-m mc-s', font: 13 }));
  return [out, 354];
}

// A line of estimates: the dots rest on sources, the dashed pieces between them are the maker's assumption.
export function whpoints(m, L) {
  const pts = [[22, 214], [84, 196], [208, 150], [244, 118], [278, 72]];
  const out = [line(10, 240, 292, 240, 'mc-axis'), line(10, 240, 10, 40, 'mc-axis')];
  pts.forEach((p, i) => { if (i) out.push(line(pts[i - 1][0], pts[i - 1][1], p[0], p[1], 'mc-dash')); });
  pts.forEach((p) => out.push(dot(p[0], p[1], 7, 'mc-dot-on')));
  out.push(dot(24, 20, 7, 'mc-dot-on'), ...text(38, 20, L(m.point), { width: 110, anchor: 'start', cls: 'mc-b' }));
  out.push(line(152, 20, 180, 20, 'mc-dash'), ...text(188, 20, L(m.between), { width: 110, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(146, 98, L(m.ask), { width: 130, cls: 'mc-m' }), line(146, 122, 146, 160, 'mc-thin'), arrow(146, 168, 0, 1, 'mc-head-m'));
  m.questions.forEach((q, i) => out.push(rect(2 + i * 101, 256, 94, 58, 'mc-node'), ...text(49 + i * 101, 285, L(q), { width: 88, cls: 'mc-b' })));
  return [out, 318];
}

// Three ways to count the same smoke: one year, all years together, one year shared out over the people.
export function whcounts(m, L) {
  need(m.ways.length === 3, 'ways: three');
  const out = [];
  const bars = (y, fill) => Array.from({ length: 9 }, (_, i) => rect(20 + i * 18, y + 26 - (8 + i * 2), 12, 8 + i * 2, fill(i) ? 'mc-cell-on' : 'mc-band', 2));
  m.ways.forEach((w, i) => {
    const y = 2 + i * 112;
    out.push(rect(2, y, 296, 104, 'mc-frame', 10), ...text(14, y + 22, L(w.name), { width: 270, anchor: 'start', cls: 'mc-big' }));
    out.push(...bars(y + 36, i === 1 ? () => true : (k) => k === 8), ...text(14, y + 86, L(w.does), { width: 270, anchor: 'start', cls: 'mc-m' }));
    if (i === 2) out.push(...text(194, y + 50, '÷', { width: 20, cls: 'mc-big' }), ...[0, 1, 2].flatMap((k) => [dot(222 + k * 24, y + 42, 6, 'mc-head-m'), path(`M${212 + k * 24} ${y + 64}q0 -14 10 -14t10 14Z`, 'mc-head-m')]));
  });
  return [out, 330];
}

// Old and new fuel as two stacks, then and now: the share of the old one falls while its amount does not.
export function whshare(m, L) {
  need(m.old.length === 2 && m.new.length === 2 && m.old[1] >= m.old[0] && m.new[1] > m.new[0], 'old does not shrink, new grows');
  const unit = 220 / (m.old[1] + m.new[1]);
  const out = [line(20, 270, 280, 270, 'mc-axis')];
  [0, 1].forEach((i) => {
    const x = 44 + i * 140;
    const h = m.old[i] * unit;
    const k = m.new[i] * unit;
    out.push(rect(x, 270 - h, 72, h, 'mc-band', 3), ...text(x + 36, 270 - h / 2, L(m.oldName), { width: 68, cls: 'mc-b' }));
    if (k) {
      out.push(rect(x, 270 - h - k - 2, 72, k, 'mc-cell-on', 3), ...text(x + 36, 270 - h - k / 2 - 2, L(m.newName), { width: 68, cls: 'mc-b mc-on' }));
    }
    out.push(...text(x + 36, 290, L(m.when[i]), { width: 90, cls: 'mc-m' }));
  });
  out.push(...text(150, 318, L(m.share), { width: 290, cls: 'mc-b' }), ...text(150, 342, L(m.amount), { width: 290, cls: 'mc-b' }));
  return [out, 356];
}

// A line of time from top to bottom. items: { when, label, on }. note: a remark under it all.
export function whline(m, L) {
  need(m.items.length >= 3 && m.items.length <= 5, 'items: three to five');
  const out = [];
  let y = 4;
  const at = [];
  for (const it of m.items) {
    const [when, h1] = block(36, y, L(it.when), { width: 258, cls: 'mc-m' });
    const [label, h2] = block(36, y + h1, L(it.label), { width: 258, cls: 'mc-b' });
    at.push([y + 9, it.on]);
    out.push(...when, ...label);
    y += h1 + h2 + 14;
  }
  out.unshift(line(14, at[0][0], 14, at[at.length - 1][0], 'mc-arc'));
  for (const [cy, on] of at) out.push(dot(14, cy, on ? 9 : 6, on ? 'mc-dot-on' : 'mc-head'));
  if (m.note) {
    const [note, h] = block(150, y + 4, L(m.note), { width: 290, anchor: 'middle', cls: 'mc-m' });
    out.push(...note);
    y += h + 8;
  }
  return [out, y];
}

// Bars on one axis of years: what ran at the same time, and what went on when something else had stopped.
export function whbars(m, L) {
  const [y0, y1] = m.axis;
  need(m.rows.length >= 3 && m.rows.every((r) => r.from >= y0 && r.to <= y1 && r.to > r.from), 'rows: inside the axis');
  const X = (year) => 6 + ((year - y0) / (y1 - y0)) * 288;
  const out = [];
  let y = 4;
  for (const r of m.rows) {
    const [label, h] = block(6, y, L(r.label), { width: 288, cls: 'mc-b' });
    out.push(...label, rect(X(r.from), y + h + 2, X(r.to) - X(r.from), 16, r.on ? 'mc-cell-on' : 'mc-band', 4));
    y += h + 34;
  }
  out.push(line(6, y, 294, y, 'mc-axis'));
  for (const year of m.ticks) out.push(line(X(year), y - 4, X(year), y + 4, 'mc-axis'), ...text(X(year), y + 18, String(year), { width: 40, anchor: year === y0 ? 'start' : 'middle', cls: 'mc-s', font: 13 }));
  const [mark, h] = [X(m.mark.at), y];
  out.splice(0, 0, line(mark, 4, mark, h, 'mc-thin'));
  const [note, nh] = block(150, y + 34, L(m.mark.label), { width: 290, anchor: 'middle', cls: 'mc-m' });
  out.push(...note);
  return [out, y + 38 + nh];
}
