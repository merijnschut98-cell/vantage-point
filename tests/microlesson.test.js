// The part bar, and what closes a split lesson on its last read card. The deck itself: tests/lessonreel.test.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, sampleModule, sampleLesson } from './fixtures/micro-sample.js';

installFakeDom();
const { renderLesson, partBar, partFilmText } = await import('../src/ui/lesson.js');

const tick = () => new Promise((r) => setTimeout(r, 0));
const mod = normaliseModule(sampleModule('nl'));
const lessonNl = mod.lessons[0];
const t = translator('nl');

function fakeApp(state = defaultState()) {
  const calls = [];
  const app = {
    t, lang: 'nl', state, navSeq: 1, today: () => '2026-12-10',
    go: (screen, params) => calls.push([screen, params]),
    setSubject() {}, setState(s) { this.state = s; },
    openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod),
    startSayIt() {},
  };
  return { app, calls };
}
const params = { subject: 'eng', moduleId: 'eng.sample', lessonId: LESSON_ID };
const withParts = (parts) => ({ ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { [LESSON_ID]: { opened: 1, parts } } } } });
const done = (...ids) => Object.fromEntries(ids.map((id, i) => [id, { ts: 100 + i, ok: true }]));
test('partBar: states, labels and the jump callback', () => {
  const parts = sampleLesson('nl').parts;
  const jumped = [];
  const el = partBar(t, parts, new Set(['push']), 1, (i) => jumped.push(i));
  assert.deepEqual([...el.querySelectorAll('li')].map((l) => l.className), ['part part-done', 'part part-current', 'part part-todo', 'part part-todo']);
  assert.equal(el.querySelector('li.part-current').getAttribute('aria-current'), 'step');
  el.querySelector('button.part-jump').click();
  assert.deepEqual(jumped, [0]);
  assert.equal(el.querySelectorAll('button').length, 1, 'only a done part is a button');
  assert.equal(el.querySelector('.part-bar-label').textContent, '1 van 4');
  assert.equal(el.querySelector('.part-bar').getAttribute('aria-label'), `Microles 2 van 4: ${parts[1].title}`, 'screen readers still hear the current part');
  const noCurrent = partBar(t, parts, new Set(['push']), null, () => {});
  assert.equal(noCurrent.querySelector('.part-bar-label').textContent, '1 van 4');
  assert.equal(noCurrent.querySelector('.part-bar').getAttribute('aria-label'), 'Microlessen');
});

test('partBar: the wrapper carries the share done as --done, the label says "2 of 5"', () => {
  const five = Array.from({ length: 5 }, (_, i) => ({ id: `p${i}`, title: `Part ${i}` }));
  const en = translator('en');
  const el = partBar(en, five, new Set(['p0', 'p1']), 2, () => {});
  assert.match(el.getAttribute('style'), /--done:\s*0\.4(;|$)/);
  assert.equal(el.querySelector('.part-bar-label').textContent, '2 of 5');
  assert.equal(partBar(t, five, new Set(['p0', 'p1']), 2).querySelector('.part-bar-label').textContent, '2 van 5');
  assert.match(partBar(t, five, new Set(), 0).getAttribute('style'), /--done:\s*0(;|$)/);
  assert.match(partBar(t, five, new Set(five.map((p) => p.id)), null).getAttribute('style'), /--done:\s*1(;|$)/);
  const jumps = [...el.querySelectorAll('button.part-jump')];
  assert.equal(jumps.length, 2);
  assert.ok(jumps.every((b) => b.getAttribute('aria-label')));
});

test('a film part with only an example still has text when no film can play', () => {
  // eng.gridbasics.load: the film plays in the station part, which has an example and no teach blocks
  assert.equal(partFilmText({ id: 'station', film: true, example: { kind: 'worked', text: 'A station gets heat pumps.' } }), 'A station gets heat pumps.');
  assert.equal(partFilmText({ id: 'x', film: true, teach: ['One.', 'Two.'] }), 'One.\n\nTwo.');
  assert.equal(partFilmText({ id: 'y', film: true, teach: ['One.'], example: { kind: 'worked', text: 'Ex.' } }), 'One.\n\nEx.');
});

