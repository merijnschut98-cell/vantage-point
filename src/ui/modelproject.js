// The drawings of pm.consult and pm.stuck: a fraction, a seesaw, shares of a say, three ways of helping, a pyramid with
// what stays, four gates, the Cynefin areas, a tug of war and three sources. Same pencil and rules as modelshapes.js:
// data in, plain nodes out, colours through the mc- classes, and data that would draw something false is refused.
import { need, el, path, line, rect, arrow, text, wrap } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const disc = (cx, cy, r, cls) => el('circle', { class: cls, cx, cy, r });
const oval = (cx, cy, rx, ry, cls) => el('ellipse', { class: cls, cx, cy, rx, ry });
// a head and shoulders, standing on y + 34
const person = (x, y, cls = 'mc-stone', k = 1) => [disc(x, y + 8 * k, 8 * k, cls), path(`M${x - 13 * k} ${y + 34 * k}a${13 * k} ${15 * k} 0 0 1 ${26 * k} 0z`, cls)];

// Trust: what you bring, added up, over what you are after. result, top (3), bottom, note.
export function trustsum(m, L) {
  need(m.top.length === 3, 'three parts above the line');
  const out = [rect(80, 2, 140, 32, 'mc-gap'), ...text(150, 18, `${L(m.result)} =`, { width: 200, cls: 'mc-big' })];
  m.top.forEach((t, i) => {
    const y = 44 + i * 56;
    if (i) out.push(...text(150, y - 8, '+', { cls: 'mc-big' }));
    out.push(rect(40, y, 220, 40, 'mc-cell'), ...text(150, y + 20, L(t), { width: 210, cls: 'mc-b' }));
  });
  out.push(line(14, 214, 286, 214, 'mc-spine'));
  out.push(rect(62, 228, 176, 44, 'mc-ext-solid'), ...text(150, 250, L(m.bottom), { width: 166, cls: 'mc-b' }));
  out.push(line(262, 232, 262, 262, 'mc-arc'), arrow(262, 272, 0, 1));
  out.push(...text(150, 296, L(m.note), { width: 280, cls: 'mc-m' }));
  return [out, 296 + (wrap(L(m.note), 280).length - 1) * 9 + 14];
}

// Two seesaws under each other: who sits low carries the load. left, right, load, tilts: [{ name, down: 0 | 1 }], third (the form that does not sit on either), note.
export function seesaw(m, L) {
  need(m.tilts.length === 2 && m.tilts.every((t) => t.down === 0 || t.down === 1), 'two tilts, each with down: 0 or 1');
  const out = [];
  m.tilts.forEach((t, i) => {
    const top = i * 138;
    const mid = top + 76;
    const [yl, yr] = t.down === 0 ? [mid + 16, mid - 16] : [mid - 16, mid + 16];
    out.push(...text(150, top + 12, L(t.name), { width: 280, cls: 'mc-b' }));
    out.push(path(`M150 ${mid + 4}L134 ${mid + 32}H166Z`, 'mc-frame'), line(30, yl, 270, yr, 'mc-spine'));
    const x = t.down === 0 ? 34 : 194;
    const low = mid + 6;
    out.push(rect(x, low - 27, 72, 26, 'mc-node-on', 4), ...text(x + 36, low - 14, L(m.load), { width: 70, cls: 'mc-b mc-on' }));
    out.push(...text(34, yl + 20, L(m.left), { width: 90, cls: 'mc-m' }), ...text(266, yr + 20, L(m.right), { width: 90, cls: 'mc-m' }));
  });
  const y = 2 * 138 + 14;
  const lines = text(150, y + 20, L(m.note), { width: 290, cls: 'mc-m', from: 'top' });
  out.push(line(2, y - 18, 298, y - 18, 'mc-thin'), ...text(150, y, L(m.third), { width: 290, cls: 'mc-b' }), ...lines);
  return [out, y + 20 + (lines.length - 1) * 17 + 8];
}

// Who has the say: a bar per role, your part filled from the right. ask, client, you, roles (3): { name, part, note }.
export function shares(m, L) {
  need(m.roles.length === 3, 'three roles');
  need(m.roles.every((r) => r.part >= 0 && r.part <= 100), 'part: 0 to 100');
  const out = [...text(150, 14, L(m.ask), { width: 296, cls: 'mc-b' })];
  out.push(...text(2, 42, `← ${L(m.client)}`, { width: 130, anchor: 'start', cls: 'mc-m' }), ...text(298, 42, `${L(m.you)} →`, { width: 130, anchor: 'end', cls: 'mc-m' }));
  m.roles.forEach((r, i) => {
    const y = 58 + i * 90;
    const w = (296 * r.part) / 100;
    out.push(...text(150, y + 8, L(r.name), { width: 290, cls: 'mc-b' }));
    out.push(rect(2, y + 22, 296, 24, 'mc-cell', 4), rect(298 - w, y + 22, w, 24, 'mc-node-on', 4));
    out.push(...small(150, y + 60, L(r.note), { width: 290, cls: 'mc-m' }));
  });
  return [out, 58 + 3 * 90 - 16];
}

