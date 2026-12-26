// The card run: questions as one stack of cards. An intro card (optional), the question card (renderFlashQuiz: the
// card turns after the answer) and the result card. A swipe or the small arrow goes on; an open question stays put.
// The level check and the review use it; the tests and "Heb je het gebruikt?" follow (design
// docs/superpowers/specs/2026-12-24-everything-in-cards-design.md). It keeps nothing and scores nothing: the caller does.
//
//   const run = cardRun(app, { root, main, name, intro, result });
//     root     the screen's root: a swipe may start anywhere on it.   main  the <main>; the stack replaces what is in it
//     name     what a screen reader calls the question card
//     intro    { name, nodes, hint } or null: without it the first question is the first card. hint: () => what a swipe on
//              says while the way on is closed; '' or no hint: still loading, the swipe waits
//     result   (el) => heading: fills the result card once, when he gets there; the heading takes the focus
//   run.open({ questions, ...options of renderFlashQuiz, onStart })   the questions are there: the way on opens. onDone is
//            called with the last answer, before the result is on screen, so whatever it stores is safe when he leaves then
//            lookBack: a swipe back goes through the cards he turned in this run before it leaves the questions
//            silent: a test (see flashquiz.js). handIn is the card behind the last question: what he gave can be changed until
//            run.handIn() is called there; then onDone({ firstTry, given }), the result, and the cards of after(given) behind it
//     handIn   { name, nodes: () => [...], hint }: the hand-in card, only with silent. hint: what a swipe on says there
//              run.to(i), only from that card: back to question i, and after it to the hand-in card again
//     kept, onKeep  (in open, a test) onKeep(values) hears the answers whenever every question has one; kept: such values
//              from an earlier run. It then opens on the hand-in card
//     after    (in open) (given) => [{ name, fill(el) }]: the cards behind the result; nothing before the result comes back
//   run.end()        with an intro, instead of open(): there is nothing to ask, the result is the card after the intro
//   run.skip()       past the open question without an answer (a quiet button of the caller, see `quiet` in flashquiz.js)
//   run.close(exit)  what the cross does: a result that waits behind the last card is shown first, else exit()
//   run.stop()       the screen's cleanup.    run.cards  { intro, quiz, result }: the card elements
import { h } from './dom.js';
import { ico } from './icons.js';
import { renderFlashQuiz } from './flashquiz.js';
import { reelPager } from './reelpager.js';
import { swipeSeen, markSwipeSeen } from './guide.js';

const DOUBLE_MS = 500;

