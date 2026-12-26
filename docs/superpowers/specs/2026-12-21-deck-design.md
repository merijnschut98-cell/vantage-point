# Deck: lessons as card stacks (design D)

Date: 21 Dec 2026. Chosen by Merijn from three canvases (A Reel, B Deck, C Trail) on https://claude.ai/artifact/9GwkPhfbZfdewYbrByyBtR, then merged into row D ("Deck, with your picks"). This design replaces the look of the lesson reel (`2026-12-16-lesson-reel-design.md`). The reel's rules (no peeking, forward lock on a question card, swiping back always allowed, every gesture has a button) stay binding unless this document changes them.

## Intent

Merijn, 21 Dec: "I like the deck the best. This way we differ from Duolingo and Deepstash. So we have our own design, but it uses similar things." The reel he tried felt like a page with buttons rather than a reel. The deck makes the gesture physical: you swipe the top card of a small stack away and the next one rises. From design A he keeps the progress rings; from C the trail per lesson, the chunky bottom buttons and the answer sheet.

## The screens (row D on the canvas)

1. **Home.** Paper background. A date line and "Vandaag", and the streak flame with its count on the right. One big stack card for the next lesson: the lesson's own painting on top, then the module and level, the title, a progress ring with "3/6" (micro lessons done) and "Microles 3 · nog 4 minuten". Below it is "Je plank": small stacks for modules with reviews due, each with a ring.
2. **Lesson trail.** Tapping a lesson opens its micro lessons as stops on a short path, with the current one marked "Hier was je · kaart 2 van 5". Ken walks to it. One chunky button: "Verder met microles 3".
3. **Read card.** The top card of a fanned stack, with a thin progress bar at the top. Swiping left, or tapping the chunky Verder button, sends the card off and the next one rises. A read card may hold a picture. Ken peeks up from the bottom edge with one line, on the first card of a lesson only.
4. **Question card.** The question and tap answers sit on a card. A wrong answer shakes and turns brick; a sheet comes up with the why, Ken thinks, and "Nog een keer". A right answer turns green; the sheet comes up dark with a dot burst, "+n XP" and Ken cheering.
5. ~~Recall card~~: dropped (Merijn, 21 Dec: rating comes from whether the answer was right).
6. **Level-up.** When a module is done: its painting zooms slowly, Ken rises and howls, the XP counts up, the streak flame grows and its number turns over. "Verder" and a quiet "Proeftoets doen".

## Effects (Merijn's picks, numbered as offered)

4 deck swipe · 6 progress bar that grows · 7 path that draws itself · 8 shake on wrong, green on right · 9 dot burst and XP pop · 10 answer sheet from the bottom · 11 progress rings · 12 level-up moment · 13 streak flame that grows.

Ken, all four: he reacts to an answer (cheer or think), peeks up with one line, walks along the lesson trail, and has a pose per mood: sit, walk, back, cheer, think, howl, peek and rest (the last five added 21 Dec).

## Rules against "too much"

- One moving thing per moment, and at most one Ken per screen.
- Everything moves once and settles; nothing loops, except the current stop's ring, which pulses twice.
- Motion decelerates (the brand's `--ease-entrance`); no bounce or overshoot except Ken's cheer hop.
- `prefers-reduced-motion` turns every effect into its end state, with no slide and no timer. The existing global rule (`styles.css`, `* { animation: none !important }`) already does this; new code must not depend on `animationend` events to move on.

## Pictures

Every lesson gets its own painting on its home stack card and its first read card (Merijn, 21 Dec: "it needs to be lesson specific as well"). Until one exists, the module's painting stands in, then the mountain. Prompts live in `docs/superpowers/content/briefs/gemini-image-kit.md`. A missing picture never blocks a push.

## Non-goals

No change to lesson content, question kinds, scoring, XP amounts, the spaced-review schedule, level tests or practice tests. Modules without parts keep today's flow until they are split.

## Decided 21 Dec

Progress per micro lesson; sideways swipe only; no flip cards; a painting for every lesson; pilot first; the same deck in dark. Details in the plan's last section.
