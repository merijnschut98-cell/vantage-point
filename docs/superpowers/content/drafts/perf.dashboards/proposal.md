# perf.dashboards "Dashboards and decisions" (Dashboards en besluiten): module proposal

Written 22 Dec 2026, revised the same day after the joint review of the three proposals and Merijn's decisions (section 8). Wave 4 of the Performance subject. This is the proposal CLAUDE.md asks for before any lesson is written: per topic, what each of the four levels teaches. It contains no lesson text and no code.

**Fixed already:** D2 a (eight modules), D4 a (nothing moves out of other modules; cross-links only), D5 c (new ids plus the alias fold), D7 b (this module ships as one wave with its old lesson), D9 a (at most one basic one-step sum per lesson and two per bank). As in `perf.kpis` (answer 3a), lessons are tool-neutral: Power BI is named only as an example.

**Levels (addendum 3).** Basis assumes nothing: what it is, the words, a worked example. Werkkennis: what you do with it. Gevorderd: what you decide, with trade-offs and a faded example. Expert: what a senior weighs (people, risk, the organisation) and the questions that make you credible.

## 1. Purpose

A dashboard exists so that someone decides or acts. This module is for a junior consultant who builds or reviews dashboards for clients, and for anyone who has to use one. After it, the learner can turn "we want a dashboard" into a short list of decisions, pick a chart that answers the question, show plan and actual the same way every time, and tell whether a board is being used.

It starts from numbers that are already chosen and defined (`perf.kpis`) and checked (`perf.data`). Whether a change is real belongs to `perf.variation`. It stops where the meeting starts (`perf.rhythm`).

## 2. Topics and levels

Four topics, 16 lessons: 1 old, 15 new. The order follows the work: decision, chart, notation, use. Each lesson has 3 to 8 micro parts, each with a why and a "Snap ik niet" text, a situation with pushback, at least 80 percent tap answers and at most one gap. Examples are made up and marked as such: a grid operator, a parts manufacturer, and one office or maintenance case per topic. The new ids are proposals and are fixed when the wave ships.

### B1. Eerst het besluit / Decisions first (`decisions`)

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Micro parts |
|---|---|---|---|
| Basis | *Wie besluit wat?* / *Who decides what?*, `perf.dashboards.decide` | A dashboard serves a decision. One sentence describes it: who decides what, in which meeting, on which number. Three uses kept apart: watching, finding out why, looking something up. Which numbers a team keeps is in `perf.kpis.choose` (link). Worked example: a planner and the week's late jobs. | 1 Waarvoor een dashboard er is · 2 Eén zin per besluit · 3 Kijken, uitzoeken, opzoeken |
| Werkkennis | *Van wens naar schets* / *From wish to sketch*, `perf.dashboards.sketch` | Do it with a client who says "put everything on it". Ask for the decisions, turn them into about three questions, and only then pick numbers. Draw it on paper with invented values and ask the reader: "What would you do now?" Change the sketch before anyone builds. | 1 De wens uitvragen · 2 Van besluit naar vraag · 3 Van vraag naar cijfer · 4 Een schets op papier · 5 De proef met de lezer |
| Gevorderd | *Eén scherm of doorklikken?* / *One screen or drill down?*, `perf.dashboards.layers` | Decide what goes where: the first screen, a click deeper, an alert, or a separate report. One dashboard for two readers, or two dashboards. How fresh the data must be for this decision. One line: a chart with limits (`perf.variation.readchart`) sits a click below the first screen, where someone looks into a number. Faded example. | 1 Wat op het eerste scherm hoort · 2 De weg naar beneden · 3 Dashboard, melding of rapport · 4 Twee lezers · 5 Hoe vers moet het zijn? |
| Expert | *Van wie is dit dashboard?* / *Whose dashboard is it?*, `perf.dashboards.owner` | What a senior weighs: who becomes visible to whom and what that does to people, who owns the dashboard after the consultant leaves, when a dashboard is the wrong answer to the problem, when to switch one off. Honest about evidence: a dashboard alone changes little. | 1 Wie wordt zichtbaar? · 2 Een eigenaar na jou · 3 Als een dashboard niet helpt · 4 Uitzetten · 5 Eerlijk over bewijs |

