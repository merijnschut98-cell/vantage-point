# Review: eng-terms group 4 (power, gridbasics, transformers, switchgear, gridops, gridplanning, fluids)

Range reviewed: ab6b22c73..127141b9e (branch eng-terms-4).

## Verdict

Merge after the replacements below. Structure, keys and safety sentences are sound. 49 of the 98 new hints still give the answer away, 27 of them plainly.

## Checks

| Check | Tip | Tip + replacements |
|---|---|---|
| `node src/content/courses/validate.js` | passed | passed |
| `scripts/lintquestions.js` total | 460 | 460 |
| 21 content, lesson, micro, hint, film, picture and SHELL test files | pass | pass |
| `containsAnswer` on all own hints in the seven modules | not run | 0 of 250 |
| Every Old found exactly once, new hints at most 25 words | | yes |

## 1. Structure

Script compare of all 14 files: 196 hint changes (98 questions, nl and en) and 28 other string changes. No id, order, kind, option, key or count changed. The one changed question is `eng.fluids.steamloss#r5` (en).

## 2. Hints that state or paraphrase the answer

### Plain (27)

- 3. `eng.power.vfd.recall.3` (power): "surplus pressure" is the key.
- 9. `eng.gridbasics.basics.recall.3` (gridbasics): "which device does that" is the transformer, the only key word.
- 11. `eng.gridbasics.load.recall.1` (gridbasics): paraphrases the key (own maximum, same moment).
- 15. `eng.gridbasics.balance.recall.1` (gridbasics): "who had announced the other figure" is the supplier.
- 25. `eng.transformers.health.recall.3` (transformers): "change where each one stands" is the key.
- 27. `eng.transformers.cables.recall.3` (transformers): new cable meets old route: that is two cable types.
- 31. `eng.transformers.diagnostics.recall.2` (transformers): "whole length" and "insulation" are the key.
- 34. `eng.transformers.rating.recall.3` (transformers): spells out temperature sensing, only the key is a temperature reading.
- 40. `eng.switchgear.devices.recall.5` (switchgear): near copy of the key (sees the fault, gives the order).
- 41. `eng.switchgear.ratings.pre.0` (switchgear): "just above 10 kV" is 12 kV.
- 45. `eng.switchgear.installations.recall.1` (switchgear): in, on and homes counts out two cable panels and one transformer panel.
- 48. `eng.switchgear.substation.recall.0` (switchgear): "long outage" and "at the very end" are both halves of the key.
- 50. `eng.switchgear.substation.recall.3` (switchgear): "the path from relay to breaker" is the key.
- 52. `eng.switchgear.sf6.recall.2` (switchgear): spells out "warming", which only the key has.
- 53. `eng.switchgear.protection.recall.0` (switchgear): "safely handle" and "device and person" are the key.
- 57. `eng.switchgear.earthing.recall.2` (switchgear): "where a returning voltage should go, any of the three phases" is the key.
- 61. `eng.gridops.request.recall.2` (gridops): "instead of a number" leaves only the key; "for everyone" is doubtful too.
- 62. `eng.gridops.request.recall.3` (gridops): rhetorical question that states the key.
- 66. `eng.gridops.switching.recall.0` (gridops): states all three steps in order.
- 68. `eng.gridops.outage.recall.1` (gridops): "simple" and "path breaks" are both halves of the key.
- 69. `eng.gridops.outage.recall.2` (gridops): "how often, how long, which moved" settles it.
- 73. `eng.gridops.cmbasics.recall.2` (gridops): "too small to join alone" is pooling.
- 74. `eng.gridops.cmbasics.recall.3` (gridops): "signed beforehand" is "knows in advance".
- 77. `eng.gridops.cmvalue.recall.2` (gridops): "does it have to be a one-way street" states the key.
- 82. `eng.gridplanning.investment.recall.2` (gridplanning): the hint is the key in other words.
- 84. `eng.gridplanning.flex.recall.1` (gridplanning): "buy when an area is too full" is the key.
- 95. `eng.fluids.cooling.pre.0` (fluids): sweat is evaporation.

### Softer (22)

