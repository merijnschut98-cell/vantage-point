# Review: eng-terms-1 (glossary terms and question hints, seven Engineering modules)

Modules: eng.flow, eng.quality, eng.improve, eng.spc, eng.reliability, eng.maintenance, eng.safety. Tip reviewed: 60b90652b, against ab6b22c73.

## Verdict

Merge after the replacements below. The structure is safe and no safety warning is weaker. The fault is in the hints: 39 of 120 still state or paraphrase the answer.

## Checks

| Check | Tip | Tip + replacements |
|---|---|---|
| `node src/content/courses/validate.js` | passed | passed |
| `scripts/lintquestions.js` total | 460 | 460 |
| Course, content, lesson, micro, hint, film, picture, bank, testgen and SHELL tests (326) | not run | 325 pass, 1 skipped, 0 fail |
| `containsAnswer` on the 288 own hints in the seven modules | | 0 |
| Every Old exactly once in its file | | yes (86 pairs) |

## 1. Structure and stored progress: no fault

Script compare of all 14 files with ab6b22c73: the only differences are 240 hint strings (120 questions, nl and en), 17 term definitions and 15 lesson strings. No id, order, kind, option, key, answer or question text changed.

## 2. Definitions

- quality en, Mean: "The verb “means” is a different word." is noise in a definition that is also shown in the glossary, and it prints the term. It also does not repair anything: two places still open Mean on the verb ("by no means always crosses", "the words mean the same"). Replaced: sentence removed, both places reworded.
- The other 16 are true where they open and keep nl and en in step. The "Ook breder" and "Elsewhere" tails are clumsy but hold.
- maintenance nl, Correctief onderhoud: the EN 13306 claim is right (corrective maintenance is carried out after fault recognition; checked in secondary sources only, the standard itself is paid). Nothing is missing in en: the en term at that position is "Reactive maintenance", which is not the broad word, and the workmix lesson already gives the standard's meaning.
- Not from this branch, worth a later look: the Dutch course shows "Reactive maintenance" as the English for "Correctief onderhoud", while the workmix lesson says reactive is not the same as corrective.

## 3. Reworded sentences

Same meaning, no warning weakened, validator (bank quotes) passes. Two read badly: "A scratched part tells you much" and "until Desi sees the holes himself". Replaced.

## 4. Hints

None is untrue. 39 give the answer away (flow 6, quality 8, improve 5, spc 4, reliability 6, maintenance 3, safety 7). Worst: quality spc pre, "whether the customer, the drawing or the process itself can tell", where the answer is the process's own data. Two more read badly in Dutch (safety arcflash r2 "Wat vraagt de naam van wie erin komt", safety culture pre). The reason for each is listed here; the new text is under Replacements.

