# Review: eng-terms-2 (glossary terms and hints, eng.process, mechanics, drawings, machining, joining, moulding)

Worktree `eng-terms-2`, commits after ab6b22c73.

## Verdict

Merge after the replacements below. The structure is safe. The faults are in the hints: 56 of the 99 need another text, 30 of them because they plainly state the answer. 43 hold.

## Checks

| Check | Tip | Tip + replacements |
|---|---|---|
| `node src/content/courses/validate.js` | passed | passed |
| `scripts/lintquestions.js` total | 460 | 460 |
| coursecontent, hint, course, micro, lesson, unclear tests (in a scratch copy) | not run | pass |
| filmcontent and swshell tests (21) | not run | pass |
| `containsAnswer` on the 230 own hints (nl and en) | 0 | 0 |

## 1. Structure and stored progress

Script compare of all 12 files against ab6b22c73: 229 changed values, all of them added own hints (198, none replaced an existing one), 19 definitions, 2 term names (DOE), 1 situation model and 9 teach strings. No id, part, order, kind, option, answer or list length changed. All lessons of these modules have parts, so no term question is generated from a definition that now contains its own term.

## 2. Definitions

- True and parity fine: Fase/Phase (also the three stages of validation), Vloeigrens/Yield strength, Vervorming, Rups/Bead, Hechten, Knoop/Button, Draaien/Turning, Frezen, Beproefd/Proven, Fit, Block. Where only one language was widened, the other language uses a different word there.
- Moment (nl): "In traagheidsmoment is moment iets anders: een maat voor de vorm" calls the word moment a measure; reworded. The everyday "het laatste moment" and "op vaste momenten" still open the torque definition; the two sentences are reworded below.
- Doorsnede: "het snijvlak op één plek zelf" is unclear Dutch; reworded.
- DOE, design of experiments: the rename is sound. The bare term matched the English word "does" (and Dutch "doen"), and the teach block that introduces it writes it out, so a learner still finds the meaning there. The later bare DOE (simpler text, one teach block, the worked example) is no longer tappable; accepted, it cannot be had back without a code change. The definition now reads "DOE, design of experiments: Design of experiments: ..."; the repeat is removed below.

## 3. Reworded sentences

No safety warning weakened, bank quotes not touched (validator passes).

- drawings en: "a side line never drawn" is unnatural and no longer says what a bypass is.
- joining nl, older fault next to the widened Knoop: "zonder knoop of nagel" (en: "without a stud or rivet") opens the weld nugget definition in a sentence that says there is no knoop, and ends on "de kleine ronde knoop". Now "zonder stift of klinknagel".
- Fine: "Werk in N en mm", "Houd rekening met dagen tot weken", "onderhoudssysteem" (CMMS opened the CMM definition), "moves along", "wrong place in the magazine", "was covered in the fixtures lesson".

## 4. Hints

A: states or paraphrases the answer, or uses what only the key has. B: the same, softer. C: misleading or unnatural. D: says nothing.

### A: gives the answer away (30)

