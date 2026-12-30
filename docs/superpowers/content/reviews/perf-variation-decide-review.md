# Review: perf.variation V3 `decide` (react, nextdata, threshold, pressure)

23 Dec 2026. Drafts at commit a6a8386e, nl and en, read against the proposal, the writing checklist, the finished `signal` and `compare`, and the neighbours `pm.run.decisions`, `pm.stuck.experiment`, `pm.analyse.tollgate`, `eng.spc.limits` and `eng.industry40.alerts`.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `react` | **Changes needed** | Has its own content, but the table contradicts the first part and one question comes from `normal`. |
| `nextdata` | **Changes needed** | The clearest lesson. The example comes too early and the picture skips a step. |
| `threshold` | **Changes needed** | The trade-off is only half shown, in the text and in the chart. |
| `pressure` | **Changes needed** | The strongest idea. Title, one question and the scene need repair. |

18 Important, 11 Minor. No lesson, part, id or slot count changes. One example moves to another part (N2).

**How to read the edits.** `\n` is the line break as it stands inside the text. “Twice” means that the text occurs as an option and as the answer; replace both.

**Checked on a copy with all edits applied:** every old text was found the expected number of times. The author's check (parts, lesson, picture labels, nl and en parity, question lint) gives zero findings. Keys stand at positions 1 to 4 as 5, 4, 5 and 5; no key is clearly the longest or the shortest. The pictures were rendered at 320 px in light, nl and en, before and after: no overlap and no sideways scroll. I looked at the old set in both languages and the new set in nl. Not done: dark, 390 px, the lessons inside the app.

## The points asked about

1. **Does each lesson add something?** Yes, all four.
   - `react`: `eng.spc.limits` has the two mistakes, `signals` has a decision per outcome. New here: choosing between acting and looking further by what you know, and saying aloud that you leave it. It is the narrowest of the four; R2, R3 and R5 keep it apart from its neighbours.
   - `nextdata`: `pm.run.decisions` asks the manager what he needs to see; this lesson tests the request itself. Only `r3` was a copy (N4).
   - `threshold`: `alerts` puts the threshold on the normal variation. New here: moving it, and who does what. The pre question and the spoken task were still about the old part (T2, M7).
   - `pressure`: the agreement beforehand and the look back are taught nowhere else. The junior never goes to the sponsor alone: the project lead is in every part and in the scene.
2. **`react` and the rule for red:** see R1.
3. **The fourth thing to say:** sound, keep it; make it checkable (R4).
4. **`threshold`:** the reasons are right and the serious case is kept apart. The price of a later line is missing (T1).
5. **`pressure`, the title:** “Wanneer denkt u er anders over?” (P1).
6. **Baron and Hershey (1988):** the claim is right. I opened the PDF of the article (bear.warrington.ufl.edu) and read the abstract and introduction: five studies with undergraduates, medical matters and money gambles, thinking rated better after a favourable outcome. The abstract adds that the students knew they had all the information the decision maker had, which carries the pre question (M8).

**Numbers.** Recalculated: base series 84.8, limits 77.1 and 92.6; the marks and runs in the README are right for the old series. The lines in the example (92, 84, 88) and in the situation (92, 85, 88, 95) fit what the text says about them: at 95 the alarm goes off in about nine weeks out of ten, at 88 now and then (assuming roughly bell-shaped weeks).

**Link titles.** All nine exist in both languages, in the live lessons or in the drafts.

## `react`: Ingrijpen, uitzoeken of laten

### R1. Important. The list of weeks is judged more firmly than the rule for red allows

Without a chart with limits the rule says “too early to tell”, plus who arranges the chart and when you look again. The example and the model answer say nothing about a chart. `normal` already allows “I see nothing unusual yet”; that sentence can stay, with the rest of the rule beside it. The card also says you may leave a number only if the level is good enough, and neither case says whether it is. (Average of the twelve weeks: 7.9.)

- **nl**
  - Old: Keuze: laten. Je zegt: “Ik zie nog niets ongewoons. We veranderen niets. Maandag kijk ik weer, en gaan meer klachten over hetzelfde, dan zoek ik dat uit.”
  - New: Het bedrijf wil gemiddeld op hoogstens negen uitkomen, en dat lukt.\n\nKeuze: laten. Je zegt: “Ik zie nog niets ongewoons, maar het is te vroeg om het zeker te zeggen. We veranderen niets. Ik vraag de analist om een grafiek met grenzen en kijk maandag weer. Gaan meer klachten over hetzelfde, dan zoek ik dat uit.”
- **en**
  - Old: Choice: leave it. You say: “I see nothing unusual yet. We change nothing. I will look again on Monday, and if more complaints are about the same thing, I will look into that.”
  - New: The firm wants to average nine at most, and it does.\n\nChoice: leave it. You say: “I see nothing unusual yet, but it is too early to be sure. We change nothing. I will ask the analyst for a chart with limits and look again on Monday. If more complaints are about the same thing, I will look into that.”
- **nl**
  - Old: Is het cijfer al lang te laag, zeg dan niet “niets”: dat hoort in een verbeterproject.
  - New: Is er nog geen grafiek met grenzen, die laat zien hoe ver het cijfer normaal beweegt? Noteer dan “nog te vroeg om te zeggen”, en wie die grafiek regelt.\n\nIs het cijfer al lang niet goed genoeg, laat het dan niet: dat hoort in een verbeterproject.
- **en**
  - Old: If the number has been too low for a long time, do not say “nothing”: that belongs in an improvement project.
  - New: Is there no chart with limits yet, one that shows how far the number normally moves? Then note “too early to tell”, and who arranges that chart.\n\nIf the number has not been good enough for a long time, do not leave it: that belongs in an improvement project.
- **nl**
  - Old: tussen 8 en 13. De klachten zijn gelezen; er zit geen ernstig geval bij.
  - New: tussen 8 en 13, en dat niveau is goed genoeg. De klachten zijn gelezen; er zit geen ernstig geval bij. Er is nog geen grafiek met grenzen, maar een analist kan die maken.
- **en**
  - Old: between 8 and 13. The complaints have been read; there is no serious case among them.
  - New: between 8 and 13, and that level is good enough. The complaints have been read; there is no serious case among them. There is no chart with limits yet, but an analyst can make one.
