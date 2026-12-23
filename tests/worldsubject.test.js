// World knowledge, design step 1: a fifth subject the code knows and nobody sees yet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { defaultState, load, save, cleanTitles } = await import('../src/core/storage.js');
const { mergeStates, syncable } = await import('../src/core/sync.js');
const { ALL_SUBJECTS, SUBJECT_BAR, TRACKS, MODULES, FIELDS, shownSubjects, loadModule, loadOpeners, loadIntroTexts, lessonTotal, isComing, subjectOf, moduleOf } = await import('../src/content/courses/index.js');
const today = await import('../src/core/today.js');
const { homeSubject } = today;
const { shownTabs, SUBJECT_TABS } = await import('../src/ui/subjectbar.js');
const { tourModel } = await import('../src/core/tour.js');
const { awardFlair, newTitles, newMedals, SUBJECTS_TITLED } = await import('../src/core/flair.js');
const { dueFor } = await import('../src/ui/flairui.js');
const { STRINGS } = await import('../src/i18n.js');
const nl = (await import('../src/content/prompts.nl.js')).default;
const { mem } = await import('./fixtures/perf-gen.js');

const reload = (s) => { const b = mem(); save(b, s); return load(b); };
const world = MODULES.filter((m) => m.subject === 'world');
const OPEN_BAR = [...SUBJECT_BAR, 'world'];

test('one list of subjects, and World knowledge is in it but not on screen', () => {
  assert.deepEqual(ALL_SUBJECTS, ['eng', 'pm', 'speak', 'perf', 'world']);
  assert.deepEqual(SUBJECT_BAR, ['speak', 'eng', 'pm', 'perf']);
  assert.equal(SUBJECTS_TITLED, ALL_SUBJECTS);
  assert.deepEqual(Object.keys(defaultState().courses), ALL_SUBJECTS);
});

