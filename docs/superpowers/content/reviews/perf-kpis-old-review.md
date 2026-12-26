# Review: perf.kpis, the four reworked old lessons (draft, commit dc8d20b5)

Reviewed: `old.{nl,en}.js`, `pictures.old.js`, `old.README.md` in `.claude/worktrees/kpis-old/docs/superpowers/content/drafts/perf.kpis/`, read together with the twelve drafted lessons. No draft was changed.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `perf.kpis.steer` (Basis) | **Changes needed** | the new slot r4 repeats a card sentence; two words of the trade are not explained |
| `perf.kpis.tree` (Werkkennis) | **Changes needed** | nothing asks about the two kinds of tree; a sum and "product" are not explained; the data check mixes two questions |
| `perf.kpis.kpicard` (Werkkennis) | **Changes needed** | situation above its level; card and question use different denominators |
| `perf.kpis.strategymap` (Expert) | **Changes needed** | the critique is aimed at the wrong work; the test part repeats `predict` |

The structure is good, the levels are right, and every carried slot is identical to live. All repairs are text. No second full rewrite is needed.

In the replacements ` ¶ ` stands for `\n\n` in the file. Everything below was applied to a copy and checked (see the end).

## Facts

| Claim | Outcome | Source |
|---|---|---|
| Nørreklit 2000: logic instead of cause, time lag ignored | **Both points hold, on secondary summaries only.** The article was not opened. But she wrote about the balanced scorecard, not about the strategy map or its arrows (Important 8) | [commentary](https://zenodo.org/records/3394893/files/15713__1_226677_LE_334805.pdf) and [survey article](https://senshu-u.repo.nii.ac.jp/record/12626/files/3021_0048_07.pdf), both seen in search summaries |
| A strategy is a set of hypotheses about cause and effect | **Holds, and it is Kaplan and Norton's own wording**: "A business strategy can be viewed as a set of hypotheses about cause-and-effect relationships", and the feedback system should be able to test them | "Using the Balanced Scorecard as a Strategic Management System" (HBR 1996, 2007 reprint), [text opened](https://mathieubcd.github.io/SGEMH/Session%202%20-%20Kaplan%20&%20Norton%202000.pdf) (the file name says 2000; the content is the 1996 article) |
| Strategy map: HBR 2000, book 2004 | **Article holds** (September-October 2000, 78(5), 167-176). The book year was not looked up again | [HBS](https://www.hbs.edu/faculty/Pages/item.aspx?num=6720), search summary |
| Fifteen to twenty-five measures | **Partly checked.** 20 to 25 is credited to the 1996 book by a secondary source; no source found for 15 to 20. The Dutch wording ("hoor je grofweg", "een ruwe richtlijn") is safe. The English says more than the Dutch (Minor 1) | [Emerald](https://www.emerald.com/insight/content/doi/10.1108/mbe.2006.26710baf.001/full/html), search summary |
| "Kaplan and Norton defend the map as ...; critics say it gives false precision" | **No source given.** Replaced by the 1996 statement (Important 8) | - |
| The last three factors "are the OEE factors" | **Not exact.** OEE counts speed as a share of the ideal speed, not as parts per hour (Important 4) | the app's own OEE definition in `kpicard` |
| 46%, 26 weeks, 31 measures, 340 of 400, 180 of 240 | **Hold** | recalculated |

## Important

### 1. steer#r4: write the question before it is pinned
The stem is the card sentence word for word, so it only tests recognition, and practice c3 tests the same link. This is the last moment to change it: once shipped the slot is fixed. The options, the key and its position stay.

`steer r4`
- nl old: `q: 'Bij welke invalshoek van de balanced scorecard hoort de vraag: kunnen we blijven verbeteren en waarde maken?'`
- nl new: `q: 'Een onderdelenfabrikant volgt winst per kwartaal, klachten over leveringen en omsteltijd op de pers. Onder welke invalshoek van de scorecard staat nog niets?'`
- en old: `q: 'Which view of the balanced scorecard goes with the question: can we continue to improve and create value?'`
- en new: `q: 'A parts manufacturer tracks profit per quarter, complaints about deliveries and changeover time on the press. Which view of the scorecard still has nothing under it?'`

`steer r4 why`
- nl old: `Het gaat om het vermogen om te blijven verbeteren, bijvoorbeeld met vaardigheden en systemen. Klant, financieel en interne processen hebben elk een eigen vraag.`
- nl new: `Winst is financieel, klachten horen bij de klant en omsteltijd bij de interne processen. Voor leren en groeien, zoals wat mensen kunnen, is er nog geen cijfer.`
- en old: `It is about the ability to keep improving, for example through skills and systems. Customer, financial and internal processes each have a question of their own.`
- en new: `Profit is financial, complaints belong to the customer and changeover time to the internal processes. For learning and growth, such as what people can do, there is no number yet.`


### 2. steer: "uitval" and "omstellen" are used unexplained at Basis
Both return in the picture, c3 and two higher lessons.

`steer views card 2`
- nl old: `Interne processen: uitval in de perslijn. Leren en groeien: het aandeel operators dat zelfstandig kan omstellen.`
- nl new: `Interne processen: uitval in de perslijn, dus stuks die weg moeten. Leren en groeien: het aandeel operators dat zelfstandig kan omstellen, dus de pers klaarmaken voor een ander product.`
- en old: `Internal processes: scrap on the press line. Learning and growth: the share of operators who can change over on their own.`
- en new: `Internal processes: scrap on the press line, so parts that are thrown away. Learning and growth: the share of operators who can change over on their own, so make the press ready for another product.`


### 3. tree: no question about math tree or logic tree, and r1 is given by its card
The two kinds of tree are what this level newly teaches, and no recall or practice item asks about them. `shape` (Gevorderd) builds on it. In the same part the card answers r1 one line before the question. Repair the card, leave r1 alone, and add one practice item.

`tree kinds card 2`
- nl old: `dan is de doorlooptijd hun som. Wint één stap een week, dan wint het totaal een week.`
- nl new: `dan is de doorlooptijd hun som.`
- en old: `lead time is their sum. When one step gains a week, the total gains a week.`
- en new: `lead time is their sum.`

`tree kinds simpler 2`
- nl old: `fietsen, trein en lopen na elkaar. Rijdt de trein sneller, dan ben je precies zoveel eerder binnen.`
- nl new: `fietsen, trein en lopen na elkaar. Tel je de drie tijden op, dan weet je hoe lang je onderweg bent.`
- en old: `cycling, train and walking, one after another. If the train is quicker, you arrive exactly that much earlier.`
- en new: `cycling, train and walking, one after another. Add up the three times and you know how long you are on the road.`

`tree kinds ask`

nl, old:
```js
ask: ['r1'],
        },
        {
          id: 'factors'
```
nl, new:
```js
ask: ['r1', 'c3'],
        },
        {
          id: 'factors'
```

en, old:
```js
ask: ['r1'],
        },
        {
          id: 'factors'
```
en, new:
```js
ask: ['r1', 'c3'],
        },
        {
          id: 'factors'
```

`tree c3 (new)`

nl, old:
```js
en pas na het splitsen weet je wat de onderste tak is die een eigenaar krijgt.',
        },
```
nl, new:
```js
en pas na het splitsen weet je wat de onderste tak is die een eigenaar krijgt.',
        },
        {
          q: 'Een magazijn tekent twee bomen. De eerste gaat over de kosten per maand: lonen, huur en transport. De tweede gaat over de vraag waarom ervaren medewerkers vertrekken. Welke soort boom past bij welke vraag?',
          options: ['Voor beide een rekenboom, zodat je van de takken weet hoeveel ze wegen', 'Voor beide een logische boom, omdat een formule ook niet kan kloppen', 'Kosten: een rekenboom, want posten tellen op. Vertrek: een logische boom', 'Kosten: een logische boom, want posten verschillen. Vertrek: een rekenboom'],
          answer: 'Kosten: een rekenboom, want posten tellen op. Vertrek: een logische boom',
          why: 'Lonen, huur en transport zijn samen echt de kosten. Voor vertrek kun je redenen noemen, maar er is geen som die van die redenen een aantal maakt. Een rekenboom zou daar preciezer lijken dan hij is.',
        },
```

en, old:
```js
and only after splitting do you know which lowest branch gets an owner.',
        },
```
en, new:
```js
and only after splitting do you know which lowest branch gets an owner.',
        },
        {
          q: 'A warehouse draws two trees. The first is about costs per month: wages, rent and transport. The second is about why experienced staff leave. Which kind of tree fits which question?',
          options: ['A math tree for both, so you know how much the branches weigh', 'A logic tree for both, since a formula can turn out to be wrong', 'Costs: a math tree, as the items add up. Leaving: a logic tree', 'Costs: a logic tree, as the items differ. Leaving: a math tree'],
          answer: 'Costs: a math tree, as the items add up. Leaving: a logic tree',
          why: 'Wages, rent and transport together really are the costs. For leaving you can name reasons, but no sum turns those reasons into a number. A math tree would look more precise there than it is.',
        },
```


### 4. tree, part factors: "product", OEE and the 46% are not explained
On a shop floor a "product" is a thing. r0 depends on the mathematical meaning. The 46% is a bare formula; laid out step by step it can be followed. OEE is not explained here and the claim about it is not exact.

`tree factors card 1`
- nl old: `De laatste drie zijn de OEE-factoren uit Capaciteit en flow (OEE en de zes grote verliezen).`
- nl new: `De laatste drie lijken op de drie delen van OEE, een maat voor hoe goed een machine haar geplande tijd benut. Meer daarover in Capaciteit en flow (OEE en de zes grote verliezen).`
- en old: `The last three are the OEE factors from Capacity and flow (OEE and the six big losses).`
- en new: `The last three resemble the three parts of OEE, a measure of how well a machine uses its planned time. More on that in Capacity and flow (OEE and the six big losses).`

`tree factors card 2`
- nl old: `In een product telt de relatieve verandering van een factor: hoe groot de stap is vergeleken met waar hij nu staat. En winsten vermenigvuldigen: stijgen de vier takken elk 10%, dan stijgt de top zo’n 46% (1,1 × 1,1 × 1,1 × 1,1 ≈ 1,46).`
- nl new: `De uitkomst van een vermenigvuldiging heet een product. Daarin telt de relatieve verandering van een factor: hoe groot de stap is vergeleken met waar hij nu staat. ¶ Winsten werken op elkaar door. Zet de top op 100 en laat de vier takken een voor een 10% stijgen: 100 wordt 110, dan 121, dan ruim 133, dan ruim 146. Samen zo’n 46%, geen 40%.`
- en old: `In a product, what counts is the relative change of a factor: how big the step is compared with where it stands now. And gains multiply: if the four branches each rise 10%, the top rises about 46% (1.1 × 1.1 × 1.1 × 1.1 ≈ 1.46).`
- en new: `The outcome of a multiplication is called a product. In it, what counts is the relative change of a factor: how big the step is compared with where it stands now. ¶ Gains build on each other. Set the top at 100 and let the four branches rise 10% one by one: 100 becomes 110, then 121, then just over 133, then just over 146. Together about 46%, not 40%.`


### 5. tree, part stop: two different checks run together, and c1 repeats the card
"Hardly varies" explains swings. "Biggest gap" shows where most is to be gained. A branch that has been steadily low for a year does not swing and can still be the best place to work. The card lets the learner drop such a branch. The key of c1 is also the card sentence again.

`tree stop card 1`
- nl old: `Toets de boom met data voordat je erop vertrouwt. Een tak die nauwelijks varieert, kan de schommeling bovenaan niet verklaren. Zoek de tak met het grootste gat ten opzichte van een realistisch niveau, en splits die verder.`
- nl new: `Toets de boom met data voordat je erop vertrouwt. Stel twee vragen. ¶ Waardoor schommelt de top? Zoek de tak die meebeweegt; een tak die nauwelijks varieert, verklaart de schommeling niet. ¶ Waar valt het meest te winnen? Zoek de tak met het grootste gat tot een realistisch niveau. Dat kan ook een tak zijn die al maanden even laag staat. Splits die verder.`
- en old: `Check the tree with data before you trust it. A branch that hardly varies cannot explain the swings at the top. Look for the branch with the biggest gap to a realistic level, and split that one further.`
- en new: `Check the tree with data before you trust it. Ask two questions. ¶ What makes the top swing? Look for the branch that moves along; a branch that hardly varies does not explain the swings. ¶ Where is most to gain? Look for the branch with the biggest gap to a realistic level. That can also be a branch that has been equally low for months. Split that one further.`

`tree c1`

nl, old:
```js
q: 'In de boom voor de goede output staat het aandeel goede stuks al een jaar elke week op 97 of 98%, terwijl de weekoutput flink schommelt. Wat zeg je over die tak?',
          options: ['Hij verklaart de schommeling niet; kijk naar de takken die wel bewegen', 'Hij is stabiel en goed gemeten, dus hem splits je als eerste verder op', 'Hij hoort niet in de formule, omdat hij van week tot week amper verandert', 'Hij is de belangrijkste, omdat de output niet zonder goede stuks kan'],
          answer: 'Hij verklaart de schommeling niet; kijk naar de takken die wel bewegen',
          why: 'Een cijfer dat bijna stilstaat kan grote schommelingen niet veroorzaken. Hij blijft wel in de formule staan, want de som heeft hem nodig.',
```
nl, new:
```js
q: 'De goede output van een perslijn zakt in sommige weken flink. Over acht weken stonden de uren op 80, het draaiaandeel tussen 58 en 76%, de snelheid op 200 stuks per draaiuur en het aandeel goed op 97 of 98%. Welke tak splits je op om de slechte weken te verklaren?',
          options: ['De uren, want zonder beschikbare uren komt er niets van de lijn', 'Het draaiaandeel, want daar zit het verschil tussen de weken', 'De snelheid, want sneller draaien geeft direct meer stuks', 'Het aandeel goed, want slechte stuks zijn verspilde tijd'],
          answer: 'Het draaiaandeel, want daar zit het verschil tussen de weken',
          why: 'De andere drie staan bijna stil, dus zij maken een week niet goed of slecht. Ze doen er wel toe: een vaste tak die laag staat, kan een goede plek zijn om winst te zoeken. Dat is een andere vraag.',
```

en, old:
```js
q: 'In the tree for good output, the share of good parts has been 97 or 98% every week for a year, while weekly output swings a lot. What do you say about that branch?',
          options: ['It does not explain the swings; look at the branches that do move', 'It is stable and well measured, so it is the first branch to break down', 'It does not belong in the formula, as it barely changes week to week', 'It matters most, because there is no output without good parts'],
          answer: 'It does not explain the swings; look at the branches that do move',
          why: 'A number that barely moves cannot cause large swings. It stays in the formula all the same, because the product needs it.',
```
en, new:
```js
q: 'Good output of a press line drops sharply in some weeks. Over eight weeks the hours stood at 80, the running share between 58 and 76%, the rate at 200 parts per running hour and the good share at 97 or 98%. Which branch do you split to explain the bad weeks?',
          options: ['The hours, since nothing comes off the line without them', 'The running share, since the weeks differ on that one', 'The rate, since running faster gives more parts at once', 'The good share, since bad parts are wasted time'],
          answer: 'The running share, since the weeks differ on that one',
          why: 'The other three hardly move, so they do not make a week good or bad. They still matter: a steady branch that stands low can be a good place to look for gains. That is a different question.',
```


### 6. kpicard: the card, the example and r0 use different denominators
The card divides by the lines that were *due*, r0 (pinned) by the lines that were *shipped*. That difference is exactly what this lesson is about: with "shipped" as the base, an order still on the shelf disappears from the number. Name it on the card and r0 can stay. Further: the scrap ratio has no sum, "query" is not explained, and "regel" means order line here and rule in the part `break`.

`kpicard ratio card 1`
- nl old: `In de teller staan alleen de regels die tegen die datum op tijd waren. Een regel die opnieuw is toegezegd, blijft te laat.`
- nl new: `In de teller staan alleen de orderregels die tegen die datum op tijd waren. Een orderregel die opnieuw is toegezegd, blijft te laat. ¶ Ook de noemer is een keuze: alleen wat verzonden is, of alles wat geleverd moest worden? Een orderregel die nog op de plank ligt, telt alleen in het tweede geval mee.`
- en old: `The numerator holds only the lines that were on time against that date. A re-promised line stays late.`
- en new: `The numerator holds only the order lines that were on time against that date. A re-promised order line stays late. ¶ The denominator is a choice too: only what was shipped, or everything that was due? An order line still on the shelf counts only in the second case.`

`kpicard ratio card 2`
- nl old: `terwijl het werk hetzelfde blijft: uitval per gestart stuk is lager dan uitval per goed stuk.`
- nl new: `terwijl het werk hetzelfde blijft. Stel: 100 stuks gestart, 10 weg, 90 goed. Uitval per gestart stuk is 10 van de 100, dus 10%. Uitval per goed stuk is 10 op 90, ruim 11%.`
- en old: `while the work stays the same: scrap per part started is lower than scrap per good part.`
- en new: `while the work stays the same. Say 100 parts are started, 10 thrown away, 90 good. Scrap per part started is 10 out of 100, so 10%. Scrap per good part is 10 against 90, just over 11%.`

`kpicard example intro`
- nl old: `Je leest de query achter het cijfer: regels worden gemeten tegen de laatste nieuwe toezegging, en tellen als op tijd zodra het eerste deel verzonden is.`
- nl new: `Je leest de query achter het cijfer, de opdracht waarmee het systeem het uitrekent. Orderregels worden gemeten tegen de laatste nieuwe toezegging, dus de datum na het opschuiven. En ze tellen als op tijd zodra het eerste deel verzonden is.`
- en old: `You read the query behind the number: lines are measured against the last re-promised date, and count as on time as soon as the first part has shipped.`
- en new: `You read the query behind the number, the instruction the system uses to work it out. Order lines are measured against the last re-promised date, so the date after the delay. And they count as on time as soon as the first part has shipped.`

`kpicard example formula`
- nl old: `Formule: regels volledig op tijd, gedeeld door de regels die aan de beurt waren`
- nl new: `Formule: orderregels volledig op tijd, gedeeld door alle orderregels die geleverd moesten worden`
- en old: `Formula: lines complete and on time, divided by the lines that were due`
- en new: `Formula: order lines complete and on time, divided by all order lines that were due`

The picture row changes with it (Pictures, below).

### 7. kpicard: new situation (agreed)
The live scene compares two plants, needs a two-step sum, and is what `change` teaches one level up. The new one is about filling in one card, uses the trigger, the percentile and the two-person test of this lesson, has no sum, and adds an office case.

`kpicard situation`

nl, old:
```js
scene: 'Een verpakkingsconcern vergelijkt de uitval van twee fabrieken: fabriek A rapporteert 1,8%, fabriek B 3,1%. De operationeel directeur van het concern wil ... (the whole situation object, up to sayIt)
```
nl, new:
```js
        scene: 'De teamleider van een servicedesk wil morgen een nieuw cijfer op het bord: “meldingen op tijd opgelost, doel 90%”. Je kijkt mee in het systeem. “Op tijd” staat nergens beschreven. Een melding die terugkomt, krijgt een nieuw nummer en telt dan als een nieuwe melding. En hoewel een melding gemiddeld na twee dagen klaar is, wachten sommige klanten drie weken.',
        ask: 'Wat stel je hem voor, voordat het cijfer op het bord gaat?',
        model: 'Ik zou zeggen dat het een nuttig cijfer is en dat we eerst samen de KPI-kaart invullen. Waar gebruik je het voor? Wat is op tijd, bijvoorbeeld binnen twee werkdagen? Telt een melding die terugkomt als nog niet opgelost? Wie is eigenaar, en onder welk niveau zoeken we een oorzaak? Naast het gemiddelde zet ik het 90e percentiel, zodat je de lange wachttijden ziet. Als test rekenen twee collega’s los van elkaar vorige week uit. Komen ze op hetzelfde cijfer, dan kan het op het bord.',
        rubric: ['Vult de open velden van de kaart in, zoals besluit, op tijd, eigenaar en actiegrens', 'Laat een keuze maken over meldingen die terugkomen', 'Toetst de definitie met twee mensen en dezelfde week'],
        pushback: {
          lines: ['Daar gaan we weer, een formulier. Iedereen hier weet toch wat op tijd is?', 'En als ik terugkomende meldingen meetel, sta ik meteen in het rood.'],
          model: 'Het kost ons een half uur, en dat scheelt discussie in elk overleg daarna. Laat twee mensen op je team eens opschrijven wat op tijd is; zeggen ze hetzelfde, dan ben je zo klaar. Dat het cijfer lager uitkomt, kan. Dan begin je met een eerlijk cijfer, en het doel kies je pas als je dat kent. Zullen we vanmiddag vorige week uitrekenen?',
          rubric: ['Erkent dat het tijd kost en dat rood vervelend is', 'Houdt vast aan een opgeschreven definitie voordat het cijfer op het bord gaat', 'Stelt een kleine stap voor met een moment'],
        },
      },
```

en, old:
```js
scene: 'A packaging group compares scrap across two plants: plant A reports 1.8%, plant B 3.1%. The group’s operations director wants plant B to copy plant A’s me ... (the whole situation object, up to sayIt)
```
en, new:
```js
        scene: 'The team lead of a service desk wants a new number on the board tomorrow: “tickets solved on time, target 90%”. You look at the system with him. “On time” is not described anywhere. A ticket that comes back gets a new number and then counts as a new ticket. And although a ticket is solved in two days on average, some customers wait three weeks.',
        ask: 'What do you propose to him before the number goes on the board?',
        model: 'I’d say it is a useful number and that we first fill in the KPI card together. What do you use it for? What is on time, for example within two working days? Does a ticket that comes back count as not yet solved? Who owns it, and below which level do we look for a cause? Next to the average I’d put the 90th percentile, so you see the long waits. As a test, two colleagues work out last week separately. If they get the same number, it can go on the board.',
        rubric: ['Fills in the open fields of the card, such as decision, on time, owner and trigger', 'Asks for a choice about tickets that come back', 'Tests the definition with two people and the same week'],
        pushback: {
          lines: ['Here we go, another form. Everyone here knows what on time means, right?', 'And if I count the tickets that come back, I’m in the red straight away.'],
          model: 'It takes us half an hour, and it saves arguments in every meeting after that. Ask two people on your team to write down what on time means; if they say the same, you’re nearly done. The number may well come out lower. Then you start from an honest figure, and you pick the target once you know it. Shall we work out last week this afternoon?',
          rubric: ['Acknowledges that it takes time and that red is unpleasant', 'Holds on to a written definition before the number goes on the board', 'Proposes a small step with a moment to do it'],
        },
      },
```


### 8. strategymap, part arrow: the critique is aimed at the wrong work
"Bekritiseerde dat" points at the strategy map and its arrows. Nørreklit's 2000 article is about the balanced scorecard; pinned r1 has it right. The defenders-and-critics line has no source. Kaplan and Norton's own 1996 wording fits the lesson better: the authors themselves wanted the links tested.

`strategymap arrow card 2`
- nl old: `Hanne Nørreklit (2000) bekritiseerde dat. Veel pijlen zijn logische verbanden en geen bewezen oorzaken: “lagere kosten geven meer marge” klopt door de rekensom, niet door wat er op de vloer gebeurt. En de vertraging wordt genegeerd: training van dit kwartaal zie je misschien pas een jaar later. ¶ Kaplan en Norton verdedigen de kaart als manier om strategie bespreekbaar te maken; critici zeggen dat ze schijnprecisie geeft.`
- nl new: `Hanne Nørreklit bekritiseerde in 2000 de balanced scorecard, waar de kaart op voortbouwt. Volgens haar zijn veel verbanden logisch en geen bewezen oorzaken, en wordt de vertraging genegeerd. Ons eigen voorbeeld: “lagere kosten geven meer marge” klopt door de rekensom, niet door wat er op de vloer gebeurt. En training van dit kwartaal zie je misschien pas een jaar later. ¶ Kaplan en Norton schreven zelf in 1996 dat een strategie bestaat uit hypothesen over oorzaak en gevolg, en dat je die moet kunnen toetsen.`
- en old: `Hanne Nørreklit (2000) criticised this. Many arrows are logical links rather than proven causes: “lower costs give more margin” is true because of the sum, not because of what happens on the floor. And the time lag is ignored: this quarter’s training may show only a year later. ¶ Kaplan and Norton defend the map as a way to make strategy discussable; critics say it gives false precision.`
- en new: `In 2000 Hanne Nørreklit criticised the balanced scorecard, which the map builds on. In her view many links are logical rather than proven causes, and the time lag is ignored. Our own example: “lower costs give more margin” is true because of the sum, not because of what happens on the floor. And this quarter’s training may show only a year later. ¶ Kaplan and Norton themselves wrote in 1996 that a strategy consists of hypotheses about cause and effect, and that you should be able to test them.`


### 9. strategymap, part test: repeats `predict`, and r2 lacks its step
Two lines side by side with a lag stated beforehand is the Gevorderd lesson `predict`. At Expert the new thing is the choice: which arrow first, and who decides when it fails. No card says why short changeovers can shorten lead time, so r2 (batch size) is a guess for anyone without shop-floor experience. The new card explains the mechanism without naming the blockage. It also says that the other arrows were checked; otherwise a map with one mark suggests that without saying so.

`strategymap test card 1`
- nl old: `Elk vak krijgt een maatstaf en een eigenaar. Bij de klant staat op de kaart: pijl hierheen: nog niet getest.`
- nl new: `Wie snel omstelt, kan vaker wisselen en kleinere series draaien. Een kleine serie houdt de machine korter bezet, dus de volgende order wacht korter. ¶ Elk vak krijgt een maatstaf en een eigenaar. In het vak Klant staat “pijl hierheen: nog niet getest”. De andere pijlen zijn in dit voorbeeld al nagekeken.`
- en old: `Each box gets a measure and an owner. On the customer box the map says: arrow into this box: not yet tested.`
- en new: `Quick changeovers let you switch more often and run smaller batches. A small batch keeps the machine busy for less time, so the next order waits less. ¶ Each box gets a measure and an owner. The Customer box says “arrow into this box: not yet tested”. The other arrows have been checked.`

`strategymap test card 2`
- nl old: `Toets zo’n pijl door de voorlopende maatstaf over de tijd naast de achterlopende te zetten, met de vertraging die je vooraf noemt. Beweegt het gevolg dan niet mee, dan klopt de pijl niet, of iets houdt het effect tegen.`
- nl new: `Hoe je twee lijnen naast elkaar legt, met een vertraging die je vooraf noemt, staat in de les Voorspelt het echt? Op een kaart staan meer pijlen dan je kunt toetsen, dus je kiest. Begin bij een pijl waar veel geld aan hangt en weinig bewijs voor is. ¶ Beweegt het gevolg niet mee, dan klopt de pijl niet, of iets houdt het effect tegen. Spreek vooraf af wie dan beslist.`
- en old: `Test such an arrow by plotting the leading measure next to the lagging one over time, with the lag you state up front. If the effect does not move along, the arrow is wrong, or something blocks it.`
- en new: `How to put two lines side by side, with a lag you state up front, is in the lesson Does it really predict? A map has more arrows than you can test, so you choose. Start with an arrow that carries a lot of money and has little evidence. ¶ If the effect does not move along, the arrow is wrong, or something blocks it. Agree beforehand who then decides.`

`strategymap test ask`

nl, old:
```js
ask: ['r2', 'c1'],
        },
        {
          id: 'clean'
```
nl, new:
```js
ask: ['r2', 'c1', 'c3'],
        },
        {
          id: 'clean'
```

en, old:
```js
ask: ['r2', 'c1'],
        },
        {
          id: 'clean'
```
en, new:
```js
ask: ['r2', 'c1', 'c3'],
        },
        {
          id: 'clean'
```

`strategymap c3 (new)`

nl, old:
```js
en dat is pas het beste als er geen doel blijkt te zijn.',
        },
```
nl, new:
```js
en dat is pas het beste als er geen doel blijkt te zijn.',
        },
        {
          q: 'Het managementteam van een metaalbedrijf kan dit halfjaar één pijl van zijn strategiekaart toetsen. Welke stel je voor?',
          options: ['Lagere inkoopprijs naar meer marge: de cijfers liggen al klaar', 'Kortere levertijd naar meer orders: vorig jaar twee keer bevestigd', 'Training naar minder uitval: veel budget, nog door niemand nagekeken', 'Nieuwe kantine naar minder verloop: klein bedrag, nog niet nagekeken'],
          answer: 'Training naar minder uitval: veel budget, nog door niemand nagekeken',
          why: 'Aan deze pijl hangt veel geld en er is geen bewijs voor. De marge volgt uit de rekensom, de levertijd is al bevestigd, en bij de kantine staat er weinig op het spel.',
        },
```

en, old:
```js
and is best only if no objective turns up.',
        },
```
en, new:
```js
and is best only if no objective turns up.',
        },
        {
          q: 'The management team of a metal company can test one arrow of its strategy map in the next six months. Which one do you propose?',
          options: ['Lower purchase price to more margin: the figures are ready to use', 'Shorter delivery time to more orders: confirmed twice last year', 'Training to less scrap: a large budget, and nobody has checked it', 'New canteen to lower staff turnover: a small sum, not checked yet'],
          answer: 'Training to less scrap: a large budget, and nobody has checked it',
          why: 'A lot of money hangs on this arrow and there is no evidence for it. The margin follows from the sum, the delivery time is already confirmed, and little is at stake with the canteen.',
        },
```


### 10. strategymap, part gaps: the card gives the key of r0
Repaired through the card. The remedy still appears in the worked case, applied to one example; that is acceptable.

`strategymap gaps card 1`
- nl old: `Een gat is het omgekeerde van een weescijfer: een doel zonder enige maatstaf. Niemand ziet dan of het beweegt, dus spreek een maatstaf en een eigenaar af.`
- nl new: `Loop de kaart ook andersom na: begin bij de doelen in plaats van bij de maatstaven. Een doel zonder enige maatstaf heet een gat. ¶ Een gat valt minder op dan een weescijfer. Een overbodig cijfer komt elke maand langs in het overleg. Wat niet gemeten wordt, staat op geen enkele lijst.`
- en old: `A gap is the reverse of an orphan: an objective with no measure at all. Nobody can see whether it moves, so agree a measure and an owner.`
- en new: `Go through the map the other way round too: start from the objectives instead of the measures. An objective with no measure at all is called a gap. ¶ A gap is harder to notice than an orphan. A needless number comes up in the meeting every month. What is not measured is on no list at all.`


### 11. The picture of the press line shows owners as drivers
In a driver tree what hangs below is what the number depends on. "Beschikbare uren" with "planning" below it therefore reads wrongly. It also stands one part before owners are taught. Move it to the part `owner` and name the role.

`tree picture out of factors`

nl, old:
```js
          pictures: [
            {
              id: 'perf.kpis.tree.press',
              alt: 'Een rekenboom: goede output van een perslijn per week, met daaronder vier factoren en bij elke factor de afdeling die erover gaat.',
            },
          ],
          ask: ['r0'],
```
nl, new:
```js
          ask: ['r0'],
```

en, old:
```js
          pictures: [
            {
              id: 'perf.kpis.tree.press',
              alt: 'A math tree: weekly good output of a press line, with four factors below and under each factor the department that owns it.',
            },
          ],
          ask: ['r0'],
```
en, new:
```js
          ask: ['r0'],
```

`tree picture into owner`

nl, old:
```js
          ask: ['r3', 'c0'],
```
nl, new:
```js
          pictures: [
            {
              id: 'perf.kpis.tree.press',
              alt: 'Een rekenboom: goede output van een perslijn per week, met daaronder vier factoren en bij elke factor de eigenaar.',
            },
          ],
          ask: ['r3', 'c0'],
```

en, old:
```js
          ask: ['r3', 'c0'],
```
en, new:
```js
          pictures: [
            {
              id: 'perf.kpis.tree.press',
              alt: 'A math tree: weekly good output of a press line, with four factors below and under each factor its owner.',
            },
          ],
          ask: ['r3', 'c0'],
```

`tree owner card 1`
- nl old: `heeft elke tak een logische eigenaar: planning voor de uren, onderhoud voor het draaiaandeel, engineering voor de snelheid, kwaliteit voor het aandeel goed.`
- nl new: `heeft elke tak een logische eigenaar. Beschikbare uren, eigenaar: planning. Draaiaandeel, eigenaar: onderhoud. Snelheid, eigenaar: engineering. Aandeel goed, eigenaar: kwaliteit.`
- en old: `each branch has a natural owner: planning for the hours, maintenance for the running share, engineering for the rate, quality for the good share.`
- en new: `each branch has a natural owner. Available hours, owner: planning. Running share, owner: maintenance. Rate, owner: engineering. Good share, owner: quality.`


## Minor

1. **strategymap count (en)** says more than the Dutch.

`M strategymap count (en)`
- en old: `For a business unit’s scorecard, roughly fifteen to twenty-five measures is the figure linked to Kaplan and Norton: a rough guide.`
- en new: `For a business unit’s scorecard you often hear roughly fifteen to twenty-five measures, usually with a reference to Kaplan and Norton: a rough guide.`

2. **strategymap c0:** one of the two keys is the card's own example.

`strategymap c0 option`
- nl old: `Lagere kosten bij gelijke omzet geven meer winstmarge`
- nl new: `Meer uren tegen hetzelfde uurloon geven hogere loonkosten`
- en old: `Lower costs on the same revenue give more profit margin`
- en new: `More hours at the same hourly wage give higher wage costs`

`strategymap c0 why`
- nl old: `Marge en omzet volgen uit hoe ze worden uitgerekend.`
- nl new: `Loonkosten en omzet volgen uit hoe ze worden uitgerekend.`
- en old: `Margin and revenue follow from how they are calculated.`
- en new: `Wage costs and revenue follow from how they are calculated.`

(The option occurs twice: in `options` and in `answers`.)
3. **strategymap, "extruder"** is not explained.

`M extruder`
- nl old: `zoals de omsteltijd op de extruder en`
- nl new: `zoals de omsteltijd op de extruder (de machine die de mantel om de kabel aanbrengt) en`
- en old: `such as changeover time on the extruder and`
- en new: `such as changeover time on the extruder (the machine that puts the jacket on the cable) and`

4. **kpicard c2 (en)** differs from the Dutch ("sommige klanten"). It occurs twice: `options` and `answer`.

`M kpicard c2 (en)`
- en old: `On line B one group of customers waits far longer than on line A`
- en new: `On line B some customers have to wait far longer than on line A`

5. **kpicard sayIt (en)** still uses the old name of the card.

`M kpicard sayIt (en)`
- en old: `and how a definition card prevents it.`
- en new: `and how a KPI card prevents it.`

6. **steer card 1:** `choose` sends a number to the report when someone else needs it, and drops it when nobody does. "For that team" makes the two fit.

`M steer KPI card`
- nl old: `is het een rapportagecijfer, geen KPI.`
- nl new: `is het voor dat team een rapportagecijfer, geen KPI.`
- en old: `it is a reporting number, not a KPI.`
- en new: `it is a reporting number for that team, not a KPI.`

7. **steer, leading:** promises more than `predict` allows.

`M steer leading`
- nl old: `Voorlopend zegt of je gaat winnen.`
- nl new: `Voorlopend laat zien of je op koers ligt.`
- en old: `Leading tells you whether you will.`
- en new: `Leading shows whether you are on course.`

8. **steer pushback (en):** "board" for the directors, while the same scene has a team board.

`M steer pushback (en)`
- en old: `in our agreements with the board and the regulator`
- en new: `in our agreements with senior management and the regulator`


Left as they are: the `kpicard` pre (close to `meaning`, but a fair warm-up), "board goal" in the `tree` pre (pinned r3 says "board number"), "raad van bestuur" / "the board" in the `strategymap` situation (there it really is the board), and the long key of steer#r1 (pinned).

## Slots

All 13 carried slots are identical to live in both languages (checked by script).

| Slot | Decision | Reason |
|---|---|---|
| `tree#r0` | **Seed** | The old item asked for a multiplication with the formula given. The new one asks for relative change, which the live lesson never explains. A box earned on the sum says nothing about the new question |
| `tree#r1` | **Carry** | Same steps, same numbers, same idea: halve one step and the total loses that half. List it in `micro-retyped-slots.json` |
| `strategymap#r0` | **Seed** | The old item was a count (31 - 9 + 2). The new one asks what an objective without a measure means. A different concept |
| `steer#r4` | **Keep appended, with the text of Important 1** | It covers what the old lesson did not teach: a question and an example per view. No box for those who already passed; the level counts as owned only after the lesson is taken again (design, section 6) |

So `micro-retyped-slots.json` gets **one** entry (`pm.perform.tree#r1`), not the three that `old-calc-rewrites.md` and `old.README.md` name. The other two are marked `seed` in the wave block.

## Pictures

Rendered at 320 px in both languages: no overlap, nothing cut off, letters about 13 px high.

- `steer.four`: right. No change.
- `tree.press`: Important 11.
- `kpicard.card`: right and readable; the formula row changes with Important 6.
- `strategymap.map`: works. The note is clearly the lighter line in the Customer box and says which arrow it means. Cause at the top and finance at the bottom is right for this lesson. No change.

Replacements in `pictures.old.js`:
- `L('planning', 'planning')` -> `L('owner: planning', 'eigenaar: planning')`
- `L('maintenance', 'onderhoud')` -> `L('owner: maintenance', 'eigenaar: onderhoud')`
- `L('engineering', 'engineering')` -> `L('owner: engineering', 'eigenaar: engineering')`
- `L('quality', 'kwaliteit')` -> `L('owner: quality', 'eigenaar: kwaliteit')`
- `L('lines complete and on time, divided by the lines that were due', 'regels volledig op tijd, gedeeld door de regels die aan de beurt waren')` -> `L('order lines complete and on time, divided by all order lines that were due', 'orderregels volledig op tijd, gedeeld door alle orderregels die geleverd moesten worden')`

## The sixteen lessons as one course

- **Topics few, lead, define, tree:** each of the four teaches its level's new step after Important 3 and 9. The 46% example stands in both `tree` and `shape`; the README allows that, and `shape` uses it for a different point (branches that push each other).
- **What left the old lessons has a place:** the written definition in `meaning`, growing boards in `prune`, standard or local in `basket`, overlap in `drivers`, the ERP change and comparing plants in `change`, group or local in `dictionary`.
- **Fell between two lessons:** the difference between shipped and due (now in `kpicard`), and which arrow to test first (now in `strategymap`). Nothing else that the plan promised is missing.
- **Reporting number:** two wordings, no conflict after Minor 6.

## The 45 text changes in the drafted lessons

Apply all 45: **37 as written, 8 with a different new text.** None is refused.

"Bestuur" and "directie" are not the same. In `dictionary` the reader is the management of a group with three plants, the part title and p0 already say "directie", and nothing in the lesson depends on a formal board. One word is right there, provided the first mention says which one. "Bestuursverslag" and "directieverslag" are both names for the statutory annual report, so neither fits an internal report.

| # | New text instead of the author's |
|---|---|
| 5 | `en kan de directie de vakjes controleren` |
| 6 | `and senior management can check the boxes` |
| 11 | `het maandrapport voor de directie van het concern rekent` |
| 12 | `in het directierapport, in een vergelijking` |
| 17 | `wat de directie er verkeerd uit kan lezen` |
| 20 | `Dat uit het directierapport of dat` |
| 33 | `The check for senior management` |
| 42 | `to the check for senior management that` |

5 and 6: the Dutch had "het bord", a translation of "the board". A wall board cannot check boxes; the directors are meant. 11: says which directors. 17: correct Dutch. 33 and 42: "the check before senior management" is not English.

**Five more, not on the list.** The lint findings the author wanted to clear are not cleared by 5 to 10 alone (`shape#p0` and `shape#r1` keep one), and `shape` has the same mistranslation once more:

| File | Old | New |
|---|---|---|
| `tree.nl.js` | `tot de formule elke maand bij de enquêtescores past` | `tot de formule maandelijks bij de enquêtescores past` |
| `tree.en.js` | `until it matches the survey scores each month` | `until it matches the monthly survey scores` |
| `tree.nl.js` | `zolang de snelheid elke week op de lijn wordt gemeten` | `zolang de snelheid wekelijks op de lijn wordt gemeten` |
| `tree.nl.js` | `Beloof het bord niet de vermenigvuldigde winst.` | `Beloof de directie niet de vermenigvuldigde winst.` |
| `tree.en.js` | `Do not promise the board the multiplied gain.` | `Do not promise senior management the multiplied gain.` |

Leave alone: "raad van bestuur" / "the board" in the `activity` situation (`lead`); there it is the real board.

## Checks

On a copy with every replacement above, the 45 and the five extra ones: the author's `check.mjs` gives 0 findings over all sixteen lessons (parts, word limits, labels, duplicates, unique terms, nl/en shape and key positions). The slot check reports only the intended differences in text that is not pinned. The module lint is clean in Dutch and has one finding in English, `steer#r1 offtopic`, which is pinned text: give it `lintOk` at wiring, as the author says. `validate.js` and the browser suites do not read drafts and were not run.

Copy and scripts: `/tmp/claude-0/s/442179695426/scratchpad/review-kpis-old/` (`apply.py` applies everything to `copy/`).

## Re-review 1

Commit af43a9a3, read against this review. **Verdict: approved with small texts.**

- All 11 Important and 8 Minor findings are solved in nl and en. The drafts are identical to the checked copy of the first review; no half sentence, doubled word or broken reference found ("this this week" in `lead.en.js` is correct English).
- New texts: facts and sums hold (100, 110, 121, 133, 146; 10 of 100 and 10 on 90), one defensible answer each, the tree data fit the stem, the cross-reference to "Voorspelt het echt?" exists and teaches the lag.
- "Directie" and "senior management" fit every changed sentence in `define`, `lead` and `tree`; "raad van bestuur" / "the board" stays where the board is meant.
- Over the sixteen lessons: 56 terms, no double; 142 questions, no question twice.

Each Old line occurs exactly once in its file (checked); all were applied to a copy and both files still load. Files are in `drafts/perf.kpis/`.

### 1. Minor: tree c3, the Dutch distractor says something else than the English
"ook niet kan kloppen" reads as "a formula cannot be right either"; the English says it can turn out wrong. Option only, not the key.

`old.nl.js`
- nl old: `'Voor beide een logische boom, omdat een formule ook niet kan kloppen'`
- nl new: `'Voor beide een logische boom, omdat een formule er ook naast kan zitten'`

### 2. Minor: tree c1, only the key speaks of the weeks
Stem "slechte weken", and only the key repeats it (checklist: only the key uses the question's words). Give one distractor the same word with a wrong conclusion.

`old.nl.js`
- nl old: `'De snelheid, want sneller draaien geeft direct meer stuks'`
- nl new: `'De snelheid, want sneller draaien maakt een slechte week weer goed'`

`old.en.js`
- en old: `'The rate, since running faster gives more parts at once'`
- en new: `'The rate, since running faster makes up for a bad week'`

### 3. Minor: strategymap, part gaps, an orphan is called needless
An orphan has no arrow, but the reveal below says some are needed by finance or the law.

`old.nl.js`
- nl old: `Een overbodig cijfer komt elke maand langs in het overleg.`
- nl new: `Een weescijfer komt elke maand langs in het overleg.`

`old.en.js`
- en old: `A needless number comes up in the meeting every month.`
- en new: `An orphan comes up in the meeting every month.`

### 4. Minor: tree, part stop, the simpler text pulls against the repaired card
The card now says a steady branch can be where most is to gain; "not the lamp that always uses the same" says to skip a steady one.

`old.nl.js`
- nl old: `Je zoekt niet bij het lampje dat altijd hetzelfde gebruikt, maar bij het apparaat waar het meeste te winnen valt.`
- nl new: `Je kijkt niet alleen bij wat de ene maand meer gebruikt dan de andere. Ook een oude koelkast die elke maand evenveel slurpt, kan de plek zijn waar het meeste te winnen valt.`

`old.en.js`
- en old: `You do not start with the little lamp that always uses the same, but with the appliance where there is most to gain.`
- en new: `You do not only look at what uses more one month than another. An old fridge that gulps the same amount every month can also be where there is most to gain.`

### 5. Minor (carried block, not changed by the script): steer c3 repeats the card pair for pair
The card just above gives all four examples with their view, so the match is copying. New examples, none used in r4 or c2; the picture and the card stay.

`old.nl.js`
- nl old: `['Marge per order', 'Financieel'],`
- nl new: `['Kosten per geperst onderdeel', 'Financieel'],`

`old.nl.js`
- nl old: `['Leverbetrouwbaarheid tegen de gevraagde datum', 'Klant'],`
- nl new: `['Klachten over beschadigde onderdelen', 'Klant'],`

`old.nl.js`
- nl old: `['Uitval in de perslijn', 'Interne processen'],`
- nl new: `['Stilstand van de pers door storingen', 'Interne processen'],`

`old.nl.js`
- nl old: `['Aandeel operators dat zelfstandig kan omstellen', 'Leren en groeien'],`
- nl new: `['Ingevoerde verbeterideeën van operators', 'Leren en groeien'],`

`old.nl.js`
- nl old: `why: 'Marge is wat de aandeelhouders zien, leverbetrouwbaarheid wat de klant merkt, uitval hoort bij hoe het werk loopt, en zelfstandig omstellen bij het vermogen om te blijven verbeteren.',`
- nl new: `why: 'Kosten raken wat de aandeelhouders zien, beschadigde onderdelen merkt de klant, storingen horen bij hoe het werk loopt, en ideeën van operators bij het vermogen om te blijven verbeteren.',`

`old.en.js`
- en old: `['Margin per order', 'Financial'],`
- en new: `['Cost per pressed part', 'Financial'],`

`old.en.js`
- en old: `['Delivery reliability against the requested date', 'Customer'],`
- en new: `['Complaints about damaged parts', 'Customer'],`

`old.en.js`
- en old: `['Scrap on the press line', 'Internal processes'],`
- en new: `['Press stoppages caused by breakdowns', 'Internal processes'],`

`old.en.js`
- en old: `['Share of operators who can change over on their own', 'Learning and growth'],`
- en new: `['Improvement ideas from operators put into use', 'Learning and growth'],`

`old.en.js`
- en old: `why: 'Margin is what the shareholders see, delivery reliability what the customer notices, scrap belongs to how the work runs, and changing over alone to the ability to keep improving.',`
- en new: `why: 'Costs affect what the shareholders see, damaged parts are what the customer notices, breakdowns belong to how the work runs, and operators’ ideas to the ability to keep improving.',`
