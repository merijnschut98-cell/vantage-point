// A part that starts a drill, and the way back to it: the prompt, the visit record, the lesson screen,
// the round's exits and a reload. Driven through the fake DOM with a fixture module.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState, load, KEY } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { drillPrompt, lessonDrill, cleanVisit, visitOf, resumeTarget, VISIT_TTL } from '../src/core/lessondrill.js';
import { reelCards, gated } from '../src/core/reel.js';
import nl from '../src/content/prompts.nl.js';
import en from '../src/content/prompts.en.js';
import { drillModule, DRILL, DRILL_PART, LESSON_ID } from './fixtures/drill-sample.js';

installFakeDom();
const { renderLesson } = await import('../src/ui/lesson.js');
const { backToLesson, stayHome, routeLeave, resumeAtBoot, watchBack, startDrillPart } = await import('../src/ui/drillround.js');

const tick = () => new Promise((r) => setTimeout(r, 0));
const t = translator('nl');
const META = [{ id: 'speak.sample', subject: 'speak', lessons: [LESSON_ID] }];
const params = { subject: 'speak', moduleId: 'speak.sample', lessonId: LESSON_ID };

function fakeHistory() {
  const h = { entries: [null], backs: 0, get state() { return this.entries.at(-1); }, pushState(s) { this.entries.push(s); }, back() { this.backs += 1; if (this.entries.length > 1) this.entries.pop(); } };
  globalThis.history = h;
  return h;
}

function fakeApp(state = defaultState(), mod = normaliseModule(drillModule('nl'))) {
  const calls = [];
  const app = {
    t, lang: 'nl', content: nl, state, navSeq: 1, session: null, lessonRound: null, today: () => '2026-12-23',
    go: (screen, p) => calls.push([screen, p]), setSubject() {}, toast() {}, setState(s) { this.state = s; },
    openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod), startSayIt() {},
  };
  return { app, calls };
}
const primary = (root) => [...root.querySelectorAll('.btn-primary')].at(-1);
const byText = (root, text) => [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === text);
const open = async (app, p = params) => { const root = document.createElement('div'); renderLesson(app, p, root); await tick(); return root; };
// From the start of the lesson (guess, one read screen) to the drill screen of the first part.
async function toDrill(app, root = null) {
  const at = root || await open(app);
  for (let i = 0; i < 6 && !at.querySelector('.drill-part'); i++) {
    const opt = at.querySelector('.pre-card .opt');
    if (opt) opt.click(); else primary(at).click();
    await tick();
  }
  assert.ok(at.querySelector('.drill-part'), 'the drill screen is reached');
  return at;
}

test('the drill prompt is exactly the one asked for, in both languages, and null when it cannot be rebuilt', () => {
  for (const content of [nl, en]) assert.equal(drillPrompt(DRILL, content).id, 'work:w01');
  assert.equal(drillPrompt(DRILL, nl).drill, 'real');
  assert.equal(drillPrompt({ id: 'real', promptId: 'work:zz9' }, nl), null, 'a removed prompt');
  assert.equal(drillPrompt({ id: 'nope', promptId: 'work:w01' }, nl), null, 'a drill this app does not know');
  assert.equal(drillPrompt({ id: 'real', promptId: 'topic:t01' }, nl), null, 'a pool that is not the drill’s');
  for (const bad of [null, {}, { id: 'real' }, { id: 'real', promptId: 7 }]) assert.equal(drillPrompt(bad, nl), null);
  const lesson = normaliseModule(drillModule('nl')).lessons[0];
  assert.equal(lessonDrill(lesson, nl).partId, DRILL_PART);
  assert.equal(lessonDrill({ id: 'x', parts: [{ id: 'a' }] }, nl), null);
  assert.equal(lessonDrill({ id: 'x' }, nl), null);
});

