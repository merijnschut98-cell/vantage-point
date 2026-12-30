import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const at = css.indexOf('/* Deck flashcard */');
const flair = css.indexOf('/* ---- v16 flair');
const next = css.indexOf('/* Deck ', at + 1);
const block = css.slice(at, next > 0 && next < flair ? next : flair);
const rule = (sel) => { const m = block.match(new RegExp(`\\n${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`)); assert.ok(m, `rule ${sel}`); return m[1]; };

test('the block sits before the pager block and the flair marker', () => {
  assert.ok(at > 0 && at < css.indexOf('/* Deck pager */') && at < flair);
});
test('keyframes are deck-fc-*, deck-turn-* or deck-buzz; the turn is a slow start and a soft landing; nothing loops or holds', () => {
  const names = [...block.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  assert.deepEqual(names.sort(), ['deck-buzz', 'deck-fc-fade', 'deck-fc-in', 'deck-fc-out', 'deck-fc-xp', 'deck-turn-in', 'deck-turn-out']);
  const turn = [[/card-copy /, '.25,.4,.3,1'], [/(fc-out|card-turn-out) /, '.5,0,.9,.6'], [/(fc-in|card-turn-in) /, '.1,.4,.4,1']];
  for (const line of block.split('\n')) for (const m of line.matchAll(/cubic-bezier\([^)]*\)/g)) assert.equal(m[0], `cubic-bezier(${(turn.find(([re]) => re.test(line)) || [0, '.2,.8,.2,1'])[1]})`, line);
  assert.doesNotMatch(block, /infinite|\b(forwards|both)\b|#[0-9a-f]{3,6}\b|gradient\(/i);
  assert.doesNotMatch(block, /border-radius:[^;]*\b\d+px/, 'radii come from tokens');
  assert.doesNotMatch(css.slice(flair), /fc-|deck-buzz/, 'nothing of the flashcard lives after the flair marker');
});
test('classes rest at their end state', () => {
  assert.match(rule('.fc-face.fc-out'), /transform: rotateY\(90deg\)/);
  assert.doesNotMatch(rule('.fc-face.fc-in'), /transform:/);
  assert.match(rule('.fc'), /perspective: 1200px/);
  assert.match(rule('.fc-buzz'), /animation: deck-buzz 260ms/);
});
test('reduced motion: the only exception to the global kill is the fade', () => {
  const m = block.match(/@media \(prefers-reduced-motion: reduce\) \{([\s\S]*?)\n\}/);
  assert.ok(m);
  assert.match(m[1], /\.fc \.fc-face\.fc-fade \{ animation: deck-fc-fade 150ms cubic-bezier\(\.2,\.8,\.2,1\) !important; \}/);
  assert.equal((m[1].match(/animation:/g) || []).length, 1);
});
test('a wrong option is outlined, not re-padded; the textarea fills the card and grows down', () => {
  assert.match(rule('.opt.fc-wrong'), /outline: 2px solid var\(--bad\)/);
  assert.doesNotMatch(rule('.opt.fc-wrong'), /padding/);
  const ta = rule('textarea.fc-grow');
  for (const d of ['width: 100%', 'max-width: 100%', 'min-width: 0', 'box-sizing: border-box', 'resize: none', 'field-sizing: content']) assert.ok(ta.includes(d), d);
  assert.doesNotMatch(ta, /max-height/);
});
test('a locked wrong option that has keyboard focus still shows the focus ring (WCAG 2.4.7)', () => {
  const f = rule('.opt.fc-wrong:focus-visible, .fc-wrong-part:focus-visible');
  assert.match(f, /outline: 2px solid var\(--accent\)/);
  assert.match(f, /outline-offset: 2px/);
  assert.match(f, /box-shadow: inset 0 0 0 2px var\(--bad\)/);
  assert.ok(block.indexOf('.opt.fc-wrong:focus-visible') > block.indexOf('\n.opt.fc-wrong {'), 'after the plain rule, so it wins');
});
test('the back question is muted, small and clamped, and nothing overrides that', () => {
  const q = rule('.fc-q');
  for (const d of ['margin: 0', 'font-size: var(--text-sm)', 'color: var(--muted)', '-webkit-line-clamp: 2', 'overflow: hidden']) assert.ok(q.includes(d), d);
  assert.doesNotMatch(block, /fc-clamp/);
});
test('a right option keeps the focus ring: border-color, no outline', () => {
  const r = rule('.opt.fc-right');
  assert.match(r, /border-color: var\(--good\)/);
  assert.doesNotMatch(r, /outline/);
});
test('a wrong part is outlined in brick; the live region is visually hidden', () => {
  assert.match(rule('.fc-wrong-part'), /outline: 2px solid var\(--bad\)/);
  const l = rule('.fc-live');
  assert.match(l, /position: absolute/);
  assert.match(l, /clip-path: inset\(50%\)/);
});

test('in the deck the whole card turns, so a face has no perspective of its own: Chrome painted the answer askew after the turn', () => {
  assert.match(css, /\n\.reel-x \.reel-card \.fc \{ perspective: none; \}/);
});
