// The model cards of Measurement and SPC: targets, the verdict table, two voices, bells that wander, the loss square,
// chart patterns, the gauge split, the guard band, rational subgroups, CUSUM, EWMA, the probability plot and the OCAP.
// Same pencil and rules as modelshapes.js. Every curve, limit, sum and signal is worked out here from the card's numbers.
import { need, r1, el, path, line, rect, arrow, text, wrap } from './modeldraw.js';

const say = (x, y, label, o = {}) => text(x, y, label, { width: 200, ...o });
const bold = (x, y, label, o = {}) => say(x, y, label, { ...o, cls: `mc-b ${o.cls || ''}`.trim() });
const dot = (x, y, cls = 'mc-run-dot', r = 3.5) => el('circle', { class: cls, cx: r1(x), cy: r1(y), r });
const comma = (L, v, digits) => { const s = v.toFixed(digits); return L({ nl: s.replace('.', ','), en: s }); };
const nums = (a, min) => Array.isArray(a) && a.length >= min && a.every(Number.isFinite);
const sum = (a) => a.reduce((s, v) => s + v, 0);
const mean = (a) => sum(a) / a.length;
const sd = (a) => Math.sqrt(sum(a.map((v) => (v - mean(a)) ** 2)) / (a.length - 1));
const spread = (a) => Math.max(...a) - Math.min(...a);
const trace = (pts, cls) => path(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join(''), cls);
const bell = (X, mu, s, base, high, cls) => trace(Array.from({ length: 61 }, (_, i) => -3 + i / 10).map((z) => [X(mu + z * s), base - high * Math.exp(-z * z / 2)]), cls);

// Four targets: aim off or not, spread small or wide. The same shots every time, moved by the offset and stretched.
export function targets(m, L) {
  need(m.shots.length >= 5 && Math.abs(mean(m.shots.map((s) => s[0]))) < 0.01 && Math.abs(mean(m.shots.map((s) => s[1]))) < 0.01, 'shots: at least five, their average in the middle');
  need(m.off.length === 2 && m.off.every(Number.isFinite) && Math.hypot(...m.off) > 0 && m.wide.length === 2 && m.wide[1] > m.wide[0] && m.wide[0] > 0, 'off: an offset; wide: small, then large');
  const out = [];
  [0, 1].forEach((i) => out.push(...bold(80 + i * 140, 12, L(m.cols[i]), { width: 140 })));
  [0, 1].forEach((j) => {
    const top = 28 + j * 164; // a row has its name on a strip, a column has it on top
    out.push(rect(2, top, 296, 26, 'mc-node'), ...say(150, top + 13, L(m.rows[j]), { width: 290 }));
    [0, 1].forEach((i) => {
      const [cx, cy] = [80 + i * 140, top + 94];
      for (const r of [60, 40, 20]) out.push(el('circle', { class: r === 20 ? 'mc-node' : 'mc-frame', cx, cy, r }));
      out.push(line(cx - 6, cy, cx + 6, cy, 'mc-stop'), line(cx, cy - 6, cx, cy + 6, 'mc-stop'));
      for (const [dx, dy] of m.shots) out.push(dot(cx + j * m.off[0] + dx * m.wide[i], cy + j * m.off[1] + dy * m.wide[i], 'mc-flesh', 4.5));
    });
  });
  return [out, 350];
}

// What the part is against what the inspector says. cells: [good passed, good rejected, bad passed, bad rejected].
export function verdict(m, L) {
  need(m.cols.length === 2 && m.rows.length === 2 && m.cells.length === 4, 'two verdicts, two kinds of part, four cells');
  const [x0, w, y0, h] = [86, 104, 58, 100];
  const out = [...say(x0 + w + 2, 16, L(m.judge), { width: 200, cls: 'mc-m' }), ...say(44, 24, L(m.part), { width: 92, cls: 'mc-m' })];
  m.cols.forEach((c, i) => out.push(...bold(x0 + w / 2 + i * (w + 4), 40, L(c), { width: w })));
  m.rows.forEach((r, j) => out.push(...bold(40, y0 + h / 2 + j * (h + 4), L(r), { width: 80 })));
  m.cells.forEach((c, k) => {
    const [i, j] = [k % 2, Math.floor(k / 2)];
    const [x, y] = [x0 + i * (w + 4), y0 + j * (h + 4)];
    const wrongOne = i !== j; // the two mistakes stand across the right answers
    out.push(rect(x, y, w, h, wrongOne ? 'mc-halt' : 'mc-go'), ...say(x + w / 2, y + h / 2, L(c), { width: w - 10, cls: wrongOne ? 'mc-b' : '' }));
  });
  return [out, y0 + 2 * h + 6];
}

