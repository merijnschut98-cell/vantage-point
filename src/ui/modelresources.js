// The drawings of world.earth, topic resources: a reserve, mining beside processing, a chain from mine to motor, the ground
// under Groningen, two water barrels, stock against switching time, a chain of consequences and a bar cut into pieces.
// Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes; what is drawn to
// scale is worked out here from the data.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const S = { font: 13 }; // the small type
const has = (m, ...names) => names.forEach((n) => need(m[n], `no label ${n}`));
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const dec = (x, L) => String(Math.round(x * 10) / 10).replace('.', L({ nl: ',', en: '.' }));
const share = (v) => v >= 0 && v <= 100;

// Everything in the ground, side by side (not by depth: deeper is not the same as not worth it). The part that pays now,
// the line that moves with price and technique, and what comes out each year. The sizes say nothing.
export function reserve(m, L) {
  has(m, 'ground', 'reserve', 'pays', 'rest', 'shift', 'output', 'note');
  const out = [...text(2, 12, L(m.ground), { width: 290, anchor: 'start', cls: 'mc-b' })];
  out.push(rect(2, 28, 296, 130, 'mc-cell'), rect(2, 28, 142, 130, 'mc-cell-on'));
  out.push(...text(73, 74, L(m.reserve), { width: 134, cls: 'mc-big mc-on' }), ...text(73, 118, L(m.pays), { width: 126, cls: 'mc-b mc-on' }));
  out.push(...text(221, 93, L(m.rest), { width: 130, cls: 'mc-b' }));
  out.push(line(144, 22, 144, 166, 'mc-dash'), line(116, 178, 172, 178, 'mc-arc'), arrow(108, 178, -1, 0, 'mc-head', 12), arrow(180, 178, 1, 0, 'mc-head', 12));
  out.push(...text(144, 206, L(m.shift), { width: 150, cls: 'mc-b' })); // two lines, clear of the arrow at 40
  out.push(line(40, 160, 40, 238, 'mc-arc'), arrow(40, 252, 0, 1, 'mc-head', 14));
  out.push(rect(2, 256, 200, 40, 'mc-ext', 4), ...text(102, 276, L(m.output), { width: 194, cls: 'mc-b' }));
  out.push(...text(298, 314, L(m.note), { width: 200, anchor: 'end', cls: 'mc-m mc-s', ...S }));
  return [out, 324];
}

// Shares of the world, 0 to 100, two bars a material: mined (filled) and processed (open).
export function digproc(m, L) {
  has(m, 'dig', 'proc', 'more', 'china', 'guinea');
  need(m.rows.length === 4 && m.rows.every((r) => r.name && m[r.land] && share(r.dig) && share(r.proc)), 'four materials, shares from 0 to 100');
  const k = 2.3;
  const out = [];
  [[m.dig, 'mc-cell-on', 2], [m.proc, 'mc-ext-solid', 152]].forEach(([l, cls, x]) => out.push(rect(x, 4, 22, 14, cls, 3), ...text(x + 30, 11, L(l), { width: 110, anchor: 'start', cls: 'mc-b' })));
  m.rows.forEach((r, i) => {
    const y = 34 + i * 80;
    out.push(line(2, y - 6, 298, y - 6, 'mc-thin'), ...text(2, y + 8, `${L(r.name)}, ${L(m[r.land])} · ${r.year}`, { width: 296, anchor: 'start', cls: 'mc-b' }));
    [[r.dig, 'mc-cell-on', r.over], [r.proc, 'mc-ext-solid', false]].forEach(([v, cls, over], j) => {
      const by = y + 22 + j * 22;
      out.push(rect(2, by, v * k, 14, cls, 0), ...text(2 + v * k + 8, by + 7, `${over ? `${L(m.more)} ` : ''}${dec(v, L)}%`, { width: 90, anchor: 'start', cls: 'mc-s', ...S }));
    });
  });
  return [out, 350];
}

// The steps from the mine to the motor, each with the share of one country as a filled part of a bar of 100. A step
// without a figure keeps an open, dashed bar.
export function chain(m, L) {
  has(m, 'head', 'none');
  need(m.links.length === 4 && m.links.every((k) => k.name && (k.share === null || (share(k.share) && k.year))), 'four steps, each with a share or none');
  const out = [...text(150, 12, L(m.head), { width: 290, cls: 'mc-b' })];
  m.links.forEach((k, i) => {
    const y = 28 + i * 82;
    out.push(rect(2, y, 296, 66, 'mc-cell'), ...text(12, y + 20, L(k.name), { width: 186, anchor: 'start', cls: 'mc-b' }));
    if (k.share === null) {
      out.push(rect(12, y + 38, 190, 16, 'mc-ext', 0), ...text(212, y + 46, L(m.none), { width: 84, anchor: 'start', cls: 'mc-m mc-s', ...S }));
    } else {
      out.push(...text(288, y + 20, k.year, { width: 92, anchor: 'end', cls: 'mc-m mc-s', ...S }));
      out.push(rect(12, y + 38, 190, 16, 'mc-gap', 0), rect(12, y + 38, k.share * 1.9, 16, 'mc-cell-on', 0));
      out.push(...text(212, y + 46, `${k.pre ? `${L(k.pre)} ` : ''}${k.share}%`, { width: 80, anchor: 'start', cls: 'mc-b mc-s', ...S }));
    }
    if (i) out.push(line(150, y - 16, 150, y - 9, 'mc-arc'), arrow(150, y - 1, 0, 1, 'mc-head', 9));
  });
  return [out, 342];
}