- **nl**
  - Old: Ik zou nu niets veranderen en maandag weer kijken. Gaan er dan meer klachten over hetzelfde, dan zoeken we dat uit.
  - New: Ik zou nu niets veranderen. Ik vraag de analist om een grafiek met grenzen, en maandag kijken we weer. Gaan er dan meer klachten over hetzelfde, dan zoeken we dat uit.
- **en**
  - Old: I would change nothing now and look again on Monday. If more complaints are then about the same thing, we look into it.
  - New: I would change nothing now. I will ask the analyst for a chart with limits, and on Monday we look again. If more complaints are then about the same thing, we look into it.

### R2. Important. The table teaches the opposite of the first part

Part `three` says: act only when you know what is wrong, otherwise look further. The table then calls every right reaction “terecht ingegrepen”. One match pair also contradicts itself: “nothing changed in the work, yet a new method”.

- **decide.pictures.js**
  - Old: `L('rightly stepped in', 'terecht ingegrepen')`
  - New: `L('rightly reacted', 'terecht gereageerd')`
- **nl**
  - Old: er was niets bijzonders en je grijpt toch in. Mensen
  - New: er was niets bijzonders en je reageert toch. Mensen
- **en**
  - Old: there was nothing special and you step in anyway. People
  - New: there was nothing special and you do something anyway. People
- **nl**
  - Old: de goede uitkomsten: terecht ingegrepen en terecht gelaten.
  - New: de goede uitkomsten: terecht gereageerd en terecht gelaten. Ook uitzoeken is reageren.
- **en**
  - Old: the good outcomes: rightly stepped in and rightly left alone.
  - New: the good outcomes: rightly reacted and rightly left alone. Looking further is reacting too.
- **nl**
  - Old: `dezelfde dag vervangen', 'Terecht ingegrepen']`
  - New: `dezelfde dag vervangen', 'Terecht gereageerd']`
- **en**
  - Old: `replaced the same day', 'Rightly stepped in']`
  - New: `replaced the same day', 'Rightly reacted']`
- **nl**
  - Old: Niets veranderd in het werk, wel een nieuwe werkwijze ingevoerd
  - New: Een week als alle andere, en toch een nieuwe werkwijze ingevoerd
- **en**
  - Old: Nothing changed in the work, yet a new method is brought in
  - New: A week like all the others, yet a new method is brought in
- **nl**
  - Old: De les “Waar regelgrenzen vandaan komen” noemt de twee vergissingen de twee fouten van Deming.
  - New: In “Waar regelgrenzen vandaan komen” heten de vergissingen de twee fouten van Deming.
- **en**
  - Old: The lesson “Where control limits come from” calls the two errors Deming’s two mistakes.
  - New: “Where control limits come from” calls the two errors Deming’s two mistakes.
- **nl**
  - Old: De tabel zet “iets bijzonders” en “niets bijzonders” tegenover “je reageert” en “je reageert niet”. Daar zie je ook
  - New: In de tabel staat “iets bijzonders” of “niets bijzonders” tegenover “je reageert” of “je reageert niet”. Je ziet ook

### R3. Important. `r4` repeats a question from `normal`

`normal` r0 asks about wrongly picked orders, 9 last week and 12 now: look at more weeks first. `r4` is the same question with 11 and 14. The new one tests what only this lesson has: you also read the cases, and an ordinary count is not always a reason to leave it.

- **nl**
  - Old: Een magazijn had deze week 14 verkeerde leveringen, vorige week 11. Wat doe je voor je een reactie kiest?
  - New: Een magazijn had deze week 9 verkeerde leveringen; de twaalf weken ervoor waren het er 6 tot 12. Zeven van de negen komen van de nieuwe inpaktafel. Welke reactie past?
- **nl**
  - Old: Vraag de ploeg wie de drie extra fouten maakte
  - New: Laten: negen past gewoon bij de weken ervoor
- **nl, twice**
  - Old: Leg de weken ervoor ernaast en bekijk de fouten
  - New: Uitzoeken: iemand gaat deze week bij die tafel kijken
- **nl**
  - Old: Stel een dubbele controle in tot het weer 11 is
  - New: Ingrijpen: de nieuwe tafel vandaag nog weghalen
- **nl**
  - Old: Wacht volgende week af en zeg er nu niets over
  - New: Laten: pas boven de twaalf is er reden om te kijken
- **nl**
  - Old: Zonder de eerdere weken weet je niet of 14 bijzonder is. Een naam zoeken of meteen controleren slaat die vraag over.
  - New: Het aantal is gewoon, maar de fouten wijzen naar één plek. Daarom lees je ook de gevallen zelf. De tafel weghalen is gokken zolang je niet weet wat er misgaat.
- **en**
  - Old: A warehouse had 14 wrong deliveries this week, 11 last week. What do you do before you choose a reaction?
  - New: A warehouse had 9 wrong deliveries this week; in the twelve weeks before there were 6 to 12. Seven of the nine come from the new packing table. Which reaction fits?
- **en**
  - Old: Ask the team who made the three extra mistakes
  - New: Leave it: nine simply fits the weeks before
- **en, twice**
  - Old: Put the earlier weeks beside it and read the mistakes
  - New: Look further: someone goes to that table this week
- **en**
  - Old: Set up a double check until the number is back at 11
  - New: Act: take the new table away before the day is over
- **en**
  - Old: Wait for next week and say nothing about it for now
  - New: Leave it: only above twelve is there reason to look
- **en**
  - Old: Without the earlier weeks you do not know whether 14 is unusual. Looking for a name or adding a check skips that question.
  - New: The count is ordinary, but the mistakes point to one place. That is why you also read the cases themselves. Taking the table away is guessing while you do not know what goes wrong.

### R4. Important. The fourth thing to say is sound, but vague, and its question has two nonsense options

Yes, keep four. The fourth is what makes leaving a decision: you say beforehand what would change it, and `threshold` builds on that. But “wanneer” reads as a date, just like the third, and “verder dan we gewend zijn” cannot be checked. Give the range. In `r3`, blame and “numbers say nothing” are options nobody picks.