- flow precedence.recall.0: the hint states the key (work waiting = own plus all following tasks).
- flow staffing.recall.5: “every day looks like the one before” is “the same mix and volume each day”.
- flow capacity.recall.0: “what comes off it in good order” is the key.
- flow toc.recall.0: “get out of the machine you have and everything around it” is exploit and subordinate.
- flow oee.recall.3: the hint strikes two of the three wrong options.
- flow downtime.recall.5: “whether things go well, and if not, why” is the key.
- quality gdt.recall.2: only the key says “between”.
- quality variation.recall.1: “at ±2σ nearly all” leaves only the figure above 95%.
- quality sigma.recall.0: “a distance in widths of the spread” is the key in other words.
- quality spc.pre.0: the hint names the answer: the process itself.
- quality spcpractice.recall.3: “furthest from both limits” is the middle.
- quality nonconform.recall.1: “who could still be affected” points at the customer.
- quality fmea.recall.1: “high is bad, so what does the lowest number say” gives the answer.
- quality eightd.recall.2: “the step meant to stop it” is “should have found it”.
- improve whys.recall.1: the hint paraphrases the key (problem returns when removed).
- improve fishbone.recall.0: repeats “where and when” from the key.
- improve gemba.recall.1: “meeting room versus the floor” gives the answer.
- improve breakdown.recall.2: “means something else” and “pile too big” are clarify and break down.
- improve pdca.recall.0: “how often, and what does a miss cost” is “more turns, each cheap to undo”.
- spc capread.recall.1: “who or what could have taken away the parts” is “sorted out”.
- spc nonnormal.recall.2: “two different centres in one box” is “two streams mixed”.
- spc programme.recall.0: “a chart that only hangs on the wall” strikes decoration and leaves “steer”.
- spc programme.recall.2: “what should there be to see after that signal” is the key.
- reliability lifedata.recall.2: “a line that keeps getting steeper” is “failures come faster”.
- reliability redundancy.recall.3: “one of them drops out” is the key.
- reliability riskbased.recall.0: “how often and how bad” is probability and consequence.
- reliability availability.recall.0: “how often you stand still and how long” is the key.
- reliability lcc.recall.3: the hint is the key turned around (same period, all costs).
- reliability lcc.recall.6: “lasts long / does not” is “different lives”.
- maintenance strategies.recall.3: “predictive comes from predict” gives “forecasts”.
- maintenance cilt.recall.2: the hint walks straight to “the nut has turned”.
- maintenance cmms.recall.4: “component, machine and line” repeats the key.
- safety bowtie.recall.4: “acts by itself and can be checked” is the whole key.
- safety change.recall.1: “what do people skip, and what happens later” is “skip the review, then stay”.
- safety nen3140.recall.3: “who may judge” uses the key’s own word.
- safety arcflash.recall.2: “Wat vraagt de naam van wie erin komt” reads as “the name of whoever enters” in Dutch.
- safety arcflash.recall.5: “keeps you away” and “who is watching” are shielding, distance, supervision.
- safety investigate.recall.1: the hint is the key as a question.
- safety indicators.recall.1: “not every injury keeps someone at home” is “without lost time”.
- safety culture.pre.0: Dutch “Een tweede kijk ... bekijken” is unnatural, en “next to that” too.
- safety culture.recall.0: “work on the floor ... done” states the key.

Borderline, left as they are: flow downtime r1, spc capread r2 and ppk r0, safety loto r0 and lmra pre, maintenance stores pre and cost pre.

## 5. Not checked

- Term openings the builder left alone, and definitions it did not change.
- Hints that existed before this branch.
- Standards other than EN 13306.
- The app in a browser, and the whole test suite.

## Replacements

`src/content/courses/eng/flow.en.js`

- Old: `The weight has to show how much work is waiting on a task. Which work cannot start while it is not finished?`
- New: `The word positional matters: look at where the task sits in the precedence diagram, not only at how long it takes itself.`
- Old: `The problem is the peak itself. What changes for the line when every day looks like the one before?`
- New: `Look at where the swings come from. Does the measure deal only with the effect, or with the cause?`
- Old: `Think of breakdowns, changeovers and scrap. Does the customer count what the machine can do on paper, or what comes off it in good order?`
- New: `Suppose you promise an order for Friday based on this figure. What can go wrong at the machine before then?`
- Old: `Buying a machine costs money and time. What can you first get out of the machine you already have, and out of everything around it?`
- New: `An extra machine costs a lot of money and time. Which steps cost almost nothing and so come first?`
- Old: `The machine is running, so stops for breakdowns or changeovers do not count here. Why does a running machine still not reach its full count?`
- New: `OEE has three factors. What are the other two besides performance, and which losses already belong there?`
- Old: `The next shift wants to see in ten seconds whether things go well, and if not, why.`
- New: `At shift change you have ten seconds at the board. What has to be on it so something can still be done today?`

`src/content/courses/eng/flow.nl.js`

- Old: `Het gewicht moet laten zien hoeveel werk er op een taak wacht. Welk werk kan niet beginnen zolang zij niet klaar is?`
- New: `Het woord positie telt mee: kijk waar de taak in het voorrangsschema staat, en niet alleen hoe lang ze zelf duurt.`
- Old: `Het probleem is de piek zelf. Wat verandert er voor de lijn als elke dag op de vorige lijkt?`
- New: `Kijk waar de wisselingen vandaan komen. Pakt de maatregel alleen het gevolg aan, of de oorzaak?`
- Old: `Denk aan storingen, omstellen en afkeur. Telt de klant wat de machine op papier kan, of wat er goed van afkomt?`
- New: `Stel dat je op grond van dit getal een order voor vrijdag belooft. Wat kan er tot dan allemaal misgaan aan de machine?`
- Old: `Een machine kopen kost geld en tijd. Wat kun je eerst halen uit de machine die je al hebt, en uit de rest eromheen?`
- New: `Een extra machine kost veel geld en tijd. Welke stappen kosten bijna niets en horen dus eerst?`
- Old: `De machine draait, dus stilstand door storing of omstellen telt hier niet. Waardoor haalt een draaiende machine haar volle aantal niet?`
- New: `OEE heeft drie factoren. Wat zijn de andere twee naast performance, en welke verliezen horen dáár al bij?`
- Old: `De volgende ploeg wil in tien seconden zien of het goed gaat, en zo niet waardoor.`
- New: `Stel je de ploegwissel voor: je loopt langs het bord en hebt tien seconden. Wat moet er staan om vandaag nog iets te kunnen doen?`

