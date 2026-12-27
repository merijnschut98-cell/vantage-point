// The drawings of pm.portfolio (programmes and governance): seams between projects, tranches that go into use, converging
// paths, one group's change load, the capacity line, the capacity matrix, waiting that costs, strategic buckets, stage gates,
// a board paper and a benefits map. Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the
// mc- classes. Numbers that follow from other numbers are worked out here, and data that would draw something false is refused.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { font: 13, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const dec = (n, L) => String(Math.round(n * 100) / 100).replace('.', L({ nl: ',', en: '.' }));
const euro = (L) => L({ nl: '€ ', en: '€' });
const mln = (n, L) => `${euro(L)}${dec(n, L)}${L({ nl: ' mln', en: 'M' })}`;
const diamond = (x, y, r, cls) => poly([[x, y - r], [x + r, y], [x, y + r], [x - r, y]], cls);
const sum = (list) => list.reduce((a, b) => a + b, 0);

// Projects of one programme, one below the other, with a stitched seam between each pair. from, to: the goal in percent.
export function patches(m, L) {
  need(m.to >= 0 && m.to < m.from && m.from <= 100, 'the goal lies below where it is now');
  need(m.projects.length === 3, 'three projects');
  const out = [rect(2, 2, 296, 56, 'mc-node-on'), ...text(150, 18, L(m.goal), { width: 280, cls: 'mc-b mc-on' }), ...text(150, 42, `${m.from}% → ${m.to}%`, { cls: 'mc-big mc-on' })];
  out.push(rect(2, 66, 296, 232, 'mc-frame', 10), ...text(12, 82, L(m.programme), { width: 270, anchor: 'start', cls: 'mc-m' }));
  m.projects.forEach((p, i) => {
    const y = 94 + i * 74;
    out.push(rect(30, y, 240, 40, 'mc-cell'), ...text(150, y + 20, L(p), { width: 230, cls: 'mc-b' }));
    if (i === 2) return;
    const mid = y + 57;
    out.push(path(`M30 ${mid - 7}${Array.from({ length: 16 }, (_, k) => `L${30 + (k + 1) * 15} ${mid + (k % 2 ? -7 : 7)}`).join('')}`, 'mc-hop'));
    out.push(rect(116, mid - 11, 68, 22, 'mc-gap'), ...text(150, mid, L(m.seam), { width: 66, cls: 'mc-b' }));
  });
  out.push(rect(2, 308, 296, 40, 'mc-lost'), ...small(150, 328, L(m.outside), { width: 284, cls: 'mc-m' }));
  return [out, 350];
}

