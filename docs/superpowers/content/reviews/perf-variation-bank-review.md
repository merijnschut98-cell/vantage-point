# Review: practice test perf.variation (34 items, nl and en)

23 Dec 2026. Draft at commit 877bdebc, read against section 6 of the proposal, CLAUDE.md, the writing checklist (19 chart rules) and the twelve lessons. The two later corrections in `decide` are already in the reviewed worktree: its lesson files are identical to the main checkout.

**Verdict: changes needed, then ready to wire.** The structure is right and the charts are sound. 9 Important, 9 Minor. With all edits below the bank has 35 items.

**How I checked.** I answered the 30 choice items before opening the keys, the chart items from the picture: all 30 agree with the key. The match, order and gap items show their solution in the file, so I could only check those afterwards; they are right. I recalculated the 13 charts by the module's rules (limits, jump, run of eight). All edits below were applied together to a copy: the author's script gives 0 errors, 0 lint findings and the same shape in nl and en, with keys at positions 1 to 4 as 7, 7, 8, 7. The chart items were rendered at 320 px in both languages with no overlap and no sideways scroll; I looked at the new b11, b18, b20, b23, b30, b31, b33 and b35, most in one language. Not done: dark mode, the items inside the app, `npm test`.

**How to read the edits.** Quotation marks around old and new text are only delimiters; where an option is spoken, keep its own “ ”. “Key” means the text occurs in `options` and in `answer` or `answers`; replace both. The copy with everything applied is in `/tmp/claude-0/s/442179695426/scratchpad/review-variation-bank/draft/`, but that folder is temporary; this file is the record.

## The points asked about

| Point | Judgement |
|---|---|
| Charts recalculated | Signals are where the item needs them and nowhere else. All drawn limits are right to within a point. Two picture faults: the average in b20 (I4) and the words of the key in b11 (I2). |
| Screen reader text | Gives values, axis and lines, and names no fault. One leak: “gewone niveau” in b23 (I5). |
| b8 with `readchart` recall 1 | Too close (I1). |
| b34 with `pressure` recall 1 | Not the same question, but the key copies the card (I7). |
| b10 | Keep. `signals` recall 7 has a known, lasting change; here the cause is unknown and the answer differs. |
| b16 | Keep. `fair` pre asks who is last; this asks what the habit leads to. |
| b30 | Keep the idea: the chart and the direction are new. The wording follows the `threshold` match too closely (M5). |
| b23 | The mix of lines and columns does not give it away. The label on A does (I5). |
| b17 | Clear and fair. The learner cannot see whether week 14 was unusual, and that is the point. Leaving week 14 out is tempting, but then nothing from before remains. No change. |
| b20, b21 | b20: too much to hold in the head on a phone; the ranges move to the bars (I4). b21 in words is acceptable until the funnel plot exists (M9). |
| b11 | Average, lower limit and one more line is what the `threshold` lesson also draws, so it teaches nothing wrong. One sentence in the explanation says that the upper limit is not drawn (in I2). |
| Reading limits at Werkkennis | Not tested enough (I9). |
| Facts and safety | No invented facts. The hospital trial matches the lesson. No item treats a safety incident as a small miss. The app must still say that the cases are made up (see the end). |

## Important

### I1. b8 is `readchart` recall 1 with other numbers
Both print two limits, put one week outside and offer “wait for eight weeks” as a trap. At Gevorderd it tests nothing that Werkkennis did not. The `signals` lesson adds the jump rule, which no question asks. The new version tests that, with both weeks inside the limits. The difference is printed, so nothing is calculated. (Average 60 with a moving range of 6 gives 44 to 76 and 19.6.) This replaces the proposal's plan to keep b38 with printed limits; the option about eight weeks stays wrong.

