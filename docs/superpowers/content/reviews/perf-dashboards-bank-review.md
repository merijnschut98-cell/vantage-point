# Review: practice test perf.dashboards (42 items, nl and en)

23 Dec 2026. Draft at commit ad25a8bd, read against section 6 of the proposal, CLAUDE.md, the writing checklist, the question standard, both writer notes and the sixteen lessons (cards, examples, recall, pre, practice, situations, terms).

**Verdict: changes needed, then ready to wire.** The charts are clean and honest, every item has one right answer, and higher cost is bad and higher sales good throughout. The weak side is the questions around the charts: several can be answered without the picture, and several give back a card sentence. 11 Important, 9 Minor. The bank stays at 42 items.

**How I checked.** I compared every item with the lesson questions on trap and key, and with the banks of perf.variation, perf.data, pm.perform and eng.industry40. I looked at the author's 16 chart questions at 320 px (all in Dutch, light; four in English, dark). I read the items with the keys in the file, so this is not a blind test; the other agent does that. All edits below were applied together to a copy: the author's script gives 0 errors, 0 lint findings, the same shape in nl and en, and keys at positions 1 to 4 as 9, 8, 9, 9. All chart questions were rendered again in nl and en, light and dark: no overlap, no sideways scroll. I looked at b2, b11, b12, b17, b20, b27, b30 and b36, each in one or two of the four versions. Not done: the items inside the app, `npm test`.

**How to read the edits.** Backticks only mark the text. “Key” means that `answer` or `answers` changes with it. Fields that are not listed stay as they are. The copy with everything applied is in `/tmp/claude-0/s/442179695426/scratchpad/review-dash-bank/draft/`; that folder is temporary, this file is the record.

## The points asked about

| Point | Judgement |
|---|---|
| b11 against `question` r2 and r0 | Too close, and the only line gives it away (I1). |
| b30 | Seen at once, and the options ask what you see. Now it asks what you do (I6). |
| b21, b42 | Both repeat their card sentence. New situations (I8). |
| b18, bars with limits | Acceptable: the same stand-in as the lesson, explained there, and the legend names each line. One option changes (M6). |
| `close` of b19, b26, b39 | Defensible. b26 needs a purpose in the stem (M7). |
| `close` of b5, b10 | Not defensible (I7). |
| Old items | b35 is unchanged and right. b32: idea kept, one pair changes (I10). b36: idea of reading an hour board kept, but the chart was not needed (I5). The quotes stand word for word in the lessons. |
| Rule for red | Right in b33, b35, b36 and b40. No item looks for a cause behind one red week. |
| Needle-stick injuries in b32 | Treated properly: a count that is sorted under safety, not an event that asks for a reaction. |
| Chart tasks | Two choose, nine read, five repair, two put together after the edits. b16 and b22 did not ask for something new; now they do (I3, I9). |
| Same trick more than once | “This picture shows no movement” was the point of b11, b12 and b18 (I2). |
| IBCS and ISO | No further than the lessons; no item promises faster reading. |
| Coverage | Each topic and level is tested. b20 tested Werkkennis at Expert (I4). |
| Good chart items, keep | b14, b17, b23, b24, b25, b40, b41. b24 uses the known rule, but the longest bar as good news is new. |

## Important

### I1. b11 is `question` recall 0 and 2 again, and the only line gives the key
“Is it going up?” takes a line in both recall 0 and recall 2. Here B is the only line, and the stem even says “De lijn loopt per week”. The new version has two rising lines. The learner must look at which time they cover. That also gives the item its own trap: any line that rises.

- nl q → `Een chef vraagt: “Duurt het beantwoorden van een mail de laatste weken langer dan eerst?” Welke grafiek geeft antwoord?`
- nl answer → `C`
- nl why → `C loopt over acht weken: daaraan zie je dat het langer duurt. B loopt ook op, maar over de uren van één dag. D toont de dagen van één week en A vergelijkt teams. Kijk dus onder de grafiek welke tijd er staat.`
- en q → `A manager asks: “Has answering a mail been taking longer in recent weeks than before?” Which chart answers that?`
- en answer → `C`
- en why → `C runs over eight weeks, so you see that it is taking longer. B rises too, but over the hours of one day. D shows the days of one week and A compares teams. So look below the chart to see which time it covers.`

In `bank.pictures.js` replace

```js
      line('B', hours, [5, 6, 6, 7, 7, 8, 9, 9], a12),
      bars('C', [['order'], ['bill', 'nota'], ['other', 'rest']], hours, [5, 11, 8], a12),
```

with

```js
      { ...line('B', hours, [3, 4, 4, 6, 7, 8, 10, 11], a12), x: names([['8:00'], ['9:00'], ['10:00'], ['11:00'], ['12:00'], ['13:00'], ['14:00'], ['15:00']]) },
      { ...line('C', hours, [5, 6, 6, 7, 7, 8, 9, 9], a12), x: names([['wk 1'], ['wk 2'], ['wk 3'], ['wk 4'], ['wk 5'], ['wk 6'], ['wk 7'], ['wk 8']]) },
```

