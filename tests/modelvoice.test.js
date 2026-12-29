// The drawings of speak.talk and speak.voice (src/ui/modelvoice.js): plain safe nodes within the height, wrong data refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { drawing, MAX_HEIGHT } from '../src/ui/modelshapes.js';
import talk from '../src/content/courses/models/speak.talk.js';
import voice from '../src/content/courses/models/speak.voice.js';

const SHAPES = ['halves', 'rows', 'pair', 'hooks', 'phrases', 'rate', 'stresswords', 'tones', 'voicebox', 'torso', 'aim'];
const cards = [...Object.values(talk), ...Object.values(voice)].filter((c) => SHAPES.includes(c.shape));
const first = (shape) => cards.find((c) => c.shape === shape);

test('every shape is used by a card', () => {
  for (const shape of SHAPES) assert.ok(first(shape), shape);
});

test('every drawing: plain safe nodes, within the height, the same every time, with a colour for every class', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const card of cards) for (const lang of ['nl', 'en']) {
    const [list, height] = drawing(card, lang);
    const at = `${card.shape} ${card.name.en} ${lang}`;
    assert.ok(height <= MAX_HEIGHT, `${at} ${height}`);
    assert.deepEqual(drawing(card, lang), [list, height]);
    for (const n of list) {
      assert.match(n.tag, /^(path|line|polygon|rect|circle|ellipse|text)$/);
      assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k === 'fill' || k === 'stroke' || k.startsWith('on')), at);
      assert.doesNotMatch(Object.values(n.attrs).join(' '), /NaN|undefined|Infinity/, at);
      if (n.tag === 'path' && !/z$/i.test(n.attrs.d)) assert.match(css, new RegExp(`\\.${n.attrs.class}[^{]*\\{[^}]*fill: none`), `${at}: an open path in ${n.attrs.class} would be filled black`);
      for (const c of n.attrs.class.split(' ')) assert.match(css, new RegExp(`\\.${c}[ ,{]`), `${at} ${c}`);
    }
  }
});

test('a drawing with nothing to draw is refused', () => {
  for (const shape of SHAPES) assert.throws(() => drawing({ shape, draw: {} }, 'nl'), shape);
});
