# Review: perf.dashboards B4 `board` (readboard, board, alive, story)

23 Dec 2026. Drafts at commit ecef2b83, nl and en, with the pictures. Read against the proposal (B4, sections 3 to 7), the writing checklist, the dashboards notes, the content rules, `decisions`, `charts`, `notation` (as on the development branch today), `perf.variation`, `perf.rhythm` `daystart`, `perf.behaviour` `red`, `eng.industry40.floor` and `.kpi`, and the `pm.perform` bank.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `readboard` | **Changes needed** | Right level and calm. But the table shows reasons under “Actie”, the trend word contradicts the colour, and one English link is dead. |
| `board` | **Changes needed** | The old slots hold and the rule for red is right. In the example the call comes after the hour, and four new questions repeat a neighbour, the pre-question or the card. |
| `alive` | **Changes needed** | Honest about the evidence, and the choice stays with the team. One sentence on figures per person is too permissive, and the decision repair, shrink or stop is tested only once. |
| `story` | **Changes needed** | The best idea of the four. The limit is named only for the good news, the picture does not show the titles it teaches, and team South is asked four times. |

36 findings: 22 Important, 14 Minor. No lesson, part, id, recall count or practice count changes. Two new slots change kind (`board` c0 from best to mc, `alive` r4 from mc to match).

**How to read the edits.** `\n` is the line break as it stands inside the text. “Twice” means option and answer; replace both. Picture edits are in `board.pictures.js`. A new slot replaces the whole old one. Apply from top to bottom.

**Checked by script on a copy with all edits applied:** every old text was found the expected number of times. The author’s checks (lesson, parts, picture, label, parity, question and module lint) give zero findings. Keys stand at positions 1 to 4 as 4, 8, 8 and 7. No right answer is clearly the longest or the shortest. All pictures were rendered at 320 px, light and dark, nl and en: nothing outside the picture, nothing overlapping. No browser suite was run.

## Do the old slots hold?

**Yes.** Compared by script with `src/content/courses/pm/perform.{nl,en}.js`: the pre-question and r0 to r3 are identical in both languages, in the same slot. So are `gist`, `title`, `said`, `sayIt` and the situation with its pushback. Term 1 is still “Prestatiebord” / “Performance board”. Each old question is still answered by its part: r0 by the takt sentence in `hourly`, r1 by the one line with the four words, r2 by “bij elk rood staat een actie of een notitie”, r3 by “wie het getal opschrijft, ziet de misser”. The quote of `b31` is in `readboard`, those of `b32` and `b33` are in `board`. No edit below touches an old slot or a quote.

## The points you asked about

1. **The rule for red.** Right wherever it is taught. `board` part 2 has the words of the signal review, with the long note, split over two blocks; the serious event stands alone, and `readboard` sends danger straight to the supervisor on the floor. Three places did not follow it: `story` treats a fall over six months as a fact (D1), a shortened note in `board` c1 (B6), and “report it too” in English (A5).
2. **The worked example.** The sums are right:

| Hour | Minutes | Plan | Actual | Check |
|---|---|---|---|---|
| 7–8 | 60 | 60 / 1.5 = 40 | 38 | 2 short is 3 minutes: a jig change |
| 8–9 | 60 | 40 | 29 | 29 × 1.5 = 43.5 minutes of work, so standing still from about 8:43 |
| 9–10 | 45 | 45 / 1.5 = 30 | 27 | from 9:05 there are 40 minutes, 26.7 units: 27 fits |
| Total | | 110 | 94 | 16 behind |

   The kept questions fit. What does not fit is the clock: he calls 19 minutes after the stop (B1).
3. **The kept situation about screens: keep it, unchanged.** It asks what a board lacks to steer (few numbers, plan against actual, reason and action by the team), and that is this lesson. Nothing in the model answer needs `alive`. The form is given and stays. The real overlap is the team with its own paper list, which `alive` used twice more; C6 takes it out of the example there.
4. **Overlap.** `alive` r0 changes for another reason, its card gives the answers (C2); `alive` r1 stays, and `c1` is the one that repeats `floor` (C3). `board` r4 changes, `signals` stays (B2). `board` r5 changes, `b32` stays (B3).
5. **People.** `story`: the project lead is there in the card, the example, the situation and the pushback, and what is left out is named. `alive`: the team and its leader decide, in the card, the example and the situation. Names: no ranking anywhere, `board` r6 is right; figures per person in a group chat needed a firmer no (C1).
6. **The two part titles.** Both approved. “Elk rood: actie of notitie” says the same within the limit of six words. “Het uur-per-uurbord” is the word of the live lesson, its questions and `floor`.
7. **The merged columns at 320 px.** Approved: readable in both languages and themes, no broken words. The contents of the action column had to change (A1).
8. **“Gelijk” and cost.** The trend word is right for safety but must be “blijft gelijk”, and it was not marked as craft in the lesson, only in the README (A2). Cost red only above plan is right and is no craft: it follows `perf.dashboards.variance`; the Dutch sentence said the opposite (A3).
9. **Other numbers.** 46 of 50 and 5 against 2 red, 4 against 6 not. `r0`: 50 / 2 = 25. `story`: with South at about a sixth, the other two go from (82 − 85/6) × 6/5 = 81.4 to (89 − 74/6) × 6/5 = 92.0, so the total can rise while South falls. The monthly steps are 1, 1, 2, 2, 1: “iets sneller na maart” is right.

## The module as a whole

It reads as one line: which decision, which chart, one look, a board that is used. `variance` asks “is it red, and what then?” and `board` answers it; `mislead` and `story` share the rule on an axis that does not start at zero; `owner` covers a dashboard that can go and `alive` a wall board. No term is defined twice.

Everything the proposal promises for B4 is taught. What was missing were three links from section 4: project status colours (A10), the scoreboard used for blame (B10), and why a board and a report disagree (C9, also absent in `decisions`).

## `readboard`: Een teambord lezen

### A1. Important. The table shows reasons under “Actie”

The lesson defines the action as who does what, and when. The table on the same card puts “matrijs verschoven” and “staal te laat” in that column: two reasons, no name, no time. A beginner learns the wrong thing from the picture. The new cells stand word for word in the example.

- **pictures**
  - Old: `L('die shifted', 'matrijs verschoven')`
  - New: `L('Ali resets it at 10:00', 'Ali stelt om 10:00 af')`
- **pictures**
  - Old: `L('steel late', 'staal te laat')`
  - New: `L('Noor calls at 9:00', 'Noor belt om 9:00')`

### A2. Important. “gelijk” reads as “equal to plan”, and nothing says that this is craft