- eng.process diagrams recall/4: "how much can pass through the pipes and equipment" is the key in other words.
- eng.process blending recall/2: "picks something up every time, where does it go if no water leaves" is the key (builds up every round).
- eng.process debottleneck recall/0: "how often does a batch come out of the pair" is "both reactors together", the only difference with the distractor.
- eng.mechanics fracture recall/1: "two things that began separately, all around" says many crack starts.
- eng.mechanics materials recall/0: "which property turns a volume into a weight" is the definition of density, only in the key.
- eng.drawings assembly pre/0: "which thing goes with which data" is "link each part to its row".
- eng.drawings electrical recall/3: says cab is cabinet (a place) and then asks what cab stands for: gives the answer and reads as nonsense.
- eng.machining mill pre/0: "a job with ten different tools": the tool changing of the key.
- eng.machining millfeeds recall/0: lists all three things of the key (bite per tooth, all teeth, per minute).
- eng.machining holes recall/3: "on how many sizes": two, the only option with hole and shaft.
- eng.machining deephole recall/2: "two things that have nowhere to go" is heat and chips, the key.
- eng.machining toolbasics recall/3: "which property, and what may it cost" is "tough and cheap".
- eng.machining toolcost recall/3: "four where there were twenty" and "changeovers" are two thirds of the key.
- eng.machining quality recall/1: "springing to and fro" and "floppy" are vibration and overhang or thin wall.
- eng.joining metallurgy recall/1: names all three: moisture (hydrogen), fast cooling (hard), pulling (stress).
- eng.joining bolts recall/2: "where is the steel thinnest" is "where there is less steel".
- eng.joining weldcell recall/2: spatter means clean, ragged wire means cut: the whole key.
- eng.joining weldcell recall/3: "pool lies flat" and "what has to move" is the key.
- eng.joining fixturing recall/1: "where the part goes and how it stays there" is the key.
- eng.joining arcon recall/3: "60% of a block of ten minutes" is six of ten minutes.
- eng.joining weldsystem recall/1: repeats the three option labels and asks which is most.
- eng.moulding screw pre/0: "next shot" occurs only in the key.
- eng.moulding cycle recall/1: "every area stiff enough, which gets there last" is the key.
- eng.moulding cycle recall/5: "changes faster than that" leaves only the square; nl and en also differ.
- eng.moulding drying recall/2: "the long molecules themselves": only the key mentions chains.
- eng.moulding fillers recall/3: "one delivery flows very differently from the next" is the spread per batch.
- eng.moulding setup recall/2: "the entry is closed, what keeps running" is "nothing more gets in, it adds time".
- eng.moulding setup recall/3: "same mould, same press" occurs only in the key.
- eng.moulding validation pre/0: states the key: installed, operates, performs in production.
- eng.moulding mouldparts recall/1: "someone has to cut the runner off, what does the angled hole do" is the key.

### B: softer (22)

- eng.process diagrams recall/1: "in cijfers / in figures" points at the only option with measured values.
- eng.process loops recall/0: following the product from the heat to the sensor is the key.
- eng.process debottleneck recall/2: "a design, a best hour or something else" rules out the distractors.
- eng.mechanics stress recall/5: "staying in place" points straight at the stretch.
- eng.machining processes recall/3: "what sits in the chuck" is nearly the answer.
- eng.machining millfeeds recall/3: "the cutting edge itself" matches "per edge", only in the key.
- eng.machining holes pre/0: "no hole is exactly 10" points at the only option with a range.
- eng.machining cam recall/1: "why can not every control read that" says it translates.
- eng.machining capable recall/3: "by when should that be over" is "until it is stable".
- eng.joining arc recall/2: "ordinary air": only the key mentions air.
- eng.joining weldparams pre/0: "what must the source deliver more of" leaves only current.
- eng.joining weldparams recall/1: "does all the heat end up in the part" says lower.
- eng.joining metallurgy recall/0: "cools fast": only the key speaks of cooling.
- eng.joining spotlobe recall/4: "do you still know where the limits are" says measure again.
- eng.joining inspection pre/0: a recipe is an instruction.
- eng.joining bolting recall/5: a spring pulled too far does not return: the key.
- eng.joining bonding recall/2: "which steps and effects fall away" points at the only option starting with No.
- eng.moulding polymers recall/2: "what can still go on inside a semi-crystalline plastic" says crystals keep forming.
- eng.moulding fillers recall/2: "fibres lie one way, what does that mean for shrinking" says it differs by direction.
- eng.moulding diagnose recall/3: "disagree about what is still good, put in their hands" is a limit-of-good part.
- eng.moulding defectdata recall/5: "what can you get from the two averages" is their difference.
- eng.moulding newmould recall/2: "what is still cheap to change" is the design.

### C: misleading or unnatural (2)

- eng.process strategies recall/2: unnatural in Dutch (Waar in de tijd kijkt), and "at what moment" leads to "before".
- eng.machining turncell recall/0: "if the part stands still" repeats distractor 1 and steers to it.

### D: says nothing (2)

- eng.machining mill recall/1: only repeats the question (large face, few passes).
- eng.moulding newmould recall/3: only restates the question (fills virtually, what can you watch).

## Not checked

- No browser: how the hints and definitions look on the screen.
- Whether the builder left wrong term openings unrepaired: only the places of the changed definitions were read, not every term of the six modules.
- The tests were not run on the unchanged tip, and the whole test suite was not run.
- Engineering facts in unchanged lesson text.

## Replacements

Each Old occurs exactly once in its file. All were applied to a scratch copy for the checks above.

`src/content/courses/eng/drawings.en.js`

