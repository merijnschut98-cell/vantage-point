// The drawings of src/ui/modelspc.js: every curve, limit, sum and signal follows from the card's numbers, wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { allModels, checkModelData } from '../src/content/courses/validatemodels.js';
import nl from '../src/content/courses/eng/spc.nl.js';
import en from '../src/content/courses/eng/spc.en.js';
import { drawing } from '../src/ui/modelshapes.js';
import { cusumOf, ewmaOf, ewmaLimit, quantile, plotPoints, subgroupChart } from '../src/ui/modelspc.js';

const models = (await allModels(fs))['eng.spc'];
const card = (id) => models[`eng.spc.${id}`];
const nodesOf = (id, lang = 'nl', change = {}) => drawing({ ...card(id), draw: { ...card(id).draw, ...change } }, lang)[0];
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);
const near = (a, b, tol = 0.2) => assert.ok(Math.abs(a - b) < tol, `${a} is not ${b}`);
const wrong = (id, change, message) => {
  const errs = [];
  checkModelData({ ...card(id), draw: { ...card(id).draw, ...change } }, 'card', errs);
  assert.match(errs.join(), message, id);
};
const points = (d) => d.match(/-?[\d.]+ -?[\d.]+/g).map((p) => p.split(' ').map(Number));
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;

test('the file is small and in the shell', () => {
  assert.ok(fs.statSync(new URL('../src/ui/modelspc.js', import.meta.url)).size <= 25 * 1024);
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.ok(sw.includes("'src/ui/modelspc.js'") && sw.includes("'src/content/courses/models/eng.spc.js'"));
});

test('targets: the same shots, moved by the offset and stretched by the spread', () => {
  const id = 'measerror.width';
  const { shots, off, wide } = card(id).draw;
  const dots = ofClass(nodesOf(id), 'mc-flesh', 'circle');
  assert.equal(dots.length, 4 * shots.length);
  const groups = [0, 1, 2, 3].map((i) => dots.slice(i * shots.length, (i + 1) * shots.length));
  const at = (g) => [mean(g.map((d) => d.attrs.cx)), mean(g.map((d) => d.attrs.cy))];
  const range = (g) => Math.max(...g.map((d) => d.attrs.cx)) - Math.min(...g.map((d) => d.attrs.cx));
  near(at(groups[0])[0], 80); near(at(groups[1])[0], 220);
  near(at(groups[2])[0], 80 + off[0]); near(at(groups[2])[1] - at(groups[0])[1], 164 + off[1]);
  near(range(groups[1]) / range(groups[0]), wide[1] / wide[0], 0.05);
  wrong(id, { shots: [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5]] }, /shots/);
  wrong(id, { wide: [30, 9] }, /wide/);
});

test('verdict: the two mistakes are the two cells where truth and verdict differ', () => {
  const nodes = nodesOf('attribute.errors');
  const at = (t) => nodes.find((n) => n.text === t).attrs;
  assert.equal(ofClass(nodes, 'mc-halt', 'rect').length, 2);
  assert.ok(at('Onterechte').x > at('Ontsnapping').x && at('Onterechte').y < at('Ontsnapping').y);
  wrong('attribute.errors', { cells: [] }, /cells/);
});

test('voices: the control limits are the average plus and minus 2.66 times the average moving range', () => {
  const id = 'limits.short';
  const { values, usl, lsl } = card(id).draw;
  const mr = mean(values.slice(1).map((v, i) => Math.abs(v - values[i])));
  const nodes = nodesOf(id);
  const [u, l] = ofClass(nodes, 'mc-arc', 'line').map((n) => n.attrs.y1);
  const [hi, lo] = ofClass(nodes, 'mc-stop', 'line').map((n) => n.attrs.y1);
  const perUnit = (lo - hi) / (usl - lsl);
  near((l - u) / perUnit, 2 * 2.66 * mr);
  near((hi - u) / perUnit, mean(values) + 2.66 * mr - usl);
  assert.ok(u < hi, 'the upper control limit lies above the spec limit');
  assert.equal(ofClass(nodes, 'mc-flesh', 'circle').length, values.filter((v) => v > usl || v < lsl).length);
  assert.equal(ofClass(nodes, 'mc-flesh', 'circle').length, 1);
  wrong(id, { values: [...values.slice(1), 70] }, /stable/);
  wrong(id, { usl: 30 }, /lsl below usl/);
});

