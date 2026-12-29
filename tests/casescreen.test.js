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
window.matchMedia = (q) => ({ matches: /reduced-motion/.test(q) }); // the card turns at once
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
const press = (root) => top(root).querySelector('.reel-next').click();
// On to the next card: on a step card with a fresh choice the first press turns it.
const next = (root) => { const at = top(root); press(root); if (top(root) === at) press(root); };
const QUALITY = /Sterk|Verdedigbaar|Riskant|Schadelijk|Leerzame run|ervaren adviseur/;
// Chooses the options of a tier on the step card on top and turns it.
// The option he chose at step i, from the stored run.
const picked = (app, i) => {
  const rec = recordOf(app.state, meta);
  const p = (rec.progress || rec.done).p.split('.')[i];
  return c.steps[i].options.find((o) => o.id === p[0]);
};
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
  assert.match(top(root).querySelector('.reel-row .case-hint').textContent, /Veeg om dit te kiezen/);
  answer(root, 0, 'ok'); // he changes his mind before turning
  next(root);
  const picked = recordOf(app.state, meta).progress.p;
  assert.equal(c.steps[0].options.find((o) => o.id === picked).tier, 'ok');
  top(root).querySelector('.reel-prev').click();
  assert.ok(top(root).querySelector('.fc-back'), 'an answered step lies on its back');
  top(root).querySelector('.answer-turn').click();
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

test('the answers he asked for stand on the back of that card, and in the dossier from the next card on', async () => {
  const app = mkApp(opened());
  const { root } = await open(app);
  next(root);
  next(root);
  answer(root, 0);
  next(root);
  answer(root, 1); // the ask step
  press(root);
  assert.equal(top(root).querySelectorAll('.fc-back .case-answer').length, 2);
  press(root);
  assert.equal(top(root).querySelector('.case-after'), null, 'seen on the back just now');
  assert.equal(top(root).querySelectorAll('.case-dossier .case-answer').length, 2);
});

test('what happened stands on the back of the step, and on the next card only when he did not see that card turn', async () => {
  const app = mkApp(opened());
  let { root, stop } = await open(app);
  next(root);
  next(root);
  answer(root, 0);
  const card = top(root);
  press(root);
  assert.equal(top(root), card, 'the confirming press turns the card, it does not leave it');
  const then = picked(app, 0).then;
  assert.equal(card.querySelector('.fc-back .fc-title').textContent, 'Wat er gebeurde');
  assert.equal(card.querySelector('.fc-back .case-after').textContent, then);
  press(root);
  assert.equal(top(root).querySelector('.case-after'), null);
  stop();
  ({ root, stop } = await open(app)); // closed on the second step: it says what happened again
  assert.equal(top(root).querySelector('.case-after').textContent, `Wat er gebeurde${then}`); // with its label: it is a day later
  top(root).querySelector('.reel-prev').click();
  assert.equal(top(root).querySelector('.fc-back .case-after').textContent, then);
  stop();
});

test('after the last step the story does not repeat the back he just saw, and does after a reopen', async () => {
  const app = mkApp(opened());
  let { root, stop } = await open(app);
  next(root);
  next(root);
  for (let i = 0; i < c.steps.length; i++) { answer(root, i); next(root); }
  const last = picked(app, c.steps.length - 1).then;
  assert.ok(last, 'this case ends on a choice');
  assert.ok(!top(root).textContent.includes(last));
  press(root);
  assert.equal(top(root).querySelector('.case-story-back'), null);
  stop();
  ({ root, stop } = await open(app));
  assert.match(top(root).querySelector('.case-story-back').textContent, /Veeg terug/); // he may have closed it before the end
  top(root).querySelector('.reel-prev').click();
  assert.ok(top(root).textContent.includes(last));
  stop();
});

