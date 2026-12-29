// The drawings of world.money, first half: money, prices, rates, loans and government debt. The second half (national
// income, work and trade) is in modeltrade.js. Same pencil and rules as modelshapes.js: data in, plain nodes out.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 };
const down = (x, y1, y2) => [line(x, y1, x, y2 - 7, 'mc-arc'), arrow(x, y2, 0, 1, 'mc-head', 11)];
const up = (x, y1, y2) => [line(x, y1, x, y2 + 7, 'mc-arc'), arrow(x, y2, 0, -1, 'mc-head', 11)];

// Money made by a loan and gone with the repayment: the same two boxes twice.
export function newmoney(m, L) {
  const out = [];
  [[m.lend, m.born, true], [m.repay, m.gone, false]].forEach(([verb, result, lend], i) => {
    const y = 2 + i * 150;
    out.push(rect(2, y, 96, 70, 'mc-node'), ...text(50, y + 35, L(m.bank), { width: 90, cls: 'mc-b' }));
    out.push(rect(202, y, 96, 70, lend ? 'mc-cell-on' : 'mc-gap'), ...(lend ? [] : [rect(202, y, 96, 70, 'mc-lost')]));
    out.push(...text(250, y + 35, L(m.account), { width: 90, cls: lend ? 'mc-b mc-on' : 'mc-m' }));
    if (lend) out.push(line(104, y + 35, 188, y + 35, 'mc-arc'), arrow(196, y + 35, 1, 0, 'mc-head', 11));
    else out.push(line(196, y + 35, 112, y + 35, 'mc-arc'), arrow(104, y + 35, -1, 0, 'mc-head', 11));
    out.push(...text(150, y + 17, L(verb), { width: 100, cls: 'mc-b' }), ...text(150, y + 92, L(result), { width: 280, cls: 'mc-big' }));
  });
  out.push(line(2, 128, 298, 128, 'mc-thin'));
  return [out, 260];
}

// Wages and prices as two growth bars on one scale; the difference is what you can buy more or less.
export function paybars(m, L) {
  need(m.wage > 0 && m.price > m.wage, 'prices rise faster than wages');
  const y0 = 250;
  const H = (v) => (v * 200) / m.price;
  const pct = (v) => `${v > 0 ? '+' : '\u2212'}${Math.abs(v)}%`;
  const out = [line(10, y0, 290, y0, 'mc-axis')];
  [[m.wageName, m.wage, 30, 'mc-cell-on'], [m.priceName, m.price, 130, 'mc-bin']].forEach(([name, v, x, cls]) => {
    out.push(rect(x, y0 - H(v), 70, H(v), cls, 0), ...text(x + 35, y0 - H(v) - 14, pct(v), { cls: 'mc-big' }), ...text(x + 35, y0 + 18, L(name), { width: 90, cls: 'mc-b' }));
  });
  const [a, b] = [y0 - H(m.price), y0 - H(m.wage)];
  out.push(line(100, b, 250, b, 'mc-dash'), line(200, a, 250, a, 'mc-dash'), line(226, a + 4, 226, b - 4, 'mc-stop'));
  out.push(...text(254, (a + b) / 2 - 12, pct(m.wage - m.price), { width: 46, anchor: 'start', cls: 'mc-big' }));
  out.push(...text(292, y0 + 46, L(m.gapName), { width: 180, anchor: 'end', cls: 'mc-m' }));
  return [out, 310];
}

// Supply and demand twice: demand moves right in the first, supply moves left in the second. Both end at a higher price.
export function shifts(m, L) {
  need(m.panels.length === 2, 'panels: two');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 172;
    const X = (v) => 40 + v;
    const Y = (v) => y + 128 - v;
    out.push(line(40, y + 130, 188, y + 130, 'mc-axis'), line(40, y + 130, 40, y + 6, 'mc-axis'));
    out.push(...text(2, y + 68, L(m.price), { width: 80, anchor: 'start', cls: 'mc-m mc-s', ...S }), ...text(114, y + 146, L(m.amount), { width: 90, cls: 'mc-m' }));
    const seg = (x1, v1, x2, v2, cls) => line(X(x1), Y(v1), X(x2), Y(v2), cls);
    const s = seg(20, 16, 130, 116, i ? 'mc-lost' : 'mc-spine');
    const d = seg(20, 116, 130, 16, i ? 'mc-run' : 'mc-lost');
    out.push(s, d);
    // the curve that moved, and the new crossing
    if (i === 0) out.push(seg(50, 116, 150, 25, 'mc-run'), line(X(75), Y(66), X(91), Y(80), 'mc-dash'), arrow(X(94), Y(83), 1, -0.9, 'mc-head-on', 9));
    else out.push(seg(10, 37, 96, 116, 'mc-spine'), line(X(75), Y(66), X(59), Y(80), 'mc-dash'), arrow(X(56), Y(83), -1, -0.9, 'mc-head-on', 9));
    const cross = i === 0 ? [89.6, 79] : [60, 83];
    out.push(el('circle', { class: 'mc-run-dot', cx: r1(X(75)), cy: r1(Y(66)), r: 4 }), el('circle', { class: 'mc-dot-on', cx: r1(X(cross[0])), cy: r1(Y(cross[1])), r: 6 }));
    out.push(...text(194, y + 40, L(p.head), { width: 90, anchor: 'start', cls: 'mc-b' }), ...text(194, y + 96, L(p.note), { width: 104, anchor: 'start', cls: 'mc-s', ...S }));
  });
  return [out, 330];
}

