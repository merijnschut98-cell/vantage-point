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
  const own = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.js'))
    .filter((f) => /\[\s*'(speak|eng|pm|perf)'\s*,\s*'(speak|eng|pm|perf)'\s*,\s*'(speak|eng|pm|perf)'/.test(fs.readFileSync(new URL(f, dir), 'utf8')));
  assert.deepEqual(own, ['content/courses/index.js']);
});

test('the six modules are coming, four topics and 16 lessons each', () => {
  assert.deepEqual(world.map((m) => m.id), ['how', 'earth', 'history', 'money', 'power', 'business'].map((x) => `world.${x}`));
  for (const m of world) {
    assert.ok(isComing(m), m.id);
    assert.equal(m.comingTopics.length, 4, m.id);
    assert.deepEqual([m.topics, m.lessons, m.questions], [[], [], {}], m.id);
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

test('a coming world module loads empty, its openers file is empty, and each has an intro text', async () => {
  assert.deepEqual(await loadModule('world', 'world.money', 'nl'), { lessons: [] });
  assert.deepEqual(await loadOpeners('world'), {});
  const texts = await loadIntroTexts();
  for (const m of world) for (const lang of ['nl', 'en']) assert.equal(texts[m.id][lang].length, 2, `${m.id} ${lang}`);
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of ['maps/world.js', 'openers.world.js']) assert.ok(sw.includes(`'src/content/courses/${f}'`), f);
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

test('a coming subject earns no title or medal, and a world id names its subject', () => {
  assert.deepEqual(newMedals(defaultState(), 'world'), []);
  assert.ok(!newTitles(defaultState(), 1).some((t) => t.subject === 'world'));
  assert.ok(!awardFlair(defaultState(), 1).titles.some((t) => t.subject === 'world'));
  assert.equal(subjectOf('world.now.d20261228#r2'), 'world');
  assert.equal(moduleOf('world.now.d20261228#r2'), 'world.now');
});
