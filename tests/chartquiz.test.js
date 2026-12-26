// Charts on the question screens: src/ui/quiz.js, src/ui/flashquiz.js, src/ui/practicetest.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { CHARTS } from './fixtures/charts.js';
import { withCharts } from '../src/core/chart.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, PART_IDS, sampleModule } from './fixtures/micro-sample.js';

const { FakeElement } = installFakeDom();
const { renderQuiz } = await import('../src/ui/quiz.js');
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
const { renderLesson } = await import('../src/ui/lesson.js');
const { DECK_OFF } = await import('../src/core/reel.js');
const t = translator('nl');
const app = () => ({ t, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-22', go() {}, setState(s) { this.state = s; } });
const base = { q: 'Vraag', why: 'w', chart: 'm.x.choose', chartPic: CHARTS.choose };
const KINDS = {
  mc: { ...base, id: 'm.x#b1', options: ['A', 'B', 'C', 'D'], answer: 'A' },
  best: { ...base, id: 'm.x#b2', kind: 'best', options: ['A', 'B', 'C', 'D'], answer: 'A', close: 'B' },
  all: { ...base, id: 'm.x#b3', kind: 'all', options: ['een', 'twee', 'drie', 'vier'], answers: ['een', 'drie'] },
  order: { ...base, id: 'm.x#b4', kind: 'order', items: ['een', 'twee', 'drie'] },
  match: { ...base, id: 'm.x#b5', kind: 'match', pairs: [['a', 'b'], ['c', 'd'], ['e', 'f']] },
};

for (const [kind, q] of Object.entries(KINDS)) test(`${kind}: the chart is on the question in the quiz and on the card`, () => {
  for (const draw of [renderQuiz, renderFlashQuiz]) {
    const box = document.createElement('div');
    draw(app(), { questions: [q], onDone() {} }, box);
    const svg = box.querySelector('.quiz-card svg');
    assert.equal(svg.getAttribute('aria-label'), t('chartInQuestion'));
    assert.equal(box.querySelectorAll('.quiz-card .sr p').length, 5, 'title and four panels as text');
    assert.equal(box.querySelector('.chart-numbers'), null, 'no fold before the answer');
  }
});

test('a question without a chart is drawn as before', () => {
  const { chart, chartPic, ...plain } = KINDS.mc;
  const box = document.createElement('div');
  renderQuiz(app(), { questions: [plain], onDone() {} }, box);
  assert.equal(box.querySelector('svg.chart-svg'), null);
});

test('the review shows the chart again in a fold', () => {
  const box = document.createElement('div');
  renderQuiz(app(), { questions: [KINDS.mc], onePass: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[1].click();
  assert.equal(box.querySelector('.quiz-review summary').textContent, t('chartAgain'));
  assert.ok(box.querySelector('.quiz-review svg.chart-svg'));
});

test('in the repeat series the letters stay in order', () => {
  const box = document.createElement('div');
  renderFlashQuiz(app(), { questions: [KINDS.mc], series: true, onDone() {} }, box);
  assert.deepEqual([...box.querySelectorAll('.opt')].map((b) => b.textContent), ['A', 'B', 'C', 'D']);
});

test('the lesson puts the chart on every list of questions it asks', () => {
  const src = readFileSync(new URL('../src/ui/lesson.js', import.meta.url), 'utf8').split('export function renderLesson')[1];
  assert.equal((src.match(/partQuizFor\(/g) || []).length, 2);
  assert.equal((src.match(/charted\(partQuizFor\(/g) || []).length, 2);
  assert.equal((src.match(/lessonCards\(/g) || []).length, 2);
  assert.equal((src.match(/charted\(lessonCards\(/g) || []).length, 2, 'the repeat series and its count on the trail');
});

test('nothing in the chart\'s markup says which option is right', () => {
  const q = { ...base, id: 'm.x#b6', options: ['Begin bij nul', 'Een kleur', 'Een titel', 'Een team'], answer: 'Begin bij nul', chart: 'm.x.cut', chartPic: CHARTS.mislead };
  const box = document.createElement('div');
  renderQuiz(app(), { questions: [q], onDone() {} }, box);
  const seen = [];
  const walk = (n) => { if (!n || !n.tagName) return; seen.push(n.textContent, ...['id', 'class', 'aria-label', 'data-answer', 'title'].map((a) => n.getAttribute(a) || '')); [...n.children].forEach(walk); };
  walk(box.querySelector('figure.chart'));
  assert.ok(seen.length > 20);
  assert.ok(!seen.some((s) => String(s).includes(q.answer)));
});

test('the next card opens at its top, also after scrolling down on the back of the one before', async () => {
  const box = document.createElement('div');
  const card = document.createElement('section');
  card.className = 'reel-card';
  const reel = document.createElement('div');
  reel.className = 'reel';
  card.append(box);
  reel.append(card);
  const quiz = renderFlashQuiz(app(), { questions: [KINDS.mc, { ...KINDS.mc, id: 'm.x#b7' }], onDone() {} }, box);
  box.querySelector('.opt').click();
  await new Promise((r) => setTimeout(r, 900));
  assert.ok(box.querySelector('.fc-back'));
  card.scrollTop = 240; // the fold with the chart is open and the learner is at the Verder button
  reel.scrollTop = 30;
  assert.equal(quiz.next(), true);
  assert.deepEqual([card.scrollTop, reel.scrollTop], [0, 0]);
});

// ---- a chart that did not load, and the focus after Verder (perf wiring, F6) ----
const plainMc = { q: 'Zonder grafiek', why: 'w', id: 'm.x#c9', options: ['A', 'B', 'C', 'D'], answer: 'A' };

test('a quiz whose only question lost its chart asks nothing and reports nothing wrong', () => {
  const done = [];
  const box = document.createElement('div');
  renderQuiz(app(), { questions: withCharts([KINDS.mc], {}), onDone: (firstTry, sure) => done.push([firstTry, sure]) }, box);
  assert.deepEqual(done, [[{}, {}]]);
  assert.equal(box.querySelector('.quiz-card'), null);
});

test('a quiz of a lost chart question and a plain one asks one question', () => {
  const box = document.createElement('div');
  renderQuiz(app(), { questions: withCharts([KINDS.mc, plainMc], {}), onDone() {} }, box);
  assert.equal(box.querySelector('.quiz-progress').textContent, '1/1');
  assert.equal(box.querySelector('.quiz-q').textContent, plainMc.q);
});

test('a part with only a chart question, pictures not loaded: read, nothing scheduled, no throw', async () => {
  const mod = normaliseModule(sampleModule('nl', (l) => { delete l.pre; l.practice[0].chart = 'eng.power.not-there'; l.parts[0].ask = ['c0']; }));
  const a = { ...app(), setSubject() {}, openModule: async () => mod, openModuleTerms: async () => mod, startSayIt() {} };
  const root = document.createElement('div');
  DECK_OFF.push('eng.power'); // the step-by-step flow, which still serves a module without a deck
  const stop = renderLesson(a, { subject: 'eng', moduleId: 'eng.power', lessonId: LESSON_ID }, root);
  try {
    await new Promise((r) => setTimeout(r, 50));
    for (let i = 0; i < 8 && !root.querySelector('.part-finish'); i += 1) [...root.querySelectorAll('.btn-primary')].at(-1).click();
    assert.ok(root.querySelector('.part-finish'), 'the part is finished, on to the next one');
    assert.deepEqual(a.state.courseReviews, {});
    const rec = a.state.courses.eng.lessons[LESSON_ID];
    assert.deepEqual(Object.keys(rec.parts), [PART_IDS[0]]);
    assert.equal(rec.parts[PART_IDS[0]].ok, false, 'no flawless mark for a question not asked');
    assert.equal(rec.passed, undefined);
  } finally { if (typeof stop === 'function') stop();  DECK_OFF.length = 0; }
});

test('the same on the deck: the question card is open, nothing scheduled, on to the next micro lesson', async () => {
  const mod = normaliseModule(sampleModule('nl', (l) => { delete l.pre; l.practice[0].chart = 'eng.power.not-there'; l.parts[0].ask = ['c0']; }));
  const a = { ...app(), setSubject() {}, openModule: async () => mod, openModuleTerms: async () => mod, startSayIt() {} };
  const root = document.createElement('div');
  const stop = renderLesson(a, { subject: 'eng', moduleId: 'eng.power', lessonId: LESSON_ID }, root);
  try {
    await new Promise((r) => setTimeout(r, 50));
    root.querySelector('.trail-go').click();
    const cards = [...root.querySelectorAll('.reel-card')];
    const cur = () => cards.find((c) => c.getAttribute('aria-hidden') == null);
    for (let i = 0; i < 8 && !cur().classList.contains('quiz-pane'); i += 1) cur().querySelector('.reel-next').click();
    const quiz = cur();
    assert.ok(quiz.classList.contains('quiz-pane'));
    assert.equal(quiz.querySelector('.reel-next').hidden, false, 'not locked on a question that is not there');
    assert.deepEqual(a.state.courseReviews, {});
    const rec = a.state.courses.eng.lessons[LESSON_ID];
    assert.deepEqual(Object.keys(rec.parts), [PART_IDS[0]]);
    assert.equal(rec.parts[PART_IDS[0]].ok, false);
    quiz.querySelector('.reel-next').click();
    assert.notEqual(cur(), quiz);
  } finally { if (typeof stop === 'function') stop(); }
});

// A two-card series, the first card answered; `focus` is put where the test wants it just before next().
async function atBack() {
  const box = document.createElement('div');
  const quiz = renderFlashQuiz(app(), { questions: [KINDS.mc, { ...KINDS.mc, id: 'm.x#b8' }], onDone() {} }, box);
  box.querySelector('.opt').click();
  await new Promise((r) => setTimeout(r, 900));
  assert.ok(box.querySelector('.fc-back'));
  return { box, quiz };
}
async function withFocus(fn) {
  const old = FakeElement.prototype.focus;
  FakeElement.prototype.focus = function focus() { document.activeElement = this; };
  document.body = document.createElement('body');
  try { await fn(); } finally { FakeElement.prototype.focus = old; delete document.body; document.activeElement = null; }
}

test('after Verder the focus goes from the body, a removed or a hidden element to the new question', () => withFocus(async () => {
  for (const where of ['body', 'removed', 'hidden']) {
    const { box, quiz } = await atBack();
    if (where === 'body') document.activeElement = document.body;
    else {
      const el = document.createElement('button');
      if (where === 'removed') Object.defineProperty(el, 'isConnected', { value: false });
      else { el.setAttribute('hidden', ''); }
      document.activeElement = el;
    }
    assert.equal(quiz.next(), true);
    const q = box.querySelector('.quiz-q');
    assert.equal(document.activeElement, q, where);
    assert.equal(q.getAttribute('tabindex'), '-1');
  }
}));

test('after Verder the focus stays on a button that is still there', () => withFocus(async () => {
  const { box, quiz } = await atBack();
  const btn = document.createElement('button');
  box.append(btn);
  btn.focus();
  assert.equal(quiz.next(), true);
  assert.equal(document.activeElement, btn);
}));
