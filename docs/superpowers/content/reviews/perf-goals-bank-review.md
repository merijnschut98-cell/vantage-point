# Review: practice test draft perf.goals (48 items)

Reviewed 23 Dec 2026, worktree `.claude/worktrees/goals-bank`, commit c6643558. Drafts were not edited. All replacements below were applied to a copy in `/tmp/claude-0/s/442179695426/scratchpad/review-goals-bank/` (`patch.mjs`, `check2.mjs`): `checkBank` gives 0 errors, `lintBank` and `lintQuestion` give 0 findings in nl and en, nl and en have the same shape, and no key is clearly the longest or shortest. Warnings: no `num` item (as before) and, new, no `gap` item (b19). Key positions of the mc and best items become 9, 8, 9, 8.

## Verdict

Fix first. No key contradicts its lesson and no quote fails, but too many items can be answered without the lesson, five are lesson questions in other clothes, and the select-all keys follow a visible pattern. 18 Important points.

## Own answers against the key

Not a blind test: the files show the keys (another agent answers blind). I tried to defend every wrong option instead. A second answer can be argued in b22 (the video and the bonus do show support), b40 (steps 1 and 2 can be swapped) and b46 (watching the work need not come last).

## The author's doubts

| Item | Judgement |
|---|---|
| b19 word bank | Do not keep. It is also `deming` practice 0 ("count late orders differently" is "distorting the data"). Replace (I13). |
| b20 against `deming` recall 3 | Same rule, old item, accepted by the proposal. One distractor change makes it test both conditions (m10). |
| b17 against `ogsmrun` recall 4 and `hoshin` practice 0 | Acceptable: other traps. Minor (m8). |
| b38 against `okrstretch` practice 1 | Acceptable: it asks for the action, the card reads signs. No change. |
| b46 against `wigfit` recall 3 | Different enough, but the order is not sound (I17). |
| b3, b4, b21 friendly or careful key | Yes, visible in all three (I6, I7, I9). b5 too (I8). |
| b7 and b16 | No wrong option is right. b7 has straw options (I12), b16 marks its keys by wording (I10). |
| b41 to b48 | b45 puts "promises that people make for themselves" under research (I16). The others present advice as method, which is fine. |
| Eight select-all of 48 | Acceptable on a phone (short options), if each wrong option is a near miss and the key positions vary. |
| One `best` item | Right. No other item has an honest second best that is now marked wrong. |

## Important

### I1. The select-all keys follow "every other option"

The practice test shows options in the order of the file: `ui/practicetest.js` calls `renderQuiz` without `series`, so nothing is reshuffled. Keys are at 1,3 (b7, b33, b48), 1,3,5 (b16, b30, b43), 1,3,4 (b45) and 2,4 (b22). After two such items a learner ticks the odd options. The replacements below give b7 2,5; b16 1,4,5; b19 2,4; b22 3,4; b30 2,3,6; b33 1,4; b43 2,5; b45 3,4,6. b48 becomes mc. Keep this spread if you word something differently.

### I2. b43 is `wigrun` recall 0 in other clothes

That question asks how to choose a WIG. Its key ("if the rest stays put, what matters most") is b43's third key, and its three wrong options (hours it takes now, another team's goal, what gets done without effort) are b43's three wrong options. Replace with the other half of the level: what counts as a promise in the session. `wigrun` recall 3 covers only the vague one and the handed-out one; the whirlwind trap is new. Change the `execution` 2 aim and traps in the blueprint ("test a proposed WIG" becomes "tell a promise from daily work and from a good intention").

**b43 replacement**

nl
- q: Een inpakteam heeft de WIG: meer zendingen compleet de deur uit. Welke toezeggingen horen in de wekelijkse sessie? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. “Ik maak vóór vrijdag het vakantierooster voor de zomer.”
  2. * “Ik tel dinsdag met Kim twintig dozen na voor ze dichtgaan.”
  3. “Ik let deze week nog wat beter op de complete zendingen.”
  4. “De teamleider geeft mij wel een taak voor deze week.”
  5. * “Ik vraag donderdag het magazijn waarom scharnieren opraken.”
- why: Ieder kiest zelf een of twee dingen voor deze week die het bord het meest bewegen. Het vakantierooster beweegt de WIG niet, beter opletten is niet na te gaan en een uitgedeelde taak is geen eigen toezegging.
- source: perf.goals.wigrun, quote: welke een of twee dingen kan ik deze week doen die het bord het meest bewegen?

en
- q: A packing team has the WIG: more shipments leave complete. Which promises belong in the weekly session? Select all that apply.
- options, in this order (* = key):
  1. “Before Friday I will draw up the holiday rota for the summer.”
  2. * “On Tuesday Kim and I recount twenty boxes before they close.”
  3. “This week I will pay even closer attention to complete shipments.”
  4. “The team leader will surely give me a task for this week.”
  5. * “On Thursday I ask the warehouse why hinges run out.”
- why: Each person chooses one or two things for this week that will move the board most. The holiday rota does not move the WIG, paying attention cannot be checked and a task handed out is no promise of your own.
- source: perf.goals.wigrun, quote: what one or two things can I do this week that will move the board most?


### I3. b48 is `wiglast` recall 2 in other clothes

Same key (someone coaches the leader and a date to decide) and same traps (you chair until you leave, a director takes part). Replace with the green boards of the worked example as a new case. Change the `execution` 4 aim in the blueprint ("hand the rhythm over" becomes "read green boards next to a lag that does not move").

**b48 replacement**

nl
- kind: mc (drop `kind: 'all'` and `answers`)
- q: Een distributiebedrijf werkt een jaar met 4DX. De teamborden staan op groen, maar er gaan niet minder zendingen te laat weg. De directeur wil uitrollen naar een tweede hal. Wat doe je eerst?
- options, in this order (* = key):
  1. Uitrollen, want groene borden tonen dat de teams hun acties doen
  2. De teams een derde WIG geven, gericht op de late zendingen
  3. De directeur wekelijks de borden laten nalopen op valse groene scores
  4. * Nagaan of rood melden veilig is en of de acties nog iets doen
- why: Groene borden naast een achterlopend cijfer dat niet beweegt zeggen dat er iets niet klopt: de telling, de veiligheid om rood te melden of de gok zelf. Zoek dat eerst uit. Uitrollen kopieert het, en meer WIG’s of toezicht van boven maken het erger.
- source: perf.goals.wiglast, quote: Kijk eerst naar de achterlopende cijfers achter de groene borden.

en
- kind: mc (drop `kind: 'all'` and `answers`)
- q: A distribution firm has worked with 4DX for a year. The team boards are green, but no fewer shipments leave late. The director wants to roll out to a second hall. What do you do first?
- options, in this order (* = key):
  1. Roll out, as green boards show that the teams do their actions
  2. Give the teams a third WIG, aimed at the late shipments
  3. Have the director go through the boards weekly for false greens
  4. * Check that reporting red is safe and that the actions still work
