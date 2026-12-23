// "Wereld nu": what is offered by date, what reading stores, and that older apps keep it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { livePacks, visibleItems, packAge, isOld, readItems, applyNowItem, openNow, loadNowIndex, loadNowPack, withdrawnRead } from '../src/core/now.js';
import { defaultState, load, save } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/pre-world-client/sync.js';
import { load as oldLoad, save as oldSave } from './fixtures/pre-world-client/storage.js';
import { samplePack, sampleIndex } from './fixtures/nowpack-sample.js';
import { mem } from './fixtures/perf-gen.js';
import * as course from '../src/core/course.js';
import { MODULES } from '../src/content/courses/index.js';
import { settleParts } from '../src/core/micro.js';
import { newBadges } from '../src/core/badges.js';
import { newLookBacks } from '../src/core/lookback.js';
import { backfillFlair } from '../src/core/flair.js';
import { standing } from '../src/ui/standing.js';

const newMedals = (x) => { const b = backfillFlair(x, NOW).state; return [b.titles, b.courses.world.medals, b.courses.world.title]; };

const today = '2026-12-28';
const NOW = Date.parse('2026-12-28T12:00:00Z');
const PACK = 'world.now.d20261228';
const ids = samplePack().items.map((i) => i.id);
const read = (state, itemId, day = today, ts = NOW) => applyNowItem(state, { packId: PACK, itemId, itemIds: ids }, day, ts);
const copy = (o) => JSON.parse(JSON.stringify(o));
const older = { id: 'world.now.d20261221', published: '2026-12-21', expires: '2027-01-30' };

test('an expired pack is no longer offered; newest first; broken entries are left out', () => {
  const index = [older, ...sampleIndex(), { id: 'world.now.d20261101', published: '2026-11-01', expires: '2026-12-27' }, { id: '../x', published: today, expires: today }, null];
  assert.deepEqual(livePacks(index, today).map((e) => e.id), [PACK, older.id]);
  assert.deepEqual(livePacks(index, '2027-02-04').map((e) => e.id), [PACK], 'still offered on the last day');
  assert.deepEqual(livePacks(index, '2027-02-05'), []);
  assert.deepEqual(livePacks('junk', today), []);
});

test('an item is hidden from the day after it expires, and broken items are left out', () => {
  const p = samplePack();
  assert.equal(visibleItems(p, '2027-01-10').length, 8);
  assert.equal(visibleItems(p, '2027-01-11').length, 7);
  p.items[0] = { id: 'i1', expires: '2027-02-04' };
  p.items[1] = null;
  assert.equal(visibleItems(p, today).length, 6);
  assert.deepEqual(visibleItems(null, today), []);
});

test('a pack says how old it is, and past a week it is old', () => {
  const p = samplePack();
  assert.equal(packAge(p, today), 0);
  assert.equal(packAge(p, '2027-01-04'), 7);
  assert.equal(isOld(p, '2027-01-04'), false);
  assert.equal(isOld(p, '2027-01-05'), true);
});

test('reading an item stores its pack and item id only, gives XP as a micro part and keeps the streak', () => {
  const s = defaultState();
  const res = read(s, 'i1');
  assert.deepEqual(res.state.courses.world.lessons, { [PACK]: { parts: { i1: { ts: NOW, ok: true } } } });
  assert.equal(res.xp, 2);
  assert.equal(res.state.xp, 2);
  assert.equal(res.state.streak.lastDay, today);
  assert.deepEqual(res.state.days, s.days, 'not a round');
  assert.deepEqual(res.state.courseReviews, {}, 'nothing enters the review pile');
  assert.deepEqual(res.state.courses.world.sessions, []);
  assert.deepEqual([...readItems(res.state, PACK)], ['i1']);
  const again = read(res.state, 'i1');
  assert.equal(again.state, res.state);
  assert.equal(again.xp, 0);
  assert.equal(read(s, 'i99').state, s);
  assert.equal(applyNowItem(s, { packId: 'eng.flow.takt', itemId: 'i1', itemIds: ids }, today, NOW).state, s);
});

