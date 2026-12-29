# speak.structure: what the writers of the four topics share

Merijn approved the module, its levels and the order on 23 December (`speaking-modules-proposal.md`, section 3.2). Read `speak-words-contract.md` as well: the file form, the part that starts a drill and the Reply exercise work the same here. `answer` is written first and is the pattern.

Drafts: `docs/superpowers/content/drafts/speak.structure/<topic>.{nl,en}.js` and `<topic>.README.md`, topics `answer`, `explain`, `story`, `present`.
Check: `node docs/superpowers/content/validcheck/speakcheck.mjs . speak.structure <topic>`.

## What the module teaches

The order in which you say things. `speak.words` is about having one message and choosing words. `speak.pressure` is about what to do when someone attacks. Keep to that:

- `speak.words.core` is having a message; `answer` is answering a question.
- `speak.words.badnews` is news that hurts; `mt` is an ordinary update that needs a decision.
- `pm.outside.jargon` is translating other people's words back; `explain` is your own subject for someone who does not know it.
- `pm.formats` is the design of a session; `present` is your own few minutes in it.

## The lessons

Micro lessons are a proposal; between 3 and 8 per lesson. **Bold** is said out loud. Examples are worked at levels 1 and 2, faded at levels 3 and 4.

### `answer` (Antwoord eerst): written

| Lesson | Teaches, on top of the level below | Micro lessons | Out loud | Terms | Reminder of |
|---|---|---|---|---|---|
| 1 `first` *Je antwoord in de eerste zin* | Answer the question in sentence one, with one reason. Hear the question behind the question. Say it when you do not know | `sentence`, `behind`, `unknown`, **`say`** | Take 15 s | antwoord eerst, vraag achter de vraag | `pm.outside.stakeholders` |
| 2 `prep` *Dertig seconden met PREP* | From one sentence to a whole opinion: point, reason, example, point. The example shows the reason, the end repeats the point | `steps`, `proof`, **`round`**, **`thirty`** | Drill `prep` `opinion:o03`; Take 30 s | PREP, passend voorbeeld | none |
| 3 `pick` *Welk raamwerk past?* | Choose the frame by what the other person wants to know: opinion, experience, news, proposal. See when you need none | `four`, `news`, `same`, **`round`** | Drill `frame` `frame:f03` | raamwerk, dus wat | `speak.structure.star` for STAR |
| 4 `mt` *Twee minuten voor het MT* | Situation, complication, question, answer, with the decision you need. When the decision goes first. Drop the frame when they interrupt | `build`, `order`, **`round`**, `drop`, **`reply`** | Drill `frame` `frame:f45`; Reply, two lines | SCQA, complicatie | `pm.intake.proposal`, `pm.portfolio.boardroom` |

### `explain` (Uitleggen)

| Lesson | Teaches, on top of the level below | Micro lessons | Out loud | Terms | Reminder of |
|---|---|---|---|---|---|
| 1 `picture` *Eerst het beeld, dan de term* | Start from something the listener knows, then name the term. Why knowing a lot gets in the way | `known`, `term`, `curse`, **`say`** | Drill `explain` `concept:c02` | beeld, vakterm | `eng.flow.bottleneck` |
| 2 `floor` *Zestig seconden op de vloer* | From a picture to his own work: what it is, where he sees it, what changes for him today | `where`, `today`, `length`, **`say`** | Drill `real` `work:w02` | eigen werk als voorbeeld; wat, waar, vandaag | `eng.flow.takt` |
| 3 `check` *Wat weet hij al?* | Ask first, then choose the depth. Let him use it instead of asking whether it is clear. Where the comparison stops working | `ask`, `depth`, `breaks`, `apply`, **`reply`** | Reply, two lines | instapvraag, toepassingsvraag | `pm.outside.jargon` |
| 4 `tradeoff` *Een keuze uitleggen* | Two or three options on the same measures, the price of each, your advice. Fair to the option you do not want | `measures`, `fair`, `advice`, **`round`**, **`take`** | Drill `frame` `frame:f51`; Take 90 s on another choice | maatstaf, prijs van een keuze | `pm.run.decisions` |

