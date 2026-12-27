// A lesson: guess first (prequestions), read in short blocks (or, with a film,
// watch it), see an example (not after a film: the film shows it), then the quiz. Passing unlocks the situation and the say-it round.
import { exitTarget, nextParams, FROM_MODULE } from '../core/moduleexit.js';
import { h } from './dom.js';
import { ico } from './icons.js';
import { renderQuiz } from './quiz.js';
import { renderFlashQuiz } from './flashquiz.js';
import { flipTo, slideOff, autoGrow } from './flashcard.js';
import { celebration, ledByResult, goalRing } from './flairui.js';
import { applyLesson, applyPart, applyTopUp, lessonCards, seriesOf, partQuiz, partDone, partsDone, nextPart, markOpened, openerDue, markLevelSeen, openerToShow, openerWithin, lessonEndNext, newQuestions, savePlanDraft, commitPlanDraft, newPlanId, lessonPhases, filmIsMain, filmAtEnd, picturesAfter, lessonSteps, lessonQuiz, guessFeedback, lessonBack, paragraphs, linkTerms, listRuns, glossary } from '../core/course.js';
import { metaOf, placeOf, loadOpeners, loadPictures, loadModels } from '../content/courses/index.js';
import { pictureSvg } from './picture.js';
import { chartFigure } from './chart.js';
import { hasChart, withCharts } from '../core/chart.js';
import { openerCard, openerDeck } from './opener.js';
import { placeLabel } from './coursehome.js';
import { lessonView } from './lessonview.js';
import { runExplain, runExplainBack } from '../core/coursecoach.js';
import { figureFrame } from './figure.js';
import { filmStep, filmButton, closeFilms } from './film.js';
import { partFinish } from './partfinish.js';
import { reelOn, reelCards, firstCardOf, gated, isLastRead, onlyModels } from '../core/reel.js';
import { reelPager, roomHeader, showPanel } from './reelpager.js';
import { levelUpStep, noteLevelUp } from './levelup.js';
import { trailModel, lessonTrail } from './lessontrail.js';
import { sceneFor, FALLBACK_SCENE } from '../core/scenes.js';
import { guide, swipeSeen, markSwipeSeen, turnSeen, markTurnSeen } from './guide.js';
import { badgeName } from '../core/badges.js';
import { goalProgress } from '../core/flair.js';
import { CARD_XP, pendingAgain } from '../core/micro.js';
import { cheerOn, play as playCue } from '../core/sound.js';
import { voicePart } from './voicepart.js';
import { drillCard, startDrillPart, sayItLabel } from './drillround.js';
import { visitOf, setVisit, clearVisit, cleanVisit } from '../core/lessondrill.js';
import { unclearKey, hasUnclear, markUnclear } from '../core/unclear.js';

// Where he is in the lesson: Guess · Read (or Film) · Example · Check, the current one
// marked. With onJump, a step already done is a button back to it.
// One run of a paragraph (listRuns): a <p>, or a <ul> for its "• " lines. draw: what a segment becomes.
const runNode = (run, draw = (seg) => seg.text) => (run.list
  ? h('ul', { class: 'text-list' }, run.items.map((segs) => h('li', {}, segs.map(draw))))
  : h('p', {}, run.segs.map(draw)));
// A paragraph of plain learning text (no terms) as elements.
export const paraNodes = (text) => listRuns([{ text }]).map((run) => runNode(run));

// Learning text: one <p> per paragraph (a blank line in the content), a <ul> for "• " lines. With
// terms, the first use of each glossary term in a paragraph is a button; a tap shows what it
// means right under that paragraph (or list).
export function prose(cls, text, terms = []) {
  return h('div', { class: cls }, paragraphs(text).map((para) => listRuns(linkTerms(para, terms)).map((run) => {
    const def = h('p', { class: 'term-def muted small', hidden: true, 'aria-live': 'polite' });
    let open = null;
    const node = runNode(run, (seg) => {
      if (!seg.term) return seg.text;
      const btn = h('button', { type: 'button', class: 'term', 'aria-expanded': 'false' }, seg.text);
      // The English word right after the Dutch term, highlighted.
      const en = seg.en && seg.enInline ? h('span', { class: 'term-en', lang: 'en' }, ` (${seg.en})`) : null;
      btn.onclick = () => {
        const same = open === btn;
        if (open) open.setAttribute('aria-expanded', 'false');
        open = same ? null : btn;
        def.hidden = same;
        if (!same) {
          btn.setAttribute('aria-expanded', 'true');
          // Spread, not null: replaceChildren would write the word "null".
          def.replaceChildren(h('b', {}, seg.term), ...(seg.en ? [h('span', { class: 'term-en', lang: 'en' }, ` · EN: ${seg.en}`)] : []), ': ', seg.def);
        }
      };
      return en ? [btn, en] : btn;
    });
    return [node, def];
  })));
}

// The why of one teach block (design 2026-12-12-why-design.md, revised 12 Dec): the cause behind what was just
// explained, as a quiet fold button under the teach text, the same weight as "Snap ik niet". Closed on every visit;
// the panel holds the why and, where there is one, the whyMore as a second paragraph. Nothing is saved. Null when
// the part has no why for this block.
export function whyBlock(t, part, k) {
  const text = part && Array.isArray(part.why) ? part.why[k] : null;
  if (!text) return null;
  const more = Array.isArray(part.whyMore) ? part.whyMore[k] : null;
  const id = `why-more-${part.id}-${k}`;
  const panel = h('div', { class: 'why-more', id, hidden: true }, paraNodes(text), more ? paraNodes(more) : null);
  const btn = h('button', { type: 'button', class: 'why-btn', 'aria-expanded': 'false', 'aria-controls': id }, t('whyLabel'), ' ', ico('chevron-down'));
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
    if (open) showPanel(panel);
  });
  return h('div', { class: 'why' }, btn, panel);
}

// "Snap ik niet" (help ladder step 2, design 2026-12-12-help-ladder-design.md): the andon cord under the teach text.
// One tap records the block as unclear (at once, offline, never taken back) and unfolds a panel: the simpler text
// where one was written, otherwise a plain "not yet" and the ways forward. The flag is recorded silently: the learner is
// not told it was passed on (Merijn, 12 Dec); only a typed question to the ask says so. `extra` is the place for the next step of the
// ladder (the ask): a node shown under the panel, null for now. Nothing about the open panel is saved.
export function helpBlock(app, lesson, part, k, { terms = [], extra = null } = {}) {
  const t = app.t;
  const blockText = part && Array.isArray(part.teach) ? part.teach[k] : null;
  if (!blockText || !lesson || !lesson.id) return null;
  const simpler = Array.isArray(part.simpler) && typeof part.simpler[k] === 'string' && part.simpler[k].trim() ? part.simpler[k] : null;
  const key = unclearKey(app.lang, lesson.id, part.id, k, blockText);
  const id = `help-${part.id}-${k}`;
  const hasTerms = paragraphs(blockText).some((para) => linkTerms(para, terms).some((seg) => seg.term));
  const card = h('div', { class: 'help-panel' },
    simpler
      ? [h('span', { class: 'help-label' }, t('helpSimplerLabel')), paragraphs(simpler).map(paraNodes)]
      : [h('p', {}, t('helpNoSimpler')), hasTerms ? h('p', { class: 'help-note' }, t('helpMeanwhile')) : null]);
  const panel = h('div', { class: 'help-open', id, hidden: true }, card);
  const btn = h('button', { type: 'button', class: 'help-btn', 'aria-expanded': 'false', 'aria-controls': id }, t('helpUnclear'), ' ', ico('chevron-down'));
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
    if (open) showPanel(panel);
    if (!hasUnclear(app.state, key)) app.setState(markUnclear(app.state, key, !!simpler, Date.now()));
  });
  return h('div', { class: 'help' }, btn, panel, extra);
}

// The lower levels of the lesson's topic, in the module: the lessons a question may be drawn from for review.
export const earlierOf = (lesson, mod) => {
  const place = placeOf(lesson.id);
  return place ? place.topic.levels.slice(0, place.level - 1).map((id) => ((mod && mod.lessons) || []).find((l) => l.id === id)).filter(Boolean) : [];
};

// The lesson quiz (v16): 5–8 questions by level from the lesson's recall,
// its terms and the earlier levels of its topic, then his guess back as the
// last question. terms: the module glossary (distractors for term questions).
export function quizFor(t, lesson, mod, terms = [], guesses = []) {
  const earlier = earlierOf(lesson, mod);
  const place = placeOf(lesson.id);
  return lessonQuiz(lesson, { level: place ? place.level : null, ask: (d) => t('termQ', d), pool: terms, earlier, guesses });
}