### B2. De juiste grafiek / Choosing the chart (`charts`)

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Micro parts |
|---|---|---|---|
| Basis | *Welke vraag beantwoordt deze grafiek?* / *Which question does this chart answer?*, `perf.dashboards.question` | Three questions, three forms: how does it move (line), which is bigger (bars), what is the exact value (table). Plus the single large number, which needs something to compare with. Worked example: the same data in three forms. | 1 Een lijn voor de tijd · 2 Staven om te vergelijken · 3 Een tabel om op te zoeken · 4 Eén groot cijfer |
| Werkkennis | *Een grafiek die je zo leest* / *A chart you read at once*, `perf.dashboards.clean` | Build a chart in five choices, in this order: the question, the form, the axis, the order, the title and labels. Then improve an existing one with the same five: sort the bars, start them at zero, put labels next to the data, remove 3D and decoration. Bars always start at zero, because the length is the message. A line may start higher when the movement is the message; then the axis values are visible and you say that the axis does not start at zero. Why the eye compares positions better than angles or areas, and when a pie is still fine (a few parts of one whole). | 1 Wat het oog goed kan · 2 Een grafiek bouwen in vijf keuzes · 3 Sorteren en bij nul beginnen · 4 Labels en minder versiering · 5 Wanneer een taart mag · 6 Voor en na |
| Gevorderd | *Veel laten zien op weinig ruimte* / *Showing a lot in little space*, `perf.dashboards.dense` | Decide between three compact forms: a bullet graph (one number against target and ranges), small multiples (the same small chart per team), a sparkline (a trend as small as a word). What each loses, what a phone allows, and what to do when readers know gauges and not bullet graphs. Faded example. | 1 De bulletgrafiek · 2 Dezelfde grafiek per team · 3 Trend zo klein als een woord · 4 Kiezen · 5 Lezers die een meter gewend zijn |
| Expert | *Grafieken die misleiden* / *Charts that mislead*, `perf.dashboards.mislead` | Review a client's chart: a cut-off axis, two vertical axes, a chosen start date, groups left out. Most of it is not meant to deceive. Why a warning is not enough and the chart itself must change. You hand back a corrected version next to the original. How to say it to the person who made it is in `perf.variation.boardcompare` (link). | 1 De as · 2 Twee assen · 3 Wat er buiten beeld blijft · 4 Waarom waarschuwen niet genoeg is · 5 Een betere versie teruggeven |

### B3. Eén beeldtaal / One visual language (`notation`)

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Micro parts |
|---|---|---|---|
| Basis | *Plan en werkelijk, altijd hetzelfde* / *Plan and actual, always the same*, `perf.dashboards.samelook` | Actual, plan, last year and forecast each have one fixed look on every page, so nobody has to read a legend again. The words actual, plan, forecast and variance. Worked example: two pages from one report that contradict each other in colour. | 1 Vier soorten cijfers · 2 Eén vaste vorm per soort · 3 Wat een afwijking is · 4 Twee pagina's naast elkaar |
| Werkkennis | *Afwijkingen laten zien* / *Showing variances*, `perf.dashboards.variance` | Make it work: show the gap itself, in units and in percent. Colour means good or bad, not plus or minus (higher cost is bad). The same scale for charts that are compared. Never colour alone: add a sign or a word. One line keeps two Dutch words apart: *afwijking* (variance) is the gap between actual and plan, *spreiding* (variation) is how much a number moves by itself. The lesson's one basic sum: actual minus plan. | 1 Laat het verschil zien · 2 Goed of slecht, niet plus of min · 3 Dezelfde schaal · 4 Niet alleen kleur |
| Gevorderd | *Welke standaard past hier?* / *Which standard fits here?*, `perf.dashboards.standard` | Decide for a company: a published standard (IBCS, and since June 2026 ISO 24896), a one-page house rule, or the defaults of the tool. Brand colours against colours with a meaning. What must stay the same on a phone and what may go. Faded example. | 1 Drie keuzes · 2 Wat een standaard oplevert · 3 Huisstijl tegen betekenis · 4 De telefoonversie · 5 Kiezen voor deze klant |
| Expert | *De rapporten van één afdeling omzetten* / *Converting one department's reports*, `perf.dashboards.convert` | Take the reports of one department to the agreed style. Which report goes first: one that is used every week and has an owner who wants it, not the biggest. Old and new side by side for a few weeks. What to do with experienced readers who say they are slower: let them try it for a few weeks, and keep a table for those who look up single items. Who may allow an exception, and where you write it down. What you can honestly promise the department head, given what the studies show. | 1 Welk rapport eerst · 2 Oud en nieuw naast elkaar · 3 Lezers die het trager vinden · 4 Wie een uitzondering toestaat · 5 Wat je eerlijk kunt beloven |

