// The drawings of world.money, second half: national income, work, wages, trade and dependence. The first half is in
// modelmoney.js. Same pencil and rules as modelshapes.js: data in, plain nodes out.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 };
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });

// Three firms one after the other: what each buys (plain) and what it adds (colour). The added parts make the last price.
export function addvalue(m, L) {
  need(m.firms.length === 3, 'firms: three');
  m.firms.forEach((f, i) => need(f.sells > f.buys && f.buys === (i ? m.firms[i - 1].sells : 0), 'each buys what the one before sells'));
  const max = m.firms[2].sells;
  const y0 = 220;
  const H = (v) => (v * 180) / max;
  const out = [line(4, y0, 296, y0, 'mc-axis')];
  m.firms.forEach((f, i) => {
    const x = 10 + i * 98;
    if (f.buys) out.push(rect(x, y0 - H(f.buys), 80, H(f.buys), 'mc-cell mc-bar', 0), ...text(x + 40, y0 - H(f.buys) / 2, `\u20ac${f.buys}`, { cls: 'mc-m' }));
    const h = H(f.sells - f.buys);
    out.push(rect(x, y0 - H(f.sells), 80, h, 'mc-cell-on mc-bar', 0), ...text(x + 40, y0 - H(f.sells) + h / 2, `+\u20ac${f.sells - f.buys}`, { cls: 'mc-b mc-on' }));
    out.push(...text(x + 40, y0 - H(f.sells) - 13, `\u20ac${f.sells}`, { cls: 'mc-b' }), ...text(x + 40, y0 + 18, L(f.name), { width: 90, cls: 'mc-b' }));
  });
  const parts = m.firms.map((f) => `\u20ac${f.sells - f.buys}`).join(' + ');
  out.push(rect(2, 250, 296, 62, 'mc-node'), ...text(150, 270, L(m.total), { width: 280, cls: 'mc-m' }), ...text(150, 294, `${parts} = \u20ac${max}`, { width: 290, cls: 'mc-big' }));
  return [out, 314];
}

// A frame: what goes through a market or counts anyway inside it, what you do for yourself outside.
export function boundary(m, L) {
  need(m.inside.length === 3 && m.outside.length === 2, 'three inside and two outside');
  const out = [rect(2, 2, 296, 210, 'mc-frame', 12), ...text(150, 24, L(m.head), { width: 280, cls: 'mc-big' })];
  m.inside.forEach((t, i) => out.push(rect(14, 44 + i * 54, 272, 48, 'mc-cell-on'), ...text(150, 68 + i * 54, L(t), { width: 260, cls: 'mc-b mc-on' })));
  out.push(...text(150, 234, L(m.not), { width: 280, cls: 'mc-big' }));
  m.outside.forEach((t, i) => out.push(rect(14, 254 + i * 46, 272, 40, 'mc-gap'), rect(14, 254 + i * 46, 272, 40, 'mc-lost'), ...text(150, 274 + i * 46, L(t), { width: 260 })));
  return [out, 342];
}

