# Review: perf.dashboards B3 `notation` (samelook, variance, standard, convert)

23 Dec 2026. Drafts at commit 4199685b, nl and en, with the pictures. Read against the proposal (B3), the writing checklist, the dashboards notes, the content rules, and the drafts of `decisions`, `charts` and `perf.variation`.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `samelook` | **Changes needed, small** | Clear and right for a beginner. One false sentence about plan and forecast, one unsourced claim, two keys copied from their card. |
| `variance` | **Changes needed** | Every number and every verdict is right. But the lesson says a sign can replace the colour, and its own example shows it cannot. Four questions need replacing. |
| `standard` | **Changes needed** | Honest about the evidence, but the two studies are told too loosely. An order question whose steps can be swapped, and keys that repeat the card. |
| `convert` | **Changes needed** | The right steps and the right tone. The text points left and right at a chart that stands top and bottom, and half of the questions ask the same thing twice. |

35 findings: 20 Important, 15 Minor. No lesson, id, recall count or practice count changes.

**How to read the edits.** `\n` is the line break as it stands inside the text. Apply them in the order of this file; a later edit may build on an earlier one (T3 and T7). In a replaced question the key keeps the position shown.

**Checked by script on a copy with all edits applied:** every old text was found the expected number of times. The author's checks (lesson, parts, picture, label, parity, question lint, module lint) give zero findings. Keys stand at positions 1 to 4 as 6, 6, 9 and 8. No key is more than 15 percent longer or shorter than every other option. All charts and the table were rendered at 320 px, light and dark, nl and en: no text outside the picture and none overlapping. No browser suite was run.

## The points you asked about

1. **Plus, minus, good and bad.** All recalculated, all right. Costs 53, 48, 56, 47 against 50: +3, −2, +6, −3, bad, good, bad, good. Sales +4, −2, +3, −5: good, bad, good, bad. Quiz: scrap −4 good, output −6 bad, overtime +8 bad, complaints −2 good. 56 − 50 = 6 and 6 of 50 = 12 percent; 34 − 30 = 4; 200 − 188 = 12; 60 − 52 = 8; 4 of 5 is a longer bar than 30 of 50. Two percentages of percentages become points (V6).
2. **Red and the rule for red.** Not in conflict, but not clear for a beginner: the lesson says it is “another question” and stops. V2 adds the answer in two sentences and links to `board` for the full rule.
3. **Colour never alone.** Decision: **no change to `src/core/chart.js`.** The words in the row labels work: at 320 px every row reads “mrt, slecht … +6”, and the fold reads the same. The chart without green and red is the grey-screen test that the lesson teaches, so the text now says that it is on purpose (V2). A tone per value would need a new field, its checks, the drawing, two colours in two themes, high contrast and the words in the fold, for one picture. What had to change is the lesson: the sign alone is not enough, the word is (V1).
4. **Dark mode.** Decision: **change the word, not the colour.** See below.
5. **Two subtractions.** Fine. The rule is one basic sum per lesson, and `samelook` r4 and `variance` r0 stand in two lessons. They test different things: which comparison, and which verdict. The limit of two per bank is about the bank: it is for the whole module, so B3 should not count on both.
6. **The table at 320 px.** Readable. Two cells get shorter (T7).
7. **Overlap with `charts`.** No term is defined twice. The axis and sorting stay in `charts`. “Dezelfde schaal” is in `dense` for small multiples and here for two charts that are compared; the proposal gives it to both, and the questions differ after V5. One clash: `charts` uses outlined for district South (S8).
8. **`convert`.** One department, the junior proposes and the client decides, and the project lead is named in the parts on the first report and in the faded example. Experienced readers are taken seriously; C5 gives them the fact from the study that is about them.
9. **Levels.** Each lesson adds what the proposal promises. IBCS is named first at Gevorderd.

## Dark mode

`.ch-bar-light` in `styles.css` is `--ink-2` at 35 percent on the card. On the light card that gives a light grey bar next to a dark petrol one: “lichter” is right. On the dark card it gives #405756 next to #5C9FAE (relative luminance 0.09 against 0.30): last year is the darker one, and the fold still says “lichter”. In both themes the bar is closer to the background and so less prominent, which is what the look is for. A really lighter bar in dark mode would make last year stand out more than actual.

So the word changes to one that is right in both, in the shared text for the fold. Two words in `src/i18n.js`, no drawing code:

- **src/i18n.js** (en, line 268)
  - Old: `chartLook_light: 'lighter',`
  - New: `chartLook_light: 'faint',`
- **src/i18n.js** (nl, line 954)
  - Old: `chartLook_light: 'lichter',`
  - New: `chartLook_light: 'vaag',`

No test in `tests/` or `e2e/` names the old words. The only other draft with this look is `perf.data` (`shape.pictures.js`, month 1); its text does not use “lichter”. The lesson edits are S2 and C1; they are right with or without the change in `i18n.js`, but the fold and the text only match with it.

## Sources, opened on 23 Dec

- **IBCS Standards 1.2** (ibcs.com/wp-content/uploads/2026/06/IBCS_v1-2_2024-05-16.pdf), text read. UN 3.2: measured data solid dark, an earlier period in a comparison a lighter solid fill, plan outlined, expected data hatched. UN 4.1: a variance with a positive impact green, a negative one red. Without colour: red becomes dark grey and green light grey. Positive values carry a plus only as variances. CH 4.1: the same scale for the same unit. The lessons agree with all of it. Version 2.0 is the current one; its PDF is for members and was not read. The README should say so.
- **ISO 24896.** iso.org refused the request. Confirmed on ibcs.com/iso-24896: published 11 June 2026, title *Notation for business reporting*, based on the IBCS notation; a search listing of the ISO page and of BSI gives the same title and month. The lessons claim no more than this.
- **Siba, Németh and Katona (2026)**, *Statisztikai Szemle* 104(8), 711–732, full PDF, method, results and summary read. 12 employees of one company, 5 tasks on both screens in random order. Time, right answers, and two rating questions. Faster on average with IBCS (11 of 12 people); 51 of 60 right on both. Looking up one article: 58.5 against 47.0 seconds, 6 against 10 of 12 right; the time difference is significant, the difference in right answers is not (p = 0.219). All 12 rated the new screen as better suited; the old one was rated easier. The one slower person probably used the dashboard most, the authors say. It compared a whole dashboard, not the four looks.
- **TU Munich study** (Freyer, Linde, Schulz, Proff; blueforte 2019), management summary read, full study not. 90 students of business or IT, tasks on several reports, each in a usual and an IBCS design with other values, random order. It measured time and right answers, and claims 46 percent faster and 61 percent “fewer errors”, elsewhere called “accuracy of decisions”. Leaving the numbers out is right. It measured answers in a lab, not decisions at work.
- **Birch (2012)**, abstract as quoted in a search result (PubMed 22472762), page itself not opened: about 8 percent of men in European Caucasians. “1 op de 12” holds.
- **Craft, labelled or presented as advice:** which report goes first, old and new side by side, the weeks of trying (“uit ervaring, niet uit onderzoek”), the exception rule. That programs colour by series order says “vaak”; fine as experience.

## `samelook`: Plan en werkelijk, altijd hetzelfde

### S1. Important. “Plan en verwachting zijn nog niet gebeurd” is not true

The chart one card further shows a plan for quarter three, which is over. What sets plan and forecast apart is that nobody measured them.

- **notation.nl.js**
  - Old: `Werkelijk en vorig jaar zijn gemeten. Plan en verwachting zijn nog niet gebeurd.`
  - New: `Werkelijk en vorig jaar zijn gemeten. Plan en verwachting niet: het plan is vooraf bedacht, de verwachting is een schatting van nu.`
