// The drawings of the model cards of perf.rhythm (meeting rhythm, daily start, monthly review). Data in, plain nodes
// out, like modelshapes.js; labels are {nl, en}. The pencil is modeldraw.js.
import { need, el, path, line, rect, arrow, dot, person, tick, down, text } from './modeldraw.js';

const B = 'mc-b';
const ON = 'mc-b mc-on';
const S = { cls: 'mc-s', font: 13 };
// A box with words in its middle. on: the one that stands out.
const box = (x, y, w, h, label, { on = false, cls = 'mc-cell', words = {} } = {}) => [rect(x, y, w, h, on ? 'mc-cell-on' : cls), ...text(x + w / 2, y + h / 2, label, { width: w - 12, cls: on ? ON : B, ...words })];
// A box with a name and a smaller line below it.
const two = (x, y, w, h, name, note, on) => [rect(x, y, w, h, on ? 'mc-cell-on' : 'mc-cell'), ...text(x + w / 2, y + h * 0.3, name, { width: w - 10, cls: on ? ON : B }), ...text(x + w / 2, y + h * 0.71, note, { width: w - 10, cls: on ? 'mc-s mc-on' : 'mc-s', font: 13 })];

// Two questions that stand in the wrong meeting, and the one way to move them.
export function rhythmmove(m, L) {
  const out = [];
  m.cases.forEach((c, i) => {
    const y = 2 + i * 108;
    out.push(...box(2, y, 126, 62, L(c.what)), arrow(168, y + 31, 1, 0, 'mc-head', 13), line(132, y + 31, 157, y + 31, 'mc-arc'));
    out.push(...box(172, y, 126, 62, L(c.where), { cls: 'mc-ext' }), ...text(235, y + 80, L(c.so), { width: 126, cls: 'mc-m mc-b' }));
  });
  out.push(...down(150, 202, 236), ...box(2, 240, 296, 52, L(m.move), { on: true }));
  return [out, 294];
}