- 1. `eng.power.basics.recall.2` (power): "each part passes on only a share" is "the losses multiply".
- 6. `eng.power.drivesystem.recall.0` (power): "one thing the motor can no longer deliver" is the torque in the key.
- 12. `eng.gridbasics.load.recall.3` (gridbasics): "far end of a long cable" points at the key.
- 20. `eng.transformers.losses.recall.2` (transformers): "decades" and "paid once" paraphrase lifetime value today.
- 29. `eng.transformers.faults.recall.6` (transformers): "power again before the repair" is the key.
- 36. `eng.transformers.wave.recall.2` (transformers): "dug up once" is "in one single job".
- 37. `eng.transformers.wave.recall.3` (transformers): soil and leak point at "biodegradable" (nl repeats "bodem").
- 42. `eng.switchgear.ratings.recall.1` (switchgear): contrast with momentary currents gives "continuously".
- 46. `eng.switchgear.installations.recall.2` (switchgear): one trivial step to "compact"; SF6-free units often use dry air, so "much better than air" is shaky.
- 47. `eng.switchgear.automation.recall.3` (switchgear): "who does them now" gives "automatically".
- 54. `eng.switchgear.selectivity.recall.1` (switchgear): "what must the other one do meanwhile" is "wait".
- 58. `eng.switchgear.bei.recall.0` (switchgear): "agree among themselves" is "shared sector rules".
- 59. `eng.switchgear.bei.recall.1` (switchgear): restates the definition ("can be dangerous").
- 64. `eng.gridops.chain.recall.1` (gridops): "crew on site, what is missing" is the key.
- 65. `eng.gridops.chain.recall.2` (gridops): "next designer" leads to "next job".
- 67. `eng.gridops.crews.recall.1` (gridops): "what must be at stake to overrule" is "real emergency".
- 72. `eng.gridops.assets.recall.3` (gridops): "pull against each other" is "balance", only in the key.
- 75. `eng.gridops.cmbasics.recall.4` (gridops): "at those moments without building" rules out two options and repeats "at peaks".
- 76. `eng.gridops.cmstudy.recall.0` (gridops): "looks ahead" is "expected peak".
- 93. `eng.fluids.pumpsystem.recall.0` (fluids): "each part passes on only a share" is "the product".
- 96. `eng.fluids.steamloss.recall.5` (fluids): "numbers at both ends" is the key.
- 97. `eng.fluids.audit.recall.0` (fluids): the hint is the formula in words.

No hint found that is false or says nothing, apart from the two doubts noted at 46 and 61.

## 3. Definitions

- Connection offer, Queue, Loading, MW, MWh, Head, Water hammer: true where they open (checked per opening for gridops, gridplanning, fluids), same claim in nl and en, and tappable in their own lesson. No replacement.
- MW and MWh still lead with the battery ("for a battery, ...") where they open for load flow, VOLL and queue numbers. Readable, because "Power, in megawatts" comes first.
- Missed by the builder (older text): "a neat head" in `eng.fluids.recovery` (en) opens the pump term Head. Replacement below.

## 4. Sentences

- Safety: the only switchgear sentence change is "magnetisch veld" to "magneetveld". Gridops changes "offer" to "connection offer". No warning weakened.
- `eng.fluids.steamloss#r5` en: "What is the best way to find out?" narrows the stem. Two distractors (larger boiler, lower pressure) are then no way to find out, so they drop out, and nl still asks "Wat is de beste aanpak?". Replacement below.
- transformers procurement en: "The delivery time ... works like the delivery time of a spare part" is circular. Replacement below.
- switchgear hint en 43: "its first top" is not English. Replacement below.
- Left as they are: "shared infrastructure outlook" (a little stiff), and the two film-quoted points that still open VOLL and Aftoppen (reverted on purpose; they need a film rebuild).

## Replacements

`src/content/courses/eng/power.en.js`

- Old: `Compare what the motor does in each case, and where the pressure that nobody needs ends up.`
- New: `Both give the same 70% flow. Ask how each one gets there, and what the motor is doing meanwhile.`
- Old: `Think of each part passing on only a share of what it receives. What is left after three such steps?`
- New: `Try it with 100 units going in. Follow them through the three parts one by one, then compare with the pump alone.`
- Old: `Read the three words of the name. It is about one thing the motor can then no longer deliver.`
- New: `Ask what a drive can change with its own electronics, without any extra switch or brake.`

`src/content/courses/eng/power.nl.js`

