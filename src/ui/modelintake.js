// The model cards of pm.intake: a first talk to scale, a pie of eight letters, a road with its four roles, a tornado of
// assumptions and more. Same pencil and same rules as modelshapes.js: data in, plain nodes out, colours through mc- classes.
import { need, r1, el, path, line, poly, rect, arrow, text } from './modeldraw.js';

const dot = (cx, cy, r, cls) => el('circle', { class: cls, cx: r1(cx), cy: r1(cy), r });
const b = (cls = '') => `mc-b ${cls}`.trim();
const flag = (x, y) => [line(x, y, x, y - 36, 'mc-axis'), poly([[x, y - 36], [x + 24, y - 29], [x, y - 22]], 'mc-head')];

// What they ask sits on top; dig to the problem under the symptom; the goal is where it has to end up.
export function dig(m, L) {
  const out = [rect(52, 2, 196, 50, 'mc-lost', 24), ...text(150, 27, L(m.ask), { width: 184, cls: b() })];
  out.push(line(2, 84, 298, 84, 'mc-axis'), rect(2, 96, 296, 54, 'mc-cell'), ...text(150, 123, L(m.symptom), { width: 280, cls: b() }));
  out.push(arrow(150, 184, 0, 1), line(150, 154, 150, 176, 'mc-arc'));
  out.push(rect(2, 186, 296, 62, 'mc-cell-on'), ...text(150, 217, L(m.problem), { width: 280, cls: b('mc-on') }));
  out.push(arrow(150, 280, 0, 1, 'mc-head-on'), line(150, 252, 150, 272, 'mc-dash'));
  out.push(rect(52, 284, 196, 52, 'mc-cell'), ...flag(72, 328), ...text(164, 310, L(m.goal), { width: 150, cls: b() }));
  return [out, 340];
}

// Blocks of a meeting, each as high as its minutes: the whole bar is the hour.
export function hour(m, L) {
  need(m.steps.length === 4 && m.steps.every((s) => s.minutes > 0), 'steps: four with minutes');
  const total = m.steps.reduce((n, s) => n + s.minutes, 0);
  const out = [];
  let y = 2;
  m.steps.forEach((s, i) => {
    const h = Math.max(36, (s.minutes / total) * 330);
    out.push(rect(2, y, 296, h - 4, i === 1 ? 'mc-cell-on' : 'mc-cell'));
    out.push(...text(14, y + h / 2 - 2, L(s.name), { width: 190, anchor: 'start', cls: i === 1 ? b('mc-on') : b() }));
    out.push(...text(286, y + h / 2 - 2, `${s.minutes} min`, { width: 80, anchor: 'end', cls: i === 1 ? 'mc-on' : 'mc-m' }));
    y += h;
  });
  need(y <= 370, 'steps: too small a share for one of them');
  return [out, y - 4];
}

// A pie of eight slices, one letter each, and the word of every letter below, in the same order.
export function pies(m, L) {
  need(m.slices.length === 8, 'slices: eight');
  const [cx, cy, R] = [150, 92, 88];
  const at = (k, r) => [cx + r * Math.cos((k / 8 - 0.25) * 2 * Math.PI), cy + r * Math.sin((k / 8 - 0.25) * 2 * Math.PI)];
  const out = [];
  m.slices.forEach((s, i) => {
    const [a, c] = [at(i, R), at(i + 1, R)];
    out.push(path(`M${cx} ${cy}L${a.map(r1).join(' ')}A${R} ${R} 0 0 1 ${c.map(r1).join(' ')}Z`, i % 2 ? 'mc-cell' : 'mc-cell-on'));
    const [x, y] = at(i + 0.5, R * 0.66);
    out.push(...text(x, y, s.letter, { width: 30, cls: i % 2 ? 'mc-big' : 'mc-big mc-on' }));
  });
  m.slices.forEach((s, i) => {
    const [x, y] = [i < 4 ? 2 : 156, 204 + (i % 4) * 34];
    out.push(...text(x + 8, y, s.letter, { width: 20, cls: 'mc-big' }), ...text(x + 24, y, L(s.word), { width: 120, anchor: 'start' }));
  });
  return [out, 320];
}

