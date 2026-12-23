# perf.variation "Variation and decisions" (Spreiding en besluiten): module proposal

Written 22 Dec 2026, revised the same day after the joint review of the three proposals and Merijn's decisions (section 8). Wave 3 of the Performance subject. This is the proposal CLAUDE.md asks for before any lesson is written: per topic, what each of the four levels teaches. No lesson content, no code.

**Fixed already:** D2 a (eight modules), D4 a (nothing moves out of other modules; cross-links only), D5 c (new ids plus the alias fold), D7 b (module by module), D9 a (calculations as Engineering: at most one basic one-step item per lesson and two per bank; XmR limits are read and judged, not computed). There is no exception: the old sum in `signals` r0 is replaced by a tap question (section 3). Examples are made up and marked as such, as Merijn chose for `perf.goals`.

**Read for this proposal:** CLAUDE.md; subject design (2.2, 3, 5); research `perf-subject-research.md`; the `perf.goals` proposal; migration design 3.2 to 3.4 and the wave notes; `pm.perform.signals`, `targets`, `deming`, `monthly` and bank items b38 to b40; `eng.quality` (variation, datatools, spc, spcpractice) and `eng.spc` (limits, floor, charts, tampering, patterns, programme). A search of the other lessons turned up five more neighbours: `pm.close.runchart`, `pm.close.results`, `pm.analyse` (evidence, traps, tollgate), `pm.stuck.experiment` and `eng.improve`.

## 1. Purpose

On-time delivery was 88% last week and is 83% now. The plant manager wants to know why. This module teaches the learner to ask two questions first: does this number normally move this much, and what would we do differently if it did not? He learns to read a chart of a management figure, to compare teams and periods fairly, and to choose between acting, looking further and leaving it alone.

It is for a junior Lean consultant among engineers and managers, and for anyone who sits in a review where one red figure sets the agenda. He does not have to compute limits. He has to know what to ask an analyst for, read the chart he gets, judge it and say something useful about it in plain words.

**What it does not promise.** The statistics are sound. That a management team decides better once it uses these charts is plausible, but I found no study that shows it (section 5). The lessons say so.

## 2. Topics and levels

Three topics, 12 lessons: 1 old (`signals`), 11 new. The order follows the work: is something going on, is the comparison fair, what do we do. New ids are proposals, fixed when written.

Every lesson has 3 to 8 micro parts, each with one or two teach blocks, a why and a "Snap ik niet" text, and XP per part. Each lesson has a situation with pushback, at least 80 percent tap answers and at most one gap. Cases are about management figures: on-time delivery, complaints, lead time, sick leave, overdue maintenance, cost per order. No machined parts.

### V1. Signaal en ruis / Signal and noise (`signal`)

