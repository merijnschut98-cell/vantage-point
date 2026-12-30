// Drawings for the model cards of perf.kpis: a balanced scorecard, three tests, a push number and its guard, a common core
// under three teams, dual assurance, driver trees, a strategy map, three dates, a break in a series and a dictionary entry.
// Same pencil and same rules as modelshapes.js: data in, plain nodes out, colours through the mc- classes.
import { need, el, path, line, rect, arrow, poly, text, down, dot } from './modeldraw.js';

const small = (x, y, label, o = {}) => text(x, y, label, { width: 130, cls: 'mc-s', font: 13, ...o });
const box = (x, y, w, h, label, on, o = {}) => [rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h / 2, label, { width: w - 8, cls: on ? 'mc-b mc-on' : 'mc-b', ...o })];

// Four views around the strategy, each with its question. views: [top, left, right, bottom] of { name, ask }.
export function bsc(m, L) {
  need(m.views.length === 4, 'four views');
  const out = [line(150, 94, 150, 270, 'mc-link'), line(120, 138, 74, 150, 'mc-link'), line(180, 138, 226, 150, 'mc-link')];
  [[76, 2], [2, 150], [154, 150], [76, 270]].forEach(([x, y], i) => {
    const v = m.views[i];
    out.push(rect(x, y, 144, 94, 'mc-cell'), ...text(x + 72, y + 22, L(v.name), { width: 138, cls: 'mc-b' }), ...small(x + 72, y + 62, L(v.ask)));
  });
  out.push(rect(102, 104, 96, 36, 'mc-node-on', 18), ...text(150, 122, L(m.core), { width: 92, cls: 'mc-b mc-on' }));
  return [out, 366];
}

// Three questions down, each leaves to the right on "no"; below them the end you reach with three times "yes".
export function threetests(m, L) {
  need(m.ask.length === 3 && m.out.length === 4, 'three questions and four ends');
  const out = [];
  m.ask.forEach((q, i) => {
    const y = 2 + i * 92;
    const mid = y + 30;
    out.push(rect(2, y, 162, 60, 'mc-node'), ...text(83, mid, L(q), { width: 150, cls: 'mc-b' }));
    out.push(line(164, mid, 186, mid, 'mc-link'), arrow(194, mid, 1, 0, 'mc-head-m', 8), ...small(178, mid - 11, L(m.no)));
    out.push(...box(196, y, 102, 60, L(m.out[i]), false, { font: 13, cls: 'mc-b mc-s' }));
    out.push(...down(30, y + 60, y + 90, 'mc-link', 'mc-head-m'), ...small(46, y + 75, L(m.yes), { anchor: 'start' }));
  });
  out.push(...box(2, 278, 200, 46, L(m.out[3]), true));
  return [out, 326];
}

// A push number and its guard on a seesaw, with the fixed pairs below.
export function guardpair(m, L) {
  need(m.pairs.length === 3, 'three pairs');
  const out = [line(20, 62, 280, 62, 'mc-spine'), poly([[150, 66], [128, 104], [172, 104]], 'mc-head-m')];
  out.push(...box(2, 8, 132, 46, L(m.push), true), ...box(166, 8, 132, 46, L(m.guard), true));
  m.pairs.forEach(([a, b], i) => {
    const y = 128 + i * 48;
    out.push(...box(2, y, 132, 40, L(a)), ...box(166, y, 132, 40, L(b)));
    out.push(line(140, y + 20, 160, y + 20, 'mc-arc'), arrow(136, y + 20, -1, 0, 'mc-head', 8), arrow(164, y + 20, 1, 0, 'mc-head', 8));
  });
  return [out, 266];
}

// Three teams side by side with one bar through all of them, the common core; below it each team its own numbers and guards.
export function sharedcore(m, L) {
  need(m.teams.length === 3, 'three teams');
  const out = [];
  m.teams.forEach((t, i) => {
    const x = 2 + i * 101;
    out.push(rect(x, 2, 94, 272, 'mc-frame'), ...text(x + 47, 20, L(t), { width: 88, cls: 'mc-b' }));
    out.push(...box(x + 6, 130, 82, 62, L(m.own)), line(x + 47, 192, x + 47, 212, 'mc-link'), rect(x + 6, 212, 82, 50, 'mc-ext'), ...text(x + 47, 237, L(m.guards), { width: 78 }));
  });
  out.push(rect(2, 40, 296, 70, 'mc-cell-on'), ...text(150, 64, L(m.core), { width: 280, cls: 'mc-b mc-on' }), ...text(150, 87, L(m.compare), { width: 280, cls: 'mc-on' }));
  out.push(...text(150, 294, L(m.steer), { width: 280, cls: 'mc-m' }));
  return [out, 306];
}