- Old: `Look at what else is on such a sheet. How does a fitter know which thing goes with which data?`
- New: `A fitter has the sheet next to a bin of parts. What does the fitter need to know about each part besides where it goes?`

- Old: `Look at the piece after the plus, CAB1. What could cab, short for cabinet, stand for?`
- New: `Each of the three signs answers its own question about a device. Read PUMP1, CAB1 and Q1: which question goes with the plus?`

- Old: `a side line never drawn`
- New: `an extra pipe around a valve never drawn`


`src/content/courses/eng/drawings.nl.js`

- Old: `Kijk wat er nog meer op zo’n blad staat. Hoe weet een monteur welk ding bij welke gegevens hoort?`
- New: `Een monteur heeft het blad naast een bak onderdelen liggen. Wat moet hij van elk onderdeel weten, behalve waar het zit?`

- Old: `Kijk naar het stukje achter de plus, CAB1. Waar staat cab, van cabinet, voor?`
- New: `Elk van de drie tekens beantwoordt een eigen vraag over een apparaat. Lees PUMP1, CAB1 en Q1: welke vraag hoort bij de plus?`

- Old: `Het woord betekent ook: het snijvlak op één plek zelf.`
- New: `Het woord betekent ook: de dwarsdoorsnede van een onderdeel op één plek.`


`src/content/courses/eng/joining.en.js`

- Old: `Think of what is in ordinary air, and what hot liquid metal does with it.`
- New: `The pool is liquid and glowing hot. What might it need protecting from?`

- Old: `The wire melts in the arc. If more wire arrives each minute, what must the source deliver more of to melt it?`
- New: `More wire per minute all has to melt too. Where does the heat for that come from?`

- Old: `Does all the heat of the arc end up in the workpiece? Think of what you feel next to the weld.`
- New: `Picture the open arc above the plate. Where can the heat go?`

- Old: `The number adds up carbon and alloying elements. What do they do to steel that cools fast?`
- New: `Note the word equivalent: other elements count as if they were carbon. Why would a welder want to know that?`

- Old: `Ask what comes out of damp consumables, what the steel is like after fast cooling and what pulls on the weld.`
- New: `First rule out the lists with something you do to prevent cracks. Then think what needs days to act.`

- Old: `A setting was proven on a certain sheet. What is different now, and do you still know where the limits are?`
- New: `Note what changes and what stays the same. Where is the coating during a spot, and what could that affect?`

- Old: `Think of a recipe. Who is it written for, and at what moment do they read it?`
- New: `Read the name in full. Which of the four would a welder use, which an inspector and which a draughtsman?`

- Old: `Look at a bolt: where is the steel thinnest?`
- New: `Picture pulling a bolt until it snaps. Where would you expect the break, and what does that mean for the sum?`

- Old: `Think of a spring that you pull too far. What does it no longer do afterwards?`
- New: `Think of what a bolt has to keep doing after the fitter has left, and what the yield point has to do with that.`

- Old: `Compare with spot welding and with an ordinary rivet. Which steps and which effects fall away?`
- New: `Compare with spot welding and with an ordinary rivet. What does each of those do to the aluminium?`

- Old: `After many welds there is spatter on the end of the torch and the wire tip is ragged. What is needed then?`
- New: `The station sits in the cell within reach of the robot. Think what changes about the torch itself after many welds.`

- Old: `Welding is easiest when the pool lies flat. What has to move when the seam runs all the way round?`
- New: `Think of the name: something is put into a position. What, and why would a welder want that?`

- Old: `Two parts of the fixture, two jobs: where does the part go, and how does it stay there?`
- New: `Think of the 3-2-1 rule from the lesson: where does the part touch the fixture, and what happens next?`

- Old: `Lay the 60% out over a block of ten minutes. What does the source do in the rest of the block?`
- New: `Duty cycle is about the power source, not the welder. What limits a device that delivers a lot of current for a long time?`

- Old: `The parts are called comprehensive, standard and elementary. Which word asks the most of a company?`
- New: `Read what follows each part, and do not go by the number.`


`src/content/courses/eng/joining.nl.js`

- Old: `Bedenk wat er in gewone lucht zit, en wat heet vloeibaar metaal daarmee doet.`
- New: `Het smeltbad is vloeibaar en gloeiend heet. Waartegen zou het bescherming nodig kunnen hebben?`

