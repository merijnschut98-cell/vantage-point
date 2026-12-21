// Deck Task 9: the level-up moment.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { levelUp, levelUpStep, levelUpSeen, markLevelUpSeen } = await import('../src/ui/levelup.js');
const { metaOf } = await import('../src/content/courses/index.js');
const setReduce = (on) => { globalThis.window.matchMedia = (q) => ({ matches: on && /reduce/.test(q) }); };
const t = translator('nl');
const mk = (state = defaultState()) => { const calls = []; return { calls, app: { t, lang: 'nl', state, today: () => '2026-12-21', go: (...a) => calls.push(a), setState(s) { this.state = s; } } }; };
const text = (n) => n.textContent;
const find = (n, cls) => n.querySelectorAll(`.${cls}`);

test('levelUp: scene, Ken howl rising, XP total at once under reduced motion, flame, buttons', () => {
  setReduce(true);
  const { app } = mk();
  let next = 0, test_ = 0;
  const el = levelUp(app, { moduleId: 'eng.gridbasics', title: 'Net', xp: 140, streak: 4, streakGrew: true, onNext: () => next++, onTest: () => test_++ });
  const img = find(el, 'zoom')[0];
  assert.ok(img && /\.webp$/.test(img.getAttribute('src')));
  const ken = find(el, 'guide')[0];
  assert.match(ken.getAttribute('src'), /howl\.webp/);
  assert.ok(ken.classList.contains('ken-rise'));
  assert.ok(!ken.classList.contains('flip'));
  assert.ok(text(el).includes(t('levelDone')));
  assert.equal(text(find(el, 'levelup-xp-n')[0]), '140');
  assert.ok(find(el, 'flame-grow').length === 1);
  const btns = [...el.querySelectorAll('button')];
  assert.equal(btns.length, 2);
  assert.equal(text(btns[0]), t('reelNext'));
  assert.equal(text(btns[1]), t('levelTest'));
  btns[0].click(); btns[1].click();
  assert.deepEqual([next, test_], [1, 1]);
});

test('levelUp: no test button without onTest, no flame at streak 0, no Ken with the guide off', () => {
  setReduce(true);
  const s = defaultState();
  const { app } = mk({ ...s, settings: { ...s.settings, guide: false } });
  const el = levelUp(app, { moduleId: 'x', title: 'T', xp: 5, streak: 0, onNext() {} });
  assert.equal(el.querySelectorAll('button').length, 1);
  assert.equal(find(el, 'flame').length, 0);
  assert.equal(find(el, 'guide').length, 0);
});

test('levelUpStep: shown once per module, only when every lesson is passed and the module is in the reel', () => {
  setReduce(true);
  const meta = metaOf('eng.gridbasics');
  const base = defaultState();
  const lessons = Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }]));
  const full = { ...base, courses: { ...base.courses, eng: { ...base.courses.eng, lessons } } };
  const shown = [];
  const ctx = (app, m = meta, moduleId = 'eng.gridbasics') => ({ meta: m, subject: 'eng', moduleId, params: {}, lesson: { gist: 'g' }, show: (n) => shown.push(n) });
  // lessons left: no level-up
  assert.equal(levelUpStep(mk(base).app, ctx()), null);
  // not in the reel: today's end
  assert.equal(levelUpStep(mk(full).app, ctx(null, metaOf('eng.switchgear'), 'eng.switchgear')), null);
  const { app, calls } = mk(full);
  const step = levelUpStep(app, ctx());
  assert.ok(step);
  let after = 0;
  step.wrap(() => after++)();
  assert.equal(shown.length, 1);
  assert.equal(after, 0);
  assert.equal(levelUpSeen(app.state, 'eng.gridbasics'), true);
  assert.equal(text(find(shown[0], 'levelup-xp-n')[0]), String(meta.lessons.length));
  shown[0].querySelectorAll('button')[0].click();
  assert.equal(after, 1);
  // second finish goes straight to today's view
  assert.equal(levelUpStep(app, ctx()), null);
  assert.equal(calls.length, 0);
});

test('storage: levelUpSeen is cleaned', async () => {
  const { load: loadState } = await import('../src/core/storage.js');
  const mem = (v) => ({ getItem: () => JSON.stringify({ ui: { levelUpSeen: v } }), setItem() {} });
  assert.deepEqual(loadState(mem({ a: true, b: 'x', c: 1 })).ui.levelUpSeen, { a: true });
  assert.equal('levelUpSeen' in loadState(mem('junk')).ui, false);
});

test('markLevelUpSeen keeps other modules', () => {
  const s = markLevelUpSeen(markLevelUpSeen(defaultState(), 'a'), 'b');
  assert.deepEqual(s.ui.levelUpSeen, { a: true, b: true });
});

// Ruling: the flame grows once per day, on the first screen that shows the rise.
test('flame: a rise shown by the level-up uses up the day, home then shows it grown already', async () => {
  setReduce(true);
  const { streakFlame } = await import('../src/ui/deckhome.js');
  const store = {};
  const realLS = globalThis.localStorage;
  globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
  try {
    const meta = metaOf('eng.gridbasics');
    const base = defaultState();
    const lessons = Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }]));
    const state = { ...base, streak: { count: 3, lastDay: '2026-12-21' }, courses: { ...base.courses, eng: { ...base.courses.eng, lessons } } };
    const shown = [];
    const { app } = mk(state);
    levelUpStep(app, { meta, subject: 'eng', moduleId: 'eng.gridbasics', params: {}, lesson: {}, show: (n) => shown.push(n) }).wrap(() => {})();
    assert.equal(find(shown[0], 'flame-grow').length, 1, 'the level-up grows it');
    assert.equal(streakFlame(app).classList.contains('flame-grow'), false, 'home does not grow it a second time');
    assert.equal(text(streakFlame(app).querySelector('.flame-n')), '3');
  } finally { globalThis.localStorage = realLS; }
});

test('flame: a rise without a level-up grows once on home; a key from yesterday does not block today', async () => {
  const { streakFlame } = await import('../src/ui/deckhome.js');
  const store = { 'vp-flame-grew': '2026-12-20' };
  const realLS = globalThis.localStorage;
  globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
  try {
    const { app } = mk({ ...defaultState(), streak: { count: 2, lastDay: '2026-12-21' } });
    assert.equal(streakFlame(app).classList.contains('flame-grow'), true);
    assert.equal(streakFlame(app).classList.contains('flame-grow'), false);
    // midnight: the next day the streak rises again and the old key no longer blocks it
    const next = { ...app, today: () => '2026-12-22', state: { ...app.state, streak: { count: 3, lastDay: '2026-12-22' } } };
    assert.equal(streakFlame(next).classList.contains('flame-grow'), true);
  } finally { globalThis.localStorage = realLS; }
});
