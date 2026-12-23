# Review: practice test perf.data (42 items, nl and en)

23 Dec 2026. Draft at commit fb94f354, read against section 5 of the proposal, CLAUDE.md, the writing checklist, the question standard, the notes for chart tests and the sixteen Dutch lessons.

**Verdict: changes needed, then ready to wire.** Every key is right and the build is careful. The weak spot is originality: five items bring back a lesson question or a term card. 15 Important, 12 Minor. With all edits the bank has 43 items.

**How I checked.** I answered the 38 choice, gap and order items from shuffled options before opening the keys, the chart items from the picture: all 38 agree with the key. The four match items show their solution in the file, so I could only check those afterwards; they are right. I read the lesson questions and the four other banks in Dutch. All item and chart edits below were applied together to a copy (not the two blueprint lines at the end): the author's script gives 0 errors, 0 lint findings, the same shape in nl and en, and still the warning that there is no `num` item. All nine chart items were rendered at 320 px in nl and en, light and dark: no overlap, no sideways scroll. I looked at the author's nine in Dutch, light and dark, and at mine in Dutch light and English dark. Not done: the items inside the app, `npm test`, `validate.js`.

**How to read the edits.** Quotation marks around a text are only delimiters; where an option is spoken, it keeps its own “ ” (once). “(key)” means the text occurs in `options` and in `answer` or `answers`; replace both. “New” means that the text replaces the whole field. Items keep their id, because the bank has never been live. The copy with everything applied is in `/tmp/claude-0/s/442179695426/scratchpad/review-data-bank/draft/`, but that folder is temporary; this file is the record.

## The points asked about

| Point | Judgement |
|---|---|
| Dutch key second longest in 14 of 26 | Real as a count (chance gives 6 or 7), hardly usable: in only 3 of the 14 does the key differ by 8 or more characters from both neighbours in length, and on a phone the rest look alike. English does not have it. After the edits the ranks are 8, 9, 6 and 4 (of 27) in Dutch and 6, 8, 8 and 5 in English. No separate action. |
| b41 with `blindspot#r2` | New enough, but replaced by the break item (I6). |
| b20 with `ratings#r1` | Not new enough (I4). |
| Missed by the author | b18 (I1), b40 (I2), b35 (I3), b34 (I5). |
| The other banks | No item returns. b13 and `pm.measure` b32 share the top reason in a list, but that one asks for the sign, this one for the effect. |
| `close` | b10 and b26: the lesson accepts them. b27 does not hold (I9). |
| b41 without a break mark | Right: rule 15 says so. Its title does name the switch. Both points lapse with I6. |
| b35 without units and values | The legend is the whole answer (I3). |
| b12, “noise averages out” | The idea is right, the wording and the values are not (I7). |
| The break on a line | Can be built (I6). |
| b1 and b34 | b1 is fine as Basis with better words (M1). b34 is empty (I5). |
| No item with a number | One is worth having: the median of five unsorted values (I5). A second would test arithmetic. |
| Charts b32, b33, b36, b38 | Readable in light and dark, and they do not give the answer away. In b33 the dot at 10 lies on the line, which fits “10 days or less”. The sums in b38 are right (82 and 76). |

**Coverage.** Each topic and level has items on what it newly teaches. Taught and never tested:
- `ratings`, who did not answer: added (I15).
- `corrections`, “pas het even aan”, and the visible trace. The lesson itself asks about both.
- `reconcile`, which source leads for which decision.
- `extract`, comparing the total with a number people know.
- `method`, as precise as needed; `burden`, what people fear.
- `goodenough`, questions for the engineer; `mix`, percentiles cannot be averaged.

That is acceptable for 43 items. If the bank grows, start with “pas het even aan” and the leading source: those are what a consultant meets on site.

## Important

### I1. b18 is `goodenough#c2` again
`c2`: 20 job sheets checked, no error, what do you say? Its traps are “proven, checking can stop” and “twenty says nothing, do the whole pile”. b18 has 20 job sheets, no error and the same two traps. The key repeats the card (“Loot 20 regels, pak niet de bovenste”), and “so he can stop” is not an objection at all. The new item applies the idea to a group that selected itself.

- nl q, new: “Een collega wil weten of de adressen in het klantbestand kloppen. Hij vraagt het na bij 30 klanten die die dag zelf belden. Alle 30 kloppen. Wat is het zwakke punt?”
- nl options, in this order:
  1. “Dertig is te weinig: hij had er van deze groep honderd moeten vragen”
  2. “Wie zelf belt, heeft vaker een bijgewerkt adres dan de rest” **(key)**
  3. “Vragen is te grof: een brief laat beter zien of een adres klopt”
  4. “Nul fouten is verdacht: hij heeft waarschijnlijk niet goed doorgevraagd”
- nl why, new: “De 30 zijn niet geloot: ze belden zelf. Juist stille klanten met een oud adres mist hij zo. Meer van dezelfde groep lost dat niet op; loten geeft elke klant een kans.”
- en q, new: “A colleague wants to know whether the addresses in the customer file are right. He asks 30 customers who happened to phone in that day. All 30 are right. What is the weak spot?”
- en options, in this order:
  1. “Thirty is too few: he should have asked a hundred from this group”
  2. “People who phone in have an up-to-date address more often than others” **(key)**
  3. “Asking is too rough: a letter shows better whether an address is right”
  4. “Finding nothing is suspicious: he probably did not ask well enough”
- en why, new: “The 30 were not drawn by lot: they phoned in themselves. Quiet customers with an old address are the ones he misses. More from the same group does not solve that; drawing lots gives each customer a chance.”

