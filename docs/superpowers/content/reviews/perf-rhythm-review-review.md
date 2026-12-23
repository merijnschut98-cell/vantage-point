# Review: perf.rhythm R3 `review` (decidemonth, monthly, adjust, quarter)

23 Dec 2026. Drafts at commit 531385ed, nl and en, read against the proposal, the writing checklist, `cadence` and `daystart`, and `signal`, `compare` and `decide` of perf.variation.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `decidemonth` | **Changes needed** (2 Important, 2 Minor) | Clear and at the right level, but it contradicts `meetings` on who decides about money, and one question comes too early. |
| `monthly` | **Changes needed** (3, 2) | The carried slots are intact. The rule for red needs its monthly version, and two new questions repeat `signals`. |
| `adjust` | **Changes needed** (4, 4) | The most useful lesson of the four. One rule too strong, “expect” used in two senses, two questions given away. |
| `quarter` | **Changes needed** (2, 2) | Good idea, but the learner never makes the list, and one question comes from `pressure`. |

11 Important, 10 Minor. No lesson, part, id or slot count changes. One example moves to another part (Q1); one table is added.

**How to read the edits.** `\n` is the line break inside the text. “Twice” means the text occurs as an option and as the answer; replace both. Whole questions and parts are given as objects. Apply all edits together, in this order.

**Checked on a copy with all edits applied:** every old text was found the expected number of times. The author's check (parts, lesson, picture labels, nl and en parity, question lint) gives zero findings. The keys of the 20 single-answer questions stand at positions 1 to 4 as 5, 7, 3 and 5; none is clearly the longest or the shortest. The pictures were rendered at 320 px, light, nl and en, before and after, and I looked at all of them: no overlap, no sideways scroll. Not done: dark, 390 px, the lessons inside the app.

## The points asked about

1. **Old slots in `monthly`:** compared by script with the live lesson. The question before the lesson and recall 0 to 3 are identical in both languages, with the same answers. After M3 the Dutch wording of recall 0 differs by one term; number, tolerance and meaning stay.
2. **The rule for red:** M1.
3. **“Only whoever set the goal can change it”:** sound as advice, too strong as a rule (A1).
4. **Want, expect, give:** well separated in the first card, then “expect” shifts (A2).
5. **`quarter`, picture and product:** a two-column table, yes. The learner did not make a list; after Q1 he makes one row from minutes, on his phone or aloud.
6. **Year to date:** “jaar tot nu toe” / “year to date” (M3).
7. **`adjust` recall 4:** a copy of the card (A3).
8. **The junior alone:** right in the text and both scenes of `adjust` and in `quarter`. The card in part `practise` left the project lead out (A3), and `again` now names him (Q1).
9. **Safety next to a small miss:** in `monthly` the incident stood right above the missed hour (M1).
10. **Repeated questions:** two from `signals` (M2), one from `pressure` (Q2). `quarter` practice 1 (“too early to say, with a date”) is close to `followup` practice 1, but asks for the next question in a talk; it can stay. `decidemonth` recall 1 is the mirror image of `boardcompare` recall 2; fine.
11. **Link titles:** all exist in both languages, in the live lessons or the drafts, including “Beslissen onder druk” / “Deciding under pressure” and the module “Spreiding en besluiten” / “Variation and decisions”.

**Numbers.** Recalculated. Maintenance: 42, 83, 119, 156 of 160, with May 201 of 200. Completions: 91 of 100 is nine short. Scrap: 13.0 / 4 = 3.25. Connections: 70 + 75 + 80 + 75 + 80 + 80 = 460; six times 80 more is 940; 740 left in six months is about 123 a month; five months of about 20 adds 100, so 1040. Parts: 9, 18, 21, 3 short of 24. All right, except recall 4 of `adjust`: 40 by June gives 80, not 85 (A3).

## `decidemonth`

### D1. Important. Money goes to two different meetings

`meetings` teaches that a choice with money and people belongs in the quarterly meeting (its card, recall 0 and recall 1). This lesson then sends “money for a second test van” to the month. A learner who remembers the first topic gets this one wrong. The difference is moving within this year’s people and budget (month) against a big new choice (quarter). One sentence and one question make it clear, and `quarter` says it too.

- **nl**
  - Old: of geld voor extra gereedschap.\n\nWat vandaag
  - New: of geld van het ene potje naar het andere.\n\nHet blijft schuiven met de mensen en het budget van dit jaar. Een grote nieuwe keuze, zoals een tweede leverancier, hoort in het kwartaaloverleg (les “Welk overleg waarvoor?”).\n\nWat vandaag
- **en**
  - Old: or money for extra tools.\n\nWhat is urgent
  - New: or money from one budget line to another.\n\nIt stays a matter of moving this year’s people and budget. A big new choice, such as a second supplier, belongs in the quarterly meeting (lesson “Which meeting for what?”).\n\nWhat is urgent
- **nl**, replace `decidemonth` practice 1:

```json
{
  "kind": "all",
  "q": "Welke vragen horen bij de maandreview van een storingsdienst? Kies alle juiste antwoorden.",
  "options": [
    "Welke monteur van de storingsdienst rijdt vanochtend naar Zuid?",
    "Duurt het oplossen van storingen al maanden langer dan gepland?",
    "Gaat er geld van opleiding naar gereedschap voor storingen?",
    "Bouwen we volgend jaar een tweede werkplaats in het noorden?",
    "Verschuiven we een planner van projecten naar storingen?"
  ],
  "answers": [
    "Duurt het oplossen van storingen al maanden langer dan gepland?",
    "Gaat er geld van opleiding naar gereedschap voor storingen?",
    "Verschuiven we een planner van projecten naar storingen?"
  ],
  "why": "De trend over maanden en het schuiven van mensen of geld horen in de maand. Wie er vanochtend rijdt, regel je vandaag. Een tweede werkplaats is een grote nieuwe keuze, voor het kwartaal."
}
```

- **en**, replace `decidemonth` practice 1:

```json
{
  "kind": "all",
  "q": "Which questions belong in the monthly review of a fault service? Select all that apply.",
  "options": [
    "Who is driving to the fault in the south this morning?",
    "Has fixing faults taken longer than planned for months now?",
    "Does money move from training to tools for fixing faults?",
    "Do we build a second workshop in the north next year?",
    "Do we move a planner from projects to faults?"
  ],
  "answers": [
    "Has fixing faults taken longer than planned for months now?",
    "Does money move from training to tools for fixing faults?",
    "Do we move a planner from projects to faults?"
  ],
  "why": "The trend over months and moving people or money belong in the month. Who drives this morning is arranged today. A second workshop is a big new choice, for the quarter."
}
```

- **nl**
  - Old: zit niemand die over een extra ploeg of over geld gaat
  - New: zit niemand die een monteur van een andere afdeling kan vrijmaken
- **en**
  - Old: nobody at the weekly meeting decides about an extra crew or about money
  - New: nobody at the weekly meeting can free up a fitter from another department
- **nl** (`quarter`, part `question`)
  - Old: en wat doen we nu?\n\nHet management zit voor
  - New: en wat doen we nu? Ook grote nieuwe keuzes vallen in dit overleg (les “Welk overleg waarvoor?”); deze les gaat over het terugkijken.\n\nHet management zit voor
- **en** (`quarter`, part `question`)
  - Old: and what do we do now?\n\nThe managers chair it
  - New: and what do we do now? Big new choices are made in this meeting too (lesson “Which meeting for what?”); this lesson is about looking back.\n\nThe managers chair it

### D2. Important. Recall 2 asks about the year to date before it is taught

It stands in part `row`; “plan to date” and “actual to date” come in the next part. New pairs stay within the row, and add what red does and does not say. Recall 1 and 3 already cover the year to date.

- **nl**, replace `decidemonth` recall 2:

```json
{
  "kind": "match",
  "q": "Koppel elk stukje van een bowlingkaart aan wat het je vertelt.",
  "pairs": [
    [
      "Een hele rij",
      "Hoe het met één doel gaat, maand na maand"
    ],
    [
      "Plan in juni",
      "Wat we in die maand wilden halen"
    ],
    [
      "Werkelijk in juni",
      "Wat er in die maand echt uitkwam"
    ],
    [
      "Rood in juni",
      "Dat die maand het plan niet haalde"
    ]
  ],
  "why": "Een rij hoort bij één doel. Plan en werkelijk staan per maand naast elkaar. Rood zegt alleen dat het plan niet gehaald is, niet waardoor."
}
```

- **en**, replace `decidemonth` recall 2:

```json
{
  "kind": "match",
  "q": "Match each piece of a bowling chart to what it tells you.",
  "pairs": [
    [
      "A whole row",
      "How one goal is doing, month after month"
    ],
    [
      "Plan for June",
      "What we wanted to reach in that month"
    ],
    [
      "Actual for June",
      "What really came out in that month"
    ],
    [
      "Red in June",
      "That the month did not meet the plan"
    ]
  ],
  "why": "A row belongs to one goal. Plan and actual stand side by side for each month. Red only says that the plan was missed, not why."
}
```

### D3. Minor. “Trend”, the word the module already taught

`meetings` defines trend, and the cadence README chose it to avoid confusion with a production line. This topic says “de lijn over maanden” and also has a “lijn 3”.

- **nl**
  - Old: kijkt naar de lijn over maanden
  - New: kijkt naar de trend over maanden
- **en**
  - Old: looks at the line over months
  - New: looks at the trend over months
- **nl**
  - Old: Dat zie je alleen als je een lijn over meerdere maanden bekijkt.
  - New: Dat zie je alleen aan de trend: de richting van een cijfer over meerdere maanden.
- **en**
  - Old: You only see that when you look at a line over several months.
  - New: You only see that in the trend: the direction of a number over several months.
- **nl**
  - Old: is er voor de lijn over maanden
  - New: is er voor de trend over maanden
- **en**
  - Old: is for the line over months
  - New: is for the trend over months
- **nl**
  - Old: Noemt de lijn over maanden
  - New: Noemt de trend over maanden
- **en**
  - Old: Names the line over months
  - New: Names the trend over months
