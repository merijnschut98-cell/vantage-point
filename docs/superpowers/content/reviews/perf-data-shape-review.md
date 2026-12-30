# Review: perf.data D3 `shape` (average, summary, mix, blindspot)

22 Dec 2026. Drafts at commit 3d2457e, nl and en. Read in Dutch as the junior consultant first, then against the proposal, the shared borders, the chart rules and the fifteen checklist rules.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `average` | **Changes needed** | The picture does its work at first sight. One question has two right answers, and nobody says how to read stacked dots. |
| `summary` | **Changes needed** | The right idea and a good picture. Text and picture contradict each other about "the slowest", and the effect on the percentage is not shown. |
| `mix` | **Changes needed** | The numbers are right, but the step that explains the fall is missing. The model answer and one key know more than they can know. |
| `blindspot` | **Changes needed** | Fair in tone. Part 4 needs its own picture, one example has impossible numbers, and the route for a suspicion must be safer. |

26 findings, 13 of them Important. One new picture (`perf.data.blindspot.both`) and one richer table; the rest is text. No lesson, part, id or slot count changes. Three questions move to another part (M4).

**How to read the edits.** `\n` is the line break as it stands inside the text. ⏎ is a new line in the file. "Twice" means that the text occurs as an option and as the answer or `close`; replace both. **Apply the edits per lesson, from top to bottom:** a few later edits use text that an earlier one has just changed.

**Checked by script on a copy with all edits applied:** every old text was found the expected number of times. `checkParts`, `checkLesson`, the picture and label checks, the select-all checks, the nl and en parity checks and `lintQuestion` give zero findings. Keys stand at positions 1 to 4 as 6, 5, 5 and 6. The changed and new pictures were rendered at 390 px (light, nl) and 320 px (dark en, light nl), and I looked at them at 320 px: sharp, no sideways scroll. The full `validate.js` does not read drafts.

## The seven points

1. **Picture and text.** `average`: he sees the point before he reads it. `summary`: he sees the open circles, but not what they mean (S1), and the text contradicts them (S2). `mix`: the bars show the riddle well; the title may say it. The table did not show the answer (M1). `blindspot`: the break is clear; see the ruling.
   - **The table**, now rendered: readable at 320 px, light and dark. It had only four counts and no word for what was counted. With "op tijd" in the corner and a total row it explains the fall.
   - **The fold**, now opened: all numbers match the charts and the text. It reads as one dense block, and names start with a small letter after a full stop ("(dagen). geleverd (gevuld): 8; 9"). That comes from the chart component, not from the drafts. A new line per series would help; a small task for the component, not a reason to wait.
2. **Average, median, percentile.** Average and median: one plain sentence each, good. Percentile: too hard (S3, M6). Nothing is asked as a sum, but `mix` `r2` sounds like one (M5).
3. **Numbers.** Recalculated: the three averages are 20; the medians 20, 13.5 and 20; six of eight within 16 days. Delivered: 16 orders, median 12, 14 within 20 days (87.5, rounded to 88 percent), slowest 46. Open: three past 20 days. Mix: 72 + 10 = 82 and 38 + 33 = 71; the average of 90 and 50 is 70; crew A and B together are at 83 percent. All right. **One wrong:** the example in `blindspot` (B4). New numbers of mine: 14 of 19 is 73.7, rounded to 74 percent; 15 of the 16 delivered orders are within 22 days.
4. **Can a beginner follow `mix`?** Not yet at the first reading. After M1 he can, because he sees the jobs on time add up.
5. **`blindspot`.** See the ruling.
6. **Borders.** All respected. Small numbers are one line with a link, signal and noise are not taught, no lesson chooses a chart type, and the sentence on what a number hides is a link. The link to Agile named no lesson (S6). "Eén ernstig geval zoek je altijd uit, of het cijfer nu rood is of niet" fits the rule for red.
7. **Questions.** No question depends on a picture he cannot see. Two right answers: A1, B7 (`pre`). Before its teaching: M4. Wrong thing asked: B3. Straw men: A3, S5, M7, B7. Key length: see the ruling.

## Ruling on point 5: the break and the suspicion

**The break chart is the right picture for part 3. Part 4 needs a second one (B1).** Part 3 trains him to see the moment, and on a real board he also sees one line. Part 4 gives the solution, so there he must see both lines. They stay flat, and that is the whole message.

**The suspicion is handled fairly in tone, and the person is right:** his own project lead. The order was not safe: first "ask the maker", then "if you suspect". B2 splits it. Asking why is normal and calm. As soon as he thinks of intent, he stops asking, tells only his project lead what he *saw*, and leaves the rest to him. Same words as in `red`.

## Ruling on point 7: the key is never the longest or the shortest

**Yes, it is a pattern a learner could use, and the cause is our own rule.** In both languages 22 questions have one key, 44 together. The key is never strictly the longest or the shortest. In Dutch it is second longest 13 times and ties for longest three times; in English it is second longest 15 of 22 times. Chance would be about a quarter.

In practice the clue is weak: in only 6 of the 44 is there a gap of more than 15 percent at the top or the bottom, so on a phone the options mostly look equally long. **Do not rewrite questions for this.** Change the rule and the writer's check: the key may not be *clearly* the longest or shortest (about 15 percent), and within that margin it may fall anywhere. New questions then break the pattern by themselves.

## Wording

1. **"Board" in English** means the directors and the thing on the wall, sometimes in one question. The `perf.dashboards` proposal already says "senior management". This review uses that (A4, M2, M7, B3, B9). It changes the English title of `blindspot`; the proposal and the index need the same title.
2. **Other topics:** the drafts of the performance subject use "the board" very often. I did not check which meaning each one has. A separate pass is worth it.

## `average`: Eén cijfer voor veel gevallen

### A1. Important. `r1` has two right answers

The question asks in which crew no repair took “around 20 days”. The long tail goes from 16 straight to 24, so that crew has none around 20 either. The explanation defends itself with the 24, and that is weak. The new question asks what the number means for a customer; only one answer is right, and it is closer to the job.

- **nl**
  - Old: Drie ploegen hebben elk een gemiddelde van 20 dagen. Bij welke ploeg is geen enkele reparatie rond de 20 dagen klaar?
  - New: Een ploeg doet vier reparaties in ongeveer 10 dagen en vier in ongeveer 30. Het gemiddelde is 20. Wat vertel je een klant?
- **nl, twice**
  - Old: Bij de ploeg met vier rond 10 dagen en vier rond 30
  - New: Dat het ongeveer 10 of ongeveer 30 dagen gaat duren
- **nl**
  - Old: Bij de ploeg waar de reparaties tussen 18 en 22 liggen
  - New: Dat het waarschijnlijk rond de 20 dagen klaar zal zijn
- **nl**
  - Old: Bij de ploeg met de meeste onder 16 en één van 60 dagen
  - New: Dat het hooguit een paar dagen langer duurt dan 20
- **nl**
  - Old: Bij geen van de drie, want het gemiddelde is 20
  - New: Dat de ploeg trager is geworden, van 10 naar 30
- **nl**
  - Old: Bij twee groepen ligt het gemiddelde in een gat. Bij de lange staart zit er een reparatie van 24 dagen, en dicht bijeen ligt alles rond 20.
  - New: Bij twee groepen valt het gemiddelde in het gat ertussen. Geen van deze acht reparaties duurde ongeveer 20 dagen.
- **en**
  - Old: Three crews each have an average of 20 days. In which crew was not one repair finished around 20 days?
  - New: A crew does four repairs in about 10 days and four in about 30. The average is 20. What do you tell a customer?
- **en, twice**
  - Old: The crew with four around 10 days and four around 30
  - New: That it will take about 10 days or about 30 days
- **en**
  - Old: The crew where the repairs lie between 18 and 22 days
  - New: That it will probably be finished around day 20