- why: Green boards next to a lag measure that does not move say that something is off: the count, the safety of reporting red, or the bet itself. Find that out first. Rolling out copies it, and more WIGs or checks from above make it worse.
- source: perf.goals.wiglast, quote: Look first at the lag measures behind the green boards.


### I4. b6 is `linesight` recall 1 in other clothes

That question asks which answer shows line of sight; the key is the "if we do X, then fewer orders go out late" sentence, against the poster and the board. b6 has the same key form, and it is the only "then ... so ..." answer. Replace with the downward reading, which no lesson question asks.

**b6 replacement**

nl
- q: In een wasserij kan iedereen zeggen waarom het sorteren om tien uur moet starten: dan krijgen de afdelingen op tijd linnen. Hoe dat starten om tien uur gaat lukken, weet niemand. Wat ontbreekt?
- options, in this order (* = key):
  1. * De lijn omlaag: een doel of actie voor hoe het sorteren op tijd start
  2. De lijn omhoog: wat het op tijd sorteren de afdelingen oplevert
  3. Een streefwaarde: het tijdstip waarop het sorteren moet beginnen
  4. Zichtlijn: mensen weten niet wat hun werk aan het geheel bijdraagt
- why: Een cascade lees je in twee richtingen. Omhoog beantwoordt waarom je het doet, en dat kunnen ze hier. Omlaag beantwoordt hoe je er komt: welk doel of welke actie zorgt dat het sorteren om tien uur start. Het tijdstip is al bekend.

en
- q: In a laundry everyone can say why sorting must start at ten: then the wards get their linen on time. How that ten o’clock start will be reached, nobody knows. What is missing?
- options, in this order (* = key):
  1. * The line downwards: a goal or action for how sorting starts on time
  2. The line upwards: what sorting on time brings to the wards
  3. A target: the time at which sorting is supposed to start
  4. Line of sight: people do not know what their work adds to the whole
- why: A cascade is read in two directions. Upwards answers why you do it, and they can do that here. Downwards answers how you get there: which goal or action makes sorting start at ten. The time is already known.


### I5. b31 is `ogsmtest` recall 3 and `okrpay` practice 2, and only the key has a caveat

"The parts have research, the whole does not" is the key of both, and "many large firms use it" is the trap of both. The match keeps the blueprint aim (say precisely which part has research) without a key that stands out.

**b31 replacement**

nl
- kind: match (match; drop options, answer)
- q: Een controller vraagt wat er onder de OGSM van het team ligt. Koppel elk onderdeel aan wat je er eerlijk over zegt.
- pairs:
  - Specifieke doelen met terugkoppeling -> Daar is onderzoek voor
  - De OGSM-pagina als geheel -> Geen getoetste studie gevonden
  - Hooguit vijf strategieën -> Advies van de auteurs
  - Grote bedrijven werken ermee -> Zegt dat het populair is
- why: Onderzoek steunt specifieke doelen met commitment en terugkoppeling, niet de pagina als geheel. De grens van vijf is advies van de auteurs, en veel gebruikers maken een methode populair, niet bewezen.

en
- kind: match (match; drop options, answer)
- q: A controller asks what lies under the team’s OGSM. Match each part to what you can honestly say about it.
- pairs:
  - Specific goals with feedback -> There is research for this
  - The OGSM page as a whole -> No reviewed study was found
  - At most five strategies -> Advice from the authors
  - Large firms work with it -> Says that it is popular
- why: Research supports specific goals with commitment and feedback, not the page as a whole. The limit of five is the authors’ advice, and many users make a method popular, not proven.


### I6. b3: the key is the card sentence and the rest are straw

"Kies wat voorgaat ... een ondergrens" is the lesson sentence, and nobody would drop errors from the board or give half the team one goal.

**b3 replacement**

nl
- q: Een pickteam moet meer regels per uur halen én minder pickfouten maken. Sinds de start stijgt de snelheid en ook het aantal fouten. Wat stel je de teamleider voor?
- options, in this order (* = key):
  1. Houd beide even zwaar en kijk dagelijks welk van de twee achterloopt
  2. Tel een week pas als geslaagd wanneer beide streefwaarden gehaald zijn
  3. * Spreek af welk van de twee wijkt, en tot hoe ver het mag zakken
  4. Geef de pickers ook een eigen foutendoel naast het snelheidsdoel
- why: De twee doelen trekken aan elkaar, en dan kiezen mensen zelf, vaak wat het makkelijkst te tellen is. Kies wat voorgaat en maak van het andere een ondergrens. Vaker kijken, beide tegelijk eisen of er een doel bij zetten laat de keuze bij de picker.

en
- q: A picking team must reach more lines per hour and make fewer picking errors. Since the start, speed is up and so are the errors. What do you propose to the team leader?
- options, in this order (* = key):
  1. Keep both equally heavy and check daily which one is behind
  2. Count a week as good just when both targets have been met
  3. * Agree which of the two gives way, and how far it may slip
  4. Give the pickers a personal error goal next to the speed goal
- why: The two goals pull against each other, and then people choose for themselves, often what is easiest to count. Choose what comes first and turn the other into a floor. Looking more often, demanding both or adding a goal leaves the choice with the picker.


### I7. b4: only the key is about someone else

Three options are about your own score and one is helpful. The replacement gives a helpful-sounding wrong option and a key that does not sound friendly. It also moves away from `stretch` recall 3 ("nobody helps any more").

**b4 replacement**

nl
- q: Een keukenploeg heeft een teamdoel: maaltijden op tijd de deur uit. De chef wil daarnaast persoonlijke doelen. Welk persoonlijk doel helpt het teamdoel het meest?
- options, in this order (* = key):
  1. Vaker dan wie ook in de ploeg bij een collega bijspringen
  2. De snelste van de hele ploeg zijn op je eigen post
  3. * Je post zo klaarzetten dat de volgende op tijd verder kan
  4. Meer borden per uur maken dan je vorige maand deed
- why: Een persoonlijk doel helpt als het gericht is op je bijdrage aan de groep: de volgende kan op tijd verder. Het vaakst bijspringen klinkt behulpzaam, maar is weer een eigen score, net als het snelst zijn of je eigen aantal borden.

en
- q: A kitchen crew has a team goal: meals leaving on time. The chef also wants personal goals. Which personal goal helps the team goal most?
- options, in this order (* = key):
  1. Stepping in for a colleague more often than anyone else does
  2. Being the fastest of the whole crew at your own station
  3. * Setting up your station so the next person can go on in time
  4. Making more plates per hour than you did last month
- why: A personal goal helps when it is aimed at your contribution to the group: the next person can go on in time. Stepping in most often sounds helpful but is again a score of your own, like being fastest or your own plate count.


### I8. b5: only the key is balanced

"Agreed", "refuted, ignore it" and "then there are no effects" are all extremes; the learner picks the one that weighs. Now every option sounds measured.

**b5 replacement**