- **nl**
  - Old: wat je ziet, dat je niets verandert, wanneer je weer kijkt en wanneer je het toch gaat uitzoeken.\n\n“Levering op tijd beweegt zoals de laatste weken. We veranderen niets. Maandag kijk ik weer, en zakt het verder dan we gewend zijn, dan zoek ik het uit.”
  - New: wat je ziet, dat je niets verandert, wanneer je weer kijkt en wat voor jou reden is om het toch uit te zoeken.\n\n“Levering op tijd is 83. De laatste twintig weken lag het tussen 82 en 88. We veranderen niets. Maandag kijk ik weer. Zakt het onder de 82, dan zoek ik het uit.”
- **en**
  - Old: “On-time delivery is moving as in recent weeks. We change nothing. I will look again on Monday, and if it drops further than we are used to, I will find out why.”
  - New: “On-time delivery is 83. Over the last twenty weeks it was between 82 and 88. We change nothing. I will look again on Monday. If it drops below 82, I will look into it.”
- **nl, twice**
  - Old: `'Wanneer je het toch gaat uitzoeken'`
  - New: `'Wat reden is om het toch uit te zoeken'`
- **nl**
  - Old: Wie er de schuld van heeft
  - New: Welke oorzaak je achter het cijfer vermoedt
- **nl**
  - Old: Dat cijfers nu eenmaal niets zeggen
  - New: Dat het volgende week vast beter gaat
- **nl**
  - Old: Een schuldige hoort er niet bij, en cijfers zeggen wel iets.
  - New: Een oorzaak zoek je niet als je niets bijzonders ziet, en of het volgende week beter gaat, weet je niet.
- **en**
  - Old: Who is to blame for it
  - New: Which cause you suspect behind the number
- **en**
  - Old: That numbers do not say anything anyway
  - New: That next week will surely be better
- **en**
  - Old: Blame has no place in it, and numbers do say something.
  - New: You do not look for a cause when you see nothing special, and you do not know whether next week will be better.

### R5. Important. `r1` gives its own answer away

The stem says the week was “heel gewoon”; the key says “niets bijzonders”. Give the weeks and let the learner see it.

- **nl**
  - Old: Een ploeg verandert de werkvolgorde na een week die achteraf heel gewoon was. Welke vergissing is dat?
  - New: Een ploeg telde in de laatste vijftien weken 5 tot 14 fouten per week. Deze week zijn het er 12, en ze gooit meteen de werkvolgorde om. Wat is er gebeurd?
- **nl**
  - Old: Iets echts gemist, want de week had beter gekund
  - New: Iets echts gemist, want 12 is bijna het hoogste aantal
- **nl**
  - Old: Terecht ingegrepen, want de ploeg deed tenminste iets
  - New: Terecht gereageerd, want 12 fouten zijn er te veel
- **nl, twice**
  - Old: Gereageerd op ruis, want er was niets bijzonders
  - New: Gereageerd op ruis, want 12 kwam al vaker voor
- **nl**
  - Old: De week hoorde bij het gewone op en neer. De verandering kost tijd en kan het werk onrustiger maken.
  - New: Twaalf past bij de weken ervoor. De verandering kost tijd en kan het werk onrustiger maken. Is het niveau te hoog, dan hoort dat in een verbeterproject, niet in een reactie op één week.
- **en**
  - Old: A team changes its order of work after a week that turns out to be quite ordinary. Which mistake is that?
  - New: Over the last fifteen weeks a team counted 5 to 14 mistakes a week. This week there are 12, and it changes its order of work at once. What happened?
- **en**
  - Old: Missed something real, as the week could have been better
  - New: Missed something real, as 12 is almost the highest count
- **en**
  - Old: Rightly stepped in, because the team did something at least
  - New: Rightly reacted, because 12 mistakes are too many
- **en, twice**
  - Old: Reacted to noise, because there was nothing special
  - New: Reacted to noise, because 12 had come up before
- **en**
  - Old: The week was part of the ordinary ups and downs. The change costs time and can make the work more restless.
  - New: Twelve fits the weeks before. The change costs time and can unsettle the work. If the level is too high, that belongs in an improvement project, not in a reaction to one week.
- **nl**
  - Old: Geen vergissing, want verbeteren kan geen kwaad
  - New: Geen vergissing, want een nieuwe werkvolgorde kan geen kwaad

## `nextdata`: Heb je nog een cijfer nodig?

### N1. Important. The picture says “ask for the number” before waiting is weighed

The next part, and the order question, say that after a yes you first weigh what waiting costs. The alt text mentions a rule that is not in the picture.

- **nl**
  - Old: Nee: beslis nu. Ja: vraag het cijfer.
  - New: Nee: beslis nu. Ja: weeg wat wachten kost.
- **en**
  - Old: No: decide now. Yes: ask for the number.
  - New: No: decide now. Yes: weigh what waiting costs.
- **decide.pictures.js**
  - Old: `L('No: decide now. Yes: ask for the number.', 'Nee: beslis nu. Ja: vraag het cijfer.')`
  - New: `L('No: decide now. Yes: weigh what waiting costs.', 'Nee: beslis nu. Ja: weeg wat wachten kost.')`
- **nl**
  - Old: en dan nu beslissen of het cijfer vragen met de regel erbij.
  - New: en dan nu beslissen of wegen wat wachten kost.
- **en**
  - Old: then decide now or ask for the number with the rule.
  - New: then decide now or weigh what waiting costs.
- **nl**
  - Old: is nu beslissen vaak beter. Zie
  - New: is nu beslissen vaak beter. Kost wachten minder, vraag het cijfer dan. Zie
- **en**
  - Old: deciding now is often better. See
  - New: deciding now is often better. If waiting costs less, ask for the number. See

### N2. Important. The worked example comes two parts too early

It uses the cost of waiting and the if-then rule, which are taught in parts `wait` and `rule`. **Move the whole `example` object from part `change` to part `rule`, directly before `ask`, in both languages.** The rule in it also lacks what its card asks for: who delivers, when, and what if it is late.

- **nl**
  - Old: Regel vooraf: valt de helft of meer van de te late klussen op maandag, dan de tweede bus. Anders niet, en dan kijken we naar de planning.
  - New: Regel vooraf: valt de helft of meer van de te late klussen op maandag, dan de tweede bus. Anders niet, en dan kijken we naar de planning. De planner levert de telling donderdag. Is ze er dan niet, dan beslist de manager vrijdag zonder.
