// A restored backup is untrusted: whatever is damaged in it, later syncs must not throw, with sync on and off.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { defaultState, load, parseBackup, importBackup, exportText, mergesOnRestore, KEY } from '../src/core/storage.js';
import { mergeStates, restoreState, joinTabs } from '../src/core/sync.js';
import { STRINGS } from '../src/i18n.js';

const metrics = { words: 9, wpm: 90, fillerRate: 1, fillerCount: 0, fillers: {} };
const rich = () => ({
  ...defaultState(),
  xp: 120,
  onboarded: true,
  history: [{ ts: 1700000000000, drill: 'minute', promptId: 'topic:t01', metrics }],
  days: { '2026-12-01': 2 },
  xpDays: { '2026-12-01': 20 },
  streak: { count: 2, lastDay: '2026-12-01' },
  seen: { 'topic:t01': 1 },
  drillLevels: { ...defaultState().drillLevels, minute: 2 },
  quests: { day: '2026-12-01', items: [{ id: 'q1' }] },
  freezes: 1,
  freezeLog: ['2026-11-30'],
  milestones: ['m1'],
  bests: { wpm: { value: 90, ts: 1 }, byDrill: { minute: { fillerRate: { value: 1 } } } },
  reviews: { a: { box: 2, due: '2026-12-20', lesson: 'x' } },
  courseReviews: { 'nl|q1': { box: 2, due: '2026-12-20', lesson: 'l', subject: 'eng' } },
  events: [{ id: 'e1', type: 'client', date: '2026-12-02', text: 'Stand-up', reflection: null }],
  weekly: { week: '2026-W49', focus: 'adaptive' },
  programme: { start: '2026-12-01', baseline: { promptId: 'topic:t01' } },
  friendAsks: { abcd1234: { promptId: 'topic:t01', drill: 'minute', ts: 1 } },
  courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { l1: { read: 1 } }, sessions: [{ ts: 1, kind: 'lesson' }], prepped: ['e1'], lastMaintenance: '2026-12-01' } },
});

const ME = 'me@example.com';
// A backup as a synced phone exports it: it says whose progress it holds.
const mine = (over = {}) => ({ ...rich(), ...over, settings: { ...rich().settings, syncOwner: ME, ...over.settings } });
const synced = (over = {}) => ({ ...rich(), ...over, settings: { ...rich().settings, syncOn: true, syncEmail: ME, syncOwner: ME, ...over.settings } });
const backend = (state) => {
  const m = new Map([[KEY, JSON.stringify(state)]]);
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { m.set(k, String(v)); } };
};
// What app.importJson does.
const restore = (device, text) => {
  const b = backend(device);
  const res = importBackup(b, text, (restored) => restoreState(device, restored));
  return { res, state: load(b) };
};

function paths(v, at = [], out = []) {
  if (at.length) out.push(at);
  if (v && typeof v === 'object' && at.length < 6) for (const [k, x] of Object.entries(v)) paths(x, [...at, k], out);
  return out;
}
const put = (root, path, value) => {
  const out = structuredClone(root);
  path.slice(0, -1).reduce((o, k) => o[k], out)[path.at(-1)] = value;
  return out;
};
const TRAP = { toString: 1, valueOf: 1 };
const DAMAGE = [TRAP, [TRAP], { value: TRAP }, null, 'x', 7];

test('a damaged backup is refused or cleaned: no later sync throws, with sync on and off', () => {
  const failures = [];
  for (const syncOn of [true, false]) {
    const device = { ...rich(), settings: { ...rich().settings, syncOn, syncEmail: 'me@example.com' } };
    for (const path of paths(rich())) {
      if (path[0] === 'settings') continue; // device only: never merged, never sent
      for (const damage of DAMAGE) {
        const where = `syncOn ${syncOn}, ${path.join('.')} = ${JSON.stringify(damage)}`;
        try {
          const { res, state } = restore(device, JSON.stringify(put(mine(), path, damage)));
          if (!res.ok) { assert.equal(res.error, 'shape', where); continue; }
          // The next syncs: with a good row, with no row yet, and once more over the result.
          const once = mergeStates(state, JSON.parse(JSON.stringify(rich())));
          mergeStates(once, JSON.parse(JSON.stringify(once)));
          mergeStates(state, null);
          mergeStates(rich(), JSON.parse(JSON.stringify(state)));
        } catch (e) { failures.push(`${where}: ${e.message}`); }
      }
    }
  }
  assert.deepEqual(failures.slice(0, 12), [], `${failures.length} failures`);
});

test('a backup with a value that cannot be counted is read without it, not thrown and not refused', () => {
  const read = parseBackup(JSON.stringify({ ...rich(), courseReviews: { a: { box: TRAP, due: '2026-12-01' } } }));
  assert.equal(read.ok, true);
  assert.deepEqual(read.state.courseReviews, { a: { box: 1, due: '2026-12-01' } });
  assert.equal(read.state.xp, rich().xp);
});