nl
- q: Een directeur heeft “Goals gone wild” gelezen en wil alle streefwaarden in de fabriek schrappen: “Doelen doen aantoonbaar kwaad.” Wat zeg je?
- options, in this order (* = key):
  1. “Er kwam een weerwoord. Houd de doelen dus en let goed op valsspelen.”
  2. * “Er kwam een weerwoord. Toets per doel de grip en de methode.”
  3. “Beide kanten hebben een punt: houd de doelen, maar zet ze lager.”
  4. “Eens, maar schrap ze een voor een en kijk of het resultaat zakt.”
- why: Het artikel noemt echte bijwerkingen, en Locke en Latham vonden de schade overdreven. Ken beide kanten. Of een doel helpt, hangt ervan af of mensen het resultaat in de hand hebben en de methode kennen. Scherper opletten of lager mikken verandert dat niet.

en
- q: A director has read “Goals gone wild” and wants to scrap the targets in the whole plant: “Goals do harm, it is shown.” What do you say?
- options, in this order (* = key):
  1. “A reply came. So keep the targets and watch closely for cheating.”
  2. * “A reply came. Test per goal the control and the method.”
  3. “Both sides have a point: keep the targets, but set them lower.”
  4. “Agreed, but drop them one by one and see whether results slip.”
- why: The paper names real side effects, and Locke and Latham held that the harm was overstated. Know both sides. Whether a goal helps depends on whether people control the result and know the method. Watching harder or aiming lower does not change that.


### I9. b21: the key is the card sentence and the only honest option

"Run catchball on the number" also contradicts the stem. Now two options refuse the word and two use it.

**b21 replacement**

nl
- q: Het concern legt een fabriek het doel én de werkwijze vast. De plantmanager wil de teamsessie toch “catchball” noemen. Wat raad je aan?
- options, in this order (* = key):
  1. Noem het catchball, en vraag de teams hoe ze zich erbij voelen
  2. Noem het geen catchball, en sla de sessie met de teams dus over
  3. Noem het catchball, en neem de twijfels van de teams mee naar het concern
  4. * Noem het geen catchball; licht het toe en vraag wat er gaat knellen
- why: Catchball vraagt ruimte: iets moet open zijn. Staan doel en middelen vast, zeg dan eerlijk dat het een opdracht is, ook als je twijfels mee omhoog neemt. De sessie overslaan hoeft niet: waar het gaat knellen is nuttig om te horen.

en
- q: Head office fixes both the goal and the way of working for a plant. The plant manager still wants to call the team session “catchball”. What do you advise?
- options, in this order (* = key):
  1. Call it catchball, and ask the teams how they feel about it
  2. Do not call it catchball, and so skip the session with the teams
  3. Call it catchball, and take the teams’ doubts up to head office
  4. * Do not call it catchball; explain it and ask where it will pinch
- why: Catchball needs room: something has to be open. If goal and means are fixed, say honestly that it is an instruction, even if you take doubts upwards. There is no need to skip the session: where it will pinch is worth hearing.


### I10. b16: the keys say "new", the wrong options say "as now"

Every key carries "new process", "new way" or "rebuilt"; the wrong ones carry "routes of today", "checklist", "already manages". The tone gives the answer.

**b16 replacement**

nl
- q: Een logistiek bedrijf werkt volgend jaar met hoshin kanri. Welke van deze horen bij de doorbraakdoelen? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. * Een klant in de helft van de tijd aansluiten, met een andere intake
  2. De bezorging bij de eerste poging op 94% houden, met de nieuwe busjes
  3. De nieuwe heftruckcontrole per dienst volgens de checklist blijven doen
  4. * 12% minder brandstof per pakket door de routes anders te plannen
  5. * Terugbetalen in twee in plaats van tien dagen
- why: Een doorbraakdoel vraagt dit jaar een echte verandering in hoe het werk gaat. Een niveau vasthouden of een controle blijven doen is dagelijkse sturing, ook als de busjes of de checklist nieuw zijn.

en
- q: A logistics company works with hoshin kanri next year. Which of these belong among the breakthrough objectives? Select all that apply.
- options, in this order (* = key):
  1. * Set up a customer in half the time, with a real change to intake
  2. Keep first-attempt delivery at 94%, now with the new vans
  3. Keep doing the new forklift check per shift, by the checklist
  4. * Cut fuel per parcel by 12% by planning routes another way
  5. * Bring refunds from ten working days down to two
- why: A breakthrough objective needs a real change in how the work is done this year. Holding a level or keeping up a check is daily management, even when the vans or the checklist are new.


### I11. b22: wrong options can be argued as right

A video to the whole site and a bonus on the goals do show that a director stands behind the cascade. The stem must ask what shows that it comes first, and the wrong options must be delegating or adding on top.

**b22 replacement**

nl
- q: Een vestigingsdirecteur vraagt waaraan de teams zullen merken dat de cascade voor hem echt voorgaat. Wat noem je? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. Hij stuurt maandelijks zijn assistent langs om de cijfers op te halen
  2. Hij licht de doelen toe in een videoboodschap aan de vestiging
  3. * Hij bespreekt de doelen maandelijks zelf in zijn eigen overleg
  4. * Hij stelt een ander project uit om tijd vrij te maken voor dit werk
  5. Hij vraagt de teams dit werk naast de lopende projecten te doen
- why: De vraag is wie aan de top er elke maand zelf naar vraagt, en wat die ervoor opgeeft. Een assistent sturen, een video of het werk erbovenop leggen laat niet zien dat dit voorgaat.

en
- q: A site director asks how the teams will notice that the cascade really comes first for him. What do you name? Select all that apply.
- options, in this order (* = key):
  1. He has his assistant collect the team figures monthly
  2. He explains the goals in a video message to the site
  3. * He discusses the goals himself monthly in his own meeting
  4. * He postpones another project to free up time for this work
  5. He asks the teams to do this work next to the running projects
- why: The question is who at the top asks about it himself every month, and what he gives up for it. Sending an assistant, a video or piling the work on top does not show that this comes first.


### I12. b7 and b30: straw options

b7: customer emails and the work survey have nothing to do with energy. b30: colours and typeface is a joke option (question standard 3), a letter to the directors is not far off.

**b7 replacement**

nl
- q: Een fabriek wil minder energie per ton product. Bij welke teamdoelen kan het team direct zeggen wat ze aan het fabrieksdoel doen? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. Het energiecijfer van de fabriek wekelijks op het teambord bespreken
  2. * Als team de ovendeur binnen twee minuten na het vullen sluiten
  3. Het team vóór juni de energietraining laten volgen
  4. Bij de machines van het team posters over energie ophangen
  5. * Persluchtlekken bij het eigen team binnen een week dichten
- why: Een dichte ovendeur en gedichte lekken besparen energie, dus de lijn omhoog is te zeggen. Een cijfer bespreken, een training volgen of posters ophangen is iets doen rond energie. Het zegt nog niet wat er in het werk minder verbruikt.

