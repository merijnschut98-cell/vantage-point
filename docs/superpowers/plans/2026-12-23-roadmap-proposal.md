# Roadmap proposal, 23 December 2026

Status: proposal for Merijn. Nothing in it is built before his yes. Written read only from the plan, the rulings, the designs and the module list at v787.

## Summary (one minute)

- **The app covers the knowledge of your job well.** 59 modules, 800 lessons: the Lean project route, people and influence, the plant, the grid, IT, and from 4 January the seven Prestaties modules one by one. I found no large knowledge gap in Projects or Engineering.
- **The gap is use, not knowledge.** Outside Speaking, nothing in the app asks you to do something at work and report back. You named this yourself on 8 Dec: the modules "vervangen nooit werkelijke praktijkkennis".
- **Three small improvements to the learning come first** (proposals 1, 3 and 5): a step "this week at work", a spoken "explain it in 30 seconds" after an Expert level, and a one-screen card per module to read before an appointment. Together about one week of agent work.
- **Hard cases (your wish of 8 Dec) are designed and wait for eight answers.** I recommend: yes, with the recommended options, two cases first (proposal 2, question 1).
- **Two new modules are worth a yes or no**: "Interviews en observatie op de vloer" and "Het model achter het dashboard" (the Power BI side that the Prestaties modules do not teach). Level lines are in part 3.
- **Speaking**: the four coming modules in the order words, talk, pressure, structure (question 2).
- **Not now**: a module on automotive quality tools, one on AI at work, mini-games, the strategy module.
- **Until Friday 20:00** five agents can work on approved items that need nothing from you (part 4). Six questions for you are in part 5.

## 1. What you need in the coming year, against what the app has

Where a need comes from: (B) the brief for this document and `course-brief.md`, (P) the live plan, (A) my assumption.

| Need | Source | In the app | Verdict |
|---|---|---|---|
| Lead a Lean project from intake to close | B | Eleven route modules, DMAIC, banks | Covered |
| Spar with engineers without calculating | P, 7 Dec | 26 Engineering modules under the calculation cap | Covered |
| Decide what to measure, read variation, run the meeting | P, 14 Nov | `perf.data` live; seven more from 4 Jan | Covered once live |
| Assertiveness and presence | B | `speak.voice` and the drills; four modules still "coming" | Open: the largest stated wish with the least content |
| Lead a team as captain | B | `pm.lead` (16 lessons), `perf.conversation` (wave 7) | Covered in knowledge; no path that brings it together |
| Interview and observe on the shop floor | B | One lesson (`pm.formats` "Een interviewronde houden"), `pm.measure` "Het proces lopen", `pm.outside` "Vragen stellen" | Thin: nothing on who to pick, notes, or turning notes into findings |
| Build Power BI dashboards | B | `perf.dashboards` and `eng.industry40` teach what to show and decide. Power BI appears only inside examples | Gap: no lesson on the model behind a report |
| Write: mail, memo, slide, report | A | `pm.intake` "Het voorstel schrijven", `pm.run` "Eerlijke status"; Minto only for speech (design of `speak.structure`) | Partial |
| Use it on the job; practice that is not black or white | P, 8 Dec | "My real week" for Speaking only; hard cases designed, not built | Gap |
| Keep it | P | Spaced relearning (1 to 120 days), flashcards, practice tests | Covered |
| Know the world | P, 6 Dec | Designed (`2026-12-18-the-world-design.md`), nine decisions open | Waits for you |
| Automotive quality tools (PPAP, control plan, 8D) | A | `eng.quality`, `eng.improve`, `eng.moulding` mention and use them | Covered well enough |

## 2. Proposals, ranked

Sizes: S is about one agent day with review, M two to four, L a module of 16 lessons with a bank (about 8 writer and 8 review runs).