test('no other file in the app keeps its own list of the subjects', () => {
  const dir = new URL('../src/', import.meta.url);
  const files = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.js')).map((f) => [f.replaceAll('\\', '/'), fs.readFileSync(new URL(f, dir), 'utf8')]);
  // two subjects side by side is already a list; badges.js: the full-moon badge is about Engineering and Projects only
  const list = files.filter(([, s]) => /\[\s*'(speak|eng|pm|perf|world)'\s*,\s*'(speak|eng|pm|perf|world)'/.test(s)).map(([f]) => f);
  assert.deepEqual(list.sort(), ['content/courses/index.js', 'core/badges.js']);
  // a condition that names them one by one is a list too
  const chain = files.filter(([, s]) => /=== '(eng|pm|perf|world)' \|\| \w+(?:\.\w+)? === '(eng|pm|perf|world)'/.test(s)).map(([f]) => f);
  assert.deepEqual(chain.sort(), ['content/courses/validate.js', 'core/tour.js'], 'validate: which subjects need a pushback; tour: the two that are always listed');
});

test('Money is written, the other five are coming, four topics and 16 lessons each', () => {
  assert.deepEqual(world.map((m) => m.id), ['how', 'earth', 'money', 'power', 'business', 'history'].map((x) => `world.${x}`));
  for (const m of world) {
    if (m.id === 'world.money') {
      assert.ok(!isComing(m) && !m.comingTopics);
      assert.equal(m.topics.length, 4);
      assert.equal(m.lessons.length, 16);
      assert.match(m.checkBy, /^\d{4}-\d{2}-\d{2}$/);
    } else {
      assert.ok(isComing(m), m.id);
      assert.equal(m.comingTopics.length, 4, m.id);
      assert.deepEqual([m.topics, m.lessons, m.questions], [[], [], {}], m.id);
    }
    assert.ok(TRACKS.world.includes(m.track), m.id);
    for (const lang of ['nl', 'en']) assert.ok(m.title[lang] && m.blurb[lang] && STRINGS[lang][`track_${m.track}`], `${m.id} ${lang}`);
  }
  assert.equal(world.reduce((n, m) => n + lessonTotal(m), 0), 96);
  const fields = FIELDS.filter((f) => f.subject === 'world');
  assert.deepEqual(fields.flatMap((f) => f.modules).sort(), world.map((m) => m.id).sort());
  for (const lang of ['nl', 'en']) {
    assert.equal(STRINGS[lang].subject_world, lang === 'nl' ? 'Wereldkennis' : 'World knowledge');
    assert.ok(STRINGS[lang].welcomeSubject_world);
  }
});

// Design 2026-12-23 (world history): the module sits after Companies and markets, in the zone Money, power and business.
test('history has its four topics and stands last, in the second zone', () => {
  const h = world.find((m) => m.id === 'world.history');
  assert.deepEqual(h.comingTopics.map((t) => [t.id, t.title.nl, t.title.en]), [
    ['accel', 'De grote versnelling', 'The great acceleration'],
    ['empire', 'Rijken en hun einde', 'Empires and their end'],
    ['wars', 'Twee wereldoorlogen', 'Two world wars'],
    ['coldwar', 'Koude Oorlog en daarna', 'The Cold War and after'],
  ]);
  assert.equal(h.track, 'society');
  assert.deepEqual(FIELDS.find((f) => f.id === 'world.field.society').modules, ['world.money', 'world.power', 'world.business', 'world.history']);
  assert.deepEqual(FIELDS.find((f) => f.id === 'world.field.works').modules, ['world.how', 'world.earth']);
});

test('a coming world module loads empty, the openers are of Money only, and each has an intro text', async () => {
  assert.deepEqual(await loadModule('world', 'world.how', 'nl'), { lessons: [] });
  for (const lang of ['nl', 'en']) assert.equal((await loadModule('world', 'world.money', lang)).lessons.length, 16, lang);
  assert.deepEqual(Object.keys(await loadOpeners('world')).sort(), ['debt', 'growth', 'inflation', 'trade'].map((t) => `world.money/${t}`).sort());
  const texts = await loadIntroTexts();
  for (const m of world) for (const lang of ['nl', 'en']) assert.equal(texts[m.id][lang].length, 2, `${m.id} ${lang}`);
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of ['maps/world.js', 'openers.world.js', 'world/money.nl.js', 'world/money.en.js', 'pictures/world.money.js']) assert.ok(sw.includes(`'src/content/courses/${f}'`), f);
});

test('nothing on screen shows it: bar, start screen, tour, shown subjects and a remembered choice', () => {
  assert.ok(!shownSubjects().includes('world'));
  assert.ok(!shownTabs().some(([id]) => id === 'world'));
  assert.ok(!SUBJECT_TABS.some(([id]) => id === 'world'));
  assert.ok(!today.SUBJECTS.includes('world'));
  if (today.startCards) assert.ok(!today.startCards(defaultState(), '2026-12-23', nl, 'nl', Date.parse('2026-12-23T12:00:00Z')).some((c) => c.subject === 'world'));
  assert.ok(!tourModel(null).some((s) => s.id === 'world'));
  assert.equal(homeSubject({ subject: 'world' }), 'start');
});

test('what waits in a subject that is not on screen is not in the total of the start screen', () => {
  // a box of a lesson this version has, filed under a subject that is not on the bar: he could never open it
  const m = MODULES.find((x) => x.subject === 'perf' && x.lessons.length);
  const id = m.lessons[0];
  const box = (subject) => ({ box: 1, due: '2020-01-01', lesson: id, subject, lang: 'nl' });
  const app = (subject) => ({ state: { ...defaultState(), courseReviews: { [`nl|${id}#r0`]: box(subject) } }, lang: 'nl', t: (k) => k, today: () => '2026-12-23', dueReviews: () => [] });
  assert.equal(dueFor(app('perf'), 'start'), 1);
  assert.equal(dueFor(app('perf'), 'start', ['speak', 'eng', 'pm']), 0);
  assert.equal(dueFor(app('world'), 'start'), 0);
});