// A run of values between the control limits it works out itself (average, plus and minus 2.66 times the average moving
// range), with the customer's limits on the same ruler.
export function voices(m, L) {
  need(nums(m.values, 12), 'values: at least twelve');
  need(Number.isFinite(m.lsl) && m.usl > m.lsl, 'lsl below usl');
  const mr = mean(m.values.slice(1).map((v, i) => Math.abs(v - m.values[i])));
  const c = mean(m.values);
  const [ucl, lcl] = [c + 2.66 * mr, c - 2.66 * mr];
  need(m.values.every((v) => v < ucl && v > lcl), 'values: this picture shows a stable process, every value inside its limits');
  const all = [...m.values, ucl, lcl, m.lsl, m.usl];
  const [lo, hi] = [Math.min(...all), Math.max(...all)];
  const Y = (v) => 250 - ((v - lo) / (hi - lo)) * 214;
  const X = (i) => 14 + (i * 196) / (m.values.length - 1);
  const out = [];
  for (const v of [ucl, lcl]) out.push(line(8, Y(v), 216, Y(v), 'mc-arc'));
  out.push(line(8, Y(c), 216, Y(c), 'mc-thin'));
  for (const v of [m.usl, m.lsl]) out.push(line(8, Y(v), 252, Y(v), 'mc-stop'));
  out.push(trace(m.values.map((v, i) => [X(i), Y(v)]), 'mc-run'));
  m.values.forEach((v, i) => out.push(v > m.usl || v < m.lsl ? dot(X(i), Y(v), 'mc-flesh', 6) : dot(X(i), Y(v))));
  out.push(...bold(298, Y(m.usl), L(m.usln), { anchor: 'end', width: 44 }), ...bold(298, Y(m.lsl), L(m.lsln), { anchor: 'end', width: 44 }));
  out.push(...bold(8, Y(ucl) - 12, L(m.ucl), { anchor: 'start' }), ...bold(8, Y(lcl) + 14, L(m.lcl), { anchor: 'start' }));
  [[m.process, 'mc-arc', 284], [m.customer, 'mc-stop', 316]].forEach(([l, cls, y]) => out.push(line(10, y, 46, y, cls), ...say(56, y, L(l), { anchor: 'start', width: 240 })));
  return [out, 332];
}

// Small bells, one a subgroup, and the wide bell of everything together. Within sigma: average range / d2.
const D2 = { 2: 1.128, 3: 1.693, 4: 2.059, 5: 2.326 };
export function wander(m, L) {
  const n = m.groups.length && m.groups[0].length;
  need(m.groups.length >= 4 && D2[n] && m.groups.every((g) => g.length === n && nums(g, n)), 'at least four subgroups of the same size, 2 to 5');
  need(m.usl > m.lsl, 'lsl below usl');
  const all = m.groups.flat();
  const c = mean(all);
  const within = mean(m.groups.map(spread)) / D2[n];
  const overall = sd(all);
  const near = Math.min(m.usl - c, c - m.lsl);
  const [lo, hi] = [Math.min(m.lsl, c - 3 * overall), Math.max(m.usl, c + 3 * overall)];
  const X = (v) => 44 + ((v - lo) / (hi - lo)) * 238;
  const k = m.groups.length;
  const out = [...bold(163, 30, L(m.short), { width: 230 })];
  const base = (i) => 70 + i * 25;
  m.groups.forEach((g, i) => out.push(line(X(lo), base(i), X(hi), base(i), 'mc-thin'), bell(X, mean(g), within, base(i), 23, 'mc-arc')));
  const low = base(k - 1);
  out.push(...say(16, base(0) - 12, L(m.time), { width: 32, cls: 'mc-m' }), line(16, base(0) + 2, 16, low - 8, 'mc-axis'), arrow(16, low, 0, 1, 'mc-head-m'));
  out.push(...bold(163, low + 22, L(m.long), { width: 230 }), line(X(lo), low + 98, X(hi), low + 98, 'mc-axis'), bell(X, c, overall, low + 98, 56, 'mc-curve'));
  for (const [v, l] of [[m.lsl, m.lsln], [m.usl, m.usln]]) out.push(line(X(v), 46, X(v), low + 8, 'mc-stop'), line(X(v), low + 36, X(v), low + 98, 'mc-stop'), ...bold(X(v), 10, L(l), { width: 40 }));
  [[m.cpk, within, 2], [m.ppk, overall, 154]].forEach(([l, s, x]) => out.push(rect(x, low + 110, 144, 34, 'mc-node'), ...bold(x + 72, low + 127, `${L(l)} ${comma(L, near / (3 * s), 2)}`, { width: 140 })));
  return [out, low + 146];
}