| Level | Lesson (nl / en), id | What it teaches | What it adds over the level below | Micro parts |
|---|---|---|---|---|
| Basis | *Elk cijfer beweegt* / *Every number moves*, `perf.variation.normal` (new) | A figure moves every week even when nobody changes anything. Put the weeks in a line before you talk about the last one. Noise and signal in plain words. | The start: assumes nothing. | 1 Elke week anders · 2 Ruis en signaal · 3 Eerst de rij, dan de laatste week · 4 Een voorbeeld: levering op tijd |
| Werkkennis | *Een grafiek met grenzen lezen* / *Reading a chart with limits*, `perf.variation.readchart` (new) | Read a finished chart of a weekly KPI (average line, two limits) with two rules: a point outside the limits, or eight weeks in a row on the same side of the average. One line: some plants use seven or nine, so follow the plant's own rule; the run chart, which has the median as its line, uses six. Most clients have no such chart, so: what to ask an analyst or quality engineer for. The weekly values in order, at least about 20 if they exist, limits from the moving range, and the period they come from. With fewer weeks the limits are provisional. Say the answer in one sentence. | From "it moves" to a fixed way of reading that two people would agree on, and a way to get the chart. | 1 De lijn en de twee grenzen · 2 Een punt erbuiten · 3 Acht op een rij · 4 Zo vraag je de grafiek aan · 5 Zeg het in één zin |
| Gevorderd | *Signaal en ruis in het overleg* / *Signals and noise in the review*, `perf.variation.signals` (**old**, alias of `pm.perform.signals`, 4 → 3) | Decide what the review does with the chart. Two questions (did it change, is it good enough) give four outcomes, each with its own decision. On a signal, check the count first: did the definition, the source or the recording change? Only then look for a cause in the work (links to `perf.data.twoway` and `perf.kpis.change`). What to write next to a red number is in `perf.dashboards.board` (link). A target inside the limits is met and missed by chance. When to redraw the limits. | From reading the chart to choosing what follows, including the hard case: no signal, yet not good enough. | 1 Twee vragen, niet één · 2 Waar de grenzen vandaan komen · 3 Vier uitkomsten, vier besluiten · 4 Het doel naast de grenzen · 5 Wanneer je de grenzen vernieuwt |
| Expert | *Een team dat anders naar rood kijkt* / *A team that looks at red differently*, `perf.variation.culture` (new) | Bring this into a leadership team that has asked "why red?" for years: start with one KPI, give the boss a better question, keep the group's red-green report beside it, let nobody lose face. What experts dispute about the limits, and what the evidence does not show. | From one review to the habits of an organisation, and defending the method to a sceptical statistician or director. | 1 Waarom "waarom rood?" blijft · 2 Begin met één cijfer · 3 Niemand voor schut · 4 Wat experts betwisten · 5 Eerlijk over het bewijs |

### V2. Eerlijk vergelijken / Fair comparisons (`compare`)

| Level | Lesson (nl / en), id | What it teaches | What it adds over the level below | Micro parts |
|---|---|---|---|---|
| Basis | *Wie staat er onderaan?* / *Who is at the bottom?*, `perf.variation.fair` (new) | Rank six equally good teams and one is still last. Before you compare two teams: same definition (one line, link to `perf.kpis.change`, "Comparing plants"), same period, same kind of work (link to `perf.data.mix` for the total that misleads), more than one week. | The start: one worked comparison of two teams. | 1 Iemand is altijd laatste · 2 Vergelijk je hetzelfde? · 3 Meer dan één week · 4 Een voorbeeld: twee teams |
| Werkkennis | *Na een slechte week komt een betere* / *After a bad week comes a better one*, `perf.variation.regress` (new) | Regression to the mean at work: praise seems to spoil, a telling-off seems to help, and the action after the worst month seems to have worked. How to check: compare with the usual level, not with the worst week, and look at a team where nothing was done. | From comparing teams to comparing before and after, with a check you can run yourself. | 1 Extreem blijft zelden extreem · 2 Straf lijkt te werken · 3 Heeft de actie geholpen? · 4 Drie controles |
| Gevorderd | *Kleine aantallen en ranglijsten* / *Small numbers and league tables*, `perf.variation.smallcounts` (new) | Decide whether a ranking says anything. This is the lesson that explains why small numbers jump: small sites end up at the top and at the bottom because one case weighs heavily. Options: pool periods, show the count next to the rate, group instead of rank, or read a funnel plot. Faded example. | From one team over time to many units of different size, and choosing what to show instead. | 1 Klein betekent wild · 2 Aantal naast percentage · 3 Rangschikken of groeperen · 4 Een trechterplot lezen |
| Expert | *De vergelijking die de directie maakt* / *The comparison senior management makes*, `perf.variation.boardcompare` (new) | Weigh the comparisons a board lives by: against last year, against budget, year to date. What each hides (season, growth, one odd month last year, a budget that was a guess, a good start that covers a bad quarter). It does not explain what year to date is. This lesson owns the skill the other modules link to: contradicting someone's number politely. See the person first and alone, start from what is right, bring the better comparison with you, and let him present it. | From choosing a fair comparison to correcting an unfair one that people with power rely on. | 1 Tegen vorig jaar · 2 Tegen budget · 3 Wat het jaar tot nu toe verbergt · 4 Een betere vergelijking meenemen · 5 Beleefd tegenspreken |

