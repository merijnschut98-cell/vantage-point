// A split lesson in the lesson screen (design 3.1, section 8): opens at nextPart, the part bar,
// the finish moment, the lesson's end. Driven through the fake DOM with the sample module.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, PART_IDS, sampleModule, sampleLesson } from './fixtures/micro-sample.js';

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
const primary = (root) => [...root.querySelectorAll('.btn-primary')].at(-1);
const bar = (root) => root.querySelector('.part-bar');
const segs = (root) => [...bar(root).querySelectorAll('li')];
const label = (root) => root.querySelector('.part-bar-label').textContent;

// Answers a quiz screen with the right answer for the sample's mc and best questions.
const all = [...lessonNl.recall, ...lessonNl.practice, ...lessonNl.pre];
function answerQuestion(root) {
  const q = all.find((x) => x.q === root.querySelector('.quiz-q').textContent);
  const opt = [...root.querySelectorAll('.opt')].find((o) => o.textContent === q.answer);
  opt.click();
}
// Plays screens until the quiz of the part is finished (read screens, then right answers and the review).
async function playPart(root, { maxSteps = 40 } = {}) {
  for (let i = 0; i < maxSteps; i++) {
    if (root.querySelector('.part-finish') || root.querySelector('.lesson-done')) return;
    if (root.querySelector('.quiz-card')) answerQuestion(root);
    else if (root.querySelector('.quiz-review')) root.querySelector('.quiz-review .btn-primary').click();
    else if (root.querySelector('.pre-card')) {
      const opt = root.querySelector('.opt');
      if (opt) opt.click(); else primary(root).click();
    } else primary(root).click();
    await tick();
  }
  throw new Error('part did not finish');
}

test('a split lesson opens at nextPart: the first part not done, with the part bar', async () => {
  const { app } = fakeApp(withParts(done('push', 'kwh')));
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  assert.equal(segs(root).length, 4);
  assert.deepEqual(segs(root).map((s) => s.className), ['part part-done', 'part part-done', 'part part-current', 'part part-todo']);
  assert.equal(bar(root).getAttribute('aria-label'), `Microles 3 van 4: ${lessonNl.parts[2].title}`);
  assert.equal(root.querySelector('.pre-card'), null, 'only the first part starts with the guess');
  assert.equal(root.querySelector('.steps'), null, 'the old step row is not shown for a split lesson');
});

test('a fresh split lesson starts with the guess at part 1', async () => {
  const { app } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  assert.ok(root.querySelector('.pre-card'));
  assert.deepEqual(segs(root).map((s) => s.className), ['part part-current', 'part part-todo', 'part part-todo', 'part part-todo']);
});

test('the part bar marks done parts as buttons that jump back without XP', async () => {
  const state = withParts(done('push', 'kwh'));
  const { app } = fakeApp(state);
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  const jumps = [...root.querySelectorAll('button.part-jump')];
  assert.equal(jumps.length, 2);
  assert.equal(jumps[0].getAttribute('aria-label'), `Terug naar microles 1: ${lessonNl.parts[0].title}`);
  jumps[0].click();
  await tick();
  assert.equal(label(root), '2 van 4', 'the label counts the parts done');
  const xp = app.state.xp;
  await playPart(root);
  assert.equal(app.state.xp, xp, 'a part he did already gives no XP');
  assert.ok(root.querySelector('.part-finish'));
});

test('finishing a part shows the finish moment with the XP and the next title; Volgende goes on, nothing starts by itself', async () => {
  const { app, calls } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  await playPart(root);
  const fin = root.querySelector('.part-finish');
  assert.ok(fin, 'the finish moment');
  assert.match(fin.textContent, /\+4 XP/);
  assert.match(fin.textContent, new RegExp(`Volgende: ${lessonNl.parts[1].title}`));
  assert.match(fin.textContent, /1\/4/);
  assert.deepEqual(Object.keys(app.state.courses.eng.lessons[LESSON_ID].parts), ['push']);
  assert.equal(app.state.xp, 4);
  // the bar shows part 1 done and no current part
  assert.equal(segs(root)[0].className, 'part part-done');
  assert.equal(root.querySelector('.part-bar .part-current'), null);
  await new Promise((r) => setTimeout(r, 1000)); // longer than the finish moment: it does not move on by itself
  assert.ok(root.querySelector('.part-finish'));
  assert.equal(calls.length, 0);
  root.querySelector('.part-next-btn').click();
  await tick();
  assert.equal(bar(root).getAttribute('aria-label'), `Microles 2 van 4: ${lessonNl.parts[1].title}`);
  assert.ok(!root.querySelector('.part-finish'));
});