test('every subject on the bar has its icon, its name and its words; a picture where this version has pictures', async () => {
  const scenes = await import('../src/core/scenes.js');
  for (const [id, icon] of shownTabs()) {
    assert.ok(icon, id);
    for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang][`subject_${id}`] && STRINGS[lang][`welcomeSubject_${id}`], `${lang} ${id}`);
    for (const table of ['SUBJECT_PICTURES', 'SUBJECT_SCENES']) if (scenes[table]) assert.ok(Object.hasOwn(scenes[table], id), `${table} ${id}`);
  }
});

test('one switch opens it: the bar list decides whether and where it shows', () => {
  assert.deepEqual(shownSubjects(MODULES, OPEN_BAR), ['eng', 'pm', 'speak', 'perf', 'world']);
  assert.deepEqual(shownTabs(MODULES, OPEN_BAR).at(-1), ['world', 'globe']);
  assert.deepEqual(shownTabs(MODULES, ['world', ...SUBJECT_BAR])[0], ['world', 'globe']);
});

test('storage keeps the world record, title, remembered subject and plan draft, cleaned by shape', () => {
  const s = defaultState();
  s.courses.world = { ...s.courses.world, lessons: { 'world.money.inflation': { read: 1, passed: 2 } }, medals: { 'world.money': { tier: 'bronze', ts: 3 }, bad: 'x' }, sessions: 'junk', title: { rank: 2, ts: 4, extra: 1 } };
  s.ui = { subject: 'world', planDraft: { subject: 'world', lessonId: 'world.money.inflation', text: 'ask' } };
  const back = reload(s);
  assert.deepEqual(back.courses.world.lessons, s.courses.world.lessons);
  assert.deepEqual(back.courses.world.medals, { 'world.money': { tier: 'bronze', ts: 3 } });
  assert.deepEqual(back.courses.world.sessions, []);
  assert.deepEqual(back.courses.world.title, { rank: 2, ts: 4 });
  assert.equal(back.ui.subject, 'world');
  assert.equal(back.ui.planDraft.subject, 'world');
  assert.deepEqual(cleanTitles({ world: { rank: 1, ts: 1 } }), { world: { rank: 1, ts: 1 } });
  assert.deepEqual(cleanTitles({ world: { rank: 9, ts: 1 } }), {});
});

test('a world title is also kept inside courses.world, and comes back from there', () => {
  const s = defaultState();
  s.titles = { world: { rank: 2, ts: 7 } };
  const a = reload(s);
  assert.deepEqual(a.courses.world.title, { rank: 2, ts: 7 });
  // the titles entry gone (an app without World knowledge cleaned it away): the course copy restores it
  const cloud = syncable(a);
  delete cloud.titles.world;
  assert.deepEqual(mergeStates(reload(defaultState()), cloud).titles.world, { rank: 2, ts: 7 });
  // nothing is written for a subject without a title
  assert.equal('title' in reload(defaultState()).courses.world, false);
});