- Old: `De draad smelt in de boog. Komt er meer draad per minuut, wat moet de bron dan meer leveren om hem te smelten?`
- New: `Meer draad per minuut moet ook allemaal smelten. Waar komt de warmte daarvoor vandaan?`

- Old: `Komt alle warmte van de boog in het werkstuk terecht? Denk aan wat je naast de las voelt.`
- New: `Stel je de open boog boven de plaat voor. Waar kan de warmte allemaal heen?`

- Old: `Het getal telt koolstof en legeringen op. Wat doen die met staal dat snel afkoelt?`
- New: `Let op het woord equivalent: andere elementen tellen mee alsof ze koolstof zijn. Waarvoor zou een lasser dat willen weten?`

- Old: `Vraag je af wat er uit vochtige elektroden komt, hoe het staal na snel koelen is en wat er aan de las trekt.`
- New: `Streep eerst de rijtjes weg met iets dat je juist tegen scheuren doet. Bedenk dan wat dagen nodig heeft om te werken.`

- Old: `Een instelling is bewezen op een bepaalde plaat. Wat is er nu anders, en weet je dan nog waar de grenzen liggen?`
- New: `Let op wat er verandert en wat gelijk blijft. Waar zit de coating tijdens een punt, en wat kan dat uitmaken?`

- Old: `Denk aan een recept. Voor wie is het geschreven, en op welk moment leest hij het?`
- New: `Lees de naam voluit. Welke van de vier papieren gebruikt een lasser, welke een keurder en welke een tekenaar?`

- Old: `Kijk naar een bout: waar is het staal het dunst?`
- New: `Trek in gedachten aan een bout tot hij knapt. Waar verwacht je de breuk, en wat betekent dat voor het rekenen?`

- Old: `Denk aan een veer die je te ver uittrekt. Wat doet hij daarna niet meer?`
- New: `Denk aan wat een bout moet blijven doen als de monteur al weg is, en wat de vloeigrens daarmee te maken heeft.`

- Old: `Vergelijk met puntlassen en met een gewone klinknagel. Welke stappen en welke invloeden vallen weg?`
- New: `Vergelijk met puntlassen en met een gewone klinknagel. Wat doet elk van die twee met het aluminium?`

- Old: `Na veel lassen zitten er spatten aan het uiteinde van de toorts en is de draad rommelig. Wat is dan nodig?`
- New: `Het station staat in de cel binnen bereik van de robot. Bedenk wat er na veel lassen aan de toorts zelf verandert.`

- Old: `Lassen gaat het makkelijkst als het smeltbad vlak ligt. Wat moet er bewegen als de naad rondom loopt?`
- New: `Denk aan de naam: iets wordt in een positie gebracht. Wat, en waarom zou een lasser dat willen?`

- Old: `Twee onderdelen van de mal, twee taken: waar komt het deel, en hoe blijft het daar?`
- New: `Denk aan de 3-2-1-regel uit de les: waar raakt het deel de mal, en wat gebeurt er daarna?`

- Old: `Zet de 60% uit in een blok van tien minuten. Wat doet de bron in de rest van het blok?`
- New: `Inschakelduur gaat over de stroombron, niet over de lasser. Wat begrenst een apparaat dat lang veel stroom levert?`

- Old: `De delen heten uitgebreid, standaard en elementair. Welk woord vraagt het meest van een bedrijf?`
- New: `Lees wat er achter elk deel staat, en ga niet af op het nummer.`

- Old: `zonder knoop of nagel`
- New: `zonder stift of klinknagel`


`src/content/courses/eng/machining.en.js`

- Old: `Picture a lathe. What sits in the chuck, and what does the machine hold still in its place?`
- New: `Think of a potter at the wheel. On a lathe, find what plays the part of the clay and what that of the hand.`

- Old: `Think of drilling into the side of the part. What has to move if the part stands still?`
- New: `Think of a hole drilled across the side. A turning tool cannot make it: what does a plain lathe lack?`

- Old: `Think of a job with ten different tools. What does a person have to do again and again on a plain machine?`
- New: `A centre does in one clamping what otherwise takes more work by hand. What makes that possible?`

- Old: `Which cutter is made wide, to take a lot of surface in few passes?`
- New: `For each tool, think what shape it leaves on a part.`

- Old: `Follow one tooth: how much does it bite each time, and how often does that happen per minute for all teeth together?`
- New: `Table feed is a distance per minute. Which numbers would you have to multiply to get there?`

