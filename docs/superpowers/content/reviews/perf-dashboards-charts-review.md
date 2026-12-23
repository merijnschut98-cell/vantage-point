# Review: perf.dashboards B2 `charts` (question, clean, dense, mislead)

23 Dec 2026. Drafts at commit 8c12dda8, nl and en. Every chart was looked at first at 320 px without its text, then read against the proposal (B2), the checklist, the writer notes, the finished `decisions`, the drafts of `perf.variation` and the live `pm.close.runchart`, `eng.industry40.kpi` and `.floor`.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `question` | **Changes needed, small** | Clear and well ordered. One question names its own answer, and the key of the choose-a-chart question shows the wrong form. |
| `clean` | **Changes needed** | The five choices are useful at once. The situation repeats the card, the text denies a legend that is in the picture, and two sources needed other words. |
| `dense` | **Changes needed** | The right three forms. The bullet graph can show more than it did, one right answer is wrong, and one statement about evidence is untrue. |
| `mislead` | **Changes needed** | The right order and tone. The learner never saw the second axis at work, and “start at zero” had become the answer to everything. |

28 findings: 19 Important, 9 Minor. No lesson, part, id or slot count changes.

**How to read the edits.** `\n` is the line break as it stands inside the text. “Twice” means that the text occurs as an option and as the answer or `close`; replace both. Apply them in the order of this file: Q6 also changes a sentence in `clean` and one in `dense`, and D1 builds on it. A new slot replaces the whole old one; the key keeps its position.

**Checked by script on a copy with all edits applied:** every old text was found the expected number of times; the author’s checks (lesson, parts, pictures, labels, parity, question and module lint) give zero findings; keys stand at positions 1 to 4 as 6, 6, 6 and 4; no key is clearly the longest or the shortest. All charts were rendered at 320 px in both languages, light and dark: nothing overlaps or falls outside. I looked at the whole Dutch light set and the changed charts in English and in dark. No browser suites were run.

## The missing drawings

| Drawing | Decision | What the lesson does |
|---|---|---|
| **Second vertical axis** | **Worth a small addition**, not blocking. Clients show this chart often, and recognising it is the skill | Until then three panels show the trick itself with the component as it is (M1): two tight scales on which overtime and faults look alike, then the same faults from zero |
| **Bullet graph** | **A better way with the component as it is** (D1); no addition | One bar, target, and two dotted `limit` lines where “matig” and “goed” begin. The text says that a real one colours the bands |
| **Sparkline** | **Good enough in words**, once they point at something seen (D3) | “The line of team A from the previous part, as tall as these letters”. `dense` already has its two pictures |
| **Pie** | **Good enough in words** | Everyone knows one. The lesson is about when to use it, not about reading it |
| **Gauge** | **Good enough in words** | Same reason |
| **3D** | **Good enough in words** | The effect is small; a drawing would make it look more important than it is |

**What the addition must draw.** A field `badAxis: { min, max, step, unit? }` on a `line` panel, the name the component design already reserves.
- Only with exactly two series, only in a chart that is not `small`, without `refs` or `marks`. It needs as many steps as `axis`, so that one set of grid lines serves both. An error in every other case.
- Series 1 is drawn against `axis`, series 2 against `badAxis`. The numbers of `badAxis` stand to the right of the plot, with its unit above them; the plot gives up that width. The validator checks the values of series 2 against `badAxis`.
- The key adds the side to each name: “overuren (links)”, “storingen (rechts)”. The text version gives both ranges and says which series belongs to which, without a judgement.
- When it is there, `mislead.measures` becomes: panel 1, both lines, on 100 to 200 (steps of 20) and 29 to 34 (steps of 1); panel 2, overtime from 0 to 200; panel 3, faults from 0 to 40. The second card of `twoaxes` then says “Boven liggen ze over elkaar: overuren links, storingen rechts. Ze lopen samen op.” / “At the top they lie over each other: overtime on the left, faults on the right. They climb together.” No question changes.

## The points you asked about

1. **Charts without their text.** `question.forms`, `clean.beforeafter`, `dense.teams`, `dense.four`, `mislead.axis` and `mislead.year` make their point. Not good enough: `dense.target` (a bar and a line, D1), `mislead.measures` (two honest charts, M1), and the headings “Voor” (C3, M6).
2. **“Start at zero”.** Eight times the answer over two lessons; after C1 and M3 four times, each for a different reason, and three more questions are about the axis with another answer.
3. **`question.pick`.** Unambiguous without the month. The line in the key is confusing; another order of the panels solves most of it without code (Q1).
4. **`dense` pre-question.** The same case as a pair in `r3`; the pair changes (D5).
5. **Left-out groups in `period`.** Right place, wrong title (M4).
6. **Respect and the project lead.** The corrected version goes back to the maker, who tells his own story. In the new situation the project lead sees it before senior management does (M3). In the example the team leader is the counterpart, so nothing is needed there.
7. **Level and overlap.** `question` picks, `clean` builds, `dense` weighs, `mislead` judges: each adds something. The data-ink idea, red and green, and the conversation stay with their own lessons, and the link titles are right. No question resembles the axis question of `pm.close.runchart`, which is about a line; keep it that way.
8. **Numbers.** All recalculated and right, in the README too. The July to December average is 21.2; without March and April the year averages 20.9.

## Sources

| Claim | What I opened | Result |
|---|---|---|
| Position and length better than angle and area | Cleveland and McGill (1986), “An experiment in graphical perception”, PDF: position most accurate, “length judgments were second, angle and slope judgments were third, and area judgments were last”. Heer and Bostock (2010), PDF: replicates position against angle and area; there angle was *not* worse than length | Holds, with the year 1986 (C5). The 1984 article itself could not be opened |
| Cut-off bars mislead | Yang et al. (2021), full article: five studies, 83.5 percent of people; “although this warning reduced the degree to which people were misled” | Holds, but the reduction must be said (M2). The warning was an explanation beforehand; a note below a chart was not tested |
| A line may start higher | Correll, Bertini and Franconeri (2020), full preprint: truncation had the same effect on lines and bars, “even for designs with explicit visual cues” | The rule is craft; the lesson now says that a line exaggerates too (M2) |
| 3D costs a little accuracy | Zacks et al. (1998), PDF: “lowered accuracy”, less after a short delay; warnings about 3D “may be overstated” | The lesson’s words are right |
| Pies and bars differ little, both beat a table | Spence and Lewandowsky (1991): the article and the library page refused; only a search summary of the abstract. Siirtola (2014), abstract read: stacked bars better than pies | Softened, names out (C5) |
| Bullet graph replaces gauges, two to five ranges | Few, *Bullet Graph Design Specification*, PDF | Holds. It is a design, not a test |
| No experiment with sparklines | Torsvik et al. (2013), full article (PMC3638193): 20 medical students, four techniques. Judging was faster with sparklines and one other line form, clearly so against the table for the chronic and complex patients | **Wrong; replaced** (D3) |
| Two axes read as cause and effect | No experiment on two different measures found | Marked as practice (M1) |

The five choices, sorting, the trial with two charts side by side and the advice on gauges are craft. The card on the five choices says so.

## `question`: Welke vraag beantwoordt deze grafiek?

### Q1. Important. `question.pick`: the key shows a line for four charts of which three have bars