test('Later leaves the lesson; the part stays saved', async () => {
  const { app, calls } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  await playPart(root);
  root.querySelector('.part-later-btn').click();
  assert.deepEqual(calls.at(-1), ['home', undefined], 'back to where he came from (exitTarget)');
  assert.ok(app.state.courses.eng.lessons[LESSON_ID].parts.push);
});

test('the last part ends in the lesson card with the bonus, and the lesson is passed', async () => {
  // the sample with its last part asking a plain multiple-choice question (the tap driver cannot play a match)
  const swapped = normaliseModule(sampleModule('nl', (l) => { l.parts[3].ask = ['r0']; l.parts[0].ask = ['r3', 'c0']; }));
  const { app, calls } = fakeApp(withParts(done('push', 'kwh', 'phases')));
  app.openModule = () => Promise.resolve(swapped);
  app.openModuleTerms = () => Promise.resolve(swapped);
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  assert.equal(bar(root).getAttribute('aria-label'), `Microles 4 van 4: ${lessonNl.parts[3].title}`);
  await playPart(root);
  assert.equal(root.querySelector('.part-finish'), null, 'no finish moment after the last part: the lesson card');
  const card = root.querySelector('.lesson-done');
  assert.ok(card);
  assert.match(card.textContent, /\+3 XP · \+5 bonus/);
  assert.ok(card.querySelector('.view-walked'), 'outside the pilot the full end screen stays');
  const rec = app.state.courses.eng.lessons[LESSON_ID];
  assert.ok(rec.passed && rec.read);
  assert.equal(app.state.xp, 8);
  assert.equal(calls.length, 0);
});

test('outside the pilot the end screen keeps the guess review after a pre guess', async () => {
  const swapped = normaliseModule(sampleModule('nl', (l) => { for (const p of l.parts) p.ask = ['r0']; }));
  const { app } = fakeApp();
  app.openModule = () => Promise.resolve(swapped);
  app.openModuleTerms = () => Promise.resolve(swapped);
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  for (let i = 0; i < 6 && !root.querySelector('.lesson-done'); i++) {
    await playPart(root);
    if (root.querySelector('.part-finish')) primary(root).click();
    await tick();
  }
  const card = root.querySelector('.lesson-done');
  assert.ok(card, 'the end screen');
  assert.ok(card.querySelector('.guess-review'), 'the full view keeps the guess review');
});

const lessonBackBtn = (root) => root.querySelector('.lesson-back');
async function openSplit(state, edit = null) {
  const { app } = fakeApp(state);
  if (edit) { const m = normaliseModule(sampleModule('nl', edit)); app.openModule = app.openModuleTerms = () => Promise.resolve(m); }
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  return root;
}

test('the first read card of a split lesson goes back to the guess, which is kept and not asked again', async () => {
  const root = await openSplit();
  root.querySelector('.opt').click(); // the guess
  const guess = lessonNl.pre[0].options[0];
  primary(root).click();
  assert.ok(root.querySelector('.teach-card'));
  lessonBackBtn(root).click();
  assert.ok(root.querySelector('.pre-card').textContent.includes(t('preGuessed', guess)));
  assert.equal(root.querySelectorAll('.opt').length, 0, 'the guess is not asked again');
  assert.equal(lessonBackBtn(root), null, 'nothing before the first guess');
  primary(root).click();
  assert.ok(root.querySelector('.teach-card'), 'and on to the reading again');
});

