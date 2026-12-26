// The lesson reel in the lesson screen (plan 2026-12-16, Task 4): a split lesson of a pilot module is a
// vertical reel of cards. Driven through the fake DOM with the sample module served under eng.gridbasics.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, sampleModule } from './fixtures/micro-sample.js';

installFakeDom();
const { renderLesson, earlierOf, partQuizFor } = await import('../src/ui/lesson.js');
const { reelCards, firstCardOf } = await import('../src/core/reel.js');
const { sceneFor } = await import('../src/core/scenes.js');

const tick = () => new Promise((r) => setTimeout(r, 0));
const t = translator('nl');
const mod = normaliseModule(sampleModule('nl'));
const lessonNl = mod.lessons[0];
const all = [...lessonNl.recall, ...lessonNl.practice, ...lessonNl.pre];

const stops = [];
afterEach(() => { while (stops.length) stops.pop()(); });

function fakeApp(state = defaultState(), theMod = mod) {
  const calls = [];
  const app = {
    t, lang: 'nl', state, navSeq: 1, today: () => '2026-12-16',
    go: (screen, params) => calls.push([screen, params]),
    setSubject() {}, setState(s) { this.state = s; },
    openModule: () => Promise.resolve(theMod), openModuleTerms: () => Promise.resolve(theMod),
    startSayIt() {},
  };
  return { app, calls };
}
const params = (moduleId = 'eng.gridbasics') => ({ subject: 'eng', moduleId, lessonId: LESSON_ID });
const withParts = (parts, extra = {}) => ({ ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { [LESSON_ID]: { opened: 1, parts, ...extra } } } } });
const done = (...ids) => Object.fromEntries(ids.map((id, i) => [id, { ts: 100 + i, ok: true }]));
async function open(app, moduleId) {
  const root = document.createElement('div');
  stops.push(renderLesson(app, params(moduleId), root));
  await tick();
  assert.ok(root.querySelector('.lesson-trail'), 'the trail comes first');
  root.querySelector('.trail-go').click();
  return root;
}
// The trail alone, without starting the reel.
async function openTrail(app, moduleId) {
  const root = document.createElement('div');
  stops.push(renderLesson(app, params(moduleId), root));
  await tick();
  return root;
}
const cardsOf = (root) => [...root.querySelectorAll('.reel-card')];
const at = (root) => cardsOf(root).findIndex((c) => c.getAttribute('aria-hidden') == null);
const cur = (root) => cardsOf(root)[at(root)];
const key = (k) => document.dispatchEvent('keydown', { key: k });
const hint = (root) => root.querySelector('.reel-hint').textContent;
// A voice or drill card turns at once for the rest of the test (afterEach puts the motion back).
function turnsAtOnce() { const mm = window.matchMedia; window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); stops.push(() => { window.matchMedia = mm; }); }
// Every direct .opt click on a question card runs under reduced motion: the flip is then immediate.
const still = (fn) => { const mm = window.matchMedia; window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); try { return fn(); } finally { window.matchMedia = mm; } };
const frontQ = (card) => { const n = card.querySelector('.fc-front .quiz-q'); return n ? all.find((x) => x.q === n.textContent) : null; };
// true when the front on screen is the card's last question ("Vraag k van n"; a single question has no counter)
const lastFront = (card) => { const c = card.querySelector('.fc-front .fc-count'); const m = c && c.textContent.match(/(\d+) van (\d+)/); return !m || m[1] === m[2]; };
const tap = (card, text) => still(() => [...card.querySelectorAll('.opt')].find((o) => o.textContent.startsWith(text)).click());
const right = (card) => tap(card, frontQ(card).answer);
const miss = (card) => { const q = frontQ(card); tap(card, q.options.find((o) => o !== q.answer)); tap(card, q.answer); };
const nextQ = (card) => card.querySelector('.reel-next').click(); // on a back with a later question: that question's front
// Answers every question of the card on screen right at the first try (the sample's mc and best questions).
function answerAll(card) {
  for (let i = 0; i < 10 && frontQ(card); i++) { const last = lastFront(card); right(card); if (last) return; nextQ(card); }
}

test('a fresh pilot lesson is a reel: one part bar, no dots, one card per reelCards card, the guess first', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  assert.ok(root.querySelector('.reel'));
  assert.equal(root.querySelectorAll('.part-bar').length, 1);
  assert.equal(root.querySelectorAll('.dots').length, 0);
  assert.equal(cardsOf(root).length, reelCards(lessonNl, { filmMain: false }).length);
  assert.equal(at(root), 0);
  assert.ok(cur(root).classList.contains('pre-card'));
  assert.equal(root.querySelector('.part-finish'), null);
});

test('Focus 4: the guess card blocks forward until every guess is given, the question card until its questions are answered', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  key('PageDown');
  assert.equal(at(root), 0, 'the guess is not given yet');
  assert.ok(cur(root).classList.contains('reel-blocked'));
  assert.equal(hint(root), 'Beantwoord eerst de vraag');
  cur(root).querySelector('.opt').click();
  key('PageDown');
  assert.equal(at(root), 1, 'the guess is given: on to the first read card');
  assert.ok(cur(root).classList.contains('teach-card'));
  key('ArrowRight');
  assert.equal(at(root), 2, 'a read card is free');
  assert.ok(cur(root).querySelector('.quiz-q'));
  key('PageDown');
  assert.equal(at(root), 2, 'an unanswered question card never skips');
  assert.equal(hint(root), 'Beantwoord eerst de vraag');
  key('ArrowLeft');
  assert.equal(at(root), 1, 'back always works, also from the first question');
});

test('answering a part fills its segment, the next card opens clean, and the question card keeps its last back', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  const quiz = cur(root);
  assert.equal(root.querySelectorAll('.part-done').length, 0);
  answerAll(quiz);
  assert.equal(root.querySelectorAll('.part-done').length, 1, 'the segment fills when the micro lesson is done');
  assert.equal(app.state.xp, 4, 'two cards, 2 XP each');
  assert.equal(quiz.querySelectorAll('.quiz-done-row').length, 0);
  key('PageDown');
  assert.equal(at(root), 3);
  assert.equal(cur(root).querySelector('.reel-strip'), null, 'no strip without a badge or goal');
  assert.equal(root.querySelector('.part-finish'), null);
  assert.equal(root.querySelector('.part-later-btn'), null, 'no Later');
  key('ArrowLeft');
  assert.equal(at(root), 2);
  assert.ok(cur(root).querySelector('.fc-back'), 'the last back is still shown');
  assert.equal(cur(root).querySelectorAll('.opt').length, 0);
});

test('Focus 1: resuming after part 1 starts on part 2, with part 1 filled and its question card practice (no XP, nothing stored)', async () => {
  const { app } = fakeApp(withParts(done('push')));
  const root = await open(app);
  assert.equal(at(root), firstCardOf(reelCards(lessonNl, { filmMain: false }), 1));
  assert.equal(root.querySelectorAll('.part-done').length, 1);
  root.querySelector('button.part-jump').click();
  assert.equal(at(root), firstCardOf(reelCards(lessonNl, { filmMain: false }), 0), 'tapping a done segment jumps to its first card');
  key('PageDown');
  const q = cur(root);
  assert.ok(q.querySelectorAll('.opt').length > 0, 'options, not a recap');
  const state = app.state;
  key('PageDown');
  assert.equal(at(root), 3, 'a practice card is not locked');
  key('ArrowLeft');
  right(cur(root));
  assert.ok(cur(root).querySelector('.fc-back'));
  assert.equal(cur(root).querySelector('.fc-xp'), null, 'no XP chip');
  assert.equal(app.state, state, 'nothing stored');
});

