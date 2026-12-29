# Everything in cards: every screen where he reads or answers

Date: 24 Dec 2026. Design only; nothing in `src` is changed by this document.
Pictures: `docs/superpowers/specs/everything-in-cards/everything-in-cards.html` (one file, opens offline) and `everything-in-cards.png`.

Merijn, 24 Dec: "De vragen moeten ook in het kaarten thema komen. Dat zijn ze nu niet. De hele app moeten alle microlessen en vragen / antwoorden altijd in kaarten staan. Dat is ons thema. Kaarten die of kunnen omdraaien (tikken, of na het antwoord te geven, met animatie!), of door te vegen naar de volgende."

The rule this follows (CLAUDE.md, "Everything in cards" and "Cards"): every micro lesson, question and answer, on every screen, is a card that turns (on a tap, or after the answer, with the animation) or that a swipe takes to the next. The buttons for the same things stay, small and quiet. A filled button only for what a tap or swipe cannot do.

Built on: the deck (`2026-12-21-deck-design.md`), the flashcards (`2026-12-21-flashcards-design.md`), the model cards (`2026-12-23-model-cards-design.md`) and the cheat sheet (`2026-12-24-cheat-sheet-design.md`). Their rules stay: no peeking (a swipe forward on an unanswered question stays on it), a swipe back always works, every gesture has a button, one moving thing per moment, reduced motion shows the end state at once.

## 1. Inventory: what he meets today

Played on 24 Dec in Chromium at 412 x 892, Dutch, from a seeded state (four Basis lessons of "Het elektriciteitsnet" done), on branch `card-theme` at `93fd10b9e`. "Cards" means: the deck of `reelPager` with a swipe, and a card that turns with `flipTo`.

| # | Screen | File | State now | What it becomes |
|---|---|---|---|---|
| 1 | Lesson, modules with micro lessons (50 of 65) | `lesson.js` | **Cards.** Read cards, question cards that turn, model cards, the repeat series. | Stays. The pattern for everything below. |
| 2 | Lesson, modules without micro lessons (15 of 65 on 24 Dec; on 29 Dec one, `pm.perform`) | `lesson.js` (old flow) | **Old.** One block per screen with a big "Verder", questions through `renderQuiz`, answers in a list at the end. | Cards when the module is split (existing rule). Until then its questions run through the shared card run (step 10). |
| 3 | Opener ("Wat verandert op Gevorderd") | `opener.js` | **Partly.** One card, then a filled "Begin". | The first card of the lesson's deck. A swipe begins; the arrow is small. |
| 4 | "Dit ken ik al" | `levelcheck.js` | **Old here**; being rebuilt in branch `known-full` (cards, `once`). | As built there. Its three-card frame becomes the shared card run (step 1). |
| 5 | Ophalen (spaced review) | `due.js` | **Old.** A box with the question and answers; a tap goes straight to the next question; right and wrong only in a list at the end; then the misses again. | Cards. A right answer turns the card to the why; a swipe goes on. Section 3.1. |
| 6 | Practice test, level test, final test | `practicetest.js` | **Old.** Intro box, a filled "Start de toets", questions in a box, all answers in one long list at the end. | Cards: intro card, question cards, result card, answer cards. When the answer shows is Merijn's choice. Section 3.2. |
| 7 | Extra test (AI) | `practicetest.js` | **Old.** Same list, with "Klopt niet". | Same cards as 6; "Klopt niet" is a quiet text on both sides. |
| 8 | "Heb je het gebruikt?" | `apply.js` | **Old.** His plan, three choices, a text field, a filled "Bewaren", then one question in a box. | Three cards. The tap on a choice turns the plan card. Section 3.3. |
| 9 | Speaking round and every drill | `round.js` | **Old.** An intro box with a filled "Start", a timer screen, a talking screen. | One card. The end of the take turns it. Section 3.4. |
| 10 | After a round: numbers, what he said, self-check, coach, fix | `feedback.js`, `done.js` | **Old.** One long page of five to nine boxes with a filled "Verder" at the bottom. | A short deck; the first card is the back of the round card. Section 3.4. |
| 11 | Voice parts and replies inside a speaking lesson | `voicepart.js`, `drillround.js` | **Partly.** They sit on a deck card and a swipe moves on, but nothing turns: the take, the picture and the self-check pile up on one side under filled buttons. | The take turns the card: the picture, listening back and the self-check are the back. Section 3.5. |
| 12 | Live conversation | `conversation.js` | **Old.** Intro box, then a chat list with a filled microphone button. | One card per line of the other person; his reply turns it. Section 3.5. |
| 13 | Final recording ("Spreekstuk") | `spokencheck.js` | **Old.** A voice part and a box with five numbers. | Two cards: the take turns the first; a tap on a number turns the second. Section 3.5. |
| 14 | Situation and push-back | `situation.js` | **Old.** A box with the scene, a text field, a filled "Klaar, check het"; then tick boxes; then a result box. | Four to six cards. Section 3.6. |
| 15 | Hard cases | `casescreen.js` | **Partly.** A deck with a swipe; a choice is confirmed with a button and the outcome is written under it on the same side. | The confirmed choice turns the card to what happened. Section 3.7. |
| 16 | "Wereld nu" | `nowpack.js` | **Partly.** A deck with a swipe; the question marks the right option in place. No pack is live today, so read from the code. | The tap turns the question to the why. The list of items stays a list. Section 3.7. |
| 17 | Listening back (the exercise per recording) | `listenback.js` | **Old.** A page of four boxes with a filled "Bewaar". | Four cards; each tap answer turns its card. Section 3.8. |
| 18 | New week | `weekly.js` | **Old.** Two boxes and a list of choices. | Two cards: the look back, then the choice; the tap turns it. Section 3.8. |
| 19 | Real moments: the look back after a moment | `realweek.js` (`reflectCard`) | **Old.** A small form inside the planner. | A card that turns on the tap. The planner around it stays a form. Section 3.8. |
| 20 | Look back sheet on the module screen | `lookback.js` | A sign on an overview with one filled button that starts a test. | Not part of this design: it belongs to the module screen (design D, chosen 24 Dec). The test behind it is row 6. |
| 21 | Level-up, end of a lesson, end of a micro lesson | `levelup.js`, `lessonview.js`, `partfinish.js` | A moment after a deck, with one way on. | Stay. They are the last card of their deck already or a moment by design (deck design, screen 6). |
| 22 | Glossary | `glossary.js` | A search field over one long list (about 220 000 px high in Engineering). | Stays a list: it is for looking up. A deck to practise the words is a choice for Merijn. Section 4. |
| 23 | Tour, home, subject map, module screen, progress, badges, plan, list of recordings | several | Overviews. | Not cards. Section 4. |
| 24 | Settings, account, welcome, planner of real moments, the page a friend fills in | several | Forms that hold his data or another person's. | Not cards. Section 4. |