- **en**
  - Old: The crew with most under 16 and one of 60 days
  - New: That it will take 20 days, or a few days longer at most
- **en**
  - Old: Not in any of them, since the three averages are 20
  - New: That the crew has slowed down, from 10 to 30
- **en**
  - Old: With two groups the average falls in a gap. The long tail has a repair of 24 days, and the bunched crew lies all around 20.
  - New: With two groups the average falls in the gap between them. None of these eight repairs took about 20 days.

### A2. Important. Nobody explains how to read stacked dots

This is the first dot chart the learner meets. Dots stand on top of each other, and a beginner reads height as “more” or “longer”. One sentence is enough, and the dashed line needs a name as well.

- **nl**
  - Old: Je kunt ze als stippen op een lijn zetten, met de dagen eronder. Elke stip is één geval: één reparatie.
  - New: Je kunt ze als stippen op een lijn zetten, met de dagen eronder. Elke stip is één geval: één reparatie. Verder naar rechts is langer. Passen stippen niet naast elkaar, dan staan ze boven elkaar; de hoogte zelf betekent niets.
- **nl**
  - Old: Bij alle drie is het gemiddelde 20 dagen. Elke stip is één geval.
  - New: Bij alle drie is het gemiddelde 20 dagen: de streepjeslijn. Elke stip is één geval.
- **en**
  - Old: You can put them as dots on a line, with the days underneath. Each dot is one case: one repair.
  - New: You can put them as dots on a line, with the days underneath. Each dot is one case: one repair. More to the right is longer. Dots that do not fit side by side are stacked; the height itself means nothing.
- **en**
  - Old: All three have an average of 20 days. Each dot is one case.
  - New: All three have an average of 20 days: the dashed line. Each dot is one case.

### A3. Minor. `r2` has two throwaway options and no real wrong answer

Nobody picks “the layout looks calm” or “large figures”. And since the lesson says to look at the cases when the two numbers differ *and* when they agree, “when do you look?” has no real wrong answer. Ask about the two numbers instead, with the mistakes beginners make.

- **nl**
  - Old: Bij welke waarnemingen ga je naar de losse gevallen kijken? Kies alle juiste antwoorden uit de lijst.
  - New: Welke uitspraken over het gemiddelde en de mediaan kloppen? Kies alle juiste antwoorden.
- **nl, twice**
  - Old: Het gemiddelde is 20 en de mediaan 13,5 dagen
  - New: Liggen ze ver uit elkaar, dan zijn er vaak uitschieters
- **nl**
  - Old: Het bord is net opnieuw opgemaakt en oogt rustig
  - New: Zijn ze gelijk, dan liggen de gevallen dicht bij elkaar
- **nl, twice**
  - Old: Het gemiddelde en de mediaan zijn allebei 20 dagen
  - New: Zijn ze gelijk, dan kunnen er toch twee groepen zijn
- **nl**
  - Old: Het getal staat op het bord in grote cijfers
  - New: De mediaan is de waarde die het vaakst voorkomt
- **nl**
  - Old: , 'Het getal stuurt een afspraak met de klant'],
  - New: ],
- **nl**
  - Old: Het getal stuurt een afspraak met de klant
  - New: De mediaan ligt midden tussen de kortste en de langste
- **nl**
  - Old: Een verschil wijst op uitschieters, gelijke getallen kunnen twee groepen verbergen, en bij een klantafspraak telt elk geval. Opmaak en lettergrootte zeggen niets over de gevallen.
  - New: Uitschieters trekken het gemiddelde weg van de mediaan. Gelijke getallen bewijzen niets: vier keer 10 en vier keer 30 geeft voor allebei 20. De mediaan is de middelste op volgorde, niet de meest voorkomende en niet het midden tussen de uitersten.
- **en**
  - Old: Which observations send you to look at the single cases? Choose all the right answers from the list.
  - New: Which statements about the average and the median are true? Choose all the right answers.
- **en, twice**
  - Old: The average is 20 days and the median 13.5
  - New: If they lie far apart, there are often outliers
- **en**
  - Old: The board has just been laid out afresh and looks calm
  - New: If they are equal, the cases lie close together
- **en, twice**
  - Old: The average and the median are both 20 days
  - New: If they are equal, there can still be two groups
- **en**
  - Old: The number is shown on the board in large figures
  - New: The median is the value that occurs most often
- **en**
  - Old: , 'The number drives a promise made to a client'],
  - New: ],
- **en**
  - Old: The number drives a promise made to a client
  - New: The median lies halfway between the shortest and the longest
- **en**
  - Old: A gap points to outliers, equal numbers can hide two groups, and a promise to a client makes each case count. Layout and font size say nothing about the cases.
  - New: Outliers pull the average away from the median. Equal numbers prove nothing: four times 10 and four times 30 gives 20 for both. The median is the middle one in order, not the most common one and not halfway between the extremes.

### A4. Minor. Stiff or unclear lines

“Komt er een reus bij de laatste” cannot be pictured. “Herstellingen” is Flemish. “Met elk eigen duur” is not Dutch. The stem of `c1` is hard to follow, and “covers the story” is not English. “Board” in `c1` means the directors, while the same lesson uses it for the board on the wall (see “Wording”).

- **nl**
  - Old: Komt er een reus bij de laatste, dan verandert het midden nauwelijks.
  - New: Vervang de langste door een reus: het midden blijft gelijk, het gemiddelde schiet omhoog.
- **nl**
  - Old: Er zijn twee soorten werk met elk eigen duur
  - New: Er zijn twee soorten werk, elk met een eigen duur
- **nl**
  - Old: Een manager vraagt of jij het cijfer “gemiddeld 20 dagen” voor hem mag samenvatten voor de directie. Wat is het beste eerste antwoord?
  - New: Een manager vraagt je om “gemiddeld 20 dagen” in het verslag voor de directie te zetten. Wat is het beste eerste antwoord?
- **nl**
  - Old: De losse gevallen laten zien of het getal de lading dekt.
  - New: De losse gevallen laten zien of het getal een eerlijk beeld geeft.
- **nl**
  - Old: We zeggen klanten dat een herstel gemiddeld 20 dagen duurt.
  - New: We zeggen tegen klanten dat een reparatie gemiddeld 20 dagen duurt.
- **nl**
  - Old: Het gemiddelde kan kloppen en toch zegt het een klant weinig. Kun je de acht laatste herstellingen laten zien?
  - New: Het gemiddelde kan kloppen en een klant toch weinig zeggen. Kun je me de laatste acht reparaties laten zien?
- **en**
  - Old: If a giant takes the last place, the middle hardly changes.
  - New: Swap the tallest for a giant: the middle stays the same, the average shoots up.
- **en**
  - Old: A manager asks you to sum up “20 days on average” for him for the board. What is the best first answer?
  - New: A manager asks you to put “20 days on average” in the report for senior management. What is the best first answer?
- **en**
  - Old: The single cases show whether the number covers the story.
  - New: The single cases show whether the number gives a fair picture.
- **en**
  - Old: Can you show the last eight repairs?
  - New: Can you show me the last eight repairs?

## `summary`: Welke samenvatting past bij de vraag?

### S1. Important. The picture calls an open order a delivery time

The title says “Levertijden van 20 orders”, but four orders have not been delivered. Their circle shows how long they are open *so far*, and it still moves to the right. Nobody tells the learner, so he reads 38 as an end point.

- **nl**
  - Old: 16 geleverde orders (dichte stippen) en 4 die nog open staan (open rondjes).
  - New: 16 geleverde orders (dichte stippen) en 4 die nog openstaan (open rondjes). Een open rondje toont hoeveel dagen de order nu al openstaat; het schuift dus nog naar rechts.