“46, plan 50, rood, gelijk” contradicts itself for a beginner: red, and equal? “0, plan 0, gelijk” reads as “on plan”. The trend word is right for safety, but it must say what the line does: “blijft gelijk”, next to “loopt op” and “daalt”. The card never introduces the three words, and neither the order nor the words are marked as practice.

- **nl**
  - Old: dan de trend, dan de actie.\n\nZeg het als één korte uitleg: dit kwam eruit, dit was afgesproken, zo liep het de laatste weken, en dit doet iemand eraan.
  - New: dan de trend, dan de actie. Zeg de trend kort: loopt op, daalt of blijft gelijk.\n\nZeg het als één korte uitleg: dit kwam eruit, dit was afgesproken, zo liep het de laatste weken, en dit doet iemand eraan.\n\nDeze volgorde en deze woorden zijn gewoonte uit de praktijk, geen norm.
- **en**
  - Old: then the trend, then the action.\n\nSay it as one short account: this is what came out, this was agreed, this is how the last weeks went, and this is what someone is doing about it.
  - New: then the trend, then the action. Keep the trend short: rising, falling or steady.\n\nSay it as one short account: this is what came out, this was agreed, this is how the last weeks went, and this is what someone is doing about it.\n\nThis order and these words are habits from practice, not a standard.
- **nl**
  - Old: ongevallen: 0, plan 0, gelijk.
  - New: ongevallen: 0, plan 0, blijft gelijk.
- **nl**
  - Old: 46, plan 50, rood, gelijk.
  - New: 46, plan 50, rood, blijft gelijk.
- **en**
  - Old: accidents: 0, plan 0, level.
  - New: accidents: 0, plan 0, steady.
- **en**
  - Old: 46, plan 50, red, level.
  - New: 46, plan 50, red, steady.
- **pictures**
  - Old: `L('0, plan 0, level', '0, plan 0, gelijk')`
  - New: `L('0, plan 0, steady', '0, plan 0, blijft gelijk')`
- **pictures**
  - Old: `L('46, plan 50, red, level', '46, plan 50, rood, gelijk')`
  - New: `L('46, plan 50, red, steady', '46, plan 50, rood, blijft gelijk')`

### A3. Important. “Bij kosten is minder goed” says the opposite at first reading

In Dutch “minder goed” means “less good”. The rule itself is right: cost is red only above plan, as in “Afwijkingen laten zien”. It is not craft but an agreement per number, and the row above it (rejects) works the same way, so the sentence can explain both.

- **nl**
  - Old: Bij kosten is minder goed, dus 4 bij een plan van 6 is niet rood.
  - New: Bij afkeur en overuren geldt: hoe lager, hoe beter. Daarom is 5 bij een plan van 2 rood, en 4 bij een plan van 6 niet. Meer daarover staat in “Afwijkingen laten zien”.
- **en**
  - Old: With cost, less is good, so 4 against a plan of 6 is not red.
  - New: With rejects and overtime, lower is better. That is why 5 against a plan of 2 is red, and 4 against a plan of 6 is not. More on this is in “Showing variances”.

### A4. Important. `r2` is the worked example again

46 crates, 50 agreed, level, Noor calls the steel supplier at 9:00: the learner has read exactly these sentences, in this order, on the same screen. A new row makes it a question.

**nl**, new `recall` 2 (r2):

```js
{
  kind: 'order',
  q: 'Bij een netbeheerder lees je de rij Levering hardop voor. Zet de zinnen in de leesvolgorde van de les.',
  items: [
    '“Gisteren zijn er 31 meters geplaatst.”',
    '“Afgesproken waren er 35.”',
    '“Dat loopt al drie weken iets terug.”',
    '“Daan haalt om 10:00 de ontbrekende meters op.”'
  ],
  why: 'Eerst het cijfer, dan het plan, dan de trend en als laatste de actie.'
}
```

**en**, new `recall` 2 (r2):

```js
{
  kind: 'order',
  q: 'At a grid operator you read the delivery row aloud. Put the sentences in the reading order of the lesson.',
  items: [
    '“31 meters were installed yesterday.”',
    '“35 had been agreed.”',
    '“That has been slipping for three weeks.”',
    '“Daan picks up the missing meters at 10:00.”'
  ],
  why: 'First the number, then the plan, then the trend and last the action.'
}
```

### A5. Important. The English says “report it too”, the Dutch “at once”

Danger is reported at once, in both languages and in the same words as elsewhere in the subject (checklist rule 13). The Dutch “veiligheidsnieuws” is also not a word people use.

- **nl**
  - Old: Een bijna-ongeluk is veiligheidsnieuws en staat los. Als bijzin bij een late vracht krijgt het te weinig aandacht. Meld het ook direct bij de leidinggevende op de vloer.
  - New: Een bijna-ongeluk hoort bij veiligheid en staat los. Als bijzin bij een late vracht krijgt het te weinig aandacht. Wacht niet op het bord: meld het meteen bij de leidinggevende op de vloer.
- **en**
  - Old: A near miss is safety news and stands on its own. As an aside to a late load it gets too little attention. Report it to the supervisor on the floor too.
  - New: A near miss belongs under safety and stands on its own. As an aside to a late load it gets too little attention. Do not wait for the board: report it to the supervisor on the floor at once.

### A6. Important. The English link names a lesson that does not exist

`perf.kpis.choose` is called “Choosing and retiring numbers” in English; the other three topics use that title.

- **en**
  - Old: “Choosing and cutting”
  - New: “Choosing and retiring numbers”

### A7. Minor. `r3`: “gevaarlijk” gives the answer away, and nl and en differ

The option names the category that the card names. The English has the better version. The explanation did not say whom to tell.

- **nl** (twice)
  - Old: Bij de inpaktafel ligt een gevaarlijk open mes
  - New: Op de inpaktafel ligt een opengeklapt mes
- **nl**
  - Old: Het gevaar van het open mes meld je meteen.
  - New: Aan het mes kan iemand zich snijden: meld het meteen bij de leidinggevende op de vloer.
- **en**
  - Old: You report the danger of the open blade at once.
  - New: Someone can get cut by the blade: tell the supervisor on the floor at once.

### A8. Minor. `simpler` of the first part is not natural Dutch

“Denk aan thermometer en recept bij ziek zijn” follows no spoken sentence. The English is fine.

- **nl**
  - Old: Denk aan thermometer en recept bij ziek zijn: wat je meet, wat normaal is, of het al dagen oploopt en wat je eraan doet.
  - New: Stel, je bent ziek: wat de thermometer aangeeft, wat normaal is, of het al dagen oploopt en wat je eraan doet.

### A9. Minor. `c2`: nl and en give different first options

“Bij het overleg noemen” against “at tomorrow’s meeting”.

- **nl**
  - Old: Het op het bord schrijven en bij het overleg noemen
  - New: Het op het bord schrijven en morgen bij het overleg noemen