- **notation.en.js**
  - Old: `Actual and last year have been measured. Plan and forecast have not happened yet.`
  - New: `Actual and last year have been measured. Plan and forecast have not: the plan was thought up beforehand, the forecast is an estimate made now.`

### S2. Important. “Lichter” is wrong in dark mode

See “Dark mode”. The word that is right on both backgrounds is “vaag” / “faint”: closer to the background than the full bar. The lesson then uses the word of the fold.

- **notation.nl.js**
  - Old: `vorig jaar lichter (vaag) gevuld, plan omlijnd`
  - New: `vorig jaar vaag gevuld (op wit papier: lichter), plan omlijnd`
- **notation.en.js**
  - Old: `last year is filled lighter (faint), plan is outlined`
  - New: `last year is filled faintly (lighter, on white paper), plan is outlined`
- **notation.nl.js**
  - Old: `vorig jaar lichter, plan omlijnd, werkelijk gevuld in kwartaal drie`
  - New: `vorig jaar vaag, plan omlijnd, werkelijk gevuld in kwartaal drie`
- **notation.en.js**
  - Old: `last year lighter, plan outlined, actual filled in quarter three`
  - New: `last year faint, plan outlined, actual filled in quarter three`

### S3. Important. r2: the key is the card (“verwachting gearceerd”)

The card gives the look of a forecast; the question asks for it back. The new one applies it: which kind of number is this?

**notation.nl.js, `samelook` r2**: replace the whole question with

```js
        {
          q: 'Het is oktober. Een collega tekent november en december als gevulde staven, “want die cijfers zijn bijna zeker”. Gevuld betekent in jullie rapport werkelijk. Wat klopt?',
          options: [
            'De staven kunnen zo blijven, want bijna zeker is bijna gemeten',
            'Ze horen omlijnd, want deze maanden zijn nog niet voorbij',
            'Ze horen gearceerd, want het is een schatting van nu',
            'De maanden tot oktober horen ook gearceerd, want het jaar loopt nog',
          ],
          answer: 'Ze horen gearceerd, want het is een schatting van nu',
          why: 'Wat je nu denkt dat er komt, is een verwachting, hoe zeker ook. Omlijnd is voor het plan: wat jullie vooraf wilden halen. De maanden tot oktober zijn gemeten en blijven gevuld.',
        },
```

**notation.en.js, `samelook` r2**: replace the whole question with

```js
        {
          q: 'It is October. A colleague draws November and December as filled bars, “because those numbers are almost certain”. In your report, filled means actual. What is right?',
          options: [
            'The bars can stay, because almost certain is almost measured',
            'They should be outlined, because these months are not over yet',
            'They should be hatched, because it is an estimate made now',
            'The months up to October should be hatched too, as the year is not over',
          ],
          answer: 'They should be hatched, because it is an estimate made now',
          why: 'What you now think will come is a forecast, however certain. Outlined is for the plan: what you set out to reach beforehand. The months up to October have been measured and stay filled.',
        },
```


### S4. Important. r5: the key is step 3 of the worked example, nearly word for word

The learner reads “je laat de maker beide pagina’s zien en vraagt op alle pagina’s dezelfde vorm” and taps the same sentence. The new question makes him find the page himself, in words.

**notation.nl.js, `samelook` r5**: replace the whole question with

```js
        {
          q: 'De afspraak: werkelijk gevuld, plan omlijnd, vorig jaar vaag, verwachting gearceerd. Pagina 1 toont werkelijk gevuld en plan omlijnd. Pagina 2: werkelijk gevuld, verwachting gearceerd. Pagina 3: plan omlijnd, verwachting gevuld. Welke pagina meld je bij de maker?',
          options: [
            'Pagina 1, want daar ontbreekt de verwachting',
            'Pagina 2, want daar ontbreekt het plan',
            'Pagina 1 en 2, want die tonen niet dezelfde soorten',
            'Pagina 3, want daar lijkt de verwachting gemeten',
          ],
          answer: 'Pagina 3, want daar lijkt de verwachting gemeten',
          why: 'Op pagina 3 heeft de verwachting de vorm van werkelijk, dus een lezer houdt een schatting voor een uitkomst. Een pagina hoeft niet alle soorten te tonen.',
        },
```

**notation.en.js, `samelook` r5**: replace the whole question with

```js
        {
          q: 'The agreement: actual filled, plan outlined, last year faint, forecast hatched. Page 1 shows actual filled and plan outlined. Page 2: actual filled, forecast hatched. Page 3: plan outlined, forecast filled. Which page do you report to the maker?',
          options: [
            'Page 1, because the forecast is missing there',
            'Page 2, because the plan is missing there',
            'Pages 1 and 2, because they do not show the same kinds',
            'Page 3, because the forecast looks measured there',
          ],
          answer: 'Page 3, because the forecast looks measured there',
          why: 'On page 3 the forecast has the look of actual, so a reader takes an estimate for a result. A page does not have to show every kind.',
        },
```


### S5. Important. c0 claims what “most people” read into a filled bar

No source for that. What is true and enough: it is a widely used agreement. The name IBCS comes only at Gevorderd.

- **notation.nl.js** (twice: option and answer)
  - Old: `“Draai het liever om: gevuld lezen mensen meestal als wat gemeten is.”`
  - New: `“Draai het liever om: gevuld voor werkelijk is een veelgebruikte afspraak.”`
- **notation.en.js** (twice: option and answer)
  - Old: `“Rather swap them: people mostly read filled as what was measured.”`
  - New: `“I would swap them: filled for actual is a widely used agreement.”`
- **notation.nl.js**
  - Old: `Maar een nieuwe lezer of een ander rapport verwacht vaak gevuld voor gemeten. Met de gangbare keuze voorkom je verwarring daarbuiten.`
  - New: `Maar lezers zien ook andere rapporten, en daar is gevuld vaak werkelijk. Met de gangbare keuze voorkom je dat zij zich vergissen.`
- **notation.en.js**
  - Old: `But a new reader or another report often expects filled for measured. With the common choice you avoid confusion outside this report.`
  - New: `But readers see other reports too, where filled is often actual. With the common choice you keep them from making a mistake.`

### S7. Minor. r3: two wrong options nobody would pick

- **notation.nl.js**
  - Old: `Een legenda mag volgens de regels niet op een rapportpagina`
  - New: `De meeste lezers weten niet wat een legenda is of waar hij staat`
- **notation.en.js**
  - Old: `A key is not allowed on a report page under the rules`
  - New: `Most readers do not know what a key is or where to find it`
- **notation.nl.js**
  - Old: `Het plan is op elke pagina een ander getal, niet een andere soort`
  - New: `De legenda moet dan ook nog op elke pagina op dezelfde plek staan`
- **notation.en.js**
  - Old: `The plan is a different number on each page, not a different kind`
  - New: `The key would then also have to sit in the same place on every page`

### S8. Minor. The agreement is about kinds of number, not about teams

In `charts` (`question.forms`) outlined is district South. One sentence keeps the two topics together.

- **notation.nl.js**
  - Old: `Zet ook de naam bij de reeks. In de grafiek`
  - New: `Zet ook de naam bij de reeks: in een grafiek met twee teams kan omlijnd gewoon het tweede team zijn. In deze grafiek`
- **notation.en.js**
  - Old: `Also put the name with the series. In the chart, quarter three`
  - New: `Name each series too: in a chart of two teams, outlined may simply be team two. Here, quarter three`

## `variance`: Afwijkingen laten zien

### V1. Important. A sign is not a verdict

The lesson says “een teken of woord” is enough without colour. Its own example shows that it is not: +4 is bad for costs and good for sales. The sign gives the direction, the word gives the verdict; without colour the word is needed. This runs through the gist, the card, the simpler text and c1.

- **notation.nl.js**
  - Old: `kleur het naar goed of slecht en zet er een teken of woord bij.`
  - New: `kleur het naar goed of slecht en zet teken en woord erbij.`
