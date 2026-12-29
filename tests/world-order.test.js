// World knowledge, design step 1: phones on this version and on every frozen older one share one cloud row, in
// arbitrary order, with syncs that are cut off before or after the write. What was done on any device must be in the
// cloud at the end, and the record of the new subject never disappears from a row that has it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as nowSync from '../src/core/sync.js';
import * as nowStore from '../src/core/storage.js';
import * as preSync from './fixtures/pre-world-client/sync.js';
import * as preStore from './fixtures/pre-world-client/storage.js';
import * as w0Sync from './fixtures/perf-w0-client/sync.js';
import * as w0Store from './fixtures/perf-w0-client/storage.js';
import * as v18Sync from './fixtures/v18-client/sync.js';
import * as v18Store from './fixtures/v18-client/storage.js';
import { mem } from './fixtures/perf-gen.js';

const CLIENTS = { now: [nowSync, nowStore], pre: [preSync, preStore], w0: [w0Sync, w0Store], v18: [v18Sync, v18Store] };
const copy = (o) => JSON.parse(JSON.stringify(o));
const rngOf = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const LESSONS = { eng: ['eng.flow.takt', 'eng.flow.balance'], pm: ['pm.plan.schedule', 'pm.run.start'], speak: ['speak.voice.pace', 'speak.voice.pause'], perf: ['perf.data.record', 'perf.data.routine'], world: ['world.money.a', 'world.money.b'] };
const SEES = { now: ['eng', 'pm', 'speak', 'perf', 'world'], pre: ['eng', 'pm', 'speak', 'perf'], w0: ['eng', 'pm', 'speak'], v18: ['eng', 'pm'] };

function device(kind) {
  const [sync, store] = CLIENTS[kind];
  const d = { kind, inStep: false, state: store.load(mem()) };
  d.reload = () => { const b = mem(); store.save(b, d.state); d.state = store.load(b); d.inStep = false; };
  // stop: 'pushed' (the row was written, the answer never came) or 'pulled' (the write never arrived)
  d.sync = (row, stop) => {
    d.state = row.v ? sync.mergeStates(d.state, copy(row.v)) : d.state;
    d.inStep = !stop;
    return stop === 'pulled' ? row : { v: copy(sync.syncable(d.state)) };
  };
  return d;
}

