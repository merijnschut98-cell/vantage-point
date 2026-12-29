// The model cards of the speaking modules: a talk as bubbles, a choice, a sandwich, a story with a turn and more.
// Same pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, r1, el, path, line, poly, rect, arrow, wrap, text } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const height = (label, width) => wrap(label, width).length * 17;

// A conversation from top to bottom: what the other one says on the left, what you say on the right.
// says: { me, text, tag }: tag is a small line above the bubble.
export function bubbles(m, L) {
  need(m.says.length >= 2 && m.says.length <= 6, 'says: two to six');
  const out = [];
  let y = 2;
  for (const s of m.says) {
    if (s.tag) { out.push(...text(s.me ? 296 : 4, y + 12, L(s.tag), { width: 280, anchor: s.me ? 'end' : 'start', cls: 'mc-m' })); y += 24; }
    const h = height(L(s.text), 228) + 22;
    const x = s.me ? 46 : 2;
    const tip = s.me ? [[x + 236, y + h - 2], [x + 252, y + h + 8], [x + 222, y + h - 2]] : [[x + 16, y + h - 2], [x, y + h + 8], [x + 30, y + h - 2]];
    out.push(rect(x, y, 252, h, s.me ? 'mc-cell-on' : 'mc-cell', 14), poly(tip, s.me ? 'mc-cell-on' : 'mc-cell'));
    out.push(...text(x + 126, y + h / 2, L(s.text), { width: 228, cls: s.me ? 'mc-b mc-on' : '' }));
    y += h + 14;
  }
  return [out, y - 4];
}

// One question and where each answer leads: ways { when, then }, two to four.
export function branch(m, L) {
  need(m.ways.length >= 2 && m.ways.length <= 4, 'ways: two to four');
  const top = height(L(m.ask), 270) + 22;
  const out = [rect(2, 2, 296, top, 'mc-cell-on'), ...text(150, 2 + top / 2, L(m.ask), { width: 270, cls: 'mc-b mc-on' })];
  let y = top + 14;
  let last = 0;
  for (const w of m.ways) {
    const a = height(L(w.when), 254);
    const b = height(L(w.then), 242) + 14;
    out.push(...text(36, y + 13, L(w.when), { width: 254, anchor: 'start', cls: 'mc-m', from: 'top' }));
    out.push(rect(36, y + a + 4, 262, b, 'mc-cell'), ...text(48, y + a + 4 + b / 2, L(w.then), { width: 242, anchor: 'start', cls: 'mc-b' }));
    last = y + a + 4 + b / 2;
    out.push(line(14, last, 30, last, 'mc-arc'), arrow(36, last, 1, 0));
    y += a + b + 14;
  }
  out.unshift(line(14, top + 2, 14, last, 'mc-arc'));
  return [out, y - 8];
}

// A sandwich: the same kind of thing on top and at the bottom, the filling between. top, bottom: { name, note }.
export function sandwich(m, L) {
  need(m.fill.length >= 1 && m.fill.length <= 3, 'fill: one to three');
  const out = [];
  const bread = (b, y, d) => {
    out.push(path(d, 'mc-cell-on'), ...text(150, y + 24, L(b.name), { width: 270, cls: 'mc-b mc-on' }), ...(b.note ? text(150, y + 45, L(b.note), { width: 270, cls: 'mc-s mc-on', font: 13 }) : []));
  };
  bread(m.top, 2, 'M2 66V30Q2 2 60 2H240Q298 2 298 30V66Q298 70 290 70H10Q2 70 2 66Z');
  let y = 78;
  for (const f of m.fill) {
    out.push(rect(14, y, 272, 48, 'mc-cell', 10), ...text(150, y + 24, L(f), { width: 254, cls: 'mc-b' }));
    y += 56;
  }
  bread(m.bottom, y, `M2 ${y + 4}Q2 ${y} 10 ${y}H290Q298 ${y} 298 ${y + 4}V${y + 46}Q298 ${y + 66} 270 ${y + 66}H30Q2 ${y + 66} 2 ${y + 46}Z`);
  return [out, y + 68];
}

