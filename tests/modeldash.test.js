// The drawings of perf.dashboards (src/ui/modeldash.js): every card draws as plain safe nodes, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as shapes from '../src/ui/modeldash.js';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import CARDS from '../src/content/courses/models/perf.dashboards.js';

const own = Object.values(CARDS).filter((c) => shapes[c.shape]);
const of = (shape) => own.find((c) => c.shape === shape).draw;
const refused = (shape, change, message) => assert.throws(() => drawing({ shape, draw: { ...of(shape), ...change } }, 'nl'), message);
const nodes = (id) => drawing(CARDS[`perf.dashboards.${id}`], 'nl')[0];

test('every shape of the file is used, and draws plain safe nodes with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.deepEqual([...new Set(own.map((c) => c.shape))].sort(), Object.keys(shapes).sort());
  for (const c of own) for (const lang of ['nl', 'en']) {
    const [list, height] = drawing(c, lang);
    assert.ok(height <= MAX_HEIGHT, `${c.shape} ${height}`);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => ['style', 'href', 'fill', 'stroke'].includes(k) || k.startsWith('on')), c.shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, c.shape);
      for (const k of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${k}[ ,{]`), `${c.shape} ${k}`);
    }
  }
});

test('the shapes are described in the writer brief', () => {
  const brief = fs.readFileSync(new URL('../docs/superpowers/content/briefs/model-cards-writer.md', import.meta.url), 'utf8');
  for (const name of Object.keys(shapes)) assert.ok(brief.includes(`| \`${name}\` |`), name);
});

test('wrong data is refused, so that no card draws something untrue', () => {
  const rows = CARDS['perf.dashboards.decide.uses'].draw.rows;
  refused('dashrows', { rows: rows.slice(1) }, /three or four rows/);
  refused('dashrows', { rows: [{ ...rows[1], sketch: 'pie' }, ...rows.slice(1)] }, /sketch: one of/);
  refused('dashrows', { rows: [{ ...rows[1], sketch: 'toString' }, ...rows.slice(1)] }, /sketch: one of/);
  refused('dashrows', { rows: [{ ...rows[0], beside: '' }, ...rows.slice(1)] }, /never stands alone/);
  refused('dashrows', { rows: [...rows, rows[1]], flow: true }, /with three rows/);
  refused('dashfive', { bars: [...of('dashfive').bars].reverse() }, /large to small/);
  refused('dashfive', { names: [] }, /five choices/);
  refused('dashcues', { values: [36, 30] }, /two rising values/);
  refused('dashspark', { rows: of('dashspark').rows.map((r) => ({ ...r, shown: '50%' })) }, /ends at the number shown/);
  refused('dashperiod', { values: [1, 2, 3, 4, 5, 6] }, /a cut after the peak/);
  refused('dashvary', { to: 30 }, /every month in the band/);
  refused('dashvary', { plan: 36 }, /last one above plan/);
  refused('dashgrey', { amount: 0 }, /two kinds/);
  refused('dashhouse', { rows: [['A', 60, 60], ['B', 72, 64], ['C', 50, 53]] }, /each with a variance/);
  refused('dashphone', { gone: [] }, /four things/);
  refused('dashask', { ask: [] }, /two or three/);
  refused('dashask', { end: of('dashask').end.slice(2) }, /an end for each/);
  refused('dashpage', { values: [1, 2] }, /six months/);
});

test('what is drawn follows from the numbers', () => {
  const bars = nodes('clean.labels').filter((n) => n.attrs.class === 'mc-bin');
  assert.ok(bars.every((b) => b.attrs.x === 78), 'every bar starts at zero');
  assert.ok(Math.abs(bars[1].attrs.width / bars[0].attrs.width - 36 / 48) < 0.01);
  assert.deepEqual(nodes('standard.brand').map((n) => n.text).filter((t) => /[+−]/.test(t)), ['+6 goed', '−8 slecht', '+3 goed']);
  const ends = nodes('dense.spark').filter((n) => n.tag === 'circle').map((n) => n.attrs.cy);
  assert.deepEqual([ends[1] - ends[0], ends[2] - ends[1]], [62, 62], 'one scale: 86% stands at the same height in every row');
  const length = nodes('clean.eye').filter((n) => n.tag === 'rect' && n.attrs.class === 'mc-bin');
  assert.notEqual(length[0].attrs.x, length[1].attrs.x, 'the length judgement is about bars that do not share a start');
});
