# Review: eng-terms-3 (glossary terms and hints, seven live modules)

Tip reviewed: bd7c86faf, against ab6b22c73.

## Verdict

Merge after the replacements below. The data structure is safe. The fault is in the hints: 63 of 114 questions fail (nl and en), because the hint states or paraphrases the answer or points the wrong way. One widened definition (Cel/Cell) is not true everywhere it opens.

## Checks

| Check | Tip | Tip + replacements (scratch copy) |
|---|---|---|
| validate.js | passed | passed |
| lintquestions total | not run | 460 |
| bank, course, coursecontent, engmap, film, filmcontent, filmmatch, filmpoints, hint, lesson, micro, termdef, speakmodules, swshell, perf-content tests | not run | 380 of 380 pass |
| containsAnswer on all own hints of the 7 modules | | 266 hints, 0 |

Every Old line below occurs exactly once in its file (checked by script).

## 1. Structure and stored progress: no fault

Script compare of all 15 changed files with ab6b22c73: no id, order, kind, option, pair, answer key or question text changed, and no array changed length. Differences: hints (228 entries, two of the questions already had an own hint), 13 definition strings, the term name WHERE to WHERE clause (nl WHERE-clausule), 10 teach or reveal texts, one situation model text and one bank source quote.

## 2. Definitions

- Important, truth: Cel/Cell. "A guarded space with one or more robots" is not true for a fenceless cobot cell, which the robots lesson discusses, and it does not fit "a compact group of machines". Replacement below.
- Interlock: true in pokayoke, detection, plc and safety; same claim nl and en; the door warning is not weakened.
- As/Axis, Mal, MES: true where they open in teach text. As, Mal and MES now carry a second sentence about another word (shaft, casting mould, knife). That is a workaround for film-stamped paragraphs and reads a little oddly in the MES lesson; a clean fix needs a film rebuild. Because As and MES definitions contain the term, lessonQuiz could not build a term question from them; all these lessons use partQuiz, so no learner sees a difference.
- WHERE clause, Port/Poort, Table/Tabel, Escalation/Escalatie, klank: true where they open in teach and example text; the term stays tappable in its own lesson; nl and en agree.

## 3. Rewritten sentences

No safety warning weakened. The lesson sentence and the bank quote with "acts wrongly" are identical, but it is not natural English. Minor: "stops or misbehaves", in both places (below). The other rewordings read well and keep the meaning.

## 4. Hints

| Module | Questions | Gives the answer (serious) | Gives it, softer | Misleading |
|---|---|---|---|---|
| cost | 12 | 2 | 3 | 0 |
| cyber | 17 | 5 | 8 | 0 |
| industry40 | 18 | 4 | 4 | 2 |
| itbasics | 14 | 6 | 3 | 1 |
| lines | 30 | 6 | 7 | 2 |
| ot | 19 | 4 | 4 | 0 |
| voice | 4 | 0 | 2 | 0 |
| all | 114 | 27 | 31 | 5 |

Serious: the hint is the key in other words, or uses what only the key has. Softer: it defines the word asked for or outlines the key so that only one option fits. Analogies that still need a step of thought (queue at a till, doorbell, car dashboard, restaurant) passed.

### Serious

- lines pokayoke.recall.4: "A sensor cannot stop anything" and "who decides" is the key: passes a signal to something that decides.
- lines variants.recall.1: The hint is the key in other words (last usable old one, first usable new one).
- lines oee_auto.recall.2: "Rarely has to wait for others" is "rarely starved or blocked".
- lines stoppages.recall.1: "Chain reaction" and "cause" repeat the key (first in a chain, usually the cause).
- lines autobasics.recall.4: "Who did this work before, and who does it now" is the reason inside the key.
- lines plc.recall.2: "See there, and choose" has the shape of the key (see ... and pick ...), and only the key has it.
- cost abc.recall.1: "Per minute" is a word only the key has.
- cost pricing.recall.3: "Which figure do you hold first" plus "keep for yourself" is market price minus margin.
- itbasics ipaddress.recall.1: "You type a name, messages go to a number" is the key.
- itbasics segment.recall.1: The hint states both halves of the key.
- itbasics netdesign.recall.0: One laptop with a virus and nothing to stop it is the key.
- itbasics server.recall.0: "Your own building" and "who looks after it" is the key.
- itbasics server.recall.1: "Divide up what is inside the box" is "lets several VMs share the hardware".
- itbasics saas.pre.0: "You rent it and it does not run at your site" leaves only the provider.
- ot opcua.recall.1: "Same kind of machine ... have alike" is "agreed model for one kind of machine".
- ot mqtt.recall.1: "Count how many parts the plus replaces here" hands over "exactly one layer".
- ot uns.recall.2: "How things stand at this moment" is "the current state".
- ot patching.recall.3: "No longer sold new" is the first half of the key.
- cyber mfa.recall.2: "Stops working when the address is wrong" is "tied to the real web address".
- cyber iec62443.pre.0: "Who chooses, who builds, who makes the parts" lists the three parties of the key.
- cyber iec62443.recall.0: "A standards committee makes something else" answers the question.
- cyber zones.recall.3: A valve lets through one way: that is the key.
- cyber nis2.recall.0: "Countries still have to turn into their own" is the key. The nl "Welke soorten" also reads wrong.
- industry40 dimensions.recall.0: "About what is filled in, not what is missing" picks the key over the 13 percent option.
- industry40 dqrules.recall.1: "How often the data get through the checks, where" is "pass rates, next to the report".
- industry40 powerbi.recall.1: "Calculates again" and "already fixed" are the two halves of the key.
- industry40 vision.recall.3: "Moves along but touches nothing" is "judges real parts, nobody acts".