### `story` (Verhalen met een punt)

| Lesson | Teaches, on top of the level below | Micro lessons | Out loud | Terms | Reminder of |
|---|---|---|---|---|---|
| 1 `turn` *Begin, draai, punt* | A story needs a moment when something changes, and a reason to tell it. Know the point before you start | `turn`, `point`, `start`, **`say`** | Drill `story` `story:st02` | draai, punt | none |
| 2 `star` *Vertel wat jij deed* | A true story about your own work: situation, task, action, result. "I" where it was you, "we" where it was the team | `steps`, `i`, `result`, **`say`** | Drill `frame` `frame:f02` | STAR, taak, resultaat | none: this lesson introduces STAR. The subject goes level by level, so `star` (2) comes before `pick` (3), and `pick` only refers to it |
| 3 `detail` *Eén detail, één punt* | Choose: which detail carries the point for this listener, and what goes. When a story does not help and a figure does | `choose`, `cut`, `figure`, **`first`**, **`again`** | Take 60 s, twice | dragend detail | `pm.close.lessonbank` |
| 4 `move` *Een verhaal dat iets in beweging zet* | A story for a group that has to do something afterwards. Whose story it is, permission, no false drama. When it turns out wrong | `whose`, `group`, `ask`, **`say`**, `repair` | Drill `real` `captain:c36`; the "why" of that talk is a story of his own | toestemming, uitnodiging | none |

### `present` (Een korte presentatie)

| Lesson | Teaches, on top of the level below | Micro lessons | Out loud | Terms | Reminder of |
|---|---|---|---|---|---|
| 1 `shape` *Openen, drie punten, sluiten* | An opening that says what they get, at most three points, a close they can act on | `open`, `three`, `close`, **`read`** | Take, read a marked text | opening, slot | `pm.close.report` |
| 2 `bridge` *Van punt naar punt* | The sentence between two points: what was that, what comes now. A gap does not matter if the bridge holds | `sentence`, `why`, **`round`**, **`say`** | Drill `bridge` `topic:t13`; Take 90 s | brugzin | `speak.voice.silence` |
| 3 `pitch` *Een voorstel pitchen* | Choose what this listener has to hear to say yes: his problem, your solution, what it gives him, one next step | `problem`, `benefit`, `step`, `objection`, **`say`** | Drill `frame` `frame:f10` | voordeel voor hem, volgende stap | `speak.structure.pick`; `pm.intake.proposal` |
| 4 `cut` *Als je tijd gehalveerd wordt* | "You have three minutes left." Decide what stays, do not talk faster, hand over the rest. When you ask for a new slot | `stays`, `say`, `slot`, **`long`**, **`short`** | Take 90 s, then 30 s | kernversie, uitloop (en: run over) | `pm.portfolio.boardroom` |

`topic:t35` is taken by `speak.words.trim`.

**The last out-loud part comes after its theory, and the answer to a drill prompt is never in a card before the drill.** From level 3 the `frame` drill asks him to choose the frame before the clock starts. So do not name the frame of that prompt just before the round. Exception: `star`, `tradeoff` and `pitch` have just taught their frame; their drill has `frameKnown: true` and the round shows the frame at once.

## The frames: use these names

| id | nl | Steps |
|---|---|---|
| `prep` | PREP | Punt, Reden, Voorbeeld, Punt |
| `star` | STAR | Situatie, Taak, Actie, Resultaat |
| `wsn` | Wat / Dus wat / Wat nu | the same |
| `psb` | Probleem / Oplossing / Voordeel | the same |
| `answer` | Antwoord eerst | Het antwoord, Reden 1, Reden 2 |
| `scqa` | MT-update (SCQA) | Situatie, Complicatie, Vraag, Antwoord |
| `compare` | Overeenkomst, Verschil, Keuze | the same |
| `badnews` | Slecht nieuws | Nieuws voorop, Stilte, Gevolg, Vervolg |
| `loaded` | Suggestieve vraag | Terecht, Aanname, Antwoord |

**The four extra frames are already in the app** (`src/core/lesson.js`, `src/i18n.js`), with six prompts each:

- `scqa`: f45 lead time and the ERP link, f46 5S pilot and the night shift, f47 complaints about labels, f48 warehouse move, f49 overtime in the sales office, f50 planned maintenance.
- `compare`: f51 extra shift or buffer, f52 paper or digital board, f53 training at once or in groups, f54 changeovers or scrap, f55 invoices weekly or daily, f56 one supplier or two.
- `badnews`: f57 planning board late, f58 pilot without result, f59 half the saving, f60 training cancelled, f61 wrong analysis, f62 tool cart not ordered.
- `loaded`: f63 stopwatch, f64 lean only for cars, f65 never stood at this machine, f66 earlier project failed, f67 three weeks and no euro, f68 board as control.

Lessons here start f45 and f51. `badnews` belongs with `speak.words.badnews` and `loaded` with `speak.pressure`; no lesson here explains them. A situation in a prompt is not used in a lesson either, except in the part that starts it.

## Who owns which situation

| Topic | Its situations | Not |
|---|---|---|
| `answer` | Friday's deadline; new planners who first work along on the floor; meetings of half an hour; lorries waiting at the gate; release of a batch by the laboratory at a food plant; compressed air leaks; applications for a new connection at a grid company | attendance at the stand-up (only the drill), lead time and ERP (only the drill) |
| `explain` | Queue at a ferry or a supermarket till; takt time at a coffee roaster; control chart with an R&D engineer; one specialised crew or two regional crews at a grid company; the penalty corner for a friend who does not know hockey (**team, one question**) | extra shift or buffer (only the drill) |
| `story` | First day at a client; a cheese warehouse at night; fitters at a grid company who fill in a form twice; the returned box with a note from a customer; the season opening (**team, the lesson `move`**) | training in general (`speak.words`) |
| `present` | Closing a workshop at an invoice department; toolbox talk at a grid company; packaging waste; the steering group of a logistics company; a tour for visitors | looking for tools (only the drill); actions "done" and a guest lecture (`speak.words`) |

About one in ten situations is about his team: the lesson `move`, the one question in `explain`, and nothing else.

**Already used by `speak.words`, so not here:** a pilot asked about at the coffee machine, changeover halved, the tool cart, the label printer, the four-to-seven-days quotation, late data for a report, the empty board at eight, the pallet at 6:15, the breakdown list, minutes for Els, the fourth client, a workshop cut from four hours to two, a forklift (Noor), the weekly planning on Thursday, the maintenance round, the checklist, the hourly goal board, the late handover, an A3 with a solution first, a dashboard with fourteen KPIs, the lifting table, go-live from 1 to 22 March, scanner training, an improvement week cancelled. Names used there: Els, Karin, Joost, Marco, Bas, Daan, Joris, Noor, Samira, Femke, Koen, Nadia, Ilse. From live lessons: 92 to 98 percent on-time delivery (`pm.intake.proposal`).

New names: `answer` Iris, Ruud; `explain` Wouter, Fatma; `story` Hanneke, Dennis; `present` Yvonne, Tom.

## Known models: a card later

Design: `docs/superpowers/specs/2026-12-23-model-cards-design.md`. All opened on 24 December 2026 unless noted.

| Model | Card of | Maker, year | Source to open |
|---|---|---|---|
| PREP | `prep` | No maker found: the card says so | courses.lumenlearning.com/suny-oswego-businesscommunicationmgrs2/chapter/11-3-impromptu-speech/ (the four steps, no maker) |
| STAR | `story` `star` (`pick` points to it) | DDI, 1974, by its own account | ddi.com/solutions/behavioral-interviewing/star-method |
| What, so what, now what | `pick` | Terry Borton, 1970 | reflection.ed.ac.uk/reflectors-toolkit/reflecting-on-experience/what-so-what-now-what (names Borton, *Reach, Touch and Teach*; the book itself was not opened) |
| Problem, solution, benefit | `present` `pitch` (`pick` points to it) | Maker unknown; described by Matt Abrahams, Stanford | gsb.stanford.edu/insights/be-better-spontaneous-speaking |
| Monroe's motivated sequence | `present` `pitch`, one line on the back of the card above, no second card | Alan H. Monroe, 1930s | en.wikipedia.org/wiki/Monroe%27s_motivated_sequence; look for a better source |
| Situation, complication, question | No new card: the one of `pm.intake.proposal`. `mt` points to it | Barbara Minto; book 1985. SCQ Framework is her trademark: name it once with its mark | barbaraminto.com; the book date in the McKinsey alumni article "MECE: I invented it" |
| Pyramid principle | No new card: the one of `pm.close.report` | Barbara Minto, 1985 | the same two |
| Comparison, contrast, conclusion | `explain` `tradeoff` | Maker unknown | jdschramm.substack.com/p/prepare-to-be-spontaneous-part-1 (describes it) |
| Four questions, four frames | `pick` | Our own drawing | none |

