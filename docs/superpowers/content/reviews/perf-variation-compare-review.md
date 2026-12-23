# Review: perf.variation V2 `compare` (fair, regress, smallcounts, boardcompare)

22 Dec 2026. Drafts as merged on `claude/improvisation-practice-game-voon91`, nl and en. All seven charts were looked at first without the text, then read against the proposal, the chart rules, the checklist and the draft of `signal`.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `fair` | **Changes needed** | Sound data and a good order. The card does not say what “equally good” means, and two answers repeat the card. |
| `regress` | **Changes needed** | The explanation is right. The second chart shows a signal instead of chance, hides the recovery it is about, and gives the answer away. |
| `smallcounts` | **Changes needed** | Part `funnel` does not work without a picture. A small table solves it now. One example sends him to a chart that would not help. |
| `boardcompare` | **Changes needed** | The strongest idea of the four. One factual error (season), one reason upside down, one case used six times. |

20 findings, 12 of them Important. One new picture (a table, a kind the app already draws). No lesson, part, id or slot count changes.

**How to read the edits.** `\n` is the line break as it stands inside the text. “Twice” means that the text occurs as an option and as the answer or `close`; replace both. Apply them per lesson, from top to bottom. The README needs the new series and numbers as well (F1, R1, R3, R4, S1).

**Checked by script on a copy with all edits applied:** every old text was found the expected number of times. `checkParts`, `checkLesson`, the picture and label checks, the nl and en parity checks and `lintQuestion` give zero findings. Keys stand at positions 1 to 4 as 5, 4, 6 and 6, and no key is clearly the longest or the shortest. All charts and the new table were rendered at 320 and 390 px; I looked at the changed ones at 320 px, and at some in dark: no sideways scroll. The full `validate.js` does not read drafts.

## The seven points

1. **Statistics.**
   - *Someone is always last:* the data are fair. The values of `fair.six` fit six teams with 50 orders and the same chance, and in `regress.three` every week adds up to 510. One leak: team C is above the average three times (R4).
   - *Regression to the mean:* explained correctly, and `r1` rejects “uitbranders werken niet, dat is bewezen”. The card itself did not say so (R1), nor when waiting is wrong (R2).
   - *`fair.two`:* really no difference. Both averages are exactly 85.0; A is above in 5 weeks, B in 6, and week 12 is level.
2. **`smallcounts` without the funnel chart:** see the ruling and S1.
3. **`smallcounts.sites`, 0 to 100:** that is the point, not a loss. The four large sites *should* look nearly equal; their differences (82 to 88 on 150 to 300 orders) fit chance too. A cut axis would turn that into a ranking again. The values stand beside the bars. Let the text say it (S4).
4. **`regress`, part `blame`:** yes, the chart spoils the prediction. Each teach block is its own card and the picture follows the last one, so ask on the first card and show on the second (R1).
5. **`boardcompare`, part `polite`:** the order is right and the other person keeps his dignity. The sentences were stiff, the tap questions had straw options, and the case “I hear it only in the meeting” was missing (B3, B4, B6).
6. **Overlap.** Respected: `perf.data.mix` and `perf.kpis.change` get one line and a link, and all link titles match their lessons in both languages. The rule for red is not explained again. Where the drafts touch it (a site outside its limits, a very bad week) the words were different; R2 and S1 now use those of `signals`: “eerst de telling controleren, dan de oorzaak in het werk zoeken”.
7. **Number of parts.** Three for `fair` is right. Part `weeks` is the fullest (chart and worked example), but the example uses the questions of part `same`, so it belongs after it. A fourth part would only repeat.

**Numbers.** Everything in the README was recalculated and is right, including the year to date (92, 90, 89). What is wrong is not a sum but what the numbers mean: R1, R3, S3.

**Sources.** I opened the two that carry most weight.
- *Tversky and Kahneman (1974)*, read in a scan of the article: “In a discussion of flight training, experienced instructors noted…”, and “This conclusion is unwarranted because of the presence of regression toward the mean.” The claim holds. The README does not list this source; add it.
- *Wainer (2007)*, read in the PDF of the University of Washington: the counties with the lowest and with the highest kidney cancer rates are both “very rural”; and in one school data set the average rises with school size. Both claims hold.
- *Not opened:* Barnett (2005) and Spiegelhalter (2005). For the limits I used my own calculation and Gale et al. (2006, PMC1555633, seen through a page summary), who draw funnel plots with exact binomial limits.

## Ruling on the funnel limits (this decides what is built)

**Do not use p ± 3.09 standard errors. Use exact binomial limits, with 0.1 percent on each side.** The smallest sites in the README table have 20 orders, not 5; the two sites of 5 are in the bar chart. The formula is weak for both:

| Orders (average 85) | README formula | Exact, last value still inside | Real chance below the README limit |
|---|---|---|---|
| 5 | 36 to 134 | 20 to 100 (1 to 5 of 5) | 0.22% |
| 20 | 60 to 110 | 55 to 100 (11 to 20) | 0.59%, six times too often |
| 40 | 68 to 102 | 65 to 100 (26 to 40) | 0.43% |
| 100 | 74 to 96 | 73 to 95 (73 to 95) | 0.14% |
| 400 | 79.5 to 90.5 | 79.3 to 90.3 (317 to 361) | 0.12% |

From about 100 orders the two agree. Below that the formula calls small sites bad too often, which is exactly the mistake this lesson warns about, and it gives limits above 100. No site in the README table changes sides, so it is the drawing that would be wrong, not the conclusion. With an average of 85 there is no upper limit below 43 orders: even all orders on time is then not special.

**What to build**
- The content gives the limits as data: per site the orders, the number on time, and the lowest and highest percentage still inside. The component does not calculate, so no statistics in the app.
- Straight lines between those limits, one below and one above; the upper line stays at 100 where there is no limit. A dot on the line counts as inside.
- One pair of limits, not also a 95 percent pair: with twelve sites that gives a false alarm in almost half of the charts. With this pair it is at most about 2 percent.
- Axis up 50 to 100 in steps of 10, axis across 0 to 400 orders. The site outside gets a ring.

**New data**, because the old average is 83.4 while the rest of the module says 85, and the one site outside lay only 4 points below its limit, hard to see on a phone. Total 1572 of 1850 is 85.0 percent. One site is outside: 180 orders, 67.8 percent, 8 points below its limit.

| Orders | On time | % | Lowest inside | Highest inside |
|---|---|---|---|---|
| 20 | 18 | 90.0 | 55.0 | 100 |
| 30 | 24 | 80.0 | 63.3 | 100 |
| 40 | 35 | 87.5 | 65.0 | 100 |
| 60 | 51 | 85.0 | 70.0 | 96.7 |
| 80 | 66 | 82.5 | 71.3 | 96.3 |
| 100 | 87 | 87.0 | 73.0 | 95.0 |
| 140 | 122 | 87.1 | 75.0 | 93.6 |
| **180** | **122** | **67.8** | 76.1 | 92.8 |
| 220 | 193 | 87.7 | 77.3 | 91.8 |
| 260 | 228 | 87.7 | 77.7 | 91.5 |
| 320 | 278 | 86.9 | 78.4 | 90.9 |
| 400 | 348 | 87.0 | 79.3 | 90.3 |

**Text for the day the chart exists.** It replaces the table of S1 (a lesson has at most two pictures) and the second paragraph of block 2.
- **nl:** Zet je dit in één grafiek, dan heet het een trechterplot (funnel plot). Elke stip is een vestiging. Naar rechts staat het aantal orders, omhoog het percentage op tijd. De streepjeslijn is het gemiddelde, de stippellijnen zijn de grenzen. De as begint bij 50. Eén vestiging ligt buiten de grenzen: het rondje.
- **en:** In one chart this is called a funnel plot. Each dot is a site. To the right is the number of orders, upwards the percentage on time. The dashed line is the average, the dotted lines are the limits. The axis starts at 50. One site lies outside the limits: the circle.
- **alt nl:** Trechterplot van twaalf vestigingen: het aantal orders naar rechts, het percentage op tijd omhoog. Eén vestiging, met 180 orders en 68 procent, ligt onder de grens.
- **alt en:** Funnel plot of twelve sites: number of orders to the right, percentage on time upwards. One site, with 180 orders and 68 percent, lies below the limit.

Until then S1 works by itself, so wave 3 does not have to wait for the chart.

## Additions to the chart rules