### Softer

- lines plc.pre.0: "Makes something move" is the definition that picks the cylinder.
- lines simulation.pre.0: Spells out "work in progress", which rules out all three other options.
- lines safety.recall.0: "The scale runs in letters" removes two options and names the feature of the key.
- lines detection.pre.0: "What leaves the plant" versus "what gets made" decides between the two real options.
- lines oee_auto.recall.3: "Does it end up anywhere" is "rarely logged".
- lines payback.pre.0: "Something is paid back ... each year" paraphrases the key.
- lines risk.recall.3: "How strongly the result reacts when you turn something" paraphrases the key.
- cost cashflow.recall.2: "Still using it years after" is "will run for 12 years".
- cost waste.recall.2: "Still in the plant or already gone" is the definition of external.
- cost profitability.recall.2: "Loss-making ones sit at the end" already says that others give profit back.
- itbasics integration.recall.3: "What has not happened" is "nobody fixes it".
- itbasics sql.pre.0: "What is added up, per what" translates the line into the key; the nl and en also differ (laatste twee woorden, last words).
- itbasics sql.recall.2: "A line without a partner" is "no match".
- ot beyond.recall.2: "What could fall away at group level" leads straight to running without central systems.
- ot ownership.recall.0: "Just one person" and "when it goes wrong" are the two words of the key.
- ot governance.recall.2: "Agree on" and "if they stay divided" are "sets standards" and "makes the calls".
- ot purdue.recall.2: Level 3 plant, level 4 office, something in between: the hint repeats "between plant and office" from the key.
- cyber phishing.recall.0: "What you aim at" and "know beforehand" are the two halves of the key.
- cyber leastpriv.recall.1: "Who really needs the other rights" is "remove admin rights from all others".
- cyber iec62443.recall.1: "What does it deliver, when is security decided" asks for the two halves of the key: components, development.
- cyber iec62443.recall.3: One wall that someone gets over is the key retold.
- cyber seclevels.recall.0: "What something can do" is "what the component can deliver".
- cyber otpatch.recall.3: "What attackers are doing now" is "which flaws are being exploited".
- cyber nis2.recall.2: "Make yourself known, what would they need to know" is "register with your details and sector".
- cyber ircycle.recall.1: "Stop it getting further, hold back the spread" is the definition that picks the key.
- industry40 dimensions.recall.2: "Looks fine" is the first half of the key.
- industry40 machinedata.recall.1: "Who may get at them" is "plus security".
- industry40 pipeline.recall.1: "If the transformation turns out wrong, what do you still have" is "raw data stay, so you can redo it".
- industry40 predictive.recall.1: "What does it have plenty of examples of" has one answer: normal.
- voice stress.recall.3: "Every word jumps out equally" is "everything gets stress".
- voice calm.recall.3: "Without breaking your sentence apart ... your breath" outlines the key.

### Misleading or wrong

- lines simulation.recall.1: "What would a plan want to compare it with" points at the weekly target, not the ideal output.
- lines linechange.recall.1: "What do you write down" points at the wrong option, a work instruction on paper.
- itbasics vlan.recall.0: "You buy no new cables or boxes" is not true in general: separating networks often needs a managed switch or a router.
- industry40 ml.recall.1: nl "in elk geval" means "at any rate", not "in each case"; "sorting piles" is off in en.
- industry40 kpi.recall.2: "Make that part bigger" can point at the wrong option, a bigger chart.

## Not checked

- No browser, no whole test suite, films not watched.
- Term openings the builder left alone, and places where terms show outside teach and example text.
- Questions that still use the automatic term hint.
- Facts in lessons that the branch did not change.

## Replacements

`src/content/courses/eng/lines.nl.js`

