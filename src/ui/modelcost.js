// The drawings of eng.cost (cost engineering): a cost price at two batch sizes, overhead through activities, the learning curve,
// the break-even chart, a price read two ways, the whale curve, the death spiral, payback, later money, cost of quality, the box
// score and the savings bridge. Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc-
// classes. Every sum, rate and total is worked out here, and data that would draw something false is refused.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { font: 13, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const sum = (list) => list.reduce((a, b) => a + b, 0);
const dot = (x, y, r = 5) => el('circle', { class: 'mc-dot-on', cx: r1(x), cy: r1(y), r });
const positive = (...list) => list.every((n) => Number.isFinite(n) && n > 0);
// A number with the separators of the language, rounded to `d` decimals.
export const num = (n, L, d = 0) => {
  const [whole, part] = Math.abs(n).toFixed(d).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, L({ nl: '.', en: ',' }));
  return `${n < 0 ? '−' : ''}${grouped}${part ? `${L({ nl: ',', en: '.' })}${part}` : ''}`;
};
const euro = (n, L, d = 0) => `${n < 0 ? '−' : ''}${L({ nl: '€ ', en: '€' })}${num(Math.abs(n), L, d)}`;

// One part, the same for both batches: every line of its cost price, the setup spread over the batch.
// scrap: the share of started parts thrown away at the end; overhead: a surcharge on everything, both in percent.
export const costLines = (m, batch) => {
  const setup = m.setup / batch;
  const direct = m.material + m.machine + setup;
  const scrap = direct / (1 - m.scrap / 100) - direct;
  return [m.material, m.machine, setup, scrap, ((direct + scrap) * m.overhead) / 100];
};
export function costpile(m, L) {
  need(positive(m.material, m.machine, m.setup, m.scrap, m.overhead) && m.scrap < 50, 'every line above 0');
  need(m.batches.length === 2 && positive(...m.batches) && m.batches[0] > m.batches[1], 'two batches, the large one first');
  const cols = ['mc-cold', 'mc-band-in', 'mc-bin', 'mc-wait', 'mc-node'];
  const lines = m.batches.map((b) => costLines(m, b));
  const k = 270 / sum(lines[1]);
  const out = [];
  lines.forEach((list, i) => {
    const y = i * 62 + 3;
    out.push(...text(2, y + 10, `${L(m.batch)} ${num(m.batches[i], L)}`, { width: 200, anchor: 'start', cls: 'mc-b' }));
    out.push(...text(298, y + 10, euro(sum(list), L, 2), { width: 90, anchor: 'end', cls: 'mc-big' }));
    let x = 2;
    list.forEach((v, j) => { out.push(rect(x, y + 24, v * k, 28, `${cols[j]} mc-edge`, 0)); x += v * k; });
  });
  out.push(...m.batches.map((b, i) => text(222 + i * 76, 138, num(b, L), { width: 70, anchor: 'end', cls: 'mc-m' })[0]));
  m.names.forEach((name, j) => {
    const y = 162 + j * 28;
    out.push(line(2, y - 14, 298, y - 14, 'mc-thin'), rect(2, y - 8, 16, 16, `${cols[j]} mc-edge`, 3));
    out.push(...text(26, y, L(name), { width: 120, anchor: 'start', cls: j === 2 ? 'mc-b' : '' }));
    lines.forEach((list, i) => out.push(...text(222 + i * 76, y, euro(list[j], L, 2), { width: 70, anchor: 'end', cls: j === 2 ? 'mc-b' : '' })));
  });
  return [out, 290];
}