### B4. Het bord in gebruik / The board in use (`board`)

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Micro parts |
|---|---|---|---|
| Basis | *Een teambord lezen* / *Reading a team board*, `perf.dashboards.readboard` | What hangs on a team board and in which order you read it: the number, the plan, the trend, the action. Safety, quality, delivery and cost as the usual rows. Normal against abnormal. Worked example: one filled board, read aloud. | 1 Wat er hangt · 2 De vier rijen · 3 De leesvolgorde · 4 Normaal of niet |
| Werkkennis | *Een prestatiebord dat stuurt* / *A performance board that steers*, `perf.dashboards.board` (**old**, `pm.perform.board`, level 1 → 2) | Make a board steer: plan against actual per hour with the reason, an action or a note next to every red, leaders who come at fixed times and follow up. Part 2 teaches the rule for red (section 4): for a missed hour or day you write the reason at once; for a weekly or monthly KPI you first ask whether an agreed action line was crossed or there is a signal. One line explains takt: the time available per part to meet demand. | 1 Sturen in een minuut · 2 Bij elk rood een actie of notitie · 3 Het uur-tot-uurbord · 4 Leiders die opvolgen · 5 Wat misgaat |
| Gevorderd | *Muur, scherm of telefoon?* / *Wall, screen or phone?*, `perf.dashboards.alive` | Decide the form: who must see it, who writes on it, how fast it must change. Mixed forms, such as counts from the system and reasons by hand. How to see that a board is dying (old dates, reds without a note) and whether to repair, shrink or stop it. Faded example. | 1 Drie vragen voor de vorm · 2 Tellen en schrijven · 3 Op de telefoon · 4 Een bord dat doodgaat · 5 Repareren of stoppen |
| Expert | *Van bord naar directie* / *From board to senior management*, `perf.dashboards.story` | Your own presentation of the same data to people who were not there: the message as the title, one chart that carries it, the question you want answered. What you leave out and must still mention, such as the team that did worse (the sentence on what a number hides is in `perf.kpis.dictionary`, link). If you have to correct someone else's number, see `perf.variation.boardcompare` (link). What your own chart cannot show, said before a director reads too much into it. | 1 De boodschap als titel · 2 Eén grafiek die het draagt · 3 Wat je weglaat en toch noemt · 4 De vraag aan de directie · 5 Wat je grafiek niet laat zien |

**Level checks for the review.**
- B1 Basis names watching, finding out and looking up; Gevorderd decides what goes where and does not define them again.
- B2 Werkkennis gives both axis rules: bars start at zero, a line may start higher if you say so; Expert teaches judging someone else's chart and handing back a better one.
- B2 Expert reviews the chart. It does not teach the conversation.
- B3 Expert is about one department. It does not teach a company-wide introduction.
- B3 Basis fixes the look of the four kinds of number; Werkkennis adds the variance. IBCS is named first at Gevorderd.
- B4 Werkkennis teaches the rule for red and does not explain limits or signals; it links.
- B4 Basis explains the four rows in full; Werkkennis repeats them in one line, because an old review question asks about them.

## 3. The old lesson

One `pm.perform` lesson moves in: `pm.perform.board` → `perf.dashboards.board`, from level 1 to level 2 (migration design 3.2). It is reworked and split into five parts. A learner who passed it keeps it and sees a new, unpassed Basis lesson below it.

Changes to the text: the description of what is on a board moves to Basis. The argument about screens against whiteboards moves to Gevorderd. The hour-by-hour chart and the follow-up by leaders stay. The rule for reds stays and becomes sharper: what you write depends on whether it is an hour or a day, or a week or a month.

All four review slots and the pre-question keep their place and carry over; none is retyped.

| Old slot | Asks | What the new lesson must keep |
|---|---|---|
| board#r0 (number) | planned parts in an hour with a 10-minute break, takt 2 minutes (25) | how the plan per hour follows from working minutes and takt, with takt explained in one line |
| board#r1 | what SQDC stands for | one line that repeats the four words |
| board#r2 | what a red day without a note tells you | "every red has an action or a note". For a red day the note is the reason; for a week or month "within normal variation, no action this week" also counts. The answer stays right |
| board#r3 | why the hour-by-hour chart is filled in by hand | the reason: the writer sees the miss and can react that hour |

**The old sum, r0 (settled 22 Dec).** It takes two steps, so it is stricter than the "one basic step" rule allows. On 22 Dec Merijn chose to keep four such old items in `perf.goals` as they are, so this proposal keeps r0 too and gives the lesson no other sum.

The film `pm.field.people` refers to `pm.perform.board#1`. That is a reference to a **term** (index 1, "Performance board"), not to a picture. If the term moves to `readboard`, the reference follows it (section 9).

## 4. Overlap with existing lessons

Nothing moves or changes in these modules. This module links to them.