test('the visit record is untrusted: cleaned by shape on load, and only a fresh pending one resumes', () => {
  const good = { subject: 'speak', moduleId: 'speak.sample', lessonId: LESSON_ID, partId: DRILL_PART, guesses: ['Watt', null], done: false, pending: true, ts: 1000 };
  assert.deepEqual(cleanVisit(good), good);
  for (const bad of [null, 'x', [], {}, { ...good, subject: 'eng x' }, { ...good, moduleId: '../x' }, { ...good, lessonId: 5 }, { ...good, partId: '<img>' }, { ...good, ts: 'now' }]) assert.equal(cleanVisit(bad), null);
  assert.deepEqual(cleanVisit({ ...good, extra: 1, guesses: [{}, 'a'.repeat(999)], done: 'yes' }).guesses, [null, 'a'.repeat(200)]);
  assert.equal(cleanVisit({ ...good, done: 'yes' }).done, false);
  const state = (v) => ({ ...defaultState(), ui: { drillVisit: v } });
  assert.equal(visitOf(state(good), LESSON_ID, 2000).partId, DRILL_PART);
  assert.equal(visitOf(state(good), 'speak.other.x', 2000), null);
  assert.equal(visitOf(state(good), LESSON_ID, 1000 + VISIT_TTL + 1), null);
  assert.deepEqual(resumeTarget(state(good), 2000, META), ['lesson', params]);
  assert.deepEqual(resumeTarget(state({ ...good, from: 'module' }), 2000, META)[1].from, 'module');
  assert.equal(resumeTarget(state({ ...good, pending: false }), 2000, META), null);
  assert.equal(resumeTarget(state({ ...good, moduleId: 'speak.gone' }), 2000, META), null);
  assert.equal(resumeTarget(state(good), 1000 + VISIT_TTL + 1, META), null);
  const load1 = (ui) => load({ getItem: (k) => (k === KEY ? JSON.stringify({ ...defaultState(), ui }) : null), setItem() {} }).ui;
  assert.deepEqual(load1({ drillVisit: good }).drillVisit, good);
  assert.equal('drillVisit' in load1({ drillVisit: { lessonId: '<x>' } }), false);
});

test('the drill screen: the line about speech recognition, a start button, and Next only once it is done', async () => {
  const { app, calls } = fakeApp();
  fakeHistory();
  const root = await toDrill(app);
  assert.ok(root.textContent.includes(t('drillSpeechNote')));
  assert.ok(root.textContent.includes(t('drill_real')));
  assert.equal(primary(root).disabled, true);
  byText(root, t('drillSaid')).click();
  await tick();
  assert.equal(primary(root).disabled, false);
  assert.ok(root.textContent.includes(t('drillDone')));
  assert.equal(app.state.history.length, 0, 'saying it aloud is not a round');
  assert.equal(calls.length, 0);
  // after a redraw (another visit) it is still done
  const again = await toDrill(app);
  assert.equal(primary(again).disabled, false);
});

test('Start opens the round with exactly that prompt and remembers the way back', async () => {
  const { app, calls } = fakeApp();
  const hist = fakeHistory();
  const root = await toDrill(app);
  byText(root, t('drillStart')).click();
  assert.equal(calls.at(-1)[0], 'round');
  assert.equal(calls.at(-1)[1].prompt.id, 'work:w01');
  assert.equal(calls.at(-1)[1].modifier, null);
  assert.deepEqual(app.lessonRound, { subject: 'speak', lessonId: LESSON_ID, back: true });
  assert.equal(app.state.ui.drillVisit.pending, true);
  assert.equal(app.state.ui.drillVisit.partId, DRILL_PART);
  assert.equal(hist.entries.length, 2, 'one history entry, so the back button has something to pop');

  // leaving the round early (the cross, or Skip): home becomes the lesson, and the entry goes
  const [screen, p] = routeLeave(app, 'round', 'home', {}, META);
  assert.equal(screen, 'lesson');
  assert.deepEqual(p, params);
  assert.equal(hist.entries.length, 1);
  assert.deepEqual(routeLeave(app, 'round', 'feedback', { a: 1 }), ['feedback', { a: 1 }], 'round to feedback stays in the round');
  assert.deepEqual(routeLeave(app, 'lesson', 'home', {}), ['home', {}], 'only the round screens redirect');

  const back = await open(app, p);
  assert.ok(back.querySelector('.drill-part'), 'the same part, on the drill screen');
  assert.equal(app.state.ui.drillVisit.guesses.length, 1, 'the guess is kept');
  assert.equal(app.state.ui.drillVisit.pending, false);
  assert.equal(primary(back).disabled, true, 'left early: not done yet');
  const kept = app.state.ui.drillVisit.guesses;
  byText(back, t('drillStart')).click();
  assert.deepEqual(app.state.ui.drillVisit.guesses, kept, 'the guess is back in the lesson, a second round keeps it too');
});

