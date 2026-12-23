// Perf id migration, release 0, Task 11: a retiring module on the screens (design 5.4).
import { test } from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { defaultState } = await import('../src/core/storage.js');
const { MODULES } = await import('../src/content/courses/index.js');
const { screenParts } = await import('../src/ui/modulescreen.js');
const { lessonList, moduleEnd } = await import('../src/ui/coursehome.js');
const { metaSeal, medalsLine } = await import('../src/ui/flairui.js');
const { levelUpStep } = await import('../src/ui/levelup.js');
const { translator } = await import('../src/i18n.js');
const { wavesAt, modulesAt } = await import('./fixtures/perf-waves-synthetic.js');

test('Task 11: a retiring module is a plain list, with no medal and no tests', async () => {
  const ret = modulesAt(3).find((m) => m.id === 'pm.perform'), plan = modulesAt(3).find((m) => m.id === 'pm.plan');
  assert.deepEqual(screenParts(ret), { path: false, list: true, tests: false, medal: false, startLine: false });
  assert.deepEqual(screenParts(plan), { path: true, list: false, tests: true, medal: true, startLine: true });
  const d = defaultState();
  const medals = { 'pm.perform': { tier: 'gold', ts: 1 }, 'pm.plan': { tier: 'gold', ts: 2 } };
  const s = { ...d, courses: { ...d.courses, pm: { ...d.courses.pm, lessons: { [ret.lessons[0]]: { passed: 3 } }, medals } } };
  const went = [];
  const app = { state: s, lang: 'nl', t: translator('nl'), go: (...a) => went.push(a),
    openModule: async () => ({ lessons: ret.lessons.map((id) => ({ id, title: id })) }) };
  const list = lessonList(app, ret); await new Promise((r) => setTimeout(r, 0));
  const rows = Array.from(list.querySelectorAll('.lesson-row'));
  assert.equal(rows.length, ret.lessons.length); assert.ok(rows[0].className.includes('passed'));
  rows[1].click(); assert.deepEqual(went[0], ['lesson', { subject: 'pm', moduleId: 'pm.perform', lessonId: ret.lessons[1] }]);
  assert.equal(moduleEnd(app, ret), null); assert.equal(metaSeal(app.t, s, ret), null); assert.ok(metaSeal(app.t, s, plan));
  const only = { ...s, courses: { ...s.courses, pm: { ...s.courses.pm, medals: { 'pm.plan': { tier: 'gold', ts: 2 } } } } };
  assert.equal(medalsLine(app.t, s, 'pm', modulesAt(3)), medalsLine(app.t, only, 'pm', modulesAt(3)));
  assert.equal(medalsLine(app.t, s, 'pm', modulesAt(8)), medalsLine(app.t, only, 'pm', modulesAt(8)));
  // a reel module that is retiring, with its level-up pending: the guard alone must answer null
  const pend = { ...s, ui: { ...(s.ui || {}), levelUpPending: { 'eng.gridbasics': true } } };
  const papp = { ...app, state: pend };
  const live = { id: 'eng.gridbasics', subject: 'eng' };
  assert.ok(levelUpStep(papp, { meta: live, subject: 'eng', moduleId: 'eng.gridbasics', reached: true }));
  assert.equal(levelUpStep(papp, { meta: { ...live, retiring: true }, subject: 'eng', moduleId: 'eng.gridbasics', reached: true }), null);
  for (const m of MODULES) if (!m.coming) assert.equal(screenParts(m).path, m.id !== 'pm.perform', m.id);
});

test('Task 11: the 20px indent rule still matches the lesson list in a module row', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const rule = css.split('\n').find((l) => l.includes('.module > .lesson-list') && l.includes('margin-left: 20px'));
  assert.ok(rule, 'indent rule exists');
  const sels = rule.slice(0, rule.indexOf('{')).split(',').map((x) => x.trim());
  assert.ok(sels.includes('.module > .lesson-list-holder > .lesson-list'), 'holder child is indented');
  assert.ok(sels.includes('.module > .lesson-list'));
});
