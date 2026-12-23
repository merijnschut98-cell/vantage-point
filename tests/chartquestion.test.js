// Charts in questions: the checks (validate.js, validatebank.js) and the helpers in src/core/chart.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHARTS } from './fixtures/charts.js';
import { meta, lessons, bankEn, bankNl, blueprint } from './fixtures/bank/tiny.js';
import { checkQuestion, checkKindParity, checkLessonCharts, checkModulePictures } from '../src/content/courses/validate.js';
import { checkBank } from '../src/content/courses/validatebank.js';
import { checkChartQuestion, lettered, withCharts } from '../src/core/chart.js';
import { questionHint } from '../src/core/hint.js';
import { assembleSet, readSets } from '../src/core/testgen.js';
import { composeTest } from '../src/core/practicetest.js';

const pictures = { 'm.x.cut': CHARTS.mislead, 'm.x.choose': CHARTS.choose, 'm.x.line': CHARTS.fore, 'm.x.table': { kind: 'table' } };
const choose = { q: 'Which chart?', why: 'w', options: ['A', 'B', 'C', 'D'], answer: 'A', chart: 'm.x.choose' };
const repair = { q: 'What first?', why: 'w', options: ['Start the bars at zero', 'Add a warning', 'Use one colour', 'Show one team'], answer: 'Start the bars at zero', chart: 'm.x.cut' };
const errs = (q, pics = pictures) => { const out = []; checkChartQuestion(q, pics, 'en', 'q', out); return out; };

test('choose and repair questions pass; a question without a chart is not looked at', () => {
  for (const q of [choose, repair, { q: 'x' }]) assert.deepEqual(errs(q), []);
});

test('a chart that is missing, or is another kind of picture, is an error', () => {
  for (const id of ['m.x.none', 'm.x.table', null, { kind: 'chart' }]) assert.equal(errs({ ...repair, chart: id }).length, 1, String(id));
  assert.equal(errs(repair, null).length, 1);
});

test('letters and panels must match both ways', () => {
  assert.deepEqual(errs({ ...choose, chart: 'm.x.line' }), ['A', 'B', 'C', 'D'].map((o) => `q: option ${o} has no panel titled ${o}`));
  assert.deepEqual(errs({ ...choose, options: ['A', 'B', 'C'] }), ['q: panel D is not an option']);
});

test('a title or a mark that holds the answer is an error', () => {
  assert.deepEqual(errs({ ...repair, options: ['Axis from 70', 'b', 'c', 'd'], answer: 'Axis from 70' }), ['q: "Axis from 70" in the chart gives the answer away']);
});

test('typed kinds have no chart', () => {
  assert.deepEqual(errs({ kind: 'gap', q: 'x', text: 'a ___', accept: ['b'], chart: 'm.x.cut' }), ['q: a gap question may not have a chart']);
});

test('three options only with a chart', () => {
  const of = (q) => { const out = []; checkQuestion(q, 'q', out); return out; };
  const three = { ...choose, options: ['A', 'B', 'Both'] };
  assert.deepEqual(of(three), []);
  const { chart, ...plain } = three;
  assert.deepEqual(of(plain), ['q: needs 4 options']);
});

test('en and nl have the same chart and the same number of options', () => {
  const out = [];
  checkKindParity(choose, { ...choose, chart: 'm.x.cut', options: ['A', 'B', 'C'] }, 'q', out);
  assert.deepEqual(out, ['q: chart differs between en and nl', 'q: option counts differ between en and nl']);
});

test('pre and recall questions have no chart', () => {
  const out = [];
  checkLessonCharts({ id: 'l', pre: [repair], recall: [repair], practice: [repair] }, pictures, 'en', out);
  assert.deepEqual(out, ['en l pre 0: only a practice question may have a chart', 'en l recall 0: only a practice question may have a chart']);
});

test('a bank chart may not have the values of a lesson chart', () => {
  const [en, nl, ls] = [bankEn, bankNl, lessons].map((x) => structuredClone(x));
  for (const b of [en, nl]) b.items.find((x) => x.id === 'b1').chart = 'm.x.cut';
  assert.deepEqual(checkBank(en, nl, blueprint, meta, ls, pictures).errors, []);
  assert.ok(checkBank(en, nl, blueprint, meta, ls).errors.some((e) => e.includes('is not a chart in the module')));
  ls.en[0].pictures = [{ id: 'm.x.cut', after: 0, alt: 'x' }];
  assert.deepEqual(checkBank(en, nl, blueprint, meta, ls, pictures).errors, ['en bank b1: chart m.x.cut has the values of m.x.cut, which the lesson shows; change the numbers']);
});

test('withCharts puts the chart on the question and leaves out one that cannot be shown', () => {
  const plain = { id: 'p', q: 'x' };
  const got = withCharts([plain, { ...choose, id: 'c' }, { ...choose, id: 'gone', chart: 'm.x.none' }], pictures);
  assert.deepEqual(got.map((q) => q.id), ['p', 'c']);
  assert.equal(got[1].chartPic, CHARTS.choose);
  assert.deepEqual(withCharts([plain, choose], {}), [plain]);
});

