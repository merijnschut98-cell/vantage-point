// Drawings that belong to one model, or a few. The shapes that many cards share are in modelshapes.js, charts and tables in modelcharts.js.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

// Our own drawing: stones across the water. Three steps from your side to the other side.
export function stones(m, L) {
  const P = [[80, 258], [150, 186], [220, 114]];
  const out = [rect(2, 30, 296, 300, 'mc-zone', 8)];
  for (const [y, x, w] of [[66, 60, 72], [104, 24, 60], [150, 40, 48], [176, 236, 52], [212, 24, 56], [236, 214, 72], [284, 190, 60], [308, 104, 72]]) {
    out.push(path(`M${x} ${y}q${w / 8} -5 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0`, 'mc-wave'));
  }
  out.push(path('M2 284q46 -8 56 24q4 16 0 22H10q-8 0 -8 -8z', 'mc-bank'), path('M298 74q-46 8 -56 -22q-4 -16 0 -22H290q8 0 8 8z', 'mc-bank'));
  const hops = [[32, 292], ...P, [272, 56]];
  for (let i = 0; i < hops.length - 1; i++) {
    const [a, b] = [hops[i], hops[i + 1]];
    const last = i === hops.length - 2;
    const from = [a[0] + (b[0] - a[0]) * (i ? 0.1 : 0.05), a[1] - (i ? 24 : 6)];
    const to = [b[0] - (b[0] - a[0]) * 0.14, b[1] - (last ? 0 : 26)];
    const c = [(from[0] + to[0]) / 2 - 6, Math.min(from[1], to[1]) - 26 * (!i || last ? 0.62 : 0.5)];
    out.push(path(`M${from.map(r1).join(' ')}Q${c.map(r1).join(' ')} ${to.map(r1).join(' ')}`, 'mc-hop'), arrow(to[0], to[1], to[0] - c[0], to[1] - c[1], 'mc-head-on'));
  }
  P.forEach((p, i) => out.push(el('ellipse', { class: 'mc-stone', cx: p[0], cy: p[1], rx: 42, ry: 24 }), ...text(p[0], p[1], L(m.steps[i]), { width: 80, cls: 'mc-b mc-on' })));
  out.push(...text(4, 350, L(m.from), { width: 140, anchor: 'start', cls: 'mc-m', from: 'top' }), ...text(296, 20, L(m.to), { width: 160, anchor: 'end', cls: 'mc-m', from: 'top' }));
  return [out, 360];
}

// Bars that shrink: each bar is a share of the first; what was lost stays visible as a dashed box, and the step that took
// it stands between the bars.
export function shrink(m, L) {
  const full = 296;
  const top = m.bars[0].value;
  const [h, pitch] = [46, 84];
  const out = [];
  m.bars.forEach((b, i) => {
    const y = 4 + i * pitch;
    const w = (full * b.value) / top;
    const last = i === m.bars.length - 1;
    if (i) {
      const before = (full * m.bars[i - 1].value) / top;
      out.push(rect(2, y, before, h, 'mc-lost'), line(2 + before, y - pitch + h, 2 + before, y, 'mc-thin'));
      out.push(arrow(14, y - 7, 0, 1), line(14, y - pitch + h + 5, 14, y - 15, 'mc-arc'));
      out.push(...text(28, y - (pitch - h) / 2, L(b.step), { width: 220, anchor: 'start', cls: 'mc-b' }));
    }
    out.push(rect(2, y, w, h, last ? 'mc-cell-on' : 'mc-cell'));
    out.push(...text(12, y + h / 2, L(b.label), { width: w - 76, anchor: 'start', cls: last ? 'mc-on' : '' }));
    out.push(...text(w - 6, y + h / 2, `${b.value} ${L(m.unit)}`, { width: 80, anchor: 'end', cls: last ? 'mc-b mc-on' : 'mc-m' }));
  });
  return [out, 4 + (m.bars.length - 1) * pitch + h + 4];
}