Yes, confusing, and at the worst moment: the learner has just been taught that the form matters. The component takes the sample from the first panel. With the bars first, the sample is a filled bar and fits three of the four panels. **The question is unambiguous without the month:** only one panel names districts. The key stays B. Totals of A and B both stay 87.

- **Chart** `perf.dashboards.question.pick`, replace the whole entry:

```js
'perf.dashboards.question.pick': {
  kind: "chart",
  small: true,
  title: { en: "Which chart answers it?", nl: "Welke grafiek geeft antwoord?" },
  axis: {
    min: 0,
    max: 40,
    step: 20
  },
  panels: [
    {
      title: { en: "A", nl: "A" },
      type: "bars",
      x: {
        labels: [
          { en: "cable", nl: "kabel" },
          { en: "box", nl: "kast" },
          { en: "meter", nl: "meter" }
        ]
      },
      series: [
        {
          look: "solid",
          label: { en: "reports", nl: "meldingen" },
          values: [38, 29, 20]
        }
      ]
    },
    {
      title: { en: "B", nl: "B" },
      type: "bars",
      x: {
        labels: [
          { en: "North", nl: "Noord" },
          { en: "West", nl: "West" },
          { en: "South", nl: "Zuid" },
          { en: "East", nl: "Oost" }
        ]
      },
      series: [
        {
          look: "solid",
          label: { en: "reports", nl: "meldingen" },
          values: [26, 23, 21, 17]
        }
      ]
    },
    {
      title: { en: "C", nl: "C" },
      type: "columns",
      x: {
        labels: [
          { en: "jan", nl: "jan" },
          { en: "feb", nl: "feb" },
          { en: "mar", nl: "mrt" },
          { en: "apr", nl: "apr" },
          { en: "may", nl: "mei" },
          { en: "jun", nl: "jun" }
        ]
      },
      series: [
        {
          look: "solid",
          label: { en: "reports", nl: "meldingen" },
          values: [22, 21, 23, 20, 22, 21]
        }
      ]
    },
    {
      title: { en: "D", nl: "D" },
      type: "line",
      x: {
        labels: [
          { en: "jan", nl: "jan" },
          { en: "feb", nl: "feb" },
          { en: "mar", nl: "mrt" },
          { en: "apr", nl: "apr" },
          { en: "may", nl: "mei" },
          { en: "jun", nl: "jun" }
        ]
      },
      series: [
        {
          look: "solid",
          label: { en: "reports", nl: "meldingen" },
          values: [14, 16, 19, 21, 24, 26]
        }
      ]
    }
  ]
},
```

- **nl**
  - Old: A en C tonen maanden en D toont soorten onderdelen.
  - New: A toont soorten onderdelen, C en D tonen maanden.
- **en**
  - Old: A and C show months and D shows kinds of parts.
  - New: A shows kinds of parts, C and D show months.

### Q2. Important. `r3`: a right option says “in de tabel” itself

The question asks when a table is handy, and one right option names the table.

- **nl** (twice)
  - Old: Welk getal stond er in de tabel bij teller 12 op 3 maart?
  - New: Hoeveel meldingen deed klant Jansen op 3 maart?
- **en** (twice)
  - Old: Which number did the table give for meter 12 on 3 March?
  - New: How many reports did customer Jansen make on 3 March?

### Q3. Minor. Say what “gevuld” and “omlijnd” mean in the line as well

In the line panel nothing is filled or outlined except the dots.

- **nl**
  - Old: Gevuld is Noord, omlijnd is Zuid.
  - New: Noord heeft dichte punten en gevulde kolommen, Zuid open rondjes en omlijnde kolommen.
- **en**
  - Old: Filled is North, outlined is South.
  - New: North has solid dots and filled columns, South has open circles and outlined columns.

### Q4. Minor. “Daar trek je geen lijn” can be read as “never a line per team”

One line per team is fine and comes back in `dense`. Only joining the teams is wrong.

- **nl**
  - Old: Daar trek je geen lijn.
  - New: Verbind team A dus niet met team B. Een eigen lijn per team mag wel.
- **en**
  - Old: Do not draw a line there.
  - New: So do not join team A to team B. A line of its own for each team is fine.

### Q5. Minor. Unnatural Dutch in the doctor comparison

Nobody says “hoe warm je bent”.

- **nl**
  - Old: Als de dokter zegt hoe warm je bent, heb je daar pas iets aan als je ook weet wat gewoon is. Met dat cijfer op een scherm gaat het net zo.
  - New: Als de dokter alleen je bloeddruk noemt, weet je nog niets. Je wilt ook horen wat gewoon is. Met een cijfer op een scherm gaat het net zo.
- **en**
  - Old: When a doctor tells you how warm you are, that only helps once you also know what is normal. A number on a screen works the same way.
  - New: If the doctor only gives you your blood pressure, you know nothing yet. You also want to hear what is normal. A number on a screen works the same way.

### Q6. Minor. English: “flat bars” reads as bars without height

“Horizontal bars” is the normal word; “flat” is also used in the same lesson for a line that does not move. The same word in `clean` and in one alt text of `dense` is in this finding.

- **en**
  - Old: the bars lie flat so the name fits beside them
  - New: the bars are horizontal, so the name fits beside them
- **en** (twice)
  - Old: Flat bars, with the largest depot at the top
  - New: Horizontal bars, with the largest depot at the top
- **en** in `clean`
  - Old: The form: flat bars.
  - New: The form: horizontal bars.
- **en** in `dense`
  - Old: One flat bar for this week
  - New: One horizontal bar for this week

## `clean`: Een grafiek die je zo leest

### C1. Important. The situation gives back the case and the numbers of the card above it, and is the fourth “start at zero”

Pre-question, `r2`, `c1` and the situation all end at the axis. The situation also uses the picture’s own values (91, 66, five times), so the learner copies the card. The three others stay: each asks something else (what a reader thinks, where the rule does not hold, a chart to repair). The new situation uses all five choices on a new fault.

- **nl**, replace the whole `situation`:

```js
{
  scene: "Verzonnen situatie. Een teamleider laat een taartgrafiek zien met de leverscore van acht teams. Elk team heeft een eigen kleur en onderaan staat een legenda. Hij zegt: “Fris, hè? Deze gaat zo naar het maandoverleg.”",
  ask: "Wat zeg je?",
  model: "Hij ziet er verzorgd uit. Wat moet het overleg eruit halen: wie achterblijft? Dan zou ik staven nemen, van hoog naar laag, vanaf nul en met de naam ernaast. In de taart zijn kleine verschillen slecht te zien, en acht scores zijn samen geen geheel. Zal ik hem met dezelfde cijfers tekenen? Dan leggen we ze naast elkaar.",
  rubric: [
    "Vraagt welke vraag de grafiek moet beantwoorden",
    "Legt uit waarom een taart hier niet past",
    "Biedt een betere versie aan, met dezelfde cijfers"
  ],
  pushback: {
    lines: [
      "Staven zijn zo saai, daar kijkt niemand naar.",
      "De kleuren zijn van onze huisstijl, die moeten erin."
    ],
    model: "Dat snap ik, het moet ook aandacht trekken. In staven zien ze in een paar tellen wie hulp nodig heeft, en daar gaat het gesprek dan over. Eén kleur uit jullie huisstijl kan prima. Laat beide versies eens aan een collega zien en vraag wie onderaan staat.",
    rubric: [
      "Neemt het bezwaar serieus",
      "Geeft toe waar het kan, zoals bij de kleur",
      "Stelt een kleine proef met een lezer voor"
    ]
  }
},
```