test('letter options keep their order', () => {
  assert.equal(lettered(choose), true);
  assert.equal(lettered(repair), false);
  assert.equal(lettered({ options: ['A', 'B'] }), false, 'without a chart nothing changes');
});

test('the hint on a letter question strikes a wrong letter', () => {
  const hint = questionHint({ ...choose, id: 'm.x#b1' });
  assert.ok(['B', 'C', 'D'].includes(hint.strike));
});

test('an extra test never has a chart: not from the bank, not from storage', () => {
  const bank = structuredClone(bankEn);
  const topicId = bank.items[0].topic;
  for (const b of bank.items) b.chart = 'm.x.cut';
  assert.equal(assembleSet({ kept: [], meta, topicId, bank }).items.length, 0);
  const item = { id: 'a#g1', q: 'q', why: 'w', options: ['a', 'b', 'c', 'd'], answer: 'a' };
  const store = (extra) => ({ getItem: () => JSON.stringify({ k: [{ id: 's', ts: 1, items: [{ ...item, ...extra }] }] }) });
  assert.equal(readSets(store({}), 'k').length, 1);
  assert.equal(readSets(store({ chart: 'm.x.cut' }), 'k').length, 0);
  assert.equal(readSets(store({ chartPic: { kind: 'chart' } }), 'k').length, 0);
});

test('one right option of a select-all question in a title gives it away', () => {
  const all = { kind: 'all', q: 'x', why: 'w', options: ['Axis from 70', 'b', 'c', 'd'], answers: ['Axis from 70', 'c'], chart: 'm.x.cut' };
  assert.deepEqual(errs(all), ['q: "Axis from 70" in the chart gives the answer away']);
});

test('an answer that is not a letter is looked for in a chart with letters too', () => {
  const pic = structuredClone(CHARTS.choose);
  pic.title.en = 'Both of them';
  assert.deepEqual(errs({ ...choose, options: ['A', 'B', 'C', 'D', 'Both'], answer: 'Both' }, { 'm.x.choose': pic }), ['q: "Both of them" in the chart gives the answer away']);
});

test('a test that is left and taken up again asks the same chart questions; an old record still draws', () => {
  const spec = { id: 'm.x/topic/t', type: 'topic', topicId: 't', size: 4 };
  const pool = withCharts(Array.from({ length: 6 }, (_, i) => ({ ...choose, id: `m.x#b${i}`, topic: 't', level: 1 })), pictures);
  const first = composeTest(spec, pool, { attempt: 0 });
  assert.deepEqual(composeTest(spec, pool, { attempt: 0 }), first);
  assert.ok(first.every((q) => q.chartPic === CHARTS.choose && q.options.join() === 'A,B,C,D'));
  const old = composeTest(spec, pool, { attempt: 1, lastIds: ['m.x#b0', 'm.x#gone'] });
  assert.equal(old.length, 4);
});

const lettersFor = (options, more = {}) => ({ q: 'x', why: 'w', chart: 'm.x.choose', options, answer: options[0], ...more });
const titled = (...ts) => { const p = structuredClone(CHARTS.choose); ts.forEach((x, i) => { p.panels[i].title = x; }); return p; };

test('letters go in order, in the options and in the panels of each language', () => {
  const of = (q, pic = CHARTS.choose, lang = 'en') => { const out = []; checkChartQuestion(q, { 'm.x.choose': pic }, lang, 'q', out); return out; };
  const msg = ['q: the letters go in order, in the options and in the panels'];
  assert.deepEqual(of(lettersFor(['C', 'A', 'D', 'B'])), msg);
  const swapped = titled({ en: 'B', nl: 'A' }, { en: 'A', nl: 'B' });
  assert.deepEqual(of(lettersFor(['A', 'B', 'C', 'D']), swapped, 'en'), msg);
  assert.deepEqual(of(lettersFor(['A', 'B', 'C', 'D']), swapped, 'nl'), []);
});

test('a panel is named by its letter alone, and the left side of match pairs counts as letters', () => {
  const of = (q) => { const out = []; checkChartQuestion(q, { 'm.x.choose': CHARTS.choose }, 'en', 'q', out); return out; };
  for (const o of ['Chart E', 'grafiek A', 'Panel B', 'Paneel C']) assert.ok(of(lettersFor([o, 'x', 'y'])).includes(`q: write option "${o}" as the letter alone`), o);
  const pairs = (...ls) => ({ kind: 'match', q: 'x', why: 'w', chart: 'm.x.choose', pairs: ls.map((l, i) => [l, `r${i}`]) });
  assert.deepEqual(of(pairs('A', 'B', 'C', 'D')), []);
  assert.deepEqual(of(pairs('A', 'B', 'C')), ['q: panel D is not an option']);
  assert.ok(of(pairs('Chart A', 'b', 'c')).includes('q: write option "Chart A" as the letter alone'));
});

test('a chart id starts with the id of its own module', () => {
  const out = checkModulePictures({ lessons: [] }, { lessons: [] }, { 'm.x.cut': CHARTS.mislead, 'other.mod.c': CHARTS.fore }, 'm.x');
  assert.deepEqual(out, ['picture other.mod.c: a chart id starts with "m.x."']);
});