test('back from the first read card lands on the last of two guesses', async () => {
  const second = { q: 'Tweede gok?', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' };
  const root = await openSplit(undefined, (l) => { l.pre = [...l.pre, second]; });
  for (let i = 0; i < 2; i++) { root.querySelector('.opt').click(); primary(root).click(); }
  lessonBackBtn(root).click();
  assert.match(root.querySelector('.pre-card').textContent, /Tweede gok/);
  lessonBackBtn(root).click();
  assert.ok(root.querySelector('.pre-card').textContent.includes(lessonNl.pre[0].q));
});

test('no way back to a guess that was not made in this visit, nor from the first card of a later part', async () => {
  const root = await openSplit(withParts(done('push')));
  assert.equal(lessonBackBtn(root), null, 'part 2, first card');
  root.querySelector('button.part-jump').click(); // back to part 1, no guess made this visit
  assert.ok(root.querySelector('.teach-card'));
  assert.equal(lessonBackBtn(root), null);
  // guessed in this visit, then on to part 2: still no way back from its first card
  const fresh = await openSplit();
  await playPart(fresh);
  fresh.querySelector('.part-next-btn').click();
  assert.equal(lessonBackBtn(fresh), null);
});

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

test('an unsplit lesson still runs as before, with the step row', async () => {
  const plain = { id: 'eng.sample.plain', title: 'Plain', gist: 'x.', pre: [{ q: 'P?', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }], teach: ['one', 'two', 'three'], example: { kind: 'worked', text: 'ex' }, said: 's', recall: [], terms: [] };
  const m = { lessons: [plain] };
  const { app } = fakeApp();
  app.openModule = () => Promise.resolve(m);
  app.openModuleTerms = () => Promise.resolve(m);
  const root = document.createElement('div');
  renderLesson(app, { ...params, lessonId: 'eng.sample.plain' }, root);
  await tick();
  assert.ok(root.querySelector('.steps'));
  assert.equal(root.querySelector('.part-bar'), null);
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
  return { root, stop: () => { leave(); globalThis.fetch = realFetch; } };
}
// The figure's box (a film box has the same class); its page is fetched, and here that fetch never answers.
const figures = (root) => [...root.querySelectorAll('.figure-wrap')].filter((n) => !n.className.includes('film-box'));
const extras = (root) => [root.querySelectorAll('.said').length, figures(root).length, root.querySelectorAll('.explain').length];
const filled = (root) => root.querySelectorAll('.btn-primary').length;

test('the last part ends in a worked example: said line, figure and explain box are there, one filled button', async () => {
  const { root, stop } = await lastPart(() => {});
  assert.ok(root.querySelector('.example-card'));
  assert.deepEqual(extras(root), [1, 1, 1]);
  assert.equal(root.querySelector('.said').textContent, lessonNl.said);
  assert.equal(filled(root), 1);
  stop();
});

test('the last part ends in a faded example: the extras come after the reveal, above the way on', async () => {
  const { root, stop } = await lastPart((l) => { l.parts[3].example = { kind: 'faded', text: 'De piek.', ask: 'Wat nu?', reveal: 'Spreiden.' }; });
  assert.deepEqual(extras(root), [0, 0, 0], 'nothing is given away before the reveal');
  assert.equal(filled(root), 1);
  root.querySelector('.reveal-btn').click();
  assert.deepEqual(extras(root), [1, 1, 1]);
  assert.equal(filled(root), 1);
  const order = [...root.querySelector('.said').parentNode.children].map((n) => n.className.split(' ')[0]);
  assert.deepEqual(order, ['teach-text', 'said', 'figure-wrap', 'explain', 'btn']);
  stop();
});

test('the last part ends in its voice exercise: the extras are there and survive a redraw of the exercise', async () => {
  const { root, stop } = await lastPart((l) => {
    delete l.parts[3].example;
    l.parts[3].voice = { ask: 'Zeg het.', text: 'Zeg het.', seconds: 20, check: ['calm'] };
  });
  assert.ok(root.querySelector('.voice-part'));
  assert.deepEqual(extras(root), [1, 1, 1]);
  const mm = window.matchMedia;
  window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); // the card turns at once
  root.querySelector('.voice-part .voice-said').click(); // "said it": the exercise turns its card
  window.matchMedia = mm;
  assert.ok(!root.querySelector('.voice-part .voice-said'));
  assert.ok(root.querySelector('.voice-part .fc-back'));
  assert.deepEqual(extras(root), [1, 1, 1]);
  stop();
});

test('the last part ends in a main film: the figure and the explain box join the said line', async () => {
  const { root, stop } = await lastPart((l) => { l.film = 'cutting'; l.parts[3].film = true; });
  assert.ok(root.querySelector('.film-card'));
  assert.deepEqual(extras(root), [1, 1, 1]);
  assert.equal(filled(root), 1);
  stop();
});

test('the extras show once: not on an earlier part, nor on a teach block with the example still to come', async () => {
  const { root, stop } = await lastPart((l) => { l.parts[3].teach = ['Nog een blok.']; });
  assert.ok(root.querySelector('.teach-card'));
  assert.deepEqual(extras(root), [0, 0, 0]);
  primary(root).click();
  assert.deepEqual(extras(root), [1, 1, 1]);
  stop();
  const early = await lastPart((l) => { l.parts[2].example = l.parts[3].example; });
  [...early.root.querySelectorAll('button.part-jump')][2].click();
  primary(early.root).click();
  assert.ok(early.root.querySelector('.example-card'));
  assert.deepEqual(extras(early.root), [0, 0, 0]);
  early.stop();
});

// Outside the reel "Verder" replaces the card it sat under: the new card takes focus, as a reel card does.
const trackFocus = () => {
  const proto = Object.getPrototypeOf(document.createElement('div'));
  const orig = proto.focus;
  proto.focus = function focus() { document.activeElement = this; };
  return () => { proto.focus = orig; document.activeElement = null; };
};

test('after Verder the new step takes focus, through the questions to the lesson end; opening takes none', async () => {
  const restore = trackFocus();
  const scrolls = [];
  const scrollTo = window.scrollTo;
  window.scrollTo = (...at) => { scrolls.push(at); };
  try {
    const { app } = fakeApp(withParts(done('push', 'kwh', 'ledger')));
    const root = document.createElement('div');
    renderLesson(app, params, root);
    await tick();
    assert.equal(document.activeElement, null, 'on opening the screen title keeps the focus app.go gave it');
    const card = () => root.querySelector('.lesson-done') || root.querySelector('.card');
    const seen = new Set();
    for (let i = 0; i < 40 && !root.querySelector('.lesson-done'); i++) {
      // a tap on an answer redraws inside the quiz; only the steps the lesson draws are counted
      const answering = !!root.querySelector('.quiz-card') || !!root.querySelector('.quiz-review');
      document.activeElement = null;
      scrolls.length = 0;
      const num = root.querySelector('.quiz-num'); // the guess back, a number
      if (num) { num.value = String(all.find((x) => x.q === root.querySelector('.quiz-q').textContent).number); primary(root).click(); }
      else if (root.querySelector('.kind-order')) {
        for (const it of all.find((x) => x.q === root.querySelector('.quiz-q').textContent).items) [...root.querySelectorAll('.order-pool .order-item')].find((b) => b.textContent.endsWith(it)).click();
        root.querySelector('.quiz-check').click();
      } else if (root.querySelector('.kind-match')) {
        const pick = (col, text) => [...root.querySelectorAll('.match-col')[col].querySelectorAll('.match-item')].find((b) => b.textContent.endsWith(text)).click();
        for (const [a, b] of all.find((x) => x.q === root.querySelector('.quiz-q').textContent).pairs) { pick(0, a); pick(1, b); }
        root.querySelector('.quiz-check').click();
      } else if (root.querySelector('.kind-gap')) {
        const q = all.find((x) => x.kind === 'gap' && x.text && root.textContent.includes(x.text.split('___')[0]));
        [...root.querySelectorAll('.gap-chip')].find((b) => b.textContent === q.accept[0]).click();
        root.querySelector('.quiz-check').click();
      } else if (root.querySelector('.quiz-card')) answerQuestion(root);
      else if (root.querySelector('.quiz-review')) root.querySelector('.quiz-review .btn-primary').click();
      else primary(root).click();
      await tick();
      if (answering && !root.querySelector('.lesson-done')) continue;
      seen.add(card().className);
      assert.equal(document.activeElement, card(), `focus is on ${card().className}`);
      assert.equal(card().getAttribute('tabindex'), '-1');
      if (!card().classList.contains('part-finish')) assert.ok(card().getAttribute('aria-label'), `a screen reader hears a name on ${card().className}`);
    }
    assert.ok(root.querySelector('.lesson-done'));
    assert.equal(root.querySelector('.lesson-done').getAttribute('aria-label'), root.querySelector('.view-title').textContent);
    assert.deepEqual(scrolls.at(-1), [0, 0], 'the end opens at its top, not where the answers were scrolled to');
    assert.ok(seen.size >= 3, [...seen].join(' | '));
  } finally { restore(); window.scrollTo = scrollTo; }
});