### I2. b12 has the trap and key of b11 and b18, and its key stands out by form
Three items have “today's picture does not show movement” as the point. In b12 the key is also the only option that starts with “Of”; the other three can be ticked off one by one. No Basis item lets the learner read a line. The new b12 does, with a trap that belongs to it: falling is not the same as low.

- nl source quote → “Links staat vroeger, rechts later, hoger is meer.”
- nl q → `Een receptiechef vat deze grafiek samen voor zijn team. Welke zin klopt?`
- nl option 1 → `In mei steeg het aantal open vragen nog door`
- nl option 2 → `Het aantal open vragen is in juni het hoogst`
- nl option 3 → `Er staan in juni minder vragen open dan in januari`
- nl option 4 (key) → `Tot april steeg het aantal; daarna daalde het`
- nl answer → `Tot april steeg het aantal; daarna daalde het`
- nl why → `Links staat vroeger, rechts later, hoger is meer. De lijn klimt tot april en zakt daarna. In juni ligt hij nog steeds hoger dan in januari: dalen is iets anders dan laag staan.`
- en source quote → “Earlier is on the left, later on the right, and higher means more.”
- en q → `A front desk manager sums up this chart for his team. Which sentence is right?`
- en option 1 → `In May the number of open questions still went up`
- en option 2 → `The number of open questions is highest in June`
- en option 3 → `Fewer questions are open in June than in January`
- en option 4 (key) → `The number rose until April; after that it fell`
- en answer → `The number rose until April; after that it fell`
- en why → `Earlier is on the left, later on the right, and higher means more. The line climbs until April and then drops. In June it is still higher than in January: falling is not the same as being low.`

In `bank.pictures.js` replace

```js
    kind: 'chart', type: 'bars', title: L('Open questions per desk, today', 'Open vragen per balie, vandaag'),
    x: names([['desk West', 'balie West'], ['desk South', 'balie Zuid'], ['desk East', 'balie Oost']]), axis: { min: 0, max: 30, step: 10 },
    series: [s('solid', L('open questions', 'open vragen'), [24, 17, 9])],
```

with

```js
    kind: 'chart', type: 'line', title: L('Open questions per month', 'Open vragen per maand'),
    x: names([['Jan', 'jan'], ['Feb', 'feb'], ['Mar', 'mrt'], ['Apr', 'apr'], ['May', 'mei'], ['Jun', 'jun']]), axis: { min: 0, max: 30, step: 10 },
    series: [s('solid', L('open questions', 'open vragen'), [11, 16, 21, 27, 23, 18])],
```

### I3. b16 is `question` recall 1 in other clothes
Recall 1: which of five depots has the most open jobs; key: bars with the largest at the top; trap: a line from depot to depot. b16: which of five sites has the most complaints; the same key and trap. It is also the made-up example of the proposal with one noun changed. The new goal needs a line, a target and a unit, which is what a learner has to put together at work.

- nl source quote → “1, de vraag. 2, de vorm die erbij past.”
- nl q → `De directie vraagt: “Is onze levertijd dit jaar korter geworden, en halen we het doel?” Welke onderdelen geef je de grafiek? Kies alle juiste.`
- nl option 1 (key) → `Een lijn door de twaalf maanden`
- nl option 2 → `Een staaf met het gemiddelde van het jaar`
- nl option 3 (key) → `Een streep bij het afgesproken doel`
- nl option 4 → `Een tweede as met het aantal orders`
- nl option 5 (key) → `Een titel die zegt dat het om dagen gaat`
- nl option 6 → `Een eigen kleur per maand, met een legenda`
- nl answers: options 1, 3, 5
- nl why → `Of het korter werd, zie je aan een lijn door de maanden; of het genoeg is, aan de streep bij het doel. De titel zegt wat er geteld is. Eén gemiddelde verbergt het verloop, het aantal orders is een andere vraag en kleuren per maand zeggen niets extra.`
- en source quote → “1, the question. 2, the form that suits it.”
- en q → `Senior management asks: “Has our delivery time become shorter this year, and do we meet the target?” Which parts do you give the chart? Pick all that apply.`
- en option 1 (key) → `A line through the twelve months`
- en option 2 → `A bar with the average for the year`
- en option 3 (key) → `A mark at the agreed target`
- en option 4 → `A second axis with the number of orders`
- en option 5 (key) → `A title that says it is about days`
- en option 6 → `A colour of its own per month, with a legend`
- en answers: options 1, 3, 5
- en why → `Whether it became shorter you see from a line through the months; whether it is enough, from the mark at the target. The title says what was counted. One average hides the movement, the number of orders is another question and colours per month add nothing.`

### I4. b20 tests a Werkkennis rule at Expert
“A line may start higher if you say so” is the key of `clean` recall 2, and the option is the card sentence. What `mislead` adds is that a line then still looks steeper than it is, so the numbers must be there. The new stem already has the sentence below the chart and asks whether that is enough. The chart stays.

