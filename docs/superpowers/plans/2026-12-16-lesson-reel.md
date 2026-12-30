# Lesson reel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show a split lesson (one with `parts`) as a vertical reel of full-screen cards: read card(s), then one question card per micro lesson, then the next micro lesson. The pilot is on for eng.gridbasics only.

**Architecture:** Pure card logic in `src/core/reel.js` (which cards a lesson has, splitting long blocks, the pilot switch). A small pager in `src/ui/reelpager.js` that shows one card at a time and handles swipe, wheel, keys, buttons and the forward lock. `renderQuiz` gets an `inline` mode for per-answer feedback on one card. `src/ui/lesson.js` builds the reel from these when `reelOn(moduleId)` and the lesson has parts; everything else keeps today's flow.

**Tech Stack:** Vanilla ES modules, `node --test` with `tests/fixtures/fakedom.js`, Playwright e2e, `styles.css`.

**Spec:** `docs/superpowers/specs/2026-12-16-lesson-reel-design.md` (read the "Builder check (16 Dec)" section: its 11 calls are binding).

## Global Constraints

- Copy is Dutch and English in `src/i18n.js` (both languages, same key). New keys: `reelAnswerFirst` ("Beantwoord eerst de vraag" / "Answer the question first"), `reelNext` ("Verder" / "Next"), `reelBack` ("Terug" / "Back"), `reelAgain` ("Nog een keer" / "Once more").
- Look tokens only: bg `#F4F1EA`, card `#FBF9F4`, ink `#17231C`, accent petrol `#276F81`. All spacing on the 4px grid (the typespacing test enforces it). Radii 10/14. No gradients, no glow, no bounce.
- Motion: card change slides 260ms decelerating; `prefers-reduced-motion` changes cards with no slide and sets no timer.
- Every gesture has a button or key that does the same. Keys: ArrowDown/PageDown forward, ArrowUp/PageUp back.
- Lessons without parts, modules not in `REEL_MODULES`, due sessions, practice tests and level tests behave exactly as today.
- Before every push: `npm test` (# fail 0), `node src/content/courses/validate.js`, `node e2e/micro.mjs`, `node e2e/look.mjs`, commit, `bash scripts/shellcheck.sh`, bump `CACHE` in `sw.js`, and any new file under `src/` goes in `SHELL` (`tests/swshell.test.js`).
- Builders do not push. No model names in commit bodies.

## Review Focus

1. **Resume mid-lesson.** A learner who closed after micro lesson 2 reopens: the reel starts on micro lesson 3's first card, segments 1 and 2 filled, earlier cards reachable by swiping back, earlier question cards read-only with the right answers.
2. **A retaken (passed) lesson.** Every segment is done; the reel starts at the top; question cards are answerable again (as today a passed lesson can be redone, no XP the second time).
3. **A film card leaving the screen.** Swiping away from a playing film pauses it; leaving a voice card stops the microphone (`voiceLive.cleanup()`).
4. **Forward lock at the edges.** A forward swipe, wheel tick, ArrowDown or PageDown on an unanswered question card snaps back and shows `reelAnswerFirst` once per attempt; it never skips the card. Back always works, also from the first question.
5. **Text that does not fit at 320×640.** A long read card scrolls inside itself; a swipe that starts inside scrolled text only pages once the text is scrolled to its end.

Each line has its test in the task that owns the code (marked "Focus n").

---

### Task 1: Reel cards (pure logic)

**Files:**
- Create: `src/core/reel.js`
- Test: `tests/reel.test.js`

**Interfaces:**
- Produces:
  - `REEL_MODULES: string[]` = `['eng.gridbasics']`
  - `reelOn(moduleId: string): boolean`
  - `splitBlock(text: string, maxWords = 90): string[]`: one piece when ≤ maxWords; otherwise split at the paragraph break (blank line) closest to the middle, else at the sentence end (`. ` `? ` `! `) closest to the middle. Recurse until every piece fits or cannot be split. Never splits inside a sentence.
  - `reelCards(lesson, { filmMain: boolean }): Card[]`, where `Card = { kind: 'pre'|'teach'|'film'|'voice'|'example'|'quiz'|'done', part: number|null, k?: number, g?: number, text?: string, piece?: number, pieces?: number }`. Order: one `pre` card (part 0) when `lesson.pre` has items; per part: with `filmMain` and `part.film` one `film` card; else one `teach` card per piece of each teach block (`k` = block index in the part, `g` = global block index as `starts[i] + k` in lesson.js), then `voice` if `part.voice`, then `example` if `part.example`; then one `quiz` card for the part. Last: one `done` card (`part: null`).
  - `firstCardOf(cards: Card[], part: number): number` (the index of that part's first non-pre card).
  - `gated(card: Card): boolean`: true for `pre`, `quiz`, `voice`, and `example` when `lesson.example.kind === 'faded'` (pass it as `card.faded`; `reelCards` sets `faded: true` on such example cards).

- [ ] **Step 1: Write the failing tests** in `tests/reel.test.js`: `reelOn('eng.gridbasics') === true`, `reelOn('eng.ot') === false`; `splitBlock` of a 60-word text returns 1 piece; of a 180-word text with a blank line near the middle returns 2 pieces split there; of a 180-word text without blank lines returns pieces that each end with `.`, `?` or `!`; joined pieces equal the original words. `reelCards` on `sampleLesson('nl')` from `tests/fixtures/micro-sample.js`: first card is `pre`, one `quiz` card per part, last card `done`, every `teach` card's `k` and `g` match the block it came from; with `filmMain` a part with `film` gives exactly one `film` card and no `teach` cards. `firstCardOf(cards, 1)` points at part 1's first read card. `gated` is true for pre, quiz, voice and faded example, false for teach and film.
- [ ] **Step 2: Run** `node --test tests/reel.test.js`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement** `src/core/reel.js` with the signatures above. No DOM imports.
- [ ] **Step 4: Run** `node --test tests/reel.test.js` and `npm test`. Expected: PASS, # fail 0.
- [ ] **Step 5: Commit** `src/core/reel.js tests/reel.test.js` and add `/src/core/reel.js` to SHELL in `sw.js` (no CACHE bump; the integrator bumps).

### Task 2: Inline quiz mode

**Files:**
- Modify: `src/ui/quiz.js`
- Test: `tests/quizinline.test.js`

**Interfaces:**
- Consumes: `startQuiz`, `answerQuiz`, `continueQuiz`, `judge` from `src/core/course.js` (unchanged).
- Produces:
  - `renderQuiz(app, { ..., inline: true, onProgress? }, box)`. With `inline`: no back button, no review card, no `onBack`. After each answer the card shows the answered question as one compact row (`.quiz-done-row`, class `ok` or `miss`, ✓/✗, the question, and on a miss "Jouw antwoord" plus the right answer via `answerNode`, and `q.why`), the next question below it on the same card. At the end of a pass with misses, a quiet line `reelAgain` and the missed questions come again on the same card (rows of the first pass stay above). `onDone(firstTry, sure)` is called after the last pass, exactly as today. `onProgress({ answered, total, done })` is called after every answer (optional).
  - `quizRecap(app, questions): HTMLElement`: a read-only `.quiz-recap` card listing each question with its right answer (`answerNode`) and `why`, no buttons. Used for a finished micro lesson's question card.
- Hints, the guess-back line (`quizGuessWas`) and `flag` keep working in inline mode. The `guess` question's row shows `guessSteps`.

- [ ] **Step 1: Write the failing tests** in `tests/quizinline.test.js` (fakedom, as `tests/lesson.test.js` sets up): two mc questions, inline; answering q1 right leaves one `.quiz-done-row.ok` and q2's options on the same box, no `.quiz-review` anywhere, no `.quiz-back`; answering q2 wrong then shows `reelAgain` and q2 again; answering it right calls `onDone` once with `firstTry` `{q1: true, q2: false}`. A test that `onProgress` is called with `answered` 1 then 2. A test that `renderQuiz` without `inline` still renders `.quiz-review` after the pass (the old behaviour). `quizRecap` renders one row per question with the right answer text and no `button`.
- [ ] **Step 2: Run** `node --test tests/quizinline.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** in `src/ui/quiz.js`. Keep the non-inline path byte-for-byte where possible; branch on `inline` in `draw()` and in `askCard()` for the back button. Keep the answered rows in a local array that survives `draw()`; `window.scrollTo(0,0)` is skipped in inline mode (the pager owns scrolling). Focus moves to the new question's `.quiz-q`.
- [ ] **Step 4: Run** `node --test tests/quizinline.test.js tests/quizonepass.test.js` and `npm test`. Expected: PASS, # fail 0.
- [ ] **Step 5: Commit** `src/ui/quiz.js tests/quizinline.test.js`.

### Task 3: The pager

**Files:**
- Create: `src/ui/reelpager.js`
- Modify: `styles.css` (a `/* Lesson reel */` section)
- Test: `tests/reelpager.test.js`

**Interfaces:**
- Produces: `reelPager(app, { onLeave?(index), onEnter?(index) }) → { el, add(cardEl): number, go(i, { instant? }), index(): number, count(): number, lock(i, bool), next(), prev(), destroy() }`.
  - `el` is `.reel`, a full-height viewport (`height: calc(100dvh - header)`, `overflow: hidden`). Each card is a `.reel-card` (full height, its own `overflow-y: auto`, the card look of `.card`). Only the current card is visible to assistive tech (`aria-hidden` on the others, `inert` where supported).
  - `next()` on a locked card does not move; it adds `.reel-blocked` to the card for 600ms and shows a toast-like line `reelAnswerFirst` (`aria-live="polite"`), and calls nothing else. `prev()` always moves when `index() > 0`.
  - Gestures: pointer/touch vertical swipe ≥ 48px or a flick, wheel (one page per gesture, debounced 400ms), keys ArrowDown/PageDown/ArrowUp/PageUp on `document` while the pager is connected (ignored when focus is in an input or textarea). A swipe that starts inside a card whose content is scrolled only pages once that content is at its top (for back) or bottom (for forward) (Focus 5).
  - `onLeave(i)` is called before the current card changes; `onEnter(i)` after.
  - Reduced motion (`matchMedia('(prefers-reduced-motion: reduce)')`): no transform transition. Otherwise `transform: translateY` with 260ms `cubic-bezier(0.2, 0, 0, 1)`.
  - Each card gets a bottom row the caller fills; the pager itself adds no buttons.
  - `destroy()` removes the key and wheel listeners.

- [ ] **Step 1: Write the failing tests** in `tests/reelpager.test.js` (fakedom): add 3 cards; `next()` moves to 1 and calls `onLeave(0)` then `onEnter(1)`; `lock(1, true)` then `next()` stays at 1, the card has `.reel-blocked` and a `reelAnswerFirst` line is present (Focus 4); `prev()` from 1 goes to 0 even while 1 is locked; `go(2)` jumps; dispatching a `keydown` ArrowDown on document calls the same path as `next()` and is ignored when `document.activeElement` is an `input`; after `destroy()` a keydown does nothing; non-current cards have `aria-hidden="true"`.
- [ ] **Step 2: Run** `node --test tests/reelpager.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** `src/ui/reelpager.js` and the CSS. If fakedom lacks something the pager needs (pointer events, `dispatchEvent` on document), add the minimum to `tests/fixtures/fakedom.js` without changing existing behaviour.
- [ ] **Step 4: Run** `node --test tests/reelpager.test.js` and `npm test`. Expected: PASS, # fail 0 (typespacing included).
- [ ] **Step 5: Commit** `src/ui/reelpager.js styles.css tests/reelpager.test.js` (+ fakedom if changed) and add `/src/ui/reelpager.js` to SHELL.

### Task 4: The reel in the lesson screen

Starts after Tasks 1 to 3 are merged.

**Files:**
- Modify: `src/ui/lesson.js`, `src/i18n.js`, `styles.css`, `e2e/micro.mjs`
- Test: `tests/lessonreel.test.js`

**Interfaces:**
- Consumes: Task 1 (`reelOn`, `reelCards`, `firstCardOf`, `gated`), Task 2 (`renderQuiz` with `inline`, `quizRecap`), Task 3 (`reelPager`). Existing: `partBar`, `applyPart`, `partDone`, `partsDone`, `nextPart`, `partQuizFor`, `voicePart`, `filmStep`, `closeFilms`, `exampleNodes` content, `whyBlock`, `helpBlock`, `lessonView` via `done(res)`, `celebration`.
- Produces: `drawReel()` inside `run()` in `src/ui/lesson.js`, used instead of `draw()` when `parts && reelOn(moduleId)`.

Behaviour (spec "Rules" and "Builder check" 1 to 11):
- The top line is `partBar(t, parts, doneSet(), currentPart, jumpTo)` and nothing per card; it updates on every card change and when a part is done. Tapping a done segment calls `pager.go(firstCardOf(cards, i))`.
- Cards are built lazily when first entered and kept, so an answered question card keeps its state when the learner swipes back to it.
- Read cards: the same content `drawPart` shows for teach, film, voice and example, with `reelNext` and `reelBack` buttons in the card's bottom row (no "Verder" on a gated card until it is open). The gist on the first read card; `said`, `figure`, `explainBox` and the end film link on the last read card of the last part; "Waarom werkt het zo?" and "Snap ik niet" (`whyBlock`, `helpBlock`) small at the bottom with the block's own `k`.
- The pre card: the guesses one by one on the card, as `renderQuiz` inline does, stored in `guesses`; unlocked after the last guess.
- The question card of a part not yet done in this visit: `renderQuiz(..., { inline: true, questions: partQuizFor(lesson, i, mod, guesses), onDone })`, locked until `onDone`. `onDone` runs today's `applyPart` path, unlocks the card, fills the segment and stores `{ xp, badges, goalReached }` for the strip.
- A part that was already done when the lesson opened shows `quizRecap` on its question card, unlocked (Focus 1). In a passed lesson every part's question card is answerable again (Focus 2).
- The next card after a finished part opens with a strip `.reel-strip`: `+n XP` (when > 0), one line per badge (`badgeUnlocked`), the goal ring line when reached; the `part` cue plays once if `cheerOn`. No separate finish screen, no "Later".
- After the last part (`res.lessonDone` or no next part), the `done` card is `lessonView` as `done(res)` builds it today.
- `onLeave` of the pager: `closeFilms()` and `voiceLive.cleanup()` when the card left is a film or voice card (Focus 3).
- The screen's ✕ and `onLeave` (plan draft) work as today; `pager.destroy()` runs in the returned cleanup.

- [ ] **Step 1: Write the failing tests** in `tests/lessonreel.test.js` (fakedom, set up like `tests/lesson.test.js` with `sampleModule` from `tests/fixtures/micro-sample.js` served under moduleId `eng.gridbasics`): a `.reel` renders with one `.part-bar` and no `.dots`; the first card is the pre card and `next()` is blocked until each guess is given; after the reading the question card blocks forward and shows `reelAnswerFirst`; answering every question right fills segment 1 (`.part-done` count 1), and the next card shows `.reel-strip` with `+` XP; there is no `.part-finish` anywhere; going back to the finished question card shows the answered rows, not fresh options. Focus 1: with part 0 already done in state, the reel opens on part 1's first card and the part 0 question card holds `.quiz-recap`. Focus 2: with the lesson passed, part 0's question card renders options. Focus 3: leaving a voice card calls its `cleanup` (stub `voicePart` the way `tests/voicepart.test.js` does, or spy on `closeFilms`). Under moduleId `eng.sample` the old flow renders (`.part-finish` after part 1).
- [ ] **Step 2: Run** `node --test tests/lessonreel.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** `drawReel()` in `src/ui/lesson.js`, the i18n keys and the `.reel-strip` CSS. Reuse the existing builders for card content; do not copy them.
- [ ] **Step 4: Run** `node --test tests/lessonreel.test.js tests/lesson.test.js tests/microlesson.test.js tests/partfinish.test.js` and `npm test`. Expected: PASS, # fail 0.
- [ ] **Step 5: Rewrite `e2e/micro.mjs`** so it runs twice: the old flow under moduleId `eng.sample` (as now), and the reel under moduleId `eng.gridbasics` with the same sample lesson: at 320×640, 360 and 390 widths no horizontal scroll; a forward swipe (mouse drag or `keyboard.press('PageDown')`) on an unanswered question card stays on it; a reload after part 1 resumes on part 2's first card with one segment filled; reduced motion changes cards without a transition.
- [ ] **Step 6: Run** `node e2e/micro.mjs` and `node e2e/look.mjs`. Expected: only the server line is non-ok; look ends "ok the look holds".
- [ ] **Step 7: Commit** `src/ui/lesson.js src/i18n.js styles.css tests/lessonreel.test.js e2e/micro.mjs`.

### Task 5: Review and pilot push (integrator)

- [ ] Opus review of the whole reel diff (lesson.js and quiz.js are shared code), against the spec's 11 calls and this plan's Review Focus. Fix every must-fix.
- [ ] Screenshots at 390×844 and 320×640, light and dark, of: a read card, a question card mid-way (one answered row above the next question), the strip after a part, the done card. Look at them before pushing.
- [ ] All pre-push checks, CACHE bump, push. Tell Merijn the pilot is live on eng.gridbasics and what to try on his phone. The list stays `['eng.gridbasics']` until he says yes.