13. **An example of chance passes the test of the module.** Check the series against its limits. If the bad week lies outside, it is a signal and the wrong example.
14. **A question before a chart stands on the card before it.** The picture comes after the last teach block of its part.
15. **Do not put a break mark where the learner has to follow the line.** The break cuts it. Name the event in the panel title.
16. **If a line chart does not start at zero, the text says so,** in the words of `signal`: “de as begint bij 70, niet bij nul”.
17. **“Average” needs its range.** Whoever has to judge whether a value is ordinary gets the range of the earlier values too.


## `fair`: Wie staat er onderaan?


### F1. Important. The card says the teams are equal, but not what that means

The learner has to believe “equally good” on the word of a title. One sentence makes it checkable: 50 orders each, the same chance for every order. The six values fit that exactly (45, 44, 43, 42, 41 and 40 of 50), and a gap of 10 points or more then turns up in about 80 percent of the weeks (simulated). “Het verzonnen verschil” reads as if the gap is not real, and “ruis” is not explained for someone who starts here. The title may state the point.

- **nl**
  - Old: In de grafiek staan zes teams die even goed zijn, met hun cijfer van één week: het deel van de orders dat op tijd klaar was. De streep bij 85 is het gemiddelde. Het verzonnen verschil tussen boven en onder is ruis.\n\nToch is er een laatste plaats. Een ranglijst
  - New: Stel: zes teams zijn precies even goed. Elk team had deze week 50 orders, en elke order had evenveel kans om op tijd klaar te zijn. De grafiek toont per team het deel dat op tijd was. De streepjeslijn bij 85 is het gemiddelde.\n\nToch zit er 10 punten tussen boven en onder. Dat is ruis: het gewone op en neer van een cijfer. Een ranglijst
- **en**
  - Old: The chart shows six teams that are equally good, with one week’s figure each: the share of orders finished on time. The line at 85 is the average. The made-up gap between top and bottom is noise.\n\nStill, there is a last place. A ranking
  - New: Suppose six teams are exactly equally good. Each team had 50 orders this week, and every order had the same chance of being on time. The chart shows the share on time per team. The dashed line at 85 is the average.\n\nStill, there are 10 points between top and bottom. That is noise: the ordinary ups and downs of a number. A ranking
- **compare.pictures.js**

  Old:

  ```js
  L('Six equally good teams, one week, on time', 'Zes even goede teams, één week, op tijd')
  ```

  New:

  ```js
  L('Equally good, yet one team is last', 'Even goed, en toch is er een laatste')
  ```

### F2. Important. Two answers repeat the card (`r0`, `r2`)

“Iemand is altijd laatste” is the title of the part, and “geen blijvend verschil” is a sentence of the card. `r2` also asks only for the case in the picture. The new `r2` asks for the other half of the card, the line that does stay below. Then he also learns that “it is only chance” can be wrong. Eleven or twelve of twelve weeks below happens by chance in about 0.3 percent.

- **nl, twice**
  - Old: “Iemand is altijd laatste. Zullen we eerst de weken ervoor bekijken?”
  - New: “Stonden ze de weken ervoor ook onderaan? Dat zoek ik eerst uit.”
- **nl**
  - Old: “Haal de ranglijst van het bord, dan is het probleem weg.”
  - New: “Vraag ze eerst wat er deze week misging, dan weet je de oorzaak.”
- **nl**
  - Old: Alle zes aanspreken lost niets op, en zonder ranglijst weet je nog steeds niet of er iets speelt.
  - New: Alle zes aanspreken lost niets op, en wie om een oorzaak vraagt, krijgt er een, ook als het ruis was.
- **en, twice**
  - Old: “Someone is always last. Shall we look at the weeks before first?”
  - New: “Were they at the bottom in earlier weeks too? I will check that first.”
- **en**
  - Old: “Take the ranking off the board, then the problem is gone.”
  - New: “First ask them what went wrong this week, then you know the cause.”
- **en**
  - Old: Speaking to all six solves nothing, and without a ranking you still do not know whether something is going on.
  - New: Speaking to all six solves nothing, and if you ask for a cause you will get one, even when it was noise.
- **nl**
  - Old: Je zet team Oost en team West over twaalf weken in één grafiek en de lijnen kruisen steeds. Wat zeg je?
  - New: Team Oost ligt in elf van de twaalf weken onder team West. Ze tellen hetzelfde en doen hetzelfde soort werk. Wat zeg je?
- **nl, twice**
  - Old: “Ik zie geen blijvend verschil tussen deze twee teams.”
  - New: “Dit lijkt geen toeval meer. Hier wil ik verder kijken.”
- **nl**
  - Old: “Oost stond vorige week onder, dus daar begin ik.”
  - New: “Oost werkt slechter, dus Oost moet een plan maken.”
- **nl**
  - Old: “De twee teams doen het even slecht, dus beide actie.”
  - New: “Bij twee teams staat er één onder, dus dit is ruis.”
- **nl**
  - Old: “Kruisende lijnen betekenen dat de telling niet klopt.”
  - New: “West lag één week onder, dus het wisselt gewoon.”
- **nl**
  - Old: Bij lijnen die om en om boven liggen, wisselt de plaats door toeval. Over hoe goed ze allebei zijn, zeggen de kruisingen niets.
  - New: Bij twee even goede teams wisselt de plaats. Elf van de twaalf weken onder is dan heel onwaarschijnlijk. Waardoor het komt, weet je nog niet, dus een oordeel over Oost is te vroeg.
- **en**
  - Old: You put team East and team West over twelve weeks in one chart and the lines keep crossing. What do you say?
  - New: Team East is below team West in eleven of the twelve weeks. They count the same way and do the same kind of work. What do you say?
- **en, twice**
  - Old: “I see no lasting difference between these two teams.”
  - New: “This no longer looks like chance. I want a closer look.”
- **en**
  - Old: “East was below last week, so that is where I start.”
  - New: “East does worse work, so East has to write a plan.”
- **en**
  - Old: “The two teams do equally badly, so both need action.”
  - New: “With two teams one has to be below, so this is noise.”
- **en**
  - Old: “Crossing lines mean the counting is not right.”
  - New: “West was below for one week, so they just swap.”
- **en**
  - Old: With lines that take turns on top, the place changes by chance. The crossings say nothing about how good both of them are.
  - New: With two equally good teams the place keeps changing. Below in eleven of twelve weeks is then very unlikely. You do not know the reason yet, so it is too early to judge East.

### F3. Minor. `fair.two`: say that both averages are 85, and that the axis does not start at zero

The data are right: no difference (see the seven points). The learner sees the crossings but cannot see that the averages are equal. Topic `signal` tells the learner at each new kind of chart where the axis starts; do the same here. The title may state the point.

- **nl**
  - Old: De lijnen kruisen elkaar steeds: nu eens staat de een boven, dan de ander. Dan zie je geen blijvend verschil.
  - New: De as begint bij 70, niet bij nul. De lijnen kruisen elkaar steeds: nu eens staat de een boven, dan de ander. Gemiddeld zitten ze allebei op 85. Je ziet dus geen blijvend verschil.
- **en**
  - Old: The lines keep crossing: one is on top, then the other. So you see no lasting difference.
  - New: The axis starts at 70, not at zero. The lines keep crossing: one is on top, then the other. Both have an average of 85. So you see no lasting difference.
- **compare.pictures.js**

  Old:

  ```js
  L('Two teams, twelve weeks, on time', 'Twee teams, twaalf weken, op tijd')
  ```

  New:

  ```js
  L('Two teams that take turns on top', 'Twee teams, om en om bovenaan')
  ```

### F4. Minor. Lines nobody says

“Zes teams zetten altijd iemand onderaan” and “Blijkt Delta week na week onder” are not Dutch, and a team is not “88 procent op tijd”.

- **nl**
  - Old: Zes teams zetten altijd iemand onderaan, ook als ze even goed zijn.
  - New: Maar bij zes teams staat er altijd één onderaan, ook als ze even goed zijn.
- **nl**
  - Old: Blijkt Delta week na week onder, dan
  - New: Staat Delta week na week onderaan, dan
- **nl**
  - Old: Vorige week was team Noord 88 procent op tijd en team Zuid 79.
  - New: Vorige week had team Noord 88 procent op tijd klaar en team Zuid 79.
- **en**
  - Old: Six teams always put someone at the bottom, even if they are equally good.
  - New: But with six teams one is always at the bottom, even if they are equally good.
- **en**
  - Old: Last week team North was on time for 88 percent and team South for 79.
  - New: Last week team North finished 88 percent on time and team South 79.

## `regress`: Na een slechte week komt een betere


### R1. Important. The chart on the telling-off shows a signal, breaks the line, and gives the answer away

Three problems in one picture.

