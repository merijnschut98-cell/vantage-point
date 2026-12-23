// The shared drawings of the model cards: data in, an SVG string out. One function per shape, no text in a bitmap,
// no style attribute (the content policy forbids it): colour and type come from the classes in cards.css.
// Every label is escaped here, so a label can never become markup.
// The drawing is 300 units wide, about its real width on a 360 px phone, so 14 units is about 14 px there.
export const W = 300;
const FONT = 14;
const LINE = 17;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const n = (x) => Math.round(x * 10) / 10;

// Greedy wrap on an estimated width (0.54 em per character, a little wide on purpose).
export function wrap(text, width, font = FONT) {
  const max = Math.max(4, Math.floor(width / (font * 0.54)));
  const out = [];
  let line = '';
  for (const word of String(text).split(' ')) {
    if (line && `${line} ${word}`.length > max) { out.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  }
  if (line) out.push(line);
  return out;
}

// Text around a middle point (or from a top), wrapped to a width.
function text(x, y, label, { width = 90, anchor = 'middle', cls = '', from = 'mid', font = FONT } = {}) {
  const ls = wrap(label, width, font);
  const lh = font + 3;
  const y0 = from === 'mid' ? y - ((ls.length - 1) * lh) / 2 : from === 'bottom' ? y - (ls.length - 1) * lh : y;
  return ls.map((l, i) => `<text class="mc-t ${cls}" x="${n(x)}" y="${n(y0 + i * lh)}" text-anchor="${anchor}" dominant-baseline="${from === 'mid' ? 'central' : 'auto'}">${esc(l)}</text>`).join('');
}
const line = (x1, y1, x2, y2, cls = 'mc-line') => `<line class="${cls}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
const poly = (pts, cls) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const rect = (x, y, w, h, cls) => `<rect class="${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6"/>`;
// An arrow head at (x, y) that points along (dx, dy).
function head(x, y, dx, dy, cls = 'mc-head') {
  const l = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / l, dy / l];
  return poly([[x, y], [x - ux * 9 - uy * 5, y - uy * 9 + ux * 5], [x - ux * 9 + uy * 5, y - uy * 9 - ux * 5]], cls);
}

// Triangle. corners: 3 labels (top, right, left). pull: how far the filled shape reaches to each corner (0 to 1).
// floor: the dashed "good enough" line at that share, with its own label.
function triangle(m, L) {
  const C = [150, 180];
  const P = [[150, 48], [272, 246], [28, 246]];
  const at = (i, f) => [C[0] + (P[i][0] - C[0]) * f, C[1] + (P[i][1] - C[1]) * f];
  let s = poly(P, 'mc-frame');
  P.forEach((_, i) => { s += line(...C, ...P[i], 'mc-thin'); });
  if (m.pull) s += poly(m.pull.map((f, i) => at(i, f)), 'mc-area');
  if (m.floor) s += poly([0, 1, 2].map((i) => at(i, m.floor.at)), 'mc-dash');
  P.forEach((p, i) => { const top = m.pull && m.pull[i] >= 0.8; s += `<circle class="${top ? 'mc-dot-on' : 'mc-dot'}" cx="${p[0]}" cy="${p[1]}" r="${top ? 8 : 6}"/>`; });
  s += text(150, 28, L(m.corners[0]), { width: 220, cls: 'mc-b', from: 'bottom' });
  s += text(298, 274, L(m.corners[1]), { width: 120, cls: 'mc-b', anchor: 'end', from: 'top' });
  s += text(2, 274, L(m.corners[2]), { width: 120, cls: 'mc-b', anchor: 'start', from: 'top' });
  if (m.floor) s += text(150, 226, L(m.floor.label), { width: 150, cls: 'mc-m' });
  return [s, 298];
}

// Loop of four in a ring, clockwise from top left. link: a dashed line between two steps, through the middle.
function loop(m, L) {
  const C = [150, 150];
  const R = 112;
  const k = m.steps.length;
  const ang = (i) => ((i / k) * 2 - 0.75) * Math.PI;
  const pt = (a, r = R) => [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r];
  const gap = 0.44;
  let s = '';
  for (let i = 0; i < k; i++) {
    const a = ang(i) + gap;
    const b = ang(i + 1) - gap;
    const [x1, y1] = pt(a);
    const [x2, y2] = pt(b);
    s += `<path class="mc-arc" d="M${n(x1)} ${n(y1)}A${R} ${R} 0 0 1 ${n(x2)} ${n(y2)}"/>`;
    const [hx, hy] = pt(b + 0.07);
    s += head(hx, hy, -Math.sin(b), Math.cos(b));
  }
  if (m.link) {
    const [x1, y1] = pt(ang(m.link.from), R - 44);
    const [x2, y2] = pt(ang(m.link.to), R - 44);
    s += line(x1, y1, x2, y2, 'mc-dash') + head(x2, y2, x2 - x1, y2 - y1, 'mc-head-on');
    const ls = wrap(L(m.link.label), 90);
    s += rect(150 - 46, 150 - ls.length * LINE / 2 - 3, 92, ls.length * LINE + 6, 'mc-gap') + text(150, 150, L(m.link.label), { width: 90, cls: 'mc-m' });
  }
  m.steps.forEach((st, i) => {
    const [x, y] = pt(ang(i));
    const on = m.link && (i === m.link.from || i === m.link.to);
    s += `<circle class="${on ? 'mc-node-on' : 'mc-node'}" cx="${n(x)}" cy="${n(y)}" r="40"/>` + text(x, y, L(st), { width: 74, cls: on ? 'mc-b mc-on' : 'mc-b' });
  });
  return [s, 296];
}

// Two by two. cells: [top left, top right, bottom left, bottom right]; on: the cell that stands out.
function quad(m, L) {
  const [x0, y0, cw, ch] = [2, 30, 146, 112];
  let s = text(x0, 16, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' });
  m.cells.forEach((c, i) => {
    const x = x0 + (i % 2) * (cw + 4);
    const y = y0 + Math.floor(i / 2) * (ch + 4);
    s += rect(x, y, cw, ch, i === m.on ? 'mc-cell-on' : 'mc-cell') + text(x + cw / 2, y + ch / 2, L(c), { width: cw - 20, cls: i === m.on ? 'mc-b mc-on' : 'mc-b' });
  });
  s += text(298, y0 + 2 * ch + 4 + 22, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m', from: 'top' });
  return [s, 288];
}

// A line over an axis. d: points 0 to 100 in both directions, joined smoothly; zones: borders and labels.
function curve(m, L) {
  const [x0, x1, y0, y1] = [10, 292, 198, 34];
  const X = (v) => x0 + ((x1 - x0) * v) / 100;
  const Y = (v) => y0 + ((y1 - y0) * v) / 100;
  let s = '';
  let from = 0;
  m.zones.forEach((z, i) => {
    if (i % 2 === 0) s += `<rect class="mc-zone" x="${n(X(from))}" y="${y1}" width="${n(X(z.to) - X(from))}" height="${y0 - y1}"/>`;
    s += text((X(from) + X(z.to)) / 2, y0 + 20, L(z.label), { width: X(z.to) - X(from) - 4, cls: 'mc-b', from: 'top' });
    from = z.to;
  });
  s += line(x0, y0, x1, y0, 'mc-axis') + line(x0, y0, x0, y1 - 6, 'mc-axis');
  const p = m.line.map(([x, y]) => [X(x), Y(y)]);
  let d = `M${p[0].map(n).join(' ')}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] || c;
    d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, ...c].map(n).join(' ')}`;
  }
  s += `<path class="mc-curve" d="${d}"/>`;
  s += text(x0, 18, `${L(m.y)} ↑`, { width: 280, anchor: 'start', cls: 'mc-m', from: 'top' });
  s += text(x1, 256, `${L(m.x)} →`, { width: 280, anchor: 'end', cls: 'mc-m', from: 'top' });
  return [s, 266];
}

// Tree of three layers: a root, two or three branches, up to two leaves each. path: [branch, leaf] that stands out.
function tree(m, L) {
  const k = m.branches.length;
  const gap = 8;
  const w = (W - 4 - gap * (k - 1)) / k;
  const box = (x, y, bw, bh, label, on, cls = '') => rect(x, y, bw, bh, on ? 'mc-cell-on' : 'mc-cell') + text(x + bw / 2, y + bh / 2, label, { width: bw - 8, cls: `${cls}${on ? ' mc-on' : ''}`, font: 13 });
  let s = '';
  let boxes = box(40, 4, 220, 40, L(m.root), true, 'mc-b mc-s');
  m.branches.forEach((b, i) => {
    const x = 2 + i * (w + gap);
    const cx = x + w / 2;
    const hot = m.path && m.path[0] === i;
    s += `<path class="${hot ? 'mc-link-on' : 'mc-link'}" d="M150 44V60H${n(cx)}V76"/>`;
    boxes += box(x, 76, w, 54, L(b.label), hot, 'mc-b mc-s');
    b.leaves.forEach((f, j) => {
      const y = 148 + j * 62;
      const on = hot && m.path[1] === j;
      s += `<path class="mc-link" d="M${n(x + 4)} 124V${y + 27}H${n(x + 14)}"/>`;
      if (on) s += `<path class="mc-link-on" d="M${n(x + 4)} 124V${y + 27}H${n(x + 14)}"/>`;
      boxes += box(x + 12, y, w - 12, 54, L(f), on, 'mc-s');
    });
  });
  return [s + boxes, 268];
}

// Our own drawing: stones across the water. Three steps from your side to the other side.
function stones(m, L) {
  const P = [[84, 178], [150, 132], [216, 86]];
  const wave = (y, x, w) => `<path class="mc-wave" d="M${x} ${y}q${w / 8} -5 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0"/>`;
  let s = '<rect class="mc-zone" x="2" y="30" width="296" height="206" rx="8"/>';
  s += wave(60, 60, 72) + wave(96, 24, 60) + wave(126, 236, 56) + wave(182, 196, 72) + wave(212, 118, 72) + wave(136, 40, 48);
  s += '<path class="mc-bank" d="M2 200q44 -8 52 20q4 14 0 16H10q-8 0 -8 -8z"/><path class="mc-bank" d="M298 66q-44 8 -52 -16q-4 -14 0 -20H290q8 0 8 8z"/>';
  const hops = [[34, 204], ...P, [268, 52]];
  for (let i = 0; i < hops.length - 1; i++) {
    const [a, b] = [hops[i], hops[i + 1]];
    const r = i === 0 || i === 3 ? 0.62 : 0.5;
    const from = [a[0] + (b[0] - a[0]) * (i ? 0.1 : 0.05), a[1] - (i ? 19 : 6)];
    const to = [b[0] - (b[0] - a[0]) * 0.14, b[1] - (i === 3 ? 0 : 21)];
    const c = [(from[0] + to[0]) / 2 - 6, Math.min(from[1], to[1]) - 26 * r];
    s += `<path class="mc-hop" d="M${from.map(n).join(' ')}Q${c.map(n).join(' ')} ${to.map(n).join(' ')}"/>` + head(to[0], to[1], to[0] - c[0], to[1] - c[1], 'mc-head-on');
  }
  P.forEach((p, i) => { s += `<ellipse class="mc-stone" cx="${p[0]}" cy="${p[1]}" rx="36" ry="19"/>` + text(p[0], p[1], L(m.steps[i]), { width: 70, cls: 'mc-b mc-on' }); });
  s += text(4, 256, L(m.from), { width: 140, anchor: 'start', cls: 'mc-m', from: 'top' }) + text(296, 20, L(m.to), { width: 160, anchor: 'end', cls: 'mc-m', from: 'top' });
  return [s, 264];
}

const SHAPES = { triangle, loop, quad, curve, tree, stones };
export const SHAPE_NAMES = Object.keys(SHAPES);

export function modelSvg(model, lang) {
  const L = (l) => l[lang] || l.en;
  const [body, height] = SHAPES[model.shape](model.draw, L);
  return `<svg class="mc-svg" viewBox="0 0 ${W} ${height}" role="img" aria-label="${esc(L(model.alt))}" focusable="false">${body}</svg>`;
}
