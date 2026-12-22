# perf.goals G3 drafts (22 Dec): "OGSM: strategie op één pagina / OGSM: strategy on one page" (`ogsm`)

Draft only, not registered in the app. Files: `ogsm.nl.js`, `ogsm.en.js` (same keys and structure). Evidence level C.

| Level | Lesson | Micro lessons | Recall | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.goals.onepage` | 4 | r0-r3 | (from nothing) the four parts, strategy as choice, one filled made-up page, the evidence note |
| Werkkennis | `perf.goals.ogsmrun` | 5 | r0-r4 | run it with a client: O to G, choose and drop strategies, a dashboard number each, action plan, one level lower |
| Gevorderd | `perf.goals.ogsmfit` | 4 | r0-r3 | decide: OGSM, strategy map or A3 (X-matrix named); test the page with goal-setting theory; what stays on the KPI board |
| Expert | `perf.goals.ogsmtest` | 5 | r0-r4 | where a page fails: activities as strategy, no owner, no rhythm and blame, a claim of "proven", questions for a client's page |

All four are new: no carried slots, no alias, no `terms` or slot entries in the migration. No calculation items. All cases (housing plant, parts maker, grid operator, toolroom) are made up, and the worked page is marked as an example.

## Choices against the proposal

- The proposal says "three to five strategies". The lessons say what the authors say (at most five) and give "we would aim for three" as our advice.
- The proposal says "one measure per strategy". The lessons follow the book's split: Measures are an action plan and dashboard numbers, at least one number per Strategy.
- The proposal's title "Het geheim van OGSM" is not used; the source is *Businessplan op 1 A4*.
- `linesight` (G2) names OGSM in one line; `onepage` points back to it once and then builds the page.
- "The KPI module" (leading numbers, strategy map) and "the module on meeting rhythm" are pointers; check the names at wiring.
- Checked with `checkParts`, `checkLesson` and `danglingRefs`: no errors. The full `validate.js` cannot run on drafts.
- Option lengths measured in nl and en for every mc, best and all item (lessons and bank): no key is the unique longest in mc or best items, no `all` item has every key longer than every distractor, and keys are not always the shortest.

## Sources per claim

Grades: A experiments, meta-analysis or standard; B consistent peer-reviewed or expert support; C practitioner books and cases.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| Authors, title, year (onepage) | Van Eck, Leenhouts and Tielen, Businessplan op 1 A4 (Pearson Benelux 2012) | C | confirmed: the first author's own article (Van Eck, "Durven kiezen met een businessplan op 1 A4", Kwaliteit in Bedrijf, April 2013, marcvaneck.nl). Book not opened |
| Objective: words, ambitious but achievable, shared meaning; Goals: the Objective in numbers, SMART with acceptable and result-oriented (onepage) | same article | C | confirmed in the article |
| At most five strategies; "no serious alternative, not a good strategy" (onepage, ogsmrun) | same article | C | confirmed in the article |
| Measures: action steps with who and when, plus a dashboard; one A4 (onepage) | same article | C | confirmed. [check] a Consultancy.nl page (nieuws 62254) says the action plan was added and is not strictly part of OGSM; check the book |
| OGSM traces to management by objectives (onepage) | same article, the authors' view | C | confirmed as their view |
| Origin disputed: Procter & Gamble, post-war Japan (onepage) | research S37 (consultancy pages, Wikipedia) | C | [check] the lesson says "disputed" and names no origin as fact |
| No peer-reviewed study of OGSM (onepage, ogsmtest) | research S37 | - | [check] "we found none" after a light search, not a systematic review |
| A department takes a Strategy as its Objective (ogsmrun) | Consultancy.nl 62254 ("often"); hoshin parallel from G2 | C | [check] in the book; the lesson says "can" |
| Leading dashboard number (ogsmrun) | perf.kpis K2 | B/C | cross-link, not re-taught |
| Strategy map: assumed causes from people and process to money (ogsmfit) | Kaplan and Norton 2004, Strategy Maps | C | [check] book not opened; also in perf.kpis K3 |
| A3: state, causes, countermeasures, follow-up (ogsmfit) | Shook 2008, Managing to Learn | C | [check] book not opened |
| X-matrix contents (ogsmfit) | G2 `hoshin` (Jackson 2006) | C | as in G2 |
| Which page for which client; 50 people against a business unit (ogsmfit) | our advice | - | labelled in the lesson |
| Specific, difficult goals help given commitment, ability, feedback (ogsmfit, ogsmtest) | Locke and Latham 2002, Am. Psychologist 57(9) | A | carried from G1; the lesson says it tested goals, not OGSM pages |
| Learning goal for a new method (ogsmfit) | Seijts and Latham 2005 | A/B | confirmed in the G1 review |
| 2 to 4 goals; aim for three strategies; one name per goal and action; do not copy the KPI board (ogsmrun, ogsmfit, ogsmtest) | our advice | - | labelled, except the why-texts that explain it |
| Red figures that bring blame get reported green (ogsmtest) | our caution; see perf.behaviour | C | [check] the lesson calls it one possible cause |
| Activities posing as strategies; a consultant-written page is not owned (ogsmtest) | our own practitioner advice, following the authors' alternative test and commitment in goal theory | C | not from a source |

## Bank items (10)

`*` correct, `(close)` runner-up of a best item. Basis 2, Werkkennis 3, Gevorderd 3, Expert 2 (the proposal planned 9). All new, none a lesson question or a `variant:`. Shuffle at wiring.

| # | Level, lesson | Kind | EN | NL |
|---|---|---|---|---|
| n1 | 1 onepage | mc | Which line belongs in the action plan of an OGSM? *Noor sets up a stop log for line 2 by 1 March / Unplanned stops on line 2 down from 9 to 4 a week / Be the plant that never keeps a customer waiting / Build stock only against firm orders from customers | Welke regel hoort in het actieplan van een OGSM? *Noor zet voor 1 maart een stoplogboek voor lijn 2 op / Ongeplande stops op lijn 2 van 9 naar 4 per week brengen / De fabriek zijn die een klant nooit laat wachten / Alleen voorraad bouwen voor vaste orders van klanten |
| n2 | 1 onepage | all | A bakery writes its page. Which lines are real choices of route? *Sell through cafés, not via a second shop / *Automate packing before hiring packers / Make sure every customer stays really happy / Work as efficiently as we possibly can / Never make a mistake in any of our orders | Een bakkerij schrijft haar pagina. Welke regels zijn echte routekeuzes? *Via cafés verkopen, niet via een tweede winkel / *Eerst inpakken automatiseren, dan aannemen / Zorgen dat al onze klanten altijd tevreden zijn / Zo efficiënt werken als we maar kunnen / Nooit een fout maken in welke bestelling ook |
| n3 | 2 ogsmrun | best | A team wrote the Strategy “be more customer-focused” and can find no number for it. What is the best next step? *Ask what they will do differently, and sharpen it / (close) Use the yearly customer survey score as its number / Leave this one Strategy off the dashboard for now / Count the meetings the team holds about customers | Een team schreef de Strategy “klantgerichter worden” en vindt er geen cijfer bij. Wat is de beste volgende stap? *Vragen wat ze anders gaan doen en de regel scherpen / (close) De score van het jaarlijkse klantonderzoek als cijfer nemen / Deze ene Strategy voorlopig van het dashboard weglaten / De overleggen tellen die het team over klanten houdt |
| n4 | 2 ogsmrun | mc | Strategy: “confirm delivery dates only after a capacity check”. Which dashboard number fits it best? *Dates confirmed after a capacity check, in % / The customer score from next spring’s survey / Yearly turnover of the whole company and group / Number of planners employed in this quarter | Strategy: “leverdata pas bevestigen na een capaciteitscheck”. Welk dashboardcijfer past er het best bij? *Deel van de data dat na een check is bevestigd / De klantscore uit het onderzoek van volgend voorjaar / De jaaromzet van het hele bedrijf en de hele groep / Het aantal planners in dienst in dit kwartaal |
| n5 | 2 ogsmrun | best | The plant’s Strategy is “promise only from the real plan”. Which is the best Objective for the planning team’s own page? *Every date we give rests on a plan we can keep / (close) Orders on the promised day up from 82% to 92% / Be the best planning team anywhere in the group / Have the new planning tool installed this spring | De Strategy van de fabriek is “alleen beloven uit de echte planning”. Wat is de beste Objective voor de eigen pagina van het planningsteam? *Elke datum die we geven rust op een haalbaar plan / (close) Orders op de beloofde dag van 82% naar 92% brengen / Het beste planningsteam van de hele groep zijn / De nieuwe planningstool dit voorjaar ingevoerd hebben |
| n6 | 3 ogsmfit | best | A sales unit agrees what it wants next year but cannot choose between three markets. Which page helps most now? *An OGSM, which makes the unit choose its routes / (close) A strategy map, to draw the four views of the firm / An A3, to find the root cause of a single fault / A daily board, to count the calls each person makes | Een verkoopunit is het eens over wat ze volgend jaar wil, maar kan niet kiezen tussen drie markten. Welke pagina helpt nu het best? *Een OGSM, die de unit dwingt een route te kiezen / (close) Een strategy map, om de vier perspectieven te tekenen / Een A3, om de grondoorzaak van één fout te vinden / Een dagbord, om ieders telefoontjes te tellen |
| n7 | 3 ogsmfit | all | A Goal reads “energy use down 10%” for a packing team. Which facts would make it weak support for them? *The team controls nothing that uses the energy / *Nobody sees the figure until the year ends / The team agreed to it after a lively debate / The Goal is written as a single line on the page / Another team has a Goal of a different size | Een Goal luidt “energieverbruik 10% omlaag” voor een inpakteam. Welke feiten maken er een zwakke steun van? *Het team heeft geen grip op wat energie verbruikt / *Niemand ziet het cijfer tot het jaar om is / Het team stemde ermee in na een stevig debat / Het Goal staat op één regel van de pagina / Een ander team heeft een Goal van een heel andere grootte |
| n8 | 3 ogsmfit | best | A plant has copied all fourteen figures of its daily board onto its OGSM. What is the best advice? *Keep on the page what the Strategies should move / (close) Keep all fourteen and mark the important ones in bold / Print the page on a larger sheet so that all of them fit / Write one Strategy for each of the fourteen figures | Een fabriek heeft alle veertien cijfers van haar dagbord op de OGSM gezet. Wat is het beste advies? *Houd op de pagina wat de Strategies moeten bewegen / (close) Houd alle veertien en zet de belangrijke vetgedrukt / Druk de pagina op een groter vel af zodat alles past / Schrijf bij elk van de veertien cijfers een Strategy |
| n9 | 4 ogsmtest | best | In every review the owners say “on track” and show no figures. What is the best first step? *Ask each owner to show the figure against its level / (close) Remind all owners of the dates written in the action plan / Add more Strategies so that there is more to talk about / Pause the reviews until the figures look different | In elk overleg zeggen de eigenaren “op koers” en tonen ze geen cijfers. Wat is de beste eerste stap? *Elke eigenaar het cijfer naast het niveau laten tonen / (close) Alle eigenaren wijzen op de datums in het actieplan / Meer Strategies toevoegen, zodat er meer te bespreken is / De overleggen stoppen tot de cijfers er anders uitzien |
| n10 | 4 ogsmtest | mc | A brochure says that firms using OGSM are more successful. What do you need to know before repeating it? *Which study, comparing whom and measuring what / Which well-known companies use the method these days / How many pages their business plans used to have / Whether the template can be downloaded for free | Een folder zegt dat bedrijven met OGSM succesvoller zijn. Wat moet je weten voor je het navertelt? *Welk onderzoek, wie vergeleken en wat gemeten / Welke bekende bedrijven de methode tegenwoordig gebruiken / Hoeveel bladzijden hun ondernemingsplan vroeger telde / Of het sjabloon gratis gedownload kan worden |