- **The data.** The other weeks lie between 84 and 87, so 72 is far outside what is normal: limits from the first five weeks would be about 80 and 91. By the rule of `readchart` that is a signal, and then you do look for a cause. The lesson uses it as an example of chance. In the new series both teams move between 74 and 91 and the bad week, 74, lies well inside the limits (about 64 to 105 for C and 63 to 106 for D).
- **The break.** The mark “uitbrander” cuts the line of team C between week 6 and 7. So exactly the recovery he has to compare is not drawn for C, and it is for D. Put the telling-off in the panel title.
- **The prediction.** Yes, the chart spoils it. A picture comes after the last teach block of its part, and each block is its own card. So ask first, alone on card 1, and put the chart and the story of the instructors on card 2.

The new text also says, in the lesson itself, that this does not prove that a telling-off never helps. Now only the explanation of `r1` says so.

- **nl**

  Old:

  ```js
              'Na een goede week prijs je, na een slechte mopper je. Na de goede week valt het vaak terug en na de slechte gaat het vaak beter, met of zonder woorden. Dan lijkt prijzen te schaden en een uitbrander te helpen.\n\nTversky en Kahneman beschreven vlieginstructeurs die precies dit over landingen zeiden. Zij noemden de conclusie ongegrond. Het was een opmerking uit een gesprek, geen proef.',
              'Twee teams hadden elk een even slechte week; alleen bij team C volgde een uitbrander. Zeg eerst wat je voor de week erna verwacht, en kijk dan in de grafiek. Het rondje is de slechte week, de verticale stippellijn de uitbrander.',
  ```

  New:

  ```js
              'Team C en team D zijn even goed. In week 6 hebben ze allebei een slechte week. Team C krijgt een uitbrander, tegen team D zegt niemand iets.\n\nWat verwacht je van week 7, bij team C en bij team D? Bedenk eerst je antwoord en ga dan verder.',
              'Het rondje is de slechte week. Daarna zitten beide teams weer rond het gewone niveau van 85, met en zonder uitbrander. De as begint bij 70, niet bij nul.\n\nWie na een slechte week moppert, ziet het vaak beter gaan. Wie na een goede week prijst, ziet het vaak zakken. Tversky en Kahneman beschreven vlieginstructeurs die daaruit afleidden dat straf helpt en lof schaadt. Die conclusie klopt niet. Het was een gesprek, geen proef. Of een uitbrander ooit helpt, zie je hier niet aan.',
  ```
- **nl**

  Old:

  ```js
  ['Zo wordt een manager strenger dan hij wil, omdat strengheid lijkt te werken en een compliment niet.', 'Eerst voorspellen maakt het verschil zichtbaar tussen wat je denkt dat hielp en wat ook zonder had gebeurd.']
  ```

  New:

  ```js
  ['Eerst voorspellen maakt het verschil zichtbaar tussen wat je denkt dat hielp en wat ook zonder had gebeurd.', 'Zo wordt een manager strenger dan hij wil, omdat strengheid lijkt te werken en een compliment niet.']
  ```
- **nl**

  Old:

  ```js
  ['Denk aan een kind dat slecht slaapt en de volgende nacht weer goed, met of zonder preek. Wie gepreekt heeft, denkt dat de preek hielp, terwijl het ook vanzelf kwam.', null]
  ```

  New:

  ```js
  [null, 'Denk aan een kind dat slecht slaapt en de volgende nacht weer goed, met of zonder preek. Wie gepreekt heeft, denkt dat de preek hielp, terwijl het misschien vanzelf kwam.']
  ```
- **nl**
  - Old: Beide teams hebben in week 6 een slechte week; alleen bij team C volgt een uitbrander.
  - New: Beide teams hebben in week 6 een slechte week van 74 en zitten daarna weer rond 85; alleen team C kreeg een uitbrander.
- **en**

  Old:

  ```js
              'After a good week you praise, after a bad one you grumble. After the good week the figure often drops back and after the bad one it often improves, with or without words. So praise seems to harm and a telling-off seems to help.\n\nTversky and Kahneman described flight instructors who said exactly this about landings. They called the conclusion unfounded. It was a remark from a discussion, not an experiment.',
              'Two teams had equally bad weeks; only team C got a telling-off. First say what you expect for the week after, then look at the chart. The circle is the bad week, the vertical dashed line the telling-off.',
  ```

  New:

  ```js
              'Team C and team D are equally good. In week 6 they both have a bad week. Team C gets a telling-off, nobody says anything to team D.\n\nWhat do you expect of week 7, for team C and for team D? Think of your answer first and then go on.',
              'The circle is the bad week. After it both teams are back around the usual level of 85, with and without a telling-off. The axis starts at 70, not at zero.\n\nIf you grumble after a bad week, things often improve. If you praise after a good week, they often drop. Tversky and Kahneman described flight instructors who concluded from this that punishment helps and praise harms. That conclusion is wrong. It was a discussion, not an experiment. Whether a telling-off ever helps, you cannot see here.',
  ```
- **en**

  Old:

  ```js
  ['That is how a manager grows stricter than they want to be, because strictness seems to work and a compliment does not.', 'Predicting first shows the gap between what you think helped and what would have happened anyway.']
  ```

  New:

  ```js
  ['Predicting first shows the gap between what you think helped and what would have happened anyway.', 'That is how a manager grows stricter than they want to be, because strictness seems to work and a compliment does not.']
  ```
- **en**

  Old:

  ```js
  ['Picture a child who sleeps badly and well again the next night, with or without a lecture. Whoever gave the lecture thinks it helped, though it might have come by itself.', null]
  ```

  New:

  ```js
  [null, 'Picture a child who sleeps badly and well again the next night, with or without a lecture. Whoever gave the lecture thinks it helped, though it might have come by itself.']
  ```
- **en**
  - Old: Both teams have a bad week in week 6; only team C gets a telling-off.
  - New: Both teams have a bad week of 74 in week 6 and are back around 85 after it; only team C got a telling-off.
- **compare.pictures.js**

  Old:

  ```js
  x: weeks, axis: { min: 65, max: 90, step: 5, unit: pct },
  ```

  New:

  ```js
  x: weeks, axis: { min: 70, max: 95, step: 5, unit: pct },
  ```
- **compare.pictures.js**

  Old:

  ```js
  { title: L('Team C, told off', 'Team C, met uitbrander'), series: [s('solid', L('on time', 'op tijd'), [86, 84, 87, 85, 86, 72, 85, 86, 84, 86])], marks: [{ at: [6], label: L('bad week', 'slechte week') }, { after: 6, label: L('telling-off', 'uitbrander') }] }
  ```

  New:

  ```js
  { title: L('Team C, told off after week 6', 'Team C, uitbrander na week 6'), series: [s('solid', L('on time', 'op tijd'), [88, 80, 86, 91, 83, 74, 87, 82, 90, 84])], marks: [{ at: [6], label: L('bad week', 'slechte week') }] }
  ```
- **compare.pictures.js**

  Old:

  ```js
  [85, 86, 84, 87, 85, 72, 86, 84, 86, 85]
  ```

  New:

  ```js
  [82, 89, 84, 79, 88, 74, 86, 91, 81, 87]
  ```

### R2. Important. Nothing says when “it comes back by itself” does not hold

A learner who takes this lesson literally waits after every bad week. The rule for red says: a signal means count first, then look for the cause. One sentence, in the words of `signals`, keeps the two lessons together.

- **nl**
  - Old: Na een uitschieter, naar boven of naar beneden, volgt meestal een gewonere waarde.'
  - New: Na een uitschieter, omhoog of omlaag, volgt meestal een gewonere waarde.\n\nLigt een punt buiten de grenzen, wacht dan niet: eerst de telling controleren, dan de oorzaak in het werk zoeken.'
- **en**
  - Old: After an extreme value, up or down, usually comes a more ordinary one.'
  - New: After an extreme value, up or down, usually comes a more ordinary one.\n\nIf a point lies outside the limits, do not wait: check the count first, then look for the cause in the work.'

### R3. Important. The worked example and the scene never say how much the number normally moves

He has to judge that 84 is “ordinary”, but gets only an average. In the scene the usual level even rests on two months. With the range, the reasoning is complete, and March is a low month and not a signal nobody looked at.

- **nl**
  - Old: Een ploeg doet gemiddeld 85 procent op tijd. In maart was het 72, de manager startte een dagelijkse bespreking. In april is het 84.\n\nTegen maart lijkt dat 12 punten winst.
  - New: Een ploeg levert gemiddeld 85 procent op tijd; de maanden van het afgelopen jaar lagen tussen 74 en 94. In maart was het 74 en startte de manager een dagelijkse bespreking. In april is het 84.\n\nTegen maart lijkt dat 10 punten winst.
