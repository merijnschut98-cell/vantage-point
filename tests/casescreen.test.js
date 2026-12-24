// The case screen and its way in, on the fake DOM: cards, confirm by turning, saved and resumed, nothing about
// quality before the end.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { CASES, loadCase } from '../src/content/cases/index.js';
import { MODULES } from '../src/content/courses/index.js';
import { recordOf } from '../src/core/caserecord.js';

installFakeDom();
const { renderCase } = await import('../src/ui/casescreen.js');
const { caseBlock } = await import('../src/ui/caseblock.js');

const meta = CASES[0];
const c = await loadCase(meta.id, 'nl');
const anchor = MODULES.find((m) => m.id === meta.anchor);
const opened = (rec = { passed: 1 }) => {
  const s = defaultState();
  s.courses.eng.lessons = Object.fromEntries(anchor.lessons.map((id) => [id, { ...rec }]));
  return s;
};
const mkApp = (state) => ({
  state, t: translator('nl'), lang: 'nl', navSeq: 1, went: [],
  today: () => '2026-12-23',
  go(...a) { this.went.push(a); },
  setSubject(id) { this.went.push(['subject', id]); },
  setState(n) { this.state = n; },
  openModule: () => Promise.resolve({ lessons: [] }),
});
const tick = () => new Promise((r) => setTimeout(r, 20));
const open = async (app) => {
  const root = document.createElement('div');
  const stop = renderCase(app, { subject: 'eng', caseId: meta.id }, root);
  await tick();
  return { root, stop };
};
const top = (root) => root.querySelector('.reel-card.deck-top');
const next = (root) => top(root).querySelector('.reel-next').click();
const QUALITY = /Sterk|Verdedigbaar|Riskant|Schadelijk|Leerzame run|ervaren adviseur/;
// Chooses the options of a tier on the step card on top and turns it.
function answer(root, i, tier = 'best') {
  const step = c.steps[i];
  const ids = [...step.options].sort((a, b) => (a.tier === tier ? -1 : b.tier === tier ? 1 : 0)).slice(0, step.pick || 1);
  for (const o of ids) [...top(root).querySelectorAll('.case-opt')].find((b) => b.textContent.startsWith(o.text)).click();
}

test('locked: one line that names the module; open and started: a row that goes to the case', () => {
  const app = mkApp(defaultState());
  const locked = caseBlock(app, 'eng');
  assert.equal(locked.querySelectorAll('button').length, 0);
  assert.match(locked.textContent, new RegExp(`Opent als je de module “${anchor.title.nl}” hebt afgerond`));
  app.state = opened({ known: 5 });
  const row = caseBlock(app, 'eng').querySelector('button.case-row');
  row.click();
  assert.deepEqual(app.went.at(-1), ['case', { subject: 'eng', caseId: meta.id }]);
  assert.equal(caseBlock(app, 'speak'), null);
});

test('a locked case cannot be opened by its route', () => {
  const app = mkApp(defaultState());
  renderCase(app, { caseId: meta.id }, document.createElement('div'));
  renderCase(app, { caseId: '__proto__' }, document.createElement('div'));
  assert.deepEqual(app.went, [['subject', 'eng'], ['home']]);
});

test('play to the end: a choice holds only once the card is turned, saved each time, quality only at the end', async () => {
  const app = mkApp(opened());
  let { root, stop } = await open(app);
  next(root);
  next(root);
  for (let i = 0; i < c.steps.length; i++) {
    const card = top(root);
    assert.ok(card.querySelector('.reel-next').hidden, 'locked until chosen');
    assert.doesNotMatch(card.textContent, QUALITY);
    answer(root, i);
    assert.equal(recordOf(app.state, meta).progress?.p.split('.').length || 0, i, 'not saved before it is turned');
    next(root);
    if (i === 2) { // leave halfway and come back
      stop();
      assert.equal(recordOf(app.state, meta).progress.p.split('.').length, 3);
      ({ root, stop } = await open(app));
      assert.ok(top(root).querySelector('.case-opt'), 'back on the fourth step');
      assert.match(root.textContent, /Stap 4 van 6/);
    }
  }
  const rec = recordOf(app.state, meta);
  assert.equal(rec.plays, 1);
  assert.equal(rec.progress, undefined);
  assert.equal(app.state.xp, 40);
  assert.equal(top(root).querySelector('.case-head').textContent, 'Later');
  next(root);
  assert.match(top(root).textContent, /Zoals een ervaren adviseur/);
  assert.match(top(root).textContent, /\+40 XP/);
  for (let k = 0; k < c.steps.length + 3; k++) next(root);
  assert.ok(top(root).querySelector('.case-again'));
  stop();
  // opened again: the review at once, and playing again gives nothing
  ({ root, stop } = await open(app));
  assert.match(top(root).textContent, /Zoals een ervaren adviseur/);
  assert.doesNotMatch(top(root).textContent, /XP/);
});