// The loss grows with the square of the distance to the target; the old view only looks at the two limits.
export function loss(m, L) {
  need(m.usl > m.target && Math.abs((m.usl - m.target) - (m.target - m.lsl)) < 1e-9, 'the target in the middle of the two limits');
  need(m.marks.length > 0 && m.marks.every((f) => f > 0 && f <= 1), 'marks: parts of the way to the limit');
  const [base, top] = [262, 92];
  const X = (f) => 150 + f * 100;
  const Y = (cost) => base - cost * (base - top);
  // the old view: nothing between the limits, everything beyond them
  const out = [rect(4, top, X(-1) - 4, base - top, 'mc-halt', 0), rect(X(1), top, 296 - X(1), base - top, 'mc-halt', 0)];
  out.push(trace(Array.from({ length: 47 }, (_, i) => -1.15 + i / 20).map((f) => [X(f), Y(f * f)]), 'mc-curve'), line(8, base, 292, base, 'mc-axis'));
  for (const f of [-1, 1]) out.push(line(X(f), top - 8, X(f), base + 8, 'mc-stop'));
  out.push(line(150, base - 6, 150, base + 8, 'mc-stop'));
  for (const f of m.marks) out.push(line(X(f), base, X(f), Y(f * f), 'mc-thin'), dot(X(f), Y(f * f), 'mc-dot-on', 5), ...bold(X(f) - 9, Y(f * f) - 8, `${Math.round(f * f * 100)}%`, { anchor: 'end', width: 60 }));
  out.push(...bold(X(-1), base + 22, L(m.lsln), { width: 50 }), ...bold(150, base + 22, L(m.goal), { width: 80 }), ...bold(X(1), base + 22, L(m.usln), { width: 50 }));
  out.push(...say(8, 16, `${L(m.y)} ↑`, { anchor: 'start', width: 280, cls: 'mc-m' }));
  out.push(line(10, 310, 46, 310, 'mc-curve'), rect(10, 332, 36, 20, 'mc-halt', 4));
  [[m.square, 310], [m.post, 342]].forEach(([l, y]) => out.push(...say(56, y, L(l), { anchor: 'start', width: 240 })));
  return [out, 358];
}