| Existing lesson | What it already teaches | How this module differs |
|---|---|---|
| `eng.industry40.kpi` | Few's definition of a dashboard, target and trend, lagging and leading, less decoration, "who decides what with it?" | The closest neighbour. B1 starts where it ends: the decision sentence, the client conversation, the paper sketch. B2 Werkkennis reworks a real chart instead of naming the data-ink idea again. Its planned shortening (D4 a) is a later, separate step |
| `eng.industry40.floor` | shop-floor screen against management report, views per tier, red-green vision, screen or whiteboard | B4 Gevorderd gives the choice as three questions and adds the phone, the dying board and when to stop. Tier views are linked |
| `eng.industry40.alerts`, `eng.industry40.powerbi` | when an alert is worth sending; how a Power BI model works | B1 Gevorderd only decides "alert, dashboard or report" and links; no tool lessons here |
| `eng.quality.datatools`, `eng.quality.chartchoice`, `pm.analyse.pareto` | making a histogram, Pareto and run chart; choosing a control chart | B2 is about charts for readers who decide. It links for these charts and does not build them |
| `pm.close.runchart` | reading a run chart; a warning about a cut-off axis in a project result | B2 Expert covers the whole review of a chart; the conversation is in `perf.variation.boardcompare`. No question may resemble its axis question |
| `pm.land.tiered`, `pm.run.tiers`, `pm.perform.rhythm`, `pm.perform.monthly` | the meetings, escalation, the obeya room, the bowling chart | B4 stops at the board; the meeting belongs to `perf.rhythm` |
| `pm.run.status`, `pm.approach.recordof` | project status colours; why a board and a report disagree | linked from B4 and B1 |
| `pm.consult.roles` | a client who asks "just build us a dashboard" | about the adviser's role; B1 Expert links to it for the wrong-answer case |
| `pm.portfolio.boardroom`, `pm.close.report` | the one-page paper, answer first, handling questions | B4 Expert stays with the chart and its message and links for the paper and the meeting |
| `pm.devops.metricsuse` | whether team numbers belong on a board dashboard | linked from B1 Expert |

### Shared borders (the same text in all six proposals from `perf.data` to `perf.conversation`)

Each question has one lesson that teaches it. The neighbours use one line and a link.

| Question | Taught in | What the neighbours do |
|---|---|---|
| Which numbers does a team keep? | `perf.kpis.choose` | the other modules start from the chosen numbers |
| How do you collect a number, and for how long? | `perf.data.method` | links to `perf.kpis.choose` for whether you need the number at all |
| Do you need one extra piece of data for one decision now? | `perf.variation.nextdata` | links to `perf.data.method` for how to collect it |
| Which decision does this screen serve? | `perf.dashboards.decide` | links to `perf.kpis.choose` |
| Is the number right? | `perf.data.twoway`, `perf.data.reconcile` | `perf.variation.signals` part 3 says "check the count first" and links; `perf.dashboards` takes the number as sound |
| Did the definition change, or do two plants count differently? | `perf.kpis.change` | `perf.variation.fair` and `signals`: one line each |
| Why do small numbers jump? | `perf.variation.smallcounts` | `perf.data.summary`: one line, "show the number of cases next to the percentage" |
| Why does a total tell a different story from its parts? | `perf.data.mix` | `perf.variation.fair` links for "the same kind of work" |
| How do you read a chart with limits, and how do you get one? | `perf.variation.readchart` | `perf.dashboards.layers`: one line on where it belongs, a click below the first screen |
| Where does an alert in a system fire? | `eng.industry40.alerts` | `perf.variation.threshold` starts there and teaches when to act earlier or later; `perf.dashboards.layers` only chooses between dashboard, alert and report |
| Is a chart drawn honestly? | `perf.dashboards.mislead` | `perf.variation.boardcompare` judges the comparison, not the drawing |
| How do you contradict someone's number politely? | `perf.variation.boardcompare` | `perf.data.blindspot`, `perf.dashboards.mislead` and `story` link |
| What does this number hide, in one sentence? | `perf.kpis.dictionary`, "The check before the board" | `perf.data.blindspot` and `perf.dashboards.story` link |
| What do you do with a red number? | `perf.dashboards.board` part 2, the rule below | `perf.variation.signals` part 3 links; `perf.variation.threshold` teaches the action line and the one serious case |
| What can you stop? | a number: `perf.kpis.prune`; a form: `perf.data.burden`; a dashboard: `perf.dashboards.owner`; a wall board: `perf.dashboards.alive` | each keeps to its own case |
| Why does nobody say it is going wrong, and how do you ask? | `perf.behaviour.hidden`, `askred` | `perf.rhythm.triage` sees that nothing goes up and links; `perf.conversation` starts when the number is on the table |
| How should a manager react to red? | `perf.conversation.coach` | your own reaction is in `pm.lead.safety`; `perf.behaviour.askred` and `blame` link |
| Is it safe enough to start measuring here? | `perf.behaviour.blame` | `perf.dashboards.owner` covers who becomes visible to whom; `perf.goals.wiglast` keeps its scoreboard case |
| What does a target or a ranking do to people? | `perf.behaviour.gaming`, `campbell` | `perf.dashboards.owner`, `perf.goals.okrpay` and `perf.variation.smallcounts`: one line each |
| Did an action help? | `perf.variation.regress` | `perf.rhythm.followup` asks it for every closed action and links |
| Someone did not keep an agreement | `perf.conversation.promise` | `perf.rhythm.followup` judges the list, not the person; `leadstart` and `perf.goals.wiglast`: one line |
| What do you say when a number is red but there is no signal? | `perf.conversation.dialogue` | the rule itself stays in `perf.dashboards.board` part 2 |