- nl q: “Twaalf weken lang lagen de klachten tussen 38 en 46. De grenzen zijn ongeveer 29 en 54; een sprong telt pas boven ongeveer 15. In week 13 zijn het er 56, na 43. Is dat een signaal?” → “Klachten per week: gemiddeld 60, grenzen ongeveer 44 en 76, bovengrens van het bewegend bereik ongeveer 20. Week 13 telt 50 klachten, week 14 telt er 73, dus 23 meer. Is dat een signaal?”
- nl why: “Een punt buiten de grenzen is op zichzelf al een signaal. De sprong en de reeks van acht zijn andere regels; dat die niet afgaan, maakt dit signaal niet ongedaan.” → “De sprong van 23 ligt boven de bovengrens van ongeveer 20. Dat is een eigen regel, ook als beide weken binnen de grenzen liggen. Boven het gemiddelde liggen is op zichzelf geen signaal.”
- nl quote: “De natuurlijke procesgrenzen zijn het gemiddelde plus en min 2,66 keer het gemiddelde bewegend bereik.” → “Ook een sprong boven de bovengrens van het bewegend bereik (3,268 keer het gemiddelde bewegend bereik) telt.”
- nl option 1 (key, also in `answer(s)`): “Ja: 56 ligt boven de grens van ongeveer 54, dus er valt iets uit te zoeken” → “Ja: van 50 naar 73 is een grotere sprong dan hier gewoon is”
- nl option 2: “Nee: 56 ligt maar 14 boven het gemiddelde, dat is gewone schommeling” → “Nee: 50 en 73 liggen allebei binnen de grenzen van 44 en 76”
- nl option 3: “Nee: de sprong van 43 naar 56 blijft onder ongeveer 15, dus het is ruis” → “Ja: 73 ligt ver boven het gemiddelde, en dat is al genoeg”
- nl option 4: “Nee: een signaal vraagt eerst acht weken op rij aan één kant van het gemiddelde” → “Nee: een signaal vraagt acht weken op rij aan één kant”
- en q: “For twelve weeks complaints lay between 38 and 46. The limits are about 29 and 54; a jump counts only above about 15. In week 13 there are 56, after 43. Is that a signal?” → “Complaints per week: average 60, limits about 44 and 76, upper range limit about 20. Week 13 has 50 complaints, week 14 has 73, so 23 more. Is that a signal?”
- en why: “A point outside the limits is a signal by itself. The jump and the run of eight are other rules; that they do not go off does not undo this signal.” → “The jump of 23 is above the upper range limit of about 20. That is a rule of its own, even when both weeks lie inside the limits. Being above the average is not a signal by itself.”
- en quote: “The natural process limits are the average plus and minus 2.66 times the average moving range.” → “A jump above the upper range limit (3.268 times the average moving range) counts too.”
- en option 1 (key, also in `answer(s)`): “Yes: 56 is above the limit of about 54, so there is something to look into” → “Yes: from 50 to 73 is a bigger jump than is usual here”
- en option 2: “No: 56 is 14 above the average, and that is an ordinary swing for it” → “No: 50 and 73 both lie inside the limits of 44 and 76”
- en option 3: “No: the jump from 43 to 56 stays below about 15, so this is noise” → “Yes: 73 is far above the average, and that is enough”
- en option 4: “No: a signal first needs eight weeks in a row on the same side of the average” → “No: a signal needs eight weeks in a row on one side”

### I2. b11: the key does not match the picture
Twelve of the twenty weeks lie below 88 (weeks 2, 4, 7 and 11 too), not eight. The signal is that the last eight are in a row, and the key leaves that out.

