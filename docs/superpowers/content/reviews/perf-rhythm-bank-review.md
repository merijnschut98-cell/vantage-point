# Review: practice test draft perf.rhythm (37 items, 4 charts)

Reviewed 23 Dec 2026, worktree `.claude/worktrees/rhythm-bank`, commit d28a05cd. Drafts were not edited. Replacements were tried in `/tmp/claude-0/s/442179695426/scratchpad/review-rhythm-bank/` (`patch.mjs`): with all of them applied, `checkBank`, `checkChart`, `lintBank` and `lintQuestion` give 0 errors and 0 lint findings; the one warning (`num`) stays; key positions stay 7,7,7,7.

## Verdict

Fix first. The base is sound: keys agree with the lessons, the rule for red and the serious event are in the lessons' words, and the four old items keep their idea. Seven Important points: one lesson question in other clothes (b22), one item that tests a rule this module does not teach (b27), one defensible second answer (b30), and four places where the key can be picked without knowing the lesson.

## Own answers against the key

**This was not a blind test.** The first read of `bank.nl.js` printed the keys, so I could not answer without them. Instead I tried to defend every wrong option against the lesson text. I found no item where I would mark another option as the key. A second answer can be defended in:

- b30: "a straight line from June to the year goal" reads as the needed-pace line (I3).
- b24: month and year to date can be swapped without breaking the story (m5).
- b10: "After the 20th we cannot hire anyone" can also be read as "fixed: others set this" (m3).

## The author's doubts

| Item | Judgement |
|---|---|
| b23 against `moreteams#r3` | The scene differs, but the key is the card sentence "Eén rustige ochtend zegt niets". Replace (I7). |
| b22 against `calendar#c1` | Same key, same option pattern (yes, no, someone else handles it, "I don't know, ask HR"). Replace (I1). |
| b27 against `perf.variation` b11 | Too close in the move (run below the average inside the limits), and the run rule is not taught here. Replace (I2). |
| b36 too easy | Easy, mainly because only one option speaks of the year being ahead. Minor (m9). |
| b10 on a phone | Fine. Rendered at 320 px: four statements, then four short labels, all readable with a little scroll. |
| b30 straight line | Not clearly wrong as worded. Important (I3). |
| 37 items | Fine. The validator wants no holes, and the extra item is in a cell that can use it. |
| One `best` item | Right. I found no second item that needs it. |

## Important

### I1. b22 is a lesson question in other clothes

`calendar#c1` asks "may he change working hours just like that?" and its key is "Dat weet ik niet zeker; vraag het aan HR voor je het vastlegt". b22 asks "can he do that just like that?" and its key is "Dat weet ik niet. Vraag HR nu al ...", with the same three kinds of wrong option. A learner who did the lesson recognises it on sight. The replacement keeps the Expert aim (where your role ends) but tests the timing and the "a trial or another name does not count" misconception.

**b22 replacement**

nl
- q: Een Nederlandse manager wil maandag een verplichte dagstart invoeren. “Over een maand vraag ik HR wel naar de ondernemingsraad,” zegt hij, “dan weten we of het werkt.” Wat zeg je?
- options, in this order (* = key):
  1. “Niet doen: een dagstart mag pas na schriftelijk ja van de raad.”
  2. “Prima, een proefmaand hoeft HR nog niet als regeling te zien.”
  3. “Prima, noem het dagstart, dan is het geen werkoverleg voor de raad.”
  4. * “Vraag het HR nu al. Terugdraaien kost straks meer dan even wachten.”
- why: Of een dagstart onder de instemming van de raad valt, is een vraag voor HR, en die stel je vroeg. Een overleg dat na de start weer weg moet, kost vertrouwen. Of een proefmaand of een andere naam iets uitmaakt, kun jij niet zeggen.
- source: perf.rhythm.moreteams, quote: Of een dagstart daaronder valt, is een vraag voor HR. Stel die vroeg.

en
- q: A manager in the Netherlands wants to start a compulsory daily start on Monday. “I will ask HR about the works council in a month,” he says, “when we know if it works.” What do you say?
- options, in this order (* = key):
  1. “Don’t: first get a written yes from the council, and then start it.”
  2. “Fine, HR need not see a trial month as a scheme for meetings yet.”
  3. “Fine, call it a daily start, then it is no work meeting for the council.”
  4. * “Ask HR now. Undoing it afterwards costs a lot more than waiting a little.”
