// Speaking pilot, review: a phone still on the last release (frozen in tests/fixtures/v18-client) syncs with
// a phone on the new one. The old client knows neither `voiceLog` nor `courses.speak`. Nothing either device
// earned may be lost: today's drill history, levels, reviews, XP, streak, speaking medals and titles, the
// voice log and the speaking course record.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { mergeStates, syncable } from '../src/core/sync.js';
import { load, save, defaultState, KEY } from '../src/core/storage.js';
import { addTake } from '../src/core/voicelog.js';
import { afterSync } from '../src/core/flair.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/v18-client/sync.js';
import { load as oldLoad, save as oldSave } from './fixtures/v18-client/storage.js';

const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };
const reloadNew = (s) => { const b = mem(); save(b, s); return load(b); };
const reloadOld = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b); };
const syncNew = (local, cloud) => { const m = mergeStates(local, cloud); return { local: m, cloud: syncable(m) }; };
const syncOld = (local, cloud) => { const m = oldMerge(local, cloud); return { local: m, cloud: oldSyncable(m) }; };

const fx = JSON.parse(fs.readFileSync(new URL('./fixtures/v19-state-before-speak-modules.json', import.meta.url), 'utf8'));
const KEPT = ['history', 'drillLevels', 'reviews', 'xp', 'streak', 'days', 'speakMedals', 'titles'];
const stats = { seconds: 40, voiced: 30, phonation: 0.75, pauses: 4, longPauses: 0, meanPause: 0.5, phrases: 5, medianPhrase: 6, rate: 4.5, pitchHz: 190, pitchRange: 5, falling: 3, rising: 0, volSpread: 8, endDrop: -2 };
const take = (ts, partId = 'measure') => ({ ts, lessonId: 'speak.voice.pace', partId, kind: 'read', lang: 'nl', stats });
const speakLesson = (s) => ({ ...s, courses: { ...s.courses, speak: { ...s.courses.speak, lessons: { 'speak.voice.pace': { opened: 1, parts: { words: { ts: 5, ok: true } } } } } } });

const oldPhone = () => reloadOld(JSON.parse(JSON.stringify(fx.state)));
const newPhone = () => reloadNew(JSON.parse(JSON.stringify(fx.state)));

test('the old client keeps the voice log and drops only courses.speak on its own reload', () => {
  const s = speakLesson(addTake(newPhone(), take(100)));
  const back = reloadOld(s);
  assert.equal(back.voiceLog.length, 1, 'an unknown top-level field passes through the old load');
  assert.equal(back.courses.speak, undefined, 'the old load keeps only the subjects it knows');
  for (const k of KEPT) assert.deepEqual(back[k], fx.state[k], k);
});

test('an old client syncing in between never loses the speak record or the voice log in the cloud', () => {
  let a = speakLesson(addTake(newPhone(), take(100)));
  let cloud;
  ({ local: a, cloud } = syncNew(a, syncable(newPhone())));
  // the old phone has no speak record (its load drops it) and no voice log yet
  let b = oldPhone();
  ({ local: b, cloud } = syncOld(b, cloud));
  assert.deepEqual(cloud.courses.speak, a.courses.speak, 'the remote speak record is taken whole');
  assert.deepEqual(cloud.voiceLog, a.voiceLog, 'the old client pushes the cloud voice log on');
  for (const k of KEPT) assert.deepEqual(cloud[k], fx.state[k], k);
  // a fresh new phone pulls everything
  const c = syncNew(reloadNew(defaultState()), cloud).local;
  assert.equal(c.voiceLog.length, 1);
  assert.ok(c.courses.speak.lessons['speak.voice.pace']);
});

test('an old client with a stale voice log pushes it back; the new device heals the cloud and loses nothing', () => {
  let a = addTake(newPhone(), take(100));
  let cloud = syncable(a);
  let b = reloadOld(syncOld(oldPhone(), cloud).local); // the old phone now holds [100]
  a = addTake(addTake(a, take(200)), take(300, 'listen'));
  ({ local: a, cloud } = syncNew(a, cloud));
  ({ local: b, cloud } = syncOld(b, cloud));
  assert.deepEqual(cloud.voiceLog.map((t) => t.ts), [100], 'the known limit: the old client wins a field it does not know');
  ({ local: a, cloud } = syncNew(reloadNew(a), cloud));
  assert.deepEqual(cloud.voiceLog.map((t) => t.ts), [300, 200, 100], 'healed on the next new sync');
  assert.deepEqual(mergeStates(a, syncable(b)).voiceLog.map((t) => t.ts), [300, 200, 100], 'the old copy never lowers the new device');
});

test('medals and titles from the old drill groups survive both clients and the flair pass after a sync', () => {
  const now = fx.expected.now;
  let cloud = syncable(newPhone());
  const b = syncOld(oldPhone(), cloud);
  cloud = b.cloud;
  const a = afterSync(syncNew(newPhone(), cloud).local, now);
  assert.equal(a.speakMedals.structure.tier, fx.state.speakMedals.structure.tier);
  assert.equal(a.speakMedals.basics.tier, fx.state.speakMedals.basics.tier);
  assert.ok(a.titles.speak.rank >= fx.state.titles.speak.rank);
  assert.equal(a.xp, fx.state.xp);
  assert.deepEqual(a.history, fx.state.history);
});