- **nl**
  - Old: ging het ook van 73 naar 85.
  - New: ging het ook van 75 naar 85.
- **nl**
  - Old: “Maart was 71 procent op tijd, ik heb ze flink toegesproken, en april was 86. Het werkt.” Het gewone niveau van januari en februari was ongeveer 85.
  - New: “Maart was 74 procent op tijd, ik heb ze flink toegesproken, en april was 86. Het werkt.” Je hebt de maanden van het afgelopen jaar gezien: ze lagen tussen 74 en 94, gemiddeld 85.
- **en**
  - Old: A crew is on time for 85 percent on average. In March it was 72, and the manager started a daily meeting. April is 84.\n\nAgainst March that looks like a gain of 12 points.
  - New: A crew delivers 85 percent on time on average; the months of the past year lay between 74 and 94. In March it was 74, and the manager started a daily meeting. April is 84.\n\nAgainst March that looks like a gain of 10 points.
- **en**
  - Old: also went from 73 to 85.
  - New: also went from 75 to 85.
- **en**
  - Old: “March was 71 percent on time, I gave them a good talking-to, and April was 86. It works.” The usual level in January and February was about 85.
  - New: “March was 74 percent on time, I gave them a good talking-to, and April was 86. It works.” You have seen the months of the past year: they lay between 74 and 94, with an average of 85.

### R4. Minor. `regress.three`: team C is above the average three times

A sharp learner sees 86, 89 and 89 for team C and says: that team is better. Swap B and C in week 3. Then C is 86, 89, 84. The sum stays 510, and the marks stay where they are.

- **compare.pictures.js**

  Old:

  ```js
  [86, 84, 89, 85, 88, 78]
  ```

  New:

  ```js
  [86, 89, 84, 85, 88, 78]
  ```

### R5. Minor. A key that does not run

“Die ook zonder woorden kwam” cannot be read without the card.

- **nl, twice**
  - Old: Een gewonere week, die ook zonder woorden kwam
  - New: Er kwam een gewonere week, los van het compliment
- **en, twice**
  - Old: A more ordinary week, which came without words too
  - New: A more ordinary week came, whatever the leader said

## `smallcounts`: Kleine aantallen en ranglijsten


### S1. Important. Part `funnel` describes a picture he cannot see

“Zoals een trechter op zijn kant” is only clear to someone who has seen one, and `r3` asks him to read it. The design of the chart component says it too: this part cannot go live like this. The part is worth keeping, so teach the idea with a small table that the app can draw today: how far chance goes at 5, 20, 100 and 400 orders. The funnel plot then gets two sentences and a name. The numbers are the exact limits for an average of 85. `r3` gives its own numbers, so it also works in the review decks, and it stays right when the chart comes. The comparison with a road is replaced by a coin.

- **nl**

  Old:

  ```js
  title: 'Een trechterplot lezen',
  ```

  New:

  ```js
  title: 'Hoe ver gaat toeval?',
  ```
- **nl**

  Old:

  ```js
              'Een trechterplot (funnel plot) zet elke vestiging als stip. Naar rechts staat het aantal orders, omhoog het percentage. In het midden loopt een lijn voor het gemiddelde, met een grens erboven en eronder. Links liggen de grenzen ver uit elkaar, rechts dicht bij elkaar, zoals een trechter op zijn kant.\n\nBinnen de grenzen is er geen grond om te rangschikken. Een stip erbuiten is een bezoek waard; kijk eerst of daar goed is geteld.',
  ```

  New:

  ```js
              'Hoe klein een vestiging is, bepaalt hoe ver toeval haar cijfer kan duwen. Stel dat alle vestigingen even goed zijn en gemiddeld 85 procent halen. Kijk wat er dan past bij toeval:\n\n• 5 orders: 20 tot 100 procent\n• 20 orders: 55 tot 100 procent\n• 100 orders: 73 tot 95 procent\n• 400 orders: 79 tot 90 procent\n\nDat zijn de grenzen voor die grootte. Je hoeft ze niet uit te rekenen; vraag ze aan een analist.',
              'Ligt een vestiging binnen haar grenzen, dan zegt haar plek op een ranglijst niets. Ligt ze erbuiten, dan is dat een signaal: eerst de telling controleren, dan de oorzaak in het werk zoeken.\n\nEen analist kan dit in één grafiek zetten: een trechterplot (funnel plot). Elke vestiging is een stip. Hoe meer orders, hoe verder naar rechts, en hoe dichter de grenzen bij elkaar liggen.',
  ```
- **nl**

  Old:

  ```js
            why: ['De trechter laat de grootte en het verschil in één keer zien. Een kleine vestiging mag verder afwijken dan een grote.'],
            simpler: ['Denk aan een speelruimte langs de weg die bij een klein kruispunt breed is en bij een snelweg smal. Wie erbinnen blijft, is niet bijzonder. Wie erbuiten valt, vraagt aandacht.'],
  ```

  New:

  ```js
            why: ['Een kleine vestiging mag verder afwijken dan een grote. Met één grens voor iedereen krijgt de kleinste steeds de schuld of de prijs.', 'Zo ga je alleen op bezoek waar waarschijnlijk iets aan de hand is, en niet bij wie deze maand pech had.'],
            simpler: ['Denk aan een munt. Gooi je vijf keer, dan kan het vijf keer kop zijn. Gooi je honderd keer, dan zit je altijd ergens rond de helft. Hoe vaker je gooit, hoe kleiner de rol van toeval.', null],
            pictures: [{ id: 'perf.variation.smallcounts.limits', alt: 'Tabel, wat past bij toeval: 5 orders 20 tot 100 procent, 20 orders 55 tot 100, 100 orders 73 tot 95, 400 orders 79 tot 90.' }],
  ```
- **nl**
  - Old: In een trechterplot ligt een kleine vestiging onder het gemiddelde maar binnen de grenzen. Wat zeg je ervan?
  - New: Alle vestigingen samen halen 85 procent. Een kleine haalt 70; bij haar aantal orders liggen de grenzen op 55 en 100. Wat zeg je?
- **nl, twice**
  - Old: Aan deze stip is geen bijzonder verschil te zien
  - New: Met zo weinig orders kan 70 gewoon toeval zijn
- **nl**
  - Old: Ze is de slechtste en moet een verbeterplan maken
  - New: Ze zit 15 punten lager, dus daar is iets mis
- **nl**
  - Old: Ze staat onder het gemiddelde, dus ze is zwak
  - New: Ze doet het prima, want ze zit binnen de grenzen
- **nl**
  - Old: De grenzen zijn te ruim, dus die maak je smaller
  - New: De grenzen zijn te ruim om iets te kunnen zien
- **nl**
  - Old: Binnen de grenzen past het verschil bij het toeval voor die grootte. Smallere grenzen maken van toeval weer een oordeel.
  - New: Binnen de grenzen past het verschil bij toeval. Dat bewijst niet dat ze het goed doet: met meer maanden samen weet je meer. De grenzen zijn zo ruim omdat er zo weinig orders zijn.
- **nl**
  - Old: Een tekening met elke eenheid als stip, het aantal naar rechts en grenzen die naar rechts smaller worden (funnel plot).
  - New: Een grafiek met elke vestiging als stip en grenzen die dichter bij elkaar komen naarmate het aantal groter is (funnel plot).
- **en**

  Old:

  ```js
  title: 'Reading a funnel plot',
  ```

  New:

  ```js
  title: 'How far does chance go?',
  ```
- **en**

  Old:

  ```js
              'A funnel plot puts each site as a dot. To the right is the number of orders, upwards the percentage. In the middle runs a line for the average, with a limit above and below. On the left the limits are far apart, on the right close together, like a funnel on its side.\n\nInside the limits there is no ground for ranking. A dot outside is worth a visit; first check that it was counted properly.',
  ```

  New:

  ```js
              'How small a site is decides how far chance can push its figure. Suppose all sites are equally good, with an average of 85 percent. See what then fits chance:\n\n• 5 orders: 20 to 100 percent\n• 20 orders: 55 to 100 percent\n• 100 orders: 73 to 95 percent\n• 400 orders: 79 to 90 percent\n\nThose are the limits for that size. You do not have to work them out; ask an analyst for them.',
              'If a site is inside its limits, its place in a ranking tells you nothing. If it is outside, that is a signal: check the count first, then look for the cause in the work.\n\nAn analyst can put this in one chart: a funnel plot. Each site is a dot. The more orders, the further to the right, and the closer together the limits are.',
  ```
