// The subject page (Merijn, 24 Dec, design D: "the big screen is cards, then content"): the subject and how far he is,
// the next step as a low strip, the themes as painted cards that turn over to their modules, and quiet under them the
// reviews, the glossary and the hard cases. Speaking has one theme, so there the modules are the cards.
// Which card lies turned and how far down he was is kept in memory only (app.subjectView), so coming back from a module
// shows the same card at the same place. The page writes no progress by itself.
import { h, enableOnFail } from './dom.js';
import { ico } from './icons.js';
import { progressBar } from './home.js';
import { MODULES, FIELDS, TRACKS, moduleOf, isComing, lessonTotal } from '../content/courses/index.js';
import { mapFor } from '../content/courses/maps/index.js';
import { THEME_PICTURES } from '../content/courses/themepictures.js';
import { comingTopicsOf } from '../core/speakmodules.js';
import { courseTodayPick, levelsDone, dueNow, dueWaiting, dueSkipped, skipDueToday, openPlans, reviewsLeftToday } from '../core/course.js';
import { mapNextModule, dueCourseQuestions } from '../core/coursereview.js';
import { specOf } from '../core/practicetest.js';
import { testLabel } from './practicetest.js';
import { pickWhy, openPick, planRow, zoneGroups, courseWhy } from './coursehome.js';
import { guideOn } from './guide.js';
import { goalLine, metaSeal, stepName } from './flairui.js';
import { sceneImg, shelfItems } from './deckhome.js';
import { caseBlock } from './caseblock.js';
import { nowCard } from './nowpack.js';
import { standing } from './standing.js';

const titleOf = (app, x) => x.title[app.lang] || x.title.en;

// The themes of a subject: the zones of its map (without a map its tracks). A theme without modules is left out.
export function themesOf(subject, { modules = MODULES, fields = FIELDS, map = mapFor(subject) } = {}) {
  // Which themes: the zones of the map. Their order: that of the fields (the design's: a project from start to finish first).
  const themes = map
    ? zoneGroups(subject, map, fields, modules).sort((x, y) => fields.indexOf(x.field) - fields.indexOf(y.field)).map((z) => ({ id: z.field.id, title: z.field.title || z.label, modules: z.modules }))
    : TRACKS[subject].map((track) => ({ id: `${subject}.track.${track}`, title: { en: translatedTrack(track), nl: translatedTrack(track) }, modules: modules.filter((m) => m.subject === subject && m.track === track) }));
  return themes.map((x) => ({ ...x, modules: x.modules.filter(Boolean) })).filter((x) => x.modules.length);
}
const translatedTrack = (track) => track.charAt(0).toUpperCase() + track.slice(1);

// What the grid shows: a card per theme, or with one theme a card per module of it.
export function subjectCards(subject, themes = themesOf(subject)) {
  return themes.length === 1 ? themes[0].modules.map((module) => ({ module })) : themes.map((theme) => ({ theme }));
}

// Passed lessons of all lessons, the ones still to be written included (so the cards add up to the head).
function countOf(state, mods) {
  return mods.reduce((a, m) => ({ done: a.done + levelsDone(state, m).done, total: a.total + lessonTotal(m), soon: a.soon && isComing(m) }), { done: 0, total: 0, soon: true });
}

export function subjectHead(app, subject) {
  const t = app.t;
  const st = standing(app.state, subject);
  return h('header', { class: 'subject-head' },
    h('h1', {}, t(`subject_${subject}`)),
    st.lessonsTotal ? h('p', { class: 'subject-count' },
      h('span', { 'aria-hidden': 'true' }, t('partLine', st.lessonsDone, st.lessonsTotal)),
      h('span', { class: 'sr' }, t('subjectCountSr', st.lessonsDone, st.lessonsTotal))) : null);
}