- **en**
  - Old: Rule beforehand: if half or more of the late jobs fall on Monday, run the second van. Otherwise not, and then we look at the planning.
  - New: Rule beforehand: if half or more of the late jobs fall on Monday, run the second van. Otherwise not, and then we look at the planning. The planner delivers the count on Thursday. If it is not there, the manager decides on Friday without it.

### N3. Important. The model answer uses facts the scene does not give

The model knows that the evening shift starts at five and that the system can show the times by Wednesday.

- **nl**
  - Old: moet de operationeel manager voor vrijdag kiezen: een uitzendkracht voor de avonddienst, ja of nee. Hij mailt jou: “Geef me eerst de achterstand per klant, per product en per chauffeur van het hele jaar.” Dat is ongeveer een week werk.
  - New: moet de operationeel manager vrijdag kiezen: een uitzendkracht voor de avonddienst, die om vijf uur begint, ja of nee. Hij mailt jou op maandag: “Geef me eerst de achterstand per klant, per product en per chauffeur van het hele jaar.” Dat is ongeveer een week werk. In het systeem staat ook hoe laat orders bleven liggen; dat overzicht heb je in twee dagen.
- **en**
  - Old: has to choose by Friday: a temp for the evening shift, yes or no. They email you: “First give me the backlog by customer, by product and by driver for the whole year.” That is about a week of work.
  - New: has to choose on Friday: a temp for the evening shift, which starts at five, yes or no. On Monday they email you: “First give me the backlog by customer, by product and by driver for the whole year.” That is about a week of work. The system also shows what time orders were left undone; that overview takes you two days.

### N4. Important. `r3` is the question of `pm.stuck.experiment`

There: when do you agree which outcome means go on or stop? Before it starts. Same question, same answer. The new one asks what is new here: what a usable rule looks like.

- **nl**
  - Old: Je hebt een telling aangevraagd om te kiezen tussen twee oplossingen. Wanneer schrijf je de als-danregel op?
  - New: Je laat tellen wanneer storingen vallen, om te kiezen: een extra monteur in de avond, ja of nee. Welke regel schrijf je vooraf op?
- **nl**
  - Old: Zodra de eerste cijfers binnen zijn en je een richting ziet
  - New: “Vallen er veel in de avond, dan praten we over een extra monteur.”
- **nl**
  - Old: Na de telling, samen met degene die het meeste weet
  - New: “Is de telling er, dan kiest de manager samen met de monteurs.”
- **nl**
  - Old: Pas als de twee oplossingen ongeveer gelijk uitkomen
  - New: “We tellen vier weken, en langer als het beeld nog niet duidelijk is.”
- **nl, twice**
  - Old: Voor de telling begint, met wie wat levert en wanneer
  - New: “Valt de helft of meer in de avond, dan een monteur, anders niet.”
- **nl**
  - Old: Vooraf heeft niemand de uitkomst gezien. Daarna kiest iedereen makkelijk de grens die bij zijn voorkeur past.
  - New: Alleen deze regel wijst bij elke uitkomst de keuze aan. Bij “veel” of “dan kiest de manager” begint de discussie pas als het cijfer er is. Zet er nog bij wie telt en voor wanneer.
- **en**
  - Old: You have asked for a count to choose between two solutions. When do you write down the if-then rule?
  - New: You have breakdowns counted by time of day, to choose: an extra mechanic in the evening, yes or no. Which rule do you write down beforehand?
- **en**
  - Old: As soon as the first figures are in and you see a direction
  - New: “If many fall in the evening, we will talk about an extra mechanic.”
- **en**
  - Old: After the count, together with whoever knows the most
  - New: “Once the count is in, the manager chooses with the mechanics.”
- **en**
  - Old: Once the two solutions turn out to be about equally good
  - New: “We count for four weeks, and longer if the picture is not clear.”
- **en, twice**
  - Old: Before the count starts, with who delivers what and when
  - New: “If half or more fall in the evening, a mechanic, otherwise not.”
- **en**
  - Old: Beforehand nobody has seen the answer. Afterwards it is easy for each person to pick the line that suits their preference.
  - New: Only this rule points to a choice whatever comes out. With “many” or “the manager chooses” the discussion starts once the number is in. Add who counts and by when.

### N5. Important. Options nobody would choose (`r1`, `r2`)

A yearly salary, the number of figures on a board, reopening a decision for a count. The replacements are real mistakes: hours already spent, and mixing up the cost of waiting with the cost of a wrong choice.

- **nl**
  - Old: Verzamelen en intussen het besluit opnieuw openen
  - New: Eén week tellen, dat kost minder en geeft ook een beeld
- **nl**
  - Old: Verzamelen als de leverancier er later om vraagt
  - New: Nu vervangen, en de storingen later als bewijs tellen
- **en**
  - Old: Collect them and reopen the decision in the meantime
  - New: Count for one week, that costs less and gives a picture too
- **en**
  - Old: Collect them if the supplier asks for the figures later
  - New: Replace it now, and count the faults later as proof
- **nl**
  - Old: Het jaarsalaris van degene die besluit
  - New: Wat een verkeerde keuze zou kosten
- **nl**
  - Old: Het aantal cijfers dat al op het bord staat
  - New: De uren die al in eerdere cijfers zijn gestoken
- **nl**
  - Old: Het salaris en het aantal cijfers op het bord veranderen niet door dit verzoek.
  - New: Wat een verkeerde keuze kost, zet je daar juist naast. Uren van eerder ben je al kwijt, of je nu wacht of niet.
- **en**
  - Old: The yearly salary of whoever has to choose
  - New: What a wrong choice would cost
- **en**
  - Old: The number of figures already on the board
  - New: The hours that earlier breakdowns have already cost
- **en**
  - Old: The salary and the number of figures on the board do not change because of this request.
  - New: What a wrong choice costs is what you put next to them. Hours already spent are gone whether you wait or not.

## `threshold`: Waar leg je de actiegrens?

### T1. Important. The late line shows no price

Both the text and the chart show only what a later line saves. No week lies between 74 and 77, so a line at 74 catches exactly what the limit catches, and the learner sees no reason not to move it. One week at 76 shows it: a signal without an alarm. This also settles how a late line and the rule for red fit together: the costly step waits, the search does not. **74 beside 77 is readable at 320 px:** the lines have different strokes, the legend gives both values and the ring at 72 is clearly below both. New weeks 13 to 20: 79, 86, 72, 85, 79, 87, 76, 85. Below 80: 13, 15, 17, 19. Below 77: 15, 19. Below 74: 15. Longest run: three.