### I2. b40 is `mix#r1` again
`r1` asks what you request when a total moves: share and count per kind, both periods. That is b40’s key, and “last year’s total” and “a new target” are its traps too. Passwords and software at a service desk are the lesson’s own faded example. The new item uses the mix to compare two branches, which no lesson question does. (North 138 of 150 planned and 24 of 50 urgent; South 48 of 50 and 84 of 150: 81 and 66 percent.)

- nl q, new: “Vestiging Noord haalt in totaal 81 procent op tijd, Zuid 66. De directeur wil dat Zuid van Noord leert. De grafiek splitst het op in twee soorten werk. Wat zeg je?”
- nl options, in this order:
  1. “Eerder andersom: per soort doet Zuid het beter, ook al is het totaal lager.” **(key)**
  2. “Goed idee: Noord heeft het hoogste totaal, dus daar werken ze beter.”
  3. “Dan klopt er een totaal niet: wie per soort beter is, wint ook in totaal.”
  4. “Neem per vestiging het gemiddelde van de twee soorten als totaal.”
- nl why, new: “In beide soorten ligt Zuid hoger. Toch kan het totaal lager zijn, als Zuid veel meer spoedwerk heeft, dat vaker te laat is. Vraag dus de aantallen per soort op. Middelen doet alsof beide soorten even groot zijn.”
- en q, new: “The North branch has 81 percent on time in total, South 66. The director wants South to learn from North. The chart splits it into two kinds of work. What do you say?”
- en options, in this order:
  1. “More the other way round: per kind South does better, despite its total.” **(key)**
  2. “Good idea: North has the highest total, so they work better there.”
  3. “Then a total is wrong: whoever wins per kind also wins in total.”
  4. “Take the average of the two kinds as the total for a branch.”
- en why, new: “South is higher for both kinds. Its total can still be lower if South has far more urgent work, which is late more often. So ask for the counts per kind. Averaging pretends that both kinds are equally large.”
- nl and en: `chart` becomes `'perf.data.test.branches'`
- `bank.pictures.js`: replace `helpdesk` by:
```js
  // b40: South is better for both kinds, North has the higher total (162 of 200 against 132 of 200)
  'perf.data.test.branches': {
    kind: 'chart', type: 'bars', title: L('On time per kind of work', 'Op tijd per soort werk'),
    x: { labels: [L('planned', 'gepland'), L('urgent', 'spoed')] }, axis: { min: 0, max: 100, step: 25, unit: L('% on time', '% op tijd') },
    series: [s('light', L('North', 'Noord'), [92, 48]), s('solid', L('South', 'Zuid'), [96, 56])],
  },
```

### I3. b35 is the `summary` pre question in pictures
The pre question and `r0` both ask which figure answers “do we keep our promise?”: the share on time. In b35 the learner only has to find “% op tijd” in the legend, so the missing units and values do not matter: the chart is not read. The new item shows the cases, as the proposal asked (“which picture of the cases”). The branch with the fastest average is the trap, and the legend is the same for all four panels.

- nl q, new: “Vier filialen beloven levering binnen 10 dagen. Filiaal C levert gemiddeld het snelst, in 6 dagen. Welk filiaal hield zich het best aan de belofte?”
- nl answer: “B” → “D”
- nl why, new: “Bij D kwamen alle acht leveringen binnen 10 dagen, al is het gemiddelde daar het hoogst. C is gemiddeld het snelst, maar daar wachtte één klant 24 dagen. Een belofte gaat over elke order, niet over het gemiddelde.”
- en q, new: “Four branches promise delivery within 10 days. On average branch C delivers fastest, in 6 days. Which branch kept to the promise best?”
- en answer: “B” → “D”
- en why, new: “At D all eight deliveries came within 10 days, although its average is the highest. C is fastest on average, but one customer there waited 24 days. A promise is about each order, not about the average.”
- `bank.pictures.js`: add `const delivery = L('one delivery', 'één levering');`, remove `col`, `d20` and `n100` (no longer used), and replace the chart:
```js
  // b35: the promise is kept best where the average is highest
  'perf.data.test.promise': {
    kind: 'chart', small: true, type: 'dots', title: L('Days per delivery, four branches', 'Dagen per levering, vier filialen'),
    axis: { min: 0, max: 30, step: 10 }, refs: promise,
    panels: [
      dots('A', delivery, [3, 3, 4, 4, 5, 12, 12, 13]),
      dots('B', delivery, [3, 4, 5, 5, 6, 12, 13, 13]),
      dots('C', delivery, [2, 3, 3, 3, 4, 4, 5, 24]),
      dots('D', delivery, [7, 7, 8, 8, 8, 8, 8, 8]),
    ],
  },
```

### I4. b20 is too close to `ratings#r1`
`r1`: a 4 and a 2, same line, same morning, so sharpen the description. b20 has the same 4 and 2, the same morning and the same conclusion. The chart adds only finding the row. The new version keeps the chart type and asks what the difference does to a decision, which is Expert.

- nl q, new: “Twee beoordelaars scoorden dezelfde ochtend vier afdelingen. De directie wil de afdeling met de laagste score extra hulp geven. Wat raad je aan?”
- nl options, in this order:
  1. “Nog niet kiezen: wie onderaan staat, hangt af van wie er scoorde” **(key)**
  2. “De scores van B volgen, want die is over het geheel strenger”
  3. “De hulp verdelen over Spuiterij en Inpak, want beide kregen een 2”
  4. “Het gemiddelde nemen: dan staan er drie gelijk en is hulp niet nodig”
