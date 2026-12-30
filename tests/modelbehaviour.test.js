// The drawings of perf.behaviour (src/ui/modelbehaviour.js): every card draws as plain safe nodes, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as shapes from '../src/ui/modelbehaviour.js';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import CARDS from '../src/content/courses/models/perf.behaviour.js';

const own = Object.values(CARDS);
const of = (shape) => own.find((c) => c.shape === shape).draw;
const refused = (shape, change, message) => assert.throws(() => drawing({ shape, draw: { ...of(shape), ...change } }, 'nl'), message);
const flat = (nodes) => nodes.flatMap((n) => [n, ...flat(n.kids || [])]);

test('every shape of the file is used, and draws plain safe nodes with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.deepEqual([...new Set(own.map((c) => c.shape))].sort(), Object.keys(shapes).sort());
  for (const c of own) for (const lang of ['nl', 'en']) {
    const [list, height] = drawing(c, lang);
    assert.ok(height <= MAX_HEIGHT, `${c.shape} ${height}`);
    for (const n of flat(list)) {
      assert.match(n.tag, /^(g|path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => ['style', 'href', 'fill', 'stroke'].includes(k) || k.startsWith('on')), c.shape);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, c.shape);
      if (n.tag !== 'g') for (const k of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${k}[ ,{]`), `${c.shape} ${k}`);
    }
  }
  assert.ok(fs.statSync(new URL('../src/ui/modelbehaviour.js', import.meta.url)).size < 25000);
});

test('no other drawing file has a shape with the same name', () => {
  const dir = new URL('../src/ui/', import.meta.url);
  const others = fs.readdirSync(dir).filter((f) => /^model.*\.js$/.test(f) && f !== 'modelbehaviour.js').map((f) => fs.readFileSync(new URL(f, dir), 'utf8')).join('\n');
  for (const name of Object.keys(shapes)) assert.doesNotMatch(others, new RegExp(`function ${name}\\b`), name);
});

test('wrong data is refused, so that no card draws something untrue', () => {
  refused('behaveday', { after: 0.3 }, /counted share grows/);
  refused('behavesplit', { panels: [] }, /two panels/);
  refused('behaveways', { ways: of('behaveways').ways.slice(1) }, /four ways/);
  refused('behavepress', { heavy: undefined });
  refused('behavetwouses', { left: undefined });
  refused('behavecheck', { side: [] }, /some of the eight/);
  refused('behavecheck', { side: [9] }, /some of the eight/);
  refused('behavetrial', { choices: [] }, /three choices/);
  const { fined, free } = of('behaveweeks');
  refused('behaveweeks', { free: { ...free, sums: free.sums.slice(1) } }, /same weeks/);
  refused('behaveweeks', { to: 20 }, /before, with and after/);
  refused('behaveweeks', { fined: { ...fined, of: 1 } }, /from 0 to 25/);
  refused('behavethreshold', { near: undefined });
  refused('behavelinks', { to: [] }, /two on each side/);
  refused('behavefour', { choices: [] }, /four choices/);
  refused('behavehandover', { lines: [] }, /three lines/);
  refused('behavethoughts', { reasons: [] }, /four reasons/);
  refused('behaveasked', { rows: of('behaveasked').rows.map((r) => ({ ...r, share: 120 })) }, /from 0 to 100/);
  refused('behaveroom', { early: undefined });
  refused('behavetop', { left: [] }, /three levels/);
});

test('the drawing follows the published numbers', () => {
  // Gneezy and Rustichini 2000, table 2: the averages of the four periods, and Minson 2018, study 3.
  const { fined, free } = of('behaveweeks');
  const mean = (g, a, b) => Math.round((g.sums.slice(a - 1, b).reduce((x, y) => x + y) / g.of / (b - a + 1)) * 10) / 10;
  assert.deepEqual([mean(fined, 1, 4), mean(fined, 5, 16), mean(fined, 17, 20)], [8, 16.4, 18.7]);
  assert.deepEqual([mean(free, 1, 4), mean(free, 5, 16), mean(free, 17, 20)], [10, 9.2, 8.3]);
  const bars = drawing({ shape: 'behaveasked', draw: of('behaveasked') }, 'nl')[0].filter((n) => n.attrs.class === 'mc-cell-on').map((n) => Math.round(n.attrs.width / 2.46));
  assert.deepEqual(bars, [8, 61, 89]);
});