- nl why: “Acht weken op rij onder het gemiddelde is een signaal, ook boven het doel. Het rapport klopt en mag blijven; het beantwoordt alleen niet of er iets is veranderd. Eén week apart uitleggen is niet nodig.” → “Acht weken op rij onder het gemiddelde is een signaal, ook boven het doel. Het rapport klopt en mag blijven; het beantwoordt alleen niet of er iets is veranderd. Eén week apart uitleggen is niet nodig. De bovengrens, rond 97, staat hier niet in beeld.”
- nl option 4 (key, also in `answer(s)`): “Die laat zien dat acht weken onder het gemiddelde liggen, al is het groen.” → “Die laat zien dat de laatste acht weken onder het gemiddelde liggen.”
- en why: “Eight weeks in a row below the average is a signal, also above the target. The report is right and may stay; it just does not say whether something changed. No single week needs explaining on its own.” → “Eight weeks in a row below the average is a signal, also above the target. The report is right and may stay; it just does not say whether something changed. No single week needs explaining on its own. The upper limit, around 97, is not drawn here.”
- en option 4 (key, also in `answer(s)`): “It shows eight weeks below the average, even though all are green.” → “It shows that the last eight weeks are all below the average.”

### I3. b13: the key shows by its form
Both wrong options start with “De proef bewijst”, all three right ones name a limitation. The first right option is also a sentence from the card. The new wrong options are conclusions that people really draw.

- nl why: “Geen verschil vinden in een kleine proef is niet hetzelfde als aantonen dat er geen is. Over besluiten zegt ze niets, en ze is in een andere sector gedaan.” → “Geen verschil vinden in een kleine proef is niet hetzelfde als aantonen dat er geen is. Dat het gebruik na training steeg, zegt weinig: zonder training steeg het ongeveer even veel. Over besluiten zegt de proef niets.”
- nl option 1 (key, also in `answer(s)`): “De proef was te klein om een verschil uit te sluiten.” → “Met zestien ziekenhuizen kun je een verschil gemist hebben.”
- nl option 2 (key, also in `answer(s)`): “De proef keek niet of besturen er beter door besluiten.” → “Er is gekeken naar het gebruik van kaarten, niet naar de besluiten.”
- nl option 3: “De proef bewijst dat training niets aan het gebruik doet.” → “Het gebruik steeg na de training, dus de training heeft gewerkt.”
- nl option 4: “De proef bewijst dat training de besluiten beter maakt.” → “Er kwamen meer regelkaarten, dus de besluiten werden beter.”
- nl option 5 (key, also in `answer(s)`): “De proef ging over ziekenhuizen, niet over ons bedrijf.” → “Het waren ziekenhuizen; bij ons kan het anders uitpakken.”
- en why: “Finding no difference in a small trial is not the same as showing there is none. It says nothing about decisions, and it was done in another sector.” → “Finding no difference in a small trial is not the same as showing there is none. That use rose after training says little: without training it rose about as much. The trial says nothing about decisions.”
- en option 1 (key, also in `answer(s)`): “The trial was too small to rule out a difference.” → “With sixteen hospitals you can easily miss a difference.”
- en option 2 (key, also in `answer(s)`): “The trial did not look at whether boards decide better.” → “It looked at the use of charts, not at the decisions.”
- en option 3: “The trial proves that training does nothing for use.” → “Use rose after the training, so the training worked.”
- en option 4: “The trial proves that training makes the decisions of boards better.” → “There were more control charts, so the decisions got better.”
- en option 5 (key, also in `answer(s)`): “The trial was about hospitals, not about our firm.” → “Those were hospitals; it may turn out differently here.”

### I4. b20: the average cannot be right, and the stem is too heavy
The four sites together give 79 percent, not 85, and Borne has 400 of the 620 orders. A learner who checks finds a fault that is not meant. With thirty sites, 85 is possible. The learner must also match three ranges with four counts across the screen; the ranges now stand at the bars. The labels are within the 22 characters that the chart check allows.

- nl q: “Bij een gemiddelde van 85 past bij toeval: 20 orders 55 tot 100 procent, 100 orders 73 tot 95, 400 orders 79 tot 90. Welke vestiging ga je als eerste na?” → “Vier van de dertig vestigingen van een keten. Achter elke naam staat het aantal orders, en tussen haakjes welk percentage daar bij toeval past. Welke vestiging ga je als eerste na?”
- en q: “With an average of 85, chance can give: 20 orders 55 to 100 percent, 100 orders 73 to 95, 400 orders 79 to 90. Which site do you check first?” → “Four of a chain’s thirty sites. Behind each name is the number of orders, and in brackets the percentages that chance can give there. Which site do you check first?”
- `bank.pictures.js`, `sites`, labels: `[L('Lochem 20 (55–100)'), L('Goor 100 (73–95)'), L('Borne 400 (79–90)'), L('Rijssen 100 (73–95)')]`
- same chart, `refs` label: `avg` → `L('chain average', 'gemiddelde van de keten')`