- nl why, new: “Bij A staat Spuiterij onderaan, bij B Inpak, en de ander geeft diezelfde afdeling een 4. De score zegt daar dus vooral wie er keek. Een gemiddelde verstopt dat verschil. B is niet strenger: alleen op andere plekken.”
- en q, new: “Two assessors scored four areas on the same morning. Senior management wants to give extra help to the area with the lowest score. What do you advise?”
- en options, in this order:
  1. “Do not choose yet: which area comes last depends on who scored it” **(key)**
  2. “Go by the scores of B, who is the stricter of the two overall”
  3. “Split the help between Painting and Packing, as both of them got a 2”
  4. “Take the average: three areas then come out equal and need no help”
- en why, new: “With A, Painting comes last; with B it is Packing, and the other assessor gives that same area a 4. So there the score mostly tells you who looked. An average hides that gap. B is not stricter, only in different places.”
- `bank.pictures.js`, `assessors`: assessor A `[4, 3, 4, 2]` → `[4, 2, 4, 3]`, assessor B `[4, 3, 2, 2]` → `[4, 4, 2, 3]`; the comment above it becomes `// b20: two assessors who put a different area last`

### I5. b34 is a term card
“The middle value in order” is the definition on the `average` term card, and terms may not return in a test. It is also empty: the stem gives the definition. The replacement is the one basic one-step item worth having: people forget to sort, or take the average or the midpoint. Still a gap with a word bank, so nothing is typed. This is 1 of the 2 calculation items allowed.

- nl q, new: “Kies het getal dat past.”
- nl text, new: “Vijf reparaties duurden 4, 9, 30, 5 en 2 dagen. De mediaan is ___ dagen.”
- nl accept: `["5"]`
- nl choices: `["5","10","16","30"]`
- nl why, new: “Zet ze eerst op volgorde: 2, 4, 5, 9, 30. De middelste is 5. Zonder sorteren kom je op 30 uit. 10 is het gemiddelde en 16 ligt halverwege de kortste en de langste.”
- en q, new: “Pick the number that fits.”
- en text, new: “Five repairs took 4, 9, 30, 5 and 2 days. The median is ___ days.”
- en accept: `["5"]`
- en choices: `["5","10","16","30"]`
- en why, new: “First put them in order: 2, 4, 5, 9, 30. The middle one is 5. Without sorting you end up at 30. 10 is the average and 16 lies halfway between the shortest and the longest.”
- nl and en: `accept` becomes `["5"]`; the item stays a gap at Basis

### I6. b41: new enough, but the break item can be built and is better
b41 passes: `r2` asks for the average, b41 supplies it and the answer changes. But the story is the same (July, down to 9 days, “de rekenwijze”). The proposal’s item works with two lines: the board, and the average recalculated for each month. They coincide until the switch. The largest fall comes earlier and is real, so nobody can simply pick the biggest step. It tests what b41 tests and also finding the moment. No break mark is needed: placing it is the question.

- nl q, new: “Dit bord wisselde één keer van gemiddelde naar mediaan, maar niemand schreef op wanneer. Jij rekende het gemiddelde voor elke maand na. Waar hoort de breuk op het bord?”
- nl options, in this order:
  1. “Tussen mei en juni, want daar zakt het bord het verst”
  2. “Tussen juli en augustus, want daar gaan de lijnen uit elkaar” **(key)**
  3. “Tussen augustus en september, want daar staat het bord het laagst”
  4. “Tussen juni en juli, want zo’n wissel valt vaak op een half jaar”
- nl why, new: “Tot en met juli vallen de lijnen samen: het bord toont het gemiddelde. Vanaf augustus ligt het bord lager, dus daar begint de mediaan. De daling in juni zie je in beide lijnen: die komt niet door de rekenwijze.”
- en q, new: “This board switched once from the average to the median, but nobody wrote down when. You recalculated the average for each month. Where does the break belong on the board?”
- en options, in this order:
  1. “Between May and June, as that is where the board falls furthest”
  2. “Between July and August, as that is where the lines part” **(key)**
  3. “Between August and September, where the board is at its lowest”
  4. “Between June and July, as a switch often comes at mid-year”
- en why, new: “Up to July the lines coincide: the board shows the average. From August the board is lower, so that is where the median starts. The fall in June shows in both lines: it does not come from the calculation.”
- nl and en: `chart` becomes `'perf.data.test.switch'`
- `bank.pictures.js`: replace `bothdrop` by:
```js
  // b41: board and recalculated average coincide up to July; the fall in June is in both
  'perf.data.test.switch': {
    kind: 'chart', type: 'line', title: L('Lead time per month', 'Doorlooptijd per maand'),
    x: { labels: months }, axis: { min: 0, max: 25, step: 5, unit: days },
    series: [
      s('outline', L('average, recalculated', 'gemiddelde, nagerekend'), [20, 19, 20, 14, 14, 15, 14, 15]),
      s('solid', L('on the board', 'op het bord'), [20, 19, 20, 14, 14, 9, 8, 9]),
    ],
  },
```

### I7. b12: the wording is not right
B already averages exactly 20, so “comes out at 20 with many more” is not about more data; adding up is enough. More data also brings an average closer, not to 20. In the Dutch, “als je” makes the learner the one who notes. B now averages 21 with noise on both sides, and the question asks who gains from more.

