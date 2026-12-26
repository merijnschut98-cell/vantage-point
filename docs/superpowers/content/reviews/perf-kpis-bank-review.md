# Review: practice test draft perf.kpis (42 items)

Reviewed 23 Dec 2026, worktree `.claude/worktrees/kpis-bank` (commit a7a31834). Drafts were not edited. All replacements below were applied to a copy in `/tmp/claude-0/s/442179695426/scratchpad/review-kpis-bank/` (`patch.mjs`, `check.mjs`): `checkBank` 0 errors (warnings: no `num`, no `gap`), `lintBank` and `lintQuestion` 0 findings in nl and en, same shape in nl and en, no key clearly the longest or shortest. After the changes: 31 mc, 1 best, 6 select-all, 2 match, 2 order; the split per topic and level is unchanged.

## Verdict

Fix first. No key contradicts its lesson and the quotes hold, but too many items can be answered without the lesson and several repeat a lesson card on trap and key. 20 Important, 13 Minor.

This was not a blind test (the files show the keys); I tried to defend every wrong option instead. A second answer can be argued in b1 and b42.

## The author's doubts

| Item | Judgement |
|---|---|
| b1, b3 same form as cards | b1: the form is fine, the items are not sound (I). b3: same as steer#c3 (I). |
| b11, b22 easy from the card | b11: fix the stem and add a second split option (I). b22: acceptable at Werkkennis; wording (Minor). |
| b19 long | Also prune#c0 in other clothes. Replace (I). |
| b26 keep and extend | The stem rules it out. No second answer (Minor on a distractor). |
| b28 one sentence on 4DX | The claim is fine; the options are not (I). |
| b42 | Still a second option (I). |
| Old lessons changed after the branch | The check ran here on the merged lessons of the worktree: every quote holds. |
| No `best` item | b27 has an honest second best (Minor). No current item marks a clearly right second choice wrong, apart from b42. |

The ten old items: tested idea kept in all ten. b3, b4, b5, b7, b8 and b10 still need the changes below; b1 too; b6 one word; b9 is right as it is. All quotes occur word for word.

Charts at 320 px: both can be read and are needed to judge (b24 only after the change of subject). Weeks between the odd ticks have to be counted, which works. No title, legend or alt text gives the answer. Nothing overlaps in light or dark. The new series name in b24 was not rendered again; check it.

Select-all: the number of right options varies (3 of 6, 3 of 5, 2 of 5, 2 of 5, 3 of 6, 4 of 6), and no wording points to a position.

Other banks (perf.data, perf.dashboards, perf.goals, perf.rhythm drafts): a keyword pass found no shared trap and key.

## Important

### I1. b1: Order is not sound for the question asked

The stem asks for a warning about tomorrow’s shelves, but "Ovens loaded on time at four last night" and "sold out before four today" are about other days: flour confirmed today for tomorrow comes later in time than last night’s ovens, and the ovens of last night cannot warn about tomorrow. A learner who reads the day words can defend another order. Take the days out of the items.

nl
```
q: "Een bakkerijketen wil vroeg zien of de schappen aan het eind van de dag nog vol liggen. Zet deze vier cijfers op volgorde, van de vroegste waarschuwing tot het laatste resultaat."
items: ["Aandeel bloembestellingen dat de leverancier bevestigde","Aandeel ovenrondes dat op de geplande tijd begon","Aandeel winkels met om vier uur nog brood op het schap","Aantal klachten over lege schappen per maand"]
```

en
```
q: "A bakery chain wants to see early whether the shelves will still be full at the end of the day. Put these four figures in order, from the earliest warning to the latest result."
items: ["Share of flour orders the supplier has confirmed","Share of oven rounds started at the planned time","Share of shops with bread still on the shelf at four","Number of complaints about empty shelves per month"]
```

### I2. b2: Answerable without the lesson