test('any order of this version and every older one: nothing done is lost, and courses.world stays in the row', () => {
  for (let seed = 1; seed <= 150; seed++) {
    const rng = rngOf(seed);
    const pick = (list) => list[Math.floor(rng() * list.length)];
    const devices = ['now', 'now', 'pre', pick(['pre', 'w0', 'v18'])].map(device);
    const done = { lessons: new Set(), boxes: new Set() };
    let row = { v: null };
    let ts = 1000;
    const trail = [];
    const note = (x) => trail.push(x);
    for (let step = 0; step < 40; step++) {
      const d = pick(devices);
      const what = rng();
      if (what < 0.35) {
        const sub = pick(SEES[d.kind]);
        const id = pick(LESSONS[sub]);
        ts += 10;
        const c = d.state.courses[sub];
        const before = c.lessons[id] || {};
        d.state = { ...d.state, xp: d.state.xp + 1, courses: { ...d.state.courses, [sub]: { ...c, lessons: { ...c.lessons, [id]: { read: ts, passed: ts, ...before } }, medals: { ...c.medals, [id.split('.').slice(0, 2).join('.')]: { tier: 'bronze', ts } }, sessions: [{ ts, day: '2026-12-23', kind: 'lesson', lessonId: id }, ...c.sessions] } },
          courseReviews: { ...d.state.courseReviews, [`nl|${id}#r0`]: { box: 2, due: '2026-12-25', lesson: id, subject: sub } } };
        if (sub === 'world') d.state = { ...d.state, titles: { ...d.state.titles, world: { rank: 1, ts: 5 } }, courses: { ...d.state.courses, world: { ...d.state.courses.world, title: { rank: 1, ts: 5 } } } };
        done.lessons.add(`${sub}|${id}`);
        done.boxes.add(`nl|${id}#r0`);
        note(`${d.kind} does ${id}`);
      } else if (what < 0.75) {
        const stop = rng() < 0.3 ? pick(['pulled', 'pushed']) : null;
        const had = row.v && row.v.courses.world ? Object.keys(row.v.courses.world.lessons) : null;
        row = d.sync(row, stop);
        note(`${d.kind} syncs ${stop || ''}`);
        if (had) for (const id of had) assert.ok(row.v.courses.world && row.v.courses.world.lessons[id], `seed ${seed}: ${id} left the row\n${trail.join('\n')}`);
      } else if (what < 0.9) { d.reload(); note(`${d.kind} reloads`); } else if (d.inStep && row.v === d.last) {
        row = { v: copy(CLIENTS[d.kind][0].syncable(d.state)) };
        note(`${d.kind} leaves`);
      }
      d.last = d.inStep ? row.v : null; // leaving() writes only onto the row this device last wrote
    }
    for (const d of [...devices, ...devices]) row = d.sync(row, null);
    const at = `seed ${seed}\n${trail.join('\n')}`;
    for (const x of done.lessons) {
      const [sub, id] = x.split('|');
      assert.ok(row.v.courses[sub].lessons[id].passed, `${id}: ${at}`);
      assert.ok(row.v.courses[sub].medals[id.split('.').slice(0, 2).join('.')], `medal ${id}: ${at}`);
      assert.ok(row.v.courses[sub].sessions.some((s) => s.lessonId === id), `session ${id}: ${at}`);
    }
    for (const k of done.boxes) assert.ok(row.v.courseReviews[k], `${k}: ${at}`);
    if ([...done.lessons].some((x) => x.startsWith('world|'))) {
      const fresh = nowSync.mergeStates(nowStore.load(mem()), row.v);
      assert.deepEqual(fresh.titles.world, { rank: 1, ts: 5 }, `title: ${at}`);
    }
const settled = copy(row.v);
    for (const d of devices) row = d.sync(row, null);
    assert.deepEqual(row.v, settled, `settles: ${at}`);
  }
});

// Going back to the version before this one: its load drops the empty record (nothing is in it while the subject is
// hidden), the row keeps it, and coming forward again changes nothing of the four subjects.
test('a rollback of this version and the way forward again change nothing', () => {
  const b = mem();
  const st = nowStore.load(b);
  st.courses.eng.lessons['eng.flow.takt'] = { read: 1, passed: 2 };
  st.courses.perf.lessons['perf.data.record'] = { read: 1, passed: 2 };
  st.titles = { eng: { rank: 1, ts: 1 }, perf: { rank: 1, ts: 2 } };
  nowStore.save(b, nowStore.load({ getItem: () => JSON.stringify(st), setItem() {} }));
  const start = copy(nowStore.load(b));
  const back = preStore.load(b);
  assert.equal('world' in back.courses, false);
  preStore.save(b, back);
  assert.deepEqual(copy(nowStore.load(b)), start);
  const row = copy(preSync.syncable(preSync.mergeStates(back, copy(nowSync.syncable(start)))));
  assert.deepEqual(row.courses.world, nowStore.defaultState().courses.world);
  assert.deepEqual(nowSync.mergeStates(start, row).courses, start.courses);
});

test('what the hidden subject costs: one empty record in the row, once, and it does not grow', () => {
  const st = nowSync.mergeStates(nowStore.load(mem()), {});
  const size = (s) => JSON.stringify(s).length;
  const row = copy(nowSync.syncable(st));
  const { world, ...four } = row.courses;
  assert.ok(size(row) - size({ ...row, courses: four }) < 150);
  let s = st;
  let r = row;
  for (let i = 0; i < 5; i++) { s = nowSync.mergeStates(s, copy(r)); r = copy(nowSync.syncable(s)); }
  assert.deepEqual(r, row);
  assert.deepEqual(world, nowStore.defaultState().courses.world);
});
