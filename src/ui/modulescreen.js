// The module page (Merijn, 24 Dec, design D: "Simple, but effective"): the next lesson as one large card, under it the
// module as a book with a chapter per topic (pathmap.js), and under that, quiet, the rest: "I know this already", the
// practice tests, the recording, the medal and the hard cases. The introduction and the film of the field sit in one
// row, "About this module": above the chapters until it is seen, below them after.
import { h } from './dom.js';
import { ico } from './icons.js';
import { metaOf, fieldOf, ALL_SUBJECTS, isComing, topicsOf, isRetiring, partsOf, placeOf, hasBank, hasSheet, loadIntroTexts } from '../content/courses/index.js';
import { phaseOf } from '../content/courses/maps/index.js';
import { STRINGS } from '../i18n.js';
import { introSeen, markIntroSeen, introTextOf, levelsDone, nextPart, nextLesson, dueSkipped } from '../core/course.js';
import { pathModel, chapters, lessonsOf, openLesson, fold } from './pathmap.js';
import { filmStep, introFilm, closeFilms, filmButton } from './film.js';
import { guideIntro, guideIntroSeen, unlockBadgeToast } from './flairui.js';
import { drillTile } from './home.js';
import { speakModuleModel, comingTopicsOf } from '../core/speakmodules.js';
import { lookBackSheet } from './lookback.js';
import { knownSection } from './levelcheck.js';
import { moduleCases } from './caseblock.js';
import { spokenRow } from './spokencheck.js';
import { newLookBacks, markLookBack } from '../core/lookback.js';
import { FROM_MODULE } from '../core/moduleexit.js';
import { levelTestId, levelTests } from '../core/testrules.js';
import { testLabel } from './practicetest.js';
import { sceneImg, moduleSession } from './deckhome.js';
import { moduleEnd, levelTestRows, lessonList } from './coursehome.js';

// The module of an id, or null (a deep link or a restored session may point at
// one that no longer exists).
export const moduleFor = (moduleId) => metaOf(moduleId) || null;

// What the screen shows, from the state and the index alone. Pure.
export function moduleModel(state, meta, lang) {
  const l = lang === 'en' ? 'en' : 'nl';
  const path = pathModel(state, meta, l);
  const en = meta.title.en;
  // D2: the DMAIC phase of a road module, as a pill over the title ("Define · Intake").
  const ph = phaseOf(meta.id);
  const title = meta.title[l] || meta.title.en;
  const phaseName = ph && (ph.id === 'all' ? STRINGS[l].phaseAll : (ph.label[l] || ph.label.en));
  return {
    // a module named after its phase (Measure, Analyse in English) shows the phase once, not "Measure · Measure"
    phase: ph ? (phaseName === title ? phaseName : STRINGS[l].phasePill(phaseName, title)) : null,
    title: meta.title[l] || meta.title.en,
    // In Dutch, the English name too: he needs both words at work.
    titleEn: l === 'nl' && en && en !== meta.title.nl ? en : null,
    blurb: meta.blurb[l] || meta.blurb.en,
    field: fieldOf(meta.id),
    // The field's own film: reachable from inside the field (12 Dec), not as a list on the subject home.
    fieldFilm: (fieldOf(meta.id) || {}).film || null,
    hasIntro: !!introFilm(meta),
    introSeen: introSeen(state, meta.id),
    topics: path.topics,
    next: path.next,
  };
}

// Which parts of the screen a module draws. A module without topics (a retiring one) is a plain list.
export function screenParts(meta) {
  const topics = !!topicsOf(meta), retiring = isRetiring(meta);
  return { path: topics, list: !topics, tests: topics && !retiring, medal: !retiring, startLine: topics };
}

// The text introduction of a module without a film: the blurb at once, then (when the text file has loaded) what the
// module is about and where to start. A failed load leaves the blurb.
function textIntro(app, meta, model) {
  const sec = h('div', { class: 'module-intro module-intro-text' }, h('p', { class: 'module-blurb-text' }, model.blurb));
  loadIntroTexts().then((texts) => {
    const ps = introTextOf(texts, meta.id, app.lang);
    if (!ps.length) return;
    const first = screenParts(meta).startLine ? meta.topics[0] : null;
    const topic = first ? (first.title[app.lang] || first.title.en) : null;
    sec.replaceChildren(...ps.map((p) => h('p', { class: 'module-intro-p' }, p)),
      ...(topic ? [h('p', { class: 'module-intro-p module-intro-start' }, app.t('introStart', topic))] : []));
  }, () => {});
  return sec;
}

