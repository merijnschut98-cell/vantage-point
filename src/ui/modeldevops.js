// The drawings of pm.devops (DevOps and delivery). Same pencil and same rules as modelshapes.js:
// data in, plain nodes out, colours through the mc- classes. A number that follows from another one is worked out here.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const S = { cls: 'mc-s', font: 13 };

// DevOps as a figure of eight, standing: building on top, running below. One way round, through the crossing.
export function devloop(m, L) {
  need(m.sides.length === 2, 'sides: two sides');
  need(m.steps.length === 6, 'steps: six steps');
  const out = [
    path('M150 184C110 150 54 154 54 98C54 52 100 36 150 36S246 52 246 98C246 154 190 150 150 184S54 214 54 270C54 316 100 332 150 332S246 316 246 270C246 214 190 218 150 184', 'mc-arc'),
    arrow(86, 50, 1, -0.65), arrow(214, 50, 1, 0.65), arrow(86, 318, 1, 0.65), arrow(214, 318, 1, -0.65), arrow(128, 167, -1, -0.75), arrow(118, 208, -1, 0.75),
  ];
  const at = [[54, 108], [150, 36], [246, 108], [54, 260], [150, 332], [246, 260]];
  m.steps.forEach((s, i) => {
    const [x, y] = at[i];
    out.push(rect(x - 46, y - 17, 92, 34, 'mc-gap', 17), rect(x - 46, y - 17, 92, 34, i < 3 ? 'mc-node' : 'mc-cell', 17), ...text(x, y, L(s), { width: 90, cls: 'mc-b' }));
  });
  out.push(...text(150, 98, L(m.sides[0]), { cls: 'mc-big' }), ...text(150, 270, L(m.sides[1]), { cls: 'mc-big' }));
  return [out, 352];
}

// One branch that stays away for weeks, and below it one of those weeks from close by, with a branch for every working day.
export function branches(m, L) {
  need(Number.isInteger(m.weeks) && m.weeks >= 2 && m.weeks <= 6, 'weeks: a whole number from 2 to 6');
  const [x0, x1] = [14, 270];
  const week = (x1 - x0) / m.weeks;
  const trunk = (y) => [line(6, y, 285, y, 'mc-stop'), arrow(294, y, 1, 0, 'mc-head-m')];
  const out = [
    poly([[x0, 122], [x0 + week, 122], [298, 190], [2, 190]], 'mc-zone'), rect(2, 190, 296, 144, 'mc-zone', 0),
    ...text(2, 16, L(m.long), { width: 200, anchor: 'start', cls: 'mc-b' }), ...trunk(120),
    path(`M${x0} 120C${x0 + 24} 42 ${x0 + 30} 42 ${x0 + 70} 42H${x1 - 70}C${x1 - 30} 42 ${x1 - 24} 42 ${x1} 120`, 'mc-arc'),
  ];
  for (let i = 0; i < 5; i++) out.push(dot(x0 + 70 + i * 29, 42, 4.5, 'mc-head'));
  out.push(dot(x0, 120, 5, 'mc-head'), dot(x1, 120, 9, 'mc-warn'), ...text(142, 66, `${m.weeks} ${L(m.unit)}`, { width: 120, cls: 'mc-m' }));
  out.push(...text(142, 104, L(m.trunk), { width: 90, cls: 'mc-m' }), ...text(298, 146, L(m.clash), { width: 140, anchor: 'end', cls: 'mc-b' }));
  out.push(...text(14, 208, L(m.brief), { width: 200, anchor: 'start', cls: 'mc-b' }), ...text(14, 228, L(m.day), { width: 260, anchor: 'start', ...S }), ...trunk(296));
  const day = (x1 - x0) / 5;
  for (let i = 0; i < 5; i++) {
    const [a, b] = [x0 + i * day, x0 + (i + 0.86) * day];
    out.push(path(`M${r1(a)} 296C${r1(a + 5)} 250 ${r1(b - 5)} 250 ${r1(b)} 296`, 'mc-arc'), dot(a, 296, 3.5, 'mc-head'), dot(b, 296, 3.5, 'mc-head'));
  }
  out.push(...text(14, 318, L(m.trunk), { width: 90, anchor: 'start', cls: 'mc-m' }), ...text(286, 318, L(m.week), { width: 120, anchor: 'end', cls: 'mc-m' }));
  return [out, 336];
}