test('the phone’s back button: popstate in the round goes back to the lesson, elsewhere it does nothing', () => {
  const { app, calls } = fakeApp();
  const root = { dataset: { screen: 'round' } };
  let handler = null;
  watchBack(app, root, { addEventListener: (ev, fn) => { if (ev === 'popstate') handler = fn; } });
  handler();
  assert.equal(calls.length, 0, 'an ordinary round is left alone');
  app.lessonRound = { subject: 'speak', lessonId: LESSON_ID, back: true };
  handler();
  assert.deepEqual(calls.at(-1), ['home', undefined]);
  root.dataset.screen = 'lesson';
  handler();
  assert.equal(calls.length, 1);
});

test('a round started before our own history.back() has landed is not broken off by it, and gets its entry', () => {
  const { app, calls } = fakeApp();
  const pops = [];
  const hist = { entries: [null], get state() { return this.entries.at(-1); }, pushState(s) { this.entries.push(s); }, back() { pops.push(() => { this.entries.pop(); handler(); }); } };
  globalThis.history = hist;
  const root = { dataset: { screen: 'lesson' } };
  let handler = null;
  watchBack(app, root, { addEventListener: (ev, fn) => { handler = fn; } });
  const visit = { ...params, partId: DRILL_PART, guesses: [], done: false };
  startDrillPart(app, visit, DRILL);
  root.dataset.screen = 'round';
  routeLeave(app, 'round', 'home', {}, META); // the cross: back() is on its way
  app.lessonRound = null;
  startDrillPart(app, visit, DRILL); // and he starts again at once
  const n = calls.length;
  pops.shift()();
  assert.equal(calls.length, n, 'the second round goes on');
  assert.deepEqual(hist.entries, [null, { vpDrill: 1 }], 'with something for the back button to pop');
  hist.entries.pop();
  handler();
  assert.deepEqual(calls.at(-1), ['home', undefined], 'his own back still leaves it');
});

// The lesson as a reel (core/reel.js): the same part, on a card.
const REEL = { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: LESSON_ID };
test('the reel has a card for the drill: locked until the round or “I said it out loud”', async () => {
  const lesson = normaliseModule(drillModule('nl')).lessons[0];
  const cards = reelCards(lesson);
  const at = cards.findIndex((c) => c.kind === 'drill');
  assert.ok(at > 0);
  assert.equal(cards[at + 1].kind === 'quiz' || cards[at + 1].kind === 'example', true);
  assert.equal(gated(cards[at]), true);
  const visit = (done) => ({ ...REEL, partId: DRILL_PART, guesses: ['Watt'], done, pending: true, ts: Date.now() });
  // back from a round broken off: straight on the drill card, still locked
  const { app, calls } = fakeApp({ ...defaultState(), ui: { drillVisit: visit(false) } });
  fakeHistory();
  const root = await open(app, REEL);
  const pane = root.querySelector('.drill-pane');
  assert.ok(pane && pane.querySelector('.drill-start'), 'the drill card, not the trail');
  assert.equal(app.state.ui.drillVisit.pending, false);
  const next = () => pane.querySelector('.reel-next');
  assert.equal(next().hidden, true);
  byText(pane, t('drillStart')).click();
  assert.equal(calls.at(-1)[0], 'round');
  assert.equal(app.state.ui.drillVisit.moduleId, REEL.moduleId);
  byText(pane, t('drillSaid')).click();
  assert.equal(next().hidden, false);
  assert.ok(pane.querySelector('.drill-done'));
  // back from a finished round
  const done = fakeApp({ ...defaultState(), ui: { drillVisit: visit(true) } });
  const again = await open(done.app, REEL);
  assert.equal(again.querySelector('.drill-pane .reel-next').hidden, false);
});