- **en**

  Old:

  ```js
            why: ['The funnel shows size and difference in one go. A small site may stray further than a large one.'],
            simpler: ['Picture an amount of slack by the road that is wide at a small junction and narrow on a motorway. Whoever stays inside is nothing special. Whoever falls outside needs attention.'],
  ```

  New:

  ```js
            why: ['A small site may stray further than a large one. With one limit for everybody the smallest keeps getting the blame or the prize.', 'That way you only visit where something is probably going on, and not whoever had bad luck this month.'],
            simpler: ['Picture a coin. Toss it five times and it may be heads five times. Toss it a hundred times and you always end up somewhere around half. The more tosses, the smaller the part chance plays.', null],
            pictures: [{ id: 'perf.variation.smallcounts.limits', alt: 'Table, what fits chance: 5 orders 20 to 100 percent, 20 orders 55 to 100, 100 orders 73 to 95, 400 orders 79 to 90.' }],
  ```
- **en**
  - Old: In a funnel plot a small site lies below the average but inside the limits. What do you say about it?
  - New: All sites together reach 85 percent. A small one reaches 70; for its number of orders the limits are 55 and 100. What do you say?
- **en, twice**
  - Old: Nothing special can be seen about this dot
  - New: With so few orders, 70 can simply be chance
- **en**
  - Old: It is the worst one and has to write an improvement plan
  - New: It is 15 points lower, so something is wrong
- **en**
  - Old: It is below the average, so it is weak
  - New: It is doing fine, because it is inside the limits
- **en**
  - Old: The limits are too wide, so you make them narrower
  - New: The limits are too wide to be of any use here
- **en**
  - Old: Inside the limits the difference fits chance for that size. Narrower limits turn chance back into a judgement.
  - New: Inside the limits the difference fits chance. That does not prove the site is doing well: more months together tell you more. The limits are this wide because there are so few orders.
- **en**
  - Old: A drawing with each unit as a dot, the number to the right and limits that narrow to the right.
  - New: A chart with each site as a dot and limits that come closer together as the number grows.
- **compare.pictures.js**

  Old:

  ```js
    // perf.variation.boardcompare, part "lastyear"
  ```

  New:

  ```js
    // perf.variation.smallcounts, part "funnel": what fits chance per size, average 85; exact binomial limits, 0.1% on each side
    'perf.variation.smallcounts.limits': {
      kind: 'table',
      head: [L('orders'), L('fits chance', 'past bij toeval')],
      rows: [
        [L('5'), L('20 to 100 percent', '20 tot 100 procent')],
        [L('20'), L('55 to 100 percent', '55 tot 100 procent')],
        [L('100'), L('73 to 95 percent', '73 tot 95 procent')],
        [L('400'), L('79 to 90 percent', '79 tot 90 procent')],
      ],
    },
    // perf.variation.boardcompare, part "lastyear"
  ```

### S2. Important. Card `group`: a wrong word, and nobody says what “clearly” means

“Een ontevreden team hoeft niet laatste te zijn” means an *unhappy* team; the English says something else. And with three groups he still has to guess who belongs where: he needs the limits of the next card, and a place for sites with too few orders.

- **nl**
  - Old: Groeperen is eerlijker: duidelijk beter, gewoon, duidelijk slechter, met de meeste in “gewoon”. Een ontevreden team hoeft niet laatste te zijn om iets te verbeteren.
  - New: Groeperen is eerlijker: duidelijk beter, gewoon, duidelijk slechter, met de meeste in “gewoon”. Wat “duidelijk” is, bepaal je met grenzen; die staan op de volgende kaart. Heeft een vestiging te weinig orders, zeg dat dan.
- **en**
  - Old: Grouping is fairer: clearly better, ordinary, clearly worse, with most sites in “ordinary”. A team does not have to be last to have something to improve.
  - New: Grouping is fairer: clearly better, ordinary, clearly worse, with most sites in “ordinary”. Limits decide what “clearly” means; they are on the next card. If a site has too few orders, say so.

### S3. Important. The faded example and the scene send him to a chart that would not help

The model says: ask for a funnel plot, because South (25 percent late) is well above East (15). But with these four depots the average is 20 percent, and the limits at about 300 orders are roughly 13 and 27. Both depots are then *inside*, and the learner who follows the advice has nothing to say. The difference between the two is still too large to wave away (about 3 standard errors). So let him do what he can do himself: the three questions of `fair`. In the scene, “limits” is enough.

- **nl**
  - Old: Zuid is met 25 procent ruim boven Oost, met 15 procent, op veel orders: vraag een trechterplot of grenzen en bekijk eerst de telling.
  - New: Zuid heeft 25 procent te laat en Oost 15, allebei op ruim driehonderd orders. Dat verschil is te groot om te negeren. Vraag eerst of ze hetzelfde tellen en hetzelfde soort werk doen.
- **nl**
  - Old: Over Zuid vraag ik een trechterplot voor we iemand aanspreken.
  - New: Voor Zuid vraag ik de analist om grenzen, voor we iemand aanspreken.
- **en**
  - Old: South at 25 percent is well above East at 15 percent, on many orders: ask for a funnel plot or limits and check the counting first.
  - New: South has 25 percent late and East 15, both on three hundred orders or more. That gap is too large to ignore. First ask whether they count the same way and do the same kind of work.
- **en**
  - Old: For South I would ask for a funnel plot before we take anyone to task.
  - New: For South I would ask the analyst for limits before we take anyone to task.

### S4. Minor. `smallcounts.sites`: title, and the word for the ring

The 0 to 100 axis is right (see the seven points). Let the title state the point, and say in the text that the large sites lie close together. “Een halve punt” should be “een half punt”: a score is “het punt”.

- **nl**
  - Old: Bovenaan en onderaan zie je een kleine vestiging, de grote staan ertussen. Bij 5 orders is één te late order 20 punten, bij 200 een halve punt.\n\nEen rondje markeert een kleine vestiging. De statisticus
  - New: Het rondje is een kleine vestiging: die staan bovenaan en onderaan. De grote liggen dicht bij elkaar. Bij 5 orders is één te late order 20 punten, bij 200 een half punt.\n\nDe statisticus
- **nl**
  - Old: Op tweehonderd is het een halve punt.
  - New: Op tweehonderd is het een half punt.
- **en**
  - Old: At the top and at the bottom you see a small site, with the large ones in between. With 5 orders one late order is 20 points, with 200 it is half a point.\n\nA circle marks a small site. The statistician
  - New: The circle is a small site: those are at the top and at the bottom. The large ones lie close together. With 5 orders one late order is 20 points, with 200 it is half a point.\n\nThe statistician
- **compare.pictures.js**

  Old:

  ```js
  L('Six sites ranked, on time', 'Zes vestigingen op volgorde, op tijd')
  ```

  New:

  ```js
  L('The smallest sites are first and last', 'De kleinste staan bovenaan en onderaan')
  ```

### S5. Minor. Pooling in one clear sentence, and three straw options

“Tel de gevallen en de te late op” can be read as adding the two to each other. In `r2` a ranking with a prize contradicts the stem, and nobody answers a director with “met cijfers valt niets te zeggen”.

- **nl**
  - Old: Bij kleine aantallen neem je perioden samen: tel de gevallen en de te late op, en deel dan.
  - New: Bij kleine aantallen neem je perioden samen. Tel alle orders van die maanden op, tel ook alle orders op tijd op, en deel dan pas.
- **nl**
  - Old: Een ranglijst met de plekken 1 tot 8 en een prijs
  - New: Een ranglijst met één cijfer achter de komma erbij
- **nl, twice**
  - Old: “Dat kan niet, met cijfers valt niets te zeggen.”
  - New: “Dat kan ik niet zeggen, want toeval speelt hier mee.”
- **en**
  - Old: With small numbers you pool periods: add up the cases and the late ones, then divide.
  - New: With small numbers you pool periods. Add up all orders of those months, add up all orders on time, and only then divide.
- **en**
  - Old: A ranking with places 1 to 8 and a prize
  - New: A ranking that shows one decimal place more
- **en, twice**
  - Old: “That cannot be done, figures tell you nothing.”
  - New: “I cannot say, because chance plays a part in this.”

## `boardcompare`: De vergelijking die de directie maakt


### B1. Important. Season is the one thing this comparison does take care of

The card and `c1` say that a comparison with the same month last year hides the season. It is the other way round: people compare December with December *because* of the season. An Expert who says this to a controller is corrected on the spot. What it does hide: that the one month was odd, and growth or other work. The new text also says why a season does not explain this case, and that month 12 (far outside the usual 83 to 87) deserves a question of its own.

