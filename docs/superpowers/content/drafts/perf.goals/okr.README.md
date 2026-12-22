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
- Option lengths (script, nl and en, all lesson and bank items): no key is the unique longest; the key is the shortest in 6 of 23 single-key lesson items per language.

## Sources per claim

Grades: A experiments, meta-analysis or standard; B consistent peer-reviewed or expert support; C practitioner books and cases. "Fetched" or "search" tells how it was seen on 22 Dec. No book was opened.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| Objective in words, about three key results per objective, three to five objectives (basics, stretch) | Google re:Work, "Set goals with OKRs" | C | confirmed (fetched) |
| Yearly and quarterly OKRs; 0.0 to 1.0 grading; "not synonymous with performance evaluation" (basics, write) | Google re:Work | C | confirmed (fetched) |
| Committed (1.0, resources moved, miss explained) against aspirational (0.7, high variance, no clear path); mixing them and business-as-usual OKRs as traps; key results are outcomes (stretch, basics) | Google's OKR playbook, as published on whatmatters.com | C | confirmed (fetched) |
| Drucker's MBO as parent (basics) | Drucker 1954 | C | confirmed earlier (G2 review) |
| Grove worked MBO into objectives with key results at Intel; High Output Management 1983 (basics) | Grove 1983; account in Butler et al. | C | [check] in the book, including the name Grove uses |
| Doerr learned it at Intel, took it to Google in 1999, book 2018 (basics) | Doerr 2018 (publisher text, G2 review); Butler et al. | C | [check] 1999 in the book |
| Score as share of the distance from baseline to level (write) | our own | - | said so in the lesson |
| "Ask what is different"; baseline as first key result; weekly check-in; cut the set (write) | our own and practitioner advice | C | not from a source |
| Feedback as a condition for goals (write) | Locke and Latham 2002, via G1 | A | as in G1 |
| Stretch conditions and learning goals applied to aspirational key results (stretch) | Sitkin et al. 2011; Seijts and Latham 2005, via G1 | B | the research is not about OKR; the lesson says the step is ours. "Permission to miss" is practitioner advice (G1 review) |
| With several goals people tend to focus on one (stretch) | Ordóñez et al. 2009 | B | confirmed (G1 review) |
| KPIs run the work, OKRs change something; when not to use OKRs; one or two objectives for a plant team (stretch) | our own judgement; Deming via G1 | C | said so in the lesson |
| Goodhart, Campbell, Kerr (pay) | Goodhart 1975, Campbell 1979 (live `pm.perform` text); Kerr 1975, AMJ 18(4), 769-783 | B | Kerr citation confirmed (search), paper not opened |
| Unmet specific goals: more overstating than do-your-best, with and without money, most near the goal (pay) | Schweitzer, Ordóñez and Douma 2004, AMJ 47(3) | A (lab) | confirmed (abstract wording, search) |
| Doerr: tied to pay, people play defence and stop stretching (pay) | What Matters, "Sandbagging OKRs" | C | [check] in the book; seen only as What Matters quoting Doerr |
| Google's OKRs not used for bonuses or promotions (pay) | Doerr's course introduction on What Matters | C | confirmed (fetched) |
| A score may inform a review (pay) | What Matters citing the book | C | [check] in the book |
| Signs of theatre; slim or stop (pay) | our own checklist and practitioner advice | C | said so in the lesson |
| Study of software teams: interviews and survey, difficulties, correlations from self-reports (pay) | Butler, Zimmermann and Bird, arXiv 2311.00236 | C (descriptive) | confirmed (paper fetched) |
| No controlled study of OKR's effect; no study comparing OKR with and without pay | our searches, 22 Dec | - | [check] absence from a short search, not a systematic review |

All cases (grid operator, parts manufacturer, plastics plant and their numbers) are made up.

Wiring checks: the module names "cascade", "behaviour" and "meeting rhythm", and "level 2, 3, 4 of the first topic", must still match.

## Bank items

`*` correct, `(close)` runner-up of a best item; order items in correct order; match sides paired with an arrow. Shuffle at wiring.

