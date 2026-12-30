# Writing checklist for lessons and questions

Every writer and reviewer reads this before a draft. New lessons from a review are added here.

Lessons from the last passes. Every rewritten slot must avoid each of these; check them before you commit (reviewers keep sending items back for exactly these):
- Key length: measure every option in nl and en. The key must not be the unique longest or the shortest, and across slots it should sit at different length ranks.
- Only the key uses the card's or the question's own words (the only "Look it up" option, the only one naming the customer, the only one with the card phrase). Give at least one distractor the same words with a wrong conclusion.
- The key or the stem restates the card sentence. Test applying the idea to a new case, not recognising the card.
- The card plus the stem already give the answer, or every distractor contradicts the stem (then they are straw men).
- Distractors must be things a real colleague might believe; no nonsense options.
- The hint names the answer.
- The item overlaps a bank item, practice item, match pair or pre question, including a later lesson's. Read the whole lesson file and the bank file; a keyword search is not enough.
- The idea is not taught in that micro lesson's cards or worked example.
- A wrong premise. Check the facts.
- A calculation is left in; engineering teaches how things work.
- nl and en differ, or the Dutch is unnatural.
- After any wording change, run node scripts/lintquestions.js: the ratchet test fails if a module's count rises (echo: keep stem words in distractors too).
- Judgement slots (seen in formats, approach, agile): the key must not be the only option that does a different kind of action (only one that agrees, only one that contacts the client, only one with a caveat). Distractors must not be the card's own foils or straw men; each is something a real person would do, wrong only for a reason taught in that micro lesson. The stem must not already give the key; the hint must not define it.
- Lengthening a distractor to rebalance a key must not produce filler Dutch ("samen met elkaar", "een langere verlenging"). Rewrite the option instead.
- CORRECTION (22 Dec): lesson mc options are NOT shuffled on a learner's first run; flashquiz.js:172 shows them in authored order (only the 'again' series reorders). So the key's POSITION matters: spread keys over positions 1-4 across a module, never mostly first. Check with scratchpad/keypos.mjs.

## Clear in one reading (Merijn, 24 December: "zo vaag dat je er amper van leert")

A question also comes back without its lesson: in "Dit ken ik al", in "Ophalen" and in later reviews. Then he sees this one card and nothing else. A question is clear when someone who has not just read the lesson understands it in one reading:

1. **The scene is on the card.** Who am I, what is going on, what is the problem? One or two sentences. Nothing from the lesson's story: no team names, no "the theory", "the list", "the map", "family A".
2. **The last sentence asks one thing,** and says what to give: a cause, a next step, a sentence to say, a share. Not "How do you record that?" but "What do you write down in your investigation?".
3. **Whole sentences, as you would say them to a colleague.** No notes with a colon or semicolon, no figures in a row without saying what they count.
4. **No word or abbreviation that only the lesson explains,** unless the question is about that word. Then say in a few words what it is for.
5. **It is clear what every "it", "he" and "that" points to.**
6. **Options say what someone does, says or sees,** with the reason; a label ("Likely", "As a theory") is not enough.
7. **The feedback teaches the point on its own:** why this is so, and what it helps you do. Also for someone who sees only this card.
8. **Clear is not long:** about 45 words at most in the question. Take out every detail that does not change the answer.
9. **Clear is not easy:** the scene does not give the answer. After rewriting, read question and options again: does one option repeat the question?
10. **Everything in the scene has a job, and the right answer follows from it.** Someone who knows the subject but not this lesson can say in one sentence why the answer is right. If you have to fill in the link yourself, it is missing on the card.

Before and after (Dutch, because the reading is done in Dutch):

- Easy sentences, still not clear (two readers let it through, Merijn did not). Before: "Je project staat op groen, maar je werkt ’s avonds door. Welk teken wijst het sterkst op scope creep?", answer "Nieuwe mensen aan tafel en een doelzin die verschuift". After: "Volgens de planning loopt je project op schema, maar je komt elke week uren tekort. Je vermoedt scope creep: er komt ongemerkt werk bij dat niemand heeft afgesproken. Wat wijst daar het sterkst op?", answer "Er schuiven nieuwe mensen aan met wensen, en het doel wordt ruimer".
- Before: "De theorie is: ontwerp is onderbezet, dus de wachttijd groeit met de rij. Wat zou je zien als dit niet waar is?" After: "Je denkt dat aanvragen lang blijven liggen omdat de ontwerpafdeling te weinig mensen heeft. Als dat klopt, wachten aanvragen langer als er meer tegelijk liggen. Je kijkt het na in de cijfers. Wat zou laten zien dat je ongelijk hebt?" The right option was "De wachttijd voor ontwerp verandert niet met het aantal openstaande aanvragen in de rij" and is now "Aanvragen wachten even lang, of er nu veel liggen of weinig".
- Before: "In de vergadering zegt het hoofd planning: 'In twintig jaar is het altijd de formulieren geweest.' Hoe noteer je dat?" After: "Je onderzoekt waarom aanvragen te laat zijn. Het hoofd planning weet het zeker: 'Al twintig jaar ligt het aan slecht ingevulde formulieren.' Cijfers heeft hij niet. Wat schrijf je op in je onderzoek?" The right option was "Als theorie met een toets erbij, tot data laten zien dat het klopt" and is now "Dat de formulieren de oorzaak kunnen zijn, en hoe je dat gaat nakijken".
- Before: "Zet de lagen van de trechter op volgorde, van boven naar beneden." After: "Je zoekt de oorzaak van een probleem: van een lange lijst ideeën naar één oplossing. Zet de stappen in de goede volgorde."

