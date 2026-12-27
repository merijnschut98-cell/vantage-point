// The drawings of eng.lines, eng.machining and eng.joining: the gate between mistake and defect, the risk graph of
// ISO 13849-1, escapes, the scan cycle, what to automate, the Taylor curve, the tool cost per part and the papers of a
// weld. Same pencil and rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes. What follows
// from numbers is worked out here, and data that would draw something false is refused.
import { need, r1, el, path, line, rect, arrow, text } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const full = (...list) => list.every((l) => l && l.nl && l.en);
const dot = (cx, cy, cls = 'mc-dot-on', r = 5) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const pathOf = (pts) => `M${pts.map((p) => p.map(r1).join(' ')).join('L')}`;
// one round dot a point: the class has round ends, so a stroke without length is a dot
const dotted = (pts) => pts.map((p) => `M${p.map(r1).join(' ')}h0`).join('');
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
// comma in Dutch, point in English; thousands the other way round
const dec = (s, L) => s.replace('.', L({ nl: ',', en: '.' }));
const thousands = (n, L) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, L({ nl: '.', en: ',' }));

// Twice the same hand: once the wrong part goes on and becomes a faulty product, once a gate stops it.
export function gatecatch(m, L) {
  need(full(m.without, m.with, m.mistake, m.gate, m.defect, m.none), 'both rows, the mistake, the gate and the two ends');
  const out = [];
  const box = (x, y, w, label, cls = 'mc-node') => out.push(rect(x, y, w, 56, cls, 8), ...text(x + w / 2, y + 28, L(label), { width: w - 8, cls: 'mc-b' }));
  out.push(...text(2, 16, L(m.without), { width: 296, anchor: 'start', cls: 'mc-m' }));
  box(2, 32, 112, m.mistake);
  out.push(line(116, 60, 178, 60, 'mc-arc'), arrow(186, 60, 1, 0));
  box(188, 32, 110, m.defect, 'mc-halt');
  out.push(line(2, 120, 298, 120, 'mc-thin'), ...text(2, 144, L(m.with), { width: 296, anchor: 'start', cls: 'mc-m' }));
  box(2, 160, 112, m.mistake);
  out.push(line(116, 188, 134, 188, 'mc-arc'), arrow(142, 188, 1, 0), line(148, 156, 148, 220, 'mc-stop'), ...text(148, 240, L(m.gate), { width: 90, cls: 'mc-b' }));
  box(188, 160, 110, m.none, 'mc-ext-solid');
  return [out, 252];
}

// The risk graph: severity, then how often, then whether one can get away. Each step up makes the required level one
// or two letters higher: severity counts twice.
export function riskgraph(m, L) {
  need([m.severity, m.often, m.escape].every((p) => p && p.length === 2), 'every question has two answers');
  need(m.heads.length === 4, 'four headings');
  const out = [];
  const x = [8, 74, 150, 232];
  [36, 110, 190, 278].forEach((cx, i) => out.push(...small(cx, 12, L(m.heads[i]), { width: 80, cls: 'mc-m' })));
  const top = 40;
  const pitch = 34;
  const leaf = (i) => top + i * pitch;
  const mid = (a, b) => (leaf(a) + leaf(b)) / 2;
  const branch = (x0, y0, x1, y1, label) => {
    out.push(path(`M${x0} ${r1(y0)}H${x0 + 8}V${r1(y1)}H${x1}`, 'mc-link'));
    out.push(...small((x0 + 8 + x1) / 2, y1 - 8, L(label), { width: x1 - x0 - 6 }));
  };
  for (let s = 0; s < 2; s++) {
    const ys = mid(s * 4, s * 4 + 3);
    branch(x[0], mid(0, 7), x[1], ys, m.severity[s]);
    for (let f = 0; f < 2; f++) {
      const yf = mid(s * 4 + f * 2, s * 4 + f * 2 + 1);
      branch(x[1], ys, x[2], yf, m.often[f]);
      for (let p = 0; p < 2; p++) {
        const i = s * 4 + f * 2 + p;
        branch(x[2], yf, x[3], leaf(i), m.escape[p]);
        out.push(rect(x[3] + 30, leaf(i) - 14, 32, 28, 'mc-node', 6), ...text(x[3] + 46, leaf(i), 'abcde'[s * 2 + f + p], { cls: 'mc-b' }));
        out.push(line(x[3], leaf(i), x[3] + 30, leaf(i), 'mc-link'));
      }
    }
  }
  return [out, leaf(7) + 20];
}

