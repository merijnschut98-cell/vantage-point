// Task 6b, the wiring: every exit of the lesson and situation screens
// that the fake DOM can reach goes back to the module screen when the screen was
// opened from it, and home (as before) when it was not.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { MODULES } from '../src/content/courses/index.js';

installFakeDom();
const { renderLesson } = await import('../src/ui/lesson.js');
const { renderSituation } = await import('../src/ui/situation.js');
const { renderModule } = await import('../src/ui/modulescreen.js');

const offline = () => Promise.reject(new Error('offline'));
function fakeApp(over = {}) {
  const calls = [];
  const app = {
    t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-11-14',
    go: (screen, params) => calls.push([screen, params]),
    setSubject: (id) => calls.push(['setSubject', id]),
    setState(s) { this.state = s; },
    openModule: offline, openModuleTerms: offline,
    ...over,
  };
  return { app, calls };
}
const tick = () => new Promise((r) => setTimeout(r, 0));
const close = (root) => root.querySelector('header .icon-btn');
const ghost = (root) => [...root.querySelectorAll('.btn-ghost')].at(-1);
const fromModule = { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.takt', from: 'module' };
const plain = { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.takt' };
const MOD = ['module', { subject: 'eng', moduleId: 'eng.flow' }];

test('lesson: close and the load-error back return to the module; retry keeps the origin', async () => {
  const { app, calls } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, fromModule, root);
  await tick();
  close(root).click();
  assert.deepEqual(calls.at(-1), MOD);
  ghost(root).click();
  assert.deepEqual(calls.at(-1), MOD);
  root.querySelector('.load-error .btn-primary').click();
  assert.deepEqual(calls.at(-1), ['lesson', fromModule]);
});

test('lesson without from (Today card, due, a deep link): close, back and retry as before', async () => {
  const { app, calls } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, plain, root);
  await tick();
  close(root).click();
  ghost(root).click();
  root.querySelector('.load-error .btn-primary').click();
  assert.deepEqual(calls, [['home', undefined], ['home', undefined], ['lesson', plain]]);
});

test('lesson from module with a removed module id goes home', async () => {
  const { app, calls } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, { ...fromModule, moduleId: 'eng.gone' }, root);
  await tick();
  close(root).click();
  assert.deepEqual(calls.at(-1), ['home', undefined]);
});

test('situation: close returns to the module; retry keeps the origin; without from it goes home', async () => {
  const a = fakeApp();
  const root = document.createElement('div');
  renderSituation(a.app, fromModule, root);
  await tick();
  close(root).click();
  assert.deepEqual(a.calls.at(-1), MOD);
  root.querySelector('.load-error .btn-primary').click();
  assert.deepEqual(a.calls.at(-1), ['situation', fromModule]);
  const b = fakeApp();
  const root2 = document.createElement('div');
  renderSituation(b.app, plain, root2);
  await tick();
  close(root2).click();
  root2.querySelector('.load-error .btn-primary').click();
  assert.deepEqual(b.calls, [['home', undefined], ['situation', plain]]);
});

test('module screen: continue, every path stop, the topic test stop and the level tests pass from: module', () => {
  const meta = MODULES.find((m) => m.id === 'pm.intake');
  const base = defaultState();
  const lessons = Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1 }]));
  const { app, calls } = fakeApp({ state: { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, lessons, medals: { 'pm.intake': { tier: 'bronze', ts: 1 } } } } } });
  const root = document.createElement('div');
  renderModule(app, { subject: 'pm', moduleId: meta.id }, root);
  root.querySelector('.module-continue')?.click();
  const opened = [...root.querySelectorAll('.topics button')].filter((b) => !b.classList.contains('path-info'));
  assert.ok(opened.length > 0, 'at least one path stop');
  for (const b of opened) b.click();
  const tests = [...root.querySelectorAll('.test-chip')].filter((b) => b.tagName === 'BUTTON');
  assert.equal(tests.length, 4, 'the four level tests are open once every lesson is passed');
  tests.at(-1).click();
  assert.ok(calls.length >= 3);
  for (const [screen, params] of calls) {
    assert.ok(['lesson', 'test'].includes(screen), screen);
    assert.equal(params.from, 'module');
    assert.equal(params.moduleId, meta.id);
  }
  assert.deepEqual(calls.at(-1), ['test', { subject: 'pm', moduleId: 'pm.intake', testId: 'pm.intake/level/4', from: 'module' }]);
  assert.ok(calls.some(([s, p]) => s === 'test' && /\/topic\//.test(p.testId)), 'the topic test stop under the flag');
  assert.equal(root.querySelector('.check-btn'), null, 'no module check entry: the final test replaced it');
});

test('module screen: one filled button while the look back shows; Verder is quiet, and filled again after Later', () => {
  const meta = MODULES.find((m) => m.id === 'eng.flow');
  const state = defaultState();
  state.courses.eng.lessons = Object.fromEntries(meta.topics.map((x) => [x.levels[0], { passed: 1 }]));
  const { app } = fakeApp({ state });
  const draw = () => { const root = document.createElement('div'); renderModule(app, { subject: 'eng', moduleId: 'eng.flow' }, root); return root; };
  const filled = (root) => [...root.querySelectorAll('.btn-primary')];
  const root = draw();
  const cont = root.querySelector('.module-continue');
  assert.deepEqual(filled(root), [root.querySelector('.look-back-open')]);
  assert.ok(cont.classList.contains('btn-quiet'));
  root.querySelector('.look-back-later').click();
  assert.equal(root.querySelector('.look-back'), null);
  assert.deepEqual(filled(root), [cont]);
  assert.ok(!cont.classList.contains('btn-quiet'));
  // the sheet shows once: the next visit has the filled Verder at once
  const again = draw();
  assert.deepEqual(filled(again), [again.querySelector('.module-continue')]);
});