en
- q: A plant wants less energy per tonne of product. For which team goals can the team say directly what they do for the plant goal? Select all that apply.
- options, in this order (* = key):
  1. Discuss the plant’s energy figure at the team board weekly
  2. * As a team, close the oven door within two minutes of loading
  3. Have the team take the energy training before June
  4. Hang posters about energy at the team’s machines
  5. * Fix the air leaks in our own team’s area within a week
- why: A closed oven door and repaired leaks save energy, so the line upwards can be told. Discussing a figure, taking a training or hanging posters is doing something about energy. It does not yet say what uses less in the work.


**b30 replacement**

nl
- q: Een team rondt in januari zijn OGSM af. Wat spreek je vooraf af, zodat het geen poster wordt? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. Dat de regels op de pagina tot januari ongewijzigd blijven
  2. * Op welke momenten het team de cijfers van het dashboard bespreekt
  3. * Wie er bij die bespreking zitten en de cijfers meebrengen
  4. Dat de pagina zichtbaar in de teamruimte komt te hangen
  5. Dat de teamleden de pagina in januari ondertekenen
  6. * Wat er bij zo’n bespreking aan de pagina veranderd mag worden
- why: Spreek af wanneer het dashboard wordt besproken, door wie en wat mag veranderen. Een bevroren pagina kun je niet bijsturen. Ophangen en ondertekenen laten de pagina zien, maar plannen geen enkel gesprek.

en
- q: A team finishes its OGSM in January. What do you agree beforehand, so that it does not become a poster? Select all that apply.
- options, in this order (* = key):
  1. That the lines on the page stay unchanged until next January
  2. * At which moments the team goes through the dashboard figures
  3. * Who sits in on that review and brings the figures along
  4. That the page will hang where people see it in the team room
  5. That the team members sign the page in January
  6. * What may be changed on the page at such a review
- why: Agree when the dashboard is reviewed, by whom and what may change. A frozen page cannot be steered. Hanging it up and signing it show the page, but plan no conversation at all.


### I13. b19: a gap with a word bank at Expert, and it is `deming` practice 0

The idea (a changed count is distorting the data) and the word stay. The level adds what you do when a figure lands exactly on target month after month. `deming` practice 1 lists that as a signal; what to do about it is not asked anywhere. Goal keeps three kinds. If the integrator wants the old item unchanged in idea and form, the least change is an mc "which of Joiner's three is this?", but that stays a recall question at Expert.

**b19 replacement**

nl
- kind: all (select all; drop text, accept, choices)
- q: Een pakketdepot laadde twee jaar lang rond 93% van de spoedpakketten op tijd. Sinds het doel van 97% meldt het zes maanden achter elkaar precies 97,0%. Wat doe je voor je het depot als voorbeeld stelt? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. De werkwijze van het depot alvast aan de andere depots doorgeven
  2. * Gaan kijken hoe en wanneer de laadtijd nu wordt geteld
  3. Het doel op 98% zetten om te zien of er nog ruimte in zit
  4. * Vragen wat er aan het werk zelf sinds het doel is veranderd
  5. De ploegleider zeggen dat zulke gelijke cijfers niet kunnen kloppen
- why: Maand na maand precies het doel halen is een sterke aanwijzing dat iemand de data vervormt: de telling verandert, het werk niet. Kijk hoe er geteld wordt en of het werk anders is, zonder een schuldige te zoeken. Kopiëren of het doel verhogen kan pas daarna.
- source: perf.goals.deming, quote: Dat laatste is een sterke aanwijzing dat iemand de data vervormt.

en
- kind: all (select all; drop text, accept, choices)
- q: For two years a parcel depot loaded about 93% of express parcels on time. Since the target of 97% it has reported exactly 97.0% six months running. What do you do before you hold the depot up as an example? Select all that apply.
- options, in this order (* = key):
  1. Pass the depot’s way of working on to the other depots right away
  2. * Go and see how and when the loading time is now counted
  3. Set the target at 98% to see whether there is any room left
  4. * Ask what has changed in the work itself since the target came
  5. Tell the shift leader that such level figures cannot be true
- why: Meeting the target exactly month after month is a strong hint that someone is distorting the data: the counting changes, the work does not. See how it is counted and whether the work is different, without looking for a culprit. Copying or raising the target comes after that.
- source: perf.goals.deming, quote: That last one is a strong hint that someone is distorting the data.


### I14. b1: the key is the card sentence and the only one that names the maker

"As the maker of SMART wrote too" gives it away.

**b1 replacement**

nl
- q: Een teamleider in de zorg wil dat bewoners zich gehoord voelen. Haar chef zegt: “Geen getal, dus geen doel.” Wat raad je haar aan?
- options, in this order (* = key):
  1. “Tel de gesprekken met bewoners per week en maak van dat aantal het doel.”
  2. * “Houd het doel, en spreek af hoe je bij bewoners navraagt of het lukt.”
  3. “Zet er een datum en een eigenaar bij, dan is het alsnog meetbaar.”
  4. “Noem het voorlopig een wens, tot er een cijfer voor bestaat.”
- why: Doran schreef zelf dat niet elk doel op elk niveau in getallen hoeft. Je kunt het doel dus houden en bij de bewoners nagaan of het lukt. Een telling van gesprekken zegt niet of zij zich gehoord voelen, en een datum of eigenaar maakt nog niets meetbaar.

en
- q: A team leader in a care home wants residents to feel heard. Her boss says: “No number, so no goal.” What do you advise her?
- options, in this order (* = key):
  1. “Count the talks with residents per week and make that number the goal.”
  2. * “Keep the goal, and agree how you ask residents whether it works.”
  3. “Add a date and an owner to it, and then it becomes measurable as well.”
  4. “Call it a wish for now, until there is a number that goes with it.”
- why: Doran himself wrote that not every objective has to be quantified at every level. So you can keep the goal and ask the residents whether it works. A count of talks does not say whether they feel heard, and a date or an owner does not make anything measurable.


### I15. b36: the key asks for something the line already says

"From 12 to 3" states the direction, so "say which direction is good" reads as empty. The point of the card is that more reports may be what you want.

**b36 replacement**

nl
- options, in this order (* = key):
  1. Een daling van 12 naar 3 is te groot voor één kwartaal: kies 8
  2. * Zo loont minder melden: bij meldingen kan meer juist goed zijn
  3. Een kernresultaat moet omhoog gaan: maak er “meer ritten” van
  4. Meldingen door chauffeurs zijn een taak: zet ze in het actieplan
- why: Een cijfer over meldingen kan dalen omdat er minder schade is of omdat er minder wordt gemeld. Meer meldingen kan precies zijn wat je wilt. Zeg welke richting goed is, of tel de schade zelf.

en
- options, in this order (* = key):
  1. A drop from 12 to 3 is too big for one quarter: aim for 8 instead
  2. * This rewards reporting less: with reports, more may be what you want
  3. A key result has to go up: turn it into “more trips per driver”
  4. Reports by drivers are a task: move them into the action plan