- Old: `Vergelijk wat de motor in beide gevallen doet, en waar de druk blijft die niemand nodig heeft.`
- New: `Beide geven dezelfde 70% debiet. Vraag je af hoe elk daar komt, en wat de motor intussen doet.`
- Old: `Bedenk dat elk onderdeel maar een deel doorgeeft van wat het krijgt. Wat blijft er na drie van die stappen over?`
- New: `Stop er in gedachten 100 in. Volg die één voor één door de drie onderdelen en vergelijk dan met de pomp alleen.`
- Old: `Lees de drie woorden van de naam. Het gaat om één ding dat de motor dan niet meer kan leveren.`
- New: `Vraag je af wat een regelaar met zijn eigen elektronica kan veranderen, zonder extra schakelaar of rem.`

`src/content/courses/eng/gridbasics.en.js`

- Old: `Think about the trip from a wind farm to your socket. What has to change along the way, and which device does that?`
- New: `Think about the long distance between a wind farm and your socket. What makes it possible to move much power with little loss?`
- Old: `Think of a street at six o’clock: not every home reaches its own maximum then. What would a planner want to know about that?`
- New: `A planner knows the peak of every single home. Why may he not just add them up for one cable?`
- Old: `Someone has to make up the extra 60 MWh that nobody announced. Who had announced the other figure?`
- New: `The grid must balance at every moment, so the extra 60 MWh comes from somewhere. Think about what an announced figure is worth.`
- Old: `Think about where the power goes on a sunny afternoon, and what that does at the far end of a long cable.`
- New: `On a sunny afternoon many roofs send power into the street at once. What does that change on the cable?`

`src/content/courses/eng/gridbasics.nl.js`

- Old: `Denk aan de weg van een windpark naar je stopcontact. Wat moet er onderweg veranderen, en welk apparaat doet dat?`
- New: `Denk aan de lange weg van een windpark naar je stopcontact. Wat maakt het mogelijk veel vermogen met weinig verlies te vervoeren?`
- Old: `Denk aan een straat om zes uur: niet elk huis zit dan op zijn eigen maximum. Wat wil een planner daarover weten?`
- New: `Een planner kent de piek van elk huis apart. Waarom mag hij die voor één kabel niet zomaar optellen?`
- Old: `Iemand moet de 60 MWh bijleveren die niemand had aangekondigd. Wie had het andere getal opgegeven?`
- New: `Het net moet elk moment in balans zijn, dus die extra 60 MWh komt ergens vandaan. Bedenk wat een opgegeven getal waard is.`
- Old: `Denk na over waar de stroom op een zonnige middag heen gaat, en wat dat aan het eind van een lange kabel doet.`
- New: `Op een zonnige middag sturen veel daken tegelijk stroom de straat in. Wat verandert daardoor op de kabel?`

`src/content/courses/eng/transformers.en.js`

- Old: `Neither transformer is scrapped or bought. Think about what else you can change: where each one stands.`
- New: `The two differ in age and in how hard they work. How could that difference be put to use?`
- Old: `Think about which cables such a joint is needed for, for example when new cable meets a route from before the 1990s.`
- New: `Ask what would make this joint harder to make than an ordinary one. The word transition is your clue.`
- Old: `This test looks at the whole length at once, not at one spot. What could affect insulation along its length?`
- New: `Tan delta measures how much energy is lost in the material between conductor and screen. What would raise that loss?`
- Old: `The letters stand for distributed temperature sensing. Think about what a fibre along the whole route gives that one sensor cannot.`
- New: `What limits this heavily loaded route, and where along it could that be worst?`
- Old: `A loss goes on for decades while the price is paid once. What must happen to a kW before the two can be added?`
- New: `The buyer wants one amount to compare two offers. Besides the purchase price, what will each transformer cost him?`
- Old: `Picture a cable fault somewhere in the ring. How could the homes beyond it get power again before the repair?`
- New: `Picture the ring as a loop that is open in one place. When could it help to move that opening?`
- Old: `Think of a street that is dug up once. What else could be done while it is open?`
- New: `List what a job at a station costs besides the transformer itself. How could a programme save on that?`
- Old: `What could go wrong with a liquid-filled transformer next to people, and to the soil if it leaks?`
- New: `Look at where this transformer stands. Which risks weigh more there than in a field far from buildings?`
- Old: `It works like the delivery time of a spare part: the longer it is,`
- New: `It works as with any spare part: the longer it takes to arrive,`

`src/content/courses/eng/transformers.nl.js`