- Old: `The same F can work out very differently with two different cutters. What does the cutting edge itself notice?`
- New: `Take two cutters with a different number of teeth and the same F. What differs in the cut?`

- Old: `No hole is exactly 10. What else does the drawing then have to tell the workshop?`
- New: `It is a capital letter with a number, right behind a size. What would such a thing behind a size be about?`

- Old: `Think of a pin in a hole. On how many sizes does the way it feels depend?`
- New: `Think of the everyday word: clothes that fit. What is being compared with what?`

- Old: `At the bottom of a deep hole two things arise that have nowhere to go. Which?`
- New: `Think of the bottom of the hole. What makes drilling harder there than just below the surface?`

- Old: `CAM knows the shape and the route. Why can’t every control read that directly?`
- New: `Look at the word post: what comes after the work in CAM, and what does the machine then need?`

- Old: `A very thin tool easily gets a knock or a bend. Which property do you want then, and what may it cost?`
- New: `Think of what happens to a very thin drill held slightly askew. Why is the hardest choice then not automatically the best?`

- Old: `Picture twenty kinds of drill where four would do. What does that cost in the cabinet and at changeovers?`
- New: `Picture the tool cabinet once everyone uses the same choice. What is different for whoever prepares the next job?`

- Old: `A wavy pattern points to something springing to and fro. What makes a setup floppy?`
- New: `Note the word regular. Which of these causes could make such a rhythm while the tool cuts?`

- Old: `Metal that warms up changes size. By when do you want that to be over?`
- New: `Think what warming does to the sizes of a machine, and what you expect of the first part.`


`src/content/courses/eng/machining.nl.js`

- Old: `Stel je een draaibank voor. Wat zit in de klem, en wat houdt de machine stil op zijn plek?`
- New: `Denk aan een pottenbakker. Zoek op de draaibank wat de rol van de klei heeft en wat die van de hand.`

- Old: `Denk aan boren dwars in de zijkant. Wat moet er dan bewegen als het werkstuk stilstaat?`
- New: `Denk aan een gat dwars in de zijkant. Een draaibeitel kan dat niet maken: wat ontbreekt een gewone draaibank dan?`

- Old: `Denk aan een klus met tien verschillende gereedschappen. Wat moet een mens bij een gewone machine steeds zelf doen?`
- New: `Een centrum doet in één opspanning wat anders meer handwerk vraagt. Wat maakt dat mogelijk?`

- Old: `Welke frees is breed gemaakt om in weinig banen veel oppervlak te nemen?`
- New: `Bedenk bij elk gereedschap welke vorm het achterlaat op een werkstuk.`

- Old: `Volg één tand: hoeveel hapt hij per keer, en hoe vaak gebeurt dat in een minuut bij alle tanden samen?`
- New: `De tafelvoeding is een afstand per minuut. Welke getallen moet je met elkaar vermenigvuldigen om daar te komen?`

- Old: `Dezelfde F kan bij twee verschillende frezen heel anders uitpakken. Wat merkt de snijkant zelf?`
- New: `Neem twee frezen met een verschillend aantal tanden en dezelfde F. Wat is er dan anders in de snede?`

- Old: `Geen gat is precies 10. Wat moet de tekening de werkplaats dan nog vertellen?`
- New: `Het is een hoofdletter met een cijfer, direct achter de maat. Waar zou zoiets achter een maat over gaan?`

- Old: `Denk aan een pen in een gat. Van hoeveel maten hangt af hoe dat aanvoelt?`
- New: `Denk aan het gewone woord: kleding die past. Wat wordt daarbij met wat vergeleken?`

- Old: `Onder in een diep gat ontstaan twee dingen die nergens heen kunnen. Welke?`
- New: `Denk aan de onderkant van het gat. Wat maakt boren daar lastiger dan vlak onder het oppervlak?`

- Old: `CAM kent de vorm en de route. Waarom kan niet elke besturing dat rechtstreeks lezen?`
- New: `Let op het woord post: wat komt er na het werk in CAM, en wat heeft de machine dan nodig?`

- Old: `Een heel dun gereedschap krijgt snel een tik of buiging. Welke eigenschap wil je dan, en wat mag het kosten?`
- New: `Denk aan wat er met een heel dunne boor gebeurt als je hem scheef houdt. Waarom is de hardste keus dan niet vanzelf de beste?`

