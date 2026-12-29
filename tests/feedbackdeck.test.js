// What comes after a speaking round, as a deck of cards (design 2026-12-24-everything-in-cards-design.md, 3.4, step 7).
// The heart of it: the round is counted exactly once, whichever card he leaves from, also when the app is closed there.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState, load, KEY } from '../src/core/storage.js';
import { commitRound, recoverRound, applyRound, keepRound } from '../src/core/round.js';
import { dayKey, reconcileStreak } from '../src/core/progress.js';
import { currentQuests, QUEST_POOL } from '../src/core/quests.js';
import { syncable, mergeStates } from '../src/core/sync.js';
import { translator } from '../src/i18n.js';
import nl from '../src/content/prompts.nl.js';
import { drillPrompt } from '../src/core/lessondrill.js';
import { analyze } from '../src/core/metrics.js';
import { makePrompt } from '../src/core/lesson.js';

installFakeDom();
Object.getPrototypeOf(document.createElement('div').constructor.prototype).scrollIntoView = () => {};
document.createElementNS = () => document.createElement('div');
globalThis.window.speechSynthesis = undefined;
const { renderFeedback } = await import('../src/ui/feedback.js');
const { renderDone } = await import('../src/ui/done.js');
const { stepBack } = await import('../src/ui/backnav.js');

const t = translator('nl');
const tick = (ms = 5) => new Promise((r) => setTimeout(r, ms));
const DAY = dayKey(); // a take is stamped with the clock of the device, so its day is today
const dayAt = (n) => { const d = new Date(); return dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)); };
const SAID = 'ehm ik denk dat het plan goed is en we beginnen morgen met de eerste stap';
const PROMPT = drillPrompt({ id: 'real', promptId: 'work:w01' }, nl);
const promptOf = (drill) => makePrompt(drill, nl, () => 0.3, {});

// The app with its real way out of the feedback screen: the cleanup first, then the new screen.
function world({ session = null, lessonRound = null, key = '', ui = {}, transcript = SAID, prompt = PROMPT, params = {}, state = null } = {}) {
  const base = state || defaultState();
  const root = document.createElement('div');
  let cleanup = null;
  const app = {
    t, lang: 'nl', content: nl, session, lessonRound, calls: [], ended: [],
    state: state || { ...base, settings: { ...base.settings, apiKey: key }, ui: { ...base.ui, swipeSeen: true, recordAsked: true, ...ui } },
    setState(s) { this.state = s; }, updateSettings() {}, toast() {}, today: () => DAY, addToSession(r) { this.added = r; },
    nextAfterRound(r) { this.ended.push(r); this.go('home'); },
    go(screen, next = {}) {
      this.calls.push([screen, next]);
      if (cleanup) cleanup();
      cleanup = null;
      root.replaceChildren();
      root.dataset.screen = screen;
    },
  };
  root.dataset.screen = 'feedback';
  cleanup = renderFeedback(app, { prompt, transcript, durationS: 30, targetS: 60, mode: 'type', audio: null, ...params }, root);
  const all = (sel) => [...root.querySelectorAll(sel)];
  const cards = () => all('.reel-card');
  const top = () => cards().find((c) => c.getAttribute('aria-hidden') === null);
  const names = () => cards().map((c) => c.getAttribute('aria-label'));
  const find = (label, within = root) => [...within.querySelectorAll('button')].find((b) => b.textContent.trim() === label);
  const onward = () => root.querySelector('.round-next');
  // To the card named, with the small arrows, as a finger would.
  const to = (label) => {
    for (let i = 0; i < 30 && top().getAttribute('aria-label') !== label; i++) top().querySelector('.reel-next').click();
    assert.equal(top().getAttribute('aria-label'), label, `no card ${label} in ${names().join(', ')}`);
    return top();
  };
  return { app, root, all, cards, top, names, find, onward, to, leave: () => app.go('home'), rounds: () => app.state.history.length };
}