- nl q, new: “Vier operators noteerden elk zeven omstellingen die in werkelijkheid 20 minuten duurden. Bij wie wordt het gemiddelde beter als hij op dezelfde manier veel meer noteert?”
- nl why, new: “Bij B liggen de waarden aan beide kanten van 20. Dat is ruis, en bij veel meer omstellingen valt die grotendeels weg. A noteert steeds te weinig, C en D steeds te veel: meer van hetzelfde houdt die afwijking.”
- en q, new: “Four operators each wrote down seven changeovers that really took 20 minutes. Whose average gets better if they write down many more in the same way?”
- en why, new: “At B the values lie on both sides of 20. That is noise, and with many more changeovers it largely cancels out. A always writes down too little, C and D always too much: more of the same keeps that bias.”
- `bank.pictures.js`, `writers`, panel B: `[16, 18, 19, 20, 21, 22, 24]` → `[15, 17, 18, 22, 23, 24, 28]`

### I8. b33: the fourth option can be defended
Without the quote of 33 the other nine average 7.4 days, and four of the nine took longer: “about half”. So “right, but only once you leave out the longest” holds. The new option is a true sentence from the lesson that does not fit here, because the chart does show the quotes.

- nl option 4: “Klopt, maar pas als je de dagen van de langste offerte niet meer meetelt.” → “Dat weet je niet: aan een gemiddelde zie je de losse offertes niet.”
- nl why, new: “Negen offertes duurden 10 dagen of korter; alleen die van 33 duurde langer. Het gemiddelde is niet de middelste waarde: een uitschieter trekt het mee. Aan het gemiddelde alleen zie je dat niet, aan deze stippen wel.”
- en option 4: “Right, but only once you take the longest quote out of the list first.” → “You cannot tell: an average does not show the separate quotes.”
- en why, new: “Nine quotes took 10 days or less; only the one of 33 took longer. The average is not the middle value: an outlier pulls it along. The average alone does not show that, but these dots do.”

### I9. b27: the `close` contradicts the lesson
The app would show “match right away” as “Ook verdedigbaar”. The lesson says to set definition, period and filter alike first, and an order question there puts that step before matching. Matching at once is workable in practice, so it cannot become a plain wrong option either. Make the item `mc` and replace that option. “Het halve verschil” also has no basis.

- nl q, new: “Verkoop telt 120 orders in mei, expeditie 135. Verkoop telt op besteldatum, expeditie op verzenddatum. Wat doe je eerst?”
- nl option 2 (was close): “Meteen op ordernummer koppelen en per verschil de datums nakijken” → “De 15 extra orders bij expeditie opzoeken en uit de telling halen”
- nl why, new: “Zolang de lijsten op een andere datum tellen, vergelijk je twee verschillende dingen. Pas als datum en periode gelijk staan, heeft koppelen zin. En 15 is alleen het nettoverschil: er kunnen in beide lijsten orders ontbreken.”
- en q, new: “Sales counts 120 orders in May, dispatch 135. Sales counts by order date, dispatch by date of shipping. What do you do first?”
- en option 2 (was close): “Match on order number right away and check the dates for the gaps” → “Look up the 15 extra orders at dispatch and take them out of the count”
- en why, new: “While the lists count by different dates, you are comparing two different things. Matching only makes sense once date and period are the same. And 15 is only the net gap: orders may be missing from either list.”
- nl and en: remove `kind` and `close` (becomes mc)

### I10. b29: a gas smell is danger first
The key treats it as a puzzle in the data. The house rule is: danger goes to the supervisor on the floor, at once. The key must first make sure that someone acted.

- nl option 4 (key): “Die ene melding toch tot op de bodem uitzoeken” → “Nu meteen de leidinggevende vragen of de gaslucht is opgepakt”
- nl why, new: “Een gaslucht kan gevaar zijn, dus eerst zeker weten dat er iemand op af is. Daarna zoek je uit waarom de melding in één lijst ontbreekt. De grens gaat over aantallen, niet over wat er in dat ene geval kan gebeuren.”
- en option 4 (key): “Still get to the bottom of that one report” → “Ask the supervisor now whether the gas smell was dealt with”
- en why, new: “A smell of gas can be dangerous, so first make sure that someone has gone to it. Then find out why the report is missing from one list. The limit is about counts, not about what could happen in that one case.”

### I11. b31: the key is a sentence from the lesson, and the only kind one
The `corrections` example says: “Zeg erbij dat het hem beschermt: als iemand twijfelt, kan hij laten zien wat er is gebeurd.” The key says the same words. The other three dismiss him, so tone alone finds it. One wrong option is now friendly too.

- nl option 1 (key): “Het beschermt je ook: bij twijfel kun je laten zien wat er gebeurd is.” → “Vraagt straks iemand waarom het getal anders is, dan sta je niet alleen.”
- nl option 4: “Dan wijzigen we na het weekoverleg niets meer, ook niet na controle.” → “Jou vertrouw ik wel, dus bij jou slaan we die controle gewoon over.”
- nl why, new: “Wie zelf op een cijfer wordt beoordeeld en het alleen kan aanpassen, staat bij elke twijfel zwak. Een tweede paar ogen en een zichtbaar spoor zijn zijn bewijs. De controle overslaan is aardig bedoeld, maar neemt hem die steun af.”
- en option 1 (key): “It protects you too: if there is doubt you can show what happened.” → “If someone asks later why the figure changed, you will not stand alone.”
- en option 4: “Then we change nothing after the weekly meeting, checked or not.” → “I do trust you, so in your case we can simply skip that second check.”
- en why, new: “Someone judged on a figure who can change it alone stands weak at the first doubt. A second pair of eyes and a visible trace are his evidence. Skipping the check is meant kindly, but takes that support away.”

### I12. b5: a wrong option can be defended, and the explanation names another one
“Slechte planning van het werk” points to a planner, so it meets the rule. The explanation rejects “Organisatie”, which is not an option. Use the word that the explanation uses.