test('a whole pack gives 15 XP in all and is never a passed lesson, a medal or a title', () => {
  let s = defaultState();
  for (const id of ids) s = read(s, id).state;
  assert.equal(s.xp, 15);
  assert.deepEqual(Object.keys(s.courses.world.lessons[PACK]), ['parts']);
  assert.deepEqual(s.courses.world.medals, {});
  assert.deepEqual(s.titles, {});
  const back = load({ getItem: () => JSON.stringify(s), setItem() {} });
  assert.deepEqual(back.courses.world.lessons[PACK], s.courses.world.lessons[PACK]);
  const size = JSON.stringify(s.courses.world.lessons).length;
  assert.ok(size < 400, `${size} bytes for a pack of 8`);
});

test('stored values are cleaned by shape', () => {
  const s = defaultState();
  s.courses.world.lessons = { [PACK]: { parts: { i1: { ts: 1, ok: true, text: '<img onerror=x>' }, i2: 'x', i3: { ts: 'a', ok: true } } } };
  const back = load({ getItem: () => JSON.stringify(s), setItem() {} });
  assert.deepEqual(back.courses.world.lessons[PACK].parts, { i1: { ts: 1, ok: true } });
  assert.deepEqual([...readItems({}, PACK)], []);
  assert.deepEqual([...readItems({ courses: { world: { lessons: { [PACK]: { parts: 'junk' } } } } }, PACK)], []);
});

test('two phones merge their read items, and a client from before World knowledge never loses them in the cloud', () => {
  const reload = (x, l = load, sv = save) => { const b = mem(); sv(b, x); return l(b); };
  const sync = (local, cloud, merge = mergeStates, send = syncable) => { const m = merge(local, copy(cloud)); return { local: m, cloud: copy(send(m)) }; };
  let a = read(reload(defaultState()), 'i1').state;
  const b = read(reload(defaultState()), 'i2', today, NOW + 1).state;
  let { cloud } = sync(a, syncable(b));
  const world = copy(cloud.courses.world);
  assert.deepEqual(Object.keys(world.lessons[PACK].parts).sort(), ['i1', 'i2']);
  let old = reload(defaultState(), oldLoad, oldSave);
  for (let i = 0; i < 3; i++) {
    ({ local: old, cloud } = sync(old, cloud, oldMerge, oldSyncable));
    assert.deepEqual(cloud.courses.world, world, `old sync ${i}`);
    old = reload(old, oldLoad, oldSave);
  }
  const fresh = sync(reload(defaultState()), cloud).local;
  assert.deepEqual([...readItems(fresh, PACK)].sort(), ['i1', 'i2']);
});

test('the pack opened is the newest; when it cannot be loaded, the one he last read, then the others', async () => {
  const oldest = { id: 'world.now.d20261214', published: '2026-12-14', expires: '2027-01-30' };
  const index = [oldest, older, ...sampleIndex()];
  const have = (...ok) => ({ index: async () => index, pack: async (id) => { if (!ok.includes(id)) throw new Error('offline'); return { ...samplePack(), id }; } });
  const open = async (src, state = defaultState(), want) => (await openNow(src, state, today, want))?.pack?.id;
  assert.equal(await open(have(PACK, older.id, oldest.id)), PACK);
  assert.equal(await open(have(older.id, oldest.id)), older.id);
  const readOldest = { courses: { world: { lessons: { [oldest.id]: { parts: { i1: { ts: 5, ok: true } } } } } } };
  assert.equal(await open(have(older.id, oldest.id), readOldest), oldest.id);
  assert.equal(await open(have(PACK, older.id, oldest.id), defaultState(), older.id), older.id, 'the one he asks for');
  assert.equal(await open(have(PACK), defaultState(), 'world.now.d20260101'), PACK, 'an unknown one is not offered');
  const none = await openNow(have(), defaultState(), today);
  assert.equal(none.pack, null);
  assert.equal(none.failed, true);
  assert.deepEqual(await openNow({ index: async () => [] }, defaultState(), today), { packs: [], pack: null, failed: false });
  assert.equal((await openNow({ index: async () => { throw new Error('offline'); } }, defaultState(), today)).failed, true);
});

