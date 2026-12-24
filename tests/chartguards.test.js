// Guards of the chart questions that the other two files leave open.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { CHARTS } from './fixtures/charts.js';
import { meta, lessons, bankEn, bankNl, blueprint } from './fixtures/bank/tiny.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { checkChartQuestion, withCharts } from '../src/core/chart.js';
import { checkModulePictures, checkQuestion } from '../src/content/courses/validate.js';
import { bankProblems, checkBank, checkModuleBank } from '../src/content/courses/validatebank.js';
import { MODULES, loadPictures, normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, sampleModule } from './fixtures/micro-sample.js';
import { buildGenRequest } from '../src/core/testgen.js';

installFakeDom();
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
const { renderLesson } = await import('../src/ui/lesson.js');
const { CONFIRM_MS, FLIP_MS } = await import('../src/ui/flashcard.js');
const { DECK_OFF } = await import('../src/core/reel.js');
const pictures = { 'm.x.cut': CHARTS.mislead, 'm.x.fore': CHARTS.fore, 'm.x.table': { kind: 'table' } };
const q = { q: 'x', why: 'w', options: ['a1', 'b1', 'c1', 'd1'], answer: 'a1', chart: 'm.x.cut' };
const errs = (x, lang = 'en', pics = pictures) => { const out = []; checkChartQuestion(x, pics, lang, 'q', out); return out; };
const banks = (chart) => [bankEn, bankNl].map((b) => { const c = structuredClone(b); c.items.find((x) => x.id === 'b1').chart = chart; return c; });