- nl option 2: “Slechte planning van het werk” → “Problemen in de organisatie”
- en option 2: “Poor planning of the work” → “Problems in the organisation”

### I13. b24: “alle” answers the question
“Alle reparaties” can mean cancelled and open ones too, so a careful reader finds nothing missing. The Dutch key is also the longest option by 13 percent. One wrong option becomes a field that people do ask for but that the lesson leaves out.

- nl q, new: “Je mailt de planner: “Stuur me vrijdag de reparaties die van april tot en met juni zijn gemeld, met ordernummer, machine en kosten.” Wat ontbreekt?”
- nl option 1 (key): “Wat erin en eruit gaat, zoals geannuleerde en nog open orders” → “Of geannuleerde en nog open reparaties meetellen”
- nl option 4: “De dag waarop je het bestand uiterlijk nodig hebt” → “De namen van de monteurs die de reparaties deden”
- nl why, new: “Periode, telmoment (gemeld), kolommen en deadline staan erin. Over filters zeg je niets, dus de planner moet raden of geannuleerde en open reparaties meetellen. Namen laat je weg als je er niets mee doet.”
- en q, new: “You mail the planner: “Please send me on Friday the repairs reported from April to June, with order number, machine and cost.” What is missing?”
- en option 1 (key): “What goes in and out, such as cancelled or open orders” → “Whether cancelled and open repairs count as well”
- en option 4: “The day by which you need the file at the latest” → “The names of the technicians who did the repairs”
- en why, new: “Period, counting date (reported), columns and deadline are in there. You say nothing about filters, so the planner has to guess whether cancelled and open repairs count. Names you leave out if you do nothing with them.”

### I14. b23: “the one late call” is not given
99.6 percent does not say how many calls were late. Three options and the explanation speak of one. The third option is also half as long again as the others.

- nl options, in this order:
  1. “Het rapport telt verkeerd, want het cijfer op het bord is het officiële”
  2. “Het systeem heeft de late oproepen gewist toen het rapport werd gemaakt”
  3. “De late oproepen staan niet in het systeem, want ze zijn niet geboekt”
  4. “Het bord rondt af, en daardoor lijkt het of er niets te laat was” **(key)**
- nl why, new: “Ook bij de laatste stap verandert er iets: 99,6 wordt op het bord 100. In het rapport zie je nog dat er oproepen te laat waren, dus die zijn wel geboekt en bewaard.”
- en options, in this order:
  1. “The report counts wrongly, as the figure on the board is the official one”
  2. “The system wiped the late calls at the moment the report was made”
  3. “The late calls are not in the system, as they were not recorded”
  4. “The board rounds off, which makes it look as if nothing was late” **(key)**
- en why, new: “The last step changes something too: 99.6 becomes 100 on the board. The report still shows that some calls were late, so they were recorded and stored.”

### I15. Who did not answer is taught at Expert and never tested
A whole part of `ratings` is about response. Add b43 after b21; `trust` becomes 2/3/3/3 and the bank 43 items. The lesson asks about an 80 percent response; here the lower response is the better one, which is the harder half of the idea.

nl:
```js
    q('b43', 'trust', 4, 'ratings', "Een lage respons (het deel dat invulde) maakt een uitkomst niet vanzelf vertekend, een hogere sluit vertekening niet uit.", {
      q: "Twee fabrieken vroegen hun mensen naar de werksfeer. In A vulde 40 procent in, van elke groep ongeveer een even groot deel. In B 75 procent, maar bijna geen uitzendkrachten. Wat kun je zeggen?",
      options: [
        "“B geeft het beste beeld, want daar vulden verreweg de meesten in.”",
        "“A is niet te gebruiken, want minder dan de helft vulde daar in.”",
        "“A klopt zeker, want daar zijn de groepen gelijk vertegenwoordigd.”",
        "“Bij B mist een groep die anders kan denken, al is de respons hoger.”",
      ],
      answer: "“Bij B mist een groep die anders kan denken, al is de respons hoger.”",
      why: "Een hoge respons helpt weinig als juist één groep zwijgt. Bij A is een scheef beeld minder waarschijnlijk, maar zeker is het niet: ook binnen een groep kan wie zweeg er anders over denken.",
    }),
```
en:
```js
    q('b43', 'trust', 4, 'ratings', "A low response rate (the share who filled it in) does not by itself bias a result, and a higher one does not rule bias out.", {
      q: "Two plants asked their people about the working atmosphere. In A 40 percent answered, about the same share of each group. In B 75 percent, but hardly any temporary workers. What can you say?",
      options: [
        "“B gives the best picture, as by far the most people answered there.”",
        "“A cannot be used, because fewer than half of the people answered.”",
        "“A is surely right, as the groups there are represented equally.”",
        "“B lacks a group that may think differently, though more answered.”",
      ],
      answer: "“B lacks a group that may think differently, though more answered.”",
      why: "A high response helps little if one particular group stays silent. At A a skewed picture is less likely, but not ruled out: within a group, too, those who kept quiet may see it differently.",
    }),
```

## Minor

**M1. b1.** Fine for Basis, but “score” and “prijs” are fillers. With these words the learner must think about which field gives the week.
- nl choices: `["datum","klant","oorzaak","duur"]`
- nl why, new: “Per week tellen lukt alleen als bij elk geval staat wanneer het was. Welk geval en wat er kapot was staan er al; een klant of een duur zegt niet in welke week het viel.”
- en choices: `["date","customer","cause","duration"]`
- en why, new: “You can only count per week if each case says when it was. Which case and what was broken are there already; a customer or a duration does not say which week it fell in.”