// Every open Speaking module, so a module that opens or is withdrawn needs no change here.
const { MODULES: ALL } = await import('../src/content/courses/index.js');
for (const id of ALL.filter((m) => m.subject === 'speak' && m.spokenCheck).map((m) => m.id)) test(`${id} opens for someone with a speaking history: nothing is given or lost, on both clients`, async () => {
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const { applyPart, partQuiz } = await import('../src/core/course.js');
  const { awardFlair } = await import('../src/core/flair.js');
  assert.equal(MODULES.find((m) => m.id === id).coming, undefined);
  const now = fx.expected.now;
  // opening alone: no award, nothing changed
  const before = awardFlair(newPhone(), now).state;
  const again = awardFlair(before, now + 1);
  assert.deepEqual([again.medals, again.speakMedals, again.titles, again.badges], [[], [], [], []]);
  for (const k of KEPT) assert.deepEqual(again.state[k], fx.state[k], k);
  // the whole module, every part once
  const mod = await loadModule('speak', id, 'nl');
  const play = (s, l, i, ts) => applyPart(s, {
    subject: 'speak', lessonId: l.id, partId: l.parts[i].id, partIds: l.parts.map((p) => p.id),
    firstTry: Object.fromEntries(partQuiz(l, i, mod).map((q) => [q.id, true])), sure: {}, lang: 'nl',
  }, '2026-12-24', ts);
  let s = again.state;
  for (const l of mod.lessons) l.parts.forEach((_, i) => { s = play(s, l, i, now + 10).state; });
  s = reloadNew(awardFlair(s, now + 20).state);
  assert.equal(s.courses.speak.medals[id].tier, 'silver');
  // a part once more: no XP and no second award
  const retake = play(s, mod.lessons[0], 0, now + 30);
  assert.equal(retake.xp, 0);
  assert.equal(retake.state.xp, s.xp);
  assert.deepEqual(awardFlair(retake.state, now + 40).medals, []);
  // the older phone in between, twice, and back
  let { local: a, cloud } = syncNew(s, syncable(newPhone()));
  let b = oldPhone();
  for (let i = 0; i < 2; i++) { ({ local: b, cloud } = syncOld(b, cloud)); b = reloadOld(b); }
  a = afterSync(syncNew(a, cloud).local, now + 50);
  for (const k of [...KEPT, 'courseReviews']) assert.deepEqual(a[k], s[k], k);
  assert.deepEqual(a.courses.speak, s.courses.speak);
});

// ---- The spoken gold check (courses.speak.spoken) ----
// Two older clients: the v18 one (drops courses.speak on its own reload) and the one before world knowledge
// (keeps courses.speak with fields it does not know).
for (const [name, dir] of [['v18', 'v18-client'], ['pre-world', 'pre-world-client']]) {
  test(`a spoken rating survives a ${name} client in between, and its gold stays`, async () => {
    const sync = await import(`./fixtures/${dir}/sync.js`);
    const storage = await import(`./fixtures/${dir}/storage.js`);
    const reloadThat = (s) => { const b = mem(); storage.save(b, s); return storage.load(b); };
    const through = (local, cloud) => { const m = sync.mergeStates(local, JSON.parse(JSON.stringify(cloud))); return { local: m, cloud: sync.syncable(m) }; };
    const { setSpoken } = await import('../src/core/spoken.js');
    let a = setSpoken(speakLesson(newPhone()), 'speak.words', 4, 100);
    a = { ...a, courses: { ...a.courses, speak: { ...a.courses.speak, medals: { 'speak.words': { tier: 'gold', ts: 101 } } } } };
    let cloud;
    ({ local: a, cloud } = syncNew(a, syncable(newPhone())));
    let b = oldPhone();
    for (let i = 0; i < 2; i++) { ({ local: b, cloud } = through(b, cloud)); assert.deepEqual(cloud.courses.speak.spoken, a.courses.speak.spoken, `old sync ${i}`); b = reloadThat(b); }
    // the new phone rates it higher; a stale old copy pushes the lower one back once; the next new sync heals it
    a = setSpoken(a, 'speak.words', 5, 200);
    ({ local: a, cloud } = syncNew(a, cloud));
    ({ local: b, cloud } = through(b, cloud));
    ({ local: a, cloud } = syncNew(reloadNew(a), cloud));
    assert.deepEqual(cloud.courses.speak.spoken, { 'speak.words': { ts: 200, rating: 5 } });
    assert.deepEqual(cloud.courses.speak.medals['speak.words'], { tier: 'gold', ts: 101 });
    const fresh = syncNew(reloadNew(defaultState()), cloud).local;
    assert.deepEqual(fresh.courses.speak.spoken, { 'speak.words': { ts: 200, rating: 5 } });
  });
}
