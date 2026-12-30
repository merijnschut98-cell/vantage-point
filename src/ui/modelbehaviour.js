// Drawings for the model cards of perf.behaviour: what a number does to people, pay, bad news and a blame culture. Same
// pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, el, path, line, rect, arrow, poly, text, dot, person, tick } from './modeldraw.js';

const B = 'mc-b';
const START = { anchor: 'start' };
const box = (x, y, w, h, label, on) => [rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h / 2, label, { width: w - 10, cls: on ? 'mc-b mc-on' : B })];
const down = (x, y0, y1, cls = 'mc-arc', head = 'mc-head') => [line(x, y0, x, y1 - 9, cls), arrow(x, y1, 0, 1, head, 11)];
const at = (x, y, k, kids) => el('g', { transform: `translate(${x} ${y}) scale(${k})` }, kids);
const big = (x, y, cls = 'mc-head', k = 1.7) => at(x, y, k, person(0, 0, cls));
const coin = (x, y) => [dot(x, y, 19, 'mc-dot-on'), ...text(x, y, '€', { width: 30, cls: 'mc-big mc-on' })];
const lens = (x, y, r) => [el('circle', { class: 'mc-range', cx: x, cy: y, r }), line(x + r * 0.72, y + r * 0.72, x + r * 1.35, y + r * 1.35, 'mc-spine')];
// An open-ended spanner, 44 units long.
const spanner = (x, y) => el('g', { transform: `translate(${x} ${y}) rotate(-45)` }, [rect(-14, -4, 36, 8, 'mc-head', 4), path('M-10 -11A12 12 0 1 0 -10 11L-17 5V-5Z', 'mc-head')]);

// The same working day twice, the two bars equally long: the counted work grows, the rest gets less.
export function behaveday(m, L) {
  need(m.before > 0 && m.after > m.before && m.after < 1, 'the counted share grows');
  const out = [];
  const bar = (y, head, share) => {
    const w = 296 * share;
    out.push(...text(2, y, L(head), { width: 296, ...START, cls: 'mc-m' }));
    out.push(rect(2, y + 14, w - 3, 66, 'mc-cell-on'), ...text(2 + (w - 3) / 2, y + 47, L(m.counted), { width: w - 10, cls: 'mc-b mc-on' }));
    out.push(rect(2 + w, y + 14, 296 - w, 66, 'mc-ext'), ...text(2 + w + (296 - w) / 2, y + 47, L(m.rest), { width: 296 - w - 6, cls: B }));
  };
  bar(12, m.first, m.before);
  bar(134, m.then, m.after);
  out.push(...text(150, 244, L(m.note), { width: 290, cls: B }));
  return [out, 262];
}

// Two panels. Before the number is a target it moves with the work; after that the number climbs and the work stays.
export function behavesplit(m, L) {
  need(m.panels.length === 2, 'two panels');
  const out = [];
  const lines = [['M20 84L90 70L160 58L276 34', 'M20 98L90 84L160 72L276 48'], ['M20 84L90 66L160 46L276 22', 'M20 98L90 94L160 98L276 102']];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 150;
    out.push(rect(2, y, 296, 138, i ? 'mc-zone' : 'mc-frame', 6), ...text(14, y + 18, L(p), { width: 276, ...START, cls: B }));
    out.push(at(0, y + 22, 1, [path(lines[i][0], 'mc-curve'), path(lines[i][1], 'mc-dash')]));
  });
  out.push(line(16, 316, 48, 316, 'mc-curve'), ...text(56, 316, L(m.number), { width: 90, ...START }));
  out.push(line(152, 316, 184, 316, 'mc-dash'), ...text(192, 316, L(m.work), { width: 106, ...START }));
  return [out, 334];
}

