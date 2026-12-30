// What the question cards (flashquiz.js, answercard.js) say about a question: the label of its kind, the lines of a hint,
// the right answer, his guess beside his answer, and what was wrong per kind.
import { h } from './dom.js';
import { ico } from './icons.js';
import { guessCompare } from '../core/course.js';
import { kindOf, grade, answerText } from '../core/questionkinds.js';

const correct = (q) => answerText(q);
export const KIND_LABEL = { best: 'kindBest', all: 'kindAll', gap: 'kindGap', order: 'kindOrder', match: 'kindMatch' };

// The right answer; an order or a set of pairs reads better as a list.
export function answerNode(q) {
  const kind = kindOf(q);
  if (kind === 'order') return h('ol', { class: 'review-list small' }, q.items.map((x) => h('li', {}, h('b', {}, x))));
  if (kind === 'match') return h('ul', { class: 'review-list small' }, q.pairs.map(([l, r]) => h('li', {}, h('b', {}, `${l} → ${r}`))));
  return h('p', { class: 'small' }, h('b', {}, correct(q)));
}

// The hint's lines; a struck option is also struck in the list itself.
export const hintLines = (t, hint) => {
  if (!hint) return [];
  const term = hint.term ? h('p', { class: 'hint-term' }, h('b', {}, hint.term.term), `: ${hint.term.def}`) : null;
  if (hint.kind === 'own') return [h('p', {}, hint.text)];
  if (hint.kind === 'choice') return [h('p', {}, t('hintStrike', hint.strike)), term];
  if (hint.kind === 'count') return [h('p', {}, t('hintCount', hint.count))];
  if (hint.kind === 'letter') return [h('p', {}, t('hintLetter', hint.letter))];
  if (hint.kind === 'first') return [h('p', {}, t('hintFirst', hint.item))];
  if (hint.kind === 'pair') return [h('p', {}, t('hintPair', hint.left, hint.right))];
  return [hint.step ? h('p', { class: 'hint-step' }, t('hintStep', hint.step)) : null, hint.unit ? h('p', {}, t('hintUnit', hint.unit)) : null, term];
};


// Guess at the start → answer now → the right answer, each marked, so he
// sees what the lesson changed.
export function guessSteps(t, q, value) {
  const c = guessCompare(q, value);
  const step = (label, text, ok) => h('li', { class: `guess-step ${ok ? 'ok' : 'miss'}` },
    h('span', { class: 'muted' }, label), ' ', ico(ok ? 'check' : 'x'), ' ', text);
  return h('ol', { class: 'guess-steps small', 'aria-label': t('quizGuessCompare') },
    step(t('quizGuessStart'), c.guess, c.guessOk),
    step(t('quizGuessNow'), c.now, c.nowOk),
    h('li', { class: 'guess-step answer' }, h('span', { class: 'muted' }, t('quizGuessRight')), ' ', h('b', {}, c.answer)));
}

// What an answer card adds per kind: the runner-up, how many ticks were right,
// the typo, the wrong places and the wrong pairs.
export function kindDetail(t, q, value, ok) {
  const g = grade(q, value);
  const note = (text) => h('p', { class: 'small review-detail' }, text);
  if (g.kind === 'best') return note(t('reviewAlso', q.close));
  if (g.kind === 'all' && !g.exact) return note(t('reviewAllScore', g.right, g.total, g.wrong));
  if (g.kind === 'gap' && g.typo) return note(t('reviewTypo', g.spelled));
  if (g.kind === 'order' && !ok) return note(t('reviewOrderWrong', g.wrongAt.length));
  if (g.kind === 'match' && !ok) return note(t('reviewMatchWrong', g.wrongLeft.join(', ')));
  return null;
}
