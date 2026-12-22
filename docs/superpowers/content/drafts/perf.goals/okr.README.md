# perf.goals G4 drafts (22 Dec): "OKR's / OKR: objectives and key results" (`okr`)

Draft only, not registered in the app. Files: `okr.nl.js`, `okr.en.js` (same keys and structure). Evidence level C for the method.

| Level | Lesson | Micro lessons | Teaches that the level below does not |
|---|---|---|---|
| Basis | `perf.goals.okrbasics` | 4 | (from nothing) objective and key result, outcome against task, the quarter, origin and evidence note |
| Werkkennis | `perf.goals.okrwrite` | 4 | write one team's set: rewrite a task list, baseline to level, weekly check-in, score |
| Gevorderd | `perf.goals.okrstretch` | 4 | committed or aspirational (goal research applied), OKRs next to KPIs, when not to, how many |
| Expert | `perf.goals.okrpay` | 5 | sandbagging, Doerr on pay, ritual, slimming or stopping, what the evidence shows |

Each lesson has one recall slot per part (17 in all, new ids, nothing carried) and three practice checks.

## Deviations from the proposal

- okrbasics says "often per quarter": Google's guide describes yearly and quarterly OKRs.
- okrpay part 4 is "slim down or stop" and part 5 the evidence, as the proposal's five parts.
- Pay: Doerr does not say OKRs stay out of reviews altogether, so the lesson draws the line at a pay formula.
- The Microsoft-authored paper does not name the company studied and does report correlations; the lesson says "a large software company" and that self-reported correlations show no cause.
- Calculations: no calculation item. okrwrite's worked example has one scoring sum (20 of 30 minutes).
- `checkParts`, `checkLesson` and `danglingRefs` run on the drafts: no errors. The full `validate.js` cannot run on drafts.
- Option lengths, from a script over all 23 single-key lesson items and 8 single-key bank items. Rank 1 = longest option, 4 = shortest; rank = 1 + the number of strictly longer options. A key at rank 1 always ties with a distractor, so it is never the unique longest. "Pick rank N" is the expected score of always picking the Nth longest, ties broken at random (chance 25%).

| Set | Keys at rank 1 / 2 / 3 / 4 | Pick rank 1 / 2 / 3 / 4 |
|---|---|---|
| en lessons | 6 / 5 / 7 / 5 | 13 / 35 / 30 / 22% |
| nl lessons | 6 / 5 / 8 / 4 | 13 / 35 / 33 / 20% |
| en bank | 2 / 2 / 2 / 2 | 12 / 38 / 25 / 25% |
| nl bank | 2 / 2 / 2 / 2 | 12 / 38 / 25 / 25% |

## Sources per claim

Grades: A experiments, meta-analysis or standard; B consistent peer-reviewed or expert support; C practitioner books and cases. "Fetched" or "search" tells how it was seen on 22 Dec. No book was opened.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| Objective in words, about three key results per objective, three to five objectives (basics, stretch) | Google re:Work, "Set goals with OKRs" | C | confirmed (fetched) |
| Yearly and quarterly OKRs; 0.0 to 1.0 grading; "not synonymous with performance evaluation" (basics, write) | Google re:Work | C | confirmed (fetched) |
| Committed (1.0, resources moved, miss explained) against aspirational (0.7, high variance, no clear path); mixing them and business-as-usual OKRs as traps; key results are outcomes (stretch, basics) | Google's OKR playbook, as published on whatmatters.com | C | confirmed (fetched) |
| Drucker's MBO as parent (basics) | Drucker 1954 | C | confirmed earlier (G2 review) |
| Grove worked MBO into objectives with key results at Intel; High Output Management 1983 (basics) | Grove 1983; account in Butler et al. | C | confirmed from secondary sources (review): the book calls the system MBO and the milestones "key results"; the name OKR came later. Book not opened |
| Doerr learned it at Intel, took it to Google in 1999, book 2018 (basics) | Doerr 2018 (publisher text, G2 review); Butler et al. | C | confirmed (publisher text: fall 1999). Doerr's course introduction says 1998; the lesson follows the book |
| Score as share of the distance from baseline to level (write) | our own | - | said so in the lesson |
| "Ask what is different"; baseline as first key result; weekly check-in; cut the set (write) | our own and practitioner advice | C | not from a source |
| Feedback as a condition for goals (write) | Locke and Latham 2002, via G1 | A | as in G1 |
| Stretch conditions and learning goals applied to aspirational key results (stretch) | Sitkin et al. 2011; Seijts and Latham 2005, via G1 | B | the research is not about OKR; the lesson says the step is ours. "Permission to miss" is practitioner advice (G1 review) |
| With several goals people tend to focus on one (stretch) | Ordóñez et al. 2009 | B | confirmed (G1 review) |
| KPIs run the work, OKRs change something; when not to use OKRs; one or two objectives for a plant team (stretch) | our own judgement; Deming via G1 | C | said so in the lesson |
| Goodhart, Campbell, Kerr (pay) | Goodhart 1975, Campbell 1979 (live `pm.perform` text); Kerr 1975, AMJ 18(4), 769-783 | B | Kerr citation confirmed (search), paper not opened |
| Unmet specific goals: more overstating than do-your-best, with and without money, most near the goal (pay) | Schweitzer, Ordóñez and Douma 2004, AMJ 47(3) | A (lab) | confirmed (abstract wording, search) |
| Doerr: tied to pay, people play defence and stop stretching (pay) | What Matters, "Sandbagging OKRs" | C | confirmed as Doerr's position from a secondary source: a What Matters paraphrase, not a quote; book not opened |
| Google's OKRs not used for bonuses or promotions (pay) | Doerr's course introduction on What Matters | C | confirmed (fetched) |
| A score may inform a review (pay) | What Matters citing the book | C | confirmed as a paraphrase (review). Lead, not in the lesson: Grove calls MBO output "just one input" to a review (reader highlights only) |
| Signs of theatre; slim or stop (pay) | our own checklist and practitioner advice | C | said so in the lesson |
| Study of software teams: interviews and survey, difficulties, correlations from self-reports (pay) | Butler, Zimmermann and Bird, arXiv 2311.00236 | C (descriptive) | confirmed (paper fetched) |
| No controlled study of OKR's effect; no study comparing OKR with and without pay | our searches, 22 Dec | - | [check] absence from a short search, not a systematic review |