// Faulty parts above, one dot for every so many, a check in between; below it what the check misses.
export function escapes(m, L) {
  const through = (m.dots * (100 - m.caught)) / 100;
  need(m.caught > 0 && m.caught < 100 && Number.isInteger(through), 'what gets through must be whole dots');
  const missed = (m.made * (100 - m.caught)) / 100;
  const out = [...text(2, 16, `${L(m.madeName)}: ${thousands(m.made, L)} ppm`, { width: 296, anchor: 'start', cls: 'mc-b' })];
  for (let i = 0; i < m.dots; i++) out.push(dot(24 + (i % 10) * 28, 48 + Math.floor(i / 10) * 30, 'mc-halt', 10));
  out.push(line(2, 128, 298, 128, 'mc-dash'), ...text(150, 150, `${L(m.checkName)} ${m.caught}%`, { width: 290, cls: 'mc-b' }));
  out.push(line(150, 166, 150, 186, 'mc-arc'), arrow(150, 196, 0, 1, 'mc-head', 11));
  for (let i = 0; i < through; i++) out.push(dot(150 + (i - (through - 1) / 2) * 30, 218, 'mc-halt', 10));
  out.push(...text(150, 252, `${L(m.outName)}: ${thousands(missed, L)} ppm`, { width: 290, cls: 'mc-b' }));
  return [out, 268];
}

// Three boxes in a ring, one scan; in the middle how long one takes and how many there are in a second.
export function scancycle(m, L) {
  need(Number.isInteger(1000 / m.ms), 'the scan time must give a whole number of scans a second');
  const out = [];
  const box = (x, y, label) => out.push(rect(x, y, 134, 58, 'mc-node', 8), ...text(x + 67, y + 29, L(label), { width: 126, cls: 'mc-b' }));
  box(83, 4, m.read);
  box(164, 214, m.run);
  box(2, 214, m.write);
  out.push(path('M220 36Q272 100 250 204', 'mc-arc'), arrow(248, 212, -0.2, 1));
  out.push(path('M164 250H146', 'mc-arc'), arrow(138, 250, -1, 0));
  out.push(path('M50 212Q28 100 74 40', 'mc-arc'), arrow(81, 33, 0.7, -0.7));
  out.push(...text(150, 112, L(m.scan), { width: 130, cls: 'mc-m' }), ...text(150, 140, `${m.ms} ms`, { cls: 'mc-big' }));
  out.push(...text(150, 172, `${1000 / m.ms} ${L(m.per)}`, { width: 170, cls: 'mc-b' }));
  return [out, 276];
}

// Volume to the right, variation upwards. Two corners are named, the other two the lesson leaves open.
export function automap(m, L) {
  need(full(m.auto, m.people, m.x, m.y, m.weigh, m.labour, m.quality), 'automate, people, both axes and what else to weigh');
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 290, anchor: 'start', cls: 'mc-m' })];
  for (let i = 0; i < 4; i++) out.push(rect(2 + (i % 2) * 150, 30 + Math.floor(i / 2) * 104, 146, 100, i === 1 || i === 2 ? 'mc-lost' : 'mc-node', 8));
  out.push(...text(75, 80, L(m.people), { width: 130, cls: 'mc-b' }), ...text(225, 184, L(m.auto), { width: 140, cls: 'mc-b' }));
  out.push(...text(298, 252, `${L(m.x)} →`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(2, 286, `${L(m.weigh)}:`, { width: 90, anchor: 'start', cls: 'mc-b' }));
  [m.labour, m.quality].forEach((t, i) => out.push(rect(96 + i * 104, 270, 98, 32, 'mc-ext-solid', 16), ...text(145 + i * 104, 286, L(t), { width: 94 })));
  return [out, 306];
}