// The words of the strip, from the pick alone: the small line over the title, the title, the painting, and whether there
// is something to open. A lesson's own title comes from its file (strip below); until then `title` is the topic's.
export function stripModel(app, subject, pick) {
  const t = app.t;
  const meta = pick.moduleId ? MODULES.find((m) => m.id === pick.moduleId) : null;
  const moduleName = meta ? titleOf(app, meta) : '';
  const base = { open: pick.reason !== 'done', scene: meta ? [meta.id, pick.lessonId] : [subject], lessonId: null };
  const why = () => courseWhy(t, pick);
  if (pick.reason === 'lesson') {
    const lead = pick.part && pick.part.resume ? t('nextGoOn', pick.part.index + 1, pick.part.total) : pick.why ? why() : t('nextLessonLabel');
    return { ...base, kicker: [lead, moduleName].filter(Boolean).join(' · '), title: stepName(app, pick) || t('moduleContinue'), lessonId: pick.lessonId };
  }
  if (pick.reason === 'prep') return { ...base, kicker: why(), title: t('subjectReviews', (pick.questionIds || []).length) };
  if (pick.reason === 'due') return { ...base, kicker: why(), title: t('subjectReviews', pick.count) };
  if (pick.reason === 'apply') {
    const plan = openPlans(app.state, subject, app.today()).find((p) => p.id === pick.planId);
    return { ...base, kicker: why(), title: (plan && plan.text) || t('applyTitle') };
  }
  if (pick.reason === 'test') {
    const spec = meta && specOf(meta, pick.testId);
    return { ...base, kicker: why(), title: spec ? testLabel(t, meta, spec, app.lang) : moduleName };
  }
  if (pick.reason === 'maintain') {
    const of = MODULES.find((m) => m.id === moduleOf(pick.questionId));
    return { ...base, kicker: why(), title: of ? titleOf(app, of) : t('subjectReviews', 1), scene: of ? [of.id] : [subject] };
  }
  if (pick.reason === 'situation' || pick.reason === 'sayIt') return { ...base, kicker: why(), title: stepName(app, pick) || moduleName, lessonId: pick.lessonId };
  return { ...base, kicker: pickWhy(t, app.lang, pick, meta), title: t('subjectAllDone') };
}

// A small painting, the reason and the title; the whole strip opens it.
export function stripCard(app, { kicker, title, line = null, scene, onOpen = null, data = {}, cls = '' }) {
  const titleEl = h('span', { class: 'strip-title' }, title);
  const el = h('section', { class: `course-today subject-next ${cls}`.trim(), ...data },
    h(onOpen ? 'button' : 'div', {
      class: `next-strip${onOpen ? ' today-go' : ''}`,
      ...(onOpen ? { type: 'button', onclick: (e) => { const btn = e.currentTarget; btn.disabled = true; enableOnFail(btn, onOpen()); } } : {}),
    },
    sceneImg('strip-scene', ...scene),
    h('span', { class: 'strip-text' }, h('span', { class: 'strip-kicker' }, kicker), titleEl, ...[line].flat().filter(Boolean))));
  return { el, titleEl };
}

function nextStrip(app, subject, pick) {
  const m = stripModel(app, subject, pick);
  const { el, titleEl } = stripCard(app, {
    ...m,
    data: { 'data-reason': pick.reason, 'data-module': pick.moduleId || null, 'data-lesson': m.lessonId },
    onOpen: m.open ? () => openPick(app, subject, pick) : null,
  });
  if (m.lessonId) {
    app.openModule(subject, pick.moduleId).then((mod) => {
      const l = mod.lessons.find((x) => x.id === m.lessonId);
      if (l) titleEl.textContent = l.title;
    }).catch(() => {});
  }
  return el;
}

// The painting of a card, or a tinted field with its icon: the same size either way, so nothing jumps.
function themePicture(key) {
  const p = THEME_PICTURES[key] || { icon: 'layers' };
  const img = p.src ? h('img', { src: p.src, alt: '', width: 960, height: 640, loading: 'lazy' }) : null;
  if (img) img.addEventListener('error', () => { img.hidden = true; });
  return h('span', { class: 'theme-pic', 'aria-hidden': 'true' }, ico(p.icon), img);
}

function cardFace(app, key, name, { done, total, soon }, medal = null) {
  const t = app.t;
  return [themePicture(key),
    h('span', { class: 'theme-text' },
      h('span', { class: 'theme-name' }, name),
      progressBar(total ? done / total : 0),
      soon ? h('span', { class: 'theme-count' }, t('themeSoon'))
        : h('span', { class: 'theme-count' }, h('span', { 'aria-hidden': 'true' }, t('partLine', done, total)), h('span', { class: 'sr' }, t('subjectCountSr', done, total)), medal))];
}