// Six small charts. Values in standard deviations from the middle; limits at 3. Each kind has to show its own pattern.
const longest = (v, ok) => v.reduce(([best, run], x, i) => { const r = ok(x, i) ? run + 1 : 0; return [Math.max(best, r), r]; }, [0, 0])[0];
const inside = (v) => v.every((x) => Math.abs(x) < 3);
const PATTERN = {
  shift: (v) => { const at = v.findIndex((x) => x > 1); const old = v.slice(0, at); return inside(v) && at >= 6 && v.slice(at).length >= 9 && v.slice(at).every((x) => x > 1) && Math.max(longest(old, (x) => x > 0), longest(old, (x) => x < 0)) < 7; },
  trend: (v) => inside(v) && longest(v, (x, i) => i > 0 && x > v[i - 1]) >= 7,
  cycle: (v) => { const ups = v.map((x, i) => x > 0.8 && !(v[i - 1] > 0.8)); const at = ups.flatMap((u, i) => (u ? [i] : [])); return inside(v) && at.length >= 3 && new Set(at.slice(1).map((a, i) => a - at[i])).size === 1; },
  strata: (v) => longest(v, (x) => Math.abs(x) < 1) >= 15,
  mixture: (v) => inside(v) && v.every((x) => Math.abs(x) > 1) && v.some((x) => x > 0) && v.some((x) => x < 0),
  outside: (v) => v.filter((x) => Math.abs(x) > 3).length === 1,
};
export function runs(m, L) {
  need(m.panels.length === 6, 'six patterns');
  const out = [];
  m.panels.forEach((p, k) => {
    need(PATTERN[p.kind] && nums(p.values, 15) && PATTERN[p.kind](p.values), `values do not show a ${p.kind}`);
    const [x, y] = [2 + (k % 2) * 152, Math.floor(k / 2) * 118];
    const Y = (v) => y + 69 - v * 11;
    const X = (i) => x + 8 + (i * 128) / (p.values.length - 1);
    out.push(rect(x, y + 22, 144, 90, 'mc-lane'), ...bold(x + 72, y + 11, L(p.label), { width: 144 }));
    for (const v of [3, -3]) out.push(line(x + 2, Y(v), x + 142, Y(v), 'mc-dash'));
    out.push(line(x + 2, Y(0), x + 142, Y(0), 'mc-thin'), trace(p.values.map((v, i) => [X(i), Y(v)]), 'mc-run'));
    p.values.forEach((v, i) => out.push(dot(X(i), Y(v), Math.abs(v) > 3 ? 'mc-flesh' : 'mc-run-dot', Math.abs(v) > 3 ? 5 : 2.5)));
  });
  return [out, 354];
}

// The spread in squares: parts and gauge add up to the whole, repeatability and reproducibility to the gauge.
export function gaugesplit(m, L) {
  need([m.sigma.part, m.sigma.repeat, m.sigma.repro].every((s) => s > 0), 'sigma: part, repeat and repro above 0');
  const [p, a, b] = [m.sigma.part ** 2, m.sigma.repeat ** 2, m.sigma.repro ** 2];
  const g = a + b;
  const wp = (296 * p) / (p + g);
  const out = [...bold(150, 14, L(m.all), { width: 290 }), rect(2, 28, 296, 40, 'mc-node')];
  out.push(rect(2, 28, wp, 40, 'mc-cell'), ...bold(2 + wp / 2, 48, L(m.parts), { width: wp }), rect(2 + wp, 28, 296 - wp, 40, 'mc-node-on'));
  out.push(path(`M${r1(2 + wp)} 68L2 134M298 68V134`, 'mc-link'));
  out.push(...bold(150, 118, L(m.gauge), { width: 220 }));
  const wa = (296 * a) / g;
  out.push(rect(2, 136, wa, 40, 'mc-node-on'), rect(2 + wa, 136, 296 - wa, 40, 'mc-band-in'));
  out.push(line(2 + wa, 136, 2 + wa, 176, 'mc-stop'));
  [[m.repeat, m.fixRepeat, 2], [m.repro, m.fixRepro, 154]].forEach(([name, fix, x]) => {
    out.push(path(`M${x === 2 ? r1(2 + wa / 2) : r1(2 + wa + (296 - wa) / 2)} 176V188H${x + 72}V198`, 'mc-link'));
    out.push(...bold(x + 72, 220, L(name), { width: 144 }), arrow(x + 72, 256, 0, 1, 'mc-head-m'), line(x + 72, 240, x + 72, 250, 'mc-axis'));
    out.push(rect(x, 260, 144, 58, 'mc-node'), ...say(x + 72, 289, L(fix), { width: 134 }));
  });
  out.push(...say(150, 340, L(m.note), { width: 290, cls: 'mc-m' }));
  return [out, 354];
}