- **notation.en.js**
  - Old: `colour it by good or bad and add a sign or a word.`
  - New: `colour it by good or bad and add the sign and the word.`
- **notation.nl.js**
  - Old: `Geef elke afwijking naast de kleur ook een teken of woord: plus of min, “goed” of “slecht”. Ongeveer`
  - New: `Zet naast de kleur ook een teken en een woord. Plus of min zegt de richting, “goed” of “slecht” het oordeel. Alleen een plus is niet genoeg: die is bij kosten slecht en bij omzet goed.\n\nOngeveer`
- **notation.en.js**
  - Old: `Besides the colour, give every variance a sign or a word: plus or minus, “good” or “bad”. About`
  - New: `Besides the colour, add a sign and a word. Plus or minus gives the direction, “good” or “bad” the verdict. A plus alone is not enough: it is bad for costs and good for sales.\n\nAbout`
- **notation.nl.js**
  - Old: `Een woord of teken werkt in elk geval.`
  - New: `Een woord werkt in elk geval.`
- **notation.en.js**
  - Old: `A word or sign works in any case.`
  - New: `A word works in any case.`
**notation.nl.js, `variance` c1**: replace the whole question with

```js
        {
          q: 'Een rapport toont kosten en omzet met groene en rode staven, met plus of min bij elke staaf. Iemand drukt het af in zwart-wit. Is nu nog te zien wat goed is?',
          options: [
            'Ja, want plus betekent goed en min betekent slecht',
            'Ja, want rood wordt op papier donkerder dan groen',
            'Nee, want het teken toont de richting, niet het oordeel',
            'Nee, want op papier valt een plus of min niet op',
          ],
          answer: 'Nee, want het teken toont de richting, niet het oordeel',
          why: 'Plus 4 is bij kosten slecht en bij omzet goed. Zonder kleur moet er een woord bij staan: goed of slecht. Of rood op papier donkerder wordt, hangt af van de gekozen tinten.',
        },
```

**notation.en.js, `variance` c1**: replace the whole question with

```js
        {
          q: 'A report shows costs and sales with green and red bars, with a plus or minus by each bar. Someone prints it in black and white. Can you still see what is good?',
          options: [
            'Yes, because plus means good and minus means bad',
            'Yes, because red prints darker than green',
            'No, because the sign shows the direction, not the verdict',
            'No, because a plus or minus does not stand out on paper',
          ],
          answer: 'No, because the sign shows the direction, not the verdict',
          why: 'Plus 4 is bad for costs and good for sales. Without colour a word has to be there: good or bad. Whether red prints darker depends on the shades chosen.',
        },
```


### V2. Important. Red against the rule for red: the beginner is sent on without an answer

“Of je dan een oorzaak zoekt, is een andere vraag” is true, but it does not say what to do. The rule is short enough to say here, in the words of `perf.variation.signals`: no search for a cause yet; first the action line or a signal. The full rule stays in `board`. The worked example then models it, and drops the hint at a cause behind one good month.

- **notation.nl.js**
  - Old: `Rood zegt: slechter dan plan. Of je dan een oorzaak zoekt, is een andere vraag (“Een prestatiebord dat stuurt”). In de grafiek staan alleen de verschillen, met goed of slecht in woorden.`
  - New: `Rood zegt alleen: slechter dan plan. Eén rode week of maand is nog geen reden om een oorzaak te zoeken. Vraag eerst: is een afgesproken actiegrens overschreden, of is er een signaal? Zie “Een prestatiebord dat stuurt”.\n\nDe grafiek toont alleen de verschillen, met opzet zonder groen en rood. Lees het woord.`
- **notation.en.js**
  - Old: `Red says: worse than plan. Whether you then look for a cause is another question (“A performance board that steers”). The chart shows only the differences, with good or bad in words.`
  - New: `Red only says: worse than plan. One red week or month is no reason yet to look for a cause. First ask: was an agreed action line crossed, or is there a signal? See “A performance board that steers”.\n\nThe chart shows only the differences, without green and red on purpose. Read the word.`
- **notation.nl.js**
  - Old: `In februari was het verschil min 2: lagere kosten, dus goed. Als dat komt door uitgesteld werk, schrijf dat er dan bij.`
  - New: `In februari was het verschil min 2: minder uitgegeven dan gepland, dus “goed”. Beide woorden zeggen alleen hoe de maand tegenover het plan staat. Een oorzaak zoek je nog niet.`
- **notation.en.js**
  - Old: `In February the gap was minus 2: lower costs, so good. If that comes from work put off, write that next to it.`
  - New: `In February the gap was minus 2: less spent than planned, so “good”. Both words only say how the month stands against the plan. You do not look for a cause yet.`

### V3. Important. r1: the stem already answers its own key

The team lead says “dan vorige week”; the key asks whether he compares with last week. The new question tests what the card is for: a variance inside the ordinary variation. The learner gets the ordinary range (rule 17) and does not calculate.

**notation.nl.js, `variance` r1**: replace the whole question with

```js
        {
          q: 'Het plan is 50 overuren per week. Deze week waren het er 52. Weken van 44 tot 57 uur zijn hier gewoon. Wat zeg je?',
          options: [
            'Er is geen afwijking, want 52 valt binnen het gewone',
            'Er is een afwijking van 2 uur, binnen de gewone spreiding',
            'De spreiding is 2 uur, want zoveel ligt het boven het plan',
            'Er is een afwijking van 2 uur, dus we zoeken de oorzaak',
          ],
          answer: 'Er is een afwijking van 2 uur, binnen de gewone spreiding',
          why: 'De afwijking is het gat met het plan: 2 uur. De spreiding is hoeveel het cijfer uit zichzelf beweegt, hier van 44 tot 57. Beide zijn waar, en een oorzaak zoeken is hier te vroeg.',
        },
```

**notation.en.js, `variance` r1**: replace the whole question with

```js
        {
          q: 'The plan is 50 hours of overtime a week. This week it was 52. Weeks of 44 to 57 hours are ordinary here. What do you say?',
          options: [
            'There is no variance, because 52 is within the ordinary range',
            'There is a variance of 2 hours, within the ordinary variation',
            'The variation is 2 hours, because it is that far above plan',
            'There is a variance of 2 hours, so we look for the cause',
          ],
          answer: 'There is a variance of 2 hours, within the ordinary variation',
          why: 'The variance is the gap with the plan: 2 hours. The variation is how much the number moves by itself, here from 44 to 57. Both are true, and looking for a cause is too early here.',
        },
```


### V4. Important. r3 is the third question on “cost up is bad, sales up is good”

The pre-question, the card, the simpler text, r2, r3, c0 and the situation all ask it, and in r3 the right side gives the words (“we gaven meer uit” with Kosten). What nobody asks is the other half of the card: agree which side is good, with the owner.

**notation.nl.js, `variance` r3**: replace the whole question with

```js
        {
          q: 'Een magazijn heeft 10 procent minder voorraad dan gepland. De maker van het rapport vraagt jou welke kleur dat krijgt. Wat antwoord je?',
          options: [
            'Groen, want minder voorraad betekent minder geld dat vastligt',
            'Rood, want er ligt minder dan het plan en dat is een tekort',
            'Nog geen kleur, tot de eigenaar zegt welke kant hier goed is',
            'Groen of rood per week, naar hoe druk het toen was',
          ],
          answer: 'Nog geen kleur, tot de eigenaar zegt welke kant hier goed is',
          why: 'Minder voorraad kan goed zijn (minder geld dat vastligt) en slecht (orders die moeten wachten). Welke kant goed is, spreek je één keer af met de eigenaar van het cijfer, en dat blijft zo.',
        },
```

**notation.en.js, `variance` r3**: replace the whole question with