test('Focus 2: a passed lesson starts at the top and its question cards can be answered again, without XP', async () => {
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases', 'peak'), { passed: 1 }));
  const root = await open(app);
  assert.equal(at(root), 0);
  assert.equal(root.querySelectorAll('.part-done').length, 4);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  assert.ok(cur(root).querySelectorAll('.opt').length > 0, 'fresh options');
  const xp = app.state.xp;
  answerAll(cur(root));
  assert.equal(app.state.xp, xp);
  assert.equal(root.querySelectorAll('.fc-xp').length, 0, 'no XP chip anywhere');
  assert.equal(app.state.courses.eng.lessons[LESSON_ID].again, undefined);
  key('PageDown');
  assert.equal(at(root), 3);
  assert.equal(cur(root).querySelector('.reel-strip'), null, 'nothing to show without XP');
});

test('Focus 3: leaving a voice card ends it; coming back gives a fresh one', async () => {
  turnsAtOnce();
  const voiced = normaliseModule(sampleModule('nl', (l) => {
    l.parts[0].voice = { kind: 'read', text: 'Hallo | wereld', seconds: 30, measure: ['pauses'], check: ['pauseAtMarks'], compare: 'none' };
  }));
  const { app } = fakeApp(defaultState(), voiced);
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  const voice = cur(root);
  const say = () => [...cur(root).querySelectorAll('button')].find((b) => b.textContent === t('voiceSaidIt'));
  assert.ok(say(), 'the voice card');
  key('PageDown');
  assert.equal(at(root), 2, 'a voice card is locked until it is checked');
  say().click();
  assert.equal(say(), undefined, 'said it: the button is gone');
  key('ArrowLeft');
  key('PageDown');
  assert.equal(at(root), 2);
  assert.ok(say(), 'a fresh voice card after leaving the old one');
  assert.equal(cur(root), voice);
});

test('a voice card of a micro lesson he already did never locks, also when he records again and stops halfway', async () => {
  turnsAtOnce();
  const voiced = normaliseModule(sampleModule('nl', (l) => {
    l.parts[0].voice = { kind: 'read', text: 'Hallo | wereld', seconds: 30, measure: ['pauses'], check: ['pauseAtMarks'], compare: 'none' };
  }));
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases', 'peak'), { read: 1, passed: 2 }), voiced);
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  const say = [...cur(root).querySelectorAll('button')].find((b) => b.textContent === t('voiceSaidIt'));
  say.click(); // said it, the self-check still open
  assert.equal(cur(root).querySelector('.reel-next').hidden, false);
  key('PageDown');
  assert.equal(at(root), 3);
});

test('the last part ends in the lesson card with the bonus', async () => {
  const swapped = normaliseModule(sampleModule('nl', (l) => { l.parts[3].ask = ['r0']; }));
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases')), swapped);
  const root = await open(app);
  const cards = reelCards(swapped.lessons[0], { filmMain: false });
  assert.equal(at(root), firstCardOf(cards, 3));
  key('PageDown');
  answerAll(cur(root));
  assert.equal(root.querySelector('.lesson-done'), null, 'the done card is built when it is reached');
  key('PageDown');
  const card = cur(root).querySelector('.lesson-done');
  assert.ok(card);
  assert.equal(app.state.xp, 7, '2 for the card, 5 bonus');
  const lines = card.querySelectorAll('.xp-line');
  assert.equal(lines.length, 1);
  assert.equal(lines[0].textContent, '+7 XP', 'the run total, no bonus split');
  await new Promise((r) => setTimeout(r, 80));
  assert.ok(card.querySelector('.sr').textContent.includes('+7 XP'));
  for (const sel of ['.view-walked', '.view-gist', '.view-place']) assert.equal(card.querySelector(sel), null, sel);
  const quiet = card.querySelector('.view-quiet');
  assert.ok([...quiet.childNodes].filter((n) => !/\bsr\b/.test(n.className || '') && !/\bxp-line\b/.test(n.className || '')).length <= 1);
  assert.equal(card.querySelector('details.more').querySelector('.guess-review'), null);
  assert.ok(app.state.courses.eng.lessons[LESSON_ID].passed);
  assert.equal(app.state.courses.eng.lessons[LESSON_ID].again, undefined);
  assert.equal(root.querySelector('.part-finish'), null);
});

test('a module that is not in the pilot keeps the old flow with its finish moment', async () => {
  const { app } = fakeApp();
  const root = await openTrail(app, 'eng.sample');
  assert.equal(root.querySelector('.lesson-trail'), null, 'no trail outside the pilot');
  assert.equal(root.querySelector('.reel'), null);
  assert.ok(root.querySelector('.pre-card'));
  for (let i = 0; i < 40 && !root.querySelector('.part-finish'); i++) {
    if (root.querySelector('.quiz-card')) { const q = all.find((x) => x.q === root.querySelector('.quiz-q').textContent); [...root.querySelectorAll('.opt')].find((o) => o.textContent === q.answer).click(); }
    else if (root.querySelector('.quiz-review')) root.querySelector('.quiz-review .btn-primary').click();
    else if (root.querySelector('.pre-card') && root.querySelector('.opt')) root.querySelector('.opt').click();
    else [...root.querySelectorAll('.btn-primary')].at(-1).click();
    await tick();
  }
  assert.ok(root.querySelector('.part-finish'));
  assert.ok(!root.querySelector('.part-bar-label').classList.contains('sr'));
});

test('XP comes once per part: swiping back and forth over an answered question card adds nothing', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  answerAll(cur(root));
  assert.equal(app.state.xp, 4);
  for (let i = 0; i < 3; i++) { key('PageDown'); key('ArrowLeft'); key('ArrowLeft'); key('PageDown'); }
  assert.equal(at(root), 2);
  assert.equal(app.state.xp, 4);
  assert.equal(root.querySelectorAll('.part-done').length, 1);
});

test('when the questions are done, focus goes to Verder (it was on the question that is gone)', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  const card = cur(root);
  const nextBtn = card.querySelector('.reel-next');
  let focused = false;
  nextBtn.focus = () => { focused = true; };
  answerAll(card);
  assert.equal(nextBtn.hidden, false);
  assert.ok(focused);
});

test('leaving the lesson screen removes the reel keys and the resize handler', async () => {
  const { app } = fakeApp();
  const added = [];
  const removed = [];
  const w = globalThis.window;
  w.addEventListener = (type, fn) => added.push([type, fn]);
  w.removeEventListener = (type, fn) => removed.push([type, fn]);
  try {
    const before = (document.listeners.keydown || []).length;
    const root = await open(app);
    assert.equal((document.listeners.keydown || []).length, before + 1);
    assert.ok(added.some(([type]) => type === 'resize'));
    stops.pop()();
    assert.equal((document.listeners.keydown || []).length, before);
    const resize = added.find(([type]) => type === 'resize')[1];
    assert.ok(removed.some(([type, fn]) => type === 'resize' && fn === resize));
    assert.ok(root);
  } finally { delete w.addEventListener; delete w.removeEventListener; }
});

// Final review I4: Begin on the trail puts focus on the start card, also when it is card 0 (go(0) is a no-op).
const trackFocus = () => {
  const proto = Object.getPrototypeOf(document.createElement('div'));
  const orig = proto.focus;
  proto.focus = function focus() { document.activeElement = this; };
  return () => { proto.focus = orig; document.activeElement = null; };
};
test('I4: Begin on a fresh lesson focuses the first card; Verder on a resumed one focuses its start card', async () => {
  const restore = trackFocus();
  try {
    const { app } = fakeApp();
    const root = await open(app);
    assert.equal(at(root), 0);
    assert.equal(document.activeElement, cur(root), 'card 0 has focus, not the page body');
    document.activeElement = null;
    const resumed = await open(fakeApp(withParts(done('push'))).app);
    assert.ok(at(resumed) > 0);
    assert.equal(document.activeElement, cur(resumed));
  } finally { restore(); }
});