- **decide.pictures.js**
  - Old: `79, 85, 87, 72, 84, 86, 79, 85`
  - New: `79, 86, 72, 85, 79, 87, 76, 85`
- **decide.pictures.js**
  - Old: `under([13, 16, 19])`
  - New: `under([13, 15, 17, 19])`
- **decide.pictures.js**
  - Old: `under([16])`
  - New: `under([15])`
- **nl**
  - Old: Boven, op 80, gaat hij drie keer af, ook bij twee gewone weken. Onder, op 74, alleen bij de ergste.
  - New: Boven, op 80, gaat hij vier keer af, ook in twee gewone weken. Onder, op 74, alleen in week 15. Week 19 geeft daar geen alarm, maar is wel een signaal.
- **en**
  - Old: Above, at 80, it goes off three times, also on two ordinary weeks. Below, at 74, only on the worst.
  - New: Above, at 80, it goes off four times, also in two ordinary weeks. Below, at 74, only in week 15. Week 19 gives no alarm there, but is still a signal.
- **nl**
  - Old: bijvoorbeeld omdat er iemand van buiten moet komen.
  - New: bijvoorbeeld omdat er iemand van buiten moet komen. Je krijgt minder alarmen en ziet sommige problemen later.
- **en**
  - Old: for instance because someone from outside has to come.
  - New: for instance because someone from outside has to come. You get fewer alarms and see some problems later.
- **nl**
  - Old: Twee keer dezelfde twintig weken, met de actiegrens op 80 en op 74. Boven liggen weken 13, 16 en 19 eronder, onder alleen week 16.
  - New: Twintig weken, twee keer. Met de actiegrens op 80 liggen week 13, 15, 17 en 19 eronder, met 74 alleen week 15. Week 19 ligt onder de ondergrens.
- **en**
  - Old: The same twenty weeks twice, with the action line at 80 and at 74. Above, weeks 13, 16 and 19 fall below it; below, only week 16.
  - New: Twenty weeks, twice. With the action line at 80, weeks 13, 15, 17 and 19 fall below it, at 74 only week 15. Week 19 is below the lower limit.
- **nl**
  - Old: Een late lijn neemt de signalen dus niet over.
  - New: Een late lijn stelt alleen de dure stap uit, niet het zoeken naar de oorzaak.
- **en**
  - Old: So a late line does not replace the signals.
  - New: A late line only postpones the costly step, not the search for the cause.
- **nl**
  - Old: Een reeks van acht zie je dan niet aan de lijn, dus de grafiek blijf je lezen.
  - New: Een week net onder de ondergrens of een reeks van acht geeft dan geen alarm, dus de grafiek blijf je lezen.
- **en**
  - Old: A run of eight will not show at the line, so you keep reading the chart.
  - New: A week just below the lower limit or a run of eight then sets off no alarm, so you keep reading the chart.

### T2. Important. The pre question has been asked twice already

`readchart` pre (where do the limits come from) and `eng.industry40.alerts` (where does the threshold belong) have the same answer. Ask what this lesson adds: moving the line.

- **nl**
  - Old: Een team wil een actiegrens bij een weekcijfer. Wat is een goed vertrekpunt?
  - New: Een gemist probleem kost bij dit weekcijfer heel veel, even nakijken bijna niets. Bij welke waarde laat je iemand kijken?
- **nl, twice**
  - Old: De gewone spreiding van het cijfer in eerdere weken
  - New: Dicht bij het gemiddelde, ook al kijk je dan vaker voor niets
- **nl**
  - Old: Het doel, want daaronder is een week niet goed genoeg
  - New: Op het doel, want daaronder is de week niet goed genoeg
- **nl**
  - Old: De beste week, zodat het team ernaar blijft streven
  - New: Ver van het gemiddelde, zodat een alarm ook echt raak is
- **nl**
  - Old: De slechtste week van vorig jaar, als uiterste waarde
  - New: Op de slechtste week van vorig jaar, want erger is zeldzaam
- **nl**
  - Old: Een grens binnen de gewone spreiding gaat af op ruis. Een doel zegt wat je wilt, niet wanneer er iets bijzonders is.
  - New: Voor niets kijken kost hier weinig, iets missen kost veel. Een doel zegt wat je wilt, niet wanneer iemand moet gaan kijken.
- **en**
  - Old: A team wants an action line on a weekly number. What is a good starting point?
  - New: On this weekly number a missed problem costs a great deal, a quick check almost nothing. At which value do you have someone look?
- **en, twice**
  - Old: The ordinary variation of the number in earlier weeks
  - New: Close to the average, even if there is often little to find
- **en**
  - Old: The target, because a week below it is not good enough
  - New: At the target, because a week below it is not good enough
- **en**
  - Old: The best week, so that the team keeps reaching for it
  - New: Far from the average, so that an alarm is about something real
- **en**
  - Old: The worst week of last year, as the outer value
  - New: At the worst week of last year, as a worse one hardly occurs
- **en**
  - Old: A line inside the ordinary variation goes off on noise. A target says what you want, not when something is unusual.
  - New: Looking for nothing costs little here, missing something costs a lot. A target says what you want, not when someone has to look.

### T3. Important. `r3` repeats `signals` c1 and names the answer

The match in `signals` already has “safety incident, number not red: always look into it”, and this stem says “ernstig”. The new case is a near miss in a good month. The card must then say that a near miss can be serious.

- **nl**
  - Old: Het aantal veiligheidsincidenten ligt deze maand gewoon binnen de grenzen, maar er was één ernstig geval. Wat doe je?
  - New: Een magazijn had deze maand één incident, minder dan in elke andere maand. Er viel een stelling om, vlak naast een collega. De plek is afgezet. De manager wil het noteren en doorgaan. Wat zeg je?
- **nl**
  - Old: Noteren dat de maand binnen de gewone schommeling ligt
  - New: “Akkoord, met één incident is dit juist een goede maand.”
- **nl**
  - Old: Wachten of het aantal volgende maand boven de grens komt
  - New: “Noteer het, en kijk of het volgende maand weer gebeurt.”