- **nl**
  - Old: Stippen van levertijden: 16 geleverde en 4 nog open orders, met de mediaan op 12 en beloofd op 20 dagen. De traagste is omcirkeld.
  - New: Stippen: 16 geleverde orders en 4 die nog openstaan, met de mediaan op 12 en beloofd op 20 dagen. De traagste geleverde order, 46 dagen, is omcirkeld.
- **en**
  - Old: 16 delivered orders (filled dots) and 4 that are still open (open circles).
  - New: 16 delivered orders (filled dots) and 4 that are still open (open circles). An open circle shows how many days the order has been open so far, so it still moves to the right.
- **en**
  - Old: Dots of delivery times: 16 delivered and 4 still open orders, with the median at 12 and promised at 20 days. The slowest is ringed.
  - New: Dots: 16 delivered orders and 4 still open, with the median at 12 and promised at 20 days. The slowest delivered order, 46 days, is ringed.
- **shape.pictures.js**
  - Old: `title: L('Delivery times of 20 orders', 'Levertijden van 20 orders')`
  - New: `title: L('20 orders, delivered and still open', '20 orders, geleverd en nog open')`
- **shape.pictures.js**
  - Old: `label: L('slowest', 'traagste')`
  - New: `label: L('slowest delivered', 'traagste geleverde')`

### S2. Important. The text contradicts the picture, and the effect is never shown

The card says that whoever counts only finished orders misses “the slowest ones”. In the picture the slowest is a *delivered* order. And the point of the lesson, how much the number changes, is missing. Show it: 14 of 16 becomes 14 of 19. It is read, not worked out.

- **nl**
  - Old: Wie alleen klare orders telt, telt de langzaamste niet mee. Het beeld wordt vanzelf te mooi.
  - New: Wie alleen geleverde orders telt, mist de orders die nu al te laat zijn. Het beeld wordt vanzelf te mooi.
- **nl**
  - Old: Je zet erbij: “Daarnaast drie open orders die al over de belofte zijn.”
  - New: Tel je die drie mee, dan is het niet 14 van 16 (88 procent), maar 14 van 19 (74 procent).\n\nJe zet erbij: “Drie open orders zijn ook al te laat.”
- **en**
  - Old: Whoever counts only finished orders leaves out the slowest ones. The picture turns out too good by itself.
  - New: Whoever counts only delivered orders misses the ones that are already late. The picture turns out too good by itself.
- **en**
  - Old: You add: “Besides these, three open orders that are already past the promise.”
  - New: Count those three as well and it is not 14 of 16 (88 percent) but 14 of 19 (74 percent).\n\nYou add: “Three open orders are late already too.”

### S3. Important. The percentile sentence is too hard at first reading

“De waarde waar een vast deel van de gevallen onder of op blijft” is a definition for someone who already knows it. Start from the example. The picture agrees: 15 of the 16 delivered orders were done within 22 days. `mix` repeats the term, so it gets the same words (M6).

- **nl**
  - Old: Een percentiel is de waarde waar een vast deel van de gevallen onder of op blijft. Bij het 90e percentiel is dat negen van de tien.
  - New: Een percentiel is een grens waar een vast deel van de gevallen binnen blijft. Is het 90e percentiel 22 dagen, dan waren negen van de tien orders binnen 22 dagen klaar.
- **nl**
  - Old: De waarde waar een vast deel van de gevallen onder of op blijft.
  - New: Een grens waar een vast deel van de gevallen binnen blijft, zoals negen van de tien.
- **en**
  - Old: A percentile is the value that a set share of cases stays under or on. For the 90th percentile that is nine out of ten.
  - New: A percentile is a limit that a set share of the cases stays within. If the 90th percentile is 22 days, nine out of ten orders were done within 22 days.
- **en**
  - Old: The value that a set share of cases stays under or on.
  - New: A limit that a set share of the cases stays within, such as nine out of ten.

### S4. Minor. The scene does not give the facts of the model answer

The model talks about a promise of 20 days, open orders that are late and “14 of the 16”. The scene mentions none of them.

- **nl**
  - Old: Bij een onderdelenfabrikant zegt de verkoopmanager: “Zet de gemiddelde levertijd op het weekbord, dat is altijd netjes.”
  - New: Een onderdelenfabrikant belooft levering binnen 20 dagen. Van de 16 geleverde orders waren er 14 op tijd; drie open orders zijn al te laat. De verkoopmanager zegt: “Zet de gemiddelde levertijd op het weekbord, die is altijd netjes.”
- **nl**
  - Old: En de open orders die al te laat zijn. Gemiddelden verbergen die.
  - New: De open orders die al te laat zijn, zet ik ernaast. In het gemiddelde zie je die niet.
- **en**
  - Old: At a parts manufacturer the sales manager says: “Put the average delivery time on the weekly board, it always looks neat.”
  - New: A parts manufacturer promises delivery within 20 days. Of the 16 delivered orders 14 were on time; three open orders are already late. The sales manager says: “Put the average delivery time on the weekly board, it always looks neat.”
- **en**
  - Old: And the open orders that are already late. Averages hide those.
  - New: Next to it I would put the open orders that are already late. You do not see those in the average.

### S5. Minor. Straw options, and a client who asks about himself

In `c0` a client asks what is normal “bij ons”; it is unclear who waits. Three options are not chosen by anyone in good faith: on time without a promise, one more decimal, and keeping the percentage high.

- **nl**
  - Old: Een klant vraagt: “Wat is een normale wachttijd bij ons?” Een paar wachttijden zijn extreem lang.
  - New: Een teamleider vraagt: “Hoe lang wacht een klant hier normaal?” Een paar klanten wachtten extreem lang.
- **nl**
  - Old: “Het aandeel op tijd, ook al is er nog niets beloofd.”
  - New: “Het aandeel op tijd, want dat begrijpt iedereen.”
- **nl**
  - Old: “De langste wachttijd, zodat niemand later teleurgesteld is.”
  - New: “De traagste order, zodat niemand later teleurgesteld is.”
- **nl**
  - Old: Of het percentage met één decimaal meer is af te ronden
  - New: Of er deze maand meer orders waren dan de maand ervoor
- **nl**
  - Old: “Laten we ze weglaten en het percentage wat hoger houden.”
  - New: “Goed, dan noem ik het aantal geleverde orders, geen percentage.”
- **nl**
  - Old: Weglaten of verzonnen leverdata maken het cijfer onbetrouwbaar.
  - New: Wie ze weglaat of een leverdatum verzint, geeft een te mooi beeld.
- **en**
  - Old: A client asks: “What is a normal waiting time with us?” A few waits are extremely long.
  - New: A team leader asks: “How long does a customer normally wait here?” A few customers waited extremely long.
- **en**
  - Old: “The share on time, even though nothing was promised yet.”
  - New: “The share on time, because people grasp that at once.”
- **en**
  - Old: “The longest waiting time, so no customer is let down later.”
  - New: “The slowest order, so that no customer is let down later.”
- **en**
  - Old: Whether the percentage can be rounded to one more decimal
  - New: Whether there were more orders this month than last month
- **en**
  - Old: “Let us drop them and keep the percentage a bit higher.”
  - New: “Fine, then I will give the number delivered, not a percentage.”
- **en**
  - Old: Leaving them out or inventing delivery dates makes the number unreliable.
  - New: Leaving them out or inventing a delivery date paints too good a picture.

### S6. Minor. The link to Agile names no lesson

“Agile bij doorstroomcijfers” is not a title the learner can find. Use the title of the lesson, as the app shows it.

- **nl**
  - Old: Hoe lang open werk al openstaat, kun je ook meten. Dat staat in Agile bij doorstroomcijfers.
  - New: Hoe lang open werk al openstaat, kun je ook volgen. Dat staat in Agile, in de les “Cycle time, throughput en de wet van Little”.