- why: Whether a daily start needs the council’s consent is a question for HR, and you ask it early. A meeting that has to go again after it started costs trust. Whether a trial month or another name makes a difference is not for you to say.
- source: perf.rhythm.moreteams, quote: Whether a daily start falls under that is a question for HR. Ask it early.

### I2. b27 tests the run rule of another module; the branch "too early to tell" is not tested

No perf.rhythm lesson says that eight or more on one side of the average is a signal; `monthly` only asks "is there a signal?" and links to Variation and decisions. A learner who did only this module has to guess, and one who did `perf.variation` answers b11 of that bank again. The central branch of the rule for red that `monthly` does teach (fewer than about ten points: "too early to tell", with a name and a date) has no item. The replacement tests that branch, still with a chart. It does not reuse the "what do you bring with a red April" question. The new series (89, 85, 91, 84, 87, 83, 81) has seven points, no run of eight, and no value set shared with a lesson chart. Rendered at 320 px, nl and en, light and dark: readable, and the answer is not drawn.

Chart replacement in `bank.pictures.js` (no `refs`, so no limits and no average):

```js
  // b27: seven weekly points, too few to judge
  'perf.rhythm.test.signal': {
    kind: 'chart', type: 'line', title: L('Delivered on time per week', 'Op tijd geleverd per week'),
    x: { from: 1, title: L('week') }, axis: { min: 70, max: 100, step: 10, unit: L('%') },
    series: [s('solid', L('on time', 'op tijd'), [89, 85, 91, 84, 87, 83, 81])],
  },
```

**b27 replacement**

nl
- q: De maandregel “op tijd geleverd” is rood. Er is geen actiegrens, en meer dan deze zeven weken zijn er niet. De as begint bij 70, niet bij nul. Wat zet je bij de regel?
- options, in this order (* = key):
  1. “Binnen de gewone schommeling, dus deze week geen actie nodig.”
  2. * “Te vroeg om te zeggen. Kim maakt de grafiek, 1 juni kijken we.”
  3. “Week 7 was de laagste, dus we zoeken uit wat er toen misging.”
  4. “De lijn zakt, dus een signaal: telling nakijken, dan oorzaak.”
- why: Met zeven punten en zonder grenzen kun je niet zeggen of er iets veranderd is. Noteer dat, met wie de grafiek regelt en wanneer je weer kijkt. “Gewone schommeling” en “signaal” kun je allebei nog niet weten, en bij één lage week zoek je niet meteen een oorzaak.
- source: perf.rhythm.monthly, quote: met wie de grafiek regelt en wanneer je weer kijkt.

en
- q: The monthly “delivered on time” row is red. There is no action line, and these seven weeks are all there is. The axis starts at 70, not at zero. What do you note on the row?
- options, in this order (* = key):
  1. “Within normal variation, so no action is needed this week.”
  2. * “Too early to tell. Kim makes the chart, we look on 1 June.”
  3. “Week 7 was the lowest, so we find out what went wrong then.”
  4. “The line is falling, so a signal: check the count, then cause.”
- why: With seven points and no limits you cannot say whether anything has changed. Note that, with who arranges the chart and when you look again. You cannot know yet whether it is ordinary variation or a signal, and one low week is no reason to look for a cause at once.
- source: perf.rhythm.monthly, quote: with who arranges the chart and when you look again.

### I3. b30 has a defensible second answer

"Van juni een rechte lijn omhoog trekken naar het jaardoel" is what a project lead draws to show the pace still needed, and the `adjust` lesson itself names that needed pace ("ruim 120 per maand nodig"). Make the wrong line claim to be a forecast; then it is plainly wrong, and it shares the key's words.

**b30 replacement**

nl
- options, in this order (* = key):
  1. * Een streepjeslijn in het huidige tempo, van juni tot december
  2. Een streepjeslijn van juni recht naar 84, als verwachting
  3. Het doel verlagen tot de hoogte waar je in dit tempo uitkomt
  4. Een lijn met januari tot en met juni van vorig jaar ernaast
- why: De pagina laat werkelijk en doel zien, maar niet wat je verwacht. In dit tempo kom je niet op 84, dus een verwachting die daar recht heen loopt is een wens. Een verlaagde doellijn verandert het doel stil, en vorig jaar zegt niet waar je uitkomt.

en
- options, in this order (* = key):
  1. * A dashed line at the present pace, running from June to December
  2. A dashed line from June straight to 84, shown as the forecast
  3. Lowering the goal to the height this pace would take you to
  4. A line with January to June of last year next to it
- why: The page shows actual and goal, but not what you expect. At this pace you do not reach 84, so a forecast running straight there is a wish. A lowered goal line changes the goal quietly, and last year does not say where you will end up.