// The turn says nothing about how good a choice was: the back of a step is built the same for every option, so that
// no class, attribute, label or picture of it can depend on the tier.
const shape = (el) => [el.tagName, el.getAttribute?.('class') || '', el.getAttribute?.('data-result') || '', el.getAttribute?.('aria-label') || '', el.getAttribute?.('src') || '', [...(el.children || [])].map(shape)];
test('the back of a step card looks the same for every option, best to harmful', async () => {
  for (const [i, step] of c.steps.entries()) {
    const shapes = [];
    // an ask step takes more than one: every set he can pick, best with best to risky with risky
    const sets = step.kind === 'ask' ? step.options.flatMap((o, k) => step.options.slice(k + 1).map((p) => [o, p])) : step.options.map((o) => [o]);
    for (const set of sets) {
      const app = mkApp(opened());
      const { root, stop } = await open(app);
      next(root);
      next(root);
      for (let k = 0; k < i; k++) { answer(root, k); next(root); }
      const shown = [...top(root).querySelectorAll('.case-opt')];
      for (const o of set) shown.find((b) => b.textContent.startsWith(o.text)).click();
      press(root);
      const back = top(root).querySelector('.fc-back');
      assert.doesNotMatch(back.querySelector('.fc-head').textContent, QUALITY);
      for (const o of set) assert.equal(back.textContent.includes(o.why), false);
      if (step.kind === 'ask') { // in the mixed order of the front, not in the order of the letters in the file
        const order = shown.map((b) => set.find((o) => b.textContent.startsWith(o.text))).filter(Boolean).map((o) => o.text);
        assert.deepEqual([...back.querySelectorAll('.case-asked')].map((p) => p.textContent), order);
      }
      shapes.push(JSON.stringify([shape(back), top(root).getAttribute('class'), top(root).querySelector('.case-hint').textContent]));
      stop();
    }
    assert.equal(new Set(shapes).size, 1, `step ${i + 1}`);
  }
});

// The block of a subject with several cases: short, whatever is open.
const finish = (state, subject, metas) => {
  state.courses[subject].lessons = Object.fromEntries(metas.flatMap((m) => MODULES.find((x) => x.id === m.anchor).lessons).map((id) => [id, { passed: 1 }]));
  return state;
};
const shown = (block) => [...block.children].filter((x) => x.classList.contains('case-row')).map((x) => x.getAttribute('data-case'));
const folded = (block) => [...block.querySelector('.case-more').querySelectorAll('.case-row')].map((x) => x.getAttribute('data-case'));
const run = (n, p) => ({ s: 1, v: 1, n, p });
for (const subject of ['eng', 'pm']) test(`the case list of ${subject} stays short: none, one and all open`, () => {
  const all = CASES.filter((c) => c.subject === subject);
  const app = mkApp(defaultState());
  let block = caseBlock(app, subject);
  assert.equal(shown(block).length, 1, 'none open: one line says how a case opens');
  assert.equal(block.querySelectorAll('button').length, 0);
  assert.equal(folded(block).length, all.length - 1);
  assert.equal(block.querySelector('.case-more summary').textContent, `Nog ${all.length - 1} casussen`);

  app.state = finish(defaultState(), subject, [all[2]]);
  block = caseBlock(app, subject);
  assert.deepEqual(shown(block), [all[2].id], 'one open: only that one');
  assert.equal(block.querySelectorAll('button').length, 1);

  app.state = finish(defaultState(), subject, all);
  block = caseBlock(app, subject);
  assert.deepEqual(shown(block), all.slice(0, 3).map((c) => c.id), 'all open: three');
  assert.deepEqual(folded(block), all.slice(3).map((c) => c.id));

  // started comes first, played goes to the back
  app.state.courses[subject].cases = { [all[0].id]: { plays: 1, done: run(1, 'a') }, [all[4].id]: { plays: 0, progress: run(1, 'a') } };
  block = caseBlock(app, subject);
  assert.deepEqual(shown(block), [all[4].id, all[1].id, all[2].id]);
  assert.equal(folded(block).at(-1), all[0].id);
  assert.equal(shown(block).length + folded(block).length, all.length, 'no case is lost');
});

test('none open: the line shown is the case he is closest to', () => {
  const app = mkApp(defaultState());
  const near = CASES.filter((c) => c.subject === 'eng')[3];
  app.state.courses.eng.lessons = { [MODULES.find((m) => m.id === near.anchor).lessons[0]]: { passed: 1 } };
  assert.deepEqual(shown(caseBlock(app, 'eng')), [near.id]);
});