const ICONS = {
  shop: (x, y, on) => [rect(x - 13, y - 6, 26, 24, on, 3), path(`M${x - 7} ${y - 4}v-5a7 7 0 0 1 14 0v5`, 'mc-frame')],
  doctor: (x, y) => [path(`M${x - 12} ${y - 14}v10a9 9 0 0 0 18 0v-10M${x - 3} ${y + 5}v3a9 9 0 0 0 18 0v-4`, 'mc-arc'), disc(x + 15, y - 1, 5, 'mc-head')],
  walk: (x, y) => [...person(x - 9, y - 16, 'mc-head-bone', 0.85), ...person(x + 13, y - 10, 'mc-head-bone', 0.7)],
};
// Three ways of helping, the one to start with marked. roles: [{ icon, name, does }], start: the words above the third.
export function helpers(m, L) {
  need(m.roles.length === 3, 'three roles');
  const out = [];
  m.roles.forEach((r, i) => {
    need(ICONS[r.icon], `no icon ${r.icon}`);
    const on = i === 2;
    const y = 2 + i * 90 + (on ? 26 : 0);
    out.push(rect(2, y, 296, 84, on ? 'mc-cell-on' : 'mc-cell'), ...ICONS[r.icon](34, y + 40, 'mc-head'));
    out.push(...text(68, y + 22, L(r.name), { width: 224, anchor: 'start', cls: on ? 'mc-b mc-on' : 'mc-b' }));
    out.push(...small(68, y + 50, L(r.does), { width: 224, anchor: 'start', cls: on ? 'mc-on' : '' }));
  });
  out.push(line(20, 180, 20, 196, 'mc-arc'), arrow(20, 206, 0, 1), ...text(36, 194, L(m.start), { width: 250, anchor: 'start', cls: 'mc-b' }));
  return [out, 2 + 3 * 90 + 26 - 4];
}

// One on top, more below, and under them one day rate split into what you pay and what you keep. rate and pay are numbers;
// day, paid and kept are the words, which have to say those numbers.
export function leverage(m, L) {
  need(m.pay > 0 && m.pay < m.rate, 'pay is below the rate');
  const says = (l, n) => ['nl', 'en'].every((k) => String(l[k]).replace(/(\d)[.,](\d{3})/g, '$1$2').includes(String(n)));
  need(says(m.day, m.rate), `day does not say ${m.rate}`);
  need(says(m.paid, m.pay), `paid does not say ${m.pay}`);
  need(says(m.kept, m.rate - m.pay), `kept does not say ${m.rate - m.pay}`);
  const out = [...person(150, 4), ...text(172, 24, L(m.top), { width: 120, anchor: 'start', cls: 'mc-b' })];
  for (let i = 0; i < 5; i++) {
    const x = 38 + i * 56;
    out.unshift(path(`M150 40V58H${x}V76`, 'mc-link'));
    out.push(...person(x, 78, 'mc-node', 1));
  }
  out.push(...text(150, 132, L(m.base), { width: 280, cls: 'mc-b' }));
  out.push(line(2, 156, 298, 156, 'mc-thin'), ...text(150, 180, L(m.day), { width: 280, cls: 'mc-b' }));
  const w = (296 * m.pay) / m.rate;
  out.push(rect(2, 196, w, 44, 'mc-cell', 0), rect(2 + w, 196, 296 - w, 44, 'mc-node-on', 0));
  out.push(...text(2 + w / 2, 218, L(m.paid), { width: w, cls: 'mc-b' }));
  out.push(line(2 + w + (296 - w) / 2, 242, 2 + w + (296 - w) / 2, 252, 'mc-axis'), ...text(298, 268, L(m.kept), { width: 200, anchor: 'end', cls: 'mc-b' }));
  return [out, 282];
}

// Four gates across one road, asked in order: the ones before the first "no" stand open. gates: [{ name, ask }], shut, mark.
export function gates(m, L) {
  need(m.gates.length === 4, 'four gates');
  need(Number.isInteger(m.shut) && m.shut >= 0 && m.shut < 4, 'shut: 0 to 3');
  const out = [rect(22, 2, 52, 348, 'mc-zone', 0), line(48, 8, 48, 346, 'mc-dash')];
  m.gates.forEach((g, i) => {
    const y = 30 + i * 84;
    out.push(rect(14, y - 14, 8, 28, 'mc-head', 2), rect(74, y - 14, 8, 28, 'mc-head', 2));
    if (i < m.shut) out.push(line(22, y - 8, 42, y - 28, 'mc-arc'));
    else if (i === m.shut) out.push(rect(20, y - 7, 56, 14, 'mc-node-on', 3));
    else out.push(rect(22, y - 5, 52, 10, 'mc-lost', 2));
    out.push(...text(94, y - 14, L(g.name), { width: 204, anchor: 'start', cls: 'mc-b' }));
    out.push(...small(94, y + 10, L(g.ask), { width: 204, anchor: 'start', from: 'top', cls: 'mc-m' }));
    if (i === m.shut) out.push(...small(94, y + 34, L(m.mark), { width: 204, anchor: 'start', cls: 'mc-b' }));
  });
  return [out, 352];
}

