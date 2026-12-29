// Step 12 of the cards plan turns the small screens into cards: the level opener, new week, listening back and the look
// back after a real moment. What they store must not move: these expectations are the core functions themselves
// (markLevelSeen, chooseFocus, reflect, and the listening exercise as its "Bewaar" wrote it), and they ran green on the
// screens as they were before the change. Only the drivers below know what the screens look like. The meant differences:
// the focus and the look back are stored at the tap, the listening exercise at the answer of its last card.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { loadModule, loadOpeners, placeOf } from '../src/content/courses/index.js';
import { flatLesson } from '../src/core/micro.js';
import { markLevelSeen, markOpened } from '../src/core/course.js';
import { chooseFocus } from '../src/core/weekly.js';
import { reflect } from '../src/core/realweek.js';
import { queueModifier, FIX_MODIFIER } from '../src/core/modifiers.js';
import { createRecordings, memoryAdapter } from '../src/core/recordings.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
document.visibilityState = 'visible';
const { renderLesson } = await import('../src/ui/lesson.js');
const { renderWeekly } = await import('../src/ui/weekly.js');
const { renderListenback } = await import('../src/ui/listenback.js');
const { renderRealweek } = await import('../src/ui/realweek.js');

const t = translator('nl');
const tick = () => new Promise((r) => setTimeout(r, 0));
const ticks = async (n = 6) => { for (let i = 0; i < n; i++) await tick(); };
const bare = (s) => JSON.parse(JSON.stringify(s, (k, v) => (k === 'ts' || k === 'opened' ? 0 : v)));
const stops = [];
afterEach(() => { while (stops.length) stops.pop()(); });

function world(state, extra = {}) {
  const writes = [];
  const calls = [];
  const app = {
    t, lang: 'nl', state, navSeq: 1, content: {},
    setState(s) { writes.push(s); this.state = s; },
    go: (s, p) => calls.push([s, p]), today: () => '2026-12-27', toast() {},
    openModule: (s, m) => loadModule(s, m, 'nl'), openModuleTerms: (s, m) => loadModule(s, m, 'nl'),
    ...extra,
  };
  return { app, writes, calls, root: document.createElement('div') };
}
const all = (el, sel) => [...el.querySelectorAll(sel)];
const button = (el, label) => all(el, 'button').find((b) => b.textContent.trim() === label);
const press = (el, label) => { const b = button(el, label); assert.ok(b, `no button ${label}`); b.click(); };
const close = (w) => w.root.querySelector('.icon-btn').click();
const key = (k) => document.dispatchEvent('keydown', { key: k });

// ---- the level opener (a lesson at level 2)
const LESSON = 'pm.intake.firsttalk';
const place = placeOf(LESSON);
const topicKey = `${place.moduleId}/${place.topicId}`;
async function openLesson(state = defaultState()) {
  await loadOpeners('pm');
  const w = world(state);
  stops.push(renderLesson(w.app, { subject: 'pm', moduleId: 'pm.intake', lessonId: LESSON }, w.root) || (() => {}));
  await ticks(12);
  return w;
}
// ---- the driver
const openerShown = (w) => !!w.root.querySelector('.opener-title');
const trailGo = async (w) => { w.root.querySelector('.trail-go').click(); await ticks(); };
async function toOpener(w) { await trailGo(w); assert.ok(openerShown(w)); } // card 0 of the deck, behind the trail
async function passOpener() { key('ArrowRight'); await ticks(); }
// ----
const levels = (w) => ((w.app.state.courses || {}).pm || {}).seenLevels || [];

test('the opener is seen once, when he goes past it, and stores nothing else', async () => {
  const w = await openLesson();
  await toOpener(w);
  assert.deepEqual(levels(w), [], 'not seen before he goes on');
  await passOpener();
  assert.deepEqual(bare(w.app.state), bare(markLevelSeen(markOpened(defaultState(), 'pm', LESSON, 1), 'pm', topicKey, place.level)));
  assert.equal(levels(w).length, 1);
  assert.equal(w.app.state.xp, 0);
});

test('leaving on the opener leaves it unseen', async () => {
  const w = await openLesson();
  await toOpener(w);
  close(w);
  assert.deepEqual(levels(w), []);
});