// Tranches on one scale of months. length: months each one is built; from its end on it is in use, with a review there.
export function landings(m, L) {
  need(m.tranches.length === 3 && m.tranches.every((t) => t.length > 0), 'three tranches, each with a length');
  const total = sum(m.tranches.map((t) => t.length));
  const X = (v) => 2 + (284 * v) / total;
  const out = [];
  let start = 0;
  m.tranches.forEach((t, i) => {
    const y = 4 + i * 82;
    const end = start + t.length;
    out.push(...text(2, y + 9, `${i + 1}. ${L(t.name)}`, { width: 296, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(X(start), y + 24, X(end) - X(start), 28, 'mc-cold mc-bar', 3));
    if (end < total) out.push(rect(X(end), y + 24, X(total) - X(end), 28, 'mc-go mc-bar', 3));
    out.push(diamond(X(end), y + 38, 11, 'mc-ext-solid'));
    out.push(...small(Math.min(X(end), 298), y + 64, `${L(m.month)} ${end}`, { width: 90, anchor: end === total ? 'end' : 'middle' }));
    start = end;
  });
  [['mc-cold', m.build], ['mc-go', m.use]].forEach(([cls, label], i) => {
    const x = 2 + i * 108;
    out.push(rect(x, 262, 26, 18, cls, 3), ...text(x + 34, 271, L(label), { width: 90, anchor: 'start' }));
  });
  out.push(diamond(232, 271, 9, 'mc-ext-solid'), ...text(248, 271, L(m.review), { width: 50, anchor: 'start' }));
  return [out, 286];
}

// Paths that meet in one milestone: the chance that all are on time is the product of their chances.
export function merge(m, L) {
  need(m.paths.length === 3 && m.paths.every((p) => p.chance > 0 && p.chance < 100), 'three paths, each with a chance between 0 and 100');
  const all = m.paths.reduce((a, p) => (a * p.chance) / 100, 1);
  const out = [];
  m.paths.forEach((p, i) => {
    const y = 4 + i * 66;
    out.push(line(142, y + 26, 208, 92, 'mc-arc'), rect(2, y, 140, 52, 'mc-cell'));
    out.push(...text(72, y + 15, L(p.name), { width: 130, cls: 'mc-b' }), ...text(72, y + 37, `${p.chance}%`, { cls: 'mc-big' }));
  });
  out.push(diamond(234, 92, 30, 'mc-node-on'), ...text(234, 140, L(m.milestone), { width: 120, cls: 'mc-b' }));
  out.push(...text(150, 216, `${m.paths.map((p) => dec(p.chance / 100, L)).join(' × ')} = ${dec(all, L)}`, { width: 296, cls: 'mc-big' }));
  const pct = Math.round(all * 100);
  out.push(rect(2, 238, 2.96 * pct, 30, 'mc-go mc-bar', 3), rect(2 + 2.96 * pct, 238, 2.96 * (100 - pct), 30, 'mc-halt mc-bar', 3));
  out.push(...text(2, 286, `${L(m.all)}: ${pct}%`, { width: 296, anchor: 'start', cls: 'mc-b' }));
  return [out, 298];
}

// The change that lands on one group, stacked, against the limit agreed with the factory. What sticks out is coloured.
export function glass(m, L) {
  const total = sum(m.layers.map((l) => l.points));
  need(m.layers.every((l) => l.points >= 1 && l.points <= 3), 'every change scores 1 to 3 here');
  need(m.limit > 0 && total > m.limit, 'the sum goes over the limit');
  const [base, unit] = [326, Math.min(38, 270 / total)];
  const Y = (v) => base - v * unit;
  const out = [...text(150, 12, `${L(m.group)}: ${total} ${L(m.points)}`, { width: 296, cls: 'mc-b' })];
  let from = 0;
  for (const l of m.layers) {
    const to = from + l.points;
    const inside = Math.min(to, m.limit);
    if (from < m.limit) out.push(rect(64, Y(inside), 90, Y(from) - Y(inside), 'mc-cold mc-bar', 0));
    if (to > m.limit) out.push(rect(64, Y(to), 90, Y(Math.max(from, m.limit)) - Y(to), 'mc-halt mc-bar', 0));
    out.push(line(64, Y(to), 168, Y(to), 'mc-thin'), ...text(109, (Y(from) + Y(to)) / 2, String(l.points), { cls: 'mc-big' }));
    out.push(...text(174, (Y(from) + Y(to)) / 2, L(l.name), { width: 124, anchor: 'start' }));
    from = to;
  }
  out.push(line(64, base, 154, base, 'mc-axis'), line(2, Y(m.limit), 172, Y(m.limit), 'mc-stop'));
  out.push(...text(2, Y(m.limit) - 12, `${L(m.limitName)}: ${m.limit}`, { width: 62, anchor: 'start', cls: 'mc-b' }));
  return [out, base + 8];
}

// Projects ranked by yearly value per day of the scarce people; the line stands where their days run out.
// value: thousands of euros a year. All numbers on the cards follow from value, days and capacity.
export function capline(m, L) {
  const per = m.items.map((p) => p.value / p.days);
  need(per.every((v, i) => !i || v <= per[i - 1]), 'ranked from the most to the least a day');
  const run = m.items.map((_, i) => sum(m.items.slice(0, i + 1).map((p) => p.days)));
  const fit = run.filter((d) => d <= m.capacity).length;
  need(fit > 0 && fit < m.items.length, 'something above the line and something below it');
  const out = [...text(298, 12, L(m.total), { width: 80, anchor: 'end', cls: 'mc-m' })];
  let y = 26;
  m.items.forEach((p, i) => {
    const on = i < fit;
    if (i === fit) {
      out.push(line(2, y + 6, 298, y + 6, 'mc-stop'), ...text(2, y + 22, `${L(m.line)}: ${m.capacity} ${L(m.days)}`, { width: 296, anchor: 'start', cls: 'mc-b' }));
      y += 36;
    }
    out.push(rect(2, y, 238, 36, on ? 'mc-cell' : 'mc-lost'), ...text(18, y + 18, p.name, { cls: 'mc-big' }));
    out.push(...text(38, y + 18, `${euro(L)}${dec(per[i], L)}k ${L(m.perDay)}`, { width: 112, anchor: 'start' }));
    out.push(...text(232, y + 18, `${p.days} ${L(m.days)}`, { width: 80, anchor: 'end' }));
    out.push(...text(298, y + 18, String(run[i]), { width: 50, anchor: 'end', cls: on ? 'mc-b' : 'mc-m' }));
    y += 41;
  });
  out.push(...text(2, y + 8, L(m.waits), { width: 296, anchor: 'start', cls: 'mc-m' }));
  return [out, y + 20];
}

// Names down, projects across, days a month in each cell. A row that asks more than the person has is coloured.
export function capmatrix(m, L) {
  need(m.people.length >= 2 && m.people.length <= 3 && m.people.every((p) => p.days.length === m.projects.length), 'two or three people, a number for every project');
  const asked = m.people.map((p) => sum(p.days));
  need(asked.some((n, i) => n > m.people[i].free) && asked.some((n, i) => n <= m.people[i].free), 'a row that is overbooked and one that is not');
  const xs = m.projects.map((_, i) => 122 + i * 32);
  const out = [...text(2, 13, L(m.note), { width: 296, anchor: 'start', cls: 'mc-m' })];
  m.projects.forEach((p, i) => out.push(...text(xs[i], 40, p, { cls: 'mc-b' })));
  out.push(...text(228, 40, L(m.asked), { width: 48, cls: 'mc-b' }), ...text(274, 40, L(m.free), { width: 48, cls: 'mc-b' }));
  m.people.forEach((p, k) => {
    const y = 56 + k * 58;
    const over = asked[k] > p.free;
    out.push(rect(2, y, 296, 52, over ? 'mc-halt' : 'mc-cell'), ...text(8, y + 26, L(p.name), { width: 102, anchor: 'start', cls: 'mc-b' }));
    p.days.forEach((d, i) => out.push(...text(xs[i], y + 26, String(d), {})));
    out.push(line(204, y + 6, 204, y + 46, 'mc-thin'), ...text(228, y + 26, String(asked[k]), { cls: 'mc-big' }), ...text(274, y + 26, String(p.free), { cls: 'mc-big' }));
  });
  const y = 56 + m.people.length * 58 + 16;
  out.push(rect(2, y - 9, 26, 18, 'mc-halt', 3), ...text(36, y, L(m.conflict), { width: 262, anchor: 'start' }));
  return [out, y + 14];
}

// Months before and after go-live: every month not yet live loses the saving of that month, and it does not come back.
export function leak(m, L) {
  need(m.monthly > 0 && m.wait > 0 && m.wait < m.months && m.months <= 6, 'a saving, and go-live inside six months');
  const w = 296 / m.months;
  const zero = 118;
  const money = (n) => `${euro(L)}${n}k`;
  const edge = 2 + m.wait * w;
  const out = [...text(edge - 6, 14, L(m.notLive), { width: 160, anchor: 'end', cls: 'mc-b' }), ...text(edge + 6, 14, L(m.live), { width: 298 - edge - 6, anchor: 'start', cls: 'mc-b' })];
  for (let i = 0; i < m.months; i++) {
    const x = 2 + i * w;
    const live = i >= m.wait;
    out.push(rect(x + 3, live ? zero - 62 : zero, w - 6, 62, live ? 'mc-go' : 'mc-halt', 3));
    out.push(...small(x + w / 2, live ? zero - 31 : zero + 31, `${live ? '+' : '−'}${money(m.monthly)}`, { width: w, cls: 'mc-b' }));
    out.push(...small(x + w / 2, live ? zero + 14 : zero - 14, String(i + 1), { width: 20, cls: 'mc-m' }));
  }
  out.push(line(2, zero, 298, zero, 'mc-axis'), line(edge, 28, edge, zero + 70, 'mc-stop'));
  out.push(...small(298, zero + 32, L(m.month), { width: 298 - edge - 8, anchor: 'end', cls: 'mc-m' }));
  out.push(path(`M5 ${zero + 70}v8H${r1(edge - 3)}v-8`, 'mc-frame'));
  out.push(...text(Math.max((2 + edge) / 2, 130), zero + 96, `${L(m.lost)}: ${m.wait} × ${money(m.monthly)} = ${money(m.wait * m.monthly)}`, { width: 280, cls: 'mc-b' }));
  return [out, zero + 110];
}

// The mandatory part comes off the budget first; the rest is split over three buckets, each as high as its amount.
export function buckets(m, L) {
  need(m.fixed > 0 && m.fixed < m.total, 'the mandatory part is smaller than the budget');
  need(m.parts.length === 3 && sum(m.parts.map((p) => p.pct)) === 100, 'three buckets that make 100%');
  const rest = m.total - m.fixed;
  const cut = (296 * m.fixed) / m.total;
  const out = [...text(150, 12, mln(m.total, L), { cls: 'mc-b' })];
  out.push(rect(2, 24, cut, 46, 'mc-wait mc-edge', 3), rect(2 + cut, 24, 296 - cut, 46, 'mc-cold mc-edge', 3));
  out.push(...small(2 + cut / 2, 39, L(m.mandatory), { width: cut, cls: 'mc-b' }), ...small(2 + cut / 2, 57, mln(m.fixed, L), { width: cut }));
  const mid = 2 + cut + (296 - cut) / 2;
  out.push(...text(mid, 39, L(m.rest), { width: 296 - cut, cls: 'mc-b' }), ...text(mid, 57, mln(rest, L), {}));
  out.push(line(150, 76, 150, 88, 'mc-arc'), arrow(150, 98, 0, 1, 'mc-head', 12));
  const most = Math.max(...m.parts.map((p) => p.pct));
  m.parts.forEach((p, i) => {
    const x = 2 + i * 101;
    const base = 286;
    const h = (150 * p.pct) / most;
    out.push(...text(x + 47, 116, L(p.name), { width: 96, cls: 'mc-b' }));
    out.push(rect(x + 8, base - h, 78, h, 'mc-cold', 0), path(`M${x + 6} 130V${base}H${x + 88}V130`, 'mc-frame'));
    out.push(...text(x + 47, base + 18, `${p.pct}%`, { cls: 'mc-big' }), ...text(x + 47, base + 42, mln((rest * p.pct) / 100, L), { width: 98 }));
  });
  return [out, 338];
}

// The typical gates from top to bottom, and at one of them the four decisions. at: the number (from 0) of that gate.
export function stagegates(m, L) {
  need(m.gates.length === 5, 'five gates');
  need(m.at > 0 && m.at < 4, 'a gate with a phase before and after it');
  const Y = (i) => 22 + i * 80;
  const out = [line(150, Y(0), 150, Y(4), 'mc-spine')];
  m.gates.forEach((g, i) => {
    out.push(diamond(150, Y(i), 14, i === m.at ? 'mc-node-on' : 'mc-ext-solid'));
    out.push(...text(130, Y(i), L(g), { width: 126, anchor: 'end', cls: i === m.at ? 'mc-b' : '' }));
  });
  out.push(...small(140, Y(0) + 40, L(m.phase), { width: 80, anchor: 'end', cls: 'mc-m' }));
  const y = Y(m.at);
  const box = (by, label) => [rect(210, by - 16, 88, 32, 'mc-cell'), ...text(254, by, L(label), { width: 84, cls: 'mc-b' })];
  out.push(arrow(150, y + 46, 0, 1, 'mc-head', 13), ...text(162, y + 40, L(m.go), { width: 40, anchor: 'start', cls: 'mc-b' }));
  out.push(line(164, y, 201, y, 'mc-arc'), arrow(209, y, 1, 0), ...box(y, m.kill));
  out.push(line(160, y + 8, 218, y + 58, 'mc-arc'), arrow(226, y + 64, 58, 50), ...box(y + 80, m.hold));
  out.push(line(160, y - 8, 212, y - 54, 'mc-arc'), ...box(y - 64, m.recycle));
  out.push(line(210, y - 64, 164, y - 44, 'mc-dash'), arrow(154, y - 40, -46, 20, 'mc-head-on'));
  return [out, Y(4) + 20];
}

// One A4 with the ask on top, the appendix behind it.
export function boardpage(m, L) {
  const out = [rect(30, 2, 268, 318, 'mc-ext'), ...text(164, 19, L(m.appendix), { width: 250, cls: 'mc-m' })];
  out.push(rect(2, 34, 268, 318, 'mc-gap', 4), rect(2, 34, 268, 318, 'mc-frame', 4));
  out.push(rect(12, 44, 248, 58, 'mc-node-on'), ...text(136, 73, L(m.decision), { width: 236, cls: 'mc-b mc-on' }));
  const row = (y, label) => [...text(16, y, L(label), { width: 240, anchor: 'start', cls: 'mc-b' }), line(16, y + 17, 232, y + 17, 'mc-rule')];
  out.push(...row(122, m.why), ...text(16, 162, L(m.choices), { width: 240, anchor: 'start', cls: 'mc-b' }));
  for (let i = 0; i < 3; i++) {
    const x = 16 + i * 80;
    out.push(rect(x, 176, 72, 58, 'mc-cell', 4), ...[192, 205, 218].map((y) => line(x + 10, y, x + 62, y, 'mc-rule')));
  }
  out.push(...row(256, m.recommend), ...row(308, m.nothing));
  return [out, 354];
}

// A benefits map as a staircase: goal top right, enabler bottom left. layers: goal, benefit, change, enabler.
export function benefitchain(m, L) {
  need(m.layers.length === 4, 'goal, benefit, business change, enabler');
  const out = [];
  m.layers.forEach((l, i) => {
    const [x, y] = [128 - i * 42, 4 + i * 86];
    out.push(rect(x, y, 170, 62, i ? 'mc-cell' : 'mc-node-on'));
    out.push(...small(x + 85, y + 15, L(l.kind), { width: 162, cls: i ? 'mc-b mc-m' : 'mc-b mc-on' }), ...text(x + 85, y + 42, L(l.what), { width: 160, cls: i ? '' : 'mc-on' }));
    if (!i) return;
    const [ux, uy] = [x + 42, y - 86];
    out.push(path(`M${x + 18} ${y}V${uy + 31}H${ux - 7}`, 'mc-arc'), arrow(ux, uy + 31, 1, 0));
  });
  out.push(...text(2, 24, L(m.start), { width: 104, anchor: 'start', cls: 'mc-b' }), line(84, 24, 114, 24, 'mc-dash'), arrow(126, 24, 1, 0, 'mc-head-on'));
  return [out, 328];
}
