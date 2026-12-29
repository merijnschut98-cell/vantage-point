// A lesson without micro lessons on the lesson deck (step 13 of the cards plan): one stretch, no trail, and the line
// above it shows the steps. What it stores is in the last tests below.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); // a card turns at once
const { renderLesson } = await import('../src/ui/lesson.js');
const { reelOn } = await import('../src/core/reel.js');
const { applyLesson } = await import('../src/core/course.js');

const t = translator('nl');
const ID = 'eng.plain.a';
const mc = (n) => ({ q: `Vraag ${n}?`, options: ['goed', 'fout een', 'fout twee', 'fout drie'], answer: 'goed', why: 'Daarom.' });
const lessonOf = (over = {}) => ({
  id: ID, title: 'Heel', gist: 'De kern.', pre: [{ q: 'Wat gok je?', options: ['goed', 'b', 'c', 'd'], answer: 'goed', why: 'w' }],
  teach: ['Blok een.', 'Blok twee.'], example: { kind: 'worked', text: 'Een voorbeeld.' }, said: 'Zeg het zo.',
  recall: [1, 2, 3, 4].map(mc), practice: [], terms: [], ...over,
});
const stops = [];
afterEach(() => { while (stops.length) stops.pop()(); });
const tick = () => new Promise((r) => setTimeout(r, 0));
async function open({ lesson = lessonOf(), state = defaultState() } = {}) {
  const calls = [];
  const mod = { lessons: [lesson], glossary: [] };
  const app = {
    t, lang: 'nl', state, navSeq: 1, today: () => '2026-12-29', go: (...a) => calls.push(a), setSubject() {}, startSayIt() {},
    setState(s) { this.state = s; }, openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod),
  };
  const root = document.createElement('div');
  stops.push(renderLesson(app, { subject: 'eng', moduleId: 'eng.plain', lessonId: ID }, root));
  await tick();
  return { app, root, calls, top: () => root.querySelector('.deck-top') };
}
const key = (k) => document.dispatchEvent('keydown', { key: k });
const segs = (root) => [...root.querySelectorAll('.part-bar li')].map((l) => l.className.replace('part part-', ''));
const opt = (card, text) => [...card.querySelectorAll('.opt')].find((o) => o.textContent === text);
const guess = (w) => { w.top().querySelector('.opt').click(); key('ArrowRight'); };
function answerAll(w) { for (let i = 0; i < 12 && w.top().querySelector('.fc-front .quiz-q'); i++) { opt(w.top(), 'goed').click(); key('ArrowRight'); } }

test('it opens on its first card, without a trail, and the cross leaves', async () => {
  const w = await open();
  assert.equal(w.root.querySelector('.lesson-trail'), null);
  assert.ok(w.top().classList.contains('pre-card'));
  assert.equal(w.root.querySelectorAll('.reel-card').length, 6, 'guess, two blocks, the example, the questions, the end');
  w.root.querySelector('.icon-btn').click();
  assert.equal(w.calls.length, 1);
  assert.equal(w.calls[0][0], 'home');
});

test('the line above the deck shows the steps, fills as he goes, and a step he had takes him back', async () => {
  const w = await open();
  const bar = () => w.root.querySelector('.part-bar');
  assert.equal(bar().getAttribute('aria-label'), t('stepsLabel'));
  assert.deepEqual(segs(w.root), ['current', 'todo', 'todo', 'todo']);
  assert.ok(w.root.querySelector('.reel-place').textContent.includes(t('step_guess')));
  guess(w);
  assert.deepEqual(segs(w.root), ['done', 'current', 'todo', 'todo']);
  key('ArrowRight');
  assert.deepEqual(segs(w.root), ['done', 'current', 'todo', 'todo'], 'the second block is the same step');
  key('ArrowRight');
  assert.deepEqual(segs(w.root), ['done', 'done', 'current', 'todo']);
  const back = w.root.querySelectorAll('button.part-jump');
  assert.deepEqual([...back].map((b) => b.getAttribute('aria-label')), [t('stepGoTo', t('step_guess')), t('stepGoTo', t('step_read'))]);
  back[1].click();
  assert.ok(w.top().classList.contains('teach-card'));
  assert.ok(w.top().textContent.includes('Blok een.'));
  assert.deepEqual(segs(w.root), ['done', 'current', 'todo', 'todo']);
});

test('the guess and the questions hold him until he has answered; the last card is the end', async () => {
  const w = await open();
  key('ArrowRight');
  assert.ok(w.top().classList.contains('pre-card'), 'guess first');
  guess(w);
  for (let i = 0; i < 3; i++) key('ArrowRight');
  assert.ok(w.top().classList.contains('quiz-pane'));
  key('ArrowRight');
  assert.ok(w.top().classList.contains('quiz-pane'), 'answer first');
  answerAll(w);
  assert.ok(w.top().querySelector('.lesson-done'));
  assert.deepEqual(segs(w.root), ['done', 'done', 'done', 'done']);
  assert.ok(w.top().textContent.includes('+20 XP'));
  assert.ok(w.app.state.courses.eng.lessons[ID].passed);
});