// Money is written but the subject is not on the bar: nothing of it may show before the subject opens.
test('a written module of a subject that is not on screen stays out of every list', async () => {
  const { pickableModules } = await import('../src/core/realweek.js');
  const { newBadges } = await import('../src/core/badges.js');
  const { newLookBacks } = await import('../src/core/lookback.js');
  const fresh = defaultState();
  assert.ok(!shownSubjects().flatMap((s) => pickableModules(s)).some((m) => m.subject === 'world'));
  assert.doesNotMatch(JSON.stringify(awardFlair(fresh, 1)), /"world\.money|"tier"/);
  assert.deepEqual(newBadges(fresh, 1), []);
  assert.doesNotMatch(JSON.stringify(newLookBacks(fresh)), /world\./);
  assert.ok(!tourModel(null).some((s) => JSON.stringify(s).includes('world.money')));
});

// "I know this already" writes to the record and to spaced review, so it is closed in the rules, not only on screen.
test('"I know this already" is closed for a module of a subject that is not on screen, and opens with the bar', async () => {
  const { checkOpen, applyCheck } = await import('../src/core/levelcheck.js');
  const meta = MODULES.find((m) => m.id === 'world.money');
  assert.equal(checkOpen(defaultState(), meta, 1), false);
  assert.equal(checkOpen(defaultState(), meta, 1, OPEN_BAR), true);
  const lesson = (await loadModule('world', 'world.money', 'nl')).lessons[0];
  const questions = lesson.recall.map((q) => ({ ...q, topic: 'inflation', lessonId: lesson.id }));
  const results = Object.fromEntries(questions.map((q) => [q.id, true]));
  assert.equal(applyCheck(defaultState(), { subject: 'world', meta, level: 1, questions, results, lang: 'nl' }, '2026-12-23', 1), null);
});

// The start screen's next step, also with stored data that says he last worked in World knowledge: never the hidden
// subject. "I know this already" sits on the module screen only, which the bar does not lead to.
test('the start screen never offers the hidden subject, also when stored data says he worked there', async () => {
  const { startNext } = await import('../src/core/today.js');
  const ids = MODULES.find((m) => m.id === 'world.money').lessons;
  const now = Date.parse('2026-12-23T12:00:00Z');
  const worked = { ...defaultState(), courses: { world: { lessons: { [ids[0]]: { read: now - 1000 } }, sessions: [{ day: '2026-12-23', kind: 'lesson', ts: now - 500 }] } } };
  for (const state of [defaultState(), worked]) {
    const n = startNext(state, '2026-12-23', nl, 'nl', now);
    assert.notEqual(n.subject, 'world');
    assert.doesNotMatch(JSON.stringify(n), /world\./);
  }
});

test('a coming subject earns no title or medal, and a world id names its subject', () => {
  assert.deepEqual(newMedals(defaultState(), 'world'), []);
  assert.ok(!newTitles(defaultState(), 1).some((t) => t.subject === 'world'));
  assert.ok(!awardFlair(defaultState(), 1).titles.some((t) => t.subject === 'world'));
  assert.equal(subjectOf('world.now.d20261228#r2'), 'world');
  assert.equal(moduleOf('world.now.d20261228#r2'), 'world.now');
});

test('subject names that reach a prototype are never read as a subject', () => {
  const hostile = '{"xp":1,"history":[],"ui":{"subject":"constructor","planDraft":{"subject":"__proto__","lessonId":"a.b.c","text":"x"}},'
    + '"titles":{"__proto__":{"rank":2,"ts":1},"constructor":{"rank":2,"ts":1}},'
    + '"courses":{"__proto__":{"lessons":{"world.money.x":{"passed":1}},"title":{"rank":4,"ts":1}},"constructor":{"lessons":{}},"world":{"__proto__":{"title":{"rank":4,"ts":1}},"title":{"rank":"<b>","ts":1}}}}';
  const s = load({ getItem: () => hostile, setItem() {} });
  assert.deepEqual(Object.keys(s.courses), ALL_SUBJECTS);
  assert.deepEqual(s.titles, {});
  assert.deepEqual(s.courses.world.lessons, {});
  assert.equal('title' in s.courses.world, false);
  assert.equal('subject' in s.ui || 'planDraft' in s.ui, false);
  const m = mergeStates(defaultState(), JSON.parse(hostile));
  assert.deepEqual(Object.keys(m.courses).sort(), [...ALL_SUBJECTS].sort());
  assert.deepEqual(m.titles, {});
  assert.equal(m.courses.world.title, undefined);
  for (const x of [s, m]) for (const o of [x.courses, x.courses.world, x.titles]) assert.equal(Object.getPrototypeOf(o), Object.prototype);
  assert.equal(homeSubject({ subject: '__proto__' }), 'start');
  assert.equal(homeSubject({ subject: ['world'] }), 'start');
});