export function stepIndicator(t, phases, current, onJump = null) {
  return h('ol', { class: 'steps', 'aria-label': t('stepsLabel') }, lessonSteps(phases, current).map((st, i) => {
    const label = [st.state === 'done' ? ico('check') : null, h('span', {}, t(`step_${st.id}`))];
    const inner = onJump && st.state === 'done'
      ? h('button', { class: 'step-jump', 'aria-label': t('stepGoTo', t(`step_${st.id}`)), onclick: () => onJump(i) }, ...label)
      : label;
    return h('li', { class: `step step-${st.state}`, 'aria-current': st.state === 'current' ? 'step' : null }, ...[].concat(inner));
  }));
}

// The questions of micro lesson i: its asks, and on the last part the guess back and one question
// from the level below (partQuiz).
export function partQuizFor(lesson, i, mod, guesses = []) {
  const earlier = earlierOf(lesson, mod);
  return partQuiz(lesson, i, { earlier, guesses });
}

// The text a film part shows when no film can play: its teach blocks, then its example (a film
// part may hold only the example, as eng.gridbasics.load's station part does).
export const partFilmText = (part) => [...(part.teach || []), ...(part.example ? [part.example.text] : [])].join('\n\n');

// The bar of a split lesson: one short segment per micro lesson, done ones filled, the current one
// marked. A done segment is a button back to that part (a review: no XP the second time).
// current: the index, or null on the finish moment (the one just done shows as done).
// grewFrom (the deck): the number of parts done before; the line then grows from there (CSS, transform only).
export function partBar(t, parts, doneSet, current, onJump = null, { grewFrom = null, quietLabel = false } = {}) {
  const aria = current != null ? t('partOfTitle', current + 1, parts.length, parts[current].title) : t('partsLabel');
  const done = parts.filter((p) => doneSet.has(p.id)).length;
  const share = parts.length ? Math.round((done / parts.length) * 1000) / 1000 : 0;
  const grow = grewFrom != null && done > grewFrom;
  const from = grow ? Math.round((grewFrom / done) * 1000) / 1000 : 0;
  return h('div', { class: `part-bar-wrap${grow ? ' grow' : ''}`, style: `--done: ${share}${grow ? `; --grow-from: ${from}` : ''}` },
    h('ol', { class: 'part-bar', 'aria-label': aria }, parts.map((p, i) => {
      const state = i === current ? 'current' : doneSet.has(p.id) ? 'done' : 'todo';
      const inner = onJump && state === 'done'
        ? h('button', { type: 'button', class: 'part-jump', 'aria-label': t('partGoTo', i + 1, p.title), onclick: () => onJump(i) })
        : h('span', { class: 'part-seg', 'aria-hidden': 'true' });
      return h('li', { class: `part part-${state}`, 'aria-current': state === 'current' ? 'step' : null }, inner);
    })),
    h('p', { class: `part-bar-label small muted${quietLabel ? ' sr' : ''}`, 'aria-live': 'polite' }, t('partLine', done, parts.length)));
}

// The model cards of a lesson and the code that draws them, loaded only for a lesson that has one: { cards, ui }, or null
// when there is none or it cannot be loaded; the lesson then runs without them.
async function modelsFor(app, moduleId, lesson) {
  if (!(lesson.parts || []).some((p) => p.model)) return null;
  try {
    const [cards, ui] = await Promise.all([(app.loadModels || loadModels)(moduleId), import('./modelcard.js')]);
    return { cards, ui };
  } catch { return null; }
}

// How long the lesson waits for the level openers to load before it starts without one.
export const OPENER_WAIT = 2500;

// One lesson picture: a chart is built from nodes, the six older kinds are the kit's own svg text.
export const pictureFigure = (t, pic, lang, alt) => (pic.kind === 'chart' ? chartFigure(t, pic, lang, alt)
  : h('figure', { class: 'picture', trustedSvg: pictureSvg(pic, lang, alt) }));