// The size of the economy per quarter; the first two falls in a row are coloured.
export function quarters(m, L) {
  const v = m.values;
  need(v.length === 8 && v.every((x) => x > 0), 'values: eight quarters');
  const at = v.findIndex((x, i) => i >= 2 && x < v[i - 1] && v[i - 1] < v[i - 2]);
  need(at > 1, 'two falls in a row');
  const [lo, hi] = [Math.min(...v), Math.max(...v)];
  const X = (i) => 24 + i * 36;
  const Y = (x) => 210 - ((x - lo) * 150) / (hi - lo);
  const out = [rect(X(at - 2), 40, 72, 190, 'mc-warm', 0), ...text(2, 14, `${L(m.y)} \u2191`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  for (let i = 1; i < 8; i++) out.push(line(X(i - 1), Y(v[i - 1]), X(i), Y(v[i]), i === at || i === at - 1 ? 'mc-arc' : 'mc-run'));
  v.forEach((x, i) => out.push(dot(X(i), Y(x), 4, i === at || i === at - 1 ? 'mc-dot-on' : 'mc-run-dot')));
  out.push(line(12, 232, 292, 232, 'mc-axis'));
  for (let i = 0; i < 8; i++) out.push(...text(X(i), 246, `${L(m.q)}${(i % 4) + 1}`, { width: 34, cls: 'mc-m mc-s', ...S }));
  out.push(...text(X(at - 1), 272, L(m.mark), { width: 200, cls: 'mc-b' }));
  return [out, 290];
}

// Two questions in a row, three groups: the two with work or looking for it together make the labour force.
export function twoask(m, L) {
  const out = [];
  const box = (y, q) => [rect(2, y, 150, 74, 'mc-node'), ...text(77, y + 37, L(q), { width: 138, cls: 'mc-b' })];
  const end = (y, label, on) => [rect(182, y, 104, 74, on ? 'mc-cell-on' : 'mc-cell'), ...text(234, y + 37, L(label), { width: 98, cls: on ? 'mc-b mc-on' : 'mc-b' })];
  const to = (y, word) => [line(154, y, 172, y, 'mc-link'), arrow(180, y, 1, 0, 'mc-head-m', 8), ...text(166, y - 11, L(word), { width: 34, cls: 'mc-m mc-s', ...S })];
  const next = (y, word) => [line(60, y, 60, y + 30, 'mc-link'), arrow(60, y + 36, 0, 1, 'mc-head-m', 8), ...text(72, y + 18, L(word), { width: 50, anchor: 'start', cls: 'mc-m' })];
  out.push(...box(2, m.first), ...to(39, m.yes), ...end(2, m.work, true), ...next(76, m.no));
  out.push(...box(114, m.second), ...to(151, m.yes), ...end(114, m.jobless, true), ...next(188, m.no));
  out.push(rect(2, 226, 150, 56, 'mc-cell'), ...text(77, 254, L(m.out), { width: 140, cls: 'mc-b' }));
  out.push(path('M290 4h6v182h-6', 'mc-frame'), ...text(298, 212, L(m.force), { width: 140, anchor: 'end', cls: 'mc-big' }), ...text(298, 236, L(m.note), { width: 140, anchor: 'end', cls: 'mc-m' }));
  return [out, 284];
}

// Output as a surface: hours worked wide, output per hour high. Both can grow.
export function areagrow(m, L) {
  const out = [rect(40, 110, 170, 150, 'mc-cell-on', 0), ...text(125, 185, L(m.output), { width: 150, cls: 'mc-big mc-on' })];
  out.push(rect(210, 110, 46, 150, 'mc-ext', 0), rect(40, 64, 170, 46, 'mc-ext', 0));
  out.push(arrow(264, 185, 1, 0, 'mc-head', 13), arrow(125, 52, 0, -1, 'mc-head', 13));
  out.push(...text(125, 87, L(m.better), { width: 160, cls: 'mc-b' }), ...text(150, 30, L(m.per), { width: 280, cls: 'mc-m' }));
  out.push(...text(150, 280, L(m.hours), { width: 280, cls: 'mc-m' }), ...text(150, 304, L(m.more), { width: 280, cls: 'mc-b' }));
  return [out, 320];
}

// Two trades over time: in the first one more is made per hour, in the second not. Wages rise in both.
export function diverge(m, L) {
  need(m.panels.length === 2, 'panels: two');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 146;
    out.push(rect(2, y, 296, 138, 'mc-cell'), ...text(150, y + 18, L(p.head), { width: 280, cls: 'mc-b' }));
    out.push(line(16, y + 116, 196, y + 116, 'mc-axis'), line(16, y + 116, 16, y + 34, 'mc-axis'));
    const wage = [y + 100, y + 48];
    const made = i ? [y + 100, y + 100] : [y + 108, y + 54];
    out.push(line(18, wage[0], 190, wage[1], 'mc-arc'), line(18, made[0], 190, made[1], 'mc-run'));
    out.push(...text(196, wage[1] - (i ? 0 : 4), L(m.wage), { width: 96, anchor: 'start', cls: 'mc-b' }));
    out.push(...text(196, made[1] + (i ? -8 : 14), L(m.made), { width: 98, anchor: 'start', cls: 'mc-s', ...S }));
  });
  out.push(...text(150, 300, L(m.note), { width: 290, cls: 'mc-b' }));
  return [out, 318];
}

