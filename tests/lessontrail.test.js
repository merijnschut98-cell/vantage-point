// The lesson trail (plan 2026-12-21, Task 5): a path of stops shown before a split lesson's first card.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, SAMPLE_META, sampleModule } from './fixtures/micro-sample.js';

installFakeDom();
const { trailModel, lessonTrail } = await import('../src/ui/lessontrail.js');
const { reelCards, firstCardOf } = await import('../src/core/reel.js');

const t = translator('nl');
const lesson = normaliseModule(sampleModule('nl')).lessons[0];
const stateWith = (parts, extra = {}) => ({ ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { [LESSON_ID]: { opened: 1, parts, ...extra } } } } });
const done = (...ids) => Object.fromEntries(ids.map((id, i) => [id, { ts: 100 + i, ok: true }]));
const noTest = { ...SAMPLE_META, id: 'eng.nobank' };
const withTest = { ...SAMPLE_META, id: 'eng.gridbasics' };
const app = (state, guideOn = true) => ({ t, lang: 'nl', state: { ...state, settings: { ...state.settings, guide: guideOn } } });

test('trailModel: parts 1 and 2 done gives done, done, now, todo and the test stop, nowIndex 2', () => {
  const st = stateWith(done('push', 'kwh'));
  const m = trailModel(st, withTest, lesson);
  assert.deepEqual(m.stops.map((s) => s.state), ['done', 'done', 'now', 'todo', 'test']);
  assert.equal(m.nowIndex, 2);
  const cards = reelCards(lesson);
  assert.equal(m.stops[2].card, firstCardOf(cards, 2));
  assert.equal(m.start, firstCardOf(cards, 2));
  assert.equal(m.stops[0].title, lesson.parts[0].title);
  assert.equal(m.stops[0].xp, undefined, 'stops carry no xp');
  assert.equal(m.stops[2].cards, cards.filter((c) => c.kind !== 'again').length);
  assert.equal(m.stops[2].cards, cards.length - 1, 'the again card is not counted in "kaart k van n"');
});

test('trailModel: no test stop for a module without a bank; a fresh lesson starts at card 0; a passed one is all done', () => {
  const fresh = trailModel(defaultState(), noTest, lesson);
  assert.deepEqual(fresh.stops.map((s) => s.state), ['now', 'todo', 'todo', 'todo']);
  assert.equal(fresh.nowIndex, 0);
  assert.equal(fresh.start, 0);
  const all = trailModel(stateWith({}, { passed: true }), noTest, lesson);
  assert.deepEqual(all.stops.map((s) => s.state), ['done', 'done', 'done', 'done']);
  assert.equal(all.nowIndex, -1);
  assert.equal(all.start, 0, 'a retake starts at the top');
});

test('lessonTrail: five stops, a draw path over the done stretch only, pulse2 on now, Ken next to it, the resume button', () => {
  const st = stateWith(done('push', 'kwh'));
  const model = trailModel(st, withTest, lesson);
  let started = null;
  const el = lessonTrail(app(st), { lesson, model, onStart: (i) => { started = i; }, onBack: () => {} });
  assert.equal(el.querySelectorAll('.trail-stop').length, 5);
  const path = el.querySelectorAll('.trail-path.draw');
  assert.equal(path.length, 1);
  assert.match(path[0].getAttribute('d'), /^M/);
  assert.equal(el.querySelectorAll('.pulse2').length, 1);
  assert.ok(el.querySelector('.trail-stop.now .pulse2') || el.querySelector('.trail-now .pulse2'));
  const ken = el.querySelectorAll('img.guide');
  assert.equal(ken.length, 1);
  assert.equal(ken[0].getAttribute('src'), 'brand/ken/walk.webp');
  assert.ok(ken[0].classList.contains('ken-walk-in'));
  assert.ok(!ken[0].classList.contains('flip'));
  assert.match(el.textContent, /Hier was je/);
  const go = el.querySelector('.trail-go');
  assert.equal(go.textContent, t('trailGo', 3));
  go.click();
  assert.equal(started, firstCardOf(reelCards(lesson), 2));
});