test('wander: Cpk uses the average range over d2, Ppk the standard deviation of all, the same distance', () => {
  const id = 'ppk.stable';
  const { groups, usl, lsl } = card(id).draw;
  const all = groups.flat();
  const within = mean(groups.map((g) => Math.max(...g) - Math.min(...g))) / 2.326;
  const overall = Math.sqrt(all.reduce((s, v) => s + (v - mean(all)) ** 2, 0) / (all.length - 1));
  const dist = Math.min(usl - mean(all), mean(all) - lsl);
  assert.ok(overall > 1.5 * within);
  const show = (v) => v.toFixed(2).replace('.', ',');
  const nodes = nodesOf(id);
  assert.ok(texts(nodes).includes(`Cpk ${show(dist / (3 * within))}`), texts(nodes).join('|'));
  assert.ok(texts(nodes).includes(`Ppk ${show(dist / (3 * overall))}`));
  const small = ofClass(nodes, 'mc-arc', 'path');
  assert.equal(small.length, groups.length);
  const wide = (p) => points(p.attrs.d).at(-1)[0] - points(p.attrs.d)[0][0];
  near(wide(ofClass(nodes, 'mc-curve', 'path')[0]) / wide(small[0]), overall / within, 0.05);
  assert.ok(texts(nodes).includes('tijd') && texts(nodesOf(id, 'en')).includes('time'), 'the subgroups follow each other in time');
  small.forEach((p) => { const y = points(p.attrs.d).map((q) => q[1]); assert.ok(Math.max(...y) - Math.min(...y) <= 24, 'a bell stays in its own row'); });
  wrong(id, { groups: groups.slice(0, 2) }, /four subgroups/);
});

test('loss: a square from the target, a quarter half way to the limit', () => {
  const id = 'capspec.manager';
  const nodes = nodesOf(id);
  const curve = points(ofClass(nodes, 'mc-curve', 'path')[0].attrs.d);
  const bottom = curve.reduce((a, b) => (b[1] > a[1] ? b : a));
  near(bottom[0], 150);
  const full = bottom[1] - 92;
  for (const [x, y] of curve) near(bottom[1] - y, full * ((x - 150) / 100) ** 2, 0.3);
  assert.ok(texts(nodes).includes('25%') && texts(nodes).includes('100%'));
  // the old view: full loss beyond the limits, nothing between them
  const blocks = ofClass(nodes, 'mc-halt', 'rect').filter((n) => n.attrs.height > 100);
  assert.equal(blocks.length, 2);
  near(blocks[0].attrs.x + blocks[0].attrs.width, 50); near(blocks[1].attrs.x, 250);
  blocks.forEach((b) => near(b.attrs.height, full));
  assert.equal(ofClass(nodes, 'mc-dash').length, 0);
  wrong(id, { usl: 2 }, /target in the middle/);
});

test('runs: each small chart shows the pattern it is named after, and only values that do are accepted', () => {
  const id = 'patterns.split';
  const { panels } = card(id).draw;
  assert.deepEqual(panels.map((p) => p.kind), ['shift', 'trend', 'cycle', 'mixture', 'strata', 'outside']);
  assert.equal(ofClass(nodesOf(id), 'mc-flesh', 'circle').length, 1);
  const flat = Array(18).fill(0).map((_, i) => (i % 2 ? 0.2 : -0.2));
  panels.forEach((p, i) => {
    if (p.kind === 'strata') return;
    wrong(id, { panels: panels.map((q, j) => (i === j ? { ...q, values: flat } : q)) }, /do not show/);
  });
  wrong(id, { panels: panels.map((q) => (q.kind === 'strata' ? { ...q, values: panels[3].values } : q)) }, /strata/);
  wrong(id, { panels: panels.slice(1) }, /six/);
});

test('runs: no chart gives a signal before the pattern it shows', () => {
  const { panels } = card('patterns.split').draw;
  const before = panels.find((p) => p.kind === 'shift').values;
  const jump = before.findIndex((v) => v > 1);
  let run = 0;
  const longest = Math.max(...before.slice(0, jump).map((v, i) => { run = i && Math.sign(v) === Math.sign(before[i - 1]) ? run + 1 : 1; return run; }));
  assert.ok(jump >= 6 && longest < 7, `a run of ${longest} on one side before the shift`);
  wrong('patterns.split', { panels: panels.map((p) => (p.kind === 'shift' ? { ...p, values: p.values.map((v, i) => (i < jump ? -0.4 : v)) } : p)) }, /do not show a shift/);
});