export function cardRun(app, { root, main, name, intro = null, handIn = null, result }) {
  const t = app.t;
  const card = (cls, label) => h('section', { class: `card${cls}`, tabindex: '-1', 'aria-label': label });
  const cards = {
    intro: intro ? card('', intro.name) : null,
    quiz: card(' quiz-pane', name), // the focus lands on the card: without a name a screen reader has nothing to say
    handIn: handIn ? card(' run-done hand-in', handIn.name) : null,
    result: card(' run-done', null),
  };
  const els = [cards.intro, cards.quiz, cards.handIn, cards.result].filter(Boolean);
  const QUIZ = els.indexOf(cards.quiz);
  const HAND = els.indexOf(cards.handIn); // -1: none
  const RESULT = els.indexOf(cards.result);
  const arrow = (dir, onclick, hidden = false) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), hidden, onclick }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
  const row = (...btns) => h('div', { class: 'reel-row' }, ...btns);
  const toQuiz = arrow('next', () => pager.next(), true);
  let opts = null; // what open() was given
  let quiz = null;
  let waiting = false; // the result waits behind the last card
  let passed = false; // the last question was skipped: there is no turned card to go back to
  let skippedLast = false; // the same, but an earlier one was turned: back from the result shows that one
  let sent = false; // handed in: the questions are behind him for good
  let changed = 0; // when a card of a test last made way for another
  let heading = null;
  const introHint = () => (intro && intro.hint ? intro.hint() : '');

  // A test: every question has its answer and he is not at the hand-in card: the cross and back go there first.
  const toHandIn = () => !!handIn && !sent && !!quiz && quiz.complete() && pager.index() !== HAND;
  const markStep = () => { if (toHandIn()) main.setAttribute('data-step', '1'); else main.removeAttribute('data-step'); };

  const fillHand = () => { if (!cards.handIn.children.length) cards.handIn.replaceChildren(...handIn.nodes(), row(arrow('prev', () => pager.prev()))); };
  // A double tap on an answer: the second tap would answer the next question, or hand in, without him seeing it.
  const onDouble = (e) => { if (e.detail > 1 && Date.now() - changed < DOUBLE_MS) { e.stopPropagation(); e.preventDefault(); } };

  function build() {
    if (quiz || !opts) return;
    const { onStart, onDone, onFace, onSkip, after, onKeep, ...rest } = opts;
    const lookBack = !!opts.lookBack || !!handIn;
    if (onStart) onStart();
    const box = h('div', { class: 'quiz-box' });
    const next = arrow('next', () => { if (!quiz.next()) pager.next(); }, true);
    const prev = cards.intro || lookBack ? arrow('prev', () => { if (!lookBack || !quiz.prev()) pager.prev(); }, !cards.intro) : null;
    cards.quiz.replaceChildren(box, row(prev, next));
    quiz = renderFlashQuiz(app, {
      ...rest,
      onDone: (r) => {
        if (onDone) onDone(r);
        waiting = true;
        pager.lock(QUIZ, false);
        main.setAttribute('data-step', '1'); // back shows the result first
      },
      onFace: (f) => {
        cards.quiz.classList.toggle('fc-petrol', f.face === 'back' && !!f.first);
        next.hidden = f.face === 'front';
        if (lookBack && !cards.intro) prev.hidden = quiz.before() < 1;
        if (handIn) {
          changed = Date.now();
          next.hidden = !f.given;
          pager.lock(QUIZ, !f.ready);
          // the card under the last question; under the others it would tell him he is done
          if (!f.last) cards.handIn.replaceChildren();
          else fillHand();
          markStep();
          if (onKeep && quiz.complete()) onKeep(quiz.values());
        }
        if (onFace) onFace(f);
      },
      onSkip: (s) => {
        if (onSkip) onSkip(s);
        if (!s.last) return;
        skippedLast = !!lookBack && quiz.before() > 0;
        passed = !skippedLast;
        pager.go(RESULT);
      },
      ...(handIn ? { silent: true, onEnd: () => pager.go(HAND) } : {}),
    }, box);
  }

  function finish() {
    if (heading) return;
    waiting = false;
    main.removeAttribute('data-step');
    heading = result(cards.result);
    if (sent) { if (els.length > RESULT + 1) cards.result.append(row(arrow('next', () => pager.next()))); } else if (!passed || cards.intro) cards.result.append(row(arrow('prev', () => pager.prev())));
  }

  const pager = reelPager(app, {
    axis: 'x',
    surface: root,
    tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
    skip: (i) => (i === QUIZ && passed) || (sent && i < RESULT),
    lockText: (i) => (i === HAND ? handIn.hint : i < QUIZ ? introHint() : ''),
    // still loading: a swipe waits; on a turned card it brings the next question, as in a lesson
    beforeNext: (i) => (i < QUIZ ? !opts && !introHint() : i === QUIZ && !!quiz && quiz.next()),
    beforePrev: (i) => i === QUIZ && !!quiz && (!!opts.lookBack || !!handIn) && quiz.prev(),
    onEnter(i) {
      if (i === QUIZ) build();
      if (i === QUIZ && skippedLast) { skippedLast = false; quiz.prev(); }
      if (i === RESULT) finish();
      if (i === HAND) fillHand(); // the cross comes here from any question
      if (handIn) { changed = Date.now(); markStep(); }
      els[i].scrollTop = 0;
      const to = (i === RESULT && heading) || els[i];
      if (typeof to.focus === 'function') to.focus({ preventScroll: true });
    },
  });
  if (cards.intro) cards.intro.append(...intro.nodes.filter(Boolean), row(toQuiz));
  els.forEach((el) => pager.add(el));
  for (let i = 0; i < RESULT; i++) pager.lock(i);

  function measure() {
    if (typeof pager.el.getBoundingClientRect !== 'function' || !main.style || typeof main.style.setProperty !== 'function') return;
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
  }
  const canListen = typeof window !== 'undefined' && typeof window.addEventListener === 'function';
  let stopped = false;
  main.classList.add('reel-on', 'card-run');
  main.replaceChildren(pager.el);
  measure();
  if (handIn) main.addEventListener('click', onDouble, true);
  if (canListen) window.addEventListener('resize', measure);
  if (typeof els[0].focus === 'function') els[0].focus({ preventScroll: true });

  return {
    cards,
    open(given) {
      if (opts) return;
      opts = given;
      if (!cards.intro) { build(); return; }
      toQuiz.hidden = false;
      pager.lock(0, false);
      if (!handIn || !opts.kept) return;
      build();
      quiz.report();
      pager.go(HAND);
    },
    to(i) { if (!sent && pager.index() === HAND && quiz.to(i)) pager.go(QUIZ); },
    end() {
      if (opts || !cards.intro) return;
      opts = {};
      passed = true; // the question card is stepped over, both ways
      toQuiz.hidden = false;
      pager.lock(0, false);
    },
    skip: () => !!quiz && quiz.skip(),
    handIn() {
      if (sent || !handIn || !quiz || !quiz.complete()) return;
      sent = true;
      const r = quiz.given();
      if (opts.onDone) opts.onDone(r);
      const more = opts.after ? opts.after(r.given) : [];
      more.forEach(({ name: label, fill }, k) => {
        const el = card('', label);
        fill(el);
        el.append(row(arrow('prev', () => pager.prev()), k < more.length - 1 ? arrow('next', () => pager.next()) : null));
        els.push(el);
        pager.add(el);
      });
      pager.lock(HAND, false);
      pager.go(RESULT);
    },
    close(exit) { if (waiting) pager.go(RESULT); else if (toHandIn()) pager.go(HAND); else exit(); },
    stop() {
      if (stopped) return;
      stopped = true;
      pager.destroy();
      main.classList.remove('reel-on', 'card-run');
      if (handIn) main.removeEventListener('click', onDouble, true);
      if (canListen) window.removeEventListener('resize', measure);
    },
  };
}