- Old: `Een sensor kan zelf niets tegenhouden. Aan wie geeft hij door wat hij ziet, en wie beslist?`
- New: `Denk aan je eigen lichaam: je ogen zien iets, maar wat laat je hand stoppen? Zoek dezelfde verdeling in het station.`
- Old: `Kijk vanuit de lijn als geheel: wanneer maakt hij voor het laatst iets bruikbaars van het oude, en wanneer weer van het nieuwe?`
- New: `Kijk vanaf de kant van de productie, niet vanaf de kant van de monteur. Welke momenten tellen daar?`
- Old: `Het station dat de lijn tegenhoudt, hoeft zelden op anderen te wachten. Hoe zie je dat terug in zijn statussen?`
- New: `Kijk naar de stations vlak voor en vlak na de echte bottleneck. Wat doen die vaak, en waarin verschilt de bottleneck daarvan?`
- Old: `Eén oorzaak kan een kettingreactie van meldingen geven. Welke melding wil je dan als eerste bekijken, en waarom?`
- New: `Denk aan een rij vallende dominostenen. Wil je dat het niet weer gebeurt, over welke steen wil je dan meer weten?`
- Old: `Toets het aan de vraag: wie deed dit werk eerst, en wie doet het nu? De grootte van de machine doet er niet toe.`
- New: `Denk aan thuis: welk karweitje heb je uit handen gegeven, en waaraan? Kijk daarna naar de aanvoer van de pers.`
- Old: `Denk aan het scherm bij de machine: wat wil een operator daar kunnen zien, en wat kunnen kiezen?`
- New: `HMI staat voor human-machine interface. Wat kun je doen terwijl je voor de machine staat en de kast dicht blijft?`
- Old: `Scheid de onderdelen die iets waarnemen of melden van het onderdeel dat zelf iets doet bewegen.`
- New: `Het woord heeft met actie te maken. Welke van de vier ontvangt een opdracht in plaats van er een te geven?`
- Old: `De naam zegt het al: werk waar al aan begonnen is maar dat nog niet klaar is. Waar op de lijn kan dat zitten?`
- New: `Stel dat de lijn nu stopt en jij het WIP moet tellen. Waar loop je dan langs, en waar niet?`
- Old: `De schaal loopt met letters. Bedenk waar hij begint en eindigt, en welke kant voor de grootste betrouwbaarheid staat.`
- New: `PL staat voor performance level. Welke notatie draagt die afkorting, en ligt meer betrouwbaarheid verderop in de reeks of juist vooraan?`
- Old: `Twee dingen om te scheiden: wat er gemaakt wordt en wat er de deur uit gaat. Waar hoort dit woord bij?`
- New: `Ppm zegt alleen hoe vaak. Het gaat erom waar je telt: volg een fout deel en kijk waar het gevangen kan worden.`
- Old: `Bedenk wat een operator doet bij een stop van een halve minuut. Komt die dan ergens terecht?`
- New: `Volg in gedachten één zo’n stop van begin tot eind. Wie merkt hem op, en wat gebeurt er daarna?`
- Old: `De naam zegt dat er iets terugverdiend wordt. Wat gaat er eerst uit, en wat komt er daarna elk jaar terug?`
- New: `Denk aan de dag van aankoop: de bankrekening zakt in één keer. Wat wil degene die tekende vanaf dat moment weten?`
- Old: `Gevoelig betekent: hoe hard reageert de uitkomst als je aan iets draait. Waar zou je dan aan draaien, en hoeveel tegelijk?`
- New: `Een case rust op schattingen van prijs, volume en draaitijd. Wat wil je over die schattingen weten voordat je tekent?`
- Old: `OEE kijkt niet alleen naar hoeveel er uitkomt, maar vergelijkt dat met iets. Met wat zou een plan dat willen vergelijken?`
- New: `Het plan heeft al een doel voor de output. Wat kan een tweede cijfer vertellen dat het aantal alleen niet laat zien?`
- Old: `Denk aan koken: wat leg je vast zodat hetzelfde gerecht de volgende keer weer hetzelfde wordt? Vertaal dat naar een machine.`
- New: `Denk aan koken: wat moet elke keer hetzelfde zijn zodat een gerecht hetzelfde uitvalt? Vertaal dat naar een machine.`
- Old: `Een compacte groep machines die bij elkaar horen: vaak in een U met een paar operators die met het werk meelopen, of een afgeschermde plek met een of meer robots.`
- New: `Een compacte groep machines die bij elkaar horen, vaak in een U met een paar operators die met het werk meelopen. Bij robots: de werkplek van een of meer robots met wat erbij hoort, vaak achter een hek.`

`src/content/courses/eng/lines.en.js`