// Tapping a song on the table: in one head the tune, in the other only the taps.
export function heard(m, L) {
  const out = [];
  const head = (x, y) => [dot(x, y, 30, 'mc-bank'), path(`M${x - 38} ${y + 86}a38 46 0 0 1 76 0z`, 'mc-bank')];
  out.push(...head(66, 122), ...head(234, 122));
  for (const [x, y] of [[24, 56], [62, 34], [104, 56]]) out.push(dot(x, y, 7, 'mc-head'), path(`M${x + 6} ${y}V${y - 28}q10 4 12 14`, 'mc-ladder'));
  for (const x of [196, 216, 236, 256, 276]) out.push(dot(x - 4, 62, 4, 'mc-head-m'));
  out.push(rect(2, 208, 296, 10, 'mc-cell-on', 3));
  for (const x of [118, 138, 158, 178]) out.push(line(x, 196, x, 204, 'mc-arc'));
  out.push(...text(66, 244, L(m.you), { width: 130, cls: 'mc-b' }), ...text(234, 244, L(m.them), { width: 130, cls: 'mc-b' }));
  out.push(...text(66, 270, L(m.tune), { width: 136, cls: 'mc-m', from: 'top' }), ...text(234, 270, L(m.taps), { width: 136, cls: 'mc-m', from: 'top' }));
  return [out, 310];
}