test('an opener already seen: the lesson starts on its trail, no write for it', async () => {
  const before = markLevelSeen(defaultState(), 'pm', topicKey, place.level);
  const w = await openLesson(before);
  assert.ok(!openerShown(w));
  await trailGo(w);
  assert.ok(!openerShown(w));
  assert.deepEqual(levels(w), before.courses.pm.seenLevels);
});

test('a lesson half done before the update opens on the same card, without the opener', async () => {
  const mod = await loadModule('pm', 'pm.intake', 'nl');
  const lesson = mod.lessons.find((l) => l.id === LESSON);
  const half = { ...defaultState(), courses: { ...defaultState().courses, pm: { ...defaultState().courses.pm, lessons: { [LESSON]: { opened: 1, parts: { [lesson.parts[0].id]: { ts: 100, ok: true } } } } } } };
  const w = await openLesson(half);
  assert.ok(!openerShown(w));
  const line = w.root.querySelector('.trail-now').textContent;
  await trailGo(w);
  const cards = all(w.root, '.reel-card');
  const cur = cards.findIndex((c) => c.getAttribute('aria-hidden') == null);
  assert.ok(line.includes(`kaart ${cur + 1} van`), `${line} and card ${cur + 1}`);
  assert.deepEqual(levels(w), []);
});

// ---- new week
function week(state) {
  const w = world(state);
  stops.push(renderWeekly(w.app, {}, w.root) || (() => {}));
  return w;
}
const withHistory = () => ({ ...defaultState(), history: [{ ts: Date.now() - 8 * 86400000, drill: 'debate', rating: 2, coach: null, metrics: { words: 50, fillerRate: 2 } }] });
const weekOption = (w, i) => all(w.root, '.week-option')[i];
// ---- the driver
const chooseOption = (w, i) => weekOption(w, i).click();
const keepAdaptive = (w) => press(w.root, t('weekKeepAdaptive'));
// ----

test('new week: the tap on a focus stores exactly chooseFocus, once', () => {
  const before = withHistory();
  const w = week(before);
  chooseOption(w, 1);
  const drill = w.app.state.weekly.focus;
  assert.deepEqual(w.app.state, chooseFocus(before, new Date(), drill));
  assert.equal(w.writes.length, 1);
});

test('new week: keep it adaptive stores the adaptive week', () => {
  const before = withHistory();
  const w = week(before);
  keepAdaptive(w);
  assert.deepEqual(w.app.state, chooseFocus(before, new Date(), null));
  assert.equal(w.writes.length, 1);
});

test('new week: the cross without a choice keeps what was there and goes home', () => {
  const before = withHistory();
  const w = week(before);
  close(w);
  assert.deepEqual(w.app.state, chooseFocus(before, new Date(), null));
  assert.deepEqual(w.calls.at(-1)[0], 'home');
});

// ---- listening back
const RID = 1000;
const recording = (score) => ({ id: RID, ts: RID, drill: 'minute', promptId: 'p1', body: '<b>Vertel</b> over je dag', lang: 'nl', durationS: 30, score, coachScore: null, transcript: 'eh ik eh werk aan lean', listen: null });
async function listen(score = 3, state = null) {
  const store = createRecordings(memoryAdapter());
  await store.save(recording(score), new Blob(['x'], { type: 'audio/webm' }));
  const base = state || { ...defaultState(), history: [{ ts: RID, drill: 'minute', rating: score, coach: null, metrics: {} }] };
  const w = world(base, { recordings: store });
  stops.push(renderListenback(w.app, { id: RID }, w.root) || (() => {}));
  await ticks();
  w.store = store;
  w.before = base;
  return w;
}
// What "Bewaar" wrote on the screen as it was: the recording gets the whole exercise, the history only the two ratings.
function saved(before, { from, after, fix }) {
  let next = { ...before, history: before.history.map((e) => (e.ts === RID ? { ...e, listen: { before: from, after } } : e)) };
  if (fix) next = queueModifier(next, FIX_MODIFIER[fix]);
  return next;
}
const meta = async (w) => { const m = await w.store.get(RID); return m.listen && { ...m.listen, ts: 0 }; };
// ---- the driver
const play = (w) => w.root.querySelector('audio').dispatch('play');
const card4 = (w) => w.root.querySelector('.lb-fix');
const rateBefore = (w, n) => all(w.root, '.lb-before-rate .rate-btn')[n - 1].click();
const check = (w, c) => w.root.querySelector(`[data-check="${c}"]`).click();
const rateAfter = (w, n) => all(w.root, '.lb-after-rate .rate-btn')[n - 1].click();
async function point(w, c) { press(card4(w), t(`lbCheck_${c}`)); await ticks(); }
// ----