// One risk control, watched from two sides: is it carried out, and where did it fail.
export function dualcheck(m, L) {
  need(m.lead && m.lag, 'a leading and a lagging number');
  const out = [...box(40, 134, 220, 64, L(m.control), true)];
  const side = (y, s, on) => [rect(2, y, 296, 92, 'mc-cell'), ...text(150, y + 24, L(s.name), { width: 280, cls: 'mc-b' }), ...text(150, y + 62, L(s.ask), { width: 272 })];
  out.push(...side(2, m.lead), ...side(238, m.lag));
  out.push(line(150, 96, 150, 124, 'mc-arc'), arrow(150, 134, 0, 1, 'mc-head', 11), line(150, 236, 150, 208, 'mc-arc'), arrow(150, 198, 0, -1, 'mc-head', 11));
  return [out, 332];
}

// A driver tree drawn downwards: the result on top, each branch with its leaves beside it.
export function drivertree(m, L) {
  need(m.branches.length === 3 && m.branches.every((b) => b.leaves.length === 2), 'three branches with two leaves');
  const out = [...box(2, 2, 296, 46, L(m.top), true)];
  out.push(line(14, 48, 14, 62 + 2 * 102 + 44, 'mc-link'));
  m.branches.forEach((b, i) => {
    const y = 62 + i * 102;
    out.push(line(14, y + 44, 28, y + 44, 'mc-link'));
    out.push(...box(28, y, 118, 88, L(b.name)));
    b.leaves.forEach((leaf, j) => {
      const ly = y + j * 46;
      out.push(path(`M146 ${y + 44}H156V${ly + 21}H164`, 'mc-link'));
      out.push(rect(164, ly, 134, 42, 'mc-zone'), ...small(231, ly + 21, L(leaf), { width: 138 }));
    });
  });
  return [out, 366];
}

// Two kinds of tree: one that adds up to the top, one that only names the drivers.
export function twotrees(m, L) {
  need(m.sum.parts.length === 3 && m.logic.parts.length === 3, 'three parts each');
  const out = [];
  const tree = (y, t, plus) => {
    out.push(...text(2, y + 10, L(t.head), { width: 296, anchor: 'start', cls: 'mc-m' }));
    out.push(...box(70, y + 24, 160, 40, L(t.top), true));
    t.parts.forEach((p, i) => {
      const x = 2 + i * 101;
      out.push(path(`M150 ${y + 64}V${y + 76}H${x + 47}V${y + 90}`, 'mc-link'));
      out.push(...box(x, y + 90, 94, 46, L(p), false, { font: 13, cls: 'mc-b mc-s' }));
      if (plus && i) out.push(...text(x - 3.5, y + 113, '+', { width: 10, cls: 'mc-big' }));
    });
  };
  tree(2, m.sum, true);
  out.push(line(2, 160, 298, 160, 'mc-thin'));
  tree(176, m.logic, false);
  return [out, 314];
}

// A strategy map: four floors, read from the bottom, an arrow from each floor to the one above.
export function stratmap(m, L) {
  need(m.floors.length === 4, 'four floors');
  const out = [];
  m.floors.forEach((f, i) => {
    const y = 2 + (3 - i) * 88;
    out.push(rect(2, y, 296, 58, i === 3 ? 'mc-cell-on' : 'mc-cell'), ...text(150, y + 29, L(f), { width: 280, cls: i === 3 ? 'mc-b mc-on' : 'mc-b' }));
    if (i < 3) out.push(line(110, y - 2, 110, y - 20, 'mc-arc'), arrow(110, y - 30, 0, -1, 'mc-head', 11));
  });
  out.push(...small(210, 2 + 3 * 88 - 15, L(m.note), { width: 170, cls: 'mc-s mc-m' }));
  return [out, 2 + 3 * 88 + 60];
}

// Objectives and measures side by side: one objective without a measure, one measure without an objective.
export function orphans(m, L) {
  need(m.goal && m.measure && m.gap && m.orphan, 'a goal, a measure, a gap and an orphan');
  const out = [...text(70, 12, L(m.goal), { width: 130, cls: 'mc-m' }), ...text(230, 12, L(m.measure), { width: 130, cls: 'mc-m' })];
  const y = [30, 98, 166];
  for (const i of [0, 1]) {
    out.push(...box(2, y[i], 136, 54, `${L(m.goal)} ${i + 1}`), ...box(162, y[i], 136, 54, `${L(m.measure)} ${i + 1}`));
    out.push(line(160, y[i] + 27, 146, y[i] + 27, 'mc-arc'), arrow(140, y[i] + 27, -1, 0, 'mc-head', 9));
  }
  out.push(...box(2, y[2], 136, 54, `${L(m.goal)} 3`), rect(162, y[2], 136, 54, 'mc-ext'), ...text(230, y[2] + 27, '?', { width: 20, cls: 'mc-big' }));
  out.push(...text(150, 240, L(m.gap), { width: 290, cls: 'mc-b' }));
  out.push(rect(2, 270, 136, 54, 'mc-ext'), ...text(70, 297, '?', { width: 20, cls: 'mc-big' }), ...box(162, 270, 136, 54, `${L(m.measure)} 3`, true));
  out.push(...text(150, 348, L(m.orphan), { width: 290, cls: 'mc-b' }));
  return [out, 368];
}