test('a question turns its card after the answer; no XP is promised per card and nothing is repeated at the end', async () => {
  const w = await open();
  guess(w);
  for (let i = 0; i < 3; i++) key('ArrowRight');
  const card = w.top();
  assert.equal(card.querySelector('.fc-front').textContent.includes('XP'), false);
  opt(card, 'fout een').click();
  assert.ok(card.querySelector('.fc-front'), 'a wrong tap leaves the card on its front');
  opt(card, 'goed').click();
  assert.ok(card.querySelector('.fc-back'));
  assert.equal(card.querySelector('.fc-back').textContent.includes('XP'), false);
  key('ArrowRight');
  answerAll(w);
  assert.ok(w.top().querySelector('.lesson-done'), 'no repeat card after a miss');
  assert.equal(w.app.state.courses.eng.lessons[ID].again, undefined);
  assert.equal(w.app.state.courses.eng.lessons[ID].parts, undefined);
});

test('"Snap ik niet" is not offered: its tap is kept per micro lesson', async () => {
  const w = await open();
  guess(w);
  assert.equal(w.root.querySelector('.help'), null);
  assert.equal(w.app.state.unclear && Object.keys(w.app.state.unclear).length || 0, 0);
});

test('a faded example turns on "Draai om", with what closes the lesson on its back', async () => {
  const w = await open({ lesson: lessonOf({ example: { kind: 'faded', text: 'De piek.', ask: 'Wat nu?', reveal: 'Spreiden.' } }) });
  guess(w); key('ArrowRight'); key('ArrowRight');
  assert.ok(w.top().classList.contains('example-card'));
  key('ArrowRight');
  assert.ok(w.top().classList.contains('example-card'), 'first his own idea');
  assert.equal(w.top().querySelector('.said'), null);
  w.top().querySelector('.fc-turn').click();
  assert.ok(w.top().querySelector('.fc-back').textContent.includes('Spreiden.'));
  assert.ok(w.top().querySelector('.said'));
  key('ArrowRight');
  assert.ok(w.top().classList.contains('quiz-pane'));
});

test('a passed lesson plays again and adds no XP; no level-up is made for its module', async () => {
  const state = defaultState();
  state.courses.eng.lessons = { [ID]: { opened: 1, passed: 5, read: 5 } };
  const w = await open({ state });
  assert.ok(w.top().classList.contains('pre-card'));
  guess(w);
  for (let i = 0; i < 3; i++) key('ArrowRight');
  answerAll(w);
  assert.ok(w.top().querySelector('.lesson-done').textContent.includes(t('lessonRetake')));
  assert.equal(w.app.state.xp, 0);
  assert.equal(reelOn('pm.perform'), false, 'on the deck, but the home card and the level-up stay as they were');
});

test('text is shown as text, also when it looks like HTML', async () => {
  const bad = '<img src=x onerror=alert(1)>';
  const w = await open({ lesson: lessonOf({ gist: bad, teach: [bad], pre: [{ q: bad, options: [bad, 'b', 'c', 'd'], answer: 'b', why: 'w' }] }) });
  assert.ok(w.top().querySelector('.quiz-q').textContent.includes(bad));
  w.top().querySelector('.opt').click();
  assert.equal(w.top().querySelector('.fc-answer').textContent, bad, 'his guess');
  key('ArrowRight');
  assert.ok(w.top().textContent.includes(bad));
  assert.equal([...w.root.querySelectorAll('img')].some((i) => i.getAttribute('onerror')), false);
});

// A lesson of its own, so this rule stays when pm.perform has gone. (Until wave 1 tests/lessonstored.test.js also held it against
// the old screen, with the lessons pm.perform had then.)
test('what is stored is applyLesson with his first tries, once, at the last answer; fields it does not know stay', async () => {
  const realNow = Date.now;
  Date.now = () => Date.UTC(2026, 11, 29, 10);
  try {
    for (const [name, rec] of [['new', { opened: Date.now() }], ['an older record', { opened: 1, passed: 5, read: 5, perfect: 5, later: { x: 1 } }]]) {
      const state = defaultState();
      state.courses.eng.lessons = { [ID]: rec };
      const w = await open({ state });
      guess(w);
      for (let i = 0; i < 3; i++) key('ArrowRight');
      const before = w.app.state;
      const firstTry = {};
      const sure = {};
      for (let n = 0; n < 12 && w.top().querySelector('.fc-front .quiz-q'); n++) {
        assert.deepEqual(w.app.state, before, `${name}: nothing is stored before the last answer`);
        const text = w.top().querySelector('.fc-front .quiz-q').textContent;
        const r = lessonOf().recall.findIndex((q) => q.q === text);
        const id = r < 0 ? `${ID}#p0` : `${ID}#r${r}`;
        firstTry[id] = r !== 1;
        sure[id] = true;
        if (r === 1) opt(w.top(), 'fout een').click();
        opt(w.top(), 'goed').click();
        if (w.app.state === before) key('ArrowRight');
      }
      const want = applyLesson(before, { subject: 'eng', lessonId: ID, firstTry, sure, lang: 'nl' }, '2026-12-29', Date.now()).state;
      assert.deepEqual(w.app.state, want, `${name}: stored while the last card still turns`);
      assert.deepEqual(w.app.state.courses.eng.lessons[ID].later, rec.later);
      const stored = w.app.state;
      for (let i = 0; i < 3; i++) key('ArrowRight');
      for (let i = 0; i < 4; i++) key('ArrowLeft');
      for (let i = 0; i < 4; i++) key('ArrowRight');
      assert.equal(w.app.state, stored, `${name}: going back and on adds nothing`);
    }
  } finally { Date.now = realNow; }
});
