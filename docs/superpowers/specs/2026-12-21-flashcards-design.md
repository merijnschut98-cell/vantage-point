# Flashcards: questions that flip (deck, rework of the question card)

Date: 21 Dec 2026. Source: Merijn's eight requests and his decisions after the live pilot (eng.gridbasics, lesson "Balans en frequentie"), in `.superpowers/sdd/2026-12-21-deck/flashcards/decisions.md` with screenshots `shot-1..9.jpg`. Static mock: `.superpowers/sdd/2026-12-21-deck/flashcards/mock.html`.

This spec changes the question card of the deck (`2026-12-21-deck-design.md`, screen 4, and plan Task 7). It reverses the 21 Dec "no flip cards" answer on purpose (decisions.md). The rest of the deck stays as built: the trail, the sideways pager, the stack, the level-up and the read cards. So do the reel rules: no peeking, a question card locks the forward swipe until it is done, swiping back is always allowed, and every gesture has a button or a key.

Scope: only the lesson reel (`renderQuiz` with `inline: true`, the modules in `REEL_MODULES`). Due sessions, practice tests, level tests and lessons without parts keep today's quiz (`renderQuiz` without `inline`), and nothing in those paths changes.

## 1. Goals

1. **A question is a flashcard.** A right answer flips the card. The back shows the answer and why it is right, and on a first-try answer a happy Ken (request 1, request 4).
2. **A wrong answer stays on the card.** The card buzzes once, the wrong option gets a brick outline and a visible "Niet goed" label, and it can no longer be chosen. The learner keeps choosing until the answer is right (request 1).
3. **Half credit for a retry, a second chance at the end.** Right on the first try earns full XP; right after one or more wrong tries earns half. Every card that was not right on the first try comes back in one repeat series at the end of the whole lesson. Right in one go there earns the other half; needing more than one try there earns nothing extra (decisions).
4. **The card fits the phone.** Nothing is clipped. The options of the current question are on screen or one short scroll away inside the card, and no feedback from an earlier question pushes them down (request 3, request 7).
5. **Swiping is the natural way on.** Terug and Verder become small, quiet text links. A card never shows two Verder buttons (request 2, shot-8).
6. **Less on screen.** The "Goed" panel, the "Nog niet" panel, the recap of the previous answer and the overview card all go (requests 4, 5, 7). The end screen gets lighter (request 8).
7. **Typing works on a phone.** The answer field of an open question is as wide as the card and grows downward as the learner types (request 6).

Non-goals: no change to question content, question kinds, judging (`judge`, `grade`), hints, the spaced-review schedule (`scheduleRecall`, `firstTry`, `sure`), practice tests, level tests or due sessions.

## 2. The card states

The phone is 390 px wide. The card is the deck's top card: 16 px from the screen edge (`inset: 4px 8px` inside the 16 px screen padding), with 16 px padding inside, so the text column is about 326 px. Paper card (`--card`), hairline border, radius `--radius-lg` (10 px). Options use radius `--radius-sm` (3 px). In the frames below, `‹ Terug` and `Verder ›` are the quiet bottom row (section 2.8).

The header above the card shrinks so the card gets more height (request 3). The place line and the part bar's "4 van 5" share one line: `Het net van hoog naar laag · Gevorderd · 4 van 5`, with the bar under it. That saves about 40 px at 390 × 844.

### 2.1 Front (choice question)

```
 ┌──────────────────────────────────────┐
 │ Vraag 1 van 2                        │  small, muted
 │                                      │
 │ Ergens in Europa valt plotseling een │  question, 18px/1.3, weight 500
 │ grote centrale uit. Wat merk je als  │
 │ eerste in het hele Europese net?     │
 │                                      │
 │ ┌──────────────────────────────────┐ │
 │ │ De spanning in je stopcontact    │ │  option, 16px, padding 12, gap 8
 │ │ verdubbelt heel even             │ │
 │ └──────────────────────────────────┘ │
 │ ┌──────────────────────────────────┐ │
 │ │ De frequentie zakt een klein     │ │
 │ │ beetje onder de 50 Hz            │ │
 │ └──────────────────────────────────┘ │
 │ ┌──────────────────────────────────┐ │
 │ │ De netstations schakelen af      │ │
 │ └──────────────────────────────────┘ │
 │ ┌──────────────────────────────────┐ │
 │ │ De stroomprijs gaat omhoog       │ │
 │ └──────────────────────────────────┘ │
 │                Hint                  │  quiet, as today
 │──────────────────────────────────────│  hairline: the sticky row's top edge
 │ ‹ Terug                              │  Verder is hidden until the card is done
 └──────────────────────────────────────┘
```

| Element | nl | en |
|---|---|---|
| Counter (only when the micro lesson has 2 or more questions) | `Vraag 1 van 2` | `Question 1 of 2` |
| Kind label (best, all, gap, order, match) | as today (`kindBest` etc.) | as today |
| Hint | `Hint` | `Hint` |

The question and options sit at the top of the card. Nothing from an earlier question appears above them (the `.quiz-done-rows` recap goes). When four long options do not fit, the card scrolls inside itself (`overflow-y: auto`, as `.reel-card` does today). The sticky bottom row's hairline top border shows there is more below. No gradient fade is used.

### 2.2 Wrong try

The learner taps a wrong option. The card buzzes once (`deck-buzz`, section 4). The option gets a 2 px brick outline (`--bad`) and a label inside it, and turns `aria-disabled`. The other options stay live.

```
 ┌──────────────────────────────────────┐
 │ Vraag 1 van 2                        │
 │ Ergens in Europa valt plotseling …   │
 │ ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓ │  2px --bad outline
 │ ┃ De spanning in je stopcontact    ┃ │  text --muted
 │ ┃ verdubbelt heel even             ┃ │
 │ ┃ ✕ Niet goed                      ┃ │  12px, --bad, x icon
 │ ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ │
 │ ┌──────────────────────────────────┐ │
 │ │ De frequentie zakt een klein …   │ │  still live
 │ └──────────────────────────────────┘ │
 │   …                                  │
 │ ‹ Terug                              │
 └──────────────────────────────────────┘
```