| # | Level, lesson | Kind | EN | NL |
|---|---|---|---|---|
| n1 | 1 okrbasics | mc | Which of these works as the objective of a warehouse team? *Drivers never have to wait for us / Pick 120 order lines an hour by June / Buy two new scanners for the night shift / Count the stock in aisle 4 every Friday | Welke van deze past als objective van een magazijnteam? *Chauffeurs hoeven nooit op ons te wachten / Voor juni 120 orderregels per uur picken / Twee nieuwe scanners voor de nacht kopen / Elke vrijdag de voorraad in gang 4 tellen |
| n2 | 1 okrbasics | all | A canteen team wants happier guests. Which are key results? Choose all correct answers. *Queue at noon from 10 to 4 minutes / *Food thrown away from 30 to 15 kg a day / *Guest rating from 6.5 to 7.5 / Ask ten guests what they would change / Redesign the weekly menu card | Een kantineteam wil tevredener gasten. Wat zijn kernresultaten? Kies alle goede antwoorden. *Wachtrij om 12 uur van 10 naar 4 minuten / *Weggegooid eten van 30 naar 15 kg per dag / *Cijfer van gasten van 6,5 naar 7,5 / Tien gasten vragen wat ze zouden veranderen / De weekmenukaart opnieuw ontwerpen |
| n3 | 2 okrwrite | best | A planner proposes "send the schedule on Thursdays" as a key result. What is the best rewrite? *Schedule changes after Friday from 15 to 5 a week / (close) Schedules sent on Thursday from 60% to 100% of weeks / Send the schedule on Wednesdays from next month on / Make the weekly schedule much clearer for everyone | Een planner stelt "het rooster op donderdag sturen" voor als kernresultaat. Wat is de beste herschrijving? *Roosterwijzigingen na vrijdag van 15 naar 5 per week / (close) Rooster op donderdag verstuurd van 60% naar 100% van de weken / Vanaf volgende maand het rooster al op woensdag sturen / Het weekrooster voor iedereen een stuk duidelijker maken |
| n4 | 2 okrwrite | best | Three weeks in, a key result has not moved at all. What is the best use of the check-in? *Ask whether the actions work and change them if not / (close) Wait, since the score is only given at the quarter end / Lower the level so that the line turns green again / Report the owner to the manager for lack of effort | Na drie weken is een kernresultaat niets bewogen. Waarvoor gebruik je de check-in het best? *Vragen of de acties werken en ze anders aanpassen / (close) Wachten, want de score komt pas aan het eind van het kwartaal / Het niveau verlagen zodat de regel weer groen kleurt / De eigenaar bij de manager melden wegens te weinig inzet |
| n5 | 2 okrwrite | order | Put the rewriting of a task into a key result in order. Start from "clean the filter racks" / Ask what is different once that is done / Find the current number of blocked filters / Set the number to reach and the date | Zet in volgorde hoe je van een taak een kernresultaat maakt. Begin met "de filterrekken schoonmaken" / Vraag wat er anders is als dat gedaan is / Zoek het huidige aantal verstopte filters op / Kies het aantal om te halen en de datum |
| n6 | 3 okrstretch | best | A team with low results and no free hours is asked for a moonshot. What is the best advice? *First get the basics steady, then look at a reach / (close) Accept it, but agree that 0.7 will count as success / Accept it, since pressure will free up the hours / Split the moonshot into one goal for each person | Een team met zwakke resultaten en geen vrije uren moet een enorme sprong maken. Wat is het beste advies? *Eerst de basis op orde, dan kijken naar een sprong / (close) Aannemen, maar afspreken dat 0,7 al als succes geldt / Aannemen, want de druk maakt vanzelf uren vrij / De sprong opdelen in een doel voor elke persoon |
| n7 | 3 okrstretch | match | Match each item to where it belongs. Fire doors checked each month, always fine → KPI / Cut the launch of a new product from 9 to 6 months, path unclear → Aspirational key result / Legal report filed before 1 May → Committed key result | Koppel elk punt aan waar het hoort. Maandelijkse controle van branddeuren, altijd in orde → KPI / Een nieuw product in 6 in plaats van 9 maanden, route onbekend → Kernresultaat om naar te reiken / Wettelijk verslag voor 1 mei ingediend → Toegezegd kernresultaat |
| n8 | 4 okrpay | best | A team proposes a level it already reached last month. A bonus hangs on the score. What should you look at first? *How the link with pay shapes what people propose / (close) Whether last month was a fair sample of the work / Whether the team has enough key results this time / How the score will be shown on the dashboard | Een team stelt een niveau voor dat het vorige maand al haalde. Aan de score hangt een bonus. Waar kijk je het eerst naar? *Hoe de koppeling met loon de voorstellen stuurt / (close) Of vorige maand een eerlijk beeld van het werk gaf / Of het team dit keer genoeg kernresultaten heeft / Hoe de score op het dashboard getoond gaat worden |
| n9 | 4 okrpay | all | Which point to OKR theatre? Choose all correct answers. *Nobody can name a changed action / *Levels are filled in after the fact / *Every line is green every week / A level was missed and discussed / One objective was dropped openly | Wat wijst op OKR-toneel? Kies alle goede antwoorden. *Niemand kan een gewijzigde actie noemen / *Niveaus worden achteraf ingevuld / *Elke regel is elke week groen / Een niveau is gemist en besproken / Een objective is openlijk geschrapt |
| n10 | 4 okrpay | best | A site already runs daily boards and yearly breakthroughs. Teams see OKRs as a third list. What is the best advice? *Consider stopping, and say what takes over the useful part / (close) Keep them, and have teams copy the board figures into them / Add a software tool so that the three lists stay linked / Stop the daily boards, since OKRs cover the same ground | Een locatie heeft al dagborden en jaarlijkse doorbraken. Teams zien OKR als derde lijst. Wat is het beste advies? *Overweeg te stoppen en zeg wat het nuttige deel overneemt / (close) Houden, en teams de cijfers van het bord erin laten overnemen / Software invoeren zodat de drie lijsten gekoppeld blijven / De dagborden stoppen, want OKR dekt hetzelfde terrein |