- Old: `A sensor cannot stop anything by itself. Who does it pass its reading to, and who decides?`
- New: `Think of your own body: your eyes see something, but what makes your hand stop? Look for the same split in the station.`
- Old: `Look at the line as a whole: when does it last make something usable of the old type, and when again of the new one?`
- New: `Look from the side of the output, not from the side of the mechanic. Which moments count there?`
- Old: `The station that holds back the line rarely has to wait for others. How would that show in its states?`
- New: `Picture the stations just before and just after the real bottleneck. What are they often doing, and how does the bottleneck differ from them?`
- Old: `One cause can set off a chain reaction of messages. Which message do you want to look at first, and why?`
- New: `Picture a row of falling dominoes. If you want it not to happen again, which stone do you want to know more about?`
- Old: `Test it with this: who did the work before, and who does it now? The size of the machine does not matter.`
- New: `Think of home: which chore have you handed over, and to what? Then look at the feed of the press.`
- Old: `Think of the screen at the machine: what does an operator want to see there, and what to choose?`
- New: `HMI stands for human-machine interface. What can you do while you stand in front of the machine with the cabinet closed?`
- Old: `Separate the parts that observe or report something from the part that makes something move.`
- New: `The word has to do with action. Which of the four is at the receiving end of a command, not the sending end?`
- Old: `The name says it: work that has started but is not finished. Where on a line can that be?`
- New: `Imagine the line stops right now and you have to count the WIP. Where would you walk, and where not?`
- Old: `The scale runs in letters. Think where it starts and ends, and which end stands for the most reliability.`
- New: `PL stands for performance level. Which notation would carry that abbreviation, and is more reliability further along it or nearer the start?`
- Old: `Keep two things apart: what gets made and what leaves the plant. Which one does this word belong to?`
- New: `Ppm only says how often. What matters is where you count: follow a faulty part and note where it can be caught.`
- Old: `Think what an operator does with a stop of half a minute. Does it end up anywhere?`
- New: `Watch one such stop from start to end in your head. Who notices it, and what happens next?`
- Old: `The name says something is paid back. What goes out first, and what comes back each year after that?`
- New: `Picture the day the cell is bought: the bank balance drops at once. What does the signer want to know from then on?`
- Old: `Sensitive means: how strongly the result reacts when you turn something. What would you turn, and how much of it at once?`
- New: `A case rests on guesses about price, volume and uptime. What would you want to know about those guesses before you sign?`
- Old: `OEE does not just look at how much comes out, it compares that with something. What would a plan want to compare it with?`
- New: `The plan already has a target for output. What can a second figure tell that the count alone cannot?`
- Old: `Think of cooking: what do you write down so the same dish comes out the same next time? Translate that to a machine.`
- New: `Think of cooking: what has to be the same every time for a dish to come out the same? Translate that to a machine.`
- Old: `A compact group of machines that belong together: often U-shaped and run by a few operators who walk with the work, or a guarded space with one or more robots.`
- New: `A compact group of machines that belong together, often U-shaped and run by a few operators who walk with the work. With robots: the workplace of one or more robots and what goes with them, often behind a fence.`

`src/content/courses/eng/cost.nl.js`

- Old: `Een tarief per minuut is een deling. Wat moet er boven de streep staan, en wat eronder?`
- New: `Een tarief is een deling, en de naam zegt waarvan. Wat staat er boven de streep, en wat eronder?`
- Old: `De prijs ligt al zo goed als vast. Welk gegeven heb je dan als eerste in handen, en wat wil je zelf nog overhouden?`
- New: `In deze markt kun je niet meer vragen dan anderen. Wat betekent dat voor de volgorde waarin je prijs en kosten uitrekent?`
- Old: `Vraag bij elke optie: heb je er na dit jaar nog jaren iets aan?`
- New: `Denk aan je eigen geld: welke uitgave is na het betalen op, en welke laat iets achter dat van jou is?`
- Old: `Waar is het product op het moment dat de fout ontdekt wordt: nog binnen of al weg?`
- New: `Ga de vier langs: is dit geld om een fout te voorkomen, te vinden, of omdat hij er is? En wie merkt hem?`
- Old: `Stel je de klanten voor van meest naar minst winstgevend, en tel op. Wat doet de lijn als er achteraan verliesgevende klanten zitten?`
- New: `De curve telt de winst op, klant voor klant. Moet die lijn per se tot het eind blijven stijgen?`

`src/content/courses/eng/cost.en.js`

- Old: `A rate per minute is a division. What goes above the line, and what below it?`
- New: `A rate is a division, and the name says of what. What goes above the line, and what below it?`
- Old: `The price is as good as fixed. Which figure do you hold first, then, and what do you still want to keep for yourself?`
- New: `In this market you cannot ask more than others do. What does that mean for the order in which you work out price and cost?`
- Old: `Ask of each option: will you still be using it years after this one?`
- New: `Think of your own money: which spending is used up once paid, and which leaves you with a thing you own?`
- Old: `Where is the product when the fault is found: still in the plant or already gone?`
- New: `Check all four: is this money to prevent a fault, to find it, or because it happened? And who notices it?`
- Old: `Picture the customers from most to least profitable and add them up. What does the line do if loss-making ones sit at the end?`
- New: `The curve adds up profit one customer at a time. Is that line bound to keep rising to the very end?`

`src/content/courses/eng/itbasics.nl.js`