**1. "Deze week op het werk": a transfer step for Projects, Engineering and Prestaties.** After a level you pick one of three concrete actions for this week (for example "vraag in het overleg waar het open punt in de ring ligt"). A few days later the home screen asks with one tap: gedaan, geen kans gehad, werkte niet. Taps only.
- Why you: you asked for practice that the modules cannot give; this is the cheapest form of it. A plan tied to a moment raises the chance that people act (Gollwitzer and Sheeran 2006, meta-analysis; from memory, not opened today).
- Afterwards: every level leaves one thing you did at a client, and the app knows which lessons reached your work.
- Size M. Depends on: three written actions per level (starts with one module), a small state field that syncs (opus review, RLS unchanged, text of an action comes from content and never from stored data). Borders: "My real week" (Speaking only) and the Today card.
- Risks: it becomes a chore; actions that do not fit your week.
- It does not work if: after four weeks fewer than one in three chosen actions is tapped "gedaan", or you skip the choice more than half the time.

**2. Hard cases (queue item 11, design of 18 Dec).** A case of several steps with defensible options, missing information and consequences; two drafts exist (Lekkende pomphuizen, Het omstelproject dat stil valt).
- Why you: your own request of 8 Dec. Afterwards: practice in weighing interests where no answer is clean.
- Size: M for the mechanism (state and sync, opus review), then M per two cases. Depends on your eight answers and a fact check of four values marked [check]. Borders: practice tests (those stay one right answer).
- Risk: scoring in four tiers feels arbitrary.
- It does not work if: after the two pilot cases you disagree with the expert reasoning in more than a third of the steps, or you do not start the second case within two weeks.

**3. "Leg het uit in 30 seconden": spoken explain-back.** After an Expert level the app names a listener (operator, plant manager, client director) and you explain the core aloud. You listen back and tick three points from the lesson's own gist. The recorder and listen-back exist; audio stays on the phone.
- Why you: it joins your two goals, knowledge and presence, in one minute. Explaining to someone else is among the better supported ways to make learning stick (Fiorella and Mayer 2013; from memory, not opened today).
- Afterwards: you have said every Expert topic out loud once, to the kind of listener you meet.
- Size S to M. Depends on nothing new; no key, no upload. Borders: the `explain` drill of `speak.structure` (teaches the form) and the coach's typed explain-back (needs a key).
- Risk: you are in a train and cannot talk. It is always skippable and comes back once.
- It does not work if: you skip more than half of the offers in four weeks.

**4. New module "Interviews en observatie op de vloer" (Projects, field "Een project van begin tot eind").** Level lines in part 3.
- Why you: interviewing on the shop floor is named in the brief as your daily work, and the app has one lesson on it.
- Afterwards: you design an interview round, keep notes that separate what you saw from what you think, and turn them into findings a sponsor cannot wave away.
- Size L. Depends on your yes to the level lines. Borders: `pm.formats` "Een interviewronde houden", `pm.measure` "Het proces lopen", `pm.outside` "Vragen stellen", and `speak.talk` (which trains listening and follow-up questions aloud; this module teaches design and judgement).
- Risk: overlap with those four; the reviewer gets the four lessons as a "do not repeat" list.
- It does not work if: you score above 80 percent on its Gevorderd bank items before reading a lesson.

**5. "Spiekkaart": one screen per module to read before an appointment.** The four or five key ideas (from the existing gists) and five questions to ask the expert in the room. Offline, no questions, no XP.
- Why you: you learn in short sessions and walk into rooms with engineers. Afterwards: two minutes before a visit to a machining shop or a grid operator you have the questions ready.
- Size S for the screen, then S per five modules for the five questions (the gists exist). Borders: the glossary (terms, not questions) and the field films.
- Risk: reading the card replaces doing the lessons. The card opens only after Werkkennis in that module.
- It does not work if: you open fewer than two cards in a month.

**6. New module "Het model achter het dashboard" (Prestaties, field "Data en besluiten").** Level lines in part 3.
- Why you: you build Power BI dashboards (brief); the eight Prestaties modules teach what to measure and decide, not how a model makes a total right or wrong.
- Afterwards: you can read someone else's model, predict what a slicer does, and explain to a client why two reports disagree.
- Size L. Depends on your yes and on charts in questions (live) for model diagrams. Borders: `perf.data` ("Waar komt het cijfer vandaan?", "Wat één cijfer verbergt"), `perf.dashboards`, `eng.itbasics` "Databases en SQL". No formulas are typed; the calculation rule holds.
- Risk: you already know most of it (A); tool details age, so lessons teach the idea and name the Power BI term once.
- It does not work if: you score above 80 percent on ten Gevorderd questions written first, before any lesson. That test costs one agent hour.