- **en**
  - Old: You can also measure how long open work has been open. That is in Agile under flow metrics.
  - New: You can also track how long open work has been open. That is in Agile, in the lesson “Cycle time, throughput and Little’s law”.

## `mix`: Als het totaal iets anders zegt dan de delen

### M1. Important. The step that explains the fall is missing

The learner sees 80/20 and 40/60, and is told that large jobs “weigh more”. He never sees the jobs on time being added up, so 82 and 71 stay magic. Put the counts in the text and the table: 72 + 10 = 82 and 38 + 33 = 71, both out of 100 jobs. Then a beginner can follow it with his finger. These are shown numbers, not a sum for him.

- **nl**
  - Old: De verklaring zit in de mix: hoeveel klussen van elke soort er waren. In maand 1 waren het 80 kleine klussen en 20 grote klussen. In maand 2 waren het er 40 en 60.
  - New: De verklaring zit in de mix: hoeveel klussen er van elke soort waren. In beide maanden waren het er samen 100.\n\n• Maand 1: 80 kleine en 20 grote. Op tijd: 72 van 80 en 10 van 20. Totaal: 82 van 100.\n• Maand 2: 40 kleine en 60 grote. Op tijd: 38 van 40 en 33 van 60. Totaal: 71 van 100.
- **nl**
  - Old: Grote klussen halen veel minder vaak de tijd. Nu ze het grootste deel van het werk zijn, wegen ze zwaarder in het totaal.\n\nVraag daarom bij een daling: is het werk hetzelfde gebleven?
  - New: Er kwamen 40 grote klussen bij en er gingen 40 kleine af. Een grote klus is bijna de helft van de keren te laat, een kleine zelden. Daarom zakt het totaal, ook al gaat elke soort beter.\n\nVraag dus bij een daling: is het werk hetzelfde gebleven?
- **nl**
  - Old: Tabel met aantallen klussen per maand: kleine klussen 80 en 40, grote klussen 20 en 60.
  - New: Tabel met klussen op tijd. Klein: 72 van 80, daarna 38 van 40. Groot: 10 van 20, daarna 33 van 60. Totaal: 82, daarna 71 van 100.
- **en**
  - Old: The explanation is in the mix: how many jobs there were of each kind. In month 1 there were 80 small jobs and 20 large jobs. In month 2 there were 40 and 60.
  - New: The explanation is in the mix: how many jobs there were of each kind. Both months had 100 jobs altogether.\n\n• Month 1: 80 small and 20 large. On time: 72 of 80 and 10 of 20. Total: 82 of 100.\n• Month 2: 40 small and 60 large. On time: 38 of 40 and 33 of 60. Total: 71 of 100.
- **en**
  - Old: Large jobs make the time far less often. Now that they are most of the work, they weigh more in the total.\n\nSo ask at any drop: has the work stayed the same?
  - New: There were 40 more large jobs and 40 fewer small ones. A large job is late nearly half the time, a small one rarely. So the total falls, although each kind gets better.\n\nSo when a number drops, ask: has the work stayed the same?
- **en**
  - Old: Table of job counts per month: small jobs 80 and 40, large jobs 20 and 60.
  - New: Table of jobs on time. Small: 72 of 80, then 38 of 40. Large: 10 of 20, then 33 of 60. Total: 82, then 71 of 100.
- **shape.pictures.js**
  - Old: `title: L('On time, per kind of job', 'Op tijd, per soort klus')`
  - New: `title: L('Each kind better, total worse', 'Elke soort beter, totaal slechter')`
- **shape.pictures.js**
  - Old: `step: 25, unit: L('%') }`
  - New: `step: 25, unit: L('% on time', '% op tijd') }`
- **shape.pictures.js**
  - Old: `head: [L('job', 'klus'),`
  - New: `head: [L('on time', 'op tijd'),`
- **shape.pictures.js**
  - Old: `L('80'), L('40')]`
  - New: `L('72 of 80', '72 van 80'), L('38 of 40', '38 van 40')]`
- **shape.pictures.js**

  Old:

  ```js
  L('20'), L('60')],
  ```

  New:

  ```js
  L('10 of 20', '10 van 20'), L('33 of 60', '33 van 60')],
        [L('total', 'totaal'), L('82 of 100', '82 van 100'), L('71 of 100', '71 van 100')],
  ```

### M2. Important. The model answer uses facts the scene does not give

The scene gives 82 and 71. The model asks for the counts and then already knows 90, 95, 50, 55 and “far more large jobs”. Give the percentages in the scene, and let the learner *suspect* the shift and ask for the counts.

- **nl**
  - Old: Bij een netbeheerder zegt de regiomanager: “Op tijd ging van 82 naar 71 procent. Die ploeg heeft het laten lopen.”
  - New: Een netbeheerder kijkt naar klussen op tijd. Kleine klussen gingen van 90 naar 95 procent, grote van 50 naar 55, het totaal van 82 naar 71. De regiomanager zegt: “71 procent. Die ploeg heeft het laten lopen.”
- **nl**
  - Old: Voordat we dat zeggen: heb je de aantallen per soort klus? Kleine klussen gingen van 90 naar 95 procent en grote van 50 naar 55. Allebei beter. Er waren veel meer grote klussen. Dat trekt het totaal omlaag, niet de ploeg.
  - New: Het totaal is gezakt, dat zie ik ook. Maar klein en groot gingen allebei beter. Misschien waren er veel meer grote klussen; die zijn vaker te laat. Heb je de aantallen per soort? Dan weten we het, voordat we iets over de ploeg zeggen.
- **nl**
  - Old: Vraagt of de aantallen per soort bekend zijn
  - New: Vraagt naar de aantallen per soort klus
- **nl**
  - Old: Legt de daling uit met meer grote klussen
  - New: Noemt meer grote klussen als mogelijke verklaring
- **nl**
  - Old: Ik zet de twee soorten en de aantallen ernaast, dan kan de directie zien dat de vraag veranderde. Wie daar harder moet lopen, is dan een andere vraag.
  - New: Ik zet de twee soorten en de aantallen ernaast. Dan ziet de directie of er meer moeilijk werk was. Hoe de ploeg het doet, zie je aan de soorten, en die gingen allebei vooruit.
- **en**
  - Old: At a grid operator the regional manager says: “On time went from 82 to 71 percent. That crew has let things slide.”
  - New: A grid operator looks at jobs on time. Small jobs went from 90 to 95 percent, large from 50 to 55, the total from 82 to 71. The regional manager says: “71 percent. That crew has let things slide.”
- **en**
  - Old: Before we say that: do you have the counts per kind of job? Small jobs went from 90 to 95 percent and large from 50 to 55. Both better. There were far more large jobs. That pulls the total down, not the crew.
  - New: The total has dropped, I see that too. But small and large both got better. Maybe there were far more large jobs; those are late more often. Do you have the counts per kind? Then we know, before we say anything about the crew.
- **en**
  - Old: Explains the drop by more large jobs
  - New: Names more large jobs as a possible explanation
- **en**
  - Old: For me the total counts, the board relies on it.
  - New: For me the total counts, senior management goes by it.
- **en**
  - Old: I would put the two kinds and the counts next to it, so the board sees that demand changed. Who needs to work harder is then a separate question.
  - New: I would put the two kinds and the counts next to it. Then senior management can see whether there was more hard work. How the crew is doing shows in the kinds, and both improved.

### M3. Important. `c1`: the right answer claims more than anyone knows

The key says that the mix explains the total, but nobody has looked at the counts yet. That is exactly the jump the lesson warns about. “Dus ik lieg niet” is also an odd thing to say when nobody accused him.

- **nl**
  - Old: De teamleider zegt: “Mijn twee groepen verbeterden, dus ik lieg niet.” Het totaal zakte. Wat zeg je?
  - New: De teamleider zegt: “Mijn twee soorten klussen gaan allebei beter.” Toch zakte het totaal. Wat zeg je?
