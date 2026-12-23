// Course home: one next thing, the due questions, and the module map.
import { h, enableOnFail, rowCard } from './dom.js';
import { ico } from './icons.js';
import { masteryBadge, progressBar } from './home.js';
import { MODULES, TRACKS, FIELDS, topicsOf, placeOf, moduleOf, hasBank, partsOf, isRetiring, isComing } from '../content/courses/index.js';
import { comingTopicsOf } from '../core/speakmodules.js';
import { mapFor } from '../content/courses/maps/index.js';
import { subjectMap } from './subjectmap.js';
import { guideOn, guideSays, statusLine } from './guide.js';
import { standingPanel } from './standing.js';
import { courseTodayPick, moduleMastery, nextLesson, levelsDone, dueNow, dueWaiting, reviewsLeftToday, dueSkipped, skipDueToday, partsDone, newQuestions, openPlans } from '../core/course.js';
import { pathModel, topicPath } from './pathmap.js';
import { medalSeal, metaSeal, moduleEndModel, goalLine, goldNote, stepName } from './flairui.js';
import { testRows, testLabel } from './practicetest.js';
import { specOf, testStatus, topicTestId } from '../core/practicetest.js';
import { mapNextModule } from '../core/coursereview.js';
import { minutesLeft } from '../core/micro.js';
import { FROM_MODULE } from '../core/moduleexit.js';
import { moduleTier, trackProgress, openTrack } from '../core/layout.js';
import { reelOn } from '../core/reel.js';
import { isDone, showsKnown } from '../core/known.js';
import { stackCard, shelf, shelfItems } from './deckhome.js';
import { caseBlock } from './caseblock.js';
import { nowCard } from './nowpack.js';
import { dueCourseQuestions, dueCount } from '../core/coursereview.js';

export const COURSE_ICON = { test: 'notebook-pen', apply: 'pen-line', prep: 'calendar', due: 'repeat', lesson: 'book-open', situation: 'drama', sayIt: 'mic', maintain: 'wrench', done: 'circle-check' };

// The reason line for a course pick: a lesson for an event says so; prep names the event.
export const courseWhy = (t, pick) => t(`courseWhy_${pick.why || pick.reason}`, pick.eventText || '');

// "Draaien · Gevorderd" for a lesson in a topic module; '' otherwise.
export function placeLabel(t, lang, lessonId, modules = MODULES) {
  const p = placeOf(lessonId, modules);
  return p ? t('topicLevel', p.topic.title[lang] || p.topic.title.en, t(`level_${p.level}`)) : '';
}

// The why line of a course pick: a topic lesson names its topic and level, a
// lesson elsewhere its module.
// A split lesson says which micro lesson comes next (resume), or how many it has (fresh).
const partWhy = (t, pick) => (pick.part && pick.lessonId ? ` · ${pick.part.resume ? t('partOf', pick.part.index + 1, pick.part.total) : t('partsCount', pick.part.total)}` : '');

export function pickWhy(t, lang, pick, meta, modules = MODULES) {
  if (pick.part && pick.reason === 'lesson') return pickWhyBase(t, lang, { ...pick, part: undefined }, meta, modules) + partWhy(t, pick);
  return pickWhyBase(t, lang, pick, meta, modules);
}

function pickWhyBase(t, lang, pick, meta, modules = MODULES) {
  if (pick.reason === 'test' && meta) {
    const spec = specOf(meta, pick.testId);
    return spec ? `${courseWhy(t, pick)} · ${testLabel(t, meta, spec, lang)}` : courseWhy(t, pick);
  }
  const place = pick.topicId && pick.lessonId ? placeLabel(t, lang, pick.lessonId, modules) : '';
  if (place) return `${courseWhy(t, pick)} · ${place}`;
  return meta && pick.lessonId ? `${courseWhy(t, pick)} · ${meta.title[lang] || meta.title.en}` : courseWhy(t, pick);
}