- nl source quote → “Maar ook daar oogt het verschil groter, bleek uit proeven van Correll en anderen (2020).”
- nl q → `Onder deze lijn schrijft een collega: “De as begint bij 90.” Morgen gaat de dia naar de directie. Is dat genoeg?`
- nl option 1 → `Ja, want bij een lijn mag de as hoger beginnen als je het erbij zegt`
- nl option 2 (key) → `Nee, zet ook de waarden erbij, want de stijging oogt groter dan ze is`
- nl option 3 → `Nee, laat de as bij nul beginnen, want dat hoort bij een lijn ook zo`
- nl option 4 → `Nee, maak er staven van op dezelfde as, dan zie je de stappen beter`
- nl answer → `Nee, zet ook de waarden erbij, want de stijging oogt groter dan ze is`
- nl why → `Een lijn mag hoger beginnen, en het zinnetje is nodig. Toch oogt het verschil dan nog groter dan het is: van 91 naar 95 vult twee derde van de hoogte. Met de waarden erbij ziet de directie dat het vier punten zijn. Staven vanaf 90 maken het erger.`
- en source quote → “But there too the difference looks bigger, as experiments by Correll and others (2020) showed.”
- en q → `Below this line a colleague writes: “The axis starts at 90.” Tomorrow the slide goes to senior management. Is that enough?`
- en option 1 → `Yes, as the axis of a line may start higher if you say so`
- en option 2 (key) → `No, add the values too, as the rise looks bigger than it is`
- en option 3 → `No, start the axis at zero, as a line needs that as well`
- en option 4 → `No, turn it into bars on the same axis, so the steps show better`
- en answer → `No, add the values too, as the rise looks bigger than it is`
- en why → `A line may start higher, and the sentence is needed. Even so the difference still looks bigger than it is: from 91 to 95 fills two thirds of the height. With the values there, senior management sees that it is four points. Bars from 90 make it worse.`

### I5. b27 and b36 can be answered without looking at the chart
b27: the stem says how the tool works and asks for “the same look for the same number”; the key says “fix the look per kind of number”. b36: the stem names the two missed hours, the reason and yesterday; the chart adds nothing, and the key is the card sentence. Both now ask something that only the chart shows. In b27 the numbers change, so that “the highest column” is a real trap that January disproves.

**b27**

- nl q → `Een programma tekende deze twee pagina’s met zijn standaardinstelling. Welke kolom maakt het steeds gevuld?`
- nl option 1 → `De kolom van het plan`
- nl option 2 → `De kolom met het hoogste aantal`
- nl option 3 → `De kolom van werkelijk`
- nl option 4 (key) → `De kolom die vooraan staat`
- nl answer → `De kolom die vooraan staat`
- nl why → `In januari is het plan gevuld, in februari werkelijk, en in januari is dat niet de hoogste kolom. Het programma vult dus wat vooraan staat, wat dat ook is. Zo krijgt hetzelfde cijfer per pagina een andere vorm. Leg de vorm daarom vast per soort cijfer.`
- en q → `A tool drew these two pages with its default settings. Which column does it fill each time?`
- en option 1 → `The column for plan`
- en option 2 → `The column with the highest number`
- en option 3 → `The column for actual`
- en option 4 (key) → `The column that comes first`
- en answer → `The column that comes first`
- en why → `In January the plan is filled, in February actual, and in January that is not the highest column. So the tool fills whatever comes first, whatever it is. That way the same number gets a different look on each page. So fix the look per kind of number.`

In `bank.pictures.js` replace

```js
series: [s('solid', L('plan'), [640]), s('outline', L('actual', 'werkelijk'), [610])]
```

with

```js
series: [s('solid', L('plan'), [560]), s('outline', L('actual', 'werkelijk'), [690])]
```

**b36**

- nl q → `Het is tien uur. Bij welke uren hoort op dit uur-per-uurbord een reden?`
- nl option 1 (key) → `Bij 7–8 en 8–9, want daar is het plan niet gehaald`
- nl option 2 → `Alleen bij 8–9, want daar is het gat het grootst`
- nl option 3 → `Bij geen enkel uur, want 9–10 zit weer boven het plan`
- nl option 4 → `Bij 7–8, 8–9 en 9–10, want die wijken af van het plan`
- nl answer → `Bij 7–8 en 8–9, want daar is het plan niet gehaald`
- nl why → `Bij elk gemist uur schrijf je de reden erbij, dus bij 7–8 en 8–9. Een goed uur daarna haalt de oorzaak niet weg. In het uur 9–10 is het plan gehaald. Komt dezelfde reden steeds terug, dan wordt het een actie met een eigenaar.`
- nl lintOk → `the lesson states the rule for every missed hour; “alleen” and “geen enkel” are the misconceptions`
- en q → `It is ten o’clock. Which hours on this hour-by-hour board need a reason?`
- en option 1 (key) → `7–8 and 8–9, as the plan was not met there`
- en option 2 → `Only 8–9, as the gap is the largest there`
- en option 3 → `None of the hours, as 9–10 is above plan again`
- en option 4 → `7–8, 8–9 and 9–10, as they differ from plan`
- en answer → `7–8 and 8–9, as the plan was not met there`
- en why → `Every missed hour gets a reason next to it, so 7–8 and 8–9. A good hour afterwards does not remove the cause. In the hour 9–10 the plan was met. If the same reason keeps coming back, it becomes an action with an owner.`
- en lintOk → `the lesson states the rule for every missed hour; “only” and “none” are the misconceptions`