- **en**, replace the whole `situation`:

```js
{
  scene: "Made-up situation. A team leader shows a pie chart with the delivery score of eight teams. Each team has its own colour and there is a legend at the bottom. He says: “Looks fresh, doesn't it? This one goes to the monthly meeting.”",
  ask: "What do you say?",
  model: "It looks well cared for. What should the meeting get from it: who is falling behind? Then I would use bars, from high to low, from zero, with the name beside each bar. Small differences are hard to see in a pie, and eight scores do not add up to one whole. Shall I draw it with the same figures? Then we can put them side by side.",
  rubric: [
    "Asks which question the chart has to answer",
    "Explains why a pie does not fit here",
    "Offers a better version with the same figures"
  ],
  pushback: {
    lines: [
      "Bars are so dull, nobody looks at them.",
      "The colours are our house style, they have to be in it."
    ],
    model: "I see that, it has to catch the eye too. With bars they see in a few seconds who needs help, and then the talk is about that. One colour from your house style is fine. Show both versions to a colleague and ask who is at the bottom.",
    rubric: [
      "Takes the objection seriously",
      "Gives way where possible, such as on the colour",
      "Proposes a small trial with a reader"
    ]
  }
},
```

### C2. Important. “Zonder losse legenda” above a chart that has one

The app’s own chart puts a key below the plot, so text and picture contradict each other. The question of the example is also better answered by the whole order than by the group at the bottom.

- **nl**
  - Old: wil weten welke productgroep het vaakst te laat is. De vraag: welke groep levert het minst op tijd?
  - New: wil weten welke productgroepen achterblijven. De vraag: hoe doen de groepen het naast elkaar?
- **nl**
  - Old: “Op tijd per productgroep”, met de namen bij de staven en zonder losse legenda.
  - New: “Op tijd per productgroep”, met de naam en de waarde bij elke staaf. Het lijstje onder de tekening is dan niet nodig.
- **en**
  - Old: wants to know which product group is late most often. The question: which group delivers least on time?
  - New: wants to know which product groups are behind. The question: how do the groups do next to each other?
- **en**
  - Old: “On time per product group”, with the names by the bars and no separate legend.
  - New: “On time per product group”, with the name and the value by each bar. The list below the drawing is then not needed.

### C3. Important. “Voor: …” reads as “for”, and “voor-grafiek” is not Dutch

At 320 px the first panel is headed “Voor: door elkaar”. Without accents that is the wrong word (writer notes, point 9). “Eerst” and “Daarna” cannot be misread. The drawing itself makes the point.

- **Chart** `perf.dashboards.clean.beforeafter`, title of panel 1: `{ en: 'First: no order, axis from 60', nl: 'Eerst: door elkaar, as vanaf 60' }`
- **Chart** `perf.dashboards.clean.beforeafter`, title of panel 2: `{ en: 'Then: sorted, from zero', nl: 'Daarna: gesorteerd, vanaf nul' }`
- **nl**
  - Old: Voor: de groepen door elkaar en de as vanaf 60. Na: van hoog naar laag en vanaf nul.\n\nIn de voor-grafiek lijkt de staaf van assen ongeveer vijf keer zo lang als die van motoren.
  - New: Eerst: de groepen door elkaar en de as vanaf 60. Daarna: van hoog naar laag en vanaf nul.\n\nIn de eerste grafiek is de staaf van assen ongeveer vijf keer zo lang als die van motoren.
- **en**
  - Old: Before: the groups in no order and the axis from 60. After: from high to low and from zero.\n\nIn the before chart the bar for shafts looks about five times as long as the one for motors.
  - New: First: the groups in no order and the axis from 60. Then: from high to low and from zero.\n\nIn the first chart the bar for shafts is about five times as long as the one for motors.

### C4. Important. `c1`: one option is already true in the chart, another nobody would choose

Both bars have the same colour already, and “vooral het beste team in beeld brengen” is a straw man. The new options are real improvements that come later in the five choices, or change nothing about the length.

- **nl**, replace `practice` 1 (c1):

```js
{
  chart: "perf.dashboards.clean.two",
  q: "Deze grafiek gaat morgen naar de directie. Welke wijziging doe je als eerste?",
  options: [
    "De twee staven bij nul laten beginnen",
    "Onder de grafiek zetten waar de as begint",
    "Team B bovenaan zetten, want dat is hoger",
    "De as laten doorlopen tot 100 procent"
  ],
  answer: "De twee staven bij nul laten beginnen",
  why: "Nu is de staaf van team B drie keer zo lang, terwijl het 86 tegen 82 is. Vanaf nul klopt de lengte. Sorteren is ook goed, maar komt na de as. Met een regel eronder of een as tot 100 blijft de staaf van B drie keer zo lang."
},
```

- **en**, replace `practice` 1 (c1):

```js
{
  chart: "perf.dashboards.clean.two",
  q: "This chart goes to senior management tomorrow. Which change do you make first?",
  options: [
    "Let both of the bars start at zero",
    "Say below the chart where the axis starts",
    "Put team B at the top, as it is higher",
    "Let the axis run on up to 100 percent"
  ],
  answer: "Let both of the bars start at zero",
  why: "Now the bar of team B is three times as long, while it is 86 against 82. From zero the length is true. Sorting is good too, but comes after the axis. With a line below it or an axis up to 100, the bar of B stays three times as long."
},
```

### C5. Important. Sources: Cleveland and McGill, and Spence and Lewandowsky

The 1984 experiments compared position with length and position with angle; the test that also measured area, and gives the order the card claims, is Cleveland and McGill (1986), which I opened. The 1991 paper on pies I could not open, and a later experiment (Siirtola 2014, abstract read) found stacked bars better than pies. So no names and no “beat a table”, but the honest state of affairs.

- **nl**
  - Old: Cleveland en McGill (1984)
  - New: Cleveland en McGill (1986)
- **nl**
  - Old: In proeven van Spence en Lewandowsky (1991) deden taarten en staven dan weinig voor elkaar onder, en beide deden het beter dan een tabel.
  - New: Proeven zijn het hier niet eens: in de ene deden taarten en staven weinig voor elkaar onder, in een andere lazen mensen gestapelde staven beter. Een taart met een paar punten is dus een keuze, geen fout.
- **en**
  - Old: Cleveland and McGill (1984)
  - New: Cleveland and McGill (1986)
- **en**
  - Old: In experiments by Spence and Lewandowsky (1991), pies and bars then differed little, and both did better than a table.
  - New: Experiments disagree here: in one, pies and bars differed little; in another, people read stacked bars better. So a pie with a few slices is a choice, not a mistake.

## `dense`: Veel laten zien op weinig ruimte

### D1. Important. The bullet graph can show where its ranges start, with the component as it is

The drawing had one bar and one line, and the text apologised for the rest. The chart takes two `limit` lines next to the target. Then 82 is seen to lie between “begin matig” and “begin goed”, which is what a bullet graph is for.

- **Chart** `perf.dashboards.dense.target`, replace the whole entry:

```js
'perf.dashboards.dense.target': {
  kind: "chart",
  type: "bars",
  title: { en: "One number against its target", nl: "Eén cijfer tegen het doel" },
  x: {
    labels: [
      { en: "this week", nl: "deze week" }
    ]
  },
  axis: {
    min: 0,
    max: 100,
    step: 25,
    unit: { en: "%", nl: "%" }
  },
  refs: [
    {
      role: "limit",
      at: 75,
      label: { en: "start of fair", nl: "begin matig" }
    },
    {
      role: "limit",
      at: 85,
      label: { en: "start of good", nl: "begin goed" }
    },
    {
      role: "target",
      at: 90,
      label: { en: "target", nl: "doel" }
    }
  ],
  series: [
    {
      look: "solid",
      label: { en: "actual", nl: "werkelijk" },
      values: [82]
    }
  ]
},
```

- **nl**
  - Old: Hieronder de kern: de staaf is werkelijk, de streep is doel. De banden ontbreken in deze tekening: onder 75 procent is slecht, van 75 tot 85 matig, vanaf 85 goed. Werkelijk is 82 en doel is 90, dus matig en nog niet op doel.
  - New: Hieronder een eenvoudige versie. De staaf is werkelijk, 82 procent. De dichte streep is doel, 90. Een echte bulletgrafiek kleurt de banden; hier wijzen twee stippellijnen aan waar ze beginnen: begin matig op 75, begin goed op 85. Daaronder is het slecht. Dus: matig, en nog niet op doel.
- **nl**
  - Old: Zonder de banden zie je wel de afstand tot het doel, maar niet hoe erg die is.
  - New: Met alleen het doel zie je dat je er nog niet bent. De banden zeggen hoe erg dat is.
- **nl**
  - Old: Eén liggende staaf voor deze week op 82 procent met een doellijn bij 90 procent.
  - New: Eén liggende staaf op 82 procent, tussen de lijnen voor begin matig (75) en begin goed (85), met het doel op 90.
- **en**
  - Old: Below is the core: the bar is actual, the line is target. The bands are missing from this drawing: below 75 percent is poor, 75 to 85 is fair, from 85 is good. Actual is 82 and target is 90, so fair and not yet on target.
  - New: Below is a simple version. The bar is actual, 82 percent. The solid line is target, 90. A real bullet graph colours the bands; here two dotted lines show where they begin: start of fair at 75, start of good at 85. Below that it is poor. So: fair, and not yet on target.
- **en**
  - Old: Without the bands you see the distance to the target, but not how bad it is.
  - New: With only the target you see that you are not there yet. The bands say how bad that is.
- **en**
  - Old: One horizontal bar for this week at 82 percent with a target line at 90 percent.
  - New: One horizontal bar at 82 percent, between the lines for start of fair (75) and start of good (85), with the target at 90.

### D2. Important. `r0`: the key is the card’s own sentence

It asks for the definition, and one option repeats it. Reading a bullet graph is the skill. The new wrong options each miss one thing: the verdict, the target, or what the graph cannot show.

- **nl**, replace `recall` 0 (r0):

```js
{
  q: "Op een bulletgrafiek staat werkelijk op 71 en de doelstreep op 80. De banden: slecht tot 60, matig tot 75, daarboven goed. Wat lees je af?",
  options: [
    "Matig, en het doel is nog niet gehaald",
    "Goed, maar het doel is nog niet gehaald",
    "Matig, en lager dan de vorige week",
    "Slecht, want het doel is niet gehaald"
  ],
  answer: "Matig, en het doel is nog niet gehaald",
  why: "71 ligt in de band matig en links van de doelstreep. Onder het doel is niet vanzelf slecht. Hoe het vorige week was, laat een bulletgrafiek niet zien."
},
```

- **en**, replace `recall` 0 (r0):

```js
{
  q: "On a bullet graph, actual is at 71 and the target mark at 80. The bands: poor up to 60, fair up to 75, good above that. What do you read?",
  options: [
    "Fair, and the target is not yet met",
    "Good, but the target is not yet met",
    "Fair, and lower than the week before",
    "Poor, because the target is not met"
  ],
  answer: "Fair, and the target is not yet met",
  why: "71 lies in the fair band and to the left of the target mark. Below target is not automatically poor. A bullet graph does not show how last week went."
},
```

### D3. Important. “Wij vonden geen proef” is wrong: there are experiments with sparklines

Torsvik et al. (2013, read) compared sparklines, two other line forms and a table with 20 medical students; they also cite an earlier comparison with a table. Also: “geen cijfer erbij” contradicts “naast een getal”. A sparkline cannot be drawn on its own, but the learner has just seen one with axes: team A.

- **nl**
  - Old: Er staat geen as en geen cijfer bij.\n\nStel je een regel voor: “Team A 84%” met daarachter een lijntje van twaalf weken. Je ziet de vorm, niet het niveau. Of het helpt, is vooral ervaring; wij vonden geen proef.
  - New: Er staat geen as bij.\n\nDenk aan de lijn van team A uit het vorige deel, zo hoog als deze letters, achter “Team A 86%”. Je ziet de richting, niet het niveau. Hoe heftig hij slingert, hangt af van de gekozen schaal.\n\nTwintig studenten geneeskunde beoordeelden lastige uitslagen er sneller mee dan met een tabel. Voor bedrijven bewijst dat niets.
- **en**
  - Old: There is no axis and no figure with it.\n\nPicture a row: “Team A 84%” followed by a little line of twelve weeks. You see the shape, not the level. Whether it helps is mostly experience; we found no experiment.
  - New: It has no axis.\n\nThink of the line of team A from the previous part, as tall as these letters, after “Team A 86%”. You see the direction, not the level. How wildly it swings depends on the chosen scale.\n\nTwenty medical students judged complicated test results faster with it than with a table. That proves nothing for companies.

### D4. Important. `r2`: one of the right answers is not right

“Rustig of grillig” cannot be read without an axis: on a tight scale one point of noise looks wild. That is the lesson of the part before it. First against last can be read.

- **nl** (twice)
  - Old: Of het verloop rustig was of erg grillig
  - New: Of de laatste week hoger lag dan de eerste
- **nl**
  - Old: Hoeveel procent de derde week was
  - New: Of het cijfer meer dan vijf punten schommelde
- **nl**
  - Old: Vorm en richting zie je. Waarden, doel en vergelijking met anderen vragen een as of een getal.
  - New: Richting zie je. Voor hoeveel het schommelt, het doel en de vergelijking met anderen heb je een as of een getal nodig.
- **en** (twice)
  - Old: Whether the course was calm or very jumpy
  - New: Whether the last week was higher than the first
- **en**
  - Old: What percentage the third week had reached
  - New: Whether the number moved more than five points
- **en**
  - Old: You see shape and direction. Values, target and comparison with others need an axis or a number.
  - New: You see direction. For how much it moves, the target and the comparison with others you need an axis or a number.

### D5. Important. The pre-question returns in `r3`

“Veertig cijfers” and their direction is asked before the lesson and again in the match, with the same answer. The pre-question stays: it makes the learner think of the form before he knows it. The pair gets a new case. The second pair repeated the picture (six teams, twelve weeks) and the example (six areas). The stem of the pre-question is sharpened, because “a year ago” does show a direction.