All three wrong options are about the load (incoming lines, pickers, overtime). The key is the only quality measure. Use three numbers that look like a second view but move along with speed, so the learner has to ask what speed can damage. It is also the lesson’s guard question with new nouns (steer#c2, basket#r0); the new distractors add the trap those cards do not have.

nl
```
option "Aantal orderregels dat er per dag binnenkomt" -> "Aantal orders dat per dag het magazijn verlaat"
option "Aantal pickers van het team dat per dienst werkt" -> "Aandeel orders dat dezelfde dag verzonden wordt"
option "Aantal uren dat de pickers per week overwerken" -> "Loonkosten van het picken per orderregel"
why: "Sneller picken kan ten koste gaan van juist picken, en de foutmeldingen van klanten laten dat zien. Het aantal verzonden orders, verzending dezelfde dag en de loonkosten per regel worden vanzelf beter als er sneller wordt gepickt, dus ze bewaken niets."
```

en
```
option "Number of order lines that come in per day" -> "Number of orders that leave the warehouse per day"
option "Number of pickers in the team working per shift" -> "Share of orders that are shipped the same day"
option "Number of overtime hours the pickers work per week" -> "Wage cost of picking per order line"
why: "Faster picking can cost correct picking, and the customers’ error reports show that. Orders shipped, same-day shipping and wage cost per line improve by themselves when picking speeds up, so they guard nothing."
```

### I3. b3: Practice item in other clothes

Same exercise as steer#c3 (pr3 in the match pairs: four measures of one firm onto the four views), same trap, same keys. Keep the match and the old tested idea, but add the lesson’s own trap, "a view is a way of looking, not a department": all four measures come from one finance department.

nl
```
source.quote: "Een invalshoek is een manier van kijken, geen afdeling: interne processen is niet “productie”."
q: "De afdeling financiën maakt een eigen balanced scorecard. Koppel elk cijfer aan de invalshoek waar het bij hoort."
pairs: [["Kosten per verwerkte factuur","Financieel"],["Klachten van klanten over onduidelijke facturen","Klant"],["Aandeel facturen dat in één keer goed wordt geboekt","Interne processen"],["Aandeel medewerkers dat de jaarafsluiting zelf kan doen","Leren en groeien"]]
why: "Een invalshoek is een manier van kijken, geen afdeling: ook bij financiën is niet alles financieel. Kosten zijn financieel, klachten tonen wat de klant ziet, in één keer goed boeken gaat over het proces en zelf kunnen afsluiten over wat mensen kunnen."
```

en
```
source.quote: "A view is a way of looking, not a department: internal processes is not “production”."
q: "The finance department draws up its own balanced scorecard. Match each measure to the view it belongs to."
pairs: [["Cost per invoice processed","Financial"],["Customer complaints about unclear invoices","Customer"],["Share of invoices booked right first time","Internal process"],["Share of staff who can do the year-end close by themselves","Learning and growth"]]
why: "A view is a way of looking, not a department: in finance too, not everything is financial. Cost is financial, complaints show what the customer sees, booking right first time is about the process, and closing by themselves about what people can do."
```

### I4. b4: Key is the only different kind of action

Three options act (raise price, run a promotion, open longer), only the key investigates. A second "find out" on the small gap forces the learner to compare the gaps.

nl
```
option "Een actie op de besteding draaien, omdat die snel te bewegen is" -> "Uitzoeken waarom gasten hier per bezoek minder uitgeven dan daar"
```

en
```
option "Run a promotion on spend, because that is quick to move" -> "Find out why guests here spend less per visit than there"
```

### I5. b5: Card option reused; answerable by "hard or soft"

"work + rent + transport" is the key of tree#c3 (wages, rent, transport), and "work" is not a cost word. The three wrong ones are all about people or image, the two right ones are counts. Use a new exact product and one wrong option with hard numbers whose units do not add up.

nl
```
option "Veiligheidscultuur = uren training × aantal rondes van de leiding" -> "Kosten per rit = kilometers + liters diesel + uren van de chauffeur"
option "Kosten per week van het magazijn = werk + huur + transport" -> "Reisuren van een monteur = aantal ritten × uren per rit"
answer: ["Uitgaande pakketten per week = orders per week × pakketten per order","Reisuren van een monteur = aantal ritten × uren per rit"]
why: "Orders maal pakketten per order geeft echt het aantal pakketten, en ritten maal uren per rit de reisuren. Kilometers, liters en uren kun je niet bij elkaar optellen tot kosten, en tevredenheid en imago ontstaan niet als een som, met of zonder =-teken."
```

en
```
option "Safety culture = training hours × number of management walks" -> "Cost per trip = kilometres + litres of diesel + driver hours"
option "Weekly cost of the warehouse = work + rent + transport" -> "Travel hours of an engineer = number of trips × hours per trip"
answer: ["Outgoing parcels per week = orders per week × parcels per order","Travel hours of an engineer = number of trips × hours per trip"]
why: "Orders times parcels per order really gives the number of parcels, and trips times hours per trip the travel hours. Kilometres, litres and hours cannot be added up into a cost, and satisfaction and image do not arise as a sum, with or without an = sign."
```

### I6. b7: Recall card in other clothes, straw options

Same trap and key as kpicard#c1 ("which choices change the denominator", wrong options: who discusses it, chart type, who extracts it) and meaning#c1. "Which team leader explains it" and "management prefers higher" are not serious. Use card fields that sound as if they change the number but only change the judgement (blueprint trap: every field of the card changes the number).

nl
```
option "Welke teamleider het cijfer in het maandoverleg toelicht" -> "Of de actiegrens op 80% of op 85% van de gesprekken ligt"
option "Of de directie een hoger of een lager percentage beter vindt" -> "Of het doel voor volgend jaar op 90% of op 95% komt"
why: "Wie meetelt, wanneer de klok start, wat als beantwoord telt en uit welke bron de tijden komen, veranderen de uitkomst. Doel en actiegrens staan ook op de kaart, maar veranderen wat je van het cijfer vindt en niet het cijfer."
```

en
```
option "Which team leader explains the number at the monthly meeting" -> "Whether the action trigger sits at 80% or at 85% of calls"
option "Whether management considers a higher or lower percentage better" -> "Whether next year’s target is set at 90% or at 95%"
why: "Who counts, when the clock starts, what counts as answered and which source gives the times change the result. Target and trigger are on the card too, but they change what you make of the number, not the number."
```

### I7. b8: Recall card in other clothes

Same trap and key as change#r3 (ranking on two rules; footnote against "convert both to one rule from raw data") and change#pr1. Keep the tested idea (one rule, recalculate) and add what no card combines: one desk has no raw data.

nl
```
source.quote: "Zijn de ruwe gegevens weg, begin dan een nieuwe reeks en zeg dat erbij."
q: "Drie servicedesks melden “opgelost bij eerste contact”, elk met een eigen regel. A en B bewaarden de belgegevens, C alleen de weekpercentages. De manager wil een ranglijst over vorig jaar en daarna. Wat stel je voor?"
options: ["Eén regel; A en B herberekenen, C begint een nieuwe reeks","Eén regel; C’s oude weken corrigeren met het verschil bij B","Eén regel; A en B herberekenen en C’s oude weken ernaast","Een regel per desk, met een voetnoot onder de ranglijst"]
answer: "Eén regel; A en B herberekenen, C begint een nieuwe reeks"
why: "Een ranglijst vraagt één regel. Met belgegevens kun je de historie herberekenen, met alleen weekpercentages niet. C’s oude cijfers corrigeren of ernaast zetten vergelijkt toch weer twee regels, en een voetnoot ook."
```

en
```
source.quote: "If the raw data is gone, start a new series and say so."
q: "Three service desks report “resolved at first contact”, each by its own rule. A and B kept the call data, C only the weekly percentages. The manager wants a league table for last year and after. What do you propose?"
options: ["One rule; recalculate A and B, C starts a new series","One rule; correct C’s old weeks by the difference at B","One rule; recalculate A and B and add C’s old weeks as they are","A rule per desk, with a footnote under the league table"]
answer: "One rule; recalculate A and B, C starts a new series"
why: "A league table needs one rule. With call data you can recalculate the history, with only weekly percentages you cannot. Correcting C’s old figures or adding them as they are still compares two rules, and so does a footnote."
```

### I8. b10: Broken Dutch, and two wrong-looking sentences

"Aantal auto’s dat de managers in de leasepool meten" means nothing ("cars that the managers measure"). "Maatstaf: ...", "Measure of cars in ..." read as lint patches.

nl
```
option "Maatstaf: installaties die een tweede bezoek vragen" -> "Aandeel werkende installaties met een tweede bezoek"
option "Aantal auto’s dat de managers in de leasepool meten" -> "Aantal leaseauto’s dat het managementteam in gebruik heeft"
option "Maatstaf voor het vloeroppervlak van het hoofdkantoor" -> "Maatstaf voor de kantoorruimte per medewerker"
answer: ["Aantal leaseauto’s dat het managementteam in gebruik heeft","Maatstaf voor de kantoorruimte per medewerker","Aantal personeelsnieuwsbrieven dat per jaar uitgaat"]
```

en
```
option "Measure: installations that need a second visit" -> "Share of working installations with a second visit"
option "Measure of cars in the managers’ lease pool" -> "Number of lease cars the management team has in use"
option "Measure of the floor area of the head office" -> "Measure of the office space per employee"
answer: ["Number of lease cars the management team has in use","Measure of the office space per employee","Number of staff newsletters sent out per year"]
```

### I9. b11: Stem asks the wrong thing; key is the only split answer

"Wat is de laadgraad?" reads as a request for a definition. And three options say "for both" or name the drivers only; the key alone splits planner and drivers. Add the mirrored split.

nl
```
q: "Bij een vervoerder verlegt de planner ritten als de laadgraad van de wagens daalt. De chauffeurs zien het cijfer ook, maar doen er niets mee. Voor wie is de laadgraad wat?"
option "Een KPI voor beide, want het beschrijft het werk van beide groepen" -> "Een rapportagecijfer voor de planner, een KPI voor de chauffeurs"
```

en
```
q: "At a haulier the planner changes routes when the trucks’ load factor drops. The drivers see the number too, but do nothing with it. What is the load factor, and for whom?"
option "A KPI for both, as it describes the work of both groups" -> "A reporting number for the planner, a KPI for the drivers"
```

### I10. b17: Straw options

Calls answered and invoices sent have nothing to do with arrival times; common sense alone gives the answer. Take near misses from the same departments as the right ones.

nl
```
option "Bij de klantenservice: telefoontjes die binnen een minuut zijn beantwoord" -> "Bij de werkplaats: kosten van reparaties per bus"
option "Bij de administratie: facturen die binnen een week de deur uit zijn" -> "Bij het rooster: overuren van de chauffeurs per week"
why: "Een te laat vertrek, een bus die niet rijklaar is en een dienst zonder chauffeur leiden alle drie tot late aankomsten. Onderhoudskosten en overuren komen van dezelfde afdelingen en kunnen nuttig zijn, maar verklaren niet hoe laat een rit aankomt."
```

en
```
option "Customer service: calls answered within a minute" -> "Workshop: cost of repairs per bus"
option "Office: invoices sent out within a week" -> "Rostering: overtime hours of the drivers per week"
why: "A late departure, a bus that is not ready and a shift without a driver all lead to late arrivals. Maintenance cost and overtime come from the same departments and may be useful, but do not explain when a trip arrives."
```

### I11. b18: Key is the lesson sentence; stem garbled

The key is the second question of prune, word for word ("Wie merkt het als dit cijfer morgen weg is?"), so an Expert item is a recognition item. The stem also asks the learner "What did someone do ...?" before saying that the learner asked the owner. Paraphrase the key and add a distractor with the same "show me" intent.

nl
```
q: "Je ruimt het bord van een hotelgroep op. Je vraagt de eigenaar van “gebruikte handdoeken” wat iemand deed toen het rood werd. “Tja, we houden het in de gaten.” Wat vraag je nu?"
option "“Wie zou het merken als dit cijfer morgen van het bord af is?”" -> "“Stel dat het volgende week niet meer verschijnt: wie komt dan klagen?”"
option "“Kan dit cijfer vaker en sneller uit het systeem komen?”" -> "“Kunt u in het overleg laten zien hoe u het in de gaten houdt?”"
answer: "“Stel dat het volgende week niet meer verschijnt: wie komt dan klagen?”"
```

en
```
q: "You are clearing a hotel group’s board. You ask the owner of “towels used” what someone did when it went red. “Well, we keep an eye on it.” What do you ask now?"
option "“Who would notice if this number were off the board tomorrow?”" -> "“Say it does not appear next week: who would come and complain?”"
option "“Can this number come out of the system more often and faster?”" -> "“Could you show the meeting how you keep an eye on it?”"
answer: "“Say it does not appear next week: who would come and complain?”"
```

### I12. b19: Practice card in other clothes, long, and solvable by counting

Same four categories and same four treatments as prune#c0 (act: keep; discussed: a quarter in the report; regulator: stays in the report; nobody knows: scrap). The key is the only option that keeps four groups for four categories, and four strings of figures are heavy on a phone. Replace with the other thing this level teaches: why the board grows back. (It touches prune#r0 and #c2, but asks a different decision: preventing growth.)

nl
```
source.quote: "Zonder die afspraak groeit het bord na jouw schoonmaak weer aan."
q: "Een half jaar na de schoonmaak is een hotelbord weer van 9 naar 16 cijfers gegroeid. Na elke klacht kwam er een bij. Wat had dit het best voorkomen?"
options: ["Een beheerder van het bord, met een grens op het aantal","Twee keer per jaar een grote schoonmaak van het bord","Een goedkeuring van de directie voor het volgende cijfer","Nieuwe cijfers eerst een kwartaal op het bord op proef"]
answer: "Een beheerder van het bord, met een grens op het aantal"
why: "Toevoegen kost niets en weghalen voelt riskant, dus zonder iemand die over het geheel gaat en een grens bewaakt, groeit een bord. Een nieuwe schoonmaak komt achteraf, één goedkeuring houdt de volgende cijfers niet tegen en een proef op het bord maakt het eerst voller."
```

en
```
source.quote: "Without that agreement the board grows back after your cleanup."
q: "Six months after the cleanup a hotel board has grown from 9 back to 16 numbers. After every complaint one was added. What would best have prevented this?"
options: ["A keeper of the board, with a limit on the number","A big cleanup of the board twice a year","Approval by management for the next number","New numbers first on the board for a trial quarter"]
answer: "A keeper of the board, with a limit on the number"
why: "Adding costs nothing and removing feels risky, so without someone who goes over the whole and guards a limit, a board grows. A new cleanup comes afterwards, one approval does not stop the next numbers and a trial on the board makes it fuller first."
```

### I13. b23: All wrong options are "in the past"; the stem’s "can move" is never tested

Late cabinets, a quarterly score and revenue are all results, so past against future solves it. The two right options are also the lesson’s own examples. Make one wrong option something the team cannot move, and one something it can move that is not leading.

nl
```
option "Cijfer dat klanten per kwartaal aan de levering geven" -> "Levering: de weken die de houthandel dit kwartaal opgeeft"
option "Omzet van het werk dat deze maand is geleverd" -> "Aantal overleggen over te late kasten dat deze week is gehouden"
why: "Hout op tijd binnen en onderhoud op tijd gaan vooraf aan het leveren en zijn deze week te beïnvloeden. Late kasten meten wat al gebeurd is, de opgegeven levertijd heeft het team niet in de hand en een overleg meer tellen zegt niet dat het werk anders gaat."
```

en
```
option "Score customers give the delivery per quarter" -> "Delivery: the weeks the timber merchant quotes this quarter"
option "Revenue from the work delivered this month" -> "Number of meetings on late cabinets held this week"
why: "Wood in on time and maintenance on time come before delivery and can be influenced this week. Late cabinets measure what has happened, the team cannot move the quoted delivery time, and counting meetings does not show that the work changes."
```

### I14. b24: The lesson gives the answer without the chart

predict teaches "material ready this week only gives better deliveries after two to three weeks". The item is about material laid out in advance and the key is "about three weeks". Change the subject, keep the data. Pictures: in perf.kpis.test.delay, series name "material ready" / "materiaal klaar" becomes "orders checked" / "orders gecontroleerd".

nl
```
q: "Een ploeg toetst of het vooraf controleren van werkorders het resultaat voorspelt, en met welke vertraging. Wat lees je in de grafiek?"
option "Het resultaat beweegt eerst en het materiaal volgt daar weken na" -> "Het resultaat beweegt eerst en de controle volgt daar weken na"
why: "De controle stijgt in week 5 en 6, het resultaat in week 8 en 9. De controle zakt in week 10, het resultaat in week 13. De vertraging is dus ongeveer drie weken. Dat is een aanwijzing, nog geen bewijs."
```

en
```
q: "A crew tests whether checking work orders in advance predicts the result, and with what delay. What do you read in the chart?"
option "The result moves first and the material follows weeks later" -> "The result moves first and the check follows weeks later"
why: "The check rises in weeks 5 and 6, the result in weeks 8 and 9. The check drops in week 10, the result in week 13. So the delay is about three weeks. That is a pointer, not yet proof."
```

### I15. b25: Key is the only careful option; card trap repeated

predict#r1 already has this pattern (moving together is a pointer). Here the three wrong options are flat claims and only the key says "may" and "little yet". Replace the flat option 4 with a careful one that is wrong: measuring longer does not remove a third cause.

nl
```
option "De lijnen volgen het weer, dus een cijfer dat voorspelt bestaat niet" -> "Het is een aanwijzing; na nog een half jaar samen staat het vast"
why: "Hier is een derde verklaring die beide omhoog duwt. Langer meten haalt die niet weg. Dat bewijst niet dat aanvullen niets doet: kijk bijvoorbeeld of het verschil er ook is tussen weken met hetzelfde weer."
```

en
```
option "Both lines follow the weather, so no number can predict here" -> "It is a pointer; after six more months together it is established"
why: "Here a third explanation pushes both up. Measuring longer does not remove it. That does not prove restocking does nothing: check, for example, whether the difference also shows between weeks with the same weather."
```

### I16. b28: Key is the only moderate option and near the term card

Options 1, 2 and 4 are strong claims ("works", "shown not to work", "true provided"), the key is the one measured answer, and the term card "Lead measure" already says practitioner advice without evaluation. One lesson sentence is enough for an item (the claim goes no further than the lesson), but only if a second option is also sceptical.

nl
```
option "Onderzoek heeft laten zien dat lead measures niet werken" -> "Het is praktijkadvies, dus stuur liever op het resultaat"
option "Het is praktijkadvies; toets hier of uw cijfer echt voorspelt" -> "Het bewijs is dun: toets hier of uw cijfer echt voorspelt"
answer: "Het bewijs is dun: toets hier of uw cijfer echt voorspelt"
why: "De voorbeelden komen uit het eigen klantwerk van de schrijvers en een onafhankelijke evaluatie is niet gevonden. Dat is geen bewijs dat het niet werkt, dus je hoeft de aanpak niet te laten vallen. “Voorspellend en beïnvloedbaar” is de eis, niet het bewijs dat jouw keuze eraan voldoet."
```

en
```
option "Research has shown that lead measures do not work" -> "It is practitioner advice, so steer on the result instead"
option "It is practitioner advice; test here whether your number predicts" -> "The evidence is thin: test here whether your number predicts"
answer: "The evidence is thin: test here whether your number predicts"
why: "The examples come from the authors’ own client work and no independent evaluation was found. That is no proof that it fails, so you need not drop the approach. “Predictive and influenceable” is the demand, not evidence that your choice meets it."
```

### I17. b31: Recall card in other clothes

Same trap and key as shape#r4 (two teams share a branch: one owner; "both" is nobody). The author did not name it. Keep the aim "one owner" with another trap: the top boss as owner of every branch.

nl
```
q: "In de boom van een drukkerij staat bij elke tak dezelfde eigenaar: de directeur. De tak “stilstand door papierstoringen” is al drie weken rood en niemand heeft iets gedaan. Wat verander je eerst?"
option "De tak verder opsplitsen, zodat de oorzaak vanzelf zichtbaar wordt" -> "De directeur een weekverslag over deze tak sturen"
option "De hele boom elke week in het overleg van beide afdelingen tonen" -> "De hele afdeling drukken als eigenaar bij de tak zetten"
option "Eén naam bij de tak zetten, van wie er elke week naar kijkt" -> "Bij de tak iemand noemen die dicht bij dat werk staat"
answer: "Bij de tak iemand noemen die dicht bij dat werk staat"
why: "Een eigenaar is iemand die er deze week naar kijkt. Bij elke tak dezelfde directeur is in de praktijk niemand. Een hele afdeling, een extra verslag of een scherper einddoel laat die vraag open."
```

en
```
q: "In a print shop’s tree every branch has the same owner: the director. The branch “stops due to paper jams” has been red for three weeks and nobody has done anything. What do you change first?"
option "Split the branch further, so that the cause shows by itself" -> "Send the director a weekly report on this branch"
option "Show the whole tree at both departments’ meeting every week" -> "Put the whole printing department on the branch as owner"
option "Put one name on the branch, of who looks at it every week" -> "Name someone on the branch who is close to that work"
answer: "Name someone on the branch who is close to that work"
why: "An owner is someone who looks at it this week. The same director on every branch is nobody in practice. A whole department, an extra report or a sharper end target leaves that question open."
```

### I18. b36: Stem gives the answer

The stem says one takes the data from the customer system and the other from the mailbox, so "which source" needs no lesson. Anna and Bas are also the lesson’s own two planners. Give the definition and let the learner find the gap.

nl
```
source.quote: "Wanneer: welke week, en wanneer start en stopt de klok?"
q: "“Aandeel leveringen met een klacht, per week, uit het klantsysteem.” Noor en Sem rekenen dezelfde week uit en komen op 4% en 6%. Welke vraag laat de definitie open?"
options: ["Uit welke bron de klachten en de leveringen moeten komen","Of je de klachten als aantal of als aandeel moet melden","In welke week een klacht telt: die van levering of melding","Wie eigenaar is en bij welk percentage er actie volgt"]
answer: "In welke week een klacht telt: die van levering of melding"
why: "Een klacht kan weken na de levering binnenkomen, dus zonder die keuze tellen twee mensen andere klachten mee. Bron en aandeel staan er al. Eigenaar en actie horen op de KPI-kaart, maar maken niet dat twee mensen hetzelfde tellen."
```

en
```
source.quote: "When: which week, and when does the clock start and stop?"
q: "“Share of deliveries with a complaint, per week, from the customer system.” Noor and Sem calculate the same week and get 4% and 6%. Which question does the definition leave open?"
options: ["From which source the complaints and deliveries must come","Whether to report the complaints as a number or a share","In which week a complaint counts: of delivery or of report","Who the owner is and at what percentage action follows"]
answer: "In which week a complaint counts: of delivery or of report"
why: "A complaint can arrive weeks after the delivery, so without that choice two people count different complaints. Source and share are already given. Owner and action belong on the KPI card, but do not make two people count the same."
```

### I19. b41: Key restates the card sentence

"knows the decision and earns nothing by it" is the lesson (and term card) sentence, and no other option uses those two criteria, so it is recognition. Give each distractor one of the two criteria.

nl
```
option "De manager van het grootste hotel, wiens bonus aan het cijfer hangt" -> "De regiodirecteur die over uitbreiding beslist en er zelf op wordt beoordeeld"
option "Een controller van de keten die het besluit kent en er niet op verdient" -> "De controller die de uitbreidingsplannen doorrekent, zonder bonus erop"
option "De rapportbouwer, omdat die weet hoe de formule in elkaar zit" -> "De rapportbouwer, die de formule kent en niets aan de uitkomst verdient"
answer: "De controller die de uitbreidingsplannen doorrekent, zonder bonus erop"
```

en
```
option "The manager of the biggest hotel, whose bonus depends on the number" -> "The regional director who decides on expansion and is judged on it"
option "A chain controller who knows the decision and earns nothing by it" -> "The controller who works out the expansion plans, with no bonus on it"
option "The report builder, because he knows how the formula is put together" -> "The report builder, who knows the formula and gains nothing by the result"
answer: "The controller who works out the expansion plans, with no bonus on it"
```

### I20. b42: Second defensible option, and the tree is not shown

The stem says a tree was drawn but not what is in it, so "lowest branch" cannot be read. "Days the bike stands idle in the workshop" is something the team can act on weekly. Put the branches in the stem.

nl
```
q: "Onder “dagen tot de fiets klaar is” tekende een werkplaats de tak “wachten op onderdelen”, met daaronder “te laat besteld” en “trage leverancier”. Welk cijfer geef je het team om wekelijks op te handelen?"
option "Dagen dat de fiets stilstaat in de werkplaats" -> "Dagen dat een fiets op onderdelen wacht"
why: "De onderste tak is wat iemand morgen anders kan doen: onderdelen bij de intake bestellen. De doorlooptijd en het wachten staan hoger in de boom, en de levertijd heeft het team niet in de hand."
```

en
```
q: "Under “days until the bike is ready” a workshop drew the branch “waiting for parts”, with “ordered too late” and “slow supplier” below it. Which number do you give the team to act on weekly?"
option "Days the bike stands idle in the workshop" -> "Days a bike waits for parts"
why: "The lowest branch is what someone can do differently tomorrow: order parts at intake. Lead time and waiting sit higher in the tree, and the supplier’s time is not in the team’s hands."
```

## Minor

### m1. b6

"als anders" is not good Dutch. en is fine.

nl
```
q: "Een winkelketen meldt derving (verlies door diefstal en breuk) als percentage van de omzet. In een actieweek zakt het van 1,6% naar 1,1%; het verlies in euro’s is zoals altijd. Wat zet je in het weekrapport?"
```

### m2. b12

The key is the lesson sentence in the same order ("date, reason and owner"). Say it in other words.

nl
```
option "Vastleggen wat vertrok, met datum, reden en eigenaar" -> "Op een lijst zetten wanneer het wegging, waarom en bij wie het hoorde"
answer: "Op een lijst zetten wanneer het wegging, waarom en bij wie het hoorde"
```

en
```
option "Record what left, with the date, reason and owner" -> "Put on a list when it left, why, and whose it was"
answer: "Put on a list when it left, why, and whose it was"
```

### m3. b13

"met een weg terug" is the card wording and no other option has a way back. Name the action instead.

nl
```
option "Van het bord halen met een weg terug, zoals een proef van weken" -> "Van het bord halen en na een paar weken kijken of iemand het mist"
answer: "Van het bord halen en na een paar weken kijken of iemand het mist"
```

en
```
option "Take it off the board with a way back, such as a trial of some weeks" -> "Take it off the board and see after some weeks whether anyone misses it"
answer: "Take it off the board and see after some weeks whether anyone misses it"
```

### m4. b16

"the limit for damage is too wide" is not something anyone would think when damage is fine. Use the neighbouring idea (another counter).

nl
```
option "De grens voor schade staat te ruim en moet strakker worden gezet" -> "Een andere dienst moet de schade tellen, dan komt dit boven"
why: "Het duwcijfer verbetert op een manier die de bewaker niet ziet. Dan mist er een bewaker, bijvoorbeeld het aandeel pakketten dat bij het eigen adres is afgegeven. Een andere teller of een strakkere grens kijkt nog steeds naar schade, en het duwcijfer zelf hoeft niet weg."
```

en
```
option "The limit for damage is too wide and needs to be tightened" -> "Another department should count the damage, then this will show"
why: "The push number improves in a way the guard does not see. Then a guard is missing, for example the share of parcels handed over at the right address. Another counter or a tighter limit still looks at damage, and the push number itself need not go."
```

### m5. b22

"Wie het aandeel van de ploegleider maandelijks leest" reads as the shift lead’s share; "voor op tijd leveren;" reads as a typo. The target could be argued by a learner, so it is not added as an option.

nl
```
q: "Een melkfabriek noteerde een voorlopend cijfer voor leveren op tijd: aandeel tankwagens dat vóór de dienst gereinigd is, per dag, eigenaar de ploegleider. Wat ontbreekt nog om er een stuurcijfer van te maken?"
option "Wie het aandeel van de ploegleider maandelijks leest" -> "Wie het cijfer van de ploegleider per maand leest"
```

en
```
q: "A dairy noted a leading number for on-time delivery: share of tankers cleaned before the shift, per day, owner the shift lead. What is still missing to make it a steering number?"
option "Who reads the shift lead’s share monthly" -> "Who reads the shift lead’s number per month"
```

### m6. b26

The stem does rule out extending (thirty weeks against two, no other cause, no buffer). "The crew is used to it" is weak; the extension is the better trap.

nl
```
option "Houden, omdat de ploeg eraan gewend is en het goed begrijpt" -> "Houden en nog dertig weken volgen, zodat de toets ruimer is"
why: "De toets liep ruim lang genoeg en de bekende verklaringen zijn uitgesloten. Dan kies je bewust: aanpassen of schrappen, met de reden erbij. Nog langer volgen, een hoger doel of wachten zonder grens maken het cijfer niet voorspellend."
```

en
```
option "Keep it, as the crew is used to it and understands it well" -> "Keep it and follow it thirty more weeks for a wider test"
why: "The test ran long enough and the known explanations are ruled out. Then you choose deliberately: adjust or drop, with the reason. Following longer, a higher target or waiting without end does not make the number predict."
```

### m7. b27

Customer satisfaction is a straw. A real near miss exists (complaints from drinkers), which makes this the honest `best` item the bank lacks. The key also used the card phrase "near misses included".

nl
```
kind: "best"
q: "Een brouwerij laat vóór elke batch de glasdetector testen. Voorlopend cijfer: tests op tijd gedaan. Welk achterlopend cijfer past daar het beste naast voor dubbele zekerheid?"
option "Keren dat een fout langs de detector kwam, ook net op tijd ontdekt" -> "Keren dat glas voorbij de detector kwam, ook als het nog is onderschept"
option "Klanttevredenheid over het bier, per jaar gemeten bij winkels" -> "Keren dat een drinker een stukje glas in een flesje meldt, per jaar"
answer: "Keren dat glas voorbij de detector kwam, ook als het nog is onderschept"
close: "Keren dat een drinker een stukje glas in een flesje meldt, per jaar"
why: "Het achterlopende cijfer telt waar de maatregel faalde, ook als het goed afliep. Meldingen van drinkers tellen ook een falen, maar pas als het al bij de klant is; ze winnen als binnen de brouwerij niet te zien is dat er glas doorkwam. Aftekenen en aantallen tests zijn activiteit."
```

en
```
kind: "best"
q: "A brewery tests its glass detector before every batch. Leading number: tests done on time. Which lagging number fits best next to it for double assurance?"
option "Times a fault got past the detector, caught just in time included" -> "Times glass got past the detector, also when it was still caught"
option "Customer satisfaction with the beer, measured yearly at shops" -> "Times a drinker reports a piece of glass in a bottle, per year"
answer: "Times glass got past the detector, also when it was still caught"
close: "Times a drinker reports a piece of glass in a bottle, per year"
why: "The lagging number counts where the control failed, also when it ended well. Reports from drinkers count a failure too, but only once it has reached the customer; they would win if the brewery could not see glass getting through. Sign-offs and test counts are activity."
```

### m8. b29

"The result at the top is too small to split" is nobody’s idea.

nl
```
option "Het resultaat bovenaan is te klein om in takken te verdelen" -> "Bovenaan staat een tijd, terwijl een boom met kosten moet beginnen"
```

en
```
option "The result at the top is too small to split into branches" -> "The top is a time, while a tree has to start with costs"
```

### m9. b34

The key is the lesson sentence ("draw a tree under a number that turns red") and the stem says "turned red".

nl
```
option "Onder dit cijfer een boom tekenen en daar de takken nalopen" -> "Dit cijfer bovenaan zetten en uitsplitsen waar het van afhangt"
answer: "Dit cijfer bovenaan zetten en uitsplitsen waar het van afhangt"
```

en
```
option "Draw a tree under this number and work through its branches" -> "Put this number at the top and split out what it depends on"
answer: "Put this number at the top and split out what it depends on"
```

### m10. b38

"both lines fall" is false at a glance, so it is a dead option; the average gap as a conversion is the real mistake. The axis starts at 70 and the stem does not say so (chart notes, rule 16); b24 starts at 50, where I would leave it, as the shape and not the height is read. "cannot be translated" is stronger than the lesson’s "risky", acceptable as the key stays clear.

nl
```
q: "Een netbeheerder meet tien weken de oude en de nieuwe regel naast elkaar (de as begint bij 70%). Wat concludeer je?"
option "Het werk is slechter geworden, want beide lijnen dalen in deze weken" -> "Het gemiddelde verschil van ruim acht punten is de omrekening"
why: "Het gat is de ene week een paar punten en de andere week meer dan tien, zonder af te nemen. De twee regels meten iets anders, dus één omrekening past niet, ook niet met het gemiddelde verschil."
```

en
```
q: "A grid operator measures the old and the new rule side by side for ten weeks (the axis starts at 70%). What do you conclude?"
option "The work has got worse, as both lines fall over these weeks" -> "The average gap of just over eight points is the conversion"
why: "The gap is a few points one week and more than ten the next, without shrinking. The two rules measure something different, so one conversion does not fit, not even with the average gap."
```

### m11. b39

"until the old rule has been quite forgotten" is a straw.

nl
```
option "Geen doel zetten tot de oude regel helemaal is vergeten" -> "Dit jaar zonder doel draaien en er over een jaar een kiezen"
```

en
```
option "Set no target until the old rule has been quite forgotten" -> "Run this year without a target and choose one in a year"
```

### m12. b40

"die één hotel ernaast gebruikt" can be read as "a neighbouring hotel". Change the left side of the second pair.

nl
```
pairs: [["“Bezetting” in het directierapport van de keten","Groepsdefinitie met versie en ingangsdatum"],["“Bezetting zonder kamers in onderhoud”, waarop één hotel zelf stuurt","Lokale variant met eigen naam en regel"],["“Handdoeken per uur” op het bord van één wasploeg","Hoeft niet in het woordenboek"]]
```

en
```
pairs: [["“Occupancy” in the chain’s management report","Group definition with version and start date"],["“Occupancy without rooms under repair”, on which one hotel steers","Local variant with its own name and rule"],["“Towels per hour” on one laundry crew’s board","Need not go into the dictionary"]]
```

### m13. Coverage gaps (no replacement; decide)

Every topic and level has items, but some things a level newly teaches are not tested: the three tests with a number that has no owner (choose); the percentile next to the average (kpicard, a large part of that lesson); branches that push each other (shape); the activity counter "what is different in the work" (activity, only as a distractor in b27); the change steps and "what it hides" (dictionary). steer has three items and kpicard three (b6, b7, b37). If the bank may grow, the percentile and the pushing branches come first; lesson cards cover both closely, so a new item needs a new angle.


## Re-review 1

Reviewed 23 Dec 2026, fix commit d8e1d296. Drafts were not edited. All replacements below were tried on a copy in `/tmp/claude-0/s/442179695426/scratchpad/review-kpis-bank/rr2/` (`sec.py`, `check.mjs`): `checkBank` 0 errors (warnings: no `num`, no `gap`), `lintBank` and `lintQuestion` 0 findings in nl and en, same shape in nl and en. Where an answer text changes, change it in `options` and in `answer` / `answers` (none of the changed options here is a key). Each Old text occurs once in its file.

### Verdict

Fix first, small round: three Important items (b16, b10, b44) and two Minor ones (b18, b14). No new items needed.

### The first review's findings

- **Solved, nl and en:** I1 to I20 and m1 to m12, with the deviations below. m13 (coverage) is answered by b43, b44 and b45; b44 needs R3.
- **b9** accepted: a second careful answer that waiting cannot make right; the key is no longer the only cautious one.
- **b10** accepted: the three orphans are plausible measures and none has a defensible arrow to installing faster. The non-orphan “second visit” needs R2.
- **b12** accepted: the minutes option records something but not what left or why.
- **b14** accepted: another laundry reporting it is no need of anyone; the technical department is now clearly right.
- **b16** accepted: “do not add” follows Neely's third test, and the stem rules out that dents show anything new about parcels. The explanation needs R1.
- **b18** accepted: showing the meeting how you watch it does not answer who uses the number. See R4.
- **b20, b22** accepted: the Dutch is natural and each has one answer.
- **b23** accepted: without “last month” and “this quarter” no wrong option becomes leading and movable.
- **b32** accepted: the stem gives the facts, the learner still has to draw the conclusion.
- **b4, b35** accepted: one answer each; b35's “together at one screen” is a real habit and wrong for the lesson's reason.
- **b43** accepted: all six statements are decidable. “After 5 days, already in the slowest tenth” is wrong (the line is at 12), “half wait longer than 4 days” cannot be taken from an average, and the explanation says so.
- **b45** accepted, though close to the order card: same four steps, but the learner has to spot breaks in plans, which the card does not ask.
- **Lesson questions in other clothes:** no changed or new item needs replacing for this. Closest: b36 with meaning#recall0 (the answer is again about time, but the wrong options differ) and b19 with prune#recall0 (the keeper, asked as prevention). No duplicate inside the bank.

### R1. b16: the explanation refutes a limit of one guard, the option claims a limit of two (Important)

Left over from the new case. The learner who picked “no more than two guards” is told that there is no limit of one.

- **nl** b16
  - Old: `Een vaste grens van één bewaker bestaat niet: hier zijn er al twee.`
  - New: `Een vaste grens van twee bewakers bestaat niet: het gaat erom of een cijfer iets nieuws laat zien.`

- **en** b16
  - Old: `There is no fixed limit of one guard: here there are two already.`
  - New: `There is no fixed limit of two guards: what counts is whether a number shows something new.`

### R2. b10: “share of working installations with a second visit” can be defended as an orphan (Important)

An installation that already works and then gets a visit has nothing to do with the time from contract to working installation, so a learner can rightly tick it as a fourth orphan. The option must say that the second visit comes before it works. Change the option and the explanation.

- **nl** b10
  - Old: `Aandeel werkende installaties met een tweede bezoek`
  - New: `Aandeel installaties dat na het eerste bezoek nog niet werkt`
- **nl** b10
  - Old: `Eerste bezoek, tweede bezoek en wat monteurs kunnen bepalen`
  - New: `Het eerste bezoek, of het daarna meteen werkt en wat monteurs kunnen bepalen`

- **en** b10
  - Old: `Share of working installations with a second visit`
  - New: `Share of installations not yet working after the first visit`
- **en** b10
  - Old: `The first visit, a second visit and what fitters can do decide`
  - New: `The first visit, whether it works right after and what fitters can do decide`

### R3. b44: the key is the only option that looks at the share of buyers (Important)

The colleague fears that fewer people buy, and only the key mentions buyers, so the item is solved without the lesson. Give two wrong options the same word with a wrong test.

- **nl** b44
  - Old: `De baliemedewerkers vragen of ze nu vaker horen dat het te duur is`
  - New: `Kopers aan de balie vragen of ze de nieuwe menu’s te duur vinden`
- **nl** b44
  - Old: `Beide takken een eigen doel geven en zien of ze allebei worden gehaald`
  - New: `Nagaan of bezoekers × aandeel kopers × bedrag nog de omzet geeft`
- **nl** b44
  - Old: `indrukken aan de balie zijn geen meting en twee doelen laten het verband niet zien.`
  - New: `wie nog koopt is niet degene die afhaakt, en dat de som klopt zegt niets over het verband.`

- **en** b44
  - Old: `Ask the counter staff whether they now hear “too dear” more often`
  - New: `Ask buyers at the counter whether they find the new menus too dear`
- **en** b44
  - Old: `Give both branches a target of their own and see if both are met`
  - New: `Check that visitors × share of buyers × amount still gives revenue`
- **en** b44
  - Old: `impressions at the counter are not a measurement and two targets do not show the link.`
  - New: `those who still buy are not the ones who drop out, and a sum that adds up says nothing about the link.`

### R4. b18: the explanation still answers an option that is gone (Minor)

“Sneller leveren” / “faster delivery” belonged to the replaced option; the new option (show it in the meeting) is not explained.

- **nl** b18
  - Old: `en vaak kijken of sneller leveren maakt er nog geen gebruikt cijfer van.`
  - New: `en vaak kijken of laten zien hoe je kijkt betekent nog niet dat iemand erop handelt of het mist.`

- **en** b18
  - Old: `and looking often or faster delivery does not make it used.`
  - New: `and looking often or showing how you look does not mean that anyone acts on it or misses it.`

### R5. b14: broken English sentence in the explanation (Minor, en only)

A “do” is missing (“what another laundry does not show”), so the sentence reads as the opposite of what is meant.

- **en** b14
  - Old: `Years on the board, ease of measuring and what another laundry does not show that anyone needs this number.`
  - New: `Years on the board, ease of measuring or another laundry’s choice do not show that anyone needs this number.`