- **nl**
  - Old: De actiegrens verlagen en bij de volgende maand kijken
  - New: “Het liep goed af, dus meetellen in het cijfer is genoeg.”
- **nl, twice**
  - Old: Dat geval uitzoeken, los van wat de telling laat zien
  - New: “Dit zoeken we uit, ook al is het aantal nog zo laag.”
- **nl**
  - Old: Een ernstig geval wordt altijd uitgezocht. De telling zegt iets over hoe vaak, niet over hoe erg.
  - New: Iemand had zwaargewond kunnen raken. De telling zegt hoe vaak iets gebeurt, niet hoe erg het is.
- **nl**
  - Old: Voor een ernstig veiligheidsincident is er geen actiegrens. Je zoekt het uit, ook als de telling van de maand heel gewoon is. Eén is genoeg, omdat iemand gewond kan raken.
  - New: Voor een ernstig veiligheidsincident is er geen actiegrens. Ernstig is het ook als het net goed afliep: iemand had zwaargewond kunnen raken. Je zoekt het uit, hoe gewoon de telling van de maand ook is.
- **en**
  - Old: The number of safety incidents is ordinary and inside the limits this month, but there was one serious case. What do you do?
  - New: A warehouse had one incident this month, fewer than in any other month. A rack fell over, right next to a colleague. The spot is closed off. The manager wants to note it and carry on. What do you say?
- **en**
  - Old: Note that the month is within the normal variation
  - New: “Agreed, with one incident this is actually a good month.”
- **en**
  - Old: Wait to see whether the count crosses the limit next month
  - New: “Note it, and see whether it happens again next month.”
- **en**
  - Old: Lower the action line and look again the following month
  - New: “Nobody was hurt, so adding it to the count is enough.”
- **en, twice**
  - Old: Look into that case, whatever the count may show
  - New: “We look into this one, however low the count may be.”
- **en**
  - Old: A serious case is always looked into. The count says something about how often, not about how bad.
  - New: Someone could have been badly hurt. The count says how often something happens, not how bad it is.
- **en**
  - Old: For a serious safety incident there is no action line. You look into it, even if the month’s count is entirely ordinary. One is enough, because someone can get hurt.
  - New: For a serious safety incident there is no action line. It is also serious when it only just ended well: someone could have been badly hurt. You look into it, however ordinary the month’s count is.

### T4. Important. Two nonsense options in `r2`

Blame and the colour of the line. The replacements are things teams really write down.

- **nl**
  - Old: Wie er de schuld krijgt van een slechte week
  - New: Welke oorzaak er waarschijnlijk achter zit
- **nl**
  - Old: Welke kleur de lijn op het scherm moet hebben
  - New: Welk doel het team dit jaar wil halen
- **nl**
  - Old: Schuld en kleur sturen geen actie.
  - New: De oorzaak weet je vooraf niet; die zoek je pas als er iets is. Het doel hoort bij het verbeteren, niet bij het alarm.
- **en**
  - Old: Who gets the blame for a bad week
  - New: Which cause is probably behind it
- **en**
  - Old: What colour the line should have on screen
  - New: Which target the team wants to reach this year
- **en**
  - Old: Blame and colour set off no action.
  - New: You do not know the cause beforehand; you look for it once there is something. The target belongs to improving, not to the alarm.

## `pressure`: Beslissen onder druk

### P1. Important. The title is not Dutch

“Wat verandert u van gedachten?” asks what someone changes about thoughts. New title, six words: **“Wanneer denkt u er anders over?”** The question in the text is stiff as well; the new one matches the title and the comparison with the old car. The English stays.

- **nl**
  - Old: `title: 'Wat verandert u van gedachten?'`
  - New: `title: 'Wanneer denkt u er anders over?'`
- **nl**
  - Old: vraag dan: “Wat zou u van gedachten doen veranderen?” Vraag het
  - New: vraag dan: “Wanneer zou u er anders over denken?” Vraag het
- **nl**
  - Old: Zegt hij “niets”, dan gaat
  - New: Zegt hij “nooit”, dan gaat
- **nl**
  - Old: “Wat zou u van gedachten doen veranderen, of wat ziet u dat niet in het cijfer zit?”
  - New: “Wanneer zou u er anders over denken? En ziet u iets dat niet in het cijfer zit?”

### P2. Important. `r1` repeats the card word for word

Stop pushing, afterwards, with your project lead: that is the sentence on the card. The new question uses the other half, which was not tested: the sponsor names something you can check.

- **nl**
  - Old: De sponsor zegt over zijn oordeel: “Niets kan mij van gedachten doen veranderen.” Wat doe je dan in het overleg?
  - New: De sponsor wil een extra chauffeur, terwijl de grafiek geen signaal laat zien. Op jouw vraag zegt hij: “Ik denk er anders over als de klachten niet oplopen.” Wat doe je?
- **nl**
  - Old: Meer grafieken tonen tot hij niet meer om het bewijs heen kan
  - New: De grafiek nog eens tonen, want die laat geen signaal zien
- **nl**
  - Old: Hem vragen waarom hij de cijfers niet serieus wil nemen
  - New: Uitleggen dat klachten iets anders zijn dan levering op tijd
- **nl, twice**
  - Old: Niet doorduwen en het na afloop met je projectleider bespreken
  - New: Afspreken wie de klachten nakijkt en wanneer hij het hoort
- **nl**
  - Old: Zijn oordeel overnemen in de notitie als uitkomst van de cijfers
  - New: De chauffeur laten komen, want zijn mening staat toch al vast
- **nl**
  - Old: Als geen bewijs telt, helpt meer bewijs niet, en in de zaal verhardt het. Zijn oordeel als uitkomst van de cijfers opschrijven klopt niet.
  - New: Hij noemt zelf wat voor hem telt, en dat kun je nakijken. Nog eens dezelfde grafiek of een uitleg gaat daaraan voorbij. Zijn mening staat dus niet vast.
- **en**
  - Old: The sponsor says about their judgement: “Nothing could change my mind.” What do you then do in the meeting?
  - New: The sponsor wants an extra driver, while the chart shows no signal. To your question they answer: “I would change my mind if complaints are not going up.” What do you do?
- **en**
  - Old: Show more charts until they can no longer avoid the evidence
  - New: Show the chart once more, because it does not show a signal