- **nl**
  - Old: Zes teams over twaalf weken vergelijken
  - New: Zien welk van acht depots langzaam wegzakt
- **nl**
  - Old: De richting van veertig cijfers in een tabel
  - New: In een lopende zin tonen dat de omzet stijgt
- **nl**
  - Old: wil de lezer zien welke kant elk cijfer op gaat.
  - New: wil de lezer zien hoe elk cijfer de laatste maanden liep.
- **en**
  - Old: Compare six teams over twelve weeks
  - New: See which of eight depots is slowly sliding
- **en**
  - Old: The direction of forty numbers in a table
  - New: Show inside a sentence that sales are rising
- **en**
  - Old: the reader wants to see which way each number is heading.
  - New: the reader wants to see how each number moved over the past months.

### D6. Important. `r4`: the second-best answer is what the card warns against

“Dus we houden de balk erin” is forcing it; the card says “dwing niets af”. A good answer that stops too soon is explaining the bar and nothing more. The key now also sounds like someone who does the work himself.

- **nl**, replace `recall` 4 (r4):

```js
{
  kind: "best",
  q: "Een productieleider zegt: “Die balkjes snap ik niet, geef me mijn meters terug.” Wat is de beste reactie?",
  options: [
    "“Ik leg je even uit hoe je zo’n balk leest, dan kom je er wel uit.”",
    "“Prima, ik zet de meters terug en dan laten we de balken vallen.”",
    "“Ik zet ze een paar weken naast elkaar. Vertel me wat jij eruit leest.”",
    "“Uit onderzoek blijkt dat meters niet werken, dus het is even wennen.”"
  ],
  answer: "“Ik zet ze een paar weken naast elkaar. Vertel me wat jij eruit leest.”",
  why: "Zo kan hij met zijn eigen vraag vergelijken en zelf kiezen. Uitleg hoort erbij, maar met uitleg alleen is hij zijn meter kwijt zonder te zien wat hij ervoor terugkrijgt.",
  close: "“Ik leg je even uit hoe je zo’n balk leest, dan kom je er wel uit.”"
},
```

- **en**, replace `recall` 4 (r4):

```js
{
  kind: "best",
  q: "A production manager says: “I don't get those little bars, give me my gauges back.” What is the best reaction?",
  options: [
    "“Let me explain how to read such a bar, then you will be fine.”",
    "“Fine, I will put the gauges back and we drop the bars.”",
    "“I will put both up for a few weeks. Tell me what you read.”",
    "“Research shows that gauges do not work, so get used to it.”"
  ],
  answer: "“I will put both up for a few weeks. Tell me what you read.”",
  why: "That way he can compare with his own question and choose for himself. Explaining is part of it, but with an explanation alone he loses his gauge without seeing what he gets for it.",
  close: "“Let me explain how to read such a bar, then you will be fine.”"
},
```

### D7. Minor. A stiff sentence in the model answer

“Dan vergelijk je de teams toch” is the English word order.

- **nl**
  - Old: Dan vergelijk je de teams toch, en valt een daling meteen op.
  - New: Je kunt de teams dan nog steeds vergelijken, en een daling valt meteen op.

## `mislead`: Grafieken die misleiden

### M1. Important. Two axes: show the trick itself

The old picture showed two honest panels, so the learner was told about the mistake and saw only the remedy. With the component as it is, the trick can be seen: overtime and faults on tight scales have nearly the same line, and the same faults from zero are flat. Laying the first two over each other is one step in the mind. Three panels may stand in lesson text (chart rule 18). “Lines that move together are read as cause and effect” is now marked as practice.

- **Chart** `perf.dashboards.mislead.measures`, replace the whole entry:

```js
'perf.dashboards.mislead.measures': {
  kind: "chart",
  type: "line",
  title: { en: "The scale makes the line steep", nl: "De schaal maakt de lijn steil" },
  x: {
    labels: [
      { en: "jan", nl: "jan" },
      { en: "feb", nl: "feb" },
      { en: "mar", nl: "mrt" },
      { en: "apr", nl: "apr" },
      { en: "may", nl: "mei" },
      { en: "jun", nl: "jun" }
    ]
  },
  panels: [
    {
      title: { en: "Overtime hours, scale 100 to 200", nl: "Overuren, schaal 100 tot 200" },
      axis: {
        min: 100,
        max: 200,
        step: 50
      },
      series: [
        {
          look: "solid",
          label: { en: "overtime", nl: "overuren" },
          values: [120, 130, 145, 150, 170, 180]
        }
      ]
    },
    {
      title: { en: "Faults, scale 29 to 34", nl: "Storingen, schaal 29 tot 34" },
      axis: {
        min: 29,
        max: 34,
        step: 1
      },
      series: [
        {
          look: "outline",
          label: { en: "faults", nl: "storingen" },
          values: [30, 31, 31, 32, 33, 33]
        }
      ]
    },
    {
      title: { en: "Faults, now scale 0 to 40", nl: "Storingen, nu schaal 0 tot 40" },
      axis: {
        min: 0,
        max: 40,
        step: 10
      },
      series: [
        {
          look: "outline",
          label: { en: "faults", nl: "storingen" },
          values: [30, 31, 31, 32, 33, 33]
        }
      ]
    }
  ]
},
```

- **nl**
  - Old:  Zet de uren van 120 tot 180 links en de storingen van 30 tot 33 rechts, en beide lijnen gaan van onder naar boven.
  - New:  Hieronder zie je hoe dat werkt.
- **nl**
  - Old: Hieronder de eerlijke vorm: overuren en storingen elk in een eigen paneel, vanaf nul. De overuren stijgen van 120 naar 180, de helft erbij. De storingen gaan van 30 naar 33, een tiende erbij.
  - New: Boven staan de overuren, op een schaal van 100 tot 200. In het midden de storingen, op een schaal van 29 tot 34. De lijnen lijken op elkaar. Leg ze in gedachten over elkaar, met een as links en een as rechts: ze lopen samen op.\n\nOnder staan dezelfde storingen vanaf nul. Nu is de lijn bijna vlak: van 30 naar 33, een tiende erbij. De overuren gingen van 120 naar 180, de helft erbij. Geef dus elk cijfer een eigen paneel, vanaf nul.
- **nl**
  - Old: Lijnen die samen lijken te lopen, lezen mensen snel als oorzaak en gevolg. Daar zegt de tekening niets over.
  - New: In de praktijk lezen mensen lijnen die samen oplopen al snel als oorzaak en gevolg. Daar zegt de tekening niets over.
- **nl**
  - Old: In twee panelen ziet de lezer hoeveel elk cijfer echt veranderde.
  - New: De storingen zijn twee keer dezelfde getallen. Alleen de schaal maakt de lijn steil of vlak.
- **nl**
  - Old: Twee panelen onder elkaar: overuren per maand die duidelijk stijgen en storingen per maand die bijna gelijk blijven.
  - New: Drie lijngrafieken: overuren en storingen stijgen op een krappe schaal bijna gelijk; dezelfde storingen vanaf nul zijn bijna vlak.
- **en**
  - Old:  Put hours from 120 to 180 on the left and faults from 30 to 33 on the right, and both lines run from bottom to top.
  - New:  Below you see how that works.