test('gauge split: the widths are variances, so the pieces add up to the whole', () => {
  const id = 'msa.truth';
  const { part, repeat, repro } = card(id).draw.sigma;
  const nodes = nodesOf(id);
  const bars = ofClass(nodes, 'mc-cell', 'rect').concat(ofClass(nodes, 'mc-band-in', 'rect'));
  const [p, r2] = bars.map((n) => n.attrs.width);
  near(p / 296, part ** 2 / (part ** 2 + repeat ** 2 + repro ** 2), 0.002);
  near(r2 / 296, repro ** 2 / (repeat ** 2 + repro ** 2), 0.002);
  // the numbers on the back: shares of the variance add up, shares of sigma do not
  const whole = part ** 2 + repeat ** 2 + repro ** 2;
  const pct = (x) => `${Math.round(100 * x)}%`;
  const back = card(id).parts.map((p) => p[1].nl).join(' ');
  for (const v of [part ** 2 / whole, 1 - part ** 2 / whole, part / Math.sqrt(whole), Math.sqrt(repeat ** 2 + repro ** 2) / Math.sqrt(whole)]) assert.ok(back.includes(pct(v)), pct(v));
  wrong(id, { sigma: { part: 0, repeat: 1, repro: 1 } }, /sigma/);
});

test('guard: a strip of U off both limits, on one scale', () => {
  const id = 'uncertainty.guard';
  const nodes = nodesOf(id);
  for (const t of ['24,950', '25,050', '24,958', '25,042', 'U = 0,008 mm']) assert.ok(texts(nodes).includes(t), t);
  const [go] = ofClass(nodes, 'mc-go', 'rect');
  const [s1, s2] = ofClass(nodes, 'mc-wait', 'rect');
  // the unproven strip runs from U outside a limit to U inside it (ISO 14253-1: the uncertainty zone)
  near(s1.attrs.width / 2 / (go.attrs.width + s1.attrs.width), 0.008 / 0.1, 0.002);
  near(s1.attrs.x + s1.attrs.width, go.attrs.x); near(go.attrs.x + go.attrs.width, s2.attrs.x);
  const [b1, b2] = ofClass(nodes, 'mc-halt', 'rect');
  near(b1.attrs.x + b1.attrs.width, s1.attrs.x); near(s2.attrs.x + s2.attrs.width, b2.attrs.x);
  assert.ok(b1.attrs.width > 10 && b2.attrs.width > 10);
  wrong(id, { u: 0.02 }, /u above 0/);
  assert.ok(texts(nodesOf(id, 'en')).includes('24.958'));
  wrong(id, { u: 0.06 }, /u above 0/);
  wrong(id, { digits: 1 }, /digits/);
});

test('mixing: the same readings, the shift signals with one spindle a subgroup and not with two', () => {
  const id = 'charts.freeze';
  const { a, b, stable } = card(id).draw;
  const one = subgroupChart(a, stable);
  const two = subgroupChart(a.map((g, i) => [g[0], g[1], b[i][0], b[i][1]]), stable);
  near(one.mid, mean(a.slice(0, stable).map(mean)), 1e-9);
  assert.deepEqual(one.means.map((v, i) => (v > one.ucl || v < one.lcl ? i : null)).filter((i) => i !== null), [6, 7]);
  assert.equal(two.means.filter((v) => v > two.ucl || v < two.lcl).length, 0);
  assert.ok(two.ucl - two.lcl > 2.5 * (one.ucl - one.lcl));
  near(one.ucl - one.mid, 0.729 * mean(a.slice(0, stable).map((g) => Math.max(...g) - Math.min(...g))), 1e-9);
  assert.equal(ofClass(nodesOf(id), 'mc-flesh', 'circle').length, 2);
  wrong(id, { b: b.slice(1) }, /as many moments/);
  wrong(id, { stable: 8 }, /before the shift/);
});