// From one decision along several ways to the same end: a box above, three rows of two boxes, a box below.
export function channels(m, L) {
  need(m.ways.length === 3, 'ways: three');
  const out = [rect(2, 2, 296, 40, 'mc-cell-on'), ...text(150, 22, L(m.top), { width: 280, cls: 'mc-b mc-on' })];
  m.ways.forEach(([first, then], i) => {
    const y = 68 + i * 74;
    out.push(rect(22, y, 124, 62, 'mc-cell'), ...text(84, y + 31, L(first), { width: 112 }));
    out.push(line(148, y + 31, 160, y + 31, 'mc-link'), arrow(168, y + 31, 1, 0, 'mc-head-m', 8));
    out.push(rect(170, y, 128, 62, 'mc-node'), ...text(234, y + 31, L(then), { width: 116, cls: 'mc-b' }));
    out.push(line(8, y + 31, 16, y + 31, 'mc-arc'), arrow(21, y + 31, 1, 0, 'mc-head', 8));
  });
  out.push(line(8, 44, 8, 248, 'mc-arc'), line(8, 248, 8, 248, 'mc-arc'));
  out.push(...down(150, 280, 300), rect(2, 300, 296, 40, 'mc-cell-on'), ...text(150, 320, L(m.bottom), { width: 280, cls: 'mc-b mc-on' }));
  return [out, 342];
}

// Annuity and linear side by side: per year the interest and the repayment, worked out from amount, rate and years.
export function repaybars(m, L) {
  need(m.amount > 0 && m.rate > 0 && m.years >= 5 && m.years <= 30, 'an amount, a rate and 5 to 30 years');
  const i = m.rate / 100;
  const annual = (m.amount * i) / (1 - (1 + i) ** -m.years);
  const max = m.amount / m.years + m.amount * i;
  const out = [];
  [false, true].forEach((linear, k) => {
    const y0 = 128 + k * 160;
    let debt = m.amount;
    const w = 280 / m.years;
    for (let n = 0; n < m.years; n++) {
      const interest = debt * i;
      const repay = linear ? m.amount / m.years : annual - interest;
      const [hi, hr] = [(interest * 90) / max, (repay * 90) / max];
      out.push(rect(10 + n * w, y0 - hi, w - 2, hi, 'mc-band', 0), rect(10 + n * w, y0 - hi - hr, w - 2, hr, 'mc-bin', 0));
      debt -= repay;
    }
    out.push(line(8, y0, 292, y0, 'mc-axis'), ...text(2, y0 - 112, L(linear ? m.linear : m.annuity), { width: 280, anchor: 'start', cls: 'mc-b' }));
  });
  out.push(rect(2, 320, 14, 14, 'mc-band', 2), ...text(22, 327, L(m.interest), { width: 100, anchor: 'start' }));
  out.push(rect(150, 320, 14, 14, 'mc-bin', 2), ...text(170, 327, L(m.repay), { width: 128, anchor: 'start' }));
  return [out, 338];
}

// A bath: the tap is the deficit, the water the debt, the drain the surplus.
export function tub(m, L) {
  const out = [rect(52, 140, 176, 112, 'mc-cold', 0)];
  out.push(path('M50 96V232Q50 254 72 254H208Q230 254 230 232V96', 'mc-frame'), line(42, 96, 58, 96, 'mc-stop'), line(222, 96, 238, 96, 'mc-stop'));
  out.push(path('M52 140q11 -8 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0', 'mc-wave'));
  out.push(path('M8 40H78Q96 40 96 58V66H68V62H8Z', 'mc-node-on'), rect(22, 26, 26, 8, 'mc-node-on', 2), rect(32, 34, 6, 8, 'mc-node-on', 0), rect(72, 66, 20, 74, 'mc-bin', 0));
  out.push(rect(178, 254, 12, 34, 'mc-lost', 0), arrow(184, 302, 0, 1, 'mc-head-m', 10));
  out.push(...text(112, 42, L(m.tap), { width: 180, anchor: 'start', cls: 'mc-b' }), ...text(140, 196, L(m.level), { width: 160, cls: 'mc-b' }));
  out.push(...text(150, 320, L(m.drain), { width: 280, cls: 'mc-b' }));
  return [out, 338];
}