// Value stream map: who asks and plans on top, the stream with its stock in the middle, the timeline below.
export function streammap(m, L) {
  const out = [];
  const roof = (x, w) => path(`M${x} 60V16${[0, 1, 2].map((i) => `L${r1(x + ((i + 1) * w) / 3)} 4V16`).join('')}V60Z`, 'mc-cell');
  out.push(roof(2, 76), roof(230, 68), rect(93, 16, 122, 44, 'mc-cell'));
  out.push(line(228, 38, 224, 38, 'mc-axis'), arrow(216, 38, -1, 0, 'mc-head-m'), line(91, 38, 87, 38, 'mc-axis'), arrow(79, 38, -1, 0, 'mc-head-m'));
  const [py, bx, bw] = [148, [44, 176], 82];
  // orders down to the steps, material in on the left and out on the right
  for (const x of [108, 201]) out.push(line(x, 62, x, py - 10, 'mc-axis'), arrow(x, py - 2, 0, 1, 'mc-head-m'));
  const tri = [20, 151, 280];
  out.push(line(20, 64, 20, py - 10, 'mc-arc'), arrow(20, py - 1, 0, 1), line(280, py - 2, 280, 72, 'mc-arc'), arrow(280, 63, 0, -1));
  tri.forEach((x) => {
    out.push(poly([[x, py + 3], [x + 17, py + 34], [x - 17, py + 34]], 'mc-warn'));
    out.push(...text(x, py + 24, 'I', { cls: 'mc-b' }));
  });
  bx.forEach((x, i) => {
    out.push(rect(x, py, bw, 42, 'mc-cell-on', 3), rect(x, py + 44, bw, 46, 'mc-cell', 3));
    if (i) for (const y of [57, 67, 77]) out.push(line(x + 10, py + y, x + bw - (y === 67 ? 26 : 10), py + y, 'mc-rule'));
  });
  out.push(...text(bx[0] + bw / 2, py + 21, L(m.process), { width: bw, cls: 'mc-b mc-s mc-on', font: 13 }), ...text(bx[0] + bw / 2, py + 67, L(m.data), { width: bw, cls: 'mc-s', font: 13 }));
  // the striped push arrow, under the stock it makes
  out.push(rect(129, py + 50, 34, 11, 'mc-frame', 0));
  for (let i = 0; i < 3; i++) out.push(rect(131 + i * 12, py + 50, 6, 11, 'mc-stripe', 0));
  out.push(poly([[163, py + 45], [174, py + 55.5], [163, py + 66]], 'mc-stripe'));
  out.push(...text(151, py + 78, L(m.push), { width: 50, cls: 'mc-s', font: 13 }), ...text(154, py - 14, L(m.stock), { width: 64, cls: 'mc-s', font: 13 }));
  out.push(...text(40, 38, L(m.supplier), { width: 80, cls: 'mc-b mc-s', font: 13 }), ...text(154, 38, L(m.control), { width: 130, cls: 'mc-b mc-s', font: 13 }), ...text(264, 38, L(m.customer), { width: 70, cls: 'mc-b mc-s', font: 13 }));
  // the timeline: up is waiting, down is work
  const [hi, lo] = [py + 124, py + 150];
  out.push(path(`M2 ${hi}H${bx[0]}V${lo}H${bx[0] + bw}V${hi}H${bx[1]}V${lo}H${bx[1] + bw}V${hi}H298`, 'mc-ladder'));
  tri.forEach((x, i) => out.push(...text(x + (i === 2 ? -1 : 0), hi - 12, m.wait[i], { width: 60, cls: 'mc-b mc-s', font: 13 })));
  bx.forEach((x, i) => out.push(...text(x + bw / 2, lo - 11, m.work[i], { width: 60, cls: 'mc-s', font: 13 })));
  out.push(...text(2, lo + 20, L(m.time), { width: 200, anchor: 'start', cls: 'mc-m' }));
  return [out, lo + 34];
}