- **en**
  - Old: Write it down and mention it at tomorrow’s meeting
  - New: Write it on the board and mention it at tomorrow’s meeting

### A10. Minor. Two promised links are missing

The proposal (section 4) links project status colours from B4. A junior sees both kinds of red in one week. And `daystart` starts yesterday with the agreed actions, while this lesson reads the action last: one line prevents the question.

- **nl**
  - Old: Wat je bij rood opschrijft, leer je in “Een prestatiebord dat stuurt”.
  - New: Wat je bij rood opschrijft, leer je in “Een prestatiebord dat stuurt”. De kleuren van een project staan in “Eerlijke status”, de volgorde van een dagstart in “Tien minuten aan het bord”.
- **en**
  - Old: What you write at a red is in “A performance board that steers”.
  - New: What you write at a red is in “A performance board that steers”. The colours of a project are in “Honest status”, the order of a daily start in “Ten minutes at the board”.

## `board`: Een prestatiebord dat stuurt

### B1. Important. The numbers add up, but the call comes 19 minutes too late

29 units take 43.5 minutes, so the cell has stood still since about 8:43. The team lead calls at 9:02, after the hour is over, and the housings are there three minutes later. The card above it says that the chart lets a supervisor react “binnen het uur”, and `r3` says the same. With a call at 8:45 every number stays, twenty minutes is a believable delivery, and the example shows what the lesson claims. “Zijn ze er” had no clear subject.

- **nl**
  - Old: Om 9:02 belt de teamleider logistiek; om 9:05 zijn ze er.
  - New: Om 8:45 staat de cel stil en belt de teamleider logistiek; om 9:05 zijn de behuizingen er.
- **en**
  - Old: At 9:02 the team lead calls logistics; at 9:05 they are there.
  - New: At 8:45 the cell stands still and the team lead calls logistics; at 9:05 the housings arrive.

### B2. Important. `r4` against the red questions in `signals`: this one changes

`signals` r5 asks the missed hour, r6 the missing chart, `c1` “geen signaal, niveau goed”, and `red` (`blame` c1) that last one again. The rule is taught here, so the slot stays here, but it must ask something of its own. The key was also the only option that quotes the note from the card. New: two notes that have been swapped. The learner judges someone else’s board, and “every red has a note” is a tempting wrong answer.

**nl**, new `recall` 4 (r4):

```js
{
  q: 'Op een bord staat naast een gemist uur: “binnen de gewone schommeling”. Naast het rode weekcijfer klachten staat: “het was een drukke week”. Dat weekcijfer heeft geen signaal, de actiegrens is niet overschreden en het niveau is goed genoeg. Wat zeg je tegen het team?',
  options: [
    '“Goed zo, want bij beide missers staat een notitie.”',
    '“Zet bij het weekcijfer ook een actie met een eigenaar.”',
    '“Haal ze allebei weg, één uur en één week zijn toeval.”',
    '“Draai het om: een reden bij het uur, niet bij de week.”'
  ],
  answer: '“Draai het om: een reden bij het uur, niet bij de week.”',
  why: 'Van een gemist uur weet het team de reden nog, dus die schrijf je op. Bij een weekcijfer zonder signaal is “drukke week” een gok. Daar hoort: “binnen de gewone schommeling, deze week geen actie”.'
}
```

**en**, new `recall` 4 (r4):

```js
{
  q: 'On a board, a missed hour has the note “within normal variation”. The red weekly complaints figure has the note “it was a busy week”. That figure shows no signal, the action line was not crossed and the level is good enough. What do you tell the team?',
  options: [
    '“Well done, because both misses have a note next to them.”',
    '“Put an action with an owner next to the weekly figure too.”',
    '“Take both away, as one hour and one week are just chance.”',
    '“Turn it round: a reason for the hour, not for the week.”'
  ],
  answer: '“Turn it round: a reason for the hour, not for the week.”',
  why: 'The team still knows why it missed an hour, so you write that down. For a weekly figure without a signal, “busy week” is a guess. The note there is: “within normal variation, no action this week”.'
}
```

### B3. Important. `r5` against bank item `b32`: `r5` changes

Both ask what a leader does at the board and both answer “at a fixed time, ask what became of the open actions”. A lesson question may not come back in the test, `b32` stays with the old lesson, and `r5` is new. The new `r5` asks the other half of the part, which nothing tests: a leader who does come, but does nothing with what is written.

**nl**, new `recall` 5 (r5):

```js
{
  q: 'Een chef komt elke ochtend op vaste tijd bij het bord, leest de redenen, knikt en loopt door. Eerst schreef het team precies op wat er misging. Nu staat er alleen nog “storing”. Wat stel je de chef voor?',
  options: [
    'Een lijst met vaste redenen ophangen, dan is kiezen sneller',
    'Eén reden aanpakken en het team laten weten wat dat opleverde',
    'Het team vragen om voortaan weer volledige redenen te geven',
    'Twee keer per dag langskomen, zodat het team zich gezien voelt'
  ],
  answer: 'Eén reden aanpakken en het team laten weten wat dat opleverde',
  why: 'Het team kon het wel, maar er gebeurde niets met de redenen. Een lijst, een verzoek of nog een ronde verandert dat niet. Zien dat een reden iets in gang zet, wel.'
}
```

**en**, new `recall` 5 (r5):

```js
{
  q: 'A manager comes to the board at a fixed time every morning, reads the reasons, nods and walks on. At first the team wrote down exactly what went wrong. Now it only says “breakdown”. What do you suggest to the manager?',
  options: [
    'Put up a list of fixed reasons, so that choosing is quicker',
    'Tackle one reason and let the team know what came of it',
    'Ask the team to go back to writing full reasons from now on',
    'Come by twice a day, so that the team feels it is being seen'
  ],
  answer: 'Tackle one reason and let the team know what came of it',
  why: 'The team knew how to do it, but nothing happened with the reasons. A list, a request or one more round does not change that. Seeing that a reason sets something in motion does.'
}
```

### B4. Important. `c0` has the same key as the pre-question

“Of het team op schema ligt, en wat er gebeurt waar dat niet zo is” and “plan en werkelijk, en bij elke misser wie wat doet” are one answer. The pre-question is an old slot, so `c0` changes: how do you find out whether a board passes the one-minute test?

**nl**, new `practice` 0 (c0):

