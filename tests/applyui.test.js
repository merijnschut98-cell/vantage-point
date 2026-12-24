// "Heb je het gebruikt?" on screen: three cards (design 2026-12-24-everything-in-cards, 3.3).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { addPlan } from '../src/core/course.js';
import { loadModule } from '../src/content/courses/index.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); // the turn is there at once
const { renderApply } = await import('../src/ui/apply.js');
const full = await loadModule('eng', 'eng.flow', 'nl');
const lesson = full.lessons[0];
const tick = () => new Promise((r) => setTimeout(r, 0));
const PLAN = '<b>Als de planner</b> belt, vraag ik eerst hoe de takt is berekend.';

function make({ lang = 'nl', open = () => Promise.resolve(full), lessonId = lesson.id } = {}) {
  const state = addPlan(defaultState(), { subject: 'eng', lessonId, text: PLAN }, '2026-11-02', 'p1');
  const calls = [];
  const app = { t: translator(lang), lang, state, navSeq: 1, writes: 0, today: () => '2026-11-04', setState(s) { if (s !== this.state) this.writes += 1; this.state = s; }, go: (s) => calls.push(s), openModule: open };
  const root = document.createElement('div');
  const stop = renderApply(app, { subject: 'eng', planId: 'p1' }, root);
  const top = () => root.querySelector('.deck-top');
  return {
    app, calls, root, stop, top,
    plan: () => app.state.courses.eng.plans[0],
    choice: (i) => top().querySelectorAll('.apply-opts .opt')[i],
    note: () => root.querySelector('.apply-note'),
    next: () => top().querySelector('.reel-next'),
    type(text) { this.note().value = text; },
    close: () => root.querySelector('.round-top .icon-btn').click(),
  };
}
const settle = async () => { await tick(); await tick(); };
const answer = (c) => {
  const q = lesson.recall.find((x) => x.q === c.top().querySelector('.quiz-q').textContent);
  [...c.top().querySelectorAll('.opt')].find((o) => o.textContent === q.answer).click();
};

test('the plan is a card with three taps and a quiet later; nothing filled, the plan as plain text', () => {
  const c = make();
  assert.equal(c.top().querySelector('.plan-text').textContent, PLAN);
  assert.equal(c.top().querySelector('b'), null);
  assert.equal(c.top().querySelectorAll('.apply-opts .opt').length, 3);
  assert.ok(c.top().querySelector('.apply-later'));
  assert.equal(c.root.querySelector('.btn-primary'), null);
  assert.equal(c.note(), null, 'the note is on the back');
  assert.equal(c.next().hidden, true);
  c.stop();
});

test('the choice is stored at the tap and the card turns; a second tap changes nothing', async () => {
  const c = make();
  const [yes, partly] = [c.choice(0), c.choice(1)];
  partly.click();
  assert.equal(c.plan().outcome.used, 'partly');
  assert.equal(c.plan().outcome.note, '');
  const writes = c.app.writes;
  partly.click();
  yes.click();
  assert.equal(c.app.writes, writes);
  assert.equal(c.plan().outcome.used, 'partly');
  assert.ok(c.top().querySelector('.fc-back'));
  assert.ok(c.top().querySelector('.fc-title').textContent.includes('Deels'));
  assert.ok(c.note());
  assert.equal(c.top().querySelector('.apply-later'), null);
  await settle();
  assert.equal(c.next().hidden, false);
  c.stop();
});

test('"Vraag het later" stores no answer and asks again later, as leaving does', () => {
  const c = make();
  c.top().querySelector('.apply-later').click();
  assert.deepEqual(c.calls, ['home']);
  c.stop(); // what app.go does
  assert.equal(c.plan().outcome, null);
  assert.equal(c.plan().asked, 1);
});

test('the note is added once, when he moves on; then the question card, then done', async () => {
  const c = make();
  c.choice(0).click();
  await settle();
  c.type('  Ging  goed ');
  assert.equal(c.plan().outcome.note, '', 'not while he types');
  c.next().click();
  assert.equal(c.plan().outcome.note, 'Ging goed');
  assert.equal(c.note().readOnly, true);
  assert.ok(c.top().querySelector('.quiz-q'));
  const writes = c.app.writes;
  c.top().querySelector('.reel-prev').click();
  c.next().click();
  assert.equal(c.app.writes, writes, 'back and on stores nothing again');
  answer(c);
  assert.equal(Object.keys(c.app.state.courseReviews).length, 1);
  assert.equal(c.app.state.xp, 0);
  c.next().click();
  assert.ok(c.top().classList.contains('apply-done'));
  assert.equal(c.root.querySelector('.btn-primary'), null);
  c.top().querySelector('.due-back').click();
  c.stop();
  assert.equal(c.plan().outcome.note, 'Ging goed');
  assert.equal(c.plan().outcome.used, 'yes');
});

test('leaving on the back keeps the choice and the typed line', async () => {
  const c = make();
  c.choice(2).click();
  c.type('Morgen');
  c.close();
  assert.deepEqual(c.calls, ['home']);
  c.stop();
  assert.equal(c.plan().outcome.used, 'no');
  assert.equal(c.plan().outcome.note, 'Morgen');
  assert.equal(c.plan().asked, 0);
});

test('after the answer the cross shows the done card first', async () => {
  const c = make();
  c.choice(0).click();
  await settle();
  c.next().click();
  answer(c);
  c.close();
  assert.deepEqual(c.calls, []);
  assert.ok(c.top().classList.contains('apply-done'));
  c.close();
  assert.deepEqual(c.calls, ['home']);
  c.stop();
});

test('no question to ask (the module does not load): the done card is the next card, with no empty one between', async () => {
  const c = make({ open: () => Promise.reject(new Error('offline')) });
  c.choice(0).click();
  await settle();
  c.type('Toch gedaan');
  c.next().click();
  assert.ok(c.top().classList.contains('apply-done'));
  assert.equal(c.plan().outcome.note, 'Toch gedaan');
  c.top().querySelector('.reel-prev').click();
  assert.ok(c.top().querySelector('.fc-back'));
  c.stop();
});

test('in English', () => {
  const c = make({ lang: 'en' });
  c.choice(1).click();
  assert.equal(c.top().querySelector('.fc-title').textContent, 'You chose: Partly');
  c.stop();
});