**M2. b2.** Three options contradict the stem: a weekly count obviously keeps the weekly count. As questions they need thought.
- nl q, new: “Een magazijn noteert nu elke pickfout apart. De chef wil voortaan alleen het aantal per week: “minder typen, zelfde informatie”. Welke vraag kun je straks niet meer beantwoorden?”
- nl options, in this order:
  1. “Hoeveel fouten maakten we samen in de eerste tien weken?”
  2. “Zijn er deze week meer fouten gemaakt dan in de week ervoor?”
  3. “Gaat het vooral mis bij artikelen die op elkaar lijken?” **(key)**
  4. “Zijn er per week minder fouten sinds we de stellingen verplaatsten?”
- nl why, new: “Weektotalen kun je optellen en vergelijken, dus drie vragen houden een antwoord. Bij welk artikel het misging, staat alleen in de losse regels, en uit een weektotaal komt dat nooit terug.”
- en q, new: “A warehouse now records each picking error separately. The chief wants to keep only the weekly count: “less typing, same information”. Which question can you no longer answer after that?”
- en options, in this order:
  1. “How many errors did we make in the first ten weeks together?”
  2. “Were there more errors this week than in the week before?”
  3. “Does it mostly go wrong with items that look alike?” **(key)**
  4. “Are there fewer errors per week since we moved the racks?”
- en why, new: “You can add up and compare weekly totals, so three questions keep an answer. Which item it went wrong with is only in the single records, and a weekly total never gives that back.”

**M3. b7.** “Extra controlewerk aan het eind van de week met leveringen” is not natural Dutch, and the English says something else.
- nl option 4: “Je krijgt extra controlewerk aan het eind van de week met leveringen” → “Je telt leveringen dubbel, omdat de weken in elkaar overlopen”
- en option 4: “You get more work on Fridays, because the week is full by then” → “You count some deliveries twice, as the weeks run into each other”

**M4. b8.** Only the two wrong options start with “Welke”. The word “ongeveer” also stands in the wrong place in Dutch.
- nl option 1 (key): “Hoe vaak komt een aanvraag ongeveer onvolledig binnen?” → “Hoe vaak ongeveer komt een aanvraag onvolledig binnen?”
- nl option 5 (key): “Wat zijn de vaakst voorkomende redenen om terug te bellen?” → “Welke reden om terug te bellen komt het vaakst voor?”
- en option 5 (key): “What are the most common reasons for calling back?” → “Which reason for calling back comes up most often?”

**M5. b11.** The first option is padded (English 102 characters against 74 for the key).
- nl option 1: “Een lijst die eenmaal is ingevoerd, mag pas na de eerstvolgende externe audit weer verdwijnen” → “Een lijst die eenmaal is ingevoerd, blijft tot de volgende externe audit”
- en option 1: “A sheet that has once been brought in may not disappear before the next external audit has taken place” → “A sheet that has been brought in has to stay until the next external audit”

**M6. b16.** The key is the shortest option and copies the card (“ook eens de nachtdienst of een drukke dag”).
- nl option 4 (key): “Kijk ook eens op een drukke dag en tijdens een late dienst” → “Herhaal de controle als het vol staat en de ploegen net wisselen”
- en option 4 (key): “Also check on a busy day and during a late shift” → “Repeat the check when the place is full and crews change over”

**M7. b19.** “Die mogelijke fout” refers back to the step before, so grammar gives the order.
- nl step 2: “Die mogelijke fout naast de grens van het besluit leggen” → “De mogelijke fout naast de grens van het besluit leggen”
- en step 2: “Set that possible error next to the limit of the decision” → “Set the possible error next to the limit of the decision”

**M8. b21.** “Choose their own inspector” is the lesson’s own bad example; nobody taps it.
- nl option 4: “Keukenchefs die zelf hun controleur mogen kiezen” → “Een beloning voor de keukens die het doel halen”
- nl why, new: “Een score is een oordeel. Als doel werkt hij pas als beoordelaars het eens zijn, de omschrijving vaststaat en er iets telbaars naast staat. Een beloning maakt het juist aantrekkelijker om op de score te sturen.”
- en option 4: “Head chefs who may choose their own inspector” → “A reward for the kitchens that reach the target”
- en why, new: “A score is a judgement. It only works as a target once scorers agree, the description is fixed and something countable stands beside it. A reward makes it more tempting to play the score.”

**M9. b22.** “Selectie”, “Excel” and “maandoverzicht” are the words of the term cards. The case is new, the clues are not.
- nl q, new: “In een ziekenhuis typt een verpleegkundige een incident in het meldsysteem. Een adviseur haalt er alleen de valincidenten uit. De afdeling ziet daarna hoeveel het er per week waren. Koppel de woorden.”
- nl pairs: “Bron” with “Het meldsysteem”; “Uitdraai” with “Het bestand met alleen de valincidenten”; “Rapport” with “Het blad met het aantal per week”
- en q, new: “At a hospital a nurse types an incident into the reporting system. An adviser takes only the falls out of it. The ward then sees how many there were per week. Match the words.”
- en pairs: “Source” with “The reporting system”; “Extract” with “The file with only the falls”; “Report” with “The sheet with the number per week”

**M10. b30.** “The manager judged on it decides on his own” is the lesson’s bad example. The new option is what people really propose.
- nl option 4: “Dat de chef die erop beoordeeld wordt zelf beslist” → “Dat je een kleine wijziging niet hoeft te melden”
- en option 4: “That the manager judged on it decides on his own” → “That a small change does not need to be reported”