```js
        {
          q: 'A warehouse holds 10 percent less stock than planned. The maker of the report asks you which colour that gets. What do you answer?',
          options: [
            'Green, because less stock means less money tied up',
            'Red, because there is less than planned and that is a shortage',
            'No colour yet, until the owner says which side is good here',
            'Green or red per week, depending on how busy it was',
          ],
          answer: 'No colour yet, until the owner says which side is good here',
          why: 'Less stock can be good (less money tied up) and bad (orders that have to wait). Which side is good, you agree once with the owner of the number, and it stays that way.',
        },
```


### V5. Important. r4: “eigen schaal, dan zie je de details” is right as long as nobody compares

Each team gets its own chart; the stem does not say that anyone puts them side by side. Then the second option can be defended. The card also allows different scales if you say so. That is now the good answer that stops too soon.

**notation.nl.js, `variance` r4**: replace the whole question with

```js
        {
          kind: 'best',
          q: 'De directeur wil de afwijkingen van twee teams vergelijken, in twee grafieken naast elkaar. Het programma geeft team A een schaal tot 5 en team B tot 50. Beide passen op één schaal. Wat is het beste?',
          options: [
            'Beide grafieken dezelfde schaal geven, ook al worden de staven van A klein',
            'De schalen zo laten en er duidelijk bij zetten dat ze verschillen',
            'Beide grafieken een eigen kleur geven, zodat niemand ze verwart',
            'De grafiek van team B kleiner afdrukken, zodat de staven korter worden',
          ],
          answer: 'Beide grafieken dezelfde schaal geven, ook al worden de staven van A klein',
          close: 'De schalen zo laten en er duidelijk bij zetten dat ze verschillen',
          why: 'Met de eigen schalen lijkt een verschil van 4 bij team A groter dan een van 30 bij team B. Een zin erbij is eerlijk, maar het oog vergelijkt toch de lengtes.',
        },
```

**notation.en.js, `variance` r4**: replace the whole question with

```js
        {
          kind: 'best',
          q: 'The director wants to compare the variances of two teams, in two charts side by side. The software gives team A a scale up to 5 and team B up to 50. Both fit on one scale. What is best?',
          options: [
            'Give both charts the same scale, even if the bars of A become small',
            'Leave the scales and state clearly next to them that they differ',
            'Give the charts a colour of their own, so that they are not mixed up',
            'Print the chart of team B smaller, so that the bars get shorter',
          ],
          answer: 'Give both charts the same scale, even if the bars of A become small',
          close: 'Leave the scales and state clearly next to them that they differ',
          why: 'With their own scales a gap of 4 for team A looks bigger than one of 30 for team B. A sentence is honest, but the eye still compares the lengths.',
        },
```


### V6. Minor. r2 and c0: percent of a percentage

On-time delivery and scrap are percentages themselves. `perf.variation` says “punten” there. In c0 the text says what the % is measured against.

- **notation.nl.js** (twice: option and answer)
  - Old: `De uitval ligt 3 procent hoger dan gepland`
  - New: `De uitval ligt 3 punten hoger dan gepland`
- **notation.en.js** (twice: option and answer)
  - Old: `Scrap is 3 percent higher than planned`
  - New: `Scrap is 3 points higher than planned`
- **notation.nl.js** (twice: option and answer)
  - Old: `De levering op tijd ligt 4 procent lager dan gepland`
  - New: `De levering op tijd ligt 4 punten lager dan gepland`
- **notation.en.js** (twice: option and answer)
  - Old: `On-time delivery is 4 percent lower than planned`
  - New: `On-time delivery is 4 points lower than planned`
- **notation.nl.js**
  - Old: `Bij een perserij is meer productie goed; meer uitval, overuren en klachten zijn slecht. Welke`
  - New: `Een perserij toont vier aantallen, elk in procenten boven of onder het plan. Meer productie is goed; meer uitval, overuren en klachten zijn slecht. Welke`
- **notation.en.js**
  - Old: `At a press shop more output is good; more scrap, overtime and complaints are bad. Which`
  - New: `A press shop shows four counts, each in percent above or below plan. More output is good; more scrap, overtime and complaints are bad. Which`

### V7. Minor. r0: nobody plans to get 30 complaints

- **notation.nl.js**
  - Old: `Een magazijn had een plan van 30 klachten en kreeg er 34.`
  - New: `Een magazijn had in het plan staan: hooguit 30 klachten. Het werden er 34.`
- **notation.en.js**
  - Old: `A warehouse had a plan of 30 complaints and got 34.`
  - New: `The plan of a warehouse said: 30 complaints at most. There were 34.`

### V8. Minor. The traffic light is the picture of `eng.industry40.floor`

Same fact, same comparison, same module subject. A different one keeps it fresh.

- **notation.nl.js**
  - Old: `Een verkeerslicht kun je ook lezen aan de plek: boven is stop. Zo geef je de lezer een tweede houvast.`
  - New: `Bij sommige bordspellen heeft elke speler een eigen kleur én een eigen vorm pion. Dan kan ook iemand meedoen die de kleuren niet uit elkaar houdt.`
- **notation.en.js**
  - Old: `You can also read a traffic light by position: the top one means stop. Give the reader a second handhold in the same way.`
  - New: `In some board games every player has a pawn with its own colour and its own shape. Then someone who cannot tell the colours apart can join in too.`

### V9. Minor. “Spreiding” and “ruis”

`perf.variation` calls the ordinary up and down “ruis”. One word links them. Same definition, no second meaning.

- **notation.nl.js**
  - Old: `def: 'Hoeveel een cijfer uit zichzelf op en neer beweegt.'`
  - New: `def: 'Hoeveel een cijfer uit zichzelf op en neer beweegt; dat gewone op en neer heet ook ruis.'`
- **notation.en.js**
  - Old: `def: 'How much a number moves up and down by itself.'`
  - New: `def: 'How much a number moves up and down by itself; that ordinary movement is also called noise.'`

### V10. Minor. A comment names the wrong part

- **notation.pictures.js**
  - Old: `variance, part "gap": plan`
  - New: `variance, part "show": plan`

## `standard`: Welke standaard past hier?

### T1. Important. What the two studies measured

(1) TU Munich: time and errors, in tasks with several reports, whole IBCS design. “Sneller en beter” is vaguer than the source: faster and fewer errors. (2) Hungary: looking up one article was right in 6 of 12 answers against 10 of 12. The paper finds the time difference significant, the difference in right answers not (p = 0.219). Give the counts, not “meer fouten” as a finding. (3) “Klein” does not fit 90 students; “weinig en beperkt” fits both.

- **notation.nl.js**
  - Old: `Wat zeker is: afgesproken is afgesproken, en een nieuwe collega kan het opzoeken. Over sneller lezen weten wij weinig. Een labonderzoek met 90 studenten, uitgegeven door een adviesbureau dat zulke ontwerpen verkoopt, meldt sneller en beter; wij zagen alleen de samenvatting.`
  - New: `Wat je zeker krijgt: elke vorm heeft één betekenis, en een nieuwe collega kan die opzoeken. Over sneller lezen is weinig bekend. In een labonderzoek met 90 studenten maakten zij opdrachten met gewone rapporten en met rapporten volgens IBCS. Met IBCS ging het sneller en met minder fouten. Het is geschreven door een adviesbureau dat zulke rapporten ontwerpt; wij lazen alleen de samenvatting.`
- **notation.en.js**
  - Old: `What is certain: agreed is agreed, and a new colleague can look it up. About faster reading we know little. A lab study with 90 students, published by a consultancy that sells this kind of design, reports faster and better; we only saw the summary.`
  - New: `What you do get: every look has one meaning, and a new colleague can look it up. Little is known about faster reading. In a lab study 90 students did tasks with ordinary reports and with reports designed to IBCS. With IBCS they were faster and made fewer errors. It was written by a consultancy that designs such reports; we only read the summary.`