### V3. Van cijfer naar besluit / From number to decision (`decide`)

| Level | Lesson (nl / en), id | What it teaches | What it adds over the level below | Micro parts |
|---|---|---|---|---|
| Basis | *Ingrijpen, uitzoeken of laten* / *Act, look further or leave it*, `perf.variation.react` (new) | The three possible reactions to a number. The two ways to be wrong: reacting to nothing, and missing something real. Leaving it alone is also a decision, and you say it out loud. | The start: the words and one worked case. | 1 Drie reacties · 2 Twee manieren om je te vergissen · 3 Laten is ook kiezen · 4 Een voorbeeld: klachten |
| Werkkennis | *Heb je nog een cijfer nodig?* / *Do you need another number?*, `perf.variation.nextdata` (new) | One extra piece of data for one decision now. Test the request: which decision hangs on it, which answer would change that decision, what does waiting cost? If no answer changes the decision, decide without it. Write the if-then rule down before the data arrives. Links: `perf.kpis.choose` (which numbers a team keeps), `perf.data.method` (how to collect). | From naming the reactions to a routine for the middle one, "look further". | 1 Welk besluit hangt eraan? · 2 Welke uitkomst verandert het? · 3 Wat wachten kost · 4 Eerst de regel, dan het cijfer |
| Gevorderd | *Waar leg je de actiegrens?* / *Where do you set the action line?*, `perf.variation.threshold` (new) | Start, in one line, from the normal variation: that is where an alert belongs (link to `eng.industry40.alerts`). New here: when to put the line somewhere else. Earlier than the limits when a missed problem costs much more than a needless alarm, and you accept more false alarms for it. Later when every alarm is expensive. Who does what when the line is crossed. When one case is enough: a serious safety incident is looked into however normal the count is. Faded example. This is the lesson the trigger in `perf.goals.targets` points to. | From one decision to a standing rule that others will follow, with its trade-off. | 1 Begin bij de normale spreiding · 2 Eerder of later · 3 Wie doet wat bij de grens · 4 Als één geval genoeg is |
| Expert | *Beslissen onder druk* / *Deciding under pressure*, `perf.variation.pressure` (new) | Three things you can do at a client. Before the review: get the sponsor to say what he will do if the number crosses the action line or shows a signal, and what he will leave alone, and write it down. During it: ask "What would change your mind?" when someone holds on to his view. Afterwards: look back at a decision by what was known then, because a good decision can end badly and a bad one can end well. | From setting a line to keeping people to it when it hurts, and learning fairly from what they decided. | 1 Afspreken voordat het misgaat · 2 "Wanneer denkt u er anders over?" · 3 Goed besluit, slechte afloop · 4 Eerlijk terugkijken |

**Level checks for the review.**
- V1 Basis has no limits or rules. V1 Werkkennis reads a chart and does not decide what the meeting does. V1 Gevorderd must not explain the chart from scratch.
- V2 Werkkennis is one team over time; V2 Gevorderd is many units of different size.
- V1 Werkkennis is the only place that gives a count; V1 Gevorderd repeats it in one line for r2.
- V3 Werkkennis is about one request for data; V3 Gevorderd is about a standing rule. V1 Gevorderd says which kind of action fits (special cause or system); V3 Gevorderd says how early to be warned.
- V3 Expert is about what the learner does around one review. It has no general part on risk appetite, and links to `pm.run.decisions`, `pm.stuck.experiment` and `pm.analyse.tollgate`.
- V3 is the thinnest topic, as the research already noted, so its overlap with the Projects lessons gets the closest look.

## 3. The old lesson `signals`: Gevorderd, was Expert

`pm.perform.signals` → `perf.variation.signals`, level 4 → 3, topic V1. One alias pair, all four recall slots and the pre-question carried at the same index. No slot is seeded; one is retyped (r0).