**The rule for red.**
- *One serious case,* such as a safety incident, is always looked into, red or not.
- *During the shift and at the daily board:* write the reason next to the missed hour or day, while people still know it and someone can still help. One missed day does not start a search for causes. A reason that keeps coming back becomes an action with an owner.
- *For a weekly or monthly KPI with an agreed action line* (`perf.variation.threshold`): if the line is crossed, do what was agreed.
- *For any other weekly or monthly KPI, and when the line is not crossed:* first ask whether there is a signal.
  - Signal: check the count first, then look for the cause in the work.
  - No signal: the note reads "within normal variation, no action this week".
  - No chart with limits yet, or fewer than about ten points (weeks, or months for a monthly KPI): the note reads "too early to tell", with the name of the person who arranges the chart and the date you look again.
- *If the level is not good enough,* with or without a signal, it goes to an improvement project.

So every red still has an action or a note.

**Other borders of this module**
- `perf.kpis` chooses, defines and prunes numbers. Its lesson on an inherited board of 46 numbers already teaches what to say when management wants them all back. The research put that same case in B1 Expert, so **this proposal replaces it** with ownership, visibility and switching off. The driver tree picture also belongs there; B1 Gevorderd links to it as a route for drilling down.
- `perf.goals` has the 4DX players' scoreboard, and what happens when it is used for blame. B4 links.
- `perf.data` also decides between average, median and percentile.
- `perf.variation` decides whether a change is a signal, and owns fair comparisons between teams. On a chart in this module, red means "off plan". What you then do is the rule above.
- `perf.behaviour` covers gaming. B1 Expert names it in one line.

## 5. Evidence

**A** = experiments, meta-analysis or a formal standard. **B** = consistent expert support or limited studies. **C** = practitioner books and cases. "Read" says what was seen on 22 Dec. Where only an abstract or a secondary page was read, the writer checks the source itself before a lesson relies on it.

