import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('reel card: no blanket outline: none; a focus-visible ring', () => {
  assert.doesNotMatch(css, /\.reel-card:focus\s*\{\s*outline:\s*none/);
  assert.match(css, /\.reel-card:focus-visible\s*\{\s*outline:\s*2px solid var\(--accent\)/);
});

test('the answer sheet, the recap rows, the inline quiz and the list with answers are gone', async () => {
  const src = readFileSync(new URL('../src/ui/quiz.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /renderQuiz|quiz-review|answer-sheet|quiz-done-row|quizRecap|\binline\b|onClosed|onProgress/);
  assert.doesNotMatch(css, /quiz-review|review-row|answer-sheet|quiz-done-row|quiz-again|deck-q-sheet-in|\/\* Deck question \*\//);
  const { STRINGS } = await import('../src/i18n.js');
  for (const k of ['sheetRight', 'sheetWrong', 'quizReview', 'quizRetry']) { assert.ok(!(k in STRINGS.nl)); assert.ok(!(k in STRINGS.en)); }
});
