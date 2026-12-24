// The ten new drawings of the model cards, draft: data in, a tree of plain nodes out, and toSvg() makes real SVG nodes of
// it with createElementNS and textContent. No markup string and no innerHTML anywhere, so a label can never become markup.
// The drawing is 300 units wide, about its real width on a 360 px phone, and up to 370 high, as in the prototype
// (docs/superpowers/specs/model-cards/shapes.js). Colour and type come from the classes in cards.css there and extra.css here.
// Names of parts go through name(): one layer that is left out with { names: false }. Numbers and questions stay.
export const W = 300;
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

// Greedy wrap on an estimated width: 0.54 em per character, a little wide on purpose, as in the prototype.
export function wrap(label, width, font = 14) {
  const max = Math.max(4, Math.floor(width / (font * 0.54)));
  const out = [];
  let cur = '';
  for (const word of String(label).split(' ')) {
    if (cur && `${cur} ${word}`.length > max) { out.push(cur); cur = word; } else cur = cur ? `${cur} ${word}` : word;
  }
  if (cur) out.push(cur);
  return out;
}
// Text around a middle point, wrapped to a width.
function text(x, y, label, { width = 90, anchor = 'middle', cls = '', font = 14 } = {}) {
  const ls = wrap(label, width, font);
  const lh = font + 3;
  const y0 = y - ((ls.length - 1) * lh) / 2;
  return ls.map((l, i) => ({ tag: 'text', attrs: { class: `mc-t ${cls}`.trim(), x: r1(x), y: r1(y0 + i * lh), 'text-anchor': anchor, 'dominant-baseline': 'central' }, text: l }));
}
const name = (...a) => el('g', { class: 'mc-names' }, text(...a));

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
    names.push(name(cx, yEnd + up * 21, L(b), { width: 84, cls: 'mc-b mc-s', font: 13 }));
  });
  out.push(path(`M228 ${Y - 46}Q286 ${Y - 40} 299 ${Y}Q286 ${Y + 40} 228 ${Y + 46}Z`, 'mc-cell-on'));
  return [[...out, ...names, name(260, Y, L(m.head), { width: 80, cls: 'mc-b mc-s mc-on', font: 13 })], 352];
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
      out.push(name(28, y - (pitch - h) / 2, L(b.step), { width: 220, anchor: 'start', cls: 'mc-b' }));
    }
    out.push(rect(2, y, w, h, last ? 'mc-cell-on' : 'mc-cell'));
    out.push(name(12, y + h / 2, L(b.label), { width: w - 76, anchor: 'start', cls: last ? 'mc-on' : '' }));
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
    out.push(name(cx, y0 + 21, L(c)[0], { cls: on ? 'mc-big mc-on' : 'mc-big' }));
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
    out.push(name(tx, above ? 20 : y0 + h + 18, L(c), { width: 110, anchor, cls: 'mc-b' }));
  });
  const y = y0 + h + 44;
  out.push(line(150, y, 30, y, 'mc-arc'), line(150, y, 270, y, 'mc-arc'), arrow(22, y, -1, 0, 'mc-head', 11), arrow(278, y, 1, 0, 'mc-head', 11));
  out.push(el('circle', { class: 'mc-dot-on', cx: 150, cy: y, r: 6 }), name(150, y + 24, L(m.note), { width: 280, cls: 'mc-m' }));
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
    out.push(name(2 + w / 2, y + h / 2 + (i ? tip / 2 + 1 : 3), L(s.label), { width: w, cls: 'mc-b mc-on' }));
    out.push(...text(126, y + h / 2 + 3, L(s.ask), { width: 172, anchor: 'start' }));
    if (i) out.push(line(126, y - 3, 298, y - 3, 'mc-thin'));
  });
  return [out, 4 + m.steps.length * pitch + tip];
}