`src/content/courses/eng/improve.en.js`

- Old: `If you remove something and the problem returns a week later, what had you caught? So what do you want instead?`
- New: `Suppose three people each name a different cause. What test would tell you who has got hold of the deepest one?`
- Old: `Time is short and not everything can be tested. What do you already know about where and when it goes wrong?`
- New: `Time is short and not everything can be tested. How do you shorten the list before testing anything, without guessing?`
- Old: `These are Japanese words about the meeting room versus the floor. What do you do when a report does not tell you enough?`
- New: `Genchi is close to gemba and genbutsu to gembutsu. What do those two words stand for in the three actuals?`
- Old: `Suppose everyone means something else by “scrap” and the pile is too big. What has to happen first?`
- New: `Suppose you have to start on the root cause of “too much scrap” tomorrow. What are you still missing before you can begin?`
- Old: `After each trial you know something and can adjust. How often can you do that in two weeks, and what does a miss cost?`
- New: `Compare what you have learned after two weeks in both cases, above all if your first idea is wrong.`
- Old: `A scratched part tells you much:`
- New: `A scratched part tells you a great deal:`
- Old: `until Desi sees the holes himself.`
- New: `until Desi sees for himself what is missing.`

`src/content/courses/eng/improve.nl.js`

- Old: `Haal je iets weg en komt het probleem de week erna terug, wat had je dan te pakken? En wat wil je dus wél hebben?`
- New: `Stel dat drie mensen elk een andere oorzaak noemen. Met welke toets kom je erachter wie de diepste te pakken heeft?`
- Old: `Er is weinig tijd en niet alles kan getest. Wat weet je al over waar en wanneer het misgaat?`
- New: `Er is weinig tijd en niet alles kan getest. Hoe maak je de lijst korter voordat je iets test, zonder te gokken?`
- Old: `Het zijn Japanse woorden over een vergaderzaal tegenover de vloer. Wat doe je als een rapport je niet genoeg vertelt?`
- New: `Genchi lijkt op gemba en genbutsu op gembutsu. Waar staan die twee woorden voor bij de drie echten?`
- Old: `Stel dat iedereen “uitval” anders bedoelt en de hoop te groot is. Wat moet er dan eerst gebeuren?`
- New: `Stel dat je morgen aan de grondoorzaak van “te veel uitval” moet beginnen. Wat mis je nog om te kunnen starten?`
- Old: `Na elke proef weet je iets en kun je bijsturen. Hoe vaak kan dat in twee weken, en wat kost een misser?`
- New: `Vergelijk wat je in beide gevallen na twee weken hebt geleerd, vooral als je eerste idee niet klopt.`

`src/content/courses/eng/maintenance.en.js`

- Old: `Both measure something on the machine. Predictive comes from predict: what does that say about when you plan?`
- New: `Both measure something on the machine. What can you do with a series of readings besides check whether the limit has been reached?`
- Old: `The line runs across two parts that are fixed together. What happens to the line if one of them moves?`
- New: `Think of an operator’s daily round: what would they want to check on a bolt without any tools?`
- Old: `A failure on a component should also count for its machine and line. Which layout makes that possible?`
- New: `Later you ask about one small thing and about the whole plant. What must the system know about how they connect?`

`src/content/courses/eng/maintenance.nl.js`

- Old: `Bij allebei meet je iets aan de machine. Het woord predictief komt van voorspellen: wat zegt dat over wanneer je plant?`
- New: `Bij allebei meet je iets aan de machine. Wat kun je met een reeks metingen nog meer dan kijken of de grens al bereikt is?`
- Old: `De streep loopt over twee onderdelen die aan elkaar vastzitten. Wat gebeurt er met de streep als één ervan beweegt?`
- New: `Denk aan de dagelijkse ronde van een operator: wat wil die zonder gereedschap aan een bout kunnen controleren?`
- Old: `Een storing op een onderdeel moet ook meetellen bij de machine en de lijn. Welke indeling maakt dat mogelijk?`
- New: `Later vraag je iets over één klein ding en over de hele fabriek. Wat moet het systeem dan over hun verband weten?`