// Two pools of overhead, a price per time each, and what two products pay per part: one order and one inspection a batch.
export function drivers(m, L) {
  need(m.pools.length === 2 && m.pools.every((p) => positive(p.cost, p.count)), 'two pools with a cost and a count');
  need(m.products.length === 2 && m.products.every((p) => positive(p.batch)), 'two products with a batch');
  const rate = m.pools.map((p) => p.cost / p.count);
  const batchCost = sum(rate);
  const out = [rect(70, 2, 160, 34, 'mc-node-on'), ...text(150, 19, L(m.overhead), { width: 150, cls: 'mc-b mc-on' })];
  out.push(path('M150 36V46H74V56M150 46H226V56', 'mc-link'));
  m.pools.forEach((p, i) => {
    const x = 2 + i * 152;
    out.push(rect(x, 56, 144, 96, 'mc-cell'), ...text(x + 72, 72, L(p.name), { width: 138, cls: 'mc-b' }));
    out.push(...small(x + 72, 92, `${euro(p.cost, L)} : ${num(p.count, L)}`, { width: 140, cls: 'mc-m' }));
    out.push(...text(x + 72, 120, euro(rate[i], L), { cls: 'mc-big' }), ...small(x + 72, 140, L(p.per), { width: 140 }));
    out.push(line(x + 72, 152, x + 72, 160, 'mc-axis'), arrow(x + 72, 170, 0, 1, 'mc-head-m'));
  });
  out.push(...text(150, 188, `${L(m.each)}: ${rate.map((r) => euro(r, L)).join(' + ')} = ${euro(batchCost, L)}`, { width: 296, cls: 'mc-b' }));
  m.products.forEach((p, i) => {
    const y = 210 + i * 62;
    out.push(rect(2, y, 296, 56, 'mc-cell'), ...text(10, y + 18, `${L(p.name)}: ${L(m.batch)} ${num(p.batch, L)}`, { width: 280, anchor: 'start', cls: 'mc-b' }));
    out.push(...text(10, y + 40, `${euro(batchCost, L)} : ${num(p.batch, L)} = ${euro(batchCost / p.batch, L, 2)} ${L(m.part)}`, { width: 280, anchor: 'start' }));
  });
  return [out, 330];
}

// The time of one unit at unit number start, 2 start, 4 start and so on: each doubling keeps `rate` percent of it.
export function doubling(m, L) {
  need(m.rate > 50 && m.rate < 100 && positive(m.first, m.start) && m.steps === 3, 'a curve between 50 and 100%, three doublings');
  const times = [0, 1, 2, 3].map((i) => m.first * (m.rate / 100) ** i);
  need(times.every((t) => Math.abs(t - Math.round(t)) < 1e-9), 'whole minutes');
  const base = 272;
  const X = (i) => 8 + i * 76;
  const Y = (t) => base - (t * 184) / m.first;
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 290, anchor: 'start', cls: 'mc-m' })];
  times.forEach((t, i) => {
    out.push(rect(X(i), Y(t), 52, base - Y(t), 'mc-cold', 3));
    out.push(...text(X(i) + 26, Y(t) - 12, `${num(t, L)} ${L(m.min)}`, { width: 72, cls: 'mc-b' }));
    out.push(...text(X(i) + 26, base + 16, num(m.start * 2 ** i, L), { width: 60 }));
    if (i < 3) out.push(path(`M${X(i) + 40} ${r1(Y(t) - 28)}Q${X(i) + 74} ${r1(Y(t) - 48)} ${X(i) + 98} ${r1(Y(times[i + 1]) - 30)}`, 'mc-hop'), ...small(X(i) + 74, Y(t) - 48, `× ${m.rate}%`, { width: 60 }));
  });
  out.push(line(2, base, 298, base, 'mc-axis'), ...text(298, base + 40, `${L(m.x)} →`, { width: 290, anchor: 'end', cls: 'mc-m' }));
  return [out, base + 52];
}