// Four ways side by side, two by two, each with its own sketch: out of the frame, the small ones first, a fence, ghosts.
export function behaveways(m, L) {
  need(m.ways.length === 4, 'four ways');
  const out = [...box(2, 2, 296, 40, L(m.top), true)];
  m.ways.forEach((w, i) => {
    const x = 2 + (i % 2) * 150;
    const y = 52 + Math.floor(i / 2) * 134;
    const cx = x + 73;
    const cy = y + 42;
    out.push(rect(x, y, 146, 126, 'mc-cell'), ...text(cx, y + 98, L(w), { width: 138, cls: B }));
    const five = (draw) => [0, 1, 2, 3, 4].forEach((j) => out.push(draw(cx - 60 + j * 25, j)));
    if (i === 0) out.push(rect(cx - 56, cy - 22, 66, 44, 'mc-frame', 3), rect(cx - 48, cy - 8, 16, 16, 'mc-node-on', 3), rect(cx - 24, cy - 8, 16, 16, 'mc-node-on', 3), line(cx - 4, cy, cx + 20, cy, 'mc-arc'), arrow(cx + 30, cy, 1, 0, 'mc-head', 11), rect(cx + 36, cy - 8, 16, 16, 'mc-ext', 3));
    if (i === 1) five((px, j) => (j < 3 ? rect(px, cy + 2, 16, 16, 'mc-node-on', 3) : rect(px + 2 + (j - 3) * 4, cy - 14, 20, 32, 'mc-ext', 3)));
    if (i === 2) { out.push(rect(cx - 66, cy - 20, 82, 40, 'mc-frame', 6)); five((px, j) => (j < 3 ? dot(px + 10, cy, 8, 'mc-head') : dot(px + 16, cy, 7, 'mc-ext'))); }
    if (i === 3) five((px, j) => rect(px, cy + 18 - (j + 1) * 8, 18, (j + 1) * 8, j < 2 ? 'mc-node-on' : 'mc-ext', 2));
  });
  return [out, 314];
}

// The same number on the same work under a light and a heavy weight: the heavy one bends both.
export function behavepress(m, L) {
  const out = [];
  [[m.light, 74, 13, 0], [m.heavy, 226, 30, 1]].forEach(([name, cx, s, bent]) => {
    const y = 128;
    out.push(...text(cx, 20, L(name), { width: 140, cls: B }));
    out.push(el('circle', { class: 'mc-arc', cx, cy: y - s * 1.6 - 3, r: s * 0.32 + 2 }), poly([[cx - s, y], [cx + s, y], [cx + s * 0.7, y - s * 1.6], [cx - s * 0.7, y - s * 1.6]], 'mc-head-on'));
    const d = bent ? 16 : 0;
    out.push(poly([[cx - 50, y + 2 - d / 4], [cx - s, y + 2], [cx + s, y + 2], [cx + 50, y + 2 - d / 4], [cx + 50 - d / 2, y + 48 + d / 2], [cx - 50 + d / 2, y + 48 + d / 2]], 'mc-cell-on'));
    out.push(...text(cx, y + 28, L(m.number), { width: 96, cls: 'mc-b mc-on' }));
    out.push(path(`M${cx - 68} ${y + 54}Q${cx} ${y + 54 + d * 2.4} ${cx + 68} ${y + 54}`, 'mc-curve'));
    [-60, 60].forEach((dx) => out.push(poly([[cx + dx, y + 58], [cx + dx - 8, y + 92], [cx + dx + 8, y + 92]], 'mc-head-m')));
    out.push(...text(cx, y + 104, L(m.work), { width: 96, cls: B }));
  });
  return [out, 244];
}

// One number on top, two uses below it: a lens on the machine, or an arrow that sends people one way.
export function behavetwouses(m, L) {
  const out = [...box(70, 2, 160, 48, L(m.number), true), path('M150 50V70H74V90', 'mc-arc'), path('M150 70H226V90', 'mc-arc'), arrow(74, 98, 0, 1, 'mc-head', 11), arrow(226, 98, 0, 1, 'mc-head', 11)];
  [[m.left, 2], [m.right, 154]].forEach(([s, x], i) => {
    const cx = x + 72;
    out.push(rect(x, 100, 144, 206, 'mc-cell'), ...text(cx, 122, L(s.name), { width: 138, cls: B }), ...text(cx, 266, L(s.aim), { width: 136 }));
    if (i) out.push(...[-40, -6, 28].map((dx) => big(cx + dx, 178, 'mc-head-m', 1.4)), line(cx - 48, 214, cx + 40, 214, 'mc-arc'), arrow(cx + 52, 214, 1, 0, 'mc-head', 13));
    else {
      for (let t = 0; t < 8; t += 1) { const a = (t * Math.PI) / 4; out.push(line(cx - 6 + 12 * Math.cos(a), 182 + 12 * Math.sin(a), cx - 6 + 23 * Math.cos(a), 182 + 23 * Math.sin(a), 'mc-spine')); }
      out.push(dot(cx - 6, 182, 16, 'mc-head'), dot(cx - 6, 182, 6, 'mc-gap'), ...lens(cx - 6, 182, 33));
    }
  });
  return [out, 308];
}