```js
{
  q: 'Een teamleider vraagt of hun bord in ongeveer een minuut te lezen is. Hoe test je dat?',
  options: [
    'Iemand van een ander team laten vertellen waar het nu achterloopt',
    'Het eigen team vragen of het bord voor hen duidelijk genoeg is',
    'Natellen of er niet meer dan tien cijfers op het bord staan',
    'Nagaan of de vakken van vandaag netjes zijn ingevuld'
  ],
  answer: 'Iemand van een ander team laten vertellen waar het nu achterloopt',
  why: 'Het gaat om wat een voorbijganger ziet. Het eigen team weet al wat er speelt, en weinig cijfers of volle vakken zeggen nog niet of het gat opvalt.'
}
```

**en**, new `practice` 0 (c0):

```js
{
  q: 'A team lead asks whether their board can be read in about a minute. How do you test that?',
  options: [
    'Have someone from another team tell you where it is behind now',
    'Ask the team itself whether the board is clear enough to them',
    'Count whether there are no more than ten numbers on the board',
    'Check whether today’s boxes have been filled in neatly'
  ],
  answer: 'Have someone from another team tell you where it is behind now',
  why: 'What counts is what a passer-by sees. The team itself already knows what is going on, and few numbers or full boxes do not say whether the gap stands out.'
}
```

### B5. Important. `c3`: both right answers are copied from the card

“Iemand van kantoor vult het in voor een rondleiding” and “cijfers van gisteren” are the first two items of the list on the card. One wrong option also differs: “verschillende handschriften” against “on the board itself”.

**nl**, new `practice` 3 (c3):

```js
{
  kind: 'all',
  q: 'Welke waarnemingen wijzen erop dat een bord niet stuurt? Kies alle juiste antwoorden.',
  options: [
    'Het bord hangt bij de receptie, ver van de werkplek',
    'Het team wijst ernaar als het een probleem bespreekt',
    'Niemand in het team weet wat er gisteren op stond',
    'Naast een rood vak staan een naam en een datum',
    'De redenen staan er in verschillende handschriften'
  ],
  answers: [
    'Het bord hangt bij de receptie, ver van de werkplek',
    'Niemand in het team weet wat er gisteren op stond'
  ],
  why: 'Een bord bij de receptie is er voor bezoek, en wat niemand onthoudt heeft niets in gang gezet. Wijzen, een naam met datum en verschillende handschriften laten zien dat het team het gebruikt.'
}
```

**en**, new `practice` 3 (c3):

```js
{
  kind: 'all',
  q: 'Which observations suggest that a board is not steering? Choose all that are right.',
  options: [
    'The board hangs at the reception, far from the workplace',
    'The team points at it when discussing a problem',
    'Nobody in the team knows what it said yesterday',
    'Next to a red box there is a name and a date',
    'The reasons on the board are in several handwritings'
  ],
  answers: [
    'The board hangs at the reception, far from the workplace',
    'Nobody in the team knows what it said yesterday'
  ],
  why: 'A board at the reception is there for visitors, and what nobody remembers has set nothing in motion. Pointing, a name with a date and different handwritings show that the team uses it.'
}
```

### B6. Minor. `c1`: the note for “too early” is shortened, and one case is not complete

A note on a board is one fixed text (signal review). And “weekcijfer zonder signaal” is only a closed case if the action line was not crossed: that comes first in the rule.

- **nl** (twice)
  - Old: Zes weken gegevens: “nog te vroeg; Eva maakt de grafiek, kijken op 3 mei”
  - New: Zes weken gegevens: “nog te vroeg om te zeggen; Eva maakt de grafiek, kijken op 3 mei”
- **en** (twice)
  - Old: Six weeks of data: “too early; Eva makes the chart, look on 3 May”
  - New: Six weeks of data: “too early to tell; Eva makes the chart, look on 3 May”
- **nl**
  - Old: Een inpakteam heeft rode vakken. Bij welke staat een notitie die volstaat?
  - New: Een inpakteam heeft rode vakken. Er is geen actiegrens overschreden. Bij welke staat een notitie die volstaat?
- **en**
  - Old: A packing team has red boxes. Which of these have a note that will do?
  - New: A packing team has red boxes. No action line was crossed. Which of these have a note that will do?

### B7. Minor. `c2` repeats the card’s own three examples

“Vaste ronde”, “hoe het met zijn actie staat” and “ook als het druk is” stand on the card in the same words. New cases, same pairs.

- **nl**
  - Old: 'De chef loopt om 8:30 haar vaste ronde'
  - New: 'Op de kaart van de chef staat: 8:30 lijn 2, 8:45 magazijn'
- **nl**
  - Old: 'Naast het uurplan kleurt een vak rood'
  - New: 'Op het gereedschapsbord valt een lege plek meteen op'
- **nl**
  - Old: 'Ali vertelt hoe het met zijn actie staat'
  - New: 'Ali zegt dat de pomp nog niet besteld is, en waarom'
- **nl**
  - Old: 'Ook in de drukste week gaat de ronde door'
  - New: 'Er is een klant op bezoek, en toch staat ze om 8:30 bij lijn 2'
- **nl**
  - Old: De vaste ronde is standaardwerk van de leider, het rode vak maakt de afwijking zichtbaar, Ali legt verantwoording af en het volhouden is discipline.
  - New: De kaart met tijden is standaardwerk van de leider, de lege plek maakt de afwijking zichtbaar, Ali legt verantwoording af en komen ondanks bezoek is discipline.
- **en**
  - Old: 'The manager walks her fixed round at 8:30'
  - New: 'The manager’s card says: 8:30 line 2, 8:45 warehouse'
- **en**
  - Old: 'A box next to the hourly plan turns red'
  - New: 'On the tool board an empty spot stands out at once'
- **en**
  - Old: 'Ali says where his action stands'
  - New: 'Ali says the pump has not been ordered yet, and why'
- **en**
  - Old: 'In the busiest week the round still happens'
  - New: 'A customer is visiting, yet she is at line 2 at 8:30'
- **en**
  - Old: The fixed round is the leader’s standard work, the red box makes the gap visible, Ali accounts for his action and keeping it up is discipline.
  - New: The card with times is the leader’s standard work, the empty spot makes the gap visible, Ali accounts for his action and coming despite a visitor is discipline.

### B8. Minor. “die changed” in an assembly cell

A die belongs to a press. “Mal” in an assembly cell is a jig.

- **en**
  - Old: Reason: “die changed”.
  - New: Reason: “jig changed”.
- **pictures**
  - Old: `L('die changed', 'mal gewisseld')`
  - New: `L('jig changed', 'mal gewisseld')`

### B9. Minor. `r6` does not say who talks in private

The team lead does, not the consultant.

- **nl**
  - Old: Op soort fout kan het team sturen zonder iemand te kijk te zetten.
  - New: Op soort fout kan het team sturen zonder iemand te kijk te zetten, en de teamleider bespreekt iemands werk met hem alleen.
- **en**
  - Old: By type of error the team can steer without putting anyone on show.
  - New: By type of error the team can steer without putting anyone on show, and the team lead discusses someone’s work with that person alone.