function modTitle(app, meta) { return meta.title[app.lang] || meta.title.en; }

// A plan follow-up that is due, as its own quiet row, when the today card asks something else: a lesson left
// halfway comes first there, and the start screen does not show plans at all (design B).
export function planRow(app, subject, pickReason = null) {
  if (pickReason === 'apply') return null;
  const plan = openPlans(app.state, subject, app.today())[0];
  return plan ? rowCard({ cls: 'plan-row', icon: 'pen-line', label: app.t('applyTitle'), meta: plan.text, onclick: () => app.go('apply', { subject, planId: plan.id }) }) : null;
}

// Opens what the Today card or a lesson row points at.
export function openPick(app, subject, pick) {
  if (pick.reason === 'apply') return app.go('apply', { subject, planId: pick.planId });
  if (pick.reason === 'prep') return app.go('due', { subject, questionIds: pick.questionIds, prep: pick.eventId });
  if (pick.reason === 'due') return app.go('due', { subject });
  if (pick.reason === 'maintain') return app.go('due', { subject, questionIds: [pick.questionId], maintenance: true });
  if (pick.reason === 'lesson') return app.go('lesson', { subject, moduleId: pick.moduleId, lessonId: pick.lessonId });
  if (pick.reason === 'situation') return app.go('situation', { subject, moduleId: pick.moduleId, lessonId: pick.lessonId });
  if (pick.reason === 'sayIt') return app.startSayIt(subject, pick.moduleId, pick.lessonId);
  if (pick.reason === 'test') return app.go('test', { subject, moduleId: pick.moduleId, testId: pick.testId });
  return null;
}

// What Ken says in the Continue card: the reviews that wait, else what is left of the lesson, else why this step.
export function continueLine(t, lang, pick, meta, due = 0) {
  if (due > 0) return statusLine(t, { due });
  if (pick.reason === 'lesson' && pick.part) return t('andonLeft', pick.part.total - pick.part.index);
  return pickWhy(t, lang, pick, meta);
}

// The Continue card (Look Task 6): Ken walking with one bubble, then one primary button. With the guide
// off, the same sentence is plain text and nothing is left where he stood.
function todayCard(app, subject, pick, due = 0) {
  const t = app.t;
  const meta = pick.moduleId ? MODULES.find((m) => m.id === pick.moduleId) : null;
  // A split lesson in a reel module is a fanned stack with a ring (deck home); everything else keeps Ken's card.
  if (pick.reason === 'lesson' && pick.part && reelOn(pick.moduleId)) {
    return stackCard(app, {
      moduleId: pick.moduleId, lessonId: pick.lessonId, title: stepName(app, pick) || '',
      place: [meta && (meta.title[app.lang] || meta.title.en), pick.level ? t(`level_${pick.level}`) : ''].filter(Boolean).join(' · '),
      done: pick.part.index, total: pick.part.total, minutes: minutesLeft(pick.part),
      onOpen: () => openPick(app, subject, pick),
    });
  }
  const line = continueLine(t, app.lang, pick, meta, due);
  const says = guideSays(app.state, { mood: 'go', size: 72, line });
  const name = pick.reason === 'lesson' ? stepName(app, pick) : null;
  const label = name ? t('courseGoLesson', name) : t('courseGo');
  return h('section', { class: 'card today-card course-today', 'data-reason': pick.reason },
    says || h('p', { class: 'today-why', 'aria-live': 'polite' }, line),
    pick.reason === 'done' ? null : h('button', {
      class: 'btn btn-primary today-go',
      onclick: (e) => { const btn = e.currentTarget; btn.disabled = true; enableOnFail(btn, openPick(app, subject, pick)); },
    }, ico('play'), ' ', label),
    // Too many reviews today: skip them, no penalty; the lesson becomes the next step (v18 F3).
    pick.reason === 'due' ? h('button', {
      class: 'btn btn-ghost small today-skip',
      onclick: () => { app.setState(skipDueToday(app.state, subject, app.today())); app.go('home'); },
    }, t('dueSkipToday')) : null);
}