### I6. b30 asks what you see, not what you do
Two panels, one number that differs: the reader finds it in a second, and the key names it. At Expert the decision counts. The new options do not name the team, and each is something a colleague under time pressure would do. The chart stays.

- nl q → `Vanaf maandag gaan oud en nieuw een paar weken naast elkaar naar de lezers. Je krijgt deze proefdruk. Wat doe je?`
- nl option 1 → `Vast het nieuwe versturen, want twee rapporten naast elkaar verwarren`
- nl option 2 (key) → `Uitzoeken waarom de rapporten verschillen en ze dan pas versturen`
- nl option 3 → `Het oude getal in het nieuwe zetten, zodat de rapporten gelijk zijn`
- nl option 4 → `Beide versturen, met de zin dat het nieuwe rapport beter telt`
- nl answer → `Uitzoeken waarom de rapporten verschillen en ze dan pas versturen`
- nl why → `Oud en nieuw horen dezelfde cijfers te tonen, maar team Oost heeft 39 en 44. Zolang je niet weet waardoor, weet je ook niet welk getal klopt. Overschrijven of zeggen dat het nieuwe beter telt, is dan gokken, en alleen het nieuwe sturen haalt de vergelijking weg.`
- en q → `From Monday, old and new go to the readers side by side for a few weeks. You get this proof. What do you do?`
- en option 1 → `Send only the new one, as two reports side by side confuse people`
- en option 2 (key) → `Find out why the reports differ and only then send them`
- en option 3 → `Put the old number in the new one, so that the reports are equal`
- en option 4 → `Send both, with a line saying that the new report counts better`
- en answer → `Find out why the reports differ and only then send them`
- en why → `Old and new must show the same numbers, but team East has 39 and 44. As long as you do not know why, you do not know which number is right. Copying it over or saying the new one counts better is then a guess, and sending only the new one takes the comparison away.`

### I7. b5 and b10: the app would call a taught mistake “Ook verdedigbaar”
b5: `close` is the number on its own. The `question` lesson says that a number alone says little, and b13 in this same test is built on that. Yesterday beside it is really defensible, and stops too soon.
b10: `close` is the written explanation without an owner. The blueprint lists that as a misconception for this level (“Een uitleg op papier vervangt een eigenaar”). Make it an ordinary choice.

**b5**

- nl option 1 → `Het deel dat vandaag op tijd wegging, met gisteren ernaast`
- nl close → `Het deel dat vandaag op tijd wegging, met gisteren ernaast`
- nl why → `Het cijfer moet de vraag over vandaag beantwoorden, met iets om mee te vergelijken. Gisteren ernaast laat zien of het beter gaat, maar niet of het genoeg is; dat laat het plan zien. Een telling sinds januari of de voorraad beantwoordt een andere vraag.`
- en option 1 → `The share that left on time today, with yesterday beside it`
- en close → `The share that left on time today, with yesterday beside it`
- en why → `The number has to answer the question about today, with something to compare with. Yesterday beside it shows whether things are better, but not whether they are good enough; the plan shows that. A count since January or the stock answers another question.`

**b10**

- nl q → `Over een maand vertrek je bij de klant. Niemand daar heeft tijd om het dashboard te verzorgen dat je nog moet bouwen. Wat doe je?`
- nl close: remove
- nl kind: remove
- en q → `In a month you leave the client. Nobody there has time to look after the dashboard you still have to build. What do you do?`
- en close: remove
- en kind: remove

### I8. b3, b21 and b42 return the card sentence
b3 uses the card's own case (eight questions) and its own words. b21 has “houdt vast” and “beslist” in the stem and the rest of the sentence in the key. b42 is the card sentence with inspectors filled in. All three ask for recognition, two of them at Expert. The new versions ask the learner to use the rule: find the double question, see that a sentence below bars is no solution, and act when the right director is missing.

**b3**

- nl q → `Een roostermaker vult elke ochtend de open diensten van die dag. Op je lijst voor zijn scherm staat al: “Welke diensten van vandaag zijn nog open?” Welke andere vraag streep je weg, omdat die hetzelfde vraagt?`
- nl option 1 → `“Wie kan er vandaag nog invallen?”`
- nl option 2 → `“Welke diensten van morgen zijn nog open?”`
- nl option 3 → `“Hoeveel diensten bleven vorige maand open?”`
- nl option 4 (key) → `“Waar komen we vandaag nog mensen tekort?”`
- nl answer → `“Waar komen we vandaag nog mensen tekort?”`
- nl why → `Een open dienst van vandaag is een plek waar vandaag iemand tekort is: andere woorden, hetzelfde antwoord. Wie kan invallen, is een andere vraag voor hetzelfde besluit. Morgen en vorige maand gaan over andere dagen.`
- en q → `A roster planner fills that day’s open shifts every morning. Your list for his screen already has: “Which of today’s shifts are still open?” Which other question do you strike out because it asks the same?`
- en option 1 → `“Who can still step in today?”`
- en option 2 → `“Which of tomorrow’s shifts are still open?”`
- en option 3 → `“How many shifts stayed open last month?”`
- en option 4 (key) → `“Where are we still short of people today?”`
- en answer → `“Where are we still short of people today?”`
- en why → `An open shift today is a place where someone is missing today: other words, the same answer. Who can step in is another question for the same decision. Tomorrow and last month are about other days.`