// Taylor: V x T^n = C. The curve and every mark follow from one known point (speed, life) and n.
export function taylor(m, L) {
  need(m.n > 0.05 && m.n < 0.6, 'n: between 0.05 and 0.6');
  need(m.marks.every((v) => v > m.from && v < m.to), 'every mark inside the axis');
  const T = (v) => m.life * (m.speed / v) ** (1 / m.n);
  const [x0, x1, y0, y1] = [30, 290, 270, 52];
  const top = T(Math.min(...m.marks)) * 1.15;
  const X = (v) => x0 + ((x1 - x0) * (v - m.from)) / (m.to - m.from);
  const Y = (t) => y0 - ((y0 - y1) * t) / top;
  const first = m.speed * (m.life / top) ** m.n;
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 290, anchor: 'start', cls: 'mc-m' }), line(x0, y0, x1 + 4, y0, 'mc-axis'), line(x0, y0, x0, y1 - 12, 'mc-axis')];
  out.push(path(pathOf(span(Math.max(m.from, first), m.to, 60).map((v) => [X(v), Y(T(v))])), 'mc-curve'));
  for (const v of m.marks) {
    out.push(line(X(v), y0, X(v), Y(T(v)), 'mc-axis'), dot(X(v), Y(T(v))));
    out.push(...text(X(v) + 8, Y(T(v)) - 10, `${Math.round(T(v))} min`, { width: 70, anchor: 'start', cls: 'mc-b' }), ...small(X(v), y0 + 16, String(v)));
  }
  out.push(...text(x1, y0 + 38, `${L(m.x)} →`, { width: 260, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(150, y0 + 62, `V × Tⁿ = C, C = ${Math.round(m.speed * m.life ** m.n)}`, { width: 290, cls: 'mc-b' }));
  return [out, y0 + 74];
}

// Cost per part against cutting speed: machine time falls, changes and tool cost rise, and their sum has a lowest point,
// at the economic tool life (1/n - 1) x (change time + edge price / machine cost per minute).
export function toolopt(m, L) {
  need(m.n > 0.05 && m.n < 0.6, 'n: between 0.05 and 0.6');
  const perMin = m.rate / 60;
  const life = (v) => m.life * (m.speed / v) ** (1 / m.n);
  const time = (v) => (m.cut * m.speed) / v;
  const parts = [(v) => perMin * time(v), (v) => (perMin * m.change * time(v)) / life(v), (v) => (m.edge * time(v)) / life(v)];
  const total = (v) => parts.reduce((s, f) => s + f(v), 0);
  const eco = (1 / m.n - 1) * (m.change + m.edge / perMin);
  const best = m.speed * (m.life / eco) ** m.n;
  need(best > m.from + (m.to - m.from) * 0.1 && best < m.to - (m.to - m.from) * 0.1, 'the lowest total lies well inside the axis');
  const speeds = span(m.from, m.to, 40);
  const top = Math.max(total(m.from), total(m.to)) * 1.06;
  const [x0, x1, y0, y1] = [10, 290, 236, 34];
  const X = (v) => x0 + ((x1 - x0) * (v - m.from)) / (m.to - m.from);
  const Y = (c) => y0 - ((y0 - y1) * c) / top;
  const out = [...text(2, 14, `${L(m.y)} ↑`, { width: 290, anchor: 'start', cls: 'mc-m' }), line(x0, y0, x1 + 4, y0, 'mc-axis'), line(x0, y0, x0, y1 - 8, 'mc-axis')];
  out.push(line(X(best), y0, X(best), Y(total(best)), 'mc-axis'));
  [[total, 'mc-curve', pathOf], [parts[0], 'mc-run', pathOf], [parts[1], 'mc-hop', pathOf], [parts[2], 'mc-dots', dotted]].forEach(([f, cls, d]) => out.push(path(d(speeds.map((v) => [X(v), Y(f(v))])), cls)));
  out.push(dot(X(best), Y(total(best))), ...text(x1, y0 + 16, `${L(m.x)} →`, { width: 240, anchor: 'end', cls: 'mc-m' }));
  const key = (x, y, cls, label) => [cls === 'mc-dots' ? path(dotted(span(x + 1, x + 22, 3).map((v) => [v, y])), cls) : line(x, y, x + 22, y, cls), ...text(x + 28, y, L(label), { width: 118, anchor: 'start', cls: 'mc-s', font: S })];
  out.push(...key(4, 276, 'mc-curve', m.total), ...key(156, 276, 'mc-run', m.machine), ...key(4, 300, 'mc-hop', m.swap), ...key(156, 300, 'mc-dots', m.tool));
  out.push(dot(15, 326), ...text(32, 326, `${L(m.best)}: € ${dec(total(best).toFixed(2), L)}`, { width: 260, anchor: 'start', cls: 'mc-b' }));
  return [out, 340];
}

// The papers of a weld: four in a row from plan to recipe, the welder's certificate beside them, and both end in the weld.
export function weldpaper(m, L) {
  need(m.steps.length === 4, 'four steps from plan to recipe');
  need(full(m.welder.name, m.weld), 'the welder and the weld');
  const out = [];
  const box = (x, y, w, c) => out.push(rect(x, y, w, 52, 'mc-node', 8), ...text(x + w / 2, y + (c.note ? 18 : 26), L(c.name), { width: w - 8, cls: 'mc-b' }), ...(c.note ? small(x + w / 2, y + 38, L(c.note), { width: w - 8, cls: 'mc-m' }) : []));
  m.steps.forEach((s, i) => {
    const y = 2 + i * 70;
    box(2, y, 160, s);
    if (i < 3) out.push(line(82, y + 52, 82, y + 62, 'mc-arc'), arrow(82, y + 69, 0, 1));
  });
  box(180, 212, 118, m.welder);
  out.push(line(82, 264, 82, 286, 'mc-arc'), arrow(82, 294, 0, 1), line(239, 264, 239, 286, 'mc-arc'), arrow(239, 294, 0, 1));
  out.push(rect(2, 296, 296, 36, 'mc-cell-on', 8), ...text(150, 314, L(m.weld), { width: 290, cls: 'mc-b mc-on' }));
  return [out, 334];
}