| Element | nl | en |
|---|---|---|
| Label in the wrong option | `Niet goed` | `Not right` |
| Live region (polite) | `Niet goed. Kies een ander antwoord.` | `Not right. Pick another answer.` |

Kinds other than a single choice:
- **all, order, match** ("Controleer"): a wrong check buzzes the card and outlines the wrong parts in brick, using what `grade()` already returns: wrong ticks, `wrongAt` slots, `wrongLeft` pairs. The rest stays editable and the learner checks again. Outlined parts are not locked, because the learner has to move them.
- **gap, num**: a wrong check buzzes the card and outlines the field in brick. Its text stays selected so the next try replaces it.
- After the **second** wrong check of one of these kinds, a quiet `Laat het antwoord zien` / `Show the answer` link appears under the check button. Without it the learner could get stuck forever on a typed word. Using it flips the card to the "revealed" back (2.4), which earns 0 XP. The card joins the repeat series.
- A **single choice** always ends: once every wrong option is locked, only the right one is left.

The hint keeps today's behaviour: one per question, and it strikes one option. It does not change XP (`sure` stays false for spacing, as today).

### 2.3 Flipped back, right on the first try

A right tap marks the option with `--good` for 150 ms, and then the card flips (450 ms, section 4). The back replaces the front in the same card.

```
 ┌──────────────────────────────────────┐
 │ Vraag 1 van 2                 +2 XP  │  chip: --accent-dark, 14px, weight 600
 │                                      │
 │  [Ken      ]  Goed                   │  Ken cheer.webp 72px · heading 22px
 │  [cheer 72 ]                         │
 │ ──────────────────────────────────── │  hairline
 │ Wat merk je als eerste in het hele … │  question again, muted 14px, max 2 lines
 │                                      │
 │ De frequentie zakt een klein beetje  │  the answer, 16px, weight 600
 │ onder de 50 Hz                       │
 │                                      │
 │ Waarom                               │  label, 12px, muted
 │ Productie en verbruik lopen in heel  │  the why, 16px reading text
 │ Europa via één frequentie gelijk; …  │
 │                                      │
 │──────────────────────────────────────│
 │ ‹ Terug                    Verder ›  │  Verder appears: the card is done
 └──────────────────────────────────────┘
```

| Element | nl | en |
|---|---|---|
| Heading | `Goed` | `Right` |
| XP chip | `+2 XP` (see 3) | `+2 XP` |
| Why label | `Waarom` | `Why` |
| A passed lesson (replay) | no chip | no chip |

The back stays paper with a 1 px petrol border (`--accent`). Ken is static: the flip is the motion, so the deck rule "one moving thing per moment" holds. With the guide off, Ken's slot collapses and the heading starts at the left edge.

For the guess-back question (`#p`, last part), the back body is today's `guessSteps` (your guess, your answer now, the right answer) in place of the plain answer.

### 2.4 Flipped back, right after one or more tries

Same layout. Ken sits (`sit.webp`, calm), and the heading says which try it was. A line tells the learner the card comes back.

```
 ┌──────────────────────────────────────┐
 │ Vraag 1 van 2                 +1 XP  │
 │  [Ken sit 72]  Goed, in poging 2     │
 │ ──────────────────────────────────── │
 │ Wat merk je als eerste in het hele … │
 │ De frequentie zakt een klein beetje  │
 │ onder de 50 Hz                       │
 │ Waarom                               │
 │ Productie en verbruik lopen …        │
 │                                      │
 │ ↻ Deze kaart komt aan het eind van   │  14px, muted, repeat icon
 │   de les nog één keer terug.         │
 │ ‹ Terug                    Verder ›  │
 └──────────────────────────────────────┘
```

| Element | nl | en |
|---|---|---|
| Heading | `Goed, in poging ${n}` | `Right, on try ${n}` |
| XP chip | `+1 XP` | `+1 XP` |
| Comes-back line | `Deze kaart komt aan het eind van de les nog één keer terug.` | `This card comes back once more at the end of the lesson.` |
| Revealed (2.2) heading | `Het antwoord` | `The answer` |
| Revealed: chip | none | none |

The border is the hairline, not petrol. Brick never appears on a back: brick means "this option is wrong", and a back is never wrong.

### 2.5 Open question (today's faded example), front and back

Today the faded example is a read card with a fixed 3-row textarea and "Laat het antwoord zien" (shot-3). It becomes a flashcard. It is still the example card of its micro lesson, with the same place in the reel and the same gate.

Front:

```
 ┌──────────────────────────────────────┐
 │ …onbalansprijs wordt negatief: wie   │  the example text (scrolls with the card)
 │ stroom afneemt, krijgt betaald.      │
 │ Tegelijk ziet een regionale          │
 │ netbeheerder dat een batterij …      │
 │                                      │
 │ Is die batterij voor het lokale net  │  the ask, 16px weight 600
 │ goed of slecht nieuws, en wat vraag  │
 │ je?                                  │
 │ ┌──────────────────────────────────┐ │  textarea: width 100%, box-sizing border-box
 │ │ Jouw zet, in één zin…            │ │  starts at 2 rows, grows downward with the text
 │ │                                  │ │  resize: none (no corner handle)
 │ └──────────────────────────────────┘ │
 │ ┌──────────────────────────────────┐ │
 │ │            Draai om              │ │  .btn-ghost (quiet outline), full width, 48px
 │ └──────────────────────────────────┘ │
 │ ‹ Terug                              │
 └──────────────────────────────────────┘
```

