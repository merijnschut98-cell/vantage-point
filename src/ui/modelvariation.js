// The model cards of perf.variation (variation and decisions): noise and signal, the two middle lines, the XmR chart,
// the route for a red figure, new limits after a change, a comparison with the usual level, adding up small counts,
// ranking against grouping, four lines to write down, and the price of waiting against the price of a wrong choice.
// Same pencil and rules as modelshapes.js. Every average, median and limit is worked out here from the card's numbers.
import { need, r1, el, path, line, rect, arrow, text, dot, down } from './modeldraw.js';

const say = (x, y, label, o = {}) => text(x, y, label, { width: 280, ...o });
const bold = (x, y, label, o = {}) => say(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const muted = (x, y, label, o = {}) => say(x, y, label, { font: 13, ...o, cls: `mc-s mc-m ${o.cls || ''}`.trim() });
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
export const medianOf = (a) => { const s = [...a].sort((x, y) => x - y); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
export const rangesOf = (a) => a.slice(1).map((v, i) => Math.abs(v - a[i]));
export const limitsOf = (a) => { const [c, mr] = [mean(a), mean(rangesOf(a))]; return { c, mr, ucl: c + 2.66 * mr, lcl: c - 2.66 * mr, url: 3.268 * mr }; };
const nums = (a, min) => Array.isArray(a) && a.length >= min && a.every(Number.isFinite);
const trace = (pts, cls = 'mc-run') => path(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join(''), cls);
// A scale from the lowest to the highest number that has to be seen, a little wider.
const scale = (all, top, bottom) => { const [lo, hi] = [Math.min(...all), Math.max(...all)]; const pad = (hi - lo) * 0.08 || 1; return (v) => bottom - ((v - lo + pad) / (hi - lo + 2 * pad)) * (bottom - top); };
const across = (n, x0 = 14, x1 = 286) => (i) => x0 + (i * (x1 - x0)) / (n - 1);
const run = (values, X, Y, flag = () => false) => [trace(values.map((v, i) => [X(i), Y(v)])), ...values.map((v, i) => dot(X(i), Y(v), flag(v, i) ? 6 : 3.5, flag(v, i) ? 'mc-head' : 'mc-run-dot'))];
const flat = (y, cls, x0 = 8, x1 = 292) => line(x0, y, x1, y, cls);

// Two strips on one scale: only the usual up and down, and the same with a change that stays.
export function hiss(m, L) {
  need(m.panels.length === 2 && m.panels.every((p) => nums(p.values, 12)), 'two panels of at least twelve numbers');
  const [a, b] = m.panels.map((p) => p.values);
  need(a.length === b.length && m.from > 4 && m.from < b.length - 3, 'the change begins inside the second strip');
  const [before, after] = [b.slice(0, m.from), b.slice(m.from)];
  const noise = Math.max(...before) - Math.min(...before);
  need(mean(after) - mean(before) > noise && Math.max(...a) - Math.min(...a) <= noise + 1, 'the second strip changes by more than the usual up and down');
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
  need(Math.abs(c - med) > 0.8 && m.values.every((v) => v < ucl && v > lcl), 'the average and the median differ, and no point lies outside the limits');
  const X = across(m.values.length);
  const out = [];
  [0, 1].forEach((k) => {
    const top = k * 170;
    const Y = scale([...m.values, ucl, lcl], top + 34, top + 148);
    out.push(...bold(150, top + 12, L(k ? m.runName : m.limitName)));
    if (!k) out.push(flat(Y(ucl), 'mc-dash'), flat(Y(lcl), 'mc-dash'));
    out.push(line(8, Y(k ? med : c), 292, Y(k ? med : c), 'mc-frame'), ...run(m.values, X, Y));
    out.push(...muted(292, top + 160, L(k ? m.median : m.average), { anchor: 'end' }));
    if (!k) out.push(...muted(8, top + 160, L(m.limits), { anchor: 'start' }));
  });
  return [out, 338];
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
  out.push(...muted(150, 166, L(m.natural)));
  out.push(...bold(8, 194, L(m.jumps), { anchor: 'start' }));
  out.push(flat(R(url), 'mc-dash'), line(8, R(mr), 292, R(mr), 'mc-frame'), line(8, R(0), 292, R(0), 'mc-thin'));
  jumps.forEach((j, i) => out.push(rect(X(i + 1) - 5, R(j), 10, R(0) - R(j), j > url ? 'mc-node-on' : 'mc-cell', 1)));
  out.push(...muted(150, 316, L(m.upper)));
  return [out, 326];
}

// A red figure: three questions in order, what you do at a yes, and at three times no.
export function redroute(m, L) {
  need(m.asks.length === 3 && m.does.length === 3, 'three questions, three actions');
  const out = [rect(2, 2, 138, 36, 'mc-node-on', 18), ...bold(71, 20, L(m.start), { width: 128, cls: 'mc-on' })];
  out.push(...down(71, 38, 54));
  m.asks.forEach((a, i) => {
    const y = 56 + i * 82;
    out.push(rect(2, y, 138, 60, 'mc-node'), ...say(71, y + 30, `${L(a)}?`, { width: 130 }));
    out.push(line(140, y + 30, 156, y + 30, 'mc-arc'), arrow(164, y + 30, 1, 0), rect(166, y, 132, 60, 'mc-cell'), ...say(232, y + 30, L(m.does[i]), { width: 124, font: 13, cls: 'mc-s' }));
    out.push(...muted(152, y + 16, L(m.yes), { width: 30 }));
    out.push(...down(71, y + 60, y + 80), ...muted(86, y + 71, L(m.no), { anchor: 'start', width: 40 }));
  });
  out.push(rect(2, 304, 296, 40, 'mc-cell-on'), ...bold(150, 324, L(m.end), { width: 286, cls: 'mc-on' }));
  return [out, 346];
}

// A change that stays: the old limits come from the weeks before it, the new ones only from the weeks after.
export function newlimits(m, L) {
  need(nums(m.before, 10) && nums(m.after, 8), 'before: at least ten, after: at least eight');
  const [a, b] = [limitsOf(m.before), limitsOf(m.after)];
  need(mean(m.after) > a.ucl && m.after.every((v) => v <= b.ucl && v >= b.lcl) && m.before.every((v) => v <= a.ucl && v >= a.lcl), 'a lasting step up, both parts inside their own limits');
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
  const usual = mean(m.months.slice(0, k - 2));
  const [worst, after] = [m.months[k - 2], m.months[k - 1]];
  need(worst < Math.min(...m.months.slice(0, k - 2)) && after - worst > 3 * Math.abs(after - usual), 'the last but one is the worst, the last is back near the usual level');
  const X = across(k, 14, 244);
  const Y = scale([...m.months, usual + 6], 40, 210);
  const out = [flat(Y(usual), 'mc-dash', 8, 250), ...muted(8, Y(usual) - 34, L(m.usual), { anchor: 'start', width: 200 })];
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
  const out = [];
  m.months.forEach((name, i) => {
    const x = 2 + i * 101;
    out.push(rect(x, 2, 94, 56, 'mc-cell'), ...muted(x + 47, 18, L(name), { width: 90 }), ...bold(x + 47, 41, of(...m.counts[i]), { width: 90 }));
  });
  out.push(...down(150, 62, 90, 'mc-arc'), rect(2, 92, 296, 66, 'mc-cell-on'), ...say(150, 112, L(m.add), { width: 286, cls: 'mc-on' }), ...bold(150, 139, `${of(late, all)} = ${whole}%`, { cls: 'mc-on mc-big' }));
  out.push(rect(2, 178, 296, 66, 'mc-ext'), ...muted(150, 198, `${L(m.no)}: ${L(m.wrong)}`), ...bold(150, 224, `${average}%`, { cls: 'mc-big' }));
  return [out, 246];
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

// Something to write down: a head and four numbered lines.
export function noted(m, L) {
  need(m.rows.length === 4, 'four lines');
  const out = [rect(2, 2, 296, 56, 'mc-node-on'), ...bold(150, 30, L(m.head), { width: 284, cls: 'mc-on' })];
  m.rows.forEach((r, i) => {
    const y = 66 + i * 58;
    out.push(rect(2, y, 296, 52, 'mc-cell'), dot(26, y + 26, 14, 'mc-head'), ...bold(26, y + 26, String(i + 1), { width: 20, cls: 'mc-on' }), ...say(50, y + 26, L(r), { width: 240, anchor: 'start' }));
  });
  return [out, 298];
}

// A pair of scales: what waiting costs against what a wrong choice costs.
export function costscales(m, L) {
  need(m.wait.length === 3 && m.wrong.length >= 2 && m.wrong.length <= 3, 'three costs of waiting, two or three of a wrong choice');
  const out = [line(150, 40, 150, 92, 'mc-spine'), line(62, 48, 238, 48, 'mc-spine'), dot(150, 48, 8, 'mc-head'), arrow(150, 108, 0, -1, 'mc-head', 20), ...bold(150, 14, L(m.weigh))];
  [[2, 74, m.waitName, m.wait], [154, 226, m.wrongName, m.wrong]].forEach(([x, cx, name, list]) => {
    out.push(line(cx, 48, cx - 56, 112, 'mc-thin'), line(cx, 48, cx + 56, 112, 'mc-thin'));
    out.push(rect(x, 112, 144, 46, 'mc-cell-on'), ...bold(x + 72, 135, L(name), { width: 140, cls: 'mc-on' }));
    list.forEach((s, i) => out.push(rect(x, 164 + i * 46, 144, 42, 'mc-cell'), ...say(x + 72, 185 + i * 46, L(s), { width: 138, font: 13, cls: 'mc-s' })));
  });
  out.push(...muted(150, 326, L(m.note), { width: 270 }));
  return [out, 356];
}