**7. Routes: a path through existing lessons for one goal.** For example "Teamcaptain" (coaching and delegating from `pm.lead`, meetings from `pm.formats`, `perf.conversation`, later `speak.talk`), "Eerste week bij een nieuwe klant", "Stuurgroep volgende week". No new content; six to ten lessons in an order, with a ring.
- Why you: 800 lessons are organised by subject, your weeks by situation. Afterwards: the captain role has one place.
- Size M. Borders: the four-week Speaking programme and the Today card. The ruling "no captain scenes outside the conversation module" stays: a route links, it adds no scenes.
- Risk: a third way to choose what to do next. It does not work if: you finish no route in six weeks.

**8. New module "Schrijven dat een besluit oplevert".** Mail, one-page memo, slide storyline, report; practised by tapping (order the sentences, pick the subject line, cut the words).
- Why you: an assumption; consultants are judged on what they send. Size L. Borders: `speak.structure` (the same frames, spoken), `pm.intake` "Het voorstel schrijven", `pm.run` "Eerlijke status".
- Risk: writing is learned by writing, and typed answers are rare by your rule. It does not work if: the tap exercises in a first topic feel like a reading test to you.

**9. The World, pilot only.** Your wish of 6 Dec; the design waits for D1 to D9. I place it after `speak.words`: `world.money` as pilot, the other four modules only after you have used the pilot. It ranks last for your work, not for your wish.

**Would not do, and why.**
- A module on automotive quality tools: three modules already carry it; a hard case on a PPAP that is not ready teaches more.
- A module on AI at work: an assumption, it ages in months, and `eng.industry40` covers models in production.
- Mini-games and more rewards (v12, parked): badges, deck and flashcards came in December; measure those first.
- The strategy module (Task 16): it borders `perf.goals`; decide after wave 2 is live.

**Order I would follow.** Now to Friday: part 4. January: Prestaties waves as planned; `speak.words` written and reviewed in parallel, then `speak.talk`, `speak.pressure`, `speak.structure` (the level proposals come from another agent). Proposals 1, 3 and 5 between the waves. February: hard cases, then the module of question 3. After that: routes, the World pilot.

## 3. Level lines for the two modules

Each line says what the level teaches that the lower one does not.

### Interviews en observatie op de vloer

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| Voorbereiden: wie en wat | Interview, observation and data answer different questions; one goal per talk | Build a guide from your hypotheses and plan a round over roles and shifts | Whom you are not hearing (night shift, temps, the critic) and what the sponsor's own pick does to your findings | A round on a charged subject (jobs, blame after an incident): what you can promise on anonymity and what not |
| Het gesprek aan de machine | An opening that says why you are there; open, closed and leading questions | Ask for the last concrete time instead of an opinion; five minutes, with noise and ear protection | Rehearsed or polite answers, the expert who buries you in jargon, the boss standing next to you | The talk that turns into a complaint or an accusation; what you must pass on (safety, integrity) and how you say so |
| Kijken en vastleggen | What you saw, what was said and what you think are three things | A note format that keeps them apart; watch a cycle several times before you time it | People work differently when watched; what to trust when saying and doing differ | Observe without becoming the manager's inspector; names, photos and privacy [check against the AVG before writing] |
| Van aantekening naar bevinding | A finding is an observation with evidence and a consequence, not an opinion or a solution | Cluster notes into themes; count how many sources carry each one | Look for the case against your own hypothesis; bring the finding the sponsor does not want | Play findings back to the floor first; protect sources in a small team; what to do when findings and data disagree |

