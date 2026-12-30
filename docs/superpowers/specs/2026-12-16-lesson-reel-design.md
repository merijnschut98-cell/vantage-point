# Lesson reel: read cards and question cards (design)

Date: 16 Dec 2026. Decided with Merijn. Mockups: three options (A Reel, B Field notebook, C Trail); Merijn chose A and then reshaped it. The final flow is the four-screen render "reel-flow" (read card, read card continued, question card, next read card).

## Intent

A lesson should feel like a series of short reels on a phone: you read one small piece, answer about it, and move on. That gives quick wins. Two things matter to Merijn:

1. **More room for the reading.** The question sits on its own card, not under the text.
2. **No peeking.** When you answer, the text is not on the screen, so you answer from memory. Recalling it is what makes it stick (the testing effect). Swiping back to reread is always allowed.

## Goals

- **The flow** of every micro lesson: read card(s), then one question card, then the next micro lesson's first read card.
- **Long micro lessons.** A micro lesson whose text does not fit on one card simply gets two or more read cards.
- **All of a micro lesson's questions sit on one question card.** After question 1 is answered, question 2 moves forward on the same card without a swipe. You can only swipe on after the last question.
- **Progress** is one thin line at the top with one segment per micro lesson. A segment fills only when its whole micro lesson is done (all its reading and all its questions), never per card or per swipe. There are no per-card bars on the right.
- **Swiping back** (down) is always possible, to any earlier card of the lesson.
- **Pictures.** Where a picture really adds to a micro lesson, Claude asks Merijn for it with a Gemini prompt ready ("Paintings on request" in `docs/superpowers/specs/2026-12-13-look-and-feel-design.md`). A read card can hold the picture.
- **Anatomy figures.** Where an interactive isometric figure from the `anatomy:anatomy` skill adds to a micro lesson, it may sit on a read card. Merijn, 16 Dec: "Als de skill anatomy iets toevoegt, mag die ook op een microles komen."

## Non-goals

- No change to lesson content, question kinds or scoring. The reel only changes how existing parts are shown.
- No change to lessons that are not yet split into parts. They keep the current step flow until they are split.
- No change to level tests, practice tests or reviews.

## Anti-goals

- The text visible next to a question.
- Progress that moves on every swipe. It must mean "a micro lesson done".
- A gesture that is the only way forward. Every swipe has a button or key that does the same, for accessibility and for desktop.

## Approaches

- **A. Reel (chosen, as reshaped).** Full-screen cards with vertical swipe. Read cards, then a separate question card per micro lesson.
- B. Field notebook: a case first, Ken in the margin, a takeaway line. Not chosen as the frame.
- C. Trail: one vertical route with the current stop open. Claude recommended it as the cheaper build; Merijn chose A for the reel feel.

## How it maps onto today's lessons

Micro lessons already exist as `parts` (in `src/ui/lesson.js`, `drawPart`). The reel reuses them:

| Today | In the reel |
|---|---|
| a part | a micro lesson (a progress segment) |
| a part's read items (teach blocks, `example`, `voice`, a main `film`) | read cards, one per item. A long teach block may need more than one card (see below) |
| the part's `check` stage (`renderQuiz` with `partQuizFor`) | the question card. `renderQuiz` already shows one question at a time, so on the card, question 2 moves forward after question 1 |
| the "pre" guess of the first part | its own question-style card before the first read card |
| the part finish moment (`partfinish.js`) | the segment filling, plus "+n XP", shown as the next card opens. There is no separate finish screen between micro lessons |
| the lesson's done card (`lessonView`) | the last card of the reel, as today |

## Rules