**What the new level asks of it**
1. **It has levels below it now.** What a chart with limits is moves to Werkkennis. The lesson keeps a short recap, because its pinned questions must be answerable from its own text, and because a learner who already passed it may see it before the new Werkkennis lesson. The upper range limit stays in one line and as a term, because b38 uses it. `readchart` does not teach it.
2. **It must decide more.** Today it gives two outcomes (signal: look for the cause; no signal and not good enough: change the system). At Gevorderd it works through all four, including "signal, but in the good direction" and "no signal and good enough: leave it".
3. **It gives up its Expert part.** The dispute between experts goes to `culture`. The situation (a review where every red week must be explained) stays: it is one meeting. The Expert lesson gets another scene: a leadership team or several plants.
4. **It stays a faded example,** which is what Gevorderd asks. The example has ten weeks of data, so it must call its limits provisional. The present text warns against too few points and then uses ten without saying so.
5. **Part 3 gets a second block:** on a signal, check the count before the work. It also holds the link to the rule for red in `perf.dashboards.board`.

| Slot | Asks | Plan |
|---|---|---|
| pre | what to know before calling 86 → 83% a change | kept |
| r0 | num: upper limit from average 85 and average moving range 4.0 (95.64) | retyped to mc: two plants with the same average of 85 and different jumps from week to week, both at 78; where is that a signal first? Same concept (the limits follow from the average moving range), so the box carries. Limits are read, not computed, without exception; part 2 keeps the factor 2.66 so the learner recognises what the analyst did. Fixture `tests/fixtures/micro-retyped-slots.json`, at wiring: `pm.perform.signals#r0`, "85 + 2.66 x 4.0 sum, now: at which of two plants with the same average 78 is sooner a signal (small jumps give narrow limits)". |
| r1 | stable but below target: change the system | kept, part 3 |
| r2 | which pattern is a signal (nine in a row above the average) | kept, part 2. The answer holds for a rule of seven, eight or nine. The text says eight, as the module does, and names seven and nine in one line. |
| r3 | what the limits tell you | kept, part 2. The new Werkkennis lesson must not ask the same question. |

**Pointers to repair in this lesson:** "as in Deming's challenge (topic 2)" becomes a link to `perf.goals.deming`; "the performance conversation" links to `perf.conversation`. The live `targets` and `deming` lessons say "the last lesson of this module"; when this wave ships, check that their `perf.goals` versions name `perf.variation.signals`. The trigger sentence in `perf.goals.targets` should name `perf.variation.threshold`. Pointers in other lessons are in section 9. Do not use the slug `perf.variation.noise`: the migration test fixture uses it as a withdrawn target.

## 4. Overlap check

Rule for the writer: if a neighbour already explains it, use it in one sentence and link.