### I4. b29: only the key is reasonable

"Er staan er al 300" contradicts the stem (end of June) and the chart, and "De streepjeslijn is het plan" contradicts the legend. At Gevorderd the wrong options should be the two confusions the lesson teaches: forecast taken as done, and resources or goal written down as the forecast.

**b29 replacement**

nl
- options, in this order (* = key):
  1. “Klopt, dit tempo halen we al zes maanden, dus die 300 is binnen.”
  2. “Met een ploeg erbij halen we 360, dus zet dat als verwachting.”
  3. “Dan maken we van 300 het jaardoel, want daar komen we op uit.”
  4. * “Die 300 is een schatting, en ze blijft onder het doel van 360.”

en
- options, in this order (* = key):
  1. “Right, we have kept this pace for six months, so 300 is in the bag.”
  2. “With one more crew we reach 360, so put that as the forecast.”
  3. “Then let us make 300 the year goal, as that is where we end up.”
  4. * “That 300 is an estimate, and it stays below the goal of 360.”

### I5. b16 and b17: the key is the only calm option and repeats the card

Both keys are the card sentence, and the other three are pushy or rude, so tone alone gives the answer (writing checklist and question standard 3). The replacements give wrong options a colleague might really do.

**b16 replacement**

nl
- options, in this order (* = key):
  1. Je telt weer tot vijf en kijkt Daan aan tot hij iets noemt
  2. Je zegt dat hij dan vast tijd heeft om Kim te helpen
  3. * Je bedankt Daan en gaat door met de volgende vraag
  4. Je noemt zelf wat hij volgens jou nodig heeft en vraagt of dat klopt

en
- options, in this order (* = key):
  1. You count to five again and look at Daan until he names something
  2. You say that he will surely have time to help Kim then
  3. * You thank Daan and move on to the next question
  4. You name what you think he needs and ask him whether that is right

**b17 replacement**

nl
- options, in this order (* = key):
  1. * Rustig zijn naam zeggen en wachten tot hij je aankijkt
  2. Dwars door zijn verhaal heen zeggen wie er na de start blijft
  3. Wachten op een adempauze, ook als die nog minuten uitblijft
  4. Zachtjes de volgende vraag alvast aan zijn buurman stellen

en
- options, in this order (* = key):
  1. * Say his name calmly and then wait until he looks over at you
  2. Say straight through his story who stays behind after the start
  3. Wait for a pause for breath, even if it takes minutes to come
  4. Quietly put the next question to the person standing beside him

### I6. b2: the key is visible by its form

The key is the only option that does not start with "Ja" or "Dat maakt niet uit" and the only one with a condition; "grote keuzes hebben geen vaste plek nodig" is a straw man. One wrong option now has the key's opening.

**b2 replacement**

nl
- options, in this order (* = key):
  1. * “Het kan goed werken, als duidelijk is wie daar wat beslist.”
  2. “Voer toch een kwartaaloverleg in, want dat is de vaste opbouw.”
  3. “Dat werkt niet, want grote keuzes vragen drie maanden aan cijfers.”
  4. “Het kan goed werken, zolang de directie de maandcijfers krijgt.”

en
- options, in this order (* = key):
  1. * “It can work well, if it is clear who decides what there.”
  2. “Better add a quarterly meeting, as that is the fixed set-up.”
  3. “That does not work, since big choices need three months of figures.”
  4. “It can work well, as long as senior management gets monthly figures.”

### I7. b23 at Expert is recognising a card sentence

"Eén ochtend zegt weinig. Laten we een paar weken tellen" is the card almost word for word, and its move (look first) is that of `moreteams#r3`. The replacement gives the count and asks what it says, which is what Expert adds: judge by what happens after, not by how often someone asks.

**b23 replacement**

nl
- q: Drie weken telde je mee bij een dagstart. Twee keer vroeg iemand hulp, en beide keren ging het werk die dag anders. De manager: “Maar twee vragen? Lege vorm, stop ermee.” Wat zeg je?
- options, in this order (* = key):
  1. “Eens. Minder dan één vraag per week betekent dat het vorm is.”
  2. “Dan spreken we af wie er morgen met een hulpvraag komt.”
  3. * “Beide vragen veranderden het werk. De start doet dus nog iets.”
  4. “Dan tellen we drie weken door, want dit zegt nog helemaal niets.”
- why: Of een start iets doet, zie je aan wat er na een vraag gebeurt, niet aan het aantal alleen. Hier leidde elke hulpvraag tot ander werk. Een vraag afspreken maakt er juist een vorm van.