### Het model achter het dashboard

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| Tabellen en korrel | What one row stands for; facts and descriptions in separate tables; why one wide Excel sheet breaks | Name the grain of a table (one row per stop, per order line) and which questions it can answer | Two tables with a different grain (plan per week, output per shift) and why joining them misleads; the date table | Choose the grain with the client when the source cannot deliver it; a machine that moves to another line |
| Relaties en filters | A relationship lets a filter travel from a description to the facts | Read a model diagram and predict what a slicer does; a missing link makes every row show the same total | Many-to-many and filters in both directions give double counts; order date against delivery date | Review another person's model without opening a formula; when to say rebuild instead of patch |
| Maten | A column is stored, a measure is worked out at the moment you ask | The same measure gives another number per visual because the filters differ | A ratio is the sum divided by the sum, not the average of rows; comparing with last year needs a full date table | One definition per KPI across all reports (ties to the KPI dictionary of `perf.kpis`); who may change a measure |
| Verversen, toegang en overdracht | Where the data comes from and why the page shows yesterday | Import against a live connection in plain words; what breaks a refresh; an "as of" time on the page | Who sees which plant (row-level security), and why an export to Excel escapes it | Handing over: owner, documentation, a test before release, what happens when the builder leaves |

Facts on star schemas and row-level security get a source at writing (Microsoft Learn, Kimball); none is asserted here.

## 4. Work list, Wednesday 23 to Friday 25 December 20:00 (Amsterdam)

All from the approved plan, none needs an answer. Each row is one agent in its own worktree; a review is a separate agent of the model named. The integrator merges, lowers the ratchet files, bumps `CACHE`, runs the three checks and pushes.

| # | Day | Task | Files | Model | Size | Check that must pass |
|---|---|---|---|---|---|---|
| 1 | Wed | Lesson painting prompts, batch 1: the remaining Prestaties modules and pm.intake, approach, measure, analyse (deck plan, answer 4; about 12 of 59 modules are done) | `docs/superpowers/content/briefs/gemini-image-kit.md` only | sonnet, sonnet review | M | One prompt per lesson id, counted by script against the module; each checked against the lesson's gist |
| 2 | Wed | `speak.voice` deck readiness: the 10 typed slots become tap answers, ids kept | `src/content/courses/speak/voice.nl.js`, `voice.en.js`, `tests/fixtures/micro-retyped-slots.json` | sonnet, sonnet review | S | `node scripts/deck-audit.mjs speak.voice` reports `typed: 0` in both languages; `validate.js`; `npm test` |
| 3 | Wed | Bank lint to zero: 46 findings in the Projects banks | `src/content/courses/banks/pm.*.nl.js`, `.en.js` | sonnet, sonnet review | S | `tests/fixtures/v18-bank-lint-baseline.json` empty, or each finding left has a one-line reason; `validate.js` |
| 4 | Wed, Thu | Semi-realistic film, steps 2 and 3 (22 Dec): render the three weld cell stills again, name the three things that look most fake, repair them. Then stop: step 4 is yours | `films-3d/weldcell/` | sonnet build, opus review (first of a new pattern) | M | Three stills at 1920x1080; every number and label equals the flat film (text compare); the three repairs shown before and after |
| 5 | Wed | Shared phone and app update in WebKit (both "have not run in WebKit", rulings 23 Dec), before the release of 24 Dec | new file under `e2e/` on a worktree of `claude/security-hold`; nothing else there | sonnet run, opus reads the failures | S | Every section passes in Playwright WebKit, or a list of failures with steps; no change to app code |
| 6 | Thu | Lesson question lint, Projects group: pm.stuck, pm.outside, pm.agile, pm.portfolio (122 "offtopic" findings) | those four modules, nl and en | sonnet, sonnet review | M | Per finding: rewritten, or a reason why it is a real misconception; ratchet for these modules lowered; `validate.js`; `npm test` |
| 7 | Thu | Second vertical axis in the chart component (`badAxis`, queued 23 Dec) | `src/core/chart.js`, `src/ui/chart.js`, their tests | sonnet, opus review (shared code) | S | Tests first; `e2e/look.mjs` at 320 px; no existing chart changes by a pixel |
| 8 | Thu | Painting prompts, batch 2: pm.plan, run, land, close, formats (after task 1 is merged, same file) | `gemini-image-kit.md` | sonnet, sonnet review | M | As task 1 |
| 9 | Thu | Live banks: list every `close` answer that the lesson text rejects (queued 23 Dec for wiring; the live banks were never swept). Read only | none; the list goes to the integrator | haiku | S | A list of bank, item id, the answer and the lesson sentence; a spot check of 10 by the integrator |
| 10 | Fri | Lesson question lint, Engineering group: eng.machining, moulding, lines, safety (125 findings) | those four modules, nl and en | sonnet, sonnet review | M | As task 6; film-pinned sentences stay word for word (film tests green) |
| 11 | Fri | Painting prompts, batch 3: the five "Dingen maken" modules not yet done (mechanics, machining, drawings, joining, moulding) | `gemini-image-kit.md` | sonnet, sonnet review | M | As task 1 |
| 12 | Fri | Repairs from task 9, only in banks that task 3 has merged | the banks on the list | sonnet, sonnet review | S | `validate.js`; each repaired item read against its lesson |
| 13 | Fri | Sources for the four [check] values in the two hard case drafts. Read only; useful only if question 1 is a or b | a note beside the design | haiku | S | Each value: source, date, or "not found, remove" |