`src/content/courses/eng/quality.en.js`

- Old: `Flatness says nothing about the height or tilt of the surface. Picture what all the bumps and hollows have to fit between.`
- New: `Picture the surface strongly magnified, with bumps and hollows. What do you want to limit there, without looking at any other surface?`
- Old: `At ±1σ it is about two thirds, at ±2σ nearly all. How much is still left outside at ±3σ?`
- New: `Draw the bell curve and mark 1, 2 and 3 sigma. How much of the tails do you still see beyond the outermost mark?`
- Old: `It is a distance, expressed in widths of the spread. Between which two points would you measure it?`
- New: `Higher is better, and it is not a count of defects. What in the histogram shows that a line has room to spare?`
- Old: `Ask yourself whether the customer, the drawing or the process itself can tell what is normal for this process.`
- New: `A control limit has to say when something has changed. What do you compare a new point with then?`
- Old: `Green means carry on. Where in the tolerance are you furthest from both limits?`
- New: `Think of the zones as a traffic light: how much margin do you want before you simply drive on?`
- Old: `As long as nobody knows the cause, you cannot remove it. Who could still be affected in the meantime?`
- New: `Containing is not solving. What can happen to the parts while the team is still searching?`
- Old: `The detection scale runs the opposite way to what you expect: high is bad. So what does the lowest number say?`
- New: `Think about what this score adds to the risk of the line. When would you want that share to be small?`
- Old: `The defect arises in one place and escapes in another. Which step was meant to stop it?`
- New: `Two questions: where did the defect arise, and why did it still reach the customer? The escape point belongs to one of them.`
- Old: `where the process is centred. The verb “means” is a different word.`
- New: `where the process is centred.`
- Old: `together the team by no means always crosses`
- New: `together the team does not always cross`
- Old: `It only works if the words mean the same:`
- New: `It only works if everyone uses the same words:`

`src/content/courses/eng/quality.nl.js`

- Old: `Vlak zegt niets over de hoogte of de schuinte van het oppervlak. Stel je voor waar alle hobbels en kuilen tussen moeten passen.`
- New: `Stel je het oppervlak sterk vergroot voor, met bulten en kuilen. Wat wil je daaraan begrenzen, zonder naar een ander vlak te kijken?`
- Old: `Bij ±1σ is het ruim twee derde, bij ±2σ bijna alles. Hoeveel blijft er bij ±3σ nog buiten?`
- New: `Teken de klokvorm en zet streepjes op 1, 2 en 3 sigma. Hoeveel van de staarten zie je nog voorbij de buitenste streep?`
- Old: `Het is een afstand, uitgedrukt in de breedte van de spreiding. Tussen welke twee punten zou je die meten?`
- New: `Hoger is beter, en het is geen telling van fouten. Waaraan in het histogram zie je dat een lijn ruimte over heeft?`
- Old: `Vraag je af of de klant, de tekening of het proces zelf kan zeggen wat voor dit proces normaal is.`
- New: `Een regelgrens moet zeggen wanneer er iets veranderd is. Waarmee vergelijk je een nieuw punt dan?`
- Old: `Groen betekent doorgaan. Waar in de tolerantie ben je het verst van beide grenzen?`
- New: `Zie de zones als een verkeerslicht: hoeveel marge wil je hebben voordat je gewoon doorrijdt?`
- Old: `Zolang niemand de oorzaak kent, kun je die niet wegnemen. Wie kan er intussen nog last van krijgen?`
- New: `Inperken is niet oplossen. Wat kan er met de delen gebeuren terwijl het team nog zoekt?`
- Old: `De schaal voor detectie loopt omgekeerd aan wat je verwacht: hoog is slecht. Wat zegt dan het laagste cijfer?`
- New: `Denk aan wat deze score bijdraagt aan het risico van de regel. Wanneer wil je dat die bijdrage klein is?`
- Old: `De fout ontstaat ergens en ontsnapt ergens. Welke stap was juist bedoeld om hem tegen te houden?`
- New: `Er zijn twee vragen: waar ontstond de fout, en waarom kwam hij toch bij de klant? Het weglekpunt hoort bij een van die twee.`

