// The turn in hard cases and "Wereld nu" (design 2026-12-24, step 11) changes what is seen, not what is stored. These
// tests were written against the screens before the turn and hold for both: every state the screen hands to the app is
// compared with what the core functions make of the same choices. goOn() presses the arrow until the card changes, so a
// press that only turns the card counts as part of the way on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { CASES, loadCase } from '../src/content/cases/index.js';
import { MODULES } from '../src/content/courses/index.js';
import { startRun, choose } from '../src/core/cases.js';
import { saveRun, finishCase } from '../src/core/caseplay.js';
import { applyNowItem } from '../src/core/now.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduced-motion/.test(q) }); // the back is there at once
const { renderCase } = await import('../src/ui/casescreen.js');
const { renderNow } = await import('../src/ui/nowpack.js');
const { samplePack, sampleIndex } = await import('./fixtures/nowpack-sample.js');

const NOW = 1_800_000_000_000;
const SEED = 0.25;
Date.now = () => NOW;
Math.random = () => SEED;
const DAY = '2026-12-28';

const mkApp = (state, extra = {}) => {
  const stored = [];
  return {
    state, stored, lang: 'nl', t: translator('nl'), navSeq: 1, went: [],
    today: () => DAY,
    go(...a) { this.went.push(a); },
    setSubject(id) { this.went.push(['subject', id]); },
    setState(n) { this.state = n; stored.push(JSON.stringify(n)); },
    openModule: () => Promise.resolve({ lessons: [] }),
    ...extra,
  };
};
const top = (root) => root.querySelector('.reel-card.deck-top');
const press = (root) => top(root).querySelector('.reel-next').click();
const goOn = (root) => { const at = top(root); press(root); if (top(root) === at) press(root); assert.notEqual(top(root), at, 'the card does not go on'); };
const tick = () => new Promise((r) => { setTimeout(r, 20); });

// ---- hard cases
const unlocked = (meta) => {
  const s = defaultState();
  s.ui = { ...s.ui, swipeSeen: true };
  s.courses[meta.subject].lessons = Object.fromEntries(MODULES.find((m) => m.id === meta.anchor).lessons.map((id) => [id, { passed: 1 }]));
  return s;
};
const openCase = async (app, meta) => {
  const root = document.createElement('div');
  const stop = renderCase(app, { caseId: meta.id }, root);
  await tick();
  return { root, stop };
};
const picksFor = (step, tier) => [...step.options].sort((a, b) => (b.tier === tier) - (a.tier === tier)).slice(0, step.pick || 1);
const clickPicks = (root, list) => { for (const o of list) [...top(root).querySelectorAll('.case-opt')].find((b) => b.textContent.startsWith(o.text)).click(); };

// What the core makes of the same choices: the state after every setState of the screen.
function oracle(state, c, meta, tier) {
  let run = startRun(c, Math.floor(SEED * 2 ** 32), 0);
  let s = state;
  const out = [];
  for (const [i, step] of c.steps.entries()) {
    const ids = picksFor(step, tier).map((o) => o.id);
    run = choose(c, run, step.id, step.kind === 'ask' ? ids : ids[0]);
    s = saveRun(s, meta, run);
    out.push([JSON.stringify(s)]);
    if (i === c.steps.length - 1) { s = finishCase(s, c, meta, run, DAY, NOW).state; out.at(-1).push(JSON.stringify(s)); }
  }
  return out;
}

for (const id of ['eng.case.pomphuis', 'pm.case.omstellen']) {
  const meta = CASES.find((m) => m.id === id);
  for (const tier of ['best', 'harm']) {
    test(`${id}, ${tier}: every step stores exactly what it stored, at the confirming gesture`, async () => {
      const c = await loadCase(id, 'nl');
      const app = mkApp(unlocked(meta));
      const want = oracle(app.state, c, meta, tier);
      const { root, stop } = await openCase(app, meta);
      goOn(root);
      goOn(root);
      assert.deepEqual(app.stored, []);
      for (const [i, step] of c.steps.entries()) {
        clickPicks(root, picksFor(step, tier));
        assert.equal(app.stored.length, want.slice(0, i).flat().length, 'choosing stores nothing');
        press(root); // the confirming gesture, once
        assert.deepEqual(app.stored, want.slice(0, i + 1).flat());
        const card = top(root);
        if (card.querySelector('.case-opt') === null || card.querySelector('.case-opt').disabled) press(root);
      }
      stop();
    });
  }

  test(`${id}: closed right after any confirmed choice, it opens on the next step and stores the same`, async () => {
    const c = await loadCase(id, 'nl');
    let app = mkApp(unlocked(meta));
    const want = oracle(app.state, c, meta, 'best');
    const seen = [];
    let { root, stop } = await openCase(app, meta);
    goOn(root);
    goOn(root);
    for (const [i, step] of c.steps.entries()) {
      assert.ok(top(root).textContent.includes(step.q), `step ${i + 1} is on top`);
      clickPicks(root, picksFor(step, 'best'));
      press(root);
      stop(); // closed with the choice just made
      seen.push(...app.stored);
      app = mkApp(JSON.parse(JSON.stringify(app.state)));
      ({ root, stop } = await openCase(app, meta));
      assert.deepEqual(app.stored, [], 'opening stores nothing');
    }
    assert.deepEqual(seen, want.flat());
    assert.ok(top(root).querySelector('.case-band'), 'finished: it opens on the outcome');
    stop();
  });
}