### I5. b23: the legend gives the answer, and the runner-up misleads
The question says “dan we gewend zijn” and only A has a line called “gewone niveau”. Give the line a plain name and draw it in D as well. The runner-up B is worse than C: B suggests that June was bad (93 to 84), while 84 is ordinary. C at least shows five other months.

- nl why: “A zet juni naast twaalf maanden en het gewone niveau. B meet tegen één maand die hoog kan zijn geweest, C tegen een schatting en D telt juni op bij de maanden ervoor.” → “A zet juni naast elf andere maanden en het gemiddelde: 84 is heel gewoon. C laat er vijf zien, maar meet tegen een schatting. B meet tegen één maand die hoog kan zijn geweest en D telt juni op bij de maanden ervoor.”
- nl: `close` B → C
- en q: “Senior management asks: “Was June worse than we are used to?” Lines run by month up to June and start at 70, columns at zero. Which chart is best to put down?” → “Senior management asks: “Was June worse than we are used to?” Lines run by month up to June and start at 70, columns at zero. Which chart is best to show them?”
- en why: “A puts June beside twelve months and the usual level. B measures against one month that may have been high, C against an estimate, and D adds June to the months before.” → “A puts June beside eleven other months and the average: 84 is quite ordinary. C shows five of them, but measures against an estimate. B measures against one month that may have been high, and D adds June to the months before.”
- en: `close` B → C
- `bank.pictures.js`, new constant: `const ref85 = [{ role: 'average', at: 85, label: L('12-month average', 'gemiddelde 12 maanden') }];`
- `june`, panel A: `refs` becomes `ref85`; panel D: add `refs: ref85`

### I6. b9 and b34: the app calls a wrong answer “Ook verdedigbaar”
After a `best` item the review shows “Ook verdedigbaar: …” with the text of `close` (`src/ui/quiz.js`, `reviewAlso`). In b9 that is a target of 50, which the explanation rejects. In b34 it is showing more charts, which the lesson advises against. Neither has a defensible second answer, so make both plain `mc`.

- nl: remove the `kind` and `close` lines (becomes mc)
- en: remove the `kind` and `close` lines (becomes mc)
- b34: the same, included in I7.

### I7. b34: the key repeats the card
The card says “Duw dan niet door in de zaal. Bespreek na afloop met je projectleider wat jullie doen.” The key says the same in the same words, and is the only option that stops pushing. In the new version two options let the point rest.