`src/content/courses/eng/reliability.en.js`

- Old: `One axis adds up the failures, the other the time. What is happening when the line keeps getting steeper?`
- New: `One axis adds up the failures, the other the time. What slope do you expect if the time between two failures always stays the same?`
- Old: `The N stands for all the components there are. Picture what happens when one of them drops out.`
- New: `Read the name as a sum: N is everything there is. What situation does that describe, and what must the grid then manage?`
- Old: `A risk has two sides: how often and how bad. In which unit does each of the two need to be?`
- New: `The result is in euros per year. Look for the two units that together give exactly that.`
- Old: `Operational means as the plant experiences it. What sets how often you stand still, and what how long?`
- New: `Draw a week as a timeline with blocks of running and blocks of standstill. What changes the look of that line?`
- Old: `Suppose one pump is counted over 10 years and for the other you only know the price. What goes wrong?`
- New: `Think of two quotes that each count different things. When would you trust the two totals?`
- Old: `A dear option that lasts long and a cheap one that does not: why can you not set their totals side by side?`
- New: `An amount per year makes comparable what was not comparable as a total. What can differ between two options, apart from the price?`

`src/content/courses/eng/reliability.nl.js`

- Old: `Op de ene as tellen de storingen op, op de andere de tijd. Wat doet een lijn die steeds steiler gaat lopen?`
- New: `Links tellen de storingen op, onderaan de tijd. Welke helling verwacht je als er steeds evenveel tijd tussen twee storingen zit?`
- Old: `De N staat voor alle onderdelen die er zijn. Stel je voor dat er daarvan één wegvalt.`
- New: `Lees de naam als een som: N is alles wat er is. Welke situatie beschrijft die, en wat moet het net dan kunnen?`
- Old: `Een risico heeft twee kanten: hoe vaak, en hoe erg. In welke eenheid moet elk van de twee staan?`
- New: `De uitkomst staat in euro’s per jaar. Zoek de twee eenheden die samen precies dat opleveren.`
- Old: `Operationeel is zoals de fabriek het beleeft. Wat bepaalt hoe vaak je stilstaat, en wat hoe lang?`
- New: `Teken een week als tijdlijn met blokken draaien en blokken stilstand. Waardoor verandert het beeld van die lijn?`
- Old: `Stel dat de ene pomp 10 jaar meegaat en je van de andere alleen de aanschaf kent. Wat gaat er mis?`
- New: `Denk aan twee offertes die elk iets anders meetellen. Wanneer zou jij de twee totalen vertrouwen?`
- Old: `Een dure optie die lang meegaat en een goedkope die kort meegaat: waarom kun je de totalen niet naast elkaar leggen?`
- New: `Een bedrag per jaar maakt iets vergelijkbaar dat als totaal niet vergelijkbaar was. Wat kan er tussen twee opties verschillen, behalve de prijs?`

`src/content/courses/eng/safety.en.js`

- Old: `Does a person always watch? Look for what acts by itself and can be checked to see it still works.`
- New: `Test each addition: does it stop something itself, or does it only support the person watching?`
- Old: `A quick fix feels small and short-lived. What do people skip because of that, and what happens later?`
- New: `A quick fix feels small and short-lived. What does that feeling do to how carefully people treat it?`
- Old: `One is a skilled person, the other an instructed person. Which of the two can be left to judge?`
- New: `One is skilled, the other instructed. What do you expect of a tradesperson, and what of someone with only instructions?`
- Old: `You touch nothing, but you are close. What keeps you away from the part, and who is watching?`
- New: `You touch nothing, but one wrong step is enough. What has to be arranged before you start?`
- Old: `You already know the outcome, the people then did not. What does that do to how clear the signs look?`
- New: `Mind the word hindsight. Compare what you have on the table now with what the people had then.`
- Old: `Not every injury keeps someone at home. Look at which injuries each of the two figures takes in.`
- New: `Look at the letters: the R in TRIR and the LT in LTIF. Which injuries fall under each?`
- Old: `Safety-I looks at what goes wrong. What else could a second view look at next to that?`
- New: `Safety-I looks at what goes wrong. What else happens on an ordinary working day that you could study?`
- Old: `There is work on paper and work on the floor. Which of the two does the word done point to?`
- New: `Translate the word done. Which of the two things the auditor looks at do you then think of?`