// The ground twice, before and after the gas came out: other layers, salt, the sandstone with gas in its pores, and a
// fault in the sandstone. Afterwards the sandstone is thinner and one side of the fault has moved more than the other.
export function faultcut(m, L) {
  has(m, 'before', 'after', 'other', 'salt', 'sand', 'depth', 'fault', 'less', 'note');
  const out = [];
  // the pores with gas; none on the fault itself
  const pores = (x0, x1, y0, r) => {
    for (let y = y0; y < y0 + 40; y += 16) for (let x = x0 + 12; x < x1 - 8; x += 20) if (x1 - x0 < 100 || Math.abs(x - at(x0, y)) > r + 4) out.push(dot(x, y, r, 'mc-gap'));
  };
  const area = (pts, cls) => out.push(poly(pts, cls));
  // the fault leans: its place at a depth, from the left side of a drawing
  const at = (x0, y) => x0 + 88 - (y - 150) * 0.28;
  // sink: how far the layers above came down; left and right: the top of the sandstone on each side of the fault. The
  // salt lies on both, so its lower edge follows the step.
  const cut = (x0, sink, left, right) => {
    const x1 = x0 + 144;
    const [l, r] = [at(x0, left), at(x0, right)];
    out.push(rect(x0, 30 + sink, 144, 74, 'mc-bank', 0));
    area([[x0, 104 + sink], [x1, 104 + sink], [x1, right], [r, right], [l, left], [x0, left]], 'mc-cold');
    if (left === right) area([[x0, left], [x1, right], [x1, 250], [x0, 250]], 'mc-warm');
    else {
      area([[x0, left], [l, left], [at(x0, 250), 250], [x0, 250]], 'mc-warm');
      area([[r, right], [x1, right], [x1, 250], [at(x0, 250), 250]], 'mc-warm');
    }
    out.push(line(x0, left, l, left, 'mc-axis'), line(r, right, x1, right, 'mc-axis'), line(x0, 250, x1, 250, 'mc-axis'));
  };
  cut(2, 0, 150, 150);
  pores(2, 146, 200, 5);
  cut(154, 6, 160, 178);
  pores(154, 226, 210, 3);
  pores(238, 298, 210, 3);
  for (const [x0, top] of [[2, 150], [154, 160]]) out.push(line(at(x0, top), top, at(x0, 250), 250, 'mc-stop'));
  out.push(rect(2, 250, 144, 20, 'mc-zone', 0), rect(154, 250, 144, 20, 'mc-zone', 0));
  const t = (x, y, k, o = {}) => out.push(...text(x, y, L(m[k]), { cls: 'mc-b mc-s', width: 130, ...S, ...o }));
  t(74, 12, 'before');
  t(226, 12, 'after', { width: 144 });
  t(74, 68, 'other');
  t(74, 128, 'salt');
  t(40, 170, 'sand', { width: 76 });
  t(62, 261, 'fault', { width: 60 });
  t(192, 184, 'less', { width: 66 });
  t(2, 286, 'depth', { anchor: 'start', width: 150, cls: 'mc-s' });
  t(298, 286, 'note', { anchor: 'end', width: 140, cls: 'mc-m mc-s' });
  return [out, 296];
}

// Two barrels of the same size: all new fresh water of a year. The strip at the bottom stays for nature; of the rest, the
// filled part is what people already use, to scale.
export function barrels(m, L) {
  has(m, 'nature', 'used', 'left');
  need(m.barrels.length === 2 && m.barrels.every((b) => b.name && share(b.used)), 'two barrels, a share used from 0 to 100');
  const [top, rest, foot] = [46, 120, 30];
  const out = [];
  m.barrels.forEach((b, i) => {
    const x = 22 + i * 146;
    const cx = x + 55;
    const fill = (rest * b.used) / 100;
    out.push(...text(cx, 18, L(b.name), { width: 140, cls: 'mc-b' }));
    out.push(rect(x, top, 110, rest, 'mc-cold', 0), rect(x, top + rest - fill, 110, fill, 'mc-cell-on', 0), rect(x, top + rest, 110, foot, 'mc-bank', 0));
    out.push(el('rect', { class: 'mc-frame', x, y: top, width: 110, height: rest + foot, rx: 8 }));
    out.push(...text(cx, top + rest + foot + 24, `${b.used}%`, { width: 100, cls: 'mc-big' }));
  });
  out.push(...text(150, top + rest + foot + 56, L(m.nature), { width: 290, cls: 'mc-s', ...S }));
  [[m.used, 'mc-cell-on', 40], [m.left, 'mc-cold', 170]].forEach(([l, cls, x]) => out.push(rect(x, 280, 22, 14, cls, 3), ...text(x + 30, 287, L(l), { width: 100, anchor: 'start', cls: 'mc-b' })));
  return [out, 298];
}