// The meta line every module shares: difficulty (Instap / Verdieping /
// Specialist), mastery once it is more than "learn", and progress as a bar
// with its count.
export function moduleMeta(app, meta, count) {
  const t = app.t;
  const { done, total } = levelsDone(app.state, meta);
  const m = moduleMastery(app.state, meta, app.lang);
  return [
    h('span', { class: 'pill tier' }, t(`tier_${moduleTier(meta.level)}`)),
    m === 'learn' ? null : masteryBadge(t, m),
    metaSeal(t, app.state, meta),
    progressBar(total ? done / total : 0),
    h('span', { class: 'muted small module-count' }, count),
  ];
}

const topicTitle = (app, topic) => topic.title[app.lang] || topic.title.en;

// The module's title line and meta: one summary shared by the tappable row.
export function modSummary(app, meta, tag, attrs, ...bits) {
  // In Dutch, the English name sits small under the title (he needs both words
  // at work); aria-hidden so a screen reader says the Dutch title once.
  const en = app.lang === 'nl' && meta.title.en && meta.title.en !== meta.title.nl ? meta.title.en : null;
  return h(tag, { class: 'module-row', ...attrs },
    h('span', { class: 'module-title' }, modTitle(app, meta)),
    en ? h('span', { class: 'term-en module-en-line', lang: 'en', 'aria-hidden': 'true' }, en) : null,
    h('span', { class: 'module-meta' }, ...bits));
}

const openLesson = (app, meta) => (lessonId) => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId, from: FROM_MODULE });

// The topic test's stop under a finished topic's flag (v18 T2); null until the flag shows.
function topicTest(app, meta, topic) {
  if (!topic.done || !hasBank(meta.id)) return null; // no bank, no test: no stop
  const st = testStatus(app.state, meta, specOf(meta, topicTestId(meta.id, topic.id)));
  return st.open ? { pct: st.record ? st.record.best : null, passed: st.passed, onOpen: () => app.go('test', { subject: meta.subject, moduleId: meta.id, testId: st.id, from: FROM_MODULE }) } : null;
}

// A topic module's topics: one row per topic with its path of levels, from the
// index alone (no module load). A level shows once the one before it is passed
// (v16, topicRows); every stop shown opens its lesson. Shared by the module
// screen (v17), which is where a topic module lives now.
export function topicsSection(app, meta, model = pathModel(app.state, meta, app.lang), onInfo = null) {
  const t = app.t;
  const go = openLesson(app, meta);
  const lessons = ((app.state.courses || {})[meta.subject] || {}).lessons || {};
  const notes = []; // [holder, the topic's lesson ids], only where a lesson is passed
  const el = h('section', { class: 'topics' }, model.topics.map((topic, i) => {
    const { levels } = meta.topics[i];
    const note = levels.some((id) => lessons[id] && lessons[id].passed) ? h('div', { class: 'grown-notes' }) : null;
    if (note) notes.push([note, levels]);
    const title = topicTitle(app, meta.topics[i]);
    return h('div', { class: 'topic-row' },
      h('div', { class: 'topic-head' },
        h('h3', { class: 'topic-title' }, title),
        h('span', { class: 'mono topic-count' }, t('topicCount', topic.passed))),
      topicPath(t, title, topic, go, onInfo ? (level, btn) => onInfo(topic, level, btn) : null, topicTest(app, meta, topic)),
      note,
      onInfo ? h('div', { class: 'opener-slot', 'data-topic': topic.id }) : null);
  }));
  if (notes.length) grownNotes(app, meta, notes);
  return el;
}