// The said line, the figure and the explain box close the lesson: they belong on the last read screen of
// the last part, whatever its kind (they used to show only when that screen was a teach block).
const FIG = 'cutting';
async function lastPart(edit) {
  const m = normaliseModule(sampleModule('nl', (l) => { l.figure = FIG; edit(l); }));
  const { app } = fakeApp(withParts(done('push', 'kwh', 'phases')));
  app.state = { ...app.state, settings: { ...app.state.settings, apiKey: 'test' } };
  app.openModule = () => Promise.resolve(m);
  app.openModuleTerms = () => Promise.resolve(m);
  const root = document.createElement('div');
  const realFetch = globalThis.fetch;
  globalThis.fetch = () => new Promise(() => {});
  const leave = renderLesson(app, params, root);
  await tick();
  root.querySelector('.trail-go').click(); // on to the first card of the last micro lesson
  return { root, top: () => root.querySelector('.deck-top'), stop: () => { leave(); globalThis.fetch = realFetch; } };
}
// The figure's box (a film box has the same class); its page is fetched, and here that fetch never answers.
const figures = (root) => [...root.querySelectorAll('.figure-wrap')].filter((n) => !n.className.includes('film-box'));
const extras = (root) => [root.querySelectorAll('.said').length, figures(root).length, root.querySelectorAll('.explain').length];
const filled = (root) => root.querySelectorAll('.btn-primary').length;
const key = (k) => document.dispatchEvent('keydown', { key: k });

test('the last part ends in a worked example: said line, figure and explain box are there, no filled button', async () => {
  const { top, stop } = await lastPart(() => {});
  assert.ok(top().classList.contains('example-card'));
  assert.deepEqual(extras(top()), [1, 1, 1]);
  assert.equal(top().querySelector('.said').textContent, lessonNl.said);
  assert.equal(filled(top()), 0);
  stop();
});

test('the last part ends in a faded example: the extras come on its back', async () => {
  const { top, stop } = await lastPart((l) => { l.parts[3].example = { kind: 'faded', text: 'De piek.', ask: 'Wat nu?', reveal: 'Spreiden.' }; });
  assert.deepEqual(extras(top()), [0, 0, 0], 'nothing is given away before the card turns');
  const mm = window.matchMedia;
  window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); // the card turns at once
  top().querySelector('.fc-turn').click();
  window.matchMedia = mm;
  assert.deepEqual(extras(top()), [1, 1, 1]);
  const order = [...top().querySelector('.said').parentNode.children].map((n) => n.className.split(' ')[0]);
  assert.deepEqual(order.slice(-4), ['teach-text', 'said', 'figure-wrap', 'explain']);
  stop();
});

test('the last part ends in its voice exercise: the extras are there and survive the turn of the exercise', async () => {
  const { top, stop } = await lastPart((l) => {
    delete l.parts[3].example;
    l.parts[3].voice = { ask: 'Zeg het.', text: 'Zeg het.', seconds: 20, check: ['calm'] };
  });
  assert.ok(top().querySelector('.voice-part'));
  assert.deepEqual(extras(top()), [1, 1, 1]);
  const mm = window.matchMedia;
  window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
  top().querySelector('.voice-part .voice-said').click(); // "said it": the exercise turns its card
  window.matchMedia = mm;
  assert.ok(!top().querySelector('.voice-part .voice-said'));
  assert.ok(top().querySelector('.voice-part .fc-back'));
  assert.deepEqual(extras(top()), [1, 1, 1]);
  stop();
});

test('the last part ends in a main film: the figure and the explain box join the said line', async () => {
  const { top, stop } = await lastPart((l) => { l.film = 'cutting'; l.parts[3].film = true; });
  assert.ok(top().classList.contains('film-card'));
  assert.deepEqual(extras(top()), [1, 1, 1]);
  stop();
});

test('the extras show once: not on an earlier part, nor on a teach block with the example still to come', async () => {
  const { top, stop } = await lastPart((l) => { l.parts[3].teach = ['Nog een blok.']; });
  assert.ok(top().classList.contains('teach-card'));
  assert.deepEqual(extras(top()), [0, 0, 0]);
  key('ArrowRight');
  assert.ok(top().classList.contains('example-card'));
  assert.deepEqual(extras(top()), [1, 1, 1]);
  stop();
  const early = await lastPart((l) => { l.parts[2].example = l.parts[3].example; });
  [...early.root.querySelectorAll('button.part-jump')][2].click();
  key('ArrowRight');
  assert.ok(early.top().classList.contains('example-card'));
  assert.deepEqual(extras(early.top()), [0, 0, 0]);
  early.stop();
});