test('lessonTrail: tapping a done stop opens its first card; todo and test stops are not buttons', () => {
  const st = stateWith(done('push', 'kwh'));
  const model = trailModel(st, withTest, lesson);
  let started = null;
  const el = lessonTrail(app(st), { lesson, model, onStart: (i) => { started = i; }, onBack: () => {} });
  const stops = el.querySelectorAll('.trail-stop');
  assert.equal(stops[0].tagName, 'BUTTON');
  stops[1].click();
  assert.equal(started, firstCardOf(reelCards(lesson), 1));
  assert.notEqual(stops[3].tagName, 'BUTTON');
  assert.notEqual(stops[4].tagName, 'BUTTON');
});

test('lessonTrail: fresh shows Begin; a finished lesson shows every stop done and Begin again; Ken off leaves nothing', () => {
  const fresh = lessonTrail(app(defaultState()), { lesson, model: trailModel(defaultState(), noTest, lesson), onStart() {}, onBack() {} });
  assert.equal(fresh.querySelector('.trail-go').textContent, t('trailStart'));
  assert.doesNotMatch(fresh.textContent, /Hier was je/);
  const st = stateWith({}, { passed: true });
  let started = null;
  const fin = lessonTrail(app(st), { lesson, model: trailModel(st, noTest, lesson), onStart: (i) => { started = i; }, onBack() {} });
  assert.equal(fin.querySelectorAll('.trail-stop.done').length, 4);
  assert.equal(fin.querySelectorAll('.pulse2').length, 0);
  assert.equal(fin.querySelector('.trail-go').textContent, t('trailStart'));
  fin.querySelector('.trail-go').click();
  assert.equal(started, 0);
  const off = lessonTrail(app(stateWith(done('push')), false), { lesson, model: trailModel(stateWith(done('push')), noTest, lesson), onStart() {}, onBack() {} });
  assert.equal(off.querySelectorAll('img').length, 0);
});

test('trailModel: a malformed part record is not done and now points at it; the path ends at the last part when finished', () => {
  const st = stateWith({ push: { ts: 'x', ok: true }, kwh: { ts: 5, ok: true } });
  const m = trailModel(st, noTest, lesson);
  assert.deepEqual(m.stops.map((s) => s.state), ['now', 'done', 'todo', 'todo']);
  assert.equal(m.nowIndex, 0);
  const fin = stateWith({}, { passed: true });
  const el = lessonTrail(app(fin), { lesson, model: trailModel(fin, withTest, lesson), onStart() {} });
  assert.equal(el.querySelector('.trail-back'), null, 'one back control only');
  assert.match(el.querySelector('.trail-path').getAttribute('d'), /^M/);
  assert.match(el.querySelectorAll('.trail-stop.done')[0].getAttribute('aria-label'), /klaar/);
});

test('copy exists in nl and en', () => {
  for (const tr of [translator('nl'), translator('en')]) {
    assert.match(tr('trailHere', 3, 12), /3/);
    assert.match(tr('trailGo', 3), /3/);
    assert.match(tr('trailDone'), /^(Klaar|Done)$/);
    assert.ok(tr('trailStart'));
  }
});

test('trailModel: a passed lesson with cards pending gets a Herhaling stop that is now, before the test stop; none pending, no stop', () => {
  const st = stateWith(done('push', 'kwh', 'phases', 'peak'), { passed: 1 });
  const m = trailModel(st, withTest, lesson, { pending: 2 });
  const i = m.stops.findIndex((s) => s.again);
  assert.ok(i >= 0);
  assert.equal(m.stops[i].state, 'now'); assert.equal(m.stops[i].n, 2);
  assert.equal(m.stops[i + 1].state, 'test');
  assert.equal(m.stops[i].card, reelCards(lesson).findIndex((c) => c.kind === 'again'));
  assert.equal(m.start, m.stops[i].card); assert.equal(m.nowIndex, -1);
  assert.equal(m.stops[i].cards, reelCards(lesson).length - 1, 'the again card is not counted');
  assert.ok(!trailModel(st, withTest, lesson, { pending: 0 }).stops.some((s) => s.again));
  assert.ok(!trailModel(stateWith(done('push', 'kwh')), withTest, lesson, { pending: 2 }).stops.some((s) => s.again), 'not before the lesson is passed');
});

