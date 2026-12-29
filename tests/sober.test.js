// A sober lesson (sober: true): mass violence, war, the dead. No Ken and no cheer anywhere in it, and the
// same for its cards in a review, a level check or a test. XP and progress stay as they are.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { isSober } from '../src/core/micro.js';
import { cheerOn } from '../src/core/sound.js';
import { validateModule } from '../src/content/courses/validate.js';
import { LESSON_ID, SAMPLE_META, sampleModule } from './fixtures/micro-sample.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
const { guide, guideSays } = await import('../src/ui/guide.js');
const { celebration } = await import('../src/ui/flairui.js');
const { lessonView } = await import('../src/ui/lessonview.js');
const { levelUp } = await import('../src/ui/levelup.js');
const { renderLesson } = await import('../src/ui/lesson.js');
const { renderDue } = await import('../src/ui/due.js');
const { answerCard } = await import('../src/ui/answercard.js');

const t = translator('nl');
const tick = () => new Promise((r) => setTimeout(r, 0));
const made = (sober) => {
  const m = sampleModule('nl');
  if (sober) m.lessons[0].sober = true;
  return normaliseModule(m);
};
const app = (mod, state = defaultState()) => ({
  t, lang: 'nl', state, navSeq: 1, today: () => '2026-12-29', go() {}, setSubject() {}, setState(s) { this.state = s; },
  openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod), startSayIt() {},
});
const stops = [];
afterEach(() => { while (stops.length) stops.pop()(); });

test('isSober: a lesson id or a question id of a lesson with sober: true', () => {
  const lessons = [{ id: 'a.b', sober: true }, { id: 'a.c' }, { id: 'a.d', sober: 'yes' }];
  for (const id of ['a.b', 'a.b#r0', 'a.b#c2', 'a.b#b7']) assert.equal(isSober(lessons, id), true, id);
  for (const id of ['a.c', 'a.c#r0', 'a.d#r0', 'a.x#r0']) assert.equal(isSober(lessons, id), false, id);
  assert.equal(isSober(undefined, 'a.b'), false);
});

test('one rule for Ken and the sound: sober means neither', () => {
  const state = defaultState();
  assert.ok(guide(state, {}));
  assert.equal(guide(state, { sober: true }), null);
  assert.equal(guideSays(state, { line: 'hoi', sober: true }), null);
  assert.equal(cheerOn({ cheer: true }), true);
  assert.equal(cheerOn({ cheer: true }, true), false);
});

test('the celebration of a sober lesson: the same facts, no Ken, no done line, no sound', () => {
  const state = { ...defaultState(), settings: { ...defaultState().settings, cheer: true } };
  const res = { xp: 10, medals: [], titles: [], badges: [], goalReached: false };
  const played = [];
  const calm = celebration(app(null, state), res, { sober: true, play: (c) => played.push(c) });
  assert.equal(played.length, 0);
  assert.ok(calm.after && calm.summary);
  assert.equal(calm.nodes.map((n) => n && n.querySelector && n.querySelector('.guide')).filter(Boolean).length, 0);
  celebration(app(null, state), res, { play: (c) => played.push(c) });
  assert.equal(played.length, 1, 'the control: a plain lesson has its sound');
});

test('the end view and the level-up of a sober lesson have no wolf', () => {
  assert.ok(lessonView(app(), { lesson: {} }).querySelector('.guide'), 'control');
  assert.equal(lessonView(app(), { lesson: { sober: true } }).querySelector('.guide'), null);
  assert.ok(levelUp(app(), { moduleId: 'world.power' }).querySelector('.guide'), 'control');
  assert.equal(levelUp(app(), { moduleId: 'world.power', sober: true }).querySelector('.guide'), null);
});

// Walk the whole reel, right answers only, and count the wolves seen on the way.
async function walk(mod) {
  const a = app(mod);
  const root = document.createElement('div');
  stops.push(renderLesson(a, { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: LESSON_ID }, root));
  await tick();
  const seen = new Set();
  const look = () => { for (const img of root.querySelectorAll('img.guide')) seen.add(img.getAttribute('src')); };
  look();
  root.querySelector('.trail-go').click();
  const lesson = mod.lessons[0];
  const all = [...lesson.recall, ...lesson.practice, ...lesson.pre];
  const top = () => [...root.querySelectorAll('.reel-card')].find((c) => c.getAttribute('aria-hidden') == null);
  for (let i = 0; i < 80; i++) {
    look();
    if (root.querySelector('.lesson-view')) return { seen, state: a.state };
    const card = top();
    const front = card.querySelector('.fc-front .quiz-q');
    const q = front && all.find((x) => x.q === front.textContent);
    if (q) {
      const opt = [...card.querySelectorAll('.opt')].find((o) => o.textContent.startsWith(q.answer));
      if (opt) { opt.click(); look(); continue; }
      card.querySelector('.quiz-check')?.click();
    }
    const n = card.querySelector('.reel-next');
    assert.ok(n && !n.hidden, `a way on at step ${i}: ${card.textContent.slice(0, 80)}`);
    n.click();
  }
  return assert.fail('the lesson did not end');
}

