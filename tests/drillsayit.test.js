// "Say it" on a lesson of subject speak starts the drill of that lesson; without a drill part (speak.voice) it is
// the lesson's own sayIt text, as in the other subjects.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { courseTodayPick } from '../src/core/course.js';
import nl from '../src/content/prompts.nl.js';
import { drillModule, LESSON_ID } from './fixtures/drill-sample.js';
import { sampleModule, SAMPLE_META } from './fixtures/micro-sample.js';

installFakeDom();
const { renderSituation } = await import('../src/ui/situation.js');
const { startSayItDrill, sayItLabel } = await import('../src/ui/drillround.js');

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
  assert.equal(startSayItDrill(app, drillMod.lessons[0]), true);
  assert.equal(calls.at(-1)[0], 'round');
  assert.equal(calls.at(-1)[1].prompt.id, 'work:w01');
  assert.equal(calls.at(-1)[1].prompt.drill, 'real');
  assert.equal(app.session, null);
  assert.deepEqual(app.lessonRound, { subject: 'speak', lessonId: LESSON_ID, back: false });
  // a lesson without one: not this round, app.startSayIt goes on with the lesson's own text
  assert.equal(startSayItDrill(app, plainMod.lessons[0]), false);
  assert.equal(calls.length, 1);
});

test('what the "Say it" button says', () => {
  assert.equal(sayItLabel('speak', drillMod.lessons[0], nl), 'drillSayIt');
  assert.equal(sayItLabel('speak', plainMod.lessons[0], nl), 'openSayIt');
  assert.equal(sayItLabel('eng', drillMod.lessons[0], nl), 'openSayIt');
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

test('the situation screen: the drill button for a lesson with one, the old button without, unchanged elsewhere', async () => {
  assert.ok(byText((await situationResult('speak', drillMod)).root, t('drillSayIt')));
  const none = (await situationResult('speak', plainMod)).root;
  assert.equal(byText(none, t('drillSayIt')), undefined);
  assert.ok(byText(none, t('openSayIt')), 'speak.voice keeps "Explain it out loud"');
  assert.ok(byText((await situationResult('eng', plainMod)).root, t('openSayIt')));
});

test('the course home suggests "say it" for a Speaking lesson as for any other', () => {
  const lessons = { [LESSON_ID]: { read: 1, passed: 1, opened: 1, situation: { pts: 3, ts: 1 } } };
  for (const subject of ['speak', 'eng']) {
    const state = { ...defaultState(), courses: { ...defaultState().courses, [subject]: { ...defaultState().courses[subject], lessons } } };
    assert.equal(courseTodayPick(state, subject, 'nl', '2026-12-23', [{ ...SAMPLE_META, id: `${subject}.sample`, subject }]).reason, 'sayIt');
  }
});
