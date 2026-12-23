// "Say it" on a lesson of subject speak starts the drill of that lesson; without a drill part it is left out.
// Other subjects keep what they had.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { courseTodayPick } from '../src/core/course.js';
import { validateModule } from '../src/content/courses/validate.js';
import nl from '../src/content/prompts.nl.js';
import { drillModule, drillLesson, LESSON_ID } from './fixtures/drill-sample.js';
import { sampleModule, sampleLesson, SAMPLE_META } from './fixtures/micro-sample.js';

installFakeDom();
const { renderSituation } = await import('../src/ui/situation.js');
const { startSayItDrill, hasSayIt } = await import('../src/ui/drillround.js');

const t = translator('nl');
const tick = () => new Promise((r) => setTimeout(r, 0));
const drillMod = normaliseModule(drillModule('nl'));
const plainMod = normaliseModule(sampleModule('nl'));

function fakeApp(mod) {
  const calls = [];
  const app = {
    t, lang: 'nl', content: nl, state: defaultState(), navSeq: 1, lessonRound: null, session: {}, today: () => '2026-12-23',
    go: (screen, p) => calls.push([screen, p]), setState(s) { this.state = s; },
    openModule: () => Promise.resolve(mod), startSayIt() {},
  };
  return { app, calls };
}
const byText = (root, text) => [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === text);

test('the drill of the lesson opens with its prompt; the round marks the lesson and returns home as before', () => {
  const { app, calls } = fakeApp(drillMod);
  startSayItDrill(app, 'speak.sample', drillMod.lessons[0]);
  assert.equal(calls.at(-1)[0], 'round');
  assert.equal(calls.at(-1)[1].prompt.id, 'work:w01');
  assert.equal(calls.at(-1)[1].prompt.drill, 'real');
  assert.equal(app.session, null);
  assert.deepEqual(app.lessonRound, { subject: 'speak', lessonId: LESSON_ID, back: false });
  // a lesson without one (only reachable by an old link) opens instead
  startSayItDrill(app, 'speak.sample', plainMod.lessons[0]);
  assert.deepEqual(calls.at(-1), ['lesson', { subject: 'speak', moduleId: 'speak.sample', lessonId: LESSON_ID }]);
});

test('which lessons offer "Say it"', () => {
  assert.equal(hasSayIt('speak', drillMod.lessons[0], nl), true);
  assert.equal(hasSayIt('speak', plainMod.lessons[0], nl), false);
  assert.equal(hasSayIt('eng', plainMod.lessons[0], nl), true);
});

// Through the situation screen to the result, where the button sits.
async function situationResult(subject, mod) {
  const { app, calls } = fakeApp(mod);
  const root = document.createElement('div');
  renderSituation(app, { subject, moduleId: `${subject}.sample`, lessonId: LESSON_ID }, root);
  await tick();
  root.querySelector('.sit-answer').value = 'Een antwoord.';
  root.querySelector('.btn-primary').click();
  await tick();
  root.querySelector('.btn-primary').click();
  await tick();
  return { root, app, calls };
}

test('the situation screen: the drill button for a lesson with one, none without, unchanged elsewhere', async () => {
  assert.ok(byText((await situationResult('speak', drillMod)).root, t('drillSayIt')));
  const none = (await situationResult('speak', plainMod)).root;
  assert.equal(byText(none, t('drillSayIt')), undefined);
  assert.equal(byText(none, t('openSayIt')), undefined);
  assert.ok(byText((await situationResult('eng', plainMod)).root, t('openSayIt')));
});

test('the course home suggests "say it" for a Speaking lesson only when the index says it has a drill', () => {
  const lessons = { [LESSON_ID]: { read: 1, passed: 1, opened: 1, situation: { pts: 3, ts: 1 } } };
  const state = (subject) => ({ ...defaultState(), courses: { ...defaultState().courses, [subject]: { ...defaultState().courses[subject], lessons } } });
  const meta = (subject, drills) => [{ ...SAMPLE_META, id: `${subject}.sample`, subject, ...(drills ? { drills } : {}) }];
  const pick = (subject, mods) => courseTodayPick(state(subject), subject, 'nl', '2026-12-23', mods);
  assert.equal(pick('speak', meta('speak', [LESSON_ID])).reason, 'sayIt');
  assert.notEqual(pick('speak', meta('speak')).reason, 'sayIt');
  assert.equal(pick('eng', meta('eng')).reason, 'sayIt');
});

test('the index lists exactly the Speaking lessons with a drill', () => {
  const meta = { ...SAMPLE_META, id: 'speak.sample', subject: 'speak' };
  const run = (m, lesson) => validateModule({ lessons: [lesson('en')] }, { lessons: [lesson('nl')] }, m).filter((e) => /meta\.drills|index drills/.test(e));
  assert.equal(run(meta, drillLesson).length, 1, 'a drill the index does not list');
  assert.deepEqual(run({ ...meta, drills: [LESSON_ID] }, drillLesson), []);
  assert.equal(run({ ...meta, drills: [LESSON_ID] }, sampleLesson).length, 1, 'listed without one');
});