// What today's counting gives for this round, for comparison: everything but the moment it was said.
function counted(state) {
  const { history, seen, ui, bests, reviews, ...rest } = state;
  const strip = ({ ts, ...e }) => e;
  return JSON.parse(JSON.stringify({ ...rest, settings: null, history: history.map(strip), seen: Object.keys(seen), bests: Object.keys(bests).sort(), reviews, milestones: state.milestones }));
}
function baseline({ rating = null, selfFix = '', coach = null, prompt = PROMPT } = {}, ts) {
  const base = defaultState();
  return applyRound(base, { prompt, transcript: SAID, durationS: 30, targetS: 60, metrics: analyze(SAID, 30, 'nl'), lang: 'nl', mode: 'type', rating, coach, prepS: null, retry: false, cleanRun: 15, modifier: null, selfFix }, DAY, ts).state;
}
const sameAs = (w, opts) => {
  const want = counted(baseline(opts, w.app.state.history[0].ts));
  const got = counted(w.app.state);
  got.history.forEach((e) => { e.cleanRun = 15; }); want.history.forEach((e) => { e.cleanRun = 15; });
  assert.deepEqual(got, want);
};

test('the take is over: the round is on the device at once, and counted nowhere yet', () => {
  const w = world();
  assert.equal(w.rounds(), 0);
  assert.equal(w.app.state.xp, 0);
  assert.equal(w.app.state.streak.count, 0);
  const p = w.app.state.ui.pendingRound;
  assert.equal(p.transcript, SAID);
  assert.equal(p.day, DAY);
  assert.equal(p.rating, null);
  assert.equal(syncable(w.app.state).ui, undefined, 'nothing new goes into sync');
  w.leave();
});

const WAYS = {
  'the button on the last card': (w) => w.onward().click(),
  'a swipe on past the last card': async (w) => { w.to(t('roundEnd')); await tick(800); document.dispatchEvent('keydown', { key: 'ArrowRight' }); },
  'the phone’s back': (w) => stepBack(w.app, w.root, document),
  'the cross': (w) => w.root.querySelector('.icon-btn').click(),
  'the cross on a later card': (w) => { w.to(t('topFillers')); w.root.querySelector('.icon-btn').click(); },
  'say it again': (w) => w.find(t('sayItAgain')).click(),
  'Settings, without a key': (w) => w.find(t('nav_settings')).click(),
  'another screen from elsewhere': (w) => w.leave(),
};

for (const [name, out] of Object.entries(WAYS)) {
  test(`counted once, and as before: ${name}`, async () => {
    const w = world();
    await out(w);
    assert.equal(w.app.calls.length, 1, name);
    w.leave(); // and whatever comes after it counts nothing more
    assert.equal(w.rounds(), 1);
    assert.equal(w.app.state.ui.pendingRound, undefined);
    assert.equal(recoverRound(w.app.state), w.app.state, 'a start after it finds nothing');
    sameAs(w);
  });
}

test('tapped twice on the way out: one round, one step on', () => {
  const w = world();
  const next = w.onward();
  next.click();
  next.click();
  assert.equal(w.app.ended.length, 1);
  assert.equal(w.rounds(), 1);
});

test('rating and fix are kept at the tap; changing them changes the same round', async () => {
  const w = world();
  let card = w.to(t('rateYourself'));
  card.querySelectorAll('.rate-btn')[3].click();
  assert.equal(w.app.state.ui.pendingRound.rating, 4);
  await tick(900);
  assert.equal(card.querySelector('.fc-answer').textContent, `4 · ${t('rate')[3]}`);
  w.find(t('roundChange'), card).click();
  await tick(900);
  assert.equal(card.querySelectorAll('.rate-btn')[3].getAttribute('aria-pressed'), 'true', 'his choice is still marked');
  card.querySelectorAll('.rate-btn')[1].click();
  assert.equal(w.app.state.ui.pendingRound.rating, 2);
  await tick(900);
  card = w.to(t('fixTitle'));
  const option = card.querySelector('.fix-options button');
  const chosen = option.textContent;
  option.click();
  assert.equal(w.app.state.ui.nextFix.text, chosen);
  await tick(900);
  assert.ok(card.textContent.includes(t('fixSaved')));
  assert.equal(w.rounds(), 0);
  w.onward().click();
  assert.equal(w.rounds(), 1);
  assert.equal(w.app.state.history[0].rating, 2);
  assert.equal(w.app.state.ui.nextFix.text, chosen, 'the new fix stays');
  sameAs(w, { rating: 2 });
});