- Old: `Je typt een naam in, maar berichten gaan naar een nummer. Wat moet er dus gebeuren?`
- New: `Denk aan de contacten in je telefoon: je tikt op een persoon, niet op cijfers. Welke taak in een netwerk lijkt daarop?`
- Old: `Kantoor wil cijfers lezen, productie wil geen bezoek bij de machines. Waar kan die kopie dan staan, en wie komt waar?`
- New: `Denk aan een doorgeefluik tussen keuken en restaurant. Waar dient het voor, en wie blijft aan welke kant?`
- Old: `Stel dat één laptop een virus meebrengt. Wat houdt het virus tegen als niets gescheiden is?`
- New: `Denk aan een gebouw zonder één binnendeur. Waar zou je je daar het meest zorgen over maken?`
- Old: `Premises betekent het pand of terrein. Wat zegt dat over de plek en over wie ervoor zorgt?`
- New: `Neem de cloud als tegenpool. Waar staat de server dan, en wie zorgt ervoor? Draai dat nu om.`
- Old: `Eén fysieke doos, meerdere computers in software. Wie moet er dan verdelen wat er in die doos zit?`
- New: `In één doos draaien meerdere computers in software die niets van elkaar weten. Wat vraagt dat van de laag eronder?`
- Old: `Bij SaaS huur je de software als dienst en draait die niet bij jullie. Wie kan er dan bij om hem te vernieuwen?`
- New: `Denk aan je webmail. Wanneer heb je daar voor het laatst zelf een update voor geïnstalleerd, en wat zegt dat?`
- Old: `Een bericht komt daar pas na herhaalde pogingen. Als er na een maand zoveel staan, wat is er dan niet gebeurd?`
- New: `Denk aan een bak met post die niet bezorgd kon worden. Wat zegt een volle bak over dat kantoor?`
- Old: `Lees de regel in stukjes: wat wordt er opgeteld, en na de laatste twee woorden per wat?`
- New: `SELECT zegt wat je ziet, GROUP BY hoe rijen gebundeld worden. Waar staat één regel van het resultaat voor?`
- Old: `Een gewone JOIN zoekt bij elke regel een partner in de andere tabel. Wat gebeurt er met een regel zonder partner?`
- New: `Juist alle stilstanden van die ene machine zijn weg, niet zomaar een paar. Wat hebben die gemeen waar een JOIN naar kijkt?`
- Old: `De V staat voor virtueel: je koopt geen nieuwe kabels of kasten. Wat verandert er dan wel?`
- New: `De V staat voor virtueel: de scheiding maak je niet door nieuwe kabels te trekken. Wat kan er dan veranderen?`

`src/content/courses/eng/itbasics.en.js`

- Old: `You type a name, but messages go to a number. So what has to happen?`
- New: `Think of the contacts in your phone: you tap a person, not digits. Which job in a network is like that?`
- Old: `The office wants to read figures, production wants no visitors at the machines. Where can the copy sit, and who gets where?`
- New: `Think of a serving hatch between a kitchen and a dining room. What is it for, and who stays on which side?`
- Old: `Suppose one laptop brings in a virus. What stops it if nothing is separated?`
- New: `Picture a building without a single inner door. What would worry you most about that?`
- Old: `Premises means your own building or site. What does that say about the place and about who looks after it?`
- New: `Take the cloud as the opposite. Where is the server then, and who looks after it? Now turn that around.`
- Old: `One physical box, several computers in software. Who then has to divide up what is inside the box?`
- New: `Several computers in software run in one box and know nothing of each other. What does that ask of the layer underneath?`
- Old: `With SaaS you rent the software as a service and it does not run at your site. Who can get at it to renew it?`
- New: `Think of your webmail. When did you last install an update for it yourself, and what does that tell you?`
- Old: `A message only lands there after repeated attempts. If so many are there after a month, what has not happened?`
- New: `Think of a tray for post that could not be delivered. What would a full tray tell you about that office?`
- Old: `Read the line in pieces: what is added up, and, after the last words, per what?`
- New: `SELECT says what you see, GROUP BY how rows are bundled. What does one line of the result stand for?`
- Old: `A plain JOIN looks for a partner in the other table for every line. What happens to a line without a partner?`
- New: `All stops of just that one machine are gone, not a random few. What do they share that a JOIN looks at?`
- Old: `The V stands for virtual: you buy no new cables or boxes. So what does change?`
- New: `The V stands for virtual: the split is not made by pulling new cables. So what can change?`
- Old: `a PLC that stops or acts wrongly costs production or worse.`
- New: `a PLC that stops or misbehaves costs production or worse.`

`src/content/courses/eng/ot.nl.js`

