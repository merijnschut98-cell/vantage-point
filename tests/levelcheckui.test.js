// "Dit ken ik al" on screen: the button on the module screen, the check, the result, the undo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { MODULES, topicsOf, loadModule } from '../src/content/courses/index.js';

installFakeDom();
const { knownSection, renderLevelCheck } = await import('../src/ui/levelcheck.js');
const { pathModel, topicPath } = await import('../src/ui/pathmap.js');
const meta = MODULES.find((m) => m.id === 'eng.flow');
const full = await loadModule('eng', 'eng.flow', 'nl');
// Choice questions only, so the test can tap its way through.
const mod = { ...full, lessons: full.lessons.map((l) => ({ ...l, recall: l.recall.filter((q) => q.options && q.answer && (q.kind || 'mc') !== 'all') })) };
const tick = () => new Promise((r) => setTimeout(r, 0));
const fakeApp = (state = defaultState()) => {
  const calls = [];
  const app = { t: translator('nl'), lang: 'nl', state, navSeq: 1, today: () => '2026-12-23', setState(s) { this.state = s; }, go: (s, p) => calls.push([s, p]), openModule: () => Promise.resolve(mod) };
  return { app, calls };
};
const level1 = topicsOf(meta).map((t) => t.levels[0]);
const root = () => document.createElement('div');

async function sit(app, wrong) {
  const el = root();
  renderLevelCheck(app, { subject: 'eng', moduleId: 'eng.flow', level: 1 }, el);
  await tick();
  el.querySelector('.known-start').click();
  await tick();
  const all = mod.lessons.flatMap((l) => l.recall);
  let i = 0;
  for (let guard = 0; guard < 40 && !el.querySelector('.known-done'); guard++) {
    const q = all.find((x) => x.q === el.querySelector('.quiz-q').textContent);
    const miss = i++ < wrong;
    [...el.querySelectorAll('.opt')].find((o) => (o.textContent === q.answer) !== miss).click();
  }
  return el;
}

test('one quiet Basis button on a fresh module; nothing for a module without anything to offer', async () => {
  const { app, calls } = fakeApp();
  const el = knownSection(app, meta);
  await tick();
  const btns = el.querySelectorAll('.known-btn');
  assert.equal(btns.length, 1);
  assert.equal(btns[0].textContent, 'Dit ken ik al: Basis');
  btns[0].click();
  assert.deepEqual(calls[0], ['known', { subject: 'eng', moduleId: 'eng.flow', level: 1, from: 'module' }]);
  const done = fakeApp({ ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }])) } } });
  assert.equal(knownSection(done.app, meta), null);
});

test('pass and fail on screen: every question with the answers; a miss names the lessons; tomorrow again', async () => {
  const fail = fakeApp();
  const el = await sit(fail.app, 3);
  {
    assert.ok(el.querySelector('.known-done').className.includes('missed'));
    assert.equal(el.querySelectorAll('.known-review .review-row').length, 8);
    assert.ok(el.querySelector('.known-lesson'));
    assert.equal(fail.app.state.courses.eng.lessons[level1[0]], undefined);
    const again = knownSection(fail.app, meta);
    assert.ok(again.querySelector('.known-tomorrow'));
    assert.equal(again.querySelector('.known-btn'), null);
  }
  const ok = fakeApp();
  const p = await sit(ok.app, 0);
  {
    assert.ok(p.querySelector('.known-done').className.includes('passed'));
    assert.equal(p.querySelector('.known-lesson'), null);
    assert.ok(ok.app.state.courses.eng.lessons[level1[0]].known);
    const after = knownSection(ok.app, meta);
    await tick();
    assert.equal(after.querySelector('.known-btn').textContent, 'Dit ken ik al: Werkkennis');
    const undo = after.querySelector('.known-undo');
    assert.ok(after.childNodes[1].querySelector('.known-undo'), 'the next check first, the undo below it');
    undo.click();
    assert.equal(ok.calls.length, 0, 'the first tap only asks');
    undo.click();
    assert.equal(ok.calls[0][0], 'module');
    assert.ok(ok.app.state.courses.eng.lessons[level1[0]].unknown);
  }
});

test('opened again on the same day: the line says tomorrow and there is no start', () => {
  const s = defaultState();
  s.courses.eng.levelChecks = { 'eng.flow/1': { day: '2026-12-23', n: 1, items: [] } };
  const { app } = fakeApp(s);
  const el = root();
  renderLevelCheck(app, { subject: 'eng', moduleId: 'eng.flow', level: 1 }, el);
  assert.equal(el.querySelector('.known-start'), null);
  assert.ok(el.textContent.includes(app.t('knownTomorrow', app.t('level_1'))));
});

test('on the path a known lesson says so, in sight and for a screen reader; one he did himself does not', () => {
  const [known, own] = level1;
  const s = defaultState();
  s.courses.eng.lessons = { [known]: { known: 5 }, [own]: { passed: 5, known: 4 } };
  const model = pathModel(s, meta, 'nl');
  const t = translator('nl');
  const draw = (i) => topicPath(t, 'Onderwerp', model.topics[i], () => {});
  const el = draw(0);
  assert.equal(el.querySelectorAll('.path-known').length, 1);
  assert.ok(el.querySelector('.s-known').getAttribute('aria-label').includes(t('chipState_known')));
  assert.equal(draw(1).querySelector('.path-known'), null);
});

test('a speaking module: before and after the check it says that knowing it is not yet saying it; other subjects do not', async () => {
  const speak = MODULES.find((m) => m.id === 'speak.words');
  const words = await loadModule('speak', 'speak.words', 'nl');
  const only = { ...words, lessons: words.lessons.map((l) => ({ ...l, recall: l.recall.filter((q) => q.options && q.answer && (q.kind || 'mc') !== 'all') })) };
  const { app } = fakeApp();
  app.openModule = () => Promise.resolve(only);
  const el = root();
  renderLevelCheck(app, { subject: 'speak', moduleId: speak.id, level: 1 }, el);
  await tick();
  assert.ok(el.textContent.includes(app.t('knownSpeak')));
  el.querySelector('.known-start').click();
  await tick();
  const all = only.lessons.flatMap((l) => l.recall);
  for (let guard = 0; guard < 40 && !el.querySelector('.known-done'); guard++) {
    const q = all.find((x) => x.q === el.querySelector('.quiz-q').textContent);
    [...el.querySelectorAll('.opt')].find((o) => o.textContent === q.answer).click();
  }
  assert.ok(el.querySelector('.known-done').className.includes('passed'));
  assert.ok(el.textContent.includes(app.t('knownSpeak')));
  const eng = await sit(fakeApp().app, 0);
  assert.ok(!eng.textContent.includes(app.t('knownSpeak')));
});

test('questions about the lesson itself stay out of the check of speak.words', async () => {
  const { eligible } = await import('../src/core/levelcheck.js');
  const speak = MODULES.find((m) => m.id === 'speak.words');
  for (const lang of ['nl', 'en']) {
    const mod2 = await loadModule('speak', 'speak.words', lang);
    const ids = eligible(defaultState(), speak, 1, mod2).flatMap((x) => x.questions.map((q) => q.id));
    for (const id of ['speak.words.tone#r3', 'speak.words.spot#r3']) assert.ok(!ids.includes(id), `${lang} ${id}`);
    assert.ok(ids.includes('speak.words.tone#r2'));
  }
});