// "About this module": the phase and the field with its film, and the introduction. Filled at the first opening, so
// no film or text loads before he asks; shut again, a film in it stops. A film counts as seen when it has played to
// the end, a text when it is opened.
function aboutRow(app, meta, model, { ken = true } = {}) {
  const t = app.t;
  const body = h('div', { class: 'about-body' });
  const fill = () => {
    const blurb = () => h('p', { class: 'module-blurb-text' }, model.blurb);
    const guide = model.hasIntro && ken ? guideIntro(app, meta) : null;
    body.replaceChildren(...[
      model.phase ? h('p', { class: 'module-phase' }, model.phase) : null,
      model.hasIntro
        ? h('div', { class: 'module-intro' }, guide, filmStep(app, { film: meta.intro }, null, {
          text: blurb,
          onSeen: () => { app.setState(markIntroSeen(app.state, meta.id)); guideIntroSeen(guide); },
        }))
        : null,
      model.field ? h('p', { class: 'module-field muted small' }, model.field.title[app.lang] || model.field.title.en) : null,
      model.fieldFilm ? h('div', { class: 'field-film' },
        filmButton(app, model.fieldFilm, null, { video: true, labelKey: 'fieldFilmWatch', text: () => h('p', { class: 'muted small' }, model.field.blurb[app.lang] || model.field.blurb.en) }),
        model.field.filmNote ? h('p', { class: 'field-film-note muted small' }, model.field.filmNote[app.lang] || model.field.filmNote.en) : null) : null,
      // last: it grows when its text has loaded, and nothing he can tap may move by that
      model.hasIntro ? null : textIntro(app, meta, model),
    ].filter(Boolean));
  };
  return fold({
    cls: 'module-about', id: 'module-about',
    head: [h('span', { class: 'ch-n', 'aria-hidden': 'true' }, ico('info')), h('span', { class: 'ch-name' }, t('moduleAbout')), h('span', { class: 'ch-more', 'aria-hidden': 'true' }, ico('chevron-down'))],
    body: [body],
    onToggle: (on) => {
      if (!on) { closeFilms(); body.replaceChildren(); return; }
      fill();
      if (!model.hasIntro) app.setState(markIntroSeen(app.state, meta.id));
    },
  }).el;
}

// Seen: the film played, the text opened. Who has finished lessons of a module with a text needs no introduction on top.
export const aboutSeen = (state, meta) => introSeen(state, meta.id) || (!introFilm(meta) && levelsDone(state, meta).done > 0);

// What the large card opens. A lesson: { kind: 'lesson', lessonId, done, total } (its cards; done: the ones before the
// card it opens at). Every lesson finished: the first level test that is open and not passed, else the questions of
// this module that are due, else nothing.
export function nextStep(app, meta) {
  const { state } = app;
  const lessonId = nextLesson(state, meta);
  if (lessonId) {
    const ids = partsOf(meta, lessonId);
    const done = ids ? nextPart((((state.courses || {})[meta.subject]) || {}).lessons || {}, lessonId, ids) : 0;
    return { kind: 'lesson', lessonId, done, total: ids ? ids.length : 0 };
  }
  const test = !isRetiring(meta) && topicsOf(meta) && hasBank(meta.id) ? levelTests(state, meta).find((x) => x.open && !x.passed) : null;
  const due = dueSkipped(state, meta.subject, app.today()) ? [] : moduleSession(app, meta.subject, meta.id);
  return { kind: test ? 'test' : due.length ? 'due' : 'done', test: test || null, due };
}

function nextCard(app, meta, loaded) {
  const t = app.t;
  const step = nextStep(app, meta);
  const title = h('span', { class: 'next-title' });
  const card = (label, line, onclick) => h(onclick ? 'button' : 'section', { ...(onclick ? { type: 'button', onclick } : {}), class: `module-next next-${step.kind}` },
    sceneImg('next-scene', meta.id, step.lessonId || meta.lessons.at(-1)),
    h('span', { class: 'next-text' }, h('span', { class: 'next-label' }, label), title, line ? h('span', { class: 'next-line' }, line) : null));
  if (step.kind === 'lesson') {
    const at = placeOf(step.lessonId, [meta]);
    loaded.then((lessons) => {
      const lesson = lessons && lessons.get(step.lessonId);
      title.textContent = lesson ? lesson.title : at ? (at.topic.title[app.lang] || at.topic.title.en) : t('moduleContinue');
    });
    return card(step.done ? t('nextGoOn', step.done + 1, step.total) : t('nextLessonLabel'),
      [at ? t('topicLevel', at.topic.title[app.lang] || at.topic.title.en, t(`level_${at.level}`)) : null, step.total ? t('cardsCount', step.total) : null].filter(Boolean).join(' · '),
      () => openLesson(app, meta, step.lessonId));
  }
  // Finished: the title is what is still open.
  const review = () => app.go('due', { subject: meta.subject, questionIds: step.due });
  const dueText = step.due.length ? t('nextDue', step.due.length) : null;
  title.textContent = step.kind === 'test' ? t('nextTest', testLabel(t, meta, step.test, app.lang)) : dueText || t('moduleAllDone');
  if (step.kind !== 'test') return card(t('moduleDone'), null, dueText ? review : null);
  return [card(t('moduleDone'), null, () => app.go('test', { subject: meta.subject, moduleId: meta.id, testId: step.test.id, from: FROM_MODULE })),
    dueText ? h('button', { type: 'button', class: 'btn btn-quiet small next-review', onclick: review }, dueText) : null];
}

// A Speaking module's topics still to be written: a quiet list under the written ones, never a button.
export function comingTopicsList(app, meta) {
  const list = comingTopicsOf(meta, app.lang);
  if (!list.length) return null;
  return h('section', { class: 'topics-coming', 'aria-labelledby': 'topics-coming-title' },
    h('h2', { class: 'topic-title', id: 'topics-coming-title' }, app.t('topicsComingTitle')),
    h('ul', { class: 'coming-list' }, list.map((x) => h('li', { class: 'coming-row muted' }, x.title))));
}

// The drills of a Speaking module under its topics, as on the old home: the same tile, the same round.
export function moduleDrills(app, meta) {
  if (meta.subject !== 'speak') return null;
  const { drills } = speakModuleModel(app.state, meta);
  if (!drills.length) return null;
  return h('section', { class: 'module-drills', 'aria-labelledby': 'module-drills-title' },
    h('h2', { class: 'topic-title', id: 'module-drills-title' }, app.t('moduleDrills')),
    h('div', { class: 'drill-grid' }, drills.map((d) => drillTile(app, d.drill))));
}

export function renderModule(app, { subject, moduleId } = {}, root) {
  const meta = moduleFor(moduleId);
  // A module that no longer exists: the course home of the subject he came
  // from, or home when that is unknown too.
  if (!meta) { if (ALL_SUBJECTS.includes(subject)) app.setSubject(subject); else app.go('home'); return; }
  // A module still to come (Speaking pilot) has nothing to open: its subject's home, where it is listed.
  if (isComing(meta)) { app.setSubject(meta.subject); return; }
  const t = app.t;
  const model = moduleModel(app.state, meta, app.lang);
  const parts = screenParts(meta);
  const { done, total } = levelsDone(app.state, meta);
  const loaded = lessonsOf(app, meta);
  // Back from a lesson or a test with nothing new finished: the chapter and the place he left. Else the next lesson.
  const left = app.modulePlace && app.modulePlace.moduleId === meta.id && app.modulePlace.done === done ? app.modulePlace : null;

  // The look back: the first time the page opens after a level test opens, one sheet at a time. Marked shown at once,
  // so a redraw never shows it a second time. It has the one filled button of the page.
  const pending = newLookBacks(app.state).find((x) => x.moduleId === meta.id);
  let sheet = null;
  if (pending) {
    const { level } = pending;
    app.setState(markLookBack(app.state, meta.id, level));
    sheet = lookBackSheet(app, {
      moduleId: meta.id,
      level,
      onOpen: () => { unlockBadgeToast(app, 'lookBack'); app.go('test', { subject: meta.subject, moduleId: meta.id, testId: levelTestId(meta.id, level), from: FROM_MODULE }); },
      onLater: () => sheet.remove(),
    });
  }

  // One wolf on the page: while the look back shows, Ken stands there and not at the introduction.
  const about = aboutRow(app, meta, model, { ken: !pending });
  const seen = aboutSeen(app.state, meta);
  const path = parts.path ? chapters(app, meta, model, loaded, left ? left.chapter : undefined) : null;
  const book = h('div', { class: 'module-book' },
    seen ? null : about,
    path,
    parts.list ? lessonList(app, meta) : null,
    seen ? about : null,
    comingTopicsList(app, meta),
    moduleDrills(app, meta),
    parts.path ? knownSection(app, meta) : null,
    parts.tests ? levelTestRows(app, meta) : null,
    spokenRow(app, meta),
    parts.medal ? moduleEnd(app, meta) : null,
    moduleCases(app, meta, FROM_MODULE));
  root.append(h('main', { class: 'screen module-screen' },
    h('header', { class: 'module-head' },
      h('button', { type: 'button', class: 'icon-btn lesson-back', 'data-back': '', 'aria-label': t('backToCourse'), onclick: () => app.setSubject(meta.subject) }, ico('chevron-left')),
      h('div', { class: 'module-names' },
        h('h1', { class: 'module-screen-title' }, model.title),
        model.titleEn ? h('p', { class: 'term-en module-en-line', lang: 'en', 'aria-hidden': 'true' }, model.titleEn) : null,
        // The one door to the cheat sheet (design 2026-12-24): a quiet line under the title.
        hasSheet(meta.id) ? h('button', { type: 'button', class: 'sheet-door', onclick: () => app.go('sheet', { subject: meta.subject, moduleId: meta.id }) }, t('sheet'), ico('chevron-right')) : null),
      h('p', { class: 'module-done' }, h('span', { 'aria-hidden': 'true' }, t('partLine', done, total)), h('span', { class: 'sr' }, t('moduleDoneSr', done, total)))),
    h('div', { class: 'module-side' }, sheet, nextCard(app, meta, loaded)),
    book));
  const anchor = path || book;
  if (left) app.land = { el: anchor, top: left.top };
  // Leaving the screen closes an open film, as in a lesson, and keeps where he was: measured from the chapters, as the
  // look back and an introduction not seen yet do not stand above them the next time.
  return () => {
    closeFilms();
    const open = path && path.querySelector('.chapter.is-open .ch-panel');
    app.modulePlace = { moduleId: meta.id, done, chapter: open ? open.getAttribute('id').replace('chapter-', '') : null, top: anchor.getBoundingClientRect ? anchor.getBoundingClientRect().top : 0 };
  };
}