- **Swipe forward from a read card** is always free. From a question card it is possible only once all its questions are answered. Until then, a forward swipe snaps back with a short hint: "Beantwoord eerst de vraag".
- **A wrong answer** shows its feedback and the "waarom" on the card. A question answered wrong comes back on the same card after the others, as `renderQuiz`'s second pass does today. The micro lesson is done after the last pass.
- **Swiping back from a question card** to its read cards is allowed. Coming back to the question card shows the answers already given, which do not change, as `backQuiz` keeps them now.
- **"Waarom werkt het zo?" and "Snap ik niet"** stay on the read card, small, at the bottom.
- **A card's height is the screen.** Text that does not fit scrolls inside the card, but the content should be split so that this is rare. The validator may warn about teach blocks longer than about 90 words, as a later content step, not a blocker.
- **Progress:** done micro lessons show as filled segments, the current one as a petrol dot or outline, the rest empty. Tapping a done segment jumps to that micro lesson's first card, as `partBar` allows now.
- **Leaving** with ✕ keeps progress per micro lesson, as today.
- **Reduced motion:** cards change without the slide. Every swipe also has a button: "Verder" on a read card, on a question card only after the last answer.
- **Desktop and keyboard:** arrow keys or Page Up and Page Down move between cards, and the buttons work too.

## Order in the plan

1. This design, then a build plan and the app mechanism, built and reviewed, with one pilot module (eng.gridbasics, the first micro pilot) for Merijn to try on his phone.
2. After his yes, the reel is on for every module with parts. It is one renderer, so no per-module content work.
3. The last three Engineering micro splits (eng.ot review, eng.cyber, eng.industry40) are built after the reel, so they are checked in the reel.
4. Pictures and anatomy figures are added per micro lesson as content passes go through a module, never as a blocker.

## Left to the builder

- Swipe mechanics: CSS scroll snap with a small JS guard on the question card, or a JS pager. Pick what keeps scrolling smooth on iOS Safari and Android Chrome.
- The exact look of the segment fill and "+n XP", within the look-and-feel tokens. It should be short and calm.
- Whether a very long teach block is split at a paragraph break or scrolls inside its card. Prefer splitting at sentence boundaries close to the middle.

## Builder check (16 Dec): calls settled

A reviewer read this as the builder. Each point below is Claude's call, made from the mockup Merijn approved and from the code; none needed Merijn.

1. **Feedback after every answer, in the reel only.** The mockup shows feedback and the "waarom" right after each answer, with the answered question shrinking above the next. Today `renderQuiz` (src/ui/quiz.js) shows feedback on a review card after the whole pass. The reel gets an option on `renderQuiz` (`inline: true`) for per-answer feedback. Due sessions, practice tests and level tests keep today's behaviour. A wrong answer comes back after the others on the same card, as the second pass does today.
2. **Answers are locked in the reel.** There is no "Terug" undo of an answer on the question card. An answered question shows as a small line with ✓ or ✗ and the right answer. That also fits "niet spieken".
3. **Swiping back across micro lessons.** Every card of the lesson so far can be reached by swiping back. The question card of a finished micro lesson shows its questions read-only, with the right answers, and can't be answered again. After a resume, the answers given are not stored, so it shows the questions with their right answers only. Tapping a done segment jumps to that micro lesson's first card.
4. **Voice and the faded example** are activities, so they are gated like a question card. Forward is possible once the take is checked or "Toon" is tapped.
5. **The finish moment's extras move to the next card.** When a micro lesson is done, the next card opens with the segment filling and one quiet strip: "+n XP", plus any badge unlocked or the daily goal reached. The `part` sound plays then. "Later" is not needed: ✕ always stops, and progress is kept per micro lesson.
6. **The "pre" guess** is one card before the first read card. Its guesses move forward one by one on that card, like the question card, typed ones included. It can't be skipped, as today.
7. **The pilot is switched on by module id** (a list `REEL_MODULES = ['eng.gridbasics']` in one place). After Merijn's yes, the list becomes "every module with parts", Speaking included.
8. **Films and the microphone.** A film pauses and a recording stops as soon as its card leaves the screen (an IntersectionObserver, or the pager's card change). This keeps today's rule that nothing plays on under another step.
9. **Extras on the last read card.** `said`, `figure`, the explain box and the film link sit on the last read card of the last micro lesson, as today. The gist sits on the first read card.
10. **The question card's tools stay:** hints, the "Snap ik niet" flag per block (a split block keeps its block index `k`), the guess-back question and the lesson bonus line on the done card.
11. **`e2e/micro.mjs`** is rewritten for the reel where it checks `.part-finish` and the reload label. The old flow keeps its own checks for modules not yet in the reel.
