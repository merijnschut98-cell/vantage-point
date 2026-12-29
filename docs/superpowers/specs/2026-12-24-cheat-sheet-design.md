# Spiekkaart: the core of a module in twenty seconds

Date: 24 December 2026. Branch: `cheat-design`. Approved by Merijn on 23 December for January (rulings, 23 Dec 17:45: "only the cheat sheet per module"). Design only; nothing in `src` changed.

**The moment.** He stands in a plant or sits in a meeting, phone in one hand, perhaps no network, and wants the core of one module back within twenty seconds. Everything below follows from that: few words, one door, no loading, nothing to answer.

**Picture.** `docs/superpowers/specs/cheat-sheet/cheat-sheet.html` (one file, opens from disk) and `cheat-sheet.png`: both worked examples as phone screens, 412 px, light and dark, front and back, plus 360 px at 130 percent text.

## 1. What stands on it

A sheet is a short stack of cards: one card "De kern", then one card per topic (four, or six in four modules).

| Card | Side | What | Limit |
|---|---|---|---|
| De kern | one side | per topic: its name and one rule of thumb | 14 words per rule |
| Topic | front | the same rule, one question to ask, one number | 14, 20 and 14 words |
| Topic | back | one trap ("Pas op"), two or three words you hear with their meaning | 22 words; meanings as in the lesson |

- **Twenty seconds** is the kern card: four rules, about 50 words. One topic front is about 45 words.
- **Rule and question on the front** because that is what he says and judges by in the room. **The number** tells a good answer from a bad one; it is left out when the topic has none worth knowing. **The trap and the words** are one tap away: needed less often, and the front stays short.
- **The question is the lesson's own where it has one**, word for word, between quotation marks: 145 of the 212 topics have a quoted question in a Basis or Werkkennis lesson. For the other 67 the writer forms one from what the micro lesson explains, without quotation marks, and the review checks that the lesson answers it.
- **The model card, by name.** On the back, a quiet line "Model: ..." opens it on a sheet from below, on the front; back and the cross return to the same card. The topic names one in `model` (may be left out): the id of a card that a Basis or Werkkennis micro lesson of that topic shows, checked by the validator. Only when the topic is open.
- **Level: Basis and Werkkennis only.** That is what he needs to follow and spar; Gevorderd and Expert are for doing the work, and they do not fit in twenty seconds. It also means every line is something he has already retrieved in a lesson once the topic is open (section 3).
- In Dutch a word shows its English name beside it, as the glossary does: he hears both at work.

### The two worked examples

The review of 29 December changed several lines (rules of thumb that read as norms, lines that needed the lesson). The files in `src/content/courses/sheets/` are the current text; the tables below are the first version.

Every line names the lesson (`lesson`, its gist) or micro lesson (`lesson#part`) it stands on. The data files are `cheat-sheet/eng.flow.js` and `cheat-sheet/pm.intake.js`; `node docs/superpowers/specs/cheat-sheet/check.mjs` checks them against the live lessons (numbers, quoted questions, terms, levels, word limits) and passes.

**Capaciteit en flow / Capacity and flow** (`eng.flow`)

