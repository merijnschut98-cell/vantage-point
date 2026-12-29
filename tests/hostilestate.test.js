// A damaged or made-up state (a row from the cloud, a restored backup, or what is stored on the phone) must load
// clean: the app starts, the first screens open, and nothing in it can stop every later start.
// Boots src/app.js itself on the fake DOM. The merge itself: tests/sync.test.js ("a hostile row").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const set = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
const root = document.createElement('div');
document.getElementById = () => root;
document.querySelector = () => null;
document.querySelectorAll = () => [];
document.body = document.createElement('body');
// The fake DOM reads one selector at a time; app.go asks for a list of them only to move the focus.
const one = root.querySelector;
root.querySelector = (sel) => (sel.includes(',') ? null : one.call(root, sel));
set('window', { scrollTo() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, caches: true });
set('caches', { open: async () => ({ put: async () => {} }) });
const kept = new Map();
set('localStorage', { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, String(v)), removeItem: (k) => kept.delete(k), key: (i) => [...kept.keys()][i] ?? null, get length() { return kept.size; } });
set('location', { protocol: 'https:', search: '', hash: '', pathname: '/', reload() {} });
set('history', { replaceState() {} });
set('navigator', { language: 'nl' });

const { load, defaultState, parseBackup, KEY } = await import('../src/core/storage.js');
const { dayKey } = await import('../src/core/progress.js');
const { mergeStates, restoreState } = await import('../src/core/sync.js');

const now = Date.now();
const round = (x = {}) => ({ ts: now - 1e6, drill: 'minute', lang: 'nl', promptId: 'p', body: 'b', metrics: { words: 50, fillerRate: 1, wpm: 100 }, ...x });
const base = () => ({ ...defaultState(), onboarded: true, xp: 50, weekly: { week: '2099-W01', focus: null }, history: [round()] });
const course = (x) => ({ courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, ...x } } });
const plain = (x) => JSON.parse(JSON.stringify(x)); // as it comes from a file, the server or the phone

const TRAP = { toString: 1, valueOf: 1 };
const HOSTILE = {
  'a streak whose day is no day': { streak: { count: 3, lastDay: 'zz' } },
  'a streak whose day is a number': { streak: { count: 3, lastDay: 20261224 } },
  'more XP than can be counted': { xp: 1e30 },
  'negative XP': { xp: -5 },
  'more streak freezes than there are days': { streak: { count: 3, lastDay: '0001-01-01' }, freezes: 1e30 },
  'a round at a moment no calendar has': { history: [round({ ts: 1e30 })] },
  'a round without numbers, and no round at all': { history: [null, 'x', { ts: now }, round()] },
  'a round whose words are no text': { history: [round({ transcript: 7 }), round({ ts: now, transcript: [null] })] },
  'a badge and a medal at a moment no calendar has': { badges: { curious: 1e30 }, kenMedal: { ts: 1e30 } },
  'a session that is nothing': course({ sessions: [null, 'x', { toString: 1 }] }),
  'level checks of the wrong shape': course({ levelChecks: { ['__proto__']: { day: 'x' }, 'eng.flow/1': { day: '2026-12-24', n: 1e30, items: 'x' }, 'eng.flow/2': null } }),
  'known marks from the future': course({ lessons: { 'eng.flow.push': { known: 1e300, unknown: 'x' } } }),
  'cases of the wrong shape': course({ cases: [1], spoken: 'x', folded: 7, title: { rank: 99, ts: 1 } }),
  'an event and a review that are nothing': { events: [null], reviews: { a: null } },
  'values that cannot be compared or counted': { courseReviews: { 'nl|eng.flow.push#r0': { box: TRAP, due: TRAP, lesson: TRAP, subject: 'eng' } }, ...course({ sessions: [{ day: '2026-12-23', kind: 'due', ts: TRAP }], lessons: { 'eng.flow.push': { opened: TRAP, situation: { pts: 1, ts: TRAP } } } }) },
  'quests of today that are no list': { quests: { day: dayKey(new Date()), items: { a: 1 } } },
  'a quest that is nothing': { quests: { day: dayKey(new Date()), items: [null] } },
  'a reminder text that is no text': { plan: { cue: { toString: 1 }, hour: 'x' } },
};
const ways = {
  stored: (bad) => bad,
  synced: (bad) => plain(mergeStates({ ...base(), xp: 0, history: [], weekly: defaultState().weekly }, bad)),
  restored: (bad) => { const r = parseBackup(JSON.stringify(bad)); return r.ok ? plain(restoreState(base(), r.state)) : null; },
};

kept.set(KEY, JSON.stringify(base()));
await import('../src/app.js?hostile');
const app = window.__app;

for (const [name, patch] of Object.entries(HOSTILE)) {
  test(`${name}: the app starts and its screens open`, { timeout: 60000 }, () => {
    for (const [way, make] of Object.entries(ways)) {
      const state = make(plain({ ...base(), ...patch }));
      if (!state) continue; // the backup was refused
      kept.set(KEY, JSON.stringify(state));
      app.write(load(localStorage)); // what a start does before anything is drawn
      for (const subject of ['start', 'speak', 'eng']) {
        app.setSubject(subject);
        assert.equal(root.dataset.screen, 'home', way);
        app.go('progress');
        app.go('badges');
      }
    }
  });
}

test('a merge gives a state this device can use at once, before the next load', () => {
  for (const patch of Object.values(HOSTILE)) app.write(mergeStates(base(), plain({ ...base(), ...patch })));
});

test('good progress passes unchanged', () => {
  const good = plain({ ...base(), xp: 123456, freezes: 2, streak: { count: 40, lastDay: '2026-12-23' }, badges: { curious: now }, kenMedal: { ts: now }, plan: { cue: 'na de lunch', hour: 13 }, ...course({ sessions: [{ day: '2026-12-23', kind: 'case', ts: now }] }) });
  kept.set(KEY, JSON.stringify(good));
  const s = load(localStorage);
  for (const k of ['xp', 'freezes', 'streak', 'badges', 'kenMedal', 'plan', 'history']) assert.deepEqual(s[k], good[k], k);
  assert.deepEqual(s.courses.eng.sessions, good.courses.eng.sessions);
  assert.equal(mergeStates(defaultState(), good).xp, 123456);
});

test('a language that is not one of the two becomes Dutch', () => {
  for (const lang of ['__proto__', { toString: 1 }, 7]) {
    kept.set(KEY, JSON.stringify({ ...base(), settings: { lang } }));
    assert.equal(load(localStorage).settings.lang, 'nl');
  }
});
