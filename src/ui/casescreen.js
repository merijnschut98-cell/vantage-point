// A hard case as a stack of cards (design 2026-12-18, rulings of 23 December). Loaded on demand (caseloader.js).
// The cards: the situation, the people, one card per step, three months later, the outcome, and the review (with,
// in a case that has `debrief.roads`, one card that turns from what happened to what would have happened).
// A choice can be changed until the card is turned: the swipe (or the small arrow, or an arrow key) confirms it, and
// the card turns to what happened. The next swipe goes on; a tap turns an answered card back and forth.
// A step card is drawn from stepView() only, so nothing on it tells how good an option is; everything about quality
// comes from reviewOf() after the last step. All text goes into the page as text nodes.
import { h } from './dom.js';
import { ico } from './icons.js';
import { reelPager, roomHeader } from './reelpager.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { backFace, twoSides, dropEarlyTaps } from './flashcard.js';
import { CASES, loadCase } from '../content/cases/index.js';
import { metaOf, moduleOf } from '../content/courses/index.js';
import {
  startRun, choose, cleanRun, readRun, currentStep, isDone, stepView, afterOf, dossierOf, reviewOf, takeawayLinks,
  BAND_LABELS, TIER_LABELS,
} from '../core/cases.js';
import { recordOf } from '../core/caserecord.js';
import { saveRun, finishCase } from '../core/caseplay.js';
import { isDone as lessonFinished } from '../core/known.js';
import { badgeName } from '../core/badges.js';
import { exitTarget } from '../core/moduleexit.js';
import { caseState } from './caseblock.js';

const list = (x) => [].concat(x || []).filter(Boolean);
const newSeed = () => Math.floor(Math.random() * 2 ** 32);
const attempts = {};

// Has he opened this lesson before? Then the review links to it.
const lessonOpened = (app, lessonId) => {
  const meta = metaOf(moduleOf(lessonId));
  const rec = meta && ((app.state.courses || {})[meta.subject] || {}).lessons?.[lessonId];
  return !!rec && !!(rec.opened || rec.read || rec.parts || lessonFinished(rec));
};