// A story as a road that turns: the start, the bend and the point where it ends.
export function turnline(m, L) {
  const out = [path('M28 280H150Q196 280 196 234V60', 'mc-arc'), arrow(196, 44, 0, -1, 'mc-head', 20)];
  out.push(dot(28, 280, 12, 'mc-node-on'), dot(182, 266, 16, 'mc-node-on'), ...text(182, 266, '!', { cls: 'mc-big mc-on' }), dot(196, 24, 12, 'mc-dot-on'));
  out.push(...text(4, 308, L(m.start), { width: 280, anchor: 'start', cls: 'mc-b', from: 'top' }));
  out.push(...text(176, 190, L(m.turn), { width: 164, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(170, 70, L(m.point), { width: 160, anchor: 'end', cls: 'mc-b' }));
  return [out, 342];
}

// What stays and what goes, or what is fixed and what is open: two boxes with a head and a list each.
export function keepdrop(m, L) {
  const out = [];
  let y = 2;
  [m.keep, m.drop].forEach((g, i) => {
    need(g.items.length >= 1 && g.items.length <= 4, 'items: one to four');
    const heads = height(L(g.head), 270);
    const rows = g.items.map((t) => Math.max(34, height(L(t), 250) + 14));
    const h = heads + 20 + rows.reduce((n, r) => n + r + 6, 0);
    out.push(rect(2, y, 296, h, i ? 'mc-lost' : 'mc-zone', 10), ...text(150, y + 10 + heads / 2, L(g.head), { width: 270, cls: 'mc-b' }));
    let at = y + heads + 16;
    g.items.forEach((t, k) => {
      out.push(rect(12, at, 276, rows[k], i ? 'mc-ext' : 'mc-cell-on'), ...text(150, at + rows[k] / 2, L(t), { width: 250, cls: i ? '' : 'mc-b mc-on' }));
      at += rows[k] + 6;
    });
    y += h + 12;
  });
  return [out, y - 10];
}

// The lamp that was on you, turned towards them.
export function spotlight(m, L) {
  const person = (x, y, cls) => [dot(x, y, 15, cls), path(`M${x - 20} ${y + 44}a20 24 0 0 1 40 0z`, cls)];
  // a shade on a stem with the beam under it, so that it never reads as one more head
  const lamp = (x, y, tx, ty) => [poly([[x, y], [tx - 36, ty], [tx + 36, ty]], 'mc-wait'), line(x, y - 20, x, y - 10, 'mc-arc'), path(`M${x - 18} ${y + 4}Q${x - 16} ${y - 12} ${x} ${y - 12}Q${x + 16} ${y - 12} ${x + 18} ${y + 4}Z`, 'mc-node-on')];
  const out = [...lamp(52, 22, 52, 132), ...person(52, 88, 'mc-head'), ...person(236, 88, 'mc-bank')];
  out.push(...text(150, 158, L(m.before), { width: 280, cls: 'mc-m' }), arrow(150, 196, 0, 1, 'mc-head', 16), line(150, 172, 150, 182, 'mc-arc'));
  out.push(...lamp(52, 218, 236, 328), ...person(52, 284, 'mc-bank'), ...person(236, 284, 'mc-head'));
  out.push(...text(150, 350, L(m.after), { width: 280, cls: 'mc-b' }));
  return [out, 366];
}

// A folded note with numbered lines.
export function note(m, L) {
  need(m.lines.length === 3, 'lines: exactly three');
  const out = [path('M8 2H262L292 32V252H8Z', 'mc-cell'), path('M262 2V32H292', 'mc-frame'), ...text(24, 28, L(m.head), { width: 220, anchor: 'start', cls: 'mc-m' })];
  m.lines.forEach((t, i) => {
    const y = 84 + i * 62;
    out.push(dot(34, y, 13, 'mc-node-on'), ...text(34, y, String(i + 1), { cls: 'mc-b mc-on' }), ...text(58, y, L(t), { width: 222, anchor: 'start', cls: 'mc-b' }), line(24, y + 30, 276, y + 30, 'mc-rule'));
  });
  return [out, 256];
}

// Two pegs on a rail, each with the words that hang on it.
export function pegs(m, L) {
  need(m.pegs.length === 2, 'pegs: exactly two');
  const out = [rect(2, 4, 296, 14, 'mc-cell-on', 4)];
  let max = 0;
  m.pegs.forEach((p, i) => {
    const cx = 75 + i * 150;
    out.push(path(`M${cx} 18V44q0 14 14 10`, 'mc-ladder'), ...text(cx, 82, L(p.name), { width: 140, cls: 'mc-b' }));
    let y = 112;
    for (const t of p.items) {
      const h = Math.max(40, height(L(t), 126) + 14);
      out.push(line(cx, y - 8, cx, y, 'mc-thin'), rect(cx - 71, y, 142, h, 'mc-cell'), ...text(cx, y + h / 2, L(t), { width: 126 }));
      y += h + 8;
    }
    max = Math.max(max, y);
  });
  return [out, max - 6];
}

// A claim as a roof on two pillars: the reason and the evidence. weak (0 or 1) draws that pillar as the shaky one.
export function pillars(m, L) {
  const out = [poly([[150, 2], [298, 62], [298, 98], [2, 98], [2, 62]], 'mc-cell-on'), ...text(150, 70, L(m.roof), { width: 270, cls: 'mc-b mc-on' })];
  m.posts.forEach((p, i) => {
    const x = 20 + i * 150;
    const weak = m.weak === i;
    out.push(rect(x, 102, 110, 150, weak ? 'mc-ext' : 'mc-cell', 3), ...text(x + 55, 132, L(p.name), { width: 104, cls: 'mc-b' }), ...text(x + 55, 160, L(p.note), { width: 102, cls: 'mc-s', font: 13, from: 'top' }));
    if (weak) out.push(path(`M${x + 8} 226l18 -12l14 16l18 -14l14 12l20 -12`, 'mc-hop'));
  });
  out.push(rect(2, 256, 296, 12, 'mc-bank', 3), ...text(150, 290, L(m.ground), { width: 290, cls: m.weak === undefined ? 'mc-m' : 'mc-b' }));
  return [out, 310];
}