- **nl, twice**
  - Old: “Klopt, en de mix verklaart het totaal. Laat beide zien.”
  - New: “Dat kan allebei kloppen. Heb je de aantallen per soort?”
- **nl**
  - Old: “Het totaal telt, dus je groepen zijn niet beter.”
  - New: “Het totaal telt, dus het gaat gewoon slechter.”
- **nl**
  - Old: “Laat het totaal maar weg, dan hoef je er niets over uit te leggen.”
  - New: “Dan laten we het totaal weg, want dat geeft een verkeerd beeld.”
- **nl**
  - Old: Beide kloppen. Alleen de delen of alleen het totaal tonen laat de lezer met een half verhaal zitten.
  - New: Allebei kan waar zijn, als er meer moeilijk werk bij kwam. De aantallen per soort laten zien of dat zo is. Het totaal weglaten verbergt de vraag.
- **en**
  - Old: The team leader says: “My two groups got better, so I am not lying.” The total fell. What do you say?
  - New: The team leader says: “My two kinds of jobs are both doing better.” Yet the total fell. What do you say?
- **en, twice**
  - Old: “True, and the mix explains the total. Show both.”
  - New: “Both can be true. Do you have the counts per kind?”
- **en**
  - Old: “The total counts, your groups are no better.”
  - New: “The total counts, so things got worse.”
- **en**
  - Old: “Drop the total, then you have nothing to explain.”
  - New: “Then we leave out the total, because it gives a false picture.”
- **en**
  - Old: Both are true. Showing only the parts or only the total leaves the reader with half a story.
  - New: Both can be true if more of the work was hard. The counts per kind show whether that is so. Leaving out the total hides the question.

### M4. Important. `c0` is asked two parts before it is taught

`c0` asks how to show total, groups and counts. That is part 4, `show`; the question stands in part 2. Swap it with `c1`, which is about the mix. `r3` moves to the part on percentiles.

- **nl and en, part `mix`:** `ask: ['r1', 'c0']` becomes `ask: ['r1', 'c1']`
- **nl and en, part `average`:** `ask: ['r2', 'c1']` becomes `ask: ['r2', 'r3']`
- **nl and en, part `show`:** `ask: ['r3', 'r4']` becomes `ask: ['r4', 'c0']`

### M5. Minor. `r2` sounds like a sum, `r3` does not test the point

“Wat is het totaal?” makes a beginner reach for a calculator. Ask where the total lies. In `r3` nobody averages “the number of open jobs”; ask how to get one percentile for both crews. The new wrong option with weighting is the mistake people really make.

- **nl**
  - Old: Wat is het totaal?
  - New: Waar ligt het totaal?
- **nl**
  - Old: Dat valt niet te bepalen zonder de losse klussen te lezen
  - New: Dat valt zonder de lijst met klussen niet te zeggen
- **nl**
  - Old: Het is 70 procent, het midden van de twee percentages
  - New: Op 70 procent, midden tussen de twee percentages
- **nl**
  - Old: Dicht bij ploeg B, omdat de kleinste groep het zwaarst weegt
  - New: Dichter bij 50, want moeilijk werk trekt het totaal omlaag
- **nl, twice**
  - Old: Dat reken je uit de aantallen; het ligt dicht bij ploeg A
  - New: Dichter bij 90, want ploeg A deed de meeste klussen
- **nl**
  - Old: Een directie wil één overzicht met de doorlooptijd van twee ploegen samen. Welk getal mag je niet zomaar middelen?
  - New: Twee ploegen hebben elk een 90e percentiel van hun doorlooptijd. Hoe krijg je er één voor beide ploegen samen?
- **nl**
  - Old: Het aantal dagen dat elke ploeg deze maand werkte
  - New: Je neemt het gemiddelde van de twee percentielen
- **nl**
  - Old: Het aantal klussen dat elke ploeg deze maand afrondde
  - New: Je telt de ploeg met de meeste klussen zwaarder mee
- **nl, twice**
  - Old: Het 90e percentiel van elk van de twee ploegen apart
  - New: Je rekent opnieuw met de losse klussen van beide
- **nl**
  - Old: Het aantal klussen dat elke ploeg nog open heeft staan
  - New: Je neemt het hoogste percentiel, dat is het veiligst
- **nl**
  - Old: Percentielen hangen af van alle gevallen samen. Aantallen kun je wel optellen.
  - New: Een percentiel hangt af van de volgorde van alle klussen samen. Die volgorde zit niet in twee losse getallen, ook niet als je ze weegt.
- **en**
  - Old: What is the total?
  - New: Where does the total lie?
- **en**
  - Old: It cannot be told without reading the single jobs
  - New: That cannot be said without the list of jobs
- **en**
  - Old: It is 70 percent, halfway between the two percentages
  - New: At 70 percent, halfway between the two percentages
- **en**
  - Old: Close to crew B, since the smallest group weighs most
  - New: Closer to 50, since hard work pulls the total down
- **en, twice**
  - Old: Work it out from the counts; it lies close to crew A
  - New: Closer to 90, since crew A did most of the jobs
- **en**
  - Old: A board wants one overview of the lead time of two crews together. Which number may you not simply average?
  - New: Two crews each have a 90th percentile of their lead time. How do you get a single one for both crews together?
- **en**
  - Old: The number of days each crew worked this month
  - New: You take the average of the two percentiles
- **en**
  - Old: The number of jobs each crew finished this month
  - New: You give the crew with the most jobs more weight
- **en, twice**
  - Old: The 90th percentile of each of the two crews
  - New: You work it out again on the jobs of both crews
- **en**
  - Old: The number of jobs each crew still has open
  - New: You take the higher percentile, to be on the safe side
- **en**
  - Old: Percentiles depend on all the cases together. Counts you can add up.
  - New: A percentile depends on the order of all the jobs together. That order is not in two separate numbers, not even if you weigh them.

### M6. Minor. Lines a beginner stumbles over

“Minder winst” means less profit. “Fewer wins” is not true: more matches can bring more wins, but a smaller share. “Hun langste tien procent reistijd” is garbled. The percentile gets the words of S3. The worked case concludes before anyone has looked at the counts.

- **nl**
  - Old: Alle wedstrijden bij elkaar: minder winst.
  - New: Van alle wedstrijden samen wint de club nu een kleiner deel.
- **nl**
  - Old: Een percentiel is de waarde waar een vast deel van de gevallen onder of op blijft. Reken het opnieuw uit op alle losse gevallen.
  - New: Een percentiel is een grens waar een vast deel van de gevallen binnen blijft. Laat het opnieuw uitrekenen op alle losse gevallen.
- **nl**
  - Old: De waarde waar een vast deel van de gevallen onder of op blijft.
  - New: Een grens waar een vast deel van de gevallen binnen blijft, zoals negen van de tien.
- **nl**
  - Old: Vraag twee scholen naar hun langste tien procent reistijd. Die twee getallen middelen zegt niets over alle leerlingen samen. Je hebt alle reistijden nodig.
  - New: Vraag twee scholen binnen hoeveel minuten negen van de tien leerlingen er zijn. Het gemiddelde van die twee getallen klopt niet voor alle leerlingen samen. Daarvoor heb je alle reistijden nodig.
- **nl**
  - Old: meldingen op tijd opgelost ging van 85 naar 78 procent.
  - New: het aandeel meldingen dat op tijd is opgelost, ging van 85 naar 78 procent.
- **nl**
  - Old: Vertel: beide soorten gingen beter, de verdeling verschoof. Laat het aantal per soort zien.
  - New: Klopt dat, vertel dan: beide soorten gingen beter, maar er was meer moeilijk werk. Laat het aantal per soort zien.
- **en**
  - Old: All matches together: fewer wins.
  - New: Of all matches together, the club now wins a smaller share.
