// The module page (24 Dec, design D): the model of a module's topics and the chapters drawn from it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator, STRINGS } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES, loadModule } from '../src/content/courses/index.js';

installFakeDom();
const { pathModel, chapters } = await import('../src/ui/pathmap.js');
const META = MODULES.find((m) => m.id === 'eng.flow');
const MOD = { nl: await loadModule('eng', 'eng.flow', 'nl'), en: await loadModule('eng', 'eng.flow', 'en') };
const titleOf = (id, lang = 'nl') => MOD[lang].lessons.find((l) => l.id === id).title;
const levels = (n) => META.topics.map((x) => x.levels[n]);
const withLessons = (lessons, reviews = {}) => ({ ...defaultState(), courseReviews: reviews, courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons } } });
const withPassed = (ids, reviews) => withLessons(Object.fromEntries(ids.map((id, i) => [id, { passed: 10 + i }])), reviews);
const fakeApp = (state = defaultState(), over = {}) => {
  const calls = [];
  return { calls, app: { t: translator(over.lang || 'nl'), lang: 'nl', state, go: (s, p) => calls.push([s, p]), openModule: () => Promise.resolve(MOD[over.lang || 'nl']), ...over } };
};
const tick = () => new Promise((r) => setTimeout(r, 0));
const draw = async (state, over) => { const a = fakeApp(state, over); const el = chapters(a.app, META); await tick(); return { ...a, el }; };
const kinds = (el) => [...el.querySelectorAll('.ls-row')].map((r) => /ls-(done|next|open|later)/.exec(r.className)[1]);
const openAt = (el) => [...el.querySelectorAll('.chapter')].map((c, i) => (c.classList.contains('is-open') ? i : -1)).filter((i) => i >= 0);

test('pathModel: all four lessons of a topic, one next in the module, and which of them open', () => {
  // every recall question of the lesson in a high box, however many the index lists
  const owned = Object.fromEntries(Array.from({ length: META.questions['eng.flow.takt'] }, (_, i) => [`nl|eng.flow.takt#r${i}`, { box: 4, due: '2027-01-01' }]));
  const m = pathModel(withPassed(['eng.flow.takt', 'eng.flow.balance'], owned), META, 'nl');
  const takt = m.topics[0];
  assert.deepEqual(takt.lessons.map((s) => s.state), ['owned', 'passed', 'todo', 'todo']);
  assert.deepEqual(takt.lessons.map((s) => s.open), [true, true, true, false]);
  assert.equal(takt.done, false);
  assert.equal(m.topics.flatMap((x) => x.lessons).filter((s) => s.next).length, 1);
  assert.equal(m.topics[1].lessons[0].next, true, 'Basis of the next topic comes before Gevorderd of this one');
});

test('a new learner: four chapters, the first open, its first lesson next, the rest later; the others are inert', async () => {
  const { el, app } = await draw(defaultState());
  assert.equal(el.querySelectorAll('.chapter').length, 4);
  assert.deepEqual([...el.querySelectorAll('.ch-n')].map((x) => x.textContent), ['1', '2', '3', '4']);
  assert.deepEqual(openAt(el), [0]);
  assert.deepEqual(kinds(el).slice(0, 8), ['next', 'later', 'later', 'later', 'open', 'later', 'later', 'later']);
  assert.deepEqual([...el.querySelectorAll('.ch-panel')].map((p) => p.hasAttribute('inert')), [false, true, true, true]);
  assert.deepEqual([...el.querySelectorAll('.ls-title')].map((x) => x.textContent), META.topics.flatMap((x) => x.levels).map((id) => titleOf(id)));
  assert.match(el.querySelector('.ls-next .ls-sub').textContent, /^Basis · volgende$/);
  assert.equal(el.querySelector('.ch-head').textContent, `1${META.topics[0].title.nl}${app.t('chapterDone', 0, 4)}`);
  assert.equal(el.querySelector('.btn-primary'), null, 'nothing filled');
});

test('one chapter open at a time; a second tap on it shuts it', async () => {
  const { el } = await draw(defaultState());
  const heads = [...el.querySelectorAll('.ch-head')];
  heads[2].click();
  assert.deepEqual(openAt(el), [2]);
  assert.deepEqual(heads.map((b) => b.getAttribute('aria-expanded')), ['false', 'false', 'true', 'false']);
  heads[2].click();
  assert.deepEqual(openAt(el), []);
});

