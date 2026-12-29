// The drawings of perf.data: a numbered list, a triage of a form, a marked extract, two lists that overlap and three
// summaries of one row of orders. Same pencil and rules as modelshapes.js: data in, plain nodes out.
import { need, r1, el, path, line, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 };
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const badge = (x, y, n, cls = 'mc-node-on', ink = 'mc-b mc-s mc-on') => [dot(x, y, 11, cls), ...text(x, y, String(n), { cls: ink, ...S })];

// Three to five numbered things that all belong together: a name and one line below it.
export function numbered(m, L) {
  need(m.rows.length >= 3 && m.rows.length <= 5, 'rows: three to five');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * 64;
    out.push(rect(2, y, 296, 58, 'mc-cell'), ...badge(22, y + 29, i + 1));
    out.push(...text(42, y + 19, L(r.label), { width: 250, anchor: 'start', cls: 'mc-b' }));
    out.push(...text(42, y + 41, L(r.note), { width: 252, anchor: 'start', cls: 'mc-s', ...S }));
  });
  return [out, m.rows.length * 64];
}

// One question; yes leads to one end on the left, no to three ends on the right.
export function triage(m, L) {
  need(m.ways.length === 3, 'ways: exactly three');
  const out = [rect(2, 2, 296, 52, 'mc-node'), ...text(150, 28, L(m.ask), { width: 280, cls: 'mc-b' })];
  out.push(line(70, 54, 70, 98, 'mc-link'), arrow(70, 104, 0, 1, 'mc-head-m', 8), ...text(80, 78, L(m.yes), { width: 50, anchor: 'start', cls: 'mc-m' }));
  out.push(line(224, 54, 224, 98, 'mc-link'), arrow(224, 104, 0, 1, 'mc-head-m', 8), ...text(234, 78, L(m.no), { width: 50, anchor: 'start', cls: 'mc-m' }));
  out.push(rect(2, 108, 136, 188, 'mc-cell-on'), ...text(70, 150, L(m.keep), { width: 120, cls: 'mc-big mc-on' }), ...text(70, 226, L(m.keepNote), { width: 120, cls: 'mc-on mc-s', ...S }));
  m.ways.forEach((w, i) => {
    const y = 108 + i * 64;
    out.push(rect(150, y, 148, 60, 'mc-cell'), ...text(224, y + 30, L(w), { width: 134, cls: 'mc-b' }));
  });
  return [out, 298];
}

// An extract of a few lines with one cell marked for each of the four checks; the checks are named below.
export function flags(m, L) {
  need(m.head.length === 3 && m.legend.length === 4 && m.rows.length >= 4 && m.rows.length <= 6, 'three columns, four checks, four to six rows');
  need([1, 2, 3, 4].every((n) => m.rows.some((r) => r.mark === n)), 'every check marks a row');
  const cols = [[2, 82], [86, 112], [202, 96]];
  const out = [];
  m.head.forEach((h, i) => out.push(...text(cols[i][0] + cols[i][1] / 2, 12, L(h), { width: cols[i][1], cls: 'mc-m' })));
  m.rows.forEach((r, j) => {
    const y = 24 + j * 30;
    r.cells.forEach((c, i) => {
      const on = r.mark && i === r.col;
      out.push(rect(cols[i][0], y, cols[i][1], 27, on ? 'mc-cell-on' : 'mc-cell', 3), ...text(cols[i][0] + cols[i][1] / 2, y + 13.5, typeof c === 'string' ? c : L(c), { width: cols[i][1], cls: on ? 'mc-b mc-on' : '' }));
    });
    if (r.mark) out.push(...badge(cols[r.col][0] + 13, y + 13.5, r.mark, 'mc-gap', 'mc-b mc-s'));
  });
  const top = 24 + m.rows.length * 30 + 12;
  m.legend.forEach((l, i) => {
    const x = 2 + (i % 2) * 150;
    const y = top + Math.floor(i / 2) * 34;
    out.push(...badge(x + 12, y + 12, i + 1), ...text(x + 30, y + 12, L(l), { width: 118, anchor: 'start', cls: 'mc-b' }));
  });
  return [out, top + 68];
}

// Two lists side by side, matched on one key: what is only in the first, in both (equal or not) and only in the second.
export function venn(m, L) {
  const circle = (cx) => el('circle', { class: 'mc-frame', cx, cy: 150, r: 94 });
  const out = [rect(108, 82, 84, 136, 'mc-zone', 20), circle(104), circle(196)];
  out.push(...text(60, 30, L(m.a), { width: 110, cls: 'mc-b' }), ...text(240, 30, L(m.b), { width: 110, cls: 'mc-b' }));
  out.push(...text(56, 150, L(m.onlyA), { width: 84, cls: 'mc-b' }), ...text(244, 150, L(m.onlyB), { width: 84, cls: 'mc-b' }));
  out.push(...text(150, 116, L(m.same), { width: 82 }), line(118, 150, 182, 150, 'mc-dash'), ...text(150, 186, L(m.differ), { width: 82 }));
  out.push(...text(150, 268, L(m.key), { width: 280, cls: 'mc-m' }));
  return [out, 286];
}

// Ten waiting times as dots, and three lines: the middle one, the promise and the 90th percentile, all worked out.
export function threemarks(m, L) {
  const v = [...m.values].sort((a, b) => a - b);
  need(v.length === 10 && v.every((x) => Number.isInteger(x) && x > 0), 'values: ten whole numbers');
  const median = (v[4] + v[5]) / 2;
  const p90 = v[8];
  const on = v.filter((x) => x <= m.promise).length;
  const max = v[9];
  need(median < m.promise && m.promise < p90 && Number.isInteger(median), 'median, promise and percentile must stand apart');
  const X = (d) => 14 + (d * 272) / (max + 2);
  const out = [line(10, 120, 292, 120, 'mc-axis')];
  const seen = {};
  for (const d of v) {
    seen[d] = (seen[d] || 0) + 1;
    out.push(dot(X(d), 120 - 11 * seen[d], 5, 'mc-run-dot'));
  }
  const marks = [[median, 'mc-dash'], [m.promise, 'mc-stop'], [p90, 'mc-arc']];
  marks.forEach(([d, cls], i) => out.push(line(X(d), 40, X(d), 126, cls), ...badge(X(d), 26, i + 1)));
  out.push(...text(292, 138, L(m.unit), { width: 100, anchor: 'end', cls: 'mc-m' }));
  const rows = [[m.median, `${median}`], [m.share, `${on} ${L(m.of)} 10`], [m.worst, `${p90}`]];
  rows.forEach(([name, val], i) => {
    const y = 152 + i * 50;
    out.push(rect(2, y, 296, 46, 'mc-cell'), ...badge(22, y + 23, i + 1));
    out.push(...text(42, y + 23, L(name), { width: 168, anchor: 'start', cls: 'mc-b' }), ...text(288, y + 23, val, { width: 80, anchor: 'end', cls: 'mc-big' }));
  });
  return [out, 300];
}