`SCQA` with the A is common use; Minto's own site speaks of situation, complication and question, with the answer as the top of the pyramid.

## What research supports, and what is craft

Opened: Long and Spooner (2010), *Psychonomic Bulletin & Review* 17(2), 237-242. Readers of a vague text who got its title or picture first remembered more of its ideas. That was reading by students, about the subject and not about a conclusion. `answer` uses it once; do not repeat it.
Not opened, so not named: Bransford and Johnson (1972) in the original.
None of the frames was found to be tested for work updates. Say "from practice" where that is so. Every named study is opened by its writer.

## What the app needs

Built on 24 December: the two items below; a `text` of at most 40 words on a `reply` or `free` voice part, on screen while he speaks; `frameKnown: true` on a `frame` drill.

**Two self-check items** (`VOICE_CHECKS` in `src/content/courses/validate.js`, texts in `src/i18n.js`, one test).

| Id | nl | en | Used by |
|---|---|---|---|
| `endPoint` | Kwam je punt aan het eind terug? | Did your point come back at the end? | `prep`, `detail`, `cut` |
| `decisionSaid` | Zei je welk besluit je nodig hebt? | Did you say which decision you need? | `mt`, `tradeoff`, the set piece |

Reason: PREP and the MT update turn on these two, and no existing item asks them. `oneRequest` asks for who, what and when, which is not a decision.

Not needed: a new exercise, a new drill or new prompts. Gold uses what exists: `spokenCheck: true` in the index and a `setPiece` in the content, written with the last topic. The set piece is in `drafts/speak.structure/module.js`: "Praat het MT in ongeveer anderhalve minuut bij over iets waar je nu aan werkt en waarvoor je een besluit nodig hebt", free, `coreFirst`, `decisionSaid`, `clearEnd`. The recording stops at 105 seconds: the task asks for about 90, and the recorder cuts off at its limit, so the last sentence needs room (the other two modules ask for about 60 and stop at 75).

## What went wrong in speak.words, and how to avoid it here

1. **Stiff openings.** Start a card in the moment: who asks what, where. Not "Structure is important because".
2. **A term twice.** Introduce a term once, in the sentence where it does its work, and use a plain word two lines later.
3. **Answers you can spot.** The right one is neither clearly longer nor shorter (about 15 percent), and not the only polite, careful or complete one. Give a wrong option the same good tone.
4. **Advice without practice.** "Check whether it is clear" is not enough: give the sentence he can say, then let him say it.
5. **Sentences bent to a glossary term.** If a term does not fit naturally in a card, drop the term.
6. **Examples that break their own lesson.** Every example, model answer and said line passes the rule of its lesson. Here that means: the answer is in sentence one, the end repeats the point, the decision is named.
7. **Two right answers.** With frames this happens fast: news with a proposal in it fits two. Let the question say what the listener wants to know.
8. **The frame as a goal.** Nobody at work says "now my reason". A frame is for the speaker; example sentences sound like talk.

9. **Facts he cannot see while he talks.** A take or Reply is a screen of its own after the card. Give few facts, and let the lines of a Reply give them, or put them in the `text` of the voice part (at most 40 words, on screen while he speaks). The card asks him to remember one thing at most.

English is written from the situation, not from the Dutch. Links to other lessons are plain text with the exact title.