en
- q: For three weeks you counted at a daily start. Twice someone asked for help, and both times the work went differently that day. The manager: “Only two? An empty form, stop it.” What do you say?
- options, in this order (* = key):
  1. “Agreed. Less than one call for help a week means it is just form.”
  2. “Then let us agree who will bring a call for help tomorrow.”
  3. * “Both calls changed the work, so this start is still doing something.”
  4. “Then we count three more weeks, as this says nothing yet.”
- why: Whether a start does something shows in what happens after a call for help, not in the number alone. Here each call led to different work. Arranging a question turns it into a form.

## Minor

### m1. b1: the key is the only option with a name

Give the wrong options the same name.

**b1 replacement**

nl
- options, in this order (* = key):
  1. “In het dagoverleg bespreekt Joris ’s ochtends hoe het in de bakkerij gaat.”
  2. “Het dagoverleg van Joris begint om zes uur en heeft een vaste agenda.”
  3. * “In het dagoverleg verdeelt Joris wie welke spoedbestelling vandaag maakt.”
  4. “Het dagoverleg houdt Joris en de bakkers goed op de hoogte van vandaag.”

en
- options, in this order (* = key):
  1. “In the daily meeting Joris talks in the morning about how things go.”
  2. “Joris’s daily meeting starts at six and has a fixed agenda to follow.”
  3. * “In the daily meeting Joris decides who makes which rush order today.”
  4. “The daily meeting keeps Joris and the bakers well informed of today.”

### m2. b8: "Doet deze stap iets, gezien het cijfer?" is stiff

"Open" for three months also suggests the step was never taken, which makes a question about the number odd.

**b8 replacement**

nl
- q: Een actie voor een hotelkeuken staat al drie maanden op de lijst. Welke vragen helpen kiezen wat ermee gebeurt? Kies alle juiste antwoorden.
- options, in this order (* = key):
  1. Wie heeft deze actie destijds voorgesteld?
  2. * Is het probleem waarvoor ze was er nog?
  3. * Past dit op een lijst, of is het een project?
  4. Hoeveel tijd is er al in gestoken?
  5. * Is het cijfer door deze stap veranderd?

en
- q: An action for a hotel kitchen has been on the list for three months. Which questions help to choose what happens to it? Select all that apply.
- options, in this order (* = key):
  1. Who proposed this action at the time?
  2. * Is the problem it was meant for still there?
  3. * Does this fit on a list, or is it a project?
  4. How much time has been put into it already?
  5. * Has this step changed the number?

### m3. b10: two labels can fit one statement

"Staat vast: anderen bepalen dit" also fits the hiring date. A label about the group only fits the report. The `why` stays.

**b10 replacement**

nl
- pairs:
  - “Na de 20e kunnen we niemand meer inhuren.” -> De laatste dag voor het besluit
  - “De orderverwachting is de 15e klaar.” -> De dag dat de cijfers er zijn
  - “Het moederbedrijf wil ons rapport op de 8e.” -> Een vaste datum van het concern
  - “Mijn uur met de teamleiders prik ik zelf.” -> Kan de manager zelf verschuiven

en
- pairs:
  - “After the 20th we cannot hire anyone.” -> The last day for the decision
  - “The order forecast is ready on the 15th.” -> The day the numbers are there
  - “The parent company wants our report on the 8th.” -> A fixed date set by the group
  - “I set my hour with the team leaders myself.” -> The manager can move this himself

### m4. b12: the key is the only option without "manager"



**b12 replacement**

nl
- options, in this order (* = key):
  1. “Kijk gerust naar de manager, dan weet hij goed wat er speelt.”
  2. “Geef ieder één minuut, dan blijven de verslagen lekker kort.”
  3. * “Vertel het aan elkaar: wat zit vandaag in de weg, en wie helpt?”
  4. “Zeg ieder wat je gisteren afkreeg, dan is de manager weer bij.”
- why: De dagstart is van het team: samen zien wat vandaag in de weg zit. Kortere verslagen of opsommen wat af is, blijft een rondje voor de chef.

en
- options, in this order (* = key):
  1. “Do look at the manager, then he knows well what is going on.”
  2. “Give people a minute apiece, then the reports stay nice and short.”
  3. * “Tell each other: what is in the way today, and who will help?”
  4. “Each say what you got done yesterday, so the manager is up to date.”
- why: The daily start belongs to the team: seeing together what is in the way today. Shorter reports or listing what got done is still a round for the boss.

### m5. b24: sentences 2 and 3 can be swapped