// Deck Task 9: the level-up after the module's last lesson (wiring in lesson.js).
async function finishLast(app) {
  const swapped = normaliseModule(sampleModule('nl', (l) => { l.parts[3].ask = ['r0']; }));
  app.openModule = app.openModuleTerms = () => Promise.resolve(swapped);
  const root = await open(app);
  key('PageDown');
  answerAll(cur(root));
  key('PageDown');
  return root;
}
test('the last lesson of a reel module shows the level-up once, then Verder runs the original action', async () => {
  const { metaOf } = await import('../src/content/courses/index.js');
  const meta = metaOf('eng.gridbasics');
  const base = withParts(done('push', 'kwh', 'phases'));
  const lessons = { ...Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }])), ...base.courses.eng.lessons };
  const { app, calls } = fakeApp({ ...base, courses: { ...base.courses, eng: { ...base.courses.eng, lessons } } });
  const root = await finishLast(app);
  const card = cur(root).querySelector('.lesson-done');
  [...card.querySelectorAll('.btn-primary')].at(-1).click();
  assert.equal(calls.length, 0, 'the level-up comes first');
  const lu = root.querySelector('.levelup');
  assert.ok(lu);
  lu.querySelector('.btn-chunky').click();
  assert.equal(calls.length, 1, 'then the done view\'s own action');
  assert.equal(app.state.ui.levelUpSeen['eng.gridbasics'], true);
});

// Final review I1: the level-up is pending once the level is reached. The done card's buttons show it; any
// other way out (the cross, back, the app closed) leaves it for the next home visit, once. A retake never shows it.
const lastLessonState = async (extraUi = {}) => {
  const { metaOf } = await import('../src/content/courses/index.js');
  const meta = metaOf('eng.gridbasics');
  const base = withParts(done('push', 'kwh', 'phases'));
  const lessons = { ...Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }])), ...base.courses.eng.lessons };
  return { ...base, ui: { ...base.ui, ...extraUi }, courses: { ...base.courses, eng: { ...base.courses.eng, lessons } } };
};
const homeOf = async (state) => {
  const { renderHome } = await import('../src/ui/home.js');
  const content = (await import('../src/content/prompts.nl.js')).default;
  const calls = [];
  const app = { t, lang: 'nl', today: () => '2026-12-16', state, subject: 'eng', content, session: null, setState(s) { this.state = s; }, go: (...a) => calls.push(a), setSubject() {}, openModule: () => new Promise(() => {}), dueReviews: () => [] };
  const root = document.createElement('div');
  renderHome(app, {}, root);
  return { root, app, calls };
};

test('I1: leaving the done card by the header cross keeps the level-up pending; the next home shows it once', async () => {
  const { app, calls } = fakeApp(await lastLessonState());
  const root = await finishLast(app);
  assert.ok(cur(root).querySelector('.lesson-done'), 'on the done card');
  assert.equal(app.state.ui.levelUpPending['eng.gridbasics'], true, 'pending from the answer that reached the level');
  root.querySelector('.icon-btn').click(); // the cross: back to the trail
  assert.ok(root.querySelector('.lesson-trail'));
  root.querySelector('.icon-btn').click(); // and out
  assert.equal(calls.length, 1);
  assert.equal(root.querySelector('.levelup'), null);
  const home = await homeOf(app.state);
  const lu = home.root.querySelector('.levelup');
  assert.ok(lu, 'the next home visit shows it');
  assert.equal(home.root.querySelector('.course-home'), null, 'in place of the home');
  assert.equal(home.app.state.ui.levelUpSeen['eng.gridbasics'], true);
  assert.equal((home.app.state.ui.levelUpPending || {})['eng.gridbasics'], undefined, 'no longer pending');
  lu.querySelector('.btn-chunky').click();
  assert.deepEqual(home.calls, [['home']], 'Verder draws the home');
  const again = await homeOf(home.app.state);
  assert.equal(again.root.querySelector('.levelup'), null, 'once');
  assert.ok(again.root.querySelector('.course-home'));
});

test('I1: the app closed on the done card: the pending level-up survives a reload and shows on home', async () => {
  const { load, save } = await import('../src/core/storage.js');
  const { app } = fakeApp(await lastLessonState());
  await finishLast(app);
  const store = {};
  const backend = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
  save(backend, app.state);
  const back = load(backend);
  assert.deepEqual(back.ui.levelUpPending, { 'eng.gridbasics': true });
  const home = await homeOf(back);
  assert.ok(home.root.querySelector('.levelup'));
});

test('I1: a retake of a lesson in a finished module never shows the level-up, also when it was never seen', async () => {
  const st = await lastLessonState();
  const lessons = { ...st.courses.eng.lessons, [LESSON_ID]: { ...st.courses.eng.lessons[LESSON_ID], passed: 1 } };
  const { app, calls } = fakeApp({ ...st, courses: { ...st.courses, eng: { ...st.courses.eng, lessons } } });
  const swapped = normaliseModule(sampleModule('nl', (l) => { l.parts[3].ask = ['r0']; }));
  app.openModule = app.openModuleTerms = () => Promise.resolve(swapped);
  const root = await open(app);
  [...root.querySelectorAll('button.part-jump')].at(-1).click(); // the last micro lesson
  key('PageDown');
  answerAll(cur(root));
  key('PageDown');
  const card = cur(root).querySelector('.lesson-done');
  assert.ok(card);
  [...card.querySelectorAll('.btn-primary')].at(-1).click();
  assert.equal(root.querySelector('.levelup'), null);
  assert.equal(calls.length, 1, 'straight to the done view\'s own action');
  assert.equal((app.state.ui.levelUpPending || {})['eng.gridbasics'], undefined);
  const home = await homeOf(app.state);
  assert.equal(home.root.querySelector('.levelup'), null);
});

test('a lesson that is not the last of its module shows no level-up', async () => {
  const { app, calls } = fakeApp(withParts(done('push', 'kwh', 'phases')));
  const root = await finishLast(app);
  [...cur(root).querySelector('.lesson-done').querySelectorAll('.btn-primary')].at(-1).click();
  assert.equal(root.querySelector('.levelup'), null);
});

test('the trail shows first; Verder opens the resume card; the header cross on a card returns to the trail, and on the trail it leaves', async () => {
  const { app, calls } = fakeApp(withParts(done('push', 'kwh')));
  const root = await openTrail(app);
  assert.equal(root.querySelectorAll('.reel').length, 0);
  assert.match(root.textContent, /Hier was je/);
  root.querySelector('.trail-go').click();
  assert.ok(root.querySelector('.reel'));
  assert.equal(at(root), firstCardOf(reelCards(lessonNl), 2));
  root.querySelector('.icon-btn').click();
  assert.ok(root.querySelector('.lesson-trail'));
  assert.equal(root.querySelectorAll('.reel').length, 0);
  assert.equal(calls.length, 0);
  root.querySelector('.icon-btn').click();
  assert.equal(calls.length, 1);
});

// ---- Deck Task 6: the sideways stack, read cards with the chunky Verder, the painting and Ken on the first read card ----
const swipeLeft = (root, px = 80) => {
  const reel = root.querySelector('.reel');
  reel.dispatch('touchstart', { touches: [{ clientX: 300, clientY: 300 }] });
  reel.dispatch('touchmove', { touches: [{ clientX: 300 - px / 2, clientY: 300 }] });
  reel.dispatch('touchend', { changedTouches: [{ clientX: 300 - px, clientY: 300 }] });
};
const swipeRight = (root) => {
  const reel = root.querySelector('.reel');
  reel.dispatch('touchstart', { touches: [{ clientX: 200, clientY: 300 }] });
  reel.dispatch('touchend', { changedTouches: [{ clientX: 300, clientY: 300 }] });
};