// One sheet with five lines to take home; the open question has a question mark.
export function sheetfive(m, L) {
  need(m.rows.length === 5, 'rows: five');
  const out = [path('M14 2H262L298 38V326Q298 332 290 332H14Q2 332 2 320V14Q2 2 14 2Z', 'mc-cell'), path('M262 2V38H298', 'mc-frame'), ...text(20, 24, L(m.head), { width: 230, anchor: 'start', cls: b() })];
  m.rows.forEach((r, i) => {
    const y = 48 + i * 52;
    out.push(rect(14, y, 272, 44, 'mc-gap'), dot(36, y + 22, 13, 'mc-dot-on'), ...text(36, y + 22, String(i + 1), { cls: b() }), ...text(58, y + 22, L(r), { width: 220, anchor: 'start' }));
  });
  out.push(...text(150, 316, L(m.open), { width: 270, cls: 'mc-m' }));
  return [out, 334];
}

// Two bars, the level it should be at and where it is now; the gap is how much, and the tags say what, where and when.
export function gap(m, L) {
  need(m.now > m.norm && m.norm > 0, 'now above norm, norm above 0');
  const [base, top] = [250, 90];
  const hNow = base - top;
  const hNorm = (hNow * m.norm) / m.now;
  const out = [line(2, base, 298, base, 'mc-axis'), rect(10, base - hNorm, 86, hNorm, 'mc-cell'), rect(112, top, 86, hNow, 'mc-cell-on')];
  out.push(line(10, base - hNorm, 208, base - hNorm, 'mc-dash'), line(212, top, 212, base - hNorm, 'mc-arc'), line(204, top, 220, top, 'mc-arc'), line(204, base - hNorm, 220, base - hNorm, 'mc-arc'));
  out.push(...text(222, (top + base - hNorm) / 2, L(m.howmuch), { width: 76, anchor: 'start', cls: b() }));
  out.push(...text(53, base + 20, L(m.normName), { width: 90, cls: 'mc-m' }), ...text(155, base + 20, L(m.nowName), { width: 90, cls: 'mc-m' }));
  m.tags.forEach((t, i) => out.push(rect(2 + i * 101, 2, 94, 36, 'mc-node'), ...text(49 + i * 101, 20, L(t), { width: 92, cls: b() })));
  out.push(line(49, 40, 155, top, 'mc-line'), line(150, 40, 155, top, 'mc-line'), line(251, 40, 155, top, 'mc-line'));
  out.push(rect(2, 288, 296, 40, 'mc-lost'), line(24, 300, 40, 316, 'mc-arc'), line(40, 300, 24, 316, 'mc-arc'), ...text(178, 308, L(m.leftout), { width: 220, cls: 'mc-m' }));
  return [out, 330];
}

// A slip that says what you ask for, and a scale that says which result would prove you wrong.
export function verdictline(m, L) {
  need(m.fields.length === 3 && m.limit > 10 && m.limit < 90, 'fields: three, limit between 10 and 90');
  const out = [];
  m.fields.forEach((f, i) => {
    const y = 2 + i * 48;
    out.push(rect(2, y, 296, 42, 'mc-cell'), ...text(150, y + 21, L(f), { width: 280, cls: b() }));
  });
  const x = 2 + (296 * m.limit) / 100;
  out.push(rect(2, 188, x - 2, 56, 'mc-lost'), rect(x, 188, 298 - x, 56, 'mc-cell-on'), line(x, 174, x, 256, 'mc-arc'));
  out.push(...text(2 + (x - 2) / 2, 216, L(m.under), { width: x - 12, cls: b() }), ...text((x + 298) / 2, 216, L(m.over), { width: 298 - x - 12, cls: b('mc-on') }));
  out.push(...text(x, 274, L(m.limitName), { width: 180, cls: 'mc-m' }));
  return [out, 290];
}