// Under a topic's path, one line: the levels whose lesson grew since he passed it, by the names under the stops.
// Which questions a lesson asks is in its content, so the lines come when the module has loaded; a failed load
// leaves the path as it is.
function grownNotes(app, meta, notes) {
  const t = app.t;
  Promise.resolve().then(() => app.openModule(meta.subject, meta.id)).then((mod) => {
    for (const [holder, levels] of notes) {
      const list = levels.map((id, k) => {
        const n = newQuestions(app.state, meta.subject, mod.lessons.find((l) => l.id === id));
        return n ? t('grownAt', n, t(`level_${k + 1}`)) : null;
      }).filter(Boolean);
      if (list.length) holder.replaceChildren(h('p', { class: 'lesson-grown muted small' }, t('grownLevels', list.join(', '))));
    }
  }).catch(() => {});
}

// The "continue" button to the module's next lesson, or null when none is left.
export function continueButton(app, meta, next, cls = 'btn btn-ghost small module-continue') {
  if (!next) return null;
  const t = app.t;
  const at = placeOf(next, [meta]);
  return h('button', { class: cls, onclick: () => openLesson(app, meta)(next) },
    ico('play'), ' ', at ? t('moduleContinueAt', placeLabel(t, app.lang, next, [meta])) : t('moduleContinue'));
}

// A topic module on the course home: a row with its title and progress that
// opens the module screen (v17); the topics and the intro live there.
function topicModuleRow(app, meta) {
  const { done, total } = levelsDone(app.state, meta);
  return h('div', { class: 'module topic-module' },
    modSummary(app, meta, 'button', {
      type: 'button',
      class: 'module-row module-link',
      onclick: () => app.go('module', { subject: meta.subject, moduleId: meta.id }),
    }, ...moduleMeta(app, meta, app.t('moduleLevels', done, total))));
}

// Under the last topic: the module's medal (an empty ring before bronze).
// The level tests join it (v18 T2): the Expert test is the module's final test and
// replaces the module check (old links go to the module screen, old records still count).
export function moduleEnd(app, meta) {
  if (isRetiring(meta)) return null;
  const end = moduleEndModel(app.state, meta);
  const note = goldNote(app.t, meta, end.tier);
  return h('div', { class: 'path-end' }, medalSeal(app.t, end.tier, 24), note ? h('p', { class: 'muted small gold-note' }, note) : null);
}

// The row of level tests under the topics of the module screen.
export function levelTestRows(app, meta) {
  return testRows(app.t, app.state, meta, (testId) => app.go('test', { subject: meta.subject, moduleId: meta.id, testId, from: FROM_MODULE }), app.lang);
}

// The lesson rows of a flat module (no topics): one button per lesson, passed ones ticked. It starts loading
// when it is called; titles come from the content file, never from state.
export function lessonList(app, meta) {
  const t = app.t;
  const lessons = ((app.state.courses || {})[meta.subject] || { lessons: {} }).lessons;
  const list = h('div', { class: 'lesson-list' });
  app.openModule(meta.subject, meta.id).then((mod) => {
    list.replaceChildren(...mod.lessons.map((l) => {
      const p = lessons[l.id] || {};
      const ids = partsOf(meta, l.id);
      const some = ids && !p.passed ? partsDone(lessons, l.id, ids) : 0;
      const grown = newQuestions(app.state, meta.subject, l);
      return h('button', {
        class: `lesson-row${isDone(p) ? ' passed' : ''}`,
        onclick: () => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId: l.id }),
      }, ico(isDone(p) ? 'circle-check' : 'circle'), h('span', { class: 'lesson-text' }, l.title, showsKnown(p) ? h('span', { class: 'lesson-grown muted small' }, t('knownLabel')) : null, grown ? h('span', { class: 'lesson-grown muted small' }, t('lessonGrown', grown)) : null), some ? h('span', { class: 'lesson-parts mono small muted', 'aria-label': t('partsDone', some, ids.length) }, `${some}/${ids.length}`) : null);
    }));
  }).catch(() => list.replaceChildren(h('p', { class: 'note' }, t('loadError'))));
  return list;
}

