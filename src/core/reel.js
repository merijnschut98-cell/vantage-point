// The lesson reel (design 2026-12-16): which full-screen cards a split lesson has.
// Pure logic, no DOM. The pager and the lesson screen build on it.
import { metaOf } from '../content/courses/index.js';

// Every lesson is a deck of cards; a module with micro lessons is "on the reel": its home card, the trail and the level-up.
export const reelOn = (moduleId) => !!(metaOf(moduleId) || {}).parts;

const wordCount = (s) => (s.match(/\S+/g) || []).length;

// Split `text` into pieces of at most maxWords words. Prefer the paragraph break (blank line)
// closest to the middle, else the sentence end closest to the middle; never inside a sentence, nor in a "• " line.
export function splitBlock(text, maxWords = 90) {
  const src = String(text == null ? '' : text);
  const total = wordCount(src);
  if (total <= maxWords) return [src];
  const half = total / 2;
  // Candidate cuts as [index where the left piece ends, index where the right piece starts].
  const inItem = (at) => src.startsWith('• ', src.lastIndexOf('\n', at - 1) + 1);
  const nearest = (re) => {
    let best = null;
    for (const m of src.matchAll(re)) {
      if (m[1] && inItem(m.index)) continue; // a sentence end in a list item
      const left = src.slice(0, m.index + m[1].length).trim();
      const right = src.slice(m.index + m[0].length).trim();
      if (!left || !right) continue;
      const d = Math.abs(wordCount(left) - half);
      if (!best || d < best.d) best = { d, left, right };
    }
    return best;
  };
  const cut = nearest(/()\n[ \t]*\n\s*/g) || nearest(/([.?!])\s+/g);
  if (!cut) return [src];
  return [...splitBlock(cut.left, maxWords), ...splitBlock(cut.right, maxWords)];
}

// The most words of one example card (scripts/cardwords.mjs and the validator read it).
export const EXAMPLE_WORDS = 120;

// A long example is two cards: `split` holds the first words of the second. The text stays one string, so
// everything else reads it whole. A split that is not the start of a word, or does not stand exactly once in
// the text after its start, gives the whole text as one piece: never an empty card, never half a word.
export function splitExample(ex) {
  const text = String((ex && ex.text) || '');
  const mark = ex && typeof ex.split === 'string' ? ex.split.trim() : '';
  const at = mark ? text.indexOf(mark) : -1;
  if (at <= 0 || at !== text.lastIndexOf(mark) || !/\s/.test(text[at - 1]) || !text.slice(0, at).trim()) return [text];
  return [text.slice(0, at).trimEnd(), text.slice(at)];
}

// A lesson without micro lessons as one stretch: its own blocks and example, nothing rewritten. A long example is
// two cards, cut where a long block is. The id is never stored.
export function wholePart(lesson) {
  const ex = lesson.example;
  const pieces = ex ? splitBlock(ex.text, EXAMPLE_WORDS) : [];
  return {
    id: 'whole', title: lesson.title, teach: lesson.teach || [],
    ...(lesson.film ? { film: true } : {}),
    ...(ex ? { example: pieces.length > 1 ? { split: pieces[1], ...ex } : ex } : {}),
  };
}

// The cards of a lesson. Card = { kind, part, k?, g?, text?, piece?, pieces?, faded?, id? }.
// A part's model card (design 2026-12-23) stands right after the block or the example it belongs to, or after the film.
// A lesson without parts is one part (wholePart), and has no repeat series.
export function reelCards(lesson, { filmMain = false } = {}) {
  const cards = [];
  const split = (lesson.parts || []).length > 0;
  if ((lesson.pre || []).length) cards.push({ kind: 'pre', part: 0 });
  let g = 0;
  (split ? lesson.parts : [wholePart(lesson)]).forEach((part, i) => {
    const blocks = part.teach || [];
    const model = (at) => { if (part.model && part.model.after === at) cards.push({ kind: 'model', part: i, id: part.model.id }); };
    if (filmMain && part.film) {
      cards.push({ kind: 'film', part: i });
      if (part.model) model(part.model.after);
      g += blocks.length;
    } else {
      blocks.forEach((text, k) => {
        const pieces = splitBlock(text);
        pieces.forEach((p, piece) => cards.push({ kind: 'teach', part: i, k, g, text: p, piece, pieces: pieces.length }));
        model(k);
        g += 1;
      });
      if (part.voice) cards.push({ kind: 'voice', part: i });
      if (part.drill) cards.push({ kind: 'drill', part: i });
      if (part.example) {
        const faded = part.example.kind === 'faded';
        const halves = splitExample(part.example);
        // of a split faded example the first card only reads; the second asks
        if (halves.length > 1) halves.forEach((text, piece) => cards.push({ kind: 'example', part: i, faded: faded && piece === 1, text, piece, pieces: 2 }));
        else cards.push({ kind: 'example', part: i, faded });
        model('example');
      }
    }
    cards.push({ kind: 'quiz', part: i });
  });
  if (split) cards.push({ kind: 'again', part: null }); // the repeat series (flashcards), right before done
  cards.push({ kind: 'done', part: null });
  return cards;
}

// The index of a part's first card after the pre card (its first read card, or its question card when it has none).
export function firstCardOf(cards, part) {
  return cards.findIndex((c) => c.part === part && c.kind !== 'pre');
}

// The last card of a micro lesson that carries its text (a block, an example, a film, a voice take or a drill): only a model
// card may stand between it and the questions. What closes the reading (the film link, the said line) sits on it.
export function isLastRead(cards, i) {
  if (['pre', 'quiz', 'model', 'again', 'done'].includes(cards[i].kind)) return false;
  let n = i + 1;
  while (cards[n] && cards[n].kind === 'model') n += 1;
  return !!cards[n] && cards[n].kind === 'quiz';
}

// The lesson without the model cards that cannot be shown (their file did not load, or this version cannot draw them).
export function onlyModels(lesson, ok) {
  if (!(lesson.parts || []).some((p) => p.model && !ok(p.model.id))) return lesson;
  return { ...lesson, parts: lesson.parts.map((p) => { if (!p.model || ok(p.model.id)) return p; const { model, ...rest } = p; return rest; }) };
}

// A gated card keeps the forward swipe locked until the learner has done what it asks.
export const gated = (card) => card.kind === 'pre' || card.kind === 'quiz' || card.kind === 'voice' || card.kind === 'drill' || card.kind === 'again' || (card.kind === 'example' && !!card.faded);
