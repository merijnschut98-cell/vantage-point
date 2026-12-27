// Step 9 of the cards plan turns the situation, push-back and the final recording into cards. What they store must not
// move: these expectations are the core functions themselves (applySituation, applyPushback, setSpoken), and they ran
// green on the screens as they were before the change. Only the driver below knows what the screens look like.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { loadModule } from '../src/content/courses/index.js';
import { applySituation } from '../src/core/course.js';
import { applyPushback } from '../src/core/pushback.js';
import { setSpoken } from '../src/core/spoken.js';
import { awardFlair } from '../src/core/flair.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
document.visibilityState = 'visible';
const { renderSituation } = await import('../src/ui/situation.js');

const t = translator('nl');
const tick = () => new Promise((r) => setTimeout(r, 0));
const LESSON = 'pm.intake.ask';
const TODAY = '2026-12-27';
const bare = (s) => JSON.parse(JSON.stringify(s, (k, v) => (k === 'ts' ? 0 : v)));

async function world(state = defaultState()) {
  const writes = [];
  const calls = [];
  const app = {
    t, lang: 'nl', state, navSeq: 1, content: {},
    setState(s) { writes.push(s); this.state = s; },
    go: (s, p) => calls.push([s, p]), today: () => TODAY,
    openModule: (s, m) => loadModule(s, m, 'nl'),
    startSayIt: (...a) => calls.push(['sayIt', ...a]),
  };
  const root = document.createElement('div');
  const leave = renderSituation(app, { subject: 'pm', moduleId: 'pm.intake', lessonId: LESSON }, root);
  await tick(); await tick();
  const lesson = (await loadModule('pm', 'pm.intake', 'nl')).lessons.find((l) => l.id === LESSON);
  return { app, root, leave, writes, calls, lesson };
}

// ---- the driver
const all = (el, sel) => [...el.querySelectorAll(sel)];
const button = (el, label) => all(el, 'button').find((b) => b.textContent.trim() === label);
const press = (el, label) => { const b = button(el, label); assert.ok(b, `no button ${label}`); b.click(); };
const write = (w, sel, text) => { const ta = w.root.querySelector(sel); assert.ok(ta, `no field ${sel}`); ta.value = text; };
const submit = (w) => press(w.root, t('sitSubmit'));
const reply = (w) => press(w.root, t('pbReply'));
const ticks = (w, ...list) => { for (const i of list) all(w.root, '.rubric-line').slice(-3)[i].click(); };
const none = (w) => all(w.root, '.rubric-none').at(-1).click(); // none of the three: a choice of its own
const check = (w) => { // the small arrow of the card whose rubric he just ticked
  const card = all(w.root, '.sit-card').filter((c) => c.querySelector('.rubric-line')).at(-1);
  card.querySelector('.reel-next').click();
};
const openPushback = (w) => w.root.querySelector('.pb-open').click();
const close = (w) => w.root.querySelector('.icon-btn').click();
// ----

const answer = async (w, ...which) => {
  write(w, '.sit-answer', 'Waar zit het verlies per perslijn?');
  submit(w); await tick();
  if (which.length) ticks(w, ...which); else none(w);
  check(w); await tick();
};

test('the situation: the same points and XP for the same ticks, one write', async () => {
  const before = defaultState();
  const w = await world(before);
  await answer(w, 0, 2);
  assert.equal(w.writes.length, 1);
  assert.deepEqual(bare(w.app.state), bare(applySituation(before, { subject: 'pm', lessonId: LESSON, pts: 2 }, TODAY, 1).state));
  assert.match(w.root.textContent, /2 van 3/);
  assert.match(w.root.textContent, /\+10 XP/);
  w.leave();
});

test('the situation again: the points are replaced, no XP a second time', async () => {
  const before = applySituation(defaultState(), { subject: 'pm', lessonId: LESSON, pts: 3 }, TODAY, 1).state;
  const w = await world(before);
  await answer(w);
  assert.equal(w.writes.length, 1);
  assert.deepEqual(bare(w.app.state), bare(applySituation(before, { subject: 'pm', lessonId: LESSON, pts: 0 }, TODAY, 2).state));
  assert.equal(w.app.state.xp, before.xp);
  w.leave();
});

test('closing early stores nothing: after typing, and on the self-check', async () => {
  const w = await world();
  write(w, '.sit-answer', 'Half een antwoord');
  close(w);
  assert.equal(w.writes.length, 0);
  submit(w); await tick();
  ticks(w, 0, 1, 2);
  close(w); w.leave();
  assert.equal(w.writes.length, 0);
});

test('an empty answer is not sent', async () => {
  const w = await world();
  write(w, '.sit-answer', '   ');
  submit(w); await tick();
  assert.equal(all(w.root, '.rubric-line').length, 0);
  assert.ok(w.root.querySelector('.sit-answer'));
  w.leave();
});