// Speaking's cards: a module each, straight to its page. One still to come is muted and has nothing to open.
export function moduleCard(app, meta) {
  const soon = isComing(meta);
  const face = cardFace(app, meta.id, titleOf(app, meta), countOf(app.state, [meta]), soon ? null : metaSeal(app.t, app.state, meta));
  return soon ? h('div', { class: 'theme-card is-soon', 'data-module': meta.id }, face)
    : h('button', { type: 'button', class: 'theme-card', 'data-module': meta.id, onclick: () => app.go('module', { subject: meta.subject, moduleId: meta.id }) }, face);
}

export const cardGrid = (app, cards) => h('div', { class: 'theme-grid', 'data-count': cards.length, role: 'group', 'aria-label': app.t('themesLabel') }, cards);

// One module on the back of a card.
function themeRow(app, meta, { next, review }) {
  const t = app.t;
  const name = h('span', { class: 'theme-row-name' }, titleOf(app, meta));
  if (isComing(meta)) {
    return h('li', {},
      h('div', { class: 'theme-row is-soon' }, name, h('span', { class: 'theme-count' }, t('themeSoon'))),
      h('p', { class: 'theme-coming' }, comingTopicsOf(meta, app.lang).map((x) => x.title).join(' · ')));
  }
  const { done, total } = levelsDone(app.state, meta);
  return h('li', {},
    h('button', { type: 'button', class: `theme-row${next ? ' is-next' : ''}`, 'data-module': meta.id, onclick: () => app.go('module', { subject: meta.subject, moduleId: meta.id }) },
      name,
      next ? h('span', { class: 'sr' }, t('themeNext')) : null,
      metaSeal(t, app.state, meta),
      progressBar(total ? done / total : 0),
      h('span', { class: 'sr' }, t('subjectCountSr', done, total))),
    review ? h('button', { type: 'button', class: 'btn btn-quiet small theme-due', 'data-module': meta.id, 'aria-label': t('deckShelfLabel', titleOf(app, meta), review.due), onclick: () => review.onOpen() }, t('themeDue', review.due)) : null);
}

// The stage: the grid, and behind it the back of one card. A turned card takes the grid's place.
function themeStage(app, subject, themes, view, { nextModule, reviews }, main) {
  const t = app.t;
  const back = h('section', { class: 'theme-back' });
  const stage = h('div', { class: 'theme-stage' });
  const buttons = new Map();
  const grid = cardGrid(app, themes.map((theme) => {
    const count = countOf(app.state, theme.modules);
    const btn = h('button', { type: 'button', class: `theme-card${count.soon ? ' is-soon' : ''}`, 'data-theme-id': theme.id, onclick: () => turn(theme, true) },
      cardFace(app, theme.id, titleOf(app, theme), count));
    buttons.set(theme.id, btn);
    return btn;
  }));
  const hide = (el, on) => { el.hidden = on; if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); };
  function turn(theme, moved) {
    const from = view.theme;
    view.theme = theme ? theme.id : null;
    if (theme) {
      const heading = h('h2', { tabindex: '-1' }, titleOf(app, theme));
      back.replaceChildren(heading,
        h('ul', { class: 'theme-rows' }, theme.modules.map((m) => themeRow(app, m, { next: m.id === nextModule, review: reviews.get(m.id) }))),
        h('button', { type: 'button', class: 'btn btn-quiet small theme-turn', 'data-back': '', onclick: () => turn(null, true) }, t('themeBack')));
      // The back takes the grid's place, at least as high, so what is under it does not jump up. The height is kept:
      // coming back to a turned card the page is as long as he left it, so his scroll place still exists.
      if (moved && grid.offsetHeight) view.height = grid.offsetHeight;
      if (view.height) back.style.minHeight = `${view.height}px`;
      hide(grid, true);
      hide(back, false);
      main.setAttribute('data-step', '1');
      if (moved) {
        stage.classList.add('is-moving');
        if (heading.focus) heading.focus({ preventScroll: true });
        if (back.getBoundingClientRect && back.getBoundingClientRect().top < 0) back.scrollIntoView({ block: 'start' });
      }
    } else {
      back.replaceChildren();
      hide(back, true);
      hide(grid, false);
      main.removeAttribute('data-step');
      const btn = buttons.get(from);
      if (moved && btn) btn.focus({ preventScroll: true });
    }
  }
  stage.append(grid, back);
  const open = themes.find((x) => x.id === view.theme) || null;
  turn(open, false);
  return stage;
}