- nl why: “Als geen uitkomst zijn keuze verandert, gaat het gesprek niet over de cijfers. Meer bewijs of een vraag voor de groep zet hem vast. Opschrijven dat de cijfers het besluit droegen, is niet waar.” → “Als geen uitkomst zijn keuze verandert, gaat het gesprek niet over de cijfers. Volgende week meer cijfers brengen verandert dat niet, en de groep erbij halen zet hem vast. Opschrijven dat de cijfers het besluit droegen, is niet waar.”
- nl option 1 (key, also in `answer(s)`): “Niet doorduwen, en na afloop met je projectleider bespreken wat jullie doen” → “Het punt laten rusten en straks met je projectleider overleggen hoe verder”
- nl option 2: “Nog twee grafieken laten zien, tot hij niet meer om de cijfers heen kan” → “Het punt laten rusten en volgende week met meer cijfers terugkomen”
- nl option 3: “Hem voor de groep vragen waarom hij eerder wel cijfers wilde hebben” → “De anderen in het overleg vragen wat zij in de cijfers zien, zodat hij bijdraait”
- nl option 4: “Zijn keuze in de notitie opschrijven als een besluit op grond van de cijfers” → “In de notitie zetten dat hij op grond van de cijfers voor de ploeg koos”
- nl: remove the `kind` and `close` lines (becomes mc)
- en why: “If no result changes their choice, the talk is not about the numbers. More evidence or a question before the group digs them in. Writing that the figures carried the decision is not true.” → “If no result changes their choice, the talk is not about the numbers. Bringing more figures next week does not alter that, and drawing in the group digs them in. Writing that the figures carried the decision is not true.”
- en option 1 (key, also in `answer(s)`): “Do not push on, and discuss afterwards with your project lead what to do” → “Let the point rest and talk to your project lead later about what to do”
- en option 2: “Show two more charts, until they can no longer get around the figures” → “Let the point rest and come back next week with more figures”
- en option 3: “Ask them in front of the group why they did want figures before now” → “Ask the others in the meeting what they see in the figures, to bring them round”
- en option 4: “Write down their choice in the note as a decision based on the figures” → “Write in the note that they chose the crew on the basis of the figures”
- en: remove the `kind` and `close` lines (becomes mc)

### I8. b33: only the key names the signal
The stem says “of bij een signaal”, and only the key uses that word. Option 1 merely repeats the sponsor. The new option 1 is the real mistake: inside the limits, so no signal.

- nl option 1: “Klopt, we komen niet onder de 70, dus de afspraak vraagt nu niets.” → “Klopt, geen week ligt onder de ondergrens, dus er is geen signaal.”
- en option 1: “Right, we do not go below 70, so the agreement asks nothing now.” → “Right, no week is below the lower limit, so there is no signal.”

### I9. No Werkkennis item asks the learner to read a chart with both limits
b5 has an average only, b6 has limits that are not valid, and b7 has no chart. Reading limits is what the level teaches. Add b35 after b7; `signal` becomes 4/4/3/3 and the bank 35 items. The first twelve weeks average 83, with calculated limits of 74.5 and 91.5. Week 15 is outside, week 17 is the lowest and inside, and there is no run. It also shows that a signal can be good news.

nl:
```js
    q('b35', 'signal', 2, 'readchart', 'een punt buiten de grenzen is een signaal', {
      chart: 'perf.variation.test.high',
      q: 'Een glashandel laat grenzen zetten uit de eerste twaalf weken. De as begint bij 70, niet bij nul. Welke zin past bij deze grafiek?',
      options: [
        '“Geen signaal, want week 15 is juist een goede week.”',
        '“Week 15 is een signaal, ook al is het een goede week.”',
        '“Week 17 is een signaal, want dat is de laagste week.”',
        '“Geen signaal, want na week 15 is het weer als ervoor.”',
      ],
      answer: '“Week 15 is een signaal, ook al is het een goede week.”',
      why: 'Week 15 ligt boven de bovengrens, en ook naar de goede kant is dat een signaal: zoek uit wat er hielp. Week 17 is laag, maar ligt binnen de grenzen.',
    }),
```
en:
```js
    q('b35', 'signal', 2, 'readchart', 'a point outside the limits is a signal', {
      chart: 'perf.variation.test.high',
      q: 'A glass merchant has limits set from the first twelve weeks. The axis starts at 70, not at zero. Which sentence fits this chart?',
      options: [
        '“No signal, as week 15 is actually a good week.”',
        '“Week 15 is a signal, even though it is a good week.”',
        '“Week 17 is a signal, as that is the lowest week.”',
        '“No signal, as after week 15 it is back to before.”',
      ],
      answer: '“Week 15 is a signal, even though it is a good week.”',
      why: 'Week 15 is above the upper limit, and in the good direction that is a signal too: find out what helped. Week 17 is low, but it lies inside the limits.',
    }),
```
`bank.pictures.js`:
```js
  // b35: one week above the upper limit, the lowest week inside the limits
  'perf.variation.test.high': {
    kind: 'chart', type: 'line', title: L('Panes delivered on time per week', 'Ruiten op tijd geleverd per week'),
    x: { from: 1, title: week }, axis: { min: 70, max: 100, step: 10, unit: pct },
    refs: [{ role: 'average', at: 83, label: avg }, { role: 'limit', at: 91, label: upper }, { role: 'limit', at: 75, label: lower }],
    series: [s('solid', ot, [83, 86, 82, 85, 81, 84, 86, 83, 80, 85, 81, 80, 84, 81, 95, 82, 79, 85])],
  },
```