- **nl**
  - Old: Een vergelijking met vorig jaar neemt één maand als maat. Die kan een uitschieter zijn, en seizoen en groei vallen er ook onder.\n\nIn de grafiek staan 24 maanden. Ongeveer 85 is het gewone niveau, maar maand 12, dezelfde maand vorig jaar, lag op 96. Deze maand, 24, is gewoon. Toch ziet de directie een daling van 11 punten. Het rondje is maand 12, het vierkantje deze maand.
  - New: December naast december zetten is slim als er een seizoen is. Maar je meet dan tegen één maand, en die kan een uitschieter zijn.\n\nIn de grafiek staan 24 maanden; de as begint bij 70, niet bij nul. Het gewone niveau is ongeveer 85. Het rondje is dezelfde maand vorig jaar: 96. Het vierkantje is deze maand: 85, heel gewoon. Toch ziet de directie een daling van 11 punten. Vraag ook wat er vorig jaar anders was: een telfout, of iets goeds dat je kunt herhalen?
- **nl**
  - Old: 'Een uitschieter of seizoen'
  - New: 'Dat die ene maand een uitschieter was'
- **en**
  - Old: A comparison with last year takes one month as the yardstick. That month may be an outlier, and season and growth slip in too.\n\nThe chart shows 24 months. About 85 is the usual level, but month 12, the same month last year, was 96. This month, 24, is ordinary. Still, senior management sees a fall of 11 points. The circle is month 12, the square this month.
  - New: Putting December next to December is smart when there is a season. But then you measure against one month, and that month may be an outlier.\n\nThe chart shows 24 months; the axis starts at 70, not at zero. The usual level is about 85. The circle is the same month last year: 96. The square is this month: 85, quite ordinary. Still, senior management sees a fall of 11 points. Also ask what was different last year: a counting error, or something good you can repeat?
- **en**
  - Old: 'An outlier or the season'
  - New: 'That this one month was an outlier'
- **compare.pictures.js**

  Old:

  ```js
  L('Delivered on time, 24 months', 'Op tijd geleverd, 24 maanden')
  ```

  New:

  ```js
  L('Eleven points down, yet an ordinary month', 'Elf punten lager, toch een gewone maand')
  ```

### B2. Important. The reason under “Against budget” says the opposite of what it means

“Beloont of straft de schatter in plaats van het team”: it is the *team* that gets praise or blame for a guess that somebody else made.

- **nl**
  - Old: Wie een verschil met een gok uitlegt als prestatie, beloont of straft de schatter in plaats van het team.
  - New: Klopte de schatting niet, dan krijgt het team lof of schuld voor een gok die een ander maanden eerder deed.
- **en**
  - Old: Explaining a gap against a guess as performance rewards or punishes the person who estimated instead of the team.
  - New: If the estimate was wrong, the team gets praise or blame for a guess that someone else made months earlier.

### B3. Important. One case six times, and a pushback nobody understands

The pre-question, the first card, `r0`, the faded example, `r4` and the situation all use the same 96 against 85. After the first time he only repeats the answer. Let the situation use the other trap of this lesson: a green year to date over three bad months. It is also harder, because now he brings bad news to someone who is pleased.

The pushback has to go anyway: “op het laatste moment zakken” and “u hoeft niets te zakken” are not Dutch (he means “terugkrabbelen”), and “de raad” became “the council”, which is a town council. The scene spoke of the team.

- **nl**

  Old:

  ```js
  scene: 'Verzonnen situatie. Een directeur zegt je in de gang: “Morgen zeg ik het team dat we elf punten zakten ten opzichte van vorig jaar.” Je hebt gezien dat die maand vorig jaar een uitschieter van 96 was.',
  ```

  New:

  ```js
  scene: 'Verzonnen situatie. Op de gang zegt de directeur: “Levering op tijd staat dit jaar op 89, boven het doel van 88. Morgen zeg ik het managementteam dat het goed gaat.” Jij hebt de maanden gezien. Januari tot en met maart waren 95, april, mei en juni waren 83, 82 en 84.',
  ```
- **nl**
  - Old: model: 'Die daling staat er inderdaad. Mag ik u twee minuten iets laten zien? Die maand vorig jaar was 96, de andere maanden lagen rond 85. Deze maand is 85. Zou u de 24 maanden erbij willen zetten? Dan kunt u zelf vertellen wat er wel speelt.',
  - New: model: 'Dat klopt, over het hele jaar zitten we boven het doel. Heb je twee minuten? Ik heb de maanden op één pagina gezet. Het eerste kwartaal was 95. De laatste drie maanden waren 83, 82 en 84, alle drie onder het doel. Wil je die erbij laten zien? Dan hoort het team het morgen van jou.',
- **nl**
  - Old: rubric: ['Begint bij wat klopt', 'Toont de betere vergelijking met de 24 maanden', 'Laat de directeur zelf kiezen en vertellen'],
  - New: rubric: ['Begint bij wat klopt', 'Zet de laatste drie maanden naast het jaarcijfer', 'Laat de directeur zelf kiezen en vertellen'],
- **nl**
  - Old: lines: ['Dat cijfer staat al in de dia’s, ik ga niet op het laatste moment zakken.', 'Vorig jaar is de enige maat die de raad kent.'],
  - New: lines: ['De dia’s zijn klaar, daar ga ik nu niet meer aan sleutelen.', 'We sturen op het jaarcijfer, en dat is groen.'],
- **nl**
  - Old: model: 'Ik begrijp dat het laat is. U hoeft niets te zakken: houd de vergelijking en zet de 24 maanden als tweede dia ernaast. Dan staat de raad niet voor verrassingen als de vraag komt.',
  - New: model: 'Je dia kan blijven zoals hij is, want het jaarcijfer klopt. Deze pagina kun je er zo achter zetten. Vraagt iemand hoe het de laatste maanden gaat, dan heb je het antwoord bij de hand. Gaat het zo door, dan zakt het jaarcijfer ook onder het doel. Jij beslist wat je laat zien.',
- **nl**
  - Old: rubric: ['Vraagt geen gezichtsverlies', 'Biedt een kleine stap die nu nog kan', 'Legt uit wat de directeur eraan heeft'],
  - New: rubric: ['Laat het jaarcijfer staan', 'Biedt een kleine stap die nu nog kan', 'Legt uit wat de directeur eraan heeft'],
- **en**

  Old:

  ```js
  scene: 'Made-up situation. A director says to you in the corridor: “Tomorrow I will tell the team that we dropped eleven points against last year.” You have seen that the same month last year was an outlier of 96.',
  ```

  New:

  ```js
  scene: 'Made-up situation. In the corridor the director says: “Delivery on time is at 89 this year, above the target of 88. Tomorrow I will tell the management team that things are going well.” You have seen the months. January to March were 95, April, May and June were 83, 82 and 84.',
  ```
- **en**
  - Old: model: 'The fall is there, indeed. May I show you something for two minutes? That month last year was 96, the other months were around 85. This month is 85. Would you put the 24 months beside it? Then you can tell them yourself what is really going on.',
  - New: model: 'That is right, over the whole year we are above target. Do you have two minutes? I have put the months on one page. The first quarter was 95. The last three months were 83, 82 and 84, all three below target. Would you like to show those as well? Then the team hears it from you tomorrow.',
- **en**
  - Old: rubric: ['Starts with what is right', 'Shows the better comparison with the 24 months', 'Lets the director choose and tell it'],
  - New: rubric: ['Starts with what is right', 'Puts the last three months beside the year figure', 'Lets the director choose and tell it'],
- **en**
  - Old: lines: ['That figure is already in the slides, I am not backing down at the last minute.', 'Last year is the only yardstick the council knows.'],
  - New: lines: ['The slides are done, I am not going to change them now.', 'We steer by the year figure, and that is green.'],
- **en**
  - Old: model: 'I understand it is late. You need not back down: keep the comparison and put the 24 months beside it as a second slide. Then the council is not surprised when the question comes.',
  - New: model: 'Your slide can stay as it is, because the year figure is right. This page can go straight behind it. If someone asks how the last few months went, you have the answer ready. If it goes on like this, the year figure will drop below target too. You decide what you show.',
- **en**
  - Old: rubric: ['Asks for no loss of face', 'Offers a small step that is still possible', 'Says what the director gains'],
  - New: rubric: ['Leaves the year figure standing', 'Offers a small step that is still possible', 'Says what the director gains'],

### B4. Important. Part `polite`: right order, stiff sentences, and the hardest moment is missing