// The same row of jobs looked at three times: all counted, the side effect counted, a few seen from close by.
export function behavecheck(m, L) {
  need(m.side.length > 0 && m.side.length < 8 && m.side.every((n) => n >= 0 && n < 8), 'some of the eight jobs have the side effect');
  const out = [];
  [[m.number, m.counts], [m.second, m.shows], [m.spot, m.sees]].forEach(([name, what], i) => {
    const y = 2 + i * 104;
    out.push(rect(2, y, 296, 96, 'mc-cell'), ...text(14, y + 16, L(name), { width: 274, ...START, cls: B }), ...text(14, y + 34, L(what), { width: 274, ...START }));
    for (let j = 0; j < 8; j += 1) {
      const x = 16 + j * 34;
      out.push(rect(x, y + 54, 24, 24, !i || (i === 1 && m.side.includes(j)) ? 'mc-node-on' : 'mc-ext', 4));
      if (!i) out.push(at(x + 12, y + 66, 0.8, [tick(0, 0)]));
      if (i === 1 && m.side.includes(j)) out.push(...text(x + 12, y + 66, '!', { width: 20, cls: 'mc-b mc-on' }));
    }
    if (i === 2) out.push(...lens(147, y + 66, 21));
  });
  return [out, 308];
}

// A line of time: start, the stop rule on the way, and the end date with its three choices.
export function behavetrial(m, L) {
  need(m.choices.length === 3, 'three choices');
  const out = [line(16, 70, 284, 70, 'mc-spine'), dot(16, 70, 7, 'mc-head'), dot(284, 70, 8, 'mc-head-on')];
  out.push(...text(2, 44, L(m.start), { width: 100, ...START, cls: B }), ...text(298, 44, L(m.end), { width: 120, anchor: 'end', cls: B }));
  out.push(...text(130, 22, L(m.stop), { width: 110, cls: B }), line(130, 36, 130, 70, 'mc-stop'), ...down(130, 70, 118, 'mc-dash', 'mc-head-on'), ...text(130, 132, L(m.early), { width: 180 }));
  out.push(path('M284 80V170H49V186', 'mc-line'), line(150, 170, 150, 186), line(251, 170, 251, 186));
  m.choices.forEach((c, i) => out.push(arrow(49 + i * 101, 192, 0, 1, 'mc-head-m', 9), ...box(2 + i * 101, 194, 94, 48, L(c), false)));
  return [out, 244];
}

