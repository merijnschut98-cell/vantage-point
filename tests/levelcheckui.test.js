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

const still = (fn) => { const mm = window.matchMedia; window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); return Promise.resolve(fn()).finally(() => { window.matchMedia = mm; }); };
const nextOn = (el) => [...el.querySelectorAll('.deck-top .reel-next')][0];
const recallOf = (m) => m.lessons.flatMap((l) => l.recall);
const tapAnswer = (el, m, miss) => {
  const q = recallOf(m).find((x) => x.q === el.querySelector('.fc-front .quiz-q').textContent);
  const o = [...el.querySelectorAll('.opt')].find((x) => (x.textContent === q.answer) !== miss);
  o.click();
  return { q, picked: o.childNodes[0].textContent };
};
async function open(app, params = { subject: 'eng', moduleId: 'eng.flow', level: 1 }) {
  const el = root();
  const stop = renderLevelCheck(app, params, el);
  await tick();
  await tick();
  return { el, stop };
}
const sit = (app, wrong, params, m = mod) => still(async () => {
  const { el } = await open(app, params);
  nextOn(el).click();
  for (let i = 0; i < 8; i++) {
    tapAnswer(el, m, i < wrong);
    nextOn(el).click();
  }
  return el;
});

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

test('pass and fail on screen: the result is a card of the stack; a miss names the lessons; tomorrow again', async () => {
  const fail = fakeApp();
  const el = await sit(fail.app, 3);
  {
    assert.ok(el.querySelector('.known-done').className.includes('missed'));
    assert.ok(el.querySelector('.known-done').className.includes('deck-top'));
    assert.equal(el.querySelector('.known-done .xp-line'), null);
    assert.equal(el.querySelector('.btn-primary'), null, 'nothing filled: a swipe does it');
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
    assert.equal(p.querySelector('.known-done .xp-line').textContent, '+30 XP');
    assert.ok(p.querySelector('.known-done').textContent.includes(ok.app.t('goalReached')));
    p.querySelector('.known-done .known-btn').click();
    assert.deepEqual(ok.calls.pop(), ['known', { subject: 'eng', moduleId: 'eng.flow', level: 2, from: 'module' }]);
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
  assert.equal(el.querySelector('.reel'), null);
  assert.ok(el.textContent.includes(app.t('knownTomorrow', app.t('level_1'))));
});

test('on the path a level finished by the check looks and reads like one he did', () => {
  const t = translator('nl');
  const draw = (rec) => {
    const s = defaultState();
    s.courses.eng.lessons = { [level1[0]]: rec };
    const el = topicPath(t, 'Onderwerp', pathModel(s, meta, 'nl').topics[0], () => {});
    return [...el.querySelectorAll('.path-stop')].map((b) => [b.className, b.getAttribute('aria-label'), b.textContent]);
  };
  assert.deepEqual(draw({ known: 5 }), draw({ passed: 5 }));
  assert.ok(draw({ known: 5 })[0][0].includes('s-passed'));
});

test('one answer counts: the card turns with his answer and the right one, no hint, no second try', () => still(async () => {
  const { app } = fakeApp();
  const { el } = await open(app);
  assert.ok(el.textContent.includes('30 XP'));
  nextOn(el).click();
  assert.equal(el.querySelector('.quiz-hint-btn'), null);
  assert.equal(nextOn(el).hidden, true, 'no way on before the answer');
  const { q, picked } = tapAnswer(el, mod, true);
  const back = el.querySelector('.fc-back');
  assert.equal(back.getAttribute('data-result'), 'wrong');
  assert.equal(back.querySelector('.fc-title').textContent, app.t('fcWrong'));
  assert.ok(back.textContent.includes(picked) && back.textContent.includes(q.answer) && back.textContent.includes(q.why));
  assert.equal(nextOn(el).hidden, false);
  nextOn(el).click();
  tapAnswer(el, mod, false);
  assert.equal(el.querySelector('.fc-back').getAttribute('data-result'), 'first');
  assert.ok(el.querySelector('.quiz-pane').className.includes('fc-petrol'));
}));

test('left halfway: the module offers to go on, and the check starts at the next question; the answers given count', () => still(async () => {
  const { app } = fakeApp();
  const a = await open(app);
  nextOn(a.el).click();
  const first = [];
  for (let i = 0; i < 3; i++) { first.push(tapAnswer(a.el, mod, i === 0).q.q); if (i < 2) nextOn(a.el).click(); }
  a.stop();
  const row = knownSection(app, meta);
  assert.equal(row.querySelector('.known-btn').textContent, 'Dit ken ik al: Basis, verder met vraag 4');
  const b = await open(app);
  assert.ok(b.el.textContent.includes(app.t('knownAt', 4, 8)));
  nextOn(b.el).click();
  assert.equal(b.el.querySelector('.fc-count').textContent, app.t('fcCount', 4, 8));
  for (let i = 3; i < 8; i++) { assert.ok(!first.includes(tapAnswer(b.el, mod, false).q.q)); nextOn(b.el).click(); }
  assert.equal(b.el.querySelector('.result-count').textContent, app.t('testCount', 7, 8));
  assert.equal('knownRuns' in app.state.ui, false);
}));

test('the cross on the last turned card shows the result first', () => still(async () => {
  const { app, calls } = fakeApp();
  const { el } = await open(app);
  nextOn(el).click();
  for (let i = 0; i < 8; i++) { tapAnswer(el, mod, false); if (i < 7) nextOn(el).click(); }
  assert.equal(app.state.xp, 30, 'recorded with the last answer');
  assert.ok(el.querySelector('main').hasAttribute('data-step'));
  el.querySelector('.icon-btn').click();
  assert.equal(calls.length, 0);
  assert.ok(el.querySelector('.known-done').className.includes('deck-top'));
  el.querySelector('.icon-btn').click();
  assert.equal(calls[0][0], 'module');
}));

test('a level with too few questions says so in one line, on the module and in the check', async () => {
  const { app } = fakeApp();
  app.openModule = () => Promise.resolve({ ...mod, lessons: mod.lessons.map((l) => ({ ...l, recall: l.recall.slice(0, 1) })) });
  const row = knownSection(app, meta);
  await tick();
  assert.equal(row.querySelector('.known-btn'), null);
  assert.equal(row.querySelector('.known-few').textContent, app.t('knownFew', 'Basis'));
  const { el } = await open(app);
  assert.equal(nextOn(el).hidden, true);
  assert.ok(el.textContent.includes(app.t('knownFew', 'Basis')));
});

test('a failed load leaves a retry, and the retry opens the way', async () => {
  const { app } = fakeApp();
  let n = 0;
  app.openModule = () => (n++ ? Promise.resolve(mod) : Promise.reject(new Error('x')));
  const { el } = await open(app);
  assert.equal(nextOn(el).hidden, true);
  el.querySelector('.known-retry').click();
  await tick();
  await tick();
  assert.equal(nextOn(el).hidden, false);
});

test('a speaking module: before and after the check it says that knowing it is not yet saying it; other subjects do not', async () => {
  const speak = MODULES.find((m) => m.id === 'speak.words');
  const words = await loadModule('speak', 'speak.words', 'nl');
  const only = { ...words, lessons: words.lessons.map((l) => ({ ...l, recall: l.recall.filter((q) => q.options && q.answer && (q.kind || 'mc') !== 'all') })) };
  const { app } = fakeApp();
  app.openModule = () => Promise.resolve(only);
  const el = await sit(app, 0, { subject: 'speak', moduleId: speak.id, level: 1 }, only);
  assert.ok(el.querySelector('.known-intro').parentNode.textContent.includes(app.t('knownSpeak')));
  assert.ok(el.querySelector('.known-done').className.includes('passed'));
  assert.ok(el.querySelector('.known-done').textContent.includes(app.t('knownSpeak')));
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

test('a day change halfway: he finishes what is on screen, once, and the XP and the day are of the day he finished', () => still(async () => {
  const { app } = fakeApp();
  const { el } = await open(app);
  nextOn(el).click();
  for (let i = 0; i < 8; i++) {
    if (i === 3) app.today = () => '2026-12-24';
    tapAnswer(el, mod, false);
    nextOn(el).click();
  }
  assert.ok(el.querySelector('.known-done').className.includes('passed'));
  assert.equal(app.state.xp, 30);
  assert.deepEqual(app.state.xpDays, { '2026-12-24': 30 });
  assert.deepEqual(app.state.days, { '2026-12-24': 1 });
  assert.equal(app.state.courses.eng.levelChecks['eng.flow/1'].n, 1);
  assert.equal('knownRuns' in app.state.ui, false);
}));

test('each card of the check has a name for a screen reader: the focus lands on it', () => still(async () => {
  const { app } = fakeApp();
  const { el } = await open(app);
  const name = () => el.querySelector('.deck-top').getAttribute('aria-label');
  assert.ok(name().includes('Basis'), 'the intro');
  nextOn(el).click();
  assert.equal(name(), app.t('knownBtn', 'Basis'), 'the questions');
}));
