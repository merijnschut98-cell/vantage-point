// Progress hangs on lesson ids and on recall question n of each lesson
// ('<lang>|<lessonId>#r<n>'). The 24 lessons of machining, joining, moulding
// and lines that existed before v10 keep their ids, recall counts, and per
// question its kind, answer position and number. Wording may change.
// v13: modules rebuilt as topics × levels pin their old lessons the same way,
// one fixture per module (fixtures/v13-<moduleId>-recall-keys.json).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MODULES, loadModule, moduleOf, isRetiring } from '../src/content/courses/index.js';
import { kindOf } from '../src/core/questionkinds.js';
import { slotProblems, aliasPinProblems } from './fixtures/perf-pins.js';
import { ALIAS_WAVES, canonical, slotTargets, lessonAlias } from '../src/content/courses/aliases.js';

const fixture = (name) => JSON.parse(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8'));
const pinned = fixture('v9-recall-keys.json');

// v19 (micro lessons, design 5.3): the recall list is append-only. A pinned slot keeps its kind and
// answer position; slots appended after the pinned ones are free, so the index count and the recall
// length must be at least the pinned count. A pinned num slot may become mc or best only when it is
// listed, with its reason, in fixtures/micro-retyped-slots.json.
const retyped = fixture('micro-retyped-slots.json').slots;
const partPins = fixture('micro-parts-pins.json').lessons;

// A pinned id is found through the alias table: its slots are checked on the new id, at the carried index.
// With the empty table every id is its own canonical id and the checks are the ones from before the table.
async function assertKept(pins, waves = ALIAS_WAVES) {
  const cache = {};
  const loaded = async (id) => {
    const meta = MODULES.find((m) => m.id === moduleOf(id));
    assert.ok(meta && meta.lessons.includes(id), `${id} is no longer in the index`);
    for (const lang of ['en', 'nl']) {
      const k = `${meta.id}|${lang}`;
      cache[k] = cache[k] || await loadModule(meta.subject, meta.id, lang);
    }
    return meta;
  };
  for (const id of Object.keys(pins)) {
    const meta = await loaded(canonical(waves, id));
    if (canonical(waves, id) === id) assert.ok(meta.questions[id] >= pins[id].questions, `${id}: index question count dropped below the pinned ${pins[id].questions}`);
    // every carry target of every slot, so the modules they sit in are loaded before the sync lookup
    for (let n = 0; n < pins[id].questions; n++) for (const t of slotTargets(waves, `${id}#r${n}`)) await loaded(t.id.replace(/#r\d+$/, ''));
  }
  const recallOf = (lang, lessonId) => {
    const mod = cache[`${moduleOf(lessonId)}|${lang}`];
    const lesson = mod && mod.lessons.find((l) => l.id === lessonId);
    return lesson ? lesson.recall : null;
  };
  assert.deepEqual(aliasPinProblems(pins, waves, recallOf), []);
}

test('existing lessons keep their recall keys', async () => {
  assert.equal(Object.keys(pinned).length, 24);
  await assertKept(pinned);
});

test('v13: modules rebuilt as topics × levels keep their old lessons’ recall keys', async () => {
  const files = fs.readdirSync(new URL('./fixtures/', import.meta.url)).filter((f) => /^v13-.+-recall-keys\.json$/.test(f));
  assert.ok(files.length > 0, 'no v13 fixtures found');
  for (const f of files) {
    const pins = fixture(f);
    const mod = f.replace(/^v13-(.+)-recall-keys\.json$/, '$1');
    assert.ok(Object.keys(pins).length > 0, `${f} is empty`);
    // an id that is an alias source may have left its module (a retiring one); the others stay in it and the module has topics
    const moves = lessonAlias();
    for (const id of Object.keys(pins)) if (!(id in moves)) assert.equal(moduleOf(id), mod, `${f}: ${id} is from another module`);
    if (Object.keys(pins).some((id) => !(id in moves))) { const meta = MODULES.find((m) => m.id === mod); assert.ok(Array.isArray(meta.topics) || isRetiring(meta), `${mod} has no topics yet`); }
    await assertKept(pins);
  }
});

test('v16: flair fields add no change to existing lesson records', async () => {
  const { load, defaultState, KEY } = await import('../src/core/storage.js');
  const { awardFlair } = await import('../src/core/flair.js');
  const lessons = { 'eng.flow.takt': { read: 1, passed: 2, opened: 3, situation: { pts: 2, ts: 4 } }, 'eng.flow.balance': { read: 5 } };
  const raw = JSON.stringify({ ...defaultState(), courses: { eng: { lessons, sessions: [], plans: [], prepped: [] }, pm: { lessons: {}, sessions: [], plans: [], prepped: [] } } });
  const s = load({ getItem: (k) => (k === KEY ? raw : null), setItem() {} });
  assert.deepEqual(s.courses.eng.lessons, lessons);
  assert.deepEqual(awardFlair(s, 10).state.courses.eng.lessons, lessons);
});

test('v18: a pinned multiple-choice slot may become best, but not a puzzle kind', () => {
  assert.equal(kindOf({ options: [], answer: 'a' }), 'mc');
  assert.equal(kindOf({ kind: 'best', options: [], answer: 'a', close: 'b' }), 'best');
  assert.ok(!['mc', 'best'].includes(kindOf({ kind: 'all', options: [], answers: [] })));
});

// ---- v19: micro lessons ----
test('v19: pinned slots keep kind and key, appended slots are free', () => {
  const want = [{ kind: 'mc', answerIndex: 2 }, { kind: 'num', number: 24 }];
  const mc = (i) => ({ q: 'q', options: ['a', 'b', 'c', 'd'], answer: ['a', 'b', 'c', 'd'][i], why: 'w' });
  const num = { q: 'q', number: 24, tolerance: 1, unit: 'kWh', why: 'w' };
  const order = { q: 'q', kind: 'order', items: ['a', 'b', 'c'], why: 'w' };
  assert.deepEqual(slotProblems('x.y.z', 'en', want, [mc(2), num]), []);
  assert.deepEqual(slotProblems('x.y.z', 'en', want, [mc(2), num, order, mc(0), mc(1)]), [], 'appended slots may be any kind');
  assert.match(slotProblems('x.y.z', 'en', want, [mc(2)]).join(), /append-only/, 'a pinned slot cannot go');
  assert.match(slotProblems('x.y.z', 'en', want, [mc(1), num]).join(), /answer position changed/);
  assert.match(slotProblems('x.y.z', 'en', want, [order, num]).join(), /was multiple choice, is now order/);
  assert.match(slotProblems('x.y.z', 'en', want, [mc(2), { ...num, number: 25 }]).join(), /number changed/);
});

test('v19: a pinned num slot may become mc or best only via micro-retyped-slots.json', () => {
  const want = [{ kind: 'num', number: 17.3 }];
  const mc = { q: 'q', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' };
  const best = { q: 'q', kind: 'best', options: ['a', 'b', 'c', 'd'], answer: 'a', close: 'b', why: 'w' };
  assert.match(slotProblems('eng.gridbasics.basics', 'en', want, [mc], {}).join(), /list it in micro-retyped-slots\.json/);
  const listed = { 'eng.gridbasics.basics#r0': '17.3 kVA multi-step sum, now: what limits a 3 x 25 A connection' };
  assert.deepEqual(slotProblems('eng.gridbasics.basics', 'en', want, [mc], listed), []);
  assert.deepEqual(slotProblems('eng.gridbasics.basics', 'en', want, [best], listed), []);
  assert.match(slotProblems('eng.gridbasics.basics', 'en', want, [{ q: 'q', kind: 'order', items: ['a', 'b', 'c'], why: 'w' }], listed).join(), /becomes mc or best/);
  // every entry in the real list has a reason and names a real slot
  for (const [slot, reason] of Object.entries(retyped)) {
    assert.ok(typeof reason === 'string' && reason.trim().length > 10, `${slot}: needs a reason`);
    assert.match(slot, /^[a-z]+\.[a-z0-9]+\.[a-z0-9_]+#r\d+$/);
  }
});

// The part-id pins against the index: [] when kept. Every split lesson in the index is pinned, and
// its pin lists exactly its part ids in order (a new part is pinned in the same change); a pinned id
// never goes (it stays as a tombstone, "-id") and a tombstone is never reused.
export function partPinProblems(modules, pins) {
  const out = [];
  for (const [lessonId, pinnedIds] of Object.entries(pins)) {
    const meta = modules.find((m) => m.id === moduleOf(lessonId));
    if (!meta || !meta.lessons.includes(lessonId)) { out.push(`${lessonId} is no longer in the index`); continue; }
    const now = (meta.parts || {})[lessonId] || [];
    const live = pinnedIds.filter((id) => !id.startsWith('-'));
    const dead = pinnedIds.filter((id) => id.startsWith('-')).map((id) => id.slice(1));
    if (now.join() !== live.join()) out.push(`${lessonId}: part ids [${now.join(', ')}] differ from the pin [${live.join(', ')}]; pinned ids stay in order, a new one is appended to the pin, a removed one becomes "-id"`);
    for (const id of dead) if (now.includes(id)) out.push(`${lessonId}: part id ${id} was removed and may never be reused`);
  }
  for (const m of modules) for (const lessonId of Object.keys(m.parts || {})) if (!pins[lessonId]) out.push(`${lessonId}: is split but its part ids are not pinned in micro-parts-pins.json`);
  return out;
}

// The retype list against the recall pins: [] when every entry is a pinned num slot of a split lesson.
// A slot is keyed by the id it was pinned under; a moved lesson is split under its new id (the alias table).
export function retypeProblems(retypedSlots, modules, recallPins, waves = ALIAS_WAVES) {
  const out = [];
  for (const slot of Object.keys(retypedSlots)) {
    const [lessonId, n] = slot.split('#r');
    const now = canonical(waves, lessonId);
    const meta = modules.find((m) => m.id === moduleOf(now));
    if (!meta || !(meta.parts || {})[now]) out.push(`${slot}: a slot is retyped only when its lesson is split`);
    const pin = recallPins[lessonId];
    if (!pin || ['en', 'nl'].some((lang) => !(pin[lang] && pin[lang].recall[Number(n)] && pin[lang].recall[Number(n)].kind === 'num'))) out.push(`${slot}: only a pinned num slot can be retyped`);
  }
  return out;
}

const allRecallPins = () => Object.assign({}, pinned, ...fs.readdirSync(new URL('./fixtures/', import.meta.url))
  .filter((f) => /^v13-.+-recall-keys\.json$/.test(f)).map(fixture));

test('v19: live micro lessons keep their part ids', () => {
  assert.deepEqual(partPinProblems(MODULES, partPins), []);
  // the guard itself, on a made-up index
  const mods = [{ id: 'eng.x', lessons: ['eng.x.a', 'eng.x.b'], parts: { 'eng.x.a': ['p', 'q', 'r'] } }];
  assert.deepEqual(partPinProblems(mods, { 'eng.x.a': ['p', 'q', 'r'] }), []);
  assert.match(partPinProblems(mods, {}).join(), /not pinned/, 'a split lesson must be pinned');
  assert.match(partPinProblems(mods, { 'eng.x.a': ['p', 'q'] }).join(), /differ from the pin/, 'an added part is pinned in the same change');
  assert.match(partPinProblems(mods, { 'eng.x.a': ['p', 'q', 'r', 's'] }).join(), /differ from the pin/, 'a pinned part cannot go');
  assert.match(partPinProblems(mods, { 'eng.x.a': ['q', 'p', 'r'] }).join(), /differ from the pin/, 'nor move');
  assert.match(partPinProblems(mods, { 'eng.x.a': ['p', 'q', 'r', '-r'] }).join(), /never be reused/);
  assert.match(partPinProblems(mods, { 'eng.x.gone': ['p'] }).join(), /no longer in the index/);
});

test('v19: only a pinned num slot of a split lesson can be on the retype list', () => {
  assert.deepEqual(retypeProblems(retyped, MODULES, allRecallPins()), []);
  const mods = [{ id: 'eng.x', lessons: ['eng.x.a', 'eng.x.b'], parts: { 'eng.x.a': ['p', 'q', 'r'] } }];
  const pins = { 'eng.x.a': { en: { recall: [{ kind: 'num', number: 3 }, { kind: 'mc', answerIndex: 1 }] }, nl: { recall: [{ kind: 'num', number: 3 }, { kind: 'mc', answerIndex: 1 }] } },
    'eng.x.b': { en: { recall: [{ kind: 'num', number: 3 }] }, nl: { recall: [{ kind: 'num', number: 3 }] } } };
  assert.deepEqual(retypeProblems({ 'eng.x.a#r0': 'reason' }, mods, pins), []);
  assert.match(retypeProblems({ 'eng.x.b#r0': 'reason' }, mods, pins).join(), /only when its lesson is split/);
  // a moved lesson: split under its new id it may be retyped, else not; the pin stays on the old id
  const moved = { 'pm.old.a': { en: pins['eng.x.a'].en, nl: pins['eng.x.a'].nl } };
  const to = (target) => [{ wave: 1, lessons: { 'pm.old.a': target } }];
  assert.deepEqual(retypeProblems({ 'pm.old.a#r0': 'reason' }, mods, moved, to('eng.x.a')), []);
  assert.match(retypeProblems({ 'pm.old.a#r0': 'reason' }, mods, moved, to('eng.x.b')).join(), /only when its lesson is split/);
  assert.match(retypeProblems({ 'eng.x.a#r1': 'reason' }, mods, pins).join(), /only a pinned num slot/);
  assert.match(retypeProblems({ 'eng.x.a#r5': 'reason' }, mods, pins).join(), /only a pinned num slot/);
});

test('v19: a lesson passed before the split counts as every micro lesson done', async () => {
  const { load, KEY } = await import('../src/core/storage.js');
  const { partsDone, nextPart, partDone, applyPart, levelsDone, topicRows, nextCourseLesson, moduleMastery } = await import('../src/core/course.js');
  const { medalFor } = await import('../src/core/flair.js');
  const { testStatus, specOf, topicTestId } = await import('../src/core/testrules.js');
  const raw = fs.readFileSync(new URL('./fixtures/v18-state-before-micro.json', import.meta.url), 'utf8');
  const state = load({ getItem: (k) => (k === KEY ? raw : null), setItem() {} });
  const real = MODULES.find((m) => m.id === 'eng.gridbasics');
  const ids = ['push', 'kwh', 'ac', 'phases', 'connection', 'peak'];
  const split = { ...real, parts: { 'eng.gridbasics.basics': ids, 'eng.gridbasics.load': ['a', 'b', 'c'] } };
  const lessons = state.courses.eng.lessons;
  // the state loads unchanged: nothing is invented, nothing dropped
  assert.deepEqual(lessons, JSON.parse(raw).courses.eng.lessons);
  assert.equal(partsDone(lessons, 'eng.gridbasics.basics', ids), 6);
  assert.equal(partsDone(lessons, 'eng.gridbasics.load', ['a', 'b', 'c']), 0);
  assert.equal(nextPart(lessons, 'eng.gridbasics.basics', ids), 0);
  assert.equal(nextPart(lessons, 'eng.gridbasics.load', ['a', 'b', 'c']), 0, 'opened but not passed under the old version: part 1');
  assert.ok(ids.every((id) => partDone(lessons, 'eng.gridbasics.basics', id)));
  // what the course reads gives exactly what it gave before the split
  const lang = 'nl';
  assert.deepEqual(levelsDone(state, split), levelsDone(state, real));
  assert.deepEqual(topicRows(state, split, lang), topicRows(state, real, lang));
  assert.equal(medalFor(state, split), medalFor(state, real));
  assert.equal(moduleMastery(state, split, lang), moduleMastery(state, real, lang));
  assert.deepEqual(nextCourseLesson(state, 'eng', [split]), nextCourseLesson(state, 'eng', [real]));
  const spec = specOf(split, topicTestId(split.id, 'power'));
  assert.deepEqual(testStatus(state, split, spec), testStatus(state, real, spec));
  // replaying a passed lesson's parts gives no XP and leaves the reviews as they were
  const before = JSON.stringify(state.courseReviews);
  let s = state;
  for (const [i, id] of ids.entries()) {
    const r = applyPart(s, { subject: 'eng', lessonId: 'eng.gridbasics.basics', partId: id, partIds: ids, firstTry: i === 0 ? { 'eng.gridbasics.basics#r0': true } : {}, sure: {}, lang }, '2026-12-10', 1765400000000 + i);
    assert.equal(r.xp, 0, id);
    s = r.state;
  }
  assert.equal(s.xp, state.xp);
  assert.equal(s.courses.eng.lessons['eng.gridbasics.basics'].passed, lessons['eng.gridbasics.basics'].passed);
  // r0 was due on 2026-12-12 and a hit before it is due does not climb; the other reviews are untouched
  assert.equal(JSON.stringify(s.courseReviews), before);
});

// v19 (Speaking modules, design 1.4): Speaking becomes a course subject, and nothing a learner
// earned in the drills is moved, rewritten or lost. The new modules read the old state.
test('speaking modules: drill progress and medals survive', async () => {
  const { load, KEY } = await import('../src/core/storage.js');
  const { masteryOf } = await import('../src/core/mastery.js');
  const { DRILLS } = await import('../src/core/progress.js');
  const { titleFor, storedTitle, awardFlair, afterSync } = await import('../src/core/flair.js');
  const { dueReviews } = await import('../src/core/spaced.js');
  const { groupByDrill } = await import('../src/core/recordings.js');
  const { speakModuleModel, basicsBadge, drillsOf } = await import('../src/core/speakmodules.js');
  const { default: promptsNl } = await import('../src/content/prompts.nl.js');
  const fx = fixture('v19-state-before-speak-modules.json');
  const raw = JSON.stringify(fx.state);
  const { now } = fx.expected;
  const state = load({ getItem: (k) => (k === KEY ? raw : null), setItem() {} });
  // the old state loads as it was: history, levels, reviews, XP, streak, medals, titles
  for (const k of ['history', 'drillLevels', 'reviews', 'xp', 'streak', 'days', 'speakMedals', 'titles']) assert.deepEqual(state[k], fx.state[k], k);
  assert.equal(state.history.length, 40);
  assert.equal(new Set(state.history.map((e) => e.drill)).size, 12);
  // mastery per drill is what it was
  for (const d of DRILLS) assert.equal(masteryOf(state.history, d, now), fx.expected.mastery[d], d);
  // the module screen model of Structuren shows the same owned and practised drills, and silver
  const structure = MODULES.find((m) => m.id === 'speak.structure');
  assert.ok(structure, 'speak.structure is in the index');
  const model = speakModuleModel(state, structure, now);
  const mine = drillsOf('speak.structure');
  assert.deepEqual(model.drills.map((d) => d.drill), mine);
  assert.deepEqual(Object.fromEntries(model.drills.map((d) => [d.drill, d.mastery])), Object.fromEntries(mine.map((d) => [d, fx.expected.mastery[d]])));
  assert.equal(model.owned, mine.filter((d) => fx.expected.mastery[d] === 'own').length);
  assert.equal(model.practised, mine.filter((d) => fx.expected.mastery[d] === 'practise').length);
  assert.equal(model.medal, 'silver');
  // the basics badge stays listed; the other modules show their old groups
  assert.equal(basicsBadge(state, now), 'bronze');
  assert.equal(speakModuleModel(state, MODULES.find((m) => m.id === 'speak.talk'), now).medal, null);
  // the title never drops: the higher of the drill formula and the course formula
  assert.ok(Math.max(storedTitle(state, 'speak'), titleFor(state, 'speak', now)) >= 2);
  assert.equal(titleFor(state, 'speak', now), fx.expected.titleSpeak);
  // awarding flair and a sync never lower a medal or a title, and change no XP or streak
  const after = afterSync(state, now);
  assert.equal(after.speakMedals.structure.tier, 'silver');
  assert.equal(after.speakMedals.basics.tier, 'bronze');
  assert.ok(after.titles.speak.rank >= 2);
  assert.equal(awardFlair(state, now).state.xp, state.xp);
  assert.equal(after.xp, fx.state.xp);
  assert.deepEqual(after.streak, fx.state.streak);
  // the three due reviews are the same
  assert.deepEqual(Object.keys(state.reviews).sort(), Object.keys(fx.state.reviews).sort());
  assert.equal(dueReviews(state.reviews, '2026-12-10', promptsNl, 'nl').length, dueReviews(fx.state.reviews, '2026-12-10', promptsNl, 'nl').length);
  // recordings (metadata, as the listen-back keeps it) group as before
  assert.deepEqual(groupByDrill(fx.recordings).map((g) => g.drill), ['prep', 'listen']);
  // the course record for Speaking exists and is empty: lessons will count on top, never replace
  assert.deepEqual(state.courses.speak.lessons, {});
});

// A round a lesson started (speak.words): it adds a normal round and leaves what was there. The way back
// sits in state.ui, which an older version of the app keeps and ignores, and which never syncs.
test('a round started from a lesson leaves older rounds, medals and older clients’ state as they were', async () => {
  const { load, KEY } = await import('../src/core/storage.js');
  const { applyRound } = await import('../src/core/round.js');
  const { markSayIt, applyPart } = await import('../src/core/course.js');
  const { mergeStates } = await import('../src/core/sync.js');
  const { setVisit, cleanVisit, drillPrompt } = await import('../src/core/lessondrill.js');
  const { analyze } = await import('../src/core/metrics.js');
  const { default: nl } = await import('../src/content/prompts.nl.js');
  const fx = fixture('v19-state-before-speak-modules.json');
  const old = structuredClone(fx.state);
  // fields this version does not know, as a newer device would leave them
  old.somethingNewer = { kept: true };
  old.courses = { ...(old.courses || {}), speak: { lessons: { 'speak.words.short': { opened: 1, newerField: 'kept' } }, sessions: [], plans: [], prepped: [], newerCourseField: 7 } };
  const state = load({ getItem: (k) => (k === KEY ? JSON.stringify(old) : null), setItem() {} });
  const before = structuredClone(state);
  const prompt = drillPrompt({ id: 'real', promptId: 'work:w01' }, nl);
  const transcript = 'een twee drie vier vijf zes zeven acht negen tien';
  const now = fx.expected.now + 1000;
  const away = setVisit(state, cleanVisit({ subject: 'speak', moduleId: 'speak.words', lessonId: 'speak.words.short', partId: 'say', pending: true, ts: now }));
  let next = applyRound(away, { prompt, transcript, durationS: 30, targetS: 60, metrics: analyze(transcript, 30, 'nl'), lang: 'nl', mode: 'type' }, '2026-12-23', now).state;
  next = markSayIt(next, 'speak', 'speak.words.short', now);
  next = applyPart(next, { subject: 'speak', lessonId: 'speak.words.short', partId: 'say', partIds: ['say', 'b', 'c'], firstTry: {}, lang: 'nl' }, '2026-12-23', now).state;
  // exactly one round more, a normal one, and the older ones untouched
  assert.equal(next.history.length, before.history.length + 1);
  assert.deepEqual(next.history.slice(1), before.history);
  assert.equal(next.history[0].drill, 'real');
  assert.equal('course' in next.history[0].extra, false, 'the history entry is that of any round of this drill');
  for (const [k, m] of Object.entries(before.speakMedals || {})) assert.ok(next.speakMedals[k].ts === m.ts || next.speakMedals[k].tier !== m.tier, `${k}: a medal keeps its date unless it went up`);
  for (const [k, v] of Object.entries(before.titles || {})) assert.ok(next.titles[k].rank >= v.rank, k);
  for (const k of Object.keys(before.bests || {})) assert.ok(k in next.bests, k);
  assert.ok(next.xp > before.xp);
  assert.deepEqual(next.somethingNewer, { kept: true });
  assert.equal(next.courses.speak.newerCourseField, 7);
  assert.equal(next.courses.speak.lessons['speak.words.short'].newerField, 'kept');
  // a sync with a device still on the older state: nothing earned here or there is lost, and ui stays local
  const merged = mergeStates(next, structuredClone(before));
  assert.equal(merged.history.length, next.history.length);
  assert.equal(merged.xp, next.xp);
  assert.ok(merged.courses.speak.lessons['speak.words.short'].parts.say);
  assert.equal(merged.courses.speak.lessons['speak.words.short'].newerField, 'kept');
  assert.deepEqual(merged.somethingNewer, { kept: true });
  assert.deepEqual(merged.ui, next.ui);
  const other = mergeStates(structuredClone(before), next);
  assert.equal('drillVisit' in (other.ui || {}), false, 'the way back does not travel to another device');
  assert.equal(other.history.length, next.history.length);
  assert.equal(other.courses.speak.lessons['speak.words.short'].newerField, 'kept');
});