test('listening back: nothing before the last card; then the same as "Bewaar" stored, once', async () => {
  const w = await listen(3);
  play(w);
  check(w, 'opening'); check(w, 'pace'); check(w, 'voice'); check(w, 'voice');
  rateAfter(w, 2);
  await ticks();
  assert.equal(w.writes.length, 0);
  assert.equal(await meta(w), null);
  await point(w, 'ending');
  assert.equal(w.writes.length, 1);
  assert.deepEqual(w.app.state, saved(w.before, { from: 3, after: 2, fix: 'ending' }));
  assert.deepEqual(await meta(w), { before: 3, after: 2, checks: { opening: true, pace: true, voice: false }, fix: 'ending', ts: 0 });
});

test('listening back without a rating after the round: he gives it from memory first', async () => {
  const w = await listen(null);
  rateBefore(w, 4);
  play(w);
  rateAfter(w, 4);
  await point(w, 'opening');
  assert.deepEqual(w.app.state, saved(w.before, { from: 4, after: 4, fix: 'opening' }));
});

test('listening back left halfway stores nothing', async () => {
  const w = await listen(3);
  play(w);
  check(w, 'opening');
  rateAfter(w, 5);
  close(w);
  await ticks();
  assert.equal(w.writes.length, 0);
  assert.equal(await meta(w), null);
});

// ---- the look back after a real moment
const EVENT = { id: 'e1', type: 'client', date: '2026-12-20', text: 'Overleg <img src=x> met de klant', reflection: null };
const withEvent = () => ({ ...defaultState(), events: [{ ...EVENT }] });
function moment(state = withEvent()) {
  const w = world(state);
  w.stop = renderRealweek(w.app, {}, w.root) || (() => {});
  stops.push(() => {});
  w.before = state;
  return w;
}
const stored = (w, v) => reflect(w.before.events, 'e1', v);
const noTs = (events) => JSON.parse(JSON.stringify(events, (k, v) => (k === 'ts' ? undefined : v))); // when it was said: only for the sync
// ---- the driver
const card = (w) => w.root.querySelector('.rw-reflect');
const how = (w, n) => all(card(w), '.rate-btn')[n - 1].click();
const skill = (w, s) => press(card(w), t(`skill_${s}`));
const line = (w, text) => { const i = card(w).querySelector('.text-input'); i.value = text; };
const done = (w) => card(w).querySelector('.text-input').dispatch('change'); // leaving the field
// ----

test('the look back: the same reflection as "Opslaan" wrote, with skills and a line', () => {
  const w = moment();
  how(w, 4); skill(w, 'frame'); skill(w, 'pause'); skill(w, 'other'); skill(w, 'other');
  line(w, '  begin   met de vraag ');
  done(w);
  assert.deepEqual(noTs(w.app.state.events), stored(w, { rating: 4, next: 'begin met de vraag', skills: ['frame', 'pause'] }));
  assert.deepEqual({ ...w.app.state, events: [] }, { ...w.before, events: [] }, 'nothing else moved');
});

test('the look back left before any tap stores nothing', () => {
  const w = moment();
  w.stop();
  assert.equal(w.writes.length, 0);
});

// ---- what is new: stored at the tap, a mis-tap put right, nothing lost on the way
const changeMind = (el) => el.querySelector('.turn-change').click();

test('new week: the choice is on the card, a swipe or "Terug" goes home, the cross does not put the old focus back', () => {
  const before = withHistory();
  const w = week(before);
  chooseOption(w, 1);
  const chosen = w.app.state.weekly.focus;
  assert.ok(w.root.textContent.includes(t('weekChosenCard', t(`drill_${chosen}`))));
  assert.equal(w.calls.length, 0, 'the card stays');
  close(w);
  assert.equal(w.app.state.weekly.focus, chosen);
  assert.equal(w.writes.length, 1);
  assert.equal(w.calls.at(-1)[0], 'home');
});

test('new week: somebody who never swiped sees the hint on the first card, on a phone', () => {
  const still = window.matchMedia;
  window.matchMedia = (q) => ({ matches: /reduce|coarse/.test(q) });
  try {
    const w = week(withHistory());
    assert.equal(w.root.querySelector('.swipe-tip').hidden, false);
  } finally { window.matchMedia = still; }
});