**M11. b37.** The card with another number, and “90 percent of 18 days” tempts nobody. The new version tests the usual misreading. The explanation stays.
- nl q, new: “Een kliniek meldt: het 90e percentiel van de wachttijd is 18 dagen. De directeur zegt: “Dus na 18 dagen is iedereen geholpen.” Wat zeg je?”
- nl options, in this order:
  1. “Klopt: 18 dagen is de langste wachttijd die er is voorgekomen.”
  2. “Nee: 18 dagen is het gemiddelde, dus de helft wachtte langer.”
  3. “Niet iedereen: één op de tien wachtte langer, hoe lang weten we niet.” **(key)**
  4. “Nee: negen van de tien patiënten wachtten langer dan 18 dagen.”
- en q, new: “A clinic reports: the 90th percentile of the waiting time is 18 days. The director says: “So after 18 days everyone has been seen.” What do you say?”
- en options, in this order:
  1. “Right: 18 days is the longest waiting time that occurred.”
  2. “No: 18 days is the average, so half of them waited longer.”
  3. “Not everyone: one in ten waited longer, how long we do not know.” **(key)**
  4. “No: nine out of ten patients waited longer than 18 days.”

**M12. b42.** “De drie ergste” tells how many to tap, and the colour of a cupboard tempts nobody. The loudest customer does.
- nl q, new: “Onder het maandcijfer van een netbeheerder komen de ergste gevallen te staan. Welke horen daarbij? Kies alle juiste.”
- nl option 4: “Een klacht van een klant over de kleur van een meterkast” → “Een storing van 20 minuten waar een klant boos over mailde”
- nl why, new: “De ergste gevallen zijn die met de grootste gevolgen of de langste duur. Net over de streeftijd raakt niemand zwaar, en de klant die het hardst klaagt, is niet vanzelf het ergst getroffen.”
- en q, new: “A grid operator puts the worst cases under its monthly figure. Which ones belong there? Choose all that apply.”
- en option 4: “A customer’s complaint about the colour of a meter cupboard” → “A 20-minute fault that a customer sent an angry mail about”
- en why, new: “The worst cases are those with the largest consequences or the longest duration. Just past the target hurts nobody much, and the customer who complains loudest is not by that fact the worst hit.”

## For the integrator

- `bank.blueprint.js`: `trust` level 4 gets one more aim and trap, `shape` level 4 another aim.
  - trust 4, aim nl: “Een score lezen als oordeel: zien waar beoordelaars uiteenlopen, wie niet antwoordde en wanneer een score een doel mag worden.” en: “Read a score as a judgement: see where assessors differ, who did not answer and when a score may become a target.”
  - trust 4, extra trap nl: “Een hogere respons geeft vanzelf een beter beeld”. en: “A higher response gives a better picture by itself”.
  - shape 4, aim nl: “Aanwijzen waar een samenvatting is gewisseld, dat van een echte verandering onderscheiden en de ergste gevallen aanwijzen.” en: “Point out where a summary was switched, tell that from a real change and point out the worst cases.”
- `bank.README.md`: 43 items, `trust` 2/3/3/3 = 11, kinds 28 mc, 2 best, 6 select-all, 4 match, 1 order, 2 gap; one calculation item (b34); right-answer positions 6, 9, 7, 8; the chart table for b20, b35, b40 and b41 (now 3 choose, 4 read, 1 repair, 1 put together, with b41 as the repair); the rows on b18, b20, b35, b40 and b41 in the list of closest pairs; doubts 1 to 4 and 6 to 8 lapse.
- The proposal says 42 items. b43 makes it 43. To stay at 42, leave b43 out and accept the gap.
- When you wire the bank, the validator will keep warning that there is no `num` item. That is fine: b34 is a number, but one you tap.
- The bank does not say that its cases are made up; only a code comment does. The review of `perf.variation` asked for one line on the test screen; it is needed here too.

## Re-review 1 (commit b790ddd6)

23 Dec 2026. Changed and new items only.

**Verdict: changes needed, small. 2 Important, 2 Minor. After these edits the bank is ready to wire.** All 15 Important and 12 Minor findings of the first review are solved in nl and en, the blueprint lines included. The four deviations are right:

- b29 option 2 now also goes to the supervisor, so the key is not the only option that does.
- The new quotes of b20 and b35 are card sentences in `ratings` and `summary`, and they fit what the items now ask.
- The counts are right (43 items, the split, the kinds, key positions 6, 9, 7, 8, Dutch length ranks 8, 8, 7, 4 of 27, 7 of 9 charts in `shape`).

**b29 is safe for a junior consultant:** ask the supervisor now. It does not send the learner to investigate or to decide anything about the gas. No change.

**Replacements against the lessons.** The nearest is b43: its rule (who did not answer, and would they think differently) is that of `ratings` recall 4 (the 80 percent survey) and of the night crew pair in practice 2. It asks a new thing, a comparison where the higher response is the weaker one, and the lesson has only this one idea on response. Accepted. b18, b20, b35, b40 and b41 do not bring a lesson question back.

**Blind answers.** b1 datum; b2 look-alike items; b5 linen, late check-out, repair; b7 same run; b8 how often incomplete, time between desk and result, reason for calling back; b11 process owner; b12 B; b16 busy and crews change; b18 who phones in; b19 missing, limit, propose, owner decides; b20 do not choose yet; b21 inspectors agree, fixed description, countable beside it; b22 system, falls file, weekly sheet; b23 rounding; b24 cancelled and open; b27 same date; b29 ask the supervisor now; b30 until when, who does and checks, who hears; b31 not alone; b33 one of ten; b34 5; b35 D; b37 one in ten; b40 South per kind; b41 July to August; b42 care home, school, bakery; b43 B lacks a group. All agree with the keys. Not fully blind: before answering I had seen b1 and b2 with their keys at the top of the file, the author's answer list for the first draft, and the chart comments in `bank.pictures.js` (b12, b33, b35).