// One stop, four times: left of the line the machine runs, right of it the machine stands still.
export function stopbars(m, L) {
  const [x0, scale, h, pitch] = [103, 2.16, 38, 78];
  const out = [...text(x0 - 8, 13, L(m.out), { width: 90, anchor: 'end', cls: 'mc-b' }), ...text(x0 + 8, 13, L(m.in), { width: 180, anchor: 'start', cls: 'mc-b' })];
  m.bars.forEach((b, i) => {
    const y = 52 + i * pitch;
    const stop = b.mixed + b.in;
    out.push(...text(x0 + 8, y - 13, L(b.label), { width: 188, anchor: 'start', cls: 'mc-m' }));
    if (b.out) out.push(rect(x0 - b.out * scale, y, b.out * scale, h, 'mc-ext', 0));
    out.push(rect(x0, y, stop * scale, h, 'mc-node-on', 0));
    // external work that is still hidden in the stop, in two pieces between the internal work
    if (b.mixed) out.push(rect(x0 + stop * scale * 0.06, y, (b.mixed * scale) / 2, h, 'mc-ext', 0), rect(x0 + stop * scale * 0.36, y, (b.mixed * scale) / 2, h, 'mc-ext', 0));
    out.push(...text(x0 + stop * scale - 7, y + h / 2, `${stop} ${L(m.unit)}`, { width: 90, anchor: 'end', cls: 'mc-b mc-on' }));
  });
  const end = 52 + (m.bars.length - 1) * pitch + h;
  out.push(line(x0, 2, x0, end + 6, 'mc-stop'));
  return [out, end + 10];
}

// The watermelon: the whole one shows its rind (the report), the cut one its flesh (the project). The two colours are the
// meaning here, so they are the same in light and dark, and each stands next to its word.
export function melon(m, L) {
  const disc = (cx, cy, r, cls) => el('circle', { class: cls, cx, cy, r });
  const [a, b] = [[100, 98, 92], [196, 252, 96]];
  const out = [disc(...a, 'mc-rind')];
  // stripes bend with the ball: the middle one is straight
  for (const s of [-72, -48, -24, 0, 24, 48, 72]) {
    const y = Math.sqrt(92 * 92 - s * s) - 5;
    const x = r1(a[0] + s);
    out.push(path(`M${x} ${r1(a[1] - y)}Q${r1(a[0] + s * 1.35)} ${a[1]} ${x} ${r1(a[1] + y)}`, 'mc-rind-line'));
  }
  out.push(disc(...b, 'mc-rind'), disc(b[0], b[1], 87, 'mc-pith'), disc(b[0], b[1], 80, 'mc-flesh'));
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * 2 * Math.PI + 0.26;
    const [x, y] = [b[0] + Math.cos(t) * 62, b[1] + Math.sin(t) * 62];
    out.push(el('ellipse', { class: 'mc-seed', cx: r1(x), cy: r1(y), rx: 5, ry: 2.8, transform: `rotate(${r1((t * 180) / Math.PI)} ${r1(x)} ${r1(y)})` }));
  }
  // a quiet plate under the word, so that the stripes do not run through it
  out.push(rect(a[0] - 46, a[1] - 24, 92, 48, 'mc-rind-plate', 8), ...text(a[0], a[1], L(m.outside), { width: 90, cls: 'mc-b mc-on' }));
  out.push(...text(b[0], b[1], L(m.inside), { width: 90, cls: 'mc-b mc-on' }));
  out.push(...text(202, 62, L(m.report), { width: 96, anchor: 'start', cls: 'mc-b' }), ...text(90, 292, L(m.project), { width: 88, anchor: 'end', cls: 'mc-b' }));
  return [out, 352];
}

// Rings around a core, inner name first: each name stands at the top of its own ring.
export function rings(m, L) {
  const k = m.rings.length;
  const [R, core, cy] = [146, k > 3 ? 44 : 56, 150];
  const r = (i) => core + (i * (R - core)) / (k - 1);
  const out = [];
  for (let i = k - 1; i >= 0; i--) out.push(el('circle', { class: i ? (i % 2 ? 'mc-gap' : 'mc-cell') : 'mc-node-on', cx: 150, cy, r: r1(r(i)) }));
  m.rings.forEach((t, i) => out.push(...text(150, i ? cy - (r(i - 1) + r(i)) / 2 : cy, L(t), { width: i ? r(i - 1) * 2 : core * 1.8, cls: i ? 'mc-b' : 'mc-b mc-on' })));
  return [out, 300];
}