### B10. Minor. The link to the scoreboard that turns into blame is missing

Promised in the proposal, section 4 (“B4 links”). The `simpler` below it: “een plant van plastic” is “een kunstplant”.

- **nl**
  - Old: en schrijft niemand nog graag een eerlijke reden op.
  - New: en schrijft niemand nog graag een eerlijke reden op. Zie ook “Als het bord een schandpaal wordt”.
- **en**
  - Old: and nobody is keen to write an honest reason any more.
  - New: and nobody is keen to write an honest reason any more. See also “When the scoreboard turns into blame”.
- **nl**
  - Old: Denk aan een plant van plastic in een wachtkamer. Van ver lijkt hij te leven
  - New: Denk aan een kunstplant in een wachtkamer. Van een afstand lijkt hij te leven

## `alive`: Muur, scherm of telefoon?

### C1. Important. Figures per person in a group chat: team and project lead cannot simply agree to that

“Zet ze er niet in zonder dat team en projectleider ervan weten en het ermee eens zijn” reads as: with their yes it is fine. `owner` in this module teaches that the works council and the privacy rules may apply and that the junior does not judge that himself. A team also finds it hard to refuse. Say no, and point to that lesson.

- **nl**
  - Old: Zet ze er niet in zonder dat team en projectleider ervan weten en het ermee eens zijn.
  - New: Zet ze er dus niet in. Vraagt de klant er toch om, ga dan eerst naar je projectleider: er kunnen privacyregels gelden (“Van wie is dit dashboard?”).
- **en**
  - Old: Do not put them there unless team and project lead know and agree.
  - New: So do not put them there. If the client asks for it all the same, go to your project lead first: privacy rules may apply (“Whose dashboard is it?”).

### C2. Important. `r0`: the three answers stand on the card

“Zelf schrijft op één plek”, “verandert elke minuut” and “onderweg” are the card’s three sentences, and the mechanics are those of the pre-question. It does not repeat `eng.industry40.floor`, which asks about a screen against a report. New cases without the card’s words.

- **nl**
  - Old: 'Een persploeg die aan één lijn per uur zelf invult'
  - New: 'Een ploeg die na elke pallet een streepje en een reden noteert'
- **nl**
  - Old: 'Een helpdesk met een wachtrij die elke minuut verandert'
  - New: 'Een meldkamer waar het aantal wachtende bellers verspringt'
- **nl**
  - Old: 'Storingsmonteurs die de hele dag bij klanten zijn'
  - New: 'Bezorgers die elkaar pas na hun ronde weer zien'
- **en**
  - Old: 'A press team at one line that fills in every hour itself'
  - New: 'A crew that notes a tally mark and a reason after each pallet'
- **en**
  - Old: 'A helpdesk with a queue that changes every minute'
  - New: 'A control room where the number of waiting callers keeps jumping'
- **en**
  - Old: 'Fault mechanics who are at customers all day'
  - New: 'Couriers who only see each other again after their rounds'

### C3. Important. Overlap with `eng.industry40.floor`: `r1` stays, `c1` changes

`r1` asks what to do when the system and the operator give different reasons; the older lesson never comes there. `c1` is the one that repeats it: “veel fabrieken automatiseren het tellen en houden de redenen handwerk” is a right answer of its `r5` and the first line of the card here. The new `c1` asks for the agreement that makes a mixed form work.

**nl**, new `practice` 1 (c1):

```js
{
  q: 'Een scherm telt de stilstand. Ernaast hangt een blad waarop de ploeg de reden schrijft. Na een week is de helft van het blad leeg. Wat vraag je als eerste?',
  options: [
    'Of het scherm de reden niet zelf uit de gegevens kan halen',
    'Of is afgesproken wie de reden invult, en op welk moment',
    'Wie van de ploeg de lege regels deze week heeft gemist',
    'Of het scherm groter kan, zodat iedereen de stilstand ziet'
  ],
  answer: 'Of is afgesproken wie de reden invult, en op welk moment',
  why: 'Is dat niet afgesproken, dan denkt ieder dat een ander het doet. Een machine weet de reden vaak niet, een groter scherm vult geen blad, en vragen wie het miste zoekt een schuldige.'
}
```

**en**, new `practice` 1 (c1):

```js
{
  q: 'A screen counts the stoppages. Next to it is a sheet on which the crew writes the reason. After a week half of the sheet is empty. What do you ask first?',
  options: [
    'Whether the screen cannot get the reason from the data itself',
    'Whether it was agreed who fills in the reason, and at what moment',
    'Which people on the crew missed the empty lines this week',
    'Whether the screen can be larger, so the crew sees the stoppages'
  ],
  answer: 'Whether it was agreed who fills in the reason, and at what moment',
  why: 'If it was not agreed, everyone thinks someone else is doing it. A machine often does not know the reason, a larger screen fills no sheet, and asking who missed it looks for a culprit.'
}
```

### C4. Important. `r2`: the key is the card’s sentence, and nl and en differ

“Er is geen moment waarop het team samen kijkt, dus spreek dat af” is the answer. The options also differ: a message every hour in English, names in the app only in Dutch. The new one lets the learner find what got lost.

**nl**, new `recall` 2 (r2):

```js
{
  q: 'Het bord van een monteursteam hing in het depot, waar ze op maandag koffie dronken. Nu staat het op de telefoon. Iedereen opent het, maar de acties blijven liggen. Wat is er waarschijnlijk verloren gegaan?',
  options: [
    'De ruimte om er genoeg cijfers en grafieken op te laten zien',
    'De herinnering die iedereen aan het bord laat denken',
    'Het vertrouwen dat de cijfers op het bord wel kloppen',
    'Het moment waarop ze samen bepaalden wie iets oppakt'
  ],
  answer: 'Het moment waarop ze samen bepaalden wie iets oppakt',
  why: 'Bij de koffie keken ze samen en nam iemand een actie op zich. Op de telefoon leest ieder voor zich. Ze openen het bord wel, dus een herinnering of meer cijfers lossen dit niet op.'
}
```

**en**, new `recall` 2 (r2):

```js
{
  q: 'A mechanics team’s board hung in the depot, where they had coffee on Mondays. Now it is on the phone. Everyone opens it, but the actions are not getting done. What has probably been lost?',
  options: [
    'The space to show enough numbers and charts on the board',
    'The reminder that makes everyone think of the board',
    'The trust that the numbers on the board are correct',
    'The moment when they decided together who does what'
  ],
  answer: 'The moment when they decided together who does what',
  why: 'Over coffee they looked together and someone took on an action. On the phone everyone reads alone. They do open the board, so a reminder or more numbers will not solve this.'
}
```