test('deck: the reel is a sideways stack; a left swipe goes on, a right swipe goes back', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  assert.ok(root.querySelector('.reel.reel-x'));
  assert.ok(root.querySelector('.deck-sheet'));
  cur(root).querySelector('.opt').click();
  swipeLeft(root);
  assert.equal(at(root), 1);
  assert.ok(cardsOf(root)[0].classList.contains('card-off'));
  swipeRight(root);
  assert.equal(at(root), 0);
  key('ArrowRight');
  assert.equal(at(root), 1);
  key('ArrowDown');
  assert.equal(at(root), 1, 'up and down scroll the card, they do not page');
});

test('deck: a read card always has its way on; a question card only on a back', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('ArrowRight');
  const read = cur(root).querySelector('.reel-next');
  assert.equal(read.hidden, false);
  read.click();
  assert.equal(at(root), 2);
  const q = cur(root).querySelector('.reel-next');
  assert.equal(q.hidden, true);
  answerAll(cur(root));
  assert.equal(q.hidden, false);
});

test('deck: the painting and Ken on the first read card of the lesson only', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  assert.equal(cur(root).querySelector('.deck-scene'), null, 'not on the guess card');
  cur(root).querySelector('.opt').click();
  key('ArrowRight');
  const first = cur(root);
  const img = first.querySelector('img.deck-scene');
  assert.ok(img, 'the scene');
  assert.equal(img.getAttribute('src'), sceneFor('eng.gridbasics', LESSON_ID));
  assert.equal(img.getAttribute('alt'), '');
  const peek = first.querySelector('.deck-peek');
  assert.ok(peek, 'Ken peeks');
  assert.ok(peek.querySelector('img.guide'));
  assert.match(peek.querySelector('img.guide').getAttribute('src'), /peek\.webp$/);
  assert.ok(!peek.querySelector('img.guide').classList.contains('flip'), 'never flip with motion');
  assert.equal(peek.textContent, '', 'no line: the gesture is shown once per phone, not on every lesson');
  key('ArrowRight');
  answerAll(cur(root));
  key('ArrowRight');
  assert.ok(cur(root).classList.contains('teach-card'));
  assert.equal(cur(root).querySelector('.deck-scene'), null, 'the next micro lesson has no painting');
  assert.equal(cur(root).querySelector('.deck-peek'), null, 'and no Ken');
  assert.equal(root.querySelectorAll('.deck-peek').length, 1, 'one Ken in the lesson');
});

test('deck: with the guide off there is no Ken and nothing where he stood; the painting stays', async () => {
  const state = defaultState();
  const { app } = fakeApp({ ...state, settings: { ...state.settings, guide: false } });
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('ArrowRight');
  assert.ok(cur(root).querySelector('.deck-scene'));
  assert.equal(cur(root).querySelector('.deck-peek'), null);
  assert.equal(cur(root).querySelector('.guide'), null);
});

test('deck: a missing painting falls back to the module, then the mountain, then leaves no broken image', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('ArrowRight');
  const img = cur(root).querySelector('img.deck-scene');
  const seen = [img.getAttribute('src')];
  for (let i = 0; i < 4 && !img.hidden; i++) { img.dispatch('error'); seen.push(img.getAttribute('src')); }
  assert.equal(img.hidden, true, 'hidden once every picture failed');
  assert.equal(seen[seen.length - 2], 'brand/mountain.webp');
});

test('deck: a forward swipe or key on a flipped card brings the next question; the card stays; after the last one it pages', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('ArrowRight'); key('ArrowRight');
  const card = cur(root);
  const q1 = card.querySelector('.quiz-q').textContent;
  right(card);
  assert.ok(card.querySelector('.fc-back'), 'flipped');
  swipeLeft(root);
  assert.equal(at(root), 2, 'the card stays');
  assert.ok(card.querySelector('.fc-front'), 'the next question');
  assert.notEqual(card.querySelector('.quiz-q').textContent, q1);
  assert.equal(hint(root), '', 'no "answer first" hint: the gesture was taken');
  right(card);
  assert.ok(card.querySelector('.fc-back'));
  assert.equal(at(root), 2, 'still on the card: Verder shows');
  key('ArrowRight');
  assert.equal(at(root), 3, 'after the last one the key pages');
});

test('deck: the progress line grows from where it was when a micro lesson is done', async () => {
  const swapped = normaliseModule(sampleModule('nl', (l) => { l.parts[1].ask = ['r0']; }));
  const { app } = fakeApp(withParts(done('push')), swapped);
  const root = await open(app);
  assert.equal(root.querySelector('.part-bar-wrap.grow'), null, 'nothing grows on opening');
  key('ArrowRight'); key('ArrowRight'); // part 2 has two read cards
  assert.equal(root.querySelector('.part-bar-wrap.grow'), null, 'nor on paging');
  answerAll(cur(root));
  const wrap = root.querySelector('.part-bar-wrap');
  assert.ok(wrap.classList.contains('grow'));
  assert.match(wrap.getAttribute('style'), /--grow-from: 0\.5/);
});

test('a retry earns 1 XP for that card and the lesson record lists it in again.q', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  const card = cur(root);
  miss(card);
  assert.match(card.querySelector('.fc-xp').textContent, /\+1 XP/);
  assert.match(card.textContent, new RegExp(t('fcComesBack').slice(0, 20)));
  nextQ(card);
  right(card);
  assert.equal(app.state.xp, 3);
  assert.deepEqual(app.state.courses.eng.lessons[LESSON_ID].again, { q: ['eng.sample.grid#r0'], got: [], lost: [] });
});

test('a badge or goal line still opens the next card; a plain part opens it clean', async () => {
  const base = defaultState();
  const { app } = fakeApp({ ...base, dailyGoal: { xp: 20, ts: 0 }, xpDays: { '2026-12-16': 16 } });
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  answerAll(cur(root));
  key('PageDown');
  const strip = cur(root).querySelector('.reel-strip');
  assert.ok(strip, 'the strip');
  assert.ok(strip.querySelector('.part-goal'));
  assert.equal(strip.querySelector('.part-xp'), null);
});

test('the part-done line and cue are on the question card, not on a strip', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  const card = cur(root);
  assert.equal(card.querySelector('.part-live').textContent, '');
  answerAll(card);
  assert.equal(card.querySelector('.part-live').textContent, t('partDoneLive', 1, 4));
});

test('a replayed part sets no part-done line', async () => {
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases', 'peak'), { passed: 1 }));
  const root = await open(app);
  root.querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  answerAll(cur(root));
  assert.equal(cur(root).querySelector('.part-live').textContent, '');
});

test('a micro lesson left halfway starts over clean: a missed card gets a fresh first try worth 2 XP and nothing was stored (D10)', async () => {
  const { app } = fakeApp();
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown'); key('PageDown');
  miss(cur(root));
  assert.match(cur(root).querySelector('.fc-xp').textContent, /\+1 XP/);
  root.querySelector('.icon-btn').click(); // the cross: back to the trail
  assert.ok(root.querySelector('.lesson-trail'));
  const rec = app.state.courses.eng.lessons[LESSON_ID] || {};
  assert.equal(app.state.xp, 0);
  assert.equal(rec.parts, undefined);
  assert.equal(rec.again, undefined);
  root.querySelector('.trail-go').click();
  assert.equal(at(root), 0, 'the guess card first');
  for (let i = 0; i < 4 && !cur(root).classList.contains('quiz-pane'); i++) key('PageDown');
  const card = cur(root);
  assert.ok(card.querySelector('.fc-front'));
  assert.equal(card.querySelector('.fc-wrong'), null);
  assert.equal(card.querySelector('.fc-back'), null);
  answerAll(card);
  assert.equal(app.state.xp, 4);
  assert.equal(app.state.courses.eng.lessons[LESSON_ID].again, undefined);
});