// The four Cynefin areas with the unknown in the middle: ordered on the right, unordered on the left.
// complex, complicated, chaotic, clear: { name, act }; middle.
export function cynefin(m, L) {
  const out = [rect(2, 2, 296, 328, 'mc-cell', 14)];
  out.push(path('M2 172C40 160 80 182 122 168M178 164C220 154 256 180 298 164M150 2C138 40 166 80 152 138M148 198C140 240 164 276 148 330', 'mc-line'));
  const put = (d, x, y) => out.push(...text(x, y, L(d.name), { width: 130, cls: 'mc-b' }), ...small(x, y + 20, L(d.act), { width: 124, from: 'top', cls: 'mc-m' }));
  put(m.complex, 74, 46);
  put(m.complicated, 224, 46);
  put(m.chaotic, 74, 242);
  put(m.clear, 224, 242);
  out.push(oval(150, 168, 48, 30, 'mc-node-on'), ...text(150, 168, L(m.middle), { width: 90, cls: 'mc-b mc-on' }));
  return [out, 332];
}

// Two teams on one rope, each pulling to its own number. sides (2): { team, goal }; knot, suffer.
export function tug(m, L) {
  need(m.sides.length === 2, 'two sides');
  const out = [];
  m.sides.forEach((s, i) => {
    const x = i ? 228 : 72;
    out.push(...text(x, 14, L(s.team), { width: 140, cls: 'mc-b' }), ...small(x, 36, L(s.goal), { width: 132, from: 'top', cls: 'mc-m' }));
    out.push(line(i ? 190 : 110, 82, i ? 270 : 30, 82, 'mc-arc'), arrow(i ? 282 : 18, 82, i ? 1 : -1, 0, 'mc-head', 12));
    // a puller leaning back, both hands on the rope
    const k = i ? 1 : -1;
    const hip = 150 + k * 100;
    out.push(line(hip - k * 14, 178, hip + k * 4, 148, 'mc-run'), line(hip + k * 16, 178, hip + k * 4, 148, 'mc-run'));
    out.push(line(hip + k * 4, 148, hip + k * 24, 114, 'mc-run'), line(hip + k * 17, 126, hip - k * 14, 142, 'mc-run'));
    out.push(disc(hip + k * 30, 104, 11, 'mc-stone'));
  });
  out.push(line(36, 142, 264, 142, 'mc-ladder'), line(20, 180, 280, 180, 'mc-axis'));
  out.push(disc(150, 142, 11, 'mc-head-on'), line(150, 153, 150, 176, 'mc-dash'));
  out.push(...text(150, 210, L(m.suffer), { width: 280, cls: 'mc-b' }), ...small(150, 232, L(m.knot), { width: 280, cls: 'mc-m' }));
  return [out, 246];
}

// Three sources in a triangle, each compared with the other two; the middle is where they differ. sources (3), middle, note.
export function triple(m, L) {
  need(m.sources.length === 3, 'three sources');
  const at = [[150, 62], [62, 232], [238, 232]];
  const out = [line(116, 98, 78, 168, 'mc-dash'), line(184, 98, 222, 168, 'mc-dash'), line(122, 232, 178, 232, 'mc-dash')];
  const icon = [
    (x, y) => [rect(x - 11, y - 14, 22, 28, 'mc-gap', 2), rect(x - 11, y - 14, 22, 28, 'mc-frame', 2), ...[-6, 0, 6].map((d) => line(x - 6, y + d, x + 6, y + d, 'mc-rule'))],
    (x, y) => [path(`M${x - 18} ${y}q18 -22 36 0q-18 22 -36 0z`, 'mc-frame'), disc(x, y, 6, 'mc-head')],
    (x, y) => [path(`M${x - 17} ${y - 13}h34v22h-20l-9 9v-9h-5z`, 'mc-frame'), ...[-8, 0, 8].map((d) => disc(x + d, y - 2, 2, 'mc-head'))],
  ];
  at.forEach(([x, y], i) => {
    out.push(...icon[i](x, y - 40), rect(x - 58, y - 22, 116, 46, 'mc-cell'), ...text(x, y + 1, L(m.sources[i]), { width: 108, cls: 'mc-b' }));
  });
  out.push(disc(150, 166, 40, 'mc-node-on'), ...text(150, 166, L(m.middle), { width: 76, cls: 'mc-b mc-on' }));
  out.push(...text(150, 286, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 286 + (wrap(L(m.note), 290).length - 1) * 9 + 14];
}