- **en**
  - Old: Below is the honest form: overtime and faults, each in its own panel, from zero. Overtime rises from 120 to 180, half as much again. Faults go from 30 to 33, a tenth more.
  - New: At the top is overtime, on a scale from 100 to 200. In the middle are the faults, on a scale from 29 to 34. The lines look alike. Imagine them on top of each other, with an axis on each side: they climb together.\n\nAt the bottom are the same faults from zero. Now the line is almost flat: from 30 to 33, a tenth more. Overtime went from 120 to 180, half as much again. So give each number its own panel, from zero.
- **en**
  - Old: People quickly read lines that seem to move together as cause and effect. The drawing says nothing about that.
  - New: In practice people quickly read lines that climb together as cause and effect. The drawing says nothing about that.
- **en**
  - Old: In two panels the reader sees how much each number really changed.
  - New: The faults are the same figures twice. Only the scale makes the line steep or flat.
- **en**
  - Old: Two panels under each other: overtime per month rising clearly and faults per month staying nearly the same.
  - New: Three line charts: overtime and faults climb almost alike on a tight scale; the same faults from zero are almost flat.

### M2. Important. Yang et al.: an explanation did help a little; and a line exaggerates too

I read the article. An explanation beforehand made the effect smaller but did not remove it. A note under a chart was not tested, so the lesson may not suggest that. Correll, Bertini and Franconeri (2020, read) found the same exaggeration for lines as for bars, also when the drawing marked the cut. The module’s rule (a line may start higher if you say so) stays, but it is craft, and the lesson that explains why a warning is not enough must not present it as safe.

- **nl**
  - Old: Een zinnetje “let op, de as begint niet bij nul” helpt weinig bij staven. In vijf proeven van Yang en anderen (2021) zagen mensen afgekapte staven als een groter verschil, ook nadat ze uitleg over dat effect hadden gekregen.\n\nDaarom verander je bij staven de grafiek zelf. Bij een lijn mag de as hoger beginnen, als dat erbij staat.
  - New: Een zinnetje “let op, de as begint niet bij nul” is bij staven te weinig. In vijf proeven van Yang en anderen (2021) zagen mensen afgekapte staven als een groter verschil. Uitleg vooraf maakte dat effect kleiner, maar het verdween niet.\n\nDaarom verander je bij staven de grafiek zelf. Bij een lijn is de afspraak losser: die mag hoger beginnen, als je het erbij zegt. Maar ook daar oogt het verschil groter, bleek uit proeven van Correll en anderen (2020). Noem dus altijd de getallen.
- **en**
  - Old: A line saying “note, the axis does not start at zero” helps little with bars. In five experiments by Yang and others (2021), people saw cut-off bars as a bigger difference, even after the effect had been explained to them.\n\nSo with bars you change the chart itself. With a line the axis may start higher, as long as it says so.
  - New: A note saying “the axis does not start at zero” is not enough with bars. In five experiments by Yang and others (2021), people saw cut-off bars as a bigger difference. An explanation beforehand made that effect smaller, but it did not go away.\n\nSo with bars you change the chart itself. For a line the custom is looser: it may start higher, as long as you say so. But there too the difference looks bigger, as experiments by Correll and others (2020) showed. So always give the numbers.

### M3. Important. “Start at zero” once more: `r0`, `r3` and the situation

Over the two lessons the same answer came back eight times. `r0` was the pre-question of `clean` with other numbers, `r3` had the card’s conclusion as its key, and the situation was the same mistake again. Now `r0` answers what clients say (“the numbers are there, aren’t they?”), `r3` tests what an explanation does, and the situation is about two axes, which had one question. In `clean` the pre-question, `r2` and `c1` keep the axis; here only the match pair and the example still do. The maker keeps his message and tells it himself, and your project lead is named before anything goes to senior management.

- **nl**, replace `recall` 0 (r0):

```js
{
  q: "Op een sheet staan staven van 48 en 52, met de getallen erbij. De as begint bij 45. De maker zegt: “Iedereen kan de getallen toch lezen?” Wat zeg je?",
  options: [
    "“De getallen kloppen, maar de tweede staaf is ruim twee keer zo lang.”",
    "“Dan is het goed, want met de getallen erbij vergist niemand zich.”",
    "“Haal de getallen dan weg, want ze leiden af van de staven zelf.”",
    "“Dan is er niets mis, want het verschil is ook echt vier punten.”"
  ],
  answer: "“De getallen kloppen, maar de tweede staaf is ruim twee keer zo lang.”",
  why: "Vanaf 45 is de ene staaf 3 lang en de andere 7. De lezer ziet eerst de lengte. Juiste getallen erbij maken het beeld niet eerlijk."
},
```

- **en**, replace `recall` 0 (r0):

```js
{
  q: "A slide has bars of 48 and 52, with the numbers beside them. The axis starts at 45. The maker says: “Everyone can read the numbers, right?” What do you say?",
  options: [
    "“The numbers are right, but the second bar is over twice as long.”",
    "“Then it is fine, because with the numbers nobody gets it wrong.”",
    "“Then take the numbers off, they distract from the bars.”",
    "“Then nothing is wrong, as the gap really is four points.”"
  ],
  answer: "“The numbers are right, but the second bar is over twice as long.”",
  why: "From 45 one bar is 3 long and the other 7. The reader sees the length first. Correct numbers beside it do not make the picture honest."
},
```

- **nl**, replace `recall` 3 (r3):

```js
{
  q: "Een collega laat zijn staven met een as vanaf 60 staan. Voor het overleg legt hij uit wat zo’n as met het beeld doet. Is dat genoeg?",
  options: [
    "Ja, want na de uitleg schat iedereen het verschil goed in",
    "Ja, zolang hij het ook nog onder de grafiek zet",
    "Nee, het verschil lijkt dan nog steeds te groot",
    "Nee, door de uitleg lijkt het verschil juist groter"
  ],
  answer: "Nee, het verschil lijkt dan nog steeds te groot",
  why: "Uitleg maakte het effect in proeven kleiner, maar het bleef bestaan. Wat de lezer ziet, verander je met een andere tekening."
},
```

- **en**, replace `recall` 3 (r3):

```js
{
  q: "A colleague leaves his bars on an axis from 60. Before the meeting he explains what such an axis does to the picture. Is that enough?",
  options: [
    "Yes, after the explanation everyone judges the gap correctly",
    "Yes, as long as he also puts it below the chart",
    "No, the difference will still look too big",
    "No, the explanation makes the gap look even bigger"
  ],
  answer: "No, the difference will still look too big",
  why: "In experiments an explanation made the effect smaller, but it did not go away. What the reader sees, you change with another drawing."
},
```

- **nl**, replace the whole `situation`:

```js
{
  scene: "Verzonnen situatie. Een teamleider onderhoud heeft voor de directie een grafiek met twee assen gemaakt: overuren van 200 naar 260 per maand, storingen van 50 naar 52. De lijnen vallen bijna samen. “Zie je wel,” zegt hij, “overwerk geeft storingen.” Je projectleider vraagt jou het eerst met hem te bespreken.",
  ask: "Wat zeg je?",
  model: "Dat het overwerk oploopt, is belangrijk: 60 uur per maand erbij. De storingen gingen van 50 naar 52. Dat ze samen lijken te lopen, komt door de twee schalen. Wat wil je dat de directie besluit? Ik kan ze met dezelfde cijfers in twee panelen zetten, vanaf nul. Dan leggen we die naast jouw versie.",
  rubric: [
    "Erkent wat er klopt: het overwerk loopt op",
    "Legt uit dat de twee schalen de lijnen samen laten lopen",
    "Vraagt wat hij wil bereiken en biedt een betere versie aan"
  ],
  pushback: {
    lines: [
      "Maar zo zie je het verband niet meer.",
      "De directie wil één grafiek, geen twee."
    ],
    model: "Het verband kan er zijn, alleen toont deze tekening het niet. We kunnen nagaan of er in drukke weken echt meer storingen waren. Twee panelen passen op één dia. Laat hem vóór de vergadering ook aan mijn projectleider zien; daarna vertel jij je verhaal over het overwerk zelf aan de directie.",
    rubric: [
      "Sluit het verband niet uit, maar noemt het niet bewezen",
      "Betrekt de projectleider vóór de directie",
      "Laat het verhaal bij de maker"
    ]
  }
},
```

- **en**, replace the whole `situation`:

```js
{
  scene: "Made-up situation. A maintenance team leader has made a chart with two axes for senior management: overtime from 200 to 260 hours a month, faults from 50 to 52. The lines almost coincide. “There you go,” he says, “overtime causes faults.” Your project lead asks you to talk it over with him first.",
  ask: "What do you say?",
  model: "It matters that overtime is climbing: 60 hours a month more. Faults went from 50 to 52. They seem to move together because of the two scales. What do you want senior management to decide? I can put the same figures in two panels, from zero. Then we lay those next to your version.",
  rubric: [
    "Acknowledges what is right: overtime is climbing",
    "Explains that the two scales make the lines move together",
    "Asks what he wants to achieve and offers a better version"
  ],
  pushback: {
    lines: [
      "But then you no longer see the link.",
      "Senior management wants one chart, not two."
    ],
    model: "There may be a link, but this drawing does not show it. We can check whether busy weeks really had more faults. Two panels fit on one slide. Show it to my project lead as well before the meeting; after that you tell senior management your story about the overtime yourself.",
    rubric: [
      "Does not rule out the link, but does not call it proven",
      "Involves the project lead before senior management",
      "Leaves the story with the maker"
    ]
  }
},
```

### M4. Important. Part `period` also covers left-out groups: give it a title that says so

Keep it one part: period and groups are one idea, what you do not see. Only the title promised half of it.

- **nl**
  - Old: De gekozen periode
  - New: Wat er buiten beeld blijft
- **en**
  - Old: The chosen period
  - New: What the chart leaves out

### M5. Important. `c0` and `r2`: options nobody would choose

In `c0` “zet de maanden tot en met mei erbij” is nonsense, because March to June already holds May, and “dan kan niemand er iets van zeggen” is a joke. In `r2` the program and the decimals are obviously irrelevant. The new options take the fall for real, or trust a note.

- **nl**
  - Old: “Zet de maanden tot en met mei erbij, dan is het genoeg.”
  - New: “Begin in januari, dan kan de titel gewoon blijven staan.”
- **nl**
  - Old: “Laat de titel weg, dan kan niemand er iets van zeggen.”
  - New: “Zet eronder dat je in maart begint, dan klopt het wel.”
- **nl**
  - Old: Een collega toont een grafiek die pas in maart begint en daalt. Welke vragen stel je?
  - New: Een collega toont een grafiek die pas in maart begint en daalt. Met welke vragen ga je na of het beeld eerlijk is?
- **nl**
  - Old: Met welk programma is de grafiek getekend?
  - New: Hoe houden we deze daling de rest van het jaar vast?
- **nl**
  - Old: Hoeveel decimalen staan er bij de waarden?
  - New: Welk team heeft deze daling voor elkaar gekregen?
- **nl**
  - Old: Startmaand, voorgeschiedenis en wie ontbreekt bepalen wat de lezer ziet. Het programma en de decimalen niet.
  - New: Startmaand, voorgeschiedenis en wie ontbreekt bepalen wat de lezer ziet. De andere twee vragen nemen al aan dat de daling echt is.
- **nl**
  - Old: Buiten maart en april liggen de maanden rond de 21. De daling vanaf maart komt door de gekozen start.
  - New: Buiten maart en april liggen de maanden rond de 21. De daling komt door de gekozen start. Van januari tot en met juni zie je ook geen daling: 18 en 19. Een regel eronder maakt de titel niet waar.
- **en**
  - Old: “Show the months up to May too, then the chart is complete.”
  - New: “Start in January, then the title can stay as it is.”
- **en**
  - Old: “Leave out the title, then nobody can say anything about it.”
  - New: “Say below it that you start in March, then it is fine.”
- **en**
  - Old: A colleague shows a chart that only starts in March and goes down. Which questions do you ask?
  - New: A colleague shows a chart that only starts in March and goes down. Which questions check whether the picture is fair?
- **en**
  - Old: Which program was used to draw the chart?
  - New: How do we hold on to this fall for the rest of the year?
- **en**
  - Old: How many decimals does the chart show?
  - New: Which team managed to bring about this fall?
- **en**
  - Old: The start month, what came before and who is missing decide what the reader sees. The program and the decimals do not.
  - New: The start month, what came before and who is missing decide what the reader sees. The other two questions already assume that the fall is real.
- **en**
  - Old: The fall from March comes from the chosen start.
  - New: The fall comes from the chosen start. From January to June there is no fall either: 18 and 19. A note below it does not make the title true.

### M6. Important. The first panel does not say that it is the wrong one

“Voor: as vanaf 70” has the same reading problem as in `clean`, and here the learner must see at once which drawing is the mistake.

- **Chart** `perf.dashboards.mislead.axis`, title of panel 1: `{ en: 'Wrong: axis from 70', nl: 'Fout: as vanaf 70' }`
- **Chart** `perf.dashboards.mislead.axis`, title of panel 2: `{ en: 'Right: axis from zero', nl: 'Goed: as vanaf nul' }`
- **nl**
  - Old: Voor, de fout: de as begint bij 70. Beter: vanaf nul.\n\nIn de voor-grafiek is
  - New: Fout: de as begint bij 70. Goed: vanaf nul.\n\nIn de foute grafiek is
- **en**
  - Old: Before, the mistake: the axis starts at 70. Better: from zero.\n\nIn the before chart the bar
  - New: Wrong: the axis starts at 70. Right: from zero.\n\nIn the wrong chart the bar

### M7. Minor. `r4`: the second-best answer is a school lesson

“En hoe die fout heet” makes it easy to reject.

- **nl** (twice)
  - Old: Hem uitleggen welke fout in de grafiek zit en hoe die fout heet
  - New: Hem onder vier ogen uitleggen waarom het beeld niet klopt
- **en** (twice)
  - Old: Explain to him which mistake is in the chart and what it is called
  - New: Explain to him in private why the picture is not right

### M8. Minor. `r5` can be matched on the same word

“Een vestiging die ontbreekt” goes with “Alle vestigingen, of zeggen wie ontbreekt”.

- **nl**
  - Old: Alle vestigingen, of zeggen wie ontbreekt
  - New: Het hele bedrijf, of een regel over wie je weglaat
- **en**
  - Old: All branches, or say who is missing
  - New: The whole company, or a line on who you left out

