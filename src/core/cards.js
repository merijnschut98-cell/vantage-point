// The flashcard machine: pure, no DOM. A card is one question's state.
import { grade, kindOf, shuffled } from './questionkinds.js';
import { CARD_XP, CARD_HALF } from './micro.js';

const REVEAL_KINDS = ['all', 'order', 'match', 'gap', 'num'];

export const startCard = (q) => ({ id: q.id, tries: 0, done: false, revealed: false });

// One answer counts (a level check, a test): the card is done with the first real answer, right or wrong.
export function answerOnce(card, q, value) {
  const r = tryCard(card, q, value);
  return r.grade && !r.ok ? { ...r, card: { ...r.card, done: true, wrong: true } } : r;
}

export function tryCard(card, q, value) {
  if (card.done) return { card, ok: false, grade: null };
  const g = grade(q, value);
  const next = { ...card, tries: card.tries + 1, done: !!g.ok };
  return { card: next, ok: !!g.ok, grade: g };
}

export const revealCard = (card) => (card.done ? card : { ...card, done: true, revealed: true });

export function cardXp(card) {
  if (!card.done || card.revealed || card.wrong) return 0;
  return card.tries === 1 ? CARD_XP : CARD_HALF;
}

export const cardFirstTry = (card) => card.done && !card.revealed && !card.wrong && card.tries === 1;

export const canReveal = (card, q) => !card.done && REVEAL_KINDS.includes(kindOf(q)) && card.tries >= 2;

export function againOrder(items, lessonOrder, id) {
  if (items.length < 2) return items;
  const same = (a) => a.length === lessonOrder.length && a.every((v, i) => v === lessonOrder[i]);
  let out;
  for (let k = 1; k <= 3; k++) {
    out = shuffled(items, `again${k}|${id}`);
    if (!same(out)) return out;
  }
  return [...lessonOrder.slice(1), lessonOrder[0]];
}
