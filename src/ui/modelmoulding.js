// Model cards of eng.moulding: cross-sections and small pictures of how the process works. Same pencil and rules as
// modelshapes.js: data in, a plain tree of nodes and a height out, and data that would draw something false is refused.
import { el, path, line, poly, rect, arrow, text, need } from './modeldraw.js';

const circle = (x, y, r, cls) => el('circle', { class: cls, cx: x, cy: y, r });
// Points along a quadratic curve, for filled shapes: a filled path has no class of its own.
const bend = ([x1, y1], [cx, cy], [x2, y2]) => Array.from({ length: 9 }, (_, i) => i / 8).map((t) => [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * cx + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * y2]);
// A dimension line with a head on both ends, and its name above (or beside, for a vertical one).
const across = (x1, x2, y) => [line(x1, y, x2, y, 'mc-line'), arrow(x1, y, -1, 0, 'mc-head', 7), arrow(x2, y, 1, 0, 'mc-head', 7)];

// The clamping unit twice: closed, with the closed mould height, and open, with the opening stroke and the space between the bars.
export function presspace(m, L) {
  const out = [];
  const unit = (top, gap) => {
    const bars = [top + 12, top + 112];
    for (const y of bars) out.push(line(20, y, 280, y, 'mc-bone'));
    out.push(rect(24, top + 2, 20, 120, 'mc-cell', 3), rect(44, top + 24, 36, 76, 'mc-frame', 3));
    out.push(rect(80 + gap, top + 24, 36, 76, 'mc-frame', 3), rect(116 + gap, top + 2, 20, 120, 'mc-cell', 3));
  };
  unit(20, 0);
  out.push(...across(44, 116, 14), ...text(124, 14, L(m.height), { width: 170, anchor: 'start', cls: 'mc-b' }));
  unit(186, 110);
  out.push(path('M108 254L108 278L132 278L132 254', 'mc-curve'), arrow(120, 300, 0, 1, 'mc-head'));
  out.push(...across(80, 190, 172), ...text(194, 166, L(m.stroke), { width: 100, anchor: 'start', cls: 'mc-b' }));
  out.push(line(292, 32, 292, 132, 'mc-line'), arrow(292, 32, 0, -1, 'mc-head', 7), arrow(292, 132, 0, 1, 'mc-head', 7));
  out.push(...text(282, 82, L(m.between), { width: 120, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(150, 322, L(m.drop), { width: 280, cls: 'mc-m' }));
  return [out, 336];
}

// A turntable from above with the mould on it: the hard part is shot on one side, the soft layer on the other.
export function turntable(m, L) {
  const out = [circle(150, 160, 100, 'mc-node')];
  const handle = (x, soft) => {
    out.push(rect(x - 16, 112, 32, 96, 'mc-gap', 14));
    out.push(rect(x - 8, 120, 16, 80, 'mc-cell-on', 8));
    if (soft) out.push(rect(x - 16, 152, 32, 56, 'mc-zone', 12), rect(x - 16, 152, 32, 56, 'mc-dash', 12));
  };
  handle(92, false);
  handle(208, true);
  out.push(path('M118 78A88 88 0 0 1 182 78', 'mc-arc'), arrow(184, 79, 1, 0.5));
  out.push(path('M182 242A88 88 0 0 1 118 242', 'mc-arc'), arrow(116, 241, -1, -0.5));
  out.push(line(92, 40, 92, 102, 'mc-line'), arrow(92, 108, 0, 1), line(208, 40, 208, 102, 'mc-line'), arrow(208, 108, 0, 1));
  out.push(...text(76, 22, L(m.first), { width: 108, cls: 'mc-b' }), ...text(224, 22, L(m.second), { width: 108, cls: 'mc-b' }));
  out.push(...text(150, 160, L(m.turn), { width: 64, cls: 'mc-m' }), ...text(150, 290, L(m.table), { width: 280, cls: 'mc-b' }));
  return [out, 306];
}

// The long molecules before and after water in the hot melt has cut them.
export function chains(m, L) {
  need(Number.isInteger(m.cuts) && m.cuts >= 2 && m.cuts <= 5, 'cuts: 2 to 5 cuts in each chain');
  const out = [];
  const wave = (x1, x2, y) => {
    let d = `M${x1} ${y}`;
    for (let x = x1 + 4; x <= x2; x += 4) d += `L${x} ${Math.round((y + Math.sin(x / 11) * 8) * 10) / 10}`;
    return path(d, 'mc-curve');
  };
  out.push(...text(8, 14, L(m.dry), { width: 284, anchor: 'start', cls: 'mc-b' }));
  for (const y of [40, 70, 100]) out.push(wave(10, 290, y));
  out.push(line(8, 134, 292, 134, 'mc-rule'), ...text(8, 156, L(m.wet), { width: 284, anchor: 'start', cls: 'mc-b' }));
  const step = 280 / (m.cuts + 1);
  [184, 216, 248].forEach((y, row) => {
    for (let i = 0; i <= m.cuts; i += 1) {
      const x = 10 + i * step + (row % 2) * 6;
      out.push(wave(Math.round(x), Math.round(x + step - 16), y));
    }
    for (let i = 1; i <= m.cuts; i += 1) out.push(circle(Math.round(10 + i * step - 8 + (row % 2) * 6), y - 2, 5, 'mc-dot-on'));
  });
  out.push(circle(16, 282, 5, 'mc-dot-on'), ...text(28, 282, L(m.water), { width: 264, anchor: 'start' }));
  return [out, 298];
}

// The same part four times, filled a bit further each time; a hole in it makes two fronts that meet in a weld line.
export function shortshots(m, L) {
  need(m.steps.length === 4 && m.steps.every((v, i) => v > (m.steps[i - 1] || 20) && v <= 98), 'steps: 4 rising percentages between 20 and 98');
  const out = [];
  m.steps.forEach((pct, i) => {
    const y = 8 + i * 72;
    const [x0, w] = [44, 200];
    const front = x0 + (w * pct) / 100;
    out.push(rect(x0, y, w, 56, 'mc-frame', 4));
    out.push(poly([[x0, y], ...bend([front - 10, y], [front + 10, y + 28], [front - 10, y + 56]), [x0, y + 56]], 'mc-zone'));
    out.push(path(`M${front - 10} ${y}Q${front + 10} ${y + 28} ${front - 10} ${y + 56}`, 'mc-curve'));
    out.push(circle(134, y + 28, 15, 'mc-gap'), circle(134, y + 28, 15, 'mc-link'));
    out.push(poly([[x0 - 12, y + 20], [x0, y + 24], [x0, y + 32], [x0 - 12, y + 36]], 'mc-cell-on'));
    out.push(...text(292, y + 28, `${pct} %`, { width: 44, anchor: 'end', cls: 'mc-b' }));
    if (front > 166) out.push(line(150, y + 28, Math.min(front, 200), y + 28, 'mc-dash'));
  });
  const last = 8 + 3 * 72;
  out.push(line(190, last + 30, 190, last + 64, 'mc-axis'), ...text(190, last + 78, L(m.weld), { width: 130, cls: 'mc-m' }));
  out.push(...text(44, last + 78, L(m.gate), { width: 90, anchor: 'start', cls: 'mc-m' }));
  return [out, last + 94];
}

// A wall with a rib, twice: a thick rib pulls a dent into the far side, a thin one does not.
export function ribsink(m, L) {
  need(m.thick >= 0.8 && m.thin >= 0.4 && m.thin <= 0.6 && m.thick > m.thin, 'thick at least 0.8 of the wall, thin 0.4 to 0.6');
  const out = [];
  const wall = 46;
  const draw = (top, share, sink) => {
    const w = wall * share;
    const [a, b] = [150 - w / 2, 150 + w / 2];
    const skin = sink ? bend([120, top], [150, top + 18], [180, top]) : [];
    out.push(poly([[30, top], ...skin, [270, top], [270, top + wall], [b, top + wall], [b, top + wall + 58], [a, top + wall + 58], [a, top + wall], [30, top + wall]], 'mc-cell'));
    if (sink) out.push(circle(150, top + wall - 4, 20, 'mc-dash'));
  };
  out.push(...text(150, 14, L(m.sink), { width: 280, cls: 'mc-b' }));
  draw(30, m.thick, true);
  out.push(...text(150, 152, L(m.thickName), { width: 280, cls: 'mc-m' }));
  out.push(line(8, 172, 292, 172, 'mc-rule'), ...text(150, 190, L(m.flat), { width: 280, cls: 'mc-b' }));
  draw(206, m.thin, false);
  out.push(...text(150, 326, L(m.thinName), { width: 280, cls: 'mc-m' }));
  return [out, 340];
}

// One column of pressure, built up of what each part of the flow path costs, against the press's maximum.
export function stackbar(m, L) {
  const total = m.parts.reduce((s, p) => s + p.share, 0);
  need(m.parts.length === 4 && m.parts.every((p) => p.share > 0) && m.limit > total && m.limit < 100, 'parts: 4 shares that together stay under the limit');
  const [base, high] = [320, 290];
  const Y = (v) => base - (high * v) / 100;
  const out = [];
  let from = 0;
  m.parts.forEach((p, i) => {
    out.push(rect(34, Y(from + p.share), 76, (high * p.share) / 100 - 2, i % 2 ? 'mc-cell' : 'mc-cell-on', 3));
    out.push(...text(122, Y(from + p.share / 2), L(p.label), { width: 170, anchor: 'start', cls: 'mc-b' }));
    from += p.share;
  });
  out.push(line(14, base, 130, base, 'mc-axis'), line(14, Y(100), 290, Y(100), 'mc-stop'), line(14, Y(m.limit), 290, Y(m.limit), 'mc-dash'));
  out.push(...text(290, Y(100) - 11, L(m.max), { width: 270, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(290, Y(m.limit) + 14, L(m.rule), { width: 170, anchor: 'end', cls: 'mc-m' }));
  return [out, base + 10];
}