One screenshot per kind is in the picture page under "Zo is het nu".

**Read from this:** of the screens where he answers something, only the lesson turns a card today. Review and the tests, the two he meets most after the lesson, are the oldest.

## 2. The parts that already exist

Nothing new is invented for the look. Everything below is put together from these:

- **`reelPager`** (`src/ui/reelpager.js`, `axis: 'x'`): the stack. A swipe left sends the top card off and the next rises; a swipe right brings the last one back; a card can be locked; the small arrows in `.reel-row` do the same; the one-time hint of the swipe.
- **`renderFlashQuiz`** (`src/ui/flashquiz.js`): questions as flashcards. Two ways to answer:
  - *learning* (the lesson): a wrong tap buzzes and locks that option, he tries again; the right answer turns the card to the why.
  - *one answer counts* (`once: true`, built in `known-full`): the first answer turns the card, right or wrong; the back shows his answer beside the right one. No hint, no second try. `from: n` goes on at question n.
- **`flipTo`** and **`backFace`** (`src/ui/flashcard.js`): the turn (150 ms to see the tap, 225 ms out, then the back comes in), and the back with heading, answer, why and Ken.
- **The frame of the level check** in `known-full` (`src/ui/levelcheck.js`): three deck cards, intro, questions, result; the arrows; the run kept on the device so that leaving halfway goes on where it was (`ui.knownRuns`, cleaned on load).

**New shared part: the card run.** That frame is taken out of the level check into `src/ui/cardrun.js`: `cardRun(app, { main, intro, questions, once, from, stakeOf, skippable, onCard, onDone, result })`. It builds the pager, the intro card (optional), the question pane with `renderFlashQuiz`, the result card, the arrow row, the lock while a question is open, the focus and the live text. The level check, review, the tests and "Heb je het gebruikt?" all call it. One place to fix a bug in the swipe or the turn.

Two small additions to `renderFlashQuiz`: `skippable` (a quiet "Overslaan" on the front; the card slides off without turning) and a slot for a quiet text on both sides (for "Klopt niet").

## 3. Design per screen

For every screen: what turns, what a swipe does, progress, leaving halfway, the result. Buttons: the small grey arrows of the lesson bottom row, quiet text for "Hint", "Overslaan", "Later". A filled button only where named.

### 3.1 Ophalen (review)

The screen he meets most after the lesson, so it is built first.

- **Cards.** No intro card: the first question is the first card (he tapped "Ophalen" to get here; a line at the top says "3 vragen"). Each question is a flashcard in the *learning* way, exactly the repeat series of a lesson: a wrong tap buzzes and locks that option; the right answer turns the card to "Goed" or "Goed, na 2 keer", the answer and the why.
- **A swipe** on the back goes to the next question. On an unanswered front a swipe forward stays (no peeking). "Overslaan" is a quiet text on the front: the card slides away unturned, does not come back in this session and stays due; the result card says so.
- **A swipe back** goes through the cards he turned in this session (`lookBack` in `cardrun.js`), then forward again to the open question, which keeps what he had filled in. A skipped question is not among them. The level check does not do this: there a swipe back goes to its first card, as before.
- **What goes away.** The list with all answers at the end, and the second round "Nog een keer". Both are replaced by the card itself: he sees the why at once and has already answered it right before it turned.
- **Progress.** Unchanged in what is stored: right on the first try without a hint climbs a box; anything else comes back sooner. The same two tables (`firstTry`, `sure`) go into `applyDue`.
- **Leaving halfway.** Today everything he answered is lost when he closes before the last question. New: what he answered is recorded when he leaves (one call of `applyDue` with those questions); the rest stays due. This is the only change to stored progress here and it gets its own tests (step 2).
- **Result.** The last card: Ken, "+n XP", how many questions are now his, how many he skipped. A small "Terug naar de cursus"; closing with the cross does the same.
- **No timer.**

### 3.2 Practice tests, level tests, the final test, extra tests

- **Intro card.** Today's text (how many questions, 80 percent to pass, the situations are made up, his best so far). A swipe or the small arrow starts; no filled "Start de toets". The extra test's button "Maak een extra toets" stays filled: it calls the coach, which a swipe cannot.
- **Question cards**, one per question, with "4 / 12" at the top. No hint (a test has none today).
- **Result card.** The score, passed or not, gold or not, per topic. One filled button at most, where there is a next thing a swipe cannot do: "Oefen je zwakste onderwerp". "Terug" is quiet.
- **No timer** (there is none today).

When he sees whether an answer was right is a real choice, because it changes both what he learns and what a medal is worth. Worked out both ways:

**A. The card turns after each answer** (`once`, as in "Dit ken ik al").
- *Learning:* he reads the why while he still knows why he chose his answer. That is when a correction sticks. It is also what every other card in the app does, so nothing new to get used to.
- *Honesty of gold:* two things leak. (1) A why he reads on question 3 can help him on question 9 of the same test when they are about the same topic; the score then says a little more than he knew when he started. (2) Today a test he stops before the last question does not count. With the answers showing, he would know after three misses that gold is gone, stop, and start a fresh one; the misses would never be seen.
- *What closes leak 2:* a test he began is kept on the device (as the level check does) and opening the test again goes on at the same question. There is no way to throw a begun test away; it ends when the last question is answered. Leak 1 stays, small: a bank item is never a lesson question and the draw spreads over all topics.
- *Feeling:* he can see the test slipping while he is in it. No running count of misses is shown, only "4 / 12".