test('after a reload halfway the lesson opens on the same part, with the guesses and the done state kept', async () => {
  const { app, calls } = fakeApp({ ...defaultState(), ui: { drillVisit: { subject: 'speak', moduleId: 'speak.sample', lessonId: LESSON_ID, partId: DRILL_PART, guesses: ['Watt'], done: true, pending: true, ts: Date.now() } } });
  const hist = fakeHistory();
  hist.pushState({ vpDrill: 1 });
  assert.equal(resumeAtBoot(app, META), true);
  assert.deepEqual(calls.at(-1), ['lesson', params]);
  assert.equal(hist.entries.length, 1);
  const root = await open(app);
  assert.ok(root.querySelector('.drill-part'));
  assert.equal(primary(root).disabled, false);
  assert.equal(app.state.ui.drillVisit.pending, false);
  assert.equal(resumeAtBoot(app, META), false, 'only once');
});

test('the part gives its XP as any part, and finishing its questions forgets the visit', async () => {
  const { app } = fakeApp();
  fakeHistory();
  const root = await toDrill(app);
  byText(root, t('drillSaid')).click();
  await tick();
  const lesson = normaliseModule(drillModule('nl')).lessons[0];
  const all = [...lesson.recall, ...lesson.practice, ...lesson.pre];
  const xp = app.state.xp;
  primary(root).click();
  await tick();
  for (let i = 0; i < 20 && !root.querySelector('.part-finish'); i++) {
    if (root.querySelector('.quiz-card')) {
      const q = all.find((x) => x.q === root.querySelector('.quiz-q').textContent);
      const opt = [...root.querySelectorAll('.opt')].find((o) => o.textContent === q.answer);
      if (!opt) break;
      opt.click();
    } else if (root.querySelector('.quiz-review')) root.querySelector('.quiz-review .btn-primary').click();
    else primary(root).click();
    await tick();
  }
  assert.ok(app.state.courses.speak.lessons[LESSON_ID].parts[DRILL_PART], 'the part is recorded');
  assert.ok(app.state.xp > xp);
  assert.equal(app.state.ui.drillVisit, undefined);
});

test('a prompt that cannot be rebuilt: only “I said it out loud”, and the lesson goes on', async () => {
  const { app } = fakeApp(defaultState(), normaliseModule(drillModule('nl', { id: 'real', promptId: 'work:zz9' })));
  fakeHistory();
  const root = await toDrill(app);
  assert.equal(byText(root, t('drillStart')), undefined);
  assert.ok(root.textContent.includes(t('drillGone')));
  byText(root, t('drillSaid')).click();
  await tick();
  assert.equal(primary(root).disabled, false);
});

test('a long round keeps the visit fresh, and a "Say it" round of the done card is not sent to a lesson', () => {
  const { app } = fakeApp({ ...defaultState(), ui: { drillVisit: { ...params, partId: DRILL_PART, guesses: [], done: false, pending: true, ts: Date.now() - VISIT_TTL - 1000 } } });
  fakeHistory();
  app.lessonRound = { subject: 'speak', lessonId: LESSON_ID, back: false };
  assert.deepEqual(routeLeave(app, 'round', 'home', {}, META), ['home', {}]);
  app.lessonRound.back = true;
  assert.equal(routeLeave(app, 'round', 'home', {}, META)[0], 'lesson');
  assert.ok(visitOf(app.state, LESSON_ID, Date.now()), 'still there for the lesson to open on');
});

test('a part he passed before: the way on is open, the drill can be done again', async () => {
  const passed = defaultState();
  passed.courses = { ...passed.courses, speak: { ...passed.courses.speak, lessons: { [LESSON_ID]: { opened: 1, passed: 1, parts: Object.fromEntries(drillModule('nl').lessons[0].parts.map((p) => [p.id, { ts: 1, ok: true }])) } } } };
  const { app } = fakeApp(passed);
  const root = await toDrill(app);
  assert.equal(primary(root).disabled, false);
  assert.ok(byText(root, t('drillAgain')));
});