- **en**
  - Old: A percentile is the value that a set share of cases stays under or on. Work it out again on all the single cases.
  - New: A percentile is a limit that a set share of the cases stays within. Have it worked out again on all the single cases.
- **en**
  - Old: The value that a set share of cases stays under or on.
  - New: A limit that a set share of the cases stays within, such as nine out of ten.
- **en**
  - Old: Ask two schools for their longest ten percent travel time. Averaging those two numbers says nothing about all pupils together. You need every travel time.
  - New: Ask two schools within how many minutes nine out of ten pupils get there. The average of those two numbers is not right for all pupils together. For that you need every travel time.
- **en**
  - Old: tickets solved on time went from 85 to 78 percent.
  - New: the share of tickets solved on time went from 85 to 78 percent.
- **en**
  - Old: Say: both kinds got better, the split shifted. Show the count for each kind.
  - New: If that is right, say: both kinds got better, but there was more hard work. Show the count for each kind.

### M7. Minor. Straw option in `r1`; “board” for the directors

Asking for the name of the crew leader is a straw man. The explanation also skips why the names of the kinds matter.

- **nl**
  - Old: De naam van de ploegleider van de zwakste periode
  - New: Het totaalpercentage van dezelfde maand vorig jaar
- **nl**
  - Old: Zo zie je of de delen beter of slechter gingen en of de mix verschoof. Een naam of een nieuw doel verklaart de daling niet.
  - New: Zo zie je of de delen beter of slechter gingen, of de mix verschoof en of je dezelfde soorten vergelijkt. Nog een totaal of een nieuw doel verklaart de daling niet.
- **en**
  - Old: The name of the crew leader of the weakest period
  - New: The total percentage for the same month last year
- **en**
  - Old: That shows whether the parts got better or worse and whether the mix shifted. A name or a new target does not explain the drop.
  - New: That shows whether the parts got better or worse, whether the mix shifted and whether you compare the same kinds. Another total or a new target does not explain the drop.
- **en**
  - Old: The total is what the board asks for,
  - New: The total is what senior management asks for,
- **en**
  - Old: The board wants one on-time number,
  - New: Senior management wants one on-time number,
- **en, twice**
  - Old: The total by itself, since that is what the board asks
  - New: The total by itself, since that is what they ask for

## `blindspot`: Wat de directie niet ziet

### B1. Important. Part 4 needs its own picture

The break chart is right for part 3: the learner finds the moment. Part 4 says “show both”, but he never sees both. Without that he cannot see the point: nothing changed in the work. Add one line chart with two lines over the whole year. The average stays around 14, the median around 9.

- **nl**
  - Old: Laat een tijd lang beide samenvattingen zien, van dezelfde gevallen: het gemiddelde en de mediaan per maand. Zet bij de breuk wanneer en waarom er gewisseld is.
  - New: Laat een tijd lang beide samenvattingen zien, van dezelfde gevallen. In het plaatje is het hele jaar op twee manieren uitgerekend: het gemiddelde blijft rond 14 dagen, de mediaan rond 9. De sprong is weg. Het werk werd in juli dus niet sneller.\n\nZet erbij wanneer en waarom er is gewisseld.
- **nl**
  - Old: ask: ['r3', 'r4', 'c1'],
  - New: pictures: [ ⏎ { ⏎ id: 'perf.data.blindspot.both', ⏎ alt: 'Twee lijnen over twaalf maanden: het gemiddelde blijft rond 14 dagen, de mediaan rond 9. Geen van beide springt in juli.', ⏎ }, ⏎ ], ⏎ ask: ['r3', 'r4', 'c1'],
- **en**
  - Old: Show both summaries for a while, on the same cases: the average and the median per month. At the break, note when and why it was switched.
  - New: Show both summaries for a while, on the same cases. In the picture the whole year is worked out in two ways: the average stays around 14 days, the median around 9. The jump is gone. So the work did not get faster in July.\n\nNote when and why it was switched.
- **en**
  - Old: ask: ['r3', 'r4', 'c1'],
  - New: pictures: [ ⏎ { ⏎ id: 'perf.data.blindspot.both', ⏎ alt: 'Two lines over twelve months: the average stays around 14 days, the median around 9. Neither jumps in July.', ⏎ }, ⏎ ], ⏎ ask: ['r3', 'r4', 'c1'],
- **shape.pictures.js**

  Old:

  ```js
  label: L('from here: median, not average', 'vanaf hier: mediaan, geen gemiddelde') }],
    },
  ```

  New:

  ```js
  label: L('from here: median, not average', 'vanaf hier: mediaan, geen gemiddelde') }],
    },
    'perf.data.blindspot.both': {
      kind: 'chart', type: 'line', title: L('Same year, two calculations', 'Zelfde jaar, twee rekenwijzen'),
      x: { labels: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'].map((m, i) => L(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i], m)) },
      axis: { min: 0, max: 20, step: 5, unit: L('days', 'dagen') },
      series: [
        { look: 'solid', label: L('average', 'gemiddelde'), values: [14, 15, 14, 13, 14, 14, 14, 15, 14, 14, 15, 14] },
        { look: 'outline', label: L('median', 'mediaan'), values: [9, 10, 9, 9, 10, 9, 9, 10, 9, 9, 10, 9] },
      ],
    },
  ```

### B2. Important. A suspicion of intent: the route is right, the order is not safe

The lesson says “ask the maker” and, in the next sentence, “if you suspect intent, go to your project lead”. A learner who suspects something may confront the maker first. In `red` and `redesign` we fixed the wording: tell only your own project lead what you saw, do not dig, do not confront. Split the two cases and use the same words. The tone is fair: a switch can have a good reason.

- **nl**
  - Old: Vraag het de maker rechtstreeks en rustig. Vermoed je dat het bewust mooier is gemaakt, ga dan naar je eigen projectleider. Hoe je iemands cijfer tegenspreekt, staat in de module Spreiding en besluiten.
  - New: Vraag de maker rustig waarom er is gewisseld. Er kan een goede reden zijn. Hoe je iemands cijfer tegenspreekt, staat in de module Spreiding en besluiten.\n\nDenk je dat het cijfer met opzet mooier is gemaakt? Vertel dan alleen je eigen projectleider wat je zag. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan.
- **en**
  - Old: Ask the maker directly and calmly. If you suspect it was made to look better on purpose, go to your own project lead. How to contradict someone’s number is in the module Variation and decisions.
  - New: Calmly ask the maker why it was switched. There can be a good reason. How to contradict someone’s number is in the module Variation and decisions.\n\nDo you think it was made to look better on purpose? Then tell only your own project lead what you saw. He follows the client’s rules. Do not dig and do not confront anyone.

### B3. Important. `r2`: the right answer asks the wrong thing

“Welke orders veranderden?” No order changed; the calculation did. The useful question is what the old summary gives for July. That also leads into part 4.

- **nl**
  - Old: In juli gaat het bord van gemiddelde naar mediaan en de doorlooptijd zakt van 14 naar 9 dagen.
  - New: In juli gaat het bord van gemiddelde naar mediaan. Het getal zakt van 14 naar 9 dagen.
- **nl, twice**
  - Old: “De daling kan door de rekenwijze komen; welke orders veranderden?”
  - New: “Dat kan door de rekenwijze komen. Wat was het gemiddelde in juli?”
- **en**
  - Old: In July the board goes from average to median and lead time drops from 14 to 9 days.
  - New: In July the wall board goes from average to median. The number drops from 14 to 9 days.
- **en, twice**
  - Old: “The drop may come from the calculation; which orders changed?”
  - New: “That may come from the calculation. What was the average in July?”
- **en**
  - Old: “This is plain cheating, so I will report it to the entire board.”
  - New: “This is plain cheating, so I will report it to senior management.”

### B4. Important. The worked numbers of the example cannot be right