The textarea uses `field-sizing: content` where the browser supports it. Elsewhere a JS fallback runs on `input`: `style.height = 'auto'`, then `scrollHeight`. It has `min-height` of 2 lines and no `max-height`: the card scrolls instead. On focus and on every new line it calls `scrollIntoView({ block: 'nearest' })`, so the phone keyboard never covers the line being typed. `Draai om` works with an empty field too: a learner who has no idea may still look.

Back:

```
 ┌──────────────────────────────────────┐
 │ Jij schreef                          │  12px muted label (only when not empty)
 │ Goed nieuws als hij rond de middag … │  his text, 14px, as textContent
 │ ──────────────────────────────────── │
 │ Zo zou je het kunnen zeggen          │  12px muted label
 │ Slecht nieuws als hij om 18:00 laadt │  the model answer (ex.reveal), reading text
 │ in een avondpiek; vraag wanneer hij  │
 │ laadt en wie dat stuurt.             │
 │                                      │
 │ Had je dit ook, ongeveer?            │  16px weight 600
 │ ┌───────────────┐ ┌────────────────┐ │
 │ │      Ja       │ │ Nog niet       │ │  two .opt buttons, side by side
 │ └───────────────┘ │ helemaal       │ │
 │                   └────────────────┘ │
 │ ‹ Terug                              │  Verder appears after a tap
 └──────────────────────────────────────┘
```

After the self-grade, the two buttons give way to a short result line with the XP chip:
- `Ja`: `Goed zo.` with `+2 XP` and Ken cheering (72 px, as in 2.3).
- `Nog niet helemaal`: `Lees het nog eens rustig.`, `+1 XP` and the comes-back line from 2.4. Ken sits.

| Element | nl | en |
|---|---|---|
| Placeholder (kept) | `Jouw zet, in één zin…` | as today (`lessonWhatNextPh`) |
| Flip button | `Draai om` | `Turn over` |
| His text label | `Jij schreef` | `You wrote` |
| Model label | `Zo zou je het kunnen zeggen` | `One way to put it` |
| Self-grade question | `Had je dit ook, ongeveer?` | `Did you have roughly this?` |
| Yes | `Ja` | `Yes` |
| Not quite | `Nog niet helemaal` | `Not quite` |
| After yes | `Goed zo.` | `Nice.` |
| After not quite | `Lees het nog eens rustig.` | `Read it once more, slowly.` |

The open card's id is `${lesson.id}#x${partIndex}`: a new `x` namespace, never spaced and never in a practice test. The typed text is **not stored**, as today. It lives in the DOM for the back and is gone when the reel closes.

### 2.6 Pre-question ("Gok, ook als je het niet weet")

**Decision: it flips, it earns no XP and it never joins the repeat series. The back shows the guess, not the answer.**

Why:
- The pre-question is a guess *before* teaching. Its value is the pretesting effect: a committed guess makes the lesson's answer stick, whether the guess was right or not. Buzzing or marking it wrong would punish not knowing, which is exactly what the card asks the learner to risk ("Gok, ook als je het niet weet").
- Its feedback already exists and is delayed on purpose: the guess-back card (`#p`) in the last micro lesson shows guess, now and right answer side by side (`guessSteps`). Revealing the answer on the pre card would make that card trivial and remove the "gap is the lesson" moment.
- The repeat series is for answers that were *taught and still missed*. A pre guess was never taught. A wrong guess-back card (`#p`) *was* taught, so that one does join the series like any other card.
- It flips so the whole deck feels like one kind of object: tap and the card turns. The same gesture, the same motion and the same Verder.

Front: as today (shot-7), with the counter when there are 2 or more pre questions. Back:

```
 ┌──────────────────────────────────────┐
 │ Jouw gok                             │  12px muted label
 │ De spanning in je stopcontact        │  16px weight 600
 │ verdubbelt heel even                 │
 │                                      │
 │ Hou hem vast. Aan het eind van de    │  reading text, muted
 │ les kom je erop terug.               │
 │ ‹ Terug                    Verder ›  │
 └──────────────────────────────────────┘
```

| Element | nl | en |
|---|---|---|
| Label | `Jouw gok` | `Your guess` |
| Line | `Hou hem vast. Aan het eind van de les kom je erop terug.` | `Hold on to it. You'll come back to it at the end of the lesson.` |

No Ken (the lesson's one Ken peek is on the first read card), no chip, no brick, no buzz. A numeric pre-question flips on `Gok` / `Guess` (today's `quizNext` button on that card, relabelled).

### 2.7 The repeat series card

See section 5 for the flow. Front, first card of the series:

```
 ┌──────────────────────────────────────┐
 │ Herhaling · kaart 1 van 3            │  small, muted
 │ Deze kaarten gingen niet in één keer │  14px muted, first card only
 │ goed. Nu in één keer goed: +1 XP.    │
 │                                      │
 │ Op een zonnige zondag maken de …     │  the question as in 2.1
 │ [options in a new shuffled order]    │
 │ ‹ Terug                              │
 └──────────────────────────────────────┘
```

Backs:
- **Right in one go:** Ken cheering, `Goed`, chip `+1 XP erbij` / `+1 XP more`.
- **After a retry:** Ken sitting, `Goed, in poging ${n}`, the muted line `Deze keer geen extra XP.` / `No extra XP this time.` There is no chip.
- **A card with no XP at stake** (a lesson replay, see 5.5): the `Goed` heading only, with no chip and no line.

| Element | nl | en |
|---|---|---|
| Header | `Herhaling · kaart ${k} van ${n}` | `Once more · card ${k} of ${n}` |
| Intro (first card, XP at stake) | `Deze kaarten gingen niet in één keer goed. Nu in één keer goed: +1 XP.` | `These took more than one try. Right in one go now: +1 XP.` |
| Intro (replay, no XP) | `Deze kaarten gingen niet in één keer goed. Nog één keer.` | `These took more than one try. Once more.` |
| Top-up chip | `+1 XP erbij` | `+1 XP more` |
| No top-up | `Deze keer geen extra XP.` | `No extra XP this time.` |

