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
async function passOpener(w) { press(w.root, t('openerBegin')); await ticks(); await trailGo(w); }
async function toOpener(w) { assert.ok(openerShown(w)); }
// ----
const levels = (w) => ((w.app.state.courses || {}).pm || {}).seenLevels || [];

test('the opener is seen once, when he goes past it, and stores nothing else', async () => {
  const w = await openLesson();
  await toOpener(w);
  assert.deepEqual(levels(w), [], 'not seen before he goes on');
  await passOpener(w);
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
const rateBefore = (w, n) => all(w.root, '.lb-before-rate .rate-btn')[n - 1].click();
const check = (w, c) => { const box = all(w.root, '.lb-check input')[['opening', 'fillers', 'pace', 'ending', 'voice'].indexOf(c)]; box.checked = !box.checked; box.dispatch('change'); };
const rateAfter = (w, n) => all(w.root, '.lb-after-rate .rate-btn')[n - 1].click();
async function point(w, c) { press(all(w.root, '.lb-fix-options')[0], t(`lbCheck_${c}`)); press(w.root, t('lbSave')); await ticks(); }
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
// ---- the driver
const card = (w) => w.root.querySelector('.rw-reflect');
const how = (w, n) => all(card(w), '.rate-btn')[n - 1].click();
const skill = (w, s) => press(card(w), t(`skill_${s}`));
const line = (w, text) => { const i = card(w).querySelector('.text-input'); i.value = text; };
const done = (w) => press(card(w), t('rwSave'));
// ----

test('the look back: the same reflection as "Opslaan" wrote, with skills and a line', () => {
  const w = moment();
  how(w, 4); skill(w, 'frame'); skill(w, 'pause'); skill(w, 'other'); skill(w, 'other');
  line(w, '  begin   met de vraag ');
  done(w);
  assert.deepEqual(w.app.state.events, stored(w, { rating: 4, next: 'begin met de vraag', skills: ['frame', 'pause'] }));
  assert.deepEqual({ ...w.app.state, events: [] }, { ...w.before, events: [] }, 'nothing else moved');
});

test('the look back left before any tap stores nothing', () => {
  const w = moment();
  w.stop();
  assert.equal(w.writes.length, 0);
});