test('new week: "Toch anders" turns back and the next tap replaces the choice', () => {
  const before = withHistory();
  const w = week(before);
  chooseOption(w, 1);
  changeMind(w.root);
  keepAdaptive(w);
  assert.deepEqual(w.app.state, chooseFocus(before, new Date(), null));
});

test('listening back: a correction stores again, and "nothing" gives back what was waiting', async () => {
  const state = queueModifier({ ...defaultState(), history: [{ ts: RID, drill: 'minute', rating: 3, coach: null, metrics: {} }] }, 'standing');
  const w = await listen(3, state);
  play(w);
  rateAfter(w, 2);
  await point(w, 'ending');
  changeMind(w.root.querySelector('.lb-fix'));
  for (const c of ['opening', 'fillers', 'pace', 'ending', 'voice']) check(w, c);
  w.root.querySelector('[data-fix="none"]').click();
  await ticks();
  assert.deepEqual(w.app.state, saved(w.before, { from: 3, after: 2, fix: null }));
  assert.equal((await meta(w)).fix, null);
  changeMind(w.root.querySelector('.lb-after'));
  rateAfter(w, 4);
  await ticks();
  assert.equal(w.app.state.history[0].listen.after, 4);
  assert.equal((await meta(w)).after, 4);
});

test('listening back: without a play or a rating the cards stay locked', async () => {
  const w = await listen(3);
  key('ArrowRight');
  const cur = () => all(w.root, '.reel-card').findIndex((c) => c.getAttribute('aria-hidden') == null);
  assert.equal(cur(), 0, 'not listened yet');
  play(w);
  key('ArrowRight'); key('ArrowRight');
  assert.equal(cur(), 2);
  key('ArrowRight');
  assert.equal(cur(), 2, 'no rating yet');
  assert.equal(w.writes.length, 0);
});

test('the look back is stored at the tap, and "Toch anders" puts a mis-tap right', () => {
  const w = moment();
  how(w, 1);
  assert.deepEqual(noTs(w.app.state.events), stored(w, { rating: 1, next: '', skills: [] }));
  changeMind(card(w));
  how(w, 4);
  assert.deepEqual(noTs(w.app.state.events), stored(w, { rating: 4, next: '', skills: [] }));
});

test('the look back: a line he typed is kept when he leaves or the app goes to the background', () => {
  const w = moment();
  how(w, 3);
  line(w, 'eerst vragen');
  document.visibilityState = 'hidden';
  document.dispatchEvent('visibilitychange');
  document.visibilityState = 'visible';
  assert.equal(w.app.state.events[0].reflection.next, 'eerst vragen');
  line(w, 'eerst luisteren');
  w.stop();
  assert.equal(w.app.state.events[0].reflection.next, 'eerst luisteren');
  const n = w.writes.length;
  w.stop();
  assert.equal(w.writes.length, n, 'nothing new: no write');
});

test('adding or removing a moment afterwards keeps the look back just stored', () => {
  const later = { id: 'e2', type: 'client', date: '2027-01-10', text: 'Volgende', reflection: null };
  const w = moment({ ...defaultState(), events: [{ ...EVENT }, later] });
  how(w, 5);
  all(w.root, '.rw-actions .icon-btn')[0].click(); // delete the coming one
  assert.equal(w.app.state.events.length, 1);
  assert.equal(w.app.state.events[0].reflection.rating, 5);
  const w2 = moment();
  how(w2, 2);
  const inputs = all(w2.root, 'input');
  w2.root.querySelector('select').value = 'client';
  inputs.find((i) => i.getAttribute('type') === 'date').value = '2027-02-01';
  inputs.find((i) => i.getAttribute('maxlength') === '120').value = 'Nieuw moment';
  press(w2.root, t('rwAdd'));
  assert.equal(w2.app.state.events.length, 2);
  assert.equal(w2.app.state.events.find((e) => e.id === 'e1').reflection.rating, 2);
});

test('stored text stays text: an event with a tag in it is shown as typed', () => {
  const w = moment();
  how(w, 3);
  assert.ok(card(w).textContent.includes(EVENT.text));
  assert.equal(card(w).querySelector('img'), null);
});

