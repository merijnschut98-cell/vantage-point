// Deck Task 9: the level-up moment.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { levelUp, levelUpStep, levelUpSeen, markLevelUpSeen, levelUpPending, markLevelUpPending, noteLevelUp, pendingLevelUp } = await import('../src/ui/levelup.js');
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

test('levelUpStep: shown once per module, only on the visit that reached the level, while pending, in the reel', () => {
  setReduce(true);
  const meta = metaOf('eng.gridbasics');
  const base = defaultState();
  const lessons = Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }]));
  const full = { ...base, courses: { ...base.courses, eng: { ...base.courses.eng, lessons } } };
  const pending = markLevelUpPending(full, 'eng.gridbasics');
  const shown = [];
  const ctx = (m = meta, moduleId = 'eng.gridbasics', reached = true) => ({ meta: m, subject: 'eng', moduleId, params: {}, lesson: { gist: 'g' }, reached, show: (n) => shown.push(n) });
  // all passed but nothing pending (a retake, or finished before the deck): no level-up
  assert.equal(levelUpStep(mk(full).app, ctx()), null);
  // pending, but this visit did not reach it (a retake of another lesson): home shows it, not this done card
  assert.equal(levelUpStep(mk(pending).app, ctx(meta, 'eng.gridbasics', false)), null);
  // not in the reel
  assert.equal(levelUpStep(mk(markLevelUpPending(full, 'eng.switchgear')).app, ctx(metaOf('eng.switchgear'), 'eng.switchgear')), null);
  const { app, calls } = mk(pending);
  const step = levelUpStep(app, ctx());
  assert.ok(step);
  let after = 0;
  step.wrap(() => after++)();
  assert.equal(shown.length, 1);
  assert.equal(after, 0);
  assert.equal(levelUpSeen(app.state, 'eng.gridbasics'), true);
  assert.equal(levelUpPending(app.state, 'eng.gridbasics'), false, 'seen ends pending');
  assert.equal(text(find(shown[0], 'levelup-xp-n')[0]), String(meta.lessons.length));
  shown[0].querySelectorAll('button')[0].click();
  assert.equal(after, 1);
  // the other button on the same done card now goes straight on
  step.wrap(() => after++)();
  assert.equal(shown.length, 1);
  assert.equal(after, 2);
  assert.equal(levelUpStep(app, ctx()), null);
  assert.equal(calls.length, 0);
});

test('noteLevelUp: pending only when this answer passed the last open lesson of a reel module', () => {
  const meta = metaOf('eng.gridbasics');
  const base = defaultState();
  const [last, ...rest] = [...meta.lessons].reverse();
  const withLessons = (ls) => ({ ...base, courses: { ...base.courses, eng: { ...base.courses.eng, lessons: ls } } });
  const restPassed = Object.fromEntries(rest.map((id) => [id, { passed: 1 }]));
  const before = withLessons(restPassed);
  const after = withLessons({ ...restPassed, [last]: { passed: 1 } });
  const ctx = { meta, moduleId: 'eng.gridbasics', lessonId: last };
  assert.equal(levelUpPending(noteLevelUp(before, after, ctx), 'eng.gridbasics'), true);
  assert.equal(noteLevelUp(after, after, ctx), after, 'a retake: passed before');
  assert.equal(noteLevelUp(before, before, ctx), before, 'not passed yet');
  const seen = markLevelUpSeen(after, 'eng.gridbasics');
  assert.equal(noteLevelUp(before, seen, ctx), seen, 'seen before');
  const early = withLessons({ [last]: { passed: 1 } });
  assert.equal(noteLevelUp(base, early, ctx), early, 'lessons left');
  assert.equal(pendingLevelUp(noteLevelUp(before, after, ctx)), 'eng.gridbasics');
  assert.equal(pendingLevelUp(base), null);
  assert.equal(pendingLevelUp(markLevelUpPending(base, 'eng.switchgear')), null, 'a module out of the reel never shows');
});

test('storage: levelUpPending is cleaned like levelUpSeen', async () => {
  const { load: loadState } = await import('../src/core/storage.js');
  const mem = (v) => ({ getItem: () => JSON.stringify({ ui: { levelUpPending: v } }), setItem() {} });
  assert.deepEqual(loadState(mem({ a: true, b: 'x', c: 1 })).ui.levelUpPending, { a: true });
  assert.equal('levelUpPending' in loadState(mem('junk')).ui, false);
  assert.equal('levelUpPending' in loadState(mem({ a: false })).ui, false);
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
    const state = markLevelUpPending({ ...base, streak: { count: 3, lastDay: '2026-12-21' }, courses: { ...base.courses, eng: { ...base.courses.eng, lessons } } }, 'eng.gridbasics');
    const shown = [];
    const { app } = mk(state);
    levelUpStep(app, { meta, subject: 'eng', moduleId: 'eng.gridbasics', params: {}, lesson: {}, reached: true, show: (n) => shown.push(n) }).wrap(() => {})();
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

// Final review M3: the level-up shows a painting of the module (its finishing lesson's, else its last one with a
// painting), not the mountain: SCENES has no module keys.
test('levelUp: the painting is the finishing lesson\'s, else the module\'s last lesson with one', async () => {
  setReduce(true);
  const { sceneFor, FALLBACK_SCENE, SCENES } = await import('../src/core/scenes.js');
  const meta = metaOf('eng.gridbasics');
  const base = markLevelUpPending(defaultState(), 'eng.gridbasics');
  const shown = [];
  const { app } = mk(base);
  levelUpStep(app, { meta, subject: 'eng', moduleId: 'eng.gridbasics', lesson: { id: 'eng.gridbasics.load' }, reached: true, show: (n) => shown.push(n) }).wrap(() => {})();
  assert.equal(shown[0].querySelector('.levelup-scene').getAttribute('src'), sceneFor('eng.gridbasics', 'eng.gridbasics.load'));
  const home = document.createElement('div');
  const { levelUpAtHome } = await import('../src/ui/levelup.js');
  const h2 = mk(base).app;
  h2.go = () => {};
  assert.equal(levelUpAtHome(h2, home), true);
  const src = home.querySelector('.levelup-scene').getAttribute('src');
  assert.notEqual(src, FALLBACK_SCENE);
  assert.equal(src, SCENES[[...meta.lessons].reverse().find((id) => Object.hasOwn(SCENES, id))]);
});