test('the fix of last time is used up, unless he picks one on these cards', () => {
  const old = world({ ui: { nextFix: { text: 'oud' } }, params: { fixUsed: true } });
  old.onward().click();
  assert.equal(old.app.state.ui.nextFix, null);
  const fresh = world({ ui: { nextFix: { text: 'oud' } }, params: { fixUsed: true } });
  fresh.to(t('fixTitle')).querySelector('.fix-options button').click();
  fresh.onward().click();
  assert.notEqual(fresh.app.state.ui.nextFix.text, 'oud');
});

// The app is closed on a card: nothing runs any more, only what is on the device is left.
function restart(state) {
  const store = new Map([[KEY, JSON.stringify(state)]]);
  return load({ getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) });
}

test('the app closed on a card: the next start counts the round, with what he gave, on the day he said it', async () => {
  const w = world();
  w.to(t('rateYourself')).querySelectorAll('.rate-btn')[3].click();
  const boot = restart(w.app.state);
  assert.equal(boot.history.length, 0);
  const next = recoverRound(boot);
  assert.equal(next.history.length, 1);
  assert.equal(next.history[0].rating, 4);
  assert.equal(next.streak.lastDay, DAY);
  assert.equal(next.days[DAY], 1);
  assert.equal(next.ui.pendingRound, undefined);
  assert.equal(recoverRound(restart(next)).history.length, 1, 'a second start adds nothing');
  w.onward().click(); // the same round, had he gone on instead
  assert.deepEqual(counted(next), counted(w.app.state), 'the same as going on');
});

test('a start long after: the streak and the XP count the day of the take, not the day of the start', () => {
  const w = world();
  const next = recoverRound(w.app.state);
  assert.equal(next.streak.lastDay, DAY);
  assert.ok(next.xpDays[DAY] > 0);
});

test('two tabs: the round another tab counted already is not counted again', () => {
  const w = world();
  const other = recoverRound(w.app.state);
  const again = commitRound(other, w.app.state.ui.pendingRound, DAY);
  assert.equal(again.state.history.length, 1);
  assert.equal(again.xp, 0);
});

test('a lesson round closed on a card: the lesson’s mark and the part done, at the next start', () => {
  const visit = { subject: 'speak', moduleId: 'speak.words', lessonId: 'speak.words.ask', partId: 'drill', guesses: [], done: false, pending: true, ts: Date.now() };
  const w = world({ lessonRound: { subject: 'speak', lessonId: 'speak.words.ask', back: true }, ui: { drillVisit: visit } });
  const next = recoverRound(restart(w.app.state));
  assert.ok(next.courses.speak.lessons['speak.words.ask'].sayIt);
  assert.equal(next.ui.drillVisit.done, true);
});

test('a damaged record on the device is dropped, never counted', () => {
  const w = world();
  const good = w.app.state.ui.pendingRound;
  for (const bad of [null, 5, 'x', [], {}, { ...good, ts: 'x' }, { ...good, prompt: null }, { ...good, prompt: { ...good.prompt, drill: '<img>' } }, { ...good, prompt: { ...good.prompt, seenIds: 'x' } }, { ...good, metrics: { words: 'many' } }, { ...good, transcript: 7 }, { ...good, lang: 'fr' }, { ...good, durationS: -1 }]) {
    const next = recoverRound({ ...w.app.state, ui: { pendingRound: bad } });
    assert.equal(next.history.length, 0, JSON.stringify(bad));
    assert.equal('pendingRound' in next.ui, false);
    assert.equal(next.xp, 0);
  }
  const odd = recoverRound({ ...w.app.state, ui: { pendingRound: { ...good, rating: 99, coach: 'x', course: { subject: 'nope' } } } });
  assert.equal(odd.history[0].rating, null);
  assert.equal(odd.history[0].coach, null);
});