“97 percent on time, on average 1 day late”, while one customer was 23 days late. If each late order is at least one day late, the average of the late ones is above 1. And a reader cannot tell what the 1 day is about. Drop it: 97 percent alone makes the point.

- **nl**
  - Old: “97 procent van de orders op tijd, gemiddeld 1 dag te laat.” Deze maand stond een klant voor een medisch apparaat 23 dagen te wachten op een onderdeel.
  - New: “97 procent van de orders op tijd.” Deze maand kreeg een maker van medische apparaten een onderdeel 23 dagen te laat.
- **nl**
  - Old: Voor het medisch apparaat ook: wie heeft met de klant gesproken.
  - New: Bij deze klant ook: wie heeft met hem gesproken?
- **en**
  - Old: “97 percent of orders on time, on average 1 day late.” This month a customer for a medical device waited 23 days for a part.
  - New: “97 percent of orders on time.” This month a maker of medical devices got a part 23 days late.
- **en**
  - Old: For the medical device also: who has spoken to the customer.
  - New: For this customer also: who has spoken to them?

### B5. Minor. The break is described clumsily

“Op de grafiek staat de tekst: vanaf hier: …” reads badly, and the text stands *under* the chart. The line does not “zakt”: it breaks and starts again lower. “Er uitziet” is one word here. “The board” in part 3 is a wall board.

- **nl**
  - Old: Kijk hoe de doorlooptijd per maand er uitziet. Tot en met juni is het het gemiddelde, vanaf juli de mediaan. Op de grafiek staat de tekst: vanaf hier: mediaan, geen gemiddelde.
  - New: Kijk naar de doorlooptijd per maand. Tot en met juni staat er het gemiddelde, vanaf juli de mediaan. Bij de streepjeslijn hoort de tekst “vanaf hier: mediaan, geen gemiddelde”. Op een echt bord kan zo’n tekst ontbreken.
- **nl**
  - Old: Van juni op juli zakt de lijn van 14 naar 9 dagen. De definitie is dezelfde, maar vanaf juli wordt anders gerekend.
  - New: Van juni op juli springt het getal van 14 naar 9 dagen. De doorlooptijd wordt nog hetzelfde gemeten, maar vanaf juli anders samengevat.
- **nl**
  - Old: Lijn van de doorlooptijd per maand, met een breuk na juni: vanaf hier mediaan, geen gemiddelde. De lijn zakt van 14 naar 9 dagen.
  - New: Lijn van de doorlooptijd per maand, met een breuk na juni: vanaf hier mediaan, geen gemiddelde. Voor de breuk rond 14 dagen, erna rond 9.
- **en**
  - Old: Look at the lead time per month. Up to June it is the average, from July the median. On the chart it says: from here: median, not average.
  - New: Look at the lead time per month. Up to June it shows the average, from July the median. The dashed line has the text “from here: median, not average”. On a real board such a text may be missing.
- **en**
  - Old: From June to July the line drops from 14 to 9 days. The definition is the same, but from July it is worked out differently.
  - New: From June to July the number jumps from 14 to 9 days. Lead time is still measured the same way, but from July it is summed up differently.
- **en**
  - Old: with a break after June: from here median, not average. The line drops from 14 to 9 days.
  - New: with a break after June: from here median, not average. Around 14 days before the break, around 9 after it.

### B6. Minor. The comparison with an old meter is a riddle

Nobody has seen a meter with two units for a while. Prices in guilders and euros say the same, and better: the bread did not get cheaper.

- **nl**
  - Old: Bij een nieuwe eenheid op een oude meter staan vaak een tijd lang beide getallen. Zo went iedereen en kan niemand denken dat er iets is weggemoffeld.
  - New: Denk aan de overstap van de gulden naar de euro. Een tijd lang stonden beide prijzen op het kaartje. Zo zag je dat het brood niet ineens goedkoper was.
- **en**
  - Old: When a unit changes on an old meter, both figures often show for a while. Everyone gets used to it and nobody can think something was hidden.
  - New: Think of the Dutch switch from guilders to euros. For a while the price tag showed both prices. So you could see that bread had not suddenly become cheaper.

### B7. Minor. `pre` and `r3`: options that do not work

In `pre` the colour is a straw man, and the number of fitters is also something the directors miss, so the question has two right answers. In `r3` four of the five are right, so ticking everything nearly works.

- **nl**
  - Old: Een storing wordt gemiddeld binnen twee uur hersteld. Wat mist de directie aan dit ene getal?
  - New: Storingen worden gemiddeld binnen twee uur hersteld. Kan er toch een klant een hele dag zonder stroom hebben gezeten?
- **nl**
  - Old: Hoeveel monteurs die maand in de ploeg hebben gewerkt
  - New: Nee, dan zou het gemiddelde ver boven twee uur liggen
- **nl**
  - Old: Hoe de twee uur zijn opgebouwd uit de losse minuten per storing
  - New: Ja, maar dan is het gemiddelde ergens verkeerd uitgerekend
- **nl**
  - Old: Of het getal dit jaar met een andere kleur is getoond
  - New: Nee, want zo’n storing telt als een apart soort
- **nl, twice**
  - Old: Of een klant ooit veel langer zonder stroom heeft gezeten
  - New: Ja, één lange storing valt weg tussen veel korte
- **nl**
  - Old: Je wilt na een wissel van samenvatting een eerlijk bord. Wat zet je erop? Kies alle juiste antwoorden.
  - New: Na een wissel van samenvatting wil je een eerlijk bord. Wat hoort erop? Kies alle juiste antwoorden.
- **nl**
  - Old: 'De reden van de wissel en wie erover besloot', ⏎ 'De ergste gevallen van de periode, met actie', ⏎ ], ⏎ answers
  - New: 'De reden van de wissel en wie erover besloot', ⏎ 'Een lijn die pas begint in de maand van de wissel', ⏎ ], ⏎ answers
- **nl**
  - Old: 'De reden van de wissel en wie erover besloot', ⏎ 'De ergste gevallen van de periode, met actie', ⏎ ], ⏎ why
  - New: 'De reden van de wissel en wie erover besloot', ⏎ ], ⏎ why
- **nl**
  - Old: Beide samenvattingen, de breuk, de reden en de ergste gevallen maken het beeld eerlijk. De mediaan als enige verbergt de sprong.
  - New: Beide samenvattingen, de markering en de reden laten zien waar de sprong vandaan komt. Zonder de oude maanden, of met één samenvatting, ziet niemand dat.
- **en**
  - Old: A fault is restored within two hours on average. What does the board miss in this one number?
  - New: Faults are restored within two hours on average. Can a customer still have been without power for a whole day?
- **en**
  - Old: How many fitters worked in the crew during that month
  - New: No, the average would then be far above two hours
- **en**
  - Old: How the two hours are built up from minutes per fault
  - New: Yes, but then the average was worked out wrong somewhere
- **en**
  - Old: Whether the number was shown in another colour this year
  - New: No, since a fault like that is counted as another kind
- **en, twice**
  - Old: Whether a customer ever went far longer without power
  - New: Yes, one long fault disappears among many short ones
- **en**
  - Old: You want an honest board after a change of summary. What do you put on it? Choose all the right answers.
  - New: After a change of summary you want an honest wall board. What belongs on it? Choose all the right answers.
- **en**
  - Old: 'The reason for the switch and who decided it', ⏎ 'The worst cases of the period, with the action', ⏎ ], ⏎ answers
  - New: 'The reason for the switch and who decided it', ⏎ 'A line that starts in the month of the switch', ⏎ ], ⏎ answers
- **en**
  - Old: 'The reason for the switch and who decided it', ⏎ 'The worst cases of the period, with the action', ⏎ ], ⏎ why
  - New: 'The reason for the switch and who decided it', ⏎ ], ⏎ why
