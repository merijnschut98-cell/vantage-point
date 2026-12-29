// The drawings of perf.rhythm (src/ui/modelrhythm.js): every card draws as plain safe nodes, and wrong data is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as shapes from '../src/ui/modelrhythm.js';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import CARDS from '../src/content/courses/models/perf.rhythm.js';

const own = Object.values(CARDS).filter((c) => shapes[c.shape]);
const card = (shape) => own.find((c) => c.shape === shape);
const of = (shape) => card(shape).draw;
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
      if (n.tag === 'rect') assert.ok(n.attrs.y + n.attrs.height < height, `${c.shape}: the lower edge of a box is cut off`);
    }
  }
  assert.ok(fs.statSync(new URL('../src/ui/modelrhythm.js', import.meta.url)).size < 25000);
});

test('wrong data is refused, so that no card draws something untrue', () => {
  refused('rhythmmove', { rhythms: [] }, /four rhythms/);
  refused('rhythmmove', { cases: of('rhythmmove').cases.map((c) => ({ ...c, to: c.at })) }, /moves from one/);
  refused('rhythmcascade', { levels: of('rhythmcascade').levels.slice(1) }, /three levels/);
  refused('rhythmfade', { mine: [] }, /three moments/);
  refused('rhythmdone', { before: [1, 2] }, /four weeks/);
  refused('rhythmdone', { after: [6, 7, 7, 7] }, /count is lower/);
  refused('rhythmlist', { items: [] }, /four lines/);
  refused('rhythmhours', { open: 45 }, /whole weeks/);
  refused('rhythmwindow', { ways: [] }, /two ways/);
  refused('rhythmopen', { pieces: [] }, /three pieces/);
  refused('rhythmsilence', { one: undefined });
  refused('rhythmpark', { urgent: undefined });
  refused('rhythmaction', { vague: of('rhythmaction').good }, /vague one of two/);
  refused('rhythmends', { ends: [] }, /two teams/);
  refused('rhythmspan', { own: [] }, /two of their own/);
  refused('rhythmtrend', { values: [1, 2, 3] }, /at least 12/);
  refused('rhythmtrend', { values: [...of('rhythmtrend').values, 40] }, /better than the one before/);
  refused('rhythmtrend', { values: of('rhythmtrend').values.map((v, i) => i * 5) }, /falls slowly/);
  refused('rhythmrun', { actual: [17, 18, 21, 18, 26] }, /year is red/);
  refused('rhythmbowl', { actual: [] }, /one to six months/);
  refused('rhythmsieve', { rows: ['blue'] }, /red, green or odd/);
  refused('rhythmsignals', { charts: [...of('rhythmsignals').charts].reverse() }, /too few points first/);
  refused('rhythmsignals', { limits: [0, 100] }, /one point outside/);
  refused('rhythmways', { ways: [] }, /four ways/);
  refused('rhythmrevise', { now: 48 }, /at least 8 lower/);
  refused('rhythmshift', { gain: undefined });
  refused('rhythmback', { answers: [] }, /four answers/);
});

test('what is drawn follows from the numbers', () => {
  const said = (shape) => drawing(card(shape), 'nl')[0].map((n) => n.text).filter(Boolean);
  assert.ok(said('rhythmbowl').includes('Jaar tot nu toe: 76 van 80'));
  assert.ok(said('rhythmhours').includes('week 5'));
  assert.deepEqual(said('rhythmrun').filter((t) => /^[+−]\d/.test(t)), ['−3', '−2', '+1', '−2', '+2', '−3', '−5', '−4', '−6', '−4']);
});