"Tel januari en februari erbij" can only follow March. Stem and `why` stay.

**b24 replacement**

nl
- items, in the right order:
  1. “We willen elke maand minstens 500 vragen afhandelen.”
  2. “In maart waren het er 470: rood.”
  3. “Tel januari en februari erbij: 1520 tegen 1500, groen.”
  4. “We lopen dus nog voor, al haalde maart het niet.”

en
- items, in the right order:
  1. “We want to handle at least 500 questions each month.”
  2. “In March it was 470: red.”
  3. “Add January and February: 1520 against 1500, green.”
  4. “So we are still ahead, although March fell short.”

### m6. b25: the key is the only hedged, two-part option

One wrong option now has the same opening and a conclusion the chart contradicts.

**b25 replacement**

nl
- options, in this order (* = key):
  1. * “Maart en april haalden het plan niet. Waardoor, staat hier niet.”
  2. “Sinds maart werkt de werkplaats duidelijk slechter dan daarvoor.”
  3. “Maart en april haalden het plan niet, er kwamen dus minder klanten.”
  4. “Het plan voor maart en april lag te hoog voor deze werkplaats.”
- why: In maart en april bleef de werkelijke kolom onder het plan: die maanden zijn rood. Het aantal beurten steeg wel. Rood zegt alleen dat het plan niet gehaald is, niet waardoor, en vier maanden bewijzen geen verslechtering.

en
- options, in this order (* = key):
  1. * “March and April missed the plan. The chart does not say why.”
  2. “Since March the workshop has clearly been working worse than before.”
  3. “March and April missed the plan, so fewer customers came in.”
  4. “The plan for March and April was too high for this workshop.”
- why: In March and April the actual column stayed below the plan: those months are red. The number of services still went up. Red only says that the plan was missed, not why, and four months do not prove things got worse.

### m7. b32: "who was wrong" is not a tempting option



**b32 replacement**

nl
- options, in this order (* = key):
  1. * Wie het de mensen die tellen vertelt
  2. Dat de telling voor de zekerheid nog even doorloopt
  3. Dat de telling stopt als de volgende kwartaalreview het bevestigt
  4. * Waar de tijd van die telling nu heen gaat
- why: Stoppen is pas klaar als de mensen het horen en hun tijd een plek heeft. Doorlopen voor de zekerheid of wachten op de volgende review is niet stoppen.

en
- options, in this order (* = key):
  1. * Who tells the people who do the counting
  2. That the count carries on for a while, to be safe
  3. That the count stops once the next quarterly review confirms it
  4. * Where the time spent on the count goes now
- why: Stopping is only done when the people hear it and their time has a place. Carrying on to be safe or waiting for the next review is not stopping.

### m8. b34 says "beste" but is not a best item

Only the last sentence of `q` changes; options, answer and `why` stay.

**b34 replacement**

nl
- q: Een afdelingshoofd wil “medewerkerstevredenheid” elke dag in de dagstart, “om het in het achterhoofd te houden”. De enquête is twee keer per jaar. Wat antwoord je?

en
- q: A department head wants “staff satisfaction” in the daily start every day, “to keep it in mind”. The survey runs twice a year. What do you answer?

### m9. b36: only one option says the year is ahead

Two options now say so, and the learner has to keep the red months red. Stem and `why` stay.

**b36 replacement**

nl
- options, in this order (* = key):
  1. * Over het jaar voor op plan; maart en april blijven rood
  2. Over het jaar voor op plan, dus maart en april zijn niet rood meer
  3. Achter op plan, want maart en april, de laatste maanden, zijn rood
  4. Rood voor het jaar, want dat krijgt de kleur van april

en
- options, in this order (* = key):
  1. * Ahead of plan over the year; March and April stay red
  2. Ahead of plan over the year, so March and April are no longer red
  3. Behind plan, because March and April, the latest months, are red
  4. Red for the year, as the year takes the colour of April

### m10. b37: wording of the instruction

nl `q`: change "Kies alles wat klopt." to "Kies alle juiste antwoorden." The English stays.

### m11. Coverage: taught, but not in the bank

No change required; take these along if an item is rewritten later. The lesson questions already cover most of them.

- `cadence` Gevorderd: compare with the usual level, not the bad week; count the hours before you add an action.
- `daystart` Gevorderd: reading the pattern over weeks (nothing goes up, everything goes up), which the proposal names as what this level adds.
- `review` Werkkennis: the one-page countermeasure and sending it two days before; a level that is not good enough goes to an improvement project.
- `review` Gevorderd: b29 to b31 are all goal against forecast; moving people or money (what it leaves undone, who decides) and when a goal may change have no item. b29 also shows a dashed forecast, which helps with b30 if both are drawn.

