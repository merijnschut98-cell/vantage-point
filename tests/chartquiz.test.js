// Charts on the question screens: src/ui/quiz.js, src/ui/flashquiz.js, src/ui/practicetest.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { CHARTS } from './fixtures/charts.js';

installFakeDom();
const { renderQuiz } = await import('../src/ui/quiz.js');
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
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