// Three rings that overlap around the change: each brings something the other two lack.
export function threerings(m, L) {
  need(m.sides.length === 3, 'sides: three');
  const at = [[104, 116], [196, 116], [150, 188]];
  const out = at.map(([x, y]) => el('circle', { class: 'mc-frame', cx: x, cy: y, r: 76 }));
  out.push(rect(100, 122, 100, 36, 'mc-cell-on', 18), ...text(150, 140, L(m.inside), { width: 96, cls: b('mc-on') }));
  out.push(...text(2, 20, L(m.sides[0]), { width: 130, anchor: 'start', cls: b() }), ...text(298, 20, L(m.sides[1]), { width: 130, anchor: 'end', cls: b() }));
  out.push(...text(150, 284, L(m.sides[2]), { width: 280, cls: b() }), ...text(150, 310, L(m.note), { width: 280, cls: 'mc-m' }));
  return [out, 324];
}

// A road to the result with a barrier across it: who pays, who runs it, whose work changes and who can stop it.
export function roadroles(m, L) {
  const out = [rect(2, 2, 180, 56, 'mc-cell-on'), ...text(92, 30, L(m.sponsor), { width: 170, cls: b('mc-on') })];
  out.push(line(92, 58, 92, 138, 'mc-arc'), arrow(92, 146, 0, 1), rect(2, 150, 296, 46, 'mc-zone'));
  for (let x = 14; x < 250; x += 34) out.push(line(x, 173, x + 18, 173, 'mc-rule'));
  out.push(...flag(262, 176), ...text(298, 130, L(m.result), { width: 70, anchor: 'end', cls: 'mc-m' }));
  out.push(rect(168, 112, 12, 104, 'mc-head-on', 6), rect(160, 210, 28, 10, 'mc-node', 3));
  out.push(...text(174, 96, L(m.block), { width: 140, cls: b() }));
  out.push(rect(2, 228, 144, 70, 'mc-cell'), rect(154, 228, 144, 70, 'mc-cell'), line(74, 228, 74, 198, 'mc-line'), line(226, 228, 226, 198, 'mc-line'));
  out.push(...text(74, 263, L(m.owner), { width: 136, cls: b() }), ...text(226, 263, L(m.users), { width: 136, cls: b() }));
  return [out, 300];
}

// Weeks along the bottom: quick wins as dots on the upper track, the groundwork as a slowly rising block below.
export function tracks(m, L) {
  need(m.weeks >= 4 && m.weeks <= 8, 'weeks: 4 to 8');
  const x = (w) => 4 + (w - 0.5) * (292 / m.weeks);
  const out = [...text(2, 14, L(m.wins), { width: 290, anchor: 'start', cls: b() }), line(2, 70, 298, 70, 'mc-axis')];
  for (let w = 1; w <= 4; w++) out.push(dot(x(w), 50, 13, 'mc-dot-on'), line(x(w), 63, x(w), 70, 'mc-line'));
  out.push(...text(2, 112, L(m.base), { width: 290, anchor: 'start', cls: b() }), poly([[2, 250], [298, 130], [298, 250]], 'mc-cell-on'));
  m.parts.forEach((p, i) => out.push(...text(116 + i * 58, 268 + i * 18, L(p), { width: 120, cls: 'mc-m' })));
  out.push(line(2, 322, 298, 322, 'mc-axis'));
  for (let w = 1; w <= m.weeks; w++) out.push(line(x(w), 322, x(w), 328, 'mc-line'), ...text(x(w), 340, String(w), { width: 20, cls: 'mc-s', font: 13 }));
  out.push(...text(298, 358, L(m.week), { width: 100, anchor: 'end', cls: 'mc-m' }));
  return [out, 366];
}