test('a tap opens a lesson, with the way back to the module; on a later one it says which comes first', async () => {
  const { el, calls } = await draw(withPassed(levels(0)));
  const rows = [...el.querySelectorAll('.ls-row')];
  rows[0].click();
  rows[1].click();
  assert.deepEqual(calls, ['eng.flow.takt', 'eng.flow.balance'].map((lessonId) => ['lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId, from: 'module' }]));
  const sub = (i) => rows[i].querySelector('.ls-sub').textContent;
  rows[3].click();
  assert.equal(sub(3), `Eerst komt: ${titleOf('eng.flow.balance')}`);
  assert.equal(el.querySelector('[role="status"]').textContent, sub(3), 'read out: a change inside a button is not');
  assert.match(rows[3].textContent, /gaat later open/);
  assert.doesNotMatch(rows[1].textContent, /gaat later open/);
  rows[2].click();
  assert.equal(sub(3), 'Expert', 'one such line at a time');
  assert.match(sub(2), /^Eerst komt: /);
  assert.equal(calls.length, 2, 'it does not open');
});

test('one lesson he did and three by the check look the same: a level finished by the check is finished', async () => {
  const shape = (el) => [...el.querySelectorAll('.ls-row')].map((r) => [r.className, r.textContent]);
  const own = await draw(withPassed(levels(0)));
  const check = await draw(withLessons(Object.fromEntries(levels(0).map((id, i) => [id, i ? { known: 5 } : { passed: 5 }]))));
  assert.deepEqual(shape(check.el), shape(own.el));
  assert.equal(kinds(check.el).filter((k) => k === 'done').length, 4);
  assert.deepEqual([...check.el.querySelectorAll('.ch-bars')].map((b) => b.querySelectorAll('i.on').length), [1, 1, 1, 1]);
});

test('a finished module: every row finished, no chapter open, no next', async () => {
  const { el } = await draw(withPassed(META.lessons));
  assert.deepEqual([...new Set(kinds(el))], ['done']);
  assert.deepEqual(openAt(el), []);
});

test('six topics: six chapters, 24 lessons', async () => {
  const meta = MODULES.find((m) => m.id === 'eng.machining');
  const mod = await loadModule('eng', meta.id, 'nl');
  const el = chapters(fakeApp(defaultState(), { openModule: () => Promise.resolve(mod) }).app, meta);
  await tick();
  assert.equal(el.querySelectorAll('.chapter').length, 6);
  assert.equal([...el.querySelectorAll('.ls-title')].filter((x) => x.textContent).length, 24);
});

test('English: titles, levels and the line', async () => {
  const { el } = await draw(defaultState(), { lang: 'en' });
  const rows = [...el.querySelectorAll('.ls-row')];
  assert.equal(rows[0].querySelector('.ls-title').textContent, titleOf('eng.flow.takt', 'en'));
  assert.equal(rows[0].querySelector('.ls-sub').textContent, 'Basics · next');
  rows[1].click();
  assert.equal(rows[1].querySelector('.ls-sub').textContent, `First comes: ${titleOf('eng.flow.takt', 'en')}`);
});

test('the topics are there before the content; content that does not load leaves the level names, and the rows work', async () => {
  const { app, calls } = fakeApp(defaultState(), { openModule: () => Promise.reject(new Error('offline')) });
  const el = chapters(app, META);
  assert.equal(el.querySelectorAll('.ls-row').length, 16);
  assert.equal(el.querySelector('.ls-title').textContent, '');
  await tick();
  assert.equal(el.querySelector('.ls-title').textContent, 'Basis');
  el.querySelector('.ls-row').click();
  assert.equal(calls.length, 1);
});

test('a damaged lesson record is a lesson not done, and nothing breaks', async () => {
  for (const bad of [null, 'x', 7, [], { parts: 'x' }, { known: '5' }]) {
    const { el } = await draw(withLessons({ 'eng.flow.takt': bad }));
    assert.equal(kinds(el)[0], 'next', JSON.stringify(bad));
  }
});

test('"What you learn here" reads the level texts of the topic at the first tap and folds away again', async () => {
  const { default: texts } = await import('../src/content/courses/openers.eng.js');
  const { el, app } = await draw(defaultState());
  const before = JSON.stringify(app.state);
  const btn = el.querySelector('.learn-btn');
  const box = el.querySelector('.learn-text');
  assert.equal(btn.textContent, 'Wat je hier leert');
  assert.equal(box.hidden, true);
  btn.click();
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(btn.getAttribute('aria-expanded'), 'true');
  assert.deepEqual([...box.querySelectorAll('p')].map((p) => p.textContent), [2, 3, 4].map((n) => texts[`eng.flow/${META.topics[0].id}`][n].nl));
  btn.click();
  assert.equal(box.hidden, true);
  assert.equal(JSON.stringify(app.state), before, 'reading it does not mark a level as seen: Ken still says it before the lesson');
});

test('the words of the page exist in both languages', () => {
  for (const lang of ['nl', 'en']) for (const k of ['nextLessonLabel', 'nextGoOn', 'cardsCount', 'moduleAbout', 'learnHere', 'chapterDone', 'moduleDoneSr', 'lessonFirst', 'grownNew', 'moduleDone', 'moduleAllDone', 'nextTest', 'nextDue']) assert.ok(STRINGS[lang][k], `${lang}: ${k}`);
});