// A seesaw twice: price down and yield up, price up and yield down.
export function beam(m, L) {
  const out = [];
  [true, false].forEach((priceDown, i) => {
    const y = 2 + i * 150;
    const [l, r] = priceDown ? [y + 100, y + 58] : [y + 58, y + 100];
    out.push(line(50, l, 250, r, 'mc-spine'), poly([[150, y + 81], [130, y + 120], [170, y + 120]], 'mc-frame'));
    [[50, l, m.price, priceDown ? m.falls : m.rises], [250, r, m.yield, priceDown ? m.rises : m.falls]].forEach(([x, yy, name, what]) => {
      out.push(rect(x - 46, yy - 54, 92, 36, what === m.rises ? 'mc-cell-on' : 'mc-cell'), ...text(x, yy - 36, L(name), { width: 88, cls: what === m.rises ? 'mc-b mc-on' : 'mc-b' }));
      out.push(...text(x, yy + 16, `${what === m.rises ? '\u2191' : '\u2193'} ${L(what)}`, { width: 100 }));
    });
  });
  out.push(line(2, 142, 298, 142, 'mc-thin'));
  return [out, 280];
}

// The money of one bond over the years: paid at the start, a coupon every year, the face value back at the end.
export function cashbond(m, L) {
  need(m.years >= 3 && m.years <= 6 && m.coupon > 0 && m.face > 0, 'three to six years, a coupon and a face value');
  const y = 150;
  const step = 250 / m.years;
  const X = (n) => 24 + n * step;
  const eur = (v) => `\u20ac${v}`;
  const out = [line(14, y, 292, y, 'mc-axis')];
  for (let n = 0; n <= m.years; n++) out.push(line(X(n), y - 4, X(n), y + 4, 'mc-axis'));
  for (let n = 1; n <= m.years; n++) out.push(...up(X(n), y, y - 36), ...text(X(n), y - 50, eur(m.coupon), { cls: 'mc-b' }));
  out.push(line(X(m.years), y - 62, X(m.years), y - 100, 'mc-spine'), arrow(X(m.years), y - 110, 0, -1, 'mc-head', 14), ...text(298, 18, `+ ${eur(m.face)} ${L(m.back)}`, { width: 200, anchor: 'end', cls: 'mc-big' }));
  out.push(...down(X(0), y, y + 90), ...text(X(0) - 6, y + 110, `\u2212${eur(m.face)} ${L(m.paid)}`, { width: 200, anchor: 'start', cls: 'mc-big' }));
  out.push(...text(150, y + 24, L(m.year), { width: 200, cls: 'mc-m' }), ...text(280, y + 46, L(m.coupons), { width: 170, anchor: 'end', cls: 'mc-b' }));
  return [out, 276];
}

// Two limits and where a country stands: a bar on its own scale with a line at the limit.
export function ceilings(m, L) {
  need(m.bars.length === 2, 'bars: two');
  const num = (v) => `${v}${L({ nl: '', en: '' })}`.replace('.', L({ nl: ',', en: '.' }));
  const out = [];
  m.bars.forEach((b, i) => {
    need(b.value >= 0 && b.limit > 0 && b.value < b.limit && b.scale > b.limit, 'a value under its limit');
    const y = 2 + i * 124;
    const X = (v) => 2 + (v * 296) / b.scale;
    out.push(...text(2, y + 14, L(b.name), { width: 296, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(2, y + 30, 296, 34, 'mc-cell', 3), rect(2, y + 30, X(b.value) - 2, 34, 'mc-bin', 0));
    out.push(line(X(b.limit), y + 24, X(b.limit), y + 70, 'mc-stop'));
    out.push(...text(X(b.limit), y + 84, `${L(m.limit)} ${num(b.limit)}%`, { width: 160, cls: 'mc-b' }));
    out.push(...text(2, y + 84, `${num(b.value)}%`, { width: 70, anchor: 'start', cls: 'mc-big' }));
  });
  out.push(...text(150, 266, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 284];
}

// The debt ratio in time, twice: falling when the economy grows faster than the rate, rising when the rate is higher.
export function ratepaths(m, L) {
  need(m.panels.length === 2, 'panels: two');
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 150;
    out.push(rect(2, y, 296, 140, 'mc-cell', 6), ...text(150, y + 18, L(p.head), { width: 280, cls: 'mc-b' }));
    out.push(line(20, y + 116, 280, y + 116, 'mc-axis'), line(20, y + 116, 20, y + 34, 'mc-axis'));
    out.push(path(i ? `M24 ${y + 98}Q170 ${y + 92} 270 ${y + 42}` : `M24 ${y + 52}Q130 ${y + 92} 270 ${y + 102}`, 'mc-curve'));
    out.push(...text(28, y + 40, L(m.y), { width: 160, anchor: 'start', cls: 'mc-m' }), ...text(280, y + 129, L(m.time), { width: 120, anchor: 'end', cls: 'mc-m' }));
  });
  return [out, 292];
}