// Hours per piece for two people, and what one piece costs in the other one, worked out.
export function costhours(m, L) {
  need(m.people.length === 2 && m.tasks.length === 2 && m.hours.length === 2 && m.hours.flat().every((h) => h > 0), 'two people, two tasks');
  const out = [];
  const num = (v) => String(Math.round(v * 100) / 100).replace('.', L({ nl: ',', en: '.' }));
  const X = [2, 98, 200];
  m.tasks.forEach((t, j) => out.push(...text(X[j + 1] + 49, 14, L(t), { width: 98, cls: 'mc-b' })));
  m.people.forEach((p, i) => {
    const y = 30 + i * 56;
    out.push(...text(8, y + 25, L(p), { width: 86, anchor: 'start', cls: 'mc-b' }));
    m.hours[i].forEach((h, j) => out.push(rect(X[j + 1], y, 98, 50, 'mc-cell'), ...text(X[j + 1] + 49, y + 25, `${h} ${L(m.unit)}`, { width: 90 })));
  });
  out.push(...text(150, 162, L(m.gives), { width: 290, cls: 'mc-m' }));
  const cost = m.hours.map((h) => h[0] / h[1]);
  need(cost[0] !== cost[1], 'the two must differ');
  m.people.forEach((p, i) => {
    const y = 180 + i * 62;
    const on = cost[i] === Math.min(...cost);
    out.push(rect(2, y, 296, 56, on ? 'mc-cell-on' : 'mc-cell'), ...text(14, y + 28, L(p), { width: 90, anchor: 'start', cls: on ? 'mc-b mc-on' : 'mc-b' }));
    out.push(...text(288, y + 28, `1 ${L(m.one)} = ${num(cost[i])} ${L(m.other)}`, { width: 200, anchor: 'end', cls: on ? 'mc-big mc-on' : 'mc-big' }));
  });
  return [out, 300];
}

// Trade as pull: your own country below, partners as circles; a big one close by has the thickest line.
export function gravity(m, L) {
  const out = [];
  const home = [66, 250];
  const link = (x, y, w) => {
    const l = Math.hypot(x - home[0], y - home[1]);
    const [dx, dy] = [(-(y - home[1]) / l) * (w / 2), ((x - home[0]) / l) * (w / 2)];
    return poly([[home[0] + dx, home[1] + dy], [x + dx, y + dy], [x - dx, y - dy], [home[0] - dx, home[1] - dy]], 'mc-bin');
  };
  // [x, y, radius, stroke width of the link]
  const to = [[70, 74, 46, 14], [196, 232, 24, 6], [238, 66, 46, 4]];
  to.forEach(([x, y, , w]) => out.push(link(x, y, w)));
  out.push(dot(home[0], home[1], 30, 'mc-node-on'), ...text(home[0], home[1], L(m.home), { width: 56, cls: 'mc-b mc-on mc-s', ...S }));
  to.forEach(([x, y, r]) => out.push(dot(x, y, r, 'mc-gap'), dot(x, y, r, 'mc-node')));
  out.push(...text(70, 74, L(m.big), { width: 76, cls: 'mc-b' }), ...text(196, 232, L(m.small), { width: 44, cls: 'mc-b mc-s', ...S }), ...text(238, 66, L(m.big), { width: 76, cls: 'mc-b' }));
  out.push(...text(70, 14, L(m.near), { width: 130, cls: 'mc-m' }), ...text(228, 132, L(m.far), { width: 110, cls: 'mc-m' }), ...text(196, 272, L(m.near), { width: 100, cls: 'mc-m' }));
  out.push(...text(150, 308, L(m.note), { width: 290, cls: 'mc-b' }));
  return [out, 326];
}

// Three members twice: each with its own wall at the outside, or one wall around all three.
export function walls(m, L) {
  need(m.panels.length === 2, 'panels: two');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 160;
    out.push(...text(150, y + 14, L(p.head), { width: 290, cls: 'mc-big' }));
    if (i) out.push(rect(46, y + 32, 208, 70, 'mc-frame', 10));
    ['A', 'B', 'C'].forEach((n, j) => {
      const x = 62 + j * 66;
      out.push(rect(x, y + 44, 44, 44, 'mc-node'), ...text(x + 22, y + 66, n, { cls: 'mc-big' }));
      if (!i) out.push(rect(x - 6, y + 36, 56, 60, 'mc-frame', 8));
      if (!i) out.push(line(x + 22, y + 122, x + 22, y + 104, 'mc-arc'), arrow(x + 22, y + 98, 0, -1, 'mc-head', 9));
    });
    if (i) out.push(line(150, y + 126, 150, y + 110, 'mc-arc'), arrow(150, y + 104, 0, -1, 'mc-head', 9));
    out.push(...text(150, y + 140, L(p.note), { width: 290, cls: 'mc-b' }));
  });
  return [out, 312];
}