- why: A count of reports can fall because there is less damage or because less gets reported. More reports may be exactly what you want. Say which direction is good, or count the damage itself.


### I16. b45: a key says research where the lesson says something else

The lesson's research sentence is about saying a commitment openly, not about choosing it yourself. "The names of the method in large letters" is a straw option; the length of the session is a real piece of advice without research.

**b45 replacement**

nl
- q: Een klant wil 4DX inkorten. Welke gewoontes houd je vast op grond van onderzoek naar doelen en voortgang? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. Een ranglijst van de mensen in het team op score
  2. Een sessie van hooguit twintig minuten
  3. * Een score die het team kan zien
  4. * Toezeggingen die ieder hardop tegen de anderen doet
  5. Een prijs voor het hoogste aantal controles
  6. * Een vast moment om terug te kijken
- why: Voortgang zichtbaar volgen, openlijk toezeggen en regelmatig terugkijken sluiten aan bij getoetste bevindingen. De duur van de sessie is advies van de auteurs. Een ranglijst richt de aandacht op de persoon, een prijs op een telling.

en
- q: A client wants to trim 4DX. Which habits do you keep, based on research on goals and progress? Select all that apply.
- options, in this order (* = key):
  1. A ranking of the people in the team by their score
  2. A session of at most twenty minutes
  3. * A score that the team can see
  4. * Promises that people make aloud to one another
  5. A prize for the highest number of checks
  6. * A fixed moment to look back
- why: Following progress where all can see it, promising openly and regular review match tested findings. The length of the session is the authors’ advice. A ranking turns attention to the person, a prize to a count.


### I17. b46: the last step need not be last, and the `why` overstates

The lesson says to read lead and lag side by side "and look at the work itself". The draft says to watch the floor only after the returns fail to fall; a plant manager looks in week one. Make the last step the verdict.

**b46 replacement**

nl
- items, in the right order:
  1. De controle starten en per week tellen hoe vaak ze is gedaan
  2. Vijf weken later de retouren van die eerste week binnenkrijgen
  3. De telling van toen naast die retouren leggen
  4. Dalen ze niet: besluiten of de gok op deze controle fout was
- why: Voorlopend en achterlopend lees je naast elkaar met de vertraging die je verwacht. Eerder vergelijken zegt niets. Naar het werk zelf kijk je ook tussendoor; het oordeel over de gok komt pas als de retouren er zijn.

en
- items, in the right order:
  1. Start the check and count each week how often it was done
  2. Five weeks later, receive the returns from that first week
  3. Set the count from back then next to those returns
  4. If they did not fall: decide whether the bet on this check was wrong
- why: Lead and lag are read side by side with the delay you expect. Comparing earlier says nothing. You look at the work itself along the way too; judging the bet comes only once the returns are in.


### I18. b40: steps 1 and 2 can be swapped

You can first check whether the KPIs and the daily board do the work, and then shrink. Tie step 2 to step 1.

**b40 replacement**

nl
- items, in the right order:
  1. Eerst OKR kleiner maken: één doel waar verandering nodig is
  2. Na een kwartaal klein draaien nagaan of KPI’s en dagbord dit werk al doen
  3. Zeggen welke korte lijst veranderingen OKR vervangt
  4. OKR openlijk afsluiten

en
- items, in the right order:
  1. First shrink OKR: one objective where change is needed
  2. After a quarter of the small set, check if KPIs and daily board do this
  3. Say which short list of changes takes the place of OKR
  4. End OKR openly


## Minor

### m1. b8: the key is the card sentence

**b8 replacement**

nl
- q: Onder een fabrieksdoel hangen drie teamdoelen. Elk heeft een niveau, een datum, een eigenaar en een aanpak. Wat controleer je nog als maker van de cascade?
- options, in this order (* = key):
  1. * Of de drie doelen samen genoeg zijn voor het fabrieksdoel
  2. Of de drie teams een even groot percentage hebben gekregen
  3. Of de drie teams hetzelfde aantal doelen hebben gekregen
  4. Of de teamdoelen voor maandag op de borden in de fabriek staan
- why: Elk doel kan op zich kloppen terwijl de som tekortschiet. Tel op of de teamdoelen samen het doel erboven halen; een tekort betekent dat iets niet gedekt is. Gelijke percentages of aantallen zeggen daar niets over.

en
- q: Three team goals hang under a plant goal. Each has a level, a date, an owner and means. What do you still check as the maker of the cascade?
- options, in this order (* = key):
  1. * Whether the three goals together are enough for the plant goal
  2. Whether the three teams were given an equally large percentage
  3. Whether the three teams were given the same number of goals
  4. Whether the team goals are on the plant’s boards before Monday
- why: Each goal can be sound on its own while the sum falls short. Add up whether the team goals together reach the goal above; a shortfall means something is not covered. Equal percentages or counts tell you nothing about that.


### m2. b9: only the key has a named person in sales, and "het best" on an mc item

Close to `translate` recall 0; the second half now sits on a wrong option too.

**b9 replacement**

nl
- q: Het nachtteam van een bakkerij wil minder deeg weggooien. Veel komt door late bestelwijzigingen van verkoop. Hoe schrijf je dit teamdoel?
- options, in this order (* = key):
  1. Een doel op al het weggegooide deeg, plus een naam bij verkoop
  2. * Een doel op het deeg dat het team zelf verspilt, plus een naam bij verkoop
  3. Een doel voor het nachtteam om de wijzigingen van verkoop te halveren
  4. Geen doel voor het nachtteam, omdat verkoop de bestellingen wijzigt

en
- q: A bakery’s night team wants to throw away less dough. Much of it comes from late order changes by sales. How do you write this team goal?
- options, in this order (* = key):
  1. A goal on the total dough thrown away, plus a named person in sales
  2. * A goal on the dough the team itself wastes, plus a named person in sales
  3. A goal for the night team to halve the order changes that sales makes
  4. No goal for the night team, because sales is the one changing the orders


### m3. b10: "no start level and no date" also fits two other drafts

"Minder file" and "10% minder storingen" have no date either. "Een echt" needs "één".

**b10 replacement**

nl
- pairs:
  - “Van 9 naar 5 uur file per week, voor juni” -> Het team kan er zelf niets aan doen
  - “Elke ploeg 10% minder storingen, voor juni” -> Het negeert waar het probleem zit
  - “Negen doelen, elk met niveau en datum” -> Te veel om er één echt te bewegen
  - “Uitval naar 3%” -> Onbekend vanaf waar en voor wanneer

en
- pairs:
  - “From 9 to 5 hours in traffic a week, by June” -> The team can do nothing about it
  - “Every crew 10% fewer faults, by June” -> It ignores where the problem sits
  - “Nine goals, each with a level and a date” -> Too many to really move any one
  - “Scrap down to 3%” -> No start level and no date given