- **en**
  - Old: Both summaries, the break, the reason and the worst cases make the picture honest. The median by itself hides the jump.
  - New: Both summaries, the mark and the reason show where the jump comes from. Without the old months, or with one summary, nobody can see that.

### B8. Minor. The scene does not mention the jump in July

The model answer talks about “the jump in July”; the scene only says that the median is on the board.

- **nl**
  - Old: Bij een onderdelenfabrikant zegt de directeur:
  - New: Bij een onderdelenfabrikant zakte de doorlooptijd op het bord in juli van 14 naar 9 dagen. De directeur zegt:
- **en**
  - Old: At a parts manufacturer the director says: “Since July the board shows the median.
  - New: At a parts manufacturer the lead time on the wall board dropped in July from 14 to 9 days. The director says: “Since July we show the median.

### B9. Minor. English: “board” means two things in one lesson

Here “the board” is the directors in the title and the display in the next question. The approved proposal for `perf.dashboards` says “senior management” for the directors. Use that, and keep “board” for the thing on the wall. Dutch needs no change.

- **en**
  - Old: What the board does not see
  - New: What senior management does not see
- **en**
  - Old: The board decides on money and attention. If it does not see the worst, it can do nothing about it.
  - New: Senior management decides on money and attention. If they do not see the worst, they can do nothing about it.
- **en**
  - Old: Because the board wants percentages rather than days
  - New: Because management wants percentages rather than days
- **en**
  - Old: Nobody; you leave the board as it is
  - New: Nobody; you leave the wall board as it is
- **en**
  - Old: The board, at the very next meeting, with the numbers at hand
  - New: Senior management, at the very next meeting they have
- **en**
  - Old: You prepare a report for the board.
  - New: You prepare a report for senior management.
- **en**
  - Old: The board has no time for two numbers.
  - New: Senior management has no time for two numbers.
- **en**
  - Old: But without a word of explanation the board will think we got faster.
  - New: But without a word of explanation they will think we got faster.
- nl: no change.

## For later topics with charts

1. **Look at the picture first, without the text.** If the learner does not see the point, change the title or the data before the text. In a lesson the title may state the point ("Elke soort beter, totaal slechter"). A picture that plays a client's own board keeps the neutral title of that board. In a test question the title is neutral.
2. **Say once per chart type how to read it.** Dots: right is longer, stacked dots only mean that they do not fit side by side. Name the dashed line, the ring and the open circle in the text, with the words of the legend.
3. **An open case has no end yet.** Say "so far", and do not call it a delivery time or lead time.
4. **Text, legend, alt text and fold use the same words and numbers.** Open the fold and read it aloud. No colon in a title, because the fold puts one after it. Series names start with a small letter there; that is the component, not the draft.
5. **Show the numbers that explain the point.** If a total moves, show the counts and the total in one table ("72 van 80", total "82 van 100"). The learner reads them; he never has to work them out.
6. **One picture per step.** A chart that shows a problem does not also show the solution. If the text says "put both next to each other", the learner must see both. At most two pictures per lesson.
7. **Recalculate every number, also in examples without a chart.** Check that averages, shares and worst cases can exist together.
8. **A question may use a chart only if the learner can see it at that moment.** Until charts work inside questions, the stem gives the numbers itself.
9. **The scene gives every number the model answer uses,** and nobody claims a cause before the counts are seen.
10. **Key length:** not *clearly* the longest or the shortest (about 15 percent). Within that margin let it fall anywhere, also longest or shortest.
11. **English:** "senior management" for the directors, "board" or "wall board" for the thing on the wall.
12. **Percentile, in the same words everywhere:** "een grens waar een vast deel van de gevallen binnen blijft", with a number of days as the example.

## Re-review 1

22 Dec 2026. Diff `3d2457e..77db84a`. Scope: the fixes and what they may have broken.

| Lesson | Verdict |
|---|---|
| `average` | **Approve** (one Minor, RR1) |
| `summary` | **Approve** (one Minor, RR2) |
| `mix` | **Approve** |
| `blindspot` | **Approve** (two Minor, RR3 and RR4) |

**All 26 findings are applied as written.** I compared his files with my own patched copy. The only differences in the lessons are his additions in `summary` and a comment line. The checks (parts, lesson, links, pictures, select-all, parity, `lintQuestion`) give zero findings on his version, and also with the four edits below. The four Minor edits can go in without another review.

### What I looked at

1. **`summary`, his additions.** Good. Each one stands right after the thing it names, and the words match the legend: solid line at 20, dashed line at 12, ring at 46. The card is full but still reads in one go, because the second paragraph holds the counts. The English reads naturally too.
2. **`blindspot.both`.** Shows its point at first sight: two flat lines and no jump in July. The numbers fit. January to June of the average and July to December of the median are the same values as in the break chart. "Rond 14" and "rond 9" match the text, the scene and `r2`; its question ("Wat was het gemiddelde in juli?") now has its answer in the picture: 14.
3. **`mix`.** A beginner can follow it in one reading. The jobs on time stand per month, add up to 82 and 71 out of 100, and the table repeats them in the same order. The next card says why. The scene gives every number of the model answer; "vaker te laat" follows from 55 against 95 percent, and the shift is a guess until the counts are there.
4. **Explanations next to changed options.** Right in both languages, except the gaps in RR1, RR3 and RR4.

One line outside the lessons: `shape.README.md` still calls the `mix` table "job counts"; it now shows jobs on time.

### Open

#### RR1. Minor. `average`. `r1`: the explanation skips “the crew has slowed down”

The new wrong option about 10 and then 30 days gets no answer. One sentence closes it.

- **nl**
  - Old: Geen van deze acht reparaties duurde ongeveer 20 dagen.
  - New: Geen van deze acht reparaties duurde ongeveer 20 dagen. In welke volgorde ze kwamen, weet je niet.
- **en**
  - Old: None of these eight repairs took about 20 days.
  - New: None of these eight repairs took about 20 days. You do not know in which order they came.

#### RR2. Minor. `summary`. Two spellings of one word

The first card says “open staat”, the next one “openstaat”. One word is right here. English is fine.

- **nl**
  - Old: Een order die al 38 dagen open staat, is te laat
  - New: Een order die al 38 dagen openstaat, is te laat

#### RR3. Minor. `blindspot`. `pre`: the explanation does not answer the new option

The new wrong option says that the average must have been worked out wrong. “Kan er goed uitzien” leaves that open; the point is that the average is right.

- **nl**
  - Old: Een gemiddelde kan er goed uitzien terwijl één klant een heel slechte dag had.
  - New: Een gemiddelde kan kloppen terwijl één klant een heel slechte dag had.
- **en**
  - Old: An average can look fine while one customer had a very bad day.
  - New: An average can be right while one customer had a very bad day.

#### RR4. Minor. `blindspot`. `r4` is looser than the new card

This follows from my own B2. The card now says: tell *only* your project lead. The question still says “first” and “before you claim anything”, as if he may take it further himself afterwards.

- **nl**
  - Old: Met wie overleg je eerst?
  - New: Met wie bespreek je dat?
- **nl, twice**
  - Old: Met je eigen projectleider, voordat je iets beweert
  - New: Met je eigen projectleider, en daar laat je het bij
- **nl**
  - Old: Een vermoeden van opzet bespreek je eerst met je projectleider. Rondvertellen
  - New: Een vermoeden van opzet bespreek je alleen met je projectleider. Hij volgt de regels van de klant. Rondvertellen
- **en**
  - Old: Whom do you talk to first?
  - New: Whom do you tell?
- **en, twice**
  - Old: Your own project lead, before you claim anything
  - New: Your own project lead, and you leave it at that
- **en**
  - Old: A suspicion of intent goes to your project lead first. Telling others
  - New: A suspicion of intent goes only to your project lead. He follows the client’s rules. Telling others

