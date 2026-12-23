# Review: practice test perf.behaviour (commit 3fc93f75)

Reviewed 23 Dec. Drafts not changed. Scope: `bank.{blueprint,nl,en,pictures}.js` and `bank.README.md`, against the three draft topics, the proposal (section 6), the writing checklist, the question standard, the chart writer notes, the banks of `pm.lead`, `pm.devops`, `eng.safety`, `pm.perform` and the draft banks of `perf.conversation`, `perf.variation`, `perf.data`. Numbers of recall and practice questions below count from 1.

## Verdict

Not ready to wire. Sound base, and the facts mostly hold, but four items repeat a lesson exercise, two scenes have a safety problem, and one taught idea is missing. 12 Important, 21 Minor. After the replacements: `checkBank` 0 errors (2 expected warnings: no num, no gap), lint 0 in nl and en, chart check clean, key positions 8, 9, 8, 8, no key clearly longest or shortest. 37 items: target 4/4/5/2, reward 3/3/3/2, red 3/3/3/2; 29 mc, 4 best, 2 all, 1 order, 1 match. Position numbers in the option lists are the order to store. The one-line text replacements for b1, b12, b16, b19, b24 and b30 (Minor) were not part of that script run.

## Blind test

All choice items were answered before the key was read, from the Dutch with options reshuffled. No answer differed from the key. Three hesitations: b19 (manager), b25 (the trial as second best; it is the `close`), b34 (at first left out the client's confidential adviser; the lesson lists all four).

## The points the author raised

- b7: yes, too close. Replaced (I2). b33: keep, fix the key (I6).
- b19: fair second, keep. b23: acceptable, small rewording.
- b27: yes, asking first is defensible, and the scene is a danger. Rewritten (I5).
- b11: yes, the mirror narrows the choice (I7).
- b5, b36, b18: shorter or clearer below.

## Old items (b5, b6, b9, b10, b11)

The tested idea is kept in all five. `best` to `mc` is right for b6 (a shorter stay is not a second sign) and b9 (the lesson rejects the fairer comparison). b11 rightly stays `best`; lower scores on an independent test is a better key than the old flat ones. `close` of b11 and b25 is acceptable as "Ook verdedigbaar"; b19 too.

## Research claims

Nothing goes beyond the lessons except small points in b26, b30 and b23. b16, b22 and the day-care based b15 claim no more than the studies. Respect: no item calls anyone a cheat in the key; the system gets the attention.

## Charts

The three were rendered at 320 px, nl and en, light and dark: no overlap, nothing outside the frame, no page scroll. All readable. b8: week 7 is not marked (axis shows 1 and 12), but only C gets worse from about the middle, so it stays answerable without giving the key away. b12: clear; the answer needs the two panels together. b7: the gap and peak are very clear; see I2.

## Coverage

Each topic and level tests its own new idea, except `target` level 3 (I12). `red` level 2 gains the "come back, also without news" rule. Not tested, and fine: Goodhart by name, the thank-you card study, an existing bonus and the trial without money (all asked in lessons).

## Important

### I1. b31: is `askred` recall 4 in other clothes

Recall: "Een inpakker belt je ... Je hebt hem al bedankt. Wat zeg je daarna?" with the key "Ik zeg het nu tegen je teamleider. Voor twee uur hoor je van mij." b31 has the same opening ("Je hebt hem bedankt"), the same two o'clock and the same two lines, split into two options. The author compared it with recall 4 only as "all about the hour after". The replacement tests the last step: you come back at the agreed time, also without news. It changes to `mc`: remove `kind: 'all'` and `answers`.

nl:
  - kind: (remove)
  - q: Je beloofde een heftruckchauffeur om elf uur te laten horen hoe het met zijn beschadigde lading staat. Het is bijna elf en er is nog niets besloten. Wat doe je?
  - options (in this order):
    1. Wachten tot er een besluit is, zodat hij meteen het hele verhaal hoort
    2. Zelf de knoop doorhakken, zodat je om elf uur iets hebt
    3. Hem vragen om zelf even bij de teamleider te gaan horen
    4. Om elf uur naar hem toe gaan en zeggen dat er nog niets is
  - answer: Om elf uur naar hem toe gaan en zeggen dat er nog niets is
  - answers: (remove)
  - why: Je zei wanneer hij iets zou horen, dus je komt dan terug, ook zonder nieuws. Besluiten is niet aan jou, en de vraag terugleggen breekt je afspraak.
  - source: perf.behaviour.askred, quote: wat er nu gebeurt, wie het van jou hoort en wanneer hij iets terughoort. En dan doe je dat.

en:
  - kind: (remove)
  - q: You promised a forklift driver to tell him at eleven how things stand with his damaged load. It is nearly eleven and nothing has been decided. What do you do?
  - options (in this order):
    1. Wait until there is a decision, so he hears the full story
    2. Cut the knot yourself, so you have something at eleven
    3. Ask him to go and check with the team leader himself
    4. Go to him at eleven and say that there is no decision yet
  - answer: Go to him at eleven and say that there is no decision yet
  - answers: (remove)
  - why: You said when he would hear something, so you come back then, news or not. Deciding is not yours, and handing the question back breaks your promise.
  - source: perf.behaviour.askred, quote: what happens now, who will hear it from you and when he hears back. And then you do it.

### I2. b7: is `gaming` practice 3 again

Same trap (a pile-up at a threshold), same key (ask on the floor how they get there) and two of the same three wrong options (report tampering, move the limit). Only a picture is new. The replacement keeps the chart and tests what the pile-up means: which way of working produces exactly this shape. It also fixes the data: the draft adds up to 96 days for "half a year".

Chart `perf.behaviour.test.chats`: x labels `['77', '78', '79', '80', '81', '82']`, values `[18, 4, 3, 47, 34, 20]` (126 days); title, series and axis unchanged.

nl:
  - q: Een helpdesk moet per dag 80% van de chats op tijd beantwoorden. De grafiek telt de dagen per score. Welke verklaring past het best bij dit beeld?
  - options (in this order):
    1. Op drukke dagen gaan de chats op volgorde van binnenkomst
    2. Een nieuwe zoekfunctie maakt sinds kort het antwoorden iets sneller
    3. Op rustige dagen is er voor een chat meestal wat meer tijd over
    4. Komt een dag net tekort, dan tellen lastige chats pas morgen mee
  - answer: Komt een dag net tekort, dan tellen lastige chats pas morgen mee
  - why: Er zijn weinig dagen net onder de 80 en veel erop. Dat past bij iets wat pas gebeurt als de 80 net niet gehaald wordt. De andere drie verklaren geen gat vlak onder de grens. Het blijft een vermoeden: ga het navragen.
  - source: perf.behaviour.gaming, quote: Werk of fouten net buiten de gemeten periode schuiven.

en:
  - q: A help desk has to answer 80% of chats in time each day. The chart counts the days per score. Which explanation fits this picture best?
  - options (in this order):
    1. On busy days the chats are taken in order of arrival
    2. A new search tool has lately made every answer a bit quicker
    3. On quiet days there is usually a bit more time for a chat
    4. If a day falls just short, hard chats only count the next day
  - answer: If a day falls just short, hard chats only count the next day
  - why: There are few days just under 80 and many on it. That fits something that only happens when 80 is just out of reach. The other three do not explain a gap right under the line. It is still a hunch: go and ask.
  - source: perf.behaviour.gaming, quote: Shifting work or faults just outside the measured period

### I3. b35: is `confidence` recall 3 again, and the stem gives the key

Recall 3 (team of three): "Ik noem je naam niet, maar met drie man raden ze het misschien", with the foil "Zonder naam weet niemand dat het van jou komt". b35 has the same key and foil. `blame` part "De leidinggevende in het midden" also says the key word for word, and "Ze is de enige teamleider daar" settles it without any lesson. The replacement spots the missing condition of a start with one team (Expert).

nl:
  - q: In een bedrijf dat rood straft, wil een teamleider met één ploeg beginnen: de reden naast elke gemiste dag, wie er helpt, en na zes weken terugkijken. Wat mist er vooral?
  - options (in this order):
    1. Dat een gemiste dag tot op de oorzaak wordt uitgezocht
    2. Dat hij vooraf zegt niemand in de groep op rood aan te spreken
    3. Dat de andere ploegen het bord zien en ervan kunnen leren
    4. Dat er een grens komt voor het aantal rode dagen per week
  - answer: Dat hij vooraf zegt niemand in de groep op rood aan te spreken
  - why: Zonder die uitspraak weet de ploeg niet of melden veilig is. Eén gemiste dag start geen zoektocht, andere ploegen laten meekijken maakt er een schandpaal van, en een grens voor rood leert vooral groen te schrijven.
  - source: perf.behaviour.blame, quote: begin met één team en een leidinggevende die vooraf zegt wat er bij rood gebeurt

en:
  - q: At a firm that punishes red, a team leader wants to start with one crew: the reason next to each missed day, who helps, and a look back after six weeks. What is mainly missing?
  - options (in this order):
    1. That a missed day is traced right down to its cause
    2. That he says first that nobody is taken to task in the group
    3. That the other crews see the board and can learn from it
    4. That a limit is set on the number of red days per week
  - answer: That he says first that nobody is taken to task in the group
  - why: Without that statement the crew does not know whether reporting is safe. One missed day starts no search, letting other crews watch makes it a pillory, and a limit on red mainly teaches people to write green.
  - source: perf.behaviour.blame, quote: start with one team and a leader who says beforehand what happens at red

### I4. b17: repeats the `fine` situation and `bonusread` practice 2

The situation is "tien euro in de pot ... of je geld mag innen, vraag dat even aan HR"; practice 2 has the key "Zeggen dat HR dat weet en de vraag daar neerleggen". The replacement tests something the `fine` lesson teaches and nothing asks: the windscreen result came with work that was easy to count and redone in the fitter's own time. (Who may collect money stays covered by b24.)

nl:
  - q: Een aannemer wil timmerlieden per geplaatste deur gaan betalen. Hij wijst op het succes bij het autoruitenbedrijf. Welke vraag helpt het meest om te zien of dat hier opgaat?
  - options (in this order):
    1. Wie doet een scheve deur over, en in wiens tijd gebeurt dat?
    2. Vinden de timmerlieden het bedrag per deur hoog genoeg?
    3. Hoeveel deuren zet de snelste timmerman nu op een dag?
    4. Betalen andere aannemers in de buurt ook al per deur?
  - answer: Wie doet een scheve deur over, en in wiens tijd gebeurt dat?
  - why: Bij de autoruiten was het werk goed te tellen, en wie fout plaatste, deed het in eigen tijd over. Waar kwaliteit niet vanzelf bewaakt is, mag je die uitkomst niet verwachten.
  - source: perf.behaviour.fine, quote: wie een ruit fout plaatste, moest hem in eigen tijd overdoen

en:
  - q: A builder wants to pay carpenters per door fitted. He points to the success at the windscreen company. Which question helps most to see whether that applies here?
  - options (in this order):
    1. Who redoes a crooked door, and in whose time is that done?
    2. Do the carpenters think the sum per door is high enough?
    3. How many doors does the fastest carpenter now fit in a day?
    4. Do other builders in the area already pay per door as well?
  - answer: Who redoes a crooked door, and in whose time is that done?
  - why: With the windscreens the work was easy to count, and whoever fitted one badly redid it in their own time. Where quality is not guarded like that, you cannot expect the same result.
  - source: perf.behaviour.fine, quote: whoever fitted a windscreen badly had to redo it in his own time

### I5. b27: the scene is a danger, and the order of the two best answers is doubtful

A cold store door that is reported again and again can lock someone in. Then the right step is the supervisor on the floor, at once, and no option offers it (checklist 3, 13 and 17). Also, the lesson's own example for giving up is the question in option 2 ("Wat gebeurde er de vorige keer"), and you cannot look up "his report" before you know where it went. The new scene has no danger, and he has already said that he never heard back. Asking who he told stays as `close`: it helps, and the lesson accepts it as a start.

nl:
  - q: Een kaasmaker zegt: “Dat de planning te laat komt, meld ik al maanden. Ik hoor nooit iets terug. Ik begin er niet meer over.” Wat is de beste volgende stap?
  - options (in this order):
    1. Nagaan wat er met zijn meldingen gebeurde en hem dat laten horen
    2. Hem verzekeren dat niemand hem het melden kwalijk neemt
    3. Hem vragen het nog één keer te melden, nu op het formulier
    4. Hem vragen bij wie hij het de laatste keer heeft gemeld
  - answer: Nagaan wat er met zijn meldingen gebeurde en hem dat laten horen
  - close: Hem vragen bij wie hij het de laatste keer heeft gemeld
  - why: Hij is moedeloos: alleen merken dat er iets gebeurt en daarover horen, helpt. Geruststellen past bij angst, en nog eens melden zonder antwoord verandert niets. Vragen bij wie hij het meldde helpt je zoeken, maar verandert zelf nog niets.

en:
  - q: A cheese maker says: “I’ve been reporting for months that the plan arrives late. I never hear anything back. I won’t raise it again.” What is the best next step?
  - options (in this order):
    1. Find out what happened to his reports and let him hear it
    2. Assure him that nobody holds it against him to report it
    3. Ask him to report it one more time, now on the form
    4. Ask him who he reported it to the last time that he did
  - answer: Find out what happened to his reports and let him hear it
  - close: Ask him who he reported it to the last time that he did
  - why: He has given up: only seeing that something happens, and hearing about it, helps. Reassurance fits fear, and reporting again without an answer changes nothing. Asking who he told helps you look, but changes nothing by itself.

### I6. b33: one step is not safe enough

The scene is an acid leak, not an emergency stop (the emergency stop is `confidence` recall 5). Operator Milan is about to put a cloth on acid, and the key never says that he must stay off it; "mensen weghouden" can be read as bystanders only. The rest agrees with `confidence` (bhv, keep people away, repair nothing) and with `eng.safety` (anyone may stop unsafe work). The order project lead afterwards is right. It is close to recall 5 (danger, "do not tell"), but the emergency, the bhv and the distance are new: keep it.

nl:
  - options (in this order):
    1. Hem helpen het lek te dichten en het daarna samen melden
    2. Hem en anderen weghouden en bhv en chef waarschuwen
    3. Eerst je projectleider bellen en wachten op wat hij zegt
    4. Hem eerst vragen of zijn naam bij de melding erbij mag
  - answer: Hem en anderen weghouden en bhv en chef waarschuwen
  - why: Dit is een noodgeval: iemand kan gewond raken. Ook Milan blijft er met zijn doek vandaan. Zeg hem dat je waarschuwt. Zelf repareren, wachten of eerst over zijn naam praten kost tijd.

en:
  - options (in this order):
    1. Help him to stop the leak first and then report it together
    2. Keep him and others away and alert first aid and supervisor
    3. First phone your own project lead and wait for what he says
    4. First ask him whether his name may go with the report
  - answer: Keep him and others away and alert first aid and supervisor
  - why: This is an emergency: someone can get hurt. Milan too stays away with his cloth. Tell him you are raising the alarm. Repairing, waiting or talking about his name first costs time.

### I7. b11: the key and option 2 mirror each other

A learner sees "lower" against "higher" and knows the answer is one of the two. The key also does not say lower than what, and "ze" in the mirrored option can point to the teachers. Keep `best` and `close`: what teachers report is a fair second.

nl:
  - options (in this order):
    1. Docenten zeggen dat ze minder tijd geven aan de stof buiten het examen
    2. Het percentage geslaagden steeg hier veel sneller dan in de rest van het land
    3. Het examen viel dit jaar in heel het land iets makkelijker uit
    4. Op een onafhankelijke toets scoren leerlingen nu lager dan vroeger
  - answer: Op een onafhankelijke toets scoren leerlingen nu lager dan vroeger
  - why: Campbell voorspelt dat ook het werk zelf vervormt. Lagere scores op een onafhankelijke toets tonen dat leerlingen minder leerden, terwijl het cijfer steeg. Wat docenten zeggen wijst dezelfde kant op, maar laat nog niet zien wat het met leerlingen doet.

en:
  - options (in this order):
    1. Teachers say they give less time to topics outside the exam
    2. The pass rate here rose much faster than in the rest of the country
    3. The exam turned out a bit easier across the country this year
    4. On an independent test pupils now score lower than they used to
  - answer: On an independent test pupils now score lower than they used to
  - why: Campbell predicts that the work itself gets distorted too. Lower scores on an independent test show that pupils learned less while the number rose. What teachers say points the same way, but does not yet show what it does to pupils.

### I8. b21: unclear "hem", straw options, and the key is the card sentence

"De manager heeft hem vervangen. Wat raad je hem aan": the first "hem" is the printer, the second the manager. "Zie je hoe goed ik zorg?" and "Niets" are options nobody would pick. A printer that jams is also the `recognise` match pair. The new options are things a manager really says.

nl:
  - q: Een inpakploeg meldde vaak dat de sealmachine haperde. De manager heeft die laten vervangen en vraagt jou wat hij er het beste bij kan zeggen. Wat raad je aan?
  - options (in this order):
    1. “Met deze nieuwe machine kan de achterstand nu snel weg.”
    2. “De directie investeert in jullie, dat mag best gezegd.”
    3. “De technische dienst zag dat de oude versleten was.”
    4. “Jullie bleven het melden, daarom staat er nu een andere.”
  - answer: “Jullie bleven het melden, daarom staat er nu een andere.”
  - why: Zo zien mensen dat melden iets oplevert. De andere zinnen maken er een eis of reclame van, of geven de eer aan iemand anders.

en:
  - q: A packing crew often reported that the sealing machine kept jamming. The manager has had it replaced and asks you what he had best say with it. What do you advise?
  - options (in this order):
    1. “With this new machine the backlog can now go quickly.”
    2. “Management invests in you, and that may well be said.”
    3. “The maintenance team saw that the old one was worn out.”
    4. “You kept on reporting it, so now there is another one.”
  - answer: “You kept on reporting it, so now there is another one.”
  - why: This way people see that reporting gets results. The other lines turn it into a demand or self-praise, or give the credit to someone else.

### I9. b2: the key is the only careful answer and repeats the card

Two of the three wrong options are a flat "no" of the same kind, one is the foil of the `attention` pre question, and the key is the card sentence. The new set has a sure and a careful "no" and a sure "yes", so tone no longer picks it.

nl:
  - q: Een wasserij wil gevouwen lakens per uur op het bord, zonder geld eraan. De chef zegt: “Dan verandert er toch niets?” Wat antwoord je?
  - options (in this order):
    1. “Het kan wel iets verschuiven, al is dat minder goed bewezen.”
    2. “Klopt, zonder geld gebeurt er niets, dus hang het gerust op.”
    3. “Er verschuift zeker iets, want dat is ook zonder geld bewezen.”
    4. “Waarschijnlijk niet, al is dat zonder geld minder goed onderzocht.”
  - answer: “Het kan wel iets verschuiven, al is dat minder goed bewezen.”
  - why: Zonder geld kan de aandacht ook verschuiven, maar het hoeft niet: het sterkste onderzoek gaat over werk met geld eraan. “Niets” en “zeker” zeggen allebei meer dan je weet.

en:
  - q: A laundry wants folded sheets per hour on the board, with no money on it. The boss says: “So nothing will change, right?” What do you answer?
  - options (in this order):
    1. “Something may well shift, though that is less well proven.”
    2. “Right, without money nothing happens, so put it up if you like.”
    3. “Something is sure to shift, as that is proven without money too.”
    4. “Probably not, though this is less well studied without money.”
  - answer: “Something may well shift, though that is less well proven.”
  - why: Attention can shift without money too, but it need not: the strongest research is on work with money on it. “Nothing” and “sure” both claim more than you know.

### I10. b3: stem plus card give the answer

The boss says it can wait, and the card says "Kun je dat missen, prima". The replacement asks to tell apart what can and cannot be missed.

nl:
  - q: Een drukkerij gaat orders per dag tellen. Drukkers verwachten minder tijd voor twee dingen: oude proefdrukken ordenen en melden dat inkt bijna op is. De chef kan het eerste missen, het tweede niet. Wat adviseer je?
  - options (in this order):
    1. Starten en afspreken hoe je het melden van inkt in de gaten houdt
    2. Wachten met tellen tot iemand anders beide taken heeft overgenomen
    3. Starten en voor allebei de taken een eigen cijfer op het bord zetten
    4. Starten, want de drukkers weten dat inkt melden bij het werk hoort
  - answer: Starten en afspreken hoe je het melden van inkt in de gaten houdt
  - why: Wat je kunt missen, laat je gaan. Voor wat je niet kunt missen, spreek je af hoe je het in de gaten houdt. Soms is zelf kijken al genoeg.

en:
  - q: A print shop is going to count orders per day. The printers expect less time for two things: sorting old proofs and reporting that ink is running low. The boss can do without the first, not the second. What do you advise?
  - options (in this order):
    1. Start, and agree how you will keep an eye on the ink reports
    2. Hold off counting orders until someone else has taken over those two tasks
    3. Start, and put a separate number on the board for those two tasks
    4. Start, as the printers know that reporting ink is part of the job
  - answer: Start, and agree how you will keep an eye on the ink reports
  - why: What you can do without, you let go. For what you cannot, you agree how to keep an eye on it. Sometimes looking yourself is enough.

### I11. b28: two straw options in a select-all

"Zelf beslissen dat de klant nu gebeld moet worden" and "Buiten de teamleider om" announce that they are wrong. The new two are things a helpful junior would really do.

nl:
  - options (in this order):
    1. Hem onder vier ogen vragen wat het lastig maakt
    2. Zelf de teamleider vertellen dat de tekening later komt
    3. Samen bekijken wat de teamleider moet weten
    4. Met hem doorwerken en het pas melden als ze af is
    5. Meegaan als hij het aan de teamleider vertelt
  - why: Jij kunt vragen, meedenken en meegaan. Zelf melden neemt zijn besluit over, en wachten tot de tekening af is kost tijd waarin de teamleider nog iets had kunnen doen.

en:
  - options (in this order):
    1. Ask him in private what makes it hard to say
    2. Tell the team leader yourself that the drawing will be late
    3. Look together at what the team leader needs to know
    4. Work on with him and report it when it is finished
    5. Go along when he tells the team leader
  - why: You can ask, think along and go with him. Reporting it yourself takes over his decision, and waiting until the drawing is done costs time in which the team leader could still have acted.

### I12. b37: coverage: nothing tests learning against judging

`target` level 3 teaches three things: the work itself suffers, do not reward reports, and choose beforehand whether a number is for learning or for judging (Austin, and it is in the blueprint aim). No item asks the third. b9 to b12 split two on reports and two on worse work. Add one item (37 in total), away from `campbell` practice 3 (downtime minutes and HR).

nl:
  - new item: topic target, level 3, mc
  - q: Een werkplaatschef vraagt je de lassers te vertellen dat hun zelf gevonden lasfouten alleen om van te leren worden geteld. In januari wil hij ze in de beoordeling zetten. Wat doe je?
  - options (in this order):
    1. Het zeggen, en in januari uitleggen dat de plannen veranderd zijn
    2. Dat niet zeggen, en vragen of het echt buiten de beoordeling kan
    3. Het zeggen, want dan beginnen de lassers er eerlijker mee
    4. Niets over het doel zeggen en de fouten gewoon laten tellen
  - answer: Dat niet zeggen, en vragen of het echt buiten de beoordeling kan
  - why: “Alleen om te leren” zeg je alleen als het klopt. Komt het cijfer later toch in de beoordeling, dan gelooft niemand je de volgende keer. Zwijgen over het doel verzwijgt hetzelfde.
  - source: perf.behaviour.campbell, quote: Zeg het alleen als het klopt.

en:
  - new item: topic target, level 3, mc
  - q: A workshop boss asks you to tell the welders that the weld faults they find themselves are counted only to learn from. In January he wants them in the appraisal. What do you do?
  - options (in this order):
    1. Say it, and explain in January that the plans have changed
    2. Do not say it, and ask whether it can truly stay out of appraisals
    3. Say it, as the welders will then start on it more honestly
    4. Say nothing about the purpose and simply have faults counted
  - answer: Do not say it, and ask whether it can truly stay out of appraisals
  - why: You say “only to learn from” only if it is true. If the number ends up in the appraisal after all, nobody believes you next time. Saying nothing about the purpose hides the same thing.
  - source: perf.behaviour.campbell, quote: Say it only if it is true

## Minor

### M1. b1

The stem states no time order, so the key's cause rests on nothing. Stem, nl: "Een hotel telt sinds kort de schoongemaakte kamers per dienst. Sindsdien meldt Fatou, die daar schoonmaakt, geen kapotte lampen meer. Haar chef vindt dat ze de telling bespeelt. Wat zeg jij?" en: "A hotel has started counting rooms cleaned per shift. Since then Fatou, who cleans there, no longer reports broken lamps. Her boss thinks she is playing the count. What do you say?"

### M2. b4

One wrong option is a straw ("is the rise big enough").

nl:
  - options (in this order):
    1. Het aantal potjes per medewerker naast elkaar zetten
    2. Een ochtend meelopen en kijken wat er nu blijft liggen
    3. In het systeem nazien of het aantal potjes blijft stijgen
    4. Wachten tot een klant over zieke planten komt klagen

en:
  - options (in this order):
    1. Put the number of pots per worker side by side and compare
    2. Walk along for a morning and see what is now left undone
    3. Check in the system whether the number of pots keeps rising
    4. Wait until a customer comes to complain about sick plants

### M3. b5

Long stem; shortened.

nl:
  - q: Een woningcorporatie wil 90% van de reparaties binnen tien dagen klaar. Dat lukt, maar huurders klagen meer: monteurs doen de snelle klussen eerst. Welk cijfer erbij laat zien wat blijft liggen?

en:
  - q: A housing association wants 90% of repairs done within ten days. It manages that, yet tenants complain more: fitters do the quick jobs first. Which extra number shows what is left waiting?

### M4. b6

"Het gemiddelde cijfer voor de opnameduur daalde een halve dag" is not Dutch ("the number for average length of stay" is as odd). The change from `best` to `mc` is right, and the idea of the old item is kept.

nl:
  - options (in this order):
    1. Het aantal ontslagen vóór 10.00 uur steeg met een derde
    2. Afdelingen vragen om de beloning ook in het weekend te geven
    3. Patiënten liggen gemiddeld een halve dag korter op de afdeling
    4. Meer patiënten komen binnen een week weer terug op de afdeling

en:
  - options (in this order):
    1. The number of discharges before 10:00 rose by a third
    2. Wards ask for the reward to be given at weekends too
    3. Patients now stay on the ward half a day less on average
    4. More patients are back on the ward again within a week

### M5. b9

The key is the only option that thanks anyone. Give a wrong one the same word. `mc` is right: the lesson rejects the fairer comparison.

nl:
  - options (in this order):
    1. “Vergelijk per 1.000 gewerkte uren, dan is de bonus eerlijk.”
    2. “Goed idee, en bedank de winnende plaats ook in het overleg.”
    3. “Geen bonus op weinig meldingen. Bedank en leer van de fouten.”
    4. “Geen bonus, wel een ranglijst, dan kunnen de plaatsen vergelijken.”

en:
  - options (in this order):
    1. “Compare per 1,000 hours worked, and then the bonus is fair.”
    2. “Good idea, and thank the winning site in the meeting too.”
    3. “No bonus on few reports. Thank people and learn from the faults.”
    4. “No bonus, but a league table, so that sites can compare.”

### M6. b10

"Het aantal bugs loopt voor" is unclear, and it is a second "wait and see" next to option 1.

nl:
  - options (in this order):
    1. Fouten worden sneller opgelost en de klantmeldingen lopen achter
    2. Het cijfer daalt onder druk: bugs gaan dicht zonder oplossing
    3. Klanten melden fouten nu vaker, dus lijken het er meer te zijn
    4. De ontwikkelaars missen een training in het herstellen van fouten

en:
  - options (in this order):
    1. Faults get fixed faster and the customer reports lag behind
    2. The number falls under pressure: bugs get closed without a fix
    3. Customers report faults more often now, so there seem to be more
    4. The developers lack training in how to repair faults properly

### M7. b12

"Vraag wat melden nu kost" is jargon. Key, nl: "“Misschien wordt er minder gemeld. Vraag hoe melden nu voelt.”" (also the answer); en: "“There may be less reporting. Ask what reporting is like now.”"

### M8. b13

"Dan stopt de ploegchef" reads as if the leader stops working; only the key has a number.

nl:
  - options (in this order):
    1. Vindt de ploegchef dat er te veel vlekken gemist worden, dan stopt hij de proef
    2. Is het aantal setjes per uur na twee weken niet gestegen, dan stopt de ploegchef de proef
    3. Komt meer dan 1 op de 20 setjes terug met vlekken, dan stopt de ploegchef de proef
    4. Komen er klachten over vlekken, dan bespreken ploeg en chef die na zes weken
  - answer: Komt meer dan 1 op de 20 setjes terug met vlekken, dan stopt de ploegchef de proef
  - why: Een stopregel noemt iets wat je kunt waarnemen, vooraf bekend, en wie beslist. “Te veel” kun je achteraf betwisten, een lage stand bewaakt de vlekken niet, en na zes weken is geen eerder stoppen.

en:
  - options (in this order):
    1. If the team leader thinks too many stains are missed, he stops the trial
    2. If sets per hour have not risen after two weeks, the team leader stops the trial
    3. If more than 1 set in 20 comes back stained, the team leader stops the trial
    4. If complaints about stains come in, crew and leader discuss them after six weeks
  - answer: If more than 1 set in 20 comes back stained, the team leader stops the trial
  - why: A stop rule names something you can observe, known beforehand, and who decides. “Too many” can be argued over afterwards, a low count does not guard against stains, and six weeks on is not stopping early.

### M9. b16

"Door andere mensen" can mean colleagues elsewhere. Key, nl: "“Reken daar niet op: zo’n helft kwam doordat de ploeg veranderde.”" en: "“Don’t count on it: about half came from a change in who worked.”"

### M10. b18

"Geplaatste meters" / "meters fitted" can be read as metres. "Smart meters".

nl:
  - q: Een installatieploeg krijgt een vast bedrag bij 40 geplaatste slimme meters in een maand, anders niets. Op de 24e staan ze op 46. Wat doet de regeling nu nog?

en:
  - q: An installation crew gets a fixed sum for 40 smart meters fitted in a month, else nothing. On the 24th they stand at 46. What does the scheme still do now?

### M11. b19

Manager as second best is fair (he owns the scheme; the lesson says to tell him when it comes from outside): keep `best`. But the key quotes the card's own question. Key, nl: "De bakkers vragen waardoor brood soms te laat aankomt"; en: "Ask the bakers what makes the bread arrive late at times".

### M12. b20

Two options both confront. Make one of them careful in tone but wrong.

nl:
  - options (in this order):
    1. “Het is een vermoeden uit de regel. Laten we eerst gaan kijken.”
    2. “Doe dat vooral snel, dan stopt het nog voor de maand om is.”
    3. “Het is een vermoeden uit de regel. Pas vast de grens aan.”
    4. “Wacht tot het kwartaal om is, dan zie je het in de cijfers.”

en:
  - options (in this order):
    1. “It is a hunch from the rule. Let’s go and look first.”
    2. “Do it quickly, then it stops before the month is over.”
    3. “It is a hunch from the rule. Change the limit right away.”
    4. “Wait until the quarter ends and you’ll see it in the figures.”

### M13. b22

"Werk zonder veel plezier" talks down cleaning.

nl:
  - options (in this order):
    1. Het stuurt op schonere kamers, want geld maakt zorgvuldiger
    2. Het doet weinig, want werkplezier weegt bij schoonmaken het zwaarst
    3. Het stuurt vooral op meer kamers, niet vanzelf op schonere kamers
    4. Het verlaagt de kwaliteit, want geld en plezier bijten elkaar

en:
  - options (in this order):
    1. It drives cleaner rooms, as money makes people more careful
    2. It does little, as enjoyment of work weighs most in cleaning
    3. It mostly drives more rooms, not by itself cleaner rooms
    4. It lowers quality, as money and enjoyment must clash

### M14. b23

The month against a one-day reward is acceptable because the key says "kan" and the why says one day. "Dat is elders gezien" is wider than one factory. `practice` 1 of `recognise` warns of the same before the bonus; this one explains afterwards, which is enough difference.

nl:
  - options (in this order):
    1. “Het kan ook door het stoppen komen. In één fabriek was dat zo.”
    2. “Klopt, na een bonus gaan mensen doorgaans minder hun best doen.”
    3. “Misschien lag de bonus te laag; een hogere haalt het terug.”
    4. “Dat kan de bonus niet zijn, want die is al een tijdje voorbij.”
  - answer: “Het kan ook door het stoppen komen. In één fabriek was dat zo.”

en:
  - options (in this order):
    1. “It may also be the stopping. In one factory it was.”
    2. “True, after a bonus people usually put in rather less effort.”
    3. “Perhaps the bonus was too low; a higher one brings it back.”
    4. “It can’t be the bonus, as that ended a while ago now.”
  - answer: “It may also be the stopping. In one factory it was.”

### M15. b24

"Aan hem vraag je ..." gives the pair away through "hem". Right-hand text, nl: "Helpt als je twijfelt over je opdracht"; en: "Helps when you doubt your assignment". The item is easy for Expert, but it matches the blueprint ("what belongs to whom").

### M16. b26

"Wat vaak speelt" reads more into a 40-person interview study than the lesson does, and "bij een vakman speelt angst niet" is a straw.

nl:
  - options (in this order):
    1. “Dan stellen we hem gerust, want angst is meestal de reden.”
    2. “Een vakman is niet snel bang, dus hij zal moedeloos zijn.”
    3. “Dan hoort zijn chef te beloven dat er niemand boos wordt.”
    4. “Dat zegt wat vaak speelt, niet wat hém tegenhoudt. Vraag het.”
  - why: Het was een kleine interviewstudie: die zegt wat daar vaak werd genoemd, niet wat deze lasser tegenhoudt. Hij kan ook moedeloos zijn, iemand willen sparen of het eerst zelf willen rechtzetten.

en:
  - options (in this order):
    1. “Then we reassure him, as fear is usually the reason.”
    2. “A skilled worker is not easily afraid, so he has given up.”
    3. “Then his boss should promise that nobody will get angry.”
    4. “That says what is common, not what holds him back. Ask him.”
  - why: It was a small interview study: it says what was named often there, not what holds this welder back. He may also have given up, want to spare someone, or want to put it right himself first.

### M17. b29

"Rustig" marks the key, and the key repeats the card.

nl:
  - options (in this order):
    1. Zeggen: “Mooi, dan staat het klaar voor vrijdag.”
    2. Niets zeggen en op zijn antwoord wachten
    3. Vragen: “Maar verder loopt het toch wel goed?”
    4. Zelf raden: “Komt dat door de planning van het werk?”
  - answer: Niets zeggen en op zijn antwoord wachten

en:
  - options (in this order):
    1. Say: “Good, then it is ready for Friday.”
    2. Say nothing and wait for him to answer
    3. Ask: “But apart from that it is going well, isn’t it?”
    4. Guess for him: “Is it the planning of the work?”
  - answer: Say nothing and wait for him to answer

### M18. b30

The why applies the "rare thing" finding to filling in a list afterwards, which nobody has shown to be rare. Why, nl: "Uitgaan van een probleem helpt, maar deze vraag gaat over wat hij zelf fout doet en klinkt als een beschuldiging. Vraag daarom naar gewone zorgen." en: "Assuming a problem helps, but this question is about what he himself does wrong and sounds like an accusation. So ask about ordinary worries."

### M19. b32

"Naar niemand" is a straw. The key is the card sentence; acceptable as recall of a route.

nl:
  - options (in this order):
    1. Naar de leidinggevende op de vloer, want die moet dit van je horen
    2. Naar de directeur van de klant, want die is zijn baas
    3. Naar een collega bij de klant, en vragen het stil te houden
    4. Naar je projectleider of de vertrouwenspersoon van je bedrijf

en:
  - options (in this order):
    1. To the supervisor on the floor, who needs to hear about this
    2. To the client’s director, because he is that man’s boss
    3. To a colleague at the client, asking to keep it quiet
    4. To your project lead or your own firm’s confidential adviser

### M20. b34

Right set matches the lesson. The two wrong ones are obviously gossip; use plausible questions that are no route.

nl:
  - options (in this order):
    1. Aan wie meld ik het als ik gevaar zie?
    2. Welk cijfer staat hier het vaakst op rood?
    3. Waar gaat een vermoeden van fraude heen?
    4. Wie is de vertrouwenspersoon bij deze klant?
    5. Wie bij de klant gaat over mijn planning?
    6. Wie is de vertrouwenspersoon van mijn eigen bedrijf?

en:
  - options (in this order):
    1. Whom do I tell if I see danger?
    2. Which figure is red most often here?
    3. Where does a suspicion of fraud go?
    4. Who is the confidential adviser at this client?
    5. Who at the client is in charge of my planning?
    6. Who is the confidential adviser at my own firm?

### M21. b36

"Te vroeg voor een signaal en regel de grafiek" is unclear Dutch. The stem is shortened a little.

nl:
  - q: Het weekcijfer van een verpakkingsploeg is rood. Meestal is het goed genoeg, er is geen actiegrens en er zijn zeven weken aan punten. De baas wil per ploegchef een oorzaak. Wat raad je aan?
  - options (in this order):
    1. Laat de ploegchefs de oorzaak zoeken, dan leren ze van het rood
    2. Start een verbeterproject, want rood vraagt om een vaste oplossing
    3. Noteer de week en zoek nog geen oorzaak; er zijn te weinig punten
    4. Zet de week op groen met een toelichting, dan blijft de rust bewaard
  - answer: Noteer de week en zoek nog geen oorzaak; er zijn te weinig punten

en:
  - q: A packing crew’s weekly figure is red. It is usually good enough, there is no action line and there are seven weeks of points. The boss wants a cause from each shift leader. What do you advise?
  - options (in this order):
    1. Let the shift leaders find the cause, so they learn from the red
    2. Start an improvement project, as red calls for a lasting fix
    3. Note the week and seek no cause yet; there are too few points
    4. Turn the week green with a note, so that calm is kept
  - answer: Note the week and seek no cause yet; there are too few points

## For the integrator

- `bank.pictures.js`: new values for `perf.behaviour.test.chats` (I2).
- `bank.README.md`: 37 items, new split and kinds, closest pairs (b7, b17, b31, b35 rows are wrong now).
- New and changed sources are listed per item; all quotes occur in the lessons, nl and en.
- At wiring, the old b24 to b28 leave `pm.perform` (retired there), as the README says.

## Re-review 1

23 Dec, fix commit 8b70f804. Drafts not changed.

### Verdict

Approved for wiring. All 12 Important and 21 Minor findings are solved in nl and en. Nothing Important or blocking is left; 7 Minor text fixes below, several of them in wording this review or the first one let through.

### Blind test

6 of the 35 choice items were answered before any key was seen: 5 matched. b19 differed: I chose asking the manager whether the crew can steer the delivery time, which is the `close`; the key is asking the bakers. The other 29 are **not blind**: the new key had already replaced the old one when I first opened it. Answered on their merits afterwards, they all matched, except b19 again. So this round adds little blind evidence; the first review's blind test predates the replacements.

### Author's deviations

- b16 "zowat de helft": accepted. "ongeveer de helft" would make the key more than 15 percent longer than the other options; "zo'n helft" was not good Dutch.
- b13 why: better than the proposed text.
- b30 why ("iemand" for "hij"): accepted.
- b34 why: accepted; it fits the four keys and both wrong options.
- b33 why: rightly adds that the learner keeps away too, but the wording needs the fix below.

### Checks

- Replacements against the lesson questions: none returns a question with the same trap and key. b31 keys the last step of the `askred` order question (come back, also without news), in a new scene with new traps; acceptable. b27, b28 and b35 test lesson rules that lesson questions touch, with other keys or traps.
- b11: the mirror is gone. b33: key and order (keep away, then alert; project lead later) are right and safe.
- Charts b7, b8, b12, rendered at 320 px, nl and en, light: nothing overlaps or leaves the frame, and none gives the answer away without the options being judged.
- b23: a month-long bonus may carry the finding, since the key and why say "may" and "one day", and the lesson itself applies it to a temporary bonus.

### Remaining (all Minor)

b33 (the en option occurs twice: option and answer; the why lists repairing as only a loss of time, and "met doek en al" reads as if Milan leaves with it):

- **en** b33 option and answer
  - Old: `Keep him and others away and alert first aid and supervisor`
  - New: `Keep everyone back and alert the first-aiders and supervisor`
- **nl** b33 why
  - Old: `Ook Milan blijft weg, met doek en al, en jij ook. Zeg hem dat je waarschuwt. Zelf repareren, wachten of eerst over zijn naam praten kost tijd.`
  - New: `Jij en Milan blijven allebei uit de buurt, met of zonder doek. Zeg hem dat je waarschuwt. Zelf dichtmaken is gevaarlijk, en wachten of eerst over zijn naam praten kost tijd.`
- **en** b33 why
  - Old: `Milan too keeps away, cloth and all, and so do you. Tell him you are raising the alarm. Repairing, waiting or talking about his name first costs time.`
  - New: `You and Milan both keep clear, cloth or no cloth. Tell him you are raising the alarm. Stopping the leak yourself is dangerous, and waiting or talking about his name first costs time.`

b12 ("Vraag hoe melden nu voelt" is clipped Dutch; option and answer):

- **nl** b12 option and answer
  - Old: `Vraag hoe melden nu voelt.`
  - New: `Vraag hoe het melden nu voelt.`

b23 ("Dat past hier" says a little more than a one-day finding carries):

- **nl** b23 why
  - Old: `Dat past hier, al bewijst het niets over deze ploeg.`
  - New: `Hier liep de bonus een maand, dus het kan, maar een bewijs is het niet.`
- **en** b23 why
  - Old: `That fits here, though it proves nothing about this crew.`
  - New: `Here the bonus ran for a month, so it may apply, but it is no proof.`

b6 (verb number):

- **nl** b6 why
  - Old: `Meer vroege ontslagen laat zien`
  - New: `Meer vroege ontslagen laten zien`
- **en** b6 why
  - Old: `More early discharges shows`
  - New: `More early discharges show`

b18 ("Nothing gets done" does not answer what the scheme still does):

- **en** b18 option
  - Old: `Nothing gets done, as the crew will stop for the rest of the month`
  - New: `Nothing more, as the crew will stop for the rest of the month`

b21 (unnatural English; "another one" sounds like an extra machine; the key occurs twice):

- **en** b21 q
  - Old: `what he had best say with it`
  - New: `what he can best say about it`
- **en** b21 option and answer
  - Old: `so now there is another one.`
  - New: `so now it has been replaced.`

b32 (the stem gives the department head no gender):

- **en** b32 option
  - Old: `To the client’s director, because he is that man’s boss`
  - New: `To the client’s director, as the department head reports there`