// Two people and four things that cross over: what each wants from the other and what each brings.
export function exchangeoffers(m, L) {
  const out = [];
  const who = (x, name, on) => out.push(dot(x, 28, 20, on ? 'mc-dot-on' : 'mc-node'), ...text(x, 70, L(name), { width: 100, cls: b() }));
  who(52, m.you, true);
  who(248, m.them, false);
  [[m.yourWants, 100, true], [m.yourOffer, 150, true], [m.theirWants, 208, false], [m.theirOffer, 258, false]].forEach(([label, y, right]) => {
    out.push(...text(150, y, L(label), { width: 270 }));
    const [a, c] = right ? [30, 270] : [270, 30];
    out.push(line(a, y + 20, c - (right ? 8 : -8), y + 20, right ? 'mc-arc' : 'mc-dash'), arrow(c, y + 20, c - a, 0, right ? 'mc-head' : 'mc-head-on'));
  });
  out.push(rect(52, 298, 196, 40, 'mc-cell-on'), ...text(150, 318, L(m.deal), { width: 184, cls: b('mc-on') }));
  return [out, 340];
}

// A chart of who reports to whom, and dashed lines that show who the others go to when something does not work.
export function whoasks(m, L) {
  const node = (x, y, cls) => rect(x - 22, y - 14, 44, 28, cls);
  const out = [...text(2, 14, L(m.chart), { width: 290, anchor: 'start', cls: 'mc-m' })];
  const boss = [150, 48];
  const leads = [[82, 122], [218, 122]];
  const workers = [[34, 210], [94, 210], [206, 210], [266, 210]];
  for (const l of leads) out.push(path(`M${boss[0]} ${boss[1] + 14}V85H${l[0]}V${l[1] - 14}`, 'mc-link'));
  workers.forEach((w, i) => out.push(path(`M${leads[i < 2 ? 0 : 1][0]} ${122 + 14}V168H${w[0]}V${w[1] - 14}`, 'mc-link')));
  [boss, ...leads].forEach(([x, y]) => out.push(node(x, y, 'mc-node')));
  workers.forEach(([x, y], i) => out.push(node(x, y, i === 1 ? 'mc-node-on' : 'mc-node')));
  for (const [x, y] of [workers[0], workers[2], workers[3]]) {
    const end = [94 + (x > 94 ? 14 : -14), 226];
    out.push(path(`M${x} ${y + 16}Q${(x + end[0]) / 2} ${262 + Math.abs(x - 94) / 5} ${end[0]} ${end[1] + 4}`, 'mc-dash'), arrow(end[0], end[1] + 2, (end[0] - x) / 3, -30, 'mc-head-on'));
  }
  out.push(...text(150, 318, L(m.asked), { width: 280, cls: b() }));
  return [out, 336];
}

// From a starting value down to the target, with the date and the way it is measured.
export function goalslope(m, L) {
  const out = [line(20, 2, 20, 250, 'mc-axis'), line(20, 250, 298, 250, 'mc-axis')];
  out.push(line(56, 80, 236, 190, 'mc-dash'), dot(56, 80, 12, 'mc-node'), dot(236, 190, 12, 'mc-dot-on'), ...flag(236, 250));
  out.push(...text(56, 44, L(m.from), { width: 110, cls: b() }), ...text(246, 160, L(m.to), { width: 92, cls: b() }));
  out.push(...text(204, 274, L(m.by), { width: 180, cls: b() }));
  out.push(rect(2, 298, 296, 46, 'mc-cell-on'), ...text(150, 321, L(m.how), { width: 280, cls: b('mc-on') }));
  return [out, 346];
}

// A fence: what is inside is the project, what is outside is written down as not.
export function scopeFence(m, L) {
  need(m.inside.length === 2 && m.outside.length === 2, 'inside and outside: two each');
  const out = [...text(150, 14, L(m.outName), { width: 280, cls: 'mc-m' })];
  m.outside.forEach((o, i) => out.push(rect(2 + i * 152, 30, 144, 52, 'mc-lost'), ...text(74 + i * 152, 56, L(o), { width: 134 })));
  out.push(rect(2, 114, 296, 176, 'mc-zone'));
  for (let x = 2; x <= 298; x += 24.6) out.push(line(x, 104, x, 130, 'mc-axis'), line(x, 274, x, 300, 'mc-axis'));
  out.push(line(2, 114, 298, 114, 'mc-axis'), line(2, 290, 298, 290, 'mc-axis'), ...text(150, 148, L(m.inName), { width: 280, cls: b() }));
  m.inside.forEach((s, i) => out.push(rect(20, 170 + i * 54, 260, 44, 'mc-cell-on'), ...text(150, 192 + i * 54, L(s), { width: 244, cls: b('mc-on') })));
  return [out, 304];
}

