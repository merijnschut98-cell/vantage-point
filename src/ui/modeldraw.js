// The pencil for the model cards: lines, boxes, arrows and wrapped text as a plain tree, for modelshapes.js, modelscenes.js and modelcharts.js.
export const W = 300;
export const MAX_HEIGHT = 370;
export const NS = 'http://www.w3.org/2000/svg';
// Data that would draw something false is refused; the card checker shows the message.
export const need = (ok, message) => { if (!ok) throw new Error(message); };
export const r1 = (x) => Math.round(x * 10) / 10;

export const el = (tag, attrs, kids = []) => ({ tag, attrs, kids });
export const path = (d, cls) => el('path', { class: cls, d });
export const line = (x1, y1, x2, y2, cls = 'mc-line') => el('line', { class: cls, x1: r1(x1), y1: r1(y1), x2: r1(x2), y2: r1(y2) });
export const poly = (pts, cls) => el('polygon', { class: cls, points: pts.map((p) => p.map(r1).join(',')).join(' ') });
export const rect = (x, y, w, h, cls, rx = 6) => el('rect', { class: cls, x: r1(x), y: r1(y), width: r1(w), height: r1(h), rx });
export const arrow = (x, y, dx, dy, cls = 'mc-head', size = 9) => {
  const l = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / l, dy / l];
  const b = size * 0.55;
  return poly([[x, y], [x - ux * size - uy * b, y - uy * size + ux * b], [x - ux * size + uy * b, y - uy * size - ux * b]], cls);
};

// Greedy wrap on an estimated width: 0.54 em per character, a little wide on purpose.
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
// Text wrapped to a width, around a middle point (or, with from: 'top', down from a first line).
export function text(x, y, label, { width = 90, anchor = 'middle', cls = '', font = 14, from = 'mid' } = {}) {
  const ls = wrap(label, width, font);
  const lh = font + 3;
  const y0 = from === 'mid' ? y - ((ls.length - 1) * lh) / 2 : y;
  return ls.map((l, i) => ({ tag: 'text', attrs: { class: `mc-t ${cls}`.trim(), x: r1(x), y: r1(y0 + i * lh), 'text-anchor': anchor, 'dominant-baseline': from === 'mid' ? 'central' : 'auto' }, text: l }));
}

export const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
// A person without a face: a head and shoulders.
export const person = (x, y, cls = 'mc-head-m') => [dot(x, y - 8, 5, cls), path(`M${x - 9} ${y + 10}q0 -13 9 -13t9 13Z`, cls)];
// A tick as a filled shape, light on a filled seat or block.
export const tick = (x, y) => path(`M${x - 9} ${y}l3 -3l4 4l9 -10l3 3l-12 13Z`, 'mc-head-bone');
export const down = (x, y1, y2, cls = 'mc-arc', head = 'mc-head') => [line(x, y1, x, y2 - 7, cls), arrow(x, y2, 0, 1, head, 10)];