- **en**
  - Old: Ask them why they will not take the figures seriously
  - New: Explain that complaints are not the same as on-time delivery
- **en, twice**
  - Old: Stop pushing and discuss it with your project lead afterwards
  - New: Agree who checks the complaints and when they will hear
- **en**
  - Old: Take over their view in the note as what the figures show
  - New: Let the driver come, because their view is fixed anyway
- **en**
  - Old: When no evidence counts, more evidence does not help, and in the room it hardens. Writing their view down as what the figures show is not true.
  - New: They name what counts for them, and you can check it. The same chart again or an explanation passes that by. So their view is not fixed.

### P3. Important. The scene does not say there was no signal

The agreement in part `before` covers the action line **or a signal**. The scene gives only the line, so the planner may have missed one. The example has the same gap: “inside the limits” does not exclude a run of eight.

- **nl**
  - Old: bleef de levering op tijd boven de actiegrens en huurde
  - New: bleef de levering op tijd boven de actiegrens, zonder signaal in de grafiek, en huurde
- **en**
  - Old: on-time delivery stayed above the action line and the planner
  - New: on-time delivery stayed above the action line, with no signal in the chart, and the planner
- **nl**
  - Old: De lijn was niet overschreden en de planner deed
  - New: De lijn was niet overschreden, er was geen signaal en de planner deed
- **en**
  - Old: The line was not crossed and the planner did
  - New: The line was not crossed, there was no signal and the planner did
- **nl**
  - Old: Deze week is het 83, binnen de grenzen.
  - New: Deze week is het 83, binnen de grenzen en zonder lange reeks.
- **en**
  - Old: This week it is 83, inside the limits.
  - New: This week it is 83, inside the limits and with no long run.

### P4. Important. `r0` has a rude option in incorrect Dutch

“Bij rood cijfers”, and nobody would forbid a sponsor to speak.

- **nl**
  - Old: Een regel dat de sponsor bij rood cijfers niet mag spreken
  - New: Een belofte dat hij jullie eerst belt voor hij iets besluit
- **nl**
  - Old: Een uitleg of een spreekverbod legt niets vast over wat hij doet.
  - New: Een uitleg, een eigen grafiek of een telefoontje legt niet vast wat hij doet.
- **en**
  - Old: A rule that the sponsor may not speak about red numbers
  - New: A promise that they will call you before deciding anything
- **en**
  - Old: An explanation or a ban on speaking records nothing about what they will do.
  - New: An explanation, a chart of their own or a phone call does not settle what they will do.

## Minor

### M1. `react` pre: an option that makes no sense

Acting once the target is met.

- **nl**
  - Old: Uitzoeken, en pas ingrijpen als het doel is gehaald
  - New: Uitzoeken door wie het komt, en die persoon aanspreken
- **en**
  - Old: To find out, and to act once the target has been met
  - New: To find out who caused it, and to speak to that person

### M2. `react` r0: unnatural explanation

- **nl**
  - Old: Dit past niet bij het gewone, maar je weet niet wat er is.
  - New: Dit is niet gewoon, maar je weet niet wat er speelt.
- **en**
  - Old: This does not fit the ordinary, but you do not know what is there.
  - New: This is not ordinary, but you do not know what is going on.

### M3. `nextdata` c0: the explanation is not true for all steps

Writing down the rule does not make the request unnecessary.

- **nl**
  - Old: Elke stap kan het verzoek al overbodig maken. Daarom komt het aanvragen achteraan.
  - New: Na elk van de eerste drie stappen kan blijken dat je het cijfer niet nodig hebt. De regel komt voor het aanvragen, zodat niemand de uitkomst al kent.
- **en**
  - Old: Each step can make the request unnecessary. That is why asking comes last.
  - New: After each of the first three steps it may turn out that you do not need the number. The rule comes before asking, so that nobody knows the answer yet.

### M4. `nextdata`: unnatural Dutch

- **nl**
  - Old: te late orders die doorlopen, een aanbod
  - New: te late orders die erbij komen, een aanbod
- **nl, twice**
  - Old: Te late orders die intussen blijven doorlopen
  - New: Te late orders die er intussen bij komen
- **nl**
  - Old: dit keken we na, en dit hadden we afgesproken.
  - New: dit hebben we nagekeken, en dit was de afspraak.

### M5. `threshold`: complaints have their line above the average

- **nl**
  - Old: Voor een cijfer dat hoog moet zijn ligt hij onder het gemiddelde.
  - New: Voor een cijfer dat hoog moet zijn, ligt hij onder het gemiddelde; voor klachten erboven.
- **en**
  - Old: For a number that should be high, it lies below the average.
  - New: For a number that should be high, it lies below the average; for complaints, above it.

### M6. `threshold`: a team leader is “je” in the rest of the module

- **nl**
  - Old: want u zit gemiddeld op 92.
  - New: want je zit gemiddeld op 92.
- **nl**
  - Old: als een late reactie u veel kost, en opschrijven wie dan wat doet. Dat u naar 95 wilt,
  - New: als een late reactie je veel kost, en opschrijven wie dan wat doet. Dat je naar 95 wilt,
- **nl**
  - Old: Wilt u eerder gebeld worden, dan kan 88.
  - New: Wil je eerder gebeld worden, dan kan 88.

### M7. `threshold`: let the spoken task be about what is new

The alarm on the target is already the case in `eng.industry40.alerts`, and here in `said`, `r0` and the situation.

- **nl**
  - Old: Leg in 60 seconden uit waarom een actiegrens op het doel meestal niet werkt.
  - New: Leg in 60 seconden uit wanneer je een actiegrens eerder of later legt dan de ondergrens.
- **en**
  - Old: Explain in 60 seconds why an action line at the target usually does not work.
  - New: Explain in 60 seconds when you set an action line earlier or later than the lower limit.

### M8. `pressure`: say why the study counts

The students had the same information as the person who chose. That is the point of the study and it supports the pre question. It also introduces the term from the word list.

- **nl**
  - Old: Met een goede afloop vonden ze het denkwerk beter. Het waren studenten en papieren gevallen, geen managers.
  - New: Ze wisten alles wat degene die koos ook wist. Toch vonden ze bij een goede afloop dat er beter was nagedacht. Dat heet uitkomstvertekening (outcome bias). Het waren studenten en papieren gevallen, geen managers.
