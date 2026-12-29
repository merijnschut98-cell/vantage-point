// The drawings of perf.variation (src/ui/modelvariation.js): plain safe nodes, wrong data refused, and every line keeps to the
// module's own rules for a signal.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as file from '../src/ui/modelvariation.js';
import { drawing, MAX_HEIGHT, SHAPE_NAMES } from '../src/ui/modelshapes.js';
import CARDS from '../src/content/courses/models/perf.variation.js';

const { medianOf, rangesOf, limitsOf, signalIn, ...shapes } = file;
const own = Object.values(CARDS).filter((c) => shapes[c.shape]);
const of = (shape) => own.find((c) => c.shape === shape).draw;
const refused = (shape, change, message) => assert.throws(() => drawing({ shape, draw: { ...of(shape), ...change } }, 'nl'), message);
const said = (id, lang = 'nl') => drawing(CARDS[id], lang)[0].map((n) => n.text).filter(Boolean);

test('every shape of the file is used, and draws plain safe nodes with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.deepEqual([...new Set(own.map((c) => c.shape))].sort(), Object.keys(shapes).sort());
  for (const c of own) for (const lang of ['nl', 'en']) {
    assert.ok(SHAPE_NAMES.includes(c.shape));
    const [list, height] = drawing(c, lang);
    assert.ok(height <= MAX_HEIGHT, `${c.shape} ${height}`);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => ['style', 'href', 'fill', 'stroke'].includes(k) || k.startsWith('on')), c.shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, c.shape);
      for (const k of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${k}[ ,{]`), `${c.shape} ${k}`);
    }
  }
  assert.ok(fs.statSync(new URL('../src/ui/modelvariation.js', import.meta.url)).size < 25000);
});

test('median, limits and signals follow the rules of the module', () => {
  assert.equal(medianOf([3, 1, 2]), 2);
  assert.equal(medianOf([4, 1, 3, 2]), 2.5);
  assert.deepEqual(rangesOf([5, 2, 6]), [3, 4]);
  // the ten weeks of the lesson perf.variation.signals: average 85, limits about 74 and 96
  const l = limitsOf([86, 82, 88, 84, 85, 90, 83, 87, 84, 81]);
  assert.deepEqual([l.c, l.lcl, l.ucl, l.url].map(Math.round), [85, 74, 96, 13]);
  const at = { c: 85, lcl: 77, ucl: 93, url: 9.8 };
  assert.equal(signalIn([84, 86, 85, 88], at), false);
  assert.equal(signalIn([84, 76, 85, 86], at), true, 'outside');
  assert.equal(signalIn([84, 79, 89, 86], at), true, 'a jump');
  assert.equal(signalIn([84, ...Array(7).fill(86), 84], at), false, 'seven in a row');
  assert.equal(signalIn([84, ...Array(8).fill(86)], at), true, 'eight in a row');
  assert.equal(signalIn([86, 86, 86, 86, 85, 86, 86, 86, 86], at), false, 'a point on the line ends the run');
});

test('wrong data is refused, so that no card draws something untrue', () => {
  const calm = of('hiss').panels[0];
  refused('hiss', { panels: [calm, calm] }, /no signal in the first strip/);
  refused('hiss', { panels: [of('hiss').panels[1], of('hiss').panels[1]] }, /no signal in the first strip/);
  refused('hiss', { from: 2 }, /begins inside/);
  refused('middles', { values: calm.values }, /average and the median differ/);
  refused('middles', { values: [...of('middles').values.slice(0, 13), 60] }, /there is no signal/);
  refused('xmr', { values: calm.values }, /one jump above its own/);
  refused('redroute', { asks: of('redroute').asks.slice(0, 1) }, /an action each/);
  refused('newlimits', { after: of('newlimits').after.slice(0, 8) }, /at least twelve/);
  refused('newlimits', { after: of('newlimits').before }, /lasting step up/);
  refused('baselines', { months: [72, 75, 70, 74, 73, 76, 71, 73, 60, 74] }, /worst month is chance/);
  refused('baselines', { months: [72, 78, 69, 75, 71, 77, 70, 72, 71, 74] }, /last but one is the worst/);
  refused('addup', { counts: [[1, 10], [1, 10], [2, 20]] }, /clearly different/);
  refused('addup', { counts: [[3, 2], [1, 8], [2, 30]] }, /three months/);
  refused('rankgroups', { sites: ['A'] }, /six sites/);
  refused('ifthen', { rows: of('ifthen').rows.slice(0, 2) }, /three or four outcomes/);
  refused('unlike', { rows: of('unlike').rows.slice(1) }, /three questions/);
  refused('bothback', { left: of('bothback').left.map((v, i) => (i > 6 ? v + 6 : v)) }, /return to the usual level/);
  refused('bothback', { left: of('bothback').left.slice(1) }, /same months/);
  refused('lineplan', { line: 80 }, /early line/);
  refused('lineplan', { values: [...of('lineplan').values.slice(0, 11), 70] }, /no signal yet/);
  refused('jumpback', { points: of('jumpback').points.slice(1) }, /four moments/);
  refused('costscales', { wait: of('costscales').wait.slice(1) }, /two or three costs/);
});

test('what is drawn follows from the numbers', () => {
  assert.ok(said('perf.variation.regress.action').includes('Tegen de slechtste maand: +11'));
  assert.ok(said('perf.variation.regress.action').includes('Tegen het gewone niveau: +1'));
  assert.ok(said('perf.variation.smallcounts.count').includes('4 van 40 = 10%'));
  assert.ok(said('perf.variation.smallcounts.count', 'en').includes('4 of 40 = 10%'));
  assert.ok(said('perf.variation.smallcounts.count').includes('23%'));
  assert.deepEqual(said('perf.variation.signals.redweek', 'en').filter((t) => /^(yes|no)$/.test(t)), ['yes', 'no', 'yes', 'no', 'yes', 'no']);
  const coloured = drawing(CARDS['perf.variation.signals.limits'], 'nl')[0].filter((n) => n.tag === 'rect' && n.attrs.class === 'mc-head');
  assert.equal(coloured.length, 1);
});
