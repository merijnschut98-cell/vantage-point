// The drawings of the model cards: data in, a tree of plain nodes out, and modelSvg() makes real SVG nodes of it with
// createElementNS and textContent. No markup string and no innerHTML anywhere, so a label can never become markup, and
// no style attribute (the content policy forbids it): colour and type come from the mc- classes in styles.css.
// A drawing is 300 units wide, about its real width on a 360 px phone, so 14 units is about 14 px there. It may be 370 high.
// Design: docs/superpowers/specs/2026-12-23-model-cards-design.md, section 3.
const W = 300;
export const MAX_HEIGHT = 370;
const NS = 'http://www.w3.org/2000/svg';
const r1 = (x) => Math.round(x * 10) / 10;

const el = (tag, attrs, kids = []) => ({ tag, attrs, kids });
const path = (d, cls) => el('path', { class: cls, d });
const line = (x1, y1, x2, y2, cls = 'mc-line') => el('line', { class: cls, x1: r1(x1), y1: r1(y1), x2: r1(x2), y2: r1(y2) });
const poly = (pts, cls) => el('polygon', { class: cls, points: pts.map((p) => p.map(r1).join(',')).join(' ') });
const rect = (x, y, w, h, cls, rx = 6) => el('rect', { class: cls, x: r1(x), y: r1(y), width: r1(w), height: r1(h), rx });
const arrow = (x, y, dx, dy, cls = 'mc-head', size = 9) => {
  const l = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / l, dy / l];
  const b = size * 0.55;
  return poly([[x, y], [x - ux * size - uy * b, y - uy * size + ux * b], [x - ux * size + uy * b, y - uy * size - ux * b]], cls);
};

// Greedy wrap on an estimated width: 0.54 em per character, a little wide on purpose.
function wrap(label, width, font = 14) {
  const max = Math.max(4, Math.floor(width / (font * 0.54)));
  const out = [];
  let cur = '';
  for (const word of String(label).split(' ')) {
    if (cur && `${cur} ${word}`.length > max) { out.push(cur); cur = word; } else cur = cur ? `${cur} ${word}` : word;
  }
  if (cur) out.push(cur);
  return out;
}
// Text wrapped to a width, around a middle point (or, with from: 'top', down from a first line).
function text(x, y, label, { width = 90, anchor = 'middle', cls = '', font = 14, from = 'mid' } = {}) {
  const ls = wrap(label, width, font);
  const lh = font + 3;
  const y0 = from === 'mid' ? y - ((ls.length - 1) * lh) / 2 : y;
  return ls.map((l, i) => ({ tag: 'text', attrs: { class: `mc-t ${cls}`.trim(), x: r1(x), y: r1(y0 + i * lh), 'text-anchor': anchor, 'dominant-baseline': from === 'mid' ? 'central' : 'auto' }, text: l }));
}

// Loop of four in a ring, clockwise from top left. link: a dashed line between two steps, through the middle.
function loop(m, L) {
  const C = [150, 150];
  const R = 146;
  const k = m.steps.length;
  const ang = (i) => ((i / k) * 2 - 0.75) * Math.PI;
  const pt = (a, r = R) => [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r];
  const gap = 0.4;
  const out = [];
  for (let i = 0; i < k; i++) {
    const a = ang(i) + gap;
    const b = ang(i + 1) - gap;
    out.push(path(`M${pt(a).map(r1).join(' ')}A${R} ${R} 0 0 1 ${pt(b).map(r1).join(' ')}`, 'mc-arc'));
    out.push(arrow(...pt(b + 0.05), -Math.sin(b), Math.cos(b)));
  }
  if (m.link) {
    const [x1, y1] = pt(ang(m.link.from), R - 52);
    const [x2, y2] = pt(ang(m.link.to), R - 52);
    const h = wrap(L(m.link.label), 90).length * 17 + 6;
    out.push(line(x1, y1, x2, y2, 'mc-dash'), arrow(x2, y2, x2 - x1, y2 - y1, 'mc-head-on'));
    out.push(rect(104, 150 - h / 2, 92, h, 'mc-gap'), ...text(150, 150, L(m.link.label), { width: 90, cls: 'mc-m' }));
  }
  m.steps.forEach((s, i) => {
    const [x, y] = pt(ang(i));
    const on = m.link && (i === m.link.from || i === m.link.to);
    out.push(el('circle', { class: on ? 'mc-node-on' : 'mc-node', cx: r1(x), cy: r1(y), r: 46 }), ...text(x, y, L(s), { width: 86, cls: on ? 'mc-b mc-on' : 'mc-b' }));
  });
  return [out, 300];
}

