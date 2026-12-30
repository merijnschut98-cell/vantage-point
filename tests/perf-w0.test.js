// Perf id migration, release 0, Task 1: the frozen w0 client (tests/fixtures/perf-w0-client).
// These tests pin what a phone that never updated does with courses.perf, titles.perf and a perf
// plan draft, so later tasks can play old against new.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { load as oldLoad, save as oldSave, defaultState as oldDefault } from './fixtures/perf-w0-client/storage.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/perf-w0-client/sync.js';

const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };
const reloadOld = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b, []); };

const perf = { lessons: { 'perf.kpis.tree': { passed: 5 } }, sessions: [], plans: [], prepped: [],
  folded: { 'nl|pm.perform.tree#r2>nl|perf.kpis.tree#r2': '2027-01-20|3' }, title: { rank: 1, ts: 7 } };
const d = () => oldDefault();

const SHA = {
  'storage.js': '6d36d629d0704896f6d096ab6b28b11fe6a03a89b784e3f25f763f62e39db79a',
  'sync.js': 'f0da5d441fb927d9ab585179ecbdd018747f4a1764e6c6ea34a8b34dcf18e703',
  'micro.js': 'c2f1c4bb233851349169796fca1f69bd7265c89ae1504eb2af3e581692f55af7',
  'unclear.js': '80f38dcf57e7d0fc73cf57578860c4305287396992009be32338162059b682bc',
  'voicelog.js': '6cf1d5ca9491061920829a45636d5a25a5e9f108964903e3aac0100da9797035',
};

test('w0 client: three subjects only', () => {
  assert.deepEqual(Object.keys(d().courses), ['eng', 'pm', 'speak']);
});

test('w0 client: its load drops courses.perf, titles.perf, a perf plan draft and ui.subject perf', () => {
  const back = reloadOld({ ...d(), courses: { ...d().courses, perf }, titles: { perf: { rank: 1, ts: 7 }, pm: { rank: 2, ts: 3 } },
    ui: { subject: 'perf', planDraft: { subject: 'perf', lessonId: 'perf.kpis.tree', text: 'x' } } });
  assert.equal(back.courses.perf, undefined);
  assert.deepEqual(back.titles, { pm: { rank: 2, ts: 3 } });
  assert.equal(back.ui.planDraft, undefined);
  assert.equal(back.ui.subject, undefined);
});

test('w0 client: with no local copy its merge takes the remote courses.perf', () => {
  const m = oldMerge(reloadOld(d()), { ...oldSyncable(d()), courses: { perf } });
  assert.deepEqual(m.courses.perf.folded, perf.folded);
  assert.deepEqual(m.courses.perf.title, perf.title);
  assert.deepEqual(m.courses.perf.lessons, perf.lessons);
});

test('w0 client: holding courses.perf in memory, its own folded and title win whole', () => {
  const m = oldMerge(reloadOld(d()), { ...oldSyncable(d()), courses: { perf } });
  const newer = { ...perf, folded: { ...perf.folded, 'nl|pm.perform.tree#r3>nl|perf.kpis.tree#r3': '2027-02-01|4' }, title: { rank: 2, ts: 9 } };
  const stale = oldMerge(m, { ...oldSyncable(d()), courses: { perf: newer } });
  assert.deepEqual(stale.courses.perf.folded, perf.folded);
  assert.deepEqual(stale.courses.perf.title, perf.title);
});

test('w0 client: it strips titles.perf from the row it pushes', () => {
  assert.equal(oldMerge(reloadOld(d()), { ...oldSyncable(d()), titles: { perf: { rank: 1, ts: 7 } } }).titles.perf, undefined);
});

test('w0 client: an unknown top-level key is local-first (why the ledger is not top level)', () => {
  assert.deepEqual(oldMerge({ ...d(), aliasFolded: { a: 1 } }, { ...oldSyncable(d()), aliasFolded: { b: 2 } }).aliasFolded, { a: 1 });
});

test('w0 client: the five frozen files are never edited', () => {
  for (const [f, sha] of Object.entries(SHA)) {
    const bytes = fs.readFileSync(new URL(`./fixtures/perf-w0-client/${f}`, import.meta.url));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), sha, f);
  }
});