test('push-back: two replies, the points at the end, no XP and no session; closing early stores nothing', async () => {
  const w = await world();
  await answer(w, 1);
  const scored = w.app.state;
  openPushback(w); await tick();
  assert.ok(w.root.textContent.includes(w.lesson.situation.pushback.lines[0]));
  write(w, '.pb-answer', '  ');
  reply(w); await tick();
  assert.ok(!w.root.textContent.includes(w.lesson.situation.pushback.lines[1]), 'an empty reply is not sent');
  write(w, '.pb-answer', 'Laat me de cijfers zien.');
  reply(w); await tick();
  assert.ok(w.root.textContent.includes(w.lesson.situation.pushback.lines[1]));
  write(w, '.pb-answer', 'Een week kijken.');
  reply(w); await tick();
  assert.equal(w.writes.length, 1, 'nothing of the push-back before its points');
  ticks(w, 0, 2);
  check(w); await tick();
  assert.equal(w.writes.length, 2);
  assert.deepEqual(bare(w.app.state), bare(applyPushback(scored, { subject: 'pm', lessonId: LESSON, pts: 2 }, 1)));
  assert.equal(w.app.state.xp, scored.xp);
  assert.ok(w.root.textContent.includes(w.lesson.situation.pushback.model));
  w.leave();
});

test('going on without a choice stores nothing: zero points take a tap on "Geen van deze"', async () => {
  const before = applySituation(defaultState(), { subject: 'pm', lessonId: LESSON, pts: 3 }, TODAY, 1).state;
  const w = await world(before);
  write(w, '.sit-answer', 'Een antwoord');
  submit(w); await tick();
  check(w);
  assert.equal(w.writes.length, 0, 'nothing chosen: nothing stored, his 3 stays');
  assert.ok(!w.root.querySelector('.sit-result').textContent.includes(w.lesson.situation.model), 'and no model answer');
  ticks(w, 1); ticks(w, 1); // on and off again
  check(w);
  assert.equal(w.writes.length, 0);
  none(w);
  ticks(w, 0); // a point takes the "none" off
  assert.equal(all(w.root, '.rubric-none').at(-1).getAttribute('aria-pressed'), 'false');
  none(w);
  assert.deepEqual(all(w.root, '.rubric-line').map((b) => b.getAttribute('aria-pressed')), ['false', 'false', 'false']);
  check(w); check(w);
  assert.equal(w.writes.length, 1);
  assert.equal(w.app.state.courses.pm.lessons[LESSON].situation.pts, 0);
  // the same on the push-back
  openPushback(w); await tick();
  for (const text of ['Een.', 'Twee.']) { write(w, '.pb-answer', text); reply(w); await tick(); }
  check(w);
  assert.equal(w.writes.length, 1);
  none(w); check(w); check(w);
  assert.equal(w.writes.length, 2);
  assert.equal(w.app.state.courses.pm.lessons[LESSON].pushback.pts, 0);
  w.leave();
});

test('while he ticks himself, what was asked and all he answered stand on the card', async () => {
  const w = await world();
  await answer(w, 1);
  const back = () => all(w.root, '.sit-card').filter((c) => c.querySelector('.fc-back') && c.querySelector('.sit-rubric')).at(-1).textContent;
  assert.ok(back().includes(w.lesson.situation.ask));
  openPushback(w); await tick();
  for (const text of ['Eerste reactie.', 'Tweede reactie.']) { write(w, '.pb-answer', text); reply(w); await tick(); }
  for (const text of ['Eerste reactie.', 'Tweede reactie.', w.lesson.situation.pushback.lines[1]]) assert.ok(back().includes(text), text);
  w.leave();
});

test('the situation text and his answer are never markup', async () => {
  const w = await world();
  write(w, '.sit-answer', '<b>vet</b>');
  submit(w); await tick();
  assert.ok(w.root.textContent.includes('<b>vet</b>'));
  assert.equal(all(w.root, 'b').length, 0);
  w.leave();
});

const { renderPiece } = await import('../src/ui/spokencheck.js');

test('the final recording: nothing before the rating; the rating is stored at the tap, one write each', async () => {
  const before = defaultState();
  const writes = [];
  const app = { t, lang: 'nl', state: before, setState(s) { writes.push(s); this.state = s; }, go() {}, today: () => TODAY, openModule: (s, m) => loadModule(s, m, 'nl') };
  const root = document.createElement('div');
  const leave = renderPiece(app, { subject: 'speak', moduleId: 'speak.words' }, root);
  await tick(); await tick();
  press(root, t('voiceSaidIt'));
  for (const i of [0, 1, 2]) all(root, '.check-true')[i].click();
  assert.equal(writes.length, 0, 'the take without a microphone and the self-check store nothing');
  const rate = (n) => all(root, 'button').find((b) => b.getAttribute('aria-label') === t('spokenRatingN', n)).click();
  rate(4);
  assert.equal(writes.length, 1, 'stored at the tap');
  assert.deepEqual(bare(app.state), bare(awardFlair(setSpoken(before, 'speak.words', 4, 1), 1).state));
  leave();
});

test('the final recording: the task is one tap away on the turned card', async () => {
  const app = { t, lang: 'nl', state: defaultState(), setState(s) { this.state = s; }, go() {}, today: () => TODAY, openModule: (s, m) => loadModule(s, m, 'nl') };
  const root = document.createElement('div');
  const leave = renderPiece(app, { subject: 'speak', moduleId: 'speak.words' }, root);
  await tick(); await tick();
  press(root, t('voiceSaidIt'));
  const recall = root.querySelector('.spoken-recall');
  assert.equal(recall.hidden, true);
  root.querySelector('.spoken-task-btn').click();
  assert.equal(recall.hidden, false);
  assert.equal(recall.textContent, (await loadModule('speak', 'speak.words', 'nl')).setPiece.task);
  assert.equal(root.querySelector('.spoken-task-btn').getAttribute('aria-expanded'), 'true');
  root.querySelector('.spoken-task-btn').click();
  assert.equal(recall.hidden, true);
  leave();
});