At most five at once: tasks 1 to 5 on Wednesday, 4 and 6 to 9 on Thursday, 10 to 13 on Friday with one slot left for reviews.

**Not on the list because they wait for you:** the deck for all modules (your look at the pilot on eng.gridbasics); the security release and the app update (phone check, 24 Dec); merging the film round of 18 Dec (your R2 upload); the AI question behind "Snap ik niet" (your key and go); Prestaties waves 1 to 7 (date and devices); writing the four Speaking modules (your yes to their level proposals); hard cases; The World; generating the paintings; step 4 of the semi-realistic film.

## 5. Questions

1. **Hard cases: build them?**
   a. Yes, with the eight recommended options of the design, two cases first (recommended)
   b. Yes, but I answer the eight questions myself first
   c. Not now
2. **Order of the four Speaking modules that are still to come**
   a. Wat je zegt, Gesprek en luisteren, Onder druk, Structuren: assertiveness first, then interviews and captain talks; Structuren last because its drills already exist (recommended)
   b. Wat je zegt, Onder druk, Gesprek en luisteren, Structuren
   c. The order on the map: Wat je zegt, Structuren, Gesprek en luisteren, Onder druk
3. **Which new module is written first, after the Speaking modules have started?**
   a. Interviews en observatie op de vloer (recommended)
   b. Het model achter het dashboard, after a cold test of ten questions shows that you do not know it already
   c. Both, in that order
   d. Neither
4. **Which improvements to the learning do I build in January?** More than one letter is fine.
   a. "Deze week op het werk", piloted in one module (recommended)
   b. "Leg het uit in 30 seconden" after Expert levels (recommended)
   c. The Spiekkaart per module
   d. None
5. **The World**
   a. Pilot `world.money` with the recommended answers to D1 to D9, after "Wat je zegt"; the rest after you have used the pilot (recommended)
   b. I answer D1 to D9 myself first
   c. Park it until the summer
6. **The deck (card stacks) has been live on "Het elektriciteitsnet" since 21 December. For all modules?** (Skip if you already answered.)
   a. Yes, switch it on for every module with micro lessons (recommended if it felt right on your phone)
   b. First change something; I will say what
   c. I have not looked yet

## What I was unsure of

- Whether you already approved the deck pilot; I found no answer in the plan or the rulings.
- How much of the model behind a dashboard you already know; hence the cold test in proposal 6.
- The 414 lesson lint findings are all of the kind "offtopic", and an earlier pass judged many of those in other modules to be real misconceptions. Tasks 6 and 10 may end mostly in reasons, not rewrites.
- Whether task 5 collides with work already running on `claude/security-hold`; the integrator decides.
- The three research references are from memory and were not opened today.
