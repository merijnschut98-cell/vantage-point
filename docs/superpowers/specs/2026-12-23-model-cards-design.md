# Model cards: the picture that belongs to the model, on a card that turns around

Date: 23 December 2026. Branch: `model-cards`. Asked by Merijn on 23 December:

> "We should start using images for the formats we're teaching. As there is an image for e.g. Tracy & Wiersema (strategy), probably others have that kind of thing as well. If we introduce models like that, we should use the known image belonging with it, or even create one. It helps to visually understand it. [...] It should be on a separate card when a model is explained, like a flashcard and the card turning around (motion)."

And on how many: "When relevant, but I'd prefer to have more of them than too little."

**In short.** I went through all 900 lessons (live, plus the drafts of Performance and `speak.words`): title, summary and micro lesson titles of every lesson, and the full text of about 130 micro lessons where a model was likely. 551 models, frameworks and commonly drawn figures were listed. 411 get a card of their own: 217 where the picture makes it click, 194 where it helps. The rest already has a good picture, shares the card of another lesson, or gains nothing from a drawing. The card itself works in a prototype with six models: `docs/superpowers/specs/model-cards/`.

- [1. What was found](#1-what-was-found)
- [2. The first fifteen](#2-the-first-fifteen)
- [3. The card](#3-the-card)
- [4. Data, checks and safety](#4-data-checks-and-safety)
- [5. Rights](#5-rights)
- [6. Build plan](#6-build-plan)
- [7. The rule for new lessons](#7-the-rule-for-new-lessons)
- [8. Decisions for Merijn](#8-decisions-for-merijn)
- [9. Doubts and open points](#9-doubts-and-open-points)
- [Appendix A. The review table](#appendix-a-the-review-table)
- [Appendix B. Sources](#appendix-b-sources)

## 1. What was found

**What counts as a model here:** a named model, framework or format, or a curve or diagram that people in the trade draw and call by name, with parts the learner should remember. Machines, process pictures, laws and plain formulas are not models; they keep their own pictures and films.

**The score.** 1: the picture makes it click. 2: it helps. 3: leave out, it adds nothing. In doubt it became a 2, so there is a card.

| Subject | Listed | Score 1 | Score 2 | Score 3 | **Cards to make** | of which 1 / 2 | Shares a card | Has a picture |
|---|---|---|---|---|---|---|---|---|
| Engineering | 251 | 117 | 124 | 10 | **196** | 83 / 113 | 12 | 33 |
| Projects | 225 | 124 | 81 | 20 | **167** | 102 / 65 | 19 | 19 |
| Speaking | 19 | 7 | 10 | 2 | **16** | 6 / 10 | 1 | 0 |
| Performance | 56 | 35 | 18 | 3 | **32** | 26 / 6 | 1 | 20 |
| **Total** | 551 | 283 | 233 | 35 | **411** | 217 / 194 | 33 | 72 |

"Shares a card" means that the model is introduced in another lesson. This lesson then gets a small line of text "Model: PDCA", no box, that opens the same card. Nobody learns the same drawing twice, and nobody has to search for it.

**No picture is shown twice.** Per model one of these holds:

| In the table | What happens |
|---|---|
| new card | There is no picture of this model yet, or the picture that is there shows something else (an example, a filled-in case). That one stays, the card is added. |
| moves to the card | The drawing that is there now shows the model itself. It moves to the front of the card, redrawn in the shared style, and leaves the read card. A table that explains the parts becomes the back. |
| has a picture | A good moving figure, film, live chart or drawing already shows the model. No card. |
| shares the card of ... | Introduced elsewhere, see above. |
| left out | Score 3, with the reason. |

**When a film draws the model** in full (control chart, stress-strain curve, cumulative flow diagram, cone of uncertainty and others), there is no card: the learner has just seen it being drawn. If Merijn later wants one place with all models (decision 2), a still picture from those films can be added there.

**What surprised me.**

- **The value disciplines are in no lesson today.** They come with the strategy module: `pm.strategy.disciplines`, Gevorderd (`2026-12-23-strategy-module-design.md`). That proposal lists 21 model cards of its own; they are not in the numbers here. The prototype has the triangle ready.
- These well-known models are not in any lesson, so there is nothing to put on a card: Eisenhower matrix, house of Lean (Toyota house), Belbin, SWOT, Porter's five forces, Kano, Ansoff, growth-share matrix, Business Model Canvas, Johari window, ladder of inference, Lewin, Bridges, Maslow, Herzberg, force-field analysis, Glasl, De Bono's hats, Double Diamond. SWOT, Ansoff, Porter and the growth-share matrix are in the strategy proposal. For a Lean consultant the **Toyota house** and the **ladder of inference** are the two I would miss first. That is an idea for new content, not part of this plan.
- Mentioned in passing and introduced nowhere: 5S, jidoka, spaghetti diagram, the change curve after Kübler-Ross, DMADV, Hawthorne effect. No card until a lesson introduces them. 5S deserves a lesson.
- `pm.perform` is still live and is taken over by Performance. Its models (balanced scorecard, strategy map, OKR) get their card in Performance only.

## 2. The first fifteen

Chosen on four things: he meets the model at clients often, the drawing carries the meaning, all subjects take part, and together they need ten different shared drawings, so the drawings are proven early.

| | Model | Lesson, micro lesson | Drawing | Now there | |
|---|---|---|---|---|---|
| 1 | PDCA | `eng.improve.pdca`, 1/4 cycle | Loop | - | new card |
| 2 | Stakeholder map | `pm.intake.stakeholders`, 2/5 map | Two by two | picture | moves to the card |
| 3 | KPI tree | `perf.kpis.drivers`, 3/3 read | Tree | picture | moves to the card |
| 4 | Fishbone (Ishikawa) | `eng.improve.fishbone`, 1/4 bones | Fishbone | - | new card |
| 5 | OEE and the six big losses | `eng.flow.oee`, 3/5 six | Bars | - | new card |
| 6 | SIPOC | `pm.intake.sipoc`, 1/5 whatis | Sheet, table | - | new card |
| 7 | DMAIC | `pm.approach.route`, 1/5 phases | Steps, stairs, chain | - | new card |
| 8 | Hierarchy of controls | `eng.safety.risk`, 2/5 strategy | Pyramid, iceberg | - | new card |
| 9 | Value stream map | `eng.improve.vsm`, 2/5 symbols | Boxes and links | - | new card |
| 10 | Pyramid principle | `pm.close.report`, 2/4 pyramid | Pyramid, iceberg | picture | moves to the card |
| 11 | SMED | `eng.flow.changeover`, 3/5 smed | Bars | - | new card |
| 12 | Balanced scorecard | `perf.kpis.steer`, 4/4 views | Two by two | picture | moves to the card |
| 13 | Bathtub curve | `eng.maintenance.failure`, 1/5 bathtub | Line over an axis | picture | moves to the card |
| 14 | See, think, want | `speak.words.tone`, 2/5 build | Single drawing | - | new card |
| 15 | Watermelon project | `pm.run.status`, 2/4 melon | Single drawing | - | new card |

The value disciplines triangle comes on top as soon as `pm.strategy.disciplines` is written.

## 3. The card

Try it: open `docs/superpowers/specs/model-cards/model-cards.html`. That is one file with everything in it, fonts too; it works from a download folder, without a web server or internet. After a change to the prototype, make it again with `node docs/superpowers/specs/model-cards/build-standalone.mjs`. Screenshots are in `docs/superpowers/specs/model-cards/screenshots/`.

**What Merijn said when he saw the first version** (23 December, translated): "Make sure the buttons stay minimal. The card idea (tap to turn, swipe to go to the next card) is what we want." And: "The buttons don't have to go completely, but should be minimally visible [...] smaller, and without a big block. So that people focus on swiping and tapping." This version does that.

**Front.** The name of the model with a small grey turn sign beside it, and the drawing. Nothing else: no box, no line, no button with words. The drawing takes the room that the buttons had. It runs to 4 px from the card's edges and may be 370 units high. It holds only the names of the parts, normally four to six labels and never more than ten.

**Back.** The same name, then per part one short sentence, then one example "Op je werk" ("At work"), then one line with the maker and the year. If a model is disputed or often misread, the back says so in one line. All text on the back is real text, 16 px, not part of a drawing.

**Turning.**

| Question | Answer |
|---|---|
| What turns it | A tap anywhere on the card, or the small turn sign. The same again turns it back. |
| What a swipe does | Goes to the next or previous card, from the front and from the back. |
| How it moves | The same turn as the quiz cards (`src/ui/flashcard.js`): the front turns edge on, the back comes in, 225 ms each. The movement slows down at the end, there is no bounce, and the card shrinks slightly halfway so that its corners stay inside the frame. Only the contents turn; the frame and the two small arrows stay where they are. |
| Less motion | When the phone asks for less motion nothing turns: the back fades in within 150 ms. |
| Must he turn it | No. The card is never locked. Swiping works on both sides. |
| How he sees that it turns | A one-time hint in small grey text between the two arrows, where the deck shows its own swipe hint: "Tik om te draaien" ("Tap to turn"). It goes away for good at his first turn. If he has never swiped a card either, the deck's own "Veeg voor de volgende kaart" comes in its place. So there is one hint at a time. After that only the turn sign is left. |
| The other buttons | The two grey arrows of the deck, unchanged (`.reel-row` in `lesson.js`): 18 px to see, 44 px to tap, no words. The turn sign has the same size and colour. |
| Going back to it | When he swipes back the card stands as he left it, like the other cards of the deck. |

**Keyboard and screen reader.** The turn sign is a real button with a spoken name ("Draai om: wat betekent het?", on the back "Terug naar de tekening"), so Tab, Enter and Space work. The arrow keys stay with the pager. The tap on the rest of the card is an extra for the finger only and is not announced. The drawing is one image with a written description, so a reader does not hear loose labels. After a turn with the sign, the focus goes to the title of the side that is now showing, and the reader reads on from there. The side that is not showing is not in the page, so it cannot be read by accident.

**For the builder: how tap and swipe stay apart.**

- Turn on `click` only, never on `pointerup` or `touchend`. The pager already swallows the click that a mouse makes after a swipe, and a touch swipe makes none.
- Listen on the whole card (the `.reel-card`), so its edge and the hint line turn it too.
- Leave a click alone when it lands on a button, link, term, fold or field, or when it ends a text selection.
- Put nothing in the card that the pager reserves for itself (`NO_SWIPE` in `reelpager.js`, such as `.figure-wrap` or `data-no-swipe`): a swipe that starts there turns no page.
- The hint needs one more mark on this device, `ui.turnSeen`, made exactly like `ui.swipeSeen` (`guide.js`, `storage.js`: only the value `true` survives, and it is not synced). While the tap hint shows, the pager's own `tip.due()` answers no. After the first turn, `pager.lock(i, false)` makes the pager look at its hint again.

**The decision of 21 December.** He then chose "no flip cards" for teaching text. That stays. A model card is the one exception, because he asked for it.

**Progress.** A model card is a read card. It counts in the bar on the way through the micro lesson, gives no XP, and asks nothing. Nothing is synced; the only thing stored is the mark that the hint has been seen, on this device.

**Where it sits.** Directly after the read card that explains the model, before the question card. In a micro lesson that is a film, it comes after the film. If a long text is split over several cards, it comes after the last piece.

**Outside the deck.**

| Place | What it shows |
|---|---|
| Step-by-step lesson (no micro lessons) | The same card as its own step, with the same turn. |
| Reading back a lesson | Drawing with the back text under it, no turning, so everything can be read at once. |
| A later lesson that uses the model | A small line of text "Model: ..." under the text, no box. It opens the same card in a sheet from below, on the front. |
| Practice tests and reviews | No model cards. |

**Drawing.** Every picture is drawn by code from data as SVG inside the page. That gives the app's own fonts and colours, light and dark without extra work, sharp lines on every screen, and Dutch and English from one drawing. A drawing is 300 units wide, about its real width on a 360 px phone, so 14 units is 14 px there. Never a bitmap with text in it.

**What the prototype showed.** Six models: value disciplines (triangle), PDCA (loop), stakeholder map (two by two), bathtub curve (line), KPI tree (tree) and "Zien, denken, willen" (stones across the water, our own). They sit in the app's real card stack: the prototype uses `src/ui/reelpager.js` and `styles.css` as they are in v795. 124 checks in headless Chromium, all passed:

- 360 by 740 and 412 by 860 px, light and dark, Dutch and English: no label under 12 px, none over another or outside the drawing, nothing wider than the screen, no back that has to scroll, every button at least 44 px to tap and without box or line, no errors under the strict content policy;
- a swipe never turns a card, a short drag does nothing, an arrow pages without turning, Enter turns and moves the focus, less motion works;
- the single file, opened from disk with the network off and real touch events at 412 px: tap, swipe, both hints, language and dark, no request to anything but itself.

It is a Chromium test, not yet a Samsung phone.

**Found on the way, in the live deck.** `.deck-stack { margin: 16px 0 }` in `styles.css` is meant for the home screens, but the lesson's stack has the same class. In the prototype it pushed the card 16 px down, so the bottom edge fell just outside the visible part. The prototype sets that margin to 0 and raises the swipe hint (`.swipe-tip`) to 18 px, level with the arrows. The live lesson uses the same two rules, so it most likely has the same fault; step 1 can fix both together.

## 4. Data, checks and safety

**One file per module:** `src/content/courses/models/<moduleId>.js`, loaded only when a lesson of that module needs it, the same way as `pictures/<moduleId>.js`.

```js
'eng.improve.pdca.cycle': {
  shape: 'loop',
  name: L('PDCA', 'PDCA'),
  by: L('Naar Walter Shewhart (1939) en W. Edwards Deming (vanaf 1950)', 'After ...'), // or own: true
  source: 'https://...',          // the page that was opened, not shown in the app
  alt: L('Kring van vier stappen ...', 'Ring of four steps ...'),
  draw: { steps: [...], link: { from: 0, to: 2, label: L('voorspelling', 'prediction') } },
  parts: [[L('Plan', 'Plan'), L('Zoek de oorzaak ...', 'Find the cause ...')], ...],
  work: L('...', '...'),
}
```

Both languages stand next to each other in one file, because one card can serve several lessons.

**In the lesson**, on the micro lesson, the same in `nl` and `en`:

- `model: { id: 'eng.improve.pdca.cycle', after: 0 }`: the card, after teach block 0 (`'example'` is allowed too);
- `seeModel: ['eng.improve.pdca.cycle']`: only the line "Model: ...", for a later lesson;
- `noModel: [{ name: 'LMRA', why: 'a short list of questions' }]`: a model that gets no card on purpose. This is never shown to the learner.

**The checker stops the push** (like pictures today) when a card is broken:

- the shape is unknown, or the data does not fit the shape;
- a label, name, description, part or example misses one of the two languages;
- there is no `by` and no `own: true`, or there is a `by` without a `source`;
- more than 10 labels on the front, fewer than 3 or more than 5 parts on the back, a part longer than 18 words, the example longer than 35 words, the description longer than 30;
- a label on the front that occurs neither in the lesson text nor on the back;
- a `model` or `seeModel` that points to nothing, two lessons that own the same card, a card that no lesson uses, or `nl` and `en` that differ.

**The checker only warns** (the push goes on) when a lesson introduces a model without a card. How it finds them:

1. a list of known names, `models/names.js`, filled from appendix A: name in both languages, the card id if there is one. A name that occurs as a term or in a title of a micro lesson, without `model`, `seeModel` or `noModel` there, is reported;
2. a new term or title with a word such as model, matrix, curve, cycle, pyramid, triangle, framework, diagram, canvas, or "the five/seven/eight ..." and none of the three fields.

The warnings stand in one block at the end, counted per module, and written out in full only for modules changed since the last push. Otherwise nobody reads them in the months that the list still shrinks. The exit code stays 0.

**Safety.** All data comes from the repository. The only thing read from storage is the hint mark, and only the value `true` counts. Nothing is sent. Every label is escaped inside the drawing functions; the text on the back is set as text, never as HTML. The drawings contain no script, no style attribute, no link and no outside address, so the strict content policy stays as it is. Every new file goes into the `SHELL` list. The service worker needs no other change.

**Size.** The six prototype models are about 1.6 kB of data each in two languages. All 411 would be about 658 kB, spread over 55 module files and loaded per module. The drawing code stays under 25 kB.

## 5. Rights

This is how we work, not legal advice.

**The line we follow.** An idea, a method and a plain shape (triangle, two by two, loop, pyramid) are free to explain and draw. Somebody's drawing, wording, logo and brand look are not. So we always draw our own version, write our own sentences, name the maker and the year, and copy no artwork. We never write "official" or "certified", and we do not offer the thing the owner sells: no questionnaire, test or scoring form.

**Checked on the owners' own pages on 23 December:**

| Model | What the owner's page says | What we do |
|---|---|---|
| Radical Candor (Kim Scott) | ® on the name, and also on "Care Personally", "Challenge Directly" and the names of the wrong boxes | Two by two in our style. Only the model name, once, with ®. Our own words in the boxes, such as "eerlijk en met zorg" |
| ADKAR (Prosci) | ADKAR® | Name once with ®, five doors as our own picture, our own sentences |
| The 4 Disciplines of Execution (FranklinCovey) | ® on the title | Only the idea "one goal in a storm of daily work", our own drawing, title once with ® |
| Situational Leadership (Center for Leadership Studies) | ® on the name | Two by two with our own words. Not the bell curve with S1 to S4 that belongs to their material |
| Stage-Gate (Stage-Gate International) | ® on the name | Card is called "Fasen en poorten" ("Phases and gates"), with "Stage-Gate®, Robert Cooper" on the back |
| Net Promoter Score (Bain, NICE, Reichheld) | Registered marks, also the NPS smileys. Their licence page encourages everyone to use the method freely | Scale from 0 to 10 in three groups, no smileys, name with ® |
| Cynefin (The Cynefin Company) | ® on the name | Own drawing with four areas and a middle. No copy of their curved figure |
| SBI (Center for Creative Leadership) | ™ on the name | Three blocks, own words, name with ™ |
| Kirkpatrick levels (Kirkpatrick Partners) | "Kirkpatrick Four Levels" is registered | Stairs of four, name with ® |
| SAFe (Scaled Agile) | Registered. No text or image may be copied or adapted without written permission | **The strictest one.** We draw nothing after their big picture. The cards for WSJF and Kanban show the general idea only |
| Thomas-Kilmann conflict modes | Their material may not be reproduced without permission | Field with five modes in our own words. No test, no score |
| Scrum Guide | CC BY-SA 4.0 | Own drawing and own words, with credit. If we ever copied a sentence, that text would fall under the same licence, so we do not |
| Liberating Structures (1-2-4-All) | CC BY-SA 4.0 | Same |
| Agile Manifesto | May be copied freely, but only as a whole and with its notice | Not quoted in part as if it were the text; the four values in our own words, with credit |
| IBCS notation | Standards are under a Creative Commons licence, ® on the name | Already drawn as live charts. No card |

**Not checked with the owner, treated the same way:** Lencioni (The Table Group; their page has a copyright line only), trust equation (Trusted Advisor Associates; copyright line only), PRINCE2, MSP and ITIL (PeopleCert; page names only two marks), Hudson's safety ladder (in the Netherlands "Safety Culture Ladder" is also a certificate, so our card says "ladder van Hudson"), PROACT, Kepner-Tregoe, SLII (Blanchard; page closed to us).

**When an owner objects,** one entry in the data goes out and `noModel` goes in. Nothing else breaks.

## 6. Build plan

**Shared drawings.** 411 cards need fifteen shared shapes and 55 single drawings.

| Drawing | Cards | of which score 1 | For example |
|---|---|---|---|
| Line over an axis | 64 | 41 | Break-even chart, Whale curve, PID: now, past, coming |
| Steps, stairs, chain | 59 | 28 | 5 whys, Problem breakdown funnel, DTAP street |
| Single drawing | 55 | 29 | First and third-angle projection, Drum, buffer, rope, 3-2-1 rule |
| Sheet, table | 45 | 14 | Feature control frame, Is / is-not, A3 report |
| Bars | 39 | 17 | Takt, cycle and lead time, Yamazumi chart, OEE and the six big losses |
| Two by two | 23 | 19 | Risk matrix, Escapes and false rejects, Method families |
| Tree | 22 | 11 | Risk graph for PL, Which control chart, Two-legged 5 whys |
| Scale, ruler, balance | 22 | 11 | Supply, demand and 50 Hz, Tolerance field, Two voices |
| Loop | 18 | 9 | Incident response cycle, Five focusing steps, Product wheel |
| Triangle | 18 | 6 | CIA triad, Power triangle, Duval triangle |
| Boxes and links | 18 | 10 | Zones and conduits, Value stream map, Star schema |
| Pyramid, iceberg | 18 | 15 | Automation pyramid, Purdue model with DMZ, Life-cycle cost iceberg |
| Rings | 5 | 3 | Defence in depth, Layers of protection, Coalition in rings |
| Overlapping circles | 3 | 2 | Joins, Four piles |
| Fishbone | 1 | 1 | Fishbone (Ishikawa) |
| House | 1 | 1 | TPM house |

Five of the shared shapes exist in the prototype (triangle, loop, two by two, line, tree), plus one single drawing. Six others are close to what `src/ui/picture.js` and `src/ui/chart.js` do. The new functions borrow their text wrapping, but stay in a file of their own (`src/ui/modelshapes.js`): a model picture shows an idea, a chart shows numbers.

A single drawing costs about four times as much as a filled-in shape. Rule for writers: first try a shared shape; a single drawing only when the shape itself is the point (cheese with holes, a watermelon, a slice of cake).

**Steps**

| Step | What | Who | Size |
|---|---|---|---|
| 1 | Card kind `model` in `src/core/reel.js` and `src/ui/lesson.js`, the turn in `src/ui/modelcard.js`, the hint with `ui.turnSeen`, styles, loading, `SHELL`. Tests first. The last-read-card logic in `lesson.js` (film link, closing extras) must know the new card. | sonnet, review opus | one builder, one review |
| 2 | Shapes: triangle, loop, two by two, line, tree from the prototype, plus steps, bars, sheet, net, pyramid, fishbone. A test page with every shape at its fullest, at 360 px in both languages. | sonnet, review opus | one builder, one review |
| 3 | Checker: errors, warnings, `names.js` from appendix A, `noModel` for every score 3. | sonnet, review sonnet | one builder, half a review |
| 4 | Batch 1: the first fifteen. Then Merijn looks at them on his phone. | sonnet, review opus | one writer, one review |
| 5 | Step-by-step lessons, reading back, the line "Model: ..." with its sheet. | sonnet, review sonnet | one builder, one review |
| 6 | The other batches, below. The shapes scale, rings, overlapping circles and house are built in the first batch that needs them. | sonnet, review sonnet | 33 batches |

Steps 1 and 2 can run at the same time. The deck is live since v795, so step 1 can start.

**What a batch costs.** Estimate, taken from comparable work in the model ledger (writers 180k to 280k tokens, reviewers 140k to 330k): about **200k tokens and 40 minutes for a writer and 150k tokens and 35 minutes for a reviewer**, for 12 to 16 cards. Together the 33 batches after the first come to about 11.5 million tokens. Batch 1 will tell what it really is; adjust the plan then. Three or four batches can run side by side, because each touches its own module files.

**What a writer does per card:** open the source and note the address; choose the shape; write labels, parts, example and description in both languages; move or remove the old picture where the table says so; look at the card at 360 px, light and dark, front and back.

**What a reviewer checks per card:** is it the usual form, and is the maker right; does the drawing explain the idea without the back; is the example really his work; do the words match the lesson; Dutch and English; no picture twice; the rights rule.

**The batches.** Scores 1 and 2 of a module go together, because the writer has to read those lessons anyway. The order follows the number of 1s for what he uses most: improving, projects and performance first, the technical fields after that.

| Batch | Modules | Cards | Score 1 / 2 | Single drawings |
|---|---|---|---|---|
| 1 | the first fifteen | 15 | 15 / 0 | 2 |
| 2 | `eng.improve` (7), `eng.flow` (9) | 16 | 10 / 6 | 1 |
| 3 | `eng.quality` (10), `perf.kpis` (5) | 15 | 9 / 6 | 0 |
| 4 | `perf.goals` (12), `perf.behaviour` (3) | 15 | 10 / 5 | 4 |
| 5 | `perf.conversation` (2), `perf.dashboards` (2), `perf.data` (1), `perf.rhythm` (2), `perf.variation` (3), `pm.intake` (5) | 15 | 11 / 4 | 0 |
| 6 | `pm.measure` (7), `pm.analyse` (7) | 14 | 9 / 5 | 2 |
| 7 | `pm.approach` (3), `pm.land` (13) | 16 | 11 / 5 | 0 |
| 8 | `pm.close` (7) | 7 | 3 / 4 | 1 |
| 9 | `pm.lead` (16) | 16 | 12 / 4 | 0 |
| 10 | `pm.run` (7) | 7 | 3 / 4 | 4 |
| 11 | `pm.plan` (14) | 14 | 9 / 5 | 2 |
| 12 | `pm.consult` (7) | 7 | 3 / 4 | 1 |
| 13 | `pm.negotiate` (11) | 11 | 6 / 5 | 3 |
| 14 | `pm.stuck` (7), `pm.outside` (7) | 14 | 8 / 6 | 2 |
| 15 | `speak.words` (10), `speak.voice` (5) | 15 | 5 / 10 | 2 |
| 16 | `pm.formats` (3), `pm.agile` (9) | 12 | 6 / 6 | 2 |
| 17 | `pm.scaled` (6) | 6 | 5 / 1 | 1 |
| 18 | `pm.portfolio` (12) | 12 | 6 / 6 | 1 |
| 19 | `pm.itproject` (10) | 10 | 7 / 3 | 2 |
| 20 | `pm.devops` (11) | 11 | 7 / 4 | 3 |
| 21 | `eng.spc` (13) | 13 | 6 / 7 | 2 |
| 22 | `eng.maintenance` (9) | 9 | 3 / 6 | 0 |
| 23 | `eng.reliability` (14) | 14 | 7 / 7 | 0 |
| 24 | `eng.safety` (10) | 10 | 5 / 5 | 2 |
| 25 | `eng.cost` (12) | 12 | 2 / 10 | 0 |
| 26 | `eng.industry40` (8) | 8 | 2 / 6 | 1 |
| 27 | `eng.itbasics` (10) | 10 | 6 / 4 | 2 |
| 28 | `eng.ot` (12) | 12 | 4 / 8 | 2 |
| 29 | `eng.cyber` (7), `eng.lines` (5), `eng.machining` (2), `eng.joining` (2) | 16 | 8 / 8 | 2 |
| 30 | `eng.moulding` (1), `eng.mechanics` (3), `eng.drawings` (9) | 13 | 4 / 9 | 2 |
| 31 | `eng.fluids` (9) | 9 | 3 / 6 | 2 |
| 32 | `eng.process` (10) | 10 | 4 / 6 | 4 |
| 33 | `eng.power` (7), `eng.gridbasics` (6), `eng.gridops` (2) | 15 | 6 / 9 | 2 |
| 34 | `eng.gridplanning` (5), `eng.switchgear` (3), `eng.transformers` (4) | 12 | 2 / 10 | 1 |

New modules (strategy, world) bring their own cards, written with the lessons.

## 7. The rule for new lessons

The rule stands in `CLAUDE.md` on the development branch, and in the same words in `docs/superpowers/content/writing-checklist.md` (on this branch, with a short how-to). The checker warns, see section 4.

## 8. Decisions for Merijn

**1. What do you see on the front of a model card?**
- A. The drawing with the names of the parts. You turn it to read what they mean. (Recommended: this is the picture you will meet at clients.)
- B. The drawing without names. You first try to name the parts yourself, then turn it.
- C. Something else, namely ...

**2. Do you want one place where you can find all model cards again?**
- A. Yes, a page "Models" per subject, with the cards of the lessons you have done. Handy just before a meeting. (Recommended; about one builder extra.)
- B. No, only in the lessons.
- C. Something else, namely ...

**3. After the first fifteen cards, what then?**
- A. I look at them on my phone first; then you go on with the rest. (Recommended: a change to the card is cheap at fifteen and dear at four hundred.)
- B. Go straight on, I will say so if something is wrong.
- C. Something else, namely ...

Until he answers, the plan follows A in all three.

## 9. Doubts and open points

1. **The triangle of Treacy and Wiersema.** The three disciplines and "good enough on the other two" are confirmed. That the authors themselves drew a triangle is not: the pages I could open explain it in words or in blocks. So the card says "Naar" ("After") the authors and does not call the drawing theirs.
2. **Not every source is opened.** 215 of the 316 cards with a known picture have a reference page that was opened, most of them by a script that searched for the maker or the parts (143 of the 189 with score 1). The other 101 say "first" in the table: the writer opens a source before drawing, and a maker who cannot be confirmed is not named. For some known pictures "yes" confirms the model or its maker, not every detail of the form.
3. **I did not read every sentence of all 900 lessons.** A model that is only named inside a text, not in a title or summary, can be missing. The checker's list of names will show those.
4. **The scores are my judgement.** The line between 2 and 3 is thin; in doubt I chose 2, as asked. The reviewer of a batch may still move a card to "left out", with a reason.
5. **Engineering has many 2s (113 cards).** Those modules are the longest road and the least urgent. If the budget gets tight, stop after the 1s there.
6. **The turn is not yet tried on a real Samsung phone.** Batch 1 is the moment.
7. **The backs fit at 740 px high, but only just** for the longest one. Smaller screens and large phone text will scroll inside the card, which works, but then the turn sign scrolls away with the title. A tap still turns it.
8. **The strategy proposal** counts 21 cards of its own and waits for this design. Its ids and this data format must be the same; the first strategy card is a good test.
9. **Without a button in words, the hint has to do the work.** A learner who swipes past the first model card without a tap sees "Tik om te draaien" again on the next one, until he has turned one. The turn sign is small on purpose; on the phone Merijn can judge if it is still noticed.
10. **"Yes, and" and Viola Spolin.** The link is disputed: Gary Schwartz, who worked with her, says he never heard her propose it and that she would have been against it (https://en.wikipedia.org/wiki/Yes,_and..., opened 24 December 2026). A card does not name her as its maker.
11. **The question funnel** is said to be "often credited to Kahn and Cannell". That is not confirmed: the pages opened on 24 December 2026 cite them (1968) only on the order of interview topics (https://files.library.nung.edu.ua/chytalnya/6688/files/basic-html/page61.html), and Nielsen Norman Group names no originator for the funnel (https://www.nngroup.com/articles/the-funnel-technique-in-qualitative-user-research/, opened the same day). A card names no maker until a source that says it has been opened.


## Appendix A. The review table

How to read it: "Micro lesson 2/4 cycle" is the second of four, with its id. "Picture there now" says whether this micro lesson has a drawing, and whether the lesson has a moving figure or a film; "What we do" says what that means for the card. "Source opened" is **yes** when a reference page that describes the model was opened on 23 December (how: appendix B), **first** when the writer must do that before drawing, and **own** when the drawing is ours.

### Score 1: the picture makes it click

**Engineering** (117)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `eng.cost.contribution` | 4/5 breakeven | Break-even chart | Fixed cost, total cost and revenue lines that cross | 19th century; no single maker | yes | - | new card |
| `eng.cost.profitability` | 1/5 whale | Whale curve | Cumulative profit climbs above 100% and falls back | Cooper and Kaplan | yes | - | new card |
| `eng.cyber.cia` | 1/5 triad | CIA triad | Three corners; in a plant availability is on top | origin spread over several authors | yes | - | new card |
| `eng.cyber.iec62443` | 4/5 depth | Defence in depth | Rings around the machine; one fails, the next holds | military idea; IEC 62443 | yes | - | new card |
| `eng.cyber.zones` | 2/5 zone | Zones and conduits | Boxes with one guarded pipe between them | ISA/IEC 62443 | yes | - | new card |
| `eng.cyber.ircycle` | 1/5 cycle | Incident response cycle | Four phases with a loop back to preparation | NIST SP 800-61, 2012 | yes | - | new card |
| `eng.drawings.views` | 1/4 projection | First and third-angle projection | The box folds open: where the top view lands | drawing standards | yes | - | new card |
| `eng.drawings.gdt` | 1/4 frame | Feature control frame | The frame cut open: symbol, value, datums | ASME Y14.5, ISO 1101 | yes | - | new card |
| `eng.drawings.sis` | 1/5 layers | Layers of protection | Onion of control, alarm, trip, relief | CCPS | yes | - | new card |
| `eng.drawings.pid_control` | 1/5 p | PID: now, past, coming | Own: one error line; P looks at now, I at the area behind, D at the slope ahead | our own | own | - | new card |
| `eng.flow.takt` | 4/5 lead | Takt, cycle and lead time | Own: three rulers on one product: the customer's beat, the station's beat, the whole way | our own | own | - | new card |
| `eng.flow.balance` | 5/5 yamazumi | Yamazumi chart | Stacked bars per operator under the takt line | Toyota practice | yes | - | new card |
| `eng.flow.toc` | 1/5 steps | Five focusing steps | Five steps in a ring, back to the first | Goldratt | yes | - | new card |
| `eng.flow.toc` | 3/5 subordinate | Drum, buffer, rope | Drum at the narrow step, buffer before it, rope to the start | Goldratt | yes | - | new card |
| `eng.flow.oee` | 3/5 six | OEE and the six big losses | Time shrinks three times; back: two losses at each step | Nakajima | yes | - | new card |
| `eng.flow.changeover` | 3/5 smed | SMED | Three bars: mixed, split, external work outside the stop | Shingo | yes | - | new card |
| `eng.flow.batch` | 2/5 eoq | EOQ | Falling setup cost, rising holding cost, lowest sum | Harris, 1913 | yes | - | new card |
| `eng.flow.wheel` | 2/5 wheel | Product wheel | A pie of products; one round is the EPEI | process industry practice | first | - | new card |
| `eng.fluids.pumps` | 3/5 curves | Pump curve and system curve | Two lines cross at the working point | pump engineering | first | - | new card |
| `eng.fluids.speed` | 1/5 laws | Affinity laws | Own: speed at 80%: flow 80, head 64, power 51 | our own | own | - | new card |
| `eng.fluids.heat` | 3/5 flow | Counterflow and parallel flow | Two temperature lines: closing in, or side by side | heat exchanger textbooks | yes | - | new card |
| `eng.gridbasics.voltage` | 2/5 band | Voltage along the feeder | Line falls in winter, rises in summer, band 207 to 253 V | grid practice | first | - | new card |
| `eng.gridbasics.profile` | 2/5 curve | Load duration curve | All hours sorted high to low, limit line | power engineering | yes | - | new card |
| `eng.gridbasics.balance` | 1/5 frequency | Supply, demand and 50 Hz | A balance with the frequency as its pointer | grid operators | yes | - | new card |
| `eng.improve.whys` | 1/4 chain | 5 whys | Steps down to the root; therefore back up | Ohno, Toyota | yes | - | new card |
| `eng.improve.fishbone` | 1/4 bones | Fishbone (Ishikawa) | Head is the problem, six bones | Ishikawa, 1960s | yes | - | new card |
| `eng.improve.isisnot` | 2/5 distinction | Is / is-not | Four rows, is, is not and the distinction between them; one row filled in | Kepner and Tregoe | first | - | new card |
| `eng.improve.breakdown` | 2/4 gap | Problem breakdown funnel | Large, vague problem to the point of cause, 5 whys below it to the root cause | Liker, The Toyota Way | first | - | new card |
| `eng.improve.pdca` | 1/4 cycle | PDCA | Wheel of four with the prediction between P and C | Shewhart and Deming | yes | - | new card |
| `eng.improve.a3` | 1/4 sheet | A3 report | The sheet with its boxes, left and right | Toyota | yes | - | new card |
| `eng.improve.vsm` | 2/5 symbols | Value stream map | Boxes, stock triangles and the time ladder below | Rother and Shook | yes | - | new card |
| `eng.industry40.powerbi` | 2/5 star | Star schema | Fact table in the middle, dimensions around it | Kimball | yes | - | new card |
| `eng.industry40.ml` | 4/5 overfit | Overfitting | A calm line and a line that chases every dot | machine learning textbooks | yes | - | new card |
| `eng.itbasics.saas` | 1/5 models | IaaS, PaaS, SaaS | Three stacks; the line between yours and theirs moves up | NIST; vendors' stacks | yes | - | new card |
| `eng.itbasics.backup` | 2/5 rporto | RPO and RTO | Time line with the failure in the middle | continuity practice | first | - | new card |
| `eng.itbasics.backup` | 4/5 rule | 3-2-1 rule | Three copies, two kinds, one outside | Krogh | yes | - | new card |
| `eng.itbasics.tables` | 2/4 keys | Primary and foreign key | Two tables and the line between the keys | Codd, 1970 | yes | - | new card |
| `eng.itbasics.sql` | 4/5 join | Joins | Two circles; which rows stay | teaching picture | yes | - | new card |
| `eng.itbasics.releases` | 3/5 otap | DTAP street | Four rooms, one way through | Dutch IT practice (OTAP) | yes | - | new card |
| `eng.lines.errors` | 2/4 shingo | Mistake is not yet a defect | A gate between the hand and the product | Shingo | yes | moving figure (lesson), film (lesson) | new card |
| `eng.machining.toollife` | 1/5 taylor | Taylor curve | Faster cutting, much shorter life | Taylor, 1907 | first | moving figure (lesson) | new card |
| `eng.machining.toolcost` | 1/4 pieces | Economic cutting speed | Three cost lines and their lowest sum; the tables stay | machining textbooks | first | picture, moving figure (lesson) | new card |
| `eng.maintenance.failure` | 2/5 patterns | Six failure patterns | Six small curves with their share | Nowlan and Heap, 1978 | yes | - | new card |
| `eng.maintenance.pillars` | 1/5 pillars | TPM house | Eight pillars on 5S | Nakajima; JIPM | yes | - | new card |
| `eng.maintenance.metrics` | 1/5 defs | MTBF and MTTR | Time line of up and down | reliability engineering | yes | - | new card |
| `eng.ot.levels` | 1/4 five | Automation pyramid | Five levels with seconds to months beside them | ISA-95 / IEC 62264 | first | - | new card |
| `eng.ot.purdue` | 1/4 maps | Purdue model with DMZ | Same levels as network zones, a lock between 3 and 4 | Williams | yes | - | new card |
| `eng.ot.mqtt` | 1/4 pubsub | Publish and subscribe | Broker in the middle; sender and reader never meet | MQTT | yes | - | new card |
| `eng.ot.uns` | 1/4 hub | Unified namespace | Spaghetti left, hub right | Reynolds, practitioner term | first | - | new card |
| `eng.power.reactive` | 1/5 triangle | Power triangle | kW flat, kvar up, kVA as the long side | electrical engineering | yes | - | new card |
| `eng.power.baseline` | 3/5 baseline | Energy baseline | Dots, line and the gap that is the saving | ISO 50006 | first | - | new card |
| `eng.power.motorpolicy` | 1/5 lcc | Life-cycle cost iceberg | Price above water, energy below | energy agencies | first | - | new card |
| `eng.process.diagrams` | 1/4 three | Block diagram, PFD, P&ID | Three zoom steps on the same pump | process engineering | yes | - | new card |
| `eng.process.variability` | 1/4 squeeze | Squeeze and shift | Bell gets narrow, then moves to the limit | process control practice | first | - | new card |
| `eng.process.pinch` | 2/4 target | Pinch curves | Hot and cold line, the tight spot between | Linnhoff | yes | - | new card |
| `eng.process.scaleup` | 1/4 cube | Square-cube law | Small and large cube: skin times 4, content times 8 | Galileo, 1638 | yes | - | new card |
| `eng.quality.sigma` | 3/6 shift | Sigma level and 1.5 shift | Two bells between limits, one shifted | Motorola | yes | - | new card |
| `eng.quality.chartchoice` | 5/6 tree | Which control chart | Measured or counted, then one, few or many | SPC handbooks | first | - | new card |
| `eng.quality.eightd` | 3/6 whys | Two-legged 5 whys | Why made, why missed: two ladders | supplier quality practice | first | - | new card |
| `eng.reliability.mechanisms` | 2/5 load | Load against strength | Two bells; the overlap breaks | reliability engineering | yes | - | new card |
| `eng.reliability.rca` | 4/5 levels | Physical, human, latent root | Three layers of soil under one crack | Latino, PROACT | first | - | new card |
| `eng.reliability.criticality` | 2/5 matrix | Risk matrix | Chance against effect, corner that counts | risk practice | yes | - | new card |
| `eng.reliability.redundancy` | 1/5 series | Series and parallel | One path or two, with the sum beside it | reliability block diagrams | yes | - | new card |
| `eng.reliability.assetmgmt` | 2/6 sight | Line of sight | Goal to work order, one unbroken line | ISO 55000 | first | - | new card |
| `eng.reliability.mtbf` | 3/6 notlife | MTBF is not a life | Falling line: at MTBF 37% is left | exponential survival | yes | - | new card |
| `eng.reliability.lcc` | 3/6 annual | Economic life | Owning falls, running rises, lowest year | engineering economics | yes | - | new card |
| `eng.safety.risk` | 2/5 strategy | Hierarchy of controls | Upside-down pyramid, strongest on top | NIOSH | yes | - | new card |
| `eng.safety.bowtie` | 1/5 bowtie | Bow-tie | Causes left, knot, effects right, barriers across | ICI / Shell practice | yes | - | new card |
| `eng.safety.bowtie` | 2/5 barrier | Swiss cheese model | Slices with holes that line up once | Reason, 1990 | yes | - | new card |
| `eng.safety.incidents` | 1/5 nearmiss | Incident pyramid | 1, 29, 300; the back says where it misleads | Heinrich, 1931; Bird, 1969 | yes | - | new card |
| `eng.safety.culture` | 3/5 ladder | Safety culture ladder | Five rungs | Westrum; Hudson | yes | - | new card |
| `eng.safety.culture` | 1/5 safety2 | Safety-I and Safety-II | Bell: the rare bad end and the large good middle | Hollnagel | yes | - | new card |
| `eng.spc.measerror` | 1/4 error | Off target or spread | Four targets with dots | measurement textbooks | yes | - | new card |
| `eng.spc.attribute` | 2/5 errors | Escapes and false rejects | 2x2 of truth and verdict | detection theory | yes | - | new card |
| `eng.spc.limits` | 1/4 voice | Two voices | Process limits and customer limits on one ruler | Wheeler | first | - | new card |
| `eng.spc.ppk` | 2/5 ppk | Cpk and Ppk | Small bells wandering inside one wide bell | AIAG SPC | first | - | new card |
| `eng.spc.capspec` | 4/5 cpm | Taguchi loss | Loss grows from the target, not from the limit | Taguchi | yes | - | new card |
| `eng.spc.patterns` | 1/5 shape | Chart patterns | Six small charts: shift, trend, cycle, mixture, hugging, outlier | Western Electric, 1956 | yes | - | new card |
| `eng.switchgear.safety` | 1/5 rules | Five safety rules | Five locks in fixed order | EN 50110; NEN 3140 | first | - | new card |
| `eng.transformers.dga` | 2/5 duval | Duval triangle | Three gases, zones for faults | Duval, 1970s; IEC 60599 | yes | - | new card |
| `eng.lines.safety` | 3/4 pl | Risk graph for PL | Branches S, F, P to PL a to e; replaces the flow | ISO 13849-1 | yes | picture, moving figure (lesson) | moves to the card |
| `eng.maintenance.failure` | 1/5 bathtub | Bathtub curve | Three zones; replaces the flow drawing | reliability engineering | yes | picture | moves to the card |
| `eng.quality.tolerance` | 1/6 nominal | Tolerance field | LSL, nominal and USL on a ruler; the table becomes the back | dimensioning practice | yes | picture | moves to the card |
| `eng.flow.bottleneck` | 4/5 little | Little's law | Same model; card in the Projects lesson that works it out | Little, 1961 | first | moving figure (lesson) | shares the card of `pm.measure.little` |
| `eng.gridbasics.load` | 1/6 kva | Power triangle | Card in Power | electrical engineering | first | film (lesson) | shares the card of `eng.power.reactive` |
| `eng.gridops.switching` | 2/5 rules | Five safety rules | Card in Switchgear | EN 50110 | first | - | shares the card of `eng.switchgear.safety` |
| `eng.gridops.assets` | 2/5 matrix | Risk matrix | Same model | risk practice | first | - | shares the card of `eng.reliability.criticality` |
| `eng.itbasics.segment` | 3/5 dmz | Purdue levels and DMZ | Card in the OT module | Williams, Purdue | first | - | shares the card of `eng.ot.purdue` |
| `eng.quality.gdt` | 2/6 frame | Feature control frame | Same model | ASME Y14.5 | first | - | shares the card of `eng.drawings.gdt` |
| `eng.quality.datatools` | 3/6 pareto | Pareto chart | Same model | Juran, after Pareto | first | - | shares the card of `pm.analyse.pareto` |
| `eng.drawings.loop` | 1/5 parts | Control loop | The moving figure already lets him change the loop | control engineering | first | moving figure (lesson) | has a picture |
| `eng.gridbasics.levels` | 2/4 levels | Voltage levels | The moving figure shows it | grid practice | first | moving figure (lesson) | has a picture |
| `eng.gridops.outage` | 3/5 ring | Open ring | Film and moving figure | grid practice | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.gridplanning.redundancy` | 1/5 n1 | N-1 | Film and moving figure | grid practice | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.improve.doe` | 1/4 words | Factorial cube | The moving figure shows it | Fisher; Box, Hunter and Hunter | first | moving figure (lesson) | has a picture |
| `eng.industry40.vision` | 3/5 errors | Two errors, one threshold | The moving figure shows it | detection theory | first | moving figure (lesson) | has a picture |
| `eng.joining.spotlobe` | 1/4 window | Weld lobe | Moving figure and table | resistance welding | first | moving figure (lesson) | has a picture |
| `eng.joining.bolting` | 3/6 friction | Where the torque goes | The film draws exactly this | bolting handbooks | yes | moving figure (lesson), film (lesson) | has a picture |
| `eng.joining.jointdesign` | 1/5 springs | Joint diagram | The film draws exactly this | VDI 2230 | yes | film (lesson) | has a picture |
| `eng.lines.linebasics` | 2/4 slowest | Slowest station | Film and moving figure | line design | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.lines.pokayoke` | 1/5 levels | Prevent, detect, inspect | Film and moving figure | poka-yoke practice | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.lines.sequencing` | 1/4 level | Heijunka | Film and moving figure | Toyota | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.machining.fixtures` | 2/6 dof | 3-2-1 principle | The moving figure shows it | workholding textbooks | first | moving figure (lesson) | has a picture |
| `eng.maintenance.condition` | 1/4 pf | P-F curve | The moving figure shows it | RCM; Moubray | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.mechanics.strength` | 1/6 curve | Stress-strain curve | The film draws exactly this | materials textbooks | yes | film (lesson) | has a picture |
| `eng.mechanics.fatigue` | 3/6 curve | S-N curve | The film draws exactly this | Wöhler | yes | film (lesson) | has a picture |
| `eng.moulding.cycle` | 1/6 steps | Moulding cycle | Film and moving figure | moulding textbooks | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.moulding.process` | 2/6 window | Process window | Moving figure and table | moulding textbooks | first | picture, moving figure (lesson) | has a picture |
| `eng.quality.variation` | 2/6 bell | Normal curve, 68-95-99.7 | The film draws exactly this | Gauss; Shewhart's use | yes | film (lesson) | has a picture |
| `eng.quality.capability` | 2/6 cpk | Cp and Cpk | Film and moving figure | Kane, 1986 | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.quality.spc` | 1/6 chart | Control chart | The film draws exactly this | Shewhart, 1924 | yes | film (lesson) | has a picture |
| `eng.reliability.weibull` | 3/5 shape | Weibull shapes | The moving figure shows it | Weibull, 1951 | first | - | has a picture |
| `eng.spc.tampering` | 2/5 funnel | Funnel experiment | The film shows it | Deming | first | film (lesson) | has a picture |
| `eng.switchgear.devices` | 5/5 capability | What each switch can break | The film draws exactly this | our own | own | film (lesson) | has a picture |
| `eng.switchgear.selectivity` | 2/4 grading | Time-current grading | Film and moving figure | protection engineering | first | moving figure (lesson), film (lesson) | has a picture |
| `eng.switchgear.protection` | 1/5 chain | Protection chain | The film shows it | protection engineering | first | film (lesson) | has a picture |
| `eng.transformers.principle` | 1/5 ratio | Turns ratio | Film and moving figure | physics textbooks | first | moving figure (lesson), film (lesson) | has a picture |

**Projects** (124)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `pm.agile.whyagile` | 2/5 rounds | Waterfall and rounds | Left one long fall, right short loops | Royce, 1970, drew the steps | yes | - | new card |
| `pm.agile.whyagile` | 3/5 manifesto | Agile Manifesto values | Four pairs on a balance, left heavier, right not empty | Beck and others, 2001 | yes | - | new card |
| `pm.agile.scrumbasics` | 1/4 sprint | Scrum on one page | Backlog, sprint ring, day ring, increment | Schwaber and Sutherland | yes | - | new card |
| `pm.agile.refine` | 3/5 splitting | Slice the cake | A slice through all layers against one layer | agile teaching picture | yes | - | new card |
| `pm.analyse.funnel` | 2/4 funnel | Analyse funnel | Many causes in, three out, one proven | Six Sigma practice | yes | - | new card |
| `pm.analyse.pareto` | 1/4 chart | Pareto chart | Bars high to low, climbing line, 80% mark | Juran, after Pareto | yes | - | new card |
| `pm.analyse.traps` | 1/4 third | Third factor | A and B move together because C pushes both | statistics textbooks | yes | - | new card |
| `pm.analyse.constraint` | 2/4 kingman | Why a queue explodes | Waiting shoots up after 80 to 85% | Kingman, 1961 | yes | - | new card |
| `pm.approach.route` | 1/5 phases | DMAIC | Five arrows with the question of each | Six Sigma practice | yes | - | new card |
| `pm.approach.families` | 1/6 four | Method families | Own: is the goal clear, is the way clear; four families in place | our own | own | - | new card |
| `pm.close.runchart` | 1/4 median | Run chart | Dots, median, eight on one side | quality practice | yes | - | new card |
| `pm.close.lessonbank` | 3/4 loops | Single and double loop | Small loop to the action, large one to the rule | Argyris and Schön | yes | - | new card |
| `pm.consult.trust` | 1/5 equation | Trust equation | Three blocks on the line, one below that pulls it down | Maister, Green and Galford, 2000 | yes | - | new card |
| `pm.consult.pricing` | 1/5 forms | Who carries the risk | Own: day rate to fixed price as a seesaw between client and you | our own | own | - | new card |
| `pm.consult.scale` | 1/5 maister | Brains, grey hair, procedure | Line from new to known, price falling | Maister, 1993 | first | - | new card |
| `pm.devops.tests` | 2/4 pyramid | Test pyramid | Many small, few large | Cohn, 2009 | first | - | new card |
| `pm.devops.trunk` | 3/5 trunk | Trunk and long branch | Short twigs against one long branch | version control practice | yes | - | new card |
| `pm.devops.metricsuse` | 4/5 jcurve | J-curve | Down first, then up; do not stop in the dip | DORA | yes | - | new card |
| `pm.devops.flags` | 1/4 switch | Feature flag | Own: the lamp hangs, the switch is off | our own | own | - | new card |
| `pm.devops.strategies` | 5/5 pick | Blue-green, canary, rolling | Three small rows of servers | release practice | yes | - | new card |
| `pm.devops.sla` | 2/4 priority | Impact and urgency | Grid that gives P1 to P4 | ITIL | yes | - | new card |
| `pm.formats.session` | 4/4 room | 1-2-4-All | Dots that join: one, two, four, all | Lipmanowicz and McCandless | yes | - | new card |
| `pm.intake.issuetree` | 2/5 tree | Issue tree | Question, branches without overlap or gap | McKinsey practice; Minto (MECE) | yes | - | new card |
| `pm.intake.sipoc` | 1/5 whatis | SIPOC | Five columns; read from the middle out | Six Sigma practice | yes | - | new card |
| `pm.intake.proposal` | 2/5 scq | Situation, complication, question | Calm line, break, question mark | Minto | first | - | new card |
| `pm.itproject.mvp` | 1/4 buckets | MoSCoW | Four bins; the Must bin is not the whole box | Clegg, 1994 | yes | - | new card |
| `pm.itproject.mvp` | 4/4 whole | MVP: thin but whole | Own: a thin slice from order to invoice against half a finished screen | our own | own | - | new card |
| `pm.itproject.scopegov` | 1/5 triangle | Project triangle | Time, cost, scope; two fixed, one moves | Barnes, 1969 | yes | - | new card |
| `pm.itproject.selection` | 2/5 matrix | Weighted scoring | Weights first, scores after, one total | decision practice | yes | - | new card |
| `pm.itproject.tco` | 1/5 tco | Total cost of ownership | Licence above water, the rest below | Gartner, 1987 | yes | - | new card |
| `pm.itproject.rollout` | 3/5 bang | Big bang or phased | Own: one jump or a stair with bridges | our own | own | - | new card |
| `pm.itproject.uat` | 1/5 levels | Test levels (V-model) | Left what you asked, right how you check it | systems engineering; ISTQB | yes | - | new card |
| `pm.land.training` | 2/4 twi | Job Instruction, four steps | Prepare, show, try, follow up | TWI, 1940s | yes | - | new card |
| `pm.land.training` | 4/4 check | Kirkpatrick levels | Four stairs; most stop at the first | Kirkpatrick, 1959 | yes | - | new card |
| `pm.land.sdca` | 1/3 two | SDCA and PDCA | Wheel up the slope, wedge behind it | Imai; Deming | first | - | new card |
| `pm.land.change` | 2/4 models | Kotter's eight steps | Eight stairs in three landings | Kotter, 1996 | yes | - | new card |
| `pm.land.sustain` | 1/3 dip | Three-month dip | Own: result falls after the applause; checks lift it | our own | own | - | new card |
| `pm.lead.power` | 1/5 sources | Sources of power | Role on the left, person on the right; which do you have | French and Raven, 1959 | yes | - | new card |
| `pm.lead.influence` | 4/5 map | Influence and stance | Who is strong and neutral: start there | change practice | yes | - | new card |
| `pm.lead.coalition` | 2/5 rings | Coalition in rings | Own: three people, their networks, the hall | our own | own | - | new card |
| `pm.lead.feedback` | 1/5 sbi | SBI | Three blocks: when, what you saw, what it did | Center for Creative Leadership | yes | - | new card |
| `pm.lead.candor` | 2/5 quadrants | Radical Candor | Care against challenge | Scott, 2017 | yes | - | new card |
| `pm.lead.difficult` | 1/5 three | Three conversations | Facts above water, feelings and identity below | Stone, Patton and Heen, 1999 | first | - | new card |
| `pm.lead.kata` | 1/5 shape | Improvement kata | Stairs into fog towards the target | Rother, 2009 | yes | - | new card |
| `pm.lead.situational` | 1/5 styles | Situational Leadership | Direct, coach, support, delegate | Hersey and Blanchard | yes | - | new card |
| `pm.lead.situational` | 3/5 grow | GROW | Goal, reality, options, will | Whitmore and others | yes | - | new card |
| `pm.lead.stages` | 1/5 five | Tuckman's stages | Line dips at storming, then climbs | Tuckman, 1965; Tuckman and Jensen, 1977 | yes | - | new card |
| `pm.lead.teams` | 1/5 pyramid | Lencioni's pyramid | Trust below, results on top | Lencioni, 2002 | yes | - | new card |
| `pm.lead.safety` | 1/5 zones | Safety and standards | Apathy, comfort, anxiety, learning | Edmondson | yes | - | new card |
| `pm.measure.walk` | 2/4 eight | Eight wastes | Eight small scenes on one route; the office table stays | Ohno's seven plus one | yes | - | new card |
| `pm.measure.map` | 1/3 lanes | Swimlane map | Lanes per role; every crossing is a wait | Rummler and Brache | yes | - | new card |
| `pm.measure.flowbasics` | 1/4 times | Lead time and process time | Own: a long grey line with four thin green pieces | our own | own | - | new card |
| `pm.measure.little` | 1/4 law | Little's law | A pipe: what is in it, what leaves, how long one stays | Little, 1961 | yes | - | new card |
| `pm.measure.metrics` | 3/4 percentile | Average and percentile | Own: long tail; where the average sits, where 9 in 10 sit | our own | own | - | new card |
| `pm.negotiate.interests` | 1/4 position | Position and interest | What they say above water, why below | Fisher and Ury, 1981 | yes | - | new card |
| `pm.negotiate.batna` | 1/4 walkaway | BATNA and the zone | Two bars that overlap, or not | Fisher and Ury; Raiffa | yes | - | new card |
| `pm.negotiate.concede` | 2/4 pattern | Concession pattern | Own: steps that shrink tell them where the floor is | our own | own | - | new card |
| `pm.negotiate.package` | 1/4 value | Claim and create | Own: cut the cake, or bake it larger first | our own | own | - | new card |
| `pm.negotiate.no` | 1/4 yesnoyes | Yes, no, yes | Roots, trunk, branch: own yes, no, offer | Ury, 2007 | first | - | new card |
| `pm.negotiate.assert` | 3/5 modes | Five conflict modes | Own aim against theirs, one in the middle | Thomas and Kilmann, 1974 | yes | - | new card |
| `pm.outside.humility` | 2/5 trap | Dunning-Kruger | The real chart, not the internet mountain | Kruger and Dunning, 1999 | yes | - | new card |
| `pm.outside.fail` | 2/5 premortem | Premortem | Stand in the future, look back at the wreck | Klein, 2007 | yes | - | new card |
| `pm.outside.estimates` | 3/5 reference | Outside view | Your plan as one dot in the cloud of earlier ones | Kahneman and Tversky; Flyvbjerg | yes | - | new card |
| `pm.outside.decide` | 1/5 doors | One-way and two-way doors | A swing door and a door without a handle | Bezos, 2016 | yes | - | new card |
| `pm.plan.wbs` | 2/5 tree | Work breakdown structure | Result, parts, packages | US DoD, 1950s-60s; PMI | yes | - | new card |
| `pm.plan.network` | 2/5 forward | Activity box | Earliest on top, latest below, float in the middle | network planning | yes | - | new card |
| `pm.plan.compress` | 1/4 two | Crash or overlap | Own: a shorter bar costs money, an overlap costs risk | our own | own | - | new card |
| `pm.plan.estimate` | 1/5 range | Three-point estimate | Leaning hill with best, likely, worst | PERT, 1958 | yes | - | new card |
| `pm.plan.spread` | 3/5 confidence | P50 and P80 | S-curve: read a date at your confidence | risk analysis | first | - | new card |
| `pm.plan.chain` | 2/5 buffer | Critical chain | Small safeties cut out, one buffer at the end | Goldratt, 1997 | yes | - | new card |
| `pm.plan.chain` | 4/5 fever | Fever chart | Work done against buffer used | critical chain practice | yes | - | new card |
| `pm.plan.raci` | 1/5 letters | RACI | One row per result, exactly one A | project practice | yes | - | new card |
| `pm.plan.capacity` | 2/5 histogram | Resource histogram | Bars over the line, moved to the right | project practice | yes | - | new card |
| `pm.portfolio.tranches` | 1/3 saturation | Change saturation | Own: one team as a glass, three projects pour | our own | own | - | new card |
| `pm.portfolio.prioritise` | 2/3 line | Portfolio line | Own: ranked cards, a line where the people run out | our own | own | - | new card |
| `pm.portfolio.costofdelay` | 1/3 cod | Cost of delay | Money that leaks each month before go-live | Reinertsen | yes | - | new card |
| `pm.portfolio.gates` | 1/4 stagegate | Stage gates | Phases and gates with four ways out | Cooper | yes | - | new card |
| `pm.portfolio.benefitsmap` | 1/4 read | Benefits map | Built from right to left | Ward and Daniel; MSP | yes | - | new card |
| `pm.portfolio.realism` | 1/3 iron | Iron law of projects | All, 8.5% and 0.5% as dots | Flyvbjerg | yes | - | new card |
| `pm.run.status` | 2/4 melon | Watermelon project | Green skin, red inside | project slang | first | - | new card |
| `pm.run.workstreams` | 1/4 split | Brooks's law | 3 people 3 lines, 6 people 15 lines | Brooks, 1975 | yes | - | new card |
| `pm.scaled.wsjf` | 2/5 rank | WSJF | Two jobs on a scale: delay cost over size; the table stays | Reinertsen; SAFe | first | - | new card |
| `pm.scaled.stagegate` | 2/5 cost | Cost of change curve | Drawing, test, street: cost climbs | Boehm, 1981 | first | - | new card |
| `pm.scaled.longlead` | 4/5 setbased | Set-based design | Several options that fall away on proof | Ward, Liker and others, 1995 | first | - | new card |
| `pm.scaled.hybridgov` | 3/5 wsf | Water-Scrum-Fall | Sprints jammed between two waterfalls | West, 2011 | first | - | new card |
| `pm.scaled.descale` | 2/5 conway | Conway's law | Org chart and system as mirror images | Conway, 1968 | yes | - | new card |
| `pm.stuck.diagnose` | 1/4 kinds | Four kinds of stuck | Own: four gates on one road; the first shut one is yours | our own | own | - | new card |
| `pm.stuck.rootcause` | 2/5 iceberg | Iceberg model | Event, pattern, structure, belief | systems thinking; origin uncertain | first | - | new card |
| `pm.stuck.cynefin` | 1/5 intro | Cynefin | Four areas and the middle, with what to do first | Snowden, 1999 | yes | - | new card |
| `pm.stuck.blocker` | 2/5 levels | Three levels of resistance | Head, heart, trust | Maurer | first | - | new card |
| `pm.close.attribution` | 2/5 did | Difference in differences | Two lines and the gap; replaces the flow | econometrics | yes | picture | moves to the card |
| `pm.close.report` | 2/4 pyramid | Pyramid principle | Answer on top, three reasons, facts below | Minto, 1985 | yes | picture | moves to the card |
| `pm.devops.fourkeys` | 4/5 together | DORA four keys | Two dials speed, two dials calm; tree goes, table stays | Forsgren, Humble and Kim | first | picture | moves to the card |
| `pm.formats.workshop` | 3/5 arc | Diverge and converge | Diamond: open, wide, narrow, close | Kaner | yes | picture | moves to the card |
| `pm.intake.stakeholders` | 2/5 map | Stakeholder map | Influence against interest; the grid moves to the card | Mendelow, 1981 (often cited as 1991) | yes | picture | moves to the card |
| `pm.land.standardwork` | 1/4 what | Three parts of standard work | Takt, sequence, stock; the tree moves to the card | Ohno, Toyota | yes | picture | moves to the card |
| `pm.land.skills` | 2/4 iluo | Skills matrix with ILUO | Names, jobs, four strokes; the flow becomes the back | Lean practice | first | picture | moves to the card |
| `pm.land.change` | 3/4 adkar | ADKAR | Five doors; find the shut one | Hiatt, Prosci | yes | picture | moves to the card |
| `pm.land.tiered` | 1/3 ladder | Tiered meetings | Stairs with up and back down; the flow goes | Lean practice | first | picture | moves to the card |
| `pm.land.benefits` | 1/3 chain | Output, outcome, benefit | Three stones in a pond, ring after ring | programme practice | yes | picture | moves to the card |
| `pm.run.earned` | 1/4 values | Earned value | Three lines: planned, earned, spent; the table is the back | US DoD, 1960s | yes | picture | moves to the card |
| `pm.run.exception` | 1/4 bounds | Management by exception | A road with two edges; a call before you cross | PRINCE2 | yes | picture | moves to the card |
| `pm.agile.flowsteer` | 4/5 util | Utilisation and waiting | Same curve | Kingman, 1961 | first | film (lesson) | shares the card of `pm.analyse.constraint` |
| `pm.analyse.funnel` | 3/4 fishbone | Fishbone | Same model; the tree picture here stays | Ishikawa | first | picture | shares the card of `eng.improve.fishbone` |
| `pm.devops.environments` | 1/5 otap | DTAP street | Same model | Dutch IT practice | first | - | shares the card of `eng.itbasics.releases` |
| `pm.devops.sla` | 4/4 melon | Watermelon SLA | Same picture | IT service practice | first | - | shares the card of `pm.run.status` |
| `pm.intake.problemstatement` | 4/5 isisnot | Is / is-not | Same model | Kepner and Tregoe | first | - | shares the card of `eng.improve.isisnot` |
| `pm.negotiate.scope` | 1/4 triangle | Project triangle | Same model | Barnes | first | - | shares the card of `pm.itproject.scopegov` |
| `pm.outside.credibility` | 1/5 trust | Trust equation | Same model | Maister, Green and Galford | first | - | shares the card of `pm.consult.trust` |
| `pm.outside.stakeholders` | 2/5 pyramid | Pyramid principle | Same model | Minto | first | - | shares the card of `pm.close.report` |
| `pm.plan.risk` | 2/5 score | Risk score | Same matrix | risk practice | first | - | shares the card of `eng.reliability.criticality` |
| `pm.portfolio.benefits` | 1/3 levels | Output, outcome, benefit | Same chain | programme practice | first | - | shares the card of `pm.land.benefits` |
| `pm.run.tiers` | 1/3 rule | Tier meetings | Same; the flow here stays | Lean practice | first | picture | shares the card of `pm.land.tiered` |
| `pm.agile.forecast` | 1/5 cone | Cone of uncertainty | The film draws exactly this | Boehm; McConnell | yes | film (lesson) | has a picture |
| `pm.agile.forecast` | 3/5 montecarlo | Monte Carlo forecast | The film shows it | agile practice | first | film (lesson) | has a picture |
| `pm.agile.board` | 2/5 board | Kanban board | The film shows it | Anderson | first | film (lesson) | has a picture |
| `pm.agile.wip` | 1/5 limit | WIP limit | The film shows it | Kanban | first | film (lesson) | has a picture |
| `pm.agile.flowmetrics` | 3/5 little | Little's law | The film shows it | Little, 1961 | first | film (lesson) | has a picture |
| `pm.agile.flowsteer` | 3/5 cfd | Cumulative flow diagram | The film draws exactly this | Kanban practice | yes | film (lesson) | has a picture |
| `pm.plan.schedule` | 3/5 slack | Critical path | The film shows it | Kelley and Walker, 1950s | first | film (lesson) | has a picture |
| `pm.plan.schedule` | 5/5 gantt | Gantt chart | The film draws exactly this | Gantt, 1910s | yes | film (lesson) | has a picture |
| `pm.scaled.piplanning` | 5/5 board | Programme board | The grid is there | SAFe | first | picture | has a picture |
| `pm.scaled.backlog` | 1/5 ladder | Epic, feature, story | The tree is there | agile practice | first | picture | has a picture |
| `pm.scaled.less` | 5/5 feature | Feature teams | The grid is there | Larman and Vodde | first | picture | has a picture |

**Speaking** (7)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `speak.voice.chunk` | 1/5 groups | Thought groups | Own: one sentence as blocks and gaps, the key word large | our own | own | - | new card |
| `speak.voice.stress` | 1/5 meaning | One sentence, four meanings | Same words, the raised one moves | speech training | yes | - | new card |
| `speak.voice.endings` | 1/5 fall | Falling and rising end | Two pitch lines over the same words | phonetics | yes | - | new card |
| `speak.words.tone` | 2/5 build | See, think, want | Own: three stones across the water; skip one and you fall in | our own | own | - | new card |
| `speak.words.range` | 2/5 build | Range, condition, date | Own: a band on a ruler, what moves it, when it narrows | our own | own | - | new card |
| `speak.words.trim` | 1/5 shape | One sentence, three points, stop | Own: a headline, three pegs, a full stop | our own | own | - | new card |
| `speak.words.feedback` | 1/5 four | Feedback in four sentences | SBI plus a request; the back names the extra step | based on SBI | first | - | shares the card of `pm.lead.feedback` |

**Performance** (35)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `perf.behaviour.gaming` | 1/4 goodhart | Goodhart's law | The needle bent by hand while the tank stays empty; the chart stays | Goodhart, 1975; Strathern, 1997 | yes | - | new card |
| `perf.behaviour.bonusread` | 2/5 threshold | All-or-nothing bonus | Flat, cliff, flat; who still tries | Jensen, 2003 | first | - | new card |
| `perf.conversation.purpose` | 2/4 split | Fact, explanation, judgement | Own: three trays for one sentence; the example stays | our own | own | - | new card |
| `perf.dashboards.clean` | 2/6 five | Which chart for which question | Four questions, four tiny charts | Few; Cleveland | first | - | new card |
| `perf.goals.smart` | 1/4 what | SMART | Own twist on a known word: a clean arrow in the wrong target; letters on the back | Doran, 1981 | yes | - | new card |
| `perf.goals.stretch` | 2/4 fit | When a stretch goal fits | Recent success against spare room | Sitkin and others, 2011 | first | - | new card |
| `perf.goals.linesight` | 1/4 down | Goal cascade | One goal in three layers, one line to your team | MBO to hoshin | first | - | new card |
| `perf.goals.hoshin` | 3/4 catchball | Catchball | A ball between two levels, changed at each throw | hoshin kanri practice | yes | - | new card |
| `perf.goals.hoshin` | 4/4 matrix | X-matrix | Four sides around an X, dots in the corners | Jackson; hoshin practice | first | - | new card |
| `perf.goals.onepage` | 1/4 letters | OGSM | Words on top, numbers beside, choices below | practice; often linked to P&G | yes | - | new card |
| `perf.goals.okrbasics` | 1/4 pair | OKR | One flag, three mile posts | Grove, Intel; Doerr | yes | - | new card |
| `perf.goals.wig` | 1/4 whirlwind | 4DX and the whirlwind | One post in a storm of daily work | McChesney, Covey and Huling | yes | - | new card |
| `perf.kpis.steer` | 2/4 leadlag | Leading and lagging | Windscreen and mirror | performance practice | first | - | new card |
| `perf.kpis.basket` | 1/4 guard | Push number and guard | A seesaw: speed down, faults up | Grove's paired indicators | first | - | new card |
| `perf.kpis.predict` | 1/4 two | Two tests for a leading number | Own: can they move it, does it move the result | our own | own | - | new card |
| `perf.rhythm.monthly` | 1/5 chart | Bowling chart | Twelve months, plan above actual, red and green | hoshin practice | first | - | new card |
| `perf.conversation.dialogue` | 1/5 facts | Facts, cause, commitment | Own: three stones; most jump to the last. The flow goes | our own | own | picture | moves to the card |
| `perf.data.reconcile` | 2/5 piles | Four piles | Two circles with four spots; the table is the back | our own | own | picture | moves to the card |
| `perf.kpis.steer` | 4/4 views | Balanced scorecard | Four views around the strategy; the tree goes | Kaplan and Norton, 1992 | yes | picture | moves to the card |
| `perf.kpis.chain` | 1/3 words | Input to outcome | Four stations on one line; the table is the back | logic model; W.K. Kellogg Foundation | yes | picture | moves to the card |
| `perf.kpis.drivers` | 3/3 read | KPI tree | Result on top, times and plus signs; the picture moves | DuPont, 1914 to 1920s | yes | picture | moves to the card |
| `perf.kpis.strategymap` | 1/4 arrow | Strategy map | Four floors, arrows up; the flow goes | Kaplan and Norton, 2000 | yes | - | moves to the card |
| `perf.rhythm.meetings` | 1/4 four | Four rhythms | Own: four wheels, the small one turns fast; the table is the back | our own | own | picture | moves to the card |
| `perf.variation.signals` | 1/6 two | Two questions, four decisions | The grid moves to the card | our own | own | picture | moves to the card |
| `perf.variation.react` | 2/4 wrong | Two ways to be wrong | Act or leave against signal or noise; the grid moves | Neyman and Pearson; Shewhart | yes | picture | moves to the card |
| `perf.variation.pressure` | 3/4 outcome | Good choice, bad luck | Choice against result; the grid moves | Russo and Schoemaker, 2002 | first | picture | moves to the card |
| `perf.dashboards.dense` | 1/5 bullet | Bullet graph | The live chart is there | Few, 2005 | first | picture | has a picture |
| `perf.dashboards.samelook` | 2/4 forms | One look per kind of number | The live chart is there | IBCS idea | first | picture | has a picture |
| `perf.dashboards.board` | 3/5 hourly | Hour-by-hour board | The table is there | Lean practice | first | picture | has a picture |
| `perf.data.error` | 1/3 ways | One side or both sides | The dot chart is there | measurement textbooks | first | picture | has a picture |
| `perf.data.mix` | 1/4 paradox | Simpson's paradox | The live chart is there | Simpson, 1951 | first | picture | has a picture |
| `perf.data.average` | 2/3 shapes | Three shapes, one average | The dot chart is there | statistics textbooks | first | picture | has a picture |
| `perf.variation.normal` | 2/4 words | Signal and noise | The live chart is there | Shewhart; Wheeler | first | - | has a picture |
| `perf.variation.regress` | 1/4 extreme | Back to normal | The live charts are there | Galton, 1886 | first | picture | has a picture |
| `perf.variation.smallcounts` | 4/4 funnel | Funnel plot | The live chart is there | Spiegelhalter, 2005 | first | picture | has a picture |

### Score 2: it helps

**Engineering** (124)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `eng.cost.costprice` | 1/5 lines | Cost price build-up | Own: a stack from material to overhead; which line grows when the batch shrinks | our own | own | - | new card |
| `eng.cost.abc` | 2/5 steps | Activity-based costing | Costs flow to activities, then through drivers to products | Cooper and Kaplan, 1988 | yes | - | new card |
| `eng.cost.shouldcost` | 4/5 learning | Learning curve | Hours per unit fall with every doubling | Wright, 1936 | yes | - | new card |
| `eng.cost.pricing` | 3/5 target | Target costing | Own: the same bar read two ways, cost plus margin against price minus margin | our own | own | - | new card |
| `eng.cost.makebuy` | 5/5 practice | Outsourcing death spiral | Own: fewer parts, dearer hour, next part leaves | our own | own | - | new card |
| `eng.cost.capex` | 1/5 payback | Payback curve | Cash first under zero, then up through the line | common finance chart | yes | - | new card |
| `eng.cost.capex` | 2/5 npv | Net present value | Own: later bars shrink on their way back to today | our own | own | - | new card |
| `eng.cost.waste` | 1/5 quality | Cost of quality | Prevention and appraisal against internal and external failure | Feigenbaum, 1956; Juran | yes | - | new card |
| `eng.cost.vsc` | 4/5 box | Box score | One page: operational, capacity, financial | Maskell | first | - | new card |
| `eng.cost.savings` | 1/4 bridge | Savings bridge | From old cost to new cost in blocks for price, volume and your effect | waterfall chart | yes | - | new card |
| `eng.cyber.iec62443` | 3/5 roles | Three roles in IEC 62443 | Own: owner, integrator and supplier around one machine | our own | own | - | new card |
| `eng.cyber.seclevels` | 1/5 levels | Security levels SL 1 to 4 | Four steps, from a slip to a well-funded attacker | IEC 62443 | yes | - | new card |
| `eng.cyber.reporting` | 2/5 three | 24 h, 72 h, one month | Own: a time line with three report moments | our own | own | - | new card |
| `eng.drawings.change` | 1/4 steps | ECR to ECN | Request, decision, notice, new revision | change practice | yes | - | new card |
| `eng.drawings.dims` | 4/4 fits | Fits: clearance to press | Hole and shaft zones above and below zero | ISO 286 | yes | - | new card |
| `eng.drawings.sis` | 2/5 sif | Safety function chain | Sensor, logic, final element | IEC 61511 | yes | - | new card |
| `eng.drawings.sis` | 3/5 ce | Cause and effect matrix | Rows of causes, columns of actions, crosses | process industry | first | - | new card |
| `eng.drawings.tuning` | 1/5 bump | Bump test | Step in, S-shaped answer: dead time, gain, time constant | Ziegler and Nichols era | yes | - | new card |
| `eng.flow.precedence` | 1/5 diagram | Precedence diagram | Boxes with task times and arrows | assembly line balancing | first | - | new card |
| `eng.flow.teep` | 3/5 teep | TEEP | OEE bar inside the whole calendar | TPM practice | yes | - | new card |
| `eng.flow.wheel` | 3/5 matrix | Changeover matrix | From-to grid with minutes | scheduling practice | first | - | new card |
| `eng.fluids.flow` | 4/5 laminar | Laminar and turbulent | Layers sliding against swirling flow | Reynolds, 1883 | yes | - | new card |
| `eng.fluids.friction` | 2/5 factor | Moody chart | Friction factor lines against Reynolds number, simplified | Moody, 1944 | yes | - | new card |
| `eng.fluids.sizing` | 2/5 economic | Economic pipe diameter | Pipe cost up, energy cost down, lowest sum | textbook chart | first | - | new card |
| `eng.fluids.cavitation` | 3/5 npsh | NPSH margin | Own: what the pipe offers against what the pump asks | our own | own | - | new card |
| `eng.fluids.pumpsystem` | 1/5 efficiency | Wire to water | Energy band that gets thinner at motor, drive and pump | Sankey style | first | - | new card |
| `eng.fluids.transfer` | 1/5 modes | Three ways heat moves | Touch, flow and glow on one hot pipe | physics textbook | yes | - | new card |
| `eng.gridbasics.basics` | 1/6 push | Water picture for volts and amps | Pressure, flow and mill wheel; says where it stops being true | school picture | yes | - | new card |
| `eng.gridbasics.load` | 2/6 simul | Simultaneity | Own: ten small peaks that miss each other and one sum | our own | own | film (lesson) | new card |
| `eng.gridbasics.contract` | 1/5 link | Connection and transport right | Own: a wide door and a narrower ticket | our own | own | - | new card |
| `eng.gridops.chain` | 1/4 chain | Connection chain | Own: thin work blocks in long waiting | our own | own | - | new card |
| `eng.gridops.cmbasics` | 5/5 cycle | Daily congestion cycle | Own: forecast, ask, steer, settle around one day | our own | own | - | new card |
| `eng.gridplanning.demand` | 2/5 group | Coincidence curve | Factor falls as the group grows | Rusck and others | yes | - | new card |
| `eng.gridplanning.forecast` | 1/5 layers | Station forecast in layers | Own: four layers stacking up to the limit line | our own | own | - | new card |
| `eng.gridplanning.criteria` | 1/5 checks | Four design checks | Own: four gates on one cable | our own | own | - | new card |
| `eng.gridplanning.investment` | 5/5 noregret | No-regret step | Own: three futures as roads with one shared first stretch | our own | own | - | new card |
| `eng.gridplanning.deferral` | 1/5 value | Value of deferral | Own: flex cost rises until it crosses the yearly gain | our own | own | - | new card |
| `eng.improve.8d` | 1/4 steps | 8D | D0 to D8, containment as a dashed, temporary box beside D3 to D6 | Ford | yes | - | new card |
| `eng.improve.kaizen` | 2/5 shape | Kaizen event week | Weeks before, five days, weeks after | Lean practice | yes | - | new card |
| `eng.improve.system` | 1/5 rules | Four rules of the Toyota system | Four small scenes: work, link, path, improve | Spear and Bowen, 1999 | first | - | new card |
| `eng.industry40.dimensions` | 2/5 complete | Six data quality dimensions | Six gauges on one record | DAMA UK, 2013 | yes | - | new card |
| `eng.industry40.pipeline` | 1/5 layers | Data platform layers | Source to report, a clock at each step | vendor practice | first | - | new card |
| `eng.industry40.pipeline` | 2/5 elt | ETL and ELT | Own: the same three blocks in two orders | our own | own | - | new card |
| `eng.industry40.pipeline` | 3/5 store | Warehouse, lake, lakehouse | Own: shelves, a pool, shelves over a pool | our own | own | - | new card |
| `eng.industry40.ownership` | 1/5 roles | Owner, steward, custodian | Who decides, who tends, who keeps | data governance practice | yes | - | new card |
| `eng.industry40.twin` | 1/5 kinds | Digital twin kinds | Model, simulation, live twin: how the data flows | several authors | yes | - | new card |
| `eng.itbasics.datamodel` | 1/5 fanout | Fan-out | Own: one order row that becomes three and counts three times | our own | own | - | new card |
| `eng.itbasics.clientserver` | 3/5 layers | Three layers of an application | Screen, logic, data | three-tier architecture | yes | - | new card |
| `eng.itbasics.integration` | 1/5 queue | Message queue | Own: a tray between two desks; one goes home, the other works on | our own | own | - | new card |
| `eng.itbasics.releases` | 1/5 version | MAJOR.MINOR.PATCH | The number cut in three with what each promises | Preston-Werner, SemVer | yes | - | new card |
| `eng.joining.wps` | 1/4 route | WPQR to WPS | Test piece, proof, recipe, welder | ISO 15614, ISO 15609 | yes | moving figure (lesson) | new card |
| `eng.joining.choosejoint` | 2/5 galvanic | Galvanic series | Metals on a ladder; far apart is risk | corrosion tables | yes | moving figure (lesson) | new card |
| `eng.lines.detection` | 3/5 escapes | Escapes and catches | Own: a stream of red dots through a sieve | our own | own | moving figure (lesson) | new card |
| `eng.lines.plc` | 3/4 scan | PLC scan cycle | Read, think, write, again | PLC textbooks | yes | moving figure (lesson), film (lesson) | new card |
| `eng.lines.autobasics` | 1/4 four | Four automation questions | Own: volume against variation, with labour and quality as marks | our own | own | moving figure (lesson) | new card |
| `eng.maintenance.pmreview` | 2/6 outcomes | Keep, drop, change, convert | Own: one question that sends a task four ways | our own | own | - | new card |
| `eng.maintenance.cilt` | 1/5 standard | CILT | Four hands: clean, inspect, lubricate, tighten | TPM practice | first | - | new card |
| `eng.maintenance.amsteps` | 1/5 steps | Seven AM steps | Seven stairs with an audit between | JIPM | first | - | new card |
| `eng.maintenance.cmms` | 2/5 flow | Work order flow | Request to feedback, back into the history | maintenance practice | first | - | new card |
| `eng.maintenance.workmix` | 2/5 planned | Where the hours go | Own: all hours split twice, the reactive part marked | our own | own | - | new card |
| `eng.mechanics.toughness` | 3/5 transition | Brittle-ductile curve | S-curve over temperature | Charpy testing | yes | - | new card |
| `eng.mechanics.snlife` | 4/5 miner | Miner's rule | A glass that fills with damage | Palmgren, 1924; Miner, 1945 | yes | - | new card |
| `eng.mechanics.designation` | 1/5 usage | Reading S355J2 | The name cut in pieces | EN 10027 | yes | - | new card |
| `eng.ot.hierarchy` | 1/4 ladder | Equipment hierarchy | Enterprise, site, area, line, unit | ISA-95 | yes | - | new card |
| `eng.ot.hierarchy` | 2/4 mom | Four operations areas | Production, quality, maintenance, inventory around one order | ISA-95 | first | - | new card |
| `eng.ot.beyond` | 3/4 place | Where a task belongs | Own: a time ruler from milliseconds to months with PLC, edge and cloud on it | our own | own | - | new card |
| `eng.ot.orderflow` | 1/4 flows | Orders down, confirmations up | Own: two escalators between ERP and floor | our own | own | - | new card |
| `eng.ot.historian` | 2/4 interval | Deadband | Own: a line in a band; only dots that leave it are stored | our own | own | - | new card |
| `eng.ot.opcua` | 1/4 model | OPC UA information model | A machine as a tree of named, typed values | OPC Foundation | yes | - | new card |
| `eng.ot.change` | 1/4 moc | Management of change | Ask, judge, do, record, with the baseline under it | process safety practice | first | - | new card |
| `eng.ot.governance` | 1/4 models | Three IT/OT models | Own: apart, together, bridge | our own | own | - | new card |
| `eng.power.energy` | 1/5 profile | Load profile | Night base, day peak, limit | energy audits | first | - | new card |
| `eng.power.energy` | 5/5 order | Order of attack | Own: stairs from switch off to buy new | our own | own | - | new card |
| `eng.power.motors` | 3/5 torque | Motor torque curve | Start, top and working point | motor textbooks | yes | film (lesson) | new card |
| `eng.power.harmonics` | 1/5 source | Harmonics | Smooth wave plus small ones is a bent wave | Fourier | yes | - | new card |
| `eng.process.types` | 2/4 batch | Batch and continuous | Own: a pan and a pipe | our own | own | - | new card |
| `eng.process.strategies` | 1/4 cascade | Cascade control | A loop inside a loop | control textbooks | yes | - | new card |
| `eng.process.mass` | 1/4 balance | Mass balance | A box: in, out, what stays | process engineering | yes | - | new card |
| `eng.process.blending` | 2/4 recycle | Recycle and purge | A loop with a small tap | process engineering | first | - | new card |
| `eng.process.pinch` | 1/4 sankey | Sankey diagram | Band widths are energy | Sankey, 1898 | yes | - | new card |
| `eng.process.debottleneck` | 1/4 profile | Capacity profile | Bars per step, lowest one marked | process engineering | first | - | new card |
| `eng.quality.stackup` | 3/6 rss | Worst case and RSS | Own: two rods end to end, or as the sides of a right angle | our own | own | - | new card |
| `eng.quality.sigma` | 5/6 rty | Rolled yield, hidden factory | Yield shrinks at each door; a side loop for rework | Six Sigma practice | yes | - | new card |
| `eng.quality.datatools` | 2/6 histogram | Histogram | Parts in bins; three shapes on the back | Pearson | yes | - | new card |
| `eng.quality.spcpractice` | 4/6 precontrol | Pre-control | Green middle half, yellow edges, red outside | Shainin circle, 1950s | first | - | new card |
| `eng.quality.fmea` | 2/6 scores | FMEA: S, O and D | Own: three dials on one failure; which action turns which | our own | own | - | new card |
| `eng.quality.controlplan` | 1/6 plan | Control plan | One filled row: what, how, how often, and then | AIAG | first | - | new card |
| `eng.reliability.fmeca` | 2/5 columns | FMECA sheet | One row read from left to right | MIL-P-1629; IEC 60812 | yes | - | new card |
| `eng.reliability.riskbased` | 3/5 rule | Risk removed against cost | Own: euros of risk against euros a year | our own | own | - | new card |
| `eng.reliability.functions` | 2/5 standard | What we want, what it can | Two lines with the margin between them | Moubray, RCM II | first | - | new card |
| `eng.reliability.rcm` | 1/6 seven | Seven RCM questions | Seven stairs; three about failing, four about doing | SAE JA1011 | yes | - | new card |
| `eng.reliability.rcm` | 4/6 task | RCM decision tree | Seen or hidden, safety or money, then the task | Nowlan and Heap | yes | - | new card |
| `eng.reliability.program` | 1/6 cycle | Reliability loop | Own: data, analysis, change, measure | our own | own | - | new card |
| `eng.reliability.availability` | 1/6 split | Where downtime goes | Repair is a thin slice of waiting | reliability engineering | first | - | new card |
| `eng.safety.loto` | 3/5 steps | Lock-out steps | Stop, isolate, lock, drain, try | OSHA; Dutch practice | yes | - | new card |
| `eng.safety.arcflash` | 3/5 zones | Zones around live parts | Rings around the conductor | EN 50110 | yes | - | new card |
| `eng.safety.machinerisk` | 1/5 steps | Three-step method | Design it out, guard it, tell about it | ISO 12100 | first | - | new card |
| `eng.safety.safetyfunction` | 2/5 four | What makes a PL | Own: four sliders that feed one level | our own | own | - | new card |
| `eng.safety.culture` | 2/5 gap | Work as imagined, as done | Straight line and the real one drifting | Hollnagel; Dekker | first | - | new card |
| `eng.spc.msa` | 3/4 split | Gauge R&R split | Spread splits into part and gauge, gauge into two | AIAG MSA | yes | - | new card |
| `eng.spc.uncertainty` | 4/5 guard | Guard band | Limits pulled in by the doubt | ISO 14253-1 | first | - | new card |
| `eng.spc.charts` | 3/4 subgroup | Rational subgroups | Dots from one moment against mixed dots | Shewhart | first | - | new card |
| `eng.spc.smallshift` | 2/5 cusum | CUSUM | Small steps that add up to a slope | Page, 1954 | yes | - | new card |
| `eng.spc.smallshift` | 3/5 ewma | EWMA | Weights that fade backwards | Roberts, 1959 | yes | - | new card |
| `eng.spc.nonnormal` | 3/5 plot | Probability plot | Dots on or off the straight line | statistics textbooks | yes | - | new card |
| `eng.spc.patterns` | 4/5 ocap | OCAP | Signal, checks in order, action | SPC practice | first | - | new card |
| `eng.switchgear.interruption` | 2/4 dc | Arc and current zero | Wave with an offset, zero later than you think | switchgear textbooks | first | - | new card |
| `eng.switchgear.substation` | 4/5 tripcircuit | Trip circuit | Own: a chain that fails without a sound | our own | own | - | new card |
| `eng.transformers.losses` | 1/5 balance | Losses against load | Flat iron loss, rising copper loss | transformer textbooks | yes | - | new card |
| `eng.transformers.ageing` | 1/5 paper | Heat halves life | Each 6 degrees doubles the pace | IEC 60076-7 | first | - | new card |
| `eng.transformers.wave` | 1/5 waves | Two waves at once | Own: replacement and growth add up above the crew line | our own | own | - | new card |
| `eng.maintenance.strategies` | 4/4 choose | Four maintenance strategies | Four steps from run-to-failure to predict; the table becomes the back | maintenance practice | first | - | moves to the card |
| `eng.moulding.validation` | 2/5 steps | IQ, OQ, PQ | Three steps; the flow moves to the front | FDA; GHTF | yes | picture, moving figure (lesson) | moves to the card |
| `eng.flow.downtime` | 3/5 pareto | Pareto chart | Same model, taught in full in Projects | Juran, after Pareto | first | - | shares the card of `pm.analyse.pareto` |
| `eng.itbasics.availability` | 4/4 chain | Chain of availability | Same drawing as series | reliability theory | first | - | shares the card of `eng.reliability.redundancy` |
| `eng.machining.holes` | 2/5 fit | Fits | Same drawing | ISO 286 | first | moving figure (lesson), film (lesson) | shares the card of `eng.drawings.dims` |
| `eng.quality.datatools` | 4/6 runchart | Run chart | Same model | quality practice | first | - | shares the card of `pm.close.runchart` |
| `eng.safety.indicators` | 3/5 leading | Leading and lagging | Same idea | safety practice | first | - | shares the card of `perf.kpis.steer` |
| `eng.gridops.outage` | 5/5 numbers | SAIDI, SAIFI, CAIDI | The film draws exactly this | our own | own | moving figure (lesson), film (lesson) | has a picture |
| `eng.joining.weldsystem` | 2/5 classes | EXC class and ISO 3834 | Table is there | EN 1090 | first | picture, moving figure (lesson) | has a picture |
| `eng.machining.toolbasics` | 3/5 code | ISO insert code | Table is there | ISO 1832 | first | picture, moving figure (lesson) | has a picture |
| `eng.mechanics.stress` | 4/6 stiff | Stiff is not strong | The film draws exactly this | our own | own | film (lesson) | has a picture |
| `eng.moulding.scientific` | 1/5 order | Three moulding studies | Table is there | Bozzelli; RJG | first | picture, moving figure (lesson) | has a picture |
| `eng.quality.tolerance` | 5/6 outspec | 1-10-100 rule | The flow drawing in this part shows it | Labovitz and Chang | first | picture | has a picture |

**Projects** (81)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `pm.agile.scrumbasics` | 2/4 team | Scrum Team | Own: what, how and how well around one goal | our own | own | - | new card |
| `pm.agile.events` | 1/5 timeboxes | Five Scrum events | One sprint as a ruler with its meetings | Scrum Guide | yes | - | new card |
| `pm.agile.artefacts` | 1/5 productbacklog | Artefacts and commitments | Three pairs side by side | Scrum Guide, 2020 | yes | - | new card |
| `pm.agile.stories` | 1/5 template | User story card | The card with three blanks; back: Jeffries' three Cs | Connextra; Cohn | yes | - | new card |
| `pm.agile.points` | 4/5 velocity | Velocity as a range | Own: six sprints and a band, not a line | our own | own | - | new card |
| `pm.analyse.evidence` | 2/4 scatter | Scatter plot | Cloud that leans, cloud that does not | Herschel; Galton | yes | - | new card |
| `pm.analyse.valueadd` | 1/3 classes | Three classes of work | Pays, must, waste as three stamps; the sum stays beside it | Lean | yes | - | new card |
| `pm.approach.tailor` | 1/5 size | Three sizes of route | Own: the same five arrows small, medium, large | our own | own | - | new card |
| `pm.approach.recordof` | 1/5 home | One home per fact | Own: many screens, one house | our own | own | - | new card |
| `pm.close.stop` | 3/4 sunk | Sunk cost | Own: money under water, the choice ahead on the road | our own | own | - | new card |
| `pm.close.formats` | 2/5 checkin | 4L | Liked, learned, lacked, longed for | Gottesdiener and Gorman | first | - | new card |
| `pm.consult.roles` | 1/4 block | Three consulting roles | Who decides, who does: expert, hands, together | Block | first | - | new card |
| `pm.consult.roles` | 2/4 schein | Schein's three helpers | Shop, doctor, walking along | Schein, 2009 | first | - | new card |
| `pm.consult.humble` | 2/4 levels | Levels of relationship | Role to role, person to person | Schein | first | - | new card |
| `pm.consult.scale` | 2/5 leverage | Leverage pyramid | Few seniors, more juniors, and what stays | Maister | yes | - | new card |
| `pm.devops.pipeline` | 1/5 wall | DevOps loop | Figure of eight; the film stays with the pipeline | IT practice | yes | film (lesson) | new card |
| `pm.devops.cdflow` | 1/5 kinds | Integration, delivery, deployment | Same belt, three stopping points | Humble and Farley | yes | - | new card |
| `pm.devops.incident` | 1/5 itil | Incident, problem, change | Own: fire out, find the cause, alter the house | our own | own | - | new card |
| `pm.devops.leanops` | 3/5 andon | Andon | Cord, lamp, help within one cycle | Toyota | yes | - | new card |
| `pm.intake.ask` | 1/6 layers | Ask, problem, goal | Own: what they say on top, what hurts below, what they want at the end | our own | own | - | new card |
| `pm.intake.contracting` | 2/5 wants | Wants and offers | Two hands, each with a want and an offer | Block | first | - | new card |
| `pm.itproject.fitgap` | 1/5 gap | Fit-gap | What you need, what it does, the gap | ERP practice | yes | - | new card |
| `pm.itproject.selection` | 1/5 steps | Longlist to choice | Funnel of names with who drops where | buying practice | first | - | new card |
| `pm.itproject.cutover` | 3/4 ponr | Point of no return | Own: weekend ruler with the last way back | our own | own | - | new card |
| `pm.land.audits` | 1/3 design | Layered process audit | Same check, more layers, less often | AIAG CQI-8 | first | - | new card |
| `pm.land.yokoten` | 1/3 copy | Yokoten | Own: the why travels, the shape changes per line | our own | own | - | new card |
| `pm.lead.persuade` | 1/5 seven | Seven principles | Seven small signs with an honest use | Cialdini | yes | - | new card |
| `pm.lead.triggers` | 1/5 three | Three feedback triggers | What, who, me | Stone and Heen, 2014 | first | - | new card |
| `pm.lead.listen` | 1/5 more | MORE PIES | Eight small signs, the first two large | crisis negotiation | first | - | new card |
| `pm.lead.kata` | 3/5 five | Five coaching questions | The question card he can keep in his hand | Rother | yes | - | new card |
| `pm.measure.plan` | 1/3 table | Data collection plan | One filled row | Six Sigma practice | first | - | new card |
| `pm.negotiate.prepare` | 1/4 sheet | Preparation sheet | Five lines, two columns | Malhotra and Bazerman | first | - | new card |
| `pm.negotiate.anchor` | 1/4 anchor | Anchor | Own: the first number holds the rope | our own | own | - | new card |
| `pm.negotiate.package` | 2/4 meso | MESO | Three packages, same weight | Medvec and others | first | - | new card |
| `pm.negotiate.senior` | 1/4 fvr | Fact, view, request | Own: three speech balloons, each smaller | our own | own | - | new card |
| `pm.negotiate.escalate` | 3/4 bridge | Golden bridge | A bridge back, not a wall | Ury, 1991 | first | - | new card |
| `pm.outside.keep` | 1/5 three | What you never hand over | Own: goal, risk, decision in your pocket, the work outside it | our own | own | - | new card |
| `pm.outside.time` | 3/5 drivers | Autonomy, mastery, purpose | Three pulls on one person | Pink, 2009 | yes | - | new card |
| `pm.outside.learnfast` | 1/5 plan | 30-60-90 | Words, drawing, doing | onboarding practice | first | - | new card |
| `pm.plan.scope` | 1/5 a4 | Scope page | Own: a fence with in, out and the gate | our own | own | - | new card |
| `pm.plan.products` | 2/5 steps | Product breakdown structure | Nouns only, then their order | PRINCE2 | yes | - | new card |
| `pm.plan.control` | 4/5 rolling | Rolling wave | Near weeks sharp, far months in mist | project practice | yes | - | new card |
| `pm.plan.techniques` | 1/4 fast | Three ways to estimate | Compare, count, add up | project practice | first | - | new card |
| `pm.plan.riskvalue` | 2/5 respons | Five answers to a threat | One boulder, five ways to deal with it | PMI, PRINCE2 | first | - | new card |
| `pm.portfolio.programme` | 1/3 seams | Programme and project | Own: patches and the seams between them | our own | own | - | new card |
| `pm.portfolio.msp` | 3/4 tranches | Tranches | Landings where the business can already use it | MSP | first | - | new card |
| `pm.portfolio.dependencies` | 2/3 merge | Converging paths | Three arrows into one: the chances multiply | project practice | first | - | new card |
| `pm.portfolio.capacity` | 1/4 matrix | Capacity matrix | Own: three rows run red, the rest does not matter | our own | own | - | new card |
| `pm.portfolio.balance` | 2/3 buckets | Strategic buckets | Money split before the fight starts | Cooper | first | - | new card |
| `pm.portfolio.boardroom` | 1/3 a4 | Board page | Own: the ask on top, the rest below | our own | own | - | new card |
| `pm.run.steerco` | 3/4 nemawashi | Nemawashi | Own: dig around the roots before you move the tree | our own | own | - | new card |
| `pm.run.scope` | 4/4 plating | Scope creep | Own: a cart that grows one parcel at a time | our own | own | - | new card |
| `pm.run.issues` | 1/4 risk | Risk or issue | Own: cloud on the horizon, water in the boat | our own | own | - | new card |
| `pm.run.tiers` | 2/3 boards | Obeya | One room, walls with goal, plan, problems | Toyota | yes | - | new card |
| `pm.scaled.budgets` | 3/5 rails12 | Investment horizons | Three hills in time | Baghai, Coley and White, 1999 | yes | - | new card |
| `pm.stuck.facts` | 1/5 triangulate | Three sources | Paper, eyes, voices; the gap in the middle | research practice | yes | - | new card |
| `pm.stuck.smallwins` | 2/5 principle | Progress principle | Small win, energy, next step | Amabile and Kramer, 2011 | yes | - | new card |
| `pm.stuck.turf` | 1/5 clash | Two KPIs, one conflict | Own: two teams pull one rope to their own number | our own | own | - | new card |
| `pm.analyse.choose` | 2/4 matrix | Cause-and-effect matrix | The table moves to the front, how to read it on the back | Six Sigma practice | first | picture | moves to the card |
| `pm.close.formats` | 1/5 phases | Five retrospective phases | The flow moves to the front | Derby and Larsen, 2006 | first | picture | moves to the card |
| `pm.close.evaluation` | 2/4 nps | Net Promoter Score | 0 to 10 in three groups; the table goes to the back | Reichheld, 2003 | yes | picture | moves to the card |
| `pm.formats.decide` | 1/4 forms | Four decision rules | Line from one decides to all agree; the table is the back | facilitation practice | yes | picture | moves to the card |
| `pm.intake.charter` | 2/5 layout | Project charter | The page with its boxes; the table is the back | project practice | yes | picture | moves to the card |
| `pm.land.hansei` | 1/4 aar | After-action review | Four questions around one event | US Army | yes | picture | moves to the card |
| `pm.measure.metrics` | 2/4 balancing | Outcome, process, balance | Three needles; the table is the back | Provost and others; IHI | first | picture | moves to the card |
| `pm.approach.toolchoice` | 4/6 grid | Selection grid | Same weighted grid | decision practice | first | - | shares the card of `pm.itproject.selection` |
| `pm.close.acceptance` | 4/4 outcome | Output and outcome | Same chain | programme practice | first | - | shares the card of `pm.land.benefits` |
| `pm.formats.brownpaper` | 4/5 draw | Brown paper with lanes | Same swimlane drawing | consulting practice | first | - | shares the card of `pm.measure.map` |
| `pm.intake.value` | 4/5 payback | Payback | Same curve | finance | first | - | shares the card of `eng.cost.capex` |
| `pm.itproject.migration` | 3/5 etl | Extract, transform, load | Same blocks | data practice | first | - | shares the card of `eng.industry40.pipeline` |
| `pm.itproject.defects` | 1/4 record | Severity and priority | Same grid | testing practice | first | - | shares the card of `pm.devops.sla` |
| `pm.measure.little` | 3/4 rty | Rolled throughput yield | Same drawing | Six Sigma practice | first | - | shares the card of `eng.quality.sigma` |
| `pm.stuck.experiment` | 2/5 design | Small experiment | Same loop | our own | own | - | shares the card of `eng.improve.pdca` |
| `pm.intake.phasing` | 1/5 stages | Project in phases | The flow is there | project practice | first | picture | has a picture |
| `pm.land.resistance` | 1/3 forms | Open, passive, hidden | The tree is there | our own | own | picture | has a picture |
| `pm.plan.riskvalue` | 4/5 reserve | Two reserves | Drawn in the replanning lesson | PMI | first | - | has a picture |
| `pm.run.replan` | 2/3 reserves | Two reserves | The tree is there | PMI | first | picture | has a picture |
| `pm.run.multiparty` | 2/4 matrix | Escalation matrix | The flow is there | contract practice | first | picture | has a picture |
| `pm.scaled.why` | 2/4 train | Release train | Roles and rhythm are drawn already | our own | own | - | has a picture |
| `pm.scaled.epics` | 4/5 kanban | Portfolio Kanban | The flow is there | SAFe | first | picture | has a picture |
| `pm.scaled.options` | 3/4 safe | Nexus, LeSS, SAFe | The table is there | our own | own | picture | has a picture |

**Speaking** (10)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `speak.voice.breath` | 1/5 machine | Breath, folds, mouth | Bellows, reed, horn | voice training | first | - | new card |
| `speak.voice.presence` | 1/5 together | Pace, pitch, volume | Own: three sliders, three situations | our own | own | - | new card |
| `speak.words.ask` | 1/5 question | Who, what, when | Own: a parcel that needs all three labels | our own | own | - | new card |
| `speak.words.hold` | 1/5 repeat | Acknowledge, repeat, stop | Same ring each time, no new reason | broken record; Smith, 1975 | first | - | new card |
| `speak.words.differ` | 1/5 two | First share, then view | Own: hand first, then the other path | our own | own | - | new card |
| `speak.words.askortell` | 1/5 choose | Ask or tell | Own: do they know, does it matter now | our own | own | - | new card |
| `speak.words.badnews` | 1/5 first | Bad news first | Own: warning, news, silence | our own | own | - | new card |
| `speak.words.spot` | 2/4 kinds | Four shrinkers | Own: one sentence that gets smaller four times | our own | own | - | new card |
| `speak.words.core` | 1/4 message | Topic or message | Own: label on a box against what is in it | our own | own | - | new card |
| `speak.words.leaveout` | 2/5 keep | Three things stay in | Own: a sieve that always keeps danger, decision, doubt | our own | own | - | new card |

**Performance** (18)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `perf.behaviour.campbell` | 3/4 use | Learn or judge | The heavier the prize, the harder they push the needle | Campbell, 1976 | first | - | new card |
| `perf.goals.targets` | 3/4 range | Target, range, action line | Own: a line, a band, a trip wire | our own | own | - | new card |
| `perf.goals.translate` | 1/4 control | What the team controls | Control, influence, weather | Covey popularised the rings | first | - | new card |
| `perf.goals.ogsmfit` | 1/4 three | Three one-pagers | Own: same page, three questions | our own | own | - | new card |
| `perf.goals.okrstretch` | 1/4 kinds | Committed or aspirational | Full bar or seven tenths | Doerr | first | - | new card |
| `perf.dashboards.sketch` | 2/5 question | Decision, question, number | The flow moves to the front | our own | own | - | moves to the card |
| `perf.kpis.tree` | 1/4 kinds | Math tree, logic tree | Same drawing; own picture here stays | consulting practice | first | - | shares the card of `perf.kpis.drivers` |
| `perf.conversation.owner` | 2/4 day | One name, one day, one proof | The example table is there | our own | own | - | has a picture |
| `perf.dashboards.layers` | 3/5 kinds | Dashboard, alert, report | The flow is there | our own | own | picture | has a picture |
| `perf.dashboards.dense` | 3/5 spark | Sparkline | Drawn with the small charts | Tufte | first | - | has a picture |
| `perf.dashboards.readboard` | 2/4 rows | Team board rows | The table is there | SQDC practice | first | - | has a picture |
| `perf.data.path` | 1/3 steps | Five steps to the board | The flow is there | our own | own | - | has a picture |
| `perf.kpis.kpicard` | 1/4 card | KPI card | The table is there | performance practice | first | picture | has a picture |
| `perf.rhythm.tenminutes` | 2/4 order | Daily start order | The flow is there | Lean practice | first | picture | has a picture |
| `perf.rhythm.triage` | 1/5 ways | Four ways out | The flow is there | our own | own | picture | has a picture |
| `perf.rhythm.monthly` | 4/5 counter | Countermeasure page | The table is there | hoshin practice | first | picture | has a picture |
| `perf.rhythm.quarter` | 2/5 list | Five boxes per decision | The table is there | our own | own | picture | has a picture |
| `perf.variation.threshold` | 2/4 move | Where the line lies | The live chart is there | decision theory | first | picture | has a picture |

### Score 3: leave out

**Engineering** (10)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `eng.fluids.lmtd` | 1/5 lmtd | LMTD | Same drawing as counterflow | same picture | first | - | shares the card of `eng.fluids.heat` |
| `eng.cyber.nis2` | 3/5 four | Four NIS2 duties | A list of four legal words; a drawing adds nothing | our own | own | - | left out |
| `eng.improve.gemba` | 1/3 see | Genchi genbutsu | A habit, not a structure; words say it | our own | own | - | left out |
| `eng.improve.facilitate` | 2/5 factual | Facts, theories, open questions | Three column heads | our own | own | - | left out |
| `eng.lines.oee_auto` | 2/5 states | Machine states | The module's film covers it | PackML | first | moving figure (lesson), film (lesson) | left out |
| `eng.moulding.diagnose` | 1/6 questions | Four defect questions | A table of questions is there | our own | own | picture, moving figure (lesson) | left out |
| `eng.safety.lmra` | 2/5 questions | LMRA | A short list of questions | our own | own | - | left out |
| `eng.safety.permit` | 1/5 what | Permit to work | A form, different in each plant | our own | own | - | left out |
| `eng.transformers.health` | 1/5 index | Health index | A score; a gauge says no more than the number | our own | own | - | left out |
| `eng.transformers.station` | 1/5 kiosk | What is in the kiosk | A thing, not a model; belongs in a painting or figure | grid practice | first | - | left out |

**Projects** (20)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `pm.approach.dmaic` | 4/6 control | DMAIC on a small case | Flow stays as the case | as above | first | picture | shares the card of `pm.approach.route` |
| `pm.run.team` | 1/3 power | Lead without power | Taught there | our own | own | - | shares the card of `pm.lead.power` |
| `pm.agile.principles` | 1/4 deliver | Twelve principles | Twelve sentences | Agile Manifesto | first | - | left out |
| `pm.agile.refine` | 2/5 invest | INVEST | Six words to remember | Wake, 2003 | first | - | left out |
| `pm.approach.toolfamilies` | 2/5 families | Seven tool families | The table is there | our own | own | picture | left out |
| `pm.close.formats` | 4/5 close | ROTI | A score with one hand | Derby and Larsen | first | - | left out |
| `pm.consult.resistance` | 3/4 steps | Naming resistance | Three short sentences | Block | first | - | left out |
| `pm.consult.dilemmas` | 2/4 steps | Four dilemma steps | A list | our own | own | - | left out |
| `pm.formats.system` | 1/5 jobs | Three meeting jobs | The tree is there | our own | own | picture | left out |
| `pm.formats.facilitation` | 3/5 iaf | IAF competencies | Six long phrases | IAF | first | - | left out |
| `pm.formats.floor` | 3/4 event | Four floor formats | The table is there | our own | own | picture | left out |
| `pm.itproject.scopegov` | 3/5 matrix | Traceability matrix | A plain list | requirements practice | first | - | left out |
| `pm.land.savings` | 1/4 kinds | Hard and soft savings | The tree is there | our own | own | picture | left out |
| `pm.outside.phasequestions` | 1/5 areas | Five question areas | A list | our own | own | - | left out |
| `pm.portfolio.assurance` | 1/3 independent | Independent assurance | A principle in one sentence | our own | own | - | left out |
| `pm.run.status` | 1/4 colours | What the colours mean | The table is there | our own | own | picture | left out |
| `pm.run.change` | 1/3 process | Change process | The flow is there | project practice | first | picture | left out |
| `pm.scaled.critique` | 4/4 cargo | Cargo cult | A story, and a loaded picture of real people | Feynman, 1974 | first | - | left out |
| `pm.stuck.buytime` | 2/5 split | Know, think, do not know | Three words | our own | own | - | left out |
| `pm.stuck.sponsor` | 2/5 tasks | What a sponsor does | A list | our own | own | - | left out |

**Speaking** (2)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `speak.voice.room` | 1/5 noise | Three rooms | Situations, not a model | our own | own | - | left out |
| `speak.words.fair` | 1/5 reasons | Three good hedges | A short list | our own | own | - | left out |

**Performance** (3)

| Lesson | Micro lesson | Model | Usual picture, or our idea | Maker | Source opened | Picture there now | What we do |
|---|---|---|---|---|---|---|---|
| `perf.behaviour.recognise` | 5/5 choose | Money, praise, fix or nothing | Four situations in words | our own | own | - | left out |
| `perf.behaviour.confidence` | 4/5 routes | Three routes | The table is there | our own | own | picture | left out |
| `perf.conversation.stuck` | 1/5 ways | Four ways on | Four short choices | our own | own | - | left out |


## Appendix B. Sources

Opened on 23 December 2026. A script fetched the reference pages and searched them for the maker, the year or the parts; I read the passages myself for only part of them, also within the first fifteen. The writer of a batch still opens the source of each card for the exact form.

**Reference pages**

- Activity-based costing: https://en.wikipedia.org/wiki/Activity-based_costing
- Learning curve: https://en.wikipedia.org/wiki/Learning_curve
- Break-even chart: https://en.wikipedia.org/wiki/Break-even_(economics)
- Whale curve: https://en.wikipedia.org/wiki/Customer_profitability
- Payback curve: https://en.wikipedia.org/wiki/Payback_period
- Cost of quality: https://en.wikipedia.org/wiki/Quality_costs
- Savings bridge: https://en.wikipedia.org/wiki/Waterfall_chart
- CIA triad: https://en.wikipedia.org/wiki/Information_security
- Defence in depth: https://en.wikipedia.org/wiki/Defense_in_depth_(computing)
- Zones and conduits, Security levels SL 1 to 4: https://en.wikipedia.org/wiki/IEC_62443
- Incident response cycle: https://en.wikipedia.org/wiki/Computer_security_incident_management
- First and third-angle projection: https://en.wikipedia.org/wiki/Multiview_orthographic_projection
- ECR to ECN: https://en.wikipedia.org/wiki/Engineering_change_order
- Fits: clearance to press: https://en.wikipedia.org/wiki/Engineering_fit
- Feature control frame: https://en.wikipedia.org/wiki/Geometric_dimensioning_and_tolerancing
- Layers of protection: https://en.wikipedia.org/wiki/Layers_of_protection_analysis
- Safety function chain: https://en.wikipedia.org/wiki/Safety_instrumented_system
- Bump test, Cascade control: https://en.wikipedia.org/wiki/PID_controller
- Yamazumi chart: https://en.wikipedia.org/wiki/Yamazumi_chart
- Five focusing steps, Drum, buffer, rope: https://en.wikipedia.org/wiki/Theory_of_constraints
- OEE and the six big losses, TEEP: https://en.wikipedia.org/wiki/Overall_equipment_effectiveness
- SMED: https://en.wikipedia.org/wiki/Single-minute_exchange_of_die
- EOQ: https://en.wikipedia.org/wiki/Economic_order_quantity
- Laminar and turbulent: https://en.wikipedia.org/wiki/Reynolds_number
- Moody chart: https://en.wikipedia.org/wiki/Moody_chart
- Three ways heat moves: https://en.wikipedia.org/wiki/Heat_transfer
- Counterflow and parallel flow: https://en.wikipedia.org/wiki/Heat_exchanger
- Water picture for volts and amps: https://en.wikipedia.org/wiki/Hydraulic_analogy
- Load duration curve: https://en.wikipedia.org/wiki/Load_duration_curve
- Supply, demand and 50 Hz: https://en.wikipedia.org/wiki/Utility_frequency
- Coincidence curve: https://en.wikipedia.org/wiki/Diversity_factor
- 5 whys: https://en.wikipedia.org/wiki/Five_whys
- Fishbone (Ishikawa): https://en.wikipedia.org/wiki/Ishikawa_diagram
- PDCA: https://en.wikipedia.org/wiki/PDCA
- A3 report: https://en.wikipedia.org/wiki/A3_problem_solving
- 8D: https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving
- Kaizen event week: https://en.wikipedia.org/wiki/Kaizen
- Value stream map: https://en.wikipedia.org/wiki/Value-stream_mapping
- Six data quality dimensions: https://en.wikipedia.org/wiki/Data_quality
- Star schema: https://en.wikipedia.org/wiki/Star_schema
- Owner, steward, custodian: https://en.wikipedia.org/wiki/Data_steward
- Overfitting: https://en.wikipedia.org/wiki/Overfitting
- Digital twin kinds: https://en.wikipedia.org/wiki/Digital_twin
- IaaS, PaaS, SaaS: https://en.wikipedia.org/wiki/Cloud_computing
- 3-2-1 rule: https://en.wikipedia.org/wiki/Backup
- Primary and foreign key: https://en.wikipedia.org/wiki/Foreign_key
- Joins: https://en.wikipedia.org/wiki/Join_(SQL)
- Three layers of an application: https://en.wikipedia.org/wiki/Multitier_architecture
- MAJOR.MINOR.PATCH: https://en.wikipedia.org/wiki/Software_versioning
- DTAP street: https://en.wikipedia.org/wiki/Deployment_environment
- WPQR to WPS: https://en.wikipedia.org/wiki/Welding_Procedure_Specification
- Galvanic series: https://en.wikipedia.org/wiki/Galvanic_series
- Mistake is not yet a defect: https://en.wikipedia.org/wiki/Poka-yoke
- PLC scan cycle: https://en.wikipedia.org/wiki/Programmable_logic_controller
- Risk graph for PL: https://en.wikipedia.org/wiki/ISO_13849
- Bathtub curve: https://en.wikipedia.org/wiki/Bathtub_curve
- Six failure patterns, Seven RCM questions, RCM decision tree: https://en.wikipedia.org/wiki/Reliability-centered_maintenance
- TPM house: https://en.wikipedia.org/wiki/Total_productive_maintenance
- MTBF and MTTR, MTBF is not a life: https://en.wikipedia.org/wiki/Mean_time_between_failures
- Brittle-ductile curve: https://en.wikipedia.org/wiki/Charpy_impact_test
- Miner's rule: https://en.wikipedia.org/wiki/Fatigue_(material)
- Reading S355J2: https://en.wikipedia.org/wiki/EN_10027
- IQ, OQ, PQ: https://en.wikipedia.org/wiki/Verification_and_validation
- Purdue model with DMZ: https://en.wikipedia.org/wiki/Purdue_Enterprise_Reference_Architecture
- Equipment hierarchy: https://en.wikipedia.org/wiki/ANSI%2FISA-95
- OPC UA information model: https://en.wikipedia.org/wiki/OPC_Unified_Architecture
- Publish and subscribe: https://en.wikipedia.org/wiki/MQTT
- Power triangle: https://en.wikipedia.org/wiki/AC_power
- Motor torque curve: https://en.wikipedia.org/wiki/Induction_motor
- Harmonics: https://en.wikipedia.org/wiki/Harmonics_(electrical_power)
- Block diagram, PFD, P&ID: https://en.wikipedia.org/wiki/Piping_and_instrumentation_diagram
- Mass balance: https://en.wikipedia.org/wiki/Mass_balance
- Pinch curves: https://en.wikipedia.org/wiki/Pinch_analysis
- Sankey diagram: https://en.wikipedia.org/wiki/Sankey_diagram
- Square-cube law: https://en.wikipedia.org/wiki/Square%E2%80%93cube_law
- Tolerance field: https://en.wikipedia.org/wiki/Engineering_tolerance
- Sigma level and 1.5 shift: https://en.wikipedia.org/wiki/Six_Sigma
- Rolled yield, hidden factory: https://en.wikipedia.org/wiki/Rolled_throughput_yield
- Histogram: https://en.wikipedia.org/wiki/Histogram
- Load against strength: https://en.wikipedia.org/wiki/Stress%E2%80%93strength_analysis
- Risk matrix: https://en.wikipedia.org/wiki/Risk_matrix
- FMECA sheet: https://en.wikipedia.org/wiki/Failure_mode%2C_effects%2C_and_criticality_analysis
- Series and parallel: https://en.wikipedia.org/wiki/Reliability_block_diagram
- Economic life: https://en.wikipedia.org/wiki/Equivalent_annual_cost
- Hierarchy of controls: https://en.wikipedia.org/wiki/Hierarchy_of_hazard_controls
- Bow-tie: https://en.wikipedia.org/wiki/Bow-tie_diagram
- Swiss cheese model: https://en.wikipedia.org/wiki/Swiss_cheese_model
- Lock-out steps: https://en.wikipedia.org/wiki/Lockout%E2%80%93tagout
- Zones around live parts: https://en.wikipedia.org/wiki/Arc_flash
- Incident pyramid: https://en.wikipedia.org/wiki/Accident_triangle
- Safety culture ladder: https://en.wikipedia.org/wiki/Safety_culture
- Safety-I and Safety-II: https://en.wikipedia.org/wiki/Resilience_engineering
- Off target or spread: https://en.wikipedia.org/wiki/Accuracy_and_precision
- Gauge R&R split: https://en.wikipedia.org/wiki/ANOVA_gauge_R%26R
- Escapes and false rejects, Two ways to be wrong: https://en.wikipedia.org/wiki/Type_I_and_type_II_errors
- CUSUM: https://en.wikipedia.org/wiki/CUSUM
- EWMA: https://en.wikipedia.org/wiki/EWMA_chart
- Probability plot: https://en.wikipedia.org/wiki/Normal_probability_plot
- Taguchi loss: https://en.wikipedia.org/wiki/Taguchi_loss_function
- Chart patterns: https://en.wikipedia.org/wiki/Western_Electric_rules
- Losses against load: https://en.wikipedia.org/wiki/Transformer
- Duval triangle: https://en.wikipedia.org/wiki/Dissolved_gas_analysis
- Waterfall and rounds: https://en.wikipedia.org/wiki/Waterfall_model
- Agile Manifesto values: https://en.wikipedia.org/wiki/Agile_software_development
- Scrum on one page: https://en.wikipedia.org/wiki/Scrum_(software_development)
- User story card, Slice the cake: https://en.wikipedia.org/wiki/User_story
- Analyse funnel, DMAIC: https://en.wikipedia.org/wiki/DMAIC
- Pareto chart: https://en.wikipedia.org/wiki/Pareto_chart
- Scatter plot: https://en.wikipedia.org/wiki/Scatter_plot
- Third factor: https://en.wikipedia.org/wiki/Confounding
- Three classes of work, Eight wastes: https://en.wikipedia.org/wiki/Muda_(Japanese_term)
- Why a queue explodes: https://en.wikipedia.org/wiki/Kingman%27s_formula
- Run chart: https://en.wikipedia.org/wiki/Run_chart
- Difference in differences: https://en.wikipedia.org/wiki/Difference_in_differences
- Single and double loop: https://en.wikipedia.org/wiki/Double-loop_learning
- Pyramid principle: https://en.wikipedia.org/wiki/Barbara_Minto
- Net Promoter Score: https://en.wikipedia.org/wiki/Net_promoter_score
- Leverage pyramid: https://en.wikipedia.org/wiki/David_Maister
- DevOps loop: https://en.wikipedia.org/wiki/DevOps
- Trunk and long branch: https://en.wikipedia.org/wiki/Trunk-based_development
- Integration, delivery, deployment: https://en.wikipedia.org/wiki/Continuous_delivery
- J-curve: https://en.wikipedia.org/wiki/J_curve
- Blue-green, canary, rolling: https://en.wikipedia.org/wiki/Blue%E2%80%93green_deployment
- Impact and urgency: https://en.wikipedia.org/wiki/ITIL
- Andon: https://en.wikipedia.org/wiki/Andon_(manufacturing)
- Diverge and converge: https://en.wikipedia.org/wiki/Divergent_thinking
- Four decision rules: https://en.wikipedia.org/wiki/Group_decision-making
- Issue tree: https://en.wikipedia.org/wiki/Issue_tree
- Stakeholder map, Influence and stance: https://en.wikipedia.org/wiki/Stakeholder_analysis
- Project charter: https://en.wikipedia.org/wiki/Project_charter
- SIPOC: https://en.wikipedia.org/wiki/SIPOC
- MoSCoW: https://en.wikipedia.org/wiki/MoSCoW_method
- Fit-gap: https://en.wikipedia.org/wiki/Gap_analysis
- Project triangle: https://en.wikipedia.org/wiki/Project_management_triangle
- Weighted scoring: https://en.wikipedia.org/wiki/Decision_matrix
- Total cost of ownership: https://en.wikipedia.org/wiki/Total_cost_of_ownership
- Test levels (V-model): https://en.wikipedia.org/wiki/V-model
- Job Instruction, four steps: https://en.wikipedia.org/wiki/Training_Within_Industry
- Three parts of standard work: https://en.wikipedia.org/wiki/Standardized_work
- Kotter's eight steps: https://en.wikipedia.org/wiki/John_Kotter
- ADKAR: https://en.wikipedia.org/wiki/Change_management
- Output, outcome, benefit, Benefits map: https://en.wikipedia.org/wiki/Benefits_realisation_management
- After-action review: https://en.wikipedia.org/wiki/After-action_review
- Sources of power: https://en.wikipedia.org/wiki/French_and_Raven%27s_bases_of_power
- Seven principles: https://en.wikipedia.org/wiki/Robert_Cialdini
- Radical Candor: https://en.wikipedia.org/wiki/Radical_Candor
- Improvement kata, Five coaching questions: https://en.wikipedia.org/wiki/Toyota_Kata
- Situational Leadership: https://en.wikipedia.org/wiki/Situational_leadership_theory
- GROW: https://en.wikipedia.org/wiki/GROW_model
- Tuckman's stages: https://en.wikipedia.org/wiki/Tuckman%27s_stages_of_group_development
- Lencioni's pyramid: https://en.wikipedia.org/wiki/The_Five_Dysfunctions_of_a_Team
- Safety and standards: https://en.wikipedia.org/wiki/Psychological_safety
- Swimlane map: https://en.wikipedia.org/wiki/Swimlane
- Little's law: https://en.wikipedia.org/wiki/Little%27s_law
- Position and interest: https://en.wikipedia.org/wiki/Getting_to_Yes
- BATNA and the zone: https://en.wikipedia.org/wiki/Zone_of_possible_agreement
- Five conflict modes: https://en.wikipedia.org/wiki/Thomas%E2%80%93Kilmann_Conflict_Mode_Instrument
- Dunning-Kruger: https://en.wikipedia.org/wiki/Dunning%E2%80%93Kruger_effect
- Premortem: https://en.wikipedia.org/wiki/Pre-mortem
- Outside view: https://en.wikipedia.org/wiki/Reference_class_forecasting
- Autonomy, mastery, purpose: https://en.wikipedia.org/wiki/Drive%3A_The_Surprising_Truth_About_What_Motivates_Us
- One-way and two-way doors: https://en.wikipedia.org/wiki/Jeff_Bezos
- Work breakdown structure: https://en.wikipedia.org/wiki/Work_breakdown_structure
- Product breakdown structure: https://en.wikipedia.org/wiki/Product_breakdown_structure
- Rolling wave: https://en.wikipedia.org/wiki/Rolling-wave_planning
- Activity box: https://en.wikipedia.org/wiki/Critical_path_method
- Three-point estimate: https://en.wikipedia.org/wiki/Three-point_estimation
- Critical chain, Fever chart: https://en.wikipedia.org/wiki/Critical_chain_project_management
- RACI: https://en.wikipedia.org/wiki/Responsibility_assignment_matrix
- Resource histogram: https://en.wikipedia.org/wiki/Resource_leveling
- Cost of delay: https://en.wikipedia.org/wiki/Cost_of_delay
- Stage gates: https://en.wikipedia.org/wiki/Phase-gate_process
- Iron law of projects: https://en.wikipedia.org/wiki/Megaproject
- Earned value: https://en.wikipedia.org/wiki/Earned_value_management
- Management by exception: https://en.wikipedia.org/wiki/PRINCE2
- Brooks's law: https://en.wikipedia.org/wiki/Brooks%27s_law
- Obeya: https://en.wikipedia.org/wiki/Obeya
- Investment horizons: https://en.wikipedia.org/wiki/Three_Horizons
- Conway's law: https://en.wikipedia.org/wiki/Conway%27s_law
- Three sources: https://en.wikipedia.org/wiki/Triangulation_(social_science)
- Cynefin: https://en.wikipedia.org/wiki/Cynefin_framework
- Progress principle: https://en.wikipedia.org/wiki/Teresa_Amabile
- One sentence, four meanings: https://en.wikipedia.org/wiki/Stress_(linguistics)
- Falling and rising end: https://en.wikipedia.org/wiki/Intonation_(linguistics)
- Goodhart's law: https://en.wikipedia.org/wiki/Goodhart%27s_law
- SMART: https://en.wikipedia.org/wiki/SMART_criteria
- Catchball: https://en.wikipedia.org/wiki/Hoshin_Kanri
- OGSM: https://en.wikipedia.org/wiki/OGSM
- OKR: https://en.wikipedia.org/wiki/Objectives_and_key_results
- 4DX and the whirlwind: https://en.wikipedia.org/wiki/FranklinCovey
- Balanced scorecard: https://en.wikipedia.org/wiki/Balanced_scorecard
- Input to outcome: https://en.wikipedia.org/wiki/Logic_model
- KPI tree: https://en.wikipedia.org/wiki/DuPont_analysis
- Strategy map: https://en.wikipedia.org/wiki/Strategy_map

**Owners' pages (section 5) and value disciplines**

- https://www.radicalcandor.com/our-approach
- https://www.prosci.com/methodology/adkar
- https://www.franklincovey.com/courses/the-4-disciplines/
- https://situational.com/situational-leadership/
- https://www.stage-gate.com/
- https://www.netpromotersystem.com/resources/trademarks-and-licensing/
- https://thecynefin.co/about-us/about-cynefin-framework/
- https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/
- https://www.kirkpatrickpartners.com/the-kirkpatrick-model/
- https://framework.scaledagile.com/usage-and-permissions/
- https://kilmanndiagnostics.com/policies/
- https://scrumguides.org/scrum-guide.html
- https://www.liberatingstructures.com/1-2-4-all
- https://agilemanifesto.org/
- https://www.ibcs.com/standards/
- https://www.tablegroup.com/topics-and-resources/teamwork-5-dysfunctions/
- https://trustedadvisor.com/build-trust/trust-equation
- https://www.peoplecert.org/
- https://www.lean.org/lexicon-terms/yamazumi-board/
- https://hbr.org/1993/01/customer-intimacy-and-other-value-disciplines (authors and date)
- https://kpu.ca/sites/default/files/President/Treacy_and_Wiersema_1995_How_market_leaders_keep_their_edge.pdf (the authors' own text, 1995)
- https://www.toolshero.com/strategy/value-disciplines/ (threshold on the other two; draws three blocks, not a triangle)

**Seen in search results only, the pages themselves not opened**

- https://www.hagley.org/node/452 and https://www.hagley.org/librarynews/dupont-companys-chart-room (DuPont: the formula from 1914, the chart room from 1919; that it was drawn as a tree is not confirmed, so the KPI tree card does not say so)
- https://bestoutcome.com/knowledge-centre/is-your-project-a-watermelon-project-or-a-kiwi-fruit (watermelon project: project slang, no known maker)