- Old: `Stel je twintig soorten boren voor waar vier genoeg zijn. Wat kost dat in de kast en bij het omstellen?`
- New: `Stel je de gereedschapskast voor nadat iedereen dezelfde keuze gebruikt. Wat is er anders voor wie de volgende klus klaarzet?`

- Old: `Een golfpatroon wijst op iets dat heen en weer veert. Wat maakt een opstelling slap?`
- New: `Let op het woord regelmatig. Welke van de oorzaken kan zo’n ritme maken terwijl het gereedschap snijdt?`

- Old: `Metaal dat warm wordt verandert van maat. Wanneer wil je dat dat achter de rug is?`
- New: `Denk aan wat opwarmen met de maten van een machine doet, en aan wat je van het eerste stuk verwacht.`


`src/content/courses/eng/mechanics.en.js`

- Old: `Strong enough is not the same as staying in place. What does an aligned machine need from that rod?`
- New: `The strength check is passed. What else changes when steel becomes aluminium, and which of that matters to this machine?`

- Old: `Each small step lies between two things that began separately. What does it mean to see them all around?`
- New: `First recall where a ratchet mark comes from. Then ask what must be going on at the edge to get them all the way round.`

- Old: `Shape and volume are equal. Which property of a material turns a volume into a weight?`
- New: `Picture two blocks of the same size in your hand, one of each metal. Where does the difference you feel come from?`


`src/content/courses/eng/mechanics.nl.js`

- Old: `Sterk genoeg is niet hetzelfde als op zijn plek blijven. Wat heeft een uitgelijnde machine van die stang nodig?`
- New: `De sterktecheck is al gehaald. Wat verandert er nog meer als staal aluminium wordt, en wat daarvan raakt deze machine?`

- Old: `Elk trapje ligt tussen twee dingen die apart begonnen. Wat betekent het als je ze rondom ziet?`
- New: `Zoek eerst op waar een ratchetlijn vandaan komt. Vraag dan wat er aan de rand aan de hand moet zijn om ze rondom te krijgen.`

- Old: `Vorm en volume zijn gelijk. Welke materiaaleigenschap maakt van een volume een gewicht?`
- New: `Denk aan twee even grote blokjes in je hand, van elk metaal één. Waar komt het verschil dat je voelt vandaan?`

- Old: `In traagheidsmoment (second moment of area) is moment iets anders: een maat voor de vorm.`
- New: `Iets anders is het traagheidsmoment (second moment of area): dat is geen kracht maar een maat voor de vorm van een doorsnede.`

- Old: `Een breuk is het laatste moment van een proces, en dat proces laat sporen na op het vlak.`
- New: `Een breuk is het einde van een proces, en dat proces laat sporen na op het vlak.`

- Old: `Hij kijkt op vaste momenten naar dezelfde plekken`
- New: `Hij kijkt op vaste tijden naar dezelfde plekken`


`src/content/courses/eng/moulding.en.js`

- Old: `What has to be ready before the next shot can start?`
- New: `The screw has just given up its plastic. Why would it turn now instead of just sliding back?`

- Old: `The part can only leave the mould when every area is stiff enough. Which area gets there last?`
- New: `Heat has to travel from the middle to the steel. Compare that path at each spot in the lid.`

- Old: `Heat has to travel from the middle to the steel. Ask whether the time simply follows the thickness, or changes faster than that.`
- New: `Heat travels from the middle to the steel. A thinner wall changes both the path and the amount of heat. What follows?`

- Old: `Look at the word part ‘post’. What can still go on inside a semi-crystalline plastic after the part has left the mould?`
- New: `Look at the word part ‘post’: after which moment of the moulding cycle would that be?`

- Old: `The water has done something to the long molecules themselves. Can a press setting undo that?`
- New: `Read the word: hydro is water, lysis is breaking apart. What would have been broken apart?`

- Old: `The fibres mostly lie one way and are far stiffer than the plastic. What does that mean for shrinking?`
- New: `Ask what happens to the fibres while the plastic flows into the cavity.`

- Old: `An average can look fine while one delivery flows very differently from the next. What do you want to know then?`
- New: `Your press runs on one setting, bag after bag. What could upset that?`

- Old: `Operators disagree about what is still good. What could you put in their hands?`
- New: `Look at the word boundary. A boundary between what, and who needs it on every shift?`

- Old: `Two values of the setting were tried. What can you get from the two averages?`
- New: `An effect is something you notice in the result. What does a process engineer want to know before touching the holding time?`