All cases (grid operator, parts manufacturer, plastics plant and their numbers) are made up.

Not in the lessons: a vendor "Sears study" figure (11.5 percent gain, cited by Perdoo) that clients may quote; it could not be traced and is not a controlled OKR study.

Wiring checks: the module names "cascade", "behaviour" and "meeting rhythm", and "level 2, 3, 4 of the first topic", must still match.

## Bank items

`*` correct, `(close)` runner-up of a best item; order items in correct order; match sides paired with an arrow. Shuffle at wiring.

| # | Level, lesson | Kind | EN | NL |
|---|---|---|---|---|
| n1 | 1 okrbasics | mc | Which of these works as the objective of a warehouse team? *Drivers never have to wait for us again / Pick 120 order lines an hour by June / Buy two new scanners for the night shift / Count all the stock in aisle 4 every Friday | Welke van deze past als objective van een magazijnteam? *Chauffeurs hoeven nooit op ons te wachten / Voor juni 120 orderregels per uur gaan picken / Twee nieuwe scanners voor de nacht kopen / Elke vrijdag de hele voorraad in gang 4 tellen |
| n2 | 1 okrbasics | all | A canteen team wants happier guests. Which are key results? Choose all correct answers. *Queue at noon from 10 to 4 minutes / *Food thrown away from 30 to 15 kg a day / *Guest rating from 6.5 to 7.5 / Ask ten guests what they would change / Redesign the weekly menu card | Een kantineteam wil tevredener gasten. Wat zijn kernresultaten? Kies alle goede antwoorden. *Wachtrij om 12 uur van 10 naar 4 minuten / *Weggegooid eten van 30 naar 15 kg per dag / *Cijfer van gasten van 6,5 naar 7,5 / Tien gasten vragen wat ze zouden veranderen / De weekmenukaart opnieuw ontwerpen |
| n3 | 2 okrwrite | best | A planner proposes "send the schedule on Thursdays" as a key result. What is the best rewrite? *Schedule changes after Friday from 15 to 5 each week / (close) Schedules sent on Thursdays from 60 to 100% of weeks / Send the schedule on Wednesdays from next month on / Make the weekly schedule much clearer for everyone | Een planner stelt "het rooster op donderdag sturen" voor als kernresultaat. Wat is de beste herschrijving? *Wijzigingen in het rooster na vrijdag van 15 naar 5 per week / (close) Rooster op donderdag verstuurd van 60% naar 100% van de weken / Vanaf volgende maand het rooster al op woensdag sturen / Het weekrooster voor iedereen een stuk duidelijker maken |
| n4 | 2 okrwrite | best | Three weeks in, a key result has not moved at all. What is the best use of the check-in? *Ask whether the actions work and change them if not / (close) Wait, since the score is only given at the quarter end / Lower the level so that the line turns green again / Add a fourth key result to cover the stalled one | Na drie weken is een kernresultaat niets bewogen. Waarvoor gebruik je de check-in het best? *Vragen of de acties werken en ze anders op tijd aanpassen / (close) Wachten, want de score komt pas aan het eind van het kwartaal / Het niveau verlagen zodat de regel weer groen kleurt / Een vierde kernresultaat toevoegen dat het stilstaande opvangt |
| n5 | 2 okrwrite | order | Put the rewriting of a task into a key result in order. Start from "clean the filter racks" / Ask what is different once that is done / Find the current number of blocked filters / Set the number to reach and the date | Zet in volgorde hoe je van een taak een kernresultaat maakt. Begin met "de filterrekken schoonmaken" / Vraag wat er anders is als dat gedaan is / Zoek het huidige aantal verstopte filters op / Kies het aantal om te halen en de datum |
| n6 | 3 okrstretch | best | A team with low results and no free hours is asked for a moonshot. What is the best advice? *First get the basics steady, then look at a reach / (close) Accept it, but agree that 0.7 will count as success / Accept it, since pressure will free up the hours / Split the moonshot into one goal for each person | Een team met zwakke resultaten en geen vrije uren moet een enorme sprong maken. Wat is het beste advies? *Eerst de basis op orde, dan kijken naar een reikdoel / (close) Aannemen, maar afspreken dat 0,7 al als succes geldt / Aannemen, want de druk maakt vanzelf wel uren vrij / De sprong opdelen in een doel voor elke persoon |
| n7 | 3 okrstretch | best | At quarter end a committed key result scored 0.8 and an aspirational one 0.6. What is the right reading? *The committed miss needs explaining; 0.6 on a reach is close to what is usual / (close) Both are close to 0.7, so both of them count as a decent result for the team / Both are misses, so the team has to write a full postmortem for each one of them / The aspirational one failed, because its score is lower than the committed one | Aan het eind van het kwartaal scoort een toegezegd kernresultaat 0,8 en een reikdoel 0,6. Hoe lees je dat? *De toegezegde misser vraagt uitleg; 0,6 op een reikdoel is bijna gebruikelijk / (close) Beide zitten dicht bij 0,7, dus tellen ze allebei als een net resultaat / Beide zijn missers, dus schrijft het hele team voor elk een volledige analyse / Het reikdoel is mislukt, want de score ligt lager dan die van de toezegging |
| n8 | 4 okrpay | best | A team proposes a level it already reached last month. A bonus hangs on the score. What should you look at first? *How the link with pay shapes what people propose / (close) Whether last month was a fair sample of the team’s work / Whether the team has enough key results this time / How the score is going to be shown on the dashboard | Een team stelt een niveau voor dat het vorige maand al haalde. Aan de score hangt een bonus. Waar kijk je het eerst naar? *Hoe de koppeling met loon de voorstellen al stuurt / (close) Of vorige maand wel een eerlijk beeld van het werk gaf / Of het team dit keer wel genoeg kernresultaten heeft / Hoe de score straks op het dashboard getoond gaat worden |
| n9 | 4 okrpay | best | A site wants to keep OKRs but cut the load. Which layer do you drop first? *The personal OKRs of individual team members / (close) The plant OKR, since the KPIs already cover that / The team OKRs, since the plant sets direction / The check-in, since the scoring comes at the end | Een locatie wil OKR houden maar de last verlagen. Welke laag schrap je als eerste? *De persoonlijke OKR’s van ieder teamlid apart / (close) De fabrieks-OKR, want die wordt al door de KPI’s gedekt / De team-OKR’s, want de fabriek geeft al de richting / De check-in, want het scoren komt pas aan het eind |
| n10 | 4 okrpay | best | A site already runs daily boards and yearly breakthroughs. Teams see OKRs as a third list. What is the best advice? *Consider stopping, and say what takes over the useful part / (close) Keep them, and let teams copy the board figures into them / Add a software tool so that the three lists stay linked up / Stop the daily boards, since OKRs cover the same ground | Een locatie heeft al dagborden en jaarlijkse doorbraken. Teams zien OKR als derde lijst. Wat is het beste advies? *Overweeg te stoppen en zeg wat het nuttige deel overneemt / (close) Houden, en teams de cijfers van het bord erin laten overnemen / Software invoeren die de drie lijsten gekoppeld houdt / De dagborden stoppen, want OKR dekt hetzelfde terrein |