- **nl**
  - Old: over de lijn van de cijfers
  - New: over de trend van de cijfers
- **en**
  - Old: on the line of the figures
  - New: on the trend of the figures

### D4. Minor. “Rij” here, “regel” in `monthly`

The carried questions say “regel”, so introduce it here, and do not use “regel” for a month.

- **nl**
  - Old: Elk doel krijgt een rij.
  - New: Elk doel krijgt een rij, ook wel een regel genoemd.
- **nl**
  - Old: gekanteld: elke maand een regel.
  - New: gekanteld: de maanden staan onder elkaar.
- **en**
  - Old: turned on its side: one line per month.
  - New: turned on its side: the months stand below each other.

## `monthly`

### M1. Important. The rule for red, in a version for the monthly review

As it stands: 88 words with seven cases, two of them (missed hour, missed day) not from this meeting, and the safety incident right above the missed hour. Below, the serious event stands alone and does not wait for the meeting, the daily cases go to the daily start, and the rest is three questions in a fixed order plus one that always applies. Nothing contradicts the full rule in `signals`: action line first; no chart or too few points gives “too early to tell” with a name and a date; a signal means count first, then cause; the level goes to a project with or without a signal.

- **nl**, `monthly` part `signal`, set these keys, leave the rest:

```json
{
  "teach": [
    "Een ernstig voorval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet. Dat wacht niet op dit overleg.\n\nVraag bij elke andere rode regel:\n1. Is de actiegrens overschreden? Doe wat is afgesproken.\n2. Zo niet: is er een grafiek met grenzen en zo’n tien punten? Nee: “nog te vroeg om te zeggen”, met wie de grafiek regelt en wanneer je weer kijkt.\n3. Is er een signaal? Ja: controleer eerst de telling, zoek dan de oorzaak. Nee: “binnen de gewone schommeling”.\n\nNiveau niet goed genoeg, signaal of niet: verbeterproject.",
    "Een bowlingkaart heeft hooguit twaalf punten, en in het voorjaar maar een paar. Daarom brengt de eigenaar van een rode regel de weekcijfers erachter mee, of de maanden van vorig jaar.\n\nEen actiegrens is de afgesproken waarde waarbij iemand iets doet. Hoe je een signaal ziet, staat in Spreiding en besluiten (Signaal en ruis in het overleg). Losse gemiste dagen horen in de dagstart, niet hier."
  ]
}
```

- **en**, `monthly` part `signal`, set these keys, leave the rest:

```json
{
  "teach": [
    "Anything serious, such as a safety incident, is always looked into, red or not. That does not wait for this meeting.\n\nFor any other red row:\n1. Is the action line crossed? Do what was agreed.\n2. If not: is there a chart with limits and about ten points? No: “too early to tell”, with who arranges the chart and when you look again.\n3. Is there a signal? Yes: check the count, then find the cause. No: “within normal variation”.\n\nLevel not good enough, signal or not: improvement project.",
    "A bowling chart has at most twelve points, and in spring only a few. So the owner of a red row brings the weekly figures behind it, or last year’s months.\n\nAn action line is the agreed value at which someone acts. How to see a signal is in Variation and decisions (Signals and noise in the review). Single missed days belong in the daily start, not here."
  ]
}
```

### M2. Important. Recall 4 and practice 1 repeat `signals`

Recall 4 is recall 6 of `perf.variation.signals`: a red monthly figure, no chart, a few months, and three of the same four answers with the same key. Practice 1 is practice 1 of that lesson, with the same pairs. Both slots are new, so nobody’s progress changes. The new ones ask what only this lesson teaches: bring the weeks behind the months, and “no signal” is not the end when the level is wrong.

- **nl**, replace `monthly` recall 4:

```json
{
  "q": "Het is mei. Levering op tijd was in april voor het eerst dit jaar rood. De eigenaar heeft vier maandcijfers en vraagt wat hij nog mee moet nemen. Wat zeg je?",
  "options": [
    "“De oorzaak van april, met een actie en een datum erbij.”",
    "“Het cijfer van april vorig jaar, om het mee te vergelijken.”",
    "“Niets, want met vier maanden is er toch niets te zeggen.”",
    "“De weekcijfers van het afgelopen half jaar, op volgorde.”"
  ],
  "answer": "“De weekcijfers van het afgelopen half jaar, op volgorde.”",
  "why": "Aan vier maandpunten zie je niet of er iets veranderd is, aan een half jaar weken wel. April vorig jaar is ook maar één punt. En een oorzaak zoek je pas als er een signaal is."
}
```

- **en**, replace `monthly` recall 4:

```json
{
  "q": "It is May. On-time delivery was red in April for the first time this year. The owner has four monthly figures and asks what else to bring. What do you say?",
  "options": [
    "“The cause of April, with an action and a date next to it.”",
    "“The figure for April last year, to compare this one with.”",
    "“Nothing, since four months can’t tell us anything anyway.”",
    "“The weekly figures of the past six months, in time order.”"
  ],
  "answer": "“The weekly figures of the past six months, in time order.”",
  "why": "Four monthly points don’t show whether anything changed; half a year of weeks can. April last year is only one point as well. And you look for a cause only once there is a signal."
}
```