test('home reached another way (a shared link): the next start does not go back to the lesson, what was done stays', () => {
  const { app } = fakeApp({ ...defaultState(), ui: { drillVisit: { ...params, partId: DRILL_PART, guesses: ['Watt'], done: true, pending: true, ts: Date.now() } } });
  fakeHistory();
  stayHome(app);
  assert.equal(resumeAtBoot(app, META), false);
  assert.equal(visitOf(app.state, LESSON_ID, Date.now()).done, true);
  const before = app.state;
  stayHome(app);
  assert.equal(app.state, before, 'nothing written when there is nothing to settle');
  assert.match(readFileSync(new URL('../src/app.js', import.meta.url), 'utf8'), /screen === 'home'\) stayHome\(this\)/, 'app.go calls it');
});

test('backToLesson without a usable record goes home', () => {
  const { app } = fakeApp();
  fakeHistory();
  assert.deepEqual(backToLesson(app, META), ['home', {}]);
});

// ---- the feedback screen of a lesson round ----
const { renderFeedback } = await import('../src/ui/feedback.js');
const feedback = (app) => {
  const root = document.createElement('div');
  const prompt = drillPrompt(DRILL, nl);
  const cleanup = renderFeedback(app, { prompt, transcript: 'een twee drie vier vijf zes zeven acht', durationS: 20, targetS: 60, mode: 'type', audio: null }, root);
  return { root, cleanup };
};
function roundApp() {
  const { app, calls } = fakeApp({ ...defaultState(), ui: { drillVisit: { subject: 'speak', moduleId: 'speak.sample', lessonId: LESSON_ID, partId: DRILL_PART, guesses: [], done: false, pending: true, ts: Date.now() } } });
  app.lessonRound = { subject: 'speak', lessonId: LESSON_ID, back: true };
  app.nextAfterRound = () => app.go('home', {});
  app.addToSession = () => {};
  globalThis.window.speechSynthesis = undefined;
  return { app, calls };
}

test('a lesson round counts as a normal round, once: history, XP, the lesson’s say-it mark and the part done', () => {
  const { app, calls } = roundApp();
  const { root, cleanup } = feedback(app);
  assert.equal(byText(root, t('nav_settings')), undefined, 'no way off to Settings from a lesson round');
  const next = byText(root, t('drillBack'));
  assert.ok(next, 'Next says where it goes');
  next.click();
  assert.equal(calls.at(-1)[0], 'home');
  cleanup(); // the screen change that follows saves nothing twice
  assert.equal(app.state.history.length, 1);
  assert.equal(app.state.history[0].drill, 'real');
  assert.equal(app.state.history[0].promptId, 'work:w01');
  assert.ok(app.state.xp > 0);
  assert.ok(app.state.courses.speak.lessons[LESSON_ID].sayIt);
  assert.equal(app.state.ui.drillVisit.done, true);
});

test('left with the back button on the feedback screen, the finished round is saved once', () => {
  const { app } = roundApp();
  const { cleanup } = feedback(app);
  assert.equal(app.state.history.length, 0);
  cleanup();
  assert.equal(app.state.history.length, 1);
  assert.equal(app.state.ui.drillVisit.done, true);
});

test('an ordinary round left the same way is saved by nothing but Next, as before', () => {
  const { app } = roundApp();
  app.lessonRound = null;
  const { root, cleanup } = feedback(app);
  assert.ok(byText(root, t('next')));
  cleanup();
  assert.equal(app.state.history.length, 0);
});

test('too short to score: the way on is back to the lesson, and the part is not done', () => {
  const { app } = roundApp();
  const root = document.createElement('div');
  renderFeedback(app, { prompt: drillPrompt(DRILL, nl), transcript: 'een', durationS: 3, targetS: 60, mode: 'type' }, root);
  assert.ok(byText(root, t('drillBack')));
  assert.equal(app.state.ui.drillVisit.done, false);
});