**b21**

- nl q → `Je gaf een collega vorige week een betere versie van zijn staven. Vrijdag kiest de directie met zijn dia een leverancier. De as begint nog steeds bij 80, nu met een zinnetje eronder. “Zo is het toch eerlijk?” Wat doe je?`
- nl option 1 → `Akkoord gaan, want het zinnetje waarschuwt de directie genoeg`
- nl option 2 → `Vrijdag beide versies laten zien, zodat de directie zelf kan kiezen`
- nl option 3 (key) → `Vóór vrijdag met beide versies naar je eigen projectleider gaan`
- nl option 4 → `De as in zijn dia zelf aanpassen, want de cijfers blijven gelijk`
- nl answer → `Vóór vrijdag met beide versies naar je eigen projectleider gaan`
- nl why → `Bij staven is een zinnetje te weinig: het verschil lijkt dan nog steeds te groot, en er hangt een keuze aan. Je hebt het hem al laten zien, dus nu gaat het naar je eigen projectleider. Hem vrijdag verrassen of zijn dia stil wijzigen schaadt het vertrouwen.`
- en q → `Last week you gave a colleague a better version of his bars. On Friday senior management picks a supplier with his slide. The axis still starts at 80, now with a sentence below it. “That makes it fair, doesn’t it?” What do you do?`
- en option 1 → `Agree, as the sentence is enough warning for senior management`
- en option 2 → `Show both versions on Friday, so senior management can choose`
- en option 3 (key) → `Go to your own project lead before Friday, with both versions`
- en option 4 → `Change the axis on his slide yourself, as the numbers stay the same`
- en answer → `Go to your own project lead before Friday, with both versions`
- en why → `For bars a sentence is too little: the difference still looks too big, and a choice hangs on it. You have already shown him, so now it goes to your own project lead. Surprising him on Friday or quietly changing his slide damages trust.`

**b42**

- nl q → `Jullie slotvraag aan de directie: twee extra keurders voor zes weken, ja of nee? Een dag ervoor hoor je dat de directeur die over de keurders gaat, er niet bij is. Wat stel je je projectleider voor?`
- nl option 1 (key) → `Zorgen dat er iemand komt die hierover ja of nee mag zeggen`
- nl option 2 → `De vraag gewoon stellen en het antwoord per mail afwachten`
- nl option 3 → `De slotvraag weglaten en het bij de grafiek en de titel houden`
- nl option 4 → `De andere directeuren vragen om het later aan hem door te geven`
- nl answer → `Zorgen dat er iemand komt die hierover ja of nee mag zeggen`
- nl why → `Alleen wie de keurders kan vrijmaken, kan ja of nee zeggen. Dat kan ook een vervanger zijn, of een ander moment. In de andere gevallen eindigt de presentatie zonder besluit, en hoort hij de vraag zonder jullie verhaal erbij.`
- en q → `Your closing question to senior management: two extra inspectors for six weeks, yes or no? The day before, you hear that the director in charge of the inspectors will not be there. What do you suggest to your project lead?`
- en option 1 (key) → `See to it that someone comes who may say yes or no to this`
- en option 2 → `Just ask the question and wait for the answer by mail`
- en option 3 → `Drop the closing question and keep to the chart and the title`
- en option 4 → `Ask the other directors to pass it on to him afterwards`
- en answer → `See to it that someone comes who may say yes or no to this`
- en why → `Only someone who can free up the inspectors can say yes or no. That can also be a deputy, or another moment. In the other cases the presentation ends without a decision, and he hears the question without your story.`

### I9. b22 is a list to recall, and `samelook` recall 5 prints it
Recall 5 gives all four pairs in its stem. b22 asks them back. Nobody puts a chart together this way. The new pairs give the numbers as they come up at work; the learner first decides which kind each is and then how it looks. (Recall 0 stops at the kind.)

- nl q → `Het is september. Je zet vier cijfers in één grafiek, in de vormen die veel gebruikt worden. Koppel elk cijfer aan zijn vorm.`
- nl pair 1 → `De ritten die in augustus zijn gereden` / `Gevuld`
- nl pair 2 → `De ritten die in januari voor augustus zijn afgesproken` / `Omlijnd`
- nl pair 3 → `De ritten van augustus een jaar geleden` / `Vaag gevuld`
- nl pair 4 → `De ritten die jullie nu voor december verwachten` / `Gearceerd`
- nl why → `Wat gemeten is, is gevuld: augustus vol, augustus een jaar eerder vager. Wat niet gemeten is, ziet er anders uit: het plan uit januari als omtrek, de schatting van nu gearceerd.`
- en q → `It is September. You put four numbers in one chart, in the looks that are commonly used. Match each number to its look.`
- en pair 1 → `The trips made in August` / `Filled`
- en pair 2 → `The trips agreed in January for August` / `Outlined`
- en pair 3 → `The trips made in August a year ago` / `Filled faintly`
- en pair 4 → `The trips you now expect for December` / `Hatched`
- en why → `What was measured is filled: August fully, August a year earlier more faintly. What was not measured looks different: January’s plan as an outline, today’s estimate hatched.`