// Weeks as dots over a target line: one good week is not enough, four in a row is.
export function fourweeks(m, L) {
  need(m.values.length >= 8 && m.run === 4, 'values: eight or more, run: 4');
  const [max, min] = [Math.max(...m.values, m.target), Math.min(...m.values, m.target)];
  const y = (v) => 56 + ((max - v) / (max - min)) * 150;
  const x = (i) => 20 + i * (260 / (m.values.length - 1));
  const out = [line(2, y(m.target), 298, y(m.target), 'mc-dash'), ...text(2, y(m.target) + 20, L(m.targetName), { width: 140, anchor: 'start', cls: 'mc-m' })];
  m.values.forEach((v, i) => {
    const last = i >= m.values.length - 4;
    need(!last || v <= m.target, 'the last four weeks meet the target');
    if (i) out.push(line(x(i - 1), y(m.values[i - 1]), x(i), y(v), 'mc-line'));
    out.push(dot(x(i), y(v), 7, last ? 'mc-dot-on' : 'mc-node'));
  });
  const lucky = m.values.findIndex((v) => v <= m.target);
  need(lucky >= 0 && lucky < m.values.length - 4, 'one lucky week before the last four');
  out.push(...text(x(lucky), y(m.values[lucky]) + 46, L(m.lucky), { width: 100, cls: 'mc-m' }));
  const [a, c] = [x(m.values.length - 4) - 8, x(m.values.length - 1) + 8];
  out.push(path(`M${a} 250v10H${c}v-10`, 'mc-arc'), ...text((a + c) / 2 - 8, 286, L(m.four), { width: 170, cls: b() }));
  return [out, 304];
}

// A page with its boxes: the goal stands out, the rest are lines of one page.
export function charter(m, L) {
  need(m.boxes.length === 7, 'boxes: seven');
  const out = [rect(2, 2, 296, 354, 'mc-cell'), ...text(150, 20, L(m.head), { width: 280, cls: b() })];
  const at = [[10, 36, 280, 42], [10, 86, 280, 56], [10, 150, 136, 56], [154, 150, 136, 56], [10, 214, 136, 56], [154, 214, 136, 56], [10, 278, 280, 70]];
  m.boxes.forEach((s, i) => {
    const [x, y, w, h] = at[i];
    out.push(rect(x, y, w, h, i === 1 ? 'mc-cell-on' : 'mc-gap'), ...text(x + w / 2, y + h / 2, L(s), { width: w - 12, cls: i === 1 ? b('mc-on') : b() }));
  });
  return [out, 358];
}

// A request becomes four short lines, and the sponsor says yes or no.
export function changeask(m, L) {
  need(m.rows.length === 4, 'rows: four');
  const out = [rect(52, 2, 196, 44, 'mc-lost', 22), ...text(150, 24, L(m.ask), { width: 180, cls: b() }), arrow(150, 64, 0, 1), line(150, 50, 150, 56, 'mc-arc')];
  m.rows.forEach((r, i) => {
    const y = 68 + i * 44;
    out.push(rect(2, y, 296, 40, 'mc-cell'), ...text(150, y + 20, L(r), { width: 280 }));
  });
  out.push(arrow(150, 266, 0, 1), line(150, 246, 150, 258, 'mc-arc'), rect(52, 270, 196, 46, 'mc-cell-on'), ...text(150, 293, L(m.who), { width: 184, cls: b('mc-on') }));
  out.push(line(100, 316, 76, 336, 'mc-arc'), line(200, 316, 224, 336, 'mc-arc'), ...text(76, 352, L(m.yes), { width: 120, cls: b() }), ...text(224, 352, L(m.no), { width: 120, cls: b() }));
  return [out, 364];
}