test('a valid backup, also an old one, comes through unchanged', () => {
  const old = { history: [{ ts: 5, drill: 'minute', metrics }], xp: 30, streak: { count: 1, lastDay: '2026-07-01' }, reviews: { a: { box: 1, due: '2026-07-02' } }, somethingNewer: { kept: true } };
  for (const file of [old, rich()]) {
    const device = defaultState();
    const { res, state } = restore(device, JSON.stringify(file));
    assert.equal(res.ok, true);
    const plain = parseBackup(JSON.stringify(file)).state;
    for (const k of Object.keys(plain)) {
      if (k === 'settings' || k === 'courses') continue;
      assert.deepEqual(state[k], plain[k], k);
    }
    for (const [subject, c] of Object.entries(plain.courses)) assert.deepEqual(state.courses[subject], c, subject);
  }
});

test('with sync on a restore keeps what only this device had; settings, ui and plan come from the backup', () => {
  const device = synced({ xp: 200, history: [{ ts: 1700000100000, drill: 'minute', metrics }, ...rich().history] });
  const file = mine({ settings: { lang: 'en' }, plan: { cue: 'coffee', hour: 9 } });
  const { state } = restore(device, JSON.stringify(file));
  assert.equal(state.xp, 200);
  assert.deepEqual(state.history.map((e) => e.ts), [1700000100000, 1700000000000]);
  assert.deepEqual([state.settings.lang, state.settings.syncOn, state.settings.syncEmail, state.plan.cue], ['en', true, 'me@example.com', 'coffee']);
});

test('with sync off a restore replaces what was there', () => {
  const device = { ...rich(), xp: 200 };
  assert.equal(restore(device, JSON.stringify(rich())).state.xp, 120);
});

test('a restore that cannot be saved changes nothing', () => {
  const b = backend(rich());
  const full = { getItem: b.getItem, setItem: (k, v) => { if (k === KEY) throw new Error('full'); b.setItem(k, v); } };
  assert.deepEqual(importBackup(full, JSON.stringify(defaultState())), { ok: false, error: 'save' });
  assert.equal(load(b).xp, 120);
});

test('a phone whose stored state is already damaged can still be restored, and syncs afterwards', () => {
  const device = synced({ days: { '2026-12-01': TRAP }, freezes: TRAP, freezeLog: [TRAP, TRAP] });
  const { res, state } = restore(device, JSON.stringify(mine()));
  assert.equal(res.ok, true);
  mergeStates(state, JSON.parse(JSON.stringify(rich())));
  assert.equal(state.days['2026-12-01'], 2);
});

test('a restore keeps every event, also more than the 200 a row from another device may bring', () => {
  const events = Array.from({ length: 230 }, (_, i) => ({ id: `e${i}`, type: 'client', date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), text: 'x', reflection: null }));
  assert.equal(restore(defaultState(), JSON.stringify({ ...rich(), events })).state.events.length, 230, 'sync off');
  const device = synced({ events });
  assert.ok(events.every((e) => restoredIds(restore(device, JSON.stringify(mine())).state).has(e.id)), 'sync on');
});
const restoredIds = (state) => new Set(state.events.map((e) => e.id));

// ---- Shared phone: whose backup, and what may be merged with it ----

const B = 'b@example.com';
const OWN = { ts: 1700000200000, drill: 'prep', metrics };
// A synced phone of A, with a round that is not in the row yet.
const phoneOfA = () => synced({ xp: 500, history: [OWN, ...rich().history], events: [{ id: 'a1', type: 'client', date: '2026-12-03', text: 'Salary talk', reflection: null }] });
const others = {
  'owner B': mine({ settings: { syncOwner: B } }),
  'the live format with sync on': { ...rich(), settings: { ...rich().settings, syncOn: true, syncEmail: B } },
  'the live format with sync off': { ...rich(), settings: { ...rich().settings, syncEmail: B } },
  'from someone who never signed in': rich(),
  'without settings': { history: rich().history, xp: 120 },
  'an owner that is no address': mine({ settings: { syncOwner: 'x' } }),
};

test('a backup of somebody else, or of nobody we can name: nothing of this phone goes into it', () => {
  for (const [name, file] of Object.entries(others)) {
    const { state } = restore(phoneOfA(), JSON.stringify(file));
    assert.ok(!JSON.stringify(state).includes('Salary'), name);
    assert.deepEqual([state.xp, state.history.map((e) => e.ts)], [120, [1700000000000]], name);
    assert.equal(state.settings.syncOn, true, `${name}: the backup switched sync`);
    assert.equal(state.settings.syncEmail, ME, `${name}: the backup named the account`);
  }
});