## Checked and found in order

- **Old items b34 to b37.** The tested idea is kept in all four. All four quotes stand word for word in the new lessons, nl and en (b34, b35 in `cadence`; b36, b37 in `monthly`). None says that a red month alone needs a countermeasure: b36 says four months do not show a change, b37 says not every red month calls for an action.
- **`close`.** Only b9 has one. A short extra meeting is acceptable in `calendar` (its recall question marks a new meeting as also defensible), and the `why` says when it loses.
- **Rule for red and the serious event.** b25, b27, b28, b36 and b37 agree with `monthly`; b28 has "altijd uitgezocht, wat de kleur ook is" and does not wait for the review.
- **Other banks.** Compared with `pm.perform`, `pm.run`, `pm.land`, `pm.formats` and the drafts of `perf.conversation`, `perf.variation`, `perf.behaviour` and `perf.data` (the last two were not in the author's script). Near: `pm.land` b28 and b14 here (a day start that runs long; the answers differ), `perf.behaviour` b17 and b22 (ask HR; solved by I1), `perf.variation` b11 and b27 (solved by I2). No other overlap worth a change.
- **Charts.** All four rendered on the real question screen at 320 px, nl and en, light and dark. Nothing is cut off or overlaps, the drawing is 254 px wide, and the legend carries the meaning without colour. b25, b29 and b30 are readable and do not give the answer away by drawing. b27's numbers are right as drawn (nine weeks below the average, none outside the limits); it is replaced for what it tests.

## Ids of b34 to b37

**No new numbers are needed.** The full id is `<source.lesson>#b<n>` (`bankQuestionId` in `src/content/courses/index.js`), so `perf.rhythm.cadence#b34`, `#b35`, `perf.rhythm.monthly#b36` and `#b37` are already new ids. The migration design (`docs/superpowers/specs/2026-12-21-perf-id-migration-design.md`, 3.3) asks exactly that and does not alias bank ids; the release 0 plan notes that bank ids never reach the review table. The only stored copies are in `tests[…].items`, which stay as history. Numbers are unique per module bank, so b34 to b37 in `perf.rhythm` clash with nothing.

## For the integrator

- By wave 5 `pm.perform` has left `BANKS` (at wave 1) and these four sit in `docs/superpowers/content/drafts/pm.perform-bank-waiting/`. Delete them there when this bank is wired; do not copy the old texts over the reviewed ones. No `retired` entry is needed for them.
- `bank.README.md`: update the b27 recalculation line, the b22 source note and the closest pairs for b22, b23 and b27.
- `npm test` and the browser suites were not run.

## Re-review 1

Reviewed 23 Dec 2026, fix commit b81347e2. Drafts were not edited. All replacements below were tried in `/tmp/claude-0/s/442179695426/scratchpad/rereview-rhythm-bank/` (`patch.py`, `check.mjs`): `checkBank` and `checkChart` give 0 errors, `lintBank` and `lintQuestion` 0 findings, key positions stay 7,7,7,7.

### Verdict

Fix first, small round: three Important items (b6, b12, b36) and two Minor ones (b27, b22). Nothing else.

### Blind test

All 34 choice items answered before the key: **33 of 34**. The one difference is b6 (my answer: the line with a due date and a report; key: the line with a count date). A second answer also seemed possible in b9 (the extra meeting, which `close` already covers) and b27 (I hesitated over “Kim makes the chart” while a chart is on screen).

### The first review's findings

- **Solved, nl and en:** I1 (b22), I3 (b30), I4 (b29), I5 (b16, b17), I6 (b2), I7 (b23), m1, m2, m3, m5, m6, m7, m8, m9, m10. I2 (b27) is solved in substance; see R4. m4 (b12) was applied, but see R2. m9 (b36) was applied, but see R3.
- **Author's deviations, all accepted:** b22 option 2 (clearer than the proposal); b23 options 1 and 4 (no stronger second answer: option 4 is answered by the effect named in the stem); the explanations of b16, b17 and b29 (each now matches its options, and b29 agrees with `adjust` on extra people); removing `answer` from b32 (a select-all has `answers` only, the validator passes).
- **Charts at 320 px** (nl and en, light; drawing 254 px): b25, b27, b29 and b30 are readable with their options, nothing is cut off or overlaps, and none draws the answer.
- **b27 and the rule for red:** options 1 and 4 use the module's words (“binnen de gewone schommeling”, “eerst de telling, dan de oorzaak”). The key drops “nog” from “nog te vroeg om te zeggen” and the explanation leaves out the threshold “about ten points” (R4).
- **Lesson questions in other clothes:** b12 replace (R2); b36 replace (R3); b27 against `followup` accept: the key has the same shape (“too early”, a name, a date), but the traps are the rule for red (ordinary variation, lowest week, signal), which the practice question does not have.


### R1. b6: two defensible answers (Important)

Not changed in the fix round; found by the blind test. “Ana hangt de instructie voor lakens vóór 1 juni op en meldt dat in het overleg” has an owner and a due date; the key has a count date but no date for the work itself, and the module teaches both. Give the key both. Change the option and `answer`.

- **nl** b6
  - Old: `Ana hangt de vouwinstructie op; op 1 juni telt zij de teruggestuurde lakens`
  - New: `Ana hangt de instructie voor lakens vóór 1 juni op; op 1 juli telt zij retouren`
- **en** b6
  - Old: `Ana puts up the folding instruction; on 1 June she counts the returned sheets`
  - New: `Ana puts up the sheet folding steps before 1 June; on 1 July she counts returns`

### R2. b12: the pre-question of `tenminutes` in other clothes (Important)

Same key (see what is in the way today, and who helps) and same trap (telling the boss what you did yesterday). New item, same source quote; the key stays on position 3. Replace stem, four options, `answer` and `why`.

- **nl** b12
  - Old: `Bij de dagstart van een drukkerij praat ieder om de beurt tegen de manager, die erbij staat. Wat zeg je tegen de ploeg?`
  - New: `Bij de dagstart van een drukkerij staat de manager erbij. Aan welke zin hoor je dat het team met elkaar over het werk praat?`
  - Old: `“Kijk gerust naar de manager, dan weet hij goed wat er speelt.”`
  - New: `“Baas, Sanne en ik hebben de folders van gisteren samen afgekregen.”`
  - Old: `“Geef ieder één minuut, dan blijven de verslagen lekker kort.”`
  - New: `“Sanne en ik melden u even dat de snijmachine weer vastliep.”`
  - Old: `“Vertel het aan elkaar: wat zit vandaag in de weg, en wie helpt?”`
  - New: `“Sanne, jij wacht op papier. Ik heb een pallet over, wil je die?”`
  - Old: `“Zeg ieder wat je gisteren afkreeg, dan is de manager weer bij.”`
  - New: `“Sanne doet vandaag de posters, zoals u vorige week vroeg.”`
  - Old: `De dagstart is van het team: samen zien wat vandaag in de weg zit. Kortere verslagen of opsommen wat af is, blijft een rondje voor de chef.`
  - New: `Wie een collega aanspreekt op wat die nodig heeft, praat met het team over het werk. Aan de baas melden wat af is of misging, blijft een rondje voor de chef, hoe kort ook.`
- **en** b12
  - Old: `At a print shop’s daily start each person in turn talks to the manager, who is standing by. What do you say to the team?`
  - New: `At a print shop’s daily start the manager is standing by. Which sentence shows the team talking with each other about the work?`
  - Old: `“Do look at the manager, then he knows well what is going on.”`
  - New: `“Boss, Sanne and I got the leaflets finished together yesterday.”`
  - Old: `“Give people a minute apiece, then the reports stay nice and short.”`
  - New: `“Sanne and I just want to tell you that the cutter jammed again.”`
  - Old: `“Tell each other: what is in the way today, and who will help?”`
  - New: `“Sanne, you are waiting for paper. I have a spare pallet, want it?”`
  - Old: `“Each say what you got done yesterday, so the manager is up to date.”`
  - New: `“Sanne is doing the posters today, as you asked us to last week.”`
  - Old: `The daily start belongs to the team: seeing together what is in the way today. Shorter reports or listing what got done is still a round for the boss.`
  - New: `Speaking to a colleague about what they need is talking with the team about the work. Telling the boss what got finished or went wrong is still a round for the boss, however short.`

### R3. b36: the select-all of `decidemonth` in other clothes (Important)

Same trap (the year is ahead, so the red months are fine) and same key (ahead over the year, red months stay). New trap from the same source quote, which no lesson question has: comparing the total so far with the whole-year plan. Key stays on position 1. Replace the end of the stem, four options, `answer` and `why`.

- **nl** b36
  - Old: `Tot en met april 415, plan 400. Wat zegt deze rij?`
  - New: `Tot en met april 415, in april zelf 96, en 1200 voor het hele jaar. Een collega zegt: “Pas 415 van 1200, dus rood.” Wat zeg je?`
  - Old: `Over het jaar voor op plan; maart en april blijven rood`
  - New: `“Tot nu toe was het plan 400, dus met 415 ligt het jaar voor.”`
  - Old: `Over het jaar voor op plan, dus maart en april zijn niet rood meer`
  - New: `“Klopt, want het plan voor dit jaar is 1200 en dit pas 415.”`
  - Old: `Achter op plan, want maart en april, de laatste maanden, zijn rood`
  - New: `“Dat kun je pas in december zeggen, als het jaar vol is.”`
  - Old: `Rood voor het jaar, want dat krijgt de kleur van april`
  - New: `“Kijk naar april: met 96 staat ook het jaar er slecht voor.”`
  - Old: `415 tegen 400: over het jaar tot nu toe ligt de fabriek voor. De kleuren van losse maanden tel je niet op of af. Maart en april blijven wel rood; of er iets veranderd is, zie je aan vier maanden niet.`
  - New: `Het jaar tot nu toe vergelijk je met het plan tot nu toe: vier maanden van 100 is 400, en met 415 ligt het voor. Het jaarplan van 1200 hoort bij eind december, en één maand zegt niet hoe het jaar staat.`
- **en** b36
  - Old: `Through April 415, plan 400. What does this row say?`
  - New: `Through April 415, in April itself 96, and 1200 for the whole year. A colleague says: “Only 415 of 1200, so it is red.” What do you say?`
  - Old: `Ahead of plan over the year; March and April stay red`
  - New: `“The plan so far was 400, so with 415 the year to date is ahead.”`
  - Old: `Ahead of plan over the year, so March and April are no longer red`
  - New: `“Right, as the plan for this year is 1200 and this is 415.”`
  - Old: `Behind plan, because March and April, the latest months, are red`
  - New: `“That will show in December, once the year is complete.”`
  - Old: `Red for the year, as the year takes the colour of April`
  - New: `“Look at April: at 96 the year is in a bad way as well.”`
  - Old: `415 against 400: over the year to date the plant is ahead. You do not add up the colours of single months. March and April stay red; four months do not show whether anything has changed.`
  - New: `You compare the year to date with the plan to date: four months of 100 is 400, and with 415 it is ahead. The year plan of 1200 is for the end of December, and one month does not say how the year stands.`

### R4. b27: only the key names who and when (Minor)

A learner can pick the only option with a name and a date. Give one wrong option the same. Also: the lesson says “nog te vroeg”, the explanation should name the threshold, and “Kim makes the chart” reads oddly under a chart. Change options 1 and 2, `answer` and `why`.

- **nl** b27
  - Old: `“Binnen de gewone schommeling, dus deze week geen actie nodig.”`
  - New: `“Binnen de gewone schommeling. Kim kijkt op 1 juni opnieuw.”`
  - Old: `“Te vroeg om te zeggen. Kim maakt de grafiek, 1 juni kijken we.”`
  - New: `“Nog te vroeg om te zeggen. Kim telt door, 1 juni kijken we.”`
  - Old: `Met zeven punten en zonder grenzen kun je niet zeggen of er iets veranderd is. Noteer dat, met wie de grafiek regelt en wanneer je weer kijkt.`
  - New: `Zonder grafiek met grenzen en zo’n tien punten kun je niet zeggen of er iets veranderd is. Noteer dat, met wie de grafiek regelt en wanneer je weer kijkt.`
- **en** b27
  - Old: `“Within normal variation, so no action is needed this week.”`
  - New: `“Within normal variation. Kim will look again on 1 June.”`
  - Old: `“Too early to tell. Kim makes the chart, we look on 1 June.”`
  - New: `“Too early to tell. Kim keeps counting, we look on 1 June.”`
  - Old: `With seven points and no limits you cannot say whether anything has changed. Note that, with who arranges the chart and when you look again.`
  - New: `Without a chart with limits and about ten points you cannot say whether anything has changed. Note that, with who arranges the chart and when you look again.`

### R5. b22: “call it a daily start” when it already is one (Minor)

The stem already says “dagstart”. Option 3 only.

- **nl** b22
  - Old: `“Prima, noem het dagstart, dan is het geen werkoverleg voor de raad.”`
  - New: `“Prima, het heet dagstart, dus dat is geen werkoverleg voor de raad.”`
- **en** b22
  - Old: `“Fine, call it a daily start, then it is no work meeting for the council.”`
  - New: `“Fine, it is called a daily start, so it is no work meeting for the council.”`
