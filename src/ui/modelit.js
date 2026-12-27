// The drawings of pm.itproject and pm.scaled (IT projects and scaling): MoSCoW bins, thin but whole, the project
// triangle, weighted scoring, the selection sift, going live, the V-model, fit-gap, the last way back, WSJF,
// set-based design, Water-Scrum-Fall, Conway and the horizons. Same pencil and rules as modelshapes.js: data in, plain
// nodes out, colours through the mc- classes. What follows from numbers is worked out, false data is refused.
import { need, r1, el, path, line, rect, arrow, text } from './modeldraw.js';

const S = 13;
const small = (x, y, label, o = {}) => text(x, y, label, { font: S, ...o, cls: `mc-s ${o.cls || ''}`.trim() });
const bold = (x, y, label, o = {}) => text(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const dec = (n, L) => n.toFixed(2).replace('.', L({ nl: ',', en: '.' }));
const short = (n, L) => String(Math.round(n * 10) / 10).replace('.', L({ nl: ',', en: '.' }));
const pathOf = (pts) => `M${pts.map((p) => p.map(r1).join(' ')).join('L')}`;

// MoSCoW: the effort as one box, the bins to scale inside it, and Won't outside.
export function bins(m, L) {
  need(m.must > 0 && m.must <= 60, 'must: at most 60 per cent of the effort');
  need(m.could > 0 && m.must + m.could < 100, 'could: what is left of the effort');
  const [y0, h] = [28, 250];
  const parts = [m.must, 100 - m.must - m.could, m.could];
  const notes = [`${L(m.most)} ${m.must}% ${L(m.effort)}`, L(m.rest), `${L(m.about)} ${m.could}%: ${L(m.reserve)}`];
  const out = [...text(2, 13, `100% ${L(m.effort)}`, { anchor: 'start', cls: 'mc-m', width: 290 })];
  let y = y0;
  parts.forEach((p, i) => {
    const hh = (h * p) / 100;
    out.push(rect(2, y, 296, hh - 3, ['mc-node-on', 'mc-cell', 'mc-ext'][i], 4));
    const on = i === 0 ? 'mc-on' : '';
    out.push(...bold(150, y + hh / 2 - 11, L(m.names[i]), { width: 280, cls: on }), ...small(150, y + hh / 2 + 9, notes[i], { width: 280, cls: on }));
    y += hh;
  });
  out.push(rect(2, y + 12, 296, 52, 'mc-lost', 4), ...bold(150, y + 38, L(m.names[3]), { width: 280, cls: 'mc-m' }));
  return [out, y + 68];
}

// Five steps under each other: once built thin and through, once half of every step, with gaps between.
export function thinslice(m, L) {
  need(m.steps.length === 5, 'exactly five steps');
  const [y0, pitch] = [50, 48];
  const out = [...bold(143, 22, L(m.thin), { width: 90 }), ...bold(246, 22, L(m.half), { width: 100 })];
  out.push(rect(131, y0, 24, 5 * pitch - 6, 'mc-node-on', 4));
  m.steps.forEach((s, i) => {
    const y = y0 + i * pitch;
    out.push(...text(2, y + 20, L(s), { width: 110, anchor: 'start' }), line(116, y + 20, 129, y + 20, 'mc-thin'));
    out.push(rect(206, y, 80, 22, 'mc-node-on', 4), rect(206, y + 22, 80, 20, 'mc-lost', 4));
  });
  const end = y0 + 5 * pitch;
  out.push(arrow(143, end + 8, 0, 1, 'mc-head', 13));
  out.push(...small(143, end + 32, L(m.through), { width: 110 }), ...small(246, end + 32, L(m.stuck), { width: 100 }));
  return [out, end + 56];
}

// The same triangle twice: which corners are fixed and which may move.
export function irontwin(m, L) {
  need(m.corners.length === 3 && m.views.length === 2, 'three corners, two views');
  const out = [];
  m.views.forEach((v, k) => {
    need(v.fixed.length >= 1 && v.fixed.length <= 2 && new Set(v.fixed).size === v.fixed.length, 'at least one corner fixed and one moving');
    const y = k * 186;
    const pts = [[75, y + 60], [225, y + 60], [150, y + 130]];
    out.push(...bold(150, y + 13, L(v.name), { width: 200 }), path(`${pathOf(pts)}Z`, 'mc-frame'));
    pts.forEach(([x, cy], i) => {
      const fixed = v.fixed.includes(i);
      out.push(dot(x, cy, 12, fixed ? 'mc-dot-on' : 'mc-ext'));
      const word = `${L(m.corners[i])}: ${L(fixed ? m.fixed : m.moves)}`;
      if (i < 2) out.push(...text(x, cy - 25, word, { width: 140, cls: fixed ? 'mc-b' : '' }));
      else out.push(...text(x, cy + 29, word, { width: 240, cls: fixed ? 'mc-b' : '' }));
    });
  });
  out.push(line(2, 178, 298, 178, 'mc-thin'));
  return [out, 358];
}

// A scoring matrix: weight times score, added up.
export function weigh(m, L) {
  need(m.rows.reduce((n, r) => n + r.weight, 0) === 100, 'the weights add up to 100');
  need(m.rows.every((r) => Number.isInteger(r.score) && r.score >= 1 && r.score <= 5), 'a score from 1 to 5');
  const pitch = 44;
  const out = [...small(176, 14, L(m.first), { width: 170, anchor: 'end', cls: 'mc-b' }), ...small(182, 14, L(m.then), { width: 116, anchor: 'start', cls: 'mc-b' })];
  out.push(line(116, 26, 176, 26, 'mc-axis'), line(182, 26, 298, 26, 'mc-axis')); // what is fixed first, and what each vendor gets
  out.push(...small(146, 44, L(m.weight), { width: 70 }), ...small(210, 44, L(m.score), { width: 50 }), ...small(268, 44, L(m.points), { width: 60 }));
  let total = 0;
  m.rows.forEach((r, i) => {
    const y = 58 + i * pitch;
    const p = (r.weight * r.score) / 100;
    total += p;
    out.push(rect(116, y, 60, pitch - 6, 'mc-node-on', 4), rect(182, y, 56, pitch - 6, 'mc-cell', 4));
    out.push(...text(2, y + 19, L(r.name), { width: 112, anchor: 'start' }));
    out.push(...bold(146, y + 19, `${r.weight}%`, { cls: 'mc-on' }), ...bold(210, y + 19, String(r.score)), ...text(268, y + 19, dec(p, L), { width: 60 }));
  });
  const y = 58 + m.rows.length * pitch;
  out.push(line(2, y + 2, 298, y + 2, 'mc-stop'), ...bold(2, y + 26, L(m.total), { anchor: 'start', width: 120 }), ...text(268, y + 26, dec(total, L), { width: 70, cls: 'mc-big' }));
  return [out, y + 44];
}

// The candidates as dots, fewer at every step.
export function sift(m, L) {
  need(m.long >= 8 && m.long <= 10, 'long: a longlist of 8 to 10');
  need(m.short >= 2 && m.short < m.long, 'short: fewer than the longlist');
  const out = [];
  const dots = (n, y) => Array.from({ length: n }, (_, i) => dot(150 + (i - (n - 1) / 2) * 26, y, 9, 'mc-dot-on'));
  const box = (label, y) => out.push(rect(28, y, 244, 34, 'mc-cell', 17), ...bold(150, y + 17, label, { width: 236 }));
  const drop = (n, y) => out.push(arrow(150, y + 20, 0, 1, 'mc-head-m', 10), line(150, y, 150, y + 12, 'mc-axis'), ...(n ? small(166, y + 10, `${n} ${L(m.out)}`, { width: 130, anchor: 'start', cls: 'mc-m' }) : []));
  out.push(...bold(150, 12, L(m.longName), { width: 200 }), ...dots(m.long, 38));
  box(`RFI: ${L(m.rfi)}`, 54);
  drop(m.long - m.short, 90);
  out.push(...bold(150, 124, L(m.shortName), { width: 200 }), ...dots(m.short, 150));
  box(`RFP: ${L(m.rfp)}`, 166);
  drop(m.short - 1, 202);
  out.push(...bold(150, 236, L(m.choice), { width: 200 }), ...dots(1, 262));
  return [out, 276];
}

// Three sites on one time line: all switch at once, or one after the other with a temporary link between old and new.
export function golive(m, L) {
  need(m.phased.length === 3 && m.phased.every((p, i) => !i || p > m.phased[i - 1]), 'phased: three sites one after another');
  need(m.big > 0 && m.big < 100, 'big: the one day');
  const X = (v) => 24 + (272 * v) / 100;
  const out = [];
  const bars = (title, y, at) => {
    out.push(...bold(2, y, title, { anchor: 'start', width: 280 }));
    at.forEach((t, i) => {
      const yy = y + 16 + i * 30;
      out.push(...small(2, yy + 11, 'ABC'[i], { width: 14, anchor: 'start', cls: 'mc-b' }));
      out.push(rect(X(0), yy, X(t) - X(0), 22, 'mc-cell', 3), rect(X(t), yy, X(100) - X(t), 22, 'mc-node-on', 3));
    });
  };
  bars(L(m.bigName), 14, [m.big, m.big, m.big]);
  out.push(line(X(m.big), 26, X(m.big), 126, 'mc-stop'));
  bars(L(m.phasedName), 150, m.phased);
  out.push(...small(X(m.phased[0]) + 4, 177, L(m.pilot), { width: 60, anchor: 'start', cls: 'mc-on' }));
  const [a, b] = [X(m.phased[0]), X(m.phased[2])];
  out.push(path(`M${r1(a)} 260v10H${r1(b)}v-10`, 'mc-dash'), ...small((a + b) / 2, 284, L(m.link), { width: 200 }));
  out.push(rect(24, 304, 22, 16, 'mc-cell', 3), ...small(52, 312, L(m.old), { width: 100, anchor: 'start' }));
  out.push(rect(164, 304, 22, 16, 'mc-node-on', 3), ...small(192, 312, L(m.fresh), { width: 108, anchor: 'start' }));
  return [out, 326];
}

// The V: what was asked on the left, from whole to detail; the test of each at the same height on the right.
export function vee(m, L) {
  need(m.left.length === 3 && m.right.length === 3, 'three asks and three tests');
  const [w, h, pitch] = [100, 58, 76];
  const out = [...bold(2, 12, `${L(m.ask)} ↓`, { anchor: 'start', width: 130, cls: 'mc-m' }), ...bold(298, 12, `↑ ${L(m.check)}`, { anchor: 'end', width: 130, cls: 'mc-m' })];
  const at = (i) => [2 + i * 18, 198 - i * 18];
  [m.left, m.right].forEach((list, side) => list.forEach((s, i) => {
    const x = at(i)[side];
    const y = 28 + i * pitch;
    out.push(rect(x, y, w, h, side ? 'mc-cell-on' : 'mc-cell', 6), ...bold(x + w / 2, y + h / 2, L(s), { width: w, cls: side ? 'mc-on' : '' }));
  }));
  for (let i = 0; i < 3; i++) {
    const y = 28 + i * pitch + h / 2;
    const [a, b] = at(i);
    out.push(line(a + w + 4, y, b - 4, y, 'mc-dash'));
  }
  const y = 28 + 3 * pitch;
  out.push(rect(97, y, 106, 40, 'mc-ext-solid', 6), ...bold(150, y + 20, L(m.build), { width: 100 }));
  out.push(path(`M88 ${y - 18}L118 ${y}M212 ${y - 18}L182 ${y}`, 'mc-link'));
  return [out, y + 42];
}

// Your process against the standard, step by step: one step differs, and there are four answers to it.
export function fitgap(m, L) {
  need(m.gap >= 0 && m.gap < m.steps && m.steps === 4, 'gap: one of the four steps');
  need(m.ways.length === 4, 'four answers');
  const X = (i) => 2 + i * 76;
  const out = [...bold(2, 12, L(m.standard), { anchor: 'start', width: 290 })];
  for (let i = 0; i < m.steps; i++) out.push(rect(X(i), 26, 68, 34, 'mc-cell', 4), ...bold(X(i) + 34, 43, String(i + 1)));
  out.push(...bold(2, 140, L(m.yours), { anchor: 'start', width: 290 }));
  for (let i = 0; i < m.steps; i++) {
    const gap = i === m.gap;
    out.push(rect(X(i), 90, 68, 34, gap ? 'mc-warn' : 'mc-cell', 4), ...bold(X(i) + 34, 107, String(i + 1)));
    out.push(...small(X(i) + 34, 76, L(gap ? m.gapName : m.fit), { width: 68, cls: gap ? 'mc-b' : 'mc-m' }));
  }
  const gx = X(m.gap) + 34;
  out.push(path(`M${gx} 126V160H150V176`, 'mc-link'), arrow(150, 186, 0, 1, 'mc-head-m', 10));
  m.ways.forEach((a, i) => {
    const [x, y] = [2 + (i % 2) * 150, 188 + Math.floor(i / 2) * 58];
    out.push(rect(x, y, 146, 52, 'mc-node-on', 8), ...bold(x + 73, y + 26, L(a), { width: 138, cls: 'mc-on' }));
  });
  return [out, 298];
}

// The cutover weekend as a ruler of hours, with the last way back and the time the way back takes.
export function lastway(m, L) {
  need(m.freeze < m.ponr && m.restore > 0, 'first the freeze, then the point of no return');
  need(m.ponr + m.restore <= m.shift, 'restoring ends before the first shift');
  need(m.days.length === 3, 'a day for the freeze, the point of no return and the first shift');
  const [y0, unit] = [30, 4.6];
  const from = m.freeze - 2;
  const Y = (h) => y0 + (h - from) * unit;
  const clock = (h, i) => `${L(m.days[i])} ${String(h % 24).padStart(2, '0')}:00`;
  const end = m.ponr + m.restore;
  const out = [line(62, Y(from), 62, Y(m.shift) + 8, 'mc-axis')];
  out.push(rect(56, Y(m.freeze), 12, Y(m.ponr) - Y(m.freeze), 'mc-go', 3), rect(56, Y(m.ponr), 12, Y(m.shift) - Y(m.ponr), 'mc-wait', 3));
  [[m.freeze, L(m.freezeName)], [m.ponr, L(m.ponrName)], [m.shift, L(m.shiftName)]].forEach(([h, name], i) => {
    out.push(line(50, Y(h), 74, Y(h), 'mc-stop'), ...bold(90, Y(h), name, { anchor: 'start', width: 206 }));
    out.push(...small(46, Y(h), clock(h, i), { anchor: 'end', width: 46, cls: i === 1 ? 'mc-b' : 'mc-m' }));
  });
  out.push(...text(90, Y((m.freeze + m.ponr) / 2), L(m.back), { anchor: 'start', width: 200 }));
  out.push(rect(72, Y(m.ponr), 8, Y(end) - Y(m.ponr), 'mc-ext', 3));
  out.push(...small(90, (Y(m.ponr) + Y(end)) / 2 + 6, `${L(m.restoreName)}: ${m.restore} ${L(m.hours)}`, { anchor: 'start', width: 170 }));
  out.push(...small(90, (Y(end) + Y(m.shift)) / 2 - 2, `${m.shift - end} ${L(m.hours)} ${L(m.spare)}`, { anchor: 'start', width: 200, cls: 'mc-b' }));
  return [out, r1(Y(m.shift) + 24)];
}

const FIB = [1, 2, 3, 5, 8, 13, 20];
// WSJF: three scores stacked into the cost of delay, divided by the size; the highest goes first.
export function ratio(m, L) {
  need(m.jobs.length === 2, 'two jobs');
  const keys = ['value', 'time', 'risk', 'size'];
  need(m.jobs.every((j) => keys.every((k) => FIB.includes(j[k]))), 'every score is on the scale 1, 2, 3, 5, 8, 13, 20');
  need(keys.every((k) => m.jobs.some((j) => j[k] === 1)), 'the smallest in each column gets a 1');
  const cod = m.jobs.map((j) => j.value + j.time + j.risk);
  const q = m.jobs.map((j, i) => cod[i] / j.size);
  need(q[0] !== q[1], 'one of the two goes first');
  const first = q[0] > q[1] ? 0 : 1;
  const u = 190 / Math.max(...cod, ...m.jobs.map((j) => j.size));
  const out = [];
  [['mc-node-on', m.value], ['mc-wait', m.time], ['mc-go', m.risk]].forEach(([cls, label], i) => {
    out.push(rect(2, 2 + i * 18, 14, 14, cls, 3), ...small(22, 9 + i * 18, L(label), { anchor: 'start', width: 270 }));
  });
  m.jobs.forEach((j, k) => {
    const y = 60 + k * 140;
    out.push(rect(2, y, 296, 128, k === first ? 'mc-ext-solid' : 'mc-frame', 8), ...bold(12, y + 18, L(j.name), { anchor: 'start', width: 160 }));
    if (k === first) out.push(...bold(288, y + 18, L(m.first), { anchor: 'end', width: 100 }));
    out.push(...small(12, y + 36, L(m.cod), { anchor: 'start', width: 200, cls: 'mc-m' }));
    let x = 12;
    ['value', 'time', 'risk'].forEach((key, i) => { out.push(rect(x, y + 46, j[key] * u, 20, `${['mc-node-on', 'mc-wait', 'mc-go'][i]} mc-bar`, 2)); x += j[key] * u; });
    out.push(...small(12, y + 80, L(m.size), { anchor: 'start', width: 200, cls: 'mc-m' }), rect(12, y + 90, j.size * u, 14, 'mc-stripe', 2));
    out.push(...text(288, y + 112, `${cod[k]} / ${j.size} = ${short(q[k], L)}`, { anchor: 'end', width: 200, cls: 'mc-big' }));
  });
  return [out, 330];
}

// Three options side by side in time; at each test one falls away.
export function setbased(m, L) {
  need(m.out.length === 2 && m.out[0] !== m.out[1] && m.out.every((i) => i >= 0 && i < 3), 'out: two different options');
  const pick = [0, 1, 2].find((i) => !m.out.includes(i));
  const [y0, pitch, tests] = [66, 64, [130, 220]];
  const out = [];
  tests.forEach((x, k) => out.push(line(x, 30, x, y0 + 2 * pitch + 30, 'mc-dash'), ...bold(x, 16, `${L(m.test)} ${k + 1}`, { width: 90 })));
  [0, 1, 2].forEach((i) => {
    const y = y0 + i * pitch;
    const k = m.out.indexOf(i);
    const x1 = k < 0 ? 286 : tests[k];
    out.push(line(8, y, x1, y, i === pick ? 'mc-arc' : 'mc-stop'), dot(8, y, 4, 'mc-dot-on'));
    out.push(...text(8, y - 14, `${L(m.option)} ${'ABC'[i]}`, { anchor: 'start', width: 110 }));
    if (k < 0) out.push(arrow(296, y, 1, 0, 'mc-head', 13));
    else out.push(path(`M${x1 - 7} ${y - 7}l14 14M${x1 + 7} ${y - 7}l-14 14`, 'mc-run'), ...small(x1 + 12, y - 14, L(m.drop), { anchor: 'start', width: 70, cls: 'mc-m' }));
  });
  const y = y0 + 2 * pitch + 36;
  out.push(...bold(298, y0 + pick * pitch - 26, L(m.pick), { anchor: 'end', width: 72 }));
  return [out, y];
}

// Water, Scrum, Fall: a fixed block, a loop of sprints, a fixed block, each lower than the one before.
export function waterfall(m, L) {
  const out = [];
  const block = (x, y, name, note, cls, on) => out.push(rect(x, y, 170, 64, cls, 8), ...bold(x + 85, y + 19, L(name), { width: 160, cls: on }), ...small(x + 85, y + 43, L(note), { width: 160, cls: on }));
  block(2, 4, m.water, m.waterNote, 'mc-cold', '');
  block(65, 110, m.scrum, m.scrumNote, 'mc-node-on', 'mc-on');
  block(128, 216, m.fall, m.fallNote, 'mc-cold', '');
  out.push(path('M174 36H206V96', 'mc-arc'), arrow(206, 108, 0, 1, 'mc-head', 12));
  out.push(path('M237 142H269V202', 'mc-arc'), arrow(269, 214, 0, 1, 'mc-head', 12));
  out.push(path('M63 142H24V84', 'mc-lost'), arrow(24, 72, 0, -1, 'mc-head-m', 10));
  out.push(path('M17 98l14 14M31 98l-14 14', 'mc-run'));
  out.push(...text(2, 206, L(m.lost), { anchor: 'start', width: 118, cls: 'mc-b' }));
  return [out, 284];
}

// Conway: the talk between three departments, and the three parts of the system they make, in the same pattern.
export function mirror(m, L) {
  const out = [];
  const X = [2, 108, 214];
  const row = (y, word, title) => {
    out.push(...bold(2, y - 14, L(title), { anchor: 'start', width: 200 }));
    X.forEach((x, i) => out.push(rect(x, y, 84, 46, 'mc-cell', 8), ...bold(x + 42, y + 23, `${L(word)} ${'ABC'[i]}`, { width: 84 })));
  };
  row(32, m.dept, m.org);
  out.push(line(86, 55, 108, 55, 'mc-arc'), line(192, 55, 214, 55, 'mc-dash'));
  out.push(...small(97, 94, L(m.much), { width: 100 }), ...small(203, 94, L(m.little), { width: 100 }));
  out.push(line(2, 125, 298, 125, 'mc-thin'));
  row(160, m.part, m.system);
  out.push(line(86, 183, 108, 183, 'mc-arc'), path('M203 154l-6 12 12 10-12 12 12 10-6 14', 'mc-run'));
  out.push(...bold(203, 228, L(m.seam), { width: 80 }));
  return [out, 244];
}

// Three hills in time, their height the value, and the old systems going down: the only dashed line.
export function horizons(m, L) {
  need(m.hills.length === 3, 'three hills');
  const base = 220;
  const hill = (cx, high, spread, cls) => {
    const pts = Array.from({ length: 41 }, (_, i) => cx - 2 * spread + (i * 4 * spread) / 40).filter((x) => x >= 6 && x <= 296)
      .map((x) => [x, base - high * Math.exp(-(((x - cx) / spread) ** 2))]);
    return path(pathOf(pts), cls);
  };
  const out = [...small(2, 10, `${L(m.value)} ↑`, { anchor: 'start', width: 200, cls: 'mc-m' }), line(2, base, 296, base, 'mc-axis'), arrow(299, base, 1, 0, 'mc-head-m', 9)];
  out.push(hill(70, 150, 40, 'mc-curve'), hill(160, 108, 40, 'mc-arc'), hill(246, 66, 36, 'mc-frame'), path('M6 126C40 146 62 186 96 216', 'mc-lost'));
  const marks = [[70, 150, 'mc-dot-on'], [160, 108, 'mc-dot-on'], [246, 66, 'mc-gap']];
  const mark = (x, y, i) => [dot(x, y, 11, marks[i][2]), ...(i < 2 ? [] : [dot(x, y, 11, 'mc-frame')]), ...bold(x, y, String(i + 1), { cls: i < 2 ? 'mc-on' : '' })];
  marks.forEach(([x, high], i) => out.push(...mark(x, base - high, i)));
  out.push(...small(2, base + 16, L(m.now), { anchor: 'start', width: 90, cls: 'mc-m' }), ...small(296, base + 16, `${L(m.time)} →`, { anchor: 'end', width: 90, cls: 'mc-m' }));
  m.hills.forEach((h, i) => out.push(...mark(13, 258 + i * 26, i), ...text(32, 258 + i * 26, L(h), { anchor: 'start', width: 260 })));
  out.push(path('M4 336H24', 'mc-lost'), ...text(32, 336, L(m.old), { anchor: 'start', width: 260 }));
  return [out, 348];
}
