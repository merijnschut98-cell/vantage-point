// "De hele app moeten alle microlessen en vragen / antwoorden altijd in kaarten staan" (Merijn, 24 Dec). This guard keeps
// it that way (design docs/superpowers/specs/2026-12-24-everything-in-cards-design.md). Every screen has a place in one of
// the lists below; TODO held what still asked its questions the old way. It is empty since step 13 and stays so. A new screen that asks something uses ui/cardrun.js (or the pager itself) and goes into CARDS.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const dir = new URL('../src/ui/', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, dir), 'utf8').replace(/^\s*\/\/.*$/gm, '');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.js'));

// Screens and parts of screens that ask something outside a card that turns: none.
const TODO = {}; // empty since step 13: everything is in cards
const CARDS = ['lesson.js', 'levelcheck.js', 'due.js', 'practicetest.js', 'apply.js', 'round.js', 'feedback.js', 'done.js', 'situation.js', 'spokencheck.js', 'conversation.js', 'weekly.js', 'listenback.js'];
// Of those, the screens with a card of their own that turns on a tap and grades nothing. Only these exact pieces are let
// through, each once; every other mark of a question still fails.
const OWN_TURN = { 'apply.js': ["class: 'quiz-opts apply-opts'", "class: 'opt'"] }; // the plan card: did you use it?
OWN_TURN['lesson.js'] = ["h('p', { class: 'quiz-q' }, q.q)]", "class: 'quiz-opts' }, q.options.map", "class: 'opt'", "h('p', { class: 'quiz-q' }, t('ebSelf'))"]; // the guess at the start: ungraded, the card turns to "Your guess"; and the line above the ticks of "explain it back"
OWN_TURN['round.js'] = ['x.options.map']; // the frames drill: he picks a structure, the card turns to the right one
// Decks whose questions are not of the app's own kind (a choice told how good only at the end, a question of a news
// pack): they draw them themselves, on a card that turns after the answer and on a tap (step 11).
const OWN_CARDS = ['casescreen.js', 'nowpack.js'];
// A part of a deck that asks nothing: the level opener, card 0 of the lesson.
const ON_LESSON = ['opener.js'];
// Parts that sit on a card of the lesson deck and turn it themselves (step 8).
const ON_DECK = ['voicepart.js', 'drillround.js'];
// Cards that turn in place between the fields of a form (step 12: the look back after a real moment, in the planner).
const IN_FORM = ['realweek.js'];
// Overviews, forms with his own data, a page for somebody else, moments after a deck (section 4 of the design).
const NOT_QUESTIONS = ['home.js', 'progress.js', 'settings.js', 'welcome.js', 'tour.js', 'friendrate.js', 'glossary.js', 'modulescreen.js', 'badges.js', 'caseloader.js', 'sheetloader.js'];
// What the questions themselves are drawn with. quiz.js holds what they share (the answer, the lines of a hint, the guess).
const PARTS = ['quiz.js', 'flashcard.js', 'flashquiz.js', 'quizkinds.js', 'cardrun.js', 'answercard.js'];

// The marks of a question on screen: the old quiz, the body of a question, answer buttons, the question's own text. And
// whatever it looks like: a screen that asks has to read a question's options or answer, or the code that grades it.
const ASKS = /renderQuiz\(|kindBody\(|quiz-opts|quiz-q\b|class: ['`][^'`]*\bopt\b|\.(options|answer|answers|accept)\b|\/(questionkinds|core\/cards)\.js'/;
const asks = (f) => ASKS.test(read(f));

test('every screen of the app has its place: cards, still to do, or no questions', () => {
  const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  const table = app.match(/const SCREENS = \{([\s\S]*?)\n\};/)[1];
  const made = [...table.matchAll(/^\s+\w+: (\w+),/gm)].map((m) => m[1]);
  assert.ok(made.length > 20, 'the table of screens was not read');
  const placed = [...Object.keys(TODO), ...CARDS, ...OWN_CARDS, ...ON_DECK, ...ON_LESSON, ...IN_FORM, ...NOT_QUESTIONS];
  for (const fn of made) {
    const from = app.match(new RegExp(`import \\{[^}]*\\b${fn}\\b[^}]*\\} from '\\./ui/([\\w-]+\\.js)'`));
    assert.ok(from, `${fn}: not found among the imports`);
    assert.ok(placed.includes(from[1]), `${from[1]}: a new screen. Does it ask something? Then in cards (ui/cardrun.js), and into CARDS here; else into NOT_QUESTIONS`);
  }
  assert.equal(new Set(placed).size, placed.length, 'a screen stands in two lists');
});

test('nothing outside the lists draws a question', () => {
  const ok = [...Object.keys(TODO), ...CARDS, ...OWN_CARDS, ...ON_DECK, ...IN_FORM, ...PARTS];
  assert.deepEqual(files.filter((f) => asks(f) && !ok.includes(f)), [], 'questions go in cards: ui/cardrun.js');
});

test('the marks catch a question in a new dress, and leave a form or an overview alone', () => {
  for (const s of ["list.map((o) => h('button', { class: 'btn opt' }, o))", "q.options.map((o) => h('label', {}, o))", "if (v === q.answer) ok()", "import { grade } from '../core/questionkinds.js';"]) assert.match(s, ASKS);
  for (const s of ["h('div', { class: 'option-row' })", "h('input', { type: 'radio' })", "t('answers')", 'optional(x)']) assert.doesNotMatch(s, ASKS);
});

test('a screen in cards uses the stack and draws no question of its own', () => {
  for (const f of CARDS) {
    assert.match(read(f), /from '\.\/(cardrun|reelpager)\.js'/, f);
    let src = read(f);
    for (const piece of OWN_TURN[f] || []) {
      assert.equal(src.split(piece).length, 2, `${f}: ${piece} once`);
      src = src.replace(piece, '');
    }
    if (OWN_TURN[f]) assert.match(src, /flipTo\(/, `${f}: its own card turns`);
    assert.doesNotMatch(src, ASKS, `${f} draws a question outside the card run`);
  }
});

test('a deck with questions of its own turns each of them', () => {
  for (const f of OWN_CARDS) {
    assert.match(read(f), /from '\.\/reelpager\.js'/, f);
    assert.match(read(f), /twoSides\(t, \{/, `${f}: its question card turns`);
  }
});

test('a part on the lesson deck turns its card and draws no question of its own', () => {
  for (const f of [...ON_DECK, ...IN_FORM]) {
    assert.match(read(f), /flipTo\(host, /, `${f}: it turns`);
    assert.doesNotMatch(read(f), ASKS, f);
  }
});

test('nothing is left to do: the old quiz is gone, and what is gone leaves the list', () => {
  assert.deepEqual(files.filter((f) => /renderQuiz/.test(read(f))), [], 'the quiz with its list does not come back');
  assert.deepEqual(Object.keys(TODO), [], 'TODO is empty and stays empty');
  // The one exception the design names (3.8): it stands in the planner, which is a form. Any other question gets a deck.
  assert.deepEqual(IN_FORM, ['realweek.js'], 'a new screen that asks goes in cards, not between the fields of a form');
  for (const f of [...Object.keys(TODO), ...CARDS, ...OWN_CARDS, ...ON_DECK, ...ON_LESSON, ...IN_FORM, ...NOT_QUESTIONS, ...PARTS]) assert.ok(files.includes(f), `${f} is gone: take it out of the list`);
});