test('a sober lesson from the trail to the end: no Ken anywhere, the same XP and progress', async () => {
  // the sample's check questions are not all plain choices: keep the ones this walk can tap
  const plain = (sober) => {
    const m = made(sober);
    const tap = (q) => !q.kind || q.kind === 'mc' || q.kind === 'best';
    return { ...m, lessons: m.lessons.map((l) => ({ ...l, recall: l.recall.filter(tap), practice: (l.practice || []).filter(tap) })) };
  };
  const control = await walk(plain(false));
  assert.ok(control.seen.size >= 3, `control: Ken is there (${[...control.seen]})`);
  const calm = await walk(plain(true));
  assert.deepEqual([...calm.seen], []);
  const rec = (s) => { const r = s.courses.eng.lessons[LESSON_ID]; return [Object.keys(r.parts).sort(), !!r.passed]; };
  assert.deepEqual(rec(calm.state), rec(control.state));
  assert.equal(calm.state.xp, control.state.xp);
});

test('a review: a card of a sober lesson turns without Ken, and the session ends without him', async () => {
  for (const sober of [false, true]) {
    const q = { q: 'Keuze', options: ['goed', 'fout', 'x', 'y'], answer: 'goed', why: 'w' };
    const mod = { lessons: [{ id: 'eng.flow.takt', sober, terms: [], recall: [q] }] };
    const state = { ...defaultState(), courseReviews: { 'nl|eng.flow.takt#r0': { box: 1, due: '2026-12-28', lesson: 'eng.flow.takt', subject: 'eng', lastSure: true } } };
    const root = document.createElement('div');
    document.visibilityState = 'visible';
    stops.push(renderDue(app(mod, state), { subject: 'eng', questionIds: ['eng.flow.takt#r0'] }, root));
    await tick(); await tick();
    const top = () => root.querySelector('.deck-top');
    [...top().querySelectorAll('.opt')].find((o) => o.textContent === 'goed').click();
    assert.ok(top().querySelector('.fc-back'));
    assert.equal(!!top().querySelector('.guide'), !sober, `back, sober ${sober}`);
    top().querySelector('.reel-next').click();
    assert.equal(!!top().querySelector('.guide'), !sober, `end, sober ${sober}`);
  }
});

test('an answer card of a test: no Ken on the answer of a sober question', () => {
  for (const sober of [false, true]) {
    const el = document.createElement('section');
    answerCard(app(), { q: { q: 'Vraag', options: ['a', 'b'], answer: 'a', why: 'w' }, value: 'a', ok: true, sober }, el);
    el.querySelector('.answer-turn').click();
    assert.equal(!!el.querySelector('.guide'), !sober);
  }
});

test('the validator: sober is true or left out, and the same in both languages', () => {
  const run = (en, nl) => {
    const [a, b] = [sampleModule('en'), sampleModule('nl')];
    if (en !== undefined) a.lessons[0].sober = en;
    if (nl !== undefined) b.lessons[0].sober = nl;
    return validateModule(a, b, SAMPLE_META).filter((e) => /sober/.test(e));
  };
  assert.deepEqual(run(), []);
  assert.deepEqual(run(true, true), []);
  for (const bad of [false, 'true', 1, null]) assert.ok(run(bad, bad).length, `${bad} is refused`);
  assert.ok(run(true, undefined).length, 'one language only');
});

test('a level-up reached in a sober lesson and left by the cross: no Ken on home; another module keeps him', async () => {
  const { levelUpAtHome, markLevelUpPending, noteSoberLevel } = await import('../src/ui/levelup.js');
  const home = (id) => {
    const el = document.createElement('div');
    assert.equal(levelUpAtHome(app(null, markLevelUpPending(defaultState(), id)), el), true);
    return !!el.querySelector('.guide');
  };
  assert.equal(home('world.power'), true, 'control');
  noteSoberLevel('world.power');
  assert.equal(home('world.power'), false);
  assert.equal(home('eng.gridbasics'), true);
});

test('the intro of a test with sober questions has no Ken; the other tests keep him', async () => {
  const { renderTest } = await import('../src/ui/practicetest.js');
  const { MODULES } = await import('../src/content/courses/index.js');
  const { topicTestId } = await import('../src/core/practicetest.js');
  const meta = MODULES.find((m) => m.id === 'world.history');
  const passed = Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }]));
  const topic = meta.topics.find((x) => x.levels.includes('world.history.twowars')).id;
  const { loadModule, loadBank } = await import('../src/content/courses/index.js');
  const [real, bank] = [await loadModule('world', 'world.history', 'nl'), await loadBank('world.history', 'nl')];
  for (const plain of [false, true]) {
    const mod = plain ? { ...real, lessons: real.lessons.map(({ sober, ...l }) => l) } : real;
    const d = defaultState();
    const a = app(mod, { ...d, courses: { ...d.courses, world: { ...(d.courses.world || {}), lessons: passed } } });
    a.loadBank = async () => bank; a.loadPictures = async () => ({});
    const root = document.createElement('div');
    const leave = renderTest(a, { subject: 'world', moduleId: 'world.history', testId: topicTestId('world.history', topic) }, root);
    await tick(); await tick(); await tick();
    const seen = !!root.querySelector('.test-intro .guide');
    if (typeof leave === 'function') leave();
    assert.equal(seen, plain, plain ? 'no sober lesson: Ken as before' : 'sober: no Ken');
  }
});
