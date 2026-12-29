// The drawings of the model cards of perf.rhythm (meeting rhythm, daily start, monthly review). Data in, plain nodes
// out, like modelshapes.js; labels are {nl, en}. The pencil is modeldraw.js. The data: model-cards-writer.md.
import { need, path, line, rect, arrow, dot, person, tick, down, text } from './modeldraw.js';

const B = 'mc-b';
const ON = 'mc-b mc-on';
const S = { cls: 'mc-s', font: 13 };
const nums = (list, lo, hi) => Array.isArray(list) && list.every((x) => Number.isFinite(x) && x >= lo && x <= hi);
// A box with words in its middle. on: the one that stands out.
const box = (x, y, w, h, label, { on = false, cls = 'mc-cell', words = {} } = {}) => [rect(x, y, w, h, on ? 'mc-cell-on' : cls), ...text(x + w / 2, y + h / 2, label, { width: w - 12, cls: on ? ON : B, ...words })];
// A box with a name and a smaller line below it.
const two = (x, y, w, h, name, note, on) => [rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h * 0.3, name, { width: w - 10, cls: on ? ON : B }), ...text(x + w / 2, y + h * 0.71, note, { width: w - 10, cls: on ? 'mc-s mc-on' : 'mc-s', font: 13 })];
// Met and missed: green with a tick, red with a cross, so that the colour never stands alone.
const yes = (x, y) => path(`M${x - 5} ${y}l4 4l7 -8`, 'mc-stop mc-frame');
const no = (x, y) => path(`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, 'mc-stop mc-frame');
const sign = (ok, x, y) => (ok ? yes(x, y) : no(x, y));
const tone = (ok) => (ok ? 'mc-go' : 'mc-halt');
const signed = (d) => (d > 0 ? `+${d}` : d < 0 ? `−${-d}` : '0');

// Four rhythms side by side; each question stands in the wrong one, and an arrow brings it to the right one.
export function rhythmmove(m, L) {
  need(m.rhythms.length === 4, 'four rhythms');
  const X = (i) => 2 + i * 75;
  const out = [];
  m.rhythms.forEach((r, i) => out.push(...text(X(i) + 35, 18, L(r), { width: 74, cls: B })));
  m.cases.forEach((c, k) => {
    need(c.at !== c.to && [c.at, c.to].every((i) => i >= 0 && i < 4 && Number.isInteger(i)), 'a case moves from one rhythm to another');
    const y = 58 + k * 122;
    const way = Math.sign(c.to - c.at);
    out.push(line(2, y - 20, 298, y - 20, 'mc-thin'), ...text(150, y, L(c.what), { width: 290, cls: B }));
    for (let i = 0; i < 4; i++) out.push(rect(X(i), y + 14, 71, 48, 'mc-zone'));
    out.push(rect(X(c.at) + 5, y + 18, 61, 40, 'mc-ext'), no(X(c.at) + 35, y + 38), rect(X(c.to) + 5, y + 18, 61, 40, 'mc-cell-on'), tick(X(c.to) + 35, y + 38));
    const [a, b] = [X(c.at) + 35 + way * 34, X(c.to) + 35 - way * 34];
    out.push(line(a, y + 38, b - way * 10, y + 38, 'mc-arc'), arrow(b, y + 38, way, 0, 'mc-head', 13));
    const first = c.at === 0;
    out.push(...text(first ? 8 : X(c.at) + 35, y + 76, L(c.so), { width: 140, anchor: first ? 'start' : 'middle' }));
  });
  return [out, 268];
}

// Three levels of meetings: a problem goes up on the left, the decision comes back on the right.
export function rhythmcascade(m, L) {
  need(m.levels.length === 3, 'three levels');
  const out = [];
  m.levels.forEach((l, i) => out.push(...two(40, 2 + i * 86, 220, 68, L(l.name), L(l.when), i === 0)));
  out.push(line(18, 234, 18, 20, 'mc-arc'), arrow(18, 8, 0, -1, 'mc-head', 13));
  out.push(line(282, 8, 282, 222, 'mc-dash'), arrow(282, 236, 0, 1, 'mc-head-on', 13));
  out.push(...text(2, 262, L(m.up), { width: 144, anchor: 'start', cls: B }), ...text(298, 262, L(m.back), { width: 136, anchor: 'end', cls: B }));
  return [out, 292];
}

// The manager chairs all the time; your own part gets smaller until you are gone.
export function rhythmfade(m, L) {
  need(m.times.length === 3 && m.mine.length === 3, 'three moments');
  const out = [];
  m.times.forEach((t, i) => out.push(...text(50 + i * 100, 18, L(t), { width: 96, cls: B })));
  out.push(...box(2, 40, 296, 54, L(m.manager), { on: true }), ...text(2, 116, `${L(m.you)}:`, { width: 100, anchor: 'start', cls: B }));
  [110, 56].forEach((h, i) => out.push(...box(2 + i * 100, 240 - h, 96, h, L(m.mine[i]))));
  out.push(...box(202, 184, 96, 56, L(m.mine[2]), { cls: 'mc-lost' }), line(2, 244, 298, 244, 'mc-axis'), arrow(298, 244, 1, 0, 'mc-head-m'));
  return [out, 252];
}

// Counts per week: the work is done halfway, and only the weeks after it show whether it worked.
export function rhythmdone(m, L) {
  need(m.before.length === 4 && m.after.length === 4 && nums([...m.before, ...m.after], 1, 8), 'four weeks before and four after, from 1 to 8');
  need(Math.max(...m.after.slice(1)) < Math.min(...m.before), 'after the action the count is lower than before');
  const out = [...text(2, 12, L(m.y), { width: 290, anchor: 'start', cls: 'mc-m' })];
  const X = (i) => 4 + i * 34 + (i > 3 ? 24 : 0);
  [...m.before, ...m.after].forEach((v, i) => out.push(rect(X(i), 200 - v * 14, 30, v * 14, i > 4 ? 'mc-cell-on' : 'mc-cell', 2), ...text(X(i) + 15, 200 - v * 14 + 11, String(v), { cls: i > 4 ? 'mc-s mc-on' : 'mc-s', font: 13 })));
  out.push(line(2, 200, 298, 200, 'mc-axis'), line(150, 74, 150, 214, 'mc-stop'));
  out.push(...text(150, 42, L(m.done.name), { cls: B }), ...text(150, 60, L(m.done.note), { width: 180, ...S }));
  out.push(line(158, 100, 210, 100, 'mc-dash'), arrow(222, 100, 1, 0, 'mc-head-on', 11), ...text(228, 100, L(m.wait), { width: 70, anchor: 'start', cls: 'mc-m' }));
  out.push(path('M200 208V216H296V208M248 216V226', 'mc-arc'), ...two(122, 228, 176, 58, L(m.worked.name), L(m.worked.note), true));
  return [out, 288];
}

// A list of four actions, each with what happens to its line: it stays, gets a new step, is struck out or leaves the list.
export function rhythmlist(m, L) {
  need(m.items.length === 4, 'four lines on the list');
  const out = [rect(2, 2, 212, 336, 'mc-frame'), ...text(14, 20, L(m.title), { width: 190, anchor: 'start', cls: 'mc-m mc-b' }), line(12, 36, 204, 36, 'mc-thin')];
  m.items.forEach((t, i) => {
    const y = 42 + i * 72;
    if (i) out.push(line(12, y - 2, 204, y - 2, 'mc-thin'));
    out.push(...text(14, y + 14, L(t.name), { width: 190, anchor: 'start', cls: B }), ...text(14, y + 32, L(t.note), { width: 190, anchor: 'start', ...S }));
    const r = y + 52;
    if (i === 1) out.push(line(14, r, 88, r, 'mc-rule'), no(51, r), arrow(108, r, 1, 0, 'mc-head', 10), line(116, r, 202, r, 'mc-spine'));
    else out.push(line(14, r, i === 3 ? 176 : 202, r, i === 0 || i === 3 ? 'mc-spine' : 'mc-rule'));
    if (i === 2) out.push(no(108, r));
    if (i === 3) out.push(line(180, r, 216, r, 'mc-arc'), arrow(228, r, 1, 0, 'mc-head', 13), ...box(231, r - 26, 67, 52, L(m.away), { on: true, words: { width: 66 } }));
  });
  return [out, 340];
}

// The open hours cut into the weeks they take; a new action can only follow after them.
export function rhythmhours(m, L) {
  const weeks = m.open / m.per;
  need(Number.isInteger(weeks) && weeks >= 2 && weeks <= 4, 'the open hours fill 2 to 4 whole weeks');
  const w = (296 - weeks * 4) / (weeks + 1);
  const X = (i) => 2 + i * (w + 4);
  const out = [...text((X(weeks) - 2) / 2, 14, `${L(m.openName)}: ${m.open} ${L(m.unit)}`, { width: 230, cls: B }), path(`M4 40V32H${X(weeks) - 6}V40`, 'mc-line')];
  for (let i = 0; i <= weeks; i++) {
    out.push(...(i < weeks ? box(X(i), 48, w, 100, `${m.per} ${L(m.unit)}`, { on: true, words: { width: w } }) : box(X(i), 48, w, 100, L(m.newName), { cls: 'mc-ext', words: { width: w, cls: 'mc-b mc-s', font: 13 } })));
    out.push(...text(X(i) + w / 2, 164, `${L(m.week)} ${i + 1}`, { width: w + 4, ...S }));
  }
  return [out, 176];
}

// One month on a line, twice: between the numbers and the latest day lies the room to decide, and two ways to get there.
export function rhythmwindow(m, L) {
  need(m.ways.length === 2, 'two ways');
  const out = [rect(92, 38, 116, 218, 'mc-band', 0), line(92, 32, 92, 258, 'mc-stop'), line(208, 32, 208, 258, 'mc-stop')];
  out.push(...text(80, 16, L(m.ready), { width: 130, cls: B }), ...text(220, 16, L(m.last), { width: 130, cls: B }));
  out.push(...text(46, 60, L(m.early), { width: 84, cls: 'mc-m' }), ...text(150, 60, L(m.here), { width: 112, cls: B }), ...text(254, 60, L(m.late), { width: 84, cls: 'mc-m' }));
  m.ways.forEach((w, i) => {
    const y = 134 + i * 92;
    out.push(line(2, y, 298, y, 'mc-axis'), ...text(150, y - 30, L(w), { width: 112, cls: B }), dot(150, y, 9, 'mc-dot-on'));
    if (i) [10, 80, 220, 290].forEach((x) => out.push(dot(x, y, 7, 'mc-ghost')));
    else out.push(dot(40, y, 9, 'mc-ghost'), line(53, y, 124, y, 'mc-arc'), arrow(137, y, 1, 0, 'mc-head', 13));
  });
  return [out, 260];
}

// The opening line in three pieces, in one speech bubble; at the second one the voice goes down.
export function rhythmopen(m, L) {
  need(m.pieces.length === 3, 'three pieces');
  const out = [rect(2, 2, 296, 270, 'mc-frame', 14), path('M40 272L30 300L70 272', 'mc-frame')];
  const hs = [74, 98, 74];
  let y = 8;
  m.pieces.forEach((p, i) => {
    out.push(rect(10, y, 280, hs[i], i === 2 ? 'mc-cell-on' : 'mc-cell'), ...text(150, y + 20, L(p.name), { width: 260, cls: i === 2 ? 'mc-s mc-on' : 'mc-s', font: 13 }));
    out.push(...text(150, y + 48, `“${L(p.say)}”`, { width: 268, cls: i === 2 ? ON : B }));
    if (i === 1) out.push(...text(136, y + 76, L(m.voice), { width: 150, cls: 'mc-m' }), line(196, y + 66, 218, y + 78, 'mc-arc'), arrow(228, y + 84, 22, 12, 'mc-head', 12));
    y += hs[i] + 6;
  });
  return [out, 302];
}

// A question that nobody answers: five counts of silence, then one person, then on.
export function rhythmsilence(m, L) {
  const out = [rect(40, 2, 220, 40, 'mc-frame', 14), path('M80 42L72 56L100 42', 'mc-frame'), ...text(150, 22, L(m.ask), { width: 200, cls: B })];
  out.push(...text(150, 74, L(m.count), { width: 280, cls: B }));
  for (let i = 0; i < 5; i++) out.push(dot(42 + i * 54, 108, 16, 'mc-ghost'), ...text(42 + i * 54, 108, String(i + 1), { cls: B }));
  for (let i = 0; i < 5; i++) out.push(...person(42 + i * 54, 160, i === 3 ? 'mc-head' : 'mc-head-m'));
  out.push(path('M196 182L204 174L212 182', 'mc-arc'), ...box(2, 182, 296, 56, L(m.one), { on: true }), ...down(150, 240, 262), ...box(60, 266, 180, 42, L(m.on)));
  return [out, 310];
}

// Parking: the meeting goes on, the subject leaves it with two people. An urgent one leaves at once.
export function rhythmpark(m, L) {
  const crew = (x, y, list) => list.flatMap(([dx, dy, on]) => person(x + dx, y + dy, on ? 'mc-head' : 'mc-head-m'));
  const out = [rect(2, 2, 136, 150, 'mc-frame', 14), ...text(70, 24, L(m.start), { width: 126, cls: B })];
  out.push(rect(20, 48, 100, 28, 'mc-cell-on', 4), ...text(70, 62, L(m.topic), { width: 96, cls: ON }), ...crew(2, 0, [[26, 100], [52, 100], [78, 100], [104, 100], [40, 130], [90, 130]]));
  out.push(line(124, 62, 182, 62, 'mc-arc'), arrow(194, 62, 1, 0, 'mc-head', 13));
  out.push(rect(198, 22, 100, 130, 'mc-ext', 14), ...text(248, 62, L(m.moment), { width: 90, cls: B }), ...crew(198, 0, [[36, 122, 1], [64, 122, 1]]));
  out.push(...box(2, 176, 136, 64, L(m.urgent), { cls: 'mc-halt' }), line(142, 208, 182, 208, 'mc-arc'), arrow(194, 208, 1, 0, 'mc-head', 13));
  out.push(rect(198, 176, 100, 64, 'mc-cell'), ...text(248, 192, L(m.now), { width: 90, cls: B }), ...crew(198, 0, [[36, 220, 1], [64, 220, 1]]));
  return [out, 242];
}

// An action fills three boxes; in a vague line one says nothing and one stays empty.
export function rhythmaction(m, L) {
  need(m.slots.length === 3 && m.good.length === 3 && m.vague.length === 2, 'three slots, a good line of three and a vague one of two');
  const out = [];
  m.slots.forEach((p, i) => {
    const x = 2 + i * 100;
    out.push(rect(x, 2, 96, 80, 'mc-cell-on'), ...text(x + 48, 64, L(p), { width: 92, cls: ON }));
    if (i === 0) out.push(...person(x + 48, 30, 'mc-head-bone'));
    else if (i === 1) out.push(tick(x + 47, 28));
    else out.push(dot(x + 48, 28, 15, 'mc-head-bone'), line(x + 48, 28, x + 48, 18, 'mc-bone'), line(x + 48, 28, x + 56, 32, 'mc-bone'));
    out.push(...box(x, 88, 96, 62, L(m.good[i])));
    out.push(...(i < 2 ? box(x, 174, 96, 62, L(m.vague[i]), { cls: 'mc-lost' }) : [rect(x, 174, 96, 62, 'mc-lost'), ...text(x + 48, 205, '?', { cls: 'mc-big mc-m' })]));
  });
  out.push(...text(150, 256, L(m.no), { width: 260, cls: 'mc-m mc-b' }));
  return [out, 268];
}

// Two teams with as many problems: in one nothing goes up to the manager, in the other everything does.
export function rhythmends(m, L) {
  need(m.ends.length === 2, 'two teams');
  const out = [];
  m.ends.forEach((e, i) => {
    const x = 2 + i * 150;
    out.push(...text(x + 73, 18, L(e.head), { width: 144, cls: B }), ...box(x, 40, 146, 36, L(m.up)), ...box(x, 156, 146, 36, L(m.team)));
    for (let k = 0; k < 4; k++) {
      const px = x + 25 + k * 32;
      out.push(dot(px, 142, 7, 'mc-dot-on'));
      if (i) out.push(line(px, 132, px, 92, 'mc-arc'), arrow(px, 80, 0, -1, 'mc-head', 12));
    }
    out.push(...text(x + 73, 234, L(e.maybe), { width: 138 }));
  });
  out.push(line(150, 34, 150, 268, 'mc-thin'));
  return [out, 272];
}

// Two teams: the bars that run across both are the same, the loose boxes are their own.
export function rhythmspan(m, L) {
  need(m.teams.length === 2 && m.same.length === 3 && m.own.length === 2 && m.own.every((o) => o.length === 2), 'two teams, three things the same, two of their own');
  const out = [];
  m.teams.forEach((t, i) => out.push(rect(2 + i * 150, 2, 146, 298, 'mc-zone'), ...text(75 + i * 150, 22, L(t), { width: 140, cls: B })));
  m.same.forEach((s, i) => out.push(...box(10, 42 + i * 52, 280, 46, L(s), { on: true })));
  m.own.forEach((pair, k) => pair.forEach((o, i) => out.push(...box(10 + i * 150, 202 + k * 48, 130, 42, L(o), { cls: 'mc-ext' }))));
  return [out, 302];
}

// Weeks that go up and down, one of them better than the last, and the falling line through all of them.
export function rhythmtrend(m, L) {
  const v = m.values;
  need(v.length >= 12 && nums(v, 0, 100), 'at least 12 values from 0 to 100');
  const n = v.length;
  const at = n - 1;
  need(v[at] > v[at - 1], 'the last week is better than the one before');
  const X = (i) => 14 + (i * 272) / (n - 1);
  const Y = (a) => 250 - a * 2;
  const mx = (n - 1) / 2;
  const my = v.reduce((a, b) => a + b, 0) / n;
  const slope = v.reduce((a, b, i) => a + (i - mx) * (b - my), 0) / v.reduce((a, b, i) => a + (i - mx) ** 2, 0);
  need(slope < 0, 'the line falls slowly');
  const out = [...text(2, 12, L(m.y), { width: 290, anchor: 'start', cls: 'mc-m' })];
  out.push(rect(X(at - 1) - 8, 56, X(at) - X(at - 1) + 16, 194, 'mc-zone', 6), ...text(296, 42, L(m.week), { width: 180, anchor: 'end', cls: B }));
  out.push(line(14, 250, 292, 250, 'mc-axis'), arrow(298, 250, 1, 0, 'mc-head-m'), path(`M${v.map((a, i) => `${Math.round(X(i))} ${Math.round(Y(a))}`).join('L')}`, 'mc-run'));
  v.forEach((a, i) => out.push(dot(Math.round(X(i)), Math.round(Y(a)), i === at ? 6 : 3, i === at ? 'mc-dot-on' : 'mc-run-dot')));
  out.push(line(X(0), Y(my - slope * mx), X(n - 1), Y(my + slope * mx), 'mc-dash'), ...text(286, 268, L(m.x), { width: 120, anchor: 'end', cls: 'mc-m' }));
  out.push(line(14, 216, 42, 216, 'mc-dash'), ...text(50, 216, L(m.trend), { width: 230, anchor: 'start', cls: B }));
  return [out, 278];
}

// Above or below plan: each month on its own, and below it everything since January together.
export function rhythmrun(m, L) {
  need(m.actual.length >= 3 && m.actual.length <= 6 && nums(m.actual, 0, 999) && m.target > 0, 'three to six months');
  const each = m.actual.map((a) => a - m.target);
  const sum = each.map((_, i) => each.slice(0, i + 1).reduce((a, b) => a + b, 0));
  need(each[each.length - 1] > 0 && sum[sum.length - 1] < 0, 'the last month is green and the year is red');
  need([...each, ...sum].every((d) => Math.abs(d) <= 6), 'at most 6 from the plan');
  const w = 222 / each.length;
  const out = [...text(2, 12, L(m.goal), { width: 290, anchor: 'start', cls: 'mc-m' })];
  const row = (list, zero, name, end) => {
    out.push(...text(2, zero - 54, L(name), { width: 290, anchor: 'start', cls: B }), line(2, zero, 298, zero, 'mc-axis'));
    list.forEach((d, i) => {
      const x = 2 + i * w;
      const h = Math.abs(d) * 9;
      if (d) out.push(rect(x + 3, d > 0 ? zero - h : zero, w - 8, h, tone(d > 0), 2));
      out.push(...text(x + w / 2 - 1, d > 0 ? zero - h - 10 : zero + h + 10, signed(d), { cls: B }));
    });
    const ok = list[list.length - 1] > 0;
    out.push(rect(232, ok ? zero - 32 : zero + 6, 66, 26, tone(ok), 4), ...text(258, ok ? zero - 19 : zero + 19, L(end), { width: 50, cls: B }), sign(ok, 288, ok ? zero - 19 : zero + 19));
  };
  row(each, 92, m.month, m.green);
  row(sum, 218, m.year, m.red);
  return [out, 292];
}

// The bowling chart of one goal: plan and actual per month in green or red, and the year to date.
export function rhythmbowl(m, L) {
  need(m.actual.length >= 1 && m.actual.length <= 6 && nums(m.actual, 0, 99) && m.target > 0, 'one to six months so far');
  const out = [...text(2, 14, L(m.goal), { width: 290, anchor: 'start', cls: B })];
  for (let half = 0; half < 2; half++) {
    const y = 34 + half * 92;
    out.push(...text(2, y + 38, L(m.plan), { width: 68, anchor: 'start', ...S }), ...text(2, y + 68, L(m.real), { width: 68, anchor: 'start', ...S }));
    for (let i = 0; i < 6; i++) {
      const at = half * 6 + i;
      const x = 72 + i * 38;
      const value = m.actual[at];
      const known = value !== undefined;
      const met = known && value >= m.target;
      out.push(...text(x + 18, y + 10, String(at + 1), { cls: 'mc-s mc-m', font: 13 }), rect(x, y + 24, 36, 28, 'mc-lane', 3), ...text(x + 18, y + 38, String(m.target), { width: 36, ...S }));
      out.push(rect(x, y + 54, 36, 28, known ? tone(met) : 'mc-lane', 3));
      if (known) out.push(...text(x + 11, y + 68, String(value), { width: 36, cls: 'mc-b mc-s', font: 13 }), sign(met, x + 28, y + 68));
    }
  }
  const sum = m.actual.reduce((a, b) => a + b, 0);
  const planned = m.target * m.actual.length;
  const ok = sum >= planned;
  out.push(rect(2, 222, 296, 46, tone(ok)), ...text(140, 245, `${L(m.ytd)}: ${sum} ${L(m.of)} ${planned}`, { width: 250, cls: B }), sign(ok, 278, 245));
  [[false, m.red, 2], [true, m.green, 160]].forEach(([good, label, x]) => out.push(rect(x, 279, 18, 18, tone(good), 3), sign(good, x + 9, 288), ...text(x + 25, 288, L(label), { width: 130, anchor: 'start', ...S })));
  return [out, 300];
}

// Lines of the board: the missed one and the one that looks too good are talked about, the rest is skipped.
export function rhythmsieve(m, L) {
  const out = [];
  m.rows.forEach((kind, i) => {
    need(['red', 'green', 'odd'].includes(kind), 'a row is red, green or odd');
    const y = 2 + i * 56;
    const talk = kind !== 'green';
    out.push(rect(2, y, 184, 48, tone(kind !== 'red')), sign(kind !== 'red', 20, y + 24), ...text(36, y + 24, L(m[kind]), { width: 146, anchor: 'start', cls: talk ? B : '' }));
    if (kind === 'odd') out.push(rect(2, y, 184, 48, 'mc-range'));
    if (talk) out.push(line(190, y + 24, 202, y + 24, 'mc-arc'), arrow(212, y + 24, 1, 0, 'mc-head', 10), ...text(256, y + 24, L(m.talk), { width: 86, cls: B }));
    else out.push(...text(256, y + 24, L(m.skip), { width: 86, cls: 'mc-m' }));
  });
  return [out, m.rows.length * 56 - 4];
}

// Three charts of a red line: too few points, enough points between the limits, and one point outside them.
export function rhythmsignals(m, L) {
  need(m.charts.length === 3 && m.charts.every((c) => nums(c.values, 0, 100)), 'three charts with values from 0 to 100');
  const [lo, hi] = m.limits;
  const outside = m.charts.map((c) => c.values.filter((v) => v < lo || v > hi).length);
  need(m.charts[0].values.length < 10 && m.charts.slice(1).every((c) => c.values.length >= 10), 'too few points first, then ten or more');
  need(outside[1] === 0 && outside[2] === 1, 'the second chart stays between the limits, the third has one point outside');
  const out = [];
  m.charts.forEach((c, k) => {
    const y = 2 + k * 104;
    const Y = (v) => y + 90 - v * 0.84;
    const X = (i) => 14 + i * (132 / 11);
    const wild = (v) => k === 2 && (v < lo || v > hi);
    out.push(rect(2, y, 156, 96, 'mc-lane'));
    if (k) out.push(line(6, Y(lo), 154, Y(lo), 'mc-dash'), line(6, Y(hi), 154, Y(hi), 'mc-dash'));
    out.push(path(`M${c.values.map((v, i) => `${X(i)} ${Math.round(Y(v))}`).join('L')}`, 'mc-run'));
    c.values.forEach((v, i) => out.push(dot(X(i), Y(v), wild(v) ? 6 : 3, wild(v) ? 'mc-head-rich' : 'mc-run-dot')));
    out.push(...text(168, y + 32, L(c.name), { width: 130, anchor: 'start', cls: B }), ...text(168, y + 72, L(c.note), { width: 130, anchor: 'start', ...S }));
  });
  out.push(line(6, 326, 34, 326, 'mc-dash'), ...text(42, 326, L(m.limit), { width: 240, anchor: 'start', ...S }));
  return [out, 338];
}

// Halfway the year: the goal, where this pace ends, and the four ways as what each of them moves.
export function rhythmways(m, L) {
  need(m.ways.length === 4, 'four ways');
  const out = [line(14, 252, 292, 252, 'mc-axis'), arrow(298, 252, 1, 0, 'mc-head-m'), line(150, 246, 150, 258, 'mc-axis'), ...text(150, 270, L(m.now), { ...S })];
  const no4 = (n, x, y) => [dot(x, y, 11, 'mc-dot-on'), ...text(x, y, String(n), { cls: ON })];
  out.push(line(14, 56, 286, 56, 'mc-spine'), ...text(286, 38, L(m.goal), { width: 100, anchor: 'end', cls: B }));
  out.push(line(14, 246, 150, 184, 'mc-curve'), line(150, 184, 286, 122, 'mc-dash'), ...text(286, 178, L(m.pace), { width: 100, anchor: 'end', cls: B }));
  out.push(line(196, 156, 196, 88, 'mc-arc'), arrow(196, 74, 0, -1, 'mc-head', 13), ...no4(1, 170, 100), ...no4(2, 170, 130));
  out.push(...no4(3, 274, 148), line(60, 66, 60, 100, 'mc-arc'), arrow(60, 114, 0, 1, 'mc-head', 13), ...no4(4, 86, 88));
  m.ways.forEach((w, i) => { const [x, y] = [14 + (i % 2) * 156, 300 + (i > 1 ? 36 : 0)]; out.push(...no4(i + 1, x, y), ...text(x + 17, y, L(w), { width: 126, anchor: 'start', cls: 'mc-b mc-s', font: 13 })); });
  return [out, 350];
}

// A goal that changes in the open: from that day the new line counts, and the old one stays on the page.
export function rhythmrevise(m, L) {
  need(nums([m.was, m.now], 1, 60) && m.was - m.now >= 8, 'two goals from 1 to 60, the new one at least 8 lower');
  const Y = (v) => 236 - v * 3.4;
  const out = [line(14, 236, 292, 236, 'mc-axis'), arrow(298, 236, 1, 0, 'mc-head-m'), ...text(292, 252, L(m.x), { width: 100, anchor: 'end', cls: 'mc-m' })];
  out.push(line(14, Y(m.was), 150, Y(m.was), 'mc-spine'), line(150, Y(m.was), 292, Y(m.was), 'mc-lost'), line(150, Y(m.was), 150, 236, 'mc-stop'), line(150, Y(m.now), 292, Y(m.now), 'mc-spine'));
  out.push(...text(14, Y(m.was) - 16, `${L(m.oldName)}: ${m.was}`, { width: 200, anchor: 'start', cls: B }), ...text(292, Y(m.now) + 18, `${L(m.newName)}: ${m.now}`, { width: 136, anchor: 'end', cls: B }));
  out.push(...box(72, 162, 156, 44, L(m.why), { cls: 'mc-ext-solid' }));
  return [out, 262];
}

// People move from one crew to another: what stays undone on one side, what it brings on the other.
export function rhythmshift(m, L) {
  const out = [];
  [[2, m.from], [168, m.to]].forEach(([x, name]) => out.push(rect(x, 2, 130, 104, 'mc-frame', 10), ...text(x + 65, 22, L(name), { width: 120, cls: B })));
  [28, 52, 78, 102].forEach((x, i) => out.push(...person(2 + x, 70, i > 1 ? 'mc-lost' : 'mc-head-m'), ...person(168 + x, 70, i < 2 ? 'mc-head' : 'mc-head-m')));
  out.push(line(116, 88, 158, 88, 'mc-gap'), path('M94 88Q150 120 194 94', 'mc-arc'), arrow(202, 88, 9, -7, 'mc-head', 13));
  out.push(...down(67, 112, 138), ...down(233, 112, 138));
  out.push(rect(2, 142, 130, 92, 'mc-lost'), ...text(67, 172, L(m.lies), { width: 118, cls: B }), ...text(67, 212, L(m.until), { width: 118, ...S }), ...box(168, 142, 130, 92, L(m.gain), { on: true }));
  return [out, 236];
}

// Judging an earlier decision: the question goes back to what was known then, not to how it turned out.
export function rhythmback(m, L) {
  need(m.line.length === 3 && m.answers.length === 4, 'three moments and four answers');
  const out = [];
  m.line.forEach((t, i) => out.push(...box(2 + i * 104, 2, 88, 50, L(t), { on: i === 0, words: { width: 86, cls: i ? 'mc-b mc-s' : 'mc-b mc-s mc-on', font: 13 } }), ...(i ? [arrow(2 + i * 104 - 2, 27, 1, 0, 'mc-head-m', 11)] : [])));
  out.push(line(46, 100, 46, 70, 'mc-arc'), arrow(46, 56, 0, -1, 'mc-head', 13), line(254, 100, 254, 56, 'mc-lost'), rect(242, 68, 24, 22, 'mc-gap', 0), no(254, 79));
  out.push(...box(2, 102, 296, 56, L(m.ask), { on: true }), ...down(150, 160, 184));
  m.answers.forEach((a, i) => out.push(...box(2 + (i % 2) * 150, 188 + (i > 1 ? 50 : 0), 146, 44, L(a))));
  return [out, 284];
}
