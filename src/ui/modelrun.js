// The drawings of pm.run and pm.close (running a project and closing it). Same pencil and same rules as modelshapes.js:
// data in, plain nodes out, colours through the mc- classes. A number that follows from another one is worked out here.
import { need, r1, el, path, line, poly, rect, arrow, text, wrap } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const S = { cls: 'mc-s', font: 13 };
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
  out.push(line(X(now), y1, X(now), y0, 'mc-thin'), run(pv, 'mc-dash'), run(ac, 'mc-spine'), run(ev, 'mc-curve'));
  for (const v of [p, a, e]) out.push(dot(X(now), Y(v), 5, v === e ? 'mc-head-on' : 'mc-head'));
  [['PV', p], ['AC', a], ['EV', e]].forEach(([k, v]) => out.push(...text(X(now) + 12, Y(v) + 2, `${k} ${v}`, { width: 90, anchor: 'start', cls: 'mc-b' })));
  out.push(...text(x0 + 8, 14, `${L(m.y)} ↑`, { width: 200, anchor: 'start', cls: 'mc-m' }), ...text(X(now), 248, L(m.today), { width: 80, cls: 'mc-m' }), ...text(x1, 248, `${L(m.x)} →`, { width: 80, anchor: 'end', cls: 'mc-m' }));
  [[m.planned, 'mc-dash'], [m.earned, 'mc-curve'], [m.spent, 'mc-spine']].forEach(([l, cls], i) => { const y = 270 + i * 18; out.push(line(10, y, 44, y, cls), ...text(56, y, L(l), { width: 240, anchor: 'start', ...S })); });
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
  out.push(path(through(pts), 'mc-curve'), path(through([last, end]), 'mc-dash'), dot(...last, 6, 'mc-head-on'), dot(...end, 6, 'mc-head'), poly([[cross, cy - half - 8], [cross + 11, cy - half + 10], [cross - 11, cy - half + 10]], 'mc-warn'));
  out.push(...text(2, cy - half - 14, L(m.edge), { width: 150, anchor: 'start', cls: 'mc-b' }), ...text(2, cy + half + 18, L(m.edge), { width: 150, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(298, cy + 14, L(m.plan), { width: 60, anchor: 'end', cls: 'mc-m' }), ...text(last[0], cy + 32, L(m.now), { width: 60, cls: 'mc-b' }), ...text(266, 40, L(m.forecastName), { width: 66, cls: 'mc-b' }));
  out.push(arrow(150, 226, 0, 1, 'mc-head', 12), line(150, 196, 150, 216, 'mc-arc'), rect(50, 228, 200, 52, 'mc-cell-on'), ...text(150, 254, L(m.board), { width: 190, cls: 'mc-b mc-on' }));
  out.push(...text(157, 208, L(m.report), { width: 142, anchor: 'start', font: 13, cls: 'mc-m mc-s' }));
  return [out, 286];
}

// Nemawashi: first dig around the roots, then move the tree. Below: each member is spoken to before the meeting.
export function transplant(m, L) {
  need(Number.isInteger(m.members) && m.members >= 2 && m.members <= 6, 'members: from 2 to 6');
  const tree_ = (x) => [el('ellipse', { class: 'mc-cell', cx: x, cy: 44, rx: 38, ry: 34 }), rect(x - 5, 74, 10, 40, 'mc-head', 2), ...['M0 114q-10 10-30 12', 'M0 114q10 12 30 14', 'M0 114q-2 14-8 22', 'M0 114q4 14 14 20'].map((d) => path(d.replace('M0 ', `M${x} `), 'mc-arc'))];
  const out = [line(2, 114, 298, 114, 'mc-thin'), ...tree_(66), ...tree_(234)];
  for (const s of [-1, 1]) out.push(path(`M${66 + s * 36} 114q${s * 0} 30 ${s * 14} 34`, 'mc-stop'), path(`M${66 + s * 36} 114v30q0 6 ${-s * 8} 8`, 'mc-stop'));
  out.push(line(128, 62, 158, 62, 'mc-spine'), arrow(172, 62, 1, 0, 'mc-head', 14));
  out.push(...text(66, 172, L(m.dig), { width: 126, cls: 'mc-b' }), ...text(234, 172, L(m.move), { width: 120, cls: 'mc-b' }));
  out.push(line(2, 208, 298, 208, 'mc-thin'), ...text(150, 226, L(m.talk), { width: 290, cls: 'mc-b' }));
  const gap = 280 / m.members;
  for (let i = 0; i < m.members; i++) {
    const x = 10 + gap * (i + 0.5);
    out.push(dot(x, 252, 9, 'mc-head'), path(`M${r1(x - 14)} 280a14 16 0 0 1 28 0z`, 'mc-head'));
  }
  out.push(...text(150, 302, L(m.then), { width: 290, cls: 'mc-m' }));
  return [out, 316];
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
  for (const x of [48, 72, 96]) out.push(line(x, 104, x - 8, 122, 'mc-dash'));
  out.push(path('M168 92H292L272 136H188Z', 'mc-node'), path('M176 108H284L272 134H188Z', 'mc-cell-on'), path('M150 140q19 -8 37 0t37 0t37 0t37 0', 'mc-wave'), path('M2 140q19 -8 37 0t37 0t37 0t37 0', 'mc-wave'));
  out.push(line(124, 54, 152, 54, 'mc-spine'), arrow(166, 54, 1, 0, 'mc-head', 13), ...text(148, 24, L(m.happens), { width: 130, cls: 'mc-m' }));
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
  for (const [x, dy] of [[18, 0], [250, 0]]) for (const y of [112, 130, 148]) out.push(line(x, y + dy, x + 32, y + dy, 'mc-rule'));
  [104, 120, 136].forEach((y, i) => out.push(dot(96, y, 6, i === 1 ? 'mc-head-on' : 'mc-head'), line(110, y, 204 - i * 14, y, 'mc-rule')));
  for (const x of [104, 150, 196]) out.push(dot(x, 196, 9, 'mc-head'), path(`M${x - 14} 224a14 16 0 0 1 28 0z`, 'mc-head'));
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

// Single and double loop: back from the result to what you do, or further back to the rule behind it.
export function doubleloop(m, L) {
  const box = (y, label, cls, tcls) => [rect(76, y, 136, 52, cls), ...text(144, y + 26, L(label), { width: 128, cls: tcls })];
  const out = [...box(4, m.rule, 'mc-cell-on', 'mc-b mc-on'), ...box(104, m.action, 'mc-cell', 'mc-b'), ...box(204, m.result, 'mc-cell', 'mc-b')];
  for (const y of [58, 158]) out.push(line(144, y, 144, y + 34, 'mc-arc'), arrow(144, y + 44, 0, 1));
  out.push(path('M212 222Q262 222 262 176Q262 134 226 134', 'mc-arc'), arrow(214, 134, -1, 0, 'mc-head', 12));
  out.push(path('M76 240Q6 240 6 135Q6 30 62 30', 'mc-spine'), arrow(75, 30, 1, 0, 'mc-head', 14));
  out.push(...text(298, 248, L(m.single), { width: 90, anchor: 'end', cls: 'mc-b' }), ...text(2, 272, L(m.double), { width: 110, anchor: 'start', cls: 'mc-b' }));
  return [out, 286];
}

// Difference in differences: your line and a comparable one, before and after; the gap after minus the gap before.
export function did(m, L) {
  const [a, b] = m.yours;
  const [c, d] = m.other;
  need(a > c && b > d && c > 0 && d > 0, 'yours above other, both times: the card shows a gap');
  need(b - d < a - c, 'the gap after is smaller than the gap before');
  const [y0, y1, x0, x1, high] = [214, 40, 62, 238, a];
  const Y = (v) => y0 - (v / high) * (y0 - y1);
  const out = [line(2, y0, 298, y0, 'mc-axis')];
  out.push(line(x0, Y(a), x1, Y(b), 'mc-curve'), line(x0, Y(c), x1, Y(d), 'mc-dash'));
  for (const [x, u, v] of [[x0, a, c], [x1, b, d]]) out.push(dot(x, Y(u), 6, 'mc-head-on'), dot(x, Y(v), 6, 'mc-head'), path(`M${x} ${r1(Y(u) + 8)}V${r1(Y(v) - 8)}`, 'mc-stop'));
  out.push(...text(x0 - 10, Y(a), String(a), { anchor: 'end', cls: 'mc-b' }), ...text(x0 - 10, Y(c), String(c), { anchor: 'end', cls: 'mc-b' }), ...text(x1 + 10, Y(b), String(b), { anchor: 'start', cls: 'mc-b' }), ...text(x1 + 10, Y(d), String(d), { anchor: 'start', cls: 'mc-b' }));
  out.push(...text(x0, y0 + 18, L(m.before), { width: 110, cls: 'mc-b' }), ...text(x1, y0 + 18, L(m.after), { width: 110, cls: 'mc-b' }));
  [[m.mine, 'mc-curve'], [m.theirs, 'mc-dash']].forEach(([l, cls], i) => { const y = 12 + i * 18; out.push(line(108, y - (i ? 0 : 0), 140, y, cls), ...text(150, y, L(l), { width: 148, anchor: 'start', ...S })); });
  const gap = (when, u, v) => `${L(m.gap)} ${L(when)}: ${u} − ${v} = ${u - v}`;
  out.push(...text(10, 262, gap(m.before, a, c), { width: 290, anchor: 'start' }), ...text(10, 282, gap(m.after, b, d), { width: 290, anchor: 'start' }));
  out.push(...text(10, 308, `${L(m.effect)}: ${b - d} − ${a - c} = ${num(L, (b - d) - (a - c))}`, { width: 290, anchor: 'start', cls: 'mc-b' }));
  return [out, 320];
}

// Sunk cost: what is paid lies under water; the choice is made ahead, on the road from today.
export function sunk(m, L) {
  need(m.ways.length === 2, 'ways: two ways ahead');
  const out = [path('M2 178q19 -8 37 0t37 0t37 0t37 0t37 0t37 0t37 0t37 0', 'mc-wave')];
  out.push(rect(36, 198, 228, 66, 'mc-zone', 8), ...[64, 88, 112].map((x) => dot(x, 248, 9, 'mc-head')), ...text(150, 216, L(m.spent), { width: 220, cls: 'mc-b' }), ...text(150, 278, L(m.gone), { width: 290, cls: 'mc-m', from: 'top' }));
  out.push(dot(150, 140, 11, 'mc-node-on'), path('M134 172a16 20 0 0 1 32 0z', 'mc-head'), ...text(150, 108, L(m.today), { width: 90, cls: 'mc-b' }));
  m.ways.forEach((w, i) => {
    const s = i ? 1 : -1;
    out.push(path(`M${150 + s * 16} 134Q${150 + s * 76} 132 ${150 + s * 76} 100`, 'mc-arc'), arrow(150 + s * 76, 88, 0, -1, 'mc-head', 12));
    out.push(rect(i ? 154 : 2, 24, 144, 58, i ? 'mc-cell' : 'mc-cell-on'), ...text(i ? 226 : 74, 53, L(w), { width: 134, cls: i ? 'mc-b' : 'mc-b mc-on' }));
  });
  out.push(...text(150, 10, L(m.choose), { width: 290, cls: 'mc-b' }));
  return [out, 280 + 17 * wrap(L(m.gone), 290).length];
}

// The 4L: four questions in a square, no order between them.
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
  const cls = ['mc-cell', 'mc-gap', 'mc-cell-on'];
  m.groups.forEach((g, i) => {
    for (let v = g.from; v <= g.to; v++) {
      const x = 3 + v * w;
      out.push(rect(x, 60, w - 2.5, 46, cls[i], 3), ...text(x + (w - 2.5) / 2, 83, String(v), { width: 30, cls: i === 2 ? 'mc-b mc-on' : 'mc-b' }));
    }
    const [a, b] = [3 + g.from * w, 3 + (g.to + 1) * w - 2.5];
    out.push(path(`M${r1(a)} 116v8H${r1(b)}v-8`, 'mc-frame'));
  });
  const [low, mid, top] = m.groups;
  out.push(...text(3 + 3.5 * w, 144, L(low.name), { width: 170, cls: 'mc-b' }), ...text(3 + 8 * w, 144, L(mid.name), { width: 62, cls: 'mc-b' }), ...text(298, 34, L(top.name), { width: 100, anchor: 'end', cls: 'mc-big' }));
  out.push(...text(3, 34, L(m.scale), { width: 160, anchor: 'start', cls: 'mc-m' }));
  out.push(rect(2, 176, 296, 84, 'mc-ext'), ...text(150, 200, 'NPS =', { width: 120, cls: 'mc-big' }), ...text(150, 234, L(m.sum), { width: 280, cls: 'mc-b' }));
  return [out, 270];
}