test('packs load on demand only: nothing the first screen imports names a pack or the index statically', async () => {
  const src = fs.readFileSync(new URL('../src/core/now.js', import.meta.url), 'utf8');
  assert.ok(!/^import .*world\/now/m.test(src));
  assert.deepEqual(await loadNowIndex(), (await import('../src/content/courses/world/now/index.js')).default);
  await assert.rejects(loadNowPack('../../x'), /pack id/);
});

// ---- Review of 23 December ----
test('a broken item never takes the screen down: it is left out', () => {
  const broken = [(i) => { i.sources = [null]; }, (i) => { i.sources = [{ url: 'https://nos.nl/a', date: '2026-12-24' }]; }, (i) => { i.sources[0].date = 'x'; },
    (i) => { i.ask = []; }, (i) => { i.ask[0].options = []; }, (i) => { i.contested = true; i.views = [null]; }, (i) => { i.contested = true; i.views = [{ who: { nl: 'x' } }]; },
    (i) => { i.hedge = 'constructor'; }, (i) => { i.asOf = '2026-12-24Tx'; }, (i) => { i.corrected = { on: 'x' }; }];
  for (const b of broken) {
    const p = samplePack();
    b(p.items[0]);
    assert.deepEqual(visibleItems(p, today).map((i) => i.id), ids.slice(1), String(b));
  }
});

test('reading every pack changes nothing that counts lessons: next lesson, resume, standing, medals, tests, reviews', () => {
  let s = defaultState();
  for (const day of ['d20261221', 'd20261228']) for (const id of ids) s = applyNowItem(s, { packId: `world.now.${day}`, itemId: id, itemIds: ids }, today, NOW).state;
  const fresh = defaultState();
  const seen = (x) => ({
    next: course.nextCourseLesson(x, 'world'), resume: course.resumeLesson(x, 'world'), recommended: course.recommendedModule(x, 'world'), worked: course.lastWorkedIn(x, 'world'),
    due: course.dueWaiting(x, 'world', 'nl', today), pick: course.courseTodayPick(x, 'world', 'nl', today), done: MODULES.map((m) => course.levelsDone(x, m)),
    medals: newMedals(x), badges: newBadges(x, NOW), look: newLookBacks(x), standing: standing(x, 'world'), summary: course.courseSummary(x, 'world', 'nl', today),
  });
  assert.deepEqual(seen(s), seen(fresh));
  assert.equal(settleParts(s, MODULES), s);
});

test('a phone clock that runs behind never says the pack came out today', () => {
  assert.equal(packAge(samplePack(), '2026-12-27'), null);
  assert.equal(packAge(samplePack(), today), 0);
  assert.equal(isOld(samplePack(), '2026-12-27'), false);
});

test('withdrawn: only what he read, and only well-formed entries', () => {
  const p = samplePack();
  const what = { nl: 'De bron trok het in.', en: 'The source withdrew it.' };
  p.withdrawn = [{ id: 'i9', on: today, what }, { id: 'i10', on: today, what }, { id: 'i11', on: 'x', what }, null];
  const s = { courses: { world: { lessons: { [PACK]: { parts: { i9: { ts: 1, ok: true }, i11: { ts: 1, ok: true } } } } } } };
  assert.deepEqual(withdrawnRead(p, s).map((w) => w.id), ['i9']);
  assert.deepEqual(withdrawnRead({ ...p, withdrawn: 'x' }, s), []);
});