**Charts.** b12, b20, b33, b34 (no chart), b35, b40, b41 and b43 (no chart) looked at with their options at 320 px (nl light, en dark). The render script reports no problems for all nine charts in the four combinations. No chart gives its answer away; on b20 and b41 the option texts do (below).

**Checked on a copy with all edits below** (`/tmp/claude-0/s/442179695426/scratchpad/rereview-data-bank/fix/`): 0 errors, 0 lint findings, same shape in nl and en.

### Important

**R1. b33: the fourth option can be defended.** "You cannot tell: an average does not show the separate quotes" is a true answer to the colleague, who draws his conclusion from the average, and it is what the `average` lesson teaches. The stem does not say that the colleague has seen the quotes. (This option came from the first review.)

- **nl** b33, option and explanation
  - Old: `“Dat weet je niet: aan een gemiddelde zie je de losse offertes niet.”`
  - New: `“Ongeveer wel, want de meeste offertes liggen dicht bij de 10 dagen.”`
  - Old: `Aan het gemiddelde alleen zie je dat niet, aan deze stippen wel.`
  - New: `Dicht bij de 10 is niet hetzelfde als erboven: dat zie je aan de stippen.`
- **en** b33, option and explanation
  - Old: `“You cannot tell: an average does not show the separate quotes.”`
  - New: `“Roughly, yes: most of the quotes lie close to the 10 days.”`
  - Old: `The average alone does not show that, but these dots do.`
  - New: `Close to 10 is not the same as above 10: the dots show which it is.`

**R2. b41: the key shows without the chart.** "As that is where the lines part" is the rule itself and the only sound reason of the four. Without reasons the learner has to find the month in the chart. The opening words "On the board" keep the lint check quiet. Replace the key in `answer` too. (These options came from the first review.)

- **nl** b41, four options
  - Old: `Tussen mei en juni, want daar zakt het bord het verst`
  - New: `Op het bord, tussen mei en juni`
  - Old: `Tussen juli en augustus, want daar gaan de lijnen uit elkaar`
  - New: `Op het bord, tussen juli en augustus`
  - Old: `Tussen augustus en september, want daar staat het bord het laagst`
  - New: `Op het bord, tussen augustus en september`
  - Old: `Tussen juni en juli, want zo’n wissel valt vaak op een half jaar`
  - New: `Op het bord, tussen juni en juli`
- **en** b41, four options
  - Old: `Between May and June, as that is where the board falls furthest`
  - New: `On the board, between May and June`
  - Old: `Between July and August, as that is where the lines part`
  - New: `On the board, between July and August`
  - Old: `Between August and September, where the board is at its lowest`
  - New: `On the board, between August and September`
  - Old: `Between June and July, as a switch often comes at mid-year`
  - New: `On the board, between June and July`

### Minor

**R3. b20: the key is the only careful option,** so it can be picked without the chart. The "stricter" option is also the weakest one. The new one waits too, for a wrong reason.

- **nl** b20, option 2 and explanation
  - Old: `De scores van B volgen, want die is over het geheel strenger`
  - New: `Nog niet kiezen: over een maand opnieuw scoren, dan middelt het uit`
  - Old: `B is niet strenger: alleen op andere plekken.`
  - New: `Over een maand opnieuw scoren lost niet op dat ze anders kijken.`
- **en** b20, option 2 and explanation
  - Old: `Go by the scores of B, who is the stricter of the two overall`
  - New: `Do not choose yet: score again next month, so the gap averages out`
  - Old: `B is not stricter, only in different places.`
  - New: `Scoring again next month does not change that they look differently.`

**R4. b16: "als het vol staat" does not say what is full.** Replace the key in `answer` too.

- **nl** b16
  - Old: `Herhaal de controle als het vol staat en de ploegen net wisselen`
  - New: `Herhaal de controle als het druk is en de ploegen net wisselen`
- **en** b16
  - Old: `Repeat the check when the place is full and crews change over`
  - New: `Repeat the check when it is busy and the crews change over`

## Re-review 1, perf.variation

Files: `docs/superpowers/content/drafts/perf.variation/bank.nl.js` and `bank.en.js`, items b8 and b35, answered blind: b8 yes, the jump is larger than usual here; b35 week 15 is a signal. Both agree with the keys, and the numbers hold (limits 91 and 75 from the first twelve weeks, no run of eight).

**b8: no finding.** **b35: 1 Minor.** The chart is readable at 320 px. The signal in the good direction is wanted by the notes for chart tests, although "good news is no signal" and "the week after is normal again" are traps of `readchart` recall questions.

**V1. b35 can be answered without the chart:** all three wrong options give a reason that is no rule. "The lowest week" also repeats a trap of `readchart`. With a claim about the lower limit, the learner has to look.

- **nl** `bank.nl.js` b35, option 3
  - Old: `“Week 17 is een signaal, want dat is de laagste week.”`
  - New: `“Week 17 is een signaal, want die zakt onder de ondergrens.”`
- **en** `bank.en.js` b35, option 3
  - Old: `“Week 17 is a signal, as that is the lowest week.”`
  - New: `“Week 17 is a signal, as it drops below the lower limit.”`