test('CUSUM and EWMA run on the same readings: no single reading signals, both memories do, after the shift', () => {
  const [c, e] = [card('smallshift.cusum').draw, card('smallshift.price').draw];
  assert.deepEqual(c.readings, e.readings);
  assert.ok(c.readings.every((z) => Math.abs(z) < 3));
  let run = 0;
  const sums = cusumOf(c.readings, c.k);
  const first = sums.findIndex((v) => v > c.h);
  const average = ewmaOf(e.readings, e.lambda);
  const out = average.findIndex((v) => Math.abs(v) > ewmaLimit(e.lambda));
  // nor does a run of eight on one side arrive first
  const eight = c.readings.findIndex((z) => { run = z > 0 ? run + 1 : 0; return run === 8; });
  assert.ok(first >= 8 && out >= 8 && eight === -1, `${first} ${out} ${eight}`);
  assert.ok(sums.slice(0, 8).every((v) => v === 0) && first === 14 && out === 15, 'the seventh and the eighth reading after the shift; the back of CUSUM names the seventh');
  near(mean(c.readings.slice(0, 8)), -0.1, 0.15);
  assert.ok(Math.abs(mean(c.readings.slice(8)) - 1.3) < 0.2);
  near(ewmaLimit(0.2), 1, 1e-9);
  assert.deepEqual(cusumOf([1, -1, -1, 2], 0.5), [0.5, 0, 0, 1.5]);
  assert.deepEqual(ewmaOf([1, 1], 0.5), [0.5, 0.75]);
  for (const id of ['smallshift.cusum', 'smallshift.price']) {
    const nodes = nodesOf(id);
    const red = ofClass(nodes, 'mc-flesh', 'circle');
    assert.ok(red.length > 0, id);
    wrong(id, { readings: [1, 2] }, /at least twelve/);
  }
  wrong('smallshift.cusum', { h: 0 }, /above 0/);
  wrong('smallshift.price', { lambda: 1.2 }, /lambda/);
});

test('the worked CUSUM example in the lesson adds up, and only the CUSUM signals', () => {
  for (const [lang, file] of [['nl', nl], ['en', en]]) {
    const { text, reveal } = file.lessons.find((l) => l.id === 'eng.spc.smallshift').parts.find((p) => p.id === 'choose').example;
    const list = (re) => text.match(re)[1].match(/\d+/g).map(Number);
    const bags = list(/(?:metingen|readings): ([^.]*) g\./);
    const sums = list(/(?:De som|The sum): ([^.]*) g\./);
    assert.deepEqual(cusumOf(bags.map((v) => v - 500), 1), sums, lang);
    assert.equal(sums.findIndex((v) => v > 10), sums.length - 1, 'the last reading gives the signal');
    assert.ok(reveal.includes(String(sums.at(-1))) && bags.every((v) => v > 494 && v < 506));
    let run = 0;
    assert.ok(Math.max(...bags.map((v) => { run = v > 500 ? run + 1 : 0; return run; })) < 7, 'no long run on the ordinary chart');
  }
});

test('probability plot: normal readings lie on the line, skewed ones bend far above it at the top', () => {
  const [a, b] = card('nonnormal.why').draw.panels.map((p) => plotPoints(p.values));
  near(quantile(0.5), 0, 1e-9); near(quantile(0.975), 1.959964, 1e-4); near(quantile(0.001), -3.090232, 1e-4);
  const size = (pts) => pts.at(-1).v - pts[0].v;
  assert.ok(a.every((q) => Math.abs(q.v - q.at) < 0.06 * size(a)));
  assert.ok(b.at(-1).v - b.at(-1).at > 0.2 * size(b) && b[0].v > b[0].at && b[8].v < b[8].at);
  assert.equal(ofClass(nodesOf('nonnormal.why'), 'mc-dot-on', 'circle').length, a.length + b.length);
  wrong('nonnormal.why', { panels: [] }, /two sets/);
});

test('ocap: three checks in order, then escalate, and always a note', () => {
  const nodes = nodesOf('patterns.ocap');
  const y = (t) => nodes.find((n) => n.text && n.text.startsWith(t)).attrs.y;
  assert.ok(y('Signaal') < y('Het stuk') && y('Het stuk') < y('Het meetmiddel') && y('Het meetmiddel') < y('De laatste') && y('De laatste') < y('Niets') && y('Niets') < y('Noteer'));
  wrong('patterns.ocap', { checks: [] }, /three checks/);
  const long = { nl: 'Kijken naar de laatste gereedschapswissel', en: 'x' };
  wrong('patterns.ocap', { checks: [long, long, long] }, /two lines/);
});