// A module still to come: its title, what it will be about and its topics. Nothing to open, so no button.
function comingModuleRow(app, meta) {
  return h('div', { class: 'module module-coming' },
    modSummary(app, meta, 'div', { class: 'module-row' }, h('span', { class: 'pill tier' }, app.t('moduleComing'))),
    h('p', { class: 'muted small module-blurb' }, meta.blurb[app.lang] || meta.blurb.en),
    h('ul', { class: 'coming-list' }, comingTopicsOf(meta, app.lang).map((x) => h('li', { class: 'coming-row muted small' }, x.title))));
}

function moduleRow(app, meta) {
  if (isComing(meta)) return comingModuleRow(app, meta);
  if (topicsOf(meta)) return topicModuleRow(app, meta);
  const t = app.t;
  const lessons = ((app.state.courses || {})[meta.subject] || { lessons: {} }).lessons;
  const done = meta.lessons.filter((id) => lessons[id] && lessons[id].passed).length;
  // The list loads on the first toggle, as before: a holder first, the list put in on open.
  const holder = h('div', { class: 'lesson-list-holder' });
  const fill = () => holder.replaceChildren(lessonList(app, meta));
  return h('details', { class: 'module', ontoggle: (e) => { if (e.currentTarget.open && !holder.childElementCount) fill(); } },
    modSummary(app, meta, 'summary', {}, ...moduleMeta(app, meta, t('moduleLessons', done, meta.lessons.length))),
    h('p', { class: 'muted small module-blurb' }, meta.blurb[app.lang] || meta.blurb.en),
    holder,
    nextLesson(app.state, meta) ? h('button', {
      class: 'btn btn-ghost small',
      onclick: () => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId: nextLesson(app.state, meta) }),
    }, ico('play'), ' ', t('moduleContinue')) : null);
}

// One track: a header with its progress; folds open. The track with the next
// step starts open, the others closed.
function trackSection(app, subject, track, open) {
  const t = app.t;
  const mods = MODULES.filter((m) => m.subject === subject && m.track === track);
  if (!mods.length) return null;
  const { done, total } = trackProgress(app.state, mods);
  return h('details', { class: `card track track-${track}`, open },
    h('summary', { class: 'track-head' },
      h('h2', { class: 'card-title' }, t(`track_${track}`)),
      h('span', { class: 'track-meta muted small' }, t('trackModules', mods.length), ' · ', t('trackDone', done, total)),
      progressBar(total ? done / total : 0)),
    mods.map((m) => moduleRow(app, m)));
}

// 15 Nov (Merijn): under a map the list groups the modules by the map's zones (the fields), in the map's order and
// with its names, not by the old tracks. null without a map: the tracks stay.
export function zoneGroups(subject, map, fields = FIELDS, modules = MODULES) {
  if (!map) return null;
  return map.zones.map((z) => {
    const field = fields.find((f) => f.id === z.field);
    return { field, label: z.label, modules: field.modules.map((id) => modules.find((m) => m.id === id)) };
  });
}

// UI phase 5 (F6, D4 a): under a map the zones are not repeated as folds. One row, "All modules as a list",
// opens the same list for readers who prefer one: the modules of each zone in the map's order, with the
// zone's progress. A phone has the map for the picture; this row is the plain way in.
export function allModulesRow(app, subject, map) {
  const t = app.t;
  const groups = zoneGroups(subject, map) || [];
  const all = groups.flatMap((g) => g.modules);
  const { done, total } = trackProgress(app.state, all);
  return h('details', { class: 'card track all-modules' },
    h('summary', { class: 'track-head' },
      h('h2', { class: 'card-title' }, t('allModules')),
      h('span', { class: 'track-meta muted small' }, t('trackModules', all.length), total ? [' · ', t('trackDone', done, total)] : null),
      total ? progressBar(done / total) : null),
    groups.map((g) => {
      const zp = trackProgress(app.state, g.modules);
      return h('section', { class: 'zone-list' },
        h('div', { class: 'topic-head' },
          h('h3', { class: 'topic-title' }, g.label[app.lang] || g.label.en),
          zp.total ? h('span', { class: 'mono topic-count' }, t('trackDone', zp.done, zp.total)) : null),
        g.modules.map((m) => moduleRow(app, m)));
    }));
}