export function renderLesson(app, params, root) {
  const { subject, moduleId, lessonId } = params;
  const exit = () => app.go(...exitTarget(params));
  const t = app.t;
  const seq = app.navSeq;
  const title = h('div', { class: 'round-title' }, t('lessonTitle'));
  const main = h('main', { class: 'screen lesson' }, h('p', { class: 'muted loading' }, '…'));
  let onLeave = null; // the plan from the done card is saved on the way out
  let voiceLive = null; // the voice part on screen: its microphone and recording go when the screen changes
  let reelStop = null; // the lesson reel's pager and listeners
  let opener = null; // the level opener still to come: { level, topicKey, text }
  let closeAct = null; // what the header cross does: on a reel card it returns to the trail, else it leaves
  const header = h('header', { class: 'top round-top' },
    h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: () => (closeAct ? closeAct() : exit()) }, ico('x')),
    title, h('div', {}));
  root.append(header, main);

  const fail = () => {
    if (seq !== app.navSeq) return;
    main.replaceChildren(h('section', { class: 'card load-error' },
      h('p', {}, t('loadError')),
      h('div', { class: 'row' },
        h('button', { class: 'btn btn-primary', onclick: () => app.go('lesson', nextParams(params, { subject, moduleId, lessonId })) }, t('retry')),
        h('button', { class: 'btn btn-ghost', onclick: exit }, t('backToCourse')))));
  };

  app.openModuleTerms(subject, moduleId).then((mod) => {
    if (seq !== app.navSeq) return;
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (!lesson) { fail(); return; }
    const meta = metaOf(moduleId);
    title.textContent = lesson.title;
    // v18 G1: the pictures load only for a lesson that lists them; without them the reading stands alone
    const pics = (lesson.pictures && lesson.pictures.length) || (lesson.practice || []).some(hasChart) ? loadPictures(moduleId).catch(() => ({})) : Promise.resolve({});
    return Promise.all([pics, modelsFor(app, moduleId, lesson)]).then(([pictures, models]) => {
      if (seq !== app.navSeq) return;
      const shown = onlyModels(lesson, (id) => !!models && models.ui.canDraw(models.cards[id]));
      run(shown, meta, glossary([{ ...mod, id: moduleId }]), mod, pictures, models);
    });
  }).catch(fail);
  return () => { closeFilms(); if (voiceLive) { voiceLive.cleanup(); voiceLive = null; } if (reelStop) { reelStop(); reelStop = null; } if (onLeave) onLeave(); };

  function run(lesson, meta, terms = [], mod = { lessons: [] }, pictures = {}, models = null) {
    // The pictures that sit after a teach block (or 'example'): figure with the drawing, alt text on the svg.
    const picturesOf = (after) => picturesAfter(lesson, after).filter((p) => pictures[p.id]).map((p) => pictureFigure(t, pictures[p.id], app.lang, p.alt));
    const charted = (questions) => withCharts(questions, pictures); // a question whose chart did not load is not asked
    const filmLink = (level) => (filmAtEnd(lesson) ? h('div', { class: 'film-end' }, filmButton(app, lesson.film, level, { video: true, labelKey: 'filmAlso' })) : null);
    // Remembered, so the course home can bring him back here if he leaves (v16).
    app.setState(markOpened(app.state, subject, lesson.id, Date.now()));
    const phases = lessonPhases(lesson);
    // Micro lessons: a split lesson runs its parts (design 3.1); an unsplit one runs as before.
    const parts = Array.isArray(lesson.parts) && lesson.parts.length ? lesson.parts : null;
    const reelMode = !!parts && reelOn(moduleId); // a split lesson is a deck of cards, unless its module is switched off (DECK_OFF)
    const partIds = parts ? parts.map((x) => x.id) : [];
    const lessonsNow = () => ((app.state.courses || {})[subject] || {}).lessons || {};
    // An answer's new state is saved with the level-up pending when it passed the module's last lesson; this
    // visit then shows it on the done card's buttons, any other way out leaves it for the next home visit.
    let reached = false;
    const saveResult = (before, after) => {
      const s = noteLevelUp(before, after, { meta, moduleId, lessonId: lesson.id });
      if (s !== after) reached = true;
      app.setState(s);
    };
    let pi = 0; // the part he is in
    let stage = 'read'; // in a part: 'pre' (the guess, first part only), 'read' or 'check'
    let item = 0; // the read screen within the part
    let p = 0;
    let block = 0;
    let pre = 0;
    let finished = false;
    const guesses = []; // his first guesses; going back shows them, never changes them
    // A part that starts a drill: the visit record says which part's drill is done (also after the round or a reload).
    const visit = visitOf(app.state, lesson.id, Date.now());
    const drillDone = new Set(visit && visit.done ? [visit.partId] : []);
    const visitNow = (partId, extra) => ({ subject, moduleId, lessonId: lesson.id, partId, from: (params || {}).from, guesses, done: drillDone.has(partId), ...extra });
    // The card of a drill part, for the step screen and the reel. said(): he said it out loud, the part is ready (the card turns itself).
    const drillReady = (part) => drillDone.has(part.id) || partDone(lessonsNow(), lesson.id, part.id);
    const drillNode = (part, said) => drillCard(app, {
      drill: part.drill, ready: drillReady(part),
      onStart: () => startDrillPart(app, visitNow(part.id), part.drill),
      onSaid: () => { drillDone.add(part.id); app.setState(setVisit(app.state, cleanVisit(visitNow(part.id, { pending: false, ts: Date.now() })))); said(); },
    });
    const forgetVisit = (partId) => { if (visitOf(app.state, lesson.id, Date.now())?.partId === partId) app.setState(clearVisit(app.state)); };
    let planDraft = '';
    let planTimer = null;
    // While he types the draft is kept on this device; leaving turns it into the plan.
    const keepDraft = () => { clearTimeout(planTimer); planTimer = null; app.setState(savePlanDraft(app.state, { subject, lessonId: lesson.id, text: planDraft })); };
    onLeave = () => {
      onLeave = null;
      if (planTimer) keepDraft();
      app.setState(commitPlanDraft(app.state, app.today(), newPlanId()));
    };
    const next = () => { p += 1; block = 0; draw(); };
    const jump = (i) => { finished = false; p = i; block = 0; if (phases[i] === 'pre') pre = 0; draw(); };
    const goBack = () => { const b = lessonBack({ p, block, pre }, phases, lesson); if (b) { ({ p, block, pre } = b); draw(); } };
    const backBtn = () => (lessonBack({ p, block, pre }, phases, lesson)
      ? h('button', { class: 'btn btn-quiet lesson-back', onclick: goBack }, ico('chevron-left'), ' ', t('lessonBack'))
      : null);
    const dots = (n, i) => h('div', { class: 'dots', 'aria-hidden': 'true' }, Array.from({ length: n }, (_, k) => h('i', { class: k <= i ? 'on' : '' })));
    // Every step starts with the indicator; the rest of the screen follows it.
    // A topic lesson says where it sits ("Draaien · Gevorderd") above the steps.
    const place = placeOf(lesson.id);
    const placeText = place ? placeLabel(t, app.lang, lesson.id) : '';
    const doneSet = () => new Set(partIds.filter((id) => partDone(lessonsNow(), lesson.id, id)));
    // A passed lesson with questions he never did says so on its first card (and on the reel's trail). Read only.
    const grownLine = () => {
      const n = newQuestions(app.state, subject, lesson);
      return n ? h('p', { class: 'lesson-grown muted small' }, t('lessonGrown', n)) : null;
    };
    const spot = () => [finished, p, block, pre, pi, stage, item].join();
    let firstSpot = null;
    const show = (...nodes) => main.replaceChildren(...[
      placeText ? h('p', { class: 'lesson-place muted small' }, placeText) : null,
      (firstSpot ??= spot()) === spot() ? grownLine() : null,
      parts ? partBar(t, parts, doneSet(), finished ? null : pi, goPart) : stepIndicator(t, phases, finished ? 'done' : phases[p], jump), ...nodes].filter(Boolean));

    // Micro lessons: where each button leads.
    const goPart = (i) => { finished = false; pi = i; stage = 'read'; item = 0; draw(); };
    const afterPre = () => { if (pre + 1 < lesson.pre.length) { pre += 1; draw(); } else if (parts) { stage = 'read'; item = 0; draw(); } else next(); };
    const back = () => (parts ? partBackBtn() : backBtn());
    const partBack = () => {
      if (stage === 'pre') return pre > 0 ? () => { pre -= 1; draw(); } : null;
      if (stage === 'check') return () => { stage = 'read'; item = partItems(pi).length - 1; draw(); };
      if (item > 0) return () => { item -= 1; draw(); };
      // The first read card goes back to the last guess, only when it was made in this visit: it shows the kept guess.
      const lastPre = (lesson.pre || []).length - 1;
      if (pi === 0 && guesses[lastPre] != null) return () => { stage = 'pre'; pre = lastPre; draw(); };
      return null;
    };
    const partBackBtn = () => {
      const go = partBack();
      return go ? h('button', { class: 'btn btn-quiet lesson-back', onclick: go }, ico('chevron-left'), ' ', t('lessonBack')) : null;
    };
    // The global index of each part's first teach block (flatLesson put the blocks in order).
    const starts = (() => { let n = 0; return (parts || []).map((x) => { const at = n; n += (x.teach || []).length; return at; }); })();
    // The read screens of part i: its blocks, then its example. A main film is the part's one screen.
    function partItems(i) {
      const part = parts[i];
      if (part.film && filmIsMain(lesson)) return [{ kind: 'film' }];
      return [...(part.teach || []).map((text, k) => ({ kind: 'teach', g: starts[i] + k, k, text })), ...(part.voice ? [{ kind: 'voice' }] : []), ...(part.drill ? [{ kind: 'drill' }] : []), ...(part.example ? [{ kind: 'example' }] : [])];
    }

    // As on the reel: after a step the new card takes focus, so a screen reader reads it and the keys go on from
    // there (the button that had it is gone). Not on the first draw: the screen's title has focus then.
    let stepped = false;
    function land() {
      const card = main.querySelector('.lesson-done') || main.querySelector('.card'); // the end screen holds cards of its own
      if (!card || typeof card.focus !== 'function') return;
      // Its name, or a screen reader has nothing to say on arriving: the end's title, the question, else the micro lesson.
      const own = card.querySelector('.view-title') || card.querySelector('.quiz-q');
      card.setAttribute('aria-label', own ? own.textContent : parts ? t('partOfTitle', pi + 1, parts.length, parts[pi].title) : lesson.title);
      card.setAttribute('tabindex', '-1');
      card.focus({ preventScroll: true });
    }

    function draw() {
      if (reelMode) { drawReel(); return; }
      drawStep();
      if (stepped) land();
      stepped = true;
    }
    function drawStep() {
      closeFilms(); // a film never plays on under another step
      if (voiceLive) { voiceLive.cleanup(); voiceLive = null; }
      const phase = parts ? (stage === 'pre' ? 'pre' : 'part') : phases[p];
      window.scrollTo(0, 0);
      if (phase === 'part') { drawPart(); return; }
      if (phase === 'pre') {
        const { nodes, button } = preNodes(pre, { onPick: draw, onNext: afterPre });
        show(h('section', { class: 'card pre-card' }, ...nodes), button, back());
        return;
      }
      if (phase === 'teach') {
        const last = block === lesson.teach.length - 1;
        show(
          h('section', { class: 'card teach-card' }, dots(lesson.teach.length, block),
            // a text-first film (17 Nov): the reading leads, the film is offered on the first block
            block === 0 && lesson.gist ? h('p', { class: 'gist' }, lesson.gist) : null,
            block === 0 && lesson.film && !filmAtEnd(lesson) ? filmButton(app, lesson.film, place && place.level, { video: true }) : null,
            prose('teach-text', lesson.teach[block], terms),
            picturesOf(block),
            last ? h('p', { class: 'said' }, lesson.said) : null,
            last && lesson.figure ? figureFrame(app, lesson.figure, place && place.level) : null,
            last && app.state.settings.apiKey ? explainBox(lesson) : null),
          h('button', {
            class: 'btn btn-primary btn-big',
            onclick: () => { if (last) next(); else { block += 1; draw(); } },
          }, t('quizNext')), backBtn());
        return;
      }
      if (phase === 'film') {
        // the film replaces the reading (v14b): the video, "Lees mee" under it,
        // and the lesson's text only when no film can be shown
        show(
          h('section', { class: 'card film-card' },
            lesson.gist ? h('p', { class: 'gist' }, lesson.gist) : null,
            filmStep(app, lesson, place && place.level, { text: () => prose('teach-text', lesson.teach.join('\n\n'), terms) }),
            lesson.teach.map((_, i) => picturesOf(i)), picturesOf('example'),
            lesson.said ? h('p', { class: 'said' }, lesson.said) : null,
            lesson.figure ? figureFrame(app, lesson.figure, place && place.level) : null,
            app.state.settings.apiKey ? explainBox(lesson) : null),
          h('button', { class: 'btn btn-primary btn-big film-next', onclick: next }, t('quizNext')), backBtn());
        return;
      }
      if (phase === 'example') {
        show(...exampleNodes(next, backBtn()));
        return;
      }
      if (phase === 'quiz') {
        const box = h('div', {});
        show(box);
        renderQuiz(app, {
          questions: quizFor(t, lesson, mod, terms, guesses),
          termsOf: () => terms,
          onBack: goBack,
          onDone: (firstTry, sure) => {
            const before = app.state;
            const res = applyLesson(before, { subject, lessonId: lesson.id, firstTry, sure, lang: app.lang }, app.today(), Date.now());
            saveResult(before, res.state);
            done(res);
          },
        }, box);
      }
    }

    // One guess of the start (a number or a pick) as card nodes plus the button that goes with it: the
    // guess card of the old flow and the reel's guess card both draw from this. Once guessed, the guess
    // is kept in `guesses` and never changes; onPick runs after a guess, onNext is the way on.
    function preNodes(n, { onPick, onNext }) {
      const q = lesson.pre[n];
      const nextBtn = (onclick) => h('button', { class: 'btn btn-primary btn-big pre-next', onclick }, t('quizNext'));
      const pick = (o) => { if (guesses[n] == null) guesses[n] = o; onPick(); };
      if (guesses[n] != null) {
        return { nodes: [h('p', { class: 'quiz-q' }, q.q), h('p', { class: 'muted' }, t('preGuessed', guesses[n]))], button: nextBtn(onNext), answered: true };
      }
      if ('number' in q) {
        const input = h('input', { type: 'text', inputmode: 'decimal', class: 'text-input quiz-num', placeholder: t('numericPh'), 'aria-label': t('numericPh') });
        return {
          nodes: [h('p', { class: 'muted small' }, t('preHint')), h('p', { class: 'quiz-q' }, q.q),
            h('div', { class: 'quiz-num-row' }, input, q.unit ? h('span', { class: 'quiz-unit' }, q.unit) : null)],
          button: nextBtn(() => pick(input.value.trim() || '?')), answered: false,
        };
      }
      return {
        nodes: [h('p', { class: 'muted small' }, t('preHint')), h('p', { class: 'quiz-q' }, q.q),
          h('div', { class: 'quiz-opts' }, q.options.map((o) => h('button', { class: 'opt', onclick: () => pick(o) }, o)))],
        button: null, answered: false,
      };
    }

    // The example's body, for a card of the old flow and for the reel's card alike. A faded example asks
    // first and reveals; a worked one just goes on. A faded example calls afterReveal(revealEl) once the answer shows.
    function exampleContent(afterReveal, ex = lesson.example, pics = picturesOf('example')) {
      const level = place && place.level;
      if (ex.kind === 'faded') {
        const input = h('textarea', { class: 'text-input', rows: 3, placeholder: t('lessonWhatNextPh'), 'aria-label': ex.ask });
        const reveal = h('div', {});
        return [
          prose('teach-text', ex.text, terms), pics,
          h('p', { class: 'example-ask' }, h('b', {}, ex.ask)),
          input,
          reveal, filmLink(level),
          h('button', {
            class: 'btn btn-primary reveal-btn',
            onclick: (e) => {
              e.currentTarget.remove();
              reveal.replaceChildren(prose('teach-text reveal', ex.reveal, terms));
              afterReveal(reveal);
            },
          }, t('reveal'))];
      }
      return [prose('teach-text', ex.text, terms), pics, filmLink(level)];
    }

    // The example: a card, and its way on.
    // extras(): what closes the lesson under it (endExtras), for a faded example only once the answer shows.
    function exampleNodes(onNext, back, extras = () => []) {
      const nextBtn = (cls) => h('button', { class: cls, onclick: onNext }, t('quizNext'));
      if (lesson.example.kind === 'faded') {
        return [h('section', { class: 'card example-card' }, ...exampleContent((reveal) => reveal.append(...extras().filter(Boolean), nextBtn('btn btn-primary')))), back];
      }
      return [h('section', { class: 'card example-card' }, ...exampleContent(), ...extras()), nextBtn('btn btn-primary btn-big'), back];
    }

    // What closes a split lesson, on the last read screen of its last part whatever that screen is (a block, an
    // example, a voice exercise, a film): the said line, the figure and, with a key, the explain box.
    const endExtras = () => [
      lesson.said ? h('p', { class: 'said' }, lesson.said) : null,
      lesson.figure ? figureFrame(app, lesson.figure, place && place.level) : null,
      app.state.settings.apiKey ? explainBox(lesson) : null,
    ];

    // ---- Micro lessons (design 3.1): one part at a time ----
    // Read (one screen per block, then the example), then the part's questions, then the finish moment.
    function drawPart() {
      const part = parts[pi];
      if (stage === 'check') {
        const box = h('div', {});
        show(box);
        renderQuiz(app, {
          questions: charted(partQuizFor(lesson, pi, mod, guesses)),
          termsOf: () => terms,
          onBack: () => { stage = 'read'; item = partItems(pi).length - 1; draw(); },
          onDone: (firstTry, sure) => finishPart(firstTry, sure),
        }, box);
        return;
      }
      const items = partItems(pi);
      const it = items[item];
      const lastItem = item === items.length - 1;
      const goOn = () => { if (lastItem) { stage = 'check'; item = 0; draw(); } else { item += 1; draw(); } };
      const closes = lastItem && pi === parts.length - 1; // this screen carries the end extras
      if (it.kind === 'example') { show(...exampleNodes(goOn, back(), closes ? endExtras : undefined)); return; }
      if (it.kind === 'voice') {
        // Record or say it aloud, look at the take, check yourself; the button is there once that is done.
        const next = h('button', { class: 'btn btn-primary btn-big', disabled: true, onclick: goOn }, t('quizNext'));
        voiceLive = voicePart(app, { lessonId: lesson.id, part, onChange: (ok) => { next.disabled = !ok; } });
        // the exercise redraws its own card, so the extras sit in a card of their own
        const extras = closes ? endExtras().filter(Boolean) : [];
        show(voiceLive.el, extras.length ? h('section', { class: 'card' }, ...extras) : null, next, back());
        return;
      }
      if (it.kind === 'drill') {
        // Start the drill (the round comes back here) or say it aloud; the button is there once one of the two is done.
        const extras = closes ? endExtras().filter(Boolean) : [];
        const next = h('button', { class: 'btn btn-primary btn-big', disabled: !drillReady(part), onclick: goOn }, t('quizNext'));
        show(drillNode(part, () => { next.disabled = false; }), extras.length ? h('section', { class: 'card' }, ...extras) : null, next, back());
        return;
      }
      if (it.kind === 'film') {
        // A main film is the "watch" step of its own part: the video, "Lees mee" under it, the part's text when no film can play.
        show(h('section', { class: 'card film-card' }, ...filmNodes(pi)),
        h('button', { class: 'btn btn-primary btn-big film-next', onclick: goOn }, t('quizNext')), back());
        return;
      }
      show(
        h('section', { class: 'card teach-card' }, dots(items.length, item), ...teachNodes(pi, it, { first: item === 0, last: lastItem })),
        h('button', { class: 'btn btn-primary btn-big', onclick: goOn }, t('quizNext')), back());
    }

    // The body of a main-film part's card (also the reel's film card). A film is its part's only read screen,
    // so on the last part it carries the end extras.
    function filmNodes(i) {
      const part = parts[i];
      const level = place && place.level;
      return [
        i === 0 && lesson.gist ? h('p', { class: 'gist' }, lesson.gist) : null,
        filmStep(app, lesson, level, { text: () => prose('teach-text', partFilmText(part), terms) }),
        whyBlock(t, part, 0),
        (part.teach || []).map((_, k) => picturesOf(starts[i] + k)),
        ...(i === parts.length - 1 ? endExtras() : []),
      ];
    }

    // The body of a teach card (also the reel's read card). it: { k, g, text }. first: the first read card of the
    // part (the gist, a text-first film). last: its last read card (the film link, and on the last part the
    // said line, the figure and the explain box). tail: the block's picture, why and "Snap ik niet" (a block
    // split over several cards shows them under its last piece).
    function teachNodes(i, it, { first = false, last = false, tail = true } = {}) {
      const part = parts[i];
      const level = place && place.level;
      const lastPart = i === parts.length - 1;
      const filmHere = part.film && lesson.film;
      return [
        first && i === 0 && lesson.gist ? h('p', { class: 'gist' }, lesson.gist) : null,
        // a text-first film: offered at the start of the part it belongs to
        first && filmHere && !filmAtEnd(lesson) ? filmButton(app, lesson.film, level, { video: true }) : null,
        prose('teach-text', it.text, terms),
        tail ? picturesOf(it.g) : null,
        tail ? foldsOf(whyBlock(t, part, it.k), helpBlock(app, lesson, part, it.k, { terms })) : null,
        last && filmHere && filmAtEnd(lesson) ? filmLink(level) : null,
        ...(last && lastPart ? endExtras() : []),
      ];
    }


    // The two folds under a block, side by side in one row.
    const foldsOf = (...folds) => { const list = folds.filter(Boolean); return list.length ? h('div', { class: 'folds' }, list) : null; };

    // The lesson's painting (deck): its own, else the module's, else the mountain; when all fail the image goes,
    // its box was never in the way of the text (alt is empty: decoration).
    function sceneImg() {
      const chain = [...new Set([sceneFor(moduleId, lesson.id), sceneFor(moduleId), FALLBACK_SCENE])];
      let n = 0;
      const img = h('img', { class: 'deck-scene', src: chain[0], alt: '', draggable: 'false', decoding: 'async' });
      img.addEventListener('error', () => { n += 1; if (n < chain.length) img.setAttribute('src', chain[n]); else img.hidden = true; });
      return img;
    }

    // ---- The lesson reel (design 2026-12-16): a split lesson as full-screen cards ----
    // Read cards, then one question card per micro lesson, then the next micro lesson. The progress line is
    // the part bar (a segment fills when its whole micro lesson is done). Cards are built when first entered
    // and kept, so an answered question card stays as it was left; a film or voice card is built fresh each time.
    // The trail comes first (Task 5); Begin or Verder opens the reel at a card, the cross on a card comes back here.
    function drawReel() {
      closeAct = null;
      if (reelStop) { reelStop(); reelStop = null; }
      closeFilms();
      if (voiceLive) { voiceLive.cleanup(); voiceLive = null; }
      main.className = 'screen lesson';
      window.scrollTo(0, 0);
      const rec = lessonsNow()[lesson.id] || {};
      const pending = rec.passed ? seriesOf(rec, charted(lessonCards(lesson, { earlier: earlierOf(lesson, mod) }))).length : 0;
      const model = trailModel(app.state, meta, lesson, { filmMain: filmIsMain(lesson), pending });
      main.replaceChildren(...[placeText ? h('p', { class: 'lesson-place muted small' }, placeText) : null,
        grownLine(),
        lessonTrail(app, { lesson, model, onStart: (card) => openReel(card) })].filter(Boolean));
    }

    function openReel(start) {
      closeAct = () => drawReel();
      const level = place && place.level;
      // The level opener is card 0 of this deck until he has gone past it. It is no card of the lesson: the trail counts
      // without it, and it has no part, so nothing is counted or locked for it. Opened further on (a stop of a lesson he
      // knew from the level check) the deck has none, or it would count as seen while it never showed.
      const withOpener = start === 0 && !!opener && openerDue(app.state, subject, opener.topicKey, opener.level, lesson.id);
      const lessonOwn = reelCards(lesson, { filmMain: filmIsMain(lesson) });
      const cards = withOpener ? [{ kind: 'opener' }, ...lessonOwn] : lessonOwn;
      const passedAtOpen = !!(lessonsNow()[lesson.id] || {}).passed;
      const doneAtOpen = doneSet();
      // A part he already did plays again as flashcards without XP and without gating Verder; a passed lesson can be redone.
      // Opened at the repeat card from the trail: every question card is practice, so swiping back never traps him.
      const fromAgain = !!cards[start] && cards[start].kind === 'again';
      const answerable = (i) => !fromAgain && (passedAtOpen || !doneAtOpen.has(partIds[i]));
      const ai = cards.findIndex((c) => c.kind === 'again');
      const pool = () => charted(lessonCards(lesson, { earlier: earlierOf(lesson, mod) })); // no guesses: the guess-back question is a plain card
      // The repeat series: what is pending in the record plus what was missed on a replay, in pool order, each once.
      const seriesNow = () => {
        const keep = new Set(seriesOf(lessonsNow()[lesson.id] || {}, pool()).map((q) => q.id));
        for (const m of replayMisses) keep.add(m.id);
        const seen = new Set();
        return pool().filter((q) => q && keep.has(q.id) && !seen.has(q.id) && seen.add(q.id));
      };
      const startPart = nextPart(lessonsNow(), lesson.id, partIds);
      const els = cards.map(() => h('section', { class: 'card', tabindex: '-1' }));
      const built = new Set();
      const stale = new Set(); // film and voice cards left behind: built fresh when he comes back
      const unlocked = new Set();
      const nextBtns = {};
      const strips = {}; // card index -> a badge or the goal the micro lesson before it reached
      const ctl = {}; // card index -> what renderFlashQuiz returned ({ next() })
      const tapTips = []; // "Tap to turn" on the model cards, until he has turned one on this device
      const lives = {}; // card index -> the part-done line of its question card
      let runXp = 0; // XP earned since this reel opened
      const replayMisses = []; // questions below full card XP, answered on a replay
      let lastRes = null;
      let barEl = null;
      let barDone = doneAtOpen.size; // the parts done when the line was last drawn: it grows from there
      let entered = 0;
      let pager = null;

      // The card's lock: a guess, a question card, a voice take and a faded example ask something first.
      const gate = (i) => {
        const c = cards[i];
        if (unlocked.has(i)) return false;
        if (c.kind === 'again') return true;
        if (c.kind === 'pre') return !fromAgain && startPart === 0;
        if (c.kind === 'quiz') return answerable(c.part);
        if (gated(c)) return !doneAtOpen.has(partIds[c.part]);
        return false;
      };
      const setGate = (i, open) => {
        if (open) unlocked.add(i); else unlocked.delete(i);
        pager.lock(i, !open);
        if (nextBtns[i]) nextBtns[i].hidden = !open;
      };
      const unlock = (i) => setGate(i, true);
      // The last read card of its micro lesson: the question card follows.
      const lastRead = (i) => isLastRead(cards, i);
      const isLastPart = (i) => cards[i].part === parts.length - 1;

      const curPart = () => {
        const c = cards[pager.index()];
        const i = c.kind === 'pre' ? 0 : c.part;
        return i == null || doneSet().has(partIds[i]) ? null : i;
      };
      // One line above the bar: where the lesson sits and how many micro lessons are done.
      // In the header a long topic name is cut short, the count never is.
      const placeLine = () => {
        const c = t('partLine', doneSet().size, parts.length);
        return placeText ? [h('span', { class: 'place-name' }, placeText), h('span', { class: 'place-count' }, ` · ${c}`)] : [c];
      };
      let placeEl = null;
      const makeBar = (grewFrom = null) => partBar(t, parts, doneSet(), curPart(), (i) => pager.go(firstCardOf(cards, i)), { grewFrom, quietLabel: true });
      const refreshBar = () => {
        if (!barEl) return;
        const now = doneSet().size;
        const n = makeBar(now > barDone ? barDone : null);
        barDone = now;
        barEl.replaceWith(n);
        barEl = n;
        if (placeEl) { placeEl.replaceChildren(...placeLine()); measure(); }
      };
      // The deck's first read card: the lesson's painting on top, Ken peeking up over its bottom edge.
      const firstRead = cards.findIndex((c) => c.kind === 'teach' || c.kind === 'film');

      const stripNode = (s) => {
        const goal = s.goalReached ? goalProgress(app.state, app.today()) : null;
        return h('div', { class: 'reel-strip' },
          ...s.badges.map((id) => h('p', { class: 'quiet-line small part-badge' }, t('badgeUnlocked', badgeName(t, id)))),
          goal ? h('p', { class: 'part-goal quiet-line small' }, goalRing(t, goal, { small: true }), h('span', {}, t('goalReached'))) : null);
      };
      const attachStrip = (i) => { els[i].prepend(stripNode(strips[i])); };

      // A micro lesson's questions are answered: record it, unlock the card, fill the segment. A badge or the goal
      // opens the next card as a strip; the part-done line and cue ride on the question card itself.
      function partAnswered(i, pidx, firstTry, sure, cardList) {
        const before = app.state;
        const res = applyPart(before, { subject, lessonId: lesson.id, partId: parts[pidx].id, partIds, firstTry, sure, lang: app.lang, cards: cardList }, app.today(), Date.now());
        saveResult(before, res.state);
        forgetVisit(parts[pidx].id);
        lastRes = res;
        runXp += res.xp;
        unlock(i);
        refreshBar();
        // the question he was on is gone: a keyboard or screen reader user lands on Verder, not on the page body
        const a = typeof document !== 'undefined' ? document.activeElement : null;
        if (nextBtns[i] && (!a || a === document.body || !a.isConnected) && typeof nextBtns[i].focus === 'function') nextBtns[i].focus({ preventScroll: true });
        if (!passedAtOpen && !doneAtOpen.has(partIds[pidx]) && !res.lessonDone) {
          if (lives[i]) lives[i].textContent = t('partDoneLive', pidx + 1, parts.length);
          try { if (cheerOn(app.state.settings)) playCue('part', app.state.settings); } catch { /* no sound */ }
        }
        const badges = res.badges || [];
        if (cards[i + 1] && cards[i + 1].kind !== 'done' && cards[i + 1].kind !== 'again' && (badges.length || res.goalReached)) {
          strips[i + 1] = { badges, goalReached: res.goalReached };
          if (built.has(i + 1)) attachStrip(i + 1);
        }
      }

      function build(i) {
        if (built.has(i)) return;
        built.add(i);
        const c = cards[i];
        const el = els[i];
        const part = c.part != null ? parts[c.part] : null;
        const locked = gate(i);
        pager.lock(i, locked);
        const body = [];
        let row = null;
        if (c.kind !== 'done') {
          // Two small quiet arrows without a word on every card; swiping is the main way (Merijn, 23 Dec).
          const prevBtn = i > 0 ? h('button', { type: 'button', class: 'btn btn-quiet reel-prev', 'aria-label': t('reelPrevCard'), onclick: () => pager.prev() }, ico('chevron-left')) : null;
          const nextBtn = h('button', { type: 'button', class: 'btn btn-quiet reel-next', 'aria-label': t('reelNextCard'), hidden: locked, onclick: () => { if (ctl[i] && ctl[i].next()) return; pager.next(); } }, ico('chevron-right'));
          nextBtns[i] = nextBtn;
          // The turn sign says it to a reader; one hint at a time: this one goes before the deck's own (tip below).
          const tapTip = c.kind === 'model' ? h('p', { class: 'mc-tip', hidden: turnSeen(app.state), 'aria-hidden': 'true' }, t('modelTap')) : null;
          if (tapTip) tapTips.push(tapTip);
          row = h('div', { class: 'reel-row' }, prevBtn, tapTip, nextBtn);
        }
        if (c.kind === 'opener') {
          el.classList.add('opener-card');
          el.setAttribute('aria-labelledby', 'opener-title');
          body.push(openerCard(app, { subject, level: opener.level, text: opener.text }));
        } else if (c.kind === 'pre') {
          el.classList.add('pre-card');
          const box = h('div', { class: 'pre-box' });
          let n = 0;
          const total = lesson.pre.length;
          let host = null;
          // The guess flips to "Jouw gok". It is stored, and the card unlocked on the last guess, at the pick itself;
          // each guess draws into its own host, so a flip left behind by a swipe lands on a node that is gone.
          const frontOf = (k, give) => {
            const q = lesson.pre[k];
            const head = [total > 1 ? h('p', { class: 'fc-count' }, t('fcCount', k + 1, total)) : null,
              h('p', { class: 'muted small' }, t('preHint')), h('p', { class: 'quiz-q' }, q.q)];
            if ('number' in q) {
              const input = h('input', { type: 'text', inputmode: 'decimal', class: 'text-input quiz-num', placeholder: t('numericPh'), 'aria-label': t('numericPh') });
              const go = () => give(input.value.trim() || '?');
              input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { if (e.preventDefault) e.preventDefault(); go(); } });
              return h('div', { class: 'fc-face fc-front' }, ...head,
                h('div', { class: 'quiz-num-row' }, input, q.unit ? h('span', { class: 'quiz-unit' }, q.unit) : null),
                h('button', { type: 'button', class: 'btn btn-primary pre-next', onclick: go }, t('fcGuessBtn')));
            }
            return h('div', { class: 'fc-face fc-front' }, ...head,
              h('div', { class: 'quiz-opts' }, q.options.map((o) => h('button', { type: 'button', class: 'opt', onclick: () => give(o) }, o))));
          };
          const drawGuess = () => {
            const k = n;
            const mine = h('div', { class: 'fc' });
            host = mine;
            const give = (o) => {
              if (host !== mine || guesses[k] != null) return;
              guesses[k] = o;
              if (k === total - 1) unlock(i);
              else if (nextBtns[i]) nextBtns[i].hidden = false;
              flipTo(mine, h('div', { class: 'fc-face fc-back fc-guess' },
                total > 1 ? h('p', { class: 'fc-count' }, t('fcCount', k + 1, total)) : null,
                h('h3', { class: 'fc-title fc-label', tabindex: '-1' }, t('fcGuessLabel')),
                h('p', { class: 'fc-answer' }, String(o)),
                h('p', { class: 'muted' }, t('fcGuessLine'))), { confirm: false });
            };
            if (guesses[k] != null) {
              if (k === total - 1) unlock(i);
              mine.append(h('div', { class: 'fc-face fc-back fc-guess' },
                total > 1 ? h('p', { class: 'fc-count' }, t('fcCount', k + 1, total)) : null,
                h('h3', { class: 'fc-title fc-label', tabindex: '-1' }, t('fcGuessLabel')), h('p', { class: 'fc-answer' }, String(guesses[k])), h('p', { class: 'muted' }, t('fcGuessLine'))));
            } else mine.append(frontOf(k, give));
            box.replaceChildren(mine);
          };
          drawGuess();
          ctl[i] = {
            next() {
              if (guesses[n] == null || n >= total - 1) return false;
              slideOff(host);
              n += 1;
              if (nextBtns[i] && gate(i)) nextBtns[i].hidden = true;
              drawGuess();
              return true;
            },
          };
          body.push(box);
        } else if (c.kind === 'teach') {
          el.classList.add('teach-card');
          body.push(...teachNodes(c.part, { k: c.k, g: c.g, text: c.text }, { first: i === firstCardOf(cards, c.part), last: lastRead(i), tail: c.piece === c.pieces - 1 }));
        } else if (c.kind === 'model') {
          el.classList.add('model-card');
          body.push(models.ui.modelCard(app, models.cards[c.id], { surface: el, subject, onTurn: () => {
            if (turnSeen(app.state)) return;
            app.setState(markTurnSeen(app.state));
            for (const tip of tapTips) tip.hidden = true;
            pager.lock(i, false); // the pager looks at its own hint again
          } }));
        } else if (c.kind === 'film') {
          el.classList.add('film-card');
          body.push(...filmNodes(c.part));
        } else if (c.kind === 'voice') {
          el.classList.add('voice-card');
          const gated0 = !doneAtOpen.has(partIds[c.part]); // a micro lesson he already did: recording again locks nothing
          voiceLive = voicePart(app, { lessonId: lesson.id, part, onChange: (ok) => { if (ok || gated0) setGate(i, ok); } });
          body.push(voiceLive.el, ...(lastRead(i) && isLastPart(i) ? endExtras() : []));
        } else if (c.kind === 'drill') {
          el.classList.add('drill-pane');
          if (drillReady(part)) unlock(i); // back from the round, or said before
          body.push(drillNode(part, () => unlock(i)), ...(lastRead(i) && isLastPart(i) ? endExtras() : []));
        } else if (c.kind === 'example') {
          el.classList.add('example-card');
          // A split example is two cards: the first only reads, the second closes it as the whole one does, pictures too.
          const ex = c.pieces ? { ...lesson.example, text: c.text } : lesson.example;
          const pics = c.pieces && c.piece === 0 ? [] : picturesOf('example');
          if (c.pieces && c.piece === 0) body.push(prose('teach-text', ex.text, terms));
          else if (c.faded && ex.kind === 'faded') {
            const host = h('div', { class: 'fc' });
            const input = h('textarea', { class: 'text-input fc-grow', rows: 2, maxlength: 600, placeholder: t('lessonWhatNextPh'), 'aria-label': ex.ask });
            autoGrow(input);
            let turned = false;
            const turn = () => {
              if (turned) return;
              turned = true;
              const wrote = input.value.trim();
              unlock(i); // before the flip timers
              flipTo(host, h('div', { class: 'fc-face fc-back fc-open-back' },
                wrote ? h('h3', { class: 'fc-title fc-label', tabindex: '-1' }, t('fcYouWrote')) : null,
                wrote ? h('p', { class: 'fc-wrote small' }, wrote) : null,
                wrote ? h('hr', { class: 'fc-rule' }) : null,
                h(wrote ? 'p' : 'h3', wrote ? { class: 'fc-label' } : { class: 'fc-title fc-label', tabindex: '-1' }, t('fcModel')),
                prose('teach-text reveal', ex.reveal, terms),
                ...(lastRead(i) && isLastPart(i) ? endExtras() : [])), { confirm: false });
            };
            host.append(h('div', { class: 'fc-face fc-front fc-open' },
              prose('teach-text', ex.text, terms), pics,
              h('p', { class: 'example-ask' }, h('b', {}, ex.ask)),
              input,
              h('button', { type: 'button', class: 'btn btn-ghost fc-turn', onclick: turn }, t('fcTurn')),
              filmLink(level)));
            body.push(host);
          } else body.push(...exampleContent(() => unlock(i), ex, pics), ...(lastRead(i) && isLastPart(i) ? endExtras() : []));
        } else if (c.kind === 'quiz') {
          el.classList.add('quiz-pane');
          const questions = charted(partQuizFor(lesson, c.part, mod, guesses));
          const first = !fromAgain && !passedAtOpen && !doneAtOpen.has(partIds[c.part]);
          const gatedCard = answerable(c.part);
          const box = h('div', { class: 'quiz-box' });
          const live = h('p', { class: 'sr part-live', 'aria-live': 'polite' });
          lives[i] = live;
          body.push(box, live);
          ctl[i] = renderFlashQuiz(app, {
            questions, termsOf: () => terms,
            stakeOf: () => (first ? 'earn' : 'none'), comesBack: first,
            onCard: passedAtOpen ? (r) => { if (r.xp < CARD_XP) replayMisses.push(r.q); } : null,
            onFace: ({ face, first: firstTry }) => {
              el.classList.toggle('fc-petrol', face === 'back' && !!firstTry);
              if (nextBtns[i]) nextBtns[i].hidden = gatedCard && face === 'front';
            },
            onDone: (r) => { if (gatedCard) partAnswered(i, c.part, r.firstTry, r.sure, r.cards); },
          }, box);
        } else if (c.kind === 'again') {
          el.classList.add('again-card');
          const owed = new Set(pendingAgain(lessonsNow()[lesson.id] || {})); // fixed when the card is built
          const list = seriesNow().map(({ guess, ...q }) => q); // a guess key never rides along
          const box = h('div', { class: 'quiz-box' });
          const live = h('p', { class: 'sr part-live', 'aria-live': 'polite' });
          const paid = new Set();
          body.push(box, live);
          ctl[i] = renderFlashQuiz(app, {
            questions: list, termsOf: () => terms, series: true,
            intro: list.some((q) => owed.has(q.id)) ? t('againIntro') : t('againIntroPractice'),
            stakeOf: (q) => (owed.has(q.id) ? 'topup' : 'none'),
            onCard: (r) => {
              if (!owed.has(r.q.id) || paid.has(r.q.id)) return;
              paid.add(r.q.id);
              const res = applyTopUp(app.state, { subject, lessonId: lesson.id, qid: r.q.id, ok: !!r.firstTry }, app.today(), Date.now());
              if (res.state !== app.state) { app.setState(res.state); runXp += res.xp; }
            },
            onFace: ({ face }) => { if (nextBtns[i]) nextBtns[i].hidden = gate(i) && face === 'front'; },
            onDone: () => unlock(i),
          }, box);
        } else {
          el.classList.add('reel-done');
          body.push(doneView(lastRes || { xp: 0, partXp: 0, bonusXp: 0, badges: [], medals: [], speakMedals: [], titles: [], goalReached: false }, runXp));
        }
        if (i === firstRead) {
          const wolf = guide(app.state, { mood: 'peek', size: 72, motion: 'peek-up' }); // never with flip (guide.js)
          body.unshift(sceneImg(), wolf ? h('div', { class: 'deck-peek' }, wolf) : null); // over the painting's lower edge: he takes no height
        }
        el.replaceChildren(...body.flat(Infinity).filter(Boolean), ...(row ? [row] : [])); // picturesOf gives lists
        if (strips[i]) attachStrip(i);
      }

      // A flipped card with a later question: a forward swipe or key does what Verder does (the next question);
      // the card stays. After the last one it pages.
      pager = reelPager(app, {
        axis: 'x',
        surface: root, // a swipe that starts on the header or beside the card turns the card too
        tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state) && (turnSeen(app.state) || !pager || cards[pager.index()].kind !== 'model'), done: () => app.setState(markSwipeSeen(app.state)) },
        skip: (i) => i === ai && !built.has(ai) && seriesNow().length === 0,
        beforeNext: (i) => !!(ctl[i] && ctl[i].next()),
        onLeave(i) {
          // a film never plays on under another card, a recording stops with its card
          closeFilms();
          for (const v of els[i].querySelectorAll('video')) if (typeof v.pause === 'function') v.pause();
          if (cards[i].kind === 'voice' && voiceLive) { voiceLive.cleanup(); voiceLive = null; }
          if (cards[i].kind === 'voice' || cards[i].kind === 'film') stale.add(i);
        },
        onEnter(i) {
          // Past the opener: seen, once per level.
          if (i > 0 && cards[0].kind === 'opener') {
            const seen = markLevelSeen(app.state, subject, opener.topicKey, opener.level);
            if (seen !== app.state) app.setState(seen);
          }
          if (stale.delete(i)) { els[i].replaceChildren(); built.delete(i); }
          build(i);
          refreshBar();
          measure();
          entered += 1;
          if (typeof els[i].focus === 'function') els[i].focus({ preventScroll: true });
        },
      });
      els.forEach((el) => pager.add(el));
      pager.go(start, { instant: true });
      build(start);
      barEl = makeBar();

      // The card fills the screen under the header, the place line and the part bar.
      const reelEl = pager.el;
      function measure() {
        if (!pager || typeof pager.el.getBoundingClientRect !== 'function' || !main.style || typeof main.style.setProperty !== 'function') return;
        const top = pager.el.getBoundingClientRect().top + (window.scrollY || 0);
        main.style.setProperty('--reel-offset', `${Math.round(top)}px`);
      }
      main.className = 'screen lesson reel-on room';
      window.scrollTo(0, 0);
      placeEl = h('p', { class: 'lesson-place reel-place muted small' }, placeLine());
      const headBack = roomHeader(header, title, [placeEl, barEl], measure);
      main.replaceChildren(reelEl);
      measure();
      // Begin or Verder came from the trail, which is gone: focus goes to the start card, card 0 too (going to the
      // card the pager is on enters nothing), and only now that it is in the page.
      if (typeof els[start].focus === 'function') els[start].focus({ preventScroll: true });
      const canListen = typeof window.addEventListener === 'function';
      if (canListen) window.addEventListener('resize', measure);
      reelStop = () => { pager.destroy(); headBack(); if (canListen) window.removeEventListener('resize', measure); };
    }

    // A part's questions are answered: record it, then the finish moment, or the lesson's done card after the last.
    function finishPart(firstTry, sure) {
      const before = partsDone(lessonsNow(), lesson.id, partIds);
      const prev = app.state;
      const res = applyPart(prev, { subject, lessonId: lesson.id, partId: parts[pi].id, partIds, firstTry, sure, lang: app.lang }, app.today(), Date.now());
      saveResult(prev, res.state);
      forgetVisit(parts[pi].id);
      const passed = !!(lessonsNow()[lesson.id] || {}).passed;
      const to = passed ? pi + 1 : nextPart(lessonsNow(), lesson.id, partIds);
      if (res.lessonDone || to >= parts.length || to === pi) { done(res); return; }
      finished = true; // the bar shows this part as done; no part is the current one
      show(partFinish(app, {
        index: pi, total: parts.length, doneBefore: before, doneAfter: partsDone(lessonsNow(), lesson.id, partIds),
        xp: res.xp, goalReached: res.goalReached, badges: res.badges || [], next: { title: parts[to].title },
        onNext: () => { finished = false; pi = to; stage = 'read'; item = 0; draw(); },
        onLater: exit,
      }));
      const card = main.querySelector('.part-finish');
      if (card && card.focus) card.focus({ preventScroll: true });
    }

    // With a key: one line about his own context, and the coach relates the lesson to it.
    function explainBox(lesson) {
      const out = h('div', { class: 'explain-out' });
      const open = h('button', {
        class: 'btn btn-ghost small',
        onclick: () => {
          const input = h('input', { type: 'text', class: 'text-input', maxlength: 200, placeholder: t('explainCtxPh'), 'aria-label': t('explainCtxPh') });
          input.value = String(app.state.settings.context || '').slice(0, 200);
          const go = h('button', {
            class: 'btn btn-ghost small',
            onclick: async () => {
              if (!input.value.trim()) { input.focus(); return; }
              go.disabled = true;
              out.replaceChildren(h('p', { class: 'muted small' }, t('coachThinking')));
              const res = await runExplain(app.state.settings.apiKey, { lesson, context: input.value.trim(), lang: app.lang, model: app.state.settings.model });
              if (!out.isConnected) return;
              go.disabled = false;
              out.replaceChildren(res.ok ? h('p', { class: 'said' }, res.text) : h('p', { class: 'note' }, t('loadError')));
            },
          }, t('explainGo'));
          open.replaceWith(h('div', { class: 'explain-ask' }, input, go));
        },
      }, t('explainMine'));
      return h('div', { class: 'explain' }, open, out);
    }

    // The guesses from the start, now with the answer: the gap is the lesson.
    function guessCard() {
      const fb = guessFeedback(lesson, guesses);
      if (!fb.length) return null;
      return h('section', { class: 'card guess-review' },
        h('h2', { class: 'card-title' }, t('guessTitle')),
        fb.map(({ q, guess, answer, ok, why }) => h('div', { class: `review-row${ok ? ' ok' : ' miss'}` },
          h('p', { class: 'quiz-q' }, h('span', { class: 'mark' }, ico(ok ? 'check' : 'x')), ' ', q),
          ok ? null : h('p', { class: 'small' }, t('guessYours', guess)),
          h('p', { class: 'small' }, h('b', {}, answer)),
          h('p', { class: 'muted small' }, why))));
    }

    // Where he will use it: an if-then plan, optional, no extra button. A quiet
    // "Saved" once he pauses typing.
    function planCard() {
      const status = h('span', { class: 'plan-saved small', 'aria-live': 'polite' });
      return h('section', { class: 'card plan-card' },
        h('label', { class: 'plan-label', for: 'plan-input' }, t('planLabel')),
        h('textarea', {
          id: 'plan-input', class: 'text-input plan-input', rows: 2, maxlength: 160, placeholder: t('planPh'),
          oninput: (e) => {
            planDraft = e.currentTarget.value;
            status.replaceChildren();
            clearTimeout(planTimer);
            planTimer = setTimeout(() => {
              keepDraft();
              if (status.isConnected && planDraft.trim()) status.replaceChildren(ico('check'), ' ', t('planSaved'));
            }, 700);
          },
        }, planDraft),
        h('div', { class: 'plan-foot' }, h('p', { class: 'muted small' }, t('planHint')), status));
    }

    // Explain-back on the done card: he explains first. With a key the coach
    // grades three points and asks about one gap; without one he ticks the
    // terms he used. Practice only: no XP, not a round.
    function explainBack() {
      const ta = h('textarea', { class: 'text-input eb-text', rows: 4, placeholder: t('ebPh'), 'aria-label': t('ebPh') });
      const key = app.state.settings.apiKey;
      let body;
      if (key) {
        const out = h('div', { class: 'eb-out', 'aria-live': 'polite' });
        const go = h('button', {
          class: 'btn btn-ghost small eb-check',
          onclick: async () => {
            if (!ta.value.trim()) { ta.focus(); return; }
            go.disabled = true;
            out.replaceChildren(h('p', { class: 'muted small' }, t('coachThinking')));
            const res = await runExplainBack(key, { lesson, text: ta.value.trim(), lang: app.lang, model: app.state.settings.model });
            if (!out.isConnected) return;
            go.disabled = false;
            out.replaceChildren(res.ok
              ? h('div', {}, h('p', { class: 'xp-line' }, t('ebPoints', res.points.reduce((a, b) => a + b, 0), 3)), res.question ? h('p', { class: 'said' }, res.question) : null)
              : h('p', { class: 'note' }, t('loadError')));
          },
        }, t('ebCheck'));
        body = [ta, go, out];
      } else {
        const terms = lesson.terms || [];
        const count = h('p', { class: 'muted small eb-count', 'aria-live': 'polite' }, t('ebPoints', 0, terms.length));
        const boxes = terms.map((x) => h('label', { class: 'rubric-line' },
          h('input', { type: 'checkbox', onchange: () => { count.textContent = t('ebPoints', boxes.filter((b) => b.querySelector('input').checked).length, terms.length); } }),
          h('span', {}, x.term)));
        body = [ta, h('p', { class: 'quiz-q' }, t('ebSelf')), boxes, count];
      }
      return h('details', { class: 'card explain-back' }, h('summary', {}, t('ebTitle')), body);
    }

    // In a topic module: the suggested next lesson. From the module screen the module's own next;
    // from a home the subject's next step, as the start card says (another module's title first).
    function nextStep() {
      if (!place) return null;
      const next = !meta ? null : lessonEndNext(app.state, meta, lesson.id, (params || {}).from === FROM_MODULE);
      if (!next) return null;
      const other = next.moduleId !== meta.id ? metaOf(next.moduleId) : null;
      const at = placeLabel(t, app.lang, next.lessonId);
      const label = other ? [other.title[app.lang] || other.title.en, at].filter(Boolean).join(' \u00b7 ') : at;
      return { label, go: () => app.go('lesson', nextParams(params, { subject, moduleId: next.moduleId, lessonId: next.lessonId })) };
    }

    // The end of a lesson is the view (look Task 5): the mountain, the gist, one button on.
    // The celebration's own Ken figure gives way to the wolf in the picture (one Ken, one bubble
    // at most); a medal's bubble stays. Plan, guess, explain back, situation and say-it sit behind More.
    function done(res) { main.replaceChildren(doneView(res)); window.scrollTo(0, 0); land(); } // the answers were scrolled down
    function doneView(res, run = null) {
      finished = true;
      const minimal = reelMode && run !== null; // the deck's lighter end screen: the run's XP, one medal line at most
      const c = celebration(app, minimal ? { ...res, xp: run } : res, { mark: h('p', { class: 'done-mark' }, ico('graduation-cap')), subject, say: false });
      const skip = /\b(celebrate-head|done-mark|quiet-line|sr)\b/;
      const medal = minimal && c.big && c.big.kind !== 'lesson' ? c.nodes.find((n) => n && !skip.test(n.className || '') && n !== c.goal) : null;
      const live = minimal ? c.nodes.find((n) => n && /\bsr\b/.test(n.className || '')) : null;
      const step = nextStep();
      const lu = levelUpStep(app, { meta, subject, moduleId, params, lesson, reached, show: (n) => main.replaceChildren(n) });
      const through = (fn) => (lu ? lu.wrap(fn) : fn);
      return lessonView(app, {
        lesson,
        partsDone: parts ? doneSet().size : 1,
        partsTotal: parts ? parts.length : 1,
        place: placeText,
        minimal,
        celebration: minimal ? [
          run > 0 ? h('p', { class: 'xp-line xp-rise' }, `+${run} XP`) : h('p', { class: 'muted' }, t('lessonRetake')),
          medal,
          live,
        ] : [
          res.xp ? h('p', { class: 'xp-line xp-rise' }, res.bonusXp ? t('lessonBonusLine', res.partXp, res.bonusXp) : `+${res.xp} XP`) : h('p', { class: 'muted' }, t('lessonRetake')),
          ...c.nodes.filter((n) => n && !/\b(celebrate-head|done-mark)\b/.test(n.className || '')),
        ],
        next: step,
        onNext: step && through(step.go),
        onBack: through(exit),
        more: [
          h('button', { class: 'btn btn-ghost', onclick: () => app.go('situation', nextParams(params, { subject, moduleId, lessonId: lesson.id })) }, ico('drama'), ' ', t('openSituation')),
          h('button', { class: 'btn btn-ghost', onclick: () => app.startSayIt(subject, moduleId, lesson.id) }, ico('mic'), ' ', t(sayItLabel(subject, lesson, app.content))),
          explainBack(),
          planCard(),
          minimal ? null : guessCard(),
          h('p', { class: 'muted small' }, t('lessonComesBack')),
        ],
      });
    }

    // v17 Task 19: the first time he opens a lesson at level 2 to 4 of a topic,
    // the level opener comes before the first step: card 0 of the deck (ui/opener.js). Going past it marks
    // it seen; leaving on it leaves it unseen.
    // A level he passed before the openers existed counts as seen. The texts
    // load on demand (from the cache offline); if they cannot, or take longer
    // than OPENER_WAIT, the lesson just starts and the opener waits for next time.
    // A split lesson opens at the first part not done (a passed one at the top); only the first part starts with the guess.
    if (parts) { pi = nextPart(lessonsNow(), lesson.id, partIds); stage = pi === 0 && (lesson.pre || []).length ? 'pre' : 'read'; }
    // Back from a drill (the round's end, the back button or a reload): the same part, on its drill screen.
    const at = parts && visit && visit.pending ? partIds.indexOf(visit.partId) : -1;
    if (at >= 0 && parts[at].drill) {
      pi = at;
      stage = 'read';
      item = partItems(pi).findIndex((x) => x.kind === 'drill');
      visit.guesses.forEach((g, i) => { if (g != null) guesses[i] = g; });
      app.setState(setVisit(app.state, { ...visit, pending: false }));
      if (reelMode) { openReel(reelCards(lesson, { filmMain: filmIsMain(lesson) }).findIndex((c) => c.kind === 'drill' && c.part === at)); return; }
      stepped = true;
      draw();
      return;
    }
    const topicKey = place ? `${place.moduleId}/${place.topicId}` : null;
    if (!place || !openerDue(app.state, subject, topicKey, place.level, lesson.id)) { draw(); return; }
    openerWithin(() => loadOpeners(subject), OPENER_WAIT).then((openers) => {
      if (seq !== app.navSeq) return;
      const text = openerToShow(app.state, subject, topicKey, place.level, openers, app.lang, lesson.id);
      if (text) opener = { level: place.level, topicKey, text };
      if (!text || reelMode) { draw(); return; }
      // A lesson that is no deck: a deck of the one card, and a swipe begins.
      window.scrollTo(0, 0);
      const deck = openerDeck(app, {
        subject, level: place.level, text, surface: header,
        onBegin: () => {
          reelStop();
          reelStop = null;
          app.setState(markLevelSeen(app.state, subject, topicKey, place.level));
          main.className = 'screen lesson';
          stepped = true;
          draw();
        },
      });
      const canListen = typeof window.addEventListener === 'function';
      function measure() {
        if (typeof deck.el.getBoundingClientRect !== 'function' || !main.style || typeof main.style.setProperty !== 'function') return;
        main.style.setProperty('--reel-offset', `${Math.round(deck.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
      }
      reelStop = () => { deck.stop(); if (canListen) window.removeEventListener('resize', measure); };
      main.className = 'screen lesson reel-on opener-only';
      main.replaceChildren(...(placeText ? [h('p', { class: 'lesson-place muted small' }, placeText)] : []), deck.el);
      measure();
      if (canListen) window.addEventListener('resize', measure);
      if (typeof deck.card.focus === 'function') deck.card.focus({ preventScroll: true });
    });
  }
}