### I10. b32: four hours without a first assessment is filed under Levering
In an emergency department, patients who wait more than four hours for a first look can be in danger. The lesson says that danger gets its own line under safety and is never a remark with a late delivery. A learner who has understood that may well hesitate here. This is the only change to the old item; the needle-stick injuries stay.

- nl pair 3 → `Ontslagbrieven die later klaar waren dan afgesproken` / `Levering`
- nl why → `Verwondingen bij personeel zijn veiligheid. Een gecorrigeerd recept is een kwaliteitsprobleem dat op tijd is opgevangen. Een brief die te laat klaar is, is niet op tijd geleverd, en overuren zijn wat de afdeling uitgeeft om het werk gedaan te krijgen.`
- en pair 3 → `Discharge letters finished later than agreed` / `Delivery`
- en why → `Injuries to staff are safety. A corrected prescription is a quality problem caught in time. A letter finished late was not delivered on time, and overtime is what the department spends on getting the work done.`

### I11. b17: the key has the same letter as its twin in the lesson
`dense` practice 0 shows the same four small charts, with the same axis, and its key is C. The key of b17 is C as well, so remembering the letter is enough. The question itself is good and differs. Swap panels A and C; the falling line then stands at C, where someone who answers from memory will tap. (b11 had the same fault with B in `question` practice 0; I1 solves it.)

- nl answer → `A`
- nl why → `A ligt negen van de tien weken onder de andere drie. B heeft één diepe week, maar ligt verder rond 86. C daalt het sterkst, maar staat in de laatste week op 80, nog boven A met 73.`
- en answer → `A`
- en why → `A is below the other three in nine of the ten weeks. B has one deep week but otherwise sits around 86. C falls the most, but is at 80 in the last week, still above A at 73.`

In `bank.pictures.js` replace

```js
      line('A', onTime, [95, 93, 92, 90, 88, 87, 85, 83, 82, 80], a60),
```

with

```js
      line('A', onTime, [73, 71, 74, 72, 70, 73, 71, 74, 72, 73], a60),
```

In `bank.pictures.js` replace

```js
      line('C', onTime, [73, 71, 74, 72, 70, 73, 71, 74, 72, 73], a60),
```

with

```js
      line('C', onTime, [95, 93, 92, 90, 88, 87, 85, 83, 82, 80], a60),
```

## Minor

### M1. b1: three options start with “Eén zin”, one with “Twee zinnen”
The stem names two decisions, so counting is enough. The new version lets the learner find the second decision in a sentence that looks complete.

- nl q → `Een teamleider van een magazijn schrijft op: “In het ochtendoverleg beslis ik wie er overwerkt en welke vervoerder ik bel, op het aantal open orders.” Wat zeg je?`
- nl option 1 → `“Laat het overleg weg, want dat kan per week verschillen.”`
- nl option 2 → `“Zet er meer cijfers in, dan geldt de zin voor het hele scherm.”`
- nl option 3 (key) → `“Dit zijn twee besluiten, en bij de vervoerder mist het cijfer.”`
- nl option 4 → `“Goed zo: teamleider, overwerk, vervoerder en cijfer staan erin.”`
- nl answer → `“Dit zijn twee besluiten, en bij de vervoerder mist het cijfer.”`
- nl why → `De zin lijkt compleet, maar er zitten twee besluiten in. Het aantal open orders helpt kiezen wie er overwerkt; welke vervoerder hij belt, hangt van een ander cijfer af. Met een zin per besluit valt dat op.`
- en q → `A warehouse team leader writes: “In the morning meeting I decide who works overtime and which haulier I ring, on the number of open orders.” What do you say?`
- en option 1 → `“Leave the meeting out, as it can differ from week to week.”`
- en option 2 → `“Put more numbers in, so that one sentence covers the screen.”`
- en option 3 (key) → `“These are two decisions, and the haulier one lacks its number.”`
- en option 4 → `“Well done: leader, overtime, haulier and number are in it.”`
- en answer → `“These are two decisions, and the haulier one lacks its number.”`
- en why → `The sentence looks complete, but it holds two decisions. The number of open orders helps to choose who works overtime; which haulier to ring depends on another number. With one sentence per decision you notice that.`

### M2. b2: the wrong options are about other subjects
Mechanics' training and suppliers are nowhere near the chart. The new ones are all about the region with the longest bar, and each needs something the chart does not hold.

- nl option 1 → `Welke reparatie in Midden vandaag als eerste aan de beurt is`
- nl option 3 → `Of er in Midden volgend jaar een vaste monteur bij moet`
- nl option 4 → `Welke monteur in Midden een extra training nodig heeft`
- nl why → `De grafiek toont hoeveel reparaties er vanochtend per regio open staan: daarmee verdeel je vandaag mensen. Welke reparatie voorgaat, zoek je op in een lijst. Voor een vaste monteur kijk je naar meer dan één ochtend, en over monteurs staat er niets.`
- en option 1 → `Which repair in Middle is first in line today`
- en option 3 → `Whether Middle needs an extra permanent mechanic next year`
- en option 4 → `Which mechanic in Middle needs extra training`
- en why → `The chart shows how many repairs are open per region this morning: with that you share out people today. Which repair goes first you look up in a list. For a permanent mechanic you look at more than one morning, and it says nothing about mechanics.`