test('hostile numbers in the record never cost XP or put a day in the future', () => {
  const w = world();
  const good = w.app.state.ui.pendingRound;
  const start = (p) => recoverRound({ ...w.app.state, xp: 500, ui: { pendingRound: { ...good, ...p } } });
  for (const p of [{ targetS: -0.001 }, { durationS: 1e300 }, { targetS: 'x' }, { modifier: { a: 1 } }, { metrics: { ...good.metrics, words: 1e300 } }, { metrics: { ...good.metrics, wpm: '<b>' } }, { coach: { overall: {} } }, { coach: { overall: 1e9 } }]) {
    const next = start(p);
    assert.ok(next.xp >= 500 && next.xp < 700, `${JSON.stringify(p)}: ${next.xp}`);
    assert.ok(next.history.length === 0 || next.drillLevels[PROMPT.drill] <= 5);
  }
  for (const day of ['today', '9999-12-31', '2026-99-99', '0001-01-01']) {
    const next = start({ day });
    assert.equal(next.history.length, 1, 'a good round with a damaged day still counts');
    assert.equal(next.streak.lastDay, DAY);
  }
});

test('over midnight: the round counts on the day he said it, however he leaves', () => {
  const w = world({ state: { ...defaultState(), streak: { count: 3, lastDay: dayAt(-1) }, ui: { swipeSeen: true, recordAsked: true } } });
  w.app.today = () => dayAt(1); // the clock passed twelve while he read the cards
  w.onward().click();
  assert.deepEqual(w.app.state.streak, { count: 4, lastDay: DAY });
  assert.equal(w.app.state.days[DAY], 1);
  assert.equal(w.app.state.days[dayAt(1)], undefined);
  assert.ok(w.app.state.xpDays[DAY] > 0);
});

test('the clock was set back while he read the cards: no day in the future', () => {
  const w = world();
  w.app.today = () => dayAt(-1);
  w.onward().click();
  assert.equal(w.app.state.streak.lastDay, dayAt(-1));
  const next = recoverRound(world().app.state, dayAt(-1));
  assert.equal(next.streak.lastDay, dayAt(-1));
});

test('back in the app days later, still on the cards: no freeze is spent on the day he practised', () => {
  const w = world({ state: { ...defaultState(), freezes: 2, streak: { count: 3, lastDay: dayAt(-1) }, ui: { swipeSeen: true, recordAsked: true } } });
  const later = dayAt(2);
  assert.equal(reconcileStreak(w.app.state, later).state, w.app.state, 'the streak waits for the round');
  w.app.today = () => later;
  w.onward().click();
  assert.deepEqual(w.app.state.streak, { count: 4, lastDay: DAY });
  const after = reconcileStreak(w.app.state, later).state;
  assert.equal(after.freezes, 1, 'only the day he missed');
  assert.deepEqual(after.streak, { count: 4, lastDay: dayAt(1) });
});

test('another device was busy the next day already: its quests stay, and yesterday’s are not paid again', () => {
  const w = world();
  const items = currentQuests(w.app.state, dayAt(1)).map((q) => ({ ...q, done: true }));
  const base = { ...w.app.state, quests: { day: dayAt(1), items } };
  // a round that meets every quest it can: said again, without thinking time
  const p = { ...w.app.state.ui.pendingRound, retry: true, prepS: 0 };
  const res = commitRound(base, p, dayAt(1));
  assert.deepEqual(res.state.quests, base.quests);
  assert.deepEqual(res.completedQuests, []);
  assert.equal(res.state.freezes, base.freezes);
  assert.equal(res.state.xp, res.state.history[0].xp, 'the XP of the round and no more');
  assert.ok(QUEST_POOL.length > 0);
});