- Old: `Autonomie is op eigen benen staan. Wat zou bij de groep wegvallen, en wat wil je dan weten over de site?`
- New: `De fabriek leunt nu voor veel werk op één cloud. Welk nieuw risico geeft dat, en hoe zou je daar een getal op zetten?`
- Old: `Een companion is een metgezel: iets extra’s naast de basisstandaard. Wat zou elke bouwer van hetzelfde soort machine graag gelijk hebben?`
- New: `De basisstandaard weet niet wat er bijzonder is aan een spuitgietmachine of een robot. Wat ontbreekt er dan nog?`
- Old: `Een wildcard vult iets in dat je openlaat. Tel hoeveel stukken tussen de schuine strepen het plusje hier vervangt.`
- New: `MQTT kent twee wildcards die zich verschillend gedragen. Kijk waar deze staat: wat komt ervoor en wat erna?`
- Old: `Denk aan een scoreboard: daar lees je hoe het er op dit moment voor staat. Welke gegevens passen daarbij?`
- New: `Denk aan waar een scoreboard voor is, en wat je juist in een archief of een brievenbus zou zoeken.`
- Old: `Bij RACI is er per taak maar één persoon met de A. Wat is zijn rol als het misgaat?`
- New: `De R doet het werk, de C wordt geraadpleegd, de I geïnformeerd. Welke rol mist er dan nog?`
- Old: `Denk aan een auto die niet meer nieuw te koop is. Wat kun je dan nog wel krijgen, en hoe lang?`
- New: `Denk aan een automodel waar de fabrikant mee stopt. Wat verandert er voor jou meteen, en wat pas veel later?`
- Old: `Vier afdelingen aan één tafel. Waar zouden ze het over eens moeten worden, en wat als ze het oneens blijven?`
- New: `Een stuurgroep stuurt. Welke van deze vier is sturen en niet zelf uitvoeren?`
- Old: `Niveau 3 is nog productie, niveau 4 al kantoor. Wat zet een beveiliger daar graag tussen?`
- New: `Een half niveau is geen laag met eigen werk. Welke van deze is een tussenstation en niet een systeem dat zelf een taak doet?`

`src/content/courses/eng/ot.en.js`

- Old: `Autonomy means standing on your own feet. What could fall away at group level, and what do you then want to know about the site?`
- New: `The plant now leans on one cloud. What new risk does that bring, and how would you put a figure on it?`
- Old: `A companion comes alongside something: here the base standard. What would every builder of the same kind of machine want to have alike?`
- New: `The base standard cannot know what is special about a moulding machine or a robot. What is then still missing?`
- Old: `A wildcard fills in what you leave open. Count how many parts between the slashes the plus sign replaces here.`
- New: `MQTT has two wildcards that behave differently. Look at where this one sits: what comes before it and what comes after it?`
- Old: `Think of a scoreboard: you read how things stand at this moment. Which data suits that?`
- New: `Think of what a scoreboard is for, and what you would rather look up in an archive or a mailbox.`
- Old: `In RACI each task has just one person with the A. What is their role when it goes wrong?`
- New: `R does the work, C is consulted, I is informed. Which role is still missing then?`
- Old: `Think of a car model that is no longer sold new. What can you still get, and for how long?`
- New: `Think of a car model that the maker is stopping with. What changes for you at once, and what only much later?`
- Old: `Four departments at one table. What should they agree on, and what if they stay divided?`
- New: `A steering group steers. Which of these four is steering, not doing the work itself?`
- Old: `Level 3 is still the plant, level 4 is the office. What does a security person like to put between them?`
- New: `Half a level has no work of its own. Which of these is a place to pass through, not a working system?`

`src/content/courses/eng/cyber.nl.js`