## Minor

**M1. b3, English.** The lesson calls it a row.
- en option 3 (key, also in `answer(s)`): “Week 14 fits the line. If you want to dig into something, take week 6.” → “Week 14 fits the row. If you want to dig into something, take week 6.”

**M2. b16.** “Om de beurt” suggests a fixed turn, but chance picks the store.
- nl option 2 (key, also in `answer(s)`): “Om de beurt moet een winkel zich verantwoorden voor iets wat toeval was” → “Telkens moet een winkel zich verantwoorden voor iets wat toeval was”
- en option 2 (key, also in `answer(s)`): “Stores take turns having to account for something that was down to chance” → “Time and again some store has to account for something that was chance”

**M3. b19.** b18 teaches that the comparison group must have had a weak month too; the key of b19 forgets that.
- nl option 2 (key, also in `answer(s)`): “Die stijgen waarschijnlijk toch al. Houd er een paar zonder training naast.” → “Die stijgen waarschijnlijk toch al. Houd er zwakke depots zonder training naast.”
- en option 2 (key, also in `answer(s)`): “They will probably rise anyway. Keep a few without the course beside them.” → “They will probably rise anyway. Set weak depots without the course beside them.”

**M4. b28.** The key follows the card sentence almost word for word.
- nl option 3 (key, also in `answer(s)`): “Wie telt, voor wanneer, en wat er gebeurt als dat niet lukt” → “Een naam, een datum en een afspraak voor als de telling te laat komt”
- en option 3 (key, also in `answer(s)`): “Who counts, by when, and what happens if that does not work out” → “A name, a date and an agreement for when the count comes in late”

**M5. b30.** The conditions are those of the `threshold` match, and “een actiegrens samenstellen” is not natural Dutch.
- nl q: “Je stelt voor deze klachtengrafiek een actiegrens samen, vroeg of laat. Welke voorstellen kloppen? Kies alle juiste antwoorden.” → “Een helpdesk kiest een actiegrens voor deze klachten. Welke voorstellen kloppen? Kies alle juiste antwoorden.”
- nl option 1 (key, also in `answer(s)`): “Rond 26, als een gemist probleem veel kost en nakijken weinig.” → “Rond 26, als een week te laat reageren klanten kost.”
- nl option 2 (key, also in `answer(s)`): “Rond 36, als alarmen duur zijn en een gemiste week niet erg.” → “Rond 36, als bij een alarm een dure expert moet komen.”
- nl option 3: “Rond 14, als een gemist probleem veel kost en nakijken weinig.” → “Rond 14, als een week te laat reageren klanten kost.”
- nl option 4: “Rond 20, als alarmen duur zijn en een gemiste week niet erg.” → “Rond 20, als bij een alarm een dure expert moet komen.”
- en q: “You put together an action line, early or late, for this complaints chart. Which proposals are right? Choose every correct answer.” → “A help desk chooses an action line for these complaints. Which proposals are right? Choose every correct answer.”
- en option 1 (key, also in `answer(s)`): “Around 26, if a missed problem costs a lot and checking little.” → “Around 26, if reacting a week late costs you customers.”
- en option 2 (key, also in `answer(s)`): “Around 36, if alarms are costly and one missed week no harm.” → “Around 36, if an alarm brings in a costly expert.”
- en option 3: “Around 14, if a missed problem costs a lot and checking little.” → “Around 14, if reacting a week late costs you customers.”
- en option 4: “Around 20, if alarms are costly and one missed week no harm.” → “Around 20, if an alarm brings in a costly expert.”

