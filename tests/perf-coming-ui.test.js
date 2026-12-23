// Perf wiring plan, F4: a module still to come on the course home and the map. It is listed and drawn,
// says "komt nog", and is nothing to open. The other maps and the film drawing stay byte for byte.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { MODULES, isComing } = await import('../src/content/courses/index.js');
// All eight modules are open since W7. The last one is put back to come, for this file only, so that the
// screens' handling of a module still to come stays tested.
const LAST = MODULES.find((m) => m.id === 'perf.conversation');
Object.assign(LAST, { coming: true, comingTopics: LAST.topics.map(({ id, title }) => ({ id, title })), topics: [], lessons: [], questions: {}, parts: {} });
const { mapFor } = await import('../src/content/courses/maps/index.js');
const { mapSvg, subjectMap } = await import('../src/ui/subjectmap.js');
const { courseHome, mapProgress, zoneGroups } = await import('../src/ui/coursehome.js');
const { defaultState } = await import('../src/core/storage.js');
const { translator } = await import('../src/i18n.js');
const { nextLesson, courseTodayPick } = await import('../src/core/course.js');
const { pickableModules } = await import('../src/core/realweek.js');

const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const perf = mapFor('perf');
const PERF = MODULES.filter((m) => m.subject === 'perf');
const COMING = PERF.filter(isComing); // the stand-in above; perf.data is open since D2, perf.kpis since W1, perf.goals since W2, perf.variation since W3, perf.dashboards since W4, perf.rhythm since W5, perf.behaviour since W6
const TODAY = '2026-12-23';
// perf.data as it will be once wired: live, with two lessons.
const LIVE = ['perf.data.collect.basis', 'perf.data.trust.basis'];
// Performance as it was at R1, with every module but perf.data still to come: the cases that need exactly one open module.
const R1 = MODULES.map((m) => (m.subject === 'perf' && m.id !== 'perf.data' && !m.coming ? { ...m, coming: true, topics: [], lessons: [], questions: {}, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
const oneLive = R1.map((m) => (m.id === 'perf.data' ? { ...m, coming: false, comingTopics: undefined, topics: undefined, lessons: LIVE, questions: {} } : m));
const progressFor = (modules = MODULES, lang = 'nl') => mapProgress(defaultState(), 'perf', perf, translator(lang), modules);
const groups = (svg) => [...svg.matchAll(/<g class="map-place[^"]*"[^>]*>/g)].map((m) => m[0]);
const appOf = (state, went = []) => ({ state, lang: 'nl', t: translator('nl'), today: () => TODAY, go: (...a) => went.push(a), setState() {}, openModule: async () => ({ lessons: [] }) });

test('the other maps are drawn byte for byte as before, in the film and in the app', () => {
  const pinned = {
    'eng nl null': ['00b5bdd3382b8664', '0cd36eaf993bb8e8'], 'eng nl phone': ['042be790ce593a8f', 'bd6ff65a588f77c2'],
    'eng en null': ['baf8feef028c28a0', '338ec294e2e0a8a8'], 'eng en phone': ['78654bbab08938a0', '4813865da2edd90f'],
    // W7 took the pm.perform place off the pm map and widened the four beside it.
    'pm nl phone': ['5a50b6d1f0e26671', '2d98739bf0482db2'], 'pm en phone': ['993529fa38a76f2c', '659512dd9e196a43'],
  };
  for (const [key, [plain, app]] of Object.entries(pinned)) {
    const [s, lang, l] = key.split(' ');
    const layout = l === 'null' ? null : l;
    assert.equal(sha(mapSvg(mapFor(s), { lang, layout })), plain, `${key} plain`);
    assert.equal(sha(mapSvg(mapFor(s), { lang, layout, interactive: true, progress: mapProgress(defaultState(), s, mapFor(s), translator(lang)) })), app, `${key} app`);
  }
  // The film drawing (not interactive) never changes, not even for a map with coming modules.
  assert.equal(sha(mapSvg(mapFor('speak'), { lang: 'nl' })), 'e88d4445e27e03e8');
  assert.equal(sha(mapSvg(perf, { lang: 'nl' })), 'b4c9e078ad41e732');
});

test('a coming place is a picture with a name, not a button, and says "komt nog" in words', () => {
  for (const layout of [null, 'phone']) {
    const svg = mapSvg(perf, { lang: 'nl', layout, interactive: true, progress: progressFor() });
    const g = groups(svg);
    assert.equal(g.length, 8);
    const coming = g.filter((x) => !/data-module="perf\.(data|goals|kpis|variation|dashboards|rhythm|behaviour)"/.test(x));
    assert.equal(coming.length, 1);
    for (const x of coming) {
      assert.match(x, /class="map-place coming"/);
      assert.match(x, /role="img"/);
      assert.doesNotMatch(x, /tabindex|role="button"|aria-label/);
    }
    assert.equal((svg.match(/<title>[^<]+, komt nog<\/title>/g) || []).length, 1);
    assert.equal((svg.match(/<text class="map-soon"[^>]*>komt nog<\/text>/g) || []).length, 1);
    assert.equal((svg.match(/class="map-prog"/g) || []).length, 7, 'no empty bar on a coming place');
    assert.equal((svg.match(/class="map-zone-count/g) || []).length, 3, 'no 0/0');
  }
  assert.match(mapSvg(perf, { lang: 'en', interactive: true, progress: progressFor(MODULES, 'en') }), /<title>The conversations, to come<\/title>/);
});

test('a module that goes live becomes the one button of the map', () => {
  const svg = mapSvg(perf, { lang: 'nl', interactive: true, modules: oneLive, progress: progressFor(oneLive) });
  const buttons = groups(svg).filter((g) => g.includes('role="button"'));
  assert.equal(buttons.length, 1);
  assert.match(buttons[0], /data-module="perf\.data"/);
  assert.match(buttons[0], /tabindex="0"/);
  assert.equal((svg.match(/class="map-soon"/g) || []).length, 7);
  assert.equal((svg.match(/class="map-prog"/g) || []).length, 1);
});

test('a click, Enter or Space on a coming place opens nothing', () => {
  const opened = [];
  const wrap = subjectMap({ lang: 'nl' }, perf, { onPlace: (id) => opened.push(id), progress: progressFor() });
  const place = (cls, id) => { const el = document.createElement('g'); el.className = cls; el.setAttribute('data-module', id); return el; };
  for (const [cls, id] of [['map-place coming', 'perf.conversation'], ['map-place', 'perf.data']]) {
    const target = place(cls, id);
    wrap.dispatch('click', { target });
    wrap.dispatch('keydown', { target, key: 'Enter' });
    wrap.dispatch('keydown', { target, key: ' ' });
  }
  assert.deepEqual(opened, ['perf.data', 'perf.data', 'perf.data']);
});

test('the zones count live modules only; a zone with none has no count', () => {
  assert.deepEqual(progressFor().zones, { 'perf.field.direction': { done: 0, total: 36 }, 'perf.field.data': { done: 0, total: 44 }, 'perf.field.people': { done: 0, total: 24 } });
  assert.deepEqual(progressFor(oneLive).zones, { 'perf.field.data': { done: 0, total: 2 } });
  for (const id of COMING.map((m) => m.id)) assert.deepEqual(progressFor().places[id], { done: 0, total: 0, label: 'komt nog', soon: true });
});

test('the course home lists a coming module as a plain block with its topics, never a button or a fold', () => {
  const el = courseHome(appOf(defaultState()), 'perf');
  const rows = Array.from(el.querySelectorAll('.module-coming'));
  assert.equal(rows.length, 1);
  for (const [i, row] of rows.entries()) {
    assert.equal(row.tagName, 'DIV');
    assert.equal(row.querySelectorAll('button').length + row.querySelectorAll('details').length + row.querySelectorAll('[tabindex]').length, 0);
    assert.match(row.textContent, /Komt eraan/);
    const meta = zoneGroups('perf', perf).flatMap((g) => g.modules).filter(isComing)[i];
    assert.equal(row.querySelectorAll('.coming-row').length, meta.comingTopics.length);
    assert.ok(row.textContent.includes(meta.blurb.nl));
  }
  const list = el.querySelector('.all-modules').textContent;
  assert.doesNotMatch(list, /0\/0/);
  for (const row of rows) assert.equal(row.querySelectorAll('.pbar').length, 0, 'no empty bar');
  assert.match(el.querySelector('.map-hint').textContent, /^Tik op een open plek om te beginnen\./);
  // A subject without coming modules says what it said.
  assert.match(courseHome(appOf(defaultState()), 'eng').querySelector('.map-hint').textContent, /^Tik op een plek om de module te openen\./);
});

test('no step ever leads into a coming module', () => {
  const s = defaultState();
  assert.equal(COMING.length, 1);
  assert.ok(COMING.every((m) => nextLesson(s, m) === null));
  assert.deepEqual(pickableModules('perf').map((m) => m.id), ['perf.goals', 'perf.kpis', 'perf.data', 'perf.variation', 'perf.dashboards', 'perf.rhythm', 'perf.behaviour']);
  const first = courseTodayPick(s, 'perf', 'nl', TODAY);
  assert.deepEqual([first.reason, first.moduleId, first.lessonId], ['lesson', 'perf.goals', 'perf.goals.smart']);
  // An event with only a coming topic never leads into it.
  const event = { id: 'e1', type: 'meeting', date: TODAY, text: 'review', reflection: null };
  const only = { ...s, events: [{ ...event, topics: ['perf.conversation'] }] };
  assert.equal(courseTodayPick(only, 'perf', 'nl', TODAY).moduleId, 'perf.goals');
  // A coming topic before a live one: the live module's first lesson, not an empty button.
  const both = { ...s, events: [{ ...event, topics: ['perf.conversation', 'perf.data'] }] };
  const pick = courseTodayPick(both, 'perf', 'nl', TODAY, oneLive);
  assert.deepEqual([pick.moduleId, pick.lessonId], ['perf.data', LIVE[0]]);
  // With questions to refresh, the pick names the live module too: the map and the start card use that name.
  const asked = oneLive.map((m) => (m.id === 'perf.data' ? { ...m, questions: { [LIVE[0]]: 3 } } : m));
  const known = { ...both, courses: { ...s.courses, perf: { lessons: { [LIVE[0]]: { passed: 1 } }, sessions: [] } } };
  const prep = courseTodayPick(known, 'perf', 'nl', TODAY, asked);
  assert.deepEqual([prep.reason, prep.moduleId], ['prep', 'perf.data']);
});

// F5. A node test cannot see pixels: e2e/look.mjs measures the tabs. Pinned here: the parts they are made of.
test('the subject bar holds four tabs in two pairs, each with an icon and a label, the chosen one pressed', async () => {
  const { subjectBar } = await import('../src/ui/subjectbar.js');
  const bar = subjectBar({ t: translator('nl'), subject: 'perf', setSubject() {} });
  const pairs = Array.from(bar.querySelectorAll('.subject-pair'));
  assert.deepEqual(pairs.map((p) => p.querySelectorAll('.subject-tab').length), [2, 2]);
  const tabs = Array.from(bar.querySelectorAll('.subject-tab'));
  assert.deepEqual(tabs.map((x) => x.textContent), ['Spreken', 'Engineering', 'Projecten', 'Prestaties']);
  for (const tab of tabs) assert.ok(tab.querySelector('span'));
  assert.deepEqual(tabs.map((x) => x.getAttribute('aria-pressed')), ['false', 'false', 'false', 'true']);
});

test('every zone of the Prestaties map has a colour, on the map and on the tour', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const z of perf.zones.map((x) => x.field.split('.').pop())) {
    assert.match(css, new RegExp(`\\.z-${z} \\{ --zone:`), `map ${z}`);
    assert.match(css, new RegExp(`\\.zd-${z}\\b[^{]*\\{ --zone:`), `tour ${z}`);
  }
  assert.match(css, /\.subject-tab\.on \{[^}]*box-shadow:/, 'the chosen tab has a mark that is not only a colour');
});