How to check it (a cold reading) and how to repair a module: `docs/superpowers/content/briefs/clear-questions.md`.

## Card length (24 December)

At most 90 words on a read card, 120 in an example and in its answer, 60 in an explanation, in nl and en. `node scripts/cardwords.mjs --over` lists the long ones; `npm test` fails on a new one. Over the limit: cut what teaches nothing or make a second card (an example: `split:` with the first words of card 2, in nl and en; card 1 ends with a whole sentence, card 2 names what it is about and reads on its own); never turn sentences into notes. When a listed text comes within the limit, remove its line from `tests/fixtures/long-cards-pending.json`; never add one.

## Added 22 Dec: lessons from the reviews of the first performance topics
1. Say each spoken line aloud as that person. Rewrite lines that describe the conversation instead of taking part in it.
2. Check every scene against the rule for red before anyone asks for a cause.
3. Try to defend each wrong option in good faith; replace it if you can. No rude options. Keep danger, privacy and explicit requests for help out of a scene unless they are the point.
4. "Not your role" always comes with a name to go to, including the learner's own project lead.
5. After changing an option, reread its explanation in both languages; it may still quote the old option.
6. Pushback must also fit a learner who answered well, and the model answer must pass its own rubric.
7. In a moved lesson, append a recall slot only when the lesson teaches something the old one did not; otherwise keep the slots and merge parts.
8. Write the English from the situation, not from the Dutch sentence.
9. Look up every named study, case or law in its own source. If nobody can open it, claim less or leave it out.
10. Practice is labelled as practice. Picture and text use the same words.
11. An order question comes after all its steps are taught, and no two steps can be swapped.
12. The key does not repeat a card sentence, and the stem does not give it away.
13. Whom to go to is the same in the whole subject: danger = the supervisor on the floor, at once; a suspicion of fraud = your own project lead; harassment = the confidential adviser, or HR where there is none.
14. An explanation never points at an option by its place ("the first one"), and never calls the right answer wrong.
15. What someone told you in confidence is not passed on without asking first.
16. The worked example does not need its own part: put it in the part it belongs to. Fewer, fuller parts beat an extra part with a question that repeats the reveal.
17. Danger stands alone: never in one sentence with cost, a customer or a late action. What makes it danger: someone can get hurt.

## Lessons with charts (from the review of perf.data shape, 22 Dec; binding for every later topic with a chart)

1. **Look at the picture first, without the text.** If the learner does not see the point, change the title or the data before the text. In a lesson the title may state the point ("Elke soort beter, totaal slechter"). A picture that plays a client's own board keeps the neutral title of that board. In a test question the title is neutral.
2. **Say once per chart type how to read it.** Dots: right is longer, stacked dots only mean that they do not fit side by side. Name the dashed line, the ring and the open circle in the text, with the words of the legend.
3. **An open case has no end yet.** Say "so far", and do not call it a delivery time or lead time.
4. **Text, legend, alt text and fold use the same words and numbers.** Open the fold and read it aloud. No colon in a title, because the fold puts one after it. Series names start with a small letter there; that is the component, not the draft.
5. **Show the numbers that explain the point.** If a total moves, show the counts and the total in one table ("72 van 80", total "82 van 100"). The learner reads them; he never has to work them out.
6. **One picture per step.** A chart that shows a problem does not also show the solution. If the text says "put both next to each other", the learner must see both. At most two pictures per lesson.
7. **Recalculate every number, also in examples without a chart.** Check that averages, shares and worst cases can exist together.
8. **A question may use a chart only if the learner can see it at that moment.** The question names its chart with `chart: '<moduleId>.<name>'`.
9. **The scene gives every number the model answer uses,** and nobody claims a cause before the counts are seen.
10. **Key length:** not *clearly* the longest or the shortest (about 15 percent). Within that margin let it fall anywhere, also longest or shortest.
11. **English:** "senior management" for the directors, "board" or "wall board" for the thing on the wall.
12. **Percentile, in the same words everywhere:** "een grens waar een vast deel van de gevallen binnen blijft", with a number of days as the example.