- **nl**, replace `monthly` practice 1:

```json
{
  "q": "De regel doorlooptijd is al het hele jaar rood. Op de weekgrafiek met grenzen is geen signaal te zien. De eigenaar zegt: “Geen signaal, dus noteren en door.” Wat antwoord je?",
  "options": [
    "“Dan zoeken we nu uit waarom juist de laatste maand rood was.”",
    "“Akkoord, zonder signaal hoeft er met deze regel niets te gebeuren.”",
    "“Klopt voor deze maand. Wie trekt een project om het niveau te verbeteren?”",
    "“Laat de grenzen opnieuw berekenen, dan komt het signaal er wel uit.”"
  ],
  "answer": "“Klopt voor deze maand. Wie trekt een project om het niveau te verbeteren?”",
  "why": "Zonder signaal zoek je geen oorzaak voor één maand. Maar een heel jaar rood is als niveau niet goed genoeg, en dat vraagt een verbeterproject met een eigenaar. Nieuwe grenzen lossen niets op."
}
```

- **en**, replace `monthly` practice 1:

```json
{
  "q": "The lead time row has been red all year. The weekly chart with limits shows no signal. The owner says: “No signal, so note it and move on.” What do you answer?",
  "options": [
    "“Then let’s find out now why the last month in particular was red.”",
    "“Agreed, without a signal nothing needs to happen with this row.”",
    "“True for this month. Who will lead a project to improve the level?”",
    "“Have the limits calculated again, then the signal will show up.”"
  ],
  "answer": "“True for this month. Who will lead a project to improve the level?”",
  "why": "Without a signal you don’t look for the cause of one month. But a whole year in the red is not good enough as a level, and that calls for an improvement project with an owner. New limits solve nothing."
}
```

### M3. Important. One term: “jaar tot nu toe” / “year to date”

`decidemonth` and `perf.variation.boardcompare` say “jaar tot nu toe”; `monthly` says “year-to-date”. Dutch keeps the English word once, in brackets, because the learner will hear it on site. In English the noun is “year to date”; “year-to-date” stays before a noun (“year-to-date column”, “year-to-date scrap”). Recall 0 keeps its numbers, answer and meaning. This breaks the quote of bank item b36 in nl: see “For the integrator”.

- **nl** (gist; the full term does not fit in 25 words next to “bowlingkaart”)
  - Old: een bowlingkaart met year-to-date toont waar het jaar uit koers ligt
  - New: het jaar tot nu toe toont waar je uit koers ligt
- **en** (gist)
  - Old: a bowling chart with year-to-date shows where the year is off course
  - New: the year to date shows where you are off course
- **nl**
  - Old: Voeg een kolom year-to-date toe:
  - New: Voeg een kolom “jaar tot nu toe” (year-to-date) toe:
- **nl**
  - Old: Wat is de uitval year-to-date tot en met april, in %?
  - New: Wat is de uitval over het jaar tot nu toe, tot en met april, in %?
- **nl**
  - Old: en een kolom year-to-date. Bij
  - New: en een kolom “jaar tot nu toe”. Bij
- **nl** (term)
  - Old: Year-to-date
  - New: Jaar tot nu toe
- **en** (term)
  - Old: Year-to-date
  - New: Year to date
- **nl** (`decidemonth`, title of part `ytd`)
  - Old: Maand en jaar tot nu
  - New: Maand en jaar tot nu toe
- **pictures**
  - Old: L('year to date', 'tot nu toe')
  - New: L('year to date', 'jaar tot nu toe')

### M4. Minor. The card lists the steps that practice 3 asks for, word for word

Leave the list to the question.

- **nl**
  - Old: De stappen: de eigenaars vullen hun regels en pagina’s, je verstuurt ze, iedereen leest, in het overleg valt het besluit, en de volgende maand kijk je die afspraken als eerste na.
  - New: De eigenaars moeten hun regels en pagina’s dus eerder klaar hebben. Het overleg zelf opent met wat er de vorige keer is afgesproken.
- **en**
  - Old: The steps: the owners fill in their rows and pages, you send them out, everyone reads, the decision is taken in the meeting, and next month you check those agreements first.
  - New: So the owners need to have their rows and pages ready earlier. The meeting itself opens with what was agreed last time.

### M5. Minor. “Tier-overleggen” is not explained

This module says “dagstart”; the word tier comes from Projects.

- **nl**
  - Old: hoort al bekend te zijn uit de tier-overleggen; is dit
  - New: hoort al bekend te zijn uit de tier-overleggen, de korte dagelijkse overleggen per niveau; is dit
- **en**
  - Old: should already be known from the tier meetings; if this
  - New: should already be known from the tier meetings, the short daily meetings at each level; if this

## `adjust`

### A1. Important. “Only whoever set the goal can change it” is too strong

No source, and not always true: the person may have left, or the group may overrule. As advice it is sound, and it protects the junior. Same label as elsewhere in the module.

- **nl**
  - Old: Alleen wie het doel stelde, kan het wijzigen. Het gebeurt openlijk:
  - New: Spreek af dat alleen wie het doel stelde, of wie er nu over gaat, het wijzigt. Dat is een werkwijze uit de praktijk. Het gebeurt openlijk:
- **en**
  - Old: Only whoever set the goal can change it. It happens openly:
  - New: Agree that only whoever set the goal, or is in charge of it now, changes it. That is a way of working from practice. It happens openly:

### A2. Important. “Expect” changes meaning halfway

The card says the forecast is what happens “if nothing changes”. The faded example and recall 4 then use the forecast after a measure (21, 95), and the term says “the honest estimate of where you will end up”. By the card, 21 is not a forecast. The definition also explains the word with itself in Dutch (“wat we verwachten is de verwachting”). The term “Inzet / Resources” never occurs in the text.

- **nl**
  - Old: Wat we verwachten is de verwachting als er niets verandert. Wat we erin geven zijn de ploegen en het budget: nu vier ploegen.
  - New: Wat we verwachten is waar we eerlijk geschat uitkomen: in dit tempo 940. Wat we erin geven, de inzet, is mensen en geld: nu vier ploegen.\n\nGeef je er meer in, dan schat je opnieuw. Het doel verandert daar niet van.
- **en**
  - Old: What we expect is the forecast if nothing changes. What we give it is the crews and the budget: four crews now.
  - New: What we expect, the forecast, is an honest estimate of where we end up: at this pace 940. What we give it, the resources, is people and money: four crews now.\n\nIf you give it more, you estimate again. That does not change the goal.

### A3. Important. Recall 4 copies the card just before it, and its forecast is wrong

The card lists the four steps in one sentence and recall 4 asks for those four steps. Keep the question, but let the card give the reasons for the order, so that the learner has to work it out. The card now also names the project lead: the junior does not put this to senior management alone. And 40 by June is 80 at this pace, not 85; the 25 short of 120 stays right.

- **nl**
  - Old: Zo breng je het in juni: leg eerst werkelijk en verwachting naast elkaar, zeg dan wat anders werken en verschuiven zouden opleveren, noem wat er dan nog ontbreekt, en vraag wie het doel stelde om te kiezen.
  - New: Breng het samen met je projectleider, en zo dat de ander kan kiezen. Open je met de vraag of het doel omlaag mag, dan krijg je een nee voordat de feiten op tafel liggen.\n\nHoeveel er ontbreekt, weet je pas als je meetelt wat jullie zelf nog kunnen doen. En dat zegt pas iets als duidelijk is waar het nu heen gaat.
- **en**
  - Old: This is how to put it in June: first lay actual and forecast side by side, then say what working differently and moving people would bring, name what is still missing, and ask whoever set the goal to choose.
  - New: Bring it together with your project lead, and in a way that lets the other person choose. If you open by asking whether the goal may go down, you get a no before the facts are on the table.\n\nYou only know how much is missing once you count what you can still do yourselves. And that only means something once it is clear where things are heading now.
- **nl**
  - Old: “Tot en met juni zijn het er 40, zo door komen we op 85.”
  - New: “Tot en met juni zijn het er 40, in dit tempo komen we op 80.”
- **en**
  - Old: “Up to June there are 40, at this pace we reach 85.”
  - New: “Up to June there are 40, at this pace we reach 80.”

### A4. Important. The key of recall 2 is the card’s own example

The card names “a new rule from the council”; the key is a new rule from the council. The learner recognises it and does not have to think. New key: another case of something the goal rested on.

- **nl** (twice)
  - Old: Een nieuwe regel van de gemeente verbiedt maandenlang het graven
  - New: Het verdeelstation voor 400 aansluitingen komt een jaar later klaar
- **en** (twice)
  - Old: A new council rule forbids digging for months on end
  - New: The substation for 400 connections will be ready a year late
- **nl**
  - Old: Daar klopt iets niet meer waar het doel op rustte. Een tegenvallend
  - New: Het doel rekende op dat station, en het komt er dit jaar niet. Een tegenvallend
- **en**
  - Old: There something the goal rested on is no longer true. A disappointing
  - New: The goal counted on that substation, and it won’t be there this year. A disappointing

### A5. Minor. “Zo door” is not natural Dutch

“In dit tempo” is, and it matches the English “at this pace”. Recall 4 is in A3.

- **nl**
  - Old: Zo door halen ze het niet.
  - New: In dit tempo halen ze het niet.
- **nl**
  - Old: is de verwachting: zo door kom je op 940.
  - New: is de verwachting: in dit tempo kom je op 940.
- **nl**
  - Old: Zo door worden het er 18.
  - New: In dit tempo worden het er 18.
- **nl**
  - Old: “Zo door komen we op 430.”
  - New: “In dit tempo komen we op 430.”
- **pictures**
  - Old: 'Zo door 940, het doel is 1200'
  - New: 'In dit tempo 940, het doel is 1200'

### A6. Minor. Recall 1, option 3 can be defended

If the crews really are rostered for 1200, a forecast of 1200 may be fair.

- **nl**
  - Old: “Goed, als we de ploegen ook op 1200 aansluitingen inroosteren.”
  - New: “Goed, dan zet ik in de toelichting dat 1200 krap gaat worden.”