- Old: `Er wordt niets gesloopt of gekocht. Bedenk wat je dan nog kunt veranderen: waar elk van de twee staat.`
- New: `De twee verschillen in leeftijd en in hoe zwaar ze belast zijn. Hoe zou je dat verschil kunnen benutten?`
- Old: `Bedenk voor welke kabels zo’n mof nodig is, bijvoorbeeld als nieuwe kabel op een tracé van vóór de jaren negentig komt.`
- New: `Vraag je af wat deze mof lastiger te monteren maakt dan een gewone. Het woord overgang helpt je.`
- Old: `Deze test kijkt naar de hele lengte tegelijk, niet naar één plek. Wat kan isolatie over de hele lengte aantasten?`
- New: `Tan delta meet hoeveel energie verloren gaat in het materiaal tussen geleider en scherm. Wat zou dat verlies verhogen?`
- Old: `De letters staan voor distributed temperature sensing. Bedenk wat een vezel langs het hele tracé geeft dat één sensor niet kan.`
- New: `Wat begrenst dit zwaar belaste tracé, en waar erlangs kan dat het ergst zijn?`
- Old: `Een verlies loopt tientallen jaren, de prijs betaal je één keer. Wat moet er met een kW gebeuren voordat je die twee kunt optellen?`
- New: `De inkoper wil één bedrag om twee offertes te vergelijken. Wat kost elke transformator hem nog naast de aankoopprijs?`
- Old: `Stel je een kabelfout voor ergens in de ring. Hoe krijgen de huizen erachter weer stroom vóór de reparatie?`
- New: `Zie de ring als een lus die op één plek open staat. Wanneer zou het helpen die opening te verplaatsen?`
- Old: `Denk aan een straat die één keer open gaat. Wat kan er nog meer gebeuren zolang hij open is?`
- New: `Zet op een rij wat een klus aan een station kost naast de transformator zelf. Hoe kan een programma daarop besparen?`
- Old: `Wat kan er misgaan met een vloeistofgevulde transformator vlak bij mensen, en met de bodem als hij lekt?`
- New: `Kijk waar deze transformator staat. Welke risico’s wegen daar zwaarder dan in een weiland ver van gebouwen?`

`src/content/courses/eng/switchgear.en.js`

- Old: `A breaker cannot judge the current itself. Which device watches the current and gives orders?`
- New: `Think about how the breaker gets to know that there is a fault in a cable far from its contacts.`
- Old: `The equipment must stand a bit more than the voltage the network normally runs at. Which standard value sits just above 10 kV?`
- New: `A network voltage is never perfectly constant. What does that mean for what the equipment must be built for?`
- Old: `Think of what a street station must connect: the cable coming in, the cable going on, and the homes.`
- New: `Start from the name, ring main unit. What must such a unit do for the ring, and what for the street?`
- Old: `List what still has to work during a long outage, and what has to happen once more at the very end of it.`
- New: `Ask what in the station depends on this battery, and in which situation it gets no help from elsewhere.`
- Old: `The fault is silent: nothing happens until a trip is needed. What in the path from relay to breaker could cause that?`
- New: `Look at the name: a circuit is being watched. What can go wrong with a circuit without anyone noticing?`
- Old: `The letters stand for global warming potential. A potential is given against a reference gas: which one do you know?`
- New: `Think about why SF6 is being phased out, and what a leaked kilo does long after the leak.`
- Old: `Think of what a small electronic device and the person testing it can safely handle.`
- New: `What would have to be built into a relay, and into its cabinet, to take 10 kV directly?`
- Old: `Think about where a returning voltage should go, on any of the three phases.`
- New: `It is fitted after the voltage is proven gone. What must happen if voltage comes back anyway while people are working?`
- Old: `Compare it with the other currents on the plate, which last only a second or an instant.`
- New: `The nameplate belongs to the equipment, not to its settings. What limits it on an ordinary day without a fault?`
- Old: `The gas insulates much better than air. What does that do to the distances needed inside?`
- New: `Think about what stops live parts from flashing over, and what changes when that material gets better.`
- Old: `Think of the steps a crew would otherwise do by hand after a fault, and who does them now.`
- New: `Think of what a crew has to do before the lights are back on, long before the damaged cable is repaired.`
- Old: `Two relays see the same fault. Which one should act, and what must the other one do meanwhile?`
- New: `How much of the feeder goes dark for a fault at the far end? That depends on which relay opens.`
- Old: `NEN standards apply to every company. What would the grid operators still want to agree among themselves?`
- New: `NEN standards are general. What is then still open for a contractor who works for several grid operators?`
- Old: `Look for the choice where someone does something to the installation that could cause danger.`
- New: `Picture each action as it is carried out. Where is the person, and what happens to them if it goes wrong?`
- Old: `What happens to its first top, and to the current the contacts must break?`
- New: `What happens to its first swing, and to the current the contacts must break?`