// What the map shows of progress (UI phase 5): per place the levels passed of its module, per zone the
// sum. From the state and the index alone; `label` is the place's spoken line for the screen reader.
// A module still to come has nothing to count (`soon`), and a zone of only such modules has no count.
export function mapProgress(state, subject, map, t, modules = MODULES) {
  const places = {};
  const zones = {};
  for (const g of zoneGroups(subject, map, FIELDS, modules) || []) {
    for (const m of g.modules) {
      const { done, total } = levelsDone(state, m);
      places[m.id] = isComing(m) ? { done: 0, total: 0, label: t('mapSoon'), soon: true } : { done, total, label: t('mapPlaceProgress', done, total) };
    }
    const live = g.modules.filter((m) => !isComing(m));
    if (live.length) zones[g.field.id] = trackProgress(state, live);
  }
  return { places, zones };
}

// The blocks of a subject home, top to bottom. "Your next step" comes first, directly below the
// Ken, on phone and desktop (12 Dec). A subject with a map shows it next (v17). Under a map the
// list is one row ("All modules as a list"); without one the tracks are folds. A field's film lives in its modules' screens.
// The XP left for the daily goal is Ken's line in the greeting above these.
export const homeOrder = (subject, hasMap) => (hasMap
  ? ['next', 'map', 'quick', 'due', 'tracks', 'cases']
  : ['next', 'quick', 'due', 'tracks', 'cases']);

// The drawn map in a card; every place opens its module screen. The place of
// "Your next step" is marked, and each place and zone shows what is passed (UI phase 5).
function mapCard(app, subject, map, pick) {
  const t = app.t;
  const mods = (zoneGroups(subject, map) || []).flatMap((g) => g.modules);
  // The hint only asks to tap where there is something to open.
  const hint = !mods.some(isComing) ? 'mapHint' : mods.every(isComing) ? 'mapHintNone' : 'mapHintSome';
  return h('section', { class: 'card map-card' },
    h('h2', { class: 'card-title' }, t('mapHeading')),
    h('p', { class: 'muted small map-hint' }, t(hint)),
    subjectMap(app, map, {
      lang: app.lang,
      next: mapNextModule(pick, app.state.courseReviews, app.today(), subject, app.lang, moduleOf),
      progress: mapProgress(app.state, subject, map, t),
      onPlace: (moduleId) => app.go('module', { subject, moduleId }),
    }));
}

// The due card (v18 F3): skipped today it turns quiet with a way back in; with the
// daily limit it says how many wait for tomorrow; at the limit it is a quiet line.
function dueCard(app, subject, { due, waiting, skipped, offerSkip = true }) {
  const t = app.t;
  if (skipped && waiting) {
    return h('section', { class: 'card due-quiet' },
      h('p', { class: 'muted small due-quiet-note' }, ico('repeat'), ' ', t('dueSkippedNote', waiting)),
      due ? h('button', { class: 'btn btn-ghost small due-redo', onclick: () => app.go('due', { subject }) }, t('dueSkippedDo')) : null);
  }
  if (!due) return waiting ? h('section', { class: 'card due-quiet' }, h('p', { class: 'muted small due-quiet-note' }, ico('repeat'), ' ', t('dueLimitHit', waiting))) : null;
  return h('div', { class: 'due-wrap' },
    h('button', { class: 'btn due-card', onclick: () => app.go('due', { subject }) },
      h('span', { class: 'hero-title' }, ico('repeat'), ' ', t('dueTitle')),
      h('span', { class: 'hero-sub' }, t('dueCard', due))),
    waiting > due ? h('p', { class: 'muted small due-more' }, t('dueMoreWait', waiting - due)) : null,
    offerSkip ? h('button', { class: 'btn btn-ghost small due-skip', onclick: () => { app.setState(skipDueToday(app.state, subject, app.today())); app.go('home'); } }, t('dueSkipToday')) : null);
}