test('a module outside the pilot never gets cards', async () => {
  const { app } = fakeApp();
  const root = await openTrail(app, 'eng.sample');
  for (let i = 0; i < 40 && !root.querySelector('.part-finish'); i++) {
    if (root.querySelector('.quiz-card')) { const q = all.find((x) => x.q === root.querySelector('.quiz-q').textContent); [...root.querySelectorAll('.opt')].find((o) => o.textContent === q.answer).click(); }
    else if (root.querySelector('.quiz-review')) { assert.ok(root.querySelector('.quiz-review')); root.querySelector('.quiz-review .btn-primary').click(); }
    else if (root.querySelector('.pre-card') && root.querySelector('.opt')) root.querySelector('.opt').click();
    else [...root.querySelectorAll('.btn-primary')].at(-1).click();
    await tick();
  }
  assert.equal(app.state.xp, 4);
  assert.equal(app.state.courses.eng.lessons[LESSON_ID].again, undefined);
});

test('deck: no word buttons on a card: two arrows named for a screen reader; the done card keeps its primary button', async () => {
  const { app } = fakeApp(); const root = await open(app);
  cur(root).querySelector('.opt').click(); key('PageDown');
  const row = cur(root).querySelector('.reel-row');
  for (const b of [...row.querySelectorAll('button')]) { assert.ok(b.classList.contains('btn-quiet')); assert.ok(!b.classList.contains('btn-chunky')); }
  assert.equal(root.querySelectorAll('.reel-card .reel-row .btn-chunky').length, 0);
  assert.equal(row.textContent, '', 'no word on the arrows');
  assert.equal(row.querySelector('.reel-next').getAttribute('aria-label'), 'Volgende kaart');
  assert.equal(row.querySelector('.reel-prev').getAttribute('aria-label'), 'Vorige kaart');
  const last = await finishLast(fakeApp(withParts(done('push', 'kwh', 'phases'))).app);
  assert.ok(cur(last).classList.contains('reel-done'), 'reached the done card');
  assert.equal(cur(last).querySelectorAll('.reel-row').length, 0);
  assert.ok(cur(last).querySelector('.btn-primary'), 'the done card keeps its primary button');
});
test('deck: the reel offset is measured again when the place line changes', async () => {
  const { app } = fakeApp(); const root = await open(app);
  const main = root.querySelector('main');
  const sets = [];
  main.style.setProperty = (k, v) => sets.push([k, v]);
  const proto = Object.getPrototypeOf(cur(root));
  const orig = proto.getBoundingClientRect;
  proto.getBoundingClientRect = () => ({ top: 40 });
  try { cur(root).querySelector('.opt').click(); key('PageDown'); } finally { if (orig) proto.getBoundingClientRect = orig; else delete proto.getBoundingClientRect; }
  assert.ok(sets.some(([k]) => k === '--reel-offset'), 'the offset is measured again when the count changes the place line');
});
test('deck: the place and the count share one line above the bar; the bar label is for screen readers only', async () => {
  const { app } = fakeApp(withParts(done('push'))); const root = await open(app);
  assert.equal(root.querySelectorAll('.lesson-place').length, 1);
  assert.match(root.querySelector('.lesson-place').textContent, /1 van 4$/);
  assert.ok(root.querySelector('.part-bar-label').classList.contains('sr'));
});

// ---- Task 15: the guess card flips; the open question is a flashcard ----
const fadedMod = (edit = null) => normaliseModule(sampleModule('nl', (l) => {
  l.parts[3].example = { kind: 'faded', text: 'Een gezin kookt.', ask: 'Wat vraag je?', reveal: 'Vraag naar de piek.' };
  if (edit) edit(l);
}));
const openFaded = () => open(fakeApp(withParts(done('push', 'kwh', 'phases')), fadedMod()).app);
test('flash: the guess card flips to Jouw gok: no answer, no XP, no Ken, and Verder shows', async () => {
  const { app } = fakeApp(); const root = await open(app);
  const card = cur(root);
  still(() => [...card.querySelectorAll('.opt')].find((o) => o.textContent === 'Joule').click());
  assert.equal(card.querySelector('.fc-guess .fc-answer').textContent, 'Joule');
  assert.ok(!card.textContent.includes('Vermogen meet je in watt.'));
  assert.equal(card.querySelector('.fc-xp'), null);
  assert.equal(card.querySelector('.fc-wrong'), null);
  assert.equal(card.querySelector('img.guide'), null);
  assert.ok(!card.querySelector('.reel-next').hidden, 'Verder shows');
  assert.equal(app.state.xp, 0);
  key('PageDown');
  assert.equal(at(root), 1);
});
test('flash: the open card is a two-row field without cols; Draai om works empty', async () => {
  const root = await openFaded();
  const card = cur(root);
  const ta = card.querySelector('textarea.fc-grow');
  assert.equal(String(ta.getAttribute('rows')), '2');
  assert.equal(ta.getAttribute('cols'), null);
  assert.equal(ta.getAttribute('aria-label'), 'Wat vraag je?');
  const here = at(root);
  key('PageDown');
  assert.equal(at(root), here, 'locked');
  still(() => card.querySelector('.fc-turn').click());
  assert.ok(card.querySelector('.fc-open-back').textContent.includes('Vraag naar de piek.'));
  assert.equal(card.querySelector('.fc-wrote'), null);
  assert.equal(card.querySelector('.fc-open-back button'), null);
  assert.equal(card.querySelector('.fc-xp'), null);
  key('PageDown');
  assert.equal(at(root), here + 1, 'unlocked');
});
test('flash: the open card shows what he typed as text and stores none of it', async () => {
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases')), fadedMod());
  const root = await open(app);
  const card = cur(root);
  const xp = app.state.xp;
  const ta = card.querySelector('textarea.fc-grow');
  ta.value = '<img src=x onerror=1> mijn zet';
  ta.dispatch('input');
  still(() => card.querySelector('.fc-turn').click());
  assert.equal(card.querySelector('.fc-wrote').textContent, '<img src=x onerror=1> mijn zet');
  assert.equal(card.querySelector('.fc-wrote img'), null);
  assert.ok(!JSON.stringify(app.state).includes('mijn zet'));
  assert.equal(app.state.xp, xp);
  assert.equal(app.state.courses.eng.lessons[LESSON_ID].again, undefined);
});
test('flash: outside the pilot the faded example keeps its reveal button', async () => {
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases')), fadedMod());
  const root = document.createElement('div');
  stops.push(renderLesson(app, params('eng.sample'), root));
  await tick();
  for (let i = 0; i < 6 && !root.querySelector('.reveal-btn'); i++) { const b = [...root.querySelectorAll('.btn-primary')].at(-1); if (!b) break; b.click(); await tick(); }
  assert.ok(root.querySelector('.reveal-btn'));
  assert.equal(root.querySelector('.fc'), null);
});
test('flash: a number guess flips on the Gok button; an empty field is stored as a question mark', async () => {
  const numMod = normaliseModule(sampleModule('nl', (l) => { l.pre = [{ q: 'Hoeveel volt?', number: 230, unit: 'V', why: 'w' }]; }));
  for (const [val, want] of [['110', '110'], ['', '?']]) {
    const { app } = fakeApp(defaultState(), numMod); const root = await open(app);
    const card = cur(root);
    assert.ok(card.querySelector('input.quiz-num'));
    assert.equal(card.querySelector('.opt'), null);
    assert.equal(card.querySelector('.pre-next').textContent, 'Gok');
    key('PageDown');
    assert.equal(at(root), 0, 'locked');
    card.querySelector('input.quiz-num').value = val;
    still(() => card.querySelector('.pre-next').click());
    assert.ok(card.querySelector('.fc-guess .fc-answer').textContent.includes(want));
    assert.ok(!card.textContent.includes('230'));
    key('PageDown');
    assert.equal(at(root), 1, 'unlocked');
  }
});
test('flash: the guess is stored and the card unlocked at the pick, before the flip', async () => {
  const { app } = fakeApp(); const root = await open(app);
  cur(root).querySelector('.opt').click();
  key('PageDown');
  assert.equal(at(root), 1);
});
test('flash: the guess back and the open back take focus on their title', async () => {
  for (const mode of ['guess', 'open']) {
    const { app } = mode === 'guess' ? fakeApp() : fakeApp(withParts(done('push', 'kwh', 'phases')), fadedMod());
    const root = await open(app);
    const card = cur(root);
    const trigger = mode === 'guess' ? card.querySelector('.opt') : card.querySelector('.fc-turn');
    let focused = null;
    const proto = Object.getPrototypeOf(trigger);
    const orig = proto.focus;
    proto.focus = function () { focused = this; document.activeElement = this; };
    try {
      document.activeElement = trigger;
      still(() => trigger.click());
    } finally { proto.focus = orig; document.activeElement = null; }
    const title = card.querySelector('.fc-back .fc-title');
    assert.ok(title, `${mode}: a title`);
    assert.equal(focused, title, `${mode}: focus lands on the title`);
  }
});