test('the look back: what another device stored for this moment in the meantime is taken along, not wiped by a tap', () => {
  const w = moment();
  w.app.state = { ...w.app.state, events: reflect(w.app.state.events, 'e1', { rating: 2, next: 'eerst vragen', skills: ['pause'] }) }; // a sync
  how(w, 4);
  assert.deepEqual(noTs(w.app.state.events), stored(w, { rating: 4, next: 'eerst vragen', skills: ['pause'] }));
  assert.equal(card(w).querySelector('.text-input').value, 'eerst vragen');
});

test('listening back: a recording that cannot be played says so and locks nobody in', async () => {
  const w = await listen(3);
  const cur = () => all(w.root, '.reel-card').findIndex((c) => c.getAttribute('aria-hidden') == null);
  w.root.querySelector('audio').dispatch('error');
  assert.ok(w.root.querySelector('.lb-prompt').textContent.includes(t('lbNoAudio')));
  key('ArrowRight');
  assert.equal(cur(), 1);
});

test('listening back: the recording stops on the cards that have no button to stop it, and one plays at a time', async () => {
  const w = await listen(3);
  await w.store.save({ ...recording(2), id: 2000, ts: 2000 }, new Blob(['y'], { type: 'audio/webm' }));
  w.root.replaceChildren();
  stops.push(renderListenback(w.app, { id: RID }, w.root));
  await ticks();
  const audio = w.root.querySelector('.lb-prompt audio');
  const make = document.createElement;
  document.createElement = (tag) => { const el = make.call(document, tag); if (tag === 'audio') fake(el); return el; };
  stops.push(() => { document.createElement = make; });
  const fake = (a) => { a.paused = true; a.play = () => { a.paused = false; a.dispatch('play'); return Promise.resolve(); }; a.pause = () => { a.paused = true; a.dispatch('pause'); }; };
  fake(audio);
  audio.play();
  key('ArrowRight');
  assert.equal(audio.paused, false, 'he ticks the checks while he listens');
  key('ArrowRight');
  assert.equal(audio.paused, true, 'no button for it on card 3');
  rateAfter(w, 3);
  await point(w, 'pace');
  audio.play();
  w.root.querySelector('.lb-col-play').click();
  await ticks();
  const other = w.root.querySelector('.lb-compare audio');
  assert.equal(other.paused, false);
  assert.equal(audio.paused, true, 'one at a time');
  key('ArrowRight');
  key('ArrowLeft');
  assert.equal(other.paused, true, 'left behind');
});

test('listening back: another number from memory also changes the difference on the third card', async () => {
  const w = await listen(null);
  rateBefore(w, 4);
  play(w);
  rateAfter(w, 2);
  changeMind(w.root.querySelector('.lb-prompt'));
  rateBefore(w, 1);
  assert.ok(w.root.querySelector('.lb-after').textContent.includes(t('lbGap_harsh', 1, 2, 1)), w.root.querySelector('.lb-after').textContent);
});

test('two quick taps while a card turns: the first one counts, on the card and in what is stored', async () => {
  const still = window.matchMedia;
  window.matchMedia = () => ({ matches: false }); // with motion the turn takes time
  try {
    const w = week(withHistory());
    chooseOption(w, 1);
    const first = w.app.state.weekly.focus;
    chooseOption(w, 0);
    assert.equal(w.app.state.weekly.focus, first);
    assert.equal(w.writes.length, 1);
    const m = moment();
    how(m, 4); how(m, 1);
    assert.equal(m.app.state.events[0].reflection.rating, 4);
    assert.equal(m.writes.length, 1);
    const l = await listen(3);
    play(l);
    rateAfter(l, 2);
    const p4 = () => card4(l).querySelector('[data-fix="ending"]');
    p4().click();
    card4(l).querySelector('[data-fix="pace"]').click();
    await ticks();
    assert.equal((await meta(l)).fix, 'ending');
    assert.equal(l.writes.length, 1);
  } finally { window.matchMedia = still; }
});

test('a swipe past the last card goes on only when there is an answer, and that is stored by then', async (ctx) => {
  ctx.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const w = week(withHistory());
  key('ArrowRight');
  ctx.mock.timers.tick(2000);
  key('ArrowRight');
  assert.equal(w.calls.length, 0, 'no choice yet: he stays');
  assert.equal(w.writes.length, 0);
  chooseOption(w, 1);
  ctx.mock.timers.tick(2000);
  key('ArrowRight');
  assert.equal(w.calls.at(-1)[0], 'home');
  assert.equal(w.writes.length, 1);
  const l = await listen(3);
  play(l);
  key('ArrowRight'); key('ArrowRight');
  rateAfter(l, 3);
  key('ArrowRight');
  ctx.mock.timers.tick(2000);
  key('ArrowRight');
  assert.equal(l.calls.length, 0, 'no point yet: he stays');
  await point(l, 'pace');
  ctx.mock.timers.tick(2000);
  key('ArrowRight');
  assert.equal(l.calls.at(-1)[0], 'listenback');
  assert.equal((await meta(l)).fix, 'pace');
});