### m4. b12: only the key uses the stem's "ervoor staat"

**b12 replacement**

nl
- options, in this order (* = key):
  1. Houd het bij het hele team, want gedeeld eigenaarschap houdt iedereen scherp
  2. Zet de opdrachtgever als wie ervoor staat, want die ruimt obstakels op
  3. Geef ieder teamlid een eigen deel van de 15% als persoonlijk doel
  4. * Noem één persoon die ervoor staat, en laat het team het werk delen

en
- options, in this order (* = key):
  1. Leave it with the whole team, as shared ownership keeps everyone sharp
  2. Name the sponsor as who answers for it, as they can clear the way
  3. Give the members a slice of the 15% apiece as personal targets
  4. * Name one person who answers for it, and let the team share the work


### m5. b14: the weeks are out of order on screen

**b14 replacement**

nl
- options, in this order (* = key):
  1. Week 1, met 93%
  2. Week 2, met 90%
  3. * Week 3, met 87%
  4. Week 4, met 94%

en
- options, in this order (* = key):
  1. Week 1, at 93%
  2. Week 2, at 90%
  3. * Week 3, at 87%
  4. Week 4, at 94%


### m6. b15: stiff last question

Only the last sentence of `q`. nl: "Bij welk team is een te mooi cijfer het waarschijnlijkst?" en: "At which team is an overstated figure most likely?"

### m7. b28: "Die koppelingen dienen meer afdelingen" is stiff

**b28 replacement**

nl
- q: Een zelfstandig team van acht monteurs wil een X-matrix, omdat de plantmanager er ook een heeft. Wat zeg je?
- options, in this order (* = key):
  1. * “Die koppelt doelen over afdelingen heen; jullie kunnen met minder.”
  2. “Prima, hetzelfde blad als de plantmanager houdt de lijn zichtbaar.”
  3. “Prima, maar vul eerst de meerjarendoelen van het team in.”
  4. “Niet doen, een X-matrix is bedoeld voor teams die een storing zoeken.”
- why: De X-matrix koppelt meerjaren- en jaardoelen, prioriteiten, cijfers en eigenaren, en past bij een fabriek die al over meerdere afdelingen doorvertaalt. Voor één team zijn het vooral extra vakjes. Voor een onbekende storing is er de A3.

en
- options, in this order (* = key):
  1. * “It links goals across departments; your team can do with less.”
  2. “Fine, the same sheet as the plant manager keeps the line visible.”
  3. “Fine, but first fill in the long-term goals of the team on it.”
  4. “Don’t, an X-matrix is meant for teams that are hunting a fault.”


### m8. b17: only the key has a measure and an owner

**b17 replacement**

nl
- options, in this order (* = key):
  1. Het blijft een actie van de plantmanager, die het doel bezit
  2. Het wordt een tweede doel van de fabriek, met cijfer en eigenaar
  3. * Het wordt een doel van het utiliteitenteam, met cijfer en eigenaar
  4. Het gaat naar engineering van het concern, buiten de fabriek

en
- options, in this order (* = key):
  1. It stays an action of the plant manager, who owns the objective
  2. It becomes a second objective of the plant, with measure and owner
  3. * It becomes an objective of the utilities team, with measure and owner
  4. It goes to group engineering, which works outside this plant


### m9. b18: only the key says "openly"

**b18 replacement**

nl
- options, in this order (* = key):
  1. Tot de levering extra handcontroles inzetten en het plan zo laten
  2. * In het maandoverleg het middel of de planning openlijk aanpassen
  3. Het doel openlijk uit de X-matrix halen tot de scanners er zijn
  4. Het plan laten staan en de jaarevaluatie afwachten voor meer bewijs

en
- options, in this order (* = key):
  1. Add manual checks until they arrive and leave the plan as it is
  2. * Change the means or the timing openly in the monthly review
  3. Openly take the objective off the X-matrix until the scanners arrive
  4. Leave the plan as it is and wait for the year-end review for proof


### m10. b20: test control and method, not control alone

**b20 replacement**

nl
- options, in this order (* = key):
  1. Een planner met een goede methode, maar leveranciers bepalen de uitkomst
  2. Een inpakker die zelf het tempo bepaalt, maar niet weet hoe het sneller kan
  3. * Een inpakker die zelf het tempo bepaalt, met een bewezen methode
  4. Een servicemedewerker met een vast script, wier score van productfouten afhangt
- why: Een moeilijk doel helpt als iemand het resultaat in de hand heeft én de methode bekend is. De planner en de servicemedewerker hebben de uitkomst niet in de hand, en de inpakker die niet weet hoe het sneller kan, mist de methode.

en
- options, in this order (* = key):
  1. A planner with a good method, where suppliers decide the outcome
  2. A packer who sets their own pace but does not know how to go faster
  3. * A packer who sets their own pace and has a proven method
  4. A service agent with a set script, whose score hangs on product faults
- why: A hard goal helps when someone controls the result and the method is known. The planner and the service agent do not control the outcome, and the packer who does not know how to go faster lacks the method.


### m11. b33: "keep the figures from the team" is a straw option

**b33 replacement**

nl
- q: Een team begint met een OKR per kwartaal. Wat hoort bij die cyclus? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. * Aan het begin een paar kernresultaten kiezen
  2. De taken van het kwartaal als extra kernresultaten toevoegen
  3. De kernresultaten wekelijks opnieuw formuleren
  4. * Aan het eind terugkijken wat is gehaald en wat meegaat
  5. De kernresultaten in de beoordeling van de teamleden zetten
- why: Je kiest aan het begin een paar kernresultaten en kijkt aan het eind terug: wat hebben we gehaald en wat nemen we mee. Taken horen in het actieplan, wekelijks herschrijven haalt het doel weg en de score is geen beoordeling van mensen.

en
- q: A team starts with an OKR per quarter. What belongs to that cycle? Select all that apply.
- options, in this order (* = key):
  1. * Choosing a few key results at the start of the quarter
  2. Adding the tasks of the quarter as extra key results
  3. Writing the key results anew at the start of a week
  4. * Looking back at the end on what was reached and what moves on
  5. Putting the key results into the appraisal of the team members
- why: You choose a few key results at the start and look back at the end: what did we reach and what do we take along. Tasks go in the action plan, rewriting weekly takes the target away, and the score is no appraisal of people.


### m12. b37: "zakte weg" reads as "went down", which for damage is good; and the figure never left the board

The lesson keeps delivery, safety and quality figures on the board even when they are in an OKR.

**b37 replacement**

nl
- q: Het schadecijfer van een inpakteam liep op en werd tijdelijk een kernresultaat. De nieuwe werkwijze houdt nu een kwartaal stand. Wat doe je met het cijfer?
- options, in this order (* = key):
  1. Als kernresultaat houden en het niveau per kwartaal aanscherpen
  2. Van het bord halen, want het doel is nu gehaald
  3. * Weer als gewone KPI bewaken, en de volgende verandering kiezen
  4. Als toegezegd kernresultaat houden voor de rest van het jaar