test('partQuizFor and earlierOf: a lesson without a place has no earlier lessons', () => {
  const lessonNl = normaliseModule(sampleModule('nl')).lessons[0];
  assert.deepEqual(earlierOf(lessonNl, { lessons: [lessonNl] }), []);
  const ids = partQuizFor(lessonNl, 0, { lessons: [lessonNl] }).map((q) => q.id);
  assert.ok(ids.includes(`${lessonNl.id}#r0`)); assert.ok(ids.includes(`${lessonNl.id}#c0`));
});

// ---- Task 17: the repeat series card ----
const { pendingAgain } = await import('../src/core/micro.js');
const A = `${LESSON_ID}#r0`; const B = `${LESSON_ID}#c0`;
const seriesMod = (ask = ['r0', 'c0', 'r4']) => normaliseModule(sampleModule('nl', (l) => { l.parts[3].ask = ask; }));
const seriesApp = (extra = {}, ask) => fakeApp(withParts(done('push', 'kwh', 'phases'), extra), seriesMod(ask));
const toQuiz = (root) => { for (let i = 0; i < 6 && !cur(root).querySelector('.fc-front .quiz-q'); i++) key('PageDown'); return cur(root); };
const passedApp = (extra = {}, ask) => fakeApp(withParts(done('push', 'kwh', 'phases', 'peak'), { passed: 9, read: 9, ...extra }), seriesMod(ask));
const openPart4 = async (app) => { const root = await openTrail(app); root.querySelectorAll('.trail-stop')[3].click(); return root; };
const recOf = (app) => app.state.courses.eng.lessons[LESSON_ID];
const headOf = (card) => card.querySelector('.fc-count') && card.querySelector('.fc-count').textContent;
const qAll = [...all, ...seriesMod().lessons[0].recall, ...seriesMod().lessons[0].practice];
const frontOf = (card) => { const n = card.querySelector('.fc-front .quiz-q'); return n ? qAll.find((x) => x.q === n.textContent) : null; };
const rightQ = (card) => tap(card, frontOf(card).answer);

test('T17 1: no misses: the swipe from the last question card lands on done, and back lands on the question card', async () => {
  const { app } = seriesApp();
  const root = await open(app);
  toQuiz(root);
  answerAll(cur(root));
  key('PageDown');
  assert.ok(cur(root).querySelector('.lesson-done'));
  key('ArrowLeft');
  assert.ok(cur(root).querySelector('.fc-back'));
  assert.ok(!cur(root).classList.contains('again-card'));
});

test('T17 2: two misses: Herhaling kaart 1 van 2, intro once, new option order, locked until done', async () => {
  const { app } = seriesApp();
  const root = await open(app);
  const quiz = toQuiz(root);
  miss(quiz); nextQ(quiz); miss(quiz); nextQ(quiz); right(quiz);
  key('PageDown');
  const card = cur(root);
  assert.ok(card.classList.contains('again-card'));
  assert.ok(card.textContent.includes('Herhaling · kaart 1 van 2'));
  assert.equal(card.querySelectorAll('.fc-intro').length, 1);
  assert.ok(card.textContent.includes(t('againIntro')));
  const q = frontOf(card);
  assert.deepEqual([...card.querySelectorAll('.opt')].map((o) => o.textContent).sort(), [...q.options].sort());
  assert.notDeepEqual([...card.querySelectorAll('.opt')].map((o) => o.textContent), q.options, 'a new order');
  key('PageDown');
  assert.ok(cur(root).classList.contains('again-card'), 'locked on the unanswered front');
  assert.equal(hint(root), 'Beantwoord eerst de vraag');
});

test('T17 3: right in one go gives +1 and saves at once; a retry gives nothing; both settled', async () => {
  const { app } = seriesApp();
  const root = await open(app);
  const quiz = toQuiz(root);
  miss(quiz); nextQ(quiz); miss(quiz); nextQ(quiz); right(quiz);
  key('PageDown');
  const card = cur(root);
  const xp0 = app.state.xp;
  rightQ(card);
  assert.equal(app.state.xp, xp0 + 1);
  assert.equal(recOf(app).again.got.length, 1, 'saved before Verder');
  assert.ok(card.textContent.includes(t('againMore')));
  nextQ(card);
  assert.ok(card.querySelector('.fc-intro') == null, 'intro on card 1 only');
  miss(card);
  assert.equal(app.state.xp, xp0 + 1);
  assert.equal(recOf(app).again.lost.length, 1);
  assert.ok(card.textContent.includes(t('againNone')));
  assert.deepEqual(pendingAgain(recOf(app)), []);
  key('PageDown');
  assert.ok(cur(root).querySelector('.lesson-done'), 'unlocked');
});

test('T17 4: resume: a passed lesson with one card pending opens at the again card, kaart 1 van 1; the rest is practice', async () => {
  const { app } = passedApp({ again: { q: [A, B], got: [A], lost: [] } });
  const root = await openTrail(app);
  assert.ok(root.textContent.includes(t('trailAgain')), 'the Herhaling stop');
  root.querySelector('.trail-go').click();
  const card = cur(root);
  assert.ok(card.classList.contains('again-card'));
  assert.ok(card.textContent.includes('Herhaling · kaart 1 van 1'));
  key('ArrowLeft');
  assert.ok(cur(root).querySelector('.fc-front .quiz-q'), 'the last question card');
  key('PageDown');
  assert.ok(cur(root).classList.contains('again-card'), 'not locked: ArrowRight came back');
  const xp0 = app.state.xp;
  rightQ(cur(root));
  assert.equal(app.state.xp, xp0 + 1);
  assert.equal(pendingAgain(recOf(app)).length, 0);
  const root2 = await openTrail(app);
  assert.ok(!root2.textContent.includes(t('trailAgain')), 'no Herhaling stop any more');
});

test('T17 M2: opened at the repeat card, paging back to the guess card never locks it', async () => {
  const { app } = passedApp({ again: { q: [A, B], got: [A], lost: [] } });
  const root = await openTrail(app);
  root.querySelector('.trail-go').click();
  assert.ok(cur(root).classList.contains('again-card'));
  for (let i = 0; i < 12 && !cur(root).classList.contains('pre-card'); i++) key('ArrowLeft');
  const pre = cur(root);
  assert.ok(pre.classList.contains('pre-card'), 'back at the guess card');
  key('PageDown');
  assert.ok(cur(root) !== pre, 'PageDown moves on without a guess');
  key('PageUp');
  assert.ok(cur(root) === pre, 'and back again');
  key('PageDown');
  assert.ok(cur(root) !== pre, 'still not locked');
});

test('T17 M4: opened at the repeat card, a lesson question card earns nothing and shows no chip', async () => {
  const { app } = passedApp({ again: { q: [A, B], got: [A], lost: [] } });
  const root = await openTrail(app);
  root.querySelector('.trail-go').click();
  key('ArrowLeft');
  const card = cur(root);
  assert.ok(card.querySelector('.fc-front .quiz-q'), 'a lesson question card');
  assert.ok(!card.querySelector('.fc-xp'), 'no .fc-xp');
  assert.ok(!card.textContent.includes('+'), 'no earn chip');
  const xp0 = app.state.xp;
  rightQ(card);
  assert.equal(app.state.xp, xp0, 'no XP');
  assert.ok(!card.querySelector('.fc-xp'), 'no .fc-xp after the answer');
});