Other modules send people here, so the sentences must be ones he can say tomorrow. “Spreek iemand met macht aan als hij alleen is, eerst” and “De daling staat er inderdaad” are not. The dignity is right: privately, first what is correct, and the other shows it himself. Missing is what you do when you hear it for the first time *in* the meeting. `r4` now asks that, instead of repeating the faded example; “Niets zeggen, hij merkt het wel” was a straw option. The lesson mixes “u” and “je”; the rest of the module says “je”.

- **nl**
  - Old: Spreek iemand met macht aan als hij alleen is, eerst. Begin bij wat klopt: “De daling staat er inderdaad.” Leg dan de betere vergelijking ernaast, als vraag. Laat hem die daarna zelf aan de anderen tonen. Zo verliest niemand zijn gezicht.\n\nDit is werkwijze uit de praktijk, niet getest in onderzoek. Vraag je projectleider als je niet weet of dit bij jouw opdracht hoort.
  - New: Vraag de ander even apart, vóór de vergadering. Begin bij wat klopt: “Dat klopt, we zitten elf punten lager.” Leg dan jouw vergelijking ernaast, als vraag: “Mag ik je de andere maanden laten zien?” Laat hem die zelf aan de rest tonen.\n\nHoor je het pas in de vergadering, wacht dan tot na afloop. Valt er meteen een besluit, vraag dan: “Mag ik er één grafiek bij laten zien?”\n\nDit is ervaring uit de praktijk, niet onderzocht. Twijfel je, vraag dan eerst je projectleider.
- **nl**
  - Old: Vraag hem kort apart. Begin bij de daling die er staat. Vraag dan: “Mag ik u de 24 maanden laten zien? Vorig jaar die maand was een uitschieter.” Geef hem de grafiek en laat hem zelf kiezen hoe hij hem vertelt.
  - New: Vraag of hij vijf minuten heeft. Begin bij wat klopt: “De elf punten kloppen.” Vraag dan: “Mag ik je de 24 maanden laten zien? Die ene maand vorig jaar was een uitschieter.” Geef hem de grafiek en laat hem zelf kiezen wat hij ermee doet.
- **nl**
  - Old: De directeur presenteert morgen zijn daling aan het managementteam. Wat is het beste moment en de beste manier?
  - New: In de vergadering laat de directeur een vergelijking zien die misleidt. Er wordt vandaag niets besloten. Wat kun je het beste doen?
- **nl, twice**
  - Old: “Vandaag onder vier ogen, en hem de grafiek zelf laten brengen.”
  - New: Ik vraag hem na afloop apart en laat hem de andere maanden zien
- **nl**
  - Old: “In de vergadering zelf corrigeren, zodat iedereen het hoort.”
  - New: Ik zeg het meteen, rustig en beleefd, zodat iedereen het weet
- **nl, twice**
  - Old: “Na de vergadering een mail sturen aan de aanwezigen.”
  - New: Ik mail na afloop de betere grafiek aan iedereen die erbij was
- **nl**
  - Old: “Niets zeggen, hij merkt het wel als het misgaat.”
  - New: Ik vraag de financieel manager of zij het hem wil vertellen
- **nl**
  - Old: Onder vier ogen en vooraf kan hij bijstellen zonder verlies. In de zaal of per mail aan iedereen dwing je hem zich te verdedigen, en zwijgen laat de fout staan.
  - New: Zo kan hij het zelf rechtzetten. In de zaal of per mail aan iedereen moet hij zich verdedigen, ook als je beleefd bent. Via een ander hoort hij dat jij over hem praat. Haast is er niet, want er wordt niets besloten.
- **en**
  - Old: Speak to someone with power when they are alone, first. Start with what is right: “The fall is there, indeed.” Then set the better comparison beside it, as a question. Let them show it to the others afterwards. That way nobody loses face.\n\nThis is practice from the field, not tested in research. Ask your project lead if you are unsure whether this is part of your assignment.
  - New: Ask for a word in private, before the meeting. Start with what is right: “That is right, we are eleven points down.” Then put your comparison beside it, as a question: “May I show you the other months?” Let them show it to the rest.\n\nIf you only hear it in the meeting, wait until afterwards. If a decision is about to be made, ask: “May I add one chart?”\n\nThis comes from practice, it has not been studied. If in doubt, ask your project lead first.
- **en**
  - Old: Ask for a short word in private. Start with the fall that is there. Then ask: “May I show you the 24 months? That month last year was an outlier.” Give them the chart and let them choose how to tell it.
  - New: Ask whether they have five minutes. Start with what is right: “The eleven points are correct.” Then ask: “May I show you the 24 months? That one month last year was an outlier.” Give them the chart and let them choose what to do with it.
- **en**
  - Old: The director will present the fall to the management team tomorrow. What is the best moment and the best way?
  - New: In the meeting the director shows a comparison that misleads. Nothing is being decided today. What is the best thing to do?
- **en, twice**
  - Old: “Today in private, and let the director bring the chart.”
  - New: I ask for a word afterwards and show them the other months
- **en**
  - Old: “Correct it in the meeting itself, so everyone hears.”
  - New: I say so at once, calmly and politely, so everyone knows
- **en, twice**
  - Old: “Send a mail to everyone present after the meeting.”
  - New: I mail the better chart to everyone who was at the meeting
- **en**
  - Old: “Say nothing, it will show soon enough if things go wrong.”
  - New: I ask the finance manager if she would tell the director
- **en**
  - Old: In private and beforehand they can adjust without loss. In the room or by mail to everyone you force them to defend it, and silence leaves the mistake standing.
  - New: Then the director can put it right. In the room or by mail to everyone they have to defend it, however polite you are. Through someone else they hear that you talk about them. There is no rush, because nothing is being decided.

### B5. Minor. Titles: “board” in English, and the point of the second chart

“Board” is the thing on the wall in this subject; the directors are “senior management”. The proposal and the index need the same title. The year-to-date chart may state its point.

- **en**

  Old:

  ```js
  title: 'The comparison the board makes',
  ```

  New:

  ```js
  title: 'The comparison senior management makes',
  ```
- **en**
  - Old: the comparison the board makes.
  - New: the comparison senior management makes.
- **compare.pictures.js**

  Old:

  ```js
  L('Month and year to date', 'Per maand en het jaar tot nu toe')
  ```

  New:

  ```js
  L('Year above target, last months below', 'Jaar boven het doel, laatste maanden eronder')
  ```
- **nl**
  - Old: In de grafiek, met elke maand evenveel orders, staat per maand de waarde en daarnaast het jaar tot nu toe.
  - New: De grafiek toont het cijfer per maand en het jaar tot nu toe, met elke maand evenveel orders. De as begint bij 75.
- **en**
  - Old: In the chart, with the same number of orders each month, you see per month the value and beside it the year to date.
  - New: The chart shows the figure per month and the year to date, with the same number of orders each month. The axis starts at 75.

### B6. Minor. Straw options and small wording

In `r0` two options are never chosen in good faith. `r3` offers a list of his mistakes. The explanation of the pre-question suggests that a name comes next, while the rule for red looks for the cause in the work.

- **nl, twice**
  - Old: “De daling is er, maar vorig jaar die maand was ongewoon hoog.”
  - New: “De daling klopt, maar die ene maand vorig jaar was ongewoon hoog.”
- **nl**
  - Old: “Dat klopt niet, die daling is er in het geheel niet.”
  - New: “Dat is gewoon ruis, zo’n daling hoort bij dit cijfer.”
- **nl**
  - Old: “Laat vorig jaar maar weg, dan is het probleem opgelost.”
  - New: “Vergelijk liever met vorige maand, dat geeft een eerlijker beeld.”
- **nl**
  - Old: De daling ontkennen is onwaar, en meteen handelen doet iets tegen een uitschieter.
  - New: Dat het ruis is, weet je niet zonder de andere maanden. Vorige maand is weer maar één maand. En meteen handelen lost niets op als deze maand gewoon is.
- **nl**
  - Old: Een lijst met de fouten in zijn dia’s van dit jaar
  - New: Een uitleg over ruis en signaal, met een paar voorbeelden
- **nl**
  - Old: Een foutenlijst of de mening van anderen zet hem klem.
  - New: Een uitleg over statistiek helpt hem morgen niet, en de mening van anderen zet hem klem.
- **nl**
  - Old: Wie verantwoordelijk was, komt pas als je weet of er iets is.
  - New: Een naam zoeken helpt niet zolang je niet weet of er iets aan de hand is.
- **nl**
  - Old: dat jouw route omweg is
  - New: dat jouw route een omweg is
- **en**
  - Old: “That is not true, I see no fall in these figures.”
  - New: “That is just noise, a fall like this is part of the figure.”