en
- q: A packing team’s damage rate got worse and became a key result for a while. The new way of working has now held for a quarter. What do you do with the figure?
- options, in this order (* = key):
  1. Keep it as a key result and tighten the level quarterly
  2. Take it off the board, since the goal has now been met
  3. * Watch it as an ordinary KPI again, and pick the next change
  4. Keep it as a committed key result for the rest of the year


### m13. b41: three of four open with agreement, only the key says no

**b41 replacement**

nl
- options, in this order (* = key):
  1. “Goed plan: de taken van het team krijgen een eigen voorlopend cijfer op het bord.”
  2. * “4DX beschermt één verbetering; het gewone werk houdt zijn eigen opvolging.”
  3. “Liever niet: 4DX is voor een doel waarvan niemand de oorzaak kent.”
  4. “4DX neemt het dagelijkse werk over, dus de andere overleggen kunnen weg.”

en
- options, in this order (* = key):
  1. “Good plan: the tasks of the team get lead measures of their own.”
  2. * “4DX protects one improvement; daily work keeps its own follow-up.”
  3. “Better not: 4DX is meant for a goal whose cause nobody knows yet.”
  4. “4DX takes over the daily work, so the other meetings can be dropped.”


### m14. b44: the second board is no candidate for an empty board

**b44 replacement**

nl
- options, in this order (* = key):
  1. Een groter scherm dat de leider voor het team vanaf zijn bureau vult
  2. Een wekelijks rapport over het bord aan de manager
  3. * Afspreken wie het bord wanneer gaat bijwerken
  4. Uitleg aan de ploeg over wat voorlopende cijfers zijn
- why: Het team tekent het bord en noemt wie het wanneer bijwerkt. Zonder die afspraak vult niemand het in, ook niet na meer uitleg. Een scherm van de leider of een rapport maakt er een bord voor anderen van.

en
- options, in this order (* = key):
  1. A larger screen that the leader fills for the team from his desk
  2. A weekly report about the board to the manager
  3. * Agreeing who updates the board, and when
  4. An explanation to the crew of what lead measures are
- why: The team draws the board and names who updates it and when. Without that agreement nobody fills it in, not even after more explanation. A screen run by the leader or a report makes it a board for others.


### m15. b47: the key stops nothing and is the only one without "WIG"

**b47 replacement**

nl
- q: In de WIG-sessie meldt een monteur dat de afscherming van een zaag loszit. De teamleider wil er een derde WIG van maken. Wat zeg je?
- options, in this order (* = key):
  1. * “Geen WIG van maken: zaag stil, en nu de chef op de vloer erbij.”
  2. “Zet het als derde WIG op het bord, dan krijgt het wekelijks aandacht.”
  3. “Geen WIG van maken: noteer het voor het dagoverleg en ga door.”
  4. “Vervang de zwakste van de twee WIG’s door deze afscherming.”
- why: Een losse afscherming kan iemand verwonden. De zaag gaat stil en je meldt het direct aan de chef op de vloer. Het wordt geen WIG, en het wacht ook niet op het dagoverleg.

en
- q: In the WIG session a mechanic reports that the guard on a saw is loose. The team leader wants to make it a third WIG. What do you say?
- options, in this order (* = key):
  1. * “No WIG for this: stop the saw and get the floor supervisor now.”
  2. “Put it on the board as a third WIG, so it gets weekly attention.”
  3. “No WIG for this: note it for the daily meeting and carry on.”
  4. “Replace the weaker of the two WIGs with this guard problem.”
- why: A loose guard can hurt someone. The saw stops and you tell the floor supervisor at once. It does not become a WIG, and it does not wait for the daily meeting either.


### m16. b29: the `why` drops "specific", and the English stumbles

nl: "Goal-setting onderzoek vindt dat specifieke, moeilijke doelen helpen als mensen erachter staan, het kunnen en terugkoppeling krijgen. Elk van die vier kan los ontbreken, ook op een nette pagina." en: "Goal-setting research finds that specific, hard goals help when people accept them, can reach them and get feedback. Any one of the four can be missing on its own, even on a neat page."

### m17. Still close to a card, no change needed

b26 (key is the `ogsmrun` card), b27 (`ogsmtest` pre and `ogsmrun` recall 4), b35, b37 and b39 (each recalls one card sentence; b39 at Expert weighs little).

### m18. Coverage, for a later round