Rule on key length, replaces the older one: the right answer is not CLEARLY the longest or the shortest option (about 15 percent). Within that margin it may fall anywhere, also longest or shortest, so that no pattern arises.

Added after the review of `perf.variation.compare` (23 Dec):

13. **An example of chance passes the module's own signal test:** no point outside the limits, no run of eight.
14. **A question before a chart stands on the card before it,** never on the same card as the answer.
15. **No break mark where the learner has to follow the line;** name the event in the panel title.
16. **If a line chart does not start at zero, the text says so,** in the words of `signal`.
17. **Whoever has to judge "ordinary" gets the range as well as the average.**
18. **A chart in a question is small:** one panel, or two panels with at most two bars each, or the four small panels A to D (`small: true`). Three panels, or two panels with lines or columns, belong in the lesson text; for a question, take the one panel that it is about.
19. **Every part of a lesson has at least one question without a chart,** so the part still works when the chart does not load.

## Hints (23 December: about half of 431 new hints still gave the answer)

- Cover the options and read only the question and the hint. If you can now name the answer, the hint is wrong. The same when only one option shares a word or an idea with the hint.
- A hint points to where to look or what to compare; it does not describe the answer in other words, list its parts in order, or name the category only the answer belongs to.
- Wrong (three-part answer: plant, integrator, supplier): "Who chooses, who builds and who makes the parts?" Right: "Follow the machine from the order to daily use. Who touches the settings along the way?"
- Wrong (answer: secure it against switching on again): "First take the voltage away, then make sure it cannot come back." Right: "What could a colleague who knows nothing of your work still do?"
- A hint never repeats a wrong option, and never only repeats the question.

## Adding to a lesson that is live (23 December)

- New recall questions go in a new micro lesson at the end, never in one that exists: a learner who already did that part would never hear of them ("Deze les is uitgebreid" counts by part).
- Existing questions keep their place in the list; new ones are appended.

## Model cards (Merijn, 23 December: "When relevant, but I'd prefer to have more of them than too little")

A model, framework or format that a lesson introduces gets its known picture, redrawn in our own style with author and year, or one of our own where none exists, on a separate card that turns around on a tap. Leave it out only when a picture adds nothing to understanding; when in doubt, make the card. Design: `docs/superpowers/specs/2026-12-23-model-cards-design.md`.

- The card belongs to the lesson that introduces the model. A later lesson points to it and gets no second card.
- Front: the drawing with the names of the parts, at most 10 labels. Back: 3 to 5 parts with one short sentence each, one example from his work, the maker and the year.
- Open a source for the usual form and the maker before you draw, and note its address. A maker you cannot confirm is not named.
- Try a shared shape first (triangle, two by two, loop, steps, tree, line, bars, sheet and so on). A single drawing only when the shape itself is the point.
- Our own drawing and our own sentences, always. Never copy artwork, a logo or the owner's wording. Protected names (section 5 of the design) are named once, with their mark.
- A disputed or often misread model says so on the back, in one line.
- No picture twice: if the read card already draws the model, that drawing moves to the card.
- No card on purpose? Say why in `noModel`. The checker only warns.

## Cheat sheet lines (design: `docs/superpowers/specs/2026-12-24-cheat-sheet-design.md`)

Some lesson texts carry a line of the module's cheat sheet (`src/content/courses/sheets/<moduleId>.js`). When you change such a text, `node src/content/courses/validate.js` names the sheet line and the new stamp. Read the line against the new lesson text in Dutch and English, correct it where it no longer holds, and only then set the stamp (`at`). Never set a stamp without reading: the check sees changed numbers, quoted questions and terms, not a rule that became slightly wrong, and it does not see numbers written as words. A line keeps the lesson's caution ("meestal", "vaak", "grofweg", "bijvoorbeeld"): short is no reason to turn a rule of thumb into a norm. And it is understood without the lesson beside it.

## When a wrong option is too weak (24 Dec, from the check of 94 Projecten questions)

Read only the question and the option, not the lesson. An option is weak when it contradicts the question, gives itself away ("nog voordat je zelf rustig bent"), is about something else, or nobody would say it aloud in a meeting. One weak option in four is fine; two means a rewrite. "People really do this" is no reason for a `lintOk`: say why someone would think it answers this question (a `lintOk` switches off every lint rule for that question). Good wrong options are a neighbouring idea from the same lesson, the right step at the wrong moment, or the right thing for the wrong reason. Then try to defend the option to an expert: if you can, change it or add the missing fact to the question. The writer of an option does not judge it; a fresh reader does.