### M3. b7: “de volgorde van de les” asks for the lesson, not for the reason
Say what the order is for. The explanation already gives the reason.

- nl q → `Je loopt een wensenlijst met cijfers na en kiest per cijfer: melding, eerste scherm, klik dieper of rapport. Bij de eerste vraag met een ja stop je. In welke volgorde stel je de vragen?`
- en q → `You go through a wish list of numbers and choose for each: alert, first screen, click deeper or report. You stop at the first question with a yes. In which order do you ask them?`

### M4. b8: stem and key share “elke ochtend”
The key now names the price instead of repeating the stem.

- nl option 2 → `“Stuur het ’s ochtends als bericht aan het hele overleg.”`
- nl option 3 → `“Zet het in het weekrapport, daar kun je het rustig nalezen.”`
- nl option 4 (key) → `“Zet het terug, ook al wordt het scherm er voller van.”`
- nl answer → `“Zet het terug, ook al wordt het scherm er voller van.”`
- en option 2 → `“Send it in the morning as a message to the whole meeting.”`
- en option 3 → `“Put it in the weekly report, where it can be read calmly.”`
- en option 4 (key) → `“Put it back, even if that makes the screen fuller.”`
- en answer → `“Put it back, even if that makes the screen fuller.”`

### M5. b15: the end of the stem gives the answer
“Zodat ze weten wat ze zien” points straight at the title. Without it the learner has to notice that the chart says nothing about what was counted.

- nl q → `Deze grafiek gaat naar mensen die niet bij het overleg waren. Wat verander je als eerste?`
- en q → `This chart goes to people who were not at the meeting. What do you change first?`

### M6. b18: options 1 and 4 say the same
Past the start of fair, and in the fair part. The new option 1 is a real reading of the chart that still does not answer the question.

- nl option 1 → `“Ja, want er ontbreken nog maar 14 punten tot het doel.”`
- en option 1 → `“Yes, as the bar is now just 14 points short of target.”`

### M7. b26: best for what?
The lesson allows both percentages and two scales. Only when the reader wants to compare is one of them better, and the explanation leans on that.

- nl q → `De directeur wil twee afdelingen met elkaar vergelijken. Bij de ene zijn de afwijkingen ongeveer 5 duizend euro, bij de andere 400 duizend. Op één schaal zie je de kleine niet. Wat is het beste voorstel?`
- en q → `The director wants to compare two departments. One has variances of about 5 thousand euros, the other 400 thousand. On one scale the small ones vanish. What is best to propose?`

### M8. b24 (English) and b25: wording
“The biggest disappointment against plan” is not English a manager uses. In b25 the stem (“hoe ver jullie van het plan zaten”) says what the key says (“het verschil zelf”); the new stem lets the learner see why the chart fails.

- en q → `The chart shows downtime in hours: actual minus plan. In which month did downtime turn out worst against plan?`
- nl q → `De manager bekijkt deze grafiek en zegt: “We zaten elke maand op plan.” Wat voeg je toe?`
- en q → `The manager looks at this chart and says: “We were on plan every month.” What do you add?`

### M9. b34: the key is the card sentence
“Een naam bij een actie zegt wie het oppakt” stands on the card. The new item gives four people with a reason to be named.

- nl q → `De labelprinter liep vast in de dienst van Sam. Eva zag het en schreef het op het bord. Bas maakt hem vandaag schoon. Noor is de teamleider. Welke naam zet je bij de actie?`
- nl option 1 → `Sam`
- nl option 2 (key) → `Bas`
- nl option 3 → `Eva`
- nl option 4 → `Noor`
- nl answer → `Bas`
- nl why → `Bas pakt het op, dus zijn naam staat bij de actie. Sam erbij zetten maakt van de actie een verwijt. Eva meldde het en Noor leidt het team, maar aan hen vraag je niet of de printer schoon is.`
- en q → `The label printer jammed during Sam’s shift. Eva saw it and wrote it on the board. Bas is cleaning it today. Noor is the team leader. Whose name do you put next to the action?`
- en option 1 → `Sam`
- en option 2 (key) → `Bas`
- en option 3 → `Eva`
- en option 4 → `Noor`
- en answer → `Bas`
- en why → `Bas picks it up, so his name goes next to the action. Putting Sam there turns the action into blame. Eva reported it and Noor leads the team, but they are not the ones you ask whether the printer is clean.`

## Seen and left alone