// A strip of U on both sides of each limit (the uncertainty zone of ISO 14253-1): a reading inside it proves nothing.
export function guard(m, L) {
  need(m.tol > 0 && m.u > 0 && m.u <= 0.17 * m.tol, 'u above 0 and small enough to leave room for red');
  const shown = (v) => Math.abs(Number(v.toFixed(m.digits)) - v) < 1e-9;
  need([m.nominal, m.tol, m.u].every(shown), 'digits: too few');
  const [a, b] = [42, 258];
  const k = (b - a) / (2 * m.tol);
  const s = m.u * k;
  const [y, h] = [84, 66];
  const out = [rect(2, y, a - s - 2, h, 'mc-halt', 0), rect(b + s, y, 298 - b - s, h, 'mc-halt', 0), rect(a - s, y, 2 * s, h, 'mc-wait', 0), rect(b - s, y, 2 * s, h, 'mc-wait', 0), rect(a + s, y, b - a - 2 * s, h, 'mc-go', 0)];
  for (const [x, l, v] of [[a, m.lsln, m.nominal - m.tol], [b, m.usln, m.nominal + m.tol]]) out.push(line(x, 40, x, y + h + 8, 'mc-stop'), ...bold(x, 16, L(l), { width: 60 }), ...say(x, 32, comma(L, v, m.digits), { width: 70 }));
  for (const [x, v] of [[a + s, m.nominal - m.tol + m.u], [b - s, m.nominal + m.tol - m.u]]) out.push(line(x, y, x, y + h + 30, 'mc-dash'), ...bold(x + (x < 150 ? 10 : -10), y + h + 44, comma(L, v, m.digits), { width: 70 }));
  out.push(...bold(150, y + h / 2, L(m.good), { width: b - a - 2 * s - 8 }));
  out.push(path(`M${r1(a)} ${y - 8}V${y - 14}H${r1(a + s)}V${y - 8}`, 'mc-frame'), ...say(a + s + 6, y - 16, `U = ${comma(L, m.u, m.digits)} ${m.unit}`, { anchor: 'start', width: 150 }));
  [[m.good, 'mc-go', 228], [m.band, 'mc-wait', 260], [m.bad, 'mc-halt', 292]].forEach(([l, cls, yy]) => out.push(rect(10, yy - 10, 20, 20, cls, 4), ...say(40, yy, L(l), { anchor: 'start', width: 256 })));
  return [out, 308];
}

// The same process twice: one spindle in each subgroup, or both in one. Limits of an average chart, from the first (stable)
// moments and then frozen: their grand average plus and minus A2 times their average range.
const A2 = { 2: 1.88, 4: 0.729 };
export const subgroupChart = (groups, stable) => {
  const means = groups.map(mean);
  const half = A2[groups[0].length] * mean(groups.slice(0, stable).map(spread));
  const mid = mean(means.slice(0, stable));
  return { means, mid, ucl: mid + half, lcl: mid - half };
};
export function mixing(m, L) {
  need(m.a.length >= 6 && m.a.length === m.b.length && [...m.a, ...m.b].every((g) => nums(g, 4) && g.length === 4), 'a and b: as many moments, four parts each');
  need(m.stable >= 5 && m.stable < m.a.length, 'stable: at least five moments before the shift');
  const charts = [subgroupChart(m.a, m.stable), subgroupChart(m.a.map((g, i) => [g[0], g[1], m.b[i][0], m.b[i][1]]), m.stable)];
  const all = charts.flatMap((c) => [...c.means, c.ucl, c.lcl]);
  const [lo, hi] = [Math.min(...all), Math.max(...all)];
  const scale = 92 / (hi - lo);
  const out = [];
  charts.forEach((c, k) => {
    const top = k * 168;
    out.push(...bold(2, top + 12, L(m.heads[k]), { anchor: 'start', width: 230 }));
    for (let j = 0; j < 4; j++) out.push(dot(246 + j * 15, top + 12, k && j > 1 ? 'mc-dot-on' : 'mc-run-dot', 5));
    const Y = (v) => top + 138 - (v - lo) * scale;
    const X = (i) => 14 + (i * 272) / (c.means.length - 1);
    for (const v of [c.ucl, c.lcl]) out.push(line(6, Y(v), 294, Y(v), 'mc-arc'));
    out.push(line(6, Y(c.mid), 294, Y(c.mid), 'mc-thin'), trace(c.means.map((v, i) => [X(i), Y(v)]), 'mc-run'));
    c.means.forEach((v, i) => out.push(v > c.ucl || v < c.lcl ? dot(X(i), Y(v), 'mc-flesh', 6) : dot(X(i), Y(v))));
    out.push(...say(150, top + 154, L(m.says[k]), { width: 290, cls: 'mc-m' }));
  });
  return [out, 332];
}