test('a sync comes in while the round waits: nothing of either side is lost, and the round counts once', () => {
  const w = world();
  const p = w.app.state.ui.pendingRound;
  const other = applyRound({ ...defaultState(), xp: 400 }, { ...p, transcript: 'van de laptop komt nog een andere ronde binnen' }, DAY, p.ts - 60000).state;
  w.app.state = mergeStates(w.app.state, { ...syncable(other), ui: { pendingRound: { ...p, transcript: 'hostile' } } });
  assert.equal(w.app.state.ui.pendingRound.transcript, SAID, 'a row brings no waiting round');
  w.onward().click();
  assert.equal(w.rounds(), 2);
  assert.ok(w.app.state.xp > other.xp);
  // The other tab counted it and synced; this one pulls that before he goes on.
  const a = world();
  const counted2 = recoverRound(a.app.state);
  a.app.state = mergeStates(a.app.state, syncable(counted2));
  a.onward().click();
  assert.equal(a.rounds(), 1);
  assert.equal(a.app.state.xp, counted2.xp);
  assert.equal(a.app.state.days[DAY], 1);
});

test('a waiting round is never written over by the next one', () => {
  const first = world().app.state;
  const p = first.ui.pendingRound;
  const next = keepRound(first, { ...p, ts: p.ts + 5000 });
  assert.equal(next.history.length, 1);
  assert.equal(next.history[0].ts, p.ts);
  assert.equal(next.ui.pendingRound.ts, p.ts + 5000);
  assert.equal(keepRound(first, { ...p, rating: 3 }).history.length, 0, 'the same round is only changed');
});

test('Ken’s bubble keeps its lines apart when the text is larger: its line height goes with the letters', () => {
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const rule = css.match(/\.guide-says \.bubble, \.guide-intro \.bubble, \.opener-guide \.bubble \{[^}]*\}/)[0];
  assert.match(rule, /line-height: 1\.\d+;/);
});

test('too short: no card behind it, nothing on the device, and the cross counts nothing', () => {
  const w = world({ transcript: 'ja hoor' });
  assert.equal(w.cards().length, 1);
  assert.equal(w.app.state.ui.pendingRound, undefined);
  w.root.querySelector('.icon-btn').click();
  assert.deepEqual(w.app.calls.map((c) => c[0]), ['home']);
  assert.equal(w.rounds(), 0);
});

test('one thing per card, per kind of round; what has nothing to show is left out', () => {
  const plain = world();
  assert.deepEqual(plain.names(), [t('yourAnswer'), t('rateYourself'), t('topFillers'), t('fixTitle'), t('roundEnd')]);
  const keyed = world({ key: 'k' });
  assert.deepEqual(keyed.names().slice(0, 4), [t('yourAnswer'), t('rateYourself'), t('coach'), t('stronger')]);
  const pause = world({ prompt: promptOf('pause'), params: { pauses: 4, pace: { start: 0, timeline: [[1000, 3], [11000, 8], [21000, 12], [29000, 16]] }, loudness: Array.from({ length: 300 }, (_, i) => (i % 40 < 20 ? 0.2 : 0.05)), modifier: 'slow' } });
  assert.deepEqual(pause.names(), [t('yourAnswer'), t('rateYourself'), t('pausesLabel'), t('harderOnPurpose'), t('topFillers'), t('paceOverTime'), t('voiceTitle'), t('fixTitle'), t('roundEnd')]);
  const pressure = promptOf('pressure');
  const p = world({ prompt: { ...pressure, extra: { ...pressure.extra, interrupted: true, reply: 'goed punt, klopt dat?' } }, key: '' });
  assert.ok(p.names().includes(t('pressureTitle')));
  const follow = world({ prompt: promptOf('followUp') });
  assert.ok(follow.names().includes(t('followUpCheck')));
  const again = world({ params: { previous: { metrics: analyze('een twee drie vier vijf zes', 20, 'nl'), durationS: 20 } } });
  assert.ok(again.names().includes(t('beforeNow')));
  const shadow = world({ key: 'k', prompt: { ...PROMPT, seenIds: [], extra: { shadow: true, model: 'ik denk dat het plan goed is', original: PROMPT, firstMetrics: analyze(SAID, 30, 'nl'), firstDuration: 30 } } });
  assert.ok(shadow.names().includes(t('shadowTitle')) && !shadow.names().includes(t('coach')));
  for (const w of [plain, keyed, pause, p, follow, again, shadow]) {
    w.cards().slice(1).forEach((c) => assert.ok(c.querySelector('.reel-row .reel-prev'), 'back from every card'));
    assert.equal(w.all('[data-back]').length, 1, 'one way on for the phone’s back');
    w.leave();
  }
});

