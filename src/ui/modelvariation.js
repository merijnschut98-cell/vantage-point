// The model cards of perf.variation (variation and decisions): noise and signal, the two middle lines, the XmR chart,
// the route for a figure, new limits after a change, three questions before a comparison, a comparison with the usual
// level and with a team without the action, adding up small counts, ranking against grouping, the price of waiting,
// an if-then rule, an action line with its agreement, and the order of looking back.
// Same pencil and rules as modelshapes.js. Every average, median and limit is worked out here from the card's numbers,
// and signalIn() holds each line against the module's own rules: a calm line shows no signal, a drawn signal is one.
import { need, r1, el, path, line, rect, arrow, text, dot, down } from './modeldraw.js';

const say = (x, y, label, o = {}) => text(x, y, label, { width: 280, ...o });
const bold = (x, y, label, o = {}) => say(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const muted = (x, y, label, o = {}) => say(x, y, label, { font: 13, ...o, cls: `mc-s mc-m ${o.cls || ''}`.trim() });
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
export const medianOf = (a) => { const s = [...a].sort((x, y) => x - y); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
export const rangesOf = (a) => a.slice(1).map((v, i) => Math.abs(v - a[i]));
export const limitsOf = (a) => { const [c, mr] = [mean(a), mean(rangesOf(a))]; return { c, mr, ucl: c + 2.66 * mr, lcl: c - 2.66 * mr, url: 3.268 * mr }; };
// Is there a signal in these values, by these limits? A point outside, a jump above the range limit, or eight in a row on one side.
export const signalIn = (a, l = limitsOf(a)) => {
  let [run, side] = [0, 0];
  const eight = a.some((v) => { const now = Math.sign(v - l.c); run = now && now === side ? run + 1 : Math.abs(now); side = now; return run >= 8; });
  return eight || a.some((v) => v > l.ucl || v < l.lcl) || rangesOf(a).some((j) => j > l.url);
};
const nums = (a, min) => Array.isArray(a) && a.length >= min && a.every(Number.isFinite);
const trace = (pts, cls = 'mc-run') => path(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join(''), cls);
// A scale from the lowest to the highest number that has to be seen, a little wider.
const scale = (all, top, bottom) => { const [lo, hi] = [Math.min(...all), Math.max(...all)]; const pad = (hi - lo) * 0.08 || 1; return (v) => bottom - ((v - lo + pad) / (hi - lo + 2 * pad)) * (bottom - top); };
const across = (n, x0 = 14, x1 = 286) => (i) => x0 + (i * (x1 - x0)) / (n - 1);
const run = (values, X, Y, flag = () => false) => [trace(values.map((v, i) => [X(i), Y(v)])), ...values.map((v, i) => dot(X(i), Y(v), flag(v, i) ? 6 : 3.5, flag(v, i) ? 'mc-head' : 'mc-run-dot'))];
// A piece of a line with its name: what that line in the chart is.
const key = (x, y, label, cls) => [line(x, y, x + 20, y, cls), ...muted(x + 26, y, label, { anchor: 'start', width: 270 - x })];
const flat = (y, cls, x0 = 8, x1 = 292) => line(x0, y, x1, y, cls);

// Two strips on one scale: only the usual up and down, and the same with a change that stays.
export function hiss(m, L) {
  need(m.panels.length === 2 && m.panels.every((p) => nums(p.values, 12)), 'two panels of at least twelve numbers');
  const [a, b] = m.panels.map((p) => p.values);
  need(a.length === b.length && m.from > 4 && m.from < b.length, 'the change begins inside the second strip');
  const before = b.slice(0, m.from);
  need(!signalIn(a) && !signalIn(before) && signalIn(b, limitsOf(before)) && b.length - m.from >= 8, 'no signal in the first strip, and in the second one only from the change on, for eight or more');
  const all = [...a, ...b];
  const out = [];
  m.panels.forEach((p, k) => {
    const top = k * 140;
    const Y = scale(all, top + 40, top + 124);
    const X = across(p.values.length);
    out.push(rect(2, top + 26, 296, 108, 'mc-lane'), ...bold(150, top + 13, L(p.label)));
    out.push(...run(p.values, X, Y, (v, i) => k === 1 && i >= m.from));
  });
  return [out, 278];
}

// The same figures twice: with the average and two limits, and with the median only.
export function middles(m, L) {
  need(nums(m.values, 12), 'values: at least twelve');
  const { c, ucl, lcl } = limitsOf(m.values);
  const med = medianOf(m.values);
  need(Math.abs(c - med) > 0.8 && !signalIn(m.values), 'the average and the median differ, and there is no signal');
  const X = across(m.values.length);
  const out = [];
  [0, 1].forEach((k) => {
    const top = k * 172;
    const Y = scale([...m.values, ucl, lcl], top + 34, top + 148);
    out.push(...bold(150, top + 12, L(k ? m.runName : m.limitName)));
    if (!k) out.push(flat(Y(ucl), 'mc-dash'), flat(Y(lcl), 'mc-dash'));
    out.push(line(8, Y(k ? med : c), 292, Y(k ? med : c), 'mc-frame'), ...run(m.values, X, Y));
    out.push(...key(8, top + 160, L(k ? m.median : m.average), 'mc-frame'));
    if (!k) out.push(...key(170, top + 160, L(m.limits), 'mc-dash'));
  });
  return [out, 342];
}

// The XmR chart: the values with their limits, below them the jumps from value to value with their own upper limit.
export function xmr(m, L) {
  need(nums(m.values, 10), 'values: at least ten');
  const { c, mr, ucl, lcl, url } = limitsOf(m.values);
  const jumps = rangesOf(m.values);
  need(m.values.every((v) => v <= ucl && v >= lcl) && jumps.some((j) => j > url), 'every value inside its limits, one jump above its own');
  const X = across(m.values.length);
  const Y = scale([...m.values, ucl, lcl], 30, 150);
  const R = (v) => 300 - (v / (Math.max(...jumps) * 1.08)) * 88;
  const out = [...bold(8, 12, L(m.x), { anchor: 'start' })];
  out.push(flat(Y(ucl), 'mc-dash'), flat(Y(lcl), 'mc-dash'), line(8, Y(c), 292, Y(c), 'mc-frame'), ...run(m.values, X, Y));
  out.push(...key(8, 166, L(m.natural), 'mc-dash'));
  out.push(...bold(8, 194, L(m.jumps), { anchor: 'start' }));
  out.push(flat(R(url), 'mc-dash'), line(8, R(mr), 292, R(mr), 'mc-frame'), line(8, R(0), 292, R(0), 'mc-thin'));
  jumps.forEach((j, i) => out.push(rect(X(i + 1) - 5, R(j), 10, R(0) - R(j), j > url ? 'mc-head' : 'mc-head-m', 1)));
  out.push(...key(8, 316, L(m.upper), 'mc-dash'));
  return [out, 326];
}

// A figure on the table: two or three questions in order, what you do at a yes, and at the end after every no.
export function redroute(m, L) {
  need(m.asks.length >= 2 && m.asks.length <= 3 && m.does.length === m.asks.length, 'two or three questions, an action each');
  const end = 58 + m.asks.length * 82;
  const out = [rect(2, 2, 138, 36, 'mc-node-on', 18), ...bold(71, 20, L(m.start), { width: 128, cls: 'mc-on' })];
  out.push(...down(71, 38, 54));
  m.asks.forEach((a, i) => {
    const y = 56 + i * 82;
    out.push(rect(2, y, 138, 60, 'mc-node'), ...say(71, y + 30, `${L(a)}?`, { width: 130 }));
    out.push(line(140, y + 30, 156, y + 30, 'mc-arc'), arrow(164, y + 30, 1, 0), rect(166, y, 132, 60, 'mc-cell'), ...say(232, y + 30, L(m.does[i]), { width: 124, font: 13, cls: 'mc-s' }));
    out.push(...muted(152, y + 16, L({ nl: 'ja', en: 'yes' }), { width: 30 }));
    out.push(...down(71, y + 60, y + 80), ...muted(86, y + 71, L({ nl: 'nee', en: 'no' }), { anchor: 'start', width: 40 }));
  });
  out.push(rect(2, end, 296, 40, 'mc-cell-on'), ...bold(150, end + 20, L(m.end), { width: 286, cls: 'mc-on' }));
  return [out, end + 42];
}

// A change that stays: the old limits come from the weeks before it, the new ones only from the weeks after.
export function newlimits(m, L) {
  need(nums(m.before, 12) && nums(m.after, 12), 'before and after: at least twelve, fewer is too few for limits');
  const [a, b] = [limitsOf(m.before), limitsOf(m.after)];
  need(mean(m.after) > a.ucl && !signalIn(m.before) && !signalIn(m.after), 'a lasting step up, no signal in either part by its own limits');
  const all = [...m.before, ...m.after];
  const X = across(all.length);
  const Y = scale([...all, a.lcl, b.ucl], 52, 232);
  const cut = (X(m.before.length - 1) + X(m.before.length)) / 2;
  const out = [...bold(cut, 14, L(m.change), { width: 260 }), line(cut, 30, cut, 240, 'mc-lost')];
  [[a, 8, cut - 3], [b, cut + 3, 292]].forEach(([l, x0, x1]) => out.push(line(x0, Y(l.ucl), x1, Y(l.ucl), 'mc-dash'), line(x0, Y(l.lcl), x1, Y(l.lcl), 'mc-dash'), line(x0, Y(l.c), x1, Y(l.c), 'mc-frame')));
  out.push(...run(all, X, Y));
  out.push(...muted((8 + cut) / 2, 262, L(m.old), { width: cut - 14 }), ...muted((cut + 292) / 2, 262, L(m.fresh), { width: 286 - cut }));
  return [out, 290];
}

// A month after an action, measured from the worst month and from the usual level.
export function baselines(m, L) {
  need(nums(m.months, 8), 'months: at least eight');
  const k = m.months.length;
  const base = limitsOf(m.months.slice(0, k - 2));
  const usual = base.c;
  const [worst, after] = [m.months[k - 2], m.months[k - 1]];
  need(worst < Math.min(...m.months.slice(0, k - 2)) && after - worst > 3 * Math.abs(after - usual), 'the last but one is the worst, the last is back near the usual level');
  need(!signalIn(m.months, base), 'the worst month is chance: no signal by the limits of the months before');
  const X = across(k, 14, 244);
  const Y = scale([...m.months, usual + 6], 40, 210);
  const out = [flat(Y(usual), 'mc-dash', 8, 250), ...key(8, 226, L(m.usual), 'mc-dash')];
  out.push(...run(m.months, X, Y, (v, i) => i >= k - 2));
  out.push(...muted(X(k - 2), Y(worst) + 20, L(m.worst), { width: 90 }), ...muted(X(k - 1) + 4, Y(after) - 30, L(m.after), { width: 90 }));
  out.push(line(268, Y(worst), 268, Y(after), 'mc-arc'), line(260, Y(worst), 276, Y(worst), 'mc-arc'), line(260, Y(after), 276, Y(after), 'mc-arc'));
  out.push(rect(2, 242, 296, 40, 'mc-cell'), ...say(150, 262, `${L(m.fromWorst)}: +${Math.round(after - worst)}`, { width: 288 }));
  out.push(rect(2, 288, 296, 40, 'mc-cell-on'), ...bold(150, 308, `${L(m.fromUsual)}: ${after >= usual ? '+' : ''}${Math.round(after - usual)}`, { width: 288, cls: 'mc-on' }));
  return [out, 330];
}

// Small counts: add the late ones and all of them, then divide; the average of the percentages gives another number.
export function addup(m, L) {
  need(m.months.length === 3 && m.counts.every((c) => c.length === 2 && c[0] >= 0 && c[1] >= c[0] && c[1] > 0), 'three months of [late, all]');
  const late = m.counts.reduce((s, c) => s + c[0], 0);
  const all = m.counts.reduce((s, c) => s + c[1], 0);
  const whole = Math.round((100 * late) / all);
  const average = Math.round(mean(m.counts.map(([l, n]) => (100 * l) / n)));
  need(average - whole >= 4, 'the two ways give clearly different numbers');
  const of = (l, n) => L({ nl: `${l} van ${n}`, en: `${l} of ${n}` });
  const out = [...bold(150, 10, L(m.what))];
  m.months.forEach((name, i) => {
    const x = 2 + i * 101;
    out.push(rect(x, 24, 94, 56, 'mc-cell'), ...muted(x + 47, 40, L(name), { width: 90 }), ...bold(x + 47, 63, of(...m.counts[i]), { width: 90 }));
  });
  out.push(...down(150, 84, 112), rect(2, 114, 296, 66, 'mc-cell-on'), ...say(150, 134, L(m.add), { width: 286, cls: 'mc-on' }), ...bold(150, 161, `${of(late, all)} = ${whole}%`, { cls: 'mc-on mc-big' }));
  out.push(rect(2, 200, 296, 66, 'mc-ext'), ...muted(150, 220, `${L(m.no)}: ${L(m.wrong)}`), ...bold(150, 246, `${average}%`, { cls: 'mc-big' }));
  return [out, 268];
}

// A ranking gives everyone a place; groups say only who clearly differs.
export function rankgroups(m, L) {
  need(m.sites.length === 6 && m.groups.length === 3, 'six sites, three groups');
  const out = [...bold(58, 14, L(m.ranking), { width: 110 }), ...bold(218, 14, L(m.grouped), { width: 150 })];
  m.sites.forEach((s, i) => out.push(rect(2, 32 + i * 38, 112, 32, 'mc-cell'), ...say(58, 48 + i * 38, `${i + 1}. ${s}`, { width: 106 })));
  const at = [[32, 44, [0]], [82, 144, [1, 2, 3, 4]], [232, 44, [5]]];
  at.forEach(([y, h, who], g) => {
    out.push(rect(138, y, 160, h, g === 1 ? 'mc-cell' : 'mc-cell-on'), ...bold(218, y + (g === 1 ? 24 : 14), L(m.groups[g]), { width: 154, font: 13, cls: g === 1 ? 'mc-s' : 'mc-s mc-on' }));
    out.push(...say(218, y + (g === 1 ? 84 : 32), who.map((i) => m.sites[i]).join(', '), { width: 150, font: 13, cls: g === 1 ? 'mc-s' : 'mc-s mc-on' }));
  });
  return [out, 278];
}

// An if-then rule: what is counted and by whom, and beside every outcome what will be done.
export function ifthen(m, L) {
  need(m.rows.length >= 3 && m.rows.length <= 4 && m.rows.every((r) => r.when && r.then), 'three or four outcomes, each with what is done');
  const out = [rect(2, 2, 296, 62, 'mc-node-on'), ...bold(150, 22, L(m.ask), { width: 286, cls: 'mc-on' }), ...say(150, 45, L(m.who), { width: 286, font: 13, cls: 'mc-s mc-on' })];
  m.rows.forEach((r, i) => {
    const y = 76 + i * 58;
    out.push(rect(2, y, 134, 50, 'mc-cell'), ...say(69, y + 25, L(r.when), { width: 126 }), line(136, y + 25, 155, y + 25, 'mc-arc'), arrow(163, y + 25, 1, 0));
    out.push(rect(166, y, 132, 50, 'mc-cell'), ...bold(232, y + 25, L(r.then), { width: 124 }));
  });
  return [out, 70 + m.rows.length * 58];
}

// Three pairs that are not the same: the sign between them says that the two figures cannot be compared yet.
export function unlike(m, L) {
  need(m.rows.length === 3 && m.rows.every((r) => r.pair.length === 2), 'three questions, two sides each');
  const out = [];
  m.rows.forEach((r, i) => {
    const y = i * 96;
    out.push(...bold(150, y + 12, L(r.name)));
    r.pair.forEach((p, k) => out.push(rect(2 + k * 168, y + 26, 128, 52, 'mc-cell'), ...say(66 + k * 168, y + 52, L(p), { width: 120 })));
    out.push(line(140, y + 47, 160, y + 47, 'mc-arc'), line(140, y + 57, 160, y + 57, 'mc-arc'), line(156, y + 38, 144, y + 66, 'mc-arc'));
  });
  return [out, 272];
}

// Two teams with the same bad month, one of them gets an action: both come back to their usual level.
export function bothback(m, L) {
  const lines = [m.acted, m.left];
  need(lines.every((a) => nums(a, 9)) && m.acted.length === m.left.length && m.worst >= 5 && m.left.length - m.worst > 3, 'two lines of the same months, the bad one with five before and three after');
  const usual = lines.map((a) => limitsOf(a.slice(0, m.worst)));
  need(lines.every((a, k) => a[m.worst] === Math.min(...a) && !signalIn(a, usual[k]) && Math.abs(mean(a.slice(m.worst + 1)) - usual[k].c) < 2), 'both have their worst month by chance and return to the usual level');
  const X = across(m.left.length);
  const cut = (X(m.worst) + X(m.worst + 1)) / 2;
  const out = [];
  lines.forEach((a, k) => {
    const top = k * 152;
    const Y = scale([...m.acted, ...m.left], top + 34, top + 126);
    out.push(...bold(8, top + 12, L(k ? m.leftName : m.actedName), { anchor: 'start', width: 190 }), rect(cut, top + 26, 298 - cut, 108, 'mc-zone', 0));
    out.push(flat(Y(usual[k].c), 'mc-dash'), ...run(a, X, Y, (v, i) => i === m.worst));
    if (!k) out.push(line(cut, top + 20, cut, top + 134, 'mc-spine'), ...muted(cut, top + 10, L(m.action), { width: 90 }));
  });
  out.push(...muted((cut + 298) / 2, 298, L(m.wait), { width: 100 }), ...key(8, 298, L(m.usual), 'mc-dash'));
  return [out, 308];
}

// An action line in a chart. The last week crosses it, and what was agreed hangs from that week.
export function lineplan(m, L) {
  need(nums(m.values, 10) && m.rows.length === 4, 'values: at least ten; four lines of agreement');
  const last = m.values.length - 1;
  const base = limitsOf(m.values.slice(0, last));
  need(m.line < base.c && m.line > base.lcl && m.values.every((v, i) => (v < m.line) === (i === last)) && !signalIn(m.values, base), 'an early line: only the last week is under it, and that week is no signal yet');
  const X = across(m.values.length, 14, 262);
  const Y = scale([...m.values, base.ucl], 4, 112);
  const y = Y(m.values[last]);
  const out = [line(8, Y(base.c), 292, Y(base.c), 'mc-frame'), flat(Y(m.line), 'mc-dash'), ...run(m.values, X, Y, (v, i) => i === last), ...down(262, y + 9, 138)];
  out.push(...key(8, 124, L(m.name), 'mc-dash'), ...key(130, 124, L(m.average), 'mc-frame'));
  m.rows.forEach((r, i) => {
    const top = 140 + i * 48;
    out.push(rect(2, top, 296, 42, 'mc-cell'), dot(24, top + 21, 12, 'mc-head'), ...bold(24, top + 21, String(i + 1), { width: 20, cls: 'mc-on' }), ...say(48, top + 21, L(r), { width: 240, anchor: 'start' }));
  });
  return [out, 326];
}

// Looking back from today: first over the outcome to the moment of choosing, only then the outcome, then ahead.
export function jumpback(m, L) {
  need(m.points.length === 4 && m.asks.length === 3, 'four moments (then, outcome, now, next), three questions');
  const at = [34, 112, 182, 254];
  const y = 112;
  const out = [line(8, y, 284, y, 'mc-axis'), arrow(292, y, 1, 0, 'mc-head-m')];
  const n = (x, top, i) => [dot(x, top, 12, 'mc-head'), ...bold(x, top, String(i), { width: 20, cls: 'mc-on' })];
  [[0, 78], [1, 34], [3, 34]].forEach(([to, ry], i) => {
    const [x0, x1] = [at[2] + (to > 2 ? 5 : -5 + i * 3), at[to]];
    out.push(path(`M${x0} ${y - 9}A${Math.abs(x1 - x0) / 2} ${ry} 0 0 ${to > 2 ? 1 : 0} ${x1} ${y - 14}`, 'mc-arc'), arrow(x1, y - 8, 0, 1, 'mc-head', 10));
    out.push(...n((x0 + x1) / 2, y - 11 - ry, i + 1));
  });
  m.points.forEach((p, i) => out.push(dot(at[i], y, i === 2 ? 7 : 5, i === 2 ? 'mc-head' : 'mc-run-dot'), ...bold(at[i], y + 24, L(p), { width: 76 })));
  m.asks.forEach((a, i) => out.push(rect(2, 168 + i * 50, 296, 44, 'mc-cell'), ...n(24, 190 + i * 50, i + 1), ...say(48, 190 + i * 50, L(a), { width: 240, anchor: 'start' })));
  return [out, 314];
}

// A pair of scales: what waiting costs against what a wrong choice costs.
export function costscales(m, L) {
  need([m.wait, m.wrong].every((a) => a.length >= 2 && a.length <= 3), 'two or three costs of waiting and of a wrong choice');
  const rows = Math.max(m.wait.length, m.wrong.length);
  const out = [line(150, 40, 150, 92, 'mc-spine'), line(62, 48, 238, 48, 'mc-spine'), dot(150, 48, 8, 'mc-head'), line(124, 94, 176, 94, 'mc-spine'), ...bold(150, 14, L(m.weigh))];
  [[2, 74, m.waitName, m.wait], [154, 226, m.wrongName, m.wrong]].forEach(([x, cx, name, list]) => {
    out.push(line(cx, 48, cx - 56, 112, 'mc-thin'), line(cx, 48, cx + 56, 112, 'mc-thin'));
    out.push(rect(x, 112, 144, 46, 'mc-cell-on'), ...bold(x + 72, 135, L(name), { width: 140, cls: 'mc-on' }));
    list.forEach((s, i) => out.push(rect(x, 164 + i * 46, 144, 42, 'mc-cell'), ...say(x + 72, 185 + i * 46, L(s), { width: 138, font: 13, cls: 'mc-s' })));
  });
  out.push(...muted(150, 194 + rows * 46, L(m.note), { width: 270 }));
  return [out, 220 + rows * 46];
}