// Two by two. mark: a plate on the middle of the top edge. cells: [top left, top right, bottom left, bottom right]; on: the cell that stands out.
function quad(m, L) {
  const [x0, y0, w, h] = [2, 30, 146, 150];
  const out = [...text(x0, 16, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' })];
  m.cells.forEach((c, i) => {
    const x = x0 + (i % 2) * (w + 4);
    const y = y0 + Math.floor(i / 2) * (h + 4);
    const on = i === m.on;
    out.push(rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h / 2 + (m.mark && i < 2 ? 26 : 0), L(c), { width: w - 20, cls: on ? 'mc-b mc-on' : 'mc-b' }));
  });
  if (m.mark) out.push(rect(96, y0 + 8, 108, 52, 'mc-node-on', 26), ...text(150, y0 + 34, L(m.mark), { width: 96, cls: 'mc-b mc-s mc-on', font: 13 }));
  out.push(...text(298, y0 + 2 * h + 26, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m', from: 'top' }));
  return [out, 364];
}

// A line over an axis. line: points 0 to 100 in both directions, joined smoothly; zones: borders and labels.
function curve(m, L) {
  const [x0, x1, y0, y1] = [10, 292, 286, 34];
  const X = (v) => x0 + ((x1 - x0) * v) / 100;
  const Y = (v) => y0 + ((y1 - y0) * v) / 100;
  const out = [];
  let from = 0;
  m.zones.forEach((z, i) => {
    if (i % 2 === 0) out.push(rect(X(from), y1, X(z.to) - X(from), y0 - y1, 'mc-zone', 0));
    const [ty, tw] = m.stagger ? [y0 + 20 + (i % 2) * 20, 110] : [y0 + 20, X(z.to) - X(from) - 4];
    out.push(...text((X(from) + X(z.to)) / 2, ty, L(z.label), { width: tw, cls: 'mc-b', from: 'top' }));
    from = z.to;
  });
  out.push(line(x0, y0, x1, y0, 'mc-axis'), line(x0, y0, x0, y1 - 6, 'mc-axis'));
  const p = m.line.map(([x, y]) => [X(x), Y(y)]);
  let d = `M${p[0].map(r1).join(' ')}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]];
    d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, ...c].map(r1).join(' ')}`;
  }
  out.push(path(d, 'mc-curve'));
  out.push(...text(x0, 18, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' }));
  out.push(...text(x1, 344, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m', from: 'top' }));
  return [out, 354];
}

// Our own drawing: stones across the water. Three steps from your side to the other side.
function stones(m, L) {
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

// Fishbone: a head on the right, three bones above and three below, in the order of the data.
function fishbone(m, L) {
  const Y = 176;
  const out = [line(16, Y, 234, Y, 'mc-spine'), path(`M18 ${Y}L2 ${Y - 26}V${Y + 26}Z`, 'mc-frame')];
  const names = [];
  m.bones.forEach((b, i) => {
    const up = i < 3 ? -1 : 1;
    const col = i % 3;
    const joint = 80 + col * 73;
    const end = joint - 42;
    const yEnd = Y + up * 116;
    out.push(line(joint, Y, end, yEnd, 'mc-bone'));
    // two twigs per bone: the notes with candidate causes
    for (const f of [0.34, 0.68]) out.push(line(joint - 42 * f, Y + up * 116 * f, joint - 42 * f - 27, Y + up * 116 * f, 'mc-twig'));
    const cx = [44, 134, 224][col];
    out.push(rect(cx - 43, yEnd + (up < 0 ? -42 : 0), 86, 42, 'mc-cell'));
    names.push(...text(cx, yEnd + up * 21, L(b), { width: 84, cls: 'mc-b mc-s', font: 13 }));
  });
  out.push(path(`M228 ${Y - 46}Q286 ${Y - 40} 299 ${Y}Q286 ${Y + 40} 228 ${Y + 46}Z`, 'mc-cell-on'));
  return [[...out, ...names, ...text(260, Y, L(m.head), { width: 80, cls: 'mc-b mc-s mc-on', font: 13 })], 352];
}

// Bars that shrink: each bar is a share of the first; what was lost stays visible as a dashed box, and the step that took
// it stands between the bars.
function shrink(m, L) {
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

// A sheet with five columns, read from the middle one outwards. The names stand above and below in turn: 59 units is too
// narrow for a word of nine letters at a legible size.
function columns(m, L) {
  const k = m.columns.length;
  const [w, y0, h] = [(W - 4 - (k - 1) * 3) / k, 38, 232];
  const mid = (k - 1) / 2;
  const out = [];
  m.columns.forEach((c, i) => {
    const x = 2 + i * (w + 3);
    const cx = x + w / 2;
    const on = i === mid;
    out.push(rect(x, y0, w, h, on ? 'mc-cell-on' : 'mc-cell'));
    out.push(...text(cx, y0 + 21, L(c)[0], { cls: on ? 'mc-big mc-on' : 'mc-big' }));
    if (on) {
      const gap = (h - 54) / m.steps;
      for (let s = 0; s < m.steps; s++) {
        const y = y0 + 46 + s * gap;
        out.push(rect(x + 9, y, w - 18, gap - 13, 'mc-gap', 3));
        if (s) out.push(arrow(cx, y - 2, 0, 1, 'mc-head-bone', 8));
      }
    } else for (let s = 0; s < 4; s++) out.push(line(x + 10, y0 + 64 + s * 40, x + w - (s % 2 ? 22 : 10), y0 + 64 + s * 40, 'mc-rule'));
    const above = i % 2 === 0;
    const [tx, anchor] = i === 0 ? [2, 'start'] : i === k - 1 ? [W - 2, 'end'] : [cx, 'middle'];
    out.push(...text(tx, above ? 20 : y0 + h + 18, L(c), { width: 110, anchor, cls: 'mc-b' }));
  });
  const y = y0 + h + 44;
  out.push(line(150, y, 30, y, 'mc-arc'), line(150, y, 270, y, 'mc-arc'), arrow(22, y, -1, 0, 'mc-head', 11), arrow(278, y, 1, 0, 'mc-head', 11));
  out.push(el('circle', { class: 'mc-dot-on', cx: 150, cy: y, r: 6 }), ...text(150, y + 24, L(m.note), { width: 280, cls: 'mc-m' }));
  return [out, y + 38];
}

// Steps in a fixed order: a chain of arrows downwards, each with its question beside it.
function steps(m, L) {
  const [w, pitch, tip] = [108, 68, 14];
  const out = [];
  m.steps.forEach((s, i) => {
    const y = 4 + i * pitch;
    const h = pitch - 6;
    out.push(poly([[2, y], ...(i ? [[2 + w / 2, y + tip]] : []), [2 + w, y], [2 + w, y + h], [2 + w / 2, y + h + tip], [2, y + h]], 'mc-node-on'));
    out.push(...text(2 + w / 2, y + h / 2 + (i ? tip / 2 + 1 : 3), L(s.label), { width: w, cls: 'mc-b mc-on' }));
    out.push(...text(126, y + h / 2 + 3, L(s.ask), { width: 172, anchor: 'start' }));
    if (i) out.push(line(126, y - 3, 298, y - 3, 'mc-thin'));
  });
  return [out, 4 + m.steps.length * pitch + tip];
}

// A pyramid on its tip: the widest and strongest layer on top. up: it stands on its base, the last layer carries the rest.
function funnel(m, L) {
  const k = m.layers.length;
  const [y0, h, top, bottom] = [30, 62, ...(m.up ? [96, 296] : [296, 52])];
  const half = (y) => (top + ((bottom - top) * (y - y0)) / (k * h)) / 2;
  const out = [...text(2, 13, `${L(m.note)} ${m.up ? '↑' : '↓'}`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  const on = m.up ? k - 1 : 0;
  m.layers.forEach((l, i) => {
    const [a, b] = [y0 + i * h, y0 + (i + 1) * h - 4];
    out.push(poly([[150 - half(a), a], [150 + half(a), a], [150 + half(b), b], [150 - half(b), b]], i === on ? 'mc-node-on' : 'mc-node'));
    out.push(...text(150, (a + b) / 2, L(l), { width: 2 * half(m.up ? a : b), cls: i === on ? 'mc-b mc-on' : 'mc-b' }));
  });
  return [out, y0 + k * h];
}

// Value stream map: who asks and plans on top, the stream with its stock in the middle, the timeline below.
function streammap(m, L) {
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

// Blocks in a pyramid: one, three, nine.
function blocks(m, L) {
  const out = [...text(2, 13, `${L(m.note)} ↓`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  const [a, b, c] = [32, 128, 224];
  out.push(rect(74, a, 152, 66, 'mc-cell-on'), ...text(150, a + 33, L(m.top), { width: 140, cls: 'mc-b mc-on' }));
  m.points.forEach((p, i) => {
    const x = 2 + i * 101;
    const cx = x + 47;
    out.unshift(path(`M150 ${a + 66}V${b - 15}H${cx}V${b}`, 'mc-link'));
    out.push(rect(x, b, 94, 66, 'mc-cell'), ...text(cx, b + 33, L(p), { width: 90, cls: 'mc-b' }));
    for (let j = 0; j < 3; j++) {
      const fx = x + j * 32.5;
      out.unshift(path(`M${cx} ${b + 66}V${c - 15}H${r1(fx + 14.5)}V${c}`, 'mc-link'));
      out.push(rect(fx, c, 29, 56, 'mc-cell', 4));
      for (const y of [16, 28, 40]) out.push(line(fx + 7, c + y, fx + (y === 40 ? 16 : 22), c + y, 'mc-rule'));
    }
  });
  out.push(...text(150, c + 76, L(m.facts), { width: 280, cls: 'mc-b' }));
  return [out, c + 90];
}

// One stop, four times: left of the line the machine runs, right of it the machine stands still.
function stopbars(m, L) {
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
function melon(m, L) {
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
function rings(m, L) {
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
function stack(m, L) {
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
function iceberg(m, L) {
  const out = [poly([[138, 2], [194, 22], [244, 122], [56, 122], [92, 36]], 'mc-cell'), poly([[30, 144], [272, 144], [297, 214], [232, 326], [132, 350], [44, 284], [4, 204]], 'mc-cell-on')];
  out.push(path(`M2 133q18 -8 37 0${'t37 0'.repeat(7)}`, 'mc-wave'));
  const put = (t, y, w, on) => out.push(...text(150, y, L(t.label), { width: w, cls: `mc-b${on}` }), ...text(150, y + 25, L(t.note), { width: w, cls: `mc-s${on}`, font: 13 }));
  put(m.above, 66, 140, '');
  m.below.forEach((t, i) => put(t, 188 + i * 74, 210, ' mc-on'));
  out.push(...text(2, 14, L(m.over), { width: 110, anchor: 'start', cls: 'mc-m' }), ...text(2, 342, L(m.under), { width: 110, anchor: 'start', cls: 'mc-m' }));
  return [out, 354];
}

// Stairs of which only the first and the last tread are known. The numbers give the order of the four steps.
function stairs(m, L) {
  const no = (n, x, y) => [el('circle', { class: 'mc-node-on', cx: x, cy: y, r: 11 }), ...text(x, y, String(n), { cls: 'mc-b mc-on' })];
  const out = [path('M2 326V268H92V230H134V192H176V154H208V116H298V326Z', 'mc-cell'), path('M2 268H92M208 116H298', 'mc-arc'), path('M92 268V230H134V192H176V154H208V116', 'mc-dash')];
  for (const [x, y] of [[113, 212], [155, 174], [192, 136]]) out.push(...text(x, y, '?', { cls: 'mc-big' }));
  out.push(line(252, 48, 252, 16, 'mc-arc'), arrow(252, 5, 0, -1, 'mc-head', 13), ...text(236, 22, L(m.goal), { width: 170, anchor: 'end', cls: 'mc-b' }), ...no(1, 274, 22));
  out.push(...no(2, 14, 210), ...text(2, 238, L(m.now), { width: 84, anchor: 'start', cls: 'mc-b' }));
  out.push(...no(3, 252, 65), ...text(252, 98, L(m.target), { width: 96, cls: 'mc-b' }));
  out.push(...no(4, 184, 240), ...text(202, 240, L(m.way), { width: 96, anchor: 'start', cls: 'mc-b' }));
  return [out, 330];
}

const SHAPES = { loop, quad, curve, stones, fishbone, shrink, columns, steps, funnel, streammap, blocks, stopbars, melon, rings, stack, iceberg, stairs };
export const SHAPE_NAMES = Object.keys(SHAPES);

// The plain tree of one card: [nodes, height]. The content check reads it without a browser.
export function drawing(model, lang) {
  return SHAPES[model.shape](model.draw, (l) => l[lang]);
}

function toNode(n) {
  const node = document.createElementNS(NS, n.tag);
  for (const [k, v] of Object.entries(n.attrs)) node.setAttribute(k, String(v));
  if (n.text != null) node.textContent = n.text; else for (const kid of n.kids) node.append(toNode(kid));
  return node;
}
export function modelSvg(model, lang) {
  const [nodes, height] = drawing(model, lang);
  return toNode(el('svg', { class: 'mc-svg', viewBox: `0 0 ${W} ${height}`, role: 'img', 'aria-label': model.alt[lang], focusable: 'false' }, nodes));
}
// The small sign beside the name that says "this turns".
export const turnSign = () => toNode(el('svg', { class: 'mc-ico', viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' }, [el('path', { d: 'M4 12c0-3 3.6-5 8-5s8 2 8 5-3.6 5-8 5M15 14l-3 3 3 3' })]));