| Existing lesson | What it already teaches | What this module does |
|---|---|---|
| `eng.quality.variation` | mean, sigma, common and special cause, adjusting on noise, with shafts on a lathe | V1 Basis says "noise" and "signal" for a weekly KPI. No sigma, no bell curve. Links for the technical words. |
| `eng.quality.spc`, `spcpractice` | the control chart, spec limits, signal rules, false alarms, subgroups | V1 Werkkennis reads one kind of chart with two rules. No subgroups, no rule sets. |
| `eng.spc.limits` | where limits come from, 2.66, Deming's two mistakes | The closest neighbour. V1 Gevorderd keeps one short part because r0 is pinned. V3 Basis uses the two mistakes for a manager's reaction and links. |
| `eng.spc.tampering` | the funnel experiment, adjusting a machine, reaction plans | Not repeated. V2 Werkkennis shows the management version: praise and blame after chance results. |
| `eng.spc.patterns`, `floor`, `charts` | patterns, process log, sampling, p and u charts | Not taught here. V2 Gevorderd links to `charts` for limits on counts. |
| `eng.spc.programme` | running SPC on a floor; "management must stop asking operators to explain noise" | V1 Expert starts at that sentence: how you get a management team to stop. |
| `eng.quality.datatools`, `pm.close.runchart`, `pm.analyse.evidence` | the run chart, median and shift rules | V1 Basis only puts weeks in a line. No median, no run rules, no trend rule. |
| `eng.improve`, `pm.close.results` | proving that a change worked; noise against effect; regression to the mean in two sentences | V2 Werkkennis is about judging people and actions in daily steering, not about proving a project result. |
| `pm.analyse.traps` | third factor, few points, regression to the mean in two sentences | V2 Werkkennis is the first full lesson on it. |
| `pm.analyse.tollgate`, `pm.stuck.experiment` | evidence in proportion to the cost of a mistake; reversible or not; small experiments | V3 uses reversibility in one sentence and links. V3 teaches what is missing: which data to skip, where the action line goes, what to agree beforehand. |
| `eng.industry40.alerts` | set the alert on the process's own variation, not on the target; persistence; one owner per alert | V3 Gevorderd starts there in one line and links. It teaches when to move the line, and what people do when it is crossed. |
| `pm.run.exception` | project tolerances; escalate on the forecast | V3 Gevorderd is about a number that returns every week, not a project budget. One line and a link. |
| `pm.run.decisions` | bringing options, a recommendation and the cost of not deciding, on one page | V3 Expert links for the page. It teaches the agreement beforehand and the look back. |
| `pm.perform.monthly` (later `perf.rhythm`) | the year-to-date column; "one green month can hide a red year" | V2 Expert teaches what the year to date itself hides, not what it is. |
| `eng.safety.indicators` | accident rates jump at small numbers | An example link in V2 Gevorderd. |
| `perf.goals.targets`, `deming` | a target range; the system sets the result; half the weeks below average | V1 Gevorderd compares target and limits, and does not repeat Deming's argument. |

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
- `perf.data`: averages, percentiles and skew in one batch of cases.
- `perf.dashboards`: which chart to use and how plan, actual and variance are drawn.
- `perf.rhythm`: agenda, bowling chart and decision log. This module supplies the question asked at each figure.
- `perf.behaviour`: what a league table or a reward does to people. V2 only asks whether the ranking says anything.
- `perf.kpis`: which indicator, and whether a lead measure predicts.

## 5. Evidence

Grades as in the research: **A** experiments, reviews, mathematics or a standard; **B** consistent peer-reviewed or expert support; **C** practitioner books and cases. "Read" means I read the passage itself. "Second-hand" means I saw it only through an abstract, a search summary or another source. The writer checks every second-hand item before a lesson relies on it.