| | Nederlands | English | From |
|---|---|---|---|
| **1** | **Takt en lijnbalans** | **Takt and line balance** | |
| Rule | Ligt de cyclustijd boven de takt, dan haalt de lijn de klantvraag niet. | If cycle time is above takt, the line misses customer demand. | `takt` |
| Ask | “Is dat de machinecyclus, of de tijd tussen goede producten?” | “Is that the machine cycle, or the time between good parts?” | `takt#which` |
| Number | Engineers plannen de cyclustijd op 85 tot 90% van de takt. | Engineers plan cycle time at 85 to 90% of takt. | `takt#cycle` |
| Trap | Balanceren op oude standaardtijden: vraag wanneer de taaktijden voor het laatst op de lijn zijn gemeten. | Balancing on old standard times: ask when the task times were last measured on the line. | `balance#yamazumi` |
| Words | Takttijd, Cyclustijd, Doorlooptijd | Takt time, Cycle time, Lead time | terms of `takt` |
| **2** | **Bottleneck en capaciteit** | **Bottleneck and capacity** | |
| Rule | De langzaamste stap bepaalt de output van de hele lijn. | The slowest step sets the output of the whole line. | `bottleneck` |
| Ask | “Welke machine mag nooit stilstaan?” | “Which machine must never stand still?” | `bottleneck#shift` |
| Number | Plan de bottleneck op 80 tot 85% belasting, na OEE. | Plan the bottleneck at 80 to 85% load, after OEE. | `capacity#reserve` |
| Trap | Een grote stapel kan nog van de storing van gisteren zijn. Het echte teken: welke machine continu draait. | A big pile can be left over from yesterday’s breakdown. The real tell: which machine runs all the time. | `bottleneck#spot` |
| Words | Bottleneck, WIP, Wet van Little | Bottleneck, WIP, Little’s law | terms of `bottleneck` |
| **3** | **OEE en verliezen** | **OEE and losses** | |
| Rule | OEE is beschikbaarheid × performance × kwaliteit: vermenigvuldigen, nooit middelen. | OEE is availability × performance × quality: multiply, never average. | `oee#score` |
| Ask | “OEE van welke machine, tegen welke ideale cyclustijd, en wat laat je buiten de geplande tijd?” | “OEE of which machine, against which ideal cycle time, and what is left out of planned time?” | `oee#use` |
| Number | 85% heet “world class”; eerlijk gemeten is rond de 60% gangbaar. | 85% is called “world class”; honestly measured, around 60% is common. | `oee#good` |
| Trap | Wie 90% rapporteert, rekent zich meestal rijk: omstellen niet meegeteld, of een trage “ideale” cyclustijd. | A plant reporting 90% is usually flattering the sum: changeovers left out, or a slow “ideal” cycle time. | `oee#good` |
| Words | OEE, Ideale cyclustijd, Microstops | OEE, Ideal cycle time, Small stops | terms of `oee` |
| **4** | **Omstellen en seriegrootte** | **Changeover and batch size** | |
| Rule | Omsteltijd loopt van het laatste goede stuk A tot het eerste goede stuk B. | Changeover runs from the last good A to the first good B. | `changeover` |
| Ask | “Hoeveel proefstuks heb je nodig voor het eerste goede, en waarom?” | “How many trial parts before the first good one, and why?” | `changeover#adjust` |
| Number | SMED mikt op omstellingen onder de 10 minuten. | SMED aims for changeovers under 10 minutes. | `changeover#smed` |
| Trap | De winst van een SMED-workshop zakt binnen een paar maanden weg als niemand eigenaar is van de standaard. | The gain of a SMED workshop fades within a few months when nobody owns the standard. | `smed#trap` |
| Words | Intern werk, Extern werk, Seriegrootte | Internal work, External work, Batch size | terms of `changeover` |

**Intake / Intake** (`pm.intake`)