test('his words and the coach’s go in as text', () => {
  const w = world({ transcript: `${SAID} <img src=x onerror=alert(1)>` });
  assert.equal(w.all('img[onerror]').length, 0);
  assert.ok(w.root.querySelector('.transcript').textContent.includes('<img'));
  w.leave();
});

test('the end card holds what a swipe cannot do; one Next, and no filled button', () => {
  const w = world();
  const end = w.to(t('roundEnd'));
  assert.ok(w.find(t('sayItAgain'), end));
  assert.ok(w.find(t('next'), end.querySelector('.reel-row')), 'in the row that stays in sight, also when the card is longer than the screen');
  assert.equal(end.querySelectorAll('.btn-primary').length, 0);
  assert.equal(end.querySelector('.reel-next'), null);
  w.leave();
});

test('the way on takes the place of the arrow: the second of two quick taps there does not leave', async () => {
  const w = world();
  w.to(t('roundEnd'));
  const tap = () => w.onward().dispatch('click', { detail: 1 });
  tap();
  assert.deepEqual(w.app.calls, []);
  await tick(550);
  tap();
  assert.equal(w.app.ended.length, 1);
});

test('a swipe past the end takes a moment: the second of two quick swipes does not leave', async () => {
  const w = world();
  for (let i = 0; i < 12; i++) document.dispatchEvent('keydown', { key: 'ArrowRight' });
  assert.deepEqual(w.app.calls, []);
  assert.equal(w.top().getAttribute('aria-label'), t('roundEnd'));
  await tick(800);
  document.dispatchEvent('keydown', { key: 'ArrowRight' });
  assert.equal(w.app.ended.length, 1);
});

test('the done screen is one card: home by the button, by a swipe on, or by the phone’s back', async () => {
  for (const out of ['button', 'swipe', 'back']) {
    const root = document.createElement('div');
    root.dataset.screen = 'done';
    const calls = [];
    const app = { t, lang: 'nl', state: defaultState(), today: () => DAY, setState(s) { this.state = s; }, go: (s) => calls.push(s), toast() {} };
    const cleanup = renderDone(app, { xp: 30, highlights: [{ key: 'words', value: 40 }] }, root);
    assert.equal(root.querySelectorAll('.reel-card').length, 1);
    assert.equal(root.querySelector('.reel-card').querySelectorAll('.btn-primary').length, 0);
    document.dispatchEvent('keydown', { key: 'ArrowRight' }); // the swipe that brought him here
    assert.deepEqual(calls, []);
    if (out === 'swipe') { await tick(800); document.dispatchEvent('keydown', { key: 'ArrowRight' }); }
    else if (out === 'back') stepBack(app, root, document);
    else [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === t('backHome')).click();
    assert.deepEqual(calls, ['home']);
    cleanup();
  }
});