// Three levels of meetings: a problem goes up on the left, the decision comes back on the right.
export function rhythmcascade(m, L) {
  need(m.levels.length === 3, 'three levels');
  const out = [];
  m.levels.forEach((l, i) => out.push(...two(40, 2 + i * 86, 220, 68, L(l.name), L(l.when), i === 0)));
  out.push(line(18, 234, 18, 20, 'mc-arc'), arrow(18, 8, 0, -1, 'mc-head', 13));
  out.push(line(282, 8, 282, 222, 'mc-dash'), arrow(282, 236, 0, 1, 'mc-head-on', 13));
  out.push(...text(2, 262, `↑ ${L(m.up)}`, { width: 144, anchor: 'start', cls: B }), ...text(298, 262, `↓ ${L(m.back)}`, { width: 136, anchor: 'end', cls: B }));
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

// Done is one thing; only a later look shows whether it worked.
export function rhythmdone(m, L) {
  const out = [...box(70, 2, 160, 42, L(m.action)), ...down(150, 46, 72)];
  out.push(...two(20, 76, 260, 66, L(m.done.name), L(m.done.note)), ...down(150, 146, 208, 'mc-dash', 'mc-head-on'));
  out.push(...text(162, 174, L(m.wait), { width: 130, anchor: 'start', cls: 'mc-m' }), ...two(20, 212, 260, 66, L(m.worked.name), L(m.worked.note), true));
  return [out, 280];
}

// The open hours cut into the weeks they take, and a new action that does not fit in.
export function rhythmhours(m, L) {
  const weeks = m.open / m.per;
  need(Number.isInteger(weeks) && weeks >= 2 && weeks <= 5, 'the open hours fill 2 to 5 whole weeks');
  const w = (296 - (weeks - 1) * 4) / weeks;
  const out = [...text(150, 14, `${L(m.openName)}: ${m.open} ${L(m.unit)}`, { width: 290, cls: B })];
  for (let i = 0; i < weeks; i++) {
    const x = 2 + i * (w + 4);
    out.push(rect(x, 32, w, 64, 'mc-cell-on'), ...text(x + w / 2, 64, `${m.per} ${L(m.unit)}`, { width: w, cls: ON }));
    out.push(...text(x + w / 2, 112, `${L(m.week)} ${i + 1}`, { width: w, cls: 'mc-s', font: 13 }));
  }
  out.push(...box(70, 144, 160, 48, L(m.newName), { cls: 'mc-ext' }), ...down(150, 194, 224), ...box(2, 228, 296, 58, L(m.ask)));
  return [out, 288];
}

// One month on a line: the figures are ready, the decision has a last day, and now it falls after both.
export function rhythmwindow(m, L) {
  const out = [...text(62, 18, L(m.ready), { width: 120, cls: B }), ...text(198, 18, L(m.last), { width: 120, cls: B })];
  out.push(line(2, 74, 298, 74, 'mc-axis'), rect(62, 50, 136, 48, 'mc-cell-on'), ...text(130, 74, L(m.here), { width: 124, cls: ON }));
  out.push(line(62, 34, 62, 108, 'mc-stop'), line(198, 34, 198, 108, 'mc-stop'), dot(262, 74, 8, 'mc-dot-on'), ...text(258, 112, L(m.late), { width: 76, cls: 'mc-m mc-b' }));
  m.ways.forEach((w, i) => out.push(...two(2 + i * 150, 158, 146, 104, L(w.name), L(w.note))));
  return [out, 264];
}

// The first sentence in three pieces, in one speech bubble.
export function rhythmopen(m, L) {
  need(m.pieces.length === 3, 'three pieces');
  const out = [rect(2, 2, 296, 246, 'mc-frame', 14), path('M40 248L30 276L70 248', 'mc-frame')];
  m.pieces.forEach((p, i) => {
    const y = 8 + i * 79;
    out.push(rect(10, y, 280, 74, i === 2 ? 'mc-cell-on' : 'mc-cell'), ...text(150, y + 20, L(p.name), { width: 260, cls: i === 2 ? 'mc-s mc-on' : 'mc-s', font: 13 }));
    out.push(...text(150, y + 48, `“${L(p.say)}”`, { width: 268, cls: i === 2 ? ON : B }));
  });
  out.push(...text(288, 266, `${L(m.voice)} ↓`, { width: 200, anchor: 'end', cls: 'mc-m' }));
  return [out, 280];
}

// An action has three parts; a vague line has none of them.
export function rhythmaction(m, L) {
  need(m.slots.length === 3, 'three slots');
  const out = [];
  m.slots.forEach((p, i) => {
    const x = 2 + i * 100;
    out.push(rect(x, 2, 96, 86, 'mc-cell-on'), ...text(x + 48, 68, L(p), { width: 92, cls: ON }));
    if (i === 0) out.push(...person(x + 48, 30, 'mc-head-bone'));
    else if (i === 1) out.push(tick(x + 47, 28));
    else out.push(dot(x + 48, 30, 15, 'mc-head-bone'), line(x + 48, 30, x + 48, 20, 'mc-bone'), line(x + 48, 30, x + 56, 34, 'mc-bone'));
  });
  out.push(rect(40, 108, 220, 46, 'mc-lost'), ...text(150, 131, `“${L(m.vague)}”`, { width: 210 }), ...text(150, 172, L(m.no), { width: 260, cls: 'mc-m mc-b' }));
  out.push(...down(150, 190, 222), ...box(2, 226, 296, 52, L(m.next)));
  return [out, 280];
}

// Two ends of one scale: nothing goes up, or everything does.
export function rhythmends(m, L) {
  need(m.ends.length === 2, 'two ends');
  const out = [line(30, 16, 270, 16, 'mc-spine'), dot(30, 16, 9, 'mc-dot-on'), dot(270, 16, 9, 'mc-dot-on')];
  m.ends.forEach((e, i) => {
    const x = 2 + i * 150;
    out.push(...text(x + 73, 52, L(e.head), { width: 140, cls: B }), rect(x, 76, 146, 92, 'mc-cell'), ...text(x + 73, 122, L(e.maybe), { width: 134 }));
    out.push(...down(x + 73, 170, 196), ...box(x, 200, 146, 92, L(e.act), { on: true }));
  });
  return [out, 294];
}

// Weeks that go up and down, and the straight line through them that only months show.
export function rhythmtrend(m, L) {
  const v = m.values;
  need(v.length >= 12 && v.every((x) => x >= 0 && x <= 100), 'at least 12 values from 0 to 100');
  const X = (i) => 14 + (i * 272) / (v.length - 1);
  const Y = (a) => 190 - a * 1.4;
  const n = v.length;
  const mx = (n - 1) / 2;
  const my = v.reduce((a, b) => a + b, 0) / n;
  const slope = v.reduce((a, b, i) => a + (i - mx) * (b - my), 0) / v.reduce((a, b, i) => a + (i - mx) ** 2, 0);
  need(slope < 0, 'the line falls slowly');
  const out = [rect(X(8) - 6, 30, X(9) - X(8) + 12, 164, 'mc-zone', 6), ...text(X(8.5), 16, `${L(m.week)} ↓`, { width: 110, cls: B })];
  out.push(line(14, 194, 292, 194, 'mc-axis'), path(`M${v.map((a, i) => `${Math.round(X(i))} ${Math.round(Y(a))}`).join('L')}`, 'mc-run'));
  v.forEach((a, i) => out.push(dot(Math.round(X(i)), Math.round(Y(a)), 3, 'mc-run-dot')));
  out.push(line(X(0), Y(my - slope * mx), X(n - 1), Y(my + slope * mx), 'mc-dash'), ...text(286, 212, `${L(m.x)} →`, { width: 120, anchor: 'end', cls: 'mc-m' }));
  out.push(...text(2, 232, `- - ${L(m.trend)}`, { width: 290, anchor: 'start', cls: B }));
  m.speeds.forEach((s, i) => out.push(...box(2 + i * 150, 250, 146, 62, L(s), { on: i === 1 })));
  return [out, 314];
}

// The bowling chart of one goal: plan and actual per month, the missed months filled, and the year so far.
export function rhythmbowl(m, L) {
  need(m.actual.length >= 1 && m.actual.length <= 6, 'one to six months so far');
  const out = [...text(2, 14, L(m.goal), { width: 290, anchor: 'start', cls: B })];
  for (let half = 0; half < 2; half++) {
    const y = 34 + half * 92;
    out.push(...text(2, y + 38, L(m.plan), { width: 68, anchor: 'start', ...S }), ...text(2, y + 68, L(m.real), { width: 68, anchor: 'start', ...S }));
    for (let i = 0; i < 6; i++) {
      const at = half * 6 + i;
      const x = 72 + i * 38;
      const value = m.actual[at];
      const missed = value < m.target;
      out.push(...text(x + 18, y + 10, String(at + 1), { cls: 'mc-s mc-m', font: 13 }), rect(x, y + 24, 36, 28, 'mc-gap', 3), ...text(x + 18, y + 38, String(m.target), { width: 36, ...S }));
      out.push(rect(x, y + 54, 36, 28, missed ? 'mc-cell-on' : 'mc-cell', 3));
      if (value !== undefined) out.push(...text(x + 18, y + 68, String(value), { width: 36, cls: missed ? ON : B }));
    }
  }
  const sum = m.actual.reduce((a, b) => a + b, 0);
  const planned = m.target * m.actual.length;
  const behind = sum < planned;
  out.push(...box(2, 222, 296, 46, `${L(m.ytd)}: ${sum} ${L(m.of)} ${planned}`, { on: behind }));
  out.push(rect(2, 282, 14, 14, 'mc-cell-on', 3), ...text(22, 289, L(m.red), { width: 130, anchor: 'start', ...S }), rect(160, 282, 14, 14, 'mc-cell', 3), ...text(180, 289, L(m.green), { width: 110, anchor: 'start', ...S }));
  return [out, 300];
}

// Lines of the board: the missed one and the one that looks too good are talked about, the rest is skipped.
export function rhythmsieve(m, L) {
  const out = [];
  m.rows.forEach((kind, i) => {
    need(['red', 'green', 'odd'].includes(kind), 'a row is red, green or odd');
    const y = 2 + i * 56;
    const talk = kind !== 'green';
    out.push(rect(2, y, 180, 48, kind === 'red' ? 'mc-cell-on' : kind === 'odd' ? 'mc-ext' : 'mc-cell'));
    out.push(...text(92, y + 24, L(m[kind]), { width: 170, cls: kind === 'red' ? ON : talk ? B : 'mc-m' }));
    if (talk) out.push(line(188, y + 24, 200, y + 24, 'mc-arc'), arrow(208, y + 24, 1, 0, 'mc-head', 10), ...text(255, y + 24, L(m.talk), { width: 86, cls: B }));
    else out.push(...text(255, y + 24, L(m.skip), { width: 86, cls: 'mc-m' }));
  });
  return [out, m.rows.length * 56 - 4];
}

// A red line: three questions downward, each with what you do beside it, and the level asked about at the end.
export function rhythmred(m, L) {
  need(m.asks.length === 3 && m.does.length === 3, 'three questions');
  const exits = [m.yes, m.no, m.yes];
  const goes = [m.no, m.yes, m.no];
  const out = [];
  m.asks.forEach((a, i) => {
    const y = 2 + i * 90;
    out.push(...box(2, y, 130, 66, L(a)), ...box(168, y, 130, 66, L(m.does[i]), { on: true }));
    out.push(line(134, y + 33, 158, y + 33, 'mc-arc'), arrow(166, y + 33, 1, 0, 'mc-head', 9), ...text(150, y + 21, L(exits[i]), S));
    out.push(...down(67, y + 68, y + 88), ...text(78, y + 78, L(goes[i]), { width: 50, anchor: 'start', ...S }));
  });
  out.push(...box(2, 272, 130, 46, L(m.none)), ...box(2, 326, 296, 42, L(m.level), { cls: 'mc-ext' }));
  return [out, 370];
}

// A goal that changes in the open: the old number stays beside the new one, with reason and date.
export function rhythmrevise(m, L) {
  const out = [];
  [[m.oldName, m.was, false], [m.newName, m.now, true]].forEach(([name, value, on], i) => {
    const x = 2 + i * 166;
    out.push(rect(x, 2, 130, 96, on ? 'mc-cell-on' : 'mc-lost'), ...text(x + 65, 30, L(name), { width: 120, cls: on ? ON : B }), ...text(x + 65, 68, String(value), { width: 120, cls: on ? 'mc-big mc-on' : 'mc-big' }));
  });
  out.push(line(136, 50, 154, 50, 'mc-arc'), arrow(164, 50, 1, 0, 'mc-head', 11));
  [m.reason, m.date].forEach((t, i) => out.push(...box(2 + i * 150, 116, 146, 56, L(t))));
  out.push(...down(150, 178, 208), ...box(2, 212, 296, 58, L(m.who), { cls: 'mc-ext' }));
  return [out, 272];
}

// A scale with what a move brings on one side and what it leaves lying on the other.
export function rhythmshift(m, L) {
  const out = [line(75, 30, 225, 30, 'mc-spine'), path('M150 30L134 62H166Z', 'mc-head'), line(75, 30, 75, 76, 'mc-line'), line(225, 30, 225, 76, 'mc-line')];
  out.push(...box(2, 76, 146, 84, L(m.gain), { on: true }), ...two(152, 76, 146, 84, L(m.lies), L(m.until)));
  out.push(...down(150, 166, 200), ...box(2, 204, 296, 56, L(m.who), { cls: 'mc-ext' }));
  return [out, 262];
}