// Boxes in groups, each group with a heading. split: the first two groups stand side by side, under a sign (a chair for the
// role, a person); letters: the first letter of each box stands out, for a memory aid.
export function stack(m, L) {
  const out = [];
  const group = (g, x, w, top) => {
    let y = top;
    const c = x + w / 2;
    if (g.icon === 'chair') out.push(path(`M${c - 13} ${y + 2}V${y + 50}M${c - 13} ${y + 28}H${c + 13}V${y + 50}`, 'mc-arc'));
    if (g.icon === 'person') out.push(el('circle', { class: 'mc-stone', cx: c, cy: y + 13, r: 11 }), path(`M${c - 20} ${y + 50}a20 22 0 0 1 40 0z`, 'mc-stone'));
    if (g.icon) y += 60;
    if (g.head) { out.push(...text(g.icon ? c : x, y + 10, L(g.head), { width: w, anchor: g.icon ? 'middle' : 'start', cls: g.icon ? 'mc-b' : 'mc-m' })); y += 26; }
    for (const it of g.items) {
      const h = m.letters ? 56 : 34;
      out.push(rect(x, y, w, h, 'mc-cell'));
      if (m.letters) out.push(rect(x, y, 36, h, 'mc-cell-on'), ...text(x + 18, y + h / 2, L(it)[0], { cls: 'mc-big mc-on' }), ...text(x + 43, y + h / 2, L(it), { width: w - 44, anchor: 'start', cls: 'mc-b' }));
      else out.push(...text(c, y + h / 2, L(it), { width: w, cls: 'mc-b mc-s', font: 13 }));
      y += h + 4;
    }
    return y + 6;
  };
  let y = 2;
  if (m.split) y = Math.max(...m.groups.slice(0, 2).map((g, i) => group(g, 2 + i * 151, 145, 2)));
  for (const g of m.groups.slice(m.split ? 2 : 0)) y = group(g, 2, 296, y);
  return [out, y - 8];
}

// An iceberg: one name above the water, the others below it, each with a second line.
export function iceberg(m, L) {
  const out = [poly([[138, 2], [194, 22], [244, 122], [56, 122], [92, 36]], 'mc-cell'), poly([[30, 144], [272, 144], [297, 214], [232, 326], [132, 350], [44, 284], [4, 204]], 'mc-cell-on')];
  out.push(path(`M2 133q18 -8 37 0${'t37 0'.repeat(7)}`, 'mc-wave'));
  const put = (t, y, w, on) => out.push(...text(150, y, L(t.label), { width: w, cls: `mc-b${on}` }), ...text(150, y + 25, L(t.note), { width: w, cls: `mc-s${on}`, font: 13 }));
  put(m.above, 66, 140, '');
  // three layers below stand closer than two
  need(m.below.length < 3 || L(m.below[2].note).length <= 23, 'the lowest line does not fit in the ice: 23 characters at most');
  const [first, pitch] = m.below.length > 2 ? [166, 54] : [188, 74];
  m.below.forEach((t, i) => put(t, first + i * pitch, 210, ' mc-on'));
  out.push(...text(2, 14, L(m.over), { width: 110, anchor: 'start', cls: 'mc-m' }), ...text(2, 342, L(m.under), { width: 110, anchor: 'start', cls: 'mc-m' }));
  return [out, 354];
}

// The improvement kata: stairs of which only the first and the last tread are known. The numbers give the order of the four steps.
export function kata(m, L) {
  const no = (n, x, y) => [el('circle', { class: 'mc-node-on', cx: x, cy: y, r: 11 }), ...text(x, y, String(n), { cls: 'mc-b mc-on' })];
  const out = [path('M2 326V268H92V230H134V192H176V154H208V116H298V326Z', 'mc-cell'), path('M2 268H92M208 116H298', 'mc-arc'), path('M92 268V230H134V192H176V154H208V116', 'mc-dash')];
  for (const [x, y] of [[113, 212], [155, 174], [192, 136]]) out.push(...text(x, y, '?', { cls: 'mc-big' }));
  out.push(line(252, 48, 252, 16, 'mc-arc'), arrow(252, 5, 0, -1, 'mc-head', 13), ...text(236, 22, L(m.goal), { width: 170, anchor: 'end', cls: 'mc-b' }), ...no(1, 274, 22));
  out.push(...no(2, 14, 210), ...text(2, 238, L(m.now), { width: 84, anchor: 'start', cls: 'mc-b' }));
  out.push(...no(3, 252, 65), ...text(252, 98, L(m.target), { width: 96, cls: 'mc-b' }));
  out.push(...no(4, 184, 240), ...text(202, 240, L(m.way), { width: 96, anchor: 'start', cls: 'mc-b' }));
  return [out, 330];
}

