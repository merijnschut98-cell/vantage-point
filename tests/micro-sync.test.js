// Micro lessons (design 2.5): lessons[id].parts merges as a union by part id.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeStates } from '../src/core/sync.js';
import { defaultState } from '../src/core/storage.js';

const base = () => defaultState();
const withLesson = (rec, id = 'eng.sample.grid') => ({ ...base(), courses: { eng: { lessons: { [id]: rec }, sessions: [] }, pm: { lessons: {}, sessions: [] } } });
const partsOfMerged = (m, id = 'eng.sample.grid') => m.courses.eng.lessons[id].parts;

test('parts merge is a union with earliest ts and ok from either', () => {
  const local = withLesson({ parts: { push: { ts: 30, ok: false }, kwh: { ts: 50, ok: true } } });
  const remote = withLesson({ parts: { push: { ts: 20, ok: true }, phases: { ts: 40, ok: false } } });
  assert.deepEqual(partsOfMerged(mergeStates(local, remote)), {
    push: { ts: 20, ok: true }, kwh: { ts: 50, ok: true }, phases: { ts: 40, ok: false },
  });
});

test('merge with parts is commutative and idempotent', () => {
  const a = withLesson({ opened: 5, parts: { push: { ts: 30, ok: false }, kwh: { ts: 50, ok: true } } });
  const b = withLesson({ opened: 9, parts: { push: { ts: 20, ok: true }, phases: { ts: 40, ok: false } } });
  const ab = mergeStates(a, b);
  const ba = mergeStates(b, a);
  assert.deepEqual(partsOfMerged(ab), partsOfMerged(ba));
  assert.deepEqual(partsOfMerged(mergeStates(ab, b)), partsOfMerged(ab));
  assert.deepEqual(partsOfMerged(mergeStates(ab, ab)), partsOfMerged(ab));
  assert.deepEqual(partsOfMerged(mergeStates(ab, a)), partsOfMerged(ab));
});

test('a part done on one device only stays done after the merge, on either side', () => {
  const none = withLesson({ opened: 1 });
  const one = withLesson({ parts: { push: { ts: 5, ok: true } } });
  assert.deepEqual(partsOfMerged(mergeStates(none, one)), { push: { ts: 5, ok: true } });
  assert.deepEqual(partsOfMerged(mergeStates(one, none)), { push: { ts: 5, ok: true } });
});

test('a malformed remote parts entry is dropped, local kept', () => {
  const local = withLesson({ parts: { push: { ts: 30, ok: true } } });
  const remote = withLesson({ parts: { push: { ts: 'x', ok: true }, kwh: { ts: 5, ok: 'yes' }, phases: { ts: 7, ok: false } } });
  assert.deepEqual(partsOfMerged(mergeStates(local, remote)), { push: { ts: 30, ok: true }, phases: { ts: 7, ok: false } });
  const junk = withLesson({ parts: 'nope' });
  const m = mergeStates(withLesson({ opened: 1 }), junk);
  assert.equal('parts' in m.courses.eng.lessons['eng.sample.grid'], false, 'a non-object parts is not carried');
});

test('a record pushed by an old client is healed by the next new-client merge', () => {
  // the old client kept only its stale copy of the record (it never saw the later part)
  const stale = withLesson({ opened: 9, parts: { push: { ts: 10, ok: true } } });
  const fresh = withLesson({ opened: 5, parts: { push: { ts: 10, ok: true }, kwh: { ts: 20, ok: true } } });
  assert.deepEqual(partsOfMerged(mergeStates(fresh, stale)), { push: { ts: 10, ok: true }, kwh: { ts: 20, ok: true } });
  assert.deepEqual(partsOfMerged(mergeStates(stale, fresh)), { push: { ts: 10, ok: true }, kwh: { ts: 20, ok: true } });
});

test('the passed, read and perfect rules are untouched by parts', () => {
  const local = withLesson({ read: 10, passed: 10, parts: { push: { ts: 1, ok: true } } });
  const remote = withLesson({ read: 5, passed: 6, perfect: 6, parts: { kwh: { ts: 2, ok: true } } });
  const rec = mergeStates(local, remote).courses.eng.lessons['eng.sample.grid'];
  assert.equal(rec.passed, 6); assert.equal(rec.read, 5); assert.equal(rec.perfect, 6);
  assert.deepEqual(Object.keys(rec.parts).sort(), ['kwh', 'push']);
});

test('a lesson record without parts merges exactly as before', () => {
  const m = mergeStates(withLesson({ read: 3, passed: 3 }), withLesson({ read: 2, sayIt: 7 }));
  assert.deepEqual(m.courses.eng.lessons['eng.sample.grid'], { read: 2, passed: 3, sayIt: 7 });
});

const againOf = (m, id = 'eng.sample.grid') => m.courses.eng.lessons[id].again;
test('again merges as a union; a card settled on either device stays settled; got beats lost', () => {
  const A = 'eng.sample.grid#r1'; const B = 'eng.sample.grid#c0'; const C = 'eng.sample.grid#r4';
  const local = withLesson({ passed: 9, again: { q: [A, B], got: [A], lost: [] } });
  const remote = withLesson({ passed: 9, again: { q: [A, C], got: [], lost: [A, C] } });
  const m = mergeStates(local, remote);
  assert.deepEqual(againOf(m), { q: [B, C, A].sort(), got: [A], lost: [C] });
  assert.deepEqual(againOf(mergeStates(remote, local)), againOf(m));
  assert.deepEqual(againOf(mergeStates(m, m)), againOf(m));
});
test('a malformed remote again is dropped, the local one kept; neither side having one leaves no key', () => {
  const A = 'eng.sample.grid#r1';
  const m = mergeStates(withLesson({ again: { q: [A], got: [], lost: [] } }), withLesson({ again: { q: ['<script>'], got: 7 } }));
  assert.deepEqual(againOf(m), { q: [A], got: [], lost: [] });
  assert.ok(!('again' in mergeStates(withLesson({ opened: 1 }), withLesson({ opened: 2 })).courses.eng.lessons['eng.sample.grid']));
});
test('two devices top up the same card offline: XP is the larger total, never the sum', () => {
  const A = 'eng.sample.grid#r1';
  const a = { ...withLesson({ passed: 9, again: { q: [A], got: [A], lost: [] } }), xp: 26 };
  const b = { ...withLesson({ passed: 9, again: { q: [A], got: [A], lost: [] } }), xp: 26 };
  assert.equal(mergeStates(a, b).xp, 26);
});