### C5. Important. `r4`, `c2` and the situation have one answer; the three ways out are never tested

“Eerst vragen of voorleggen aan team en teamleider” is the key of `r4` and `c2` and the model answer of the situation. That it is their choice is right and well taught, once in a question is enough. `r4` now asks the decision that the part teaches: repair, shrink or stop. The stem keeps the choice with the team.

**nl**, new `recall` 4 (r4):

```js
{
  kind: 'match',
  q: 'Drie borden staan stil. Koppel elk bord aan het voorstel dat jij en je projectleider aan het team en zijn teamleider voorleggen.',
  pairs: [
    ['Het team verdeelt er werk mee, maar sinds Ria weg is vult niemand het in', 'Repareren'],
    ['De rij Levering wordt elke dag besproken, de zes grafieken eronder nooit', 'Kleiner maken'],
    ['De lijn is gesloten en de mensen werken nu met het bord van hal 2', 'Stoppen']
  ],
  why: 'In het eerste geval bestaat het besluit nog en mist er een eigenaar. In het tweede is maar een deel nodig. In het derde beslist niemand er nog iets mee. Het team en de teamleider kiezen.'
}
```

**en**, new `recall` 4 (r4):

```js
{
  kind: 'match',
  q: 'Three boards have stalled. Match each board to the proposal that you and your project lead put to the team and its team lead.',
  pairs: [
    ['The team shares out work with it, but nobody has filled it in since Ria left', 'Repair'],
    ['The delivery row is discussed every day, the six charts below it never', 'Shrink'],
    ['The line has closed and the people now work with the board in hall 2', 'Stop']
  ],
  why: 'In the first case the decision still exists and an owner is missing. In the second only part of it is needed. In the third nobody decides anything with it any more. The team and its team lead choose.'
}
```

### C6. Important. The faded example: an oven at a grid operator, and the paper list for the third time

A maintenance team of a grid operator has no oven to check. The “eigen papieren lijstje” is the detail of the kept situation in `board`, and of `r3` here. That is the real overlap between the two lessons, and it goes away on this side (see the ruling on the kept situation).

- **nl**
  - Old: Levering: 2 maart, “oven nakijken”, geen eigenaar.\nElke ochtend verdeelt het team wel het werk, met een eigen papieren lijstje.
  - New: Levering: 2 maart, “aggregaat nakijken”, geen eigenaar.\nElke ochtend verdeelt het team wel het werk, bij de koffietafel en zonder het bord.
- **nl**
  - Old: alleen wat op het lijstje staat, plus veiligheid, op de plek waar ze verdelen, met een naam bij elke actie.
  - New: alleen wat ze voor het verdelen nodig hebben, plus veiligheid, bij de koffietafel, met een naam bij elke actie.
- **en**
  - Old: Delivery: 2 March, “check oven”, no owner.\nStill, every morning the team does share out the work, from a paper list of its own.
  - New: Delivery: 2 March, “check generator”, no owner.\nStill, every morning the team does share out the work, at the coffee table and without the board.
- **en**
  - Old: only what is on the list, plus safety, in the place where they share out the work, with a name at each action.
  - New: only what they need to share out the work, plus safety, at the coffee table, with a name at each action.

### C7. Minor. Dutch that does not run

“Naar wie het ziet”, “wat hem klopt” and “leggen zij met ons voor” are not Dutch. In the last one it was also unclear who chooses.

- **nl**
  - Old: Kies muur, scherm of telefoon naar wie het ziet, wie schrijft en hoe snel; repareer
  - New: Kies de vorm op drie vragen: wie ziet het, wie schrijft, hoe snel; repareer
- **nl**
  - Old: Beide laten staan, dan kiest de lezer zelf wat hem klopt
  - New: Beide laten staan, dan kiest de lezer zelf wat er klopt
- **nl**
  - Old: Daarna leggen zij met ons voor wat het wordt: repareren, kleiner of stoppen.
  - New: Daarna kiezen zij wat het wordt: repareren, kleiner maken of stoppen.
- **en**
  - Old: Then they set out with us what it becomes: repaired, smaller or stopped.
  - New: Then they choose what it becomes: repaired, smaller or stopped.

### C8. Minor. `c0`: the promise to the director

The junior speaks for the project here, so the project lead belongs in it, and the explanation can say so.

- **nl**
  - Old: Zomaar ja, nee of allebei slaat die vragen over.
  - New: Zomaar ja, nee of allebei slaat die vragen over. Stem je antwoord daarna af met je projectleider.
- **en**
  - Old: A plain yes, no or both skips those questions.
  - New: A plain yes, no or both skips those questions. Agree your answer with your project lead afterwards.

### C9. Minor. One promised link is still nowhere in the module

The proposal (section 4) links why a board and a report disagree (`pm.approach.recordof`) from B4 and B1. Neither does. It fits where the lesson speaks of two stories.

- **nl**
  - Old: zodat er niet twee verhalen naast elkaar bestaan.
  - New: zodat er niet twee verhalen naast elkaar bestaan. Waarom een bord en een rapport kunnen verschillen, staat in “Wat leeft waar: werktool en systeem van vastlegging”.
- **en**
  - Old: so that there are never two stories side by side.
  - New: so that there are never two stories side by side. Why a board and a report can differ is in “What lives where: working tool and system of record”.

## `story`: Van bord naar directie

### D1. Important. The limit is named for the good news only

Six months are “te weinig om de stijging blijvend te noemen”, but South’s fall from 85 to 74, also six points and with fewer cases, is presented without that limit and leads to a request. By the module’s own rule this is “nog te vroeg om te zeggen”. The request is still right, because it rests on the missing mechanic and not on the number; the reveal has to say so. “Mogen we dan terugkomen?” asks permission for something you simply promise.

- **nl**
  - Old: “Mag een monteur van Noord tot september bij Zuid werken, en mogen we dan terugkomen?” Zeg ook dat zes maanden te weinig is om de stijging blijvend te noemen.
  - New: “Mag een monteur van Noord tot september bij Zuid werken? Dan komen we terug met de cijfers.” Zeg ook dat zes maanden te weinig is om de stijging, of de daling van Zuid, blijvend te noemen. De vraag steunt op de monteur die er niet is, niet op dat ene cijfer.
- **en**
  - Old: “May a mechanic from North work in South until September, and may we then come back?” Also say that six months is too few to call the rise lasting.
  - New: “May a mechanic from North work in South until September? We will then come back with the figures.” Also say that six months is too few to call the rise, or South’s drop, lasting. The request rests on the mechanic who is missing, not on that one figure.

### D2. Important. The two titles in the picture are not the two titles in the text