`src/content/courses/eng/switchgear.nl.js`

- Old: `Een schakelaar kan de stroom niet zelf beoordelen. Welk apparaat houdt de stroom in de gaten en geeft opdrachten?`
- New: `Bedenk hoe de schakelaar te weten komt dat er ver van zijn contacten een kabelfout is.`
- Old: `De apparatuur moet iets meer aankunnen dan de spanning waarop het net gewoonlijk draait. Welke normwaarde ligt net boven 10 kV?`
- New: `De spanning van een net is nooit precies constant. Wat betekent dat voor waarop de apparatuur gebouwd moet zijn?`
- Old: `Bedenk wat een netstation moet verbinden: de kabel die binnenkomt, de kabel die doorloopt, en de woningen.`
- New: `Begin bij de naam, ring main unit. Wat moet zo’n kast voor de ring doen, en wat voor de straat?`
- Old: `Zet op een rij wat tijdens een lange uitval moet blijven werken, en wat helemaal aan het eind nog een keer moet gebeuren.`
- New: `Vraag je af wat in het station van deze batterij afhangt, en in welke situatie hij nergens hulp van krijgt.`
- Old: `De fout is stil: je merkt niets tot er uitgeschakeld moet worden. Wat in de weg van relais naar schakelaar kan dat veroorzaken?`
- New: `Kijk naar de naam: er wordt een circuit bewaakt. Wat kan er met een circuit misgaan zonder dat iemand het merkt?`
- Old: `De letters staan voor global warming potential. Zo’n potentieel geef je ten opzichte van een referentiegas: welk ken je?`
- New: `Bedenk waarom SF6 wordt uitgefaseerd, en wat een weggelekte kilo nog lang na het lek doet.`
- Old: `Bedenk wat een klein elektronisch apparaat en de monteur die het test veilig aankunnen.`
- New: `Wat zou er in een relais en zijn kast nodig zijn om 10 kV rechtstreeks aan te kunnen?`
- Old: `Bedenk waar een terugkerende spanning heen moet, op elk van de drie fasen.`
- New: `Hij komt erop nadat is vastgesteld dat er geen spanning staat. Wat moet er gebeuren als er tóch spanning terugkomt?`
- Old: `Vergelijk het met de andere stromen op de plaat, die maar een seconde of een ogenblik duren.`
- New: `De typeplaat hoort bij het apparaat, niet bij de instellingen. Wat begrenst het op een gewone dag zonder fout?`
- Old: `Het gas isoleert veel beter dan lucht. Wat doet dat met de afstanden die binnenin nodig zijn?`
- New: `Bedenk wat voorkomt dat delen onder spanning overslaan, en wat er verandert als dat materiaal beter wordt.`
- Old: `Denk aan de stappen die een ploeg anders met de hand doet na een storing, en wie ze nu doet.`
- New: `Bedenk wat een ploeg moet doen voordat het licht weer brandt, lang voordat de kapotte kabel hersteld is.`
- Old: `Twee relais zien dezelfde fout. Welk moet handelen, en wat moet het andere intussen doen?`
- New: `Hoeveel van de streng wordt donker bij een fout aan het eind? Dat hangt af van welk relais opent.`
- Old: `NEN-normen gelden voor elk bedrijf. Wat willen de netbeheerders onderling nog afspreken?`
- New: `NEN-normen zijn algemeen. Wat ligt er dan nog open voor een aannemer die voor meerdere netbeheerders werkt?`
- Old: `Zoek de keuze waarbij iemand iets aan de installatie doet dat gevaar kan opleveren.`
- New: `Stel je elke handeling voor. Waar staat de persoon, en wat gebeurt er met hem als het misgaat?`

`src/content/courses/eng/gridops.en.js`