- Old: `Denk aan het woord speer: waar richt je die op, en wat moet je van tevoren weten om raak te gooien?`
- New: `Vergelijk vissen met een sleepnet en vissen met een speer. Wat doet de visser anders?`
- Old: `De nepsite geeft alles wat je intikt meteen door. Welk bewijs werkt niet meer zodra het adres niet klopt?`
- New: `De nepsite geeft alles wat je invoert of goedkeurt meteen door. Aan welk soort bewijs heeft de aanvaller dan niets?`
- Old: `Tel de mensen die beheerwerk doen en vraag je af wie de andere rechten eigenlijk nodig heeft.`
- New: `Stel bij elk account twee vragen: wie heeft het nodig, en zie je achteraf wie het gebruikt heeft?`
- Old: `Aan een nieuwe lijn hebben meerdere partijen gewerkt. Wie kiest, wie bouwt en wie maakt de onderdelen?`
- New: `Volg de lijn van de eerste tekening tot het dagelijks gebruik. Op welke momenten kan de beveiliging misgaan, en wie is daar dan bij?`
- Old: `Kijk naar wie het uitgeeft: een parlement maakt wetten, een normcommissie maakt iets anders.`
- New: `Kijk naar de drie letters voor het nummer. Wat voor organisatie is dat, en waartoe kan die je verplichten?`
- Old: `Denk aan de fabrikant van een PLC. Wat levert hij, en wanneer wordt de beveiliging daarin bepaald?`
- New: `Welke partij rond een lijn heeft haar werk grotendeels al gedaan voordat jouw fabriek in beeld komt?`
- Old: `Stel je een kasteel voor met alleen een buitenmuur. Wat gebeurt er als iemand daar overheen is?`
- New: `Waarom legden de bouwers van een kasteel ook een gracht en een toren aan, in plaats van alleen de muur hoger te maken?`
- Old: `Een diode in de elektronica is een soort ventiel. Wat doet dat met de richting van verkeer?`
- New: `Denk aan de diode uit de elektronica. Welke eigenschap daarvan zou handig zijn tussen twee netwerken?`
- Old: `Capability gaat over wat iets kán. Is dat hetzelfde als wat het bij jou op de vloer doet?`
- New: `De leverancier noemt dit getal voordat de component bij jou hangt. Wat kan hij op dat moment weten, en wat niet?`
- Old: `Een score zegt hoe erg het zou kunnen zijn. Wat wil je daarnaast weten over wat aanvallers nu doen?`
- New: `Je kunt dit kwartaal maar een paar lekken dichten en veel scoren hoog. Wat helpt je kiezen?`
- Old: `NIS2 is een Europese afkorting. Welke soorten Europese regels moeten de landen zelf nog omzetten?`
- New: `De regel komt uit Brussel. Geldt elke soort EU-regel meteen in een land, of zijn daar verschillen in?`
- Old: `Registreren is jezelf bekendmaken. Aan wie, en welke gegevens heeft die nodig om je te kunnen helpen?`
- New: `Denk aan het NCSC op de dag dat er bij jullie iets misgaat. Wat moet daar dan al klaarliggen?`
- Old: `Indammen is zorgen dat het niet verder komt. Welke actie houdt de verspreiding tegen en repareert nog niets?`
- New: `Denk aan een lek thuis: wat doe je voordat de loodgieter iets gerepareerd heeft?`

`src/content/courses/eng/cyber.en.js`

- Old: `Think of the word spear: what do you aim it at, and what do you need to know beforehand to hit?`
- New: `Compare fishing with a wide net and fishing with a spear. What does the fisher do differently?`
- Old: `The fake site passes on everything you type at once. Which proof stops working as soon as the address is wrong?`
- New: `The fake site passes on at once whatever you give it. With which kind of proof does that get the attacker nowhere?`
- Old: `Count the people who do admin work and ask who really needs the other rights.`
- New: `Ask two things of every account: who needs it, and can you see afterwards who used it?`
- Old: `Several parties have had a hand in a new line. Who chooses, who builds and who makes the parts?`
- New: `Follow the line from the first drawing to daily use. At which moments can its security go wrong, and who is involved then?`
- Old: `Look at who issues it: a parliament makes laws, a standards committee makes something else.`
- New: `Look at the three letters in front of the number. What kind of organisation is that, and what can it oblige you to do?`
- Old: `Think of the company that makes a PLC. What does it deliver, and when is the security in it decided?`
- New: `Of all the parties around a new line, whose work is largely done before your plant is even in the picture?`
- Old: `Picture a castle with only an outer wall. What happens once someone is over it?`
- New: `Why would the builders of a castle add a moat and a keep, instead of only making the wall higher?`
- Old: `A diode in electronics is a kind of valve. What does that do to the direction of traffic?`
- New: `Think of the diode from electronics. Which of its properties would be useful between two networks?`
- Old: `Capability is about what something can do. Is that the same as what it does on your floor?`
- New: `The supplier states this number before the component is in your plant. What can the supplier know at that moment, and what not?`
- Old: `A score says how bad it could be. What else do you want to know about what attackers are doing now?`
- New: `You can only patch a few flaws this quarter and many score high. What would help you choose?`
- Old: `NIS2 comes from Europe. Which kind of European rule do the countries still have to turn into their own?`
- New: `The rule comes from Brussels. Does every kind of EU rule apply in a country straight away, or are there differences?`
- Old: `Registering is making yourself known. To whom, and what would they need to know to help you?`
- New: `Think of the NCSC on the day something goes wrong at your plant. What should it already have on file?`
- Old: `To contain is to stop it getting further. Which action holds back the spread without repairing anything yet?`
- New: `Think of a leak at home: what do you do before the plumber has repaired anything?`

`src/content/courses/eng/industry40.nl.js`