No item asks whether a Strategy is a choice (the authors' test, or an activity posing as a Strategy), which is the main misuse of OGSM. None weighs two departments' goals that clash (`ownership` Expert). `okrpay` has no item on pay or on OKR as theatre. The lesson questions cover all of these.

## Checked and found in order

- **Old items b11 to b20.** The quotes stand word for word in the new lessons, nl and en (validator). The idea is kept in all ten; b19's form changes (I13). b15's rewrite is right: a team that reports a miss has not overstated, and it fits `targets` at Werkkennis, whose first part teaches the experiment.
- **b18.** The runner-up is defensible as containment and the `why` says where it fails.
- **Other banks.** No item with the same key and traps in `pm.perform` (old `targets` items aside), `perf.behaviour` or `perf.rhythm`.
- **Language.** nl and en say the same, apart from "As a team" in the first option of b7 (solved by I12). Stems and options are short enough for a phone.
- **Calculations and open questions.** No calculation item; after I13 no typed or gap item.

## For the integrator

- `bank.README.md` and `bank.blueprint.js`: update the kinds (33 mc, 1 best, 8 select-all, 3 order, 3 match, no gap), the b19 and b20 rows, the closest pairs, and the blueprint cells `execution` 2 and 4.
- The proposal calls b19 a gap. It becomes a select-all; decide whether that is allowed under the same number (the full id changes anyway with the new lesson).
- The pattern in I1 can also exist in banks already live or waiting: the test never reorders options. A one-line check of select-all key positions per bank, or shuffling in the test, is worth a separate task.
- `npm test` and the browser suites were not run.

## Re-review 1

Reviewed 23 Dec 2026, fix commit fc4f0776. Drafts were not edited. All replacements below were tried in `/tmp/claude-0/s/442179695426/scratchpad/review-goals-bank/` (`rr1.py`, `check3.mjs`): `checkBank` gives 0 errors, `lintBank` and `lintQuestion` 0 findings in nl and en, same shape, mc and best key positions stay 9,8,9,8, select-all keys stay where they are. Each Old line is a whole string in the draft; where it is a right answer it stands twice (in `options` and in `answers`), replace both.

### Verdict

Approved with small texts: two Important items (b45, b43) and one Minor (b16). Apply R1 to R3 as written.

### The first review's findings

All Important and Minor points are in, in nl and en (compared by script with the proposed texts; every difference is one of the listed deviations). m17 and m18 asked for no change.

| Deviation | View |
|---|---|
| b9 | Accept: “contact person” reads better, both first options now carry it. |
| b13 | Accept: asking the team first is a real trap (acceptance), and still skips the question why. |
| b15 | Accept: the month is over, so C has met the target and only D is near it. |
| b16 | Accept the set: a level 12% below the best year ever cannot be reached with today’s way of working, and the maintenance line is daily management. Small texts in R3. |
| b20 | Accept: clearer than “whose score hangs on”, key length within the margin. |
| b24 | Accept: “both readings become Strategies” still leaves the word unagreed, and the stem asks what comes first. |
| b25 | Accept: names and a date on the wrong lines, each still fails on one point of the card. |
| b27 | Accept. |
| b35 | Accept. |
| b36 | Accept: one defensible answer, quote and key agree. |
| b43 | Accept the direction; option C is not safe (R2). |
| b45 | Accept the comparison per person (the lesson teaches that attention to the person can lower performance, and one’s own progress is a different thing). Reject the limit of two goals (R1). |
| b22 not changed | Accept: a video is one message, the stem and the lesson ask who asks every month and what they give up. |

b19 as a select-all does test the old idea at Expert: a target that arrives without a method, a figure that lands exactly on it, look at the counting (data) and at the work (method). The first key stays close to the card “go and see how the figure is counted”; the second key and the three wrong actions make it more than recall. No change.

No changed item has both the trap and the key of a recall, pre, practice, situation or term card, or of another item. b43 reuses two lines of the worked example (R2).

### R1. b45: the limit of two goals can be defended as research (Important)

The `stretch` lesson teaches, with research, that people with many goals drop some and that two hard goals can pull against each other. A learner can tick “a limit of two goals” on that ground and is marked wrong. Use advice of the authors that no lesson ties to research. The `why` follows.

- **nl** b45
  - Old: `Een grens van twee doelen voor het team tegelijk`
  - New: `De vier disciplines voor het team in de volgorde van het boek`
  - Old: `Voortgang zichtbaar volgen, openlijk toezeggen en regelmatig terugkijken sluiten aan bij getoetste bevindingen. De duur van de sessie en de grens van twee zijn advies van de auteurs. Scores per persoon vergelijken richt de aandacht op de persoon in plaats van op de taak.`
  - New: `Voortgang zichtbaar volgen, openlijk toezeggen en regelmatig terugkijken sluiten aan bij getoetste bevindingen. De duur van de sessie en de volgorde van de disciplines zijn advies van de auteurs. Scores per persoon vergelijken richt de aandacht op de persoon in plaats van op de taak.`
- **en** b45
  - Old: `A limit of two goals for the team at the same time`
  - New: `The four disciplines for the team in the order of the book`
  - Old: `Following progress where all can see it, promising openly and regular review match tested findings. The length of the session and the limit of two are the authors’ advice. Comparing scores per person turns attention to the person instead of the task.`
  - New: `Following progress where all can see it, promising openly and regular review match tested findings. The length of the session and the order of the disciplines are the authors’ advice. Comparing scores per person turns attention to the person instead of the task.`

### R2. b43: option C is a promise by the lesson’s own words (Important)

`wigrun` recall 3 explains that “a promise is a specific result”. “This week I make sure the shipments from my table are complete” is a specific result, one’s own, for this week and checkable. Make C the goal itself, said about everyone. Also, the holiday rota and the question about hinges are the worked example word for word, so memory answers two of the five: other rota, other part, other department.

- **nl** b43
  - Old: `“Ik maak vóór vrijdag het vakantierooster voor de zomer.”`
  - New: `“Ik maak vóór vrijdag het nieuwe schoonmaakrooster voor de hal.”`
  - Old: `“Ik zorg deze week dat de zendingen van mijn tafel compleet zijn.”`
  - New: `“Deze week gaan er van ons meer zendingen compleet de deur uit.”`
  - Old: `“Ik vraag donderdag het magazijn waarom scharnieren opraken.”`
  - New: `“Ik vraag donderdag de inkoop waarom de handleidingen opraken.”`
  - Old: `Ieder kiest zelf een of twee dingen voor deze week die het bord het meest bewegen. Het vakantierooster beweegt de WIG niet. Complete zendingen zijn het resultaat en zeggen niet wat je doet. Een uitgedeelde taak is geen eigen toezegging.`
  - New: `Ieder kiest zelf een of twee dingen voor deze week die het bord het meest bewegen. Het schoonmaakrooster beweegt de WIG niet. Meer complete zendingen is de WIG zelf en zegt niet wat jij doet. Een uitgedeelde taak is geen eigen toezegging.`
- **en** b43
  - Old: `“Before Friday I will draw up the holiday rota for the summer.”`
  - New: `“Before Friday I will draw up the new cleaning rota for the hall.”`
  - Old: `“This week I make sure the shipments from my table are complete.”`
  - New: `“This week more of our shipments will leave the hall complete.”`
  - Old: `“On Thursday I ask the warehouse why hinges run out.”`
  - New: `“On Thursday I ask purchasing why the manuals run out.”`
  - Old: `Each person chooses one or two things for this week that will move the board most. The holiday rota does not move the WIG. Complete shipments are the result and do not say what you do. A task handed out is no promise of your own.`
  - New: `Each person chooses one or two things for this week that will move the board most. The cleaning rota does not move the WIG. More complete shipments is the WIG itself and does not say what you do. A task handed out is no promise of your own.`

### R3. b16: nl and en differ, one stiff line, and the `why` does not say why the three are breakthroughs (Minor)

English option 1 speaks of work time, Dutch of lead time; “checked by the maintenance schedule” reads as if the schedule does the checking.

- **nl** b16
  - Old: `Terugbetalen in twee in plaats van tien dagen`
  - New: `Terugbetalen in twee in plaats van tien werkdagen`
  - Old: `Een doorbraakdoel vraagt dit jaar een echte verandering in hoe het werk gaat. Terugkeren naar het gewone niveau of onderhoud volgens schema is dagelijkse sturing, ook als de busjes nieuw zijn.`
  - New: `Een doorbraakdoel vraagt dit jaar een echte verandering in hoe het werk gaat: de helft van de tijd, beter dan het beste jaar of twee in plaats van tien dagen haal je niet door gewoon zo door te werken. Terugkeren naar het gewone niveau of onderhoud volgens schema is dagelijkse sturing, ook als de busjes nieuw zijn.`
- **en** b16
  - Old: `Halve the work time needed to set up a new customer`
  - New: `Set up a new customer in half the time it takes now`
  - Old: `Have the new vans checked by the maintenance schedule before summer`
  - New: `Service the new vans before summer, as the maintenance schedule says`
  - Old: `A breakthrough objective needs a real change in how the work is done this year. Returning to the usual level or servicing by schedule is daily management, even when the vans are new.`
  - New: `A breakthrough objective needs a real change in how the work is done this year: half the time, better than the best year or two days instead of ten will not come from working as today. Returning to the usual level or servicing by schedule is daily management, even when the vans are new.`