| Claim | Source | Strength | Read |
|---|---|---|---|
| The eye judges position on a common scale and length more accurately than angle and area | Cleveland and McGill (1986), *Int. J. of Man-Machine Studies* 25, 491–500; Heer and Bostock (2010), CHI. The 1984 article (*JASA* 79, 531–554) did not test area | A | 1986: abstract. Heer and Bostock: angle was not worse than length |
| A pie is not always worse: for parts of one whole, pies and bars differ little and both beat a table | Spence and Lewandowsky (1991), *Applied Cognitive Psychology* 5 | A | abstract. This softens the research line "position beats angle" |
| Lines suggest a trend, bars a comparison | Zacks and Tversky (1999), *Memory & Cognition* 27(6) | A | abstract |
| 3D bars are read less accurately, but the effect is small and shrinks after a short delay | Zacks et al. (1998), *J. Exp. Psychology: Applied* 4(2) | A | abstract. The lesson says "adds nothing and costs accuracy", not "misleads badly" |
| Cut-off bar charts make differences look larger, also after an explanation | Yang et al. (2021), *J. of Applied Research in Memory and Cognition* 10(2) | A | abstract and excerpts (five studies; 83.5 percent of people showed the effect) |
| A cut axis exaggerates on line charts as much as on bar charts, also when the cut is marked | Correll, Bertini and Franconeri (2020), CHI | A | full preprint |
| Two vertical axes invite false links | statistics-office and practitioner guidance (ONS blog, 2019). Related: Isenberg, Bezerianos, Dragicevic and Fekete (2011), *IEEE TVCG* 17(12), 2469–2478 | C; the related study is B | ONS: summary only. Isenberg: abstract and the section on participants. It compared charts that show data at two scales, and advises against laying the two over each other; 15 people. It did not test two *different* measures on two axes, and I found no experiment that does |
| A bullet graph replaces gauges: one measure, a comparison, two to five ranges | Few, *Bullet Graph Design Specification* (Perceptual Edge, 2013) | C as a design | excerpts |
| Bullet graphs are read more efficiently than gauges | Wu et al. (2019), eye-tracking, 40 people | B, one study | abstract only |
| Small multiples on a phone: faster than animation, accuracy depends on the task | Brehmer et al. (2020), *IEEE TVCG* 26(1), 96 people | B | abstract. It tested scatterplots, not business charts |
| Sparkline: a small, word-sized trend | Tufte (2006), *Beautiful Evidence* | C | contents page |
| Sparklines: judging test results was faster than with a table (20 medical students) | Torsvik et al. (2013), PMC3638193 | B, one small study | full article; says nothing about companies |
| A dashboard shows the most important information on one screen, at a glance | Few (2004) and *Information Dashboard Design* (2006) | C | quoted by others. The one-screen rule is disputed for phones |
| Overview first, then detail on demand | Shneiderman (1996), "The Eyes Have It" | B/C, a design guideline | abstract |
| Start from the decision; a measurement that changes no decision has no value | Hubbard, *How to Measure Anything* | B | secondary summaries |
| Too much information lowers decision quality | Eppler and Mengis (2004), *The Information Society* 20(5) | B, a review | secondary summaries |
| A dashboard alone changes little | Xie et al. (2022), *JAMIA* 29(10), 1773–1785: 11 randomised trials. Eight tested a dashboard alone: conflicting results for antibiotics, none for statins, mixed for taking medicines. Three tested it inside a wider package, and all three report improvement | A for healthcare; the authors call the evidence limited | abstract. Not tested in plants, and the lesson says so |
| Feedback on performance helps a little to moderately, more with support around it | Ivers et al. (2025), Cochrane review CD000259, updated June 2026 with the same figures. 292 studies in all; the size of the effect comes from the 177 that compared feedback with no feedback: median gain 2.7 percentage points in desired practice (middle half of results 0 to 8.6), weighted mean 6.2 (95% CI 4.1 to 8.2) | A for healthcare | abstracts of both versions. The lesson says "a small to moderate gain; the median was 2.7 points" and never ties 6.2 to 292 studies |
| ISO 24896:2026, *Notation for business reporting*, exists and builds on IBCS | ISO catalogue; ibcs.com: published 11 June 2026, IBCS 2.0 the same day | formal standard | catalogue and web pages, not the standard |
| Actual dark and solid, last year lighter and solid, plan outlined, forecast hatched | IBCS working papers and SAP guidance | formal notation | secondary pages; check against IBCS 2.0 |
| A standard notation speeds reading | (1) blueforte (2019), laboratory study at TU Munich, 90 students. (2) Siba, Németh and Katona (2026), *Statisztikai Szemle* 104(8), 12 employees | B, weak | (1) management summary read. It is written by a consultancy that sells this kind of design. Its text claims 46 percent faster analysis and 61 percent better decision accuracy, while a label in it speaks of fewer errors, so the measure is unclear. **The lessons leave these numbers out.** (2) results section read: 12 employees of one company, five tasks. Faster overall, with the same total accuracy (51 of 60 answers right in both). For looking up one article the standard style was slower and less accurate; there the plain table did better. It says nothing about readers getting used to a style. B3 Expert uses it for one point: keep a table for people who look things up. |
| About 8 percent of men of European descent have a red-green deficiency (0.4 percent of women) | Birch (2012) | A | abstract |
| Digital boards: users see more advantages than drawbacks | von Haartman et al. (2023), *IJAOM* 15(1), one case, 15 interviews | C | abstract. It did not measure performance |
| A board needs leaders who follow up; the hour-by-hour chart | Mann, *Creating a Lean Culture* | C | publisher and review pages |
| Message as title, one chart, remove clutter | Knaflic (2015), *Storytelling with Data* | C | contents page and summaries |

**Corrections to the research.** The book by Knaflic and the ISO standard, open or partly open there, are confirmed. "No gauges" and "position beats angle" need softer wording than the research gave them.

**Could not be confirmed**
- That a board must be readable in "one minute". It stays as a rule of thumb.
- That Mann himself recommends filling in the chart by hand. The old lesson says "many practitioners", which can stay.
- What ISO 24896 prescribes in detail: the text is paid. Lessons describe the principle and name the standard, not its clauses.
- The exact IBCS rules for the colours of variances.
- That experienced readers are slower at first with a new style, and get faster again after some weeks. B3 Expert says it as experience, evidence C.
- The five choices and their order. Our own working order, evidence C.
- That two versions side by side ease the change. Craft, evidence C.
- The full TU Munich study, or a peer-reviewed version of it.
- Any controlled test of dashboards in factories.