| Claim | Source | Strength and check |
|---|---|---|
| Variation has chance causes and assignable causes | Shewhart (1931), *Economic Control of Quality of Manufactured Product* | A as statistics. Second-hand: a biography confirms the two kinds. Research mark `?` partly lifted. |
| Two mistakes: treating noise as special, and the reverse | Deming (1986), *Out of the Crisis*; (1993), *The New Economics* | B. Second-hand, through a university course page. Already used in `eng.spc.limits`. |
| The XmR chart for management figures | Wheeler, *Understanding Variation* (1993; 2nd ed. 2000), SPC Press | C as a management method. Editions confirmed through catalogues; book not read. |
| Limits: average ± 2.66 × average moving range | Standard constant (3 / 1.128) | A. Confirmed in several sources. |
| Eight in a row on one side of the average is a signal | The Western Electric rules, as drawn in the [NIST handbook](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm); attributed to Wheeler for this chart | B, a convention. NIST page read; the 1956 handbook and Wheeler second-hand. Not the only count: the [NHS-R software](https://cran.r-project.org/web/packages/NHSRplotthedots/vignettes/NHSRplotthedots.html) flags seven (search extract), and Perla, Provost and Murray (2011, *BMJ Quality & Safety* 20:46–51) use six on a run chart, where the line is the median. |
| Why eight and not seven | Own calculation: for a stable weekly figure that falls above or below its line by pure chance, a run of *n* takes on average 2^*n* − 1 weeks: 63 for six, 127 for seven, 255 for eight, 511 for nine | A as mathematics, for independent weeks. With ten KPIs on a board: a false alarm about every three months with seven, about every six with eight. For the writer; the lesson says "fewer false alarms". |
| How many weeks you need | No agreement. [NHS Education for Scotland](https://learn.nes.nhs.scot/3702): at least 20 points, with fewer the limits are unreliable. *Health Care Data Guide*: 20 to 30. Wheeler: five or six values give useful trial limits | B. The Scottish page was read by page fetch; the other two second-hand, quoted by the documentation of an NHS software package. The lesson says "at least about 20 if they exist", and "provisional" for a short series. The rule for red says "too early to tell" below about ten points (weeks, or months for a monthly KPI). That is our own working rule, evidence C: it fits the ten-week example in `signals`, and lies between the published five or six and twenty. |
| The limits work without bell-shaped data | Wheeler says yes. Khakifirooz, Tercero-Gómez and Woodall (2021) advise other limits or another chart for clearly non-normal data | Disputed. Second-hand on both sides: I saw only the opening of Wheeler's 2026 column and a summary of the paper. Taught as a dispute, V1 Expert. |
| Boards rarely show chance in their figures | Schmidtke et al. (2017), *BMJ Quality & Safety* 26:61–69: 30 English hospital trusts, 88 of 1,488 charts (6%) | B, one country and sector. From the abstract of the accepted manuscript. |
| Training boards to use these charts | Riley, Burhouse and Nicholas (2021), *BMJ Leader* 5:252–257: more such charts after training 61 boards. Schmidtke et al. (2024), *BMJ Quality & Safety*, randomised, 16 hospitals: use rose about as much without the training (29 against 30 points; adjusted difference 9, 95% CI −34 to 52) | The trial read through a page summary; Riley second-hand. The trial did not measure decisions or patient outcomes. |
| Regression to the mean | Barnett, van der Pols and Dobson (2005), *International Journal of Epidemiology* 34:215–220 | A (mathematics). Second-hand. A 2015 correction fixes one formula; we use no formula. |
| Praise seems to harm and blame seems to help | Tversky and Kahneman (1974), *Science* 185:1124–1131, p. 1127: the flight instructors | **Read.** It is an observation from a discussion, not an experiment, and the lesson says so. The mechanism is A. |
| The best performer may mostly be lucky | Denrell and Liu (2012), *PNAS* 109:9331–9336 | B. Mostly a model; holds where chance weighs heavily. Optional, V2 Gevorderd. |
| Small units end up at both ends of a ranking | Wainer (2007), "The Most Dangerous Equation", *American Scientist* 95 | **Read** (kidney cancer by county, Pennsylvania schools). A as mathematics. In one of the two school examples larger schools really did better, so size can also matter by itself. |
| League tables need their uncertainty shown | Goldstein and Spiegelhalter (1996), *JRSS A* 159:385–409 | B. Abstract only. |
| A funnel plot instead of a ranking | Spiegelhalter (2005), *Statistics in Medicine* 24:1185–1202 | B. Abstract only. |
| Information is worth something only if it can change a decision | Howard (1966), "Information Value Theory", *IEEE Trans. Systems Science and Cybernetics* 2:22–26 | A as decision theory. Citation confirmed; paper not read. |
| Managers measure what they already know best ("measurement inversion") | Hubbard (2014), *How to Measure Anything* | C. His own analyses. I found no independent test. Taught as "Hubbard's experience". |
| People judge a decision by its outcome | Baron and Hershey (1988), *JPSP* 54:569–579; Aiyer et al. (2023) repeated experiment 1 with 692 people and found it again | A for the bias in the experiment. Second-hand. |

**Not confirmed**
- The research calls this "the single biggest meeting fix". I found no evidence for that. No lesson says these charts save meeting time or improve results.
- Wheeler's exact wording (run of eight, five or six values) and his examples on budget and year-to-date comparisons. No source confirmed the last, so V2 Expert rests on reasoning and worked examples, marked C.
- Percentages from the Riley study: one search returned them, the next did not. Not used.
- Setting an action line by the cost of both mistakes (V3 Gevorderd), and agreeing the reaction beforehand (V3 Expert), are standard decision reasoning. I have no single study for management figures and claim none.
- That checking the count first saves time, and the polite way to contradict someone (V2 Expert): craft, evidence C, and the lessons say so.

## 6. Practice test

35 items (34 planned, one added after the review of the draft). Three old items move with their source lesson under new ids; 32 are new.

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| V1 Signal and noise | 4 | 4 | 3 (b38 to b40) | 3 | 14 |
| V2 Fair comparisons | 3 | 3 | 3 | 2 | 11 |
| V3 From number to decision | 3 | 2 | 3 | 2 | 10 |

- This meets the validator's minimums: 8 per topic, 2 per cell, 10 Basis items for the first level test, and at least 5 at each level.
- **Charts:** 15 of the 35 items, 7 of them in V1.
  - Read: noise, a point outside or a run of eight, and what do you do now (V1); what does this funnel plot say about the smallest site (V2).
  - Choose: which of three charts supports "it got better"; which comparison answers the director's question (V1, V2).
  - Repair: the limits rest on five weeks; the chart starts at the worst week (V1, V2).
  - Put together: what you ask the analyst for, and which lines belong on the chart (V1); where the early and the late action line go (V3).
- **Core question type:** a small chart or a row of weeks and "what do you do?". Traps: explaining noise, ignoring a run inside the limits, comparing with the worst week, trusting a small site's percentage, asking for data that changes nothing.
- **b38 is rewritten as a jump-rule item** (bank id b8). With printed limits and one week outside it repeated the first `readchart` recall question, so it now asks about a jump above the upper range limit between two weeks that both lie inside the limits; the average, limits and range limit are printed. b39 and b40 stay, checked against the reworked text. One wrong option of b8 says a signal needs eight weeks in a row; that stays wrong, because a run is only one of the rules.
- At most two one-step calculation items; the plan is none or one. The validator enforces that cap only for Engineering modules, so the review counts by hand.
- At most 6 variants, every number changed. No lesson question as it stands. No test until the bank and its review exist.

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

## 7. Films and pictures

**Films: none.** Merijn chose still pictures for the lesson on luck (22 Dec). The other candidate, points arriving on a chart until a signal appears, is already shown in the film `eng.quality.spc`.

**Luck in still pictures (`regress`).** Two pictures do the work of the film. The first shows the same six equally good teams in three weeks, one under the other, in a fixed order. Another team is at the bottom each time. Last week's lowest team keeps a mark in the next week, so you see it come back up. The words beside it say that nothing changed. The second shows two teams with an equally bad week: only one gets a telling-off, and both come back to their usual level. The text asks the learner to say what he expects before the second picture, because the point is easier to miss without movement.

**Pictures per lesson, input for the drawing component.** "Exists" means one of today's six kinds draws it. "New" needs the chart drawing. The validator allows at most two pictures per lesson; panels in one picture count as one. All values are made up, and every picture must be readable at 390 px.

| Lesson | Picture | What it must show |
|---|---|---|
| V1 `normal` | line, two panels (new) | on top, one week alone (83%); below, the same week as the last of twenty |
| V1 `readchart` | line, three panels on one scale (new) | average and two limits in each: only noise; one point outside; eight in a row above the average, all inside the limits. The odd point and the run are marked by shape. Series below |
| V1 `signals` | 1 grid (exists); 2 line (new) | 1: the four outcomes (changed or not, good enough or not) with a decision in each. 2: the ten weeks of the example, average 85, limits 74 and 96, and the target on the average line, labelled as both |
| V1 `culture` | line (new) | twelve weeks with average and limits; the weeks below target carry another mark; many "red" weeks, no signal |
| V2 `fair` | 1 bars (new); 2 line, two series (new) | 1: six equally good teams in one week, sorted; one is last. 2: two teams over twelve weeks whose lines keep crossing |
| V2 `regress` | 1 bars, three panels (new); 2 line, two panels (new) | as described above. Fixed team order; the lowest bar marked, and last week's lowest team marked in another way; the average line; the bad week and the telling-off marked by shape and word |
| V2 `smallcounts` | 1 bars (new); 2 funnel plot (new, later step) | 1: six sites ranked, with the number of cases in each label; the smallest are first and last. 2: about twelve sites as dots by size, the average line, two curved limits, one site outside |
| V2 `boardcompare` | line, 24 months (new) | this month looks bad against last year only because one month last year was odd; that month is marked |
| V3 `react` | grid (exists) | the two ways to be wrong: something real or not, acted or not |
| V3 `nextdata` | flow (exists) | decision, possible answers, does the decision change, ask or decide |
| V3 `threshold` | line, two panels (new) | average, lower limit and action line in each. On top the line lies inside the limits and catches more, also noise; below it lies outside and catches only the worst |
| V3 `pressure` | grid (exists) | good or bad decision against good or bad outcome, one example in each |

**Checked series for `readchart`** (on-time delivery in percent). All three start with the same twelve weeks: 86, 83, 87, 84, 86, 82, 85, 88, 84, 86, 83, 84. These give an average of 84.8 and limits of 77.1 and 92.6. Then:
- noise: 87, 84, 82, 86, 85, 88, 86, 83 (longest run four);
- a point outside: 85, 87, 84, 86, **74**, 85, 83, 86;
- a run: 87, 86, 88, 87, 89, 86, 87, 88 (eight above the average, none outside).

The limits come from the first twelve weeks, so the lesson calls them provisional. The lesson says why: the first twelve weeks show how the number normally moves, and the later weeks are held against that. The axis runs from about 70 to 95, and the picture says that it does not start at zero.

**From the drawing this module needs:** lines of up to 24 points with one or two series, up to three labelled straight lines, up to three panels on one scale, up to six bars in a set order with an average line, one or more points marked by shape, a marked stretch, a settable axis start. Later: the funnel plot, with dots and two curved limits.

**Paintings:** none needed now.

## 8. Decisions (Merijn, 22 Dec 2026)

1. **Luck:** still pictures only, no film.
2. **Charts:** drawn in the lessons, and the practice test asks the learner to choose, read, repair and put together a chart, with tap answers.

**Settled in the review of 22 Dec, without a question to Merijn**
- The topic on deciding stays: 12 lessons, as in the approved plan.
- Eight points in a row on the same side of the average count as a signal, with one line that some plants use seven or nine. No existing lesson changes. Six belongs to another chart, the run chart with the median as its line.
- The old sum in `signals` (r0) goes: it takes two steps and a constant from memory, while the module says that limits are read. A tap question on the same concept replaces it (section 3).

## 9. For the integrator

This proposal changes none of these.
- **Before wave 1:** the `perf.kpis` draft (`lead.en.js` and `lead.nl.js`, line 421) refers to a picture `perf.kpis.twolines`, and no picture file contains it. Draw it with the first step of the chart drawing, or take the reference out. It needs two weekly lines, one under the other, over at least a quarter; the result follows the leading number after two to three weeks.
- **Wave 3:** `pm.perform.monthly` says in both languages "the next lesson takes the second view". That lesson is `signals`, which leaves in this wave. Name `perf.variation.signals` instead.
- **Wave 3:** take `pm.perform.signals` out of, and put `perf.variation.signals` into, the `film-data.lessons` list in `films/pm.field.people.html`. Do it through `films/pm.field.people/build.mjs`, or a rebuild may bring the old id back.
- **When `perf.goals` ships or later:** the trigger sentence in the `targets` draft says "in the module on variation"; name `perf.variation.threshold` once it is live.
- **With the bank of the module that takes it:** old item b30 (`pm.perform.coach`, a director who made red safe) has the answer "every red row gets an owner and a date". Check it against the rule for red: there the same rows are red for half a year and nobody acts, so an owner is right, but the wording must not suggest that every single red week needs a cause.
- `perf.variation` links to `perf.data` (`twoway`, `mix`, `method`) and to `perf.dashboards.board`, which ships a wave later. Until then the text states the rule for red in one line, without a link.
- The subject design still names V1 and V2 as film candidates. Both are now settled as no.
