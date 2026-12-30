# Review: perf.variation V1 `signal` (normal, readchart, signals, culture)

22 Dec 2026. Drafts as merged on `claude/improvisation-practice-game-voon91`, nl and en. Pictures looked at first, then the text as a junior consultant, then the proposal, the checklist and the neighbour lessons.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `normal` | **Changes needed** | Clear and calm in one reading. The help for the chart is on another card than the chart. |
| `readchart` | **Changes needed** | Can be followed without statistics. One question teaches a wrong meaning of the ring, one has two right orders, and the chart he must ask for has no name. |
| `signals` | **Changes needed** | The right lesson, and the rule for red is nearly complete. Two gaps in the rule itself, one wrong outcome in the grid, a danger sentence, and the sum. |
| `culture` | **Changes needed** | Kind and realistic. The project lead is missing, two conclusions are too firm, and one source is claimed beyond what can be read. |

24 findings, 17 Important. No lesson, part, id or number of slots changes. One slot changes kind (`signals` r0).

**How to read the edits.** Old and New are the text as it stands in the file, so `\n` is a line break inside the text. "Twice" means option and answer. Apply from top to bottom.

**Checked by script on a copy with all edits applied:** every old text was found the expected number of times. `checkLesson`, `checkParts`, the picture, label, select-all and parity checks and `lintQuestion` give zero findings, as they do for the draft. Not run: the full `validate.js` (it does not read drafts), and no browser suite.

## The nine points

1. **Statistics: right.** Recalculated from the picture file:

| Series | Average | Mean moving range | Limits | Longest run | Outside |
|---|---|---|---|---|---|
| first 12 weeks | 84.83 | 2.91 | 77.10 to 92.57 | 2 | none |
| `normal.row`, `readchart.noise` | as above | | | 4 (2 on the drawn 85) | none |
| `signals` top | as above | | | 2 | week 17 (74) |
| `signals` bottom | as above | | | 8, weeks 13 to 20 | none |
| `signals.ten` | 85.00 | 4.11 | 74.06 to 95.94 | 2 | none |
| `culture.red` | 83.00 | 2.73 | 75.75 to 90.25 | 2 | none; 9 of 12 below 85 |

   - **Rounded lines change nothing that counts.** Points of 85 fall on the drawn line and shorten the longest run in the noise series, but the run of eight is 86 to 89 throughout, so it is eight on either line. No other series comes near eight.
   - The jump to 74 and back (12 and 11 points) is also above the range limit of 9.5. That is the same event, and `readchart` rightly does not mention it.
   - The two rules are stated correctly. The run chart needs a clearer sentence (R2).
2. **The rule for red.** See below: S1 to S5.
3. **Engineering lessons.** No contradiction left after R2. `eng.quality.spc` counts seven (eight or nine in some plants), `eng.spc.limits` seven, eight or nine by rule set, `eng.improve` about eight on a run chart (books say 6 to 9), `eng.quality.datatools` six. "Volg de regel van de fabriek" covers this. Words: "loos alarm", not "vals alarm" (C4); XmR and I-MR are the same chart (R3). No double teaching: `limits` is a short recap with a link.
4. **The learner.** `normal` and `readchart`: yes, in one reading. Asking for the chart: yes, after R3. The sum: see the ruling.
5. **`culture`.** Realistic: one number, the group report stays, nobody loses face. Safe only after C1 and C2. Honest after C3 to C5.
6. **Sources.** See below.
7. **Pictures.** All six rendered at 320 and 390 px, light and dark, nl and en: sharp, no overlap, no sideways scroll. At first sight: `signals` (two signals) is excellent; the grid and `ten` are clear; `normal`, `noise` and `culture` have a neutral title that leaves the point out (N2, R5, C6). `ten` keeps its neutral title, because the learner must judge it himself. The changed pictures were rendered again and are fine.
8. **Questions.** Wrong or doubtful: R1, R4, S7, N3. Keys stand at positions 1 to 4 as 6, 5, 7, 5, and after r0 as 6, 6, 7, 5: no pattern. A key is clearly the shortest only in `signals` r2 and r3 (nl), both live texts; leave them.
9. **Levels.** Each adds something: words, reading, deciding, bringing it into an organisation. `signals` is full: `redweek` has about 130 words and three questions after the edits. That is the limit, but it is the rule itself, so leave it whole.

## Ruling: the sum in `signals` r0 goes

**Replace it (S6).** It takes two steps and a constant from memory, the hint does not name the constant, and the module says everywhere else that limits are read, not computed. A consultant will never do this sum: `readchart` even teaches him to say "zelf rekenen doe ik niet". The proposal marks its choice as "assumption, not asked", so no decision of Merijn stands in the way; he decided on four items in `perf.goals`, not on this one. The new question asks what the sum was meant to teach: small jumps give narrow limits. Keep the factor 2.66 in the text, because it is how he recognises what the analyst did. Also change section 3 and section 8 of the proposal, and the r0 line in `signal.README.md`. For the bank: b38 to b40 already get printed limits, and that remains needed.

## The rule for red in the other modules

| Element | `signals` | `red` | `daystart` | `cadence` | `feedback` | `talk` |
|---|---|---|---|---|---|---|
| serious case | yes | yes | safety report never left | reported the same day | yes | yes |
| hour or day: reason, no search, repeat is an action | yes | yes | yes, same words | same idea (three times, then the week) | not its case | not its case |
| action line | yes | yes | not its case | not its case | yes | yes |
| no signal: the note | "normale spreiding" | "normale schommeling" | | | "gewone schommeling" | "gewone schommeling" |
| too early to tell | yes | yes | | | yes, with name and moment | yes, with name and moment |
| level goes to a project | yes | yes | | yes (four months) | yes, if daily work cannot fix it | yes |

Nothing contradicts the rule. Two things to repair everywhere: the note (S2) and "ten weeks" (S1; "tien weken" may stay where a lesson is only about weekly figures, as in `talk`, `feedback` and `red`). `cadence` and `daystart` need no change. For a monthly figure the note says "deze maand geen actie" / "no action this month".

**The short version to quote** (88 and 89 words, so it fits one block):