test('a num question has no chart; a mark may not hold the answer; panels are read in the own language', () => {
  assert.deepEqual(errs({ kind: 'num', q: 'x', number: 1, chart: 'm.x.cut' }), ['q: a num question may not have a chart']);
  const mark = CHARTS.fore.marks[0].label.en;
  assert.equal(errs({ ...q, options: [mark, 'b', 'c', 'd'], answer: mark, chart: 'm.x.fore' }).length, 1);
  const pic = structuredClone(CHARTS.choose);
  pic.panels[3].title.nl = 'X';
  assert.deepEqual(errs({ ...q, options: ['A', 'B', 'C', 'D'], answer: 'A' }, 'nl', { 'm.x.cut': pic }), ['q: option D has no panel titled D']);
  assert.deepEqual(errs(q, 'en', { 'm.x.cut': { kind: 'chart' } }), [], 'a broken chart is reported with its file, and nothing throws');
});
test('two options that are the same are refused with a chart too', () => {
  const out = []; checkQuestion({ ...q, options: ['a1', 'b1', 'b1'] }, 'q', out);
  assert.deepEqual(out, ['q: options must be distinct']);
});
test('the module check looks at the practice questions of both languages, also without a picture file', () => {
  const mod = (chart) => ({ lessons: [{ id: 'm.x.a', teach: ['t'], practice: [{ ...q, chart }] }] });
  for (const pics of [pictures, null]) assert.equal(checkModulePictures(mod('m.x.none'), mod('m.x.none'), pics, 'm.x').filter((e) => e.includes('is not a chart in the module')).length, 2);
});
test('the bank check looks at both languages, at the charts of practice questions, and gets the pictures', async () => {
  const [en, nl] = banks('m.x.cut');
  const ls = structuredClone(lessons);
  for (const l of ['en', 'nl']) ls[l][0].practice = [{ ...q }];
  assert.equal(checkBank(en, nl, blueprint, meta, ls, pictures).errors.filter((e) => e.includes('which the lesson shows')).length, 2);
  const r = await checkModuleBank(meta, async (w) => ({ en, nl, blueprint })[w], async (l) => lessons[l], pictures);
  assert.deepEqual(r.errors, []);
});
test('a chart item is not an example for the model', () => {
  const [en] = banks('m.x.cut');
  for (const b of en.items) b.chart = 'm.x.cut';
  const topicId = en.items[0].topic;
  const body = JSON.parse(buildGenRequest({ meta, topicId, lessons: lessons.en, blueprint, bank: en, lang: 'en', model: 'x' }).messages[0].content);
  assert.deepEqual(body.exemplars, []);
});
test('withCharts leaves out a picture that is not a chart', () => assert.deepEqual(withCharts([{ ...q, chart: 'm.x.table' }], pictures), []));
test('the card: letters of a select-all stay in order in the series, and the back has the chart', async () => {
  const all = { id: 'm.x#c1', q: 'x', why: 'w', kind: 'all', options: ['A', 'B', 'C', 'D'], answers: ['A', 'C'], chart: 'c', chartPic: CHARTS.choose };
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), today: () => '2026-12-22' };
  const box = document.createElement('div');
  renderFlashQuiz(app, { questions: [all], series: true, onDone() {} }, box);
  assert.deepEqual([...box.querySelectorAll('.opt-text')].map((b) => b.textContent), ['A', 'B', 'C', 'D']);
  box.querySelectorAll('.opt')[0].click(); box.querySelectorAll('.opt')[2].click(); box.querySelector('.quiz-check').click();
  await new Promise((r) => setTimeout(r, CONFIRM_MS + FLIP_MS + 60));
  assert.ok(box.querySelector('.fc-back .chart-again'));
});
test('the bank command reads the picture file of the module', async () => {
  const id = 'eng.power';
  const pics = await loadPictures(id);
  const files = await Promise.all(['en', 'nl'].map(async (l) => (await import(`../src/content/courses/banks/${id}.${l}.js`)).default));
  const items = files.map((f) => f.items.find((x) => !x.kind || x.kind === 'mc'));
  pics[`${id}.guard`] = CHARTS.mislead;
  for (const x of items) x.chart = `${id}.guard`;
  try {
    assert.deepEqual((await bankProblems(MODULES.find((m) => m.id === id))).filter((e) => e.includes('is not a chart in the module')), []);
  } finally { delete pics[`${id}.guard`]; for (const x of items) delete x.chart; }
});
test('a lesson with a chart only in a question loads the picture file', async () => {
  const id = 'eng.power';
  const pics = await loadPictures(id);
  pics[`${id}.guard`] = CHARTS.fore;
  const mod = normaliseModule(sampleModule('nl', (l) => { delete l.pre; l.practice[0].chart = `${id}.guard`; l.parts[0].ask = ['c0']; }));
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-22', go() {}, setSubject() {}, setState(s) { this.state = s; }, openModule: async () => mod, openModuleTerms: async () => mod, startSayIt() {} };
  const root = document.createElement('div');
  DECK_OFF.push(id); // the step-by-step flow, which still serves a module without a deck
  const stop = renderLesson(app, { subject: 'eng', moduleId: id, lessonId: LESSON_ID }, root);
  try {
    await new Promise((r) => setTimeout(r, 50));
    for (let i = 0; i < 6 && !root.querySelector('.quiz-card'); i += 1) [...root.querySelectorAll('.btn-primary')].at(-1).click();
    assert.ok(root.querySelector('.quiz-card svg.chart-svg'), 'the question is asked, with its chart');
  } finally { DECK_OFF.length = 0; delete pics[`${id}.guard`]; if (typeof stop === 'function') stop(); }
});

test('the same on the deck: the question card shows its chart', async () => {
  const id = 'eng.power';
  const pics = await loadPictures(id);
  pics[`${id}.guard`] = CHARTS.fore;
  const mod = normaliseModule(sampleModule('nl', (l) => { delete l.pre; l.practice[0].chart = `${id}.guard`; l.parts[0].ask = ['c0']; }));
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-22', go() {}, setSubject() {}, setState(s) { this.state = s; }, openModule: async () => mod, openModuleTerms: async () => mod, startSayIt() {} };
  const root = document.createElement('div');
  const stop = renderLesson(app, { subject: 'eng', moduleId: id, lessonId: LESSON_ID }, root);
  try {
    await new Promise((r) => setTimeout(r, 50));
    root.querySelector('.trail-go').click();
    const cur = () => [...root.querySelectorAll('.reel-card')].find((c) => c.getAttribute('aria-hidden') == null);
    for (let i = 0; i < 8 && !cur().classList.contains('quiz-pane'); i += 1) cur().querySelector('.reel-next').click();
    assert.ok(cur().querySelector('.quiz-card svg.chart-svg'));
  } finally { delete pics[`${id}.guard`]; if (typeof stop === 'function') stop(); }
});
