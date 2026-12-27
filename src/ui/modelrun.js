// The drawings of pm.run and pm.close (running a project and closing it). Same pencil and same rules as modelshapes.js:
// data in, plain nodes out, colours through the mc- classes. A number that follows from another one is worked out here.
import { need, r1, el, path, line, poly, rect, arrow, text, wrap } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const S = { cls: 'mc-s', font: 13 };
// A person: a head at (x, y) and shoulders under it.
const person = (x, y, r = 9) => [dot(x, y, r, 'mc-head'), path(`M${r1(x - 1.5 * r)} ${y + 3.1 * r}a${1.5 * r} ${1.7 * r} 0 0 1 ${3 * r} 0z`, 'mc-head')];
// A number as people write it: a comma in Dutch, a point in English, a real minus sign.
const num = (L, v) => { const s = String(Math.round(v * 1000) / 1000).replace('-', '−'); return L({ nl: s.replace('.', ','), en: s }); };
const through = (pts) => `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}`;

// Brooks: two teams, every pair joined by one line; the number of lines is n(n-1)/2.
export function mesh(m, L) {
  need(m.teams.length === 2 && m.teams.every((n) => Number.isInteger(n) && n >= 2 && n <= 6), 'teams: two sizes from 2 to 6');
  const out = [];
  m.teams.forEach((n, i) => {
    const [cx, cy, R] = [74 + i * 152, 104, 62];
    const at = Array.from({ length: n }, (_, k) => [cx + R * Math.sin((2 * Math.PI * k) / n), cy - R * Math.cos((2 * Math.PI * k) / n)]);
    at.forEach((a, k) => at.slice(k + 1).forEach((b) => out.push(line(...a, ...b, 'mc-arc'))));
    out.push(...at.map(([x, y]) => dot(x, y, 10, 'mc-node-on')));
    out.push(...text(cx, 190, `${n} ${L(m.people)}`, { width: 140, cls: 'mc-b' }), ...text(cx, 212, `${n * (n - 1) / 2} ${L(m.lines)}`, { width: 140, cls: 'mc-big' }));
  });
  out.push(line(150, 30, 150, 224, 'mc-thin'), ...text(150, 250, L(m.formula), { width: 280, cls: 'mc-b' }));
  return [out, 266];
}

