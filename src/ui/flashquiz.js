// The flash quiz: the questions of one card as flashcards. A wrong tap buzzes and locks that option,
// a right tap flips the card to the why. Choice kinds (mc, best) here; the other kinds come in Task 11.
// No innerHTML: every content string goes in as a text node. Runs on the fake DOM (one selector per call).
import { h } from './dom.js';
import { startCard, tryCard, cardXp, cardFirstTry, againOrder } from '../core/cards.js';
import { questionHint } from '../core/hint.js';
import { kindOf } from '../core/questionkinds.js';
import { flipTo, buzz, markWrongOption, backFace } from './flashcard.js';
import { answerNode, hintLines, KIND_LABEL } from './quiz.js';

export function renderFlashQuiz(app, {
  questions, termsOf = () => [], stakeOf = () => 'earn', comesBack = false, series = false, intro = '',
  onCard = null, onFace = null, onDone,
}, box) {
  const t = app.t;
  const total = questions.length;
  const firstTry = {};
  const sure = {};
  const results = [];
  let index = 0;
  let card = null;
  let hinted = false;
  let showing = 'none'; // 'front' | 'back' | 'none'
  let flipping = false;
  let doneFired = false;
  let live = null;
  let host = null;

  const say = (s) => { if (live) live.textContent = s; };
  const fire = (fn, arg) => { if (typeof fn === 'function') fn(arg); };
  // A flip timer can fire after the quiz was torn down: act only while our host is still in the box.
  const attached = () => !!host && !!live && [...box.children].includes(host);

  const countText = () => {
    if (series) return t('againHead', index + 1, total);
    return total >= 2 ? t('fcCount', index + 1, total) : '';
  };

  function backFor(q, c) {
    const stake = stakeOf(q);
    const first = cardFirstTry(c);
    const xp = cardXp(c);
    let chip = '';
    let note = '';
    if (stake === 'earn') {
      chip = t('xpChip', xp);
      if (!first && comesBack) note = t('fcComesBack');
    } else if (stake === 'topup') {
      if (first) chip = t('againMore');
      else note = t('againNone');
    }
    return backFace(app, {
      result: first ? 'first' : 'retry',
      count: countText(),
      chip,
      heading: first ? t('fcRight') : t('fcRightTry', c.tries),
      question: q.q,
      answer: answerNode(q),
      why: q.why || '',
      note,
    });
  }

  function front() {
    const q = questions[index];
    card = startCard(q);
    hinted = false;
    flipping = false;
    showing = 'front';
    const kind = kindOf(q);
    const list = series ? againOrder(q.options, q.options, q.id) : q.options;
    const btns = new Map();
    const panel = h('div', { class: 'quiz-hint', 'aria-live': 'polite' });
    const opts = h('div', { class: 'quiz-opts' }, list.map((o) => {
      const b = h('button', { type: 'button', class: 'opt' }, o);
      btns.set(o, b);
      b.addEventListener('click', () => {
        if (flipping || card.done || showing !== 'front') return;
        if (b.getAttribute('aria-disabled') === 'true' || b.classList.contains('struck')) return;
        const r = tryCard(card, q, o);
        card = r.card;
        if (!(r.grade && r.ok)) {
          markWrongOption(t, b);
          buzz(host);
          say(t('fcWrongLive'));
          return;
        }
        flipping = true;
        b.classList.add('fc-right');
        const xp = cardXp(card);
        const first = cardFirstTry(card);
        firstTry[q.id] = first;
        sure[q.id] = !hinted;
        results.push({ id: q.id, xp });
        const last = index === total - 1;
        fire(onCard, { q, card, xp, firstTry: first });
        if (last && !doneFired) {
          doneFired = true;
          fire(onDone, { firstTry: { ...firstTry }, sure: { ...sure }, cards: results.slice() });
        }
        const myIndex = index;
        const back = backFor(q, card);
        flipTo(host, back, {
          onShown: ({ focused }) => {
            if (!attached() || myIndex !== index) return;
            showing = 'back';
            flipping = false;
            const title = back.querySelector('.fc-title');
            const chip = back.querySelector('.fc-xp');
            if (focused) say('');
            else say([title ? title.textContent : '', chip ? chip.textContent : ''].filter(Boolean).join('. '));
            fire(onFace, { face: 'back', first, index: myIndex, last });
          },
        });
      });
      return b;
    }));
    const hint = questionHint(q, termsOf(q) || []);
    const hintBtn = hint ? h('button', { type: 'button', class: 'btn btn-quiet small quiz-hint-btn' }, t('hintBtn')) : null;
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        if (hinted || flipping || card.done) return;
        hinted = true;
        panel.replaceChildren(h('p', { class: 'hint-title' }, t('hintTitle')), ...hintLines(t, hint).filter(Boolean));
        panel.classList.add('on');
        if (hint.kind === 'choice') {
          const s = btns.get(hint.strike);
          if (s) { s.classList.add('struck'); s.disabled = true; s.setAttribute('aria-disabled', 'true'); }
        }
        hintBtn.remove();
      });
    }
    const count = countText();
    return h('div', { class: 'fc-face fc-front quiz-card' },
      count ? h('p', { class: 'fc-count' }, count) : null,
      series && index === 0 && intro ? h('p', { class: 'fc-intro muted small' }, intro) : null,
      h('p', { class: 'quiz-q' }, q.q),
      KIND_LABEL[kind] ? h('p', { class: 'quiz-kind muted small' }, t(KIND_LABEL[kind])) : null,
      panel,
      opts,
      hintBtn ? h('div', { class: 'quiet-row' }, hintBtn) : null);
  }

  function draw() {
    const face = front();
    host.replaceChildren(face);
    host.classList.remove('card-rise');
    void host.offsetWidth;
    host.classList.add('card-rise');
  }

  if (!total) {
    fire(onDone, { firstTry: {}, sure: {}, cards: [] });
    return { next: () => false };
  }
  for (const q of questions) {
    const kind = kindOf(q);
    if (kind !== 'mc' && kind !== 'best') throw new Error('kind not built yet');
  }

  host = h('div', { class: 'fc' });
  live = h('p', { class: 'sr fc-live', 'aria-live': 'polite' });
  box.replaceChildren(host, live);
  host.replaceChildren(front());

  return {
    next() {
      if (flipping) return true;
      if (showing !== 'back' || index >= total - 1) return false;
      index += 1;
      draw();
      say('');
      fire(onFace, { face: 'front' });
      return true;
    },
  };
}