// Every case on the screen, in both languages: the strongest and the weakest way through, stored after every step.
for (const m of CASES) for (const lang of ['nl', 'en']) test(`${m.id} (${lang}) is played on the screen, and survives a damaged record`, async () => {
  const file = await loadCase(m.id, lang);
  const start = (cases) => {
    const state = finish(defaultState(), m.subject, [m]);
    if (cases) state.courses[m.subject].cases = { [m.id]: cases };
    return { ...mkApp(state), t: translator(lang), lang };
  };
  const show = async (app) => { const root = document.createElement('div'); const stop = renderCase(app, { caseId: m.id }, root); await tick(); return { root, stop }; };
  for (const tier of ['best', 'harm']) {
    const app = start();
    let { root, stop } = await show(app);
    next(root);
    next(root);
    for (const [i, s] of file.steps.entries()) {
      const text = top(root).textContent;
      for (const o of s.options) assert.ok(!text.includes(o.why), 'no reason before the end');
      for (const o of [...s.options].sort((a, b) => (b.tier === tier) - (a.tier === tier)).slice(0, s.pick || 1)) [...top(root).querySelectorAll('.case-opt')].find((b) => b.textContent.startsWith(o.text)).click();
      next(root);
      if (i === file.steps.length - 1) break;
      assert.equal(recordOf(app.state, m).progress.p.split('.').length, i + 1, 'stored per step');
      stop();
      app.state = JSON.parse(JSON.stringify(app.state)); // closed and opened again after every step
      ({ root, stop } = await show(app));
      assert.ok(top(root).textContent.includes(file.steps[i + 1].q));
    }
    const rec = recordOf(app.state, m);
    assert.deepEqual([rec.plays, app.state.xp], [1, tier === 'best' ? 40 : 30]);
    let cards = 1;
    while (top(root).querySelector('.reel-next')) { next(root); cards += 1; }
    assert.equal(cards, file.steps.length + 5 + (file.debrief.roads ? 1 : 0), 'later, outcome, a card per step, the two roads where a case has them, and three to close');
    assert.ok(top(root).querySelector('.case-again'));
    stop();
  }
  const evil = '<img src=x onerror=alert(1)>';
  const n = file.steps.length;
  for (const bad of [evil, 7, [], { plays: evil, progress: evil, done: evil }, { plays: 0, progress: run(1, evil) }, { plays: 0, progress: run(1, 'z.zz.z') },
    { plays: 1, first: evil, firstDay: evil, done: run(1, 'a') }, { plays: 0, progress: { ...run(1, 'a'), s: evil } }, { plays: 0, progress: run(1, Array(n).fill('z').join('.')) }]) {
    const app = start(bad);
    const { root, stop } = await show(app);
    assert.ok(top(root).textContent.length > 50, JSON.stringify(bad));
    assert.ok(!root.textContent.includes('onerror') && !root.querySelector('img'));
    stop();
  }
});

test('the case screen and the block never set HTML', async () => {
  const { readFileSync } = await import('node:fs');
  for (const f of ['casescreen.js', 'caseblock.js', 'caseloader.js']) assert.doesNotMatch(readFileSync(new URL(`../src/ui/${f}`, import.meta.url), 'utf8'), /innerHTML|outerHTML|insertAdjacentHTML|trustedSvg/, f);
});

test('the go-live case has a card with two roads in its review: the front what happened, turned what would have; a case without it none', async () => {
  const m = CASES.find((x) => x.id === 'pm.case.golive');
  const file = await loadCase(m.id, 'nl');
  const state = defaultState();
  state.courses.pm.lessons = Object.fromEntries(MODULES.find((x) => x.id === m.anchor).lessons.map((id) => [id, { passed: 1 }]));
  const app = mkApp(state);
  const root = document.createElement('div');
  const stop = renderCase(app, { subject: 'pm', caseId: m.id }, root);
  await tick();
  next(root);
  next(root);
  for (const s of file.steps) {
    for (const o of s.options.slice(0, s.pick || 1)) [...top(root).querySelectorAll('.case-opt')].find((b) => b.textContent.startsWith(o.text)).click();
    next(root);
  }
  let cards = 0;
  while (!top(root).classList.contains('case-roads-card') && cards++ < 20) next(root);
  const card = top(root);
  const { roads } = file.debrief;
  const face = (side) => card.querySelector(`.fc-${side}`);
  const has = (el, road) => [road.title, road.cost, ...roads.when, ...road.then].every((x) => el.textContent.includes(x));
  assert.ok(has(face('front'), roads.went), 'the front: what happened');
  assert.ok(face('front').textContent.includes(roads.other.title), 'the front says what the other side holds');
  assert.ok(!card.textContent.includes(roads.other.cost), 'but does not tell it yet');
  assert.ok(!face('front').textContent.includes(roads.note), 'what happened is not called a likely course');
  face('front').querySelector('.answer-turn').click();
  await tick();
  assert.ok(has(face('back'), roads.other), 'the back: if she had waited');
  assert.ok(face('back').textContent.includes(roads.note), 'the back says it is one likely course');
  face('back').querySelector('.answer-turn').click();
  await tick();
  assert.ok(has(face('front'), roads.went), 'and back again');
  assert.equal(card.querySelector('.btn-primary'), null);
  next(root);
  assert.ok(top(root).classList.contains('case-after-card'), 'a swipe goes on to what he could not know');
  stop();
});

test('a case without two roads has no such card', async () => {
  const app = mkApp(opened());
  const { root, stop } = await open(app);
  assert.equal(c.debrief.roads, undefined);
  assert.equal(root.querySelector('.case-roads-card'), null);
  stop();
});