// Two groups counted week by week, one of them under a fine from one week to another. sums: the count of a whole group a
// week; of: the size of the group. The averages are worked out here.
export function behaveweeks(m, L) {
  const n = m.fined.sums.length;
  need(n >= 10 && m.free.sums.length === n, 'both groups are counted in the same weeks');
  need(m.from > 1 && m.to > m.from && m.to < n, 'weeks before, with and after the fine');
  const avg = (g) => g.sums.map((s) => s / g.of);
  const [fined, free] = [avg(m.fined), avg(m.free)];
  need([...fined, ...free].every((v) => v >= 0 && v <= 25), 'averages from 0 to 25');
  const X = (w) => 30 + ((w - 1) / (n - 1)) * 260;
  const Y = (v) => 212 - v * 6.4;
  const [a, b] = [X(m.from - 0.5), X(m.to + 0.5)];
  const out = [...text(2, 12, L(m.y), { width: 200, ...START, cls: 'mc-m' }), rect(a, 30, b - a, 182, 'mc-zone', 0)];
  out.push(...text((26 + a) / 2, 44, L(m.before), { width: a - 26, cls: B }), ...text((a + b) / 2, 44, L(m.during), { width: b - a, cls: B }), ...text((b + 298) / 2, 44, L(m.after), { width: 298 - b, cls: B }));
  [0, 10, 20].forEach((v) => out.push(line(26, Y(v), 294, Y(v), v ? 'mc-thin' : 'mc-axis'), ...text(20, Y(v), String(v), { anchor: 'end', width: 30, cls: 'mc-m' })));
  [1, m.from, m.to + 1, n].forEach((w) => out.push(...text(X(w), 226, String(w), { width: 30, cls: 'mc-m' })));
  const trace = (vals) => vals.map((v, i) => `${i ? 'L' : 'M'}${X(i + 1).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
  out.push(path(trace(free), 'mc-dash'), path(trace(fined), 'mc-curve'), ...text(150, 244, L(m.x), { width: 100, cls: 'mc-m' }));
  out.push(line(16, 270, 48, 270, 'mc-curve'), ...text(58, 270, L(m.fined.name), { width: 238, ...START }), line(16, 294, 48, 294, 'mc-dash'), ...text(58, 294, L(m.free.name), { width: 238, ...START }));
  return [out, 306];
}

// Money against the score with one jump at the limit: just below and well above it.
export function behavethreshold(m, L) {
  const out = [line(20, 214, 292, 214, 'mc-axis'), line(20, 214, 20, 30, 'mc-axis')];
  out.push(path('M20 206H170', 'mc-curve'), path('M170 206V70', 'mc-dash'), path('M170 70H288', 'mc-curve'));
  out.push(...text(22, 14, `${L(m.money)} ↑`, { width: 120, ...START, cls: 'mc-m' }), ...text(292, 232, `${L(m.score)} →`, { width: 150, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(170, 46, L(m.limit), { width: 180, cls: B }));
  [[150, 206, m.near], [260, 70, m.above]].forEach(([x, y, t], i) => {
    const key = 256 + i * 32;
    out.push(dot(x, y, 11, 'mc-dot-on'), ...text(x, y, String(i + 1), { width: 20, cls: 'mc-b mc-on' }));
    out.push(dot(16, key, 11, 'mc-dot-on'), ...text(16, key, String(i + 1), { width: 20, cls: 'mc-b mc-on' }), ...text(36, key, L(t), { width: 262, ...START }));
  });
  return [out, 302];
}

// Two things that both predict two others; the thick arrow is the stronger one of the two that arrive there.
export function behavelinks(m, L) {
  need(m.from.length === 2 && m.to.length === 2, 'two on each side');
  const out = [];
  const Y = [2, 142];
  const link = (i, j) => {
    const [y0, y1] = [Y[i] + 55, Y[j] + (i === j ? 55 : i ? 85 : 25)];
    const strong = i === j;
    const [dx, dy] = [184 - 116, y1 - y0];
    const l = Math.hypot(dx, dy);
    const cut = strong ? 14 : 8;
    out.push(line(116, y0, 184 - (dx / l) * cut, y1 - (dy / l) * cut, strong ? 'mc-spine' : 'mc-link'), arrow(184, y1, dx, dy, strong ? 'mc-head' : 'mc-head-m', strong ? 18 : 10));
  };
  [[0, 1], [1, 0], [0, 0], [1, 1]].forEach(([i, j]) => link(i, j));
  Y.forEach((y, i) => {
    out.push(rect(2, y, 112, 110, 'mc-cell'), ...text(58, y + 84, L(m.from[i]), { width: 104, cls: B }), rect(188, y, 110, 110, 'mc-cell'), ...text(243, y + 84, L(m.to[i]), { width: 102, cls: B }));
    if (i) out.push(dot(58, y + 36, 19, 'mc-dot-on'), dot(51, y + 31, 2.5, 'mc-head-bone'), dot(65, y + 31, 2.5, 'mc-head-bone'), path(`M48 ${y + 39}Q58 ${y + 53} 68 ${y + 39}Q58 ${y + 46} 48 ${y + 39}Z`, 'mc-head-bone'), rect(226, y + 20, 34, 34, 'mc-node-on', 5), tick(243, y + 38));
    else { out.push(...coin(58, y + 36)); for (let j = 0; j < 9; j += 1) out.push(rect(219 + (j % 3) * 17, y + 14 + Math.floor(j / 3) * 15, 14, 12, 'mc-node-on', 2)); }
  });
  out.push(line(60, 276, 92, 276, 'mc-spine'), arrow(106, 276, 1, 0, 'mc-head', 16), ...text(116, 276, L(m.strong), { width: 180, ...START }));
  return [out, 290];
}

// Four choices as four pictures, in a fixed order: money, a compliment, fixing something, nothing.
export function behavefour(m, L) {
  need(m.choices.length === 4, 'four choices');
  const out = [];
  m.choices.forEach((c, i) => {
    const x = 2 + (i % 2) * 150;
    const y = 2 + Math.floor(i / 2) * 134;
    const [cx, cy] = [x + 73, y + 46];
    out.push(rect(x, y, 146, 126, i === 3 ? 'mc-ext' : 'mc-cell'), ...text(cx, y + 102, L(c), { width: 138, cls: B }));
    if (i === 0) out.push(...coin(cx - 16, cy + 4), ...coin(cx + 14, cy - 4));
    if (i === 1) out.push(rect(cx - 6, cy - 26, 48, 32, 'mc-cell-on', 12), poly([[cx - 2, cy + 2], [cx + 12, cy + 4], [cx - 8, cy + 14]], 'mc-node-on'), tick(cx + 18, cy - 9), big(cx - 28, cy + 8));
    if (i === 2) out.push(spanner(cx - 2, cy + 2));
    if (i === 3) out.push(big(cx, cy + 6, 'mc-head-m'));
  });
  return [out, 264];
}

// Your half page goes over the line to the people who decide; you stay on your side.
export function behavehandover(m, L) {
  need(m.lines.length === 3, 'three lines on the page');
  const out = [big(76, 26), ...text(98, 26, L(m.you), { width: 60, ...START, cls: B }), poly([[2, 58], [128, 58], [150, 80], [150, 262], [2, 262]], 'mc-ghost'), path('M128 58V80H150', 'mc-stop mc-frame')];
  m.lines.forEach((t, i) => out.push(...text(14, 108 + i * 58, L(t), { width: 130, ...START, cls: B }), ...(i ? [line(14, 78 + i * 58, 138, 78 + i * 58, 'mc-thin')] : [])));
  out.push(line(168, 8, 168, 262, 'mc-lost'), line(152, 160, 180, 160, 'mc-arc'), arrow(192, 160, 1, 0, 'mc-head', 13));
  out.push(big(224, 72, 'mc-head-m'), big(268, 72, 'mc-head-m'), ...text(246, 26, L(m.they), { width: 104, cls: B }), ...box(196, 98, 102, 124, L(m.decide), true));
  return [out, 266];
}

// Four people who keep quiet, each with the thought behind it, in a fixed order: a telling-off, a report that goes nowhere,
// a colleague, a spanner.
export function behavethoughts(m, L) {
  need(m.reasons.length === 4, 'four reasons');
  const out = [];
  m.reasons.forEach((r, i) => {
    const x = 2 + (i % 2) * 150;
    const y = 2 + Math.floor(i / 2) * 154;
    const [cx, cy] = [x + 86, y + 40];
    out.push(rect(x, y, 146, 146, 'mc-cell'), ...text(x + 73, y + 120, L(r), { width: 136, cls: B }));
    out.push(el('ellipse', { class: 'mc-ext-solid', cx, cy, rx: 50, ry: 32 }), dot(x + 42, y + 70, 5, 'mc-ext-solid'), dot(x + 32, y + 80, 3, 'mc-ext-solid'), big(x + 20, y + 86, 'mc-head-m', 1.5));
    if (i === 0) out.push(big(cx - 14, cy + 6, 'mc-head', 1.4), poly([[cx + 18, cy - 22], [cx + 6, cy + 2], [cx + 15, cy + 2], [cx + 9, cy + 20], [cx + 28, cy - 6], [cx + 18, cy - 6], [cx + 26, cy - 22]], 'mc-head-on'));
    if (i === 1) out.push(rect(cx - 32, cy - 11, 34, 23, 'mc-frame', 2), path(`M${cx - 32} ${cy - 9}L${cx - 15} ${cy + 3}L${cx + 2} ${cy - 9}`, 'mc-line'), line(cx + 8, cy, cx + 20, cy, 'mc-lost'), ...text(cx + 30, cy, '0', { width: 20, cls: 'mc-big' }));
    if (i === 2) out.push(big(cx - 13, cy + 3, 'mc-head-m', 1.4), big(cx + 13, cy + 3, 'mc-head', 1.4));
    if (i === 3) out.push(spanner(cx - 3, cy + 2));
  });
  return [out, 304];
}

// Three ways to ask, each with the share of people who then named the fault, on one scale.
export function behaveasked(m, L) {
  need(m.rows.length === 3 && m.rows.every((r) => r.share >= 0 && r.share <= 100), 'three questions with a share from 0 to 100');
  const out = [...text(2, 12, L(m.head), { width: 296, ...START, cls: 'mc-m' })];
  m.rows.forEach((r, i) => {
    const y = 48 + i * 84;
    out.push(...text(2, y, L(r.ask), { width: 296, ...START, cls: B }), rect(2, y + 16, 246, 30, 'mc-cell', 4), rect(2, y + 16, 2.46 * r.share, 30, 'mc-cell-on', 4), ...text(256, y + 31, `${r.share}%`, { width: 44, ...START, cls: B }));
  });
  return [out, 266];
}

// Two moments on a line of time under a slope: what can still be done early on, and what is left later.
export function behaveroom(m, L) {
  const slope = (x) => 44 + ((x - 20) / 260) * 118;
  const out = [poly([[20, slope(20)], [280, slope(280)], [280, 170], [20, 170]], 'mc-zone'), line(20, slope(20), 280, slope(280), 'mc-curve'), line(20, 170, 284, 170, 'mc-axis'), arrow(294, 170, 1, 0, 'mc-head-m', 9)];
  out.push(...text(150, 40, L(m.room), { width: 144, ...START, cls: B }));
  [[62, m.early], [238, m.late]].forEach(([x, name], i) => out.push(rect(x - 14, slope(x + 14), 28, 170 - slope(x + 14), 'mc-node-on', 2), ...text(i ? 298 : 2, 194, L(name), { width: 140, anchor: i ? 'end' : 'start', cls: B })));
  out.push(...text(150, 194, L(m.time), { width: 60, cls: 'mc-m' }));
  return [out, 210];
}

// The same three people twice: what the one in the middle gets from above is what he can hand down.
export function behavetop(m, L) {
  need(m.who.length === 3 && m.left.length === 2 && m.right.length === 2, 'three levels, two things that go down on each side');
  const out = [];
  const Y = [30, 144, 262];
  [[2, m.left, 'mc-dash', 'mc-head-on'], [152, m.right, 'mc-arc', 'mc-head']].forEach(([x, words, cls, head], side) => {
    out.push(rect(x, 2, 146, 292, side ? 'mc-zone' : 'mc-frame', 6));
    Y.forEach((y, i) => {
      if (i < 2) out.push(big(x + 24, y, i ? 'mc-head' : 'mc-head-m', 1.6), ...down(x + 24, y + 22, Y[i + 1] - 20, cls, head), ...text(x + 38, y + 58, L(words[i]), { width: 106, ...START, cls: B }));
      else out.push(...[12, 28, 44].map((dx) => big(x + dx, y + 2, 'mc-head-m', 0.85)));
      out.push(...text(x + (i < 2 ? 46 : 60), y, L(m.who[i]), { width: 98, ...START }));
    });
  });
  return [out, 296];
}