// The single readings on their own chart, and below it what a chart with a memory makes of the very same numbers.
function raw(m, L) {
  need(nums(m.readings, 12), 'readings: at least twelve, in standard deviations from the target');
  const X = (i) => 14 + (i * 266) / (m.readings.length - 1);
  const Y = (z) => 74 - z * 16;
  const out = [...bold(2, 10, L(m.raw), { anchor: 'start', width: 296 })];
  for (const z of [3, -3]) out.push(line(6, Y(z), z > 0 ? 274 : 286, Y(z), 'mc-dash'));
  out.push(line(6, Y(0), 286, Y(0), 'mc-thin'), trace(m.readings.map((z, i) => [X(i), Y(z)]), 'mc-run'), ...m.readings.map((z, i) => dot(X(i), Y(z), 'mc-run-dot', 3)));
  out.push(...say(298, Y(3), '3σ', { anchor: 'end', width: 20, cls: 'mc-s' }), ...say(298, Y(0) - 8, L(m.target), { anchor: 'end', width: 40, cls: 'mc-s' }));
  return { out, X };
}
// CUSUM, the upper sum: add the reading minus the slack k, never below zero; a signal above h.
export const cusumOf = (z, k) => z.reduce((all, v) => [...all, Math.max(0, (all[all.length - 1] || 0) + v - k)], []);
export function cusum(m, L) {
  need(m.k > 0 && m.h > 0, 'k and h above 0');
  const { out, X } = raw(m, L);
  const c = cusumOf(m.readings, m.k);
  const [base, top] = [296, Math.max(...c, m.h)];
  const Y = (v) => base - (v / top) * 130;
  out.push(...bold(2, 146, L(m.sum), { anchor: 'start', width: 296 }), line(6, base, 286, base, 'mc-axis'), line(6, Y(m.h), 286, Y(m.h), 'mc-stop'));
  out.push(trace(c.map((v, i) => [X(i), Y(v)]), 'mc-curve'), ...c.map((v, i) => (v > m.h ? dot(X(i), Y(v), 'mc-flesh', 5) : dot(X(i), Y(v), 'mc-dot-on', 3))));
  out.push(...bold(8, Y(m.h) - 10, L(m.limit), { anchor: 'start', width: 180 }), ...say(150, base + 20, L(m.signal), { width: 290, cls: 'mc-m' }));
  return [out, base + 32];
}
// EWMA: z = lambda times the new reading plus the rest of the old z; long-run limits 3 sigma times the root below.
export const ewmaOf = (z, l) => z.reduce((all, v) => [...all, l * v + (1 - l) * (all[all.length - 1] || 0)], []);
export const ewmaLimit = (l) => 3 * Math.sqrt(l / (2 - l));
export function ewma(m, L) {
  need(m.lambda > 0 && m.lambda < 1, 'lambda between 0 and 1');
  const { out, X } = raw(m, L);
  const e = ewmaOf(m.readings, m.lambda);
  const lim = ewmaLimit(m.lambda);
  const Y = (v) => 208 - v * 36;
  out.push(...bold(2, 140, L(m.average), { anchor: 'start', width: 296 }), line(6, Y(0), 286, Y(0), 'mc-thin'));
  for (const v of [lim, -lim]) out.push(line(6, Y(v), 286, Y(v), 'mc-stop'));
  out.push(trace(e.map((v, i) => [X(i), Y(v)]), 'mc-curve'), ...e.map((v, i) => (Math.abs(v) > lim ? dot(X(i), Y(v), 'mc-flesh', 5) : dot(X(i), Y(v), 'mc-dot-on', 3))));
  out.push(...bold(8, Y(lim) - 10, L(m.limit), { anchor: 'start', width: 180 }));
  // the weights: newest on the right, each one the next older times (1 - lambda)
  out.push(...bold(2, 262, L(m.weights), { anchor: 'start', width: 296 }));
  for (let i = 0; i < 8; i++) { const w = m.lambda * (1 - m.lambda) ** i; const hh = (w / m.lambda) * 54; const x = 256 - i * 34; out.push(rect(x, 332 - hh, 28, hh, 'mc-bin', 0)); if (i < 3) out.push(...say(x + 14, 344, `${Math.round(w * 100)}%`, { width: 34, cls: 'mc-s' })); }
  out.push(...say(2, 344, `← ${L(m.older)}`, { anchor: 'start', width: 150, cls: 'mc-m' }));
  return [out, 356];
}