- **en**
  - Old: “Just leave last year out, then the problem is solved.”
  - New: “Better compare with last month, that gives a fairer picture.”
- **en**
  - Old: Denying the fall is untrue, and acting at once does something against an outlier.
  - New: Whether it is noise you cannot know without the other months. Last month is again only one month. And acting at once solves nothing if this month is ordinary.
- **en**
  - Old: A list of the mistakes in their slides this year
  - New: An explanation of noise and signal, with a few examples
- **en**
  - Old: A list of mistakes or other people’s opinion corners them.
  - New: A lesson in statistics does not help them tomorrow, and other people’s opinion corners them.
- **en**
  - Old: Who was responsible only matters once you know there is something.
  - New: Looking for a name does not help as long as you do not know whether anything is wrong.

---

# Re-review 1 (23 Dec 2026)

Scope: the fixes between `8a5e23e3` and `89098ef6`, what they may have broken, and whether `signal` and `compare` fit together.

| Lesson | Verdict |
|---|---|
| `fair` | **Approved** |
| `regress` | **Approved after RC1** (two words); RC7 is only the README |
| `smallcounts` | **Approved after RC1 and RC5** (small) |
| `boardcompare` | **Approved after RC1 to RC4 and RC6** (small) |

All edits of the first review are in the files. Compared by script with the reviewed copy, only the reported deviations differ.

**The deviations**
- `fair` r2 "Ik zoek uit hoe het komt" / "I want to find out why": good. It no longer repeats the card ("verder kijken"), and the stem already says that the counting is the same.
- `group` "in de volgende stap" / "in the next step": good.
- `boardcompare` r4, the option "in de vergadering, rustig en beleefd": good. It is a real choice, and the explanation answers it.
- `boardcompare` r3, "met voorbeelden per maand": not good, see RC3.

**Checked.** All eight pictures at 320 px, light, nl and en: no overlap, no sideways scroll. `checkLesson`, `checkParts`, the picture, label and parity checks and `lintQuestion` give zero findings on the drafts and on a copy with all edits below. No key is clearly the longest or shortest. The full `validate.js` was not run (it does not read drafts). All lesson titles that are linked to match, in both languages. The limits of `regress.blame` were recalculated (RC7).

## Open

#### RC1. Minor. "Rondje" here, "ring" in `signal`, for the same mark

`signal` calls the mark a ring, and checklist rule 2 keeps "open circle" for something else. In this topic team B and the year to date are drawn with open circles, so "rondje" can point at the wrong thing.

- **perf.variation/compare.nl.js**
  - Old: Een rondje is het laagste team, een vierkantje het laagste van vorige week.
  - New: Een ring is het laagste team, een vierkantje het laagste van vorige week.
- **perf.variation/compare.nl.js**
  - Old: Het rondje is de slechte week.
  - New: De ring is de slechte week.
- **perf.variation/compare.nl.js**
  - Old: Het rondje is een kleine vestiging: die staan
  - New: Een ring is een kleine vestiging: die staan
- **perf.variation/compare.nl.js**
  - Old: Het rondje is dezelfde maand vorig jaar: 96.
  - New: De ring is dezelfde maand vorig jaar: 96.
- **perf.variation/compare.en.js**
  - Old: A circle is the lowest team, a square
  - New: A ring is the lowest team, a square
- **perf.variation/compare.en.js**
  - Old: The circle is the bad week.
  - New: The ring is the bad week.
- **perf.variation/compare.en.js**
  - Old: The circle is a small site: those are
  - New: A ring is a small site: those are
- **perf.variation/compare.en.js**
  - Old: The circle is the same month last year: 96.
  - New: The ring is the same month last year: 96.
- **perf.variation/compare.README.md**
  - Old: Eén vestiging ligt buiten de grenzen: het rondje.
  - New: Eén vestiging ligt buiten de grenzen: de ring.
- **perf.variation/compare.README.md**
  - Old: One site lies outside the limits: the circle.
  - New: One site lies outside the limits: the ring.

#### RC2. Minor. `boardcompare`, English: "delivery on time" is "on-time delivery" in `signal`

One KPI, one name. The legend of `boardcompare.years` goes along, in both languages, otherwise the label check fails.

- **perf.variation/compare.en.js**
  - Old: This month delivery on time is 85 percent
  - New: This month on-time delivery is 85 percent
- **perf.variation/compare.en.js**
  - Old: “Delivery on time 11 points down on last year.”
  - New: “On-time delivery 11 points down on last year.”
- **perf.variation/compare.en.js**
  - Old: “Delivery on time is at 89 this year
  - New: “On-time delivery is at 89 this year
- **perf.variation/compare.pictures.js**
  - Old: series: [s('solid', L('on time', 'op tijd'), [84, 86, 85, 83,
  - New: series: [s('solid', L('on-time delivery', 'levering op tijd'), [84, 86, 85, 83,

#### RC3. Minor. `boardcompare` r3: the option and its explanation

The explanation says "morgen", but the question has no meeting tomorrow. And "met voorbeelden per maand" sounds like the monthly figures he should bring, so the option can be defended.

- **perf.variation/compare.nl.js**
  - Old: Een uitleg over ruis en signaal, met voorbeelden per maand
  - New: Een uitleg over ruis en signaal, zodat hij het verschil ziet
- **perf.variation/compare.nl.js**
  - Old: Een uitleg over statistiek helpt hem morgen niet, en
  - New: Na een uitleg over statistiek heeft hij nog steeds geen betere vergelijking, en
- **perf.variation/compare.en.js**
  - Old: An explanation of noise and signal, with examples month by month
  - New: An explanation of noise and signal, so they see the difference
- **perf.variation/compare.en.js**
  - Old: A lesson in statistics does not help them tomorrow, and
  - New: After a lesson in statistics they still have no better comparison, and

#### RC4. Minor. `boardcompare`: "je" to a director, "u" in the rest of the subject

B4 chose "je" because the rest of the module would say "je". It does not: `culture`, and lessons in `perf.goals`, `perf.kpis` and `perf.data`, say "u" to a director. The card itself speaks about "de ander", so "je" may stay there. English does not change.

- **perf.variation/compare.nl.js**
  - Old: Vraag dan: “Mag ik je de 24 maanden laten zien?
  - New: Vraag dan: “Mag ik u de 24 maanden laten zien?
- **perf.variation/compare.nl.js**
  - Old: Heb je twee minuten?
  - New: Hebt u twee minuten?
- **perf.variation/compare.nl.js**
  - Old: Wil je die erbij laten zien? Dan hoort het team het morgen van jou.
  - New: Wilt u die erbij laten zien? Dan hoort het team het morgen van u.
- **perf.variation/compare.nl.js**
  - Old: Je dia kan blijven zoals hij is, want het jaarcijfer klopt. Deze pagina kun je er zo achter zetten.
  - New: Uw dia kan blijven zoals hij is, want het jaarcijfer klopt. Deze pagina kunt u er zo achter zetten.
- **perf.variation/compare.nl.js**
  - Old: dan heb je het antwoord bij de hand.
  - New: dan hebt u het antwoord bij de hand.
- **perf.variation/compare.nl.js**
  - Old: Jij beslist wat je laat zien.
  - New: U beslist wat u laat zien.

#### RC5. Minor. `smallcounts`, part `funnel`: East has exactly 300 orders

"Ruim driehonderd" is wrong for 45 of 300. The English is right.

- **perf.variation/compare.nl.js**
  - Old: allebei op ruim driehonderd orders.
  - New: allebei op driehonderd orders of meer.

#### RC6. Minor. `boardcompare`, part `ytd`: the axis sentence is half

Rule 16 asks for the words of `signal`.

- **perf.variation/compare.nl.js**
  - Old: De as begint bij 75. Januari
  - New: De as begint bij 75, niet bij nul. Januari
- **perf.variation/compare.en.js**
  - Old: The axis starts at 75. January
  - New: The axis starts at 75, not at zero. January

#### RC7. Minor. README: the limits of `regress.blame` come from all ten weeks

64 to 105 and 63 to 106 are the limits over weeks 1 to 10. From weeks 1 to 5 they are 68 to 104 for C and 67 to 102 for D. The bad week (74) is inside in both cases, so the chart is right.

- **perf.variation/compare.README.md**
  - Old: inside the limits from weeks 1 to 5 (about 64 to 105 for C, 63 to 106 for D)
  - New: inside the limits from all ten weeks (about 64 to 105 for C, 63 to 106 for D), and also inside those from weeks 1 to 5 (68 to 104 and 67 to 102)