// Earned value: planned over the whole project, earned and spent until now, and the two gaps as ratios.
export function earned(m, L) {
  const { weeks, now, pv, ev, ac } = m;
  need(pv.length === weeks + 1 && ev.length === now + 1 && ac.length === now + 1 && now < weeks, 'pv: one value a week; ev and ac: one value a week until now');
  need([pv, ev, ac].every((v) => v[0] === 0 && v.every((n, i) => !i || n >= v[i - 1])), 'pv, ev and ac start at 0 and never fall');
  const [p, e, a] = [pv[now], ev[now], ac[now]];
  need(e < p && e < a, 'ev below pv and ac: the card shows work behind and over budget');
  const top = pv[weeks];
  const [x0, x1, y0, y1] = [10, 292, 232, 30];
  const X = (w) => x0 + ((x1 - x0) * w) / weeks;
  const Y = (v) => y0 - ((y0 - y1) * v) / top;
  const run = (v, cls) => path(through(v.map((n, w) => [X(w), Y(n)])), cls);
  const out = [line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 8, 'mc-axis')];
  out.push(line(X(now), y1, X(now), y0, 'mc-thin'), run(pv, 'mc-dash'), run(ac, 'mc-run'), run(ev, 'mc-curve'));
  // Each dot in the colour of its line.
  for (const [v, cls] of [[p, 'mc-head-on'], [a, 'mc-run-dot'], [e, 'mc-head']]) out.push(dot(X(now), Y(v), 5, cls));
  [['PV', p], ['AC', a], ['EV', e]].forEach(([k, v]) => out.push(...text(X(now) + 12, Y(v) + 2, `${k} ${v}`, { width: 90, anchor: 'start', cls: 'mc-b' })));
  out.push(...text(x0 + 8, 14, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' }), ...text(X(now), 248, L(m.today), { width: 80, cls: 'mc-m' }), ...text(x1, 248, `${L(m.x)} →`, { width: 80, anchor: 'end', cls: 'mc-m' }));
  [[m.planned, 'mc-dash'], [m.earned, 'mc-curve'], [m.spent, 'mc-run']].forEach(([l, cls], i) => { const y = 270 + i * 18; out.push(line(10, y, 44, y, cls), ...text(56, y, L(l), { width: 240, anchor: 'start', ...S })); });
  out.push(...text(10, 328, `SPI = ${e} / ${p} = ${num(L, e / p)}: ${L(m.behind)}`, { width: 290, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(10, 350, `CPI = ${e} / ${a} = ${num(L, e / a)}: ${L(m.over)}`, { width: 290, anchor: 'start', cls: 'mc-b' }));
  return [out, 362];
}

// Management by exception: a road with two edges (the tolerance). The work so far stays inside; the forecast leaves it.
export function road(m, L) {
  need(m.tolerance > 0 && m.path.length >= 3 && m.path.every((v) => Math.abs(v) < m.tolerance), 'path: at least three points inside the tolerance');
  need(m.forecast > m.tolerance && m.forecast <= 2 * m.tolerance, 'forecast: beyond the tolerance, at most twice as far');
  const [cy, half] = [130, 46];
  const Y = (v) => cy - (v / m.tolerance) * half;
  const pts = m.path.map((v, i) => [10 + (i * 140) / (m.path.length - 1), Y(v)]);
  const end = [262, Y(m.forecast)];
  const last = pts[pts.length - 1];
  const cross = last[0] + ((end[0] - last[0]) * (last[1] - (cy - half))) / (last[1] - end[1]);
  const out = [rect(2, cy - half, 296, 2 * half, 'mc-zone', 0), line(2, cy - half, 298, cy - half, 'mc-stop'), line(2, cy + half, 298, cy + half, 'mc-stop'), line(2, cy, 298, cy, 'mc-thin')];
  out.push(path(through(pts), 'mc-curve'), path(through([last, end]), 'mc-dash'), dot(...last, 6, 'mc-head'), dot(...end, 6, 'mc-head-on'), poly([[cross, cy - half - 8], [cross + 11, cy - half + 10], [cross - 11, cy - half + 10]], 'mc-warn'));
  out.push(...text(2, cy - half - 14, L(m.edge), { width: 150, anchor: 'start', cls: 'mc-b' }), ...text(2, cy + half + 18, L(m.edge), { width: 150, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(298, cy + 14, L(m.plan), { width: 60, anchor: 'end', cls: 'mc-m' }), ...text(last[0], cy + 32, L(m.now), { width: 60, cls: 'mc-b' }), ...text(266, 40, L(m.forecastName), { width: 66, cls: 'mc-b' }));
  out.push(arrow(150, 226, 0, 1, 'mc-head', 12), line(150, 196, 150, 216, 'mc-arc'), rect(50, 228, 200, 52, 'mc-cell-on'), ...text(150, 254, L(m.board), { width: 190, cls: 'mc-b mc-on' }));
  out.push(...text(160, 208, L(m.report), { width: 141, anchor: 'start', font: 13, cls: 'mc-m mc-s' }));
  return [out, 286];
}

// Nemawashi: dig around the roots, so that a ball of earth comes loose; only then does the tree go to its new hole.
// Below, in the same two columns: each member is spoken to alone, only then all of them sit at one table.
export function transplant(m, L) {
  need(Number.isInteger(m.members) && m.members >= 2 && m.members <= 6, 'members: from 2 to 6');
  const [a, b, g] = [74, 226, 104]; // the two columns and the ground
  const tree = (x, foot) => [
    path(`M${x - 28} ${foot}H${x + 28}V${foot + 12}Q${x + 26} ${foot + 30} ${x} ${foot + 30}Q${x - 26} ${foot + 30} ${x - 28} ${foot + 12}Z`, 'mc-flame'),
    el('ellipse', { class: 'mc-go', cx: x, cy: foot - 62, rx: 34, ry: 28 }), rect(x - 5, foot - 38, 10, 38, 'mc-head', 2),
    ...['q-8 8-20 8', 'q8 8 20 8', 'q-2 12-9 20', 'q2 12 9 20'].map((d) => path(`M${x} ${foot}${d}`, 'mc-arc')),
  ];
  const out = [...tree(a, g), ...tree(b, g - 14)];
  // The trench around the old place; the new hole.
  out.push(path(`M2 ${g}H${a - 44}V${g + 34}H${a - 31}V${g}M${a + 31} ${g}V${g + 34}H${a + 44}V${g}H146`, 'mc-frame'), path(`M156 ${g}H${b - 36}V${g + 34}H${b + 36}V${g}H298`, 'mc-frame'));
  out.push(line(124, 48, 160, 48, 'mc-spine'), arrow(174, 48, 1, 0, 'mc-head', 14), line(284, 44, 284, 70, 'mc-spine'), arrow(284, 84, 0, 1, 'mc-head', 14));
  out.push(...text(a, 164, L(m.dig), { width: 136, cls: 'mc-b' }), ...text(b, 164, L(m.move), { width: 136, cls: 'mc-b' }), line(2, 192, 298, 192, 'mc-thin'));
  const gap = 128 / m.members;
  for (let i = 0; i < m.members; i++) {
    const x = 10 + gap * (i + 0.5);
    out.push(poly([[x - 9, 208], [x + 9, 208], [x + 9, 220], [x + 3, 220], [x, 225], [x - 3, 220], [x - 9, 220]], 'mc-ext-solid'), ...person(x, 238, 6.5));
    out.push(...person(170 + (112 / m.members) * (i + 0.5), 222, 6.5));
  }
  out.push(rect(166, 244, 120, 16, 'mc-cell-on', 4), line(140, 240, 146, 240, 'mc-spine'), arrow(160, 240, 1, 0, 'mc-head', 14));
  out.push(...text(a, 288, L(m.talk), { width: 136, cls: 'mc-b' }), ...text(b, 288, L(m.then), { width: 136, cls: 'mc-b' }));
  return [out, 308];
}

// Scope creep: a cart with the agreed load, and parcels added one at a time.
export function cart(m, L) {
  need(Number.isInteger(m.parcels) && m.parcels >= 2 && m.parcels <= 5, 'parcels: from 2 to 5');
  const out = [line(2, 232, 298, 232, 'mc-axis'), path('M20 190H282M282 190L298 150', 'mc-ladder'), dot(70, 210, 20, 'mc-node'), dot(230, 210, 20, 'mc-node'), dot(70, 210, 4, 'mc-head'), dot(230, 210, 4, 'mc-head')];
  out.push(rect(62, 128, 178, 60, 'mc-cell-on'), ...text(151, 158, L(m.agreed), { width: 170, cls: 'mc-b mc-on' }));
  // Parcels stacked on top, each a little further out: nobody chose the whole stack.
  const at = [[70, 98], [146, 98], [110, 68], [182, 68], [146, 38]];
  for (let i = 0; i < m.parcels; i++) {
    const [x, y] = at[i];
    out.push(rect(x, y, 56, 29, 'mc-wait', 3), ...text(x + 28, y + 15, `+1`, { cls: 'mc-b' }));
  }
  out.push(...text(150, 14, L(m.added), { width: 290, cls: 'mc-b' }), ...text(150, 254, L(m.nobody), { width: 290, cls: 'mc-m', from: 'top' }));
  return [out, 254 + 17 * wrap(L(m.nobody), 290).length];
}

// Risk or issue: a cloud that may rain, and water already in the boat. sides: the risk, then the issue.
export function boat(m, L) {
  need(m.sides.length === 2, 'sides: two sides, risk and issue');
  const [risk, issue] = m.sides;
  const out = [path('M34 92a22 22 0 0 1 8-42a30 30 0 0 1 54-6a24 24 0 0 1 14 48z', 'mc-cell')];
  for (const x of [48, 72, 96]) out.push(line(x, 104, x - 8, 122, 'mc-lost'));
  out.push(path('M168 92H292L272 136H188Z', 'mc-node'), path('M176 108H284L272 134H188Z', 'mc-cell-on'), path('M150 140q19 -8 37 0t37 0t37 0t37 0', 'mc-wave'), path('M2 140q19 -8 37 0t37 0t37 0t37 0', 'mc-wave'));
  out.push(line(150, 58, 180, 58, 'mc-spine'), arrow(194, 58, 1, 0, 'mc-head', 13), ...text(182, 30, L(m.happens), { width: 130, cls: 'mc-m' }));
  [risk, issue].forEach((s, i) => {
    const x = 74 + i * 156;
    out.push(...text(x, 164, L(s.name), { width: 130, cls: 'mc-big' }), ...text(x, 188, L(s.when), { width: 136, cls: 'mc-b' }));
    out.push(rect(x - 70, 206, 140, 58, i ? 'mc-cell-on' : 'mc-cell'), ...text(x, 235, L(s.list), { width: 130, cls: i ? 'mc-b mc-on' : 'mc-b' }));
  });
  return [out, 268];
}

// Obeya: one big room, the boards of a programme on three walls, the team in the middle.
export function room(m, L) {
  need(m.walls.length === 3, 'walls: three');
  const out = [path('M2 36L66 70H234L298 36M66 70V176M234 70V176M2 240L66 176H234L298 240', 'mc-frame')];
  const board = (pts) => poly(pts, 'mc-cell');
  out.push(board([[8, 66], [60, 90], [60, 160], [8, 196]]), board([[76, 82], [224, 82], [224, 162], [76, 162]]), board([[240, 90], [292, 66], [292, 196], [240, 160]]));
  // What hangs there: a target, a planning of bars, a list of problems.
  out.push(...[[16, 'mc-node-on'], [10, 'mc-gap'], [5, 'mc-node-on']].map(([r, cls]) => el('ellipse', { class: cls, cx: 34, cy: 128, rx: r, ry: 1.5 * r })));
  [[90, 50], [118, 62], [160, 48]].forEach(([x, w], i) => out.push(rect(x, 98 + i * 18, w, 9, 'mc-cell-on', 3)));
  for (const y of [110, 128, 146]) out.push(dot(252, y, 4.5, 'mc-head-on'), line(262, y, 284, y, 'mc-rule'));
  for (const x of [104, 150, 196]) out.push(...person(x, 196));
  const [a, b, c] = m.walls;
  out.push(...text(2, 18, L(a), { width: 90, anchor: 'start', cls: 'mc-b' }), ...text(150, 56, L(b), { width: 150, cls: 'mc-b' }), ...text(298, 18, L(c), { width: 100, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(150, 262, L(m.name), { width: 290, cls: 'mc-b' }));
  return [out, 276];
}

// A run chart: weekly values, the median of the weeks before drawn through, and the run under it after the change.
export function runchart(m, L) {
  const s = [...m.before].sort((a, b) => a - b);
  const median = (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2;
  need(m.after.length >= 6 && m.after.every((v) => v < median), 'after: at least six points in a row under the median');
  const all = [...m.before, ...m.after];
  const [x0, y0, y1, high] = [14, 232, 44, Math.max(...all)];
  const X = (i) => x0 + 8 + (i * 268) / (all.length - 1);
  const Y = (v) => y0 - (v / high) * (y0 - y1);
  const cut = (X(m.before.length - 1) + X(m.before.length)) / 2;
  const out = [line(x0, y0, 298, y0, 'mc-axis'), line(x0, y0, x0, y1 - 8, 'mc-axis'), line(cut, y1 - 8, cut, y0, 'mc-dash')];
  out.push(line(x0, Y(median), 298, Y(median), 'mc-stop'), path(through(all.map((v, i) => [X(i), Y(v)])), 'mc-arc'));
  all.forEach((v, i) => out.push(dot(X(i), Y(v), 5, i < m.before.length ? 'mc-head' : 'mc-head-on')));
  out.push(...text((x0 + cut) / 2, 18, L(m.baseline), { width: cut - x0, cls: 'mc-b' }), ...text((cut + 298) / 2, 18, L(m.changed), { width: 298 - cut, cls: 'mc-b' }));
  out.push(...text(298, Y(median) - 14, L(m.median), { width: 90, anchor: 'end', cls: 'mc-b' }));
  const from = X(m.before.length) - 6;
  out.push(path(`M${r1(from)} 240V248H294V240`, 'mc-frame'), ...text((from + 294) / 2, 266, `${m.after.length} ${L(m.row)}`, { width: 140, cls: 'mc-big' }), ...text((from + 294) / 2, 290, L(m.shift), { width: 140, cls: 'mc-b' }));
  out.push(...text(x0, 250, L(m.time), { width: 90, anchor: 'start', cls: 'mc-m' }));
  return [out, 304];
}

// Single and double loop: back from the result to what you do, or further back to the assumption behind it.
export function doubleloop(m, L) {
  const box = (y, label, cls, tcls) => [rect(94, y, 112, 52, cls), ...text(150, y + 26, L(label), { width: 104, cls: tcls })];
  const out = [...box(4, m.rule, 'mc-cell-on', 'mc-b mc-on'), ...box(104, m.action, 'mc-cell', 'mc-b'), ...box(204, m.result, 'mc-cell', 'mc-b')];
  for (const y of [58, 158]) out.push(line(150, y, 150, y + 34, 'mc-arc'), arrow(150, y + 44, 0, 1));
  // Each name stands inside its own loop.
  out.push(path('M206 230Q290 230 290 180Q290 130 220 130', 'mc-ladder'), arrow(208, 130, -1, 0, 'mc-head', 14));
  out.push(path('M94 230Q8 230 8 130Q8 30 80 30', 'mc-ladder'), arrow(92, 30, 1, 0, 'mc-head', 14));
  out.push(...text(244, 180, L(m.single), { width: 60, cls: 'mc-b' }), ...text(52, 130, L(m.double), { width: 60, cls: 'mc-b' }));
  return [out, 262];
}

// Difference in differences: your line, a comparable one, and where yours would have ended if it had moved like the other.
export function did(m, L) {
  const [a, b] = m.yours;
  const [c, d] = m.other;
  need(a > c && b > d && c > 0 && d > 0, 'yours above other, both times: the card shows two lines that do not cross');
  need(c >= d && a - b > c - d, 'both fall, yours more: the card shows an effect');
  const alone = a - (c - d);
  const [y0, y1, x0, x1] = [186, 14, 40, 196];
  const Y = (v) => y0 - (v / a) * (y0 - y1);
  const out = [line(2, y0, 298, y0, 'mc-axis'), line(x0, Y(a), x1, Y(alone), 'mc-lost'), line(x0, Y(c), x1, Y(d), 'mc-dash'), line(x0, Y(a), x1, Y(b), 'mc-curve')];
  // Dots in the colour of their line; the end that never happened is an open one.
  out.push(dot(x1, Y(alone), 6, 'mc-ghost'), ...[[x0, a], [x1, b]].map(([x, v]) => dot(x, Y(v), 6, 'mc-head')), ...[[x0, c], [x1, d]].map(([x, v]) => dot(x, Y(v), 6, 'mc-head-on')));
  for (const v of [a, c]) out.push(...text(x0 - 10, Y(v), String(v), { anchor: 'end', cls: 'mc-b' }));
  for (const v of [alone, b, d]) out.push(...text(x1 + 10, Y(v), String(v), { anchor: 'start', cls: 'mc-b' }));
  out.push(path(`M230 ${r1(Y(alone))}h8V${r1(Y(b))}h-8`, 'mc-stop mc-frame'), ...text(246, (Y(alone) + Y(b)) / 2, `${L(m.effect)} ${alone - b}`, { width: 54, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(x0, y0 + 18, L(m.before), { width: 76, cls: 'mc-m' }), ...text(x1, y0 + 18, L(m.after), { width: 90, cls: 'mc-m' }));
  // The key is the sum at the same time.
  const rows = [['mc-curve', `${L(m.mine)}: ${a} − ${b} = ${a - b}`], ['mc-dash', `${L(m.theirs)}: ${c} − ${d} = ${c - d}`], ['mc-lost', L(m.without)]];
  rows.forEach(([cls, t], i) => { const y = 232 + i * 21; out.push(line(6, y, 38, y, cls), ...text(48, y, t, { width: 250, anchor: 'start' })); });
  out.push(...text(48, 299, `${L(m.effect)}: ${a - b} − ${c - d} = ${a - b - (c - d)}`, { width: 250, anchor: 'start', cls: 'mc-b' }));
  return [out, 312];
}

// Sunk cost: what is paid lies under water; the choice is made ahead, on the road from today.
export function sunk(m, L) {
  need(m.ways.length === 2, 'ways: two ways ahead');
  const out = [path('M2 178q19 -8 37 0t37 0t37 0t37 0t37 0t37 0t37 0t37 0', 'mc-wave')];
  out.push(rect(36, 198, 228, 66, 'mc-zone', 8), ...[124, 150, 176].flatMap((x) => [dot(x, 244, 11, 'mc-head'), ...text(x, 244, '€', { cls: 'mc-b mc-on' })]), ...text(150, 216, L(m.spent), { width: 220, cls: 'mc-b' }), ...text(150, 284, L(m.gone), { width: 290, cls: 'mc-m', from: 'top' }));
  out.push(dot(150, 140, 11, 'mc-node-on'), path('M134 172a16 20 0 0 1 32 0z', 'mc-head'), ...text(150, 108, L(m.today), { width: 90, cls: 'mc-b' }));
  // Two equal choices: the card does not say which one is right.
  m.ways.forEach((w, i) => {
    const s = i ? 1 : -1;
    out.push(path(`M${150 + s * 16} 134Q${150 + s * 76} 132 ${150 + s * 76} 100`, 'mc-arc'), arrow(150 + s * 76, 88, 0, -1, 'mc-head', 12));
    out.push(rect(i ? 154 : 2, 28, 144, 54, 'mc-ext-solid'), ...text(i ? 226 : 74, 55, L(w), { width: 134, cls: 'mc-b' }));
  });
  out.push(...text(150, 10, L(m.choose), { width: 290, cls: 'mc-b' }));
  return [out, 286 + 17 * wrap(L(m.gone), 290).length];
}

// The 4L: four boxes in a square, no order between them.
export function fourl(m, L) {
  need(m.boxes.length === 4, 'boxes: four');
  const out = [];
  m.boxes.forEach((b, i) => {
    const [x, y] = [2 + (i % 2) * 150, 2 + Math.floor(i / 2) * 134];
    out.push(rect(x, y, 146, 130, 'mc-cell'), ...text(x + 73, y + 30, L(b.word), { width: 136, cls: 'mc-big' }), ...text(x + 73, y + 82, L(b.ask), { width: 128 }));
  });
  return [out, 270];
}

// The Net Promoter Score: the scale from 0 to 10 in three groups, and the sum under it.
export function nps(m, L) {
  need(m.groups.length === 3 && JSON.stringify(m.groups.map((g) => [g.from, g.to])) === '[[0,6],[7,8],[9,10]]', 'groups: 0-6, 7-8 and 9-10');
  const w = 26.5;
  const out = [];
  const cls = ['mc-halt', 'mc-cell', 'mc-cell-on']; // taken off, not counted, counted
  m.groups.forEach((g, i) => {
    for (let v = g.from; v <= g.to; v++) {
      const x = 3 + v * w;
      out.push(rect(x, 60, w - 2.5, 46, cls[i], 3), ...text(x + (w - 2.5) / 2, 83, String(v), { width: 30, cls: i === 2 ? 'mc-b mc-on' : 'mc-b' }));
    }
    const [a, b] = [3 + g.from * w, 3 + (g.to + 1) * w - 2.5];
    out.push(path(i === 2 ? `M${r1(a)} 52v-6H${r1(b)}v6` : `M${r1(a)} 114v6H${r1(b)}v-6`, 'mc-frame'));
  });
  const [low, mid, top] = m.groups;
  out.push(...text(3 + 3.5 * w, 136, L(low.name), { width: 170, cls: 'mc-b' }), ...text(3 + 8 * w, 136, L(mid.name), { width: 62, cls: 'mc-b' }), ...text(295, 32, L(top.name), { width: 100, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(3, 32, L(m.scale), { width: 160, anchor: 'start', cls: 'mc-m' }));
  out.push(rect(2, 166, 296, 84, 'mc-ext'), ...text(150, 190, 'NPS =', { width: 120, cls: 'mc-big' }), ...text(150, 224, L(m.sum), { width: 280, cls: 'mc-b' }));
  return [out, 252];
}