// A pyramid on its tip: the widest and strongest layer on top.
function funnel(m, L) {
  const k = m.layers.length;
  const [y0, h, top, bottom] = [30, 62, 296, 52];
  const half = (y) => (top + ((bottom - top) * (y - y0)) / (k * h)) / 2;
  const out = [name(2, 13, `${L(m.note)} ↓`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  m.layers.forEach((l, i) => {
    const [a, b] = [y0 + i * h, y0 + (i + 1) * h - 4];
    out.push(poly([[150 - half(a), a], [150 + half(a), a], [150 + half(b), b], [150 - half(b), b]], i ? 'mc-node' : 'mc-node-on'));
    out.push(name(150, (a + b) / 2, L(l), { width: 2 * half(b), cls: i ? 'mc-b' : 'mc-b mc-on' }));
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
  out.push(name(bx[0] + bw / 2, py + 21, L(m.process), { width: bw, cls: 'mc-b mc-s mc-on', font: 13 }), name(bx[0] + bw / 2, py + 67, L(m.data), { width: bw, cls: 'mc-s', font: 13 }));
  // the striped push arrow, under the stock it makes
  out.push(rect(129, py + 50, 34, 11, 'mc-frame', 0));
  for (let i = 0; i < 3; i++) out.push(rect(131 + i * 12, py + 50, 6, 11, 'mc-stripe', 0));
  out.push(poly([[163, py + 45], [174, py + 55.5], [163, py + 66]], 'mc-stripe'));
  out.push(name(151, py + 78, L(m.push), { width: 50, cls: 'mc-s', font: 13 }), name(154, py - 14, L(m.stock), { width: 64, cls: 'mc-s', font: 13 }));
  out.push(name(40, 38, L(m.supplier), { width: 80, cls: 'mc-b mc-s', font: 13 }), name(154, 38, L(m.control), { width: 130, cls: 'mc-b mc-s', font: 13 }), name(264, 38, L(m.customer), { width: 70, cls: 'mc-b mc-s', font: 13 }));
  // the timeline: up is waiting, down is work
  const [hi, lo] = [py + 124, py + 150];
  out.push(path(`M2 ${hi}H${bx[0]}V${lo}H${bx[0] + bw}V${hi}H${bx[1]}V${lo}H${bx[1] + bw}V${hi}H298`, 'mc-ladder'));
  tri.forEach((x, i) => out.push(...text(x + (i === 2 ? -1 : 0), hi - 12, m.wait[i], { width: 60, cls: 'mc-b mc-s', font: 13 })));
  bx.forEach((x, i) => out.push(...text(x + bw / 2, lo - 11, m.work[i], { width: 60, cls: 'mc-s', font: 13 })));
  out.push(name(2, lo + 20, L(m.time), { width: 200, anchor: 'start', cls: 'mc-m' }));
  return [out, lo + 34];
}

// Blocks in a pyramid: one, three, nine.
function blocks(m, L) {
  const out = [name(2, 13, `${L(m.note)} ↓`, { width: 280, anchor: 'start', cls: 'mc-m' })];
  const [a, b, c] = [32, 128, 224];
  out.push(rect(74, a, 152, 66, 'mc-cell-on'), name(150, a + 33, L(m.top), { width: 140, cls: 'mc-b mc-on' }));
  m.points.forEach((p, i) => {
    const x = 2 + i * 101;
    const cx = x + 47;
    out.unshift(path(`M150 ${a + 66}V${b - 15}H${cx}V${b}`, 'mc-link'));
    out.push(rect(x, b, 94, 66, 'mc-cell'), name(cx, b + 33, L(p), { width: 90, cls: 'mc-b' }));
    for (let j = 0; j < 3; j++) {
      const fx = x + j * 32.5;
      out.unshift(path(`M${cx} ${b + 66}V${c - 15}H${r1(fx + 14.5)}V${c}`, 'mc-link'));
      out.push(rect(fx, c, 29, 56, 'mc-cell', 4));
      for (const y of [16, 28, 40]) out.push(line(fx + 7, c + y, fx + (y === 40 ? 16 : 22), c + y, 'mc-rule'));
    }
  });
  out.push(name(150, c + 76, L(m.facts), { width: 280, cls: 'mc-b' }));
  return [out, c + 90];
}

// One stop, four times: left of the line the machine runs, right of it the machine stands still.
function stopbars(m, L) {
  const [x0, scale, h, pitch] = [103, 2.16, 38, 78];
  const out = [name(x0 - 8, 13, L(m.out), { width: 90, anchor: 'end', cls: 'mc-b' }), name(x0 + 8, 13, L(m.in), { width: 180, anchor: 'start', cls: 'mc-b' })];
  m.bars.forEach((b, i) => {
    const y = 52 + i * pitch;
    const stop = b.mixed + b.in;
    out.push(name(x0 + 8, y - 13, L(b.label), { width: 188, anchor: 'start', cls: 'mc-m' }));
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

// Something in the middle and four views around it.
function cross(m, L) {
  const out = [];
  const [w, h] = [104, 84];
  const box = (x, y, label) => { out.push(rect(x, y, w, h, 'mc-cell'), name(x + w / 2, y + h / 2, L(label), { width: w - 8, cls: 'mc-b' })); };
  const [cx, cy] = [150, 166];
  for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
    const [a, b] = dx ? [42, 45] : [42, 78];
    if (!dx) out.push(line(cx, cy + dy * a, cx, cy + dy * b, 'mc-arc'));
  }
  // the ring: the views belong together
  out.unshift(path('M206 46Q246 60 246 118M246 214Q246 272 206 286M94 286Q54 272 54 214M54 118Q54 60 94 46', 'mc-link'));
  box(cx - w / 2, 4, m.top); box(1, cy - h / 2, m.left); box(W - 1 - w, cy - h / 2, m.right); box(cx - w / 2, 244, m.bottom);
  out.push(el('circle', { class: 'mc-node-on', cx, cy, r: 40 }), name(cx, cy, L(m.middle), { width: 76, cls: 'mc-b mc-on' }));
  return [out, 332];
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
  if (m.outside) out.push(el('g', { class: 'mc-names' }, [rect(a[0] - 46, a[1] - 24, 92, 48, 'mc-rind-plate', 8)]), name(a[0], a[1], L(m.outside), { width: 90, cls: 'mc-b mc-on' }));
  out.push(name(b[0], b[1], L(m.inside), { width: 90, cls: 'mc-b mc-on' }));
  out.push(name(202, 62, L(m.report), { width: 96, anchor: 'start', cls: 'mc-b' }), name(90, 292, L(m.project), { width: 88, anchor: 'end', cls: 'mc-b' }));
  return [out, 352];
}

export const SHAPES = { fishbone, shrink, columns, steps, funnel, streammap, blocks, stopbars, cross, melon };

function toNode(n) {
  const node = document.createElementNS(NS, n.tag);
  for (const [k, v] of Object.entries(n.attrs)) node.setAttribute(k, String(v));
  if (n.text != null) node.textContent = n.text; else for (const kid of n.kids) node.append(toNode(kid));
  return node;
}
const strip = (nodes) => nodes.filter((n) => !(n.attrs.class === 'mc-names'));

// The plain tree of one card, for the check without a browser: [nodes, height].
export function drawing(model, lang, { names = true } = {}) {
  const L = (l) => l[lang] || l.en;
  const [nodes, height] = SHAPES[model.shape](model.draw, L);
  return [names ? nodes : strip(nodes), height];
}
export function toSvg(model, lang, { names = true } = {}) {
  const [nodes, height] = drawing(model, lang, { names });
  const alt = names ? model.alt : model.altBare;
  return toNode(el('svg', { class: 'mc-svg', viewBox: `0 0 ${W} ${height}`, role: 'img', 'aria-label': alt[lang] || alt.en, focusable: 'false' }, nodes));
}