- **nl:** Iets ernstigs, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet. Gemist uur of gemiste dag: schrijf de reden erbij; komt die steeds terug, dan wordt het een actie met een eigenaar. Week- of maandcijfer: is de actiegrens overschreden, doe dan wat is afgesproken. Anders: is er een signaal? Ja: controleer de telling, zoek dan de oorzaak. Nee: noteer “binnen de gewone schommeling”. Nog geen grafiek met grenzen of minder dan ongeveer tien punten: “nog te vroeg om te zeggen”. Niveau niet goed genoeg, signaal of niet: verbeterproject.
- **en:** Anything serious, such as a safety incident, is always looked into, red or not. Missed hour or day: write the reason next to it; if it keeps coming back, it becomes an action with an owner. Weekly or monthly KPI: action line crossed, do what was agreed. Otherwise: is there a signal? Yes: check the count, then find the cause. No: note “within normal variation”. No chart with limits yet, or fewer than about ten points: “too early to tell”. Level not good enough, signal or not: improvement project.

With "nog te vroeg om te zeggen" always goes: who arranges the chart, and when you look again. The full text is in `signals`, parts `redday` and `redweek`, after the edits.

## Sources

I had no access to the full text of the 2017 and 2021 papers (publisher refuses automated access). Pages were read through a page reader, not line by line.