## 6. Practice test

42 items for 16 lessons. Three come from the old bank and 39 are new. There are ten Basis items, because the first level test needs them.

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| B1 Decisions first | 2 | 3 | 3 | 2 | 10 |
| B2 Choosing the chart | 3 | 3 | 3 | 2 | 11 |
| B3 One visual language | 2 | 3 | 3 | 2 | 10 |
| B4 The board in use | 3 | 3 | 3 | 2 | 11 |
| **Total** | 10 | 12 | 12 | 8 | 42 |

- **Moved:** b31 (sort numbers into the four rows) goes to B4 Basis; the text of `readboard` must then contain its quote ("often sorted as SQDC (safety, quality, delivery, cost)"), because the validator looks it up. b32 (leaders who only visit "when there is time") stays with the old lesson at B4 Werkkennis. b33 (units behind after four hours) takes several steps, so it is rewritten to reading and judging the chart.
- **Aim per topic.** B1: which decision does this serve, what belongs on the first screen. B2: which chart for this question, what is wrong with this one. B3: is this variance good or bad, which page breaks the notation. B4: is anyone steering on this board, what would you change first.
- **Rules.** No lesson question returns in the test. At most 8 items are a variant with every number changed. At most two basic one-step sums. At least 80 percent tap answers. The blueprint is written before the items. No item says that a standard or a chart type "improves results".

**Chart questions (the same rules in all three modules; Merijn, 22 Dec).** The tests ask the learner to work with a chart, always with a tap answer. Four forms, all with question kinds the app already has:

| Form | The learner sees | The learner taps |
|---|---|---|
| Choose | a question from a manager, and two to four small charts marked A to D | the chart that answers it (`mc`, `best`) |
| Read | one chart | what it shows, or what to do now (`mc`, `best`) |
| Repair | a chart with a fault | the fault, or the change to make first (`mc`, `best`, `all`) |
| Put together | a goal and the loose parts: form, axis start, order, comparison line, title | the parts this chart needs (`all`), the part that goes with each job (`match`), or the steps in order (`order`) |

- A chart is used only where working with it is the skill being tested. It is readable at 390 px, and colour is never the only clue.
- The text for screen readers gives the values and the axis range, and does not name the fault or the answer.
- Review questions (recall) also turn up in the card decks, which show no pictures. They must work in words.
- A test chart never reuses the values of a lesson picture.

**In this module** about 18 of the 42 items use a chart: 9 in B2, 6 in B3, 2 in B4 and 1 in B1.
- Choose: which chart answers "are we getting better?" (B2); which form fits a phone (B2 Gevorderd).
- Read: is this variance good or bad (B3); is anyone steering on this board (B4, a table).
- Repair: what would you change first (B2); which page breaks the notation (B3).
- Put together: match each of the five choices to the mistake it prevents; tick the parts this chart needs; match actual, plan and forecast to their looks (B2, B3).

Made-up example of *repair*: a chart shows the on-time delivery of two teams, 91 and 94 percent, on an axis that starts at 90. *What is the best first step?* Start the bars at zero / Add a warning under the chart / Make the bars the same colour / Show only the best team.

Made-up example of *put together*: a manager asks which of five teams has the most open orders today. *Which parts does this chart need?* (all that apply) Bars / An axis that starts at zero / The largest at the top / A line through the teams / A second axis. The first three are right.

## 7. Pictures and films

**Films: none.** A chart or a board is a still picture, and nothing here gets clearer by moving. The points-arriving-over-time candidate belongs to `perf.variation`.

**Pictures per lesson, input for the drawing component.** "Exists" means one of today's six kinds draws it. "New" needs the chart drawing. The validator allows at most two pictures per lesson; panels in one picture count as one. All values are made up, and every picture must be readable at 390 px.

