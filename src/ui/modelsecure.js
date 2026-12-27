// The drawings of eng.cyber: the three properties of security, zones and their conduits, the incident cycle, the three
// roles of IEC 62443 and the three reports with their deadlines. Same pencil and rules as modelshapes.js: data in, plain
// nodes out, colours through the mc- classes. Data that would draw something false is refused.
import { need, r1, el, path, line, rect, arrow, text, wrap } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const full = (...list) => list.every((l) => l && l.nl && l.en);
const dot = (cx, cy) => el('circle', { class: 'mc-dot-on', cx: r1(cx), cy: r1(cy), r: 6 });

// A triangle with the same box at every corner: none is filled as the right one, the order is only the place.
export function triad(m, L) {
  need([m.top, m.left, m.right].every((c) => c && full(c.name, c.ask)), 'three corners, each with a name and a question');
  // the sides run from box to box, never through one
  const out = [line(116, 82, 80, 206, 'mc-link'), line(184, 82, 220, 206, 'mc-link'), line(138, 241, 162, 241, 'mc-link')];
  const box = (cx, y, c) => out.push(rect(cx - 68, y, 136, 66, 'mc-node', 8), ...text(cx, y + 22, L(c.name), { width: 132, cls: 'mc-b' }), ...small(cx, y + 46, L(c.ask), { width: 130, cls: 'mc-m' }));
  box(150, 14, m.top);
  box(70, 208, m.left);
  box(230, 208, m.right);
  return [out, 286];
}

// Zones as boxes, a conduit as a pipe with a guard on it. Every zone is joined to the rest by a conduit.
export function conduits(m, L) {
  need(full(m.office, m.dmz, m.plant, m.cell, m.safety, m.conduit), 'office, dmz, plant, cell and safety zone, and the word conduit');
  const out = [];
  const box = (x, y, w, label) => out.push(rect(x, y, w, 44, 'mc-node', 8), ...text(x + w / 2, y + 22, L(label), { width: w - 8, cls: 'mc-b' }));
  const pipe = (x1, y1, x2, y2) => {
    const down = x1 === x2;
    for (const s of [-4, 4]) out.push(line(x1 + (down ? s : 0), y1 + (down ? 0 : s), x2 + (down ? s : 0), y2 + (down ? 0 : s), 'mc-line'));
    const [cx, cy] = [(x1 + x2) / 2, (y1 + y2) / 2];
    out.push(rect(cx - (down ? 11 : 5), cy - (down ? 5 : 11), down ? 22 : 10, down ? 10 : 22, 'mc-ext-solid', 3));
  };
  box(62, 2, 176, m.office);
  pipe(150, 46, 150, 88);
  box(62, 88, 176, m.dmz);
  pipe(150, 132, 150, 174);
  box(62, 174, 176, m.plant);
  pipe(70, 218, 70, 272);
  box(2, 272, 120, m.cell);
  pipe(122, 294, 150, 294);
  box(150, 272, 148, m.safety);
  out.push(...text(168, 67, L(m.conduit), { width: 100, anchor: 'start', cls: 'mc-m' }));
  return [out, 318];
}

// Four phases, clockwise from the top left, and one arrow from the last back to the first.
export function cycleback(m, L) {
  need(m.phases.length === 4, 'four phases');
  const at = [[2, 30], [168, 30], [168, 210], [2, 210]];
  const out = [];
  at.forEach(([x, y], i) => {
    out.push(rect(x, y, 130, 84, 'mc-node', 8), ...text(x + 14, y + 14, String(i + 1), { cls: 'mc-m' }), ...text(x + 65, y + 48, L(m.phases[i]), { width: 120, cls: 'mc-b' }));
  });
  const go = (d, x, y, dx, dy) => out.push(path(d, 'mc-arc'), arrow(x, y, dx, dy));
  go('M134 72H158', 166, 72, 1, 0);
  go('M233 116V200', 233, 208, 0, 1);
  go('M166 252H142', 134, 252, -1, 0);
  go('M67 208V124', 67, 116, 0, -1);
  out.push(...text(80, 162, L(m.back), { width: 130, anchor: 'start', cls: 'mc-m' }));
  return [out, 298];
}

// One installation in the middle, three roles around it, each with what it brings.
export function threeroles(m, L) {
  need(m.roles.length === 3 && m.roles.every((r) => full(r.name, r.does)), 'three roles, each with a name and what it does');
  const out = [];
  const box = (x, y, r, w = 144) => {
    out.push(rect(x, y, w, 64, 'mc-node', 8));
    const name = wrap(L(r.name), w - 6).length;
    out.push(...text(x + w / 2, y + 8 + name * 9, L(r.name), { width: w - 6, cls: 'mc-b' }), ...small(x + w / 2, y + 46, L(r.does), { width: w - 10, cls: 'mc-m' }));
  };
  box(64, 2, m.roles[0], 172);
  box(2, 256, m.roles[1]);
  box(154, 256, m.roles[2]);
  out.push(line(150, 66, 150, 134, 'mc-link'), line(74, 256, 122, 204, 'mc-link'), line(226, 256, 178, 204, 'mc-link'));
  out.push(el('circle', { class: 'mc-node-on', cx: 150, cy: 178, r: 46 }), ...text(150, 178, L(m.machine), { width: 90, cls: 'mc-b mc-on' }));
  return [out, 322];
}

// Time runs down. The two first deadlines on one scale of hours from the moment you know; then a break, and the last one.
export function reportline(m, L) {
  need(m.early > 0 && m.notify > m.early, 'the notification comes after the early warning');
  const [x, y0, span] = [22, 26, 180];
  const Y = (h) => y0 + (span * h) / m.notify;
  const out = [line(x, y0, x, Y(m.notify) + 12, 'mc-line'), line(x, Y(m.notify) + 14, x, 276, 'mc-dash'), line(x, 276, x, 300, 'mc-line')];
  const mark = (y, when, what) => out.push(dot(x, y), ...text(44, y - 9, when, { width: 250, anchor: 'start', cls: 'mc-b' }), ...text(44, y + 10, what, { width: 250, anchor: 'start' }));
  out.push(dot(x, y0), ...text(44, y0, L(m.aware), { width: 250, anchor: 'start', cls: 'mc-b' }));
  mark(Y(m.early), `${m.early} ${L(m.hours)}`, L(m.earlyName));
  mark(Y(m.notify), `${m.notify} ${L(m.hours)}`, L(m.notifyName));
  mark(292, L(m.finalWhen), L(m.finalName));
  return [out, 318];
}
