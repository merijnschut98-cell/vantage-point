// The drawings of world.earth, topic people: town and city in grid cells, the demographic transition, two years of the
// Netherlands, push and pull, who leaves again, households, two ends for 2050 and a forecast with its margin.
// Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes; what is drawn to
// scale is worked out here from the data.
import { need, r1, el, path, line, poly, rect, text } from './modeldraw.js';

const S = { font: 13 }; // the small type
const has = (m, ...names) => names.forEach((n) => need(m[n], `no label ${n}`));
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const dec = (x, L, d = 1) => x.toFixed(d).replace('.', L({ nl: ',', en: '.' }));

// A map of 8 by 6 cells of 1 km². S: a cell of the city, T: of the town, anything else: scattered houses. The people in a
// cell must meet the rule of the UN: at least 1,500 a cell and 50,000 together for a city, 300 a cell and 5,000 together for a town.
export function grid(m, L) {
  has(m, 'city', 'town', 'rural', 'border', 'cell', 'cityN', 'townN');
  need(m.cells.length === 6 && m.cells.every((r) => r.length === 8), 'six rows of eight cells');
  const count = (c) => m.cells.join('').split(c).length - 1;
  need(m.cityPer >= 1500 && count('S') * m.cityPer >= 50000, 'a city: cells of 1,500 or more, 50,000 together');
  need(m.townPer >= 300 && count('T') * m.townPer >= 5000 && count('T') * m.townPer < 50000 && m.townPer < m.cityPer, 'a town: 300 a cell or more, 5,000 to 50,000 together, less dense than the city');
  const [x0, y0, s] = [6, 6, 36];
  const out = [];
  m.cells.forEach((row, r) => [...row].forEach((c, i) => {
    const [x, y] = [x0 + i * s, y0 + r * s];
    out.push(rect(x + 1, y + 1, s - 2, s - 2, c === 'S' ? 'mc-cell-on' : c === 'T' ? 'mc-band-in' : 'mc-zone', 2));
    if (c !== 'S' && c !== 'T') out.push(dot(x + 9 + ((i * 7 + r * 5) % 18), y + 9 + ((i * 3 + r * 11) % 18), 2.5, 'mc-run-dot'));
  }));
  // a municipal boundary straight through the city
  out.push(path(`M${x0 + 2 * s} ${y0 - 4}V${y0 + 2 * s}L${x0 + 2 * s + 10} ${y0 + 6 * s + 4}`, 'mc-hop'));
  const key = (y, cls, name, n) => out.push(rect(6, y - 9, 18, 18, cls, 2), ...text(32, y, `${L(name)}: ${L(n)}`, { width: 266, anchor: 'start', cls: 'mc-b' }));
  key(242, 'mc-cell-on', m.city, m.cityN);
  key(266, 'mc-band-in', m.town, m.townN);
  out.push(rect(6, 281, 18, 18, 'mc-zone', 2), dot(15, 290, 2.5, 'mc-run-dot'), ...text(32, 290, L(m.rural), { width: 260, anchor: 'start', cls: 'mc-b' }));
  out.push(line(6, 314, 24, 314, 'mc-hop'), ...text(32, 314, L(m.border), { width: 260, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(6, 338, L(m.cell), { width: 290, anchor: 'start', cls: 'mc-m mc-s', ...S }));
  return [out, 348];
}

// Births and deaths through four periods, a sketch: no numbers on the axis. The space between the lines is growth.
export function transition(m, L) {
  has(m, 'birth', 'death', 'growth', 'time', 'note');
  need(m.births.length === 9 && m.deaths.length === 9 && m.births.every((b, i) => b >= m.deaths[i] && m.deaths[i] >= 0 && b <= 10), 'nine points each, deaths never above births, 0 to 10');
  const [x0, x1, y0] = [8, 292, 232];
  const X = (i) => x0 + ((x1 - x0) * i) / 8;
  const Y = (v) => y0 - v * 19;
  const pts = (a) => a.map((v, i) => [X(i), Y(v)]);
  const out = [];
  [1, 4, 7].forEach((i) => out.push(line(X(i), 34, X(i), y0, 'mc-thin')));
  out.push(poly([...pts(m.births), ...pts(m.deaths).reverse()], 'mc-band'));
  const way = (a) => `M${pts(a).map((p) => p.map(r1).join(' ')).join('L')}`;
  out.push(path(way(m.births), 'mc-arc'), path(way(m.deaths), 'mc-dash'), line(x0, y0, x1, y0, 'mc-axis'));
  [0.5, 2.5, 5.5, 7.5].forEach((i, k) => out.push(dot(X(i), y0 + 18, 12, 'mc-node'), ...text(X(i), y0 + 18, String(k + 1), { cls: 'mc-b' })));
  out.push(...text(150, y0 + 46, `${L(m.time)} →`, { width: 280, cls: 'mc-m' }));
  out.push(...text(X(3), Y(7), L(m.growth), { width: 80, cls: 'mc-b' }));
  out.push(line(8, 14, 40, 14, 'mc-arc'), ...text(48, 14, L(m.birth), { width: 100, anchor: 'start', cls: 'mc-b' }));
  out.push(line(160, 14, 192, 14, 'mc-dash'), ...text(200, 14, L(m.death), { width: 98, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(150, y0 + 70, L(m.note), { width: 290, cls: 'mc-m mc-s', ...S }));
  return [out, y0 + 80];
}

// Two years as stacks, old on top: each layer is as wide as the number of people, in millions. The number of 20 to 65 per
// person of 65 or older is worked out.
export function stacks(m, L) {
  has(m, 'old', 'mid', 'young', 'per');
  need(m.years.length === 2 && m.years.every((y) => y.year && y.old > 0 && y.mid > 0 && y.young > 0), 'two years with three groups');
  const k = 150 / Math.max(...m.years.flatMap((y) => [y.old, y.mid, y.young]));
  const out = [];
  m.years.forEach((y, i) => {
    const top = 2 + i * 166;
    out.push(...text(2, top + 12, y.year, { width: 80, anchor: 'start', cls: 'mc-big' }));
    [[m.old, y.old], [m.mid, y.mid], [m.young, y.young]].forEach(([name, n], j) => {
      const yy = top + 28 + j * 32;
      const w = n * k;
      out.push(...text(2, yy + 14, L(name), { width: 78, anchor: 'start', cls: 'mc-b' }), rect(166 - w / 2, yy, w, 28, 'mc-cell-on', 2));
      out.push(...text(298, yy + 14, dec(n, L), { width: 40, anchor: 'end', cls: 'mc-b' }));
    });
    out.push(...text(150, top + 140, `${dec(y.mid / y.old, L)} ${L(m.per)}`, { width: 296, cls: 'mc-b' }));
  });
  out.push(line(2, 160, 298, 160, 'mc-thin'));
  return [out, 318];
}

// Two places, each with something for and something against staying or going there, three thresholds between them. No map,
// no arrow and no group of people.
export function pushpull(m, L) {
  has(m, 'here', 'there', 'weigh');
  need(m.plus.length === 2 && m.minus.length === 2 && m.barriers.length === 3, 'one plus and one minus a place, three thresholds');
  const out = [];
  [[2, m.here, m.plus[0], m.minus[0]], [196, m.there, m.plus[1], m.minus[1]]].forEach(([x, name, plus, minus]) => {
    const cx = x + 51;
    out.push(rect(x, 2, 102, 236, 'mc-zone'), ...text(cx, 24, L(name), { width: 94, cls: 'mc-big' }));
    [[plus, '+', 48, 'mc-cell'], [minus, '−', 142, 'mc-ext']].forEach(([l, sign, y, cls]) => {
      out.push(rect(x + 5, y, 92, 82, cls), ...text(cx, y + 18, sign, { width: 30, cls: 'mc-big' }), ...text(cx, y + 54, L(l), { width: 88, cls: 'mc-b mc-s', ...S }));
    });
  });
  m.barriers.forEach((b, i) => {
    const y = 48 + i * 62;
    out.push(rect(110, y, 80, 50, 'mc-bank', 3), ...text(150, y + 25, L(b), { width: 76, cls: 'mc-b' }));
  });
  // a pair of scales: it stands, it does not tip to either side
  out.push(line(110, 258, 190, 258, 'mc-stop'), line(150, 258, 150, 286, 'mc-stop'), poly([[138, 290], [162, 290], [150, 278]], 'mc-run-dot'));
  for (const x of [110, 190]) out.push(path(`M${x - 18} 272Q${x} 290 ${x + 18} 272Z`, 'mc-ext-solid'), line(x, 258, x - 18, 272, 'mc-axis'), line(x, 258, x + 18, 272, 'mc-axis'));
  out.push(...text(150, 312, L(m.weigh), { width: 290, cls: 'mc-b' }));
  return [out, 324];
}

// Percentages on one scale of 0 to 100: of each group, the part that had left.
export function departed(m, L) {
  has(m, 'head', 'who');
  need(m.rows.length === 4 && m.rows.every((r) => r.name && r.pct >= 0 && r.pct <= 100), 'four groups, 0 to 100 percent');
  const out = [...text(150, 12, L(m.head), { width: 290, cls: 'mc-b' }), ...text(150, 34, L(m.who), { width: 190, cls: 'mc-m mc-s', from: 'top', ...S })];
  m.rows.forEach((r, i) => {
    const y = 70 + i * 58;
    out.push(...text(2, y + 8, L(r.name), { width: 200, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(2, y + 20, 240, 22, 'mc-zone', 0), rect(2, y + 20, r.pct * 2.4, 22, 'mc-cell-on', 0));
    out.push(...text(250, y + 31, `${r.pct}%`, { width: 46, anchor: 'start', cls: 'mc-b' }));
  });
  return [out, 296];
}

// The same number of people in one house and in as many houses as there are people.
export function homes(m, L) {
  has(m, 'left', 'right', 'leftN', 'rightN');
  need(m.people >= 2 && m.people <= 4, 'two to four people');
  const out = [];
  const person = (x, y) => out.push(dot(x, y, 5, 'mc-run-dot'), path(`M${x - 8} ${y + 22}V${y + 15}Q${x} ${y + 3} ${x + 8} ${y + 15}V${y + 22}Z`, 'mc-run-dot'));
  const house = (x, y, w, h) => out.push(poly([[x - 6, y], [x + w / 2, y - 26], [x + w + 6, y]], 'mc-ext-solid'), rect(x, y, w, h, 'mc-cell', 0));
  out.push(...text(72, 14, L(m.left), { width: 140, cls: 'mc-b' }), ...text(228, 14, L(m.right), { width: 140, cls: 'mc-b' }));
  house(14, 106, 116, 80);
  for (let i = 0; i < m.people; i++) person(72 + (i - (m.people - 1) / 2) * 27, 140);
  for (let i = 0; i < m.people; i++) {
    const [x, y] = [172 + (i % 2) * 66, 80 + Math.floor(i / 2) * 82];
    house(x, y, 46, 46);
    person(x + 23, y + 14);
  }
  out.push(line(150, 34, 150, 236, 'mc-thin'));
  out.push(...text(72, 232, L(m.leftN), { width: 140, cls: 'mc-b' }), ...text(228, 232, L(m.rightN), { width: 140, cls: 'mc-b' }));
  return [out, 250];
}

// The same calculation three times with another balance of migration: equal columns with a name above each, no colour that
// says better or worse.
export function variants(m, L) {
  has(m, 'net', 'ratio', 'people');
  need(m.heads?.length === 3 && m.heads.every(Boolean), 'a name above each of the three columns');
  need(m.cols.length === 3 && m.cols.every((c) => Number.isFinite(c.net) && c.ratio > 0 && c.people > 0), 'three columns with a balance, a ratio and a number of people');
  const num = (n) => `${n > 0 ? '+' : '−'}${String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, L({ nl: '.', en: ',' }))}`;
  const out = [];
  m.heads.forEach((h, i) => out.push(...text(50 + i * 100, 10, L(h), { width: 98, cls: 'mc-m mc-s', ...S })));
  const rows = [[m.net, 26, (c) => num(c.net)], [m.ratio, 116, (c) => String(c.ratio)], [m.people, 230, (c) => dec(c.people, L)]];
  rows.forEach(([head, y, value], r) => {
    out.push(...text(2, y + 14, L(head), { width: 296, anchor: 'start', cls: 'mc-b', from: 'top' }));
    m.cols.forEach((c, i) => {
      const x = 2 + i * 100;
      const top = y + (r === 1 ? 54 : 34);
      out.push(rect(x, top, 96, 44, 'mc-cell'), ...text(x + 48, top + 22, value(c), { width: 92, cls: r ? 'mc-big' : 'mc-b' }));
    });
  });
  return [out, 310];
}

// Counted and expected inhabitants, in millions, on an axis that starts at 14 (the break says so). ahead: rows of year,
// middle, 67 percent low and high, 95 percent low and high; the first row is the last count.
export function fan(m, L) {
  has(m, 'unit', 'made', 'counted', 'expected', 'inner', 'outer');
  const [x0, x1, base, top] = [34, 254, 262, 52];
  const X = (year) => x0 + ((year - 1980) * (x1 - x0)) / 70;
  const Y = (mln) => base - ((mln - 14) * (base - top)) / 8;
  const ok = m.ahead.every((r) => r.length === 6 && r[4] <= r[2] && r[2] <= r[1] && r[1] <= r[3] && r[3] <= r[5] && r[4] >= 14 && r[5] <= 22);
  need(ok && m.past.every((r) => r[1] >= 14 && r[1] <= 22) && m.ahead[0][0] === m.past[m.past.length - 1][0], 'the middle inside the bands, on the axis, from the last count on');
  const at = (k) => m.ahead.map((r) => [X(r[0]), Y(r[k])]);
  const way = (pts) => `M${pts.map((p) => p.map(r1).join(' ')).join('L')}`;
  const out = [...text(2, 14, L(m.unit), { width: 180, anchor: 'start', cls: 'mc-m' }), ...text(298, 14, L(m.made), { width: 110, anchor: 'end', cls: 'mc-b' })];
  for (let v = 16; v <= 22; v += 2) out.push(line(x0, Y(v), 298, Y(v), 'mc-thin'), ...text(x0 - 6, Y(v), String(v), { width: 24, anchor: 'end', cls: 'mc-m mc-s', ...S }));
  out.push(...text(x0 - 6, base, '14', { width: 24, anchor: 'end', cls: 'mc-m mc-s', ...S }), line(x0, top - 6, x0, base - 28, 'mc-axis'), path(`M${x0} ${base - 28}l-5 3l10 5l-5 3V${base}`, 'mc-frame'), line(x0, base, 298, base, 'mc-axis'));
  out.push(poly([...at(5), ...at(4).reverse()], 'mc-band'), poly([...at(3), ...at(2).reverse()], 'mc-band-in'));
  out.push(path(way(m.past.map((r) => [X(r[0]), Y(r[1])])), 'mc-run'), path(way(at(1)), 'mc-dash'));
  for (const year of [1980, 2000, 2025, 2050]) out.push(line(X(year), base, X(year), base + 5, 'mc-axis'), ...text(X(year), base + 18, String(year), { width: 40, cls: 'mc-m mc-s', ...S }));
  const last = m.ahead[m.ahead.length - 1];
  for (const k of [5, 1, 4]) out.push(...text(x1 + 6, Y(last[k]) + (k === 5 ? -2 : k === 4 ? 4 : 0), dec(last[k], L), { width: 40, anchor: 'start', cls: 'mc-b mc-s', ...S }));
  out.push(...text(86, Y(18.4), L(m.counted), { width: 80, cls: 'mc-b' }), ...text(214, Y(16.6), L(m.expected), { width: 80, cls: 'mc-b' }), line(214, Y(16.6) - 12, 222, Y(19.2), 'mc-axis'));
  [[m.inner, 'mc-band-in', 34], [m.outer, 'mc-band', 166]].forEach(([l, cls, x]) => out.push(rect(x, 300, 22, 14, cls, 3), ...text(x + 30, 307, L(l), { width: 104, anchor: 'start', cls: 'mc-s', ...S })));
  return [out, 318];
}