- Old: `The entry is closed. What can the screw still change after that, and what keeps running?`
- New: `Ask what holding pressure actually does, and what has to be open for that.`

- Old: `Another setter starts the same mould on the same press tomorrow. What does that person need?`
- New: `It is a sheet that belongs to setting up. Who reads it, and what does that person want to be sure of before starting?`

- Old: `Three steps: first what is installed, then how it operates, then how it performs in production. Which option follows that line?`
- New: `Each Q stands for qualification. What could the I, the O and the P stand for?`

- Old: `With an ordinary gate someone or something still has to cut the runner off. What does the angled hole do when the mould opens?`
- New: `Think where this gate sits: below the parting line, angled into the steel. Which job after moulding could that save?`

- Old: `No steel has been cut yet. What is still cheap to change at this point?`
- New: `Read the letters: design for manufacturing. Why do it before the steel and not after?`

- Old: `A computer lets the mould fill virtually. What can you watch there before there is any steel?`
- New: `Think what can go wrong while plastic fills the cavity and then cools.`

- Old: `Design of experiments: changing several settings at once in a planned pattern to learn their effects.`
- New: `Changing several settings at once in a planned pattern to learn their effects.`


`src/content/courses/eng/moulding.nl.js`

- Old: `Wat moet er klaarstaan voordat het volgende shot kan beginnen?`
- New: `De schroef heeft net zijn kunststof afgegeven. Waarom zou hij nu draaien in plaats van alleen terug te schuiven?`

- Old: `Het product kan pas uit de matrijs als elk deel stijf genoeg is. Welk deel is dat het laatst?`
- New: `Warmte moet van het midden naar het staal. Vergelijk die weg op elke plek in het deksel.`

- Old: `Warmte moet vanuit het midden naar het staal. Probeer wat halvering van de dikte doet, en vraag of het gewoon evenredig is.`
- New: `Warmte gaat van het midden naar het staal. Een dunnere wand verandert de weg én de hoeveelheid warmte. Wat volgt daaruit?`

- Old: `Kijk naar het woorddeel ‘na’. Wat kan er in een semi-kristallijne kunststof nog doorgaan als het product al uit de matrijs is?`
- New: `Kijk naar het woorddeel ‘na’: na welk moment in de spuitgietcyclus zou dat zijn?`

- Old: `Het water heeft iets gedaan met de lange moleculen zelf. Kan een instelling aan de pers dat terugdraaien?`
- New: `Lees het woord: hydro is water, lyse is losmaken. Wat zou er losgemaakt zijn?`

- Old: `Vezels liggen vooral in één richting en zijn veel stijver dan de kunststof. Wat betekent dat voor het krimpen?`
- New: `Vraag je af wat er met de vezels gebeurt terwijl de kunststof de holte in stroomt.`

- Old: `Een gemiddelde kan goed zijn terwijl de ene levering heel anders vloeit dan de volgende. Wat wil je dan weten?`
- New: `Je pers draait op één instelling, zak na zak. Wat kan daar last van geven?`

- Old: `Operators twijfelen over wat nog goed is. Wat zou je ze in de hand kunnen geven?`
- New: `Let op het woord grens. Een grens tussen wat, en wie heeft die elke dienst nodig?`

- Old: `Er zijn twee waarden van de instelling geprobeerd. Wat kun je uit de twee gemiddelden halen?`
- New: `Een effect is iets wat je aan het resultaat merkt. Wat wil een procesengineer weten voordat hij aan de nadruktijd draait?`

- Old: `De ingang is dicht. Wat kan de schroef daarna nog veranderen, en wat blijft wel lopen?`
- New: `Vraag je af wat nadruk eigenlijk doet, en wat daarvoor open moet zijn.`

- Old: `Een andere insteller start morgen dezelfde matrijs op dezelfde pers. Wat heeft hij nodig?`
- New: `Het is een kaart die bij het instellen hoort. Wie leest hem, en wat wil die zeker weten voor hij start?`

- Old: `Drie stappen: kijk eerst wat geïnstalleerd is, dan hoe het werkt, dan hoe het in productie presteert. Welke optie volgt die lijn?`
- New: `Elke Q staat voor qualification. Waar zouden de I, de O en de P voor kunnen staan?`