- **notation.nl.js**
  - Old: `Eén artikel opzoeken ging trager en met meer fouten. Het ging om het hele ontwerp, niet om de vormen alleen.`
  - New: `Eén artikel opzoeken ging trager, en 6 van de 12 hadden het goed, tegen 10 van de 12 op het oude. Zo weinig mensen zeggen niet veel. Het ging om het hele ontwerp, niet om de vormen alleen.`
- **notation.en.js**
  - Old: `Looking up a single item was slower and had more errors. It tested the whole design, not the looks alone.`
  - New: `Looking up a single item was slower, and 6 of the 12 got it right, against 10 of the 12 on the old one. So few people do not tell you much. It tested the whole design, not the looks alone.`
- **notation.nl.js**
  - Old: `Er zijn een paar kleine onderzoeken met beperkte opzet. Vaste`
  - New: `Wij kennen twee onderzoeken, elk met duidelijke beperkingen. Vaste`
- **notation.en.js**
  - Old: `There are a few small studies with a limited set-up. A fixed`
  - New: `We know of two studies, each with clear limits. A fixed`
- **notation.nl.js** (twice: option and answer)
  - Old: `“Dat weet ik niet voor uw mensen; de onderzoeken zijn klein en gemengd.”`
  - New: `“Dat weet ik niet voor uw mensen; er is weinig onderzoek naar gedaan.”`
- **notation.en.js** (twice: option and answer)
  - Old: `“I do not know for your people; the studies are small and mixed.”`
  - New: `“I do not know for your people; little research has been done on it.”`
- **notation.nl.js**
  - Old: `De ene studie komt van een verkoper en de andere had twaalf mensen met een uitzondering bij het opzoeken.`
  - New: `Het onderzoek met studenten komt van een bureau dat zulke rapporten ontwerpt. In dat met twaalf medewerkers waren de meesten juist sneller, maar niet bij het opzoeken.`
- **notation.en.js**
  - Old: `One study comes from a seller and the other had twelve people with an exception when looking things up.`
  - New: `The study with students comes from a consultancy that designs such reports. In the one with twelve employees most were in fact faster, but not when looking something up.`
- **notation.nl.js**
  - Old: `de onderzoeken die ik ken zijn klein.`
  - New: `ik ken maar twee onderzoeken, en die gingen niet over uw mensen.`
- **notation.en.js**
  - Old: `the studies I know are small.`
  - New: `I know of only two studies, and they were not about your people.`

### T2. Important. c1: the first two steps can be swapped, and it is the card in a row

“Wie leest” before “wie bijhoudt” is only the order of the sentences on the card. Checklist 11 rules that out. The new question uses the three questions on three clients.

**notation.nl.js, `standard` c1**: replace the whole question with

```js
        {
          kind: 'match',
          q: 'Koppel elke klant aan de keuze die er het beste bij past.',
          pairs: [
            ['Rapporten voor banken in vijf landen, met een team dat ze bijhoudt', 'Een gepubliceerde standaard'],
            ['Drie afdelingen, alleen intern, met een controller die het bijhoudt', 'Een huisregel op één pagina'],
            ['Eén grafiek voor een proef van een week, daarna gaat hij weg', 'De instelling van het programma'],
          ],
          why: 'Veel lezers buiten het bedrijf en een team ervoor: dan loont een standaard die anderen ook kunnen kennen. Alleen intern: een korte eigen regel. Voor één week is afspraken maken niet de moeite.',
        },
```

**notation.en.js, `standard` c1**: replace the whole question with

```js
        {
          kind: 'match',
          q: 'Match each client with the choice that fits best.',
          pairs: [
            ['Reports for banks in five countries, with a team that maintains them', 'A published standard'],
            ['Three departments, internal only, with a controller to maintain it', 'A one-page house rule'],
            ['One chart for a one-week trial, after which it goes', 'The tool defaults'],
          ],
          why: 'Many readers outside the company and a team for it: then a standard others may know too is worth it. Internal only: a short rule of your own. For one week, making agreements is not worth the trouble.',
        },
```


### T3. Important. r0: one cost is not on the card, one holds for every choice, one option is a straw man

“Anderen kennen hem niet” is not taught; “samen beslissen” costs time with a published standard too; nobody says “per definitie slechter”.

- **notation.nl.js**
  - Old: `kort en eigen, maar iemand moet het bijhouden. Instelling`
  - New: `kort en eigen, maar iemand moet het bijhouden en buiten het bedrijf kent niemand het. Instelling`
- **notation.en.js**
  - Old: `short and your own, but someone must maintain it. Tool`
  - New: `short and your own, but someone must maintain it and nobody outside the company knows it. Tool`
**notation.nl.js, `standard` r0**: replace the whole question with

```js
        {
          kind: 'all',
          q: 'Je legt de klant voor wat een huisregel op één pagina kost. Wat noem je? Kies alle juiste.',
          options: [
            'De medewerkers moeten er een cursus voor volgen',
            'Iemand moet hem bijhouden als er iets verandert',
            'Het programma kiest de kleuren op volgorde van de reeksen',
            'Lezers van buiten moeten de vormen nog leren kennen',
          ],
          answers: ['Iemand moet hem bijhouden als er iets verandert', 'Lezers van buiten moeten de vormen nog leren kennen'],
          why: 'Beheer en onbekendheid buiten het bedrijf zijn de prijs van een eigen regel. Een cursus hoort eerder bij een hele standaard, en kleuren op volgorde krijg je als je niets afspreekt.',
        },
```

**notation.en.js, `standard` r0**: replace the whole question with

```js
        {
          kind: 'all',
          q: 'You tell the client what a one-page house rule costs. What do you name? Choose all correct answers.',
          options: [
            'The employees have to take a course for it',
            'Someone has to update it when something changes',
            'The software picks the colours in the order of the series',
            'Readers from outside still have to learn the looks',
          ],
          answers: ['Someone has to update it when something changes', 'Readers from outside still have to learn the looks'],
          why: 'Upkeep and being unknown outside the company are the price of your own rule. A course goes rather with a full standard, and colours in series order are what you get when you agree nothing.',
        },
```


### T4. Important. r1: “laten zoals het is” is a good answer for eight people with one report

Nothing in the stem is wrong with that report. Give it a problem.

- **notation.nl.js**
  - Old: `gebruikt één rapport per week, alleen intern. Niemand wil een handboek. Wat stel je voor?`
  - New: `gebruikt één rapport per week, alleen intern. Plan en werkelijk wisselen er steeds van vorm, en dat gaf al twee keer een misverstand. Niemand wil een handboek. Wat stel je voor?`
- **notation.en.js**
  - Old: `uses one report a week, internal only. Nobody wants a manual. What do you propose?`
  - New: `uses one report a week, internal only. Plan and actual keep changing looks in it, and that has led to two misunderstandings. Nobody wants a manual. What do you propose?`

### T5. Important. r3 and r4: the key is a line from the card

r3 repeats “de huisstijl in kop en logo, de cijfers in rustige tinten” and skips the rule that it is not yours to decide. r4 repeats “rasterlijnen, oudere maanden”; the other three options are the list of what must stay.

- **notation.nl.js** (twice: option and answer)
  - Old: `De merkkleur in kop en logo voorstellen, de staven rustig`
  - New: `Voorleggen dat rood al “slecht” betekent, en waar het merk wel kan`
- **notation.en.js** (twice: option and answer)
  - Old: `Suggest brand colour in header and logo, and calm bars`
  - New: `Point out that red already means “bad”, and where the brand can go`
- **notation.nl.js**
  - Old: `Een zin eronder helpt niet bij elke blik, en een merkkleur wijzigen is niet aan jou.`
  - New: `Een zin eronder helpt niet bij elke blik. De merkkleur kan in kop en logo. Wie over de huisstijl gaat, beslist; jij en je projectleider leggen het voor.`
