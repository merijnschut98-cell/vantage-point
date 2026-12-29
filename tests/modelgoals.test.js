// The drawings of perf.goals (src/ui/modelgoals.js): every card draws as plain safe nodes, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as shapes from '../src/ui/modelgoals.js';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import CARDS from '../src/content/courses/models/perf.goals.js';

const own = Object.values(CARDS).filter((c) => shapes[c.shape]);
const of = (shape) => own.find((c) => c.shape === shape).draw;
const refused = (shape, change, message) => assert.throws(() => drawing({ shape, draw: { ...of(shape), ...change } }, 'nl'), message);

test('every shape of the file is used, and draws plain safe nodes with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.deepEqual([...new Set(own.map((c) => c.shape))].sort(), Object.keys(shapes).sort());
  for (const c of own) for (const lang of ['nl', 'en']) {
    const [list, height] = drawing(c, lang);
    assert.ok(height <= MAX_HEIGHT, `${c.shape} ${height}`);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => ['style', 'href', 'fill', 'stroke'].includes(k) || k.startsWith('on')), c.shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, c.shape);
      for (const k of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${k}[ ,{]`), `${c.shape} ${k}`);
    }
  }
  assert.ok(fs.statSync(new URL('../src/ui/modelgoals.js', import.meta.url)).size < 25000);
});

test('wrong data is refused, so that no card draws something untrue', () => {
  const rows = of('letterrows').rows;
  refused('letterrows', { rows: rows.slice(0, 3) }, /four to six/);
  refused('letterrows', { rows: [{ ...rows[0], letter: 'X' }, ...rows.slice(1)] }, /starts with its letter/);
  refused('goalchart', { aim: 90 }, /above its aim/);
  refused('supports', { pillars: of('supports').pillars.slice(1) }, /three pillars/);
  refused('weeks', { values: [1, 2, 3] }, /eight weeks/);
  refused('weeks', { lines: [{ at: 999, kind: 'aim' }] }, /inside the axis/);
  refused('weeks', { band: { from: 50, to: 40 } }, /band from low to high/);
  refused('aims', { panels: [] }, /two panels/);
  refused('whyhow', { levels: of('whyhow').levels.slice(2) }, /three or four/);
  refused('rollup', { goal: { ...of('rollup').goal, n: 7 } }, /less than the goal/);
  refused('handdown', { levels: of('handdown').levels.slice(2) }, /two or three/);
  refused('xmatrix', { sides: of('xmatrix').sides.slice(1) }, /four sides/);
  refused('ogsm', { marks: [of('ogsm').goals] }, /four marks/);
  refused('pages3', { pages: of('pages3').pages.map((p) => ({ ...p, kind: 'none' })) }, /a sketch each/);
  refused('okr', { results: of('okr').results.map((r) => ({ ...r, to: r.from })) }, /from a number to another/);
  refused('scorebar', { reached: 30 }, /between the start and the aim/);
  refused('expect', { rows: of('expect').rows.map((r) => ({ ...r, at: 0 })) }, /inside its spread/);
  refused('fourdx', { four: [] }, /four disciplines/);
  refused('wigboard', { leads: of('wigboard').leads.map((l) => ({ ...l, hits: [true] })) }, /every week/);
  refused('twolines', { lag: [1, 2] }, /same weeks/);
  refused('yesno', { ways: [] }, /two ways/);
  refused('stepline', { hold: undefined });
  refused('catchball', { up: undefined });
});

test('what is drawn follows from the numbers', () => {
  const said = (shape) => drawing(own.find((c) => c.shape === shape), 'nl')[0].map((n) => n.text).filter(Boolean);
  assert.ok(said('rollup').includes('niet gedekt: 3'));
  assert.ok(said('scorebar').includes('score 0,6'));
  const baseline = drawing(CARDS['perf.goals.targets.baseline'], 'nl')[0].filter((n) => n.tag === 'circle' && n.attrs.class === 'mc-head-on' && n.attrs.cy < 270);
  assert.equal(baseline.length, 3);
});