// Fixed cost, total cost and revenue against the number of units; the lines cross at fixed / (price - variable).
export function breakeven(m, L) {
  need(positive(m.fixed, m.price, m.variable, m.max) && m.price > m.variable, 'a price above the variable cost');
  const point = m.fixed / (m.price - m.variable);
  need(point > 0.3 * m.max && point < 0.75 * m.max, 'the crossing lies well inside the picture');
  const top = m.price * m.max;
  const X = (u) => 16 + (274 * u) / m.max;
  const Y = (v) => 270 - (236 * v) / top;
  const cost = (u) => m.fixed + m.variable * u;
  const p = (u, v) => [X(u), Y(v)];
  const out = [poly([p(0, 0), p(0, m.fixed), p(point, cost(point))], 'mc-halt'), poly([p(point, cost(point)), p(m.max, top), p(m.max, cost(m.max))], 'mc-go')];
  out.push(line(16, 270, 296, 270, 'mc-axis'), line(16, 270, 16, 26, 'mc-axis'));
  out.push(line(X(0), Y(m.fixed), X(m.max), Y(m.fixed), 'mc-stop'), line(X(0), Y(m.fixed), X(m.max), Y(cost(m.max)), 'mc-run'), line(X(0), Y(0), X(m.max), Y(top), 'mc-arc'));
  out.push(line(X(point), Y(cost(point)), X(point), 270, 'mc-dash'), dot(X(point), Y(cost(point)), 6));
  out.push(...text(284, Y(top) - 4, L(m.revenue), { width: 100, anchor: 'end', cls: 'mc-b' }));
  // below its line, under the label's left end, where the line is lowest
  out.push(...text(298, Y(cost(((196 - 16) * m.max) / 274)) + 14, L(m.total), { width: 110, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(298, Y(m.fixed) + 16, L(m.fixedName), { width: 110, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(X(point), 286, `${L(m.point)}: ${num(point, L)}`, { width: 220, cls: 'mc-b' }));
  out.push(...text(2, 14, `${L(m.money)} ↑`, { width: 90, anchor: 'start', cls: 'mc-m' }), ...text(298, 308, `${L(m.units)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  out.push(rect(16, 326, 26, 18, 'mc-halt', 3), ...text(50, 335, L(m.loss), { width: 90, anchor: 'start' }), rect(156, 326, 26, 18, 'mc-go', 3), ...text(190, 335, L(m.profit), { width: 90, anchor: 'start' }));
  return [out, 346];
}

// Two bars on one scale. Cost-plus: the estimate and the mark-up on top make the price. Target costing: the market price minus
// the margin makes the allowable cost. Between the bars the two costs meet: the estimate stands above, and that is the gap.
// margin: a percentage of the price; the mark-up on the left gives that same share.
export function twoways(m, L) {
  need(positive(m.market, m.margin, m.estimate) && m.margin < 50, 'a market price, a margin and an estimate');
  const price = m.estimate / (1 - m.margin / 100);
  const allow = m.market * (1 - m.margin / 100);
  need(m.estimate > allow && m.estimate < m.market, 'the estimate lies in the margin of the market price');
  need([price, allow].every((v) => Math.abs(v - Math.round(v)) < 1e-9), 'whole euros');
  const base = 310;
  const Y = (v) => base - (200 * v) / price;
  need(Y(allow) - Y(m.estimate) >= 20, 'a gap that holds its label');
  const out = [];
  [[54, m.plus, '↑'], [246, m.target, '↓']].forEach(([x, name, way]) => out.push(...text(x, 16, L(name), { width: 120, cls: 'mc-b' }), ...text(x, 38, way, { cls: 'mc-big' })));
  const seg = (x, lo, hi, cls) => rect(x, Y(hi), 100, Y(lo) - Y(hi), `${cls} mc-edge`, 0);
  const tag = (x, lo, hi, name, v) => text(x, (Y(lo) + Y(hi)) / 2, `${L(name)} ${euro(v, L)}`, { width: 100 });
  out.push(seg(4, 0, m.estimate, 'mc-cell'), seg(4, m.estimate, price, 'mc-cold'), seg(196, 0, allow, 'mc-cell'), seg(196, allow, m.market, 'mc-cold'));
  out.push(...tag(54, 0, m.estimate, m.cost, m.estimate), ...tag(54, m.estimate, price, m.markup, price - m.estimate), ...tag(246, allow, m.market, m.marginName, m.market - allow));
  out.push(...text(246, Y(allow / 2) - 18, L(m.allow), { width: 96 }), ...text(246, Y(allow / 2) + 20, euro(allow, L), { cls: 'mc-b' }));
  out.push(...text(4, Y(price) - 14, `${L(m.price)} ${euro(price, L)}`, { width: 140, anchor: 'start', cls: 'mc-b' }), ...text(296, Y(m.market) - 14, `${L(m.marketName)} ${euro(m.market, L)}`, { width: 146, anchor: 'end', cls: 'mc-b' }));
  out.push(rect(104, Y(m.estimate), 92, Y(allow) - Y(m.estimate), 'mc-halt', 0), line(104, Y(m.estimate), 196, Y(m.estimate), 'mc-stop'), line(104, Y(allow), 196, Y(allow), 'mc-stop'));
  out.push(...text(150, (Y(allow) + Y(m.estimate)) / 2, `${L(m.gap)} ${euro(m.estimate - allow, L)}`, { width: 88, cls: 'mc-b' }));
  out.push(line(2, base, 298, base, 'mc-axis'));
  return [out, base + 6];
}

// Customers from most to least profitable, added up one by one. profits: thousands of euros.
export function whale(m, L) {
  need(m.profits.length >= 6 && m.profits.length <= 10 && m.profits.every((v, i) => !i || v <= m.profits[i - 1]), 'customers from most to least profitable');
  const run = m.profits.map((_, i) => sum(m.profits.slice(0, i + 1)));
  const total = run[run.length - 1];
  const peak = Math.max(...run);
  need(total > 0 && peak > total * 1.2 && run.every((v) => v >= 0), 'a line that climbs above the total and falls back to it');
  const k = m.profits.length;
  const X = (i) => 14 + (272 * i) / k;
  const Y = (v) => 278 - (212 * v) / peak;
  const at = run.indexOf(peak) + 1;
  const pct = (v) => `${Math.round((v / total) * 100)}%`;
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 290, anchor: 'start', cls: 'mc-m' })];
  out.push(line(14, 278, 296, 278, 'mc-axis'), line(14, Y(total), 296, Y(total), 'mc-dash'));
  out.push(path(`M14 278${run.map((v, i) => `L${r1(X(i + 1))} ${r1(Y(v))}`).join('')}`, 'mc-curve'), ...run.map((v, i) => dot(X(i + 1), Y(v), 4)));
  out.push(...text(X(at), Y(peak) - 18, pct(peak), { cls: 'mc-big' }), ...text(X(at), Y(peak) + 26, `${euro(peak, L)}k`, { width: 80, cls: 'mc-b' }));
  out.push(...text(296, Y(total) + 18, pct(total), { width: 60, anchor: 'end', cls: 'mc-big' }));
  out.push(...text(156, Y(total) + 18, `${L(m.total)}: ${euro(total, L)}k`, { width: 170, cls: 'mc-b' }));
  m.profits.forEach((v, i) => out.push(...small(X(i + 1), 294, String.fromCharCode(65 + i), { width: 20 })));
  out.push(...text(150, 322, L(m.x), { width: 296, cls: 'mc-m' }));
  return [out, 340];
}

// The same yearly machine cost over fewer and fewer parts.
export function deathspiral(m, L) {
  need(positive(m.fixed) && m.parts.length === 3 && m.parts.every((n, i) => positive(n) && (!i || n < m.parts[i - 1])), 'three rounds with fewer parts each');
  const per = m.parts.map((n) => m.fixed / n);
  const out = [rect(2, 2, 296, 44, 'mc-node'), ...text(150, 15, L(m.machine), { width: 290 }), ...text(150, 33, `${euro(m.fixed, L)} ${L(m.year)}`, { width: 290, cls: 'mc-b' })];
  m.parts.forEach((n, i) => {
    const y = 58 + i * 96;
    const w = (288 * per[i]) / per[2];
    out.push(...text(2, y + 10, `${num(n, L)} ${L(m.units)}`, { width: 140, anchor: 'start' }));
    out.push(...text(298, y + 10, `${euro(per[i], L)} ${L(m.each)}`, { width: 150, anchor: 'end', cls: 'mc-b' }));
    out.push(rect(2, y + 24, w, 22, 'mc-cold', 3));
    if (i < 2) out.push(line(18, y + 52, 18, y + 74, 'mc-arc'), arrow(18, y + 84, 0, 1, 'mc-head', 11), ...small(34, y + 68, L(m.leave), { width: 262, anchor: 'start', cls: 'mc-m' }));
  });
  return [out, 58 + 2 * 96 + 50];
}

// What the purchase and the yearly saving together leave after each year; it crosses zero at invest / saving.
export function cashline(m, L) {
  need(positive(m.invest, m.saving) && m.years >= 3 && m.years <= 6, 'an investment, a saving and 3 to 6 years');
  const back = m.invest / m.saving;
  need(back > 1 && back < m.years - 1, 'paid back inside the picture');
  const cash = Array.from({ length: m.years + 1 }, (_, i) => m.saving * i - m.invest);
  const [hi, lo] = [cash[m.years], -m.invest];
  const X = (i) => 22 + (256 * i) / m.years;
  const Y = (v) => 40 + (210 * (hi - v)) / (hi - lo);
  const zero = Y(0);
  const out = [poly([[X(0), zero], [X(0), Y(lo)], [X(back), zero]], 'mc-halt'), poly([[X(back), zero], [X(m.years), Y(hi)], [X(m.years), zero]], 'mc-go')];
  out.push(line(8, zero, 296, zero, 'mc-axis'), line(X(0), Y(lo), X(m.years), Y(hi), 'mc-arc'));
  cash.forEach((v, i) => {
    out.push(dot(X(i), Y(v), 4), ...small(X(i), zero + (v < 0 ? -14 : 16), String(i), { width: 20, cls: 'mc-m' }));
    out.push(...small(X(i) + (v < 0 ? 16 : -19), Y(v) + (v < 0 ? 12 : -10), `${v > 0 ? '+' : ''}${num(v / 1000, L)}k`, { width: 44, cls: 'mc-b' }));
  });
  out.push(line(X(back), zero - 14, X(back), zero, 'mc-stop'), dot(X(back), zero, 6));
  out.push(...text(X(back) - 30, zero - 68, L(m.back), { width: 140 }), ...text(X(back) - 30, zero - 50, `${num(back, L, back % 1 ? 1 : 0)} ${L(m.yearsName)}`, { width: 140, cls: 'mc-b' }));
  out.push(...text(2, 14, `${L(m.y)} ↑`, { width: 290, anchor: 'start', cls: 'mc-m' }));
  out.push(...text(296, zero + 40, `${L(m.x)} →`, { width: 100, anchor: 'end', cls: 'mc-m' }));
  return [out, 280];
}

// The same amount each year, and what it is worth today at `rate` percent, rounded to hundreds; the sum of those minus the purchase.
const hundreds = (v) => Math.round(v / 100) * 100;
const exactOf = (m) => Array.from({ length: m.years }, (_, i) => m.amount / (1 + m.rate / 100) ** (i + 1));
export const todayOf = (m) => exactOf(m).map(hundreds);
export function discount(m, L) {
  need(positive(m.rate, m.amount, m.invest) && m.years === 3, 'a rate, a yearly amount, a purchase and three years');
  const now = todayOf(m);
  const total = sum(now);
  need(total === hundreds(sum(exactOf(m))), 'the rounded amounts add up to the rounded total');
  need(total > m.invest, 'the project of this picture earns more than the rate');
  const base = 220;
  const out = [rect(2, 4, 26, 16, 'mc-lost', 3), ...text(36, 12, L(m.got), { width: 260, anchor: 'start' }), rect(2, 28, 26, 16, 'mc-cold', 3), ...text(36, 36, L(m.worth), { width: 260, anchor: 'start' })];
  now.forEach((v, i) => {
    const x = 14 + i * 100;
    const h = (130 * v) / m.amount;
    out.push(rect(x, base - 130, 72, 130, 'mc-lost', 3), rect(x, base - h, 72, h, 'mc-cold', 0));
    out.push(...text(x + 36, base - 144, euro(m.amount, L), { width: 90, cls: 'mc-m' }), ...text(x + 36, base - h / 2, euro(v, L), { width: 72, cls: 'mc-b' }));
    out.push(...text(x + 36, base + 16, `${L(m.year)} ${i + 1}`, { width: 72 }));
  });
  out.push(line(2, base, 298, base, 'mc-axis'));
  [[m.sumName, total], [m.paid, -m.invest], [m.npv, total - m.invest]].forEach(([name, v], i) => {
    const y = 266 + i * 28;
    out.push(...text(20, y, L(name), { width: 180, anchor: 'start', cls: i === 2 ? 'mc-b' : '' }), ...text(280, y, euro(v, L), { width: 100, anchor: 'end', cls: i === 2 ? 'mc-b' : '' }));
  });
  out.push(line(20, 308, 280, 308, 'mc-axis'));
  return [out, 332];
}

// Two piles on one scale: what you pay to get it right, and what it costs when it goes wrong.
export function qualitycost(m, L) {
  need(m.piles.length === 2 && m.piles.every((p) => p.parts.length === 2 && p.parts.every((x) => positive(x.cost))), 'two piles of two kinds each');
  const totals = m.piles.map((p) => sum(p.parts.map((x) => x.cost)));
  const k = 210 / Math.max(...totals);
  const base = 312;
  const out = [];
  m.piles.forEach((pile, i) => {
    const x = 6 + i * 150;
    out.push(...text(x + 69, 16, L(pile.head), { width: 138, cls: 'mc-b' }));
    let y = base;
    pile.parts.forEach((part, j) => {
      const h = part.cost * k;
      need(h >= 38, 'every block holds its name and amount');
      y -= h;
      out.push(rect(x, y, 138, h, `${i ? 'mc-halt' : 'mc-cold'} mc-edge`, 0));
      out.push(...text(x + 69, y + h / 2 - 9, L(part.name), { width: 140 }), ...text(x + 69, y + h / 2 + 10, euro(part.cost, L), { width: 134, cls: 'mc-b' }));
    });
    out.push(...text(x + 69, y - 14, euro(totals[i], L), { cls: 'mc-big' }));
  });
  out.push(line(2, base, 298, base, 'mc-axis'));
  return [out, base + 6];
}

// One page: three blocks of measures, then and now. The capacity shares make 100% in both weeks.
export function boxscore(m, L) {
  need(m.weeks.length === 2 && m.weeks[1] > m.weeks[0], 'two weeks, the later one second');
  need(m.blocks.length === 3 && m.blocks.every((b) => b.rows.every((r) => r.values.length === 2)), 'three blocks of rows with two values');
  need([0, 1].every((i) => sum(m.blocks[1].rows.map((r) => r.values[i])) === 100), 'the capacity adds up to 100%');
  const out = [];
  const xs = [228, 290];
  m.weeks.forEach((w, i) => out.push(...text(xs[i], 12, `${L(m.week)} ${w}`, { width: 60, anchor: 'end', cls: 'mc-m' })));
  let y = 28;
  for (const block of m.blocks) {
    out.push(rect(2, y, 296, 28 + block.rows.length * 26, 'mc-cell'), ...text(10, y + 15, L(block.head), { width: 280, anchor: 'start', cls: 'mc-b' }));
    block.rows.forEach((r, j) => {
      const yy = y + 40 + j * 26;
      const show = (v) => (r.money ? `${euro(v, L)}k` : `${num(v, L)}${r.plain ? '' : '%'}`);
      out.push(line(10, yy - 13, 290, yy - 13, 'mc-thin'), ...small(10, yy, L(r.name), { width: 176, anchor: 'start' }));
      r.values.forEach((v, i) => out.push(...small(xs[i], yy, show(v), { width: 56, anchor: 'end', cls: i ? 'mc-b' : 'mc-m' })));
    });
    y += 34 + block.rows.length * 26;
  }
  return [out, y - 4];
}

// From the old yearly cost to the new one: volume (at the old use and price), price (on the old use) and your own effect
// (the change in use times this year's volume and price).
export const bridgeSteps = (o, n) => {
  const old = o.parts * o.use * o.price;
  return [old, (n.parts - o.parts) * o.use * o.price, n.parts * o.use * (n.price - o.price), (n.use - o.use) * n.parts * n.price, n.parts * n.use * n.price];
};
export function costbridge(m, L) {
  need([m.old, m.now].every((s) => positive(s.parts, s.use, s.price)) && m.now.use < m.old.use, 'two years, less used a part now');
  const steps = bridgeSteps(m.old, m.now);
  need(steps.slice(1, 4).every((v) => Math.abs(v) > 0), 'volume, price and effect each change something');
  const tops = [steps[0], steps[0] + steps[1], steps[0] + steps[1] + steps[2]];
  const max = Math.max(...tops, steps[4]);
  const base = 250;
  const Y = (v) => base - (200 * v) / max;
  const spans = [[0, steps[0]], [steps[0], tops[1]], [tops[1], tops[2]], [tops[2] + steps[3], tops[2]], [0, steps[4]]];
  const cls = ['mc-node', 'mc-cold', 'mc-cold', 'mc-go', 'mc-node'];
  const out = [];
  spans.forEach(([a, b], i) => {
    const x = 4 + i * 60;
    const [lo, hi] = [Math.min(a, b), Math.max(a, b)];
    const change = i > 0 && i < 4;
    out.push(rect(x, Y(hi), 52, Y(lo) - Y(hi), `${cls[i]} mc-edge`, 0));
    out.push(...small(x + 26, steps[i] < 0 ? Y(lo) + 12 : Y(hi) - 11, `${change && steps[i] > 0 ? '+' : ''}${euro(steps[i], L)}`, { width: 60, cls: 'mc-b' }));
    out.push(...small(x + 26, base + 16, L(m.names[i]), { width: 58, from: 'top' }));
    if (i < 4) out.push(line(x + 52, Y(i === 3 ? steps[4] : tops[i]), x + 60, Y(i === 3 ? steps[4] : tops[i]), 'mc-axis'));
  });
  out.push(line(2, base, 298, base, 'mc-axis'));
  const less = Math.round((m.old.use - m.now.use) * 100) / 100;
  out.push(...text(150, 304, `${L(m.names[3])}:`, { width: 296 }), ...text(150, 324, `${num(less, L, 2)} ${m.unit} × ${num(m.now.parts, L)} ${L(m.parts)} × ${euro(m.now.price, L)}`, { width: 296, cls: 'mc-b' }));
  return [out, 336];
}