### M9. Minor. “Drie lijnen” in a lesson about line charts

Production lines and drawn lines get mixed up in the example.

- **nl**
  - Old: staven zien van de afkeur op drie lijnen: 4, 5 en 4 procent
  - New: staven zien van de afkeur op drie productielijnen: 4, 5 en 4 procent
- **en**
  - Old: bars of the scrap on three lines: 4, 5 and 4 percent
  - New: bars of the scrap on three production lines: 4, 5 and 4 percent

### M10. Minor. English: “cut” for the selection, next to “cut-off axis”

Two terms that differ by one word and mean something else. “Selection” is clear.

- **en**
  - Old: a chosen cut is quickly made
  - New: a chosen selection is quickly made
- **en**
  - Old: The cut decides what the reader sees
  - New: The selection decides what the reader sees
- **en** (the `term`)
  - Old: Cut
  - New: Selection

## Elsewhere, for the integrator

- **README of the draft:** the two rows on the bullet graph and the second axis, the new order of `question.pick`, the new scales of `mislead.measures` (100 to 200, 29 to 34, 0 to 40), the new numbers (71 against 80 with bands from 60 and 75; 200 to 260 is 30 percent and 50 to 52 is 4 percent), and the sources table above. The sentence “we found no experiment” goes.
- **Proposal, B2:** part 3 of `mislead` is now “Wat er buiten beeld blijft”. In section 5 the row on sparklines (“no test of the benefit found”) is out of date, and Correll et al. (2020) belongs next to Yang et al.
- **Component:** `badAxis` as described above, as its own small task with tests and an opus review. It does not hold up these lessons.
- **`perf.variation`:** nothing to change. Its line charts from 70 say so and give the numbers, which is what M2 asks.
- **Bank for B2:** the made-up *repair* example in the proposal (91 and 94 from 90) has the options that C4 replaces. Do not use it as it stands.

## Re-review 1

23 Dec 2026. Fix commit 9f59395e (worktree `charts`). Scope: the fixes. Charts rendered again at 320 px, nl and en, light and dark: nothing overlaps or falls outside. The author's checks give zero findings; key positions 6, 6, 6 and 4.

### Verdicts

| Lesson | Verdict |
|---|---|
| `question` | **Approved** (one Minor, older than the fix) |
| `clean` | **Approved**, two Minor |
| `dense` | **One Important** to change, two Minor |
| `mislead` | **Approved**, four Minor |
| proposal | one Minor |

All 28 findings are solved in both languages. The deviations are right:
- **`dense` r2 explanation:** each clause now answers one of the three wrong options, and the Dutch is better than what I proposed.
- **Sparkline card:** “met sparklines” is clearer than “er”; the meaning is unchanged.
- **“A selection” in `mislead`:** “a chosen selection” said the same thing twice. “Selection” is used the same way in the pre-question, the why and the term.

**Charts at 320 px.** The three panels make their point without the text: the same faults are steep, then almost flat. Laying the first two over each other needs the card, which asks for it. The bullet graph shows 82 between the two dotted lines and short of the target. The new order in `question.pick` gives a filled bar as the sample, and only B shows districts. The pie situation has no drawing and needs none; scene, model answer, rubric and pushback fit each other.

**“Voor en na” with “Eerst” and “Daarna”:** fine. “Voor en na” is the ordinary expression and cannot be misread; the fault was “Voor:” as a panel label. No change.

**Cleveland and McGill.** The 1986 article (*Int. J. of Man-Machine Studies* 25, 491–500, opened again: its abstract ranks position, then length, then angle and slope, then area) supports the claim in the lesson, which includes area. The 1984 article compared position with length and with angle and did not test area. Lesson and README are right; the proposal row is wrong (P1).

### Remaining findings

#### R1. Important. `dense`, bullet card: “Daaronder is het slecht” reads as below 85

The sentence follows “begin goed op 85”. A learner then reads 82 as poor, against “Dus: matig” right after it.

- **nl**
  - Old: Daaronder is het slecht.
  - New: Onder de 75 is het slecht.
- **en**
  - Old: Below that it is poor.
  - New: Below 75 it is poor.

#### R2. Minor. `dense`, bullet card and alt text: “dichte streep” and “staaf”

A line that is not dotted is “doorgetrokken”. The lesson calls the bullet graph a “balk” (card 1, term, gauge part), then “staaf”.

- **nl**
  - Old: De staaf is werkelijk, 82 procent. De dichte streep is doel, 90.
  - New: De balk is werkelijk, 82 procent. De doorgetrokken streep is doel, 90.
- **nl**
  - Old: Eén liggende staaf op 82 procent
  - New: Eén liggende balk op 82 procent

#### R3. Minor. `mislead`, first card of `twoaxes`: “Hieronder” points at nothing on that screen

The drawing stands under the second card.

- **nl**
  - Old:  Hieronder zie je hoe dat werkt.
  - New:  Op de volgende kaart zie je hoe dat werkt.
- **en**
  - Old:  Below you see how that works.
  - New:  The next card shows how that works.

#### R4. Minor. `mislead` r3: “Voor” where “vóór” is meant

- **nl**
  - Old: Voor het overleg legt hij uit
  - New: Vóór het overleg legt hij uit

#### R5. Minor. `mislead` r0: “sheet” here, “dia” in the situation

- **nl**
  - Old: Op een sheet staan staven
  - New: Op een dia staan staven

#### R6. Minor. `mislead`, warning card: unnatural “staven als een groter verschil”

- **nl**
  - Old: zagen mensen afgekapte staven als een groter verschil
  - New: zagen mensen bij afgekapte staven een groter verschil
- **en**
  - Old: people saw cut-off bars as a bigger difference
  - New: people saw a bigger difference in cut-off bars

#### R7. Minor. `clean`, pie card: “punten” means dots two cards earlier

The first part speaks of “staven of punten op een gedeelde as”.

- **nl**
  - Old: Een taart met een paar punten is dus
  - New: Een taart met een paar delen is dus
- **nl**
  - Old: Kleine verschillen tussen punten zijn slecht te zien.
  - New: Kleine verschillen tussen taartpunten zijn slecht te zien.

#### R8. Minor. `clean`, example: “het lijstje” for the legend

- **nl**
  - Old: Het lijstje onder de tekening is dan niet nodig.
  - New: Een legenda eronder is dan niet nodig.
- **en**
  - Old: The list below the drawing is then not needed.
  - New: A legend below it is then not needed.

#### R9. Minor. `question`, simpler of `line`: “horen aan elkaar”

- **nl**
  - Old: de stippen horen aan elkaar
  - New: de stippen horen bij elkaar

#### P1. Minor. Proposal, section 5: the wrong Cleveland and McGill

- **proposal**
  - Old: | The eye compares positions on a common scale most accurately, better than lengths, and angles and areas less well | Cleveland and McGill (1984), *JASA* 79, 531–554; repeated by Heer and Bostock (2010), CHI | A | results section of the 2010 paper; it keeps the ranking |
  - New: | The eye judges position on a common scale and length more accurately than angle and area | Cleveland and McGill (1986), *Int. J. of Man-Machine Studies* 25, 491–500; Heer and Bostock (2010), CHI. The 1984 article (*JASA* 79, 531–554) did not test area | A | 1986: abstract. Heer and Bostock: angle was not worse than length |