// ---- Wereld nu
const PACK = 'world.now.d20261228';
const nowApp = (state = defaultState()) => {
  const pack = samplePack();
  const s = { ...state, ui: { ...state.ui, swipeSeen: true } };
  return mkApp(s, { nowSource: { index: async () => sampleIndex(), pack: async () => pack } });
};
const openItem = async (app, itemId) => {
  const root = document.createElement('div');
  const stop = renderNow(app, { packId: PACK, itemId }, root);
  await stop.ready;
  return { root, stop };
};
// The answer buttons of the questions of one item card, per question.
const questions = (card) => [...card.querySelectorAll('.now-q')];

test('an item of "Wereld nu" counts when its last question is answered, and stores exactly what it stored', async () => {
  const pack = samplePack();
  const ids = pack.items.map((i) => i.id);
  for (const [n, item] of pack.items.entries()) {
    for (const which of [0, 1]) {
      const app = nowApp();
      const { root, stop } = await openItem(app, item.id);
      const card = top(root);
      assert.equal(card, root.querySelectorAll('.now-card')[n]);
      const qs = questions(card);
      assert.equal(qs.length, item.ask.length);
      for (const [k, q] of qs.entries()) {
        assert.deepEqual(app.stored, [], `${item.id}: nothing before the last question`);
        q.querySelectorAll('.opt')[which].click();
        if (k < qs.length - 1) assert.deepEqual(app.stored, []);
      }
      const want = applyNowItem(nowApp().state, { packId: PACK, itemId: item.id, itemIds: ids }, DAY, NOW);
      assert.deepEqual(app.stored, [JSON.stringify(want.state)], item.id);
      assert.match(card.querySelector('.now-done').textContent, new RegExp(`\\+${want.xp} XP`));
      // the XP stands on the card he is looking at: the line itself can be under the fold
      assert.ok(qs.at(-1).querySelector('.fc-back .fc-xp').textContent === `+${want.xp} XP`);
      stop();
      const again = await openItem(app, item.id);
      for (const q of questions(top(again.root))) q.querySelectorAll('.opt')[0]?.click();
      assert.equal(app.stored.length, 1, 'read before: stored once');
      again.stop();
    }
  }
});

test('swiping past an item stores nothing', async () => {
  const app = nowApp();
  const { root, stop } = await openItem(app, 'i1');
  for (let k = 0; k < 7; k++) goOn(root);
  assert.deepEqual(app.stored, []);
  stop();
});

// ---- with the movement on, in real time
const ms = (n) => new Promise((r) => { setTimeout(r, n); });
test('while the card still turns nothing takes him past what happened, and nothing is stored twice', async () => {
  const mm = window.matchMedia;
  const clock = Date.now;
  let at = NOW;
  Date.now = () => at;
  window.matchMedia = () => ({ matches: false });
  const wait = async (n) => { await ms(n); at += n; };
  try {
    const id = 'pm.case.omstellen';
    const meta = CASES.find((m) => m.id === id);
    const c = await loadCase(id, 'nl');
    const app = mkApp(unlocked(meta));
    const { root, stop } = await openCase(app, meta);
    press(root);
    press(root);
    const card = top(root);
    clickPicks(root, picksFor(c.steps[0], 'best'));
    const key = () => document.dispatchEvent('keydown', { key: 'ArrowRight' });
    press(root);
    const once = app.stored.length;
    assert.equal(once, 1);
    // at once, while the front goes out, and while the back comes in
    for (const n of [0, 200, 400]) { await wait(n); press(root); key(); assert.equal(top(root), card, `after ${n} ms more`); }
    assert.ok(card.querySelector('.fc-back'));
    await wait(700);
    press(root);
    assert.notEqual(top(root), card, 'then it goes on');
    assert.equal(app.stored.length, once);
    // back while the next one turns: that card lies still in the stack, and is on its back when he returns
    clickPicks(root, picksFor(c.steps[1], 'best'));
    const second = top(root);
    press(root);
    await wait(200);
    second.querySelector('.reel-prev').click();
    await wait(400);
    assert.equal(top(root), card);
    assert.doesNotMatch(second.getAttribute('class'), /card-turn/, 'it turns on under the top card');
    await wait(500);
    press(root);
    assert.ok(second.querySelector('.fc-back'));
    assert.equal(app.stored.length, once + 1);
    // closed half way through a turn: stored, and the late turn throws nothing
    press(root);
    clickPicks(root, picksFor(c.steps[2], 'best'));
    press(root);
    await wait(200);
    stop();
    await wait(900);
    assert.equal(app.stored.length, once + 2);
  } finally { window.matchMedia = mm; Date.now = clock; }
});