- **notation.en.js**
  - Old: `A sentence underneath does not help at every glance, and changing a brand colour is not up to you.`
  - New: `A sentence underneath does not help at every glance. The brand colour can go in the header and logo. Whoever looks after the brand style decides; you and your project lead put it to them.`
- **notation.nl.js**
  - Old: `Een rapport wordt op de telefoon gelezen en moet kleiner. Wat laat je als eerste weg?`
  - New: `Een ploegleider kijkt elke dag op zijn telefoon of hij moet bijsturen. De grafiek is te vol. Wat laat je als eerste weg?`
- **notation.en.js**
  - Old: `A report is read on the phone and has to get smaller. What do you drop first?`
  - New: `A shift lead checks on his phone every day whether he has to step in. The chart is too full. What do you drop first?`
- **notation.nl.js** (twice: option and answer)
  - Old: `De rasterlijnen en de maanden van lang geleden`
  - New: `De staven van twee jaar geleden, want daar stuurt hij niet op`
- **notation.en.js** (twice: option and answer)
  - Old: `The gridlines and the months from a long time ago`
  - New: `The bars from two years ago, because he does not steer on those`
- **notation.nl.js**
  - Old: `Die dragen de betekenis niet. Tekens`
  - New: `Zonder die staven kan hij hetzelfde besluit nemen. Tekens`
- **notation.en.js**
  - Old: `Those do not carry the meaning. A reader`
  - New: `Without those bars he can take the same decision. A reader`

### T6. Minor. r5: the stem gives a client without a maintainer, the key asks who maintains

- **notation.nl.js**
  - Old: `De klant heeft geen beheerder en weinig tijd. Wat is de beste eerste stap?`
  - New: `De klant heeft weinig tijd en vraagt jou om een voorstel. Wat is de beste eerste stap?`
- **notation.en.js**
  - Old: `The client has no maintainer and little time. What is the best first step?`
  - New: `The client has little time and asks you for a proposal. What is the best first step?`

### T7. Minor. The table: shorter cells

Readable at 320 px in both themes, but “uiterlijk kan verschillen” breaks into three lines of one word. Two shorter cells make every row two or three lines. Keep “instelling van het programma” in the first column: “standaardinstelling” was tried and breaks as “standaardinstell-ing”.

- **notation.pictures.js**
  - Old: `L('someone must maintain it', 'iemand moet het bijhouden')`
  - New: `L('upkeep', 'onderhoud')`
- **notation.pictures.js**
  - Old: `L('looks can differ', 'uiterlijk kan verschillen')`
  - New: `L('looks differ', 'wisselende vormen')`
- **notation.nl.js**
  - Old: `kort en eigen, maar iemand moet het bijhouden en`
  - New: `kort en eigen, maar het kost onderhoud: iemand moet het bijhouden, en`
- **notation.en.js**
  - Old: `short and your own, but someone must maintain it and`
  - New: `short and your own, but it takes upkeep: someone must maintain it, and`
- **notation.nl.js**
  - Old: `Instelling van het programma: meteen klaar, maar het uiterlijk kan verschillen, omdat een programma vaak kleuren geeft op volgorde van de reeksen.`
  - New: `Instelling van het programma: meteen klaar, maar je krijgt wisselende vormen, omdat een programma vaak kleuren geeft op volgorde van de reeksen.`
- **notation.en.js**
  - Old: `Tool defaults: ready at once, but looks can differ, because a tool often hands out colours in the order of the series.`
  - New: `Tool defaults: ready at once, but looks differ from chart to chart, because a tool often hands out colours in the order of the series.`

### T8. Minor. nl: “en beloof” in the gist

- **notation.nl.js**
  - Old: `een huisregel op één pagina of de standaardinstelling en beloof niet meer dan bekend is.`
  - New: `een huisregel op één pagina of de standaardinstelling. Beloof niet meer dan bekend is.`

### T9. Minor. en: three translated phrases

- **notation.en.js**
  - Old: `without much handwork?`
  - New: `without much manual work?`
- **notation.en.js**
  - Old: `and your project lead looks along.`
  - New: `and your project lead reviews it with you.`
- **notation.en.js**
  - Old: `A controller is willing to keep them.`
  - New: `A controller is willing to maintain them.`

## `convert`: De rapporten van één afdeling omzetten

### C1. Important. “Links” and “rechts” are wrong: the panels stand one above the other

The component stacks two panels, on every width. The fold and the picture say Oud and Nieuw.

- **notation.nl.js**
  - Old: `In de grafiek staat links het oude rapport en rechts het nieuwe: het oude gaf`
  - New: `In de grafiek staat boven het oude rapport en onder het nieuwe: het oude gaf`
- **notation.en.js**
  - Old: `The chart shows the old report on the left and the new one on the right: the old one`
  - New: `The chart shows the old report at the top and the new one below it: the old one`
- **notation.nl.js**
  - Old: `oud met werkelijk lichter en plan gevuld`
  - New: `oud met werkelijk vaag en plan gevuld`
- **notation.en.js**
  - Old: `old with actual lighter and plan filled`
  - New: `old with actual faint and plan filled`

### C2. Important. r0 is the pre-question again

Same case, same key (a weekly report whose owner wants it), and the faded example and c2 ask it too. The new r0 sets the two conditions against each other.

**notation.nl.js, `convert` r0**: replace the whole question with

```js
        {
          q: 'Twee weekrapporten komen in aanmerking. Het eerste heeft de meeste lezers, maar de eigenaar ziet niets in de nieuwe stijl. Het tweede heeft er minder, en de eigenaar wil graag. Wat stel je voor?',
          options: [
            'Met het eerste beginnen, want daar zien de meeste mensen het verschil',
            'Met het eerste beginnen, want de eigenaar draait wel bij als het er staat',
            'Met het tweede beginnen, want die eigenaar helpt je verbeteren',
            'Met beide tegelijk beginnen, want dan kun je ze vergelijken',
          ],
          answer: 'Met het tweede beginnen, want die eigenaar helpt je verbeteren',
          why: 'Beide worden elke week gebruikt, dus je leert van allebei. Het verschil is de eigenaar: zonder zijn medewerking blijft het rapport na de proef liggen.',
        },
```

**notation.en.js, `convert` r0**: replace the whole question with

```js
        {
          q: 'Two weekly reports are candidates. The first has the most readers, but its owner sees nothing in the new style. The second has fewer, and its owner is keen. What do you propose?',
          options: [
            'Start with the first, because most people see the difference there',
            'Start with the first, because the owner will come round once it is there',
            'Start with the second, because that owner helps you improve it',
            'Start with both at once, because then you can compare them',
          ],
          answer: 'Start with the second, because that owner helps you improve it',
          why: 'Both are used every week, so you learn from either. The difference is the owner: without their help the report is left lying after the trial.',
        },
```


### C3. Important. r2: the key is the last line of the card

“Voor opzoeken een tabel houden” is the card, and c2 asks it again. The new case has a table that was taken away.

**notation.nl.js, `convert` r2**: replace the whole question with

```js
        {
          q: 'In het nieuwe weekrapport zijn alle orders samengevat in staven per week. Een ervaren planner zoekt er elke ochtend één order in op en zegt: “Dit werkt niet.” Wat past bij zijn klacht?',
          options: [
            'De orderlijst weer toevoegen, naast de staven',
            'Hem een paar weken laten wennen aan de staven',
            'De staven voor hem in de oude kleuren zetten',
            'Het hele weekrapport terugzetten in de oude vorm',
          ],
          answer: 'De orderlijst weer toevoegen, naast de staven',
          why: 'In staven per week staat zijn order niet, dus wennen helpt hier niet. Voor opzoeken heeft hij een lijst nodig; de rest van het rapport kan nieuw blijven.',
        },
```