export function courseHome(app, subject) {
  const t = app.t;
  const map = mapFor(subject);
  const due = dueNow(app.state, subject, app.lang, app.today());
  const waiting = dueWaiting(app.state, subject, app.lang, app.today());
  const skipped = dueSkipped(app.state, subject, app.today());
  const pick = courseTodayPick(app.state, subject, app.lang, app.today());
  // With a map the tracks stay closed: the map is the way in.
  const first = map ? null : openTrack(app.state, subject, pick);
  const tracks = map ? [allModulesRow(app, subject, map)] : TRACKS[subject].map((track) => trackSection(app, subject, track, track === first));
  const blocks = {
    map: () => mapCard(app, subject, map, pick),
    next: () => [todayCard(app, subject, pick, due), planRow(app, subject, pick.reason)],
    // Begrippen: one compact row under the next step.
    quick: () => h('div', { class: 'quick-row' },
      h('button', { class: 'btn btn-ghost small glossary-entry', onclick: () => app.go('glossary', { subject }) }, ico('library'), ' ', t('glossary'))),
    due: () => {
      // Reviews of reel modules sit on the shelf; the old due card stays for any other due question.
      const all = dueCourseQuestions(app.state.courseReviews || {}, app.today(), subject, app.lang);
      // At the daily limit a stack would open an empty session: the quiet "waiting" card says it instead.
      const left = reviewsLeftToday(app.state, subject, app.today());
      const items = skipped || !left ? [] : shelfItems(app, subject, all);
      if (!items.length) return dueCard(app, subject, { due, waiting, skipped, offerSkip: pick.reason !== 'due' });
      // The old card counts what the shelf does not: the same cap and lapsed rule, on the reviews outside the shelf's modules.
      const onShelfIds = new Set(items.map((i) => i.moduleId));
      const rest = Object.fromEntries(Object.entries(app.state.courseReviews || {}).filter(([, r]) => !(r && onShelfIds.has(String(r.lesson || '').split('.').slice(0, 2).join('.')))));
      const restDue = dueCount(rest, app.today(), subject, app.lang, left);
      const restWaiting = dueCount(rest, app.today(), subject, app.lang);
      const any = dueCourseQuestions(rest, app.today(), subject, app.lang).length;
      const restCard = any ? dueCard(app, subject, { due: restDue, waiting: restWaiting, skipped, offerSkip: pick.reason !== 'due' }) : null;
      // "Skip today" stays on the home when the shelf holds everything (the rest card has its own).
      const skip = pick.reason !== 'due' && !(restCard && restDue)
        ? h('button', { class: 'btn btn-ghost small due-skip', onclick: () => { app.setState(skipDueToday(app.state, subject, app.today())); app.go('home'); } }, t('dueSkipToday'))
        : null;
      return [shelf(app, items), restCard, skip];
    },
    // The hard cases sit under the modules (D1); null for a subject without any.
    cases: () => caseBlock(app, subject),
    tracks: () => [...tracks, tracks.some(Boolean) ? null : h('p', { class: 'note' }, t('courseEmpty'))],
  };
  return h('main', { class: `screen home course-home course-${subject}` },
    h('h1', { class: 'sr' }, t(`subject_${subject}`)),
    standingPanel(app, subject),
    subject === 'world' ? nowCard(app) : null, // "Wereld nu": loads its pack by itself
    ...homeOrder(subject, Boolean(map)).flatMap((k) => blocks[k]()),
    guideOn(app.state) ? goalLine(app) : null);
}