// Three dates on one line of time and the day the order arrives: late against two of them, on time against the third.
export function threedates(m, L) {
  need(m.dates.length === 3, 'three dates');
  const out = [line(20, 4, 20, 300, 'mc-axis'), arrow(20, 308, 0, 1, 'mc-head-m', 9)];
  const row = (y, label, verdict) => {
    out.push(el('circle', { class: 'mc-dot-on', cx: 20, cy: y, r: 7 }), ...text(40, y, label, { width: 160, anchor: 'start', cls: 'mc-b' }));
    out.push(rect(206, y - 18, 92, 36, verdict === m.ontime ? 'mc-cell-on' : 'mc-cell'), ...text(252, y, L(verdict), { width: 86, cls: verdict === m.ontime ? 'mc-b mc-on' : 'mc-b' }));
  };
  row(30, L(m.dates[0]), m.late);
  row(98, L(m.dates[1]), m.late);
  out.push(rect(40, 150, 258, 46, 'mc-ext'), dot(20, 173, 7, 'mc-head'), ...text(169, 173, L(m.arrives), { width: 250, cls: 'mc-b' }));
  row(252, L(m.dates[2]), m.ontime);
  return [out, 318];
}

// A series that jumps where the rule changes: the old rule runs on dashed for a while.
export function seriesbreak(m, L) {
  need(m.old && m.fresh && m.both && m.note, 'the old rule, the new rule, both and a note');
  const out = [line(10, 250, 292, 250, 'mc-axis'), line(10, 40, 10, 250, 'mc-axis')];
  out.push(path('M14 98L44 92L74 104L104 96L134 100L162 94', 'mc-curve'), path('M162 94L192 100L222 92L252 98', 'mc-dash'));
  out.push(path('M162 172L192 166L222 178L252 170L286 176', 'mc-run'));
  out.push(line(162, 40, 162, 250, 'mc-stop'));
  out.push(...text(80, 66, L(m.old), { width: 130, cls: 'mc-b' }), ...text(228, 212, L(m.fresh), { width: 120, cls: 'mc-b' }));
  out.push(...text(150, 276, L(m.note), { width: 280, cls: 'mc-b' }), ...small(228, 70, L(m.both), { width: 120, cls: 'mc-s mc-m' }));
  return [out, 300];
}

// Old (thin) and new (thick) side by side: a steady difference, or one that swings.
export function sidebyside(m, L) {
  need(m.panels.length === 2, 'two panels');
  const lines = [['M16 56L56 44L96 62L136 46L176 58L216 48L256 60L286 52', 'M16 96L56 84L96 102L136 86L176 98L216 88L256 100L286 92'], ['M16 56L56 44L96 62L136 46L176 58L216 48L256 60L286 52', 'M16 76L56 108L96 74L136 112L176 80L216 116L256 82L286 104']];
  const out = [];
  m.panels.forEach((p, i) => {
    const y = 2 + i * 176;
    out.push(rect(2, y, 296, 162, 'mc-zone', 4), ...text(14, y + 16, L(p.head), { width: 276, anchor: 'start', cls: 'mc-b' }));
    out.push(el('g', { transform: `translate(0 ${y})` }, [path(lines[i][0], 'mc-run'), path(lines[i][1], 'mc-curve')]));
    out.push(...small(14, y + 37, L(m.old), { anchor: 'start' }), ...small(14, y + 119, L(m.fresh), { anchor: 'start', cls: 'mc-b mc-s' }));
    out.push(...text(150, y + 143, L(p.then), { width: 276 }));
  });
  return [out, 342];
}

// A dictionary entry: the KPI card with three things added, and the old version behind it.
export function entrysheet(m, L) {
  need(m.card.length === 2 && m.added.length === 3, 'two card rows and three added');
  const out = [rect(22, 2, 276, 300, 'mc-ext', 8), rect(2, 20, 276, 332, 'mc-gap', 8), rect(2, 20, 276, 332, 'mc-frame', 8)];
  out.push(...text(140, 42, L(m.head), { width: 260, cls: 'mc-big' }));
  m.card.forEach((r, i) => out.push(rect(12, 66 + i * 56, 256, 48, 'mc-cell'), ...text(140, 90 + i * 56, L(r), { width: 244 })));
  m.added.forEach((r, i) => out.push(rect(12, 184 + i * 54, 256, 46, 'mc-cell-on'), ...text(140, 207 + i * 54, L(r), { width: 244, cls: 'mc-b mc-on' })));
  return [out, 354];
}