test('T17 5: replay of a passed lesson: a miss comes back as practice, no chip, no XP, nothing stored', async () => {
  const { app } = passedApp();
  const root = await openPart4(app);
  const quiz = toQuiz(root);
  const xp0 = app.state.xp;
  miss(quiz); nextQ(quiz); right(quiz); nextQ(quiz); right(quiz);
  key('PageDown');
  const card = cur(root);
  assert.ok(card.classList.contains('again-card'));
  assert.ok(card.textContent.includes(t('againIntroPractice')));
  rightQ(card);
  assert.equal(card.querySelectorAll('.fc-xp').length, 0);
  assert.equal(card.querySelectorAll('.fc-note').length, 0);
  assert.equal(app.state.xp, xp0);
  assert.equal(recOf(app).again, undefined);
});

test('T17 6: replay with a card still pending: that one gives +1 once', async () => {
  const { app } = passedApp({ again: { q: [B], got: [], lost: [] } });
  const root = await openPart4(app);
  const quiz = toQuiz(root);
  const xp0 = app.state.xp;
  miss(quiz); nextQ(quiz); right(quiz); nextQ(quiz); right(quiz);
  key('PageDown');
  const card = cur(root);
  assert.ok(card.textContent.includes('kaart 1 van 2'));
  assert.ok(card.textContent.includes(t('againIntro')));
  rightQ(card); // r0: practice
  assert.equal(card.querySelectorAll('.fc-xp').length, 0);
  assert.equal(app.state.xp, xp0);
  nextQ(card);
  rightQ(card); // c0: pending
  assert.ok(card.textContent.includes(t('againMore')));
  assert.equal(app.state.xp, xp0 + 1);
  assert.deepEqual(recOf(app).again, { q: [B], got: [B], lost: [] });
});

test('T17 7: a pending id whose question is gone is ignored: no Herhaling stop, the card is skipped', async () => {
  const { app } = seriesApp({ again: { q: ['eng.sample.grid#r9'], got: [], lost: [] } });
  const root = await open(app);
  toQuiz(root);
  answerAll(cur(root));
  key('PageDown');
  assert.ok(cur(root).querySelector('.lesson-done'));
  const root2 = await openTrail(app);
  assert.ok(!root2.textContent.includes(t('trailAgain')), 'no Herhaling stop');
  assert.equal(root2.querySelectorAll('.again-card').length, 0);
});

test('T17 7b: a passed lesson with only dead ids: no stop, the again card is skipped, no crash', async () => {
  const { app } = passedApp({ again: { q: ['eng.sample.grid#r9', 'nope'], got: [], lost: [] } });
  const root = await openPart4(app);
  toQuiz(root);
  answerAll(cur(root));
  key('PageDown');
  assert.ok(cur(root).querySelector('.lesson-done'));
  const trail = await openTrail(app);
  assert.ok(!trail.textContent.includes(t('trailAgain')), 'no Herhaling stop');
});

test('T17 8: XP is never given twice: series played, then lesson replayed', async () => {
  const { app } = seriesApp();
  const root = await open(app);
  const quiz = toQuiz(root);
  miss(quiz); nextQ(quiz); right(quiz); nextQ(quiz); right(quiz);
  key('PageDown');
  rightQ(cur(root));
  assert.equal(app.state.xp, 1 + 2 + 2 + 5 + 1, 'miss 1, two right 2 each, bonus 5, top-up 1');
  const again = structuredClone(recOf(app).again);
  const xp = app.state.xp;
  const root2 = await openPart4(app);
  toQuiz(root2);
  answerAll(cur(root2));
  key('PageDown');
  assert.ok(cur(root2).querySelector('.lesson-done'), 'nothing pending, nothing missed: the series is skipped');
  assert.equal(app.state.xp, xp);
  assert.deepEqual(recOf(app).again, again);
});

test('T17 9: the guess-back card in the series is a plain card', async () => {
  const { app } = passedApp({ again: { q: [`${LESSON_ID}#p0`], got: [], lost: [] } });
  const root = await openTrail(app);
  root.querySelector('.trail-go').click();
  const card = cur(root);
  assert.ok(card.classList.contains('again-card'));
  assert.equal(card.querySelector('.fc-front .quiz-q').textContent, 'Welke eenheid meet vermogen?');
  assert.equal(card.querySelectorAll('.quiz-guess').length, 0);
  assert.equal(card.querySelectorAll('.chosen').length, 0);
  const xp0 = app.state.xp;
  tap(card, 'Watt');
  assert.ok(card.textContent.includes(t('againMore')));
  assert.equal(app.state.xp, xp0 + 1);
});

test('T18 a replay ends with the refresher line and no XP line', async () => {
  const { app } = passedApp();
  const root = await openPart4(app);
  toQuiz(root);
  answerAll(cur(root));
  key('PageDown');
  const card = cur(root).querySelector('.lesson-done');
  assert.ok(card);
  assert.equal(card.querySelectorAll('.xp-line').length, 0);
  assert.ok(card.textContent.includes(t('lessonRetake')));
});

test('T18 a run with a top-up counts it', async () => {
  const { app } = seriesApp();
  const root = await open(app);
  const quiz = toQuiz(root);
  miss(quiz); nextQ(quiz); right(quiz); nextQ(quiz); right(quiz);
  key('PageDown');
  rightQ(cur(root));
  key('PageDown');
  const card = cur(root).querySelector('.lesson-done');
  assert.equal(card.querySelector('.xp-line').textContent, '+11 XP');
});

test('T18 a resumed series ends with the XP of that run', async () => {
  const { app } = passedApp({ again: { q: [A, B], got: [A], lost: [] } });
  const root = await openTrail(app);
  root.querySelector('.trail-go').click();
  rightQ(cur(root));
  key('PageDown');
  const card = cur(root).querySelector('.lesson-done');
  assert.equal(card.querySelector('.xp-line').textContent, '+1 XP');
});

test('T18 D6: a pilot lesson with a guess ends without the guess review', async () => {
  const mod = normaliseModule(sampleModule('nl', (l) => { for (const p of l.parts) p.ask = ['r0']; }));
  const { app } = fakeApp(undefined, mod);
  const root = await open(app);
  cur(root).querySelector('.opt').click();
  for (let i = 0; i < 40 && !root.querySelector('.lesson-done'); i++) {
    if (cur(root).querySelector('.fc-front .quiz-q') && !cur(root).querySelector('.fc-back')) answerAll(cur(root));
    key('PageDown');
  }
  const card = root.querySelector('.lesson-done');
  assert.ok(card, 'the end screen');
  assert.equal(root.querySelector('.guess-review'), null);
  assert.equal(card.querySelector('details.more').querySelector('.guess-review'), null);
});

test('the film card of the last part closes the lesson: said line and figure, each once', async () => {
  const m = normaliseModule(sampleModule('nl', (l) => { l.figure = 'cutting'; l.film = 'cutting'; l.parts[3].film = true; }));
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases')), m);
  const realFetch = globalThis.fetch;
  globalThis.fetch = () => new Promise(() => {}); // the figure's page never answers: its box stays
  try {
    const card = cur(await open(app));
    assert.ok(card.classList.contains('film-card'));
    assert.equal(card.querySelectorAll('.said').length, 1);
    assert.equal([...card.querySelectorAll('.figure-wrap')].filter((n) => !n.className.includes('film-box')).length, 1);
  } finally { globalThis.fetch = realFetch; }
});