test('listening back: only this round gets the ratings, and a tick after saving is stored too', async () => {
  const other = { ts: 500, drill: 'minute', rating: 5, coach: null, metrics: {} };
  const w = await listen(3, { ...defaultState(), history: [{ ts: RID, drill: 'minute', rating: 3, coach: null, metrics: {} }, other] });
  play(w);
  rateAfter(w, 2);
  await point(w, 'ending');
  assert.deepEqual(w.app.state.history[1], other);
  check(w, 'voice');
  await ticks();
  assert.deepEqual((await meta(w)).checks, { voice: true });
});

test('the list of recordings: one that is still being fetched does not start after he has left', async () => {
  const w = await listen(3);
  w.root.replaceChildren();
  const stop = renderListenback(w.app, {}, w.root);
  await ticks();
  w.root.querySelector('.lb-play').click();
  stop();
  await ticks();
  assert.equal(w.root.querySelector('audio'), null);
});

// ---- the opener on the deck: no card of the lesson
test('a stop further on, in a lesson he knew from the level check: the opener is not marked seen unseen', async () => {
  const known = { ...defaultState(), courses: { ...defaultState().courses, pm: { ...defaultState().courses.pm, lessons: { [LESSON]: { known: 100 } } } } };
  const w = await openLesson(known);
  all(w.root, 'button.trail-stop')[1].click();
  await ticks();
  assert.ok(!openerShown(w));
  assert.deepEqual(levels(w), []);
});

test('the opener is card 0 of the deck and counts for nothing: the next card is the first of the lesson', async () => {
  const w = await openLesson();
  await trailGo(w);
  const cards = () => all(w.root, '.reel-card');
  assert.ok(cards()[0].classList.contains('opener-card'));
  assert.equal(all(cards()[0], '.btn-primary').length, 0, 'no filled button');
  const xp = w.app.state.xp;
  key('ArrowRight');
  assert.ok(cards()[1].classList.contains('pre-card'));
  assert.equal(w.app.state.xp, xp);
  close(w); // back to the trail
  await trailGo(w);
  assert.ok(!openerShown(w), 'no second time');
  assert.equal(levels(w).length, 1);
});

test('a lesson without micro lessons: the opener is card 0 of its deck, and a swipe begins', async () => {
  // No lesson in the app has both an opener and one piece any more (pm.perform lost its topics): a real lesson, made one piece.
  const mod = await loadModule('eng', 'eng.flow', 'nl');
  const real = mod.lessons.find((l) => placeOf(l.id) && placeOf(l.id).level === 2);
  const { parts, ...lesson } = flatLesson(real);
  const whole = async () => ({ ...mod, lessons: mod.lessons.map((l) => (l.id === lesson.id ? lesson : l)) });
  const p = placeOf(lesson.id);
  await loadOpeners('eng');
  let listeners = 0;
  const [add, remove] = [window.addEventListener, window.removeEventListener];
  window.addEventListener = (type) => { if (type === 'resize') listeners += 1; };
  window.removeEventListener = (type) => { if (type === 'resize') listeners -= 1; };
  stops.push(() => { window.addEventListener = add; window.removeEventListener = remove; });
  const w = world(defaultState(), { openModule: whole, openModuleTerms: whole });
  stops.push(renderLesson(w.app, { subject: 'eng', moduleId: 'eng.flow', lessonId: lesson.id }, w.root));
  await ticks(12);
  assert.ok(openerShown(w));
  assert.equal(listeners, 1);
  assert.equal(all(w.root, '.btn-primary').length, 0);
  key('ArrowRight');
  assert.equal(listeners, 1, 'the same deck goes on');
  assert.ok(!w.root.querySelector('.deck-top .opener-title'));
  assert.equal((w.app.state.courses.eng.seenLevels || []).includes(`${p.moduleId}/${p.topicId}#${p.level}`), true);
});