**notation.en.js, `convert` r2**: replace the whole question with

```js
        {
          q: 'In the new weekly report all orders are summed up in bars per week. An experienced planner looks up one order in it every morning and says: “This does not work.” What fits his complaint?',
          options: [
            'Add the order list again, next to the bars',
            'Give him a few weeks to get used to the bars',
            'Put the bars in the old colours for him',
            'Put the whole weekly report back in the old form',
          ],
          answer: 'Add the order list again, next to the bars',
          why: 'His order is not in bars per week, so getting used to it does not help here. To look something up he needs a list; the rest of the report can stay new.',
        },
```


### C4. Important. c1 repeats r3 and stands in the wrong part; c2 repeats the whole lesson

c1 (what you write down for an exception) has the answers of r3 plus “de lievelingskleur”, and it is asked in the part on promises. c2 repeats the pre-question, r2, r3 and two card lines. c1 becomes a question on the small trial of your own, which had no question on its outcome. c2 becomes three notes on an exception that each miss one thing.

**notation.nl.js, `convert` c1**: replace the whole question with

```js
        {
          q: 'Zes lezers beantwoordden dezelfde vragen met oud en nieuw. Vijf waren met het nieuwe rapport sneller. Wat schrijf je aan het afdelingshoofd?',
          options: [
            '“De nieuwe stijl leest sneller, dat hebben we nu zelf gemeten.”',
            '“Vijf van deze zes waren sneller; voor de rest weten we het niet.”',
            '“Zes lezers is te weinig, dus de proef heeft niets opgeleverd.”',
            '“De afdeling zal met de nieuwe stijl sneller besluiten nemen.”',
          ],
          answer: '“Vijf van deze zes waren sneller; voor de rest weten we het niet.”',
          why: 'Je zegt wat je zag, bij wie, en waar het ophoudt. Zes lezers zijn een aanwijzing. Van lezen naar besluiten is nog een stap, en die heb je niet gemeten.',
        },
```

**notation.en.js, `convert` c1**: replace the whole question with

```js
        {
          q: 'Six readers answered the same questions with old and new. Five were faster with the new report. What do you write to the department head?',
          options: [
            '“The new style reads faster, we have now measured it ourselves.”',
            '“Five of these six were faster; for the others we do not know.”',
            '“Six readers are too few, so the trial has given us nothing.”',
            '“With the new style the department will take decisions faster.”',
          ],
          answer: '“Five of these six were faster; for the others we do not know.”',
          why: 'You say what you saw, with whom, and where it stops. Six readers are a sign. From reading to deciding is another step, and you did not measure that.',
        },
```

**notation.nl.js, `convert` c2**: replace the whole question with

```js
        {
          kind: 'match',
          q: 'Drie notities op de huisregel over een uitzondering. Koppel elke notitie aan wat er ontbreekt.',
          pairs: [
            ['“Grafiek 4 wijkt af. Het afdelingshoofd zei ja. In juni kijken we weer.”', 'De reden'],
            ['“Grafiek 4 wijkt af, de klant leest hem zo. In juni kijken we weer.”', 'Wie ja zei'],
            ['“Grafiek 4 wijkt af, de klant leest hem zo. Het afdelingshoofd zei ja.”', 'Wanneer je weer kijkt'],
          ],
          why: 'Mist de reden, dan kan niemand later zien of ze nog geldt. Mist de naam, dan weet niemand wie het besloot. Mist de datum, dan blijft de uitzondering voor altijd.',
        },
```

**notation.en.js, `convert` c2**: replace the whole question with

```js
        {
          kind: 'match',
          q: 'Three notes on the house rule about an exception. Match each note with what is missing.',
          pairs: [
            ['“Chart 4 differs. The department head said yes. We look again in June.”', 'The reason'],
            ['“Chart 4 differs, the customer reads it this way. We look again in June.”', 'Who said yes'],
            ['“Chart 4 differs, the customer reads it this way. The department head said yes.”', 'When you look again'],
          ],
          why: 'Without the reason nobody can see later whether it still holds. Without the name nobody knows who decided. Without the date the exception stays for ever.',
        },
```


### C5. Important. The study is told from one side

True: the old screen was rated easier and most were faster on the new one. But all twelve found the new one better suited to the work, and the one person who was slower on average was, the authors think, the one who used the dashboard most. That last fact is what this card is about. “De onderzoeken zijn klein” goes with T1.

- **notation.nl.js**
  - Old: `In het onderzoek met twaalf medewerkers vonden zij het oude scherm makkelijker, ook al waren de meesten op het nieuwe sneller. Iets opzoeken ging trager. Houd`
  - New: `In het onderzoek met twaalf medewerkers waren er elf gemiddeld sneller op het nieuwe scherm. De twaalfde werkte waarschijnlijk het vaakst met zulke schermen. Ze vonden het nieuwe geschikter, maar het oude makkelijker, en één artikel opzoeken ging trager. Houd`
- **notation.en.js**
  - Old: `In the study with twelve employees they rated the old screen easier, even though most were faster on the new one. Looking something up was slower. Keep`
  - New: `In the study with twelve employees, eleven were faster on average on the new screen. The twelfth probably used such screens the most. They found the new one better suited but the old one easier, and looking up one item was slower. Keep`
- **notation.nl.js**
  - Old: `de onderzoeken zijn klein, en in één ervan is een heel ontwerp vergeleken, niet alleen de vormen.`
  - New: `er is weinig onderzoek, en dat vergeleek hele ontwerpen, niet alleen de vormen. Besluiten zijn er niet in gemeten.`
- **notation.en.js**
  - Old: `the studies are small, and one compared a whole design, not just the looks.`
  - New: `there is little research, and it compared whole designs, not just the looks. It did not measure decisions at work.`

### C6. Minor. r1: en announces the date, nl does not

- **notation.nl.js** (twice: option and answer)
  - Old: `Een datum voor de keuze afspreken met de eigenaar`
  - New: `Met de eigenaar een besluitdatum afspreken en die melden`

### C7. Minor. r4: a wrong option nobody would say, and a clumsy one in English

- **notation.nl.js**
  - Old: `“Dat niemand na een maand nog vragen over de cijfers heeft.”`
  - New: `“Dat uw mensen de nieuwe rapporten na een maand prettiger vinden.”`
- **notation.en.js**
  - Old: `“That nobody has questions about the numbers after a month.”`
  - New: `“That your people will like the new reports better after a month.”`
- **notation.nl.js**
  - Old: `Sneller beslissen, minder fouten of geen vragen is niet gemeten voor deze mensen.`
  - New: `Sneller beslissen, minder fouten of prettiger lezen heeft niemand bij deze mensen gemeten.`
- **notation.en.js**
  - Old: `Faster decisions, fewer errors or no questions has not been measured for these people.`
  - New: `Nobody has measured faster decisions, fewer errors or nicer reading with these people.`
- **notation.en.js**
  - Old: `“That your people will take decisions about half as fast again.”`
  - New: `“That your people will take decisions in about half the time.”`
- **notation.nl.js**
  - Old: `“Dat uw mensen ongeveer de helft sneller beslissingen nemen.”`
  - New: `“Dat uw mensen in ongeveer de helft van de tijd beslissen.”`

### C8. Minor. The chart does not say what is counted

- **notation.pictures.js**
  - Old: `L('The same report, old and new', 'Hetzelfde rapport, oud en nieuw')`
  - New: `L('Requests handled, old and new report', 'Afgehandelde aanvragen, oud en nieuw')`

### C9. Minor. nl and en: small language points

- **notation.nl.js**
  - Old: `een grafiek die de vorm niet kan.`
  - New: `een grafiek waarin de vaste vorm niet past.`
- **notation.en.js**
  - Old: `a chart that cannot take the look.`
  - New: `a chart in which the fixed look does not fit.`