- b6, b9, b38: the key is close to the card, but the case is new and the wrong options are real. “Go to your project lead” is the key of several items (b9, b10, b21, b31, b38). In all but b21 a wrong option names the project lead too, at the wrong moment or with the wrong request, so it is no free pass.
- b4 against `sketch` recall 5 and practice 1: the opposite outcome (now he can name a decision), so a new question.
- b13 against `question` recall 4: near, but it asks what to put beside the number and has the update time as a new trap.
- b28: the steps cannot be swapped. b31 and b29: fine.
- b33 is close to its card; at Basis, with a red box as the lure, that is enough.
- b39: hand counting gives ownership, says the lesson, so “Ook verdedigbaar” is fair.
- Axes: the two charts that do not start at zero (b17, b20) are lines, and the question says so; all bars and columns start at zero.

## For the blueprint and the README

- `bank.blueprint.js`, `charts` 1, aim: nl `De vorm kiezen die bij de vraag past en een lijn in de tijd goed lezen.`; en `Choose the form that suits the question and read a line over time correctly.` The third trap (“Een stand van vandaag …”) becomes nl `Een cijfer dat daalt, staat ook laag`; en `A number that is falling is also low`.
- `charts` 4, first trap: nl `Met een zinnetje erbij is een afgekapte as altijd eerlijk`; en `With a sentence below it a cut axis is always fair`.
- `bank.pictures.js`: the comment lines above b12 and b27 describe the old questions; b12 becomes “reading a line that rises and then falls”, b27 “which column the tool fills”.
- `bank.README.md`: kinds become 31 mc, 4 best, 3 select-all, 2 order, 2 match. Chart tasks: choose b11, b41; read b2, b12, b17, b18, b23, b24, b27, b36, b40; repair b14, b15, b20, b25, b30; put together b16, b22. Old b31 is no longer unchanged. Doubts 1, 2, 3 and 5 are settled.

## For the integrator

1. At wiring, retire b31, b32 and b33 in both `pm.perform` banks, so that no item stands in two tests.
2. The new versions have not been answered blind. The other agent's result is about the old text of the changed items; a quick blind pass over the changed items is worth it.
3. The bank has no number or gap item, so the validator keeps giving two warnings. I would leave that: only the old `board` lesson has a sum, and tap answers are preferred.

## Re-review 1

Reviewed 23 Dec 2026, fix commit 908d6c00. Drafts were not edited. Both replacements below were tried on a copy in `/tmp/claude-0/s/442179695426/scratchpad/review-dash-bank/` (`patch.py`, `check.mjs`): 0 errors, 0 lint findings, the same shape in nl and en, key positions stay 9,8,9,9, right answers stay within 15 percent in length (b23, the depot names, as before).

### Verdict

Approved with small texts: one Important (b31) and one Minor (b10). Nothing else.

### The first review's findings

- **Solved, nl and en:** I1 to I11, M1 to M5, M7 to M9, and the blueprint points. M6 is solved with the fixer's own option (see b18). I2, I5 and I6 are solved with one changed option (b2, b36, b30).
- **Deviation b2, accept:** “South today” is wrong only by reading the chart, and two options of the same form stay open until then.
- **Deviation b18, accept:** the legend names all three marks and none is last month. `dense` recall 0 reads band and target and uses “no earlier week” to reject one option; b18 asks about movement and has another key.
- **Deviation b30, accept:** the chart is now needed to reject option 1.
- **Deviation b36, accept:** 6–7 stands at 24 and 24 with both values labelled, so it differs from the key only in what the chart shows.
- **b31, reject:** see R1.
- **b38, accept:** a trial with figures per driver puts them on the phones before the project lead has been asked; the lesson says to go there first.
- **b9, b10, b21, accept:** the project lead no longer marks the key (b10: see R2).
- **b8, b29, b17 and b41 (“wk” labels), accept.**
- **b20 against `mislead` recall 3:** near (is a sentence about the axis enough), but a line with another remedy, which the card teaches (“Noem dus altijd de getallen”). Accept.
- **Charts at 320 px** (b2, b11, b12, b17, b18, b30, b36, b41, in nl and en, light and dark): the numbers match, the answer can be read from each and none draws it.

### R1. b31: the key decides on scope without the project lead (Important)

The lesson says to keep to one department, to agree the choice with the head of department and your project lead, and “jij stelt voor”. The key has the junior tell the head of sales what comes first and invite him, alone. The only option that takes the question to the project lead without a delay is option 4, which is marked wrong, and the explanation says “you pass his question on”, which the key does not do. Three options then name the project lead, so it gives nothing away. Change option 3 and `answer`; `why` stays.

- **nl** b31
  - Old: `Hem zeggen dat inkoop voorgaat en hem daar laten meekijken`
  - New: `Zeggen dat inkoop voorgaat en zijn vraag aan je projectleider geven`
- **en** b31
  - Old: `Tell him purchasing comes first and invite him to watch there`
  - New: `Say purchasing comes first and pass his question to your project lead`

### R2. b10: option 4 leans on a fact the stem does not give (Minor)

“Je projectleider vragen jullie eigen team als eigenaar te noteren” can be defended if the team stays when you leave. Only the explanation says “Jij en je team vertrekken”. Say it in the stem.

- **nl** b10
  - Old: `Over een maand vertrek je bij de klant.`
  - New: `Over een maand vertrekken jij en je team bij de klant.`
- **en** b10
  - Old: `In a month you leave the client.`
  - New: `In a month you and your team leave the client.`