The card teaches “Aansluitingen op tijd per maand” against “Op tijd van 82 naar 89 procent, doel 90”. The picture shows “Onderwerp: op tijd per maand” and “Boodschap: 82 naar 89, doel 90”: labels in front, and the message without its subject. The colon also breaks the chart rule (no colon in a title); the fold reads “Boodschap: 82 naar 89, doel 90: lijngrafiek”. The real titles fit on 320 px.

- **pictures**
  - Old: `L('Topic: on time per month', 'Onderwerp: op tijd per maand')`
  - New: `L('Connections on time per month', 'Aansluitingen op tijd per maand')`
- **pictures**
  - Old: `L('Message: 82 to 89, target 90', 'Boodschap: 82 naar 89, doel 90')`
  - New: `L('On time up from 82 to 89 percent, target 90', 'Op tijd van 82 naar 89 procent, doel 90')`

### D3. Important. `r3`: the key stands in the example of the same part

“Mag een monteur van Noord tot september bij Zuid werken?” is the sentence of the reveal, read a moment earlier. New case; one wrong option is a yes-or-no question that settles nothing.

**nl**, new `recall` 3 (r3):

```js
{
  q: 'Een planner van een ander team helpt tot oktober bij de onderhoudsplanning. Jij en je projectleider willen dat hij langer blijft. Welke slotzin van jullie presentatie past daarbij?',
  options: [
    '“U ziet dus hoeveel werk er bij de planning nog ligt.”',
    '“Zijn we het eens dat een extra planner nuttig is?”',
    '“Mag de planner tot eind december bij dit team blijven?”',
    '“Wilt u nadenken over de bezetting voor volgend jaar?”'
  ],
  answer: '“Mag de planner tot eind december bij dit team blijven?”',
  why: 'Hierop kan de directie ja of nee zeggen, en er staat bij tot wanneer. Ook dat een extra planner nuttig is, kan iedereen beamen, maar dan is er niets geregeld.'
}
```

**en**, new `recall` 3 (r3):

```js
{
  q: 'A planner from another team is helping with maintenance planning until October. You and your project lead want him to stay longer. Which closing line of your presentation fits that?',
  options: [
    '“So you can see how much planning work is still waiting.”',
    '“Do we agree that an extra planner is useful here?”',
    '“May the planner stay with this team until December?”',
    '“Would you think about the staffing for next year?”'
  ],
  answer: '“May the planner stay with this team until December?”',
  why: 'Senior management can say yes or no to this, and it says until when. Everyone can also agree that an extra planner is useful, but then nothing has been arranged.'
}
```

### D4. Important. `r2`, the example, `c1` and the situation are all team South

Same numbers, same answer, four times, and the key is the card’s own advice. `r2` gets a case in which the thing left out is another number and not a team. That also shows that “what would change the picture” is wider than one bad team.

**nl**, new `recall` 2 (r2):

```js
{
  q: 'Je titel luidt: “Afgehandelde aanvragen van 300 naar 340 per maand.” In dezelfde maanden liep de wachttijd op van 6 naar 9 dagen. Wat doe je met die wachttijd?',
  options: [
    'Weglaten, want de titel en de grafiek gaan over de aantallen',
    'Achterin zetten, voor het geval dat een directeur ernaar vraagt',
    'Bespreken met de teamleider, en verder buiten het verhaal houden',
    'In één zin noemen, want het verandert hoe men de groei leest'
  ],
  answer: 'In één zin noemen, want het verandert hoe men de groei leest',
  why: 'Meer afgehandeld klinkt goed, tot je hoort dat klanten langer wachten. Eén zin is genoeg. De teamleider hoort het eerst, maar daarna hoort de directie het ook.'
}
```

**en**, new `recall` 2 (r2):

```js
{
  q: 'Your title reads: “Requests handled up from 300 to 340 a month.” In the same months the waiting time went up from 6 to 9 days. What do you do with that waiting time?',
  options: [
    'Leave it out, as the title and the chart are about the numbers',
    'Put it at the back, in case one of the directors asks about it',
    'Discuss it with the team lead, and otherwise keep it out of the story',
    'Mention it in one sentence, as it changes how people read the rise'
  ],
  answer: 'Mention it in one sentence, as it changes how people read the rise',
  why: 'More requests handled sounds good, until you hear that customers wait longer. One sentence is enough. The team lead hears it first, but then senior management hears it too.'
}
```

### D5. Important. `r1`: the card gives the answer, and `charts` asks it already

“Twee losse punten laten niet zien of iets geleidelijk ging. Een lijn over de maanden wel” is the key and the `close` of this question; a line for a development is also `perf.dashboards.question` r0. The last sentence of the card, the title that the chart does not carry, is the new part and is tested nowhere.

**nl**, new `recall` 1 (r1):

```js
{
  q: 'Je titel luidt: “Storingen gehalveerd sinds januari.” Je grafiek toont 40 storingen in januari en 31 in juni, met een dalende lijn ertussen. Wat doe je?',
  options: [
    'De titel veranderen in “Storingen van 40 naar 31 per maand”',
    'De titel laten staan, want de lijn daalt en de richting klopt',
    'De as bij 25 laten beginnen, zodat de daling beter opvalt',
    'Een tweede grafiek toevoegen die de daling ook laat zien'
  ],
  answer: 'De titel veranderen in “Storingen van 40 naar 31 per maand”',
  why: 'Gehalveerd zou 20 zijn. De grafiek is goed en draagt deze titel niet, dus de titel past zich aan. De as verschuiven maakt het verschil alleen groter voor het oog.'
}
```

**en**, new `recall` 1 (r1):

```js
{
  q: 'Your title reads: “Breakdowns halved since January.” Your chart shows 40 breakdowns in January and 31 in June, with a falling line in between. What do you do?',
  options: [
    'Change the title to “Breakdowns down from 40 to 31 a month”',
    'Keep the title, as the line is falling and the direction is right',
    'Start the axis at 25, so that the drop stands out more clearly',
    'Add a second chart next to it that also shows the drop'
  ],
  answer: 'Change the title to “Breakdowns down from 40 to 31 a month”',
  why: 'Halved would be 20. The chart is sound and does not carry this title, so the title changes. Moving the axis only makes the difference larger to the eye.'
}
```

### D6. Minor. “voor” where “voordat” is meant, and a sentence that does not run

“Voor een directeur er te veel in leest” first reads as “for a director” (the Dutch trap in the writer notes, point 9). “Komt er beleid op toeval” is not Dutch.

- **nl**
  - Old: Zeg zelf wat je grafiek niet kan dragen, voor een directeur er te veel in leest.
  - New: Zeg zelf wat je grafiek niet kan dragen, voordat een directeur er te veel in leest.
- **nl**
  - Old: Zegt niemand de grens, dan komt er beleid op toeval.
  - New: Noemt niemand die grens, dan wordt er beleid gemaakt op toeval.