- **notation.nl.js**
  - Old: `Beleving en snelheid zijn twee dingen.`
  - New: `Hoe iets voelt en hoe snel het gaat, zijn twee dingen.`
- **notation.en.js**
  - Old: `Experience and speed are two things.`
  - New: `How it feels and how fast it goes are two things.`

## For the integrator

1. **`src/i18n.js`:** the two words under “Dark mode”. Shared code: run the unit tests, and look at the `perf.data` chart with month 1 and month 2.
2. **Not in `src/core/chart.js`:** no colour tone now. If a later topic needs green and red bars, design it once for all, with the word kept.
3. **`notation.README.md`:** correct the link to the IBCS PDF (it stands under `uploads/2026/06/`), say that version 2.0 is the current one and was not read, add “6 against 10 of 12 is not significant”, replace the line about dark mode, and note that `variance` r1 and c1, `standard` c1 and `convert` c1 and c2 are new.
4. **Bank (B3):** do not reuse the cases of the replaced questions either. “Is this variance good or bad” is now asked in `variance` r0, r2 and c0; the bank needs other measures. The two basic sums allowed are for the whole module bank.
5. **`charts`:** `question.forms` draws South outlined. That is fine with S8 in place; do not call an outlined series “plan” there.
6. **Links by title:** “Grafieken die misleiden” and “Een prestatiebord dat stuurt” must exist under those titles when the wave ships.

## Re-review 1

23 Dec 2026, fix commit aa3311e0. Scope: the fixes only.

| Lesson | Verdict |
|---|---|
| `samelook` | **Ready** after one small English fix (R8) |
| `variance` | **Ready** after one small fix (R7) |
| `standard` | **Small fixes** (R2, R4, R5, R6) |
| `convert` | **Changes needed, small** (R1 Important, R3) |

**All 35 findings are applied, in both languages.** Checked by script: the edits of this file applied to aa3311e0~1 give the committed drafts, apart from the three deviations. The two words in `src/i18n.js` came with 0d865e46.

**The three deviations are right.** `samelook` c0: “gaat niemand het verkeerd lezen” is natural spoken Dutch and says what the English says. `standard`, “Wie verkoopt wat hij zelf onderzocht”: the text given in the first review did not exist as a correct sentence in the draft it replaced, and this one is correct and matches the English. The comment: the chart is practice c0, so c0 is right.

**The points asked about.**
- New questions (12 replaced, answered before comparing with the key): all reach the key, one with doubt (`convert` c1, R1). No two are too alike within the topic, and none doubles `charts`, `decisions` or `perf.variation`.
- Plus, minus, good and bad in the changed text: all right (cost above plan bad, sales above plan good). The numbers match the charts.
- Red as “worse than plan” beside the rule for red: clear now. The card says what red says, what one red month is not, and what to ask first, in the words of `perf.variation`.
- `standard` practice c0: move it (R4).
- Study wording: it says what was measured. The line on 6 against 10 needs R2.
- Read through in Dutch: natural, apart from R2 and R6.

The author's check script gives zero findings on a copy with the edits below (`en` cards stay within 90 words). No browser suite was run.

`\n` in an edit is a line break in the file.

### R1. Important. `convert` c1: the key hides the sixth reader

Six readers, five faster: about the sixth we do know, he was not faster. “Voor de rest weten we het niet” reads as if that one result is unknown, so a careful learner can reject the key.

- **nl** (twice: option and answer)
  - Old: `“Vijf van deze zes waren sneller; voor de rest weten we het niet.”`
  - New: `“Vijf van de zes waren sneller; voor anderen weten we het niet.”`
- **en** (twice: option and answer)
  - Old: `“Five of these six were faster; for the others we do not know.”`
  - New: `“Five of the six were faster; about other readers we do not know.”`

### R2. Minor. `standard`, card on the gain: “Zo weinig mensen zeggen niet veel”

In Dutch it first reads as people who do not talk much, and in both languages it does not say that the difference can be chance (p = 0.219).

- **nl**
  - Old: `Zo weinig mensen zeggen niet veel.`
  - New: `Bij twaalf mensen kan zo’n verschil ook toeval zijn.`
- **en**
  - Old: `So few people do not tell you much.`
  - New: `With twelve people such a difference can also be chance.`

### R3. Minor. `convert`, card on slower readers: the twelfth is never called slower

“Ze” then seems to point at the twelfth. All twelve rated the new screen as better suited.

- **nl**
  - Old: `De twaalfde werkte waarschijnlijk het vaakst met zulke schermen. Ze vonden het nieuwe geschikter, maar het oude makkelijker,`
  - New: `De twaalfde was trager; die gebruikte het dashboard waarschijnlijk het vaakst. Alle twaalf vonden het nieuwe geschikter, maar het oude scoorde als makkelijker,`
- **en**
  - Old: `The twelfth probably used such screens the most. They found the new one better suited but the old one easier,`
  - New: `The twelfth was slower, probably the most frequent user. All found the new one better suited; the old one was rated easier,`

### R4. Minor. `standard` practice c0 stands in a part that does not teach it

The phone card says nothing about claiming a standard. The faded example in the part on choosing does (“noem het niet volgens de norm”). The phone part keeps r4.

- **nl**
  - Old: `ask: ['r4', 'c0'],\n        },\n        {\n          id: 'choose',`
  - New: `ask: ['r4'],\n        },\n        {\n          id: 'choose',`
- **nl**
  - Old: `ask: ['r5', 'c1'],\n        },\n      ],\n      said: 'Wat je hoort bij de klant: “Er is toch`
  - New: `ask: ['r5', 'c0', 'c1'],\n        },\n      ],\n      said: 'Wat je hoort bij de klant: “Er is toch`
- **en**
  - Old: `ask: ['r4', 'c0'],\n        },\n        {\n          id: 'choose',`
  - New: `ask: ['r4'],\n        },\n        {\n          id: 'choose',`
- **en**
  - Old: `ask: ['r5', 'c1'],\n        },\n      ],\n      said: 'What you hear at the client: “There is`
  - New: `ask: ['r5', 'c0', 'c1'],\n        },\n      ],\n      said: 'What you hear at the client: “There is`

### R5. Minor. `standard` r1: the explanation speaks of several reports

The stem now has one report whose looks keep changing.

- **nl**
  - Old: `en niets afspreken laat de vormen per rapport wisselen.`
  - New: `en niets afspreken laat de vormen blijven wisselen.`
- **en**
  - Old: `and agreeing nothing lets the looks change per report.`
  - New: `and agreeing nothing lets the looks keep changing.`

### R6. Minor. nl `standard` r3: “Voorleggen dat” is not Dutch

One proposes or explains that something is so; “voorleggen” needs a thing or a question.

- **nl** (twice: option and answer)
  - Old: `Voorleggen dat rood al “slecht” betekent, en waar het merk wel kan`
  - New: `Uitleggen dat rood al “slecht” betekent, en waar het merk wel kan`

### R7. Minor. `variance` c1: only the key uses the card’s words

“Richting” and “oordeel” are the card’s pair and stand only in the key (checklist). One wrong option now uses them with the wrong conclusion.

- **nl**
  - Old: `Ja, want plus betekent goed en min betekent slecht`
  - New: `Ja, want het teken toont de richting en dus ook het oordeel`
- **en**
  - Old: `Yes, because plus means good and minus means bad`
  - New: `Yes, because the sign shows the direction and so the verdict too`

### R8. Minor. en `samelook` r2: “up to October” can include October

It is October in the stem, so only the months before it have been measured.

- **en**
  - Old: `The months up to October should be hatched too, as the year is not over`
  - New: `The months before October should be hatched too, as the year is not over`
- **en**
  - Old: `The months up to October have been measured and stay filled.`
  - New: `The months before October have been measured and stay filled.`