// The reviews waiting, with "skip today"; skipped or over the daily limit it is one quiet line.
function reviewsRow(app, subject) {
  const t = app.t;
  const due = dueNow(app.state, subject, app.lang, app.today());
  const waiting = dueWaiting(app.state, subject, app.lang, app.today());
  if (dueSkipped(app.state, subject, app.today()) && waiting) {
    return h('div', { class: 'due-quiet' },
      h('p', { class: 'muted small' }, t('dueSkippedNote', waiting)),
      due ? h('button', { type: 'button', class: 'btn btn-quiet small due-redo', onclick: () => app.go('due', { subject }) }, t('dueSkippedDo')) : null);
  }
  if (!due) return waiting ? h('div', { class: 'due-quiet' }, h('p', { class: 'muted small' }, t('dueLimitHit', waiting))) : null;
  return h('div', { class: 'due-wrap' },
    h('button', { type: 'button', class: 'btn btn-quiet small due-card', onclick: () => app.go('due', { subject }) }, ico('repeat'), ' ', t('subjectReviews', due)),
    h('button', { type: 'button', class: 'btn btn-quiet small due-skip', onclick: () => { app.setState(skipDueToday(app.state, subject, app.today())); app.go('home'); } }, t('dueSkipToday')),
    waiting > due ? h('p', { class: 'muted small due-more' }, t('dueMoreWait', waiting - due)) : null);
}

// What is kept while he is away: the turned card and the scroll place, per subject.
export function viewOf(app, subject) {
  if (!app.subjectView || app.subjectView.subject !== subject) app.subjectView = { subject, theme: null, y: 0 };
  return app.subjectView;
}

// Remember where he was at every tap on the page, and put him back there after a redraw.
export function keepPlace(app, subject, main) {
  const view = viewOf(app, subject);
  main.addEventListener('click', () => { view.y = (globalThis.window && window.scrollY) || 0; }, true);
  const y = view.y;
  if (y) queueMicrotask(() => window.scrollTo(0, y)); // after app.go has put the page at the top
  return view;
}

export function courseHome(app, subject) {
  const main = h('main', { class: `screen home course-home subject-page course-${subject}` });
  const view = keepPlace(app, subject, main);
  const today = app.today();
  const pick = courseTodayPick(app.state, subject, app.lang, today);
  const themes = themesOf(subject);
  // Per module the reviews that wait for it (none when skipped, or at the daily limit).
  const off = dueSkipped(app.state, subject, today) || !reviewsLeftToday(app.state, subject, today);
  const reviews = new Map((off ? [] : shelfItems(app, subject, dueCourseQuestions(app.state.courseReviews || {}, today, subject, app.lang))).map((i) => [i.moduleId, i]));
  const nextModule = mapNextModule(pick, app.state.courseReviews, today, subject, app.lang, moduleOf);
  const cards = !themes.length ? h('p', { class: 'note' }, app.t('courseEmpty'))
    : themes.length === 1 ? h('div', { class: 'theme-stage' }, cardGrid(app, themes[0].modules.map((m) => moduleCard(app, m))))
      : themeStage(app, subject, themes, view, { nextModule, reviews }, main);
  main.append(...[
    subjectHead(app, subject),
    subject === 'world' ? nowCard(app) : null, // "Wereld nu": loads its pack by itself
    nextStrip(app, subject, pick),
    cards,
    h('div', { class: 'subject-quiet' },
      reviewsRow(app, subject),
      planRow(app, subject, pick.reason),
      h('button', { type: 'button', class: 'btn btn-quiet small glossary-entry', onclick: () => app.go('glossary', { subject }) }, ico('library'), ' ', app.t('glossary'))),
    caseBlock(app, subject),
    guideOn(app.state) ? goalLine(app) : null,
  ].filter(Boolean));
  return main;
}