test('a harmful choice is marked beside the outcome and in the review', async () => {
  const app = mkApp(opened());
  const { root } = await open(app);
  next(root);
  next(root);
  for (let i = 0; i < c.steps.length; i++) { answer(root, i, i === 0 ? 'harm' : 'best'); next(root); }
  next(root);
  assert.ok(top(root).querySelector('.case-harm'));
  next(root);
  assert.ok(top(root).querySelector('.case-choice-harm'));
  assert.ok(top(root).querySelectorAll('.case-choice')[0].classList.contains('case-picked'), 'his own choice comes first');
});

test('a run of a newer app is left alone; a changed case starts again with a line', async () => {
  const newer = opened();
  newer.courses.eng.cases = { [meta.id]: { plays: 0, progress: { s: 1, v: 9, n: 1, p: 'a' } } };
  const app = mkApp(newer);
  const { root } = await open(app);
  assert.match(root.textContent, /nieuwere versie/);
  assert.equal(root.querySelector('.reel'), null);
  assert.equal(app.state, newer);
});

test('every step stored but never counted: opening it counts it once', async () => {
  const app = mkApp(opened());
  app.state.courses.eng.cases = { [meta.id]: { plays: 0, progress: { s: 1, v: 1, n: 1, p: 'a.ab.a.a.a.a' } } };
  const { root } = await open(app);
  assert.equal(recordOf(app.state, meta).plays, 1);
  assert.ok(top(root).querySelector('.case-band'));
});

test('a case that changed since he started says so on the first card and starts anew', async () => {
  const app = mkApp(opened());
  app.state.courses.eng.cases = { [meta.id]: { plays: 0, progress: { s: 1, v: 1, n: 1, p: 'a.ab' } } };
  c.v = 2; // the module object the screen gets
  try {
    const { root } = await open(app);
    assert.match(top(root).textContent, /veranderd sinds je begon/);
    next(root);
    next(root);
    answer(root, 0);
    next(root);
    assert.deepEqual([recordOf(app.state, meta).progress.v, recordOf(app.state, meta).progress.p.length], [2, 1]);
  } finally { c.v = 1; }
});

test('before the first step he reads how it works; the line that confirms stays in the bottom row; a made choice says so', async () => {
  const app = mkApp(opened());
  const { root } = await open(app);
  next(root);
  assert.match(top(root).querySelector('.case-how').textContent, /6 stappen.*aan het eind/);
  next(root);
  assert.equal(top(root).querySelector('.reel-row .case-hint').textContent, '');
  answer(root, 0);
  assert.match(top(root).querySelector('.reel-row .case-hint').textContent, /Veeg verder om dit te kiezen/);
  answer(root, 0, 'ok'); // he changes his mind before turning
  next(root);
  const picked = recordOf(app.state, meta).progress.p;
  assert.equal(c.steps[0].options.find((o) => o.id === picked).tier, 'ok');
  top(root).querySelector('.reel-prev').click();
  assert.match(top(root).querySelector('.reel-row .case-hint').textContent, /staat vast/);
  answer(root, 0, 'harm');
  next(root);
  assert.equal(recordOf(app.state, meta).progress.p, picked, 'a made choice cannot be changed');
});

test('two harmful choices end as a run to learn from, one never as strong, on the screen too', async () => {
  for (const [harms, band] of [[1, /Verdedigbaar/], [2, /Leerzame run/]]) {
    const app = mkApp(opened());
    const { root } = await open(app);
    next(root);
    next(root);
    let left = harms;
    for (const [i, s] of c.steps.entries()) {
      const bad = left > 0 && s.options.some((o) => o.tier === 'harm');
      if (bad) left -= 1;
      answer(root, i, bad ? 'harm' : 'best');
      next(root);
    }
    next(root);
    assert.match(top(root).querySelector('.case-band').textContent, band);
    assert.match(top(root).querySelector('.case-harm').textContent, harms === 1 ? /Eén van je keuzes was/ : /2 van je keuzes waren/);
    assert.equal(app.state.badges?.caseStrong, undefined);
  }
});

test('the answers he asked for stand on the next card once, and in the dossier from the card after that', async () => {
  const app = mkApp(opened());
  const { root } = await open(app);
  next(root);
  next(root);
  for (let i = 0; i < 2; i++) { answer(root, i); next(root); }
  assert.equal(top(root).querySelectorAll('.case-after .case-answer').length, 2);
  assert.equal(top(root).querySelector('.case-dossier'), null);
  answer(root, 2);
  next(root);
  assert.equal(top(root).querySelectorAll('.case-dossier .case-answer').length, 2);
});