// picturesOf gives a list per block; the reel appends its card body with replaceChildren, which would print a list as text.
test('a picture on a reel card is a figure, not the text of a list', async () => {
  const picture = { id: 'pm.approach.families.map', alt: 'A table of method families.', after: 0 };
  const withPicture = { ...mod, lessons: [{ ...lessonNl, pictures: [picture] }, ...mod.lessons.slice(1)] };
  { // pm.approach: a module with a picture file
    const { app } = fakeApp(withParts(done(), {}), withPicture);
    const root = document.createElement('div');
    stops.push(renderLesson(app, params('pm.approach'), root));
    for (let i = 0; i < 20 && !root.querySelector('.trail-go'); i++) await tick();
    root.querySelector('.trail-go').click();
    key('PageDown');
    const figures = () => cardsOf(root).flatMap((c) => [...c.querySelectorAll('.picture')]);
    if (!figures().length) { const pre = cur(root); tap(pre, lessonNl.pre[0].options[0]); key('PageDown'); }
    for (const card of cardsOf(root)) assert.ok(!card.textContent.includes('[object'), 'no list printed as text');
    assert.equal(figures().length, 1);
  }
});

// ---- Minimal buttons (Merijn, 23 Dec): a swipe turns the card, nothing else to press on a read card ----
const phone = (fn) => { const mm = window.matchMedia; window.matchMedia = (q) => ({ matches: /coarse/.test(q) }); return Promise.resolve().then(fn).finally(() => { window.matchMedia = mm; }); };
const touch = (el, x0, x1, target = el) => {
  el.dispatch('touchstart', { target, touches: [{ clientX: x0, clientY: 300 }] });
  el.dispatch('touchmove', { target, touches: [{ clientX: x1, clientY: 300 }] });
  el.dispatch('touchend', { target, touches: [], changedTouches: [{ clientX: x1, clientY: 300 }] });
};
test('deck: the gesture is shown once per phone, on the first card that can turn, and goes with the first swipe', () => phone(async () => {
  const { app } = fakeApp(); const root = await open(app);
  const tip = root.querySelector('.swipe-tip');
  assert.equal(tip.hidden, true, 'the guess comes first: nothing to swipe yet');
  cur(root).querySelector('.opt').click();
  assert.equal(tip.hidden, false);
  assert.equal(tip.textContent, 'Veeg voor de volgende kaart');
  assert.ok(cur(root).classList.contains('deck-nudge'), 'the card moves a little');
  touch(root.querySelector('.reel'), 300, 200);
  assert.equal(at(root), 1);
  assert.equal(tip.hidden, true);
  assert.equal(app.state.ui.swipeSeen, true);
  const again = await open(fakeApp(app.state).app);
  cur(again).querySelector('.opt').click();
  assert.equal(again.querySelector('.swipe-tip').hidden, true, 'never again on this phone');
}));
test('deck: with a mouse there is no hint of a swipe', async () => {
  const { app } = fakeApp(); const root = await open(app);
  cur(root).querySelector('.opt').click();
  assert.equal(root.querySelector('.swipe-tip').hidden, true);
});
test('deck: a tap on a read card does nothing (kept free for turning)', async () => {
  const { app } = fakeApp(); const root = await open(app);
  cur(root).querySelector('.opt').click(); key('ArrowRight');
  const before = app.state;
  const text = cur(root).querySelector('.teach-text');
  for (const el of [text, cur(root)]) { touch(root.querySelector('.reel'), 300, 301, el); el.click(); }
  assert.equal(at(root), 1);
  assert.equal(app.state, before);
});
test('deck: a swipe that starts on the header turns the card, once; leaving the lesson takes that away', async () => {
  const { app } = fakeApp(); const root = await open(app);
  cur(root).querySelector('.opt').click();
  const title = root.querySelector('.round-title');
  touch(root, 300, 200, title);
  assert.equal(at(root), 1);
  touch(root, 200, 300, title);
  assert.equal(at(root), 0);
  touch(root, 300, 200, cur(root)); // it bubbled up from the reel, where it was heard already
  assert.equal(at(root), 0);
  root.querySelector('header .icon-btn').click(); // back to the trail
  touch(root, 300, 200, title);
  assert.equal(root.querySelector('.reel'), null);
});

// ---- A long example on two cards (split:) ----
const splitMod = (extra = {}) => normaliseModule(sampleModule('nl', (l) => {
  l.parts[3].example = { kind: 'worked', text: 'Een gezin kookt om zes uur. Dan piekt het net.', split: 'Dan piekt', ...extra };
}));
test('split example: two cards in a row, then the question; the first holds only its half', async () => {
  const root = await open(fakeApp(withParts(done('push', 'kwh', 'phases')), splitMod()).app);
  const first = cur(root);
  const i = at(root);
  assert.equal(first.querySelector('.teach-text').textContent, 'Een gezin kookt om zes uur.');
  assert.ok(!first.textContent.includes(lessonNl.said));
  key('PageDown');
  assert.equal(at(root), i + 1);
  assert.equal(cur(root).querySelector('.teach-text').textContent, 'Dan piekt het net.');
  assert.ok(cur(root).textContent.includes(lessonNl.said), 'the second closes the lesson');
  key('PageDown');
  assert.ok(cur(root).querySelector('.fc-front .quiz-q'));
});
test('split faded example: the first card turns freely, the second asks and locks', async () => {
  const root = await open(fakeApp(withParts(done('push', 'kwh', 'phases')), splitMod({ kind: 'faded', ask: 'Wat vraag je?', reveal: 'Vraag naar de piek.' })).app);
  const i = at(root);
  assert.equal(cur(root).querySelector('textarea'), null);
  key('PageDown');
  assert.equal(at(root), i + 1);
  assert.ok(cur(root).querySelector('textarea.fc-grow'));
  key('PageDown');
  assert.equal(at(root), i + 1, 'locked');
  still(() => cur(root).querySelector('.fc-turn').click());
  assert.ok(cur(root).querySelector('.fc-open-back').textContent.includes('Vraag naar de piek.'));
});
test('split example: a swipe back goes to the first half; a micro lesson done before the split resumes and replays without a lock', async () => {
  const faded = splitMod({ kind: 'faded', ask: 'Wat vraag je?', reveal: 'Vraag naar de piek.' });
  const root = await open(fakeApp(withParts(done('push', 'kwh', 'phases')), faded).app);
  const i = at(root);
  key('PageDown');
  key('PageUp');
  assert.equal(at(root), i);
  assert.equal(cur(root).querySelector('.teach-text').textContent, 'Een gezin kookt om zes uur.');
  // passed when the example was still one card: the record knows micro lessons, not cards
  const old = await open(fakeApp(withParts(done('push', 'kwh', 'phases', 'peak'), { read: 200, passed: 200 }), faded).app);
  old.querySelectorAll('.part-bar li')[3].querySelector('button').click();
  assert.equal(at(old), i);
  key('PageDown');
  assert.equal(at(old), i + 1);
  key('PageDown');
  assert.equal(at(old), i + 2, 'the faded half does not lock a micro lesson that is done');
});
test('split example: its pictures stand on the second card, once', async () => {
  const withPicture = splitMod();
  withPicture.lessons[0] = { ...withPicture.lessons[0], pictures: [{ id: 'pm.approach.families.map', alt: 'A table of method families.', after: 'example' }] };
  const root = document.createElement('div');
  stops.push(renderLesson(fakeApp(withParts(done('push', 'kwh', 'phases')), withPicture).app, params('pm.approach'), root));
  for (let i = 0; i < 20 && !root.querySelector('.trail-go'); i++) await tick();
  root.querySelector('.trail-go').click();
  assert.equal(cur(root).querySelector('.teach-text').textContent, 'Een gezin kookt om zes uur.');
  assert.equal(cur(root).querySelectorAll('.picture').length, 0);
  key('PageDown');
  assert.equal(cur(root).querySelectorAll('.picture').length, 1);
});