**M6. b31.** The chart runs on to week 16, which is ordinary again, so the learner acts two weeks late. Let it end at week 14: remove `, 11, 12` at the end of the values in `leadtime`.
- nl q: “Afgesproken: boven de actiegrens komt een externe expert. Kijk naar week 14. De as begint bij 5 dagen. Wat doe je?” → “Afgesproken: boven de actiegrens komt een externe expert. Het is nu week 14. De as begint bij 5 dagen. Wat doe je?”
- en q: “Agreed: above the action line an outside expert is called in. Look at week 14. The axis starts at 5 days. What do you do?” → “Agreed: above the action line an outside expert is called in. It is now week 14. The axis starts at 5 days. What do you do?”

**M7. b32.** It does not say what drops.
- nl q: “Bij een laboratorium is een gemiste daling erg, dus jullie leggen de actiegrens vroeg, dicht bij het gemiddelde. Welke eerste stap spreek je af bij een alarm?” → “Een laboratorium telt per week hoeveel uitslagen op tijd zijn. Een gemiste daling is erg, dus de actiegrens ligt dicht bij het gemiddelde. Welke eerste stap spreek je af bij een alarm?”
- en q: “At a laboratory a missed drop is serious, so you set the action line early, close to the average. Which first step do you agree for an alarm?” → “A laboratory counts each week how many results are on time. A missed drop is serious, so the action line lies close to the average. Which first step do you agree for an alarm?”

**M8. b18, English.** Write the months with a capital: labels `[L('May', 'mei'), L('June', 'jun')]`. Then `months`, `nlm` and `M` are unused and can go.

**M9. b21.** “Ligt ze erbuiten” and “Klopt de telling” link the steps, so the order can be found from the grammar. No change now; replace the item by a real reading question once the funnel plot is built.

## For the writers of the next chart tests

1. **Say the key aloud with the picture in front of you.** “Eight weeks below the average” is not “the last eight weeks”. Count every point that fits the words.
2. **Look at the legend as an answer sheet.** A line that only one of the panels A to D has, or a label with the words of the question, gives the key away. Give a wrong panel the same line.
3. **Check that a drawn average fits the bars and their counts.** If it covers more than is drawn, say so.
4. **Put a number where the learner needs it.** Ranges or counts belong at the bar, not in the stem. A label has at most 22 characters.
5. **At the level that teaches limits, at least one item shows a chart with both limits** and asks what it says. Include a signal in the good direction.
6. **Use `best` only if the second answer really is defensible.** The app says “Ook verdedigbaar” about it. Otherwise use `mc`.
7. **In a select-all, right and wrong options have the same tone.** Not “bewijst” in all the wrong ones and a caveat in all the right ones.
8. **A word from the stem that decides the answer** (signal, limit, agreement) also stands in a wrong option.
9. **Changing the numbers does not make a new question.** If the rule, the traps and the answer are the same as in a recall question, test another rule from the lesson.
10. **End the chart at the moment of the question.** Later points show how it turned out.

## For the integrator

- Update `bank.README.md` after the edits: 35 items, the split, the kinds (28 mc, 1 best, 2 select-all, 2 match, 1 order, 1 gap), 14 charts, 15 chart items, the note on b8 and doubts 1, 4 and 7.
- When the bank is wired, b38, b39 and b40 leave `banks/pm.perform.*`, as the README says.
- The bank itself does not say that its cases are made up; only a code comment does. Check that the test screen says so, or add it there once for all tests.
- The spoken chart text gives “14: 85” without the word “week” (`chartText` in `src/core/chart.js` leaves out the axis title). The questions say “week 14”. Adding the axis title would help in every chart; it is shared code.
- Look through the `close` texts of the other banks: each one is shown to the learner as “Ook verdedigbaar”.