- **en**
  - Old: “Fine, if we also roster the crews for 1200 connections.”
  - New: “Fine, then I’ll say in the notes that 1200 will be tight.”

### A7. Minor. Two “Snap ik niet” texts miss

Giving someone a lift does not get you there sooner, and the sentence about the paint is hard to read.

- **nl**
  - Old: iemand laten meerijden, bellen dat je later bent
  - New: een collega vragen die dichterbij is, bellen dat je later bent
- **en**
  - Old: get someone to help, ring to say
  - New: ask a colleague who is closer, ring to say
- **nl**
  - Old: Komt er een nieuwe regel dat de buitenkant niet mag, dan praat je erover. Geef je het gewoon later op, dan voelt de ander zich voor de gek gehouden.
  - New: Mag de buitenkant ineens niet meer geverfd worden van de gemeente, dan praat je erover. Laat je het stilletjes zitten, dan voelt de ander zich voor de gek gehouden.
- **en**
  - Old: If you just give up on it later, the other person feels fooled.
  - New: If you quietly let it drop, the other person feels fooled.

### A8. Minor. Maintenance is pushed back without a word about safety checks

A practitioner’s first question. Its own paragraph, apart from the gain.

- **nl**
  - Old: Onderhoud dat die ploeg zou doen, schuift op. Het doel van 1200 blijft buiten bereik.
  - New: Onderhoud dat die ploeg zou doen, schuift op. Het doel van 1200 blijft buiten bereik.\n\nVeiligheidskeuringen gaan gewoon door. Vraag het hoofd onderhoud welke dat zijn.
- **en**
  - Old: Maintenance that crew would have done is put back. The goal of 1200 stays out of reach.
  - New: Maintenance that crew would have done is put back. The goal of 1200 stays out of reach.\n\nSafety inspections stay. Ask the head of maintenance which ones those are.
- **en**
  - Old: Whoever names only the gain lets the other person be startled later by what no longer gets done.
  - New: If you name only the gain, the other person gets a nasty surprise later about what no longer gets done.

## `quarter`

### Q1. Important. The learner never makes the list, and the format is hidden in a sentence

The product of this lesson is the list (proposal, level checks), but the learner only sorts loose notes. Two changes. (1) A small table shows one row of the list, turned on its side with the five boxes below each other; two columns are easy to read at 320 px. (2) The lesson’s one faded example moves from part `again` to part `list` and becomes: make a row from the minutes. The line 3 case moves into the table and comes back in `again`. Also: Run calls the log “besluitenlijst” in Dutch (ten times), and the draft calls it “besluitenlogboek” while using “besluitenlijst” for its own list.

- **nl**, `quarter` part `list`, set these keys, leave the rest:

```json
{
  "title": "Vijf vakjes per besluit",
  "teach": [
    "Maak een lijst van de besluiten van vorig kwartaal. Elk besluit krijgt vijf vakjes: Besluit, Wanneer en wie, Toen bekend, Verwacht en Tot nu toe. Zet bij Verwacht ook wanneer het te zien zou zijn.\n\nHaal het uit de besluitenlijst van het team, waarin elk besluit meteen is genoteerd, en uit de notulen. Niet uit je geheugen. Zie Uitvoeren (Besluiten voor elkaar krijgen).",
    "De tabel geeft een voorbeeld, met de vakjes onder elkaar. Extra controle op lijn 3. 14 april, kwaliteitschef. Toen bekend: zes klachten in maart. Verwacht: hoogstens drie in juni. Tot nu toe: zes in juni.\n\nStond er geen verwachting opgeschreven? Zeg dat eerlijk en verzin er achteraf geen. Schrijf voor het volgende besluit wel op wat je verwacht."
  ],
  "example": {
    "kind": "faded",
    "text": "Verzonnen voorbeeld. In de notulen van 8 april staat: “De onderhoudschef zet vanaf mei een extra monteur in de nachtdienst. ’s Nachts wachten machines nu gemiddeld 50 minuten op hulp. Eind juni moet dat onder de 30 zijn.” Op 30 juni is het 35 minuten.",
    "ask": "Maak hier één besluit voor de lijst van, vakje voor vakje. Schrijf het op of zeg het hardop.",
    "reveal": "Besluit: extra monteur in de nachtdienst. Wanneer en wie: 8 april, onderhoudschef. Toen bekend: ’s nachts 50 minuten wachten op hulp. Verwacht: onder de 30 minuten, eind juni. Tot nu toe: 35 minuten op 30 juni.\n\nHeb je “bijna gelukt” of “mislukt” opgeschreven? Haal dat weg. Het oordeel is aan het management."
  },
  "pictures": [
    {
      "id": "perf.rhythm.quarter.row",
      "alt": "Tabel met de vijf vakjes van één besluit: extra controle op lijn 3, 14 april, zes klachten in maart, hoogstens drie verwacht, zes in juni."
    }
  ]
}
```

- **en**, `quarter` part `list`, set these keys, leave the rest:

```json
{
  "title": "Five boxes per decision",
  "teach": [
    "Make a list of last quarter’s decisions. Each decision gets five boxes: Decision, When and who, Known then, Expected and So far. Under Expected, also put when it should show.\n\nTake it from the team’s decision log, where each decision is noted at once, and from the minutes. Not from memory. See Run (Getting decisions made).",
    "The table gives an example, with the boxes below each other. Extra check on line 3. 14 April, quality manager. Known then: six complaints in March. Expected: three at most in June. So far: six in June.\n\nNo expectation written down? Say so honestly and don’t make one up afterwards. Do write down what you expect for the next decision."
  ],
  "example": {
    "kind": "faded",
    "text": "Made-up example. The minutes of 8 April say: “From May the head of maintenance puts an extra fitter on the night shift. At night machines now wait 50 minutes for help on average. By the end of June that must be under 30.” On 30 June it is 35 minutes.",
    "ask": "Turn this into one decision for the list, box by box. Write it down or say it aloud.",
    "reveal": "Decision: extra fitter on the night shift. When and who: 8 April, head of maintenance. Known then: 50 minutes’ wait for help at night. Expected: under 30 minutes, end of June. So far: 35 minutes on 30 June.\n\nDid you write “nearly there” or “failed”? Take it out. The verdict is up to the managers."
  },
  "pictures": [
    {
      "id": "perf.rhythm.quarter.row",
      "alt": "Table with the five boxes of one decision: extra check on line 3, 14 April, six complaints in March, three at most expected, six in June."
    }
  ]
}
```

- **pictures**, add as the last entry:

```js
  // perf.rhythm.quarter, part "list": one decision, its five boxes below each other
  'perf.rhythm.quarter.row': {
    kind: 'table',
    head: [L('Box', 'Vakje'), L('Example', 'Voorbeeld')],
    rows: [
      [L('Decision', 'Besluit'), L('Extra check on line 3', 'Extra controle op lijn 3')],
      [L('When and who', 'Wanneer en wie'), L('14 April, quality manager', '14 april, kwaliteitschef')],
      [L('Known then', 'Toen bekend'), L('six complaints in March', 'zes klachten in maart')],
      [L('Expected', 'Verwacht'), L('three at most in June', 'hoogstens drie in juni')],
      [L('So far', 'Tot nu toe'), L('six in June', 'zes in juni')],
    ],
  },
```

- **nl**, `quarter` part `again`, remove `example` and add a second entry to `teach`, `why` and `simpler`:

```json
{
  "teach": "Neem de controle op lijn 3. Er kwamen evenveel klachten als voorheen. Toch begin je bij april: wat wisten we toen? Daarna pas: wat verwachten we van nog drie maanden?\n\nJij en je projectleider zeggen niet of het besluit goed was. Het management kiest: doorgaan met een datum, anders doen of stoppen.",
  "why": "Zo blijft het een oordeel van wie het besluit nam, en geen rapportcijfer van buiten.",
  "simpler": null
}
```

- **en**, `quarter` part `again`, remove `example` and add a second entry to `teach`, `why` and `simpler`:

```json
{
  "teach": "Take the check on line 3. There were as many complaints as before. Still you start in April: what did we know then? Only after that: what do we expect from three more months?\n\nYou and your project lead do not say whether the decision was good. The managers choose: carry on with a date, do it differently or stop.",
  "why": "That way the verdict stays with whoever took the decision, and is not a grade from outside.",
  "simpler": null
}
```

- **nl**
  - Old: Koppel elke aantekening aan de kolom van de besluitenlijst.
  - New: Koppel elke aantekening aan het vakje waarin ze hoort.
- **en**
  - Old: Match each note to the column of the decision list.
  - New: Match each note to the box it belongs in.
- **nl** (term)
  - Old: Besluitenlogboek
  - New: Besluitenlijst

### Q2. Important. Recall 2 repeats `perf.variation.pressure`

Practice 1 there: something went wrong, someone says “he simply chose badly”, best answer “shall we first read back what he knew then?”. Same scene, same move; and the key here is the card sentence itself. The new question tests what is new on this card: the four answers. It includes a good decision that ended badly.

- **nl**, replace `quarter` recall 2:

```json
{
  "kind": "match",
  "q": "Het management loopt vier besluiten langs. Koppel elke zin aan het antwoord dat erbij hoort op “zouden we het weer doen?”",
  "pairs": [
    [
      "“De leverancier ging failliet. Dat kon niemand weten, en hij was toen de beste keus.”",
      "Ja"
    ],
    [
      "“We wisten in maart al dat die machine weg zou gaan. We hadden er niets meer aan moeten doen.”",
      "Nee"
    ],
    [
      "“Een planner erbij was goed, maar we wisten toen al dat het bij inkoop vastliep.”",
      "Ja, maar anders"
    ],
    [
      "“De nieuwe indeling draait pas twee weken. We kijken op 1 september.”",
      "Nog niet te zeggen"
    ]
  ],
  "why": "Je oordeelt met wat toen bekend was. Een slechte afloop maakt een goede keuze niet fout. Wat je toen al wist en niet gebruikte, telt wel. En nog niet te zeggen mag, met een datum."
}
```

- **en**, replace `quarter` recall 2:

```json
{
  "kind": "match",
  "q": "The managers go through four decisions. Match each sentence to the answer it gives to “would we do it again?”",
  "pairs": [
    [
      "“The supplier went bankrupt. Nobody could know that, and he was the best choice then.”",
      "Yes"
    ],
    [
      "“In March we already knew that machine was going. We should not have spent anything more on it.”",
      "No"
    ],
    [
      "“An extra planner was right, but we already knew then that things got stuck in purchasing.”",
      "Yes, but differently"
    ],
    [
      "“The new layout has only been running for two weeks. We look on 1 September.”",
      "Too early to say"
    ]
  ],
  "why": "You judge with what was known then. A bad ending does not make a good choice wrong. What you already knew then and did not use does count. And too early to say is fine, with a date."
}
```

### Q3. Minor. English of the question before the lesson

“The decisions of then” is not English.

- **en** (twice)
  - Old: Going through the decisions of then and choosing what goes on or stops
  - New: Going through past decisions and choosing what continues and what stops

### Q4. Minor. “U” in the scene, “je” in the rest of the module

Every other manager in R1 to R3 is “je”.

- **nl**
  - Old: en u oordeelt zelf.
  - New: en jullie oordelen zelf.
- **nl**
  - Old: en u ziet de lijst eerder dan de rest.
  - New: en jij ziet de lijst eerder dan de rest.
- **nl**
  - Old: dan bespreek ik dat eerst met u voor het overleg.
  - New: dan bespreek ik dat vóór het overleg eerst met jou.

## For the integrator, outside these drafts

- **Bank item b36, nl:** M3 breaks its quote. When it gets its new id, use this quote, which stays literally in the lesson: “het werkelijke cijfer tot nu toe dit jaar tegenover het plan tot nu toe”. Its explanation says “year-to-date” twice; use “jaar tot nu toe” in the rewrite the proposal already asks for. The English quote and b37 still match.
- **Index:** `perf.rhythm.monthly` has 5 recall questions; the old lesson had 4.
- **Bank writer:** do not reuse the new questions here (weeks behind a red April, no signal but red all year, the four answers to “would we do it again?”).
- **README of this topic:** update the slot table (r4, c1), the pictures (five, not four), the moved example in `quarter`, the 85 that became 80, and the two doubts, which are settled in A1 and M1.

## Re-review 1

23 Dec 2026. Diff 531385ed..64f0255b, fixes only.

| Lesson | Verdict |
|---|---|
| `decidemonth` | Approved |
| `monthly` | Approved after R1 (Minor) |
| `adjust` | Approved after R2 (Minor) |
| `quarter` | Approved after R3 and R4 (Minor) |

Checked and in order: the new questions have one defensible answer and do not double `cadence`, `daystart`, `signal` or `decide` drafts; the rule for red in `monthly` agrees with `signals`; the serious event stands alone; the learner now builds one decision box by box; want, expect and give keep one meaning; all numbers recalculated (80, 95, 25). Both deviations of the author are right (recall 0 is identical to the live question; "Zo kiest de ander" / "That way the other person chooses").

### R1. Minor. `monthly` recall 4: the card hands over the key

The card says the owner brings "de weekcijfers erachter"; the key is "De weekcijfers van het afgelopen half jaar" (the edit list of this review caused this). Let the card give the idea and the question apply it.

- **nl**
  - Old: Daarom brengt de eigenaar van een rode regel de weekcijfers erachter mee, of de maanden van vorig jaar.
  - New: Daarom brengt de eigenaar van een rode regel meer punten mee dan de kaart laat zien: een kortere periode per punt, of vorig jaar erbij.
- **nl**
  - Old: Met een paar maandpunten kun je nog niets zien, dus je hebt de weken erachter nodig.
  - New: Met een paar maandpunten kun je nog niets zien, dus je hebt er meer nodig.
- **en**
  - Old: So the owner of a red row brings the weekly figures behind it, or last year’s months.
  - New: So the owner of a red row brings more points than the chart shows: a shorter period per point, or last year as well.
- **en**
  - Old: A few monthly points show nothing yet, so you need the weeks behind them.
  - New: A few monthly points show nothing yet, so you need more of them.

### R2. Minor. `adjust` recall 2: "komt ... klaar" is not natural Dutch

- **nl** (twice)
  - Old: Het verdeelstation voor 400 aansluitingen komt een jaar later klaar
  - New: Het verdeelstation voor 400 aansluitingen is pas een jaar later klaar

### R3. Minor. `quarter` recall 2: a supplier is not "he" in English

- **en**
  - Old: “The supplier went bankrupt. Nobody could know that, and he was the best choice then.”
  - New: “The supplier went bankrupt. Nobody could have known that, and it was the best choice at the time.”

### R4. Minor. `quarter`: "regel" / "row" for a decision is never introduced

Recall 1, practice 1 and the pushback model speak of the row of a decision; the card now only has five boxes.

- **nl**
  - Old: Elk besluit krijgt vijf vakjes:
  - New: Elk besluit is een regel op de lijst, met vijf vakjes:
- **en**
  - Old: Each decision gets five boxes:
  - New: Each decision is one row of the list, with five boxes:
