// The screens of the spoken gold check: the quiet line on the module screen from silver on, the recording screen
// with its rating, and the result of the final test that may not say gold while the recording is missing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES, loadModule } from '../src/content/courses/index.js';
import { finalTestId } from '../src/core/testrules.js';
import { storedMedal, awardFlair } from '../src/core/flair.js';
import { spokenRating, setSpoken } from '../src/core/spoken.js';

installFakeDom();
// Reduced motion: the card of the recording turns at once (ui/voicepart.js).
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
const { renderPiece, spokenRow } = await import('../src/ui/spokencheck.js');
const { testResultCard } = await import('../src/ui/practicetest.js');

const WORDS = MODULES.find((m) => m.id === 'speak.words');
const t = translator('nl');
const tick = () => new Promise((r) => setTimeout(r, 0));
const stateWith = ({ perfect = 1, best = null } = {}) => {
  const s = defaultState();
  const lessons = Object.fromEntries(WORDS.lessons.map((id) => [id, { passed: 1, ...(perfect ? { perfect: 1 } : {}) }]));
  s.courses.speak = { ...s.courses.speak, lessons, ...(best === null ? {} : { tests: { [finalTestId(WORDS.id)]: { best, last: best, attempts: 1, lastDay: '2026-12-23', byTopic: {}, items: [] } } }) };
  return awardFlair(s, 1).state;
};
const appWith = (state) => {
  const calls = [];
  return { t, lang: 'nl', state, calls, setState(s) { this.state = s; }, go: (s, p) => calls.push([s, p]), today: () => '2026-12-23', openModule: (s, m) => loadModule(s, m, 'nl') };
};
const button = (el, label) => [...el.querySelectorAll('button')].find((b) => b.textContent.trim() === label);

test('the line on the module screen: from silver on, with the step that is still open', () => {
  assert.equal(spokenRow(appWith(stateWith({ perfect: 0 })), WORDS), null, 'bronze');
  assert.equal(spokenRow(appWith(stateWith()), MODULES.find((m) => m.id === 'eng.gridbasics')), null);
  const app = appWith(stateWith());
  const row = spokenRow(app, WORDS);
  assert.ok(row.textContent.includes(t('medalHow_gold_speak', 90)));
  button(row, t('spokenRecord')).click();
  assert.deepEqual(app.calls, [['piece', { subject: 'speak', moduleId: 'speak.words' }]]);
  assert.ok(spokenRow(appWith(stateWith({ best: 95 })), WORDS).textContent.includes(t('spokenNeedRecord')));
  const rated = spokenRow(appWith(setSpoken(stateWith(), WORDS.id, 4, 2)), WORDS);
  assert.ok(rated.textContent.includes(t('spokenNeedTest', 90)));
  assert.ok(button(rated, t('spokenRecordAgain')));
});

test('the result of a test good enough for gold has the way to the recording; other results do not', async () => {
  const css = (await import('node:fs')).readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const sel of [/\.voice-check \.btn\[aria-pressed='true'\]::before \{ content: '\\2713/, /\.spoken-scale \.btn\[aria-pressed='true'\]::after \{ content: '\\2713/]) assert.match(css, sel, 'chosen is visible without colour');
  for (const lang of ['nl', 'en']) for (const k of ['spokenRecord', 'spokenTitle', 'testGoldRecording', 'testGoldRecordingLater', 'spokenNeedRecord']) assert.doesNotMatch(translator(lang)(k), /modulestuk|module piece/);
});

test('without a microphone: say it aloud, check yourself, rate; the rating is stored and gold follows', async () => {
  const app = appWith(stateWith({ best: 95 }));
  const root = document.createElement('div');
  const leave = renderPiece(app, { subject: 'speak', moduleId: 'speak.words' }, root);
  await tick(); await tick();
  const mod = await loadModule('speak', 'speak.words', 'nl');
  assert.ok(root.textContent.includes(mod.setPiece.task));
  const rate = root.querySelector('.spoken-rate');
  const way = () => root.querySelector('.spoken-card .reel-next');
  assert.equal(way().hidden, true, 'no way to the rating before the take and the self-check');
  button(root, t('voiceSaidIt')).click();
  for (let i = 0; i < 3; i++) root.querySelectorAll('.check-true')[i].click();
  assert.equal(way().hidden, false);
  assert.equal(root.querySelectorAll('.btn-primary').length, 0, 'the rating adds no filled button');
  const n = (k) => [...rate.querySelectorAll('button')].find((b) => b.textContent === String(k));
  n(3).click();
  assert.equal(spokenRating(app.state, WORDS.id), 3);
  assert.equal(storedMedal(app.state, 'speak', WORDS.id), 'silver');
  assert.equal(n(3), undefined, 'the card turned');
  assert.ok(root.textContent.includes(t('spokenNeedRetry')));
  button(root, t('roundChange')).click();
  assert.equal(n(3).getAttribute('aria-pressed'), 'true');
  n(5).click();
  assert.equal(storedMedal(app.state, 'speak', WORDS.id), 'gold');
  assert.ok(root.textContent.includes(t('spokenGoldDone')));
  button(root, t('roundChange')).click();
  n(2).click();
  assert.equal(spokenRating(app.state, WORDS.id), 5);
  assert.ok(root.textContent.includes(t('spokenSavedKept', 2, 5)));
  assert.equal(app.state.xp, 0, 'no XP');
  assert.deepEqual(app.state.voiceLog, []);
  leave();
});

test('the final test result does not say gold while the recording is missing', () => {
  const res = { pct: 95, correct: 19, total: 20, passed: true, gold: true, byLevel: {}, byTopic: {}, xp: 0 };
  const card = (state, m = WORDS) => testResultCard(appWith(state), res, { meta: m, spec: { type: 'level', level: 4, final: true }, subject: m.subject }).textContent;
  assert.ok(card(stateWith({ best: 95 })).includes(t('testGoldRecording')));
  assert.ok(!card(stateWith({ best: 95 })).includes(t('testGoldReached')));
  assert.ok(card(stateWith({ perfect: 0, best: 95 })).includes(t('testGoldRecordingLater')));
  assert.ok(card(awardFlair(setSpoken(stateWith({ best: 95 }), WORDS.id, 4, 2), 3).state).includes(t('testGoldReached')));
  const eng = MODULES.find((m) => m.id === 'eng.gridbasics');
  assert.ok(card(defaultState(), eng).includes(t('testGoldReached')));
});