// Goods from outside, through a port, on to a buyer abroad: who owns them on the way is the whole difference.
export function transit(m, L) {
  need(m.rows.length === 2, 'rows: two');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 2 + i * 134;
    out.push(...text(150, y + 14, L(r.head), { width: 290, cls: 'mc-big' }));
    [m.from, m.port, m.to].forEach((t, j) => {
      const x = 2 + j * 106;
      out.push(rect(x, y + 28, 84, 50, j === 1 ? 'mc-node' : 'mc-cell'), ...text(x + 42, y + 53, L(t), { width: 80, cls: 'mc-b' }));
      if (j < 2) out.push(line(x + 86, y + 53, x + 96, y + 53, 'mc-arc'), arrow(x + 104, y + 53, 1, 0, 'mc-head', 9));
    });
    out.push(rect(2, y + 86, 296, 36, i ? 'mc-cell-on' : 'mc-gap'), ...(i ? [] : [rect(2, y + 86, 296, 36, 'mc-lost')]), ...text(150, y + 104, L(r.owner), { width: 284, cls: i ? 'mc-b mc-on' : 'mc-b' }));
  });
  return [out, 260];
}

// A network with one hub: most ways run through it, so whoever holds the hub can close them.
export function hubnet(m, L) {
  const C = [150, 150];
  const pts = [0, 1, 2, 3, 4, 5].map((i) => [C[0] + 108 * Math.cos((i / 6) * 2 * Math.PI - Math.PI / 2), C[1] + 108 * Math.sin((i / 6) * 2 * Math.PI - Math.PI / 2)]);
  const out = [line(...pts[4], ...pts[5], 'mc-thin'), line(...pts[1], ...pts[2], 'mc-thin')];
  pts.forEach(([x, y], i) => out.push(line(C[0], C[1], x, y, i === 2 ? 'mc-lost' : 'mc-arc')));
  pts.forEach(([x, y]) => out.push(dot(x, y, 20, 'mc-gap'), dot(x, y, 20, 'mc-node')));
  out.push(dot(...C, 42, 'mc-node-on'), ...text(...C, L(m.hub), { width: 76, cls: 'mc-b mc-on' }));
  const [x, y] = [(C[0] + pts[2][0]) / 2, (C[1] + pts[2][1]) / 2];
  out.push(line(x - 8, y - 8, x + 8, y + 8, 'mc-stop'), line(x - 8, y + 8, x + 8, y - 8, 'mc-stop'));
  out.push(...text(298, 252, L(m.cut), { width: 92, anchor: 'end', cls: 'mc-b' }), ...text(150, 290, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 310];
}

// Two answers to leaning on one supplier: add a second way, or cut the tie.
export function ties(m, L) {
  need(m.panels.length === 2, 'panels: two');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 164;
    out.push(rect(2, y, 296, 154, 'mc-cell'), ...text(150, y + 20, L(p.head), { width: 280, cls: 'mc-big' }));
    out.push(line(74, y + 70, 224, y + 70, i ? 'mc-lost' : 'mc-spine'));
    if (i) out.push(line(138, y + 58, 162, y + 82, 'mc-stop'), line(138, y + 82, 162, y + 58, 'mc-stop'));
    else out.push(line(70, y + 82, 226, y + 112, 'mc-arc'), arrow(228, y + 112, 1, 0.2, 'mc-head', 9));
    out.push(dot(52, y + 70, 28, 'mc-node-on'), ...text(52, y + 70, L(m.you), { width: 50, cls: 'mc-b mc-on' }));
    out.push(dot(248, y + 70, 28, 'mc-node'), ...text(248, y + 70, L(m.them), { width: 50, cls: 'mc-b' }));
    if (!i) out.push(dot(248, y + 118, 22, 'mc-node'), ...text(248, y + 118, L(m.other), { width: 40, cls: 'mc-s', ...S }));
    out.push(...text(14, y + 134, L(p.note), { width: i ? 270 : 200, anchor: 'start', cls: 'mc-b' }));
  });
  return [out, 322];
}