- Old: `Bij een gewone aanspuiting moet iemand of iets het kanaaltje nog afknippen. Wat doet de schuine boring bij het openen?`
- New: `Bedenk waar dit aanspuitpunt zit: onder de deellijn, schuin in het staal. Welk werk na het spuiten zou dat kunnen schelen?`

- Old: `Er is nog geen staal bewerkt. Wat is op dit moment nog goedkoop om te veranderen?`
- New: `Lees de letters: design for manufacturing. Waarom doe je dat vóór het staal en niet erna?`

- Old: `Een computer laat de matrijs virtueel vollopen. Wat kun je daarbij zien voordat er staal is?`
- New: `Denk aan wat er mis kan gaan terwijl kunststof de holte vult en daarna afkoelt.`

- Old: `Design of experiments: meerdere instellingen tegelijk veranderen volgens een vast patroon om hun effecten te leren.`
- New: `Meerdere instellingen tegelijk veranderen volgens een vast patroon om hun effecten te leren.`


`src/content/courses/eng/process.en.js`

- Old: `The drawing itself shows what is connected to what. What does an engineer also want to know in figures for each pipe?`
- New: `Note the name: a table per stream. Is it about the hardware, about operating it, or about what runs through it?`

- Old: `The map is about time and waiting. Ask what an engineer needs in order to see how much can pass through the pipes and equipment.`
- New: `The map is about time and waiting. A PFD belongs to a process engineer: what is on it that you cannot find with a stopwatch?`

- Old: `Follow one bit of product that has just received extra heat. From when can the sensor notice anything?`
- New: `First the reading does nothing, then it moves. Which piece is the dead time, and what causes it here?`

- Old: `Feedback only acts once the measurement is off. At what moment does the extra control look?`
- New: `Feedback only acts once the measurement is off. What does the extra control measure that the loop does not yet measure?`

- Old: `Water that keeps going round picks something up every time. Where does that go if no water ever leaves the loop?`
- New: `A purge means throwing water away. Ask what leaves the loop that way that could not leave otherwise.`

- Old: `There are two reactors side by side. How often does a batch come out of the pair, compared with the mixer and the filler?`
- New: `A bottleneck sets how often a batch leaves the line. Is your colleague’s figure the right one for that, with this layout?`

- Old: `Look at the word demonstrated. What proves that a plant can do something: a design, a best hour or something else?`
- New: `Look at the word demonstrated. What could you put on the manager’s table as proof?`


`src/content/courses/eng/process.nl.js`

- Old: `De tekening zelf laat zien wat waaraan vastzit. Wat wil een engineer per leiding ook nog in cijfers weten?`
- New: `Let op de naam: een tabel per stroom. Gaat die over de onderdelen, over het bedienen of over wat er loopt?`

- Old: `De kaart gaat over tijd en wachten. Vraag je af waaraan een engineer ziet hoeveel er door de leidingen en apparaten kan.`
- New: `De kaart gaat over tijd en wachten. Een PFD is van een procesengineer: wat staat daarop dat je niet met een stopwatch meet?`

- Old: `Volg één beetje product dat net extra warmte kreeg. Vanaf wanneer kan de sensor daar iets van merken?`
- New: `Eerst gebeurt er op de meter niets, daarna beweegt hij. Welk stuk is de dode tijd, en waardoor ontstaat het hier?`

- Old: `Terugkoppeling komt pas in actie als de meting afwijkt. Waar in de tijd kijkt de extra regeling?`
- New: `Terugkoppeling komt pas in actie als de meting afwijkt. Wat meet de extra regeling dat de kring nog niet meet?`

- Old: `Water dat steeds rondgaat neemt elke keer iets mee. Waar blijft dat als er nooit water de lus verlaat?`
- New: `Spuien is water weggooien. Vraag je af wat je daarmee uit de lus krijgt dat er anders niet uit kan.`

- Old: `Er staan twee reactoren naast elkaar. Hoe vaak komt er dan samen een batch uit, vergeleken met de menger en de vuller?`
- New: `Een bottleneck bepaalt hoe vaak er een batch uit de lijn komt. Is het getal van je collega daarvoor het juiste, bij deze opstelling?`

- Old: `Let op het woord aangetoond. Waarmee bewijs je dat de fabriek iets kan: met een ontwerp, een topuur of iets anders?`
- New: `Let op het woord aangetoond. Wat zou je de manager als bewijs op tafel kunnen leggen?`