| | Nederlands | English | From |
|---|---|---|---|
| **1** | **Van vraag naar probleem** | **From question to problem** | |
| Rule | Klanten komen met een oplossing of een symptoom: zoek eerst de oorzaak eronder. | Clients arrive with a solution or a symptom: look first for the cause underneath. | `ask` |
| Ask | “Wat gebeurt er als er een jaar niks verandert?” | “What happens if nothing changes for a year?” | `ask#cost` |
| Number | Laat de klant 70 tot 80% van het eerste gesprek praten. | Let the client do 70 to 80% of the talking in a first meeting. | `firsttalk#talk` |
| Trap | Neem hun oplossing niet zomaar over: zie haar als hypothese die je in een week of twee met data checkt. | Do not simply adopt their solution: treat it as a hypothesis you check with data in a week or two. | `ask#hypo` |
| Words | Symptoom, Doel, Parafraseren | Symptom, Goal, Paraphrasing | terms of `ask, firsttalk` |
| **2** | **Stakeholders en vertrouwen** | **Stakeholders and trust** | |
| Rule | Wie je kan laten stranden, staat zelden op het organogram. | Whoever can make you fail is rarely on the org chart. | `stakeholders` |
| Ask | “Wie kan het tegenhouden, ook zonder het hardop te zeggen?” | “Who can hold it back, even without saying so out loud?” | `stakeholders#ask` |
| Number | Eén of twee quick wins in elk van de eerste vier weken. | One or two quick wins in each of the first four weeks. | `start#twotracks` |
| Trap | Zoveel quick wins najagen dat de nulmeting nooit gemeten wordt. Check in week 4: weten we het startgetal al? | Chasing so many quick wins that the baseline never gets measured. Check in week 4: do we know the starting number yet? | `start#resist` |
| Words | Sponsor, Proceseigenaar, Blokkeerder | Sponsor, Process owner, Blocker | terms of `stakeholders` |
| **3** | **Scope en projectopdracht** | **Scope and charter** | |
| Rule | Schrijf het doel in één zin: van X naar Y, voor wanneer, gemeten hoe. | Write the goal in one sentence: from X to Y, by when, measured how. | `done#goal` |
| Ask | “Wat laten we vallen om ruimte te maken?” | “What do we drop to make room?” | `done#creep` |
| Number | Laat accepteren op vier weken achter elkaar, niet op één goede week. | Accept on four weeks in a row, not on one good week. | `done#accept` |
| Trap | De projectopdracht schrijven zonder de proceseigenaar. Test: laat hem de opdracht in eigen woorden navertellen. | Writing the charter without the process owner. Test: have them retell the charter in their own words. | `charter#test` |
| Words | Nulmeting, Buiten scope, Acceptatiecriteria | Baseline, Out of scope, Acceptance criteria | terms of `done` |
| **4** | **Businesscase en voorstel** | **Business case and proposal** | |
| Rule | Terugverdientijd is eenmalige kosten gedeeld door de netto baten per maand. | Payback time is the one-off cost divided by net benefit per month. | `value` |
| Ask | “Op welke regel in de resultatenrekening zie ik dit terug?” | “On which line of the income statement will I see this?” | `value#trap` |
| Number | Een goed voorstel is kort: drie tot vijf pagina’s. | A good proposal is short: three to five pages. | `proposal#what` |
| Trap | Baten optellen die elkaar overlappen, zoals minder stilstand en meer output van dezelfde uren: dan tel je één uur twee keer. | Adding up benefits that overlap, such as less downtime and more output from the same hours: you count one hour twice. | `value#trap` |
| Words | Businesscase, Baten, Terugverdientijd | Business case, Benefits, Payback period | terms of `value` |

## 2. Where the text comes from

| | Derived only (gists and terms) | Written apart | **Chosen: written short, tied to the lesson** |
|---|---|---|---|
| Writing | none | all of it | four short lines per topic; words copied |
| Fits the moment | no: 16 gists are about 350 words, and there are no questions to ask | yes | yes |
| Truth when a lesson changes | always | drifts unseen | a check stops the push |
| Download | lesson files needed (about 420 kB per module) | small | about 7 kB per module, 2.7 kB packed |

How a line stays true, all checked by the validator before every push:

1. Each line has `src`: a lesson id (its gist) or `lesson#part` (that micro lesson's teaching text), from Basis or Werkkennis of the same topic.
2. Each line has `at`: a stamp of the source text in both languages. When the lesson text changes, the stamp no longer matches and the validator says which line to read again and which stamp to set. About one micro lesson in six carries a sheet line (some 12 of a module's 77), so most lesson edits never meet this, and one that does costs one line to read again.
3. Every number in a line occurs in its source, in the same language.
4. A quoted question occurs word for word in its source.
5. A word and its meaning equal the lesson's own term, in both languages.

Points 3 to 5 still hold when someone sets a new stamp without reading.

**Count and work.** The index has 65 modules; 51 have lessons (Engineering 26, Projecten 20, Spreken 3, Prestaties 1, Wereld 1, the last not yet on screen): 212 topics, 848 lessons. Per topic about 120 written words in two languages, so about 25,000 words in all. One writer run does three modules (it reads the Basis and Werkkennis lessons of each in both languages), then one review run: 17 writer runs and 17 review runs, about 25 minutes each. All 51 sheets together are about 360 kB in the shell, against 30 MB of lessons already there: 1.2 percent more.

## 3. Where he finds it and how it moves

- **One door:** a quiet line "Spiekkaart" with a small arrow in the head of the module screen, under the title. No box, no fill, 44 px to tap. It is there from the first visit. No link anywhere else: not in a lesson, a review, a test or on a home screen.
- **Screen `sheet`**, depth 3 like a lesson. The card stack is the lesson's own pager (`reelPager`, sideways), as the weekly news uses it.
- **A swipe** goes to the next or previous card, from either side. **A tap** turns a topic card (the model card's turn, 225 ms; fade when the phone asks for less motion). The kern card has no back; a tap on one of its rules goes to that topic's card.
- **Buttons, small and quiet:** two muted arrows at the foot of the card, a muted turn sign beside the topic name, a muted cross top left; each 18 px to see, 44 px to tap, no words, no block. A small "2 / 5" top right. No filled button on the screen.
- **Way back:** the cross, the phone's back gesture and Escape all go to the module screen. A turned card is not a step for back: back always leaves.
- **When it opens: per topic, after Basis and Werkkennis of that topic are done** (passed, or marked known). Before that, the topic's card shows its name, the question to ask, and one muted line with a link to the next lesson; the kern card shows the topic's name with "na Werkkennis". Why:
  - a rule read before the lesson spoils the lesson's opening question, and reading feels like knowing; the sheet is for getting something back, so it holds what he has already pulled from memory once;
  - a question gives no answer away, and a good question is useful in a room on the first day, so it is never hidden;
  - per topic, because one finished topic should pay off at once, not after sixteen lessons.
- **Never during a practice test.** The test screen has no door to the sheet. A test run lives only on its own screen (it is stored at the end), so leaving for the sheet ends the run. The same holds for level tests. A test checks both.
- No XP, no questions, no progress mark, no streak. Opening a sheet changes nothing in the app.

## 4. Offline, size, data, safety

- **Offline:** every sheet file, `sheetlist.js`, `src/core/sheet.js`, `src/ui/sheet.js` and `src/ui/sheetloader.js` are in `SHELL`. A sheet needs no lesson file and no network.
- **Start code:** the first screen loads only `sheetlist.js` (one line of ids) and the loader (about 20 lines). The screen, its core and the sheet file load on the first tap, like the hard cases (`caseloader.js`).
- **No new user data.** The sheet writes nothing to state: no key, no mark, nothing in sync, nothing in Supabase. Whether a topic is open is worked out from lesson progress that is already there. Nothing personal is shown or stored.
- **Text only through text nodes:** all strings go in as children of `h()`, never `innerHTML` or `trustedSvg`. The validator refuses `<` and `>` in sheet text. Sheet files are data from the repository; the only thing read from state is lesson progress, used as true or false.
- The service worker gets no other change. The content policy stays as it is.

## 5. Accessibility, dark theme, small and large

- Each card is a `section` with its name as `h2`; the trap and number labels are real words, never colour alone; words and meanings are a `dl`.
- The turn sign is a real button with a spoken name ("Draai om: valkuil en woorden", on the back "Terug naar de voorkant"); after a turn the focus goes to the card's name. The side not showing is not in the page. Tab, Enter, Space and the arrow keys work as in a lesson.
- Dark theme: only the app's own variables (`--card`, `--ink`, `--muted`, `--hairline`, `--accent-dark`, `--ok-text`); no colour of its own.
- 360 px at 130 percent (checked in the picture): the kern card of a four-topic module and a topic front with the longest question fit without scrolling; a back, or the kern of a six-topic module, scrolls inside the card with the arrows staying in view. All sizes follow the text size; long words break; nothing runs wider than the screen.
- Less motion: no turn, a 150 ms fade.

## 6. Tests and build plan

**Data shape** (`src/content/courses/sheets/<moduleId>.js`, both languages in one file; complete examples in `cheat-sheet/`):

```js
const L = (nl, en) => ({ nl, en });
export default {
  id: 'eng.flow',
  topics: [                                   // same ids and order as the module's topics in index.js
    { id: 'takt',
      core: { src: 'eng.flow.takt',        at: 'f2cfc207', t: L('...', '...') },   // required
      ask:  { src: 'eng.flow.takt#which',  at: '5d7de5df', t: L('“...”', '“...”') }, // required
      num:  { src: 'eng.flow.takt#cycle',  at: '0171d5b5', t: L('...', '...') },   // may be left out
      warn: { src: 'eng.flow.balance#yamazumi', at: 'f70c9e54', t: L('...', '...') }, // required
      terms: [{ src: 'eng.flow.takt', i: 0, t: L('Takttijd', 'Takt time'), d: L('...', '...') }], // 2 or 3; i = place in the lesson's terms
      model: 'eng.flow.takt.lead',                        // may be left out: a model card of the topic
    },
  ],
};
```

Each step is its own commit with its tests; `npm test`, `node src/content/courses/validate.js` and `bash scripts/shellcheck.sh` pass after each. Models follow the table in CLAUDE.md.

| # | Step | Files | Functions and tests | Model |
|---|---|---|---|---|
| 1 | Data and validator | new `src/content/courses/sheets/eng.flow.js`, `sheets/pm.intake.js` (moved from `cheat-sheet/`, unchanged); new `sheetlist.js`; new `validatesheet.js`; `validate.js`; `index.js` | `SHEETS` (array of ids); `hasSheet(moduleId)`, `loadSheet(moduleId, attempt = 0)` in `index.js`, like `loadPictures`; `validatesheet.js` is `check.mjs` moved in: `LIMITS`, `sourceText(lessons, src)`, `stamp(nl, en)`, `sheetProblems(sheet, meta, lessonsBy)`, new `allSheetProblems()` (every id in `SHEETS` has a file and the reverse; the file's id is its name), node modules loaded inside functions as in `validatebank.js`; `validate.js` adds its problems in `runAll`; `node src/content/courses/validatesheet.js --stamps <moduleId>` prints the stamps. `tests/sheetvalidate.test.js`: the two sheets pass; one failing case per rule (changed lesson text, number not in source, altered question, term differs, too many words, source from Gevorderd, topic missing, angle bracket, language missing, file not in list) | `sonnet`; review `opus` (shared validator) |
| 2 | Core | new `src/core/sheet.js` | Pure, no DOM: `topicOpen(state, meta, topic)` (levels 1 and 2 `isDone`); `sheetCards(sheet, meta, state, lang)` returns `[{ kind: 'core', lines: [{ topicId, title, text, open }] }, { kind: 'topic', topicId, title, open, core, ask, num, warn, terms: [{ term, en, def }], nextLesson }]`, with `core`, `num`, `warn` and `terms` null when not open and `en` only in Dutch when it differs. `tests/sheetcore.test.js`: nothing done, one topic done, one lesson marked known, all done, unknown module, state with wrong types | `sonnet` |
| 3 | Screen | new `src/ui/sheet.js` (`renderSheet(app, { subject, moduleId, topicId }, root)`), new `src/ui/sheetloader.js` (`loadSheetScreen`, as `caseloader.js`); `app.js` (`sheet: loadSheetScreen`); `backnav.js` (`sheet: 3`); `modulescreen.js` (the line, only when `hasSheet`); `i18n.js` (`sheet`, `sheetCore`, `sheetAsk`, `sheetNum`, `sheetWarn`, `sheetTerms`, `sheetTurn`, `sheetFront`, `sheetLocked`, `sheetAfter`, `sheetToLesson`, `sheetCount`; Dutch and English as in the picture); `styles.css` (`.sheet-*`, sizes as in `build.mjs`); `sw.js` `SHELL` | Pager and hint as `nowpack.js`; turn with `flipTo` of `flashcard.js`, on `click` only, not on a button or link, as the model cards design says. `tests/sheetui.test.js` (fake DOM): a string with `<b>` shows as text; no `innerHTML`; a closed topic has no turn sign and no rule; the turn swaps the side and names the button; the cross goes to the module. `tests/sheetdoor.test.js`: the text `'sheet'` as a route occurs only in `app.js` and `modulescreen.js`; the sheet files import nothing from `storage.js`, `sync.js` or `cloud.js` and call no `setState`. `tests/swshell.test.js` and `tests/backnav.test.js` extended | `sonnet`; review `opus` (shared code, service worker list) |
| 4 | Browser check | new `e2e/sheet.mjs`, run through the browser slot | 360×740 at 130 percent and 412×915, light and dark, both languages: nothing wider than the screen; kern and fronts of the two sheets do not scroll at 100 percent; tap turns, swipe pages and never turns; back gesture ends on the module screen; opens with the network off; no content policy error; no sheet link on the test screen, and a test left for the sheet starts anew | `sonnet` |
| 5 | Merijn looks on his phone | | Two sheets live; his answers to the choices below | |
| 6 | Sheets, three modules per run | `sheets/<id>.js` ×3; `sheetlist.js`, `sw.js` | The writer reads Basis and Werkkennis of each topic in both languages and the writing checklist; the question is the lesson's own where it has one; the review reads every line against its source and asks "would he say this in the room?" | writer `sonnet`, review `sonnet`; adding ids to the two lists `haiku` (the list tests must pass) |
| 7 | Rule for lesson editors | `docs/superpowers/content/writing-checklist.md`, one paragraph: when the validator names a sheet line, read it against the new lesson text, correct it, set the stamp | text given by the integrator | `haiku` |
| 8 | Final review of the branch | | | `opus` |

Steps 1 to 4 are about half a day of agent time; step 6 is 17 writer and 17 review runs, spread over January, the modules he is working in first.

## 7. What it deliberately does not do

- No questions, XP, streak, badge or progress. It is not a lesson and not a test.
- Nothing from Gevorderd or Expert, no calculations to do, no film, no painting, no Ken.
- No full word list: that is the glossary. No full summary: that is reading a lesson back.
- No "this week at work" and no "explain in 30 seconds" (declined 23 December), and nothing that asks him to do something afterwards.
- No search, no favourites, no last-opened sheet, no notes of his own, no sharing or printing: each would need stored data or a second screen.
- No door from a home screen yet (choice 4).
- No change to sync, Supabase, the service worker's rules or the content policy.

## 8. Choices for Merijn

1. **Wanneer mag je een spiekkaart lezen?**
   a. Per onderwerp: de vraag om te stellen staat er altijd, de rest komt als je Basis en Werkkennis van dat onderwerp hebt gedaan (aanbevolen: je leest alleen terug wat je al geleerd hebt, en hebt vanaf dag één toch iets in handen)
   b. De hele kaart pas als je Werkkennis van de hele module hebt gedaan
   c. Altijd alles open, ook voor modules die je nog niet gedaan hebt
2. **Voorkant en achterkant, of alles onder elkaar?**
   a. Voorkant: vuistregel, vraag, getal. Tik om te draaien: valkuil en woorden (aanbevolen: de voorkant lees je in vijftien seconden)
   b. Alles op één kant; je scrolt naar beneden
3. **Welke modules eerst?**
   a. De modules waar je nu mee bezig bent of die je af hebt, daarna de rest van Engineering en Projecten, Spreken als laatste (aanbevolen)
   b. Eerst heel Engineering, dan heel Projecten
   c. Alleen de modules die jij noemt
4. **Waar open je hem?**
   a. Alleen op het scherm van de module, als een klein regeltje onder de titel (aanbevolen om mee te beginnen)
   b. Ook een lijst "Spiekkaarten" op het scherm van het vak, naast Begrippen
   c. Eerst a; komt b erbij als je na een maand merkt dat je te lang zoekt

## 9. Doubts

- **Cramming.** He can read a sheet just before a practice test. The gate limits it to topics he has finished, and the test's bank questions are not on the sheet, but a score right after reading says less. Not solved; it would need a stored time.
- **The stamp can be set without reading.** The checks on numbers, questions and terms catch the hard errors; a rule that became subtly wrong is caught only by the review of the lesson change.
- **Twenty seconds is the reading, not the way there.** Home, subject, module, Spiekkaart is three taps and a scroll before the first card. Choice 4 is about that.
- **The white space on a large phone.** At 412 px a front fills a third of the card. Left so on purpose (one size of text everywhere); larger text on large screens is possible but breaks 360 px at 130 percent.
- **Spreken modules** teach doing, not knowing; their sheets may turn out thin. They come last and one is tried before the other two.
- **Term places.** A term is found by its place in the lesson's list, so inserting a term in a lesson makes the validator ask for a new copy. Cheap, but it will happen.
- Chromium only so far, not his Samsung.
