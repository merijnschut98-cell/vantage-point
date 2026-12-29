// Drawings for model cards of running the grid and of switchgear: queues, shifting power, two counts of the same causes,
// a busbar, a park on a cable, an ownership line. And duo, a chart of one or two lines that several modules use.
import { el, path, line, rect, arrow, wrap, text, need, r1 } from './modeldraw.js';

const small = (x, y, s, o = {}) => text(x, y, s, { font: 13, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const dot = (x, y, r, cls) => el('circle', { class: cls, cx: r1(x), cy: r1(y), r });
const trace = (pts, cls) => path(`M${pts.map((p) => p.map(r1).join(' ')).join('L')}`, cls);

// One or two lines over the same axis, points 0 to 100 in both directions. The second line is dashed. level and floor: a named
// line across; marks: a named point; spans: a measured height; zones: names along the foot.
export function duo(m, L) {
  const { lines, level, marks = [], zones = [] } = m;
  need(lines.length >= 1 && lines.length <= 2 && lines.every((l) => l.pts.length > 1), 'lines: one or two, each of two points or more');
  const [x0, x1, y0, y1] = [10, 292, 222, 30];
  const X = (v) => x0 + ((x1 - x0) * v) / 100;
  const Y = (v) => y0 + ((y1 - y0) * v) / 100;
  const out = [];
  for (const v of [level, m.floor].filter(Boolean)) {
    out.push(line(x0, Y(v.y), x1, Y(v.y), 'mc-stop'));
    out.push(...small(v.right ? x1 : x0 + 6, Y(v.y) + (v.below ? 13 : -9), L(v.label), { anchor: v.right ? 'end' : 'start', width: 250 }));
  }
  out.push(line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 12, 'mc-axis'));
  lines.forEach((l, i) => out.push(trace(l.pts.map(([x, y]) => [X(x), Y(y)]), i ? 'mc-dash' : 'mc-curve')));
  for (const k of marks) {
    if (k.dot !== false) out.push(dot(X(k.x), Y(k.y), 4.5, 'mc-dot-on'));
    if (k.label) out.push(...small(X(k.x) + (k.dx || 0), Y(k.y) + (k.dy ?? -14), L(k.label), { anchor: k.anchor || 'middle', width: k.width || 130 }));
  }
  for (const s of m.spans || []) {
    for (const end of [s.from, s.to]) out.push(line(X(s.x) - 6, Y(end), X(s.x) + 6, Y(end), 'mc-line'));
    out.push(line(X(s.x), Y(s.from), X(s.x), Y(s.to), 'mc-line'), ...small(X(s.x) + 8, Y((s.from + s.to) / 2) + (s.dy || 0), L(s.label), { anchor: 'start', width: s.width || 90 }));
  }
  zones.forEach((z) => out.push(...small(X(z.x), y0 + 14, L(z.label), { width: z.width || 90, cls: 'mc-m' })));
  out.push(...small(x0 + 5, 14, `${L(m.y)} ↑`, { anchor: 'start', width: 280, cls: 'mc-m' }));
  const foot = y0 + (zones.length ? 34 : 14);
  out.push(...small(x1, foot, `${L(m.x)} →`, { anchor: 'end', width: 280, cls: 'mc-m' }));
  // the key, one row a line
  let y = foot + 26;
  lines.forEach((l, i) => {
    if (!l.name) return;
    const rows = wrap(L(l.name), 250, 13).length;
    out.push(line(4, y, 30, y, i ? 'mc-dash' : 'mc-curve'), ...small(38, y + (rows - 1) * 8, L(l.name), { anchor: 'start', width: 250 }));
    y += 8 + rows * 16;
  });
  return [out, y - 4];
}

// Two waiting lines, one below the other, each with what it waits for above and what helps below.
export function queues(m, L) {
  need(m.rows.length === 2, 'rows: exactly two');
  const out = [];
  m.rows.forEach((q, i) => {
    const y = 4 + i * 132;
    out.push(rect(2, y, 296, 120, i ? 'mc-cell' : 'mc-cell-on', 8));
    const on = i ? '' : 'mc-on';
    out.push(...text(150, y + 20, L(q.name), { width: 280, cls: `mc-b ${on}`.trim() }));
    const who = i ? 'mc-node-on' : 'mc-gap';
    for (let k = 0; k < 6; k++) out.push(dot(30 + k * 26, y + 54, 9, who), path(`M${20 + k * 26} ${y + 76}Q${30 + k * 26} ${y + 57} ${40 + k * 26} ${y + 76}Z`, who));
    out.push(on ? rect(190, y + 63, 26, 2, 'mc-head-bone', 0) : line(190, y + 64, 216, y + 64, 'mc-line'), arrow(226, y + 64, 1, 0, on ? 'mc-head-bone' : 'mc-head-m', 10));
    out.push(rect(232, y + 40, 40, 40, 'mc-gap', 3), line(252, y + 44, 252, y + 78, 'mc-rule'));
    out.push(...small(150, y + 100, `${L(m.fix)}: ${L(q.fix)}`, { width: 280, cls: on }));
  });
  return [out, 260];
}

// Power moved from inside a full area to outside it: one takes less, another takes the same amount more.
export function shift(m, L) {
  const out = [rect(2, 30, 140, 190, 'mc-cell-on', 10), rect(158, 30, 140, 190, 'mc-cell', 10)];
  out.push(...text(72, 16, L(m.inside), { width: 140, cls: 'mc-b' }), ...text(228, 16, L(m.outside), { width: 140, cls: 'mc-b' }));
  const side = (x, dir, s, on) => {
    out.push(rect(x - 30, 62, 60, 56, 'mc-gap', 4), path(`M${x - 36} 62L${x} 42L${x + 36} 62Z`, on ? 'mc-gap' : 'mc-frame'));
    out.push(rect(x - 6, 92, 12, 26, 'mc-cell', 1));
    out.push(on ? rect(x - 1.5, 128, 3, 26, 'mc-head-bone', 0) : line(x, 160, x, 136, 'mc-arc'), arrow(x, dir < 0 ? 162 : 126, 0, -dir, on ? 'mc-head-bone' : 'mc-head', 13));
    out.push(...text(x, 192, L(s), { width: 130, cls: on ? 'mc-b mc-on' : 'mc-b' }));
  };
  side(72, -1, m.less, true);
  side(228, 1, m.more, false);
  out.push(...small(150, 244, L(m.sum), { width: 290, cls: 'mc-m' }));
  return [out, 264];
}

// The same causes counted twice: how often on the left, how many customer minutes on the right.
export function twocounts(m, L) {
  const { rows } = m;
  need(rows.length >= 3 && rows.length <= 4, 'rows: three or four');
  const out = [...small(146, 14, L(m.count), { anchor: 'end', width: 140, cls: 'mc-m' }), ...small(154, 14, L(m.minutes), { anchor: 'start', width: 144, cls: 'mc-m' })];
  const top = Math.max(...rows.flatMap((r) => [r.count, r.minutes]));
  rows.forEach((r, i) => {
    const y = 40 + i * 62;
    out.push(...text(150, y, L(r.name), { width: 290, cls: 'mc-b' }));
    for (const [v, dir, cls] of [[r.count, -1, 'mc-cell'], [r.minutes, 1, 'mc-cell-on']]) {
      const w = (110 * v) / top;
      out.push(rect(dir < 0 ? 146 - w : 154, y + 12, w, 24, cls, 3));
      out.push(...small(150 + dir * (8 + w), y + 24, `${v}%`, { anchor: dir < 0 ? 'end' : 'start', width: 40 }));
    }
  });
  return [out, 40 + rows.length * 62 - 16];
}

// Two transformers, two halves of a busbar, the coupler between them open and closed.
export function busbar(m, L) {
  const out = [];
  [[m.open, false, m.openNote], [m.closed, true, m.closedNote]].forEach(([name, shut, note], i) => {
    const y = 4 + i * 160;
    out.push(...text(150, y + 12, L(name), { width: 290, cls: 'mc-b' }));
    for (const x of [70, 230]) {
      out.push(dot(x, y + 36, 10, 'mc-node'), dot(x, y + 49, 10, 'mc-node'), line(x, y + 59, x, y + 76, 'mc-line'));
      for (const d of [-36, 0, 36]) out.push(line(x + d, y + 80, x + d, y + 104, 'mc-line'), arrow(x + d, y + 110, 0, 1, 'mc-head-m', 8));
    }
    out.push(line(20, y + 78, 126, y + 78, 'mc-spine'), line(174, y + 78, 280, y + 78, 'mc-spine'));
    if (shut) out.push(rect(126, y + 71, 48, 14, 'mc-cell-on', 2));
    else out.push(line(126, y + 78, 164, y + 58, 'mc-bone'), dot(126, y + 78, 4, 'mc-dot-on'), dot(174, y + 78, 4, 'mc-dot-on'));
    out.push(...small(150, y + 130, L(note), { width: 290, cls: 'mc-m' }));
  });
  return [out, 318];
}

// A station, a generator (the G of a one-line diagram) halfway and a short circuit at the far end: who feeds it, and what the station sees.
export function parkfeed(m, L) {
  const out = [rect(4, 78, 56, 70, 'mc-cell', 6), line(60, 112, 268, 112, 'mc-spine')];
  out.push(line(166, 178, 166, 112, 'mc-bone'), dot(166, 200, 22, 'mc-node-on'), ...text(166, 201, 'G', { width: 30, cls: 'mc-big mc-on' }));
  out.push(path('M278 90L262 116H276L266 140L296 106H281L290 90Z', 'mc-warn'));
  const flow = (x, y, dx, len) => out.push(line(x, y, x + dx * len, y, 'mc-arc'), arrow(x + dx * (len + 8), y, dx, 0, 'mc-head', 11));
  flow(72, 94, 1, 40);
  flow(186, 94, 1, 62);
  out.push(arrow(166, 122, 0, -1, 'mc-head', 11), line(166, 130, 166, 150, 'mc-arc'));
  out.push(...text(2, 165, L(m.station), { width: 100, anchor: 'start', cls: 'mc-b' }), ...text(166, 236, L(m.park), { width: 150, cls: 'mc-b' }), ...text(272, 165, L(m.fault), { width: 66, cls: 'mc-b' }));
  out.push(...small(92, 50, L(m.less), { width: 110 }), ...small(224, 50, L(m.both), { width: 130 }));
  out.push(...small(150, 262, L(m.sees), { width: 290, cls: 'mc-m' }));
  return [out, 292];
}

// The boundary between the grid operator's cable and the customer's own installation.
export function ownline(m, L) {
  const out = [rect(146, 34, 152, 226, 'mc-zone', 10), line(140, 30, 140, 268, 'mc-hop')];
  out.push(...text(64, 16, L(m.grid), { width: 126, cls: 'mc-b' }), ...text(222, 16, L(m.customer), { width: 150, cls: 'mc-b' }));
  out.push(rect(24, 62, 80, 52, 'mc-cell', 6), line(64, 114, 64, 150, 'mc-spine'), line(64, 150, 222, 150, 'mc-spine'), line(222, 150, 222, 190, 'mc-spine'));
  out.push(rect(206, 134, 32, 32, 'mc-cell-on', 4), dot(222, 196, 11, 'mc-node'), dot(222, 210, 11, 'mc-node'));
  out.push(rect(170, 232, 104, 24, 'mc-cell', 3), line(222, 221, 222, 232, 'mc-spine'));
  out.push(...small(64, 88, L(m.station), { width: 76 }), ...small(222, 116, L(m.breaker), { width: 140 }), ...small(178, 203, L(m.trafo), { anchor: 'end', width: 74 }));
  out.push(...small(222, 244, L(m.factory), { width: 100 }), ...small(132, 286, L(m.line), { width: 260, cls: 'mc-m' }));
  return [out, 300];
}

// The voltage at the far end of a street over a year, for three tap settings and for a heavier winter: which reach fits the band?
export function tapfit(m, L) {
  const { lo, hi, bars } = m;
  need(bars.length === 4 && bars.every((b) => b.lo < b.hi), 'bars: exactly four, each from low to high');
  const [ends, top, foot] = [bars.flatMap((b) => [b.lo, b.hi]), 40, 214];
  const [min, max] = [Math.min(lo, ...ends), Math.max(hi, ...ends)];
  const Y = (v) => foot - ((foot - top) * (v - min)) / (max - min);
  const out = [rect(2, Y(hi), 296, Y(lo) - Y(hi), 'mc-zone', 0), line(2, Y(hi), 298, Y(hi), 'mc-hop'), line(2, Y(lo), 298, Y(lo), 'mc-hop')];
  out.push(...small(4, Y(hi) - 10, `${hi} V`, { anchor: 'start', width: 50 }), ...small(4, Y(lo) + 12, `${lo} V`, { anchor: 'start', width: 50 }));
  bars.forEach((b, i) => {
    const x = 74 + i * 66;
    const [a, z] = [Math.max(b.lo, lo), Math.min(b.hi, hi)];
    out.push(rect(x - 14, Y(z), 28, Y(a) - Y(z), 'mc-cell-on', 0));
    if (b.hi > hi) out.push(rect(x - 14, Y(b.hi), 28, Y(hi) - Y(b.hi), 'mc-warn', 0));
    if (b.lo < lo) out.push(rect(x - 14, Y(lo), 28, Y(b.lo) - Y(lo), 'mc-warn', 0));
    out.push(...small(x, foot + 32, L(b.name), { width: 66 }));
  });
  out.push(...small(150, 14, `${L(m.top)} ↑`, { width: 280, cls: 'mc-m' }), ...small(150, foot + 70, `${L(m.bottom)} ↓`, { width: 280, cls: 'mc-m' }));
  return [out, foot + 86];
}