- Old: `Before that date there was one fixed number for everyone. Think about what a law can say instead of a number.`
- New: `Think about how different a house and a large factory are, and what that means for one rule for both.`
- Old: `Can an operator be held to a date while there is nothing to deliver over that connection?`
- New: `Separate two things: the cable to the site and the right to use power over it. What does the term wait for here?`
- Old: `Follow the work: first take the voltage away, then make sure it cannot come back. What must you know before touching?`
- New: `Walk through it as the person who will touch the cable. Which step only makes sense after another one is done?`
- Old: `Think about two things: how simple a fault is to find and clear with one path, and what you have if that path breaks.`
- New: `Picture the ring closed: what would a relay see during a fault? Then ask why it is still built as a ring.`
- Old: `One figure counts how often, the other how long. Which of the two moved here?`
- New: `SAIDI is SAIFI times CAIDI. Work out what that does here, and check each option against it.`
- Old: `Many customers are too small to join alone. What could a go-between do for them?`
- New: `CSP stands for congestion service provider. Think about who such a provider works for, and what it does in the market.`
- Old: `With redispatch you wait to see who bids. What changes when you have signed something beforehand?`
- New: `It is the day before a cold peak. With redispatch alone, what is the control room still unsure of?`
- Old: `At that moment too much is fed in. Which way must the customer’s use move, and does the contract have to be a one-way street?`
- New: `First work out what would relieve a grid with too much fed into it. Then check each option against that.`
- Old: `Picture a crew on site in the morning. What could be missing that someone could have checked at a desk?`
- New: `The name says something is checked for being ready. Ask what, and who suffers if it is not.`
- Old: `Ask what the next designer looks at before starting, and where that information comes from.`
- New: `As-built means recording what was really done. Who relies on that record later?`
- Old: `Others have built their week on this plan. What would have to be at stake to overrule that?`
- New: `Why is a plan frozen at all, and what is lost if every better idea can still change it?`
- Old: `An asset lasts decades. Think of which things pull against each other when you decide about it.`
- New: `Think of what the organisation wants from its assets, and what that asks of one decision about one asset.`
- Old: `The grid is only full at some moments. Which option does something about those moments without building?`
- New: `Think about when the grid is actually full, and what could be changed at exactly that time.`
- Old: `The operator looks ahead. What will load the station later, although it does not today?`
- New: `Think of a restaurant with few guests tonight but every table booked. What does the owner tell someone without a booking?`

`src/content/courses/eng/gridops.nl.js`

- Old: `Vóór die datum gold voor iedereen één vast getal. Bedenk wat een wet in plaats van een getal kan zeggen.`
- New: `Bedenk hoe verschillend een huis en een grote fabriek zijn, en wat dat betekent voor één regel voor allebei.`
- Old: `Kan een netbeheerder aan een datum gehouden worden als er niets over die aansluiting te leveren valt?`
- New: `Houd twee dingen uit elkaar: de kabel naar het terrein en het recht om er stroom over te gebruiken. Waarop wacht de termijn hier?`
- Old: `Volg het werk: eerst de spanning eraf, dan zorgen dat hij niet terug kan komen. Wat moet je weten voor je iets aanraakt?`
- New: `Loop het door als degene die de kabel gaat aanraken. Welke stap heeft pas zin nadat een andere is gedaan?`
- Old: `Denk aan twee dingen: hoe eenvoudig een fout te vinden is met één weg, en wat je hebt als die weg breekt.`
- New: `Stel je de ring gesloten voor: wat ziet een relais dan bij een fout? En waarom is het dan toch een ring?`
- Old: `Het ene cijfer telt hoe vaak, het andere hoe lang. Welk van de twee is hier veranderd?`
- New: `SAIDI is SAIFI maal CAIDI. Ga na wat dat hier doet, en houd elke optie ernaast.`
- Old: `Veel klanten zijn te klein om zelf mee te doen. Wat kan een tussenpartij voor hen doen?`
- New: `CSP staat voor congestion service provider. Bedenk voor wie zo’n dienstverlener werkt, en wat hij op de markt doet.`
- Old: `Bij redispatch wacht je af wie er biedt. Wat verandert er als je van tevoren iets hebt getekend?`
- New: `Het is een dag voor een koude piek. Waar is de regelkamer met alleen redispatch nog onzeker over?`
- Old: `Op dat moment wordt er te veel ingevoed. Welke kant moet het gebruik van de klant op, en hoeft het contract eenrichtingsverkeer te zijn?`
- New: `Ga eerst na wat een net met te veel invoeding ontlast. Houd daar dan elke optie naast.`
- Old: `Stel je een ploeg voor die ’s ochtends op locatie staat. Wat kan ontbreken dat iemand vanaf een bureau had kunnen nakijken?`
- New: `De naam zegt dat wordt nagegaan of iets gereed is. Vraag je af wat, en wie er last van heeft als dat niet zo is.`
- Old: `Vraag je af waar de volgende ontwerper naar kijkt voor hij begint, en waar die informatie vandaan komt.`
- New: `Revisie legt vast wat er echt is gebouwd. Wie vertrouwt daar later op?`
- Old: `Anderen hebben hun week op dit plan gebouwd. Wat moet er op het spel staan om dat te doorbreken?`
- New: `Waarom wordt een plan bevroren, en wat gaat er verloren als elk beter idee het nog mag veranderen?`
- Old: `Een asset gaat tientallen jaren mee. Bedenk welke dingen tegen elkaar in trekken als je erover beslist.`
- New: `Bedenk wat de organisatie van haar assets wil, en wat dat vraagt van één besluit over één asset.`
- Old: `Het net is alleen op sommige momenten vol. Welke optie doet iets aan die momenten zonder te bouwen?`
- New: `Bedenk wanneer het net echt vol is, en wat je precies op dat moment zou kunnen veranderen.`
- Old: `De netbeheerder kijkt vooruit. Wat belast het station later, al doet het dat vandaag niet?`
- New: `Denk aan een restaurant met weinig gasten maar elke tafel gereserveerd. Wat zegt de eigenaar tegen iemand zonder reservering?`