test('lessonTrail: the Herhaling stop has its title, "2 kaarten", Ken, and both buttons continue the repeat at the again card', () => {
  const st = stateWith(done('push', 'kwh', 'phases', 'peak'), { passed: 1 });
  const model = trailModel(st, withTest, lesson, { pending: 2 });
  const got = [];
  const el = lessonTrail(app(st), { lesson, model, onStart: (i) => got.push(i) });
  const text = el.textContent;
  assert.match(text, /Herhaling/); assert.match(text, /2 kaarten/);
  assert.equal(el.querySelector('.trail-go').textContent, 'Verder met de herhaling');
  assert.equal(el.querySelectorAll('img.guide').length, 1);
  assert.equal(el.querySelectorAll('.trail-stop.now').length, 1);
  el.querySelector('.trail-go').click();
  el.querySelector('.trail-stop.now').click();
  const again = reelCards(lesson).findIndex((c) => c.kind === 'again');
  assert.deepEqual(got, [again, again]);
});

test('done stops read Klaar without a number', () => {
  const st = stateWith(done('push', 'kwh'));
  const el = lessonTrail(app(st), { lesson, model: trailModel(st, withTest, lesson), onStart() {} });
  const rows = [...el.querySelectorAll('.trail-row')];
  const subs = rows.map((r) => r.querySelector('.trail-sub')).filter(Boolean).map((n) => n.textContent.trim());
  assert.ok(subs.includes('Klaar'));
  assert.ok(!subs.some((s) => /\d.*XP|XP/.test(s)));
});

// Final review I5: the resume line "Hier was je · kaart k van n" wraps; it is never clipped with an ellipsis.
test('the trail sub line wraps instead of clipping', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const rules = [...css.matchAll(/([^{}]*\.trail-sub(?![\w-])[^{}]*)\{([^}]*)\}/g)].map((m) => m[2]);
  assert.ok(rules.length >= 1, 'a .trail-sub rule');
  for (const body of rules) {
    assert.doesNotMatch(body, /white-space:\s*nowrap/, 'no nowrap');
    assert.doesNotMatch(body, /text-overflow:\s*ellipsis/, 'no ellipsis');
  }
});

test('a lesson finished with “I know this already” shows every stop as done, like any other lesson', () => {
  const known = stateWith({}, { known: 1000 });
  const m = trailModel(known, noTest, lesson);
  assert.deepEqual(m.stops.map((s) => s.state), ['done', 'done', 'done', 'done']);
  assert.deepEqual(m, trailModel(stateWith({}, { passed: 1000 }), noTest, lesson), 'no other look');
  assert.equal(m.nowIndex, -1);
  assert.equal(m.start, 0);
  const el = lessonTrail(app(known), { lesson, model: m, onStart: () => {} });
  const subs = [...el.querySelectorAll('.trail-sub')].map((n) => n.textContent);
  assert.deepEqual(subs, Array(4).fill(t('trailDone')));
  // undone again: to do; doing it himself after all: on from the part he had reached
  assert.equal(trailModel(stateWith({}, { known: 1000, unknown: 2000 }), noTest, lesson).nowIndex, 0);
  const busy = trailModel(stateWith({ [lesson.parts[0].id]: { ts: 1500, ok: true } }, { known: 1000 }), noTest, lesson);
  assert.equal(busy.start, busy.stops[1].card);
  assert.equal(busy.goOn, 1);
});