| Lesson | Picture | What it must show |
|---|---|---|
| B1 `decide` | table (exists) | one decision: who, what, in which meeting, on which number |
| B1 `sketch` | flow (exists) | decision, question, number, sketch, trial with the reader |
| B1 `layers` | flow (exists) | the first screen, a click deeper (with the chart with limits), alert, report |
| B1 `owner` | none | |
| B2 `question` | 1 line and bars, two panels (new); 2 table (exists) | the same small data set (six months) in three forms; each form makes one question easy |
| B2 `clean` | bars, two panels (new) | before: six bars out of order, axis starting at 60, a separate legend. After: sorted, from zero, labels at the bars. Same values. 3D and pies stay in words |
| B2 `dense` | 1 bullet graph (new, later step); 2 line, six small panels on one scale (new) | 1: actual, target and three ranges, each part named. 2: the same small line for six teams; one team stands out |
| B2 `mislead` | 1 bars, two panels (new); 2 line, two panels (new) | 1: 72 and 75, once on an axis from 70 and once from zero. 2: the same two measures with a second vertical axis, drawn twice with another right-hand scale; the lines seem to move together in one and not in the other |
| B3 `samelook` | 1 bars (new); 2 bars, two panels (new) | 1: last year, plan, actual and forecast side by side, each with its own look and label. 2: two pages of one report in which plan and actual have swapped looks |
| B3 `variance` | 1 paired bars (new); 2 bars above and below zero (new) | 1: plan and actual per month for up to six months. 2: only the differences, with a plus or minus sign, and the word good or bad; cost above plan is bad, sales above plan is good |
| B3 `standard` | table (exists) | the three choices: a published standard, a house rule on one page, the defaults of the tool, with what each gives and costs |
| B3 `convert` | bars, two panels (new) | one report chart in the old and in the new style, same values |
| B4 `readboard` | table (exists) | a filled team board: four rows with number, plan, trend in a word, action |
| B4 `board` | table (exists) | the hour-by-hour chart of the example: plan and actual 40 and 38, 40 and 29, 30 and 27, with a reason at the miss |
| B4 `alive` | table (exists) | a dying board: old dates, reds without a note, actions without an owner |
| B4 `story` | line, two panels (new) | the same chart twice, first with a topic as its title, then with the message as its title |

**From the drawing this module needs**
- First: bars (up to six, or pairs), horizontal where names are long; lines; a settable axis start; labels at the bars; a title; two panels. **Four fixed looks,** not three: last year needs its own next to actual, plan and forecast.
- For B3 Werkkennis: bars above and below a zero line.
- For B2 Gevorderd and Expert: six small panels on one scale, a second vertical axis (only ever as a bad example), and the bullet graph. If the second axis is not built, the lesson can show two panels, each with its own scale.
- For questions: two to four small charts marked A to D.

**What all three modules ask of the drawing.** Lines up to 24 points. Up to three labelled straight lines. Points or stretches marked by shape. Week numbers and axis values must be exempt from the rule that every picture label occurs in the lesson text. The alt text holds at most 30 words, so the values go in a separate text for screen readers. The drawing is shared code: test first, opus review. It must be ready before the first lesson that uses it, which is in wave 1 (`perf.kpis.predict`).

**Paintings:** none needed.

## 8. Decisions (Merijn, 22 Dec 2026)

1. **Charts:** drawn in the lessons, and tested. His words: "If you mean that we test building charts and the like, then yes. I want that. We start building images into the lessons." So the practice test asks the learner to choose, read, repair and put together a chart, with tap answers.
2. **IBCS:** the idea of one fixed style in four lessons (B3), with IBCS and the ISO standard as the example. The detailed rules are not taught, and the ISO text is not bought.

**Settled in the review of 22 Dec, without a question to Merijn**
- No fifth topic on building a dashboard with a client. The conversation and the sketch are one full lesson (B1 Werkkennis), and the other steps sit next to the idea they use. The module has 16 lessons.
- The old sum in the board lesson stays, as in `perf.goals`.
- Examples are made up, and tools are named only as examples, as in the earlier modules.

## 9. For the integrator

This proposal changes none of these.
- **Before wave 1:** the picture `perf.kpis.twolines` in the `perf.kpis` draft does not exist yet. It needs the first step of the chart drawing. Details are in the `perf.variation` proposal, section 9.
- **Before the tests of `perf.data`, `perf.variation` and `perf.dashboards`:** a question must be able to carry a picture. That touches the test screen and both validators.
- **Wave 4:** `eng.industry40.floor` says in both languages "see Performance management, A performance board that steers" (Dutch: "Sturen op prestaties, Een prestatiebord dat stuurt"). Point it to `perf.dashboards.board` and the new name of the subject.
- **Wave 4:** in `films/pm.field.people.html`, change `film-data.lessons` (`pm.perform.board` to `perf.dashboards.board`) and the term reference `pm.perform.board#1`. If the term "Performance board" moves to `readboard`, the reference goes there.
- **Wave 4:** update the text check for `pm.perform.board` in `films/pm.field.people/build.mjs` (both languages): its phrase describes the board, and that description moves to `readboard`. Change the lesson list and the term reference through this script too, or a rebuild may bring the old ids back.