// Three habits on the same road from merging to live: how far each one goes by itself.
export function stops(m, L) {
  need(m.stages.length === 3 && m.ways.length === 3, 'stages and ways: three of each');
  const X = [44, 150, 258];
  const out = m.stages.flatMap((s, i) => text(X[i], 14, L(s), { width: 110, cls: 'mc-m' }));
  out.push(line(X[2], 30, X[2], 296, 'mc-thin'), line(X[1], 30, X[1], 296, 'mc-thin'), line(X[0], 30, X[0], 296, 'mc-thin'));
  const end = [X[1], 204, X[2]];
  m.ways.forEach((w, i) => {
    const y = 74 + i * 100;
    out.push(rect(20, y - 35, 260, 24, 'mc-gap'), ...text(150, y - 23, L(w), { width: 260, cls: 'mc-b' }));
    out.push(line(X[0], y + 8, end[i], y + 8, 'mc-arc'), dot(X[0], y + 8, 7, 'mc-head'), dot(end[i], y + 8, 7, 'mc-head'));
    if (i === 1) {
      out.push(line(end[1] + 12, y + 8, X[2] - 9, y + 8, 'mc-lost'), arrow(X[2], y + 8, 1, 0, 'mc-head-m'));
      out.push(rect(X[1] - 4, y + 25, 8, 22, 'mc-gap', 0), dot(end[1], y + 27, 6, 'mc-stone'), path(`M${end[1] - 11} ${y + 48}a11 12 0 0 1 22 0z`, 'mc-stone'), ...text(end[1] - 18, y + 36, L(m.person), { width: 120, anchor: 'end' }));
    }
    if (i === 2) out.push(arrow(X[2] + 14, y + 8, 1, 0), ...text(X[2], y + 36, L(m.auto), { width: 80 }));
  });
  return [out, 326];
}

// The same metrics in the middle, grouped twice: on the left as they were (the last ones may be missing), on the right as they
// are now. The coloured ones are what changed.
export function regroup(m, L) {
  const n = m.metrics.length;
  const sum = (side) => side.groups.reduce((s, g) => s + g.size, 0);
  need(n === 5, 'metrics: five');
  need(m.was.groups.length === 2 && sum(m.was) < n, 'was: two groups, not all metrics yet');
  need(m.now.groups.length === 2 && sum(m.now) === n, 'now: two groups with all metrics');
  need(m.changed.length > 0 && m.changed.every((i) => Number.isInteger(i) && i >= 0 && i < n), 'changed: places in the list of metrics');
  const [top, step] = [34, 60];
  const out = [];
  const side = (s, x, w) => {
    out.push(...text(x + w / 2, 14, `${s.year}`, { width: w, cls: 'mc-b' }));
    let from = 0;
    for (const g of s.groups) {
      out.push(rect(x, top + from * step, w, g.size * step - 6, 'mc-cell'), ...text(x + w / 2, top + (from + g.size / 2) * step - 3, L(g.name), { width: w + 6, cls: 'mc-b mc-s', font: 13 }));
      from += g.size;
    }
  };
  side(m.was, 2, 74);
  side(m.now, 212, 86);
  m.metrics.forEach((s, i) => {
    const on = m.changed.includes(i);
    out.push(rect(81, top + i * step, 126, step - 6, on ? 'mc-node-on' : 'mc-ext-solid'), ...text(144, top + (i + 0.5) * step - 3, L(s), { width: 124, cls: on ? 'mc-s mc-on' : 'mc-s', font: 13 }));
  });
  return [out, top + n * step];
}

// One lamp, twice: hung up with the switch off, and then switched on.
export function switchlamp(m, L) {
  need(m.states.length === 2, 'states: two states');
  const out = [rect(2, 2, 296, 34, 'mc-node'), ...text(150, 19, L(m.prod), { width: 280, cls: 'mc-b' })];
  m.states.forEach((s, i) => {
    const cx = 74 + i * 152;
    const lit = i === 1;
    out.push(line(cx, 36, cx, 84, 'mc-axis'), poly([[cx - 14, 84], [cx + 14, 84], [cx + 34, 122], [cx - 34, 122]], 'mc-node-on'));
    out.push(dot(cx, 136, 14, lit ? 'mc-sun' : 'mc-ghost'));
    if (lit) for (const [dx, dy] of [[-1, 0], [-0.7, 0.7], [0, 1], [0.7, 0.7], [1, 0]]) out.push(line(cx + dx * 22, 136 + dy * 22, cx + dx * 34, 136 + dy * 34, 'mc-rain'));
    // the switch: a knob to the left is off, to the right is on
    out.push(rect(cx - 30, 200, 60, 30, lit ? 'mc-cell-on' : 'mc-cell', 15), dot(cx + (lit ? 14 : -14), 215, 11, 'mc-ghost'));
    out.push(...text(cx, 252, L(s.flag), { width: 140 }), ...text(cx, 292, L(s.name), { width: 140, cls: 'mc-big' }));
  });
  out.push(line(150, 56, 150, 200, 'mc-thin'), line(150, 230, 150, 304, 'mc-thin'), arrow(159, 215, 1, 0), line(141, 215, 152, 215, 'mc-arc'));
  return [out, 308];
}