// Stock and switching time on one line of weeks: what switching takes longer is the standstill. Below, four questions.
export function stockgap(m, L) {
  has(m, 'stockName', 'switchName', 'stop', 'weeks', 'made');
  need(m.stock > 0 && m.switch > m.stock && m.switch <= 26, 'switching takes longer than the stock lasts, at most 26 weeks');
  need(m.ask.length === 4, 'four questions');
  const k = 280 / Math.max(m.switch, 24);
  const out = [...text(2, 12, L(m.stockName), { width: 200, anchor: 'start', cls: 'mc-b' }), rect(2, 24, m.stock * k, 24, 'mc-cell-on', 3)];
  out.push(...text(2 + m.stock * k + 8, 36, `${m.stock} ${L(m.weeks)}`, { width: 90, anchor: 'start', cls: 'mc-b' }));
  out.push(...text(2, 66, L(m.switchName), { width: 200, anchor: 'start', cls: 'mc-b' }), rect(2, 78, m.switch * k, 24, 'mc-ext-solid', 3));
  out.push(...text(2 + ((m.stock + m.switch) / 2) * k, 90, `${m.switch} ${L(m.weeks)}`, { width: 110, cls: 'mc-b' }));
  out.push(rect(2 + m.stock * k, 110, (m.switch - m.stock) * k, 30, 'mc-rich-fill', 3));
  out.push(...text(2 + ((m.stock + m.switch) / 2) * k, 125, `${L(m.stop)}: ${m.switch - m.stock} ${L(m.weeks)}`, { width: 220, cls: 'mc-b' }));
  out.push(line(2 + m.stock * k, 48, 2 + m.stock * k, 110, 'mc-dash'), ...text(298, 156, L(m.made), { width: 200, anchor: 'end', cls: 'mc-m mc-s', ...S }));
  out.push(line(2, 170, 298, 170, 'mc-thin'));
  m.ask.forEach((q, i) => {
    const y = 194 + i * 36;
    out.push(dot(14, y, 12, 'mc-node'), ...text(14, y, String(i + 1), { cls: 'mc-b' }), ...text(36, y, L(q), { width: 262, anchor: 'start' }));
  });
  return [out, 318];
}

// One thing leads to the next, five boxes; a side effect leaves from the third one.
export function knockon(m, L) {
  has(m, 'side');
  need(m.steps.length === 5, 'five steps');
  const out = [];
  m.steps.forEach((s, i) => {
    const y = 2 + i * 72;
    out.push(rect(2, y, 184, 52, i === 2 ? 'mc-cell-on' : 'mc-cell'), ...text(94, y + 26, L(s), { width: 176, cls: i === 2 ? 'mc-b mc-on' : 'mc-b' }));
    if (i) out.push(line(94, y - 19, 94, y - 9, 'mc-arc'), arrow(94, y - 1, 0, 1, 'mc-head', 9));
  });
  out.push(line(186, 172, 194, 172, 'mc-dash'), rect(196, 136, 102, 72, 'mc-ext', 4), ...text(247, 172, L(m.side), { width: 96, cls: 'mc-b' }));
  return [out, 344];
}

// One bar of the whole, cut into pieces that are as high as their number, with the name and the number beside each.
// count: the numbers are thousands of people; otherwise percentages.
export function split(m, L) {
  has(m, 'head');
  need(m.parts.length >= 2 && m.parts.length <= 7 && m.parts.every((p) => p.name && p.n > 0), 'two to seven pieces above nothing');
  const all = m.parts.reduce((s, p) => s + p.n, 0);
  need(m.count || Math.abs(all - 100) < 0.01, 'percentages make 100 together');
  const out = [...text(150, 12, L(m.head), { width: 290, cls: 'mc-b' })];
  let y = 28;
  for (const p of m.parts) {
    const h = (280 * p.n) / all;
    const value = m.count ? `${p.n}${L({ nl: '.', en: ',' })}000` : `${p.n}%`;
    out.push(rect(2, y, 56, h - 2, 'mc-cell-on', 3), line(62, y + h / 2 - 1, 72, y + h / 2 - 1, 'mc-axis'));
    out.push(...text(78, y + h / 2 - 1, `${L(p.name)}: ${value}`, { width: 222, anchor: 'start', cls: 'mc-b' }));
    y += h;
  }
  return [out, 310];
}