### D7. Minor. `r4`: “deze zes punten” are not in the question

Recall questions come back in the card decks without the chart, so the stem has to give the six months.

- **nl**
  - Old: Je lijn stijgt sinds januari, iets sneller na maart.
  - New: Je grafiek toont zes maanden. De lijn stijgt sinds januari, iets sneller na maart.
- **en**
  - Old: Your line has risen since January, a bit faster after March.
  - New: Your chart shows six months. The line has risen since January, a bit faster after March.

## Looked at and left as it is

- `readboard` c2 (danger with a green board) repeats its card on purpose: the route is one fixed text in the whole subject.
- `board` r3 is close to its card, but it is an old slot.
- `story` c0 (the other charts at the back) is close to its card; it is a conversation with the project lead and the wrong options are real.
- `alive` r3 lists signs that are also on the card. Recognising them among normal use is the skill.

## For the integrator

- **README of this topic:** update r4, r5, the hour example (call at 8:45, not 9:02) and the two part titles as approved.
- **`proposal.md`, B4:** write the part titles as they now are, “Elk rood: actie of notitie” and “Het uur-per-uurbord”.
- **Bank of `perf.dashboards`:** `b32` can move as it is. `b33` still takes several sums and has to be rewritten to reading the chart. The writer must not reuse the hours 40/38, 40/29, 30/27, the swapped notes (r4) or team South.
- **Film `pm.field.people`:** only the lesson id changes, in `film-data.lessons` and in the term reference (`#1` stays right). The text check in `films/pm.field.people/build.mjs` needs the new id, but its phrase is still in `board`, in both languages: it does **not** move to `readboard`, as the proposal expected.
- **`eng.industry40.floor`,** nl and en: point “Sturen op prestaties, Een prestatiebord dat stuurt” to the new subject when the wave ships.
- **Index:** `board` needs 7 recall questions; the alias `pm.perform.board` → `perf.dashboards.board` belongs to the same push.
- No change is needed in `perf.variation`, `perf.behaviour`, `perf.rhythm` or the other three topics of this module.

## Re-review 1

23 Dec 2026, fix commit 38848344. Scope: the fixes only.

| Lesson | Verdict |
|---|---|
| `readboard` | **Approved.** One Minor left (E1). |
| `board` | **Changes needed**: the worked example (E2, Important) and one Minor (E3). |
| `alive` | **Approved after two Minors** (E4, E5). |
| `story` | **Approved.** Nothing left. |

**Findings of the first review.** All 36 are solved in both languages and in the pictures. Checked by script: every new text is in the drafts, apart from the deviations below. The author’s checks give zero findings, key positions 4, 8, 8 and 7, no key clearly longest or shortest. Pre-question, r0 to r3, `gist`, `title`, `said`, `sayIt`, situation and term 1 of `board` are identical to the old lesson; the quotes of `b31` to `b33` are in place.

**Deviations: all right.** `board` c2 and its explanation (“de chef” / “the manager” instead of a pronoun with no one to point at). `alive` gist (“met drie vragen”). `alive` c1 option and r4 explanation (no more “the first case”, “the second”, which broke checklist rule 14). Only the c1 explanation kept a loose “ze” / “them” (E5).

**New or changed questions.** Answered without the key: the same answer every time, and no question with two defensible answers. None repeats a question in `charts`, `decisions`, `notation`, `perf.variation`, `perf.behaviour` or `eng.industry40.floor` and `.kpi`. Within the topic, `alive` r4 (the Shrink pair) and c3 are close; one is a three-way choice and one a proposal, so both can stay.

**The rule for red, near misses and figures per person:** right and the same throughout the topic.

**The worked example cannot stay as it is.** Stopped at about 8:43 with 29 whole units (43.5 minutes), started again at 9:05, 15 minutes of break: 40 minutes is 26 units, not 27. There is no half unit to carry over in the story. Smallest change: the housings arrive at 9:04. Then there are 41 minutes, 27.3 units, so 27 fits. All totals, the table rows, the alt text, the kept questions and the bank stay.

| Hour | Working minutes used | Possible | Actual |
|---|---|---|---|
| 7–8 | 60, with a jig change | 40 | 38 |
| 8–9 | about 43.5, then no housings | 29 | 29 |
| 9–10 | 56 from 9:04, minus 15 break = 41 | 27.3 | 27 |

### E1. Minor (`readboard` c0, older than the fix). Missing hyphen

- **nl**
  - Old: `“vracht laat, bijna aanrijding”`
  - New: `“vracht laat, bijna-aanrijding”`

### E2. Important (`board`, worked example). 27 units do not fit after 9:05

- **nl**
  - Old: `om 9:05 zijn de behuizingen er.`
  - New: `om 9:04 zijn de behuizingen er.`
- **nl**
  - Old: `“pas om 9:05 gestart”`
  - New: `“pas om 9:04 gestart”`
- **en**
  - Old: `at 9:05 the housings arrive.`
  - New: `at 9:04 the housings arrive.`
- **en**
  - Old: `“started at 9:05”`
  - New: `“started at 9:04”`
- **pictures**
  - Old: `L('started at 9:05', 'pas om 9:05 gestart')`
  - New: `L('started at 9:04', 'pas om 9:04 gestart')`

For the integrator: the topic README says 9:05 too.

### E3. Minor (`board` c0). “hun bord” after one team lead

- **nl**
  - Old: `Een teamleider vraagt of hun bord in ongeveer een minuut te lezen is.`
  - New: `Een teamleider vraagt of het bord van zijn team in ongeveer een minuut te lezen is.`

### E4. Minor (`alive` r4). A team cannot share out work with a board nobody fills in

- **nl**
  - Old: `Het team verdeelt er werk mee, maar sinds Ria weg is vult niemand het in`
  - New: `Het team verdeelt bij het bord nog het werk, maar sinds Ria weg is vult niemand het in`
- **nl**
  - Old: `Wordt er nog werk mee verdeeld, dan`
  - New: `Wordt er bij het bord nog werk verdeeld, dan`
- **en**
  - Old: `The team shares out work with it, but nobody has filled it in since Ria left`
  - New: `The team still shares out work at the board, but nobody has filled it in since Ria left`
- **en**
  - Old: `Where work is still shared out with it,`
  - New: `Where work is still shared out at the board,`

### E5. Minor (`alive` c1). “ze” / “them” in the explanation points at nothing

- **nl**
  - Old: `en vragen wie ze leeg liet, zoekt een schuldige.`
  - New: `en vragen wie er regels leeg liet, zoekt een schuldige.`
- **en**
  - Old: `and asking who left them empty looks for a culprit.`
  - New: `and asking who left lines empty looks for a culprit.`