// The normal quantile (Acklam's approximation, more than exact enough for a drawing).
export const quantile = (p) => {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  if (p > 0.5) return -quantile(1 - p);
  if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
};
// Each reading against where a bell curve with the same average and spread expects it (plotting position (i - 3/8) / (n + 1/4)).
export const plotPoints = (values) => [...values].sort((x, y) => x - y).map((v, i) => ({ v, at: mean(values) + sd(values) * quantile((i + 0.625) / (values.length + 0.25)) }));
export function probplot(m, L) {
  need(m.panels.length === 2 && m.panels.every((p) => nums(p.values, 12) && spread(p.values) > 0), 'two sets of at least twelve readings');
  const out = [];
  m.panels.forEach((p, k) => {
    const pts = plotPoints(p.values);
    const all = pts.flatMap((q) => [q.v, q.at]);
    const [lo, hi] = [Math.min(...all), Math.max(...all)];
    const top = k * 176;
    const X = (v) => 40 + ((v - lo) / (hi - lo)) * 250;
    const Y = (v) => top + 152 - ((v - lo) / (hi - lo)) * 122;
    out.push(...bold(150, top + 12, L(p.label), { width: 290 }), line(32, top + 156, 296, top + 156, 'mc-axis'), line(32, top + 26, 32, top + 156, 'mc-axis'));
    out.push(line(X(lo), Y(lo), X(hi), Y(hi), 'mc-dash'), ...pts.map((q) => dot(X(q.at), Y(q.v), 'mc-dot-on', 4)));
    out.push(...say(14, top + 70, '↑', { width: 20, cls: 'mc-m' }), ...say(14, top + 90, L(m.y), { width: 36, cls: 'mc-s' }));
  });
  out.push(...say(296, 346, `${L(m.x)} →`, { anchor: 'end', width: 280, cls: 'mc-m' }));
  return [out, 358];
}

// An action plan as it hangs beside the chart: the checks in order, each with a way out to action, then escalate, then note.
export function ocap(m, L) {
  need(m.checks.length === 3, 'three checks');
  for (const l of ['nl', 'en']) need(m.checks.every((c) => wrap(c[l], 156).length <= 2), 'checks: two lines each at most');
  const out = [rect(2, 2, 190, 34, 'mc-node-on'), ...bold(97, 19, L(m.signal), { width: 184, cls: 'mc-on' })];
  const y = (i) => 52 + i * 62;
  m.checks.forEach((c, i) => {
    out.push(line(97, y(i) - 16, 97, y(i) - 7, 'mc-axis'), arrow(97, y(i), 0, 1, 'mc-head-m'));
    out.push(rect(2, y(i), 190, 46, 'mc-cell'), ...say(18, y(i) + 23, String(i + 1), { width: 20, cls: 'mc-big' }), ...say(34, y(i) + 23, L(c), { anchor: 'start', width: 156 }));
    out.push(line(192, y(i) + 23, 212, y(i) + 23, 'mc-axis'), arrow(218, y(i) + 23, 1, 0, 'mc-head-m'));
  });
  out.push(rect(220, y(0), 78, y(2) + 46 - y(0), 'mc-go'), ...bold(259, (y(0) + y(2) + 46) / 2, L(m.found), { width: 70 }));
  out.push(line(97, y(2) + 46, 97, 231, 'mc-axis'), arrow(97, 238, 0, 1, 'mc-head-m'), rect(2, 240, 190, 46, 'mc-wait'), ...bold(97, 263, L(m.none), { width: 180 }));
  out.push(path('M97 286V300H150V306', 'mc-link'), path('M259 222V300H150', 'mc-link'), arrow(150, 312, 0, 1, 'mc-head-m'));
  out.push(rect(2, 314, 296, 40, 'mc-node'), ...bold(150, 334, L(m.note), { width: 290 }));
  return [out, 356];
}
