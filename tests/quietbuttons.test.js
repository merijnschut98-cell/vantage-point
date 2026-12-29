import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

// Unslop phase 1 (11 Dec): one primary button, quiet text buttons for hint and back,
// three button variants, one icon per card, upright glosses, scaleX bars.
installFakeDom();
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
const tNl = translator('nl');
const fakeApp = () => ({ t: tNl, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-11-02', go() {}, setState(s) { this.state = s; } });
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const rule = (sel) => { const m = css.match(new RegExp(`(?:^|\\n)${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([^}]*)\\}`)); assert.ok(m, `rule ${sel}`); return m[1]; };

const numQs = [
  { id: 'eng.fx.n0', q: 'Hoeveel is 2 + 2?', number: 4, tolerance: 0.01, why: 'w' },
  { id: 'eng.fx.n1', q: 'Hoeveel is 3 + 3?', number: 6, tolerance: 0.01, why: 'w' },
];
const termsOf = () => [{ term: 'optelling', def: 'bij elkaar' }];

test('question card: the check is the only primary button and comes first; the hint is quiet text in the row after it', () => {
  const box = document.createElement('div');
  renderFlashQuiz(fakeApp(), { questions: numQs, termsOf, onDone() {} }, box);
  const face = box.querySelector('.fc-front');
  const kids = [...face.children];
  assert.equal(face.querySelectorAll('.btn-primary').length, 1);
  assert.ok(face.querySelector('.quiz-actions .btn-primary'));
  const row = face.querySelector('.quiet-row');
  assert.ok(kids.indexOf(row) > kids.indexOf(face.querySelector('.quiz-actions')));
  const hint = row.querySelector('.quiz-hint-btn');
  assert.ok(hint.classList.contains('btn-quiet'));
  assert.ok(!hint.classList.contains('btn-ghost'), 'no outline on a quiet button');
});

test('the three button variants are defined together: primary, secondary (outline, .btn-ghost) and quiet (text)', () => {
  assert.match(css, /Button variants/);
  assert.match(rule('.btn-quiet'), /background: transparent/);
  assert.match(rule('.btn-quiet'), /border-color: transparent/);
  assert.match(rule('.btn-quiet'), /min-height: 44px/);
  assert.match(rule('.btn-quiet'), /color: var\(--accent-dark\)/);
  assert.match(rule('.quiet-row'), /display: flex/);
  assert.match(css, /\.btn-quiet\.small \{[^}]*min-height: 44px/);
});

test('no dashed borders on locked test chips; a locked item is not a button', () => {
  assert.doesNotMatch(css, /\.test-chip\.locked \{[^}]*dashed/);
  assert.doesNotMatch(css, /\.test-chip\.coming \{[^}]*dashed/);
});

test('glosses are upright, not italic', () => {
  assert.doesNotMatch(rule('.term-en'), /italic/);
});

test('progress bars scale, they do not animate width', () => {
  assert.doesNotMatch(css, /transition:[^;}]*\bwidth\b/);
  assert.match(rule('.pbar > i'), /transform-origin: left/);
  assert.match(rule('.pbar > i'), /width: 100%/);
});

test('icons: one fixed size, heading or muted colour; petrol only on the next step', () => {
  for (const sel of ['.start-subject .ico', '.row-icon', '.row-chev', '.today-what .ico']) {
    const r = rule(sel);
    assert.doesNotMatch(r, /accent-dark/, sel);
  }
  assert.match(rule('.card-icons .ico, .hero-title .ico'), /width: 18px; height: 18px/);
});

test('the next-lesson card has one icon beside the subject, none on the title', () => {
  const src = fs.readFileSync(new URL('../src/ui/home.js', import.meta.url), 'utf8');
  const card = src.slice(src.indexOf('function startCard'), src.indexOf('function subjectTiles'));
  assert.match(card, /'start-subject' \}, ico\(/);
  assert.doesNotMatch(card, /const title = [^\n]*ico\(/);
  assert.doesNotMatch(card, /replaceChildren\(ico|textContent = ico/);
});

test('the sparkline has an empty line that says what will appear, and ignores non-numbers', async () => {
  assert.ok(tNl('chartEmpty').length > 10);
  assert.ok(translator('en')('chartEmpty').length > 10);
  const { chartValues } = await import('../src/ui/progress.js');
  assert.deepEqual(chartValues([100, undefined, NaN, null, 120]), [100, 120]);
});

test('welcome dots keep even gaps: the dot changes length without a width animation or a scaled box', () => {
  // a scaled 24 px box leaves 16 px of empty layout next to each short dot, so the gaps differ (review, 11 Dec)
  assert.doesNotMatch(rule('.welcome-dots i'), /scaleX/);
  assert.doesNotMatch(rule('.welcome-dots i'), /transition:[^;]*\bwidth\b/);
  assert.match(rule('.welcome-dots i'), /width: 8px/);
  assert.match(rule('.welcome-dots i.on'), /width: 24px/);
});

test('a quiet button directly on a screen sits centred under the primary, not stretched full width', () => {
  assert.match(rule('.lesson > .btn-quiet'), /align-self: center/);
  assert.match(rule('.practice-test > .btn-quiet'), /align-self: center/);
});