- **en**
  - Old: With a good outcome they rated the thinking better. These were students and cases on paper, not managers.
  - New: They knew everything the person who chose had known. Still, with a good outcome they rated the thinking better. This is called outcome bias. These were students and cases on paper, not managers.

### M9. `pressure`: “good grounds” are not named

In the situation hiring nothing was the right choice. Without a reason the table reads as “a van is good, no van is bad”.

- **nl**
  - Old: Het goede besluit is hier een extra bus op goede gronden:
  - New: Stel dat er veel extra orders zijn aangekondigd. Het goede besluit is dan een extra bus:
- **en**
  - Old: The good decision here is an extra van on good grounds:
  - New: Suppose many extra orders have been announced. The good decision is then an extra van:

### M10. `pressure`: grammar, and one claim too firm

The README says the lesson admits that no study was found for the agreement beforehand; it does so only for the look back.

- **nl**
  - Old: Uit het geheugen lijkt achteraf alsof je het had kunnen zien aankomen. Dit is een werkwijze uit de praktijk, geen onderzochte methode.
  - New: Uit het geheugen lijkt het achteraf alsof je het had kunnen zien aankomen. Vooraf afspreken en zo terugkijken komen uit de praktijk; een studie ervoor vonden we niet.
- **en**
  - Old: This is a way of working from practice, not a researched method.
  - New: Agreeing beforehand and looking back this way come from practice; we found no study for them.
- **nl**
  - Old: Onder druk kiest iemand anders dan op een rustig moment.
  - New: Onder druk kiest iemand vaak anders dan op een rustig moment.
- **en**
  - Old: Under pressure people choose differently than in a calm moment.
  - New: Under pressure people often choose differently than in a calm moment.
- **nl**
  - Old: een scheidsrechter die een beslissing naspeelt.
  - New: een scheidsrechter die een beslissing terugkijkt.
- **en**
  - Old: a referee replaying a call.
  - New: a referee reviewing a call.

### M11. English wording

- **en**
  - Old: the work can become more restless.
  - New: the work can become unsettled.
- **en**
  - Old: the team starts discussing who is up only when the alarm sounds
  - New: the team only starts discussing whose turn it is when the alarm sounds
- **en**
  - Old: Which is dearer differs from number to number.
  - New: Which costs more differs from number to number.
- **en**
  - Old: the alarm goes almost every week
  - New: the alarm goes off almost every week
- **en**
  - Old: if it arises during the day, not.
  - New: if it arises during the day, it does not.
- **en**
  - Old: You lead the look back with your project lead.
  - New: You lead the review with your project lead.

## For the integrator

- `decide.README.md`: the new series and marks (T1), the new part title and question (P1), the example of `nextdata` in part `rule` (N2), and that `react` now names the chart with limits (R1).
- Proposal, section 2, V3 Expert: part 2 has another Dutch title.
- When the bank is written: do not use the near miss in a good month (T3) or the evening mechanic (N4) again.
- At wiring: check the links to `perf.kpis`, `perf.data` and `perf.goals`, which are still drafts.

## Re-review 1

23 Dec 2026. Only the fixes, diff a6a8386e..84c7744c. The author's check gives zero findings, keys stand at 5, 4, 5 and 5. Weeks 13 to 20 recalculated: 13, 15, 17 and 19 below 80; 15 and 19 below 77; only 15 below 74; longest run three. Text, marks, alt text and questions agree. The pictures were rendered at 320 px, light, nl and en (nl looked at): no overlap. The deviations are accepted: "12 valt tussen 5 en 14" / "12 is between 5 and 14" (the old wording claimed something the stem did not say), "because a new order of work does no harm", and the alt text (the extra week 15 is correct; "At action line 80" keeps it within the 30-word limit).

| Lesson | Verdict |
|---|---|
| `react` | Approved |
| `nextdata` | **Changes needed**: 1 Important |
| `threshold` | Approved, 1 Minor open |
| `pressure` | Approved |

### RR1. Important. `nextdata` `r3` can be answered by copying the example above it

N2 moved the example into part `rule`, and `r3` (N4) is asked in that part. The example says "valt de helft of meer van de te late klussen op maandag, dan de tweede bus. Anders niet"; the key is the same sentence with other nouns. The new key has another kind of threshold, and one distractor borrows "de helft of meer" with a wrong conclusion.

- **nl**
  - Old: `'“We tellen vier weken, en langer als het beeld nog niet duidelijk is.”',`
  - New: `'“Valt de helft of meer in de avond, dan tellen we nog vier weken.”',`
- **nl, twice**
  - Old: `“Valt de helft of meer in de avond, dan een monteur, anders niet.”`
  - New: `“Tien of meer avondstoringen in vier weken: een monteur, anders niet.”`
- **nl**
  - Old: begint de discussie pas als het cijfer er is. Zet er nog bij wie telt en voor wanneer.
  - New: begint de discussie pas als het cijfer er is, en nog eens tellen kiest niets. Zet er nog bij wie telt.
- **en**
  - Old: `'“We count for four weeks, and longer if the picture is not clear.”',`
  - New: `'“If half or more fall in the evening, we count for four more weeks.”',`
- **en, twice**
  - Old: `“If half or more fall in the evening, a mechanic, otherwise not.”`
  - New: `“Ten or more evening breakdowns in four weeks: a mechanic, otherwise not.”`
- **en**
  - Old: the discussion starts once the number is in. Add who counts and by when.
  - New: the discussion starts once the number is in, and counting again chooses nothing. Add who counts.

### RR2. Minor. `threshold`: week 19 barely shows below the lower limit

At 320 px the dot at 76 touches the dotted line at 77 in the lower panel, while the text asks the learner to see it as a signal. At 75 it stands clear; all marks, counts, runs and lesson texts stay the same.

- **decide.pictures.js**
  - Old: `79, 86, 72, 85, 79, 87, 76, 85`
  - New: `79, 86, 72, 85, 79, 87, 75, 85`
- **decide.README.md**
  - Old: `79, 86, 72, 85, 79, 87, 76, 85`
  - New: `79, 86, 72, 85, 79, 87, 75, 85`
  - Old: `19 (76)`
  - New: `19 (75)`

Both fixes were applied to a scratch copy: every old text was found as often as stated, and the author's check stays at zero findings.
