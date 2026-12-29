// Review of the start screen (design B, 23 Dec): what the first build missed.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { homeNotices } from '../src/core/today.js';
import { addPlan } from '../src/core/course.js';
import { MODULES } from '../src/content/courses/index.js';

installFakeDom();
const realLS = globalThis.localStorage;
after(() => { if (realLS === undefined) delete globalThis.localStorage; else globalThis.localStorage = realLS; });
const { planRow } = await import('../src/ui/coursehome.js');
const t = translator('nl');

test('the one-time medal line never says zero medals, and is not kept for later', () => {
  const s = { ...defaultState(), ui: { flairNote: { medals: 0, subject: 'speak', rank: 1 } } };
  const r = homeNotices(s, '2026-11-11', { onStart: true });
  assert.equal(r.note, null);
  assert.equal('flairNote' in r.state.ui, false);
});

// The start screen no longer shows the plan follow-up, and on a subject home a lesson left halfway
// comes before it: the row keeps it two taps away (the subject's picture, the row).
for (const subject of ['eng', 'speak']) {
  test(`${subject}: a due plan follow-up has its own row, unless the today card already asks it`, () => {
    const lessonId = MODULES.find((m) => m.subject === subject && m.lessons.length).lessons[0];
    const s = addPlan(defaultState(), { subject, lessonId, text: 'Morgen meten' }, '2026-11-02', 'p1');
    const gone = [];
    const app = { t, lang: 'nl', state: s, today: () => '2026-11-10', go: (...a) => gone.push(a) };
    const row = planRow(app, subject, 'lesson');
    assert.ok(row, 'a row');
    assert.match(row.textContent, /Heb je het gebruikt\?/);
    assert.match(row.textContent, /Morgen meten/);
    row.click();
    assert.deepEqual(gone, [['apply', { subject, planId: 'p1' }]]);
    assert.equal(planRow(app, subject, 'apply'), null, 'not twice');
    assert.equal(planRow({ ...app, today: () => '2026-11-02' }, subject, 'lesson'), null, 'not before it is due');
  });
}
