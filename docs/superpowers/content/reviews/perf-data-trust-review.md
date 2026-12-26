# Review: perf.data, topic D1 `trust` (draft, commit c41f028)

Reviewed: `trust.nl.js`, `trust.en.js`, `trust.pictures.js`, `trust.README.md` in `docs/superpowers/content/drafts/perf.data/`, against `proposal.md`, the approved `collect.*` and `source.*` drafts, the 22 Dec checklist and the banks of `pm.measure`, `eng.industry40` and `eng.itbasics`. No draft was changed.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `error` | Changes needed | E1 to E3: the rounding chart cannot happen as drawn, two keys are the only option that investigates, the worked example concludes more than its facts |
| `twoway` | Changes needed | T1, T2, P1: the pre question has two true answers, no name to go to when a number is wrong, table words break |
| `goodenough` | Changes needed | G1 to G4, P1: the 14 in 100 sentence, a case an engineer would reject, a faded example without a decision, a note that teaches a wrong inference |
| `ratings` | Changes needed | R1: one practice question differs between nl and en. Otherwise small points |

Levels and borders match the proposal. Each level teaches something the one below does not. `twoway` has the four parts the proposal lists. I found no question asked before it is taught (`error` practice 3 is asked after part 1 and leans on the end-of-shift card of part 3, but can be answered from part 1). No item resembles a bank item (word overlap check over 125 items in the three banks, then read by eye).

**Sums.** The learner does no sums in any question. In `goodenough` practice 1 (ranges) he only has to see whether 90 lies inside the range: reading is enough. The faded example of `goodenough` holds one basic step (92 minus 5), shown in the answer; that is within the rule of one per lesson.

**Always off to one side against high and low.** The text makes the difference clear. The chart does too, but its first panel is titled "rounded down" and shows 9, 10 and 11 for a 12 minute stop, while the lesson's own case rounds down to five minutes (which gives 10 every time). See E1.

**The true value looking like a target.** The chart draws it as a plain solid line with the key "echte waarde 12"; the word target appears nowhere on screen or in the chart's text. The risk is small, because targets in other charts use the same line. E1 adds one sentence that says it is not a target. The label itself can stay.

**Cheating (`ratings`).** No text suggests that people cheat. Two scorers are presented as differing, the description is the thing to fix, and "talk or target" describes what starts to pay without accusing anyone.

**Whom to go to; the recorder as suspect.** Nobody is made a suspect: the lessons say that rounding and guessing are normal and the situations protect the technicians. Missing is who to tell when a number turns out wrong (T2).

## Important

**E1. `error`, chart and part `ways`.** See above. Fix the two panel titles so they name the contrast (the values can stay), and say in the card what the line is.

**E2. `error`, practice 3 and recall 2: the key is the only option that does a different kind of action.** "Let's look at when they fill in" stands next to three "Then we ..." options; "Find out how often" stands next to three options that only pick a data set or guess again. A learner can pick the investigating one without the lesson. Each gets a distractor that investigates the wrong thing (who does it).

**E3. `error`, part `spots`, worked example.** "Forgotten? Ask whether short stops belong on it" finds nothing yet, but the conclusion says the real downtime is probably higher and to read the list as a lower limit. Guessed minutes can also be too high. The example must not claim more than it found. ("Three of the four say other" also appears first in the answer, not in the case.)

**T1. `twoway`, pre.** Two answers are true. Matching twenty lines against job sheets does not show that the jobs "were really carried out": a job sheet is paper, not the floor. Option 1 is as unknown as the key.

**T2. `twoway`, part `lean`: nobody to go to.** The lesson ends at "write down what you found". A junior needs to know whom to tell and that he does not change the system himself. The replacement adds a second card (with its own `why` and `simpler` slot) and links "Wie mag een cijfer aanpassen?".

**G1. `goodenough`, part `beside`, the 20 lines.** Recalculated: 1 - 0.05^(1/20) = 0.139, so "about 14 in 100" is arithmetically right (exact binomial upper bound, 95 percent). But: (a) the Dutch is wrong ("dan kan nog steeds tot ongeveer 14 van de 100 regels fout zijn"); (b) "95 procent betrouwbaarheid" means nothing to a layman; (c) the linked lesson "Meten voordat je concludeert" teaches the rule of three, which gives 3/20 = 15, so the learner meets two numbers; (d) "willekeurig" is not explained; (e) it should say that this says nothing about missing lines, which `twoway` just taught. The replacement says "about 15", which agrees with the rule of three and with the proposal's "up to about", and explains random as drawing lots.

**G2. `goodenough`, situation: availability with unrecorded short stops.** The app teaches elsewhere that stops under about 5 minutes (microstops) count in performance, not in availability (six big losses, Engineering). An engineer would answer: short stops do not touch availability. The replacement calls the figure "share of planned time the line ran, worked out from the entered stops", states that action comes below 85, and lets the junior ask whoever runs the board to add the note.