// Three ways to put a new version live, on the same servers: an empty box runs the old version, a filled one the new.
export function servers(m, L) {
  const n = m.servers;
  need(Number.isInteger(n) && n >= 6 && n <= 8, 'servers: 6 to 8');
  need(Number.isInteger(m.canary) && m.canary >= 1 && m.canary < n / 2, 'canary: a small part');
  need(Number.isInteger(m.rolled) && m.rolled > m.canary && m.rolled < n, 'rolling: a part, more than the canary');
  const X = (i) => 2 + i * 38;
  const out = [rect(2, 2, 16, 16, 'mc-cell', 4), ...text(24, 10, L(m.old), { width: 90, anchor: 'start' }), rect(130, 2, 16, 16, 'mc-node-on', 4), ...text(152, 10, L(m.fresh), { width: 90, anchor: 'start' })];
  const row = (y, filled) => { for (let i = 0; i < n; i++) out.push(rect(X(i), y, 24, 30, i < filled ? 'mc-node-on' : 'mc-cell', 4)); };
  const head = (y, i, note) => out.push(...text(2, y, L(m.names[i]), { width: 120, anchor: 'start', cls: 'mc-b' }), ...text(298, y, note, { width: 190, anchor: 'end', ...S }));
  head(46, 0, L(m.all));
  row(58, 0);
  out.push(line(150, 92, 150, 104, 'mc-arc'), arrow(150, 112, 0, 1));
  row(116, n);
  head(182, 1, `${L(m.few)}: ${m.canary} ${L(m.of)} ${n}`);
  row(194, m.canary);
  head(258, 2, L(m.turn));
  row(270, m.rolled);
  out.push(line(X(m.rolled - 1) + 12, 312, X(n - 1) + 4, 312, 'mc-arc'), arrow(X(n - 1) + 14, 312, 1, 0));
  return [out, 324];
}

// Three kinds of work, with a house: put the fire out, look for what caused it, change the house.
export function fires(m, L) {
  need(m.three.length === 3, 'three: three kinds');
  const out = [];
  const house = (y) => out.push(poly([[14, y + 46], [52, y + 14], [90, y + 46]], 'mc-node-on'), rect(22, y + 46, 60, 46, 'mc-cell', 2));
  const flame = (x, y) => path(`M${x} ${y}c2 10 13 12 13 24a13 13 0 0 1-26 0c0-8 5-10 6-15c3 2 4 5 4 8c4-4 5-10 3-17z`, 'mc-amber');
  m.three.forEach((t, i) => {
    const y = i * 116;
    house(y);
    if (i === 0) out.push(flame(52, y + 52), line(112, y + 46, 92, y + 56, 'mc-rain'), line(116, y + 60, 94, y + 70, 'mc-rain'), line(108, y + 74, 92, y + 81, 'mc-rain'));
    if (i === 1) out.push(dot(56, y + 66, 17, 'mc-ghost'), line(68, y + 78, 86, y + 96, 'mc-spine'), dot(56, y + 66, 5, 'mc-head'));
    if (i === 2) out.push(rect(34, y + 56, 22, 22, 'mc-ext-solid', 2), line(96, y + 92, 116, y + 64, 'mc-spine'), rect(104, y + 54, 26, 14, 'mc-head', 3));
    out.push(...text(146, y + 46, L(t.name), { width: 150, anchor: 'start', cls: 'mc-big' }), ...text(146, y + 74, L(t.goal), { width: 154, anchor: 'start' }));
    if (i) out.push(line(2, y + 2, 298, y + 2, 'mc-thin'));
  });
  return [out, 330];
}

// Andon: a signal from the line, someone who comes, and one of two ends.
export function andon(m, L) {
  need([m.cord, m.lamp, m.leader, m.ask, m.yes, m.goes, m.no, m.stops].every(Boolean), 'andon: every name is needed');
  const out = [line(36, 2, 36, 42, 'mc-axis'), dot(36, 52, 10, 'mc-ghost'), ...text(62, 46, L(m.cord), { width: 220, anchor: 'start', cls: 'mc-b' })];
  const down = (y) => out.push(line(36, y, 36, y + 10, 'mc-arc'), arrow(36, y + 18, 0, 1));
  down(66);
  out.push(dot(36, 120, 17, 'mc-sun'));
  for (const [dx, dy] of [[-1, 0], [-0.7, -0.7], [0, -1], [0.7, -0.7], [1, 0]]) out.push(line(36 + dx * 22, 120 + dy * 22, 36 + dx * 31, 120 + dy * 31, 'mc-rain'));
  out.push(...text(78, 120, L(m.lamp), { width: 200, anchor: 'start', cls: 'mc-b' }));
  down(140);
  out.push(dot(36, 172, 10, 'mc-stone'), path('M17 207a19 21 0 0 1 38 0z', 'mc-stone'), ...text(78, 190, L(m.leader), { width: 210, anchor: 'start', cls: 'mc-b' }));
  out.push(rect(2, 224, 296, 40, 'mc-node'), ...text(150, 244, L(m.ask), { width: 284 }));
  [[m.yes, m.goes], [m.no, m.stops]].forEach(([a, b], i) => {
    const x = 2 + i * 156;
    out.push(line(x + 70, 266, x + 70, 276, 'mc-arc'), arrow(x + 70, 284, 0, 1), rect(x, 286, 140, 56, 'mc-cell'));
    out.push(...text(x + 70, 303, L(a), { width: 130, cls: 'mc-b' }), ...text(x + 70, 324, L(b), { width: 134, ...S }));
  });
  return [out, 346];
}