**B. All answers after the last question** (today's rule, in cards).
- A tap marks his answer; the card does not turn but slides away and the next rises. After the last one the result card, and behind it the answer cards: every question again with his answer on the front; a tap turns it to the right answer and the why; the missed ones first.
- *Learning:* the why comes minutes later, for twelve questions at once. He reads the misses and skips the rest; the reason for his choice is half forgotten. Weaker than A.
- *Honesty of gold:* the cleanest. Nothing he sees during the test can help him, and stopping halfway tells him nothing, so "afbreken telt niet" can stay as it is.
- *Feeling:* a real test. But in the test the cards do not turn, which is the one thing Merijn asked for.

**C. A for the topic tests, the level tests and the extra tests; B for the final test only.**
- The final test is the only one a medal hangs on (gold at 90 percent). The others are practice, where learning from each answer is the point.
- Costs one more rule to explain ("de eindtoets laat de antwoorden pas aan het eind zien") and both ways must be built and kept.

Recommended: **A**, with the rule that a begun test goes on where it was. One way everywhere, the cards turn as he asked, and the larger leak is closed. C if gold should stay as strict as it is today.

**Chosen and built: B** (Merijn, 24 Dec: "Only at the end in practice tests."). How it stands:
- A tap marks the answer and the next card comes. A kind that needs more taps has the button "Verder", or a swipe takes what stands there. A swipe back goes to every question before; a changed answer counts, an emptied one is open again and holds him there.
- After the last question comes the hand-in card with the one filled button, "Lever in". A swipe there does not hand in. With every question answered the cross and the phone's back go to this card first; leaving it hands nothing in and nothing is scored.
- Under the button stand the numbers of the questions, small and quiet (44 px to tap): a number goes to that question, and the way on from there is the hand-in card again.
- After "Lever in" there is no way back to the questions: the result, then one card per question, the misses first, his answer on the front, the right answer and the why on the back.
- The extra test (step 4) runs the same way. "Klopt niet" stands on the question and on both sides of its answer card; flagged there, it leaves the score on the result.
- In code: `silent` in `flashquiz.js`, `handIn` and `after` in `cardrun.js`, `src/ui/answercard.js`. A test he leaves before the last question starts again with the same questions, as before. The answers of a finished test that is not handed in stay on the device (`vp:test:kept`, never synced, cleared when the phone changes hands): the same test then opens on the hand-in card.

Whatever is chosen, the extra test follows the topic tests, and a question he flags with "Klopt niet" is left out of the score as today.

### 3.3 "Heb je het gebruikt?"

Three cards.

1. **The plan card.** His own sentence, large, and under it the three taps ("Ja", "Deels", "Nog niet", today's choices). The tap is the answer: the card turns. The back says what he chose and has one optional line "Wat gebeurde er?" (the one text field; it may stay empty). "Vraag het later" is a quiet text on the front; leaving without a tap asks again later, as today.
2. **One question from that lesson**, a flashcard in the learning way. No XP, as today.
3. **Done card.** One line and a small "Terug".

Stored: the choice is saved at the tap, so closing on the back loses nothing; the note is added when he moves on.

### 3.4 Speaking: the round, and what comes after it

*What turns a card when the answer is spoken? The end of the take.* Speaking the answer is giving the answer. The moment he stops (he taps "Klaar", or the time runs out), the card turns, and on the back is what he said.

**The round card.**
- *Front, before:* the drill's name and icon, the assignment, the times ("15 s bedenken, 30 s spreken"), the tip folded in. One filled button, "Start": opening the microphone is something a tap on the card or a swipe must never do by accident. "Spreken / Typen" and "Maak het moeilijker" are quiet texts.
- *Front, running:* the same card; the ring with the seconds takes the place of the tip; the cue or the counters appear where they do today. The card is locked: no swipe, no turn on a tap (`data-no-swipe`, which the pager already knows for a running take). One filled button, "Klaar".
- *The turn.* The take ends: the front goes out, the back comes in, with today's 150 + 225 ms. If too little was heard, the card does not turn: it buzzes, like a wrong check, and says "Te kort, nog een keer".
- *Back:* "Wat je zei" with the filler words marked, and the four numbers (words, words per minute, filler words per minute, seconds) as a quiet row. Ken reacts once.

**Then a short deck**, a swipe per card, instead of the long page:
1. the back of the round card (above);
2. **"Hoe voelde dat?"** five taps, 1 to 5. The tap is the answer and turns the card. The back: the coach's remark when there is a key, else the line that fits the numbers, and "Eén punt voor de volgende keer" as two or three taps;
3. **then and now**, only when there is an earlier take to compare with: the two rows side by side, the pace over time;
4. **the done card:** XP, a record if there is one, and where to next ("Nog een ronde" small, "Terug" small; in a session of several rounds the swipe goes to the next round's card).

Cards that have nothing to show are left out, so a plain round is three cards.

- **Progress.** Unchanged: the round is committed when the take ends, exactly where `feedback.js` does it today, so closing on any card after the turn loses nothing.
- **Leaving halfway.** Before the take ends: nothing is stored, as today. The cross asks nothing.
- **Timer.** Stays on the front; it is part of the drill.
- **Why this needs care.** `round.js` holds the microphone, the recogniser, the recorder and the wake lock for every drill. The first step only changes what the screen looks like and adds the turn at the hand-over to the feedback screen; the microphone code is not touched.

### 3.5 Voice parts, replies, the conversation, the final recording

The same answer to the same question: the take turns the card.

- **Voice part in a lesson** (`voicepart.js`). *Front:* the text to say and the one filled button "Opnemen" (then "Stop"). *Back, after the stop:* the strip of the take, listening back, the comparison with his earlier take, and the self-check as taps ("ja / nee" per line). The part is done when the self-check is filled in, as today; then the lock on the lesson's deck opens and a swipe goes on. "Ik zei het hardop" (no microphone) is a quiet text and turns the card to a back without a strip. "Nog een keer" is a quiet text on the back and turns the card to the front again.
- **A reply part** (the other person's line, his answer, the next line): one small card per line inside the part. *Front:* what the other says, with "Hoor het" quiet. He answers; when he stops, the card turns to his turn done and the next line rises. After the last line: the back with the strip of the whole exchange and the self-check.
- **A drill started from a lesson part** (`drillround.js`): the lesson card shows the drill and a filled "Start"; the round of 3.4 plays; back in the lesson the same card lies turned over: "Gedaan", with "Nog een keer" quiet.
- **Live conversation** (`conversation.js`). An intro card (the situation, "maximaal 4 beurten"), started with the one filled "Start" (microphone). Then one card per turn. *Front:* what the other person says, and the microphone. *The turn:* when he stops talking, the card turns to his own words; a swipe, or two seconds later by itself, the next card rises with the answer of the other. A swipe back reads the earlier turns. The last card is the coach's summary. Typing instead of speaking keeps its quiet switch; the text field then sits on the front and "Stuur" turns the card.
- **Final recording** (`spokencheck.js`). Card 1 is the voice part above. Card 2: "Hoe goed was dit?", five taps; the tap turns it to what that means for gold ("4 of hoger telt") and the way back to the module. Stored at the tap, as today.

### 3.6 Situations and push-back

The one place where a long answer is needed, typed or spoken. It still fits on cards.

1. **The scene card.** Only reading. A swipe goes on. "Nieuwe situatie" (the coach makes one) is a quiet text.
2. **The question card.** *Front:* the question, the answer field and "Inspreken" (the microphone first, since he is on a phone). One filled button, "Klaar": text cannot be sent with a swipe. *The turn:* "Klaar" turns the card. *Back:* his answer, small, and the rubric. With a key the coach has ticked the lines; without one he taps the lines he covered (the select-all question body, ungraded) and a small arrow goes on.
3. **The model card.** The points, "+n XP", what he missed, and the model answer. A tap turns it between "Jouw antwoord" and "Zo kan het" so he can compare without scrolling.
4. **Push-back** (when the lesson has it), as a quiet "Hij zegt nee, wat nu?" on card 3: two more cards built like card 2 (what they say on the front, his reply turns it), and a result card.
5. **Done:** "Zeg het hardop" and "Terug", both small.

- **Progress.** Stored where it is today: the situation's points when the rubric is done, the push-back's points at its end. Closing before that stores nothing, as today.

### 3.7 Hard cases and "Wereld nu"

Both are decks already. What is missing is the turn.

- **Hard case.** A step card has his choices on the front. Today "Bevestig" writes what happened under the choices. New: the confirmed choice turns the card; the back is "Wat er gebeurde". The dossier stays a fold on the front. The run is stored per step as today, so nothing changes in saved progress.
- **"Wereld nu".** An item's question is a small flashcard inside the item card: the tap turns it to the right option, his own when it was another, and the why. Nothing is stored about the answer, as today; the item is read when all its questions are answered. The list of items stays a list (an overview).

### 3.8 The smaller ones

- **Listening back.** Four cards: "Wat verwacht je te horen?" (tap 1 to 5, turns to the player), the checks while listening (taps), "En nu?" (tap, turns to the difference between before and after), the one point to take along (tap). Stored when the last card is answered, where "Bewaar" is today.
- **New week.** Card 1: the look back at the week (reading). Card 2: "Jouw focus deze week", the options as taps; the tap turns it to "Gekozen: ..., daarom" and a small "Terug". "Laat het meebewegen" is one of the taps.
- **Real moments.** The look back after a moment ("Hoe ging het?") becomes a card that turns on the tap, shown on the home screen row that opens it. The planner (date, what, with whom) stays a form.
- **Opener.** Becomes card 0 of the lesson's deck, with the same text and Ken. The filled "Begin" becomes the small arrow; a swipe begins. Seen once per level, stored as today.

## 4. What does not become cards, and why

The rule is about lessons, questions and answers. These are neither:

- **Home, the subject map, the module screen, the lesson trail, progress, badges, the plan, the tour, the list of recordings, the list of "Wereld nu" items.** Overviews: he must see many things at once to choose where to go. One thing per card would hide exactly that.
- **The module screen and the subject page in particular.** Merijn chose the module screen on 24 Dec (design D, the contents page: the next lesson as one large card on top, the topics below as chapters that open to their four lessons; `docs/superpowers/specs/module-screen/module-screen.html` on the development branch) and is choosing the subject page now. Both are navigation and are left out of this design. Nothing here changes them: this design starts where a tap on them lands (a lesson, a review, a test, "Dit ken ik al"), and where the look back sheet and the entry to a test sit on the module screen is for that design to say.
- **Settings, account, sync, welcome.** His data and switches. A form is the honest shape for typing an e-mail address or a key; a card that turns would suggest there is a right answer.
- **The planner of real moments, the page a friend fills in.** Forms for dates and for another person.
- **Glossary.** A list with a search, for looking one word up while reading. As a deck it would take forty swipes to find "takt". (Practising the words as cards is a different thing: question 2 for Merijn.)
- **The moments** (level-up, end of a lesson, end of a micro lesson). They close a deck; they have one way on and nothing to answer.
- **The spiekkaart and the model cards** are cards already, by their own designs.

A guard keeps it that way (step 1): a test that lists the screens allowed to show a question outside a card, and the list only shrinks.

## 5. Build plan

Order: how often he meets the screen. Each step can be released on its own; the screens not yet done keep working as they are. Every step: tests first, `npm test`, the validator, `shellcheck.sh`, one bump of `CACHE` and `VERSION` per push, a review before merge. Model: sonnet where the pattern exists, opus where shared code or stored progress changes.

| Step | What | Files | Tests | Model | Risk for saved progress |
|---|---|---|---|---|---|
| 0 | "Dit ken ik al" in cards (`once`, `from`) | in `known-full`, not part of this plan | there | there | there |
| 1 | The card run taken out of the level check; the guard | new `src/ui/cardrun.js` (in `SHELL`); `levelcheck.js` calls it; `flashquiz.js` gets `skippable` and the quiet slot; new `tests/cardsonly.test.js` | `tests/cardrun.test.js`; `levelcheckui.test.js` and `flashquiz.test.js` stay green unchanged; `swshell.test.js`; the "Dit ken ik al" section of `e2e/micro.mjs` | opus (shared code; review opus) | None meant: the level check must store exactly what it stored. Its existing tests are the proof. |
| 2 | Ophalen in cards | `due.js`; `src/core/course.js` (`applyDue` for the questions answered so far); `i18n.js`; `styles.css` | `tests/due*.test.js`: same boxes as before for the same answers; leaving after 2 of 5 stores 2 and leaves 3 due; leaving twice does not count twice; skip stays due. `e2e/smoke.mjs` review steps; `e2e/look.mjs` one screenshot light and dark | sonnet for the screen, opus for the change in `applyDue` and for the review | **Yes.** A review left halfway now counts. To check: the day's review limit, XP and the round count are given once, not per call. |
| 3 | Tests in cards (after Merijn's choice, question 1) | `practicetest.js`; `src/core/practicetest.js`; with A or C: a begun test in `ui.testRuns`, cleaned in `src/core/storage.js` like `knownRuns` (device only, not synced) | `tests/practicetest*.test.js`: same score and record for the same answers; a begun test goes on at the same question with the same draw; a changed bank drops the run; stored run treated as untrusted. `e2e/smoke.mjs` test steps | opus (stored data, the worth of gold; review opus) | **Yes** with A or C: a new key on the device. Nothing in the synced record changes. With B: none. |
| 4 | Extra test in cards | `practicetest.js` | flag before and after the answer leaves the question out; a kept set plays the same | sonnet | None: `applyExtra` unchanged. |
| 5 | "Heb je het gebruikt?" | `apply.js`; `src/core/course.js` (note added after the choice) | `tests/apply.test.js`: the choice is stored at the tap; the note is added once; "Later" stores nothing | sonnet; review opus (stored) | Small: the plan's answer is written at the tap instead of at "Bewaren". |
| 6 | The round card and the turn at the end of the take | `round.js` (the three screens become one card; no change to the microphone code); `feedback.js` (first card comes in as the back); `styles.css` | `tests/round*.test.js` unchanged and green; new: locked while a take runs, too short buzzes and does not turn, reduced motion. `e2e/voice.mjs`, `e2e/smoke.mjs` drill steps | opus (every drill runs through it; review opus) | None meant: the round is committed at the same place. |
| 7 | After the round as a deck | `feedback.js`, `done.js` | the round is committed once whichever card he leaves on; the fix and the rating are stored as today; a session of several rounds goes on | sonnet; review opus | Small: the self-rating and the fix are written at their tap instead of at "Verder". |
| 8 | Voice parts, replies, drill card in a lesson | `voicepart.js`, `drillround.js`, `lesson.js` (the lock opens on the back) | `tests/voicepart*.test.js`: done by the same rule; "Ik zei het hardop"; again turns back. `e2e/voice.mjs` | sonnet (pattern of step 6); review opus (the lesson's deck) | None meant: the voice log gets the same numbers. |
| 9 | Situations and push-back; final recording | `situation.js`, `spokencheck.js` | points and XP as before for the same ticks; closing early stores nothing; the rating is stored at the tap | sonnet | None meant. |
| 10 | Live conversation | `conversation.js` | turns, the cap of four, the summary; typing path | sonnet | None: it stores a round as today. |
| 11 | The turn in hard cases and "Wereld nu" | `casescreen.js`, `nowpack.js` | the run of a case is stored per step as before; an item is read by the same rule | sonnet | None meant. |
| 12 | Opener as card 0; new week; listening back; the look back after a real moment | `opener.js`, `lesson.js`, `weekly.js`, `listenback.js`, `realweek.js`, `home.js` | seen once per level; the focus is stored at the tap; the listening exercise is stored once | sonnet | Small: stored at the tap instead of at a button. |
| 13 | The old lesson flow through the card run; `renderQuiz` and its list retired | `lesson.js`, `quiz.js` (the helpers `answerNode`, `guessSteps`, `hintLines` stay), `styles.css`; the guard's list is now empty | the 15 modules without micro lessons play to the end with the same stored result; no import of `renderQuiz` is left | opus (removal in shared code; review opus) | Medium: the old flow stores `passed` and `perfect` from the quiz. Same inputs, checked by test. |

Steps 2 and 3 are the ones he will notice most; after step 5 every screen with tap questions is in cards. Steps 6 to 10 are speaking. Step 13 closes it.

Per step the same safety rules as always: no `innerHTML` from stored or generated strings (the coach's text and his own answer go in as text nodes), nothing new in sync, the service worker caches no user data, the run kept on the device is checked on load like `knownRuns`.

## 6. Accessibility and motion

Unchanged from the flashcards design and binding for every new card: the heading of the back takes the focus after a turn when the focus was on the card; a live line says the result; every gesture has a button of 44 px; `prefers-reduced-motion` shows the back at once, without a timer and without waiting on an animation event. While a take runs, the card says so to a screen reader ("opname loopt") and "Klaar" is the one control.

## 7. Choices for Merijn

Only where he really has to choose. In plain Dutch, as they will be asked.

**Vraag 1. Oefentoetsen: wanneer zie je of je antwoord goed was?**
- **A. Meteen, per vraag (aanbevolen).** Je tikt, de kaart draait om en je ziet goed of fout en waarom. Daar leer je het meest van. Een toets waar je aan begonnen bent, gaat altijd verder waar je was: opnieuw beginnen om een slechte toets te laten verdwijnen kan dan niet.
- **B. Pas aan het eind, zoals nu.** Tijdens de toets schuift de kaart weg zonder om te draaien. Na de laatste vraag krijg je de uitslag en kun je elke vraag omdraaien voor het antwoord. Het strengst voor goud, maar je leert er minder van.
- **C. Meteen bij de gewone toetsen, pas aan het eind bij de eindtoets.** Alleen de toets waar goud aan hangt blijft streng.

**Vraag 2. Begrippen: wil je de woorden ook als stapel kaarten kunnen oefenen?**
- **A. Ja, erbij.** De lijst met zoeken blijft om iets op te zoeken. Daarnaast een knop "Oefen": woord op de voorkant, tik, betekenis op de achterkant, veeg naar de volgende.
- **B. Nee, de lijst is genoeg (aanbevolen voor nu).** De woorden komen al terug in de lessen en bij Ophalen.
- **C. Later beslissen.**

## 8. Doubts

1. **Review left halfway** (step 2) changes what is stored. It is better for him, but `applyDue` was written for one call per session; the count of rounds, the XP and the day's limit must be proved to be given once. If that turns out to be more than a small change, step 2 ships without it (leaving halfway stores nothing, as today) and it follows on its own.
2. **Leak 1 of choice A** (a why that helps with a later question) is argued, not measured. If the scores of the final test jump after the change, that is the sign, and C is the fallback.
3. **The round card** (step 6) has the most ways to go wrong: a turn while the recogniser is still closing, the wake lock, a phone call in the middle. The step is written so that the microphone code is not edited, but the e2e voice run on a real Samsung is the only real proof, and that is Merijn's phone.
4. **The conversation that moves on by itself** after two seconds is the one place where a card moves without his gesture. It keeps the pace of talking; under reduced motion it waits for the swipe. If it feels pushy, the swipe only.
5. **"Wereld nu" and the hard cases were read from the code**, not played to the end: no pack is live today and a case opens only after its module. Their rows in the inventory say "partly" on that basis.
6. **One module has no micro lessons yet** (29 Dec: only `pm.perform`, 16 lessons; the ten others without parts are announced and empty). Step 13 put its reading on cards too, one block per card. Splitting it is content work, outside this design.
7. **The glossary** stays a list by my reading of the rule (looking up is not a lesson or a question). If Merijn means it literally for every screen, question 2 A is the way.

## 9. For the builder of step 3 (after the review of steps 1 and 2)

1. Merijn chose B (24 Dec): a practice test shows its answers only at the end. Section 3.2 A and C, and `ui.testRuns`, fall away.
2. `cardRun` holds three fixed cards: intro, one pane for all questions, result. It stores nothing and scores nothing; the caller does.
3. Missing for B, in `flashquiz.js`: `silent` (with `once`): the first answer is reported, the card does not turn, buzz or show right or wrong, and the next one rises (`toNext`; after the last one `finish`). Leave `say()` silent about the result too.
4. In silent mode `markWrongOption`, `fc-right` and `markWrong` must not run, not even for the moment before the card leaves.
5. `onCard({ q, firstTry })` lacks the value he chose. Add `value`: the answer cards need it.
6. Missing in `cardrun.js`: cards after the result. Let `result` stay the third card and add `after`: a list of `(el) => heading`, filled on arrival like the result, each a card to swipe to. Show the missed ones first.
7. An answer card turns with `flipTo` and `backFace` (`result: 'wrong'` with his answer beside the right one). It is no new kind of card.
8. `lookBack: true` goes back through turned cards only. In a silent run nothing is turned, so leave it off until the result.
9. `onDone` runs before the result is on screen: store there, never in `result`. `close(exit)` and the phone's back show a waiting result first.
10. Stopping halfway stores nothing for a test ("afbreken telt niet"), so do not copy the background save of `due.js`.
11. "Klopt niet" goes in `quiet(q, face)`; on the front it calls `run.skip()`. A skipped question is in no result; count what was asked yourself.
12. "Heb je het gebruikt?" fits as it is: the plan is the intro card, and `open()` after his tap unlocks the way on.
13. A read card between two questions does not fit in the one pane. Use `reelPager` directly, as `lesson.js` does; do not stretch `cardRun` for it.
14. Move the screen from `TODO` to `CARDS` in `tests/cardsonly.test.js`. Compare old and new with random answers, as `tests/due.test.js` does.

**For the builder of steps 7 and 8 (after step 6):**

1. `round.js` holds one card in a `reelPager`: `.round-card` > `.fc` (host) > one `.fc-face`; `fill([...])` draws the next front. The microphone code did not change.
2. The take ends in `finish()`: it goes to `feedback` at once, with everything, and hands the card itself over as `params.card` (`el`, `host`, `top`, `height`). `feedback.js` turns it with `flipTo`. Nothing waits for the turn, so nothing can be lost in it. Keep that order.
3. `roundCard()` in `feedback.js` puts the card in `.round-stack`, in the same place and size (`--front-h`). Without `params.card` (the conversation) the back is there at once.
4. Step 7: put this card first in a pager and turn the boxes under it into the next cards; "Meer over deze ronde", `.turning` and `.round-stack` then go. The transcript, the four numbers and the player are on the back already.
5. A round is counted in `commit()`, on Next or on leaving a lesson's round; not by the turn. The phone's back presses `[data-back]`, also during the turn: keep one such button from the first moment.
6. Too short or a microphone clash: the card does not turn, buzzes, and its front says so. That is one branch at the top of `renderFeedback`.
7. During a take the card has `data-no-swipe`. The phone's back asks once (`quit.vpBack`, 5 seconds), the cross leaves at once.
8. The frames drill turns its card when he picks a structure (`fill(..., { turn: true })`); the clock runs on as before.
9. Step 8: `drillround.js` needs nothing new for the round itself; only its own card in the lesson. A double tap on Start is stopped on the round card (`DOUBLE_MS`): copy that where Start and Stop share a place.
10. Added in the review: buttons that come where Done was (Again, Skip, or Done itself when the thinking time runs out) take no tap in their first half second; do the same in step 8. The live text gets the room above Done (`keepInView`), a new question or twist scrolls the card back up (`toTop`). The live text is not a live region: a screen reader would talk into the microphone.
11. Known and left: after two slow backs in one take (more than 5 seconds apart, no tap in between) there is no history entry left, so a third back leaves the app instead of the round.

**From step 7 (built), for step 8 and the review:**

12. `feedback.js` is one `reelPager`, one thing per card: the round's card, rating, shadow overlap, pauses, pressure, follow-up, harder condition, coach, stronger version, compare, fillers, pace, voice, fix, the recording question, and the end card (records, say again, the two friend buttons, the way on). A card with nothing to show is left out. Rating, fix, recording question and stronger version turn on the tap; "Toch anders" turns rating and fix back. `done.js` is one card.
13. The round is counted once, by `commitRound` (core/round.js), when the screen is left by any way (the cleanup). From the end of the take it is in `state.ui.pendingRound` (device only, never synced); rating, coach, own fix, chosen fix and a corrected transcript are written into that record. An app closed on a card is counted at the next start by `recoverRound` (app.js, before the streak is checked), on the day of the take. It refuses a second count of the same `ts`. Added in the review: leaving the cards counts on the day of the take too, also after midnight; `reconcileStreak` waits while a round is pending; a switch of account and a restored backup count it first.
14. Nothing may count a round on its own again. A screen that goes on from here calls `commit()` and nothing else.
15. Known limits: until the app is opened again after a kill the round is not counted or synced, and the session's XP line is lost; a round counted at a start gives no toasts.
16. The second swipe on the last card goes on; the first `MOVE_MS` on it are ignored, so a fast series of swipes does not leave the screen.
17. The way on (`.round-next`) stands in the row of arrows of the last card, always in sight, and takes no tap in its first half second.
18. Step 8: the browser helpers in `e2e/deck.mjs` (`toCard`, `seeCard`, `goOn`, `rate`) walk the cards; only the card on top can be tapped.

**From step 8 (built), for step 9 and later:**

19. `voicePart` is a card of its own already: `section.voice-part` > `.fc` > one `.fc-face` (front or back). The back shows when there is a take, or when he said it out loud; "Record again" turns it back. In `spokencheck.js` it turns by itself: card 1 of the final recording needs no voice code, only the deck around it. There is no reel card there yet, so only the face turns and the page does not scroll up.
20. `piece: true` stores nothing and "Record again" clears the answers (unchanged). The part calls `onChange(done)`; unlock card 2 there.
21. What the design asked for a reply ("one small card per line") is built inside the one card: the line that comes rises and the answered turn flips to "answered"; earlier lines stay above it (they are readable after each answer, also with `earFirst`). No second card system.
22. `dropEarlyTaps(el, since)` in `flashcard.js` drops a pointer's tap in the first half second after buttons changed places; key presses pass. Use it for the situation's "Klaar" and the rating. `round.js` and `feedback.js` still have their own older copies.
23. A take that comes to nothing (too short, half an exchange) does not turn the card: it buzzes and the front says why.
24. Test files that drive a voice or drill card set `matchMedia` to reduced motion, else the back is there 510 ms later.
25. `tests/voicestored.test.js` holds what a part stores and when it is done; step 9 should keep it green unchanged.
26. On the deck, `.fc` inside the voice or drill card has no `perspective` (else Chrome paints icons and the take strip askew after the turn). The deck rules are `.reel-card ...`; step 9's deck needs the same if its card has another class. Browser steps wait for `.fc-back` and then 600 ms before they tap on it.

**From the review of step 8:**

27. A side belongs to what is on the card, not to `said`: after a too quiet take that he "said aloud", "Record again" and Record, the front with Stop must stay (`redo` stays on during the take). Test every way back to the front with a second take after it.
28. A voice part has no live message "Opname loopt": it would be spoken into the microphone that measures his pauses. The focus goes to Stop, and that is what a screen reader says. A reply keeps its live region for the lines. (`round.js` still says it once.)
29. `dropUrl()` also empties the audio player: a player that only loses its blob URL plays on under the next card.
30. A button that comes where another stood without a turn (microphone refused or taken, a failed decode) sets `swapped`. Browser steps wait 600 ms there too.
31. After "said aloud" without a take the quiet button reads "Zeg het nog eens".

**From step 11 (built): hard cases and "Wereld nu":**

32. There is no "Bevestig" button (3.7 says so): the swipe, the arrow or the arrow key confirms, stores and turns the card; the next one goes on. So the confirming gesture is taken by `beforeNext` (and by the arrow) and returns true while the card turns.
33. What happened stands on the back of its step. The next card says it again only when that back was not seen turning in this visit (reopened half way, or the story card of a finished case). A screen that moves content to a back has to think about the reload: the back of the step before is one swipe back, not on screen.
34. A card that turns both ways is `twoSides` in `flashcard.js` (tap or the quiet "Draai om"; only after the answer). A small card inside a deck card passes `inPlace: true` to it, else `flipTo` turns the whole deck card and scrolls it to the top.
35. A disabled button swallows the tap in Chrome: give closed options `pointer-events: none`, or "a tap turns" fails on most of the card.
36. A back of an ungraded choice takes `result: 'chosen'` (Ken idle, no colour). A test compares the shape of the back for every option of a step; keep it when the back grows.
37. A fake DOM test without reduced motion never gets the back (the timers are unref'd), and a loop that walks "while there is an arrow" then never ends. Set `matchMedia` first, and give such runs `--test-timeout`.
38. (Review.) A turn is over when the back has come in, not when it is in the page: `busy()` of `twoSides` holds until then, and a second swipe, key or arrow tap within half a second of the back does nothing. Without it a fast second swipe went past "Wat er gebeurde", which is said nowhere else in that visit.
39. (Review.) The questions of an "ask" step stand in the order of the front. The run stores them by letter, and by letter the stronger ones came first more often than not.
40. (Review.) A closed option that is right carries `markRightOption`: a word and a sign beside the colour. The XP of a news item stands at the top of the back of its last question; the line at the end of the item can be under the fold.

**From step 9: 1 to 6** (built, for step 10 and later)

1. `situation.js` uses `reelPager` directly, one deck per scene: scene, question, model, end card. The push-back adds two question cards and a result card behind the end card, and `skip` steps over the end card. A card that has something to store before the way on has `el.vpGo`; the small arrow calls it and `beforeNext` calls it, so a swipe and the arrow are the same act. Ticks are stored by that act (it was the "Check" button), a coach's grade when it arrives.
2. A rubric tick is a quiet toggle button (`.sit-rubric .btn`, `aria-pressed`), not the select-all body: `kindBody` grades, and the guard counts it as a question outside the card run.
3. `dropEarlyTaps` on a whole card also drops its arrows. Put it on the part that turned (`.fc`) when the arrows did not move. A browser step that taps right after a turn waits for it.
4. The final recording is two cards. While the take has turned card 1, `styles.css` hides the title, the instruction and the task (`.spoken-card:has(.fc-back)`), so the back starts at the top. `beforeNext` refuses while `voice.el` has `data-no-swipe`: after "said it out loud" the way on stays open during a new take.
5. The phone's back asks once during a take on both screens (`recLeave`), as in a round; step 10 can use the same text.
6. Tests of stored state were written against the old screens first, with the driver apart from the expectations (`tests/situationstored.test.js`). Do the same for the conversation.

**From the review of step 9:**

- Zero points are a choice: "Geen van deze" stands under the three points. Until something is chosen the way on is locked and hidden, so a swipe never stores (or overwrites) a score by accident.
- The turned card shows what was asked, whole, above his answer; the last push-back card also shows his first reply, because the points are about both. On the turned recording card "De opdracht" in the bottom row opens the task.
- "Nieuwe situatie" goes once he has pressed "Klaar", and a scene that arrives after he typed on is dropped.
- A late error of an earlier recognizer must not reset the running one: compare with the one that is running (`rec === own`).

**From step 10 (built): the live conversation**

1. `conversation.js` is one `reelPager`: the intro card (how, situation, speak or type, Start), then one card per line of the other person, added with `pager.add` when the line arrives. The line is spoken, and the microphone or field appears, when its card first lies on top. The last line (after four turns, or when the coach ends it) has no microphone; its button, the arrow and a swipe go to the feedback, where the round is counted and the coach's summary stands. The summary card of the design is that feedback deck: nothing about counting or the coach moved.
2. A card that moves by itself must know how he sent: a finger or mouse sends a `pointerdown` before the click, a key or a screen reader does not. Only after a finger or mouse is the focus taken off the card and the two seconds armed; any pointer, touch, wheel or key on the card, moving to another card, a text selection or reduced motion stops it. `document.activeElement` alone cannot tell this: Android gives a tapped button the focus.
3. The driver of a stored-state test may need one more step on a deck (the arrow to the next card). Run the final driver against the old screen once more, so "green on the old screen" is true of what is committed.
4. A test file with a fake `fetch` under the real SDK: a request starts a few ticks after the click, so a test that leaves one unwaited takes the next test's reply.
5. During the flush of the recognizer (after Send, up to 1.5 s) "Finish" is off; before, a tap there left the last answer out.

**From the review of step 10:**

- A take that is cut off (the arrow, another app, a microphone that fails) keeps its words, as on the situation screen: they stand on the card and he talks on, sends them or starts again; after a failure they stand in the field. "Finish" takes them along. Nothing is sent by itself.
- Whether a press was a hand's is only believed when it is sure: a pointer that was down for at least 10 ms and not in the exact middle of the button (a screen reader that sends a press does it there, at once). In doubt the card waits for his swipe. A browser step that wants the card to move by itself presses with `{ position, delay }`.
- The time before the next card comes grows with his words: two seconds, or one second plus a quarter of a second per word (`readMs`). It does not come by itself when the turned card has to be scrolled. The card says that the next one comes by itself, with a quiet "Stay on this card" beside it.
- `hold(card)` hides and rewrites, it never removes nodes: a finger that starts a swipe on a removed node loses its touchmove and touchend.
- Nothing is put in a live region while the microphone is open (item 28).
- After he has left, no request goes out: `runPartner` takes an abort signal, which also stops the SDK's own second try.

**From step 12 (built): the small screens**

1. The lesson deck can take a card in front of its own cards without touching the count: the opener is a card of the pager, not of `reelModel`. It is only there when the deck opens at its first card: opened further on (a stop of a lesson known from the level check) it would be marked seen without ever showing.
2. A lesson that is not a deck (12 lessons of `pm.perform` at level 2 and up) gets a deck of one card for the opener (`openerDeck`). The opener is marked seen when the reader goes past it, not when it is shown.
3. A value that is now stored at the tap breaks every handler that kept the old list: `realweek.js` added and deleted with the `events` it was drawn with, which would have thrown the reflection away. Read `app.state` again in each handler.
4. A fact typed after the tap (the note on the back) is stored on change, on Enter, when the page is hidden and in the screen's cleanup.
5. The listening exercise stores once, when the point is tapped. A correction after that stores again, and "no point" puts the earlier modifier back.
6. Five rating buttons in one row do not fit a card at 200 percent: let them wrap (`flex: 1 0 auto`), and keep 44 px wide at 360 px.
7. What is stored at the tap and put right after it is stored twice, so a sync can carry the first version to another device. The look back therefore has a moment (`reflection.ts`), and the later one wins in the merge.
8. A lock that waits for a "play" must also open on the "error" of the audio: a recording that cannot be read never plays.
9. The pager shows its swipe hint when a card or a lock changes. A deck without locks calls `lock(0, false)` once, or the first card has no hint.

**From step 13 (built): a lesson without micro lessons**

1. Only `pm.perform` still used the old flow. It is not on the "reel" list (`reelOn`), and must stay off it: `reelOn` also decides the level-up moment and the module cards on home, so switching it on would store a new level-up. The deck now runs for every lesson; `reelOn` only says whether a module has micro lessons.
2. Such a lesson runs as one part that exists only while it is played (`wholePart` in `core/reel.js`). It is recorded with `applyLesson`, once and whole (20 XP, nothing on a retake). `applyPart` would store `parts` and `again`.
3. Three things of the deck are left out for it, because each stores or promises something new: "Snap ik niet" (kept per micro lesson), the repeat card at the end, and the XP on a question card.
4. The line above the cards shows the steps (Guess, Read, Example, Check). A step he had is a way back. There is no trail: the deck opens at its first card and the cross leaves the lesson.
5. Two differences for him, both meant. The lesson counts when the last question is answered; before, it counted only after the list with answers and a second round of the misses. And a wrong tap counts: "Vorige vraag" took it back, a card cannot.
6. Record first, then build. `tests/lessonstored.test.js` was recorded with the old screen (all 16 lessons; right, wrong, with hints, a retake, half finished). A badge depends on the hour of the clock, so the test fixes the time zone.
7. The old question machine lives on as `tests/fixtures/oldquiz.js`, frozen: the tests of Ophalen and the practice tests compare with it. It is not in the app.
8. `partfinish.js` (the moment between two micro lessons) was reachable only through the old flow and is gone. So is the switch that turned a deck off (`DECK_OFF`): a deck with a fault can no longer be switched off per module, it has to be put right.
9. The browser scripts used that switch, so a large part of them tested a screen that only one module still showed. They now play the cards (`playDeck` in `e2e/smoke.mjs`), and `e2e/micro.mjs` plays a lesson in one piece at 360, 412 and 200 percent text.
10. **For the performance waves (branches `perf-w1` to `perf-w7`).** Their versions of `e2e/smoke.mjs` still play the old screen (`.pre-card` with "Verder", `.steps`, `.quiz-review`, `.reveal-btn`): take this branch's version and put only the changed lesson id and counts in. In `src/i18n.js` (from wave 3) keep the new chart strings and leave out the old quiz strings. From wave 1 `pm.perform.kpis` is no longer in `pm.perform`: use `pm.perform.dialogue` (it stays until wave 6; `smart` leaves earlier) in the step "a lesson that is not split", in the step "films" and as `WHOLE` in `e2e/micro.mjs`. `tests/lessonstored.test.js` was recorded with the 16 lessons as they are now: remove it with its fixture in wave 1 (`tests/wholelesson.test.js` keeps the rule with a lesson of its own). In wave 7, when `pm.perform` goes, those browser steps go too, or play a sample lesson.
11. A browser script that is a gate of the deploy can ask for something the app no longer has (`e2e/chart.mjs` and `e2e/swupdate.mjs` did). `tests/e2eimports.test.js` catches a name that is gone, not a screen that changed: after a change of shared screens, run every script of `pages.yml`.