### 2.8 The quiet bottom row (request 2)

`.reel-row` keeps its sticky place at the card's bottom but loses the chunky button.

```
 │──────────────────────────────────────│  1px hairline, the row's top edge
 │ ‹ Terug                    Verder ›  │  44px tap targets, 14px, weight 500
 └──────────────────────────────────────┘
```

- Both are text buttons: `--accent-dark`, no fill, no border, no lip, at least 44 × 44 px tap area. Row height is 44 px plus 8 px padding, where today it is 56 + 28 px.
- `Verder ›` sits on the right with the `chevron-right` icon. It is hidden while the card is locked and appears when the card is done. On a question card that holds several questions, `Verder` after a flip moves to the next question in the same card (today's `beforeNext` hook), and swiping does the same.
- There is never a second Verder inside the card. The answer sheet's chunky button goes (section 8).
- The first read card's peek line stays, and points to the swipe: `Veeg de kaart naar links, of tik op Verder.`
- The done card and the level-up keep their one chunky primary button. Those are endings, not pages.

## 3. XP

Today a lesson gives 20 XP: 15 shared over its micro lessons (`partXp`, about 3 each) and a 5 XP bonus when the whole lesson is done. The decisions give each **card** a value, so the per-card amounts have to be whole numbers with a whole half. Recommended (option A in the open questions): every card is worth 2 XP, half is 1.

| What happens | XP | Joins repeat series | `firstTry[id]` (spacing) |
|---|---|---|---|
| Choice or kind question, right on the first try | **2** | no | true |
| Right after one or more wrong tries | **1** | yes | false |
| gap, num, all, order or match: "Laat het antwoord zien" after 2 wrong checks | **0** | yes | false |
| Open card, self-graded `Ja` | **2** | no | not recorded (`#x` is never spaced) |
| Open card, `Nog niet helemaal` | **1** | yes | not recorded |
| Pre-question (guess) | 0 | never | not recorded (as today) |
| Guess-back card (`#p`) | as any card: 2 / 1 / 0 | as any card | as today |
| Repeat series: right in one go | **+1** (the other half) | (done) | unchanged |
| Repeat series: after a retry, or revealed | +0 | (done) | unchanged |
| Hint used, then right first try | 2 (hint does not change XP) | no | true; `sure` false, as today |
| Lesson bonus, when the last micro lesson completes | **5** (unchanged) | n/a | n/a |
| Any card in a lesson already passed (replay) | 0 | series runs as practice (5.5) | as today (`scheduleRecall` rules) |
| A micro lesson already done, revisited before the lesson is passed | 0 | no | not recorded |

When a micro lesson's last card is done, its card XP is credited in one go, as today: `applyPart` with `xp = Σ card XP` in place of `partXp(n, i)`. The first time only, and not after `passed`, as today. The per-card chip shows what was earned. The old "+3 XP" strip at the top of the next card goes (section 8). A badge or goal-reached line from `applyPart` still shows as one quiet line at the top of the next card.

A pilot lesson has 8 to 12 question cards plus 0 or 1 open card. Under A, a perfect lesson gives 2 × 9..13 + 5 = **23 to 31 XP**, where today it gives 20. Option B keeps 20 exactly. Each micro lesson's 3 XP is scaled by `units / (2 × cards)` (first try = 2 units, retry = 1 unit), rounded half up, and the repeat series credits the difference when it recomputes. The cost of B is chips that cannot show honest whole numbers per card. So under B the chip reads `Volle XP` / `Halve XP` without a number. A is recommended: whole numbers on every card, and the XP economy is a counter, not a currency (goals 20/30/50 a day stay reachable).

Lessons outside `REEL_MODULES` keep 20 XP as today. After the pilot, `REEL_MODULES` becomes every split module (deck plan Task 10). Unsplit lessons stay at 20.

## 4. Motion

All new CSS lives in one block, `/* Deck flashcard */`, placed after `/* Deck pager */` and **before** `/* ---- v16 flair`. It follows the deck motion rules (deck plan, Global Constraints) and the guards in `tests/brand.test.js`, `tests/motion.test.js` and `tests/reelpager.test.js`:
- Keyframes are named `deck-fc-*` or `deck-buzz`. No name contains `shake` or `pulse`.
- There is one easing, `cubic-bezier(.2,.8,.2,1)` (decelerating), the only `cubic-bezier` allowed in the deck blocks. None appears after the flair marker.
- No `forwards` and no `both`. Every class rests at its end state on the rule itself, and the keyframes animate *from* the start. So the global reduced-motion rule (`* { animation: none !important }`) leaves the end state.
- Only `transform` and `opacity` move. No loops. Radius stays at 14 px or less (10 px card, 3 px option).
- JS never waits for `animationend`. Timers check `reducedMotion()` (`src/ui/motion.js`) and go straight to the end state.

| Moment | Class | Keyframes | Duration (token) | What moves |
|---|---|---|---|---|
| Right option confirmed | `.opt.fc-right` | none (border transition) | 150 ms (`--motion-fast`) | border to `--good`, background `--good` 12% |
| Flip, first half | `.fc-face.fc-out` | `deck-fc-out`: from `rotateY(0)` (rule rests at `rotateY(90deg)`) | 225 ms | the front turns edge-on |
| Swap | (JS `setTimeout(225)`, skipped under reduced motion) | n/a | n/a | the front leaves the DOM, the back enters |
| Flip, second half | `.fc-face.fc-in` | `deck-fc-in`: from `rotateY(-90deg)` to rest | 225 ms (total flip 450 ms, the deck's 450) | the back turns face-on |
| XP chip | `.fc-xp` | `deck-fc-xp`: from `translateY(8px)`, opacity 0 | 260 ms (`--motion-base`) | the chip rises with the arriving back |
| Wrong try | `.fc-buzz` on the card body (`.fc`) | `deck-buzz`: 0 → −6px → 5px → −3px → 2px → 0 (translateX) | 260 ms (`--motion-base`), decelerating easing so the swings shrink and slow | one short horizontal buzz |
| Wrong option outline | `.opt.fc-wrong` | none (border transition) | 150 ms | 2 px `--bad` border; text to `--muted` |
| Next question in the same card | `.fc.card-rise` | existing `deck-card-rise` | 450 ms | the new front rises |
| Open-card result line | `.fc-result` | `deck-fc-xp` | 260 ms | rises once |

The perspective (`perspective: 1200px`) sits on the card body `.fc`, and `transform-origin: 50% 50%`. The half-flip-and-swap approach was chosen over a two-faced `backface-visibility` card. Only one face exists in the DOM at a time, so a screen reader never meets the hidden face. Focus cannot land on it. The faces' different heights never stretch the card, and iOS Safari's backface bugs do not apply.

**Reduced motion** (`prefers-reduced-motion: reduce`):
- **Flip becomes a crossfade.** No timer: JS swaps the faces at once and gives the back `.fc-fade` (`deck-fc-fade`: from opacity 0, 150 ms). That one rule is allowed past the global kill with a selector that outranks `*`, inside the reduced-motion media query: `@media (prefers-reduced-motion: reduce) { .fc .fc-face.fc-fade { animation: deck-fc-fade 150ms cubic-bezier(.2,.8,.2,1) !important; } }`. If that ever fails, the end state is simply there.
- **Buzz becomes the brick outline alone.** `deck-buzz` is killed by the global rule; the outline and the "Niet goed" label carry the meaning.
- The XP chip, the card rise and the result line show at their end state.

The Ken painting does not move on a back (static `guide(..., { motion: '' })`).

## 5. The repeat series

### 5.1 What goes in

Every card answered in a micro lesson's first run (the lesson not yet passed) that ended at 1 or 0 XP: right after a retry, revealed, or open `Nog niet helemaal`. The ids are stored when the micro lesson completes (section 6), so leaving the lesson halfway and finishing days later keeps them. The series is the stored list minus the cards already settled, in lesson order.

### 5.2 Where it sits

```
… → quiz (last micro lesson) → [again] → done (the lesson view)
```

`reelCards` gets one new card kind, `again`, between the last `quiz` card and `done`, for any lesson with questions. It is gated like a quiz card. When the series is empty on entry, the pager skips it in both directions. Forward from the last quiz goes to `done`, and back from `done` goes to the last quiz. This is a `skip(i)` predicate passed to `reelPager`, checked in `next()`, `prev()` and the swipe. Like the quiz card, the `again` card hosts its questions one after another, each a flashcard. After each flip, Verder or a swipe brings the next question. After the last one the card unlocks and the next swipe goes to the done card.

The lesson is passed, and the 5 XP bonus is credited, when the last micro lesson completes, as today, before the series. So leaving during the series never costs the lesson.

### 5.3 How it plays

- Header `Herhaling · kaart k van n`. The intro line appears on the first card only (2.7).
- **Options are shuffled** for every series card, by a shuffle that differs from the lesson's order where possible (it reshuffles up to 3 times while the order is unchanged). Order questions shuffle their pool, match questions their right column. gap and num have nothing to shuffle.
- Same mechanics as the lesson: buzz, outline, lock, keep choosing, flip. "Laat het antwoord zien" appears after 2 wrong checks.
- Right in one go: `+1 XP erbij`, credited **at once**, one save per card (`applyTopUp`, section 6). After a retry or a reveal: no XP. The card is settled either way and never comes back in a series again.
- Open cards in the series: the same front (an empty field) and back. `Ja` gives +1, `Nog niet helemaal` gives 0.

### 5.4 Leaving mid-series, resuming

Every answered series card is saved at once, so nothing earned is lost. The next time the lesson opens, `trailModel` sees a passed lesson with pending cards. It adds a stop after the last micro lesson:

| Element | nl | en |
|---|---|---|
| Stop title | `Herhaling` | `Once more` |
| Stop sub line | `${n} kaarten` | `${n} cards` |
| Button | `Verder met de herhaling` | `Continue the repeat` |

The stop is `now` (petrol ring, Ken next to it), and the button opens the reel at the `again` card. When nothing is pending, the stop is not shown.

### 5.5 Lesson replay

A replay is a lesson already passed and opened again from the trail (`Begin`). Cards flip and buzz as usual. No card shows an XP chip (as today: "De XP kreeg je de eerste keer"). The series at the end holds:
- the cards still **pending** from the first run (5.4). These still earn `+1 XP erbij`, because the learner never had that chance;
- the cards missed **in this replay**. These are practice: there is no chip, and the intro reads `… Nog één keer.` They are kept in memory only and never stored.

### 5.6 The done card after the series

The lesson view gets one XP line for the whole lesson as played this time: the sum of the micro lessons' card XP, the bonus and the top-ups, for example `+27 XP`. On a replay it shows `lessonRetake` as today. See item 8 (section 7).

## 6. Data and storage

No new table, no new column, no migration. Everything lives in the existing lesson record `state.courses[subject].lessons[lessonId]`, which already syncs to Supabase under the existing row-level security (RLS) policies. RLS is unchanged.

### 6.1 New field `again`

```js
lessons[lessonId].again = {
  q:    ['eng.gridbasics.balance#r3', 'eng.gridbasics.balance#x2'], // cards not right first time, first run, in lesson order
  got:  ['eng.gridbasics.balance#r3'],                              // settled in a series with +1 XP
  lost: [],                                                         // settled in a series without XP
}
// pending = q − got − lost
```

- **Written by** `applyPart` (first run only: `!before.passed && !old`). It appends this micro lesson's 1- and 0-XP card ids to `q`, deduped.
- **Written by** new `applyTopUp(state, { subject, lessonId, qid, ok }, today, now)`. It does nothing unless `qid` is pending. With `ok`, it adds `qid` to `got` and credits 1 XP through `countPart` (XP and streak, not a round). Otherwise it adds `qid` to `lost` and credits nothing. It returns `{ state, xp }`.
- **Never written** on a replay, and never for pre guesses.
- The part record (`parts[pid] = { ts, ok }`) is unchanged. `ok` stays "every question right first time, no hint" (`isPerfect(firstTry, sure)`).

### 6.2 Validation on load (stored data is untrusted)

New `cleanAgain(v)` in `src/core/micro.js`, used by `cleanLessonParts` (`src/core/storage.js`) and by `mergeLesson` (`src/core/sync.js`):
- `v` must be a plain object, or the field is dropped. Only `q`, `got` and `lost` are kept. Any other key is dropped.
- Each is an array of strings matching `^[a-z][a-z0-9._-]{0,80}#[rcpx]\d{1,3}$`. Anything else is dropped. Each list is deduped and capped at 24 entries (the largest pilot lesson has 15 cards).
- `got` and `lost` are filtered to members of `q`. An id in both keeps `got` (the earned XP stands).
- An empty result (`q` empty) removes the field.
- At use time, ids that are not among the lesson's current questions (`partQuizFor` over all parts, plus `#x`) are ignored, because content may have changed. They stay stored and harmless until the record is cleaned.
- The strings are only compared as ids. They are never put into the DOM.

### 6.3 Sync merge

In `mergeLesson`: `q = union`, `got = union`, `lost = union − got`, all passed through `cleanAgain`. A card settled on either device stays settled.

Accepted edge: two devices offline could each top up the same card before they sync. XP is merged by `max` (sync.js), so the account gets at most one top-up's worth of XP, never two.

Old clients (`tests/micro-oldclient.test.js`) pass `again` through untouched in `cleanLessonParts` (`...rest`). Their `mergeLesson` keeps one side's `again` (`{...b, ...a}`). The worst case is a card that shows once more in a series, so the decision is no version gate.

### 6.4 Sizes

At most 3 × 24 ids of at most 88 characters per lesson record. In practice each lesson adds 0 to 5 ids, about 200 bytes, to the synced JSON.

## 7. Item 8: the end screen ("Het uitzicht vanaf hier")

Today `lessonView` (`src/ui/lessonview.js`, called from `doneView` in `src/ui/lesson.js`) stacks the following: the mountain with the route dots and Ken, `Alle 5 delen gelopen`, the heading, the gist, the XP line (`+3 XP · +5 bonus`), every celebration line (medal, title, badges, goal), the place line, the next-lesson button, `Terug naar de cursus`, and a More fold.

Recommended (open question 3, option A):

| Keep | Cut | Fold into More |
|---|---|---|
| The mountain, route dots and Ken (hero capped at 40vh on a phone) | `viewWalked` ("Alle 5 delen gelopen": the dots say it) | `lessonComesBack` line |
| Heading `Het uitzicht vanaf hier` | The gist (it opened the lesson on its first card) | Situation, say-it, explain-back and plan, as today |
| One XP line for the whole lesson: `+27 XP` (5.6) | The place line (the header and trail say it) | |
| At most **one** celebration line: the biggest item (medal or title). Badges and the goal ring go quiet: still stored, shown on home and in the badge sheet | Second and later celebration lines | |
| One primary button (`Volgende les: …`) and the quiet `Terug naar de cursus` | `guessCard` ("Je gokken aan het begin"): the guess-back card's flip already shows guess, now and right | |

The result is the hero, then four lines (heading, XP line, at most one celebration line, button), then a quiet link and the More fold. The level-up moment (`levelUpStep`) is unchanged.

## 8. Removed

| What | Where | Replaced by |
|---|---|---|
| Per-question "Goed" panel (teal sheet, Ken, chunky Verder, burst) | `answerSheet` and `showSheet` in `src/ui/quiz.js`; `.answer-sheet*` and `deck-q-sheet-in` in the `/* Deck question */` CSS block; i18n `sheetRight` | the flipped back (2.3, 2.4) |
| "Nog niet" panel (brick sheet, why, `Nog een keer`) | the same; `sheetWrong`; the use of `reelAgain` on the card | buzz, outline and lock on the front (2.2) |
| Recap of the previous answer above the next question | `doneRow`, `rows`, `.quiz-done-rows` prepend in `draw()`, `showLatest` in `lesson.js` | nothing: every question starts at the top of a clean card |
| Overview card (check lines and an empty card, shots 4 and 9) | the inline `phase === 'done'` card in `draw()`; `quizRecap` for a done part's question card | a done part's question card shows its questions fresh as **practice**: ungated, no XP, nothing stored |
| Re-pass of misses inside a micro lesson (`continueQuiz` loop, `quiz-again` line) | inline path of `renderQuiz` | retry on the same card plus the repeat series |
| "+3 XP" strip on the next card | `stripNode` XP line in `lesson.js` | the chips on each back; badge and goal lines stay |
| Chunky Verder in the reel row | `.reel-row .reel-next.btn-chunky` | quiet `Verder ›` (2.8) |
| Fixed 3-row example textarea and `Laat het antwoord zien` | `exampleContent` faded branch | the open flashcard (2.5) |
| `trailDone` XP figure | `trailDone` in `lessontrail.js` and i18n | `Klaar` / `Done` without a number (card XP varies) |

Non-inline `renderQuiz` (review card, `quizReview`, `quizClean`, `quizRetry`, `quizAgain`) stays for due sessions and tests.

## 9. Accessibility

- **Flip.** The front is replaced, not hidden, so there is no `inert` or `aria-hidden` bookkeeping. The back's root is `role="group"` with `aria-labelledby` set to its heading. The heading has `tabindex="-1"` and holds the result and the chip: `Goed +2 XP`, read as "Goed, plus 2 XP". When focus was inside the card (keyboard or screen reader), focus moves to that heading with `preventScroll`. On touch, focus is not moved (no scroll jump), and a polite live region in the card says the same text once.
- **Wrong try.** The option gets `aria-disabled="true"` (not `disabled`, so focus stays on it and is not lost) and a visible label `✕ Niet goed` inside the button, part of its accessible name. Clicks on it do nothing. The polite live region says `Niet goed. Kies een ander antwoord.` The brick outline is never the only cue: the label and the icon carry it too (WCAG 1.4.1).
- **Keyboard.** Tab reaches the options, the hint, `Draai om`, the self-grade buttons and the bottom row. Enter or Space answers. ArrowRight and PageDown go forward after a flip, as today (`beforeNext` moves to the next question in the card). ArrowLeft and PageUp go back. On a locked card, ArrowRight shows `Beantwoord eerst de vraag` once, as today.
- **Contrast.** The `--bad` outline is at least 3:1 on `--card` in both themes (non-text contrast). The label text `--bad` on `--card` meets 4.5:1 (already tested in `brand.test.js`). The chip `--accent-dark` on `--card` is 4.5:1 or more.
- **Textarea.** It keeps `aria-label` = the ask. The auto-grow never steals focus.
- **Reduced motion.** Section 4: a crossfade and the outline only, with no timers.
- **Ken.** Ken stays `alt=""` (decoration). With the guide off, nothing is left where he stood.

## 10. Security

- **No innerHTML from stored or typed strings.** Every new node is built with `h()` (textContent). The open answer's text is shown on the back as a text node. Question, answer and why come from bundled content, not from storage.
- **No new data leaves the device**, apart from the `again` ids (question ids from bundled content, no free text). The typed open answer is never stored or synced. It is not logged anywhere.
- **Stored fields are validated on load** (`cleanAgain`, 6.2) and on merge (6.3). They are capped, format-checked, and used only as set keys.
- **Supabase:** no new table, column or policy. The progress row's JSON grows by about 200 bytes per lesson. RLS is unchanged.
- **Service worker:** no new cached user data. If a new Ken pose is ever added, it is a static asset in `SHELL`. The mock is under `.superpowers/` and never served.
- **No secrets** in the client.

## 11. Files that will change

| File | Change |
|---|---|
| `src/core/course.js` | `startCards`, `answerCard`, `revealCard` (a per-card state machine: `tries`, `ok`, `revealed`, `xp`); `cardXp(tries, revealed)`; `applyPart` takes `cardXp` and `misses` (XP = sum; `again.q` append); new `applyTopUp`; `seriesOf(rec, questions)` gives the pending cards |
| `src/core/micro.js` | `CARD_XP = 2`, `CARD_HALF = 1`, `cleanAgain`, `pendingAgain(rec)` |
| `src/core/storage.js` | `cleanLessonParts` also cleans `again` |
| `src/core/sync.js` | `mergeLesson` merges `again` |
| `src/core/reel.js` | card kind `again` (gated) before `done`; `reelCards` adds it when the lesson has questions |
| `src/ui/flashcard.js` (new) | `flashcard(app, { front, onRight, ... })`, `flip(el, back)`, `buzz(el)`, `backFace(app, { kind: 'right'|'retry'|'revealed'|'guess'|'open'|'series', ... })`, `autoGrow(textarea)`, `shuffleNew(list, seedOrder)` |
| `src/ui/quiz.js` | inline path rebuilt on `flashcard.js`; `answerSheet`, `showSheet`, `doneRow`, inline `phase === 'done'` card and `quizRecap` removed; non-inline path untouched |
| `src/ui/lesson.js` | pre card flips (`preNodes`); faded example becomes the open flashcard; `again` card (build, gate, skip); quiet reel row; `showLatest` and the XP strip removed; done parts are practice; lesson XP sum for the done card; `doneView` lighter inputs (no `guessCard`) |
| `src/ui/reelpager.js` | optional `skip(i)` predicate honoured by `next`, `prev` and the swipe |
| `src/ui/lessontrail.js` | `Herhaling` stop when pending > 0; `trailDone` without a number |
| `src/ui/lessonview.js` | item 8 cuts (section 7) |
| `src/i18n.js` | new keys in nl and en (below); `sheetRight` and `sheetWrong` removed; `trailDone` changed |
| `styles.css` | `/* Deck flashcard */` block; `/* Deck question */` sheet rules removed; `.reel-row` quiet; `.fc-open textarea` rules; header line merge |
| `sw.js` | bump `CACHE` |

New i18n keys (same key in nl and en): `fcCount(k, n)`, `fcWrong`, `fcWrongLive`, `fcRight`, `fcRightTry(n)`, `fcWhy`, `fcComesBack`, `fcAnswer`, `fcReveal`, `fcTurn`, `fcYouWrote`, `fcModel`, `fcSelfAsk`, `fcYes`, `fcNotQuite`, `fcYesLine`, `fcNotQuiteLine`, `fcGuessLabel`, `fcGuessLine`, `fcGuessBtn`, `againHead(k, n)`, `againIntro`, `againIntroPractice`, `againMore`, `againNone`, `trailAgain`, `trailAgainSub(n)`, `trailAgainGo`, `xpChip(n)` (`+${n} XP`).

## 12. Tests (a planner can turn each line into a task step)

Unit (`node --test`, `tests/fixtures/fakedom.js`):

1. `course.test.js`, card machine: right first try gives `xp 2, firstTry true`. Wrong then right gives `xp 1, firstTry false, tries 2`. Revealed gives `xp 0`. A pre card never produces XP or a miss.
2. `course.test.js`, `applyPart` with card XP: the first run credits Σ and appends the misses to `again.q`. A second run of the same part credits 0 and leaves `again` unchanged. A passed lesson credits 0 and leaves `again` unchanged. The bonus is still 5 on the last part.
3. `course.test.js`, `applyTopUp`: pending plus `ok` gives +1 and `got`. Pending without `ok` gives 0 and `lost`. Calling it again for the same id gives 0, with no change. An id not in `q` gives 0, with no change.
4. `micro.test.js`, `cleanAgain`: a non-object is dropped; unknown keys are dropped; a bad id format, a non-string or a 200-char string is dropped; dedupe; a cap of 24; `got`/`lost` outside `q` are dropped; an id in both lists keeps `got`; an empty `q` removes the field.
5. `micro-storage.test.js`: a stored record with a malformed `again` loads clean; a valid one round-trips.
6. `micro-sync.test.js`: merge unions `q` and `got`; `lost` minus `got`; XP is not double-counted (max merge).
7. `micro-oldclient.test.js`: an old client keeps `again` through load and save.
8. `reel.test.js`: `reelCards` has one `again` card right before `done`; `gated(again)` is true.
9. `reelpager.test.js`: with `skip(i)` true for the `again` index, next from the last quiz lands on done and prev from done lands on the last quiz, by key and by swipe.
10. `flashcard.test.js` (new): a wrong tap adds `.fc-wrong`, `aria-disabled="true"` and the label text, and fills the live region; a second tap on it does nothing; a right tap gives `.fc-right`, and after the timer the back replaces the front, with the heading focused when focus was inside; under fake reduced motion, the back is there synchronously with `.fc-fade` and no timer is set; the guide off gives a back with no `img.guide`.
11. `quizinline.test.js` (rewrite): no `.answer-sheet`, no `.quiz-done-row`, and no second `.btn-chunky` in the card at any point; two questions give a flip, then Verder (`beforeNext`), then the second front; `onDone(firstTry, sure, cardXp, misses)` fires once, when the last card is right; all/order/match wrong parts are outlined and not locked; gap gets the reveal link after 2 wrong checks.
12. `lessonreel.test.js`: the pre card flips to `Jouw gok` with no answer text and no XP chip; the open card's textarea has `rows` ≥ 2, no `cols`, and class `fc-grow`; `Ja` gives `+2 XP` and `Nog niet helemaal` gives `+1 XP` plus the comes-back line; a done part's question card is ungated practice with no chips.
13. `lessonreel.test.js`, series: with 2 misses, the `again` card shows `Herhaling · kaart 1 van 2` and options whose order differs from the lesson's (fixed seed); right in one go gives `+1 XP erbij` and `applyTopUp` saves; with 0 misses, the swipe goes from the last quiz to done.
14. `lessontrail.test.js`: a passed lesson with pending cards shows the `Herhaling` stop as `now` with `trailAgainGo`; with none pending there is no stop; done stops read `Klaar` without a number.
15. `lessonview.test.js`: no `viewWalked`, no gist, no place line; at most one celebration line; one XP line; the More fold holds no `guess-review`.
16. `brand.test.js` / `motion.test.js`: the `/* Deck flashcard */` block sits before the flair marker; its keyframes are `deck-fc-*` or `deck-buzz`; no `forwards`, no `both`, only `cubic-bezier(.2,.8,.2,1)`; no radius above 14px; `.fc-face.fc-out` rests at `rotateY(90deg)` and `.fc-face.fc-in` at no transform; the reduced-motion exception names only `.fc-fade`.
17. `i18n` parity test: every new key exists in nl and en.

End-to-end (`e2e/micro.mjs`, `e2e/look.mjs`, Playwright, 320 × 640 and 390 × 844, light and dark):

18. Open eng.gridbasics.balance, guess, read, answer a question wrong then right: the buzz class appears, the option is outlined, the card flips, the chip says `+1 XP`, and one Verder is visible.
19. At 390 × 844, on every question front of the pilot lesson, every option's bounding box is inside the card's scroll area, and the first option is fully visible without scrolling.
20. Open card: type 6 lines. The textarea's right edge is ≤ the card's inner right edge, its height grew, and `scrollWidth` ≤ `clientWidth` on the card.
21. Leave in the repeat series after 1 of 2 cards. Reopen the lesson: the trail shows `Herhaling`, `Verder met de herhaling` opens card 2 of 2, and XP rose by 1 once.
22. Reduced motion (`reducedMotion: 'reduce'`): a right answer shows the back with no wait, and a wrong answer shows only the outline.
23. Screenshots for Merijn: front, wrong try, back first try, back retry, open front and back, pre back, series card, end screen.

Before push, as always: `npm test`, `node src/content/courses/validate.js`, `node e2e/micro.mjs`, `node e2e/look.mjs`, commit, `bash scripts/shellcheck.sh`, bump `CACHE`.

## 13. Open questions for Merijn

1. **XP per card.** (A) Every card 2 XP, 1 XP after a retry, +1 in the repeat series; the 5 XP lesson bonus stays, so a lesson gives about 23 to 31 XP instead of 20 *(recommended: whole numbers on every card)*. (B) Keep 20 per lesson; the cards say "Volle XP" / "Halve XP" without a number.
2. **Open (typed) questions.** (A) Self-graded: "Ja" gives full XP, "Nog niet helemaal" gives half and the card comes back in the repeat series *(recommended)*. (B) No XP and no repeat for open questions, as today.
3. **End screen.** (A) Keep the mountain, the heading, one XP line, at most one medal line and the button; cut the gist, "Alle 5 delen gelopen" and the place line *(recommended)*. (B) The same, but keep the gist under the heading.

Decided in this spec without asking (from the brief and the decisions): pre-questions flip but earn no XP and never join the series (2.6). The retry back uses the existing sitting Ken; no new painting is needed. If Merijn later wants a "Ken nods" pose for the retry back, the prompt follows the style block in the look-and-feel spec ("Paintings on request"), 1:1, with `look-and-feel/wolf-sit.png` attached: *"A grey wolf standing calmly, head slightly lowered in a small approving nod, mouth closed, ears relaxed, seen three-quarter from the left, full body, on a plain flat warm off-white background (#F4F1EA)."* plus the style block. It never blocks a push.