// One long bar with the few moments of real work in it, and those moments pushed together below, on the same scale.
// whole and work: the two times ({ label, value }); total and pieces ({ at, size }) in the same unit; wait: the name of the rest.
export function strip(m, L) {
  const X = (v) => 2 + (296 * v) / m.total;
  const sum = m.pieces.reduce((n, p) => n + p.size, 0);
  need(m.pieces.every((p, i) => p.at >= (i ? m.pieces[i - 1].at + m.pieces[i - 1].size : 0) && p.at + p.size <= m.total), 'the pieces overlap or leave the bar');
  const [y0, h, y1] = [52, 72, 200];
  const out = [...text(150, 10, `${L(m.whole.label)}: ${L(m.whole.value)}`, { width: 290, cls: 'mc-b' })];
  out.push(line(12, 34, 288, 34, 'mc-axis'), arrow(2, 34, -1, 0, 'mc-head-m'), arrow(298, 34, 1, 0, 'mc-head-m'), rect(2, y0, 296, h, 'mc-cell', 3));
  // the name of the waiting stands in the widest gap
  const gaps = [...m.pieces, { at: m.total }].map((p, i) => { const from = i ? m.pieces[i - 1].at + m.pieces[i - 1].size : 0; return [p.at - from, (p.at + from) / 2]; });
  out.push(...text(X(gaps.sort((a, b) => b[0] - a[0])[0][1]), y0 + h / 2, L(m.wait), { width: 90, cls: 'mc-m' }));
  let at = (m.total - sum) / 2;
  for (const p of m.pieces) {
    const w = X(p.size) - 2;
    out.push(line(X(p.at) + w / 2, y0 + h + 3, X(at) + w / 2, y1 - 3, 'mc-thin'), rect(X(p.at), y0, w, h, 'mc-head', 0), rect(X(at), y1, w, h, 'mc-head', 0));
    at += p.size;
  }
  out.push(...text(150, y1 + h + 18, `${L(m.work.label)}: ${L(m.work.value)}`, { width: 290, cls: 'mc-b' }));
  return [out, y1 + h + 32];
}

// Little's law as a pipe: every block is what leaves in one period, so the number of blocks is the time it takes.
export function pipe(m, L) {
  const [bw, bh, len] = [46, 50, 4];
  const out = [...text(150, 9, `${L(m.time)} =`, { width: 292, cls: 'mc-b' }), ...text(150, 27, L(m.sum), { width: 292, cls: 'mc-b' })];
  m.pipes.forEach((p, i) => {
    const y = 86 + i * 142;
    const n = p.open / m.rate;
    need(Number.isInteger(n) && n >= 1 && n <= len, `a pipe holds 1 to ${len} whole blocks`);
    const end = 4 + len * bw;
    out.push(...text(2, y - 14, L(p.label), { width: 180, anchor: 'start', cls: 'mc-b' }));
    out.push(line(2, y - 2, end + 4, y - 2, 'mc-spine'), line(2, y + bh + 2, end + 4, y + bh + 2, 'mc-spine'));
    for (let b = 0; b < n; b++) out.push(rect(end - (b + 1) * bw + 1, y + 3, bw - 2, bh - 6, 'mc-cell'), ...text(end - (b + 0.5) * bw, y + bh / 2, String(m.rate), { width: 40 }));
    out.push(line(end + 10, y + bh / 2, end + 22, y + bh / 2, 'mc-arc'), arrow(end + 32, y + bh / 2, 1, 0));
    out.push(rect(end + 38, y + 3, bw - 2, bh - 6, 'mc-node-on'), ...text(end + 37 + bw / 2, y + bh / 2, String(m.rate), { width: 40, cls: 'mc-b mc-on' }));
    out.push(...text(end + 37 + bw / 2, y - 14, L(m.out), { width: 90, cls: 'mc-m' }));
    const [a, c] = [end - n * bw, y + bh + 18];
    out.push(line(a + 9, c, end - 9, c, 'mc-axis'), arrow(a + 1, c, -1, 0, 'mc-head-m'), arrow(end - 1, c, 1, 0, 'mc-head-m'), ...text((a + end) / 2, c + 17, L(p.time), { width: 120, cls: 'mc-b' }));
  });
  return [out, 86 + (m.pipes.length - 1) * 142 + bh + 46];
}