// A calm line that breaks, a question, and then the answer.
export function scqline(m, L) {
  const out = [...text(2, 14, L(m.situation), { width: 200, anchor: 'start', cls: b() }), line(2, 64, 130, 64, 'mc-curve')];
  out.push(path('M130 64L150 28L166 112L184 52L198 92L214 120', 'mc-curve'), ...text(298, 14, L(m.complication), { width: 130, anchor: 'end', cls: b() }));
  out.push(dot(214, 160, 26, 'mc-node'), ...text(214, 160, '?', { cls: 'mc-big' }), ...text(92, 160, L(m.question), { width: 140, cls: b() }));
  out.push(line(214, 188, 214, 220, 'mc-arc'), arrow(214, 230, 0, 1), rect(2, 236, 296, 66, 'mc-cell-on'), ...text(150, 269, L(m.reply), { width: 280, cls: 'mc-big mc-on' }));
  return [out, 304];
}

// Their goal ahead, a hole in the road, and a plank that goes over it.
export function pushroad(m, L) {
  const out = [rect(2, 196, 100, 30, 'mc-zone', 3), rect(198, 196, 100, 30, 'mc-zone', 3)];
  out.push(path('M102 196L126 250L150 214L174 262L198 196', 'mc-line'), ...flag(264, 196), path('M92 190Q150 122 208 190', 'mc-dash'), arrow(208, 190, 40, 46, 'mc-head-on'));
  out.push(...text(150, 112, L(m.option), { width: 240, cls: b() }), ...text(262, 134, L(m.goal), { width: 72, cls: b() }), ...text(150, 290, L(m.risk), { width: 240, cls: b() }));
  out.push(dot(40, 180, 12, 'mc-dot-on'), ...text(40, 250, L(m.you), { width: 80, cls: 'mc-m' }));
  return [out, 310];
}

// Payback time when one assumption at a time comes out worse or better, the widest bar on top. All in years:
// rows { name, low, high }, base and limit; the shape checks that each bar holds the base and the widest comes first.
export function tornado(m, L) {
  need(m.rows.length === 3, 'rows: three');
  const widths = m.rows.map((r) => r.high - r.low);
  need(m.rows.every((r) => r.low <= m.base && r.high >= m.base), 'every bar holds the base value');
  need(widths.every((w, i) => !i || w <= widths[i - 1]), 'widest bar first');
  const [from, to] = m.axis;
  const x = (v) => 10 + (280 * (v - from)) / (to - from);
  const out = [];
  m.rows.forEach((r, i) => {
    const y = 4 + i * 62;
    out.push(...text(2, y + 12, L(r.name), { width: 290, anchor: 'start', cls: b() }), rect(x(r.low), y + 26, x(r.high) - x(r.low), 26, 'mc-cell-on', 3));
  });
  out.push(line(x(m.base), 26, x(m.base), 200, 'mc-axis'), line(x(m.limit), 26, x(m.limit), 200, 'mc-dash'));
  out.push(line(10, 204, 290, 204, 'mc-axis'));
  for (let v = from; v <= to; v++) out.push(line(x(v), 204, x(v), 210, 'mc-line'), ...text(x(v), 224, String(v), { width: 20, cls: 'mc-s', font: 13 }));
  out.push(...text(290, 246, L(m.years), { width: 140, anchor: 'end', cls: 'mc-m' }));
  out.push(line(10, 274, 40, 274, 'mc-axis'), ...text(48, 274, L(m.baseName), { width: 240, anchor: 'start' }));
  out.push(line(10, 298, 40, 298, 'mc-dash'), ...text(48, 298, L(m.limitName), { width: 240, anchor: 'start' }));
  return [out, 312];
}