| Source | What I could open | Result |
|---|---|---|
| Schmidtke et al. (2017), BMJ Quality & Safety 26:61 to 69 | the abstract in the [Warwick repository](https://wrap.warwick.ac.uk/id/eprint/76879) | **Confirmed:** 30 randomly chosen trusts, 1,488 charts, 88 (6%) show chance; 72 with control lines and 16 with error bars. |
| The "72 of 589" | the [one-page summary](https://warwick.ac.uk/fac/med/about/centres/clahrc/impact/bites/clahrc_wm_bite_21_control_charts.pdf) of Aug 2016 | It really says 72 of 589. The 72 equals the charts with control lines in the abstract; why it has 589 as the total is **not explained**. The abstract of the paper goes first: 6 percent stays. |
| Schmidtke et al. (2024), BMJ Quality & Safety | the [full article](https://pmc.ncbi.nlm.nih.gov/articles/PMC12418577) | **Confirmed:** 16 hospitals; up 29 points without and 30 with training; adjusted difference 9 (95% CI -34 to 52). No patient outcomes, and little on how the charts are used. |
| Khakifirooz, Tercero-Gómez and Woodall (2021), Quality Engineering | [an extract of the abstract](https://research.tec.mx/vivo-tec/display/AcademicArticleSCO_85107903633) and search summaries | **Partly:** it advises a fitted distribution or a nonparametric chart for clearly non-normal processes. "The degree of skew matters for false alarms" is **not confirmed**: replaced (C4). |
| Wheeler: works without bell-shaped data | the open part of his [2026 column](https://www.qualitydigest.com/inside/statistics-article/hazardous-ideas-about-charts-individual-values-072726.html) | **Confirmed:** he calls the need for normal data an error. |
| Wheeler: five or six values | quoted from Understanding Variation, p. 60, in the [NHS-R documentation](https://cloud.r-project.org/web/packages/NHSRplotthedots/vignettes/number-of-points-required.html), which also cites 20 to 30 from another guide | **Second-hand.** The lesson does not name him for it, so the sentence can stay. |
| Eight in a row | search summaries only | Seven, eight and nine all have supporters; consistent with the lesson. |

## `normal`: Elk cijfer beweegt

### N1. Important. The reading help stands on another card than the chart

The chart is in part `row`; “Lees de grafiek zo” and the example that uses it are in part `example`. On the phone the learner sees a chart without help, and then help without a chart. Move the picture to `example`. The text of `row` works without it.

**nl**, old:

```
          pictures: [
            {
              id: 'perf.variation.normal.row',
              alt: 'Boven staat alleen week 20 met 83 procent; onder staat dezelfde week als laatste van twintig weken die tussen 82 en 88 liggen.',
            },
          ],
          ask: ['r2', 'r3'],
```

new:

```
          ask: ['r2', 'r3'],
```

**nl**, old:

```
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Drie procent
```

new:

```
          pictures: [
            {
              id: 'perf.variation.normal.row',
              alt: 'Boven staat alleen week 20 met 83 procent; onder staat dezelfde week als laatste van twintig weken die tussen 82 en 88 liggen.',
            },
          ],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Drie procent
```

**en**, old:

```
          pictures: [
            {
              id: 'perf.variation.normal.row',
              alt: 'Above, week 20 alone at 83 percent; below, the same week as the last of twenty weeks that lie between 82 and 88.',
            },
          ],
          ask: ['r2', 'r3'],
```

new:

```
          ask: ['r2', 'r3'],
```

**en**, old:

```
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What you hear at a client: “Down
```

new:

```
          pictures: [
            {
              id: 'perf.variation.normal.row',
              alt: 'Above, week 20 alone at 83 percent; below, the same week as the last of twenty weeks that lie between 82 and 88.',
            },
          ],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What you hear at a client: “Down
```

### N2. Minor. The title may state the point

Seen without the text, the picture shows one ring and one wavy line, but not what to conclude.

**signal.pictures.js**, old:

```
'83 percent, alone and in the line', '83 procent, alleen en in de rij'
```

new:

```
'83 is nothing new in this line', '83 is niet nieuw in deze rij'
```

### N3. Minor. `c1`: the runner-up is not the closest answer

“Ja, drie punten lager is te veel” is the plain mistake. “Nee, gewoon toeval” is nearly right (it may well be noise) and only skips the check. That is the `close`.

**nl**, old:

```
close: '“Ja, drie punten lager is te veel om te laten liggen.”'
```

new:

```
close: '“Nee, een paar procent verschil is gewoon toeval.”'
```

**en**, old:

```
close: '“Yes, three points down is too much to leave.”'
```

new:

```
close: '“No, a few percent is just chance.”'
```

### N4. Minor. English: “row”, “line” and “side by side” for one thing

The term is “the line”. “Side by side” is what the lesson warns about.

**en**, old:

```
title: 'The row first, then this week'
```

new:

```
title: 'The line first, then this week'
```

**en, twice**, old:

```
“Let me first put a few months side by side.”
```

new:

```
“Let me first put a few months in a line.”
```

## `readchart`: Een grafiek met grenzen lezen

### R1. Important. `c0` teaches that a ring means “outside the limits”

In `normal` the ring is “this week”, in `culture` it is “below the target”. A learner who remembers this pair reads nine signals in the `culture` chart, the opposite of its point. The legend gives the meaning of a ring. Ask for the reading instead.

**nl**, old:

```
q: 'Koppel elke lijn of markering aan de juiste betekenis.'
```

new:

```
q: 'Koppel wat je in de grafiek ziet aan wat het betekent.'
```

**nl**, old:

```
['Ring om een punt', 'Een punt buiten de grenzen'],
```

new:

```
['Eén punt onder de onderste stippellijn', 'Een signaal, ook als het bij één week blijft'],
```

**nl**, old:

```
['Haakje over weken', 'Een reeks aan één kant'],
```

new:

```
['Acht punten op rij aan één kant', 'Een signaal, ook tussen de grenzen'],
```

**nl**, old:

```
De middellijn is het gemiddelde, de stippellijnen zijn de grenzen, de ring en het haakje wijzen de twee soorten signaal aan.
```

new:

```
De middellijn is het gemiddelde en de stippellijnen zijn de grenzen. Een punt erbuiten en een reeks van acht zijn de twee signalen. Wat een ring aanwijst, staat per grafiek in de legenda.
```

**en**, old:

```
q: 'Match each line or mark on the chart with its meaning.'
```

new:

```
q: 'Match what you see in the chart with what it means.'
```

**en**, old:

```
['Ring around a point', 'A point outside the limits'],
```

new:

```
['One point below the lower dotted line', 'A signal, even if it is just one week'],
```

**en**, old:

```
['Bracket over weeks', 'A run on one side'],
```

new:

```
['Eight points in a row on one side', 'A signal, even between the limits'],
```

**en**, old:

```
The middle line is the average, the dotted lines are the limits, and the ring and bracket mark the two kinds of signal.
```

new:

```
The middle line is the average and the dotted lines are the limits. A point outside and a run of eight are the two signals. What a ring points at is in the legend of each chart.
```

### R2. Important. The run chart is not told apart clearly enough

The difference (another middle line, no limits, another count) is squeezed into half a sentence, with “mediaan” unexplained. “Telt men er zes” is also too firm: `eng.improve` says about eight for a run chart, “boeken noemen 6 tot 9”; `eng.quality.datatools` says six.

**nl**, old:

```
volg de regel van de fabriek. Op een verloopgrafiek (run chart), met de mediaan als middellijn, telt men er zes. Zie “Data
```

new:

```
volg de regel van de fabriek.\n\nEen verloopgrafiek (run chart) is een andere grafiek: zonder grenzen, en met de mediaan, de middelste waarde, als middellijn. Daar telt een reeks vaak al vanaf zes. Zie “Data
```

**en**, old:

```
follow the plant’s rule. On a run chart, with the median as its middle line, people count six. See “Seeing
```

new:

```
follow the plant’s rule.\n\nA run chart is a different chart: it has no limits, and its middle line is the median, the middle value. There a run often counts from six. See “Seeing
```

### R3. Important. The learner cannot name the chart he asks for

An analyst who hears “een grafiek met grenzen” may well draw the average plus and minus three standard deviations. The name “XmR-kaart” or “I-MR-kaart” (the word in `eng.spc`) settles it. In Dutch “liefst ongeveer twintig” and in English “at least about twenty” also differ.

**nl**, old:

```
Een kwaliteitsingenieur of data-analist kan hem maken. Vraag om de weekwaarden op volgorde, liefst ongeveer twintig als ze er zijn, grenzen uit het bewegend bereik (het verschil van week tot week, hij weet hoe dat moet), en de periode waar ze uit komen.
```

new:

```
Een kwaliteitsingenieur of data-analist kan hem maken. Vraag om een XmR-kaart, ook wel I-MR-kaart genoemd: de weekwaarden op volgorde, minstens zo’n twintig als ze er zijn, met grenzen uit het bewegend bereik (het verschil van week tot week). Vraag ook uit welke weken de grenzen komen.
```

**en**, old:

```
A quality engineer or data analyst can make it. Ask for the weekly values in order, at least about twenty if they exist, limits from the moving range (the difference from one week to the next; he knows how), and the period they come from.
```

new:

```
A quality engineer or data analyst can make it. Ask for an XmR chart, also called an I-MR chart: the weekly values in order, at least about twenty if they exist, with limits from the moving range (the difference from one week to the next). Also ask which weeks the limits come from.
```

**nl**, old:

```
“Kun je van levering op tijd de weekwaarden van de laatste twintig weken op volgorde zetten, met grenzen uit het bewegend bereik?
```

new:

```
“Kun je van levering op tijd een XmR-kaart maken: de laatste twintig weken op volgorde, met grenzen uit het bewegend bereik?
```

**en**, old:

```
“Can you put the last twenty weeks of on-time delivery in order, with limits from the moving range?
```

new:

```
“Can you make an XmR chart of on-time delivery: the last twenty weeks in order, with limits from the moving range?
```

### R4. Important. `c1`: two steps can be swapped

Checking for a point outside and checking for a run can be done in either order, so a right answer is marked wrong (checklist rule 11). “Daarna” in the item also gives its place away.

**nl**, old:

```
items: ['Vraag de analist om de weekwaarden en grenzen', 'Kijk of een punt buiten de grenzen ligt', 'Kijk daarna of er een reeks van acht is', 'Zeg wat je ziet in één zin'],
```

new:

```
items: ['Zoek uit wie de weekwaarden heeft', 'Vraag de analist om een grafiek met grenzen', 'Lees de grafiek met de twee regels', 'Zeg in één zin wat je ziet'],
```

**nl**, old:

```
Eerst moet de grafiek er zijn. Dan kijk je met de twee regels, en pas daarna zeg je iets.
```

new:

```
Zonder waarden kan de analist niets tekenen. Pas met de grafiek kun je de twee regels gebruiken, en pas daarna zeg je iets.
```

**en**, old:

```
            'Ask the analyst for the weekly values and limits',
            'Check whether a point is outside the limits',
            'Then check whether there is a run of eight',
            'Say what you see in one sentence',
```

new:

```
            'Find out who has the weekly values',
            'Ask the analyst for a chart with limits',
            'Read the chart with the two rules',
            'Say what you see in one sentence',
```

**en**, old:

```
The chart has to exist first. Then you check the two rules, and only then do you say something.
```

new:

```
Without values the analyst cannot draw anything. Only with the chart can you use the two rules, and only then do you say something.
```

### R5. Minor. Title of the first chart

“20 weken, eerste 12 voor de grenzen” describes how it was made. The text already says that. The point is: this is what only noise looks like.

**signal.pictures.js**, old:

```
'20 weeks, first 12 set the limits', '20 weken, eerste 12 voor de grenzen'
```

new:

```
'Only noise, all between the limits', 'Alleen ruis, alles tussen de grenzen'
```

### R6. Minor. `r0`: a word is missing in English

“Only” is missing, so it does not say what the Dutch says.

**en**, old:

```
Nothing, because limits can be trusted after a year of weeks
```

new:

```
Nothing, because limits need a full year before you can trust them
```

## `signals`: Signaal en ruis in het overleg

### S1. Important. The rule for red counts “ten weeks” for a monthly figure

The rule covers weekly and monthly figures, but the threshold is in weeks. Six months is 26 weeks, so by the letter `r6` (six months, “too early”) contradicts the rule. It must be points. The shared block in six proposals needs the same change (last section).

**nl**, old:

```
Nog geen grafiek met grenzen, of minder dan ongeveer tien weken: noteer
```

new:

```
Nog geen grafiek met grenzen, of minder dan ongeveer tien punten (weken, of maanden bij een maandcijfer): noteer
```

**en**, old:

```
No chart with limits yet, or fewer than about ten weeks: the note reads
```

new:

```
No chart with limits yet, or fewer than about ten points (weeks, or months for a monthly KPI): the note reads
```

**nl**, old:

```
Zonder grenzen kun je niet zeggen of het ruis is. De regel vraagt
```

new:

```
Zes maanden zijn maar zes punten, en zonder grenzen kun je niet zeggen of het ruis is. De regel vraagt
```

**en**, old:

```
Without limits you cannot say whether it is noise. The rule asks
```

new:

```
Six months is only six points, and without limits you cannot say whether it is noise. The rule asks
```

**en**, old:

```
“Within normal variation”, since six months is a row
```

new:

```
“Within normal variation”, since six months is enough
```

### S2. Important. The Dutch note has three versions in four modules

`signals`: “normale spreiding”. `talk`, `feedback` and the conversation bank: “gewone schommeling”. `red`: “normale schommeling”. A note on a board must be one fixed text. Take “binnen de gewone schommeling, deze week geen actie”: it is the most used and the plainest. English is the same everywhere. Also change `perf.behaviour/red.nl.js`, one place, a pair in a match question: “Noteren: binnen normale schommeling” becomes “Noteren: binnen de gewone schommeling”.

**nl**, old:

```
noteer “binnen de normale spreiding, deze week geen actie”
```

new:

```
noteer “binnen de gewone schommeling, deze week geen actie”
```

**nl**, old:

```
“Binnen de normale spreiding”, want zes maanden is al een rij
```

new:

```
“Binnen de gewone schommeling”, want zes maanden is genoeg
```

### S3. Important. “Houden wat goed ging” fits only half of the cases

A signal while the level is still good enough can also be a change for the worse: 97, 97, 97, then eight weeks at 93 with a target of 90. Then there is nothing to keep. Text and grid must cover both directions. The grid now also says “noteren”, as the rule does; “niets doen” contradicts “elk rood cijfer heeft een actie of een notitie”.

**nl**, old:

```
Geen signaal en goed genoeg: niets doen, binnen de normale spreiding. Geen signaal, niet goed genoeg: verbeterproject. Wel signaal, goed genoeg: oorzaak zoeken, en houden wat goed ging.
```

new:

```
Geen signaal en goed genoeg: noteren, geen actie. Geen signaal, niet goed genoeg: verbeterproject. Wel signaal, goed genoeg: oorzaak zoeken, houden of herstellen. Ging het beter, houd dan wat hielp; ging het slechter, herstel dan wat misging.
```

**en**, old:

```
No signal and good enough: do nothing, within normal variation. No signal, not good enough: improvement project. A signal, good enough: find the cause, and keep what went well.
```

new:

```
No signal and good enough: note it, no action. No signal, not good enough: improvement project. A signal, good enough: find the cause, keep or fix it. If things got better, keep what helped; if they got worse, fix what went wrong.
```

**signal.pictures.js**, old:

```
L('do nothing', 'niets doen')
```

new:

```
L('note it, no action', 'noteren, geen actie')
```

**signal.pictures.js**, old:

```
L('find the cause, and keep what went well', 'oorzaak zoeken, en houden wat goed ging')
```

new:

```
L('find the cause, keep or fix it', 'oorzaak zoeken, houden of herstellen')
```

**nl**, old:

```
'Noteren en niets doen'
```

new:

```
'Noteren, geen actie'
```

**en**, old:

```
'Note it and do nothing'
```

new:

```
'Note it, no action'
```

### S4. Important. Danger shares a sentence with a late hour, and nobody is named

“Een gewonde, of een uur dat nu nog te redden is” breaks checklist rule 17, and “bij brand bel je meteen” next to a stuck drawer does nearly the same. Rule 13 asks for the person to go to. A consultant also does not investigate an incident himself: “wordt uitgezocht”.

**nl**, old:

```
Eén ernstig geval, zoals een veiligheidsincident, zoek je altijd uit, rood of niet. Tijdens de dienst en bij het dagbord: schrijf
```

new:

```
Eén ernstig geval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet. Kan er nu iemand gewond raken, ga dan meteen naar de leidinggevende op de vloer.\n\nTijdens de dienst en bij het dagbord: schrijf
```

**en**, old:

```
is always looked into, red or not. During the shift and at the daily board: write
```

new:

```
is always looked into, red or not. If someone could get hurt now, go straight to the supervisor on the floor.\n\nDuring the shift and at the daily board: write
```

**nl**, old:

```
Eén gemiste dag is geen start van een zoektocht naar oorzaken.
```

new:

```
Eén gemiste dag start geen zoektocht naar oorzaken.
```

**nl**, old:

```
Sommige dingen kunnen niet wachten: een gewonde, of een uur dat nu nog te redden is.
```

new:

```
Vandaag weten mensen nog waarom het uur is gemist. Volgende week is het gissen.
```

**en**, old:

```
Some things cannot wait: someone hurt, or an hour that can still be saved.
```

new:

```
Today people still know why the hour was missed. Next week it is guesswork.
```

**nl**, old:

```
Bij brand bel je meteen. Een vastzittend laatje noteer je. Komt het elke dag terug, dan regelt iemand een nieuwe. Een afgesproken grens is een afspraak die je nakomt.
```

new:

```
Denk aan een laatje dat klemt. Eén keer is een briefje waard. Klemt het elke dag, dan zorgt iemand voor een nieuw laatje. Bij een gemist uur werkt het net zo.
```

**en**, old:

```
For a fire you ring straight away. A stuck drawer you note. If it happens every day, someone arranges a new one. An agreed line is a promise you keep.
```

new:

```
Think of a drawer that sticks. Once is worth a note. If it sticks every day, someone arranges a new drawer. A missed hour works the same way.
```

### S5. Important. “Niveau” is never explained

The last line of the rule depends on it. Without an explanation a learner reads “niveau niet goed genoeg” as “this week is below target”, and then every red week becomes an improvement project.

**nl**, old:

```
dan gaat het naar een verbeterproject. Zo heeft
```

new:

```
dan gaat het naar een verbeterproject. Het niveau is het gemiddelde over de weken, niet deze ene week. Zo heeft
```

**en**, old:

```
it goes to an improvement project. So every red
```

new:

```
it goes to an improvement project. The level is the average over the weeks, not this one week. So every red
```

### S6. Important. `r0` is a calculation: replace it

See the ruling below. Same concept (the limits follow from the average moving range), so the box carries: add `pm.perform.signals#r0` to `tests/fixtures/micro-retyped-slots.json` with the reason “85 + 2.66 x 4.0 sum, now: at which of two plants with the same average 78 is sooner a signal (small jumps give narrow limits)”. My check: A 85 ± 5.3 = 79.7 to 90.3, so 78 is outside; B 85 ± 16.0 = 69.0 to 101.0, so 78 is inside.

**nl**, old:

```
          q: 'Een wekelijkse KPI heeft een gemiddelde van 85 en een gemiddeld bewegend bereik van 4,0. Wat is de bovenste natuurlijke procesgrens?',
          number: 95.64,
          tolerance: 0.1,
          unit: '',
          hint: 'Vermenigvuldig het gemiddelde bewegend bereik met de vaste factor van de XmR-kaart en tel dat op bij het gemiddelde.',
          why: '2,66 × 4,0 = 10,64; 85 + 10,64 = 95,64.',
```

new:

```
          q: 'Twee fabrieken leveren gemiddeld 85 procent op tijd. Fabriek A springt van week tot week zo’n 2 punten, fabriek B zo’n 6. Deze week staan ze allebei op 78. Waar is dat het eerst een signaal?',
          options: [
            'Bij B, want daar gaat het cijfer het hardst op en neer',
            'Bij A, want daar liggen de grenzen dichter bij de 85',
            'Bij allebei, want 78 ligt even ver onder het gemiddelde',
            'Bij geen van beide, want één week is nog geen reeks',
          ],
          answer: 'Bij A, want daar liggen de grenzen dichter bij de 85',
          why: 'De grenzen volgen uit het gemiddelde bewegend bereik. Kleine sprongen geven smalle grenzen, dus bij A valt 78 erbuiten. Bij B hoort zo’n week bij de gewone ruis.',
```

**en**, old:

```
          q: 'A weekly KPI has an average of 85 and an average moving range of 4.0. What is its upper natural process limit?',
          number: 95.64,
          tolerance: 0.1,
          unit: '',
          hint: 'Multiply the average moving range by the XmR scaling factor, then add the result to the average.',
          why: '2.66 × 4.0 = 10.64; 85 + 10.64 = 95.64.',
```

new:

```
          q: 'Two plants deliver 85 percent on time on average. Plant A jumps about 2 points from week to week, plant B about 6. This week both are at 78. Where is that a signal first?',
          options: [
            'At B, because its number goes up and down the most',
            'At A, because its limits lie closer to the 85',
            'At both, because 78 is just as far below the average',
            'At neither, because one week does not make a run',
          ],
          answer: 'At A, because its limits lie closer to the 85',
          why: 'The limits follow from the average moving range. Small jumps give narrow limits, so at A 78 falls outside them. At B such a week is ordinary noise.',
```

**nl**, old:

```
Grenzen worden gelezen, niet uitgerekend; de enige uitzondering is de oude vraag signals r0.
```

new:

```
Grenzen worden gelezen, niet uitgerekend.
```

**en**, old:

```
Limits are read, not calculated; the one exception is the old question signals r0.
```

new:

```
Limits are read, not calculated.
```

### S7. Minor. `c0`: the items carry their own order

“Eerst” and “dan” give two of the three places away.

**nl**, old:

```
items: ['Vraag of er een signaal is', 'Controleer bij een signaal eerst de telling', 'Zoek dan de oorzaak in het werk'],
```

new:

```
items: ['Kijk in de grafiek of er een signaal is', 'Controleer of de telling klopt', 'Zoek de oorzaak in het werk'],
```

**nl**, old:

```
Een weekcijfer zonder actiegrens is rood en er is een signaal. Zet
```

new:

```
Een weekcijfer zonder actiegrens is rood. Later blijkt dat het een signaal is. Zet
```

**en**, old:

```
items: ['Ask whether there is a signal', 'With a signal, check the count first', 'Then look for the cause in the work'],
```

new:

```
items: ['Look in the chart for a signal', 'Check that the count is right', 'Look for the cause in the work'],
```

**en**, old:

```
A weekly number with no action line is red and there is a signal. Put
```

new:

```
A weekly number with no action line is red. It turns out to be a signal. Put
```

## `culture`: Een team dat anders naar rood kijkt

### C1. Important. The junior consultant goes to the director on his own

Nowhere does the lesson mention his project lead, while `boardcompare` does. Telling a director of three plants that his habit does not work is a step to agree first. Checklist rule 4.

**nl**, old:

```
Zeg niet: “jullie hebben al die tijd ruis uitgelegd.” Mensen hebben hun best gedaan met het bord dat ze hadden. Leg de grafiek voor als nieuw hulpmiddel, en geef de baas de eer van de nieuwe vraag. Bespreek het eerst met hem alleen.
```

new:

```
Bespreek je plan eerst met je projectleider, en spreek af wie het gesprek voert. Praat daarna met de baas alleen, niet in het overleg.\n\nZeg niet: “jullie hebben al die tijd ruis uitgelegd.” Mensen hebben hun best gedaan met het bord dat ze hadden. Leg de grafiek voor als nieuw hulpmiddel, en laat de baas de nieuwe vraag zelf stellen.
```

**en**, old:

```
Do not say: “you have been explaining noise all along.” People did their best with the board they had. Offer the chart as a new tool, and give the boss the credit for the new question. Talk it over with him alone first.
```

new:

```
Talk your plan over with your project lead first, and agree who has the conversation. Then speak to the boss alone, not in the review.\n\nDo not say: “you have been explaining noise all along.” People did their best with the board they had. Offer the chart as a new tool, and let the boss ask the new question himself.
```

**nl**, old:

```
De grenzen zijn voorlopig.',
        ask: 'Wat zeg je tegen de directeur
```

new:

```
De grenzen zijn voorlopig. Met je projectleider heb je afgesproken dat jij het gesprek voert.',
        ask: 'Wat zeg je tegen de directeur
```

**en**, old:

```
The limits are provisional.',
        ask: 'What do you say to the director
```

new:

```
The limits are provisional. You agreed with your project lead that you will have the conversation.',
        ask: 'What do you say to the director
```

### C2. Important. The better question loses the serious case and the action line

“Is dit een signaal, en zo niet, is het niveau goed genoeg?” is only half of the rule for red. A director who asks only this skips an incident without a signal.

**nl**, old:

```
Hij mag dezelfde nieuwsgierigheid houden.
```

new:

```
Een ernstig geval of een overschreden actiegrens bespreekt hij nog steeds meteen.
```

**en**, old:

```
He can keep the same curiosity.
```

new:

```
He still discusses a serious case or a crossed action line at once.
```

**nl**, old:

```
maar anders: bij een signaal meteen, en over het niveau
```

new:

```
maar anders: bij iets ernstigs of een signaal meteen, en over het niveau
```

**en**, old:

```
but differently: at once on a signal, and on the level
```

new:

```
but differently: at once on something serious or a signal, and on the level
```

### C3. Important. “Door toeval” and “elke uitleg ging over ruis” claim too much

No signal means that the chart shows no sign of a special cause. It does not prove that every explanation was wrong, and the limits are provisional. The reveal also says almost exactly what part `face` forbids.

**nl**, old:

```
Negen rode weken, en toch geen signaal: elke uitleg ging over ruis. Dat ligt niet aan de mensen die uitlegden.
```

new:

```
Negen rode weken, en toch geen signaal. Er is dus geen reden om voor elke week apart een oorzaak te zoeken.
```

**en**, old:

```
Nine red weeks, and still no signal: every explanation was about noise. That is no fault of the people who explained.
```

new:

```
Nine red weeks, and still no signal. So there is no reason to look for a separate cause for each week.
```

**nl**, old:

```
Die weken verschillen door toeval. Wat wel telt:
```

new:

```
Ik zie dus geen teken dat er in één van die weken iets bijzonders was. Wat wel telt:
```

**en**, old:

```
Those weeks differ by chance. What does count:
```

new:

```
So I see no sign of anything special in any one of those weeks. What does count:
```

### C4. Important. Khakifirooz et al. (2021): the claim is not in what can be read

I could read an extract and summaries of the abstract, not the paper. They say: for clearly non-normal processes, use a fitted distribution for the limits or a nonparametric chart. I did not find “de mate van scheefheid telt voor vals alarm”. Claim what is confirmed. `eng.spc` and `eng.quality` say “loos alarm”, so use that word.

**nl**, old:

```
Khakifirooz en collega’s (2021) zeggen dat de mate van scheefheid wel telt voor vals alarm. Over hoeveel weken je nodig hebt, is ook geen afspraak: van vijf of zes tot twintig of meer. En over de reeks: zeven, acht of negen.
```

new:

```
Khakifirooz en collega’s (2021) raden voor cijfers die daar duidelijk van afwijken andere grenzen of een andere grafiek aan. Verkeerde grenzen kunnen loos alarm geven. Over het aantal weken is ook geen afspraak: van vijf of zes tot twintig of meer. En over de reeks: zeven, acht of negen.
```

**en**, old:

```
Khakifirooz and colleagues (2021) say the degree of skew does matter for false alarms. There
```

new:

```
Khakifirooz and colleagues (2021) advise other limits or another chart for figures that clearly differ from that shape. Wrong limits can give false alarms. There
```

**nl, twice**, old:

```
Hoeveel scheefheid de grenzen verdragen
```

new:

```
Of de grenzen passen bij scheve cijfers
```

**en, twice**, old:

```
How much skew the limits can take
```

new:

```
Whether the limits suit skewed figures
```

**nl**, old:

```
term: 'Vals alarm'
```

new:

```
term: 'Loos alarm'
```

### C5. Important. The evidence: right numbers, one conclusion too firm

2017 and 2024 are confirmed (see Sources). But the trial was small: the difference between the groups could be anything from 34 points less to 52 points more. “Ongeveer even veel” alone sounds as if training was shown not to help. And “niet aangetoond” should say why: neither study looked at it.

**nl**, old:

```
In een steekproef van 30 Engelse ziekenhuisorganisaties toonde 6 procent van de grafieken in de bestuursstukken de rol van toeval (Schmidtke en collega’s, 2017). In een proef met 16 ziekenhuizen steeg het gebruik van regelkaarten met en zonder training ongeveer even veel (2024). Of besturen er beter door besluiten, is niet aangetoond.
```

new:

```
In bestuursstukken van 30 Engelse ziekenhuisorganisaties liet 6 procent van de grafieken de rol van toeval zien (Schmidtke en collega’s, 2017). In een proef met 16 ziekenhuizen steeg het gebruik van regelkaarten met en zonder training ongeveer even veel (Schmidtke en collega’s, 2024). Die proef was te klein om een verschil uit te sluiten. Of besturen er beter door besluiten, is in geen van beide onderzocht.
```

**en**, old:

```
In a trial with 16 hospitals, use of control charts rose about as much with training as without (2024). That boards then decide better has not been shown.
```

new:

```
In a trial with 16 hospitals, use of control charts rose about as much with training as without (Schmidtke and colleagues, 2024). That trial was too small to rule out a difference. Neither study looked at whether boards then decide better.
```

### C6. Important. The chart does not show its point at first glance

After the change of title the reader sees nine rings and the neutral words “Twaalf weken levering op tijd”. The rings also sit on points above the average line, and the target has no line of its own (a chart takes at most three). In a lesson the title may state the point, and here it must. The example text already says there is no signal, so it gives nothing away.

**signal.pictures.js**, old:

```
'Twelve weeks of on-time delivery', 'Twaalf weken levering op tijd'
```

new:

```
'Nine red weeks, no signal', 'Negen rode weken, geen signaal'
```

### C7. Minor. Throwaway options in `r0` and `r4`

“Verplicht in alle kwaliteitssystemen die bestaan” is silly, “de grafiek kan dat vanzelf niet oplossen” does not answer “waarom”, and nobody says “ik heb de studies niet”.

**nl**, old:

```
De vraag is verplicht in alle kwaliteitssystemen die bestaan
```

new:

```
Het is de snelste manier om de echte oorzaak te vinden
```

**nl**, old:

```
De grafiek met grenzen kan dat probleem vanzelf niet oplossen
```

new:

```
Hij kent de formule van de grenzen niet, en dus blijft hij vragen
```

**en**, old:

```
The question is compulsory in every quality system
```

new:

```
It is the quickest way to find the real cause
```

**en**, old:

```
A chart with limits cannot solve that by itself
```

new:

```
He does not know the formula, so he goes on asking
```

**nl**, old:

```
Dat de grafieken het aantonen, maar dat ik de studies niet heb
```

new:

```
Dat ze in ziekenhuizen goed werken, en dus hier vast ook
```

**en**, old:

```
That the charts prove it, though you lack the studies
```

new:

```
That they work well in hospitals, so here as well
```

## Outside these files

- `perf.behaviour/red.nl.js`: "Noteren: binnen normale schommeling" becomes "Noteren: binnen de gewone schommeling" (S2).
- The same block with the rule for red in six proposals (`perf.variation`, `perf.dashboards`, `perf.behaviour`, `perf.conversation`, `perf.data`, `perf.rhythm`): "fewer than about ten weeks" becomes "fewer than about ten points (weeks, or months for a monthly KPI)" (S1).
- `tests/fixtures/micro-retyped-slots.json`: `pm.perform.signals#r0`, at wiring (S6).
- Addition to the chart rules, if wanted: a ring or bracket has no fixed meaning; the legend gives it, and no question asks for it as if it were fixed.

---

# Re-review 1 (23 Dec 2026)

Scope: the fixes between `8a5e23e3` and `89098ef6`, what they may have broken, and whether `signal` and `compare` fit together.

| Lesson | Verdict |
|---|---|
| `normal` | **Approved** |
| `readchart` | **Approved after RR3** (small) |
| `signals` | **Approved after RR2, RR4, RR5** (small). The rule for red is right. |
| `culture` | **Approved after RR5** (one word) |

All edits of the first review are in the files. Compared by script with the reviewed copy, only the reported deviations differ.

**The deviations**
- `readchart` c1 with three steps: good, better than my four. "Find out who has the values" was not taught, and the three steps cannot be swapped.
- `culture` r3 "not bell-shaped": good. The card uses the same word, and "skewed" was never explained.
- The added axis sentence in `culture`: good, in the words of the other lessons.
- "Ten points" instead of "ten weeks": right in `signals`. In `feedback` and `red` the sentence needs a few more words (RR1).

**Checked.** All six pictures at 320 px, light, nl and en: no overlap, no sideways scroll. `checkLesson`, `checkParts`, the picture, label and parity checks and `lintQuestion` give zero findings on the drafts and on a copy with all edits below. No key is clearly the longest or shortest. The full `validate.js` was not run (it does not read drafts). All lesson titles that are linked to match, in both languages.

**The two topics together.** Same words for noise, signal, limits, average and "check the count first, then look for the cause in the work". Still different: ring, on-time delivery, and "u" or "je"; those edits are in `perf-variation-compare-review.md`. Asked twice: RR3.

## Open

#### RR1. Important. `feedback` and `red`: "ten points" needs the chart beside it

Everywhere else in the subject "punten" are percentage points ("10 punten lager"). `feedback` has no chart on the card, so "minder dan ongeveer tien punten" can be read as a gap of ten points. `red` says "in de grafiek", but leaves out the case without a chart, which is part of the rule. In `signals` the wording is right.

- **perf.conversation/feedback.nl.js**
  - Old: Heb je geen grafiek met grenzen, of minder dan ongeveer tien punten, dan is het te vroeg
  - New: Heb je geen grafiek met grenzen, of staan er minder dan ongeveer tien weken of maanden in, dan is het te vroeg
- **perf.conversation/feedback.en.js**
  - Old: With no chart with limits, or fewer than about ten points, it is too early
  - New: With no chart with limits, or one with fewer than about ten weeks or months, it is too early
- **perf.behaviour/red.nl.js**
  - Old: met minder dan ongeveer tien punten in de grafiek is het te vroeg om dat te zeggen
  - New: zonder grafiek met grenzen, of met minder dan ongeveer tien punten erin, is het te vroeg om dat te zeggen
- **perf.behaviour/red.en.js**
  - Old: with fewer than about ten points in the chart it is too early to tell
  - New: with no chart with limits, or fewer than about ten points in it, it is too early to tell

#### RR2. Minor. `signals`, part `redweek`: the note and the level for a monthly KPI

The threshold now covers months, but the note says only "deze week" and the level only "over de weken". The first review asked for "deze maand geen actie" and gave no edit for it.

- **perf.variation/signal.nl.js**
  - Old: noteer “binnen de gewone schommeling, deze week geen actie”.
  - New: noteer “binnen de gewone schommeling, deze week geen actie” (of: deze maand).
- **perf.variation/signal.nl.js**
  - Old: Het niveau is het gemiddelde over de weken, niet deze ene week.
  - New: Het niveau is het gemiddelde over de weken of maanden, niet dit ene cijfer.
- **perf.variation/signal.en.js**
  - Old: “within normal variation, no action this week”.
  - New: “within normal variation, no action this week” (or: this month).
- **perf.variation/signal.en.js**
  - Old: The level is the average over the weeks, not this one week.
  - New: The level is the average over the weeks or months, not this one figure.

#### RR3. Minor. `readchart`: two questions come back in `signals`

The pre-question (what are the outer lines for) is `signals` r3 with the same three wrong answers; section 3 of the proposal forbids exactly this. And r2 has the same case as `signals` r2: nine weeks in a row above the average. The slots in `signals` are pinned, so change `readchart`. The first review missed this.

- **perf.variation/signal.nl.js**

  Old:

```js
          q: 'Op een grafiek van een weekcijfer staan een middellijn en twee buitenste lijnen. Waarvoor dienen die buitenste lijnen?',
          options: [
            'Ze laten zien welk doel voor dit cijfer is afgesproken',
            'Ze laten zien wat de klant minstens van de levering verwacht',
            'Ze laten zien waar de gewone ruis van dit cijfer ophoudt',
            'Ze laten zien wat de beste week van het jaar is geweest',
          ],
          answer: 'Ze laten zien waar de gewone ruis van dit cijfer ophoudt',
          why: 'De buitenste lijnen komen uit de eigen weken van het cijfer. Ze zeggen wat het gewoonlijk doet, niet wat iemand wil.',
```

  New:

```js
          q: 'Je wilt in een grafiek laten zien hoe ver een weekcijfer normaal op en neer gaat. Waar haal je die grenzen vandaan?',
          options: [
            'Uit het doel dat voor dit jaar is afgesproken',
            'Uit wat de klant minstens van ons verwacht',
            'Uit de weken die dit cijfer al achter de rug heeft',
            'Uit de beste weken van de laatste twaalf maanden',
          ],
          answer: 'Uit de weken die dit cijfer al achter de rug heeft',
          why: 'De grenzen komen uit de eigen weken van het cijfer, goede en slechte. Ze zeggen wat het gewoonlijk doet, niet wat iemand wil.',
```

- **perf.variation/signal.en.js**

  Old:

```js
          q: 'A chart of a weekly number has a middle line and two outer lines. What are the outer lines for?',
          options: [
            'They show the target that was set for this number',
            'They show the least the customer expects from delivery',
            'They show where this number’s ordinary noise stops',
            'They show what the best week of the year was',
          ],
          answer: 'They show where this number’s ordinary noise stops',
          why: 'The outer lines come from the number’s own weeks. They say what it usually does, not what anyone wants.',
```

  New:

```js
          q: 'You want to show in a chart how far a weekly number normally goes up and down. Where do you get those limits from?',
          options: [
            'From the target that was set for this year',
            'From the least the customer expects of us',
            'From the weeks this number has already had',
            'From the best weeks of the last twelve months',
          ],
          answer: 'From the weeks this number has already had',
          why: 'The limits come from the number’s own weeks, good and bad. They say what it usually does, not what anyone wants.',
```

- **perf.variation/signal.nl.js**
  - Old: Negen weken op rij liggen boven het gemiddelde, alle binnen de grenzen. De fabriek
  - New: De doorlooptijd ligt acht weken op rij onder het gemiddelde, steeds binnen de grenzen. De fabriek
- **perf.variation/signal.nl.js**
  - Old: Geen signaal: boven het gemiddelde is goed nieuws
  - New: Geen signaal: een kortere doorlooptijd is goed nieuws
- **perf.variation/signal.en.js**
  - Old: Nine weeks in a row are above the average, all within the limits. The plant
  - New: Lead time has been below the average for eight weeks in a row, always within the limits. The plant
- **perf.variation/signal.en.js**
  - Old: No signal: above the average is good news
  - New: No signal: a shorter lead time is good news

#### RR4. Minor. `signals`, situation: still says the explanations "were about chance"

C3 took this claim out of `culture`: no signal means no reason to look for a cause, not proof that every explanation was wrong. The model answer in `signals` still makes it, and it is close to the sentence that `culture` part `face` forbids.

- **perf.variation/signal.nl.js**
  - Old: vier laten gewone ruis zien, dus daar ging de uitleg over toeval.
  - New: vier laten geen signaal zien, dus daar hoeven we niet voor elke week een oorzaak te zoeken.
- **perf.variation/signal.en.js**
  - Old: four show ordinary noise, so those explanations were about chance.
  - New: four show no signal, so there we need not look for a cause for every week.

#### RR5. Minor. English leftovers in `signals` r0 and `culture` r3

"Where is that a signal first?" follows the Dutch and reads as "earliest in time". N4 replaced "row" by "line" or "weeks"; one "row" is left.

- **perf.variation/signal.en.js**
  - Old: This week both are at 78. Where is that a signal first?
  - New: This week both are at 78. At which plant is that a signal?
- **perf.variation/signal.en.js**
  - Old: Whether a row must be in time order
  - New: Whether the weeks must be in time order

#### RR6. Minor. Two stale lines in the documents

Not learner text, but other writers copy from it.

- **perf.variation/proposal.md**
  - Old: "too early to tell" below about ten weeks.
  - New: "too early to tell" below about ten points (weeks, or months for a monthly KPI).
- **perf.variation/signal.README.md**
  - Old: Schmidtke 2017 and the 2024 trial were checked through search summaries, not the papers. Khakifirooz et al. (2021) through a secondary source. The reviewer should look them up or ask for a weaker claim.
  - New: The reviewer read the abstract of Schmidtke 2017 and the full article of the 2024 trial; both claims hold. Of Khakifirooz et al. (2021) only an extract of the abstract could be read, so the lesson claims no more than that.