export function renderCase(app, params, root) {
  const meta = CASES.find((c) => c.id === (params || {}).caseId);
  if (!meta || !caseState(app.state, meta).open) {
    if (meta) app.setSubject(meta.subject); else app.go('home');
    return undefined;
  }
  const t = app.t;
  const lang = app.lang === 'en' ? 'en' : 'nl';
  const seq = app.navSeq;
  const leave = () => (params.from ? app.go(...exitTarget(params)) : app.setSubject(meta.subject));
  const title = h('h1', { class: 'round-title', tabindex: '-1' }, meta.title[lang]);
  const main = h('main', { class: 'screen lesson case-screen' }, h('p', { class: 'muted loading' }, '…'));
  const header = h('header', { class: 'top round-top' },
    h('button', { type: 'button', class: 'icon-btn', 'aria-label': t('close'), onclick: leave }, ico('x')),
    title, h('div', {}));
  root.append(header, main);
  let stop = null;

  const message = (text, ...more) => {
    main.className = 'screen lesson case-screen';
    main.replaceChildren(h('section', { class: 'card case-message' }, h('p', {}, text), ...more,
      h('button', { type: 'button', class: 'btn btn-quiet', onclick: leave }, t('backToCourse'))));
  };

  // The stack for one play. `again`: a new play of a case that was finished before.
  function play(c, again = false) {
    if (stop) { stop(); stop = null; }
    const rec = recordOf(app.state, meta);
    const saved = again ? null : cleanRun(rec.progress);
    const done = again ? null : cleanRun(rec.done);
    // A newer app played this: its record stays as it is.
    if ((saved && saved.v > c.v) || (!saved && done && done.v > c.v)) { message(t('caseOlderApp')); return; }
    let run = saved && saved.n === rec.plays + 1 ? readRun(c, saved) : null;
    let notice = null;
    let review = false;
    if (!run && !saved && done && readRun(c, done) && isDone(c, done)) { run = readRun(c, done); review = true; }
    if (!run) {
      if (saved && saved.v < c.v) notice = t('caseChanged');
      else if (!saved && done && done.v < c.v) notice = t('caseChangedDone');
      run = startRun(c, newSeed(), rec.plays);
    }

    const stepIds = c.steps.map((s) => s.id);
    const n = stepIds.length;
    const FIRST_STEP = 2; // after the situation and the people
    const STORY = FIRST_STEP + n;
    const OUTCOME = STORY + 1;
    const REVIEW = OUTCOME + 1;
    const kinds = ['open', 'cast', ...stepIds.map(() => 'step'), 'story', 'outcome', ...stepIds.map(() => 'review'), ...(c.debrief.roads ? ['roads'] : []), 'after', 'people', 'take'];
    const els = kinds.map((k) => h('section', { class: `card case-card case-${k}-card`, tabindex: '-1' }));
    const built = new Set();
    const pending = {}; // step card index -> { take(), hint }
    let won = { xp: 0, badges: [], goalReached: false };
    let pager = null;
    const picks = {}; // step card index -> his selection, kept while the card is turned away and back

    // The last choice confirmed: the play is counted, once.
    const finish = () => {
      const res = finishCase(app.state, c, meta, run, app.today(), Date.now());
      if (res.state !== app.state) app.setState(res.state);
      won = res;
    };
    // Answered before this visit: the card after such a step says again what happened, since he has not seen that card turn.
    const before = run.p ? run.p.split('.').length : 0;
    // Every step was stored but the end was not (the app was closed in between): count it now.
    if (!review && isDone(c, run)) { finish(); review = true; }

    const names = new Map(c.cast.map((p) => [p.id, p.name]));
    const place = h('p', { class: 'lesson-place reel-place muted small', 'aria-live': 'polite' });
    const placeText = (i) => (i < FIRST_STEP ? t('caseSituation') : i < STORY ? t('caseStepOf', i - FIRST_STEP + 1, n) : i < OUTCOME ? t('caseLater') : t('caseReview'));

    const lines = (cls, texts) => list(texts).map((x) => h('p', { class: cls }, x));
    const answers = (items) => items.map((a) => h('div', { class: 'case-answer' },
      h('p', { class: 'muted small case-asked' }, a.text), h('p', {}, a.answer)));
    const bullets = (heading, items) => [h('h3', { class: 'case-sub' }, heading), h('ul', { class: 'case-list' }, items.map((x) => h('li', {}, x)))];

    function openCard() {
      return [notice ? h('p', { class: 'note case-notice', role: 'status' }, notice) : null,
        h('h2', { class: 'case-head' }, t('caseSituation')),
        h('p', {}, c.opening.scene),
        ...bullets(t('caseKnown'), c.opening.known),
        ...bullets(t('caseUnknown'), c.opening.unknown)];
    }
    function castCard() {
      return [h('h2', { class: 'case-head' }, t('casePeople')),
        ...c.cast.map((p) => h('div', { class: 'case-person' },
          h('p', {}, h('b', {}, p.name), ' · ', p.role),
          h('p', { class: 'muted small' }, p.wants))),
        h('p', { class: 'case-how' }, t('caseHow', n))];
    }

    function dossier(index, told) {
      const facts = dossierOf(c, run).filter((d) => stepIds.indexOf(d.stepId) < index - (told ? 1 : 0)); // told: the answers of the step just before are on the card itself
      if (!facts.length) return null;
      return h('details', { class: 'case-dossier' },
        h('summary', {}, t('caseDossier', facts.length)),
        facts.map((d) => h('div', { class: 'case-answer' }, h('p', { class: 'muted small case-asked' }, d.text), h('p', { class: 'small' }, d.answer), lines('small', d.extra))));
    }

    // The back of a step card: what he chose and what followed. The same for every option: how good it was is
    // told at the end.
    function backOf(k, q) {
      const after = afterOf(c, run, stepIds[k]);
      return backFace(app, {
        result: 'chosen',
        count: t('caseStepOf', k + 1, n),
        heading: t('caseHappened'),
        question: q,
        answer: after.then
          ? [h('p', { class: 'muted small case-asked' }, t('caseYours')), ...lines('case-chose', after.chose), h('p', { class: 'case-after' }, after.then)]
          : answers(after.answers),
      });
    }

    function stepCard(i, nextBtn) {
      const id = stepIds[i - FIRST_STEP];
      const view = stepView(c, run, id);
      if (!view) return [];
      const { step } = view;
      let answered = !!view.picked;
      let sel = view.picked ? [...view.picked] : picks[i] || [];
      const ready = () => !answered && sel.length === step.pick;
      const hint = h('p', { class: 'small case-hint', 'aria-live': 'polite' });
      const live = h('p', { class: 'sr', 'aria-live': 'polite' });
      const qid = `case-q-${id}`;
      const buttons = view.options.map((o) => h('button', { type: 'button', class: 'opt case-opt', 'data-id': o.id }, h('span', {}, o.text), h('span', { class: 'case-mine small' })));
      let side = null; // the card's two sides, made below
      let turnedAt = 0; // the answer turned the card: the second tap of a double one on the arrow does not skip the back
      if (nextBtn) dropEarlyTaps(nextBtn, () => turnedAt);
      let face = answered ? 'back' : 'front';
      const paint = () => {
        for (const [k, btn] of buttons.entries()) {
          const on = sel.includes(view.options[k].id);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          btn.classList.toggle('case-on', on);
          btn.disabled = answered;
          btn.querySelector('.case-mine').replaceChildren(...(on ? [ico('check'), ' ', t(answered ? 'caseYours' : 'caseSelected')] : []));
        }
        hint.textContent = answered ? (face === 'front' ? t('caseFixed') : '') : ready() ? t('caseConfirm') : sel.length ? t('casePickMore', step.pick - sel.length) : '';
        if (nextBtn) nextBtn.setAttribute('aria-label', ready() ? t('caseConfirmNext') : t('reelNextCard'));
      };
      const lock = () => {
        pager.lock(i, !answered && !ready());
        if (nextBtn) nextBtn.hidden = !answered && !ready();
      };
      buttons.forEach((btn, k) => btn.addEventListener('click', () => {
        if (answered) return;
        const oid = view.options[k].id;
        if (step.kind !== 'ask') sel = [oid];
        else if (sel.includes(oid)) sel = sel.filter((x) => x !== oid);
        else sel = [...sel, oid].slice(-step.pick);
        picks[i] = sel;
        paint();
        lock();
      }));
      // The way on: true when it was used up here, to store the choice and turn the card (or while it still turns).
      pending[i] = {
        fresh: () => Date.now() - turnedAt < 500, // a second swipe or key on top of the one that turned it
        hint, // in the row at the bottom of the card, which stays in sight while the options scroll
        take() {
          if (side.busy()) return true;
          if (!ready()) return false;
          const next = choose(c, run, id, step.kind === 'ask' ? sel : sel[0]);
          if (next === run) return false;
          run = next;
          answered = true;
          app.setState(saveRun(app.state, meta, run));
          if (isDone(c, run)) finish();
          side.answer();
          paint();
          lock();
          return true;
        },
      };
      const told = view.index <= before;
      const after = told ? view.after : null;
      const host = h('div', { class: 'fc' });
      side = twoSides(t, {
        host,
        near: els[i],
        answered,
        front: h('div', { class: 'fc-face fc-front' },
          after ? h('div', { class: 'case-after' }, h('p', { class: 'muted small case-asked' }, t('caseHappened')), after.then ? h('p', {}, after.then) : answers(after.answers)) : null,
          ...lines('case-if', view.ifLines),
          h('p', {}, step.scene),
          ...step.said.map((q) => h('p', { class: 'case-said' }, h('b', {}, names.get(q.who) || ''), ': \u201c', q.line, '\u201d')),
          dossier(view.index, told),
          h('h2', { class: 'quiz-q', id: qid }, step.q),
          h('div', { class: 'quiz-opts', role: 'group', 'aria-labelledby': qid }, buttons)),
        back: () => backOf(view.index, step.q),
        onShown: ({ side: up, focused }) => {
          face = up;
          turnedAt = turnedAt || Date.now();
          paint();
          if (!focused) live.textContent = up === 'back' ? t('caseHappened') : step.q;
        },
      });
      paint();
      lock();
      return [host, live];
    }

    function storyCard() {
      const { ending } = reviewOf(c, run);
      return [h('h2', { class: 'case-head' }, t('caseLater')),
        // in the visit that played the last step it stood on the back of that card just now
        before < n ? null : ending.lastThen ? h('p', { class: 'case-after' }, ending.lastThen) : answers(ending.lastAnswers),
        ...lines('', ending.texts)];
    }

    const mark = (tier) => h('span', { class: `case-mark case-mark-${tier}` }, tier === 'harm' ? ico('triangle-alert') : null, TIER_LABELS[tier][lang]);

    function outcomeCard() {
      const { result, steps } = reviewOf(c, run);
      return [h('p', { class: 'muted small' }, t('caseOutcome')),
        h('h2', { class: 'case-band' }, BAND_LABELS[result.band][lang]),
        result.harmed ? h('p', { class: 'case-harm', role: 'note' }, ico('triangle-alert'), ' ', t('caseHarmed', result.harms)) : null,
        h('ol', { class: 'case-marks' }, steps.map((s, k) => h('li', {}, h('span', {}, t('caseStep', k + 1)), ' ', mark(s.mark)))),
        won.xp ? h('p', { class: 'xp-line' }, `+${won.xp} XP`) : null,
        ...won.badges.map((id) => h('p', { class: 'quiet-line small' }, t('badgeUnlocked', badgeName(t, id)))),
        won.goalReached ? h('p', { class: 'quiet-line small' }, t('goalReached')) : null,
        h('p', { class: 'muted small' }, t('caseSwipeWhy')),
        // opened on this card: closed right after the last choice he never saw the end of the story
        before < n ? null : h('p', { class: 'muted small case-story-back' }, t('caseStoryBack'))];
    }

    const option = (o) => h('div', { class: `case-choice case-choice-${o.tier}${o.picked ? ' case-picked' : ''}` },
      h('p', { class: 'case-choice-head small' }, mark(o.tier), o.picked ? h('span', { class: 'case-mine' }, t('caseYours')) : null),
      h('p', {}, o.text),
      h('p', { class: 'muted small' }, o.why));

    // One step looked back at: what he chose and what was strong, and the rest behind one line.
    function reviewCard(k) {
      const s = reviewOf(c, run).steps[k];
      const main_ = [...s.options.filter((o) => o.picked), ...s.options.filter((o) => !o.picked && o.tier === 'best')];
      const rest = s.options.filter((o) => !main_.includes(o));
      return [h('p', { class: 'muted small' }, t('caseStepOf', k + 1, n)),
        h('h2', { class: 'quiz-q' }, s.q),
        ...main_.map(option),
        ...lines('case-debrief', s.debrief),
        s.hiddenEndings.length ? h('div', { class: 'case-also' }, h('h3', { class: 'case-sub' }, t('caseAlso')), lines('small', s.hiddenEndings)) : null,
        rest.length ? h('details', { class: 'case-rest' }, h('summary', {}, t('caseOthers', rest.length)), rest.map(option)) : null];
    }

    // What followed, and on the other side what would have, moment by moment. A tap turns it either way.
    function roadsCard() {
      const { roads } = reviewOf(c, run);
      const face = (road, cls, note) => h('div', { class: `fc-face ${cls}` },
        h('h2', { class: 'case-head fc-title', tabindex: '-1' }, road.title),
        note ? h('p', { class: 'muted small' }, note) : null, // front: what the other side holds; back: that it is a guess
        roads.when.map((when, k) => h('div', {}, h('h3', { class: 'case-sub' }, when), h('p', {}, road.then[k]))),
        h('p', { class: 'case-road-cost' }, road.cost));
      const host = h('div', { class: 'fc' });
      twoSides(t, { host, near: els[kinds.indexOf('roads')], turnable: true, front: face(roads.went, 'fc-front', t('caseOtherRoad', roads.other.title)), back: () => face(roads.other, 'fc-back', roads.note) });
      return [host];
    }
    function afterCard() {
      const r = reviewOf(c, run);
      return [h('h2', { class: 'case-head' }, t('caseUnknowable')), ...lines('', r.unknowable),
        list(r.split).length ? h('h3', { class: 'case-sub' }, t('caseSplit')) : null, ...lines('', r.split)];
    }
    function peopleCard() {
      return [h('h2', { class: 'case-head' }, t('casePeople')),
        ...reviewOf(c, run).people.map((p) => h('div', { class: 'case-person' }, h('p', {}, h('b', {}, p.name)), lines('small', p.text)))];
    }

    function lessonLink(link) {
      const module = metaOf(link.module);
      const moduleTitle = module.title[lang] || module.title.en;
      if (!link.open) return h('p', { class: 'muted small case-later' }, t('caseComesLater', moduleTitle));
      const btn = h('button', { type: 'button', class: 'btn btn-quiet case-lesson', onclick: () => app.go('lesson', { subject: module.subject, moduleId: module.id, lessonId: link.lesson }) }, ico('book-open'), ' ', h('span', {}, moduleTitle));
      app.openModule(module.subject, module.id).then((mod) => {
        const lesson = mod.lessons.find((l) => l.id === link.lesson);
        if (lesson) btn.querySelector('span').textContent = lesson.title;
      }).catch(() => {});
      return btn;
    }
    function takeCard() {
      return [h('h2', { class: 'case-head' }, t('caseTake')),
        // two lessons still to come in the same module are one line
        ...takeawayLinks(c, (id) => lessonOpened(app, id)).map((x) => h('div', { class: 'case-takeaway' }, h('p', {}, x.text),
          x.links.filter((l, k) => l.open || x.links.findIndex((m) => !m.open && m.module === l.module) === k).map(lessonLink))),
        h('div', { class: 'case-takeaway' }, h('h3', { class: 'case-sub' }, t('caseWork')), lines('', c.debrief.work)),
        h('div', { class: 'case-end' },
          h('button', { type: 'button', class: 'btn btn-quiet case-again', onclick: () => play(c, true) }, ico('repeat'), ' ', t('caseAgain')),
          h('button', { type: 'button', class: 'btn btn-quiet', onclick: leave }, t('backToCourse')),
          h('p', { class: 'muted small' }, t('caseAgainHint')))];
    }

    const bodyOf = (i, nextBtn) => (i === 0 ? openCard() : i === 1 ? castCard() : i < STORY ? stepCard(i, nextBtn)
      : i === STORY ? storyCard() : i === OUTCOME ? outcomeCard() : i < REVIEW + n ? reviewCard(i - REVIEW)
        : kinds[i] === 'roads' ? roadsCard() : kinds[i] === 'after' ? afterCard() : kinds[i] === 'people' ? peopleCard() : takeCard());

    // A card is built when it is first turned to; a step card again each time, so its dossier and marks are current.
    function build(i) {
      if (built.has(i) && kinds[i] !== 'step') return;
      built.add(i);
      const prevBtn = i > 0 ? h('button', { type: 'button', class: 'btn btn-quiet reel-prev', 'aria-label': t('reelPrevCard'), onclick: () => pager.prev() }, ico('chevron-left')) : null;
      const nextBtn = i < kinds.length - 1 ? h('button', { type: 'button', class: 'btn btn-quiet reel-next', 'aria-label': t('reelNextCard'), onclick: () => { if (!pending[i]?.take()) pager.next(); } }, ico('chevron-right')) : null;
      const body = bodyOf(i, nextBtn);
      els[i].replaceChildren(...body.flat(Infinity).filter(Boolean), h('div', { class: 'reel-row' }, prevBtn, kinds[i] === 'step' ? pending[i]?.hint : null, nextBtn));
    }

    pager = reelPager(app, {
      axis: 'x',
      surface: root,
      tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state) && kinds[pager.index()] !== 'step', // a step has its own line there
        done: () => app.setState(markSwipeSeen(app.state)) },
      beforeNext: (i) => !!(pending[i]?.fresh() || pending[i]?.take()),
      onEnter(i) {
        build(i);
        place.textContent = placeText(i);
        measure();
        els[i].scrollTop = 0;
        if (typeof els[i].focus === 'function') els[i].focus({ preventScroll: true });
      },
    });
    els.forEach((el) => pager.add(el));
    // No jumping past an open step: every step not answered yet is locked until its card is built.
    const at = review ? OUTCOME : saved && run.p ? FIRST_STEP + stepIds.indexOf(currentStep(c, run).id) : 0;
    stepIds.forEach((id, k) => { if (!review && k >= (run.p ? run.p.split('.').length : 0)) pager.lock(FIRST_STEP + k); });

    function measure() {
      if (!pager || typeof pager.el.getBoundingClientRect !== 'function' || !main.style || typeof main.style.setProperty !== 'function') return;
      const top = pager.el.getBoundingClientRect().top + (window.scrollY || 0);
      main.style.setProperty('--reel-offset', `${Math.round(top)}px`);
    }
    main.className = 'screen lesson case-screen reel-on room';
    window.scrollTo(0, 0);
    const headBack = roomHeader(header, title, [place], measure);
    main.replaceChildren(pager.el);
    pager.go(at, { instant: true });
    build(at);
    if (kinds[at] !== 'step') pager.lock(at, false); // the first card asks for the one-time swipe hint
    place.textContent = placeText(at);
    measure();
    if (typeof els[at].focus === 'function') els[at].focus({ preventScroll: true });
    const canListen = typeof window.addEventListener === 'function';
    if (canListen) window.addEventListener('resize', measure);
    stop = () => { pager.destroy(); headBack(); if (canListen) window.removeEventListener('resize', measure); };
  }

  loadCase(meta.id, lang, attempts[`${lang}|${meta.id}`] || 0).then((c) => {
    if (seq === app.navSeq) play(c);
  }).catch(() => {
    attempts[`${lang}|${meta.id}`] = (attempts[`${lang}|${meta.id}`] || 0) + 1;
    if (seq === app.navSeq) message(t('loadError'), h('button', { type: 'button', class: 'btn btn-primary', onclick: () => app.go('case', params) }, t('retry')));
  });
  return () => { if (stop) stop(); };
}