- Old: `Het gaat om wat er ingevuld is, niet om wat er ontbreekt. Welke deling hoort daarbij?`
- New: `Lees de naam van de dimensie: volledigheid. Wat zou een helemaal volledig veld scoren, en hoe ver zit dit veld daarvan af?`
- Old: `Een ingetypte 45 minuten ziet er prima uit. Hoe zou je ooit weten dat het er 15 waren?`
- New: `Neem een ingetypte stilstand van 45 minuten. Wat kan een regel op het scherm daaraan controleren, en wat niet?`
- Old: `Stel je een rij kale getallen voor. Wat zou je er nog bij willen hebben, en wie mag erbij?`
- New: `Er komen kale getallen binnen van een machine die je niet kent. Wat wil je geregeld hebben voordat een ander systeem ermee werkt?`
- Old: `Een manager wil weten hoe vaak de data door de controles komen. Waar en wanneer wil hij dat zien?`
- New: `Hij kijkt naar een cijfer in het rapport en twijfelt. Wat zou hij over de data erachter willen weten?`
- Old: `Kies een andere week in het rapport. Welke van de twee rekent dan opnieuw, en welke stond al vast?`
- New: `Denk aan het moment waarop elk van de twee zijn waarde krijgt. Komt jouw klik in het rapport daarvoor of daarna?`
- Old: `Let op de volgorde van de letters. Als de bewerking later fout blijkt, wat heb je dan nog in huis?`
- New: `Let op de volgorde van de letters. Wat is er bij elk van de twee al met de data gebeurd op het moment van opslaan?`
- Old: `Als je bijna nooit een storing ziet, waar heeft het model dan wél veel voorbeelden van?`
- New: `Denk aan een nachtwaker die nog nooit een inbraak heeft gezien. Hoe merkt hij toch dat er iets niet klopt?`
- Old: `Een schaduw loopt mee maar pakt niets aan. Wat betekent dat voor de producten op de lijn?`
- New: `Je wilt het op de echte lijn proberen, maar vertrouwt het nog niet. Wat vraagt elk van die twee van de opstelling?`
- Old: `Vergelijk oefenen met een antwoordenboek met zelf stapels sorteren. Wat krijgt het model in elk geval mee?`
- New: `Vergelijk oefenen met een antwoordenboek met zelf een berg spullen op stapels leggen. Wat krijgt het model in elk van die twee mee?`
- Old: `Tel in gedachten alle inkt op de grafiek en kijk welk deel iets vertelt. Hoe krijg je dat deel groter?`
- New: `Tel in gedachten alle inkt op de grafiek en kijk welk aandeel iets vertelt. Hoe krijg je dat aandeel omhoog?`

`src/content/courses/eng/industry40.en.js`

- Old: `It is about what is filled in, not what is missing. Which division goes with that?`
- New: `Read the name of the dimension: completeness. What would a fully complete field score, and how far is this one from that?`
- Old: `A typed-in 45 minutes looks fine. How would you ever know it was really 15?`
- New: `Take a typed-in stop of 45 minutes. What can a rule on the screen check about it, and what not?`
- Old: `Picture a row of bare numbers. What would you want to come with them, and who may get at them?`
- New: `Bare numbers arrive from a machine you do not know. What would you want arranged before another system works with them?`
- Old: `A manager wants to know how often the data get through the checks. Where and when does he want to see that?`
- New: `He looks at a figure in the report and hesitates. What would he want to know about the data behind it?`
- Old: `Pick another week in the report. Which of the two calculates again, and which was already fixed?`
- New: `Think about the moment each of the two gets its value. Does your click in the report come before that or after it?`
- Old: `Watch the order of the letters. If the transformation later turns out wrong, what do you still have?`
- New: `Watch the order of the letters. In each of the two, what has already happened to the data at the moment they are stored?`
- Old: `If you hardly ever see a failure, what does the model have plenty of examples of?`
- New: `Think of a night guard who has never seen a burglary. How can he still notice that something is off?`
- Old: `A shadow moves along but touches nothing. What does that mean for the parts on the line?`
- New: `You want it on the real line but do not trust it yet. What do those two wishes ask of the setup?`
- Old: `Compare practising with an answer book with sorting piles on your own. What does the model get in each case?`
- New: `Compare practising with an answer book with sorting a heap into piles yourself. What is the model given in each case?`
- Old: `Add up all the ink on the chart in your head and see which part tells you something. How do you make that part bigger?`
- New: `Add up all the ink on the chart in your head and see which share tells you something. How do you raise that share?`

`src/content/courses/speak/voice.nl.js`

- Old: `Stel je een zin voor waarin elk woord even hard uitspringt. Wat hoort de luisteraar dan?`
- New: `Denk aan een bladzijde die je met een markeerstift bewerkt. Wanneer helpt die stift niet meer?`
- Old: `Je wilt rust terug zonder dat je zin in stukken valt. Wanneer neem je die rust, en wat doe je met je adem?`
- New: `Denk aan wat de luisteraar nodig heeft en wat je lijf nodig heeft. Welke keuze geeft allebei, zonder nadruk op de misser?`

`src/content/courses/speak/voice.en.js`

- Old: `Imagine a sentence in which every single word jumps out equally. What does the listener hear then?`
- New: `Think of a page that you go over with a marker. When does the marker stop helping?`
- Old: `You want calm back without breaking your sentence apart. When do you take it, and what do you do with your breath?`
- New: `Think of what the listener needs from you and what your body needs. Which choice gives both without drawing attention to the slip?`

`src/content/courses/banks/eng.itbasics.en.js`

- Old: `a PLC that stops or acts wrongly costs production or worse.`
- New: `a PLC that stops or misbehaves costs production or worse.`

