// An answer card: a question of a test he handed in, on a card of its own. The front holds the question and what he
// answered; a tap turns it to the right answer and the why. A part for ui/cardrun.js (`after`).
//   answerCard(app, { q, value, ok, skipped, count, quiet, sober }, el)   fills el, the card
//     skipped   he flagged it ("Klopt niet"): it was not scored, so there is no answer to turn to
//     sober     from a sober lesson (core/micro.js isSober): no Ken on the answer
//     quiet     (face) => a quiet button or text of the caller on that side, or null
import { h } from './dom.js';
import { flipTo, backFace } from './flashcard.js';
import { answerNode, kindDetail } from './quiz.js';
import { questionChart, chartAgain } from './chart.js';
import { valueText } from '../core/questionkinds.js';

export function answerCard(app, { q, value, ok, skipped = false, count = '', quiet = () => null, sober = false }, el) {
  const t = app.t;
  const yours = () => h('p', { class: 'fc-yours small' }, t('quizYours', valueText(q, value)));
  const host = h('div', { class: 'fc' });
  let turned = false;
  const turn = () => {
    if (turned) return;
    turned = true;
    const back = backFace(app, {
      result: ok ? 'first' : 'wrong', count,
      heading: t(ok ? 'fcRight' : 'fcWrong'),
      question: q.q,
      answer: [ok ? null : yours(), kindDetail(t, q, value, ok), ok ? null : h('p', { class: 'fc-label' }, t('fcAnswer')), answerNode(q), chartAgain(t, q, app.lang)],
      why: q.why || '',
      ken: !sober,
    });
    const own = quiet('back');
    if (own) back.append(h('div', { class: 'quiet-row' }, own));
    flipTo(host, back, { confirm: false, onShown: () => { el.classList.remove('can-turn'); el.classList.toggle('fc-petrol', ok); } });
  };
  host.append(h('div', { class: 'fc-face fc-front' },
    h('p', { class: 'fc-count' }, count),
    h('p', { class: 'quiz-q' }, q.q),
    questionChart(t, q, app.lang),
    skipped ? h('p', { class: 'muted small' }, t('testFlagged')) : yours(),
    skipped ? null : h('div', { class: 'quiet-row' }, h('button', { type: 'button', class: 'btn btn-quiet small answer-turn', onclick: turn }, t('fcTurn')), quiet('front'))));
  el.append(host);
  if (skipped) return;
  el.classList.add('can-turn');
  // A tap anywhere on the card, but not on something that has its own (a button, a chart that opens), nor to select text.
  el.addEventListener('click', (e) => {
    for (let n = e.target; n && n !== el; n = n.parentNode) if (['BUTTON', 'A', 'SUMMARY'].includes(n.tagName)) return;
    const sel = typeof window.getSelection === 'function' ? window.getSelection() : null;
    if (sel && !sel.isCollapsed) return;
    turn();
  });
}