**G3. `goodenough`, part `five`, faded example.** No decision hangs on the 92, so the learner cannot choose between the four (the card's own question 5). And "without the moved jobs the number may be around 87" is wrong: leaving jobs out changes the total; 87 is the figure if all 5 were late.

**G4. `goodenough`, part `note`, example note.** "Short stops are missing... For choosing which line to tackle first that makes little difference." Missing short stops can differ per line and can change exactly that ranking. The model note teaches a wrong inference. The replacement uses a case where the direction does settle it.

**R1. `ratings`, practice 3: nl and en differ.** nl option 2 is "keep the score and explain that the auditor knows the trade" (also `close`); en is "Keep the score as it is".

**P1. Both tables, at 320 and 390 px.** With four columns, words break mid-word in the twoway table ("ontbree-kt", "vastgel-egd") and cells are one word per line. Turn both tables round (three columns). Rendered after the change: no broken words.

## Minor

- m1, m2 (in T2 and `twoway`): "errors both ways are less serious" holds for a total; the bag of change is awkward Dutch, a cash till is what people say.
- m3 (`twoway` model): "ook de lastige" has no referent; a junior asks ("Zal ik ...?") instead of "Ik wil".
- m4 (`twoway`): "Per richting zet je dit naast elkaar" and "Registreren slijt ongemerkt" are not things people say.
- m5 to m8 (`goodenough`): say on which side of the action line the action comes; "Ja, nu doet de fout ertoe" is stiff and "Het cijfer kan eronder liggen" should be the true value; a bridge "drie meter hoog" is a clearance; the adviser proposes one of the four choices, the owner of the number decides.
- m9 to m11 (`goodenough`): "welke kant op zou een fout wijken"; "Twintig bonnen zegt niets"; recall 5 gives the key the card's words alone.
- G5 (`goodenough` recall 4): the key repeats the card sentence about the margin and is the only option that puts the error next to it; one distractor was nonsense (recalculate with the gauge's formula).
- m12, m13 (`ratings`): the learner is a consultant, so not "je eigen fabriek"; the proposal asks for findings on both sides, and Groves' abstract also says bias is often present.
- m14 to m17 (`ratings`): label the talk-or-target rule as practice; "wie de 20 procent is" and a distractor that nobody would pick; a filler distractor; "vorige maand scoorde iemand anders" says the opposite of the scene ("since last month another colleague scores").
- m18 to m21 (`error`): stiff Dutch in one `why`, `simpler` and `said`; guessing can also lean; the model answer starts with "Ik zou zeggen" (speak the line).
- Term: "scheve fout" is not Dutch people use. `eng.spc` already says "vaste afwijking" for bias. Replace it throughout the `error` lesson.
- Note, no change asked: the README says the lesson names the British framework; no lesson text does.

## Pictures

Both charts were rendered with `src/ui/chart.js` at 320 and 390 px, light and dark, nl and en, in Chromium with the app's stylesheet (a plain card, not the running lesson screen). No clipping, no overlap, no sideways scroll; text at 320 px is about 12 px. Values are readable in both themes. The bars chart needs no change. `checkChart` returns no errors. All picture labels occur in the lesson text, before and after the changes.

## Replacement text

Paths: `recall 2, option 3` counts from 1. In the `error` lesson (nl) also replace every "een scheve fout" by "een vaste afwijking" and the term "Scheve fout" by "Vaste afwijking" (gist and titles do not hold it). Where an option list changes, `answer`, `answers` and `close` follow the new text of the same position.

### E1
- **error**, part `ways`, teach 1
  - nl: `Een cijfer kan op twee manieren afwijken. Soms steeds naar dezelfde kant: wie een stop naar beneden afrondt, noteert telkens te weinig. Dat heet een vaste afwijking (bias). Soms is het nu te hoog, dan te laag, omdat iemand op gevoel schat. Dat is ruis.\n\nIn de tekening duurt elke stop echt 12 minuten. De streep is geen doel dat je moet halen, maar de echte waarde. Boven is steeds te laag genoteerd, onder nu te hoog, dan te laag.`
  - en: `A number can be off in two ways. Sometimes it is always off to one side: round a stop down and you write too little. That is called bias. Sometimes it is high, then low, because someone guesses from memory. That is noise.\n\nIn the drawing each stop really takes 12 minutes. The line is not a target to reach, it is the true value. Above, what was written is always too low; below, sometimes high, sometimes low.`
- **error**, part `ways`, picture 1, alt
  - nl: `Twee stippengrafieken met een streep bij de echte waarde van 12 minuten. Boven liggen alle stippen links van de streep, onder liggen ze aan beide kanten.`
  - en: `Two dot charts with a line at the true value of 12 minutes. Above, all dots lie to the left of the line; below, they lie on both sides.`
- **picture perf.data.error.dots**, panels 1, title
  - nl: `Steeds te laag`
  - en: `Always too low`
- **picture perf.data.error.dots**, panels 2, title
  - nl: `Nu te hoog, dan te laag`
  - en: `Sometimes high, sometimes low`

### E2
- **error**, practice 3, options
  - nl:
    1. `Dan vragen we ze om de tijden voortaan nauwkeuriger in te vullen`
    2. `Laten we uitzoeken welke operator de tijden het vaakst verkeerd heeft`
    3. `Laten we kijken wanneer ze invullen en wat dat met de tijden doet`
    4. `Dan tellen we bij de tijden een vaste toeslag van tien procent op`
  - en:
    1. `Then we ask them to fill in the times more carefully from now on`
    2. `Let’s find out which operator gets the times wrong most often`
    3. `Let’s look at when they fill them in and what that does to the times`
    4. `Then we add a fixed extra of ten percent on top of the times they give`
- **error**, practice 3, why
  - nl: `Vaak ligt het aan het moment en het formulier. Een oproep tot nauwkeurigheid verandert daar niets aan, een toeslag is gegokt en een schuldige zoeken maakt mensen voorzichtig.`
  - en: `Often it comes down to the moment and the form. Asking for care changes neither, a fixed extra is a guess and hunting for a culprit makes people guarded.`
- **error**, recall 2, options
  - nl:
    1. `Neem het jaar, want bij zoveel klussen valt die dag weg`
    2. `Neem de maand, want in een jaar verandert er te veel in het werk`
    3. `Zoek uit welke planner het vaakst te laat is en spreek die erop aan`
    4. `Zoek uit hoe vaak en hoeveel later de datum wordt gezet`
  - en:
    1. `Take the year, as the extra day drops out over many jobs`
    2. `Take the month, as too much changes in the work over a year`
    3. `Find out which planner is late most often and take it up with them`
    4. `Find out how often and how much later the date is entered`

### E3
- **error**, part `spots`, example, text
  - nl: `Een verzonnen onderdelenfabrikant telt de stilstand van pers 2. Op de lijst staan drie stops van 10 minuten en één van 30, om kwart voor twee ingevuld. Bij drie staat als reden “overig”.\n\nVergeten? Er staan geen korte stops bij, dus vraag of die er waren. Geschat? De ronde getallen en het ene tijdstip wijzen daarop. Gekozen? “Overig” zegt weinig over de oorzaak.\n\nConclusie: lees de minuten als ruwe schatting. Zijn er ook korte stops geweest, dan is de echte stilstand waarschijnlijk hoger.`
  - en: `A made-up parts maker counts the downtime of press 2. The list shows three stops of 10 minutes and one of 30, filled in at a quarter to two. Three have “other” as the reason.\n\nForgotten? There are no short stops on it, so ask whether there were any. Guessed? The round numbers and the single time point that way. Chosen? “Other” says little about the cause.\n\nConclusion: read the minutes as a rough estimate. If there were short stops too, the real downtime is probably higher.`

### T1
- **twoway**, pre 1, q
  - nl: `Je gaat steeds meer regels uit het systeem na bij het werk zelf. Wat vind je zo nooit, hoeveel regels je ook pakt?`
  - en: `You check more and more lines from the system against the work itself. What will you never find that way, however many lines you take?`
- **twoway**, pre 1, options
  - nl:
    1. `Dat een klus per ongeluk twee keer in het systeem is gezet`
    2. `Dat de eindtijd van een klus verkeerd is ingevoerd`
    3. `Dat een klus gereed staat terwijl er nog aan gewerkt wordt`
    4. `Dat er werk is gedaan dat nooit in het systeem is gekomen`
  - en:
    1. `That a job has been put into the system twice by mistake`
    2. `That the end time of a job has been entered wrongly`
    3. `That a job is marked done while people are still on it`
    4. `That work was done which never made it into the system`
- **twoway**, pre 1, answer
  - nl: `Dat er werk is gedaan dat nooit in het systeem is gekomen`
  - en: `That work was done which never made it into the system`
- **twoway**, pre 1, why
  - nl: `Je begint steeds bij een regel. Werk dat er nooit in kwam, heeft geen regel om bij te beginnen.`
  - en: `You always start from a line. Work that never got in has no line to start from.`

### T2
- **twoway**, part `lean`, teach 1
  - nl: `Noteer bij elk verschil welke kant het op gaat. Ontbreken er stops, dan is de stilstand op het bord te laag. Staat een klus dubbel, dan is het aantal te hoog. In een totaal is twee kanten op minder erg dan één kant.\n\nBij een kleine steekproef (een deel van de gevallen) lees je de richting, niet een scherp percentage. Noteer wat je vond, met het aantal, zoals: 3 van de 12 geziene stops niet ingevoerd.`
  - en: `With each difference, note which way it goes. If stops are missing, the downtime on the board is too low. If a job is in twice, the count is too high. In a total, both ways is less serious than one way.\n\nWith a small sample (a part of the cases) you read the direction, not a sharp percentage. Write down what you found, with the count, such as: 3 of the 12 stops seen were not entered.`
- **twoway**, part `lean`, teach 2
  - nl: `Klopt een cijfer niet, vertel het dan je eigen projectleider en overleg wie het meldt aan degene die het cijfer beheert. Verander zelf niets in het systeem; wie dat mag, staat in de les Wie mag een cijfer aanpassen? Maak er geen verwijt van aan wie invoert.`
  - en: `If a number turns out wrong, tell your own project lead and agree who reports it to the person who looks after the number. Change nothing in the system yourself; who may do that is in the lesson Who may change a number? Do not make it a reproach to whoever enters it.`
- **twoway**, part `lean`, why 2
  - nl: `Zo komt de fout bij iemand die er iets mee kan. Wie zelf stil aanpast, laat niemand zien dat het cijfer niet klopte.`
  - en: `That way the error reaches someone who can act on it. Changing it quietly yourself shows nobody that the number was wrong.`
- **twoway**, part `lean`, simpler 2
  - nl: null
  - en: null

### G1
- **goodenough**, part `beside`, teach 2
  - nl: `En een controle zonder fouten is geen bewijs. Loot 20 regels, pak niet de bovenste. Is er geen fout bij, dan kunnen er in het hele bestand nog tot ongeveer 15 van de 100 fout zijn. Over ontbrekende regels zegt dit niets. Meer in de les Meten voordat je concludeert.`
  - en: `And a check without errors is no proof. Draw 20 lines by lot, not the top ones. If none is wrong, up to about 15 in 100 in the whole file can still be wrong. It says nothing about missing lines. More in the lesson Measuring before concluding.`

### G2
- **goodenough**, situation, scene
  - nl: `Een plantmanager wil maandag besluiten of lijn 2 extra onderhoud krijgt. Volgens het bord draaide de lijn 89 procent van de geplande tijd, berekend uit de ingevoerde stops. Onder de 85 komt er onderhoud bij. Je weet dat korte stops niet worden ingevoerd.`
  - en: `On Monday a plant manager wants to decide whether line 2 gets extra maintenance. The board says the line ran 89 percent of planned time, worked out from the stops that were entered. Below 85 it gets more maintenance. You know short stops are not entered.`
- **goodenough**, situation, model
  - nl: `89 lijkt boven de grens, maar korte stops staan er niet in, dus de lijn draaide minder dan dat. Ik weet nog niet hoeveel. Zullen we deze week een halve dienst meekijken voor u maandag beslist? Lukt dat niet, dan vraag ik wie het bord beheert om erbij te zetten: hooguit 89, mogelijk onder 85.`
  - en: `89 looks above the line, but short stops are not in it, so the line ran less than that. I don’t know yet how much less. Shall we watch half a shift this week before you decide on Monday? If we cannot, I will ask whoever runs the board to add: 89 at most, possibly below 85.`

### G3
- **goodenough**, part `five`, example, text
  - nl: `Dit voorbeeld is verzonnen. Een onderhoudsmanager laat zien: 92 procent van het preventief onderhoud is op tijd. Zakt het onder de 90, dan vraagt hij extra mensen. Je ontdekt dat een klus met een verschoven datum als op tijd telt, en dat dit om ongeveer 5 van de 100 klussen gaat.`
  - en: `This example is made up. A maintenance manager shows you: 92 percent of preventive maintenance is on time. If it drops below 90, he asks for more people. You find that a job with a moved date counts as on time, and that this concerns about 5 in 100 jobs.`
- **goodenough**, part `five`, example, ask
  - nl: `Welke van de vier keuzes past, en wat zet je in de kanttekening?`
  - en: `Which of the four choices fits, and what do you put in the note?`
- **goodenough**, part `five`, example, reveal
  - nl: `Eerst repareren: tel voortaan met de eerste geplande datum. Tot die tijd gebruik je het met een kanttekening. Waren die 5 klussen allemaal te laat, dan is het 87 en niet 92.\n\n“Klussen met een verschoven datum tellen nu als op tijd. Het echte cijfer kan rond 87 liggen, onder de grens van 90. Besluit nog niet dat er geen extra mensen nodig zijn.”`
  - en: `Repair it first: from now on count against the first planned date. Until then, use it with a note. If all 5 of those jobs were late, it is 87 and not 92.\n\n“Jobs with a moved date now count as on time. The real figure may be around 87, below the limit of 90. Do not decide yet that no extra people are needed.”`

### G4
- **goodenough**, part `note`, teach 1
  - nl: `Een goede kanttekening zegt drie dingen: wat er mis kan zijn, welke kant het cijfer op wijkt en wat dat voor het besluit betekent. Bijvoorbeeld: “Korte stops ontbreken, dus de echte stilstand is hoger. Lijn 3 zit al boven de grens, dus aan het besluit om hem aan te pakken verandert dat niets.”\n\nZet hem bij het cijfer zelf, niet in een bijlage. “Data kunnen onnauwkeurig zijn” helpt niemand.`
  - en: `A good note says three things: what may be wrong, which way the number leans and what that means for the decision. For example: “Short stops are missing, so the real downtime is higher. Line 3 is already over the limit, so this changes nothing about the decision to tackle it.”\n\nPut it with the number itself, not in an appendix. “Data may be inaccurate” helps nobody.`

### R1
- **ratings**, practice 3, options
  - nl:
    1. `Stoppen met de score, want een oordeel overtuigt het team niet`
    2. `De score houden en uitleggen dat de auditor er verstand van heeft`
    3. `De score voortaan aan de leiding laten zien en niet aan het team`
    4. `Samen bepalen wat een 2 en een 4 zijn en erover in gesprek gaan`
  - en:
    1. `Stop the score, since a judgement does not convince the team`
    2. `Keep the score and explain that the auditor knows the trade`
    3. `Show the score to management from now on and not to the team`
    4. `Agree together what a 2 and a 4 look like, and talk it over`
- **ratings**, practice 3, answer
  - nl: `Samen bepalen wat een 2 en een 4 zijn en erover in gesprek gaan`
  - en: `Agree together what a 2 and a 4 look like, and talk it over`
- **ratings**, practice 3, close
  - nl: `De score houden en uitleggen dat de auditor er verstand van heeft`
  - en: `Keep the score and explain that the auditor knows the trade`

### G5
- **goodenough**, recall 4, options
  - nl:
    1. `Kun je de maten nog eens nemen tot ze binnen de marge vallen?`
    2. `Is de meetfout klein genoeg om bij die marge goed van fout te scheiden?`
    3. `Kunnen we de marge wat ruimer zetten, zodat de maten die je nu hebt erin passen?`
    4. `Weet je zeker dat de operator de maten van dit onderdeel wel goed heeft genomen?`
  - en:
    1. `Can you take the dimensions again until they fall within the margin?`
    2. `Is the measurement error small enough to tell good from bad here?`
    3. `Could we widen the margin a little, so that the dimensions fit inside?`
    4. `Are you sure the operator has taken these dimensions correctly?`
- **goodenough**, recall 4, answer
  - nl: `Is de meetfout klein genoeg om bij die marge goed van fout te scheiden?`
  - en: `Is the measurement error small enough to tell good from bad here?`
- **goodenough**, recall 4, why
  - nl: `Dat legt de fout naast het besluit. Opnieuw meten tot het past, de marge oprekken of iemand verdenken helpt niet.`
  - en: `It puts the error next to the decision. Measuring again until it fits, widening the margin or suspecting someone does not help.`

### m2
- **twoway**, part `lean`, simpler 1
  - nl: `Denk aan de kassa tellen aan het eind van de dag. De ene keer een euro te veel, de andere keer te weinig: dat valt mee. Is er elke keer te weinig, dan wil je weten waar het geld blijft.`
  - en: `Think of counting the till at the end of the day. A euro over one day, a euro short the next: that is not bad. If it is short every time, you want to know where the money goes.`

### m3
- **twoway**, situation, model
  - nl: `Mooi, dan weten we dat wat erin staat waarschijnlijk klopt. We weten nog niet wat er niet in staat. Zal ik van één week de telefoontjes bij de storingsdienst naast het systeem leggen, om te zien of elke storing erin staat? Dat kost me een ochtend.`
  - en: `Good, then we know that what is in there is probably right. We don’t yet know what is not in there. Shall I lay one week of calls to the fault line next to the system, to see whether every fault is in it? That takes me a morning.`

### m4
- **twoway**, part `missing`, teach 2
  - nl: `In de tabel zie je per richting waar je begint, wat je opzoekt en wat je vindt. Houd het klein, bijvoorbeeld een halve dienst. Zeg vooraf dat je de registratie controleert en niet de mensen. Accountants controleren ook in twee richtingen; dat we dit op cijfers van de werkvloer toepassen, is onze eigen vertaling.`
  - en: `The table shows for each direction where you start, what you look up and what you find. Keep it small, half a shift for instance. Say beforehand that you are checking the recording and not the people. Accountants also check both ways; using this for figures from the floor is our own translation.`
- **twoway**, part `again`, why 1
  - nl: `De manier van noteren verandert langzaam, zonder dat iemand het merkt. Wie een jaar niet kijkt, stuurt op een beeld van toen.`
  - en: `The way things are recorded changes slowly, without anyone noticing. If you do not look for a year, you steer on an old picture.`
- **twoway**, recall 2, why
  - nl: `De belregistratie ontstaat buiten het systeem. Zo zie je ook de klus die er nooit in kwam. Op iemands geheugen kun je niet bouwen.`
  - en: `The call records arise outside the system. They also show the job that never got in. You cannot rely on someone’s memory.`

### m5
- **goodenough**, pre 1, q
  - nl: `Het bord zegt 78 procent. Onder de 90 komt er een actie. Het cijfer kan er een paar punten naast zitten. Wat betekent dat voor de actie?`
  - en: `The board says 78 percent. Below 90 there will be an action. The number may be a few points off. What does that mean for the action?`

### m6
- **goodenough**, part `beside`, teach 1
  - nl: `Een cijfer hoeft niet perfect te zijn, wel goed genoeg voor wat je ermee doet. Stel: je hebt een grens van 90, en het cijfer kan er 3 punten naast zitten.\n\nStaat er 78, dan is de echte waarde 75 tot 81. Die blijft eronder: de fout doet er niet toe. Staat er 91, dan is dat 88 tot 94. De echte waarde kan eronder liggen: de fout doet er wel toe.`
  - en: `A number need not be perfect, but it must be good enough for what you do with it. Take a limit of 90, and a number that may be 3 points off.\n\nIf it says 78, the true value is 75 to 81. It stays below: the error does not matter. If it says 91, that is 88 to 94. The true value can be below: the error does matter.`

### m7
- **goodenough**, part `beside`, why 1
  - nl: `Zo gaat je tijd naar de fouten die iets veranderen. Aan de andere fouten hoef je nu niets te doen.`
  - en: `That way your time goes to errors that change something. The other errors need nothing from you right now.`
- **goodenough**, part `beside`, simpler 1
  - nl: `Denk aan een viaduct met drie meter doorrijhoogte. Is je vrachtwagen twee meter hoog, dan maakt een centimeter niet uit. Is hij bijna drie meter, dan wil je het precies weten.`
  - en: `Think of a bridge with three metres of clearance. If your lorry is two metres high, a centimetre does not matter. If it is nearly three, you want to know exactly.`

### m8
- **goodenough**, part `choices`, teach 1
  - nl: `Je hebt vier keuzes. Gebruiken: de fout verandert het besluit niet. Gebruiken met een kanttekening: de lezer moet iets weten. Eerst repareren: de fout kan het besluit omdraaien en is te herstellen. Niet meer tonen: niet te herstellen, en het stuurt mensen verkeerd.\n\nAls adviseur stel je de keuze voor; wie het cijfer beheert, beslist. Niet meer tonen is ook een keuze: een cijfer dat blijft staan, blijft meewegen.`
  - en: `You have four choices. Use it: the error does not change the decision. Use it with a note: the reader must know something. Repair it first: the error can turn the decision round and can be fixed. Stop showing it: it cannot be fixed and sends people wrong.\n\nAs an adviser you propose the choice; whoever looks after the number decides. Not showing it is a choice too: a number that stays up keeps counting.`
- **goodenough**, part `choices`, why 1
  - nl: `Zonder de vier keuzes blijft het bij “de data kloppen niet”, en gebeurt er niets of gaat alles gewoon door.`
  - en: `Without the four choices it stays at “the data aren’t right”, and either nothing happens or it all just carries on.`
- **goodenough**, part `choices`, simpler 1
  - nl: `Denk aan een benzinemeter die raar doet. Je kunt erop vertrouwen, onthouden dat hij te veel aangeeft, hem laten maken, of er niet meer op letten en de kilometers tellen.`
  - en: `Think of a fuel gauge that acts oddly. You can trust it, remember that it reads high, have it fixed, or ignore it and count the kilometres.`

### m9
- **goodenough**, part `five`, teach 1
  - nl: `Laat iemand je een cijfer zien, stel dan vijf vragen.\n\n1. Waar komt het vandaan?\n2. Wat telt mee, en wat niet?\n3. Wat ontbreekt?\n4. Naar welke kant zou een fout het cijfer trekken?\n5. Welk besluit hangt eraan, en zou de fout dat besluit veranderen?\n\nDit is een handige lijst uit de praktijk, niet in onderzoek getest. Stuur je zelf een cijfer naar het bord, gebruik dan de controle uit de les Wie is eigenaar van de definitie?`
  - en: `When someone shows you a number, ask five questions.\n\n1. Where does it come from?\n2. What counts, and what does not?\n3. What is missing?\n4. Which way would a mistake pull the number?\n5. Which decision hangs on it, and would the mistake change that decision?\n\nThis is a handy list from practice, not tested in research. If you send a number to the board yourself, use the check from the lesson Who owns the definition?`

### m10
- **goodenough**, recall 1, options
  - nl:
    1. `Het cijfer is boven de grens, dus er hoeft niets te gebeuren`
    2. `Het cijfer heeft een fout, dus het is onbruikbaar voor een besluit`
    3. `Een paar punten is weinig, dus behandel 96 als een vaste uitkomst`
    4. `De fout kan het besluit omdraaien, dus zoek uit naar welke kant`
  - en:
    1. `The number is above the line, so nothing needs to happen now`
    2. `The number has an error in it, so it is no use for any kind of decision`
    3. `A few points is not much, so treat 96 as a firm result`
    4. `The error can turn the decision, so first find out which way it goes`
- **goodenough**, recall 1, close
  - nl: `Het cijfer is boven de grens, dus er hoeft niets te gebeuren`
  - en: `The number is above the line, so nothing needs to happen now`
- **goodenough**, recall 1, answer
  - nl: `De fout kan het besluit omdraaien, dus zoek uit naar welke kant`
  - en: `The error can turn the decision, so first find out which way it goes`
- **goodenough**, recall 5, options
  - nl:
    1. `Op hoeveel leveringen van dit jaar is dit cijfer gebaseerd?`
    2. `Tellen jullie per maand op dezelfde manier?`
    3. `Wie bij jullie heeft dit cijfer berekend en nagekeken?`
    4. `Wat telt er mee, en welke leveringen vallen erbuiten?`
  - en:
    1. `How many deliveries is this year’s number based on?`
    2. `Do you count in the same way from month to month?`
    3. `Who on your side calculated and checked the percentage?`
    4. `What is counted, and which deliveries are left out?`
- **goodenough**, recall 5, why
  - nl: `Wat buiten de telling valt, kan een hoog percentage verklaren. Het aantal, de maanden en de rekenaar zeggen daar niets over.`
  - en: `What falls outside the count can explain a high percentage. The total, the months and who calculated say nothing about that.`

### m11
- **goodenough**, practice 2, pair 2, left side
  - nl: `De lezer moet iets weten om het goed te lezen`
  - en: `The reader must know something to read it well`
- **goodenough**, practice 3, options
  - nl:
    1. `We vonden niets, maar een deel van de bonnen kan nog fout zijn`
    2. `Hiermee is bewezen dat het klopt, dus nakijken kan stoppen`
    3. `Twintig bonnen zeggen niets, we moeten de hele stapel nakijken`
    4. `Het percentage fouten is nul, dat kunnen we zo op het bord zetten`
  - en:
    1. `We found nothing, but a share of the sheets may still be wrong`
    2. `This proves that the recording is good, so the checking can now stop`
    3. `Twenty sheets say nothing, we must go through the whole pile`
    4. `The share of errors is zero, so we can put that on the board`
- **goodenough**, practice 3, close
  - nl: `Twintig bonnen zeggen niets, we moeten de hele stapel nakijken`
  - en: `Twenty sheets say nothing, we must go through the whole pile`
- **goodenough**, practice 4, option 3
  - nl: `Zijn er klachten die niet in het systeem komen?`
  - en: `Are there complaints that stay out of the system?`
- **goodenough**, practice 4, answers, item 3
  - nl: `Zijn er klachten die niet in het systeem komen?`
  - en: `Are there complaints that stay out of the system?`

### m12
- **ratings**, part `scorer`, teach 1
  - nl: `Verandert een score, dan kan het werk anders zijn, of de beoordelaar. Laat twee mensen dezelfde plekken los van elkaar scoren. In de tekening (een verzonnen voorbeeld) scoort beoordelaar B overal hoger dan beoordelaar A. Na een wissel van beoordelaar zegt een sprong dan weinig.\n\nTest dit op de plek zelf; hoe groot het verschil daar is, weet je pas na de test. Hoe je dat test, staat in de les Zeggen twee mensen hetzelfde?`
  - en: `If a score changes, the work may be different, or the scorer may be. Have two people score the same places separately. In the drawing (a made-up example) assessor B scores higher than assessor A everywhere. After a change of assessor, a jump then says little.\n\nTest this on site; how big the difference is there you only know after the test. How to test it is in the lesson Do two people say the same?`
- **ratings**, part `scorer`, picture 1, alt
  - nl: `Liggende staven: vier werkplekken, door twee beoordelaars gescoord. Beoordelaar B scoort bij elke plek hoger.`
  - en: `Lying bars: four workplaces, scored by two assessors. Assessor B scores higher at each place.`

### m13
- **ratings**, part `silent`, teach 1
  - nl: `Een lage respons (het deel dat invulde) maakt een uitkomst niet vanzelf vertekend, een hogere sluit vertekening niet uit. Ze komt wel vaak voor. Dit komt van Groves (2006), over huishoudonderzoek in de VS. Personeels- en klantenenquêtes zo lezen is onze eigen stap.\n\nVraag daarom: wie ontbreekt, en zou die anders antwoorden? Denk aan de nachtploeg of klanten die al weg zijn.`
  - en: `A low response rate (the share who filled it in) does not by itself bias a result, and a higher one does not rule bias out. It is often there, though. This is from Groves (2006), on US household surveys. Reading staff and customer surveys that way is our own step.\n\nSo ask: who is missing, and would they answer differently? Think of the night crew or customers who have left.`

### m14
- **ratings**, part `talk`, teach 1
  - nl: `Zo’n score opent goed een gesprek: wat zag de auditor, wat vindt het team, wat verandert er? Als afrekendoel is hij zwakker. Dan gaat het lonen om de beoordelaar te kiezen, vlak voor de audit op te ruimen of tevreden klanten te vragen.\n\nPraktijkregel: maak er pas een doel van als beoordelaars het eens zijn, de omschrijving vastligt en er iets telbaars naast staat. Meer in de les Als het cijfer het doel wordt.`
  - en: `A score like this opens a talk well: what did the auditor see, what does the team think, what is changing? As a target to judge people on, it is weak. It then pays to choose the scorer, to tidy up just before the audit or to ask happy customers.\n\nBy rule of thumb, set a target only once scorers agree, the description is fixed and something countable stands beside it. See the lesson When the number becomes the goal.`

### m15
- **ratings**, recall 4, options
  - nl:
    1. `Met 80 procent is de 8,2 betrouwbaar genoeg om op te sturen`
    2. `Zonder volledige respons mag de uitkomst niet op het bord komen`
    3. `Kijk eerst wie de andere 20 procent zijn en of die anders denken`
    4. `Als de respons hoger is dan vorig jaar, kun je op de 8,2 gaan bouwen`
  - en:
    1. `With 80 percent the 8.2 is reliable enough to steer on`
    2. `Without a full response the result may not be put on the board`
    3. `First see who the other 20 percent are and whether they differ`
    4. `If the response is up on last year, you can build on the 8.2`
- **ratings**, recall 4, answer
  - nl: `Kijk eerst wie de andere 20 procent zijn en of die anders denken`
  - en: `First see who the other 20 percent are and whether they differ`

### m16
- **ratings**, recall 5, options
  - nl:
    1. `Het doel invoeren en de teamleiders elkaars afdeling laten scoren`
    2. `Eerst bespreken, en een doel pas als de beoordelaars het eens zijn`
    3. `De scores schrappen, want een oordeel is geen cijfer om op te sturen`
    4. `Het doel invoeren met een hogere norm, zodat opruimen meer loont`
  - en:
    1. `Bring in the target and let team leaders score each other`
    2. `Talk about it first, and set a target only once scorers agree`
    3. `Drop the scores, since a judgement is not a number you can steer on`
    4. `Bring in the target with a higher norm, so that tidying up pays more`
- **ratings**, recall 5, answer
  - nl: `Eerst bespreken, en een doel pas als de beoordelaars het eens zijn`
  - en: `Talk about it first, and set a target only once scorers agree`
- **ratings**, recall 5, close
  - nl: `Het doel invoeren en de teamleiders elkaars afdeling laten scoren`
  - en: `Bring in the target and let team leaders score each other`

### m17
- **ratings**, situation, model
  - nl: `Mooi als het echt beter is, en dat wil ik graag kunnen laten zien. Alleen scoort sinds vorige maand iemand anders. Zullen we de vorige en de nieuwe beoordelaar deze week dezelfde werkplekken laten scoren? Liggen ze dicht bij elkaar, dan kunt u de stijging melden. Anders melden we wat er zichtbaar is veranderd.`
  - en: `Great if it really is better, and I would like us to be able to show that. Only, someone else has been scoring since last month. Shall we have the old and the new assessor score the same workplaces this week? If they are close together, you can report the rise. If not, we report what has visibly changed.`
- **ratings**, situation, pushback, model
  - nl: `Nee, hun werk wil ik juist overeind houden: zakt de score later weer, dan kost dat ze meer. Voor maandag noemen we met het team twee zichtbare veranderingen, en we zeggen erbij dat iemand anders heeft gescoord. De vergelijking doen we daarna.`
  - en: `No, I want their work to stand: if the score drops again later, that costs them more. For Monday we name two visible changes with the team, and we add that someone else did the scoring. We do the comparison afterwards.`

### m18
- **error**, part `ways`, why 2
  - nl: `Zoek je een schuldige, dan gaan mensen invullen wat goed klinkt. Dan zie je de fout niet meer.`
  - en: `If you look for someone to blame, people write down what sounds good. Then you no longer see the error.`
- **error**, part `ways`, simpler 2
  - nl: `Denk aan een kok die op het oog zout toevoegt. Dat is niet slordig, zo gaat dat bij koken. Proef je, dan weet je welke kant je op moet bijsturen.`
  - en: `Think of a cook who salts by eye. That is not careless, it is how cooking goes. Once you taste, you know which way to adjust.`
- **error**, part `more`, why 1
  - nl: `Een groot aantal regels voelt overtuigend. Meer regels halen alleen het toeval weg, niet de kant waar alles op wijkt.`
  - en: `A large number of lines feels convincing. More lines only remove the chance part, not the side the whole lot leans to.`

### m19
- **error**, said
  - nl: `Wat je hoort op de vloer: “Ik zet er gewoon een kwartiertje neer.”`
  - en: `What you hear on the floor: “I just put in a quarter of an hour or so.”`

### m20
- **error**, part `spots`, why 1
  - nl: `Elk van de drie vraagt een andere verbetering: makkelijker invoeren, eerder invoeren of een kortere lijst met redenen. Let op: ook schatten kan steeds naar één kant wijken.`
  - en: `Each of the three asks for a different fix: easier entry, earlier entry or a shorter list of reasons. Note that guessing, too, can lean to one side.`

### m21
- **error**, situation, model
  - nl: `Veel regels helpen tegen toevallige verschillen, niet tegen een fout die één kant op gaat. Hele uren op vrijdag wijzen op schatten, en ik weet nog niet welke kant op. Zullen we een week lang een paar ritten op de dag zelf noteren en die ernaast leggen? Dat ligt niet aan de monteurs, zo is het invullen nu geregeld.`
  - en: `Many lines help against chance differences, not against an error that goes one way. Whole hours on a Friday point to guessing, and I don’t know yet which way. Shall we write down a few trips on the day itself for a week and lay them next to these? That is not about the technicians, it is how the filling in is set up now.`

### P1
`perf.data.twoway.directions` (kind table):

```js
head: [L('', ''), L('system to floor', 'van systeem naar vloer'), L('floor to system', 'van vloer naar systeem')],
rows: [
  [L('where you start', 'waar je begint'), L('what is already there', 'wat er al staat'), L('what you see happen', 'wat je ziet gebeuren')],
  [L('what you look up', 'wat je opzoekt'), L('whether it happened', 'of het zo is gebeurd'), L('whether it was recorded', 'of het is vastgelegd')],
  [L('what you find', 'wat je vindt'), L('lines that are wrong', 'regels die niet kloppen'), L('what is missing', 'wat ontbreekt')],
],
```

`perf.data.goodenough.range` (kind table; its labels match the new card text of m6):

```js
head: [L('on the board', 'op het bord'), L('78', '78'), L('91', '91')],
rows: [
  [L('true value', 'echte waarde'), L('75 to 81', '75 tot 81'), L('88 to 94', '88 tot 94')],
  [L('limit of 90', 'grens van 90'), L('stays below', 'blijft eronder'), L('can be below', 'kan eronder liggen')],
  [L('the error', 'de fout'), L('does not matter', 'doet er niet toe'), L('does matter', 'doet er wel toe')],
],
```

`L` here is `(en, nl)`, as in the pictures file. The lesson `alt` texts of the two tables still fit.

## Checks on the replacements

- All replacements applied together in a scratch copy: `lintQuestion` over 35 items in nl and in en, **0 findings**.
- Key positions on first run: 6 / 6 / 6 / 7. No key is the unique longest or shortest option, in nl or en.
- No teach block over 80 words.
- `checkLesson`, `checkParts` and `danglingRefs` give on the fixed copy the same messages as on the draft (20 per language, all from the draft format: parts not yet flattened), nothing new.
- Picture labels occur in the lesson text in both languages; the turned tables and the retitled chart were rendered and looked at.

## Sources

| Claim | What I could read | Holds? |
|---|---|---|
| Bias: difference between the average of measurements and the true value (NIST 2.1.1.3) | The page (definition and how to reduce bias), through a fetch summary | Yes. The page does not say in those words that more data leaves it; that follows from the definition |
| Checking both ways (ACCA, "The audit of assertions") | The page: occurrence starts at the ledger, completeness at the source document | Yes, and the lesson labels the move to the floor as its own |
| Fit for use (UK Government Data Quality Framework) | The page | Yes. The lesson names no source |
| 20 clean records, up to about 14 in 100 (rule of three, Hanley and Lippman-Hand 1983) | Only the reference record in PubMed (no abstract); **the paper was not read**. Arithmetic recalculated myself | The arithmetic holds; the lesson names no author |
| Low response need not mean bias (Groves 2006, POQ 70(5)) | The abstract only | Yes: nonresponse "can, but need not" cause bias; the abstract adds that bias is often present |
| Two scorers differ | No study claimed | Fine: the lesson says to test on site |
| Microstops count in performance | The app's own Engineering text | Used for G2 |
| Forget, guess, choose; four choices; five questions; talk or target | Craft | Five questions are labelled; m14 labels talk or target too |

## Re-review 1 (c41f028 to de86d89)

### Verdicts

| Lesson | Verdict |
|---|---|
| `error` | **Changes needed** |
| `twoway` | **Changes needed** |
| `goodenough` | **Approve** |
| `ratings` | **Approve** |

Compared the whole topic with my replacement text: the writer differs only in the dots paragraph, "op het bord" / "on the board", the Dutch option 2 of `goodenough` practice 3, "senior management" (two places) and the first header of the turned table. Everything else is as written above.

### The points asked

- **Dots paragraph.** Right idea and needed: it says what a dot is, which way is longer, what stacking means and what the line is. The stacking sentence is garbled in both languages (RT1). Dropping "Above... below" is no loss: the two panel titles use the card's own words ("steeds te laag", "nu te hoog, dan te laag").
- **"richting" / "direction".** Fine. Rendered at 320 and 390 px, light and dark, both languages: no broken words, no sideways scroll.
- **m6 and the Dutch option.** Both read naturally; the explanations still fit.
- **"senior management".** Used for the directors in both places (nl "directie"). "management" in `ratings` practice 3 is nl "leiding", another group, which is right. Every other "board" is the wall board.
- **G1.** Only "ongeveer 15 van de 100" / "about 15 in 100" is on screen; no 14 in lesson text, notes or pictures. The README still quotes 14 in the copied "what was really read" table, next to the line that explains both numbers; not on screen.
- **G2.** No place in the topic calls short stops availability, and the situation no longer uses that word. Agrees with the Engineering lessons.
- **T2.** The new card is right. The worked example below it still has the learner write on the board (RT2); I missed that the first time.
- **Changed options.** The explanations fit in both languages.

### Open findings and replacement text

**RT1 (Important). `error`, part `ways`, teach 1, second paragraph.** "Boven elkaar passen ze alleen niet naast elkaar" and "Stacked dots only do not fit side by side" cannot be followed.
- nl: `In de tekening duurt elke stop echt 12 minuten. Elk stipje is een genoteerde stop; verder naar rechts is langer. Stipjes op elkaar zijn even lang genoteerd. De streep is geen doel, maar de echte waarde.`
- en: `In the drawing each stop really takes 12 minutes. Each dot is one stop as written down; further right is longer. Dots on top of each other were written down as the same length. The line is the true value, not a target.`

The card is then 81 words (nl) and 86 (en), under 90. In this chart dots stack only at the same value.

**RT2 (Minor). `twoway`, part `lean`, example, last sentence.** "Bij het cijfer op het bord schrijf je" goes against the new card: report it, change nothing yourself.
- nl: replace that sentence with `Na overleg met je projectleider vraag je wie het cijfer beheert om erbij te zetten: korte stops ontbreken.`
- en: replace "Next to the number on the board you write: short stops are missing." with `After talking to your project lead, you ask whoever looks after the number to add: short stops are missing.`

Checks on de86d89: `lintQuestion` 0 findings on 35 items in nl and en; no key clearly longest or shortest; key positions 6/6/6/7; `validate.js` messages the same in number as before (20 per language, from the draft format).