`src/content/courses/eng/gridplanning.en.js`

- Old: `The future can go several ways. What would you still be glad to have done, whichever way it goes?`
- New: `The plan has several scenarios. What is a planner afraid of after spending money on a measure?`
- Old: `GOPACS is a shared market platform. Think of what grid operators need to buy when one area is too full.`
- New: `GOPACS is something the grid operators share. Which problem can they only solve with help from market parties?`

`src/content/courses/eng/gridplanning.nl.js`

- Old: `De toekomst kan verschillende kanten op. Van welke stap heb je geen spijt, welke kant het ook op gaat?`
- New: `Het plan heeft meerdere scenario’s. Waar is een planner bang voor nadat hij geld aan een maatregel heeft uitgegeven?`
- Old: `GOPACS is een gezamenlijk handelsplatform. Bedenk wat netbeheerders moeten kopen als één gebied te vol is.`
- New: `GOPACS is iets wat de netbeheerders delen. Welk probleem kunnen ze alleen met hulp van marktpartijen oplossen?`

`src/content/courses/eng/fluids.en.js`

- Old: `Think of how sweat cools your skin. What happens in the tower that takes far more heat than warming the air?`
- New: `The air in the tower takes up only a little heat by getting warmer. What else can it take up?`
- Old: `Each part passes on only a share of the power it receives. What is left after three such steps?`
- New: `Try it with round numbers: feed 100 units of electricity in and follow them through each part.`
- Old: `To find where something disappears, you need numbers at both ends. Which of them are missing here?`
- New: `Ask for each option what you would really know afterwards that you do not know now.`
- Old: `Payback time asks how many years the savings need to earn back what you spent.`
- New: `Try it on the two amounts in the question: which sum gives a number of years that makes sense?`
- Old: `What is the best way to find out?`
- New: `What is the best way to go about it?`
- Old: `you have the lowest cost for a neat head.`
- New: `you have the lowest cost for looking neat.`

`src/content/courses/eng/fluids.nl.js`

- Old: `Denk aan hoe zweet je huid koelt. Wat gebeurt er in de toren dat veel meer warmte opneemt dan lucht opwarmen?`
- New: `De lucht in de toren neemt maar weinig warmte op door zelf warmer te worden. Wat kan hij nog meer opnemen?`
- Old: `Elk onderdeel geeft maar een deel door van het vermogen dat het krijgt. Wat blijft er over na drie van die stappen?`
- New: `Probeer het met ronde getallen: stop er 100 eenheden stroom in en volg die door elk onderdeel.`
- Old: `Om te vinden waar iets verdwijnt heb je cijfers aan beide kanten nodig. Welke ontbreken hier?`
- New: `Vraag bij elke optie wat je daarna echt weet dat je nu niet weet.`
- Old: `De terugverdientijd vraagt hoeveel jaar de besparingen nodig hebben om terug te verdienen wat je uitgaf.`
- New: `Probeer het met de twee bedragen uit de vraag: welke bewerking geeft een aantal jaren dat kan kloppen?`