test('joinTabs: the work of both tabs, the settings of this one, also when a stored state is damaged', () => {
  const mineHere = synced({ freezeLog: [TRAP, TRAP], freezes: TRAP });
  const other = { ...phoneOfA(), settings: { ...phoneOfA().settings, syncOn: false } };
  const both = joinTabs(mineHere, other);
  assert.deepEqual([both.xp, both.history.map((e) => e.ts), both.events.map((e) => e.id)], [500, [1700000200000, 1700000000000], ['e1', 'a1']]);
  assert.equal(both.settings.syncOn, true);
});

// Trap T1: with this phone's sync switch on the file, its owner can no longer be read from it.
test('the file’s owner is written down before this phone’s sync choice goes on it', () => {
  const want = { 'owner B': B, 'the live format with sync on': B, 'the live format with sync off': '?', 'from someone who never signed in': '', 'without settings': '', 'an owner that is no address': '?' };
  for (const [name, file] of Object.entries(others)) {
    const b = backend(phoneOfA());
    importBackup(b, JSON.stringify(file)); // also without the restore step: no caller gets it wrong
    assert.equal(load(b).settings.syncOwner, want[name], name);
  }
});

test('a restore with its moment writes it in that one write, and never keeps a clean-up mark from the file', () => {
  const b = backend(phoneOfA());
  importBackup(b, JSON.stringify(mine({ settings: { leftovers: { at: 1, all: true }, handed: 3 } })), undefined, 1234);
  assert.equal(load(b).settings.handed, 1234);
  assert.equal('leftovers' in load(b).settings, false);
});

test('a restore keeps this phone’s own unfinished clean-up: the recordings of the person before still have to go', () => {
  const b = backend(mine({ settings: { leftovers: { at: 50 } } }));
  importBackup(b, JSON.stringify(mine({ settings: { leftovers: { at: 1, all: true } } })));
  assert.deepEqual(load(b).settings.leftovers, { at: 50 });
});

test('a backup of the same owner keeps what was not yet in the row', () => {
  const live = { ...rich(), settings: { ...rich().settings, syncOn: true, syncEmail: ' Me@Example.com ' } };
  for (const file of [mine(), live]) {
    const { state } = restore(phoneOfA(), JSON.stringify(file));
    assert.deepEqual([state.xp, state.history.map((e) => e.ts), state.settings.syncOwner], [500, [1700000200000, 1700000000000], ME]);
  }
});

test('mergesOnRestore: sync on and certainly the same owner, and nothing else', () => {
  const of = (syncOwner, syncOn = true) => ({ settings: { syncOwner, syncOn } });
  assert.equal(mergesOnRestore(of(ME), of(' Me@example.com')), true);
  assert.equal(mergesOnRestore(of(ME, false), of(ME)), false);
  for (const [a, b] of [[ME, B], [ME, ''], ['', ME], [ME, '?'], ['?', '?']]) assert.equal(mergesOnRestore(of(a), of(b)), false, `${a} and ${b}`);
});

// The card says what happens: a merge only where one happens.
test('the restore card has its own text for somebody else’s backup, in both languages', () => {
  for (const lang of ['en', 'nl']) {
    const texts = [STRINGS[lang].importConfirm, STRINGS[lang].importConfirmSync, STRINGS[lang].importConfirmOther];
    assert.equal(new Set(texts).size, 3, lang);
    assert.ok(texts.every((x) => typeof x === 'string' && x.length > 20), lang);
  }
  const ui = readFileSync(new URL('../src/ui/settings.js', import.meta.url), 'utf8');
  assert.match(ui, /mergesOnRestore\(app\.state, backup\) \? 'importConfirmSync'/);
});

test('the exported file leaves the API key out, and says nothing about it anywhere in the text', () => {
  const state = { ...rich(), settings: { ...defaultState().settings, apiKey: 'sk-ant-secret', lang: 'en' } };
  const text = exportText(state);
  assert.equal(text.includes('sk-ant'), false);
  const out = JSON.parse(text);
  assert.equal('apiKey' in out.settings, false);
  assert.deepEqual({ ...out, settings: { ...out.settings, apiKey: 'sk-ant-secret' } }, JSON.parse(JSON.stringify(state)), 'everything else is in it');
  assert.equal(state.settings.apiKey, 'sk-ant-secret', 'the state itself is not touched');
});

test('a restore keeps this phone’s own API key, also with an older file that holds one', () => {
  const withKey = (key) => ({ ...defaultState(), settings: { ...defaultState().settings, apiKey: key } });
  const older = JSON.stringify({ ...rich(), settings: { ...defaultState().settings, apiKey: 'sk-ant-old' } });
  assert.equal(restore(withKey('sk-ant-mine'), exportText(rich())).state.settings.apiKey, 'sk-ant-mine');
  assert.equal(restore(withKey('sk-ant-mine'), older).state.settings.apiKey, 'sk-ant-mine');
  assert.equal(restore(withKey(''), older).state.settings.apiKey, '', 'a file never puts a key on a phone');
});

test('the note under the export says in both languages that the key is not in the file', () => {
  for (const l of ['nl', 'en']) assert.match(STRINGS[l].exportNoKey, /API/);
});