`src/content/courses/eng/safety.nl.js`

- Old: `Kijkt een mens altijd? Zoek wat zelf ingrijpt en waarvan iemand kan nagaan of het nog werkt.`
- New: `Toets elke toevoeging: houdt ze zelf iets tegen, of steunt ze alleen de persoon die kijkt?`
- Old: `Een noodoplossing voelt klein en tijdelijk. Wat doen mensen daardoor niet, en wat gebeurt er later?`
- New: `Een noodoplossing voelt klein en tijdelijk. Wat doet dat gevoel met hoe zorgvuldig mensen ermee omgaan?`
- Old: `Bij de een staat V voor vakbekwaam, bij de ander voor voldoende onderricht. Wie mag zelf beoordelen?`
- New: `V staat voor vakbekwaam of voor voldoende onderricht. Wat verwacht je van een vakman, en wat van iemand met alleen instructie?`
- Old: `De zone voor werken onder spanning ligt het dichtst bij de delen. Wat vraagt de naam van wie erin komt?`
- New: `Deze zone ligt het dichtst bij de delen. Wat zegt haar naam over het werk daar, en wat vraagt dat van mensen?`
- Old: `Je raakt niets aan, maar je bent dichtbij. Wat houdt je van het deel weg, en wie kijkt mee?`
- New: `Je raakt niets aan, maar één misstap is genoeg. Wat moet er dan al geregeld zijn voordat je begint?`
- Old: `Jij kent de afloop al, de mensen toen niet. Wat doet dat met hoe duidelijk de signalen lijken?`
- New: `Let op het woord achteraf. Vergelijk wat jij nu op tafel hebt met wat de mensen toen hadden.`
- Old: `Niet elk letsel houdt iemand thuis. Kijk welke letsels in elk van de twee cijfers vallen.`
- New: `Kijk naar de letters: de R in TRIR en LT in LTIF. Welke letsels vallen onder elk?`
- Old: `Safety-I kijkt naar wat misgaat. Een tweede kijk kan daarnaast iets anders bekijken: wat dan?`
- New: `Safety-I kijkt naar wat misgaat. Wat zie je op een gewone werkdag nog meer gebeuren dat je zou kunnen bestuderen?`
- Old: `Er is werk op papier en werk op de vloer. Welk van de twee bedoelt het woord done?`
- New: `Vertaal het woord done. Aan welk van de twee dingen die de auditor bekijkt denk je dan?`

`src/content/courses/eng/spc.en.js`

- Old: `A natural process tails off gradually at the edges. Who or what could have taken away the parts beyond that line?`
- New: `A natural process tails off gradually. Does a straight wall come from the process, the measuring, or something in between?`
- Old: `Each hump has its own centre. What in a plant could put two different centres into one box of parts?`
- New: `One way of working usually gives one hump. With two, what would you ask about where the parts came from?`
- Old: `95% is high. Ask yourself whether a chart that only hangs on the wall would score like that.`
- New: `Look at what is counted: for how many of the signals something is recorded. What does a high share then say about the charts?`
- Old: `A chart with a signal on it is not control yet. What should there be to see after that signal?`
- New: `The auditor wants to know whether the chart is more than paper on the wall. What trace shows that people work with it?`

`src/content/courses/eng/spc.nl.js`

- Old: `Een natuurlijk proces loopt aan de randen geleidelijk uit. Wie of wat kan de stukken voorbij die lijn hebben weggenomen?`
- New: `Een natuurlijk proces loopt geleidelijk uit. Komt zo’n rechte wand van het proces, het meten, of iets daartussen?`
- Old: `Elke bult heeft zijn eigen midden. Wat in de fabriek kan twee verschillende middens in één doos onderdelen geven?`
- New: `Eén manier van werken geeft meestal één bult. Wat wil je over de herkomst van de delen weten bij twee?`
- Old: `95% is hoog. Vraag je af of een kaart die alleen aan de muur hangt zo’n cijfer zou halen.`
- New: `Kijk wat er geteld wordt: bij hoeveel van de signalen er iets vastgelegd wordt. Wat zegt een hoog aandeel dan over de kaarten?`
- Old: `Een kaart met een signaal erop is nog geen beheersing. Wat moet er na dat signaal te zien zijn?`
- New: `De auditor wil weten of de kaart meer is dan papier aan de muur. Aan welk spoor zie je dat mensen ermee werken?`
