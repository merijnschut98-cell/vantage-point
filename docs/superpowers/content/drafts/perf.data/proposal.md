# perf.data "Data you can steer by" (Data waarop je kunt sturen): module proposal

Written 22 Dec 2026, revised the same day after the joint review of the three proposals and Merijn's decisions (section 7). This is the proposal CLAUDE.md asks for before any lesson is written: per topic, what each of the four levels teaches. No lesson content, no code.

**Fixed already:** all eight modules (D2 a), nothing moves out of other modules and cross-links only (D4 a), module by module (D7 b), calculations as in Engineering: at most one basic one-step item per lesson and two per bank (D9 a). Carried over from the earlier modules: lessons are tool-neutral, and example companies are made up and marked as examples.

**Nothing to migrate.** `perf.data` takes no old `pm.perform` lesson, so there are no aliases, recall slots or moved bank items. Every lesson is new.

**Read for this proposal:** CLAUDE.md; `2026-12-13-perf-subject-design.md` (2.2, 3, 5); `perf-subject-research.md` (`perf.data`, 3b, sources); `drafts/perf.goals/proposal.md`; `briefs/perf-kpis-proposal.md` and the `define` drafts of `perf.kpis`; and the English text of the lessons in section 3.

## 1. Purpose

The learner works with numbers other people record: stops typed in at the end of a shift, order dates in the ERP, audit scores, an Excel list someone keeps "because the system is wrong". An engineer asks "can I trust that number?", and the learner needs a good answer. This module teaches him to:

- set up a small collection that people keep up;
- find out where a number comes from and check it;
- say whether it is good enough for the decision at hand;
- choose a summary that does not hide the problem.

It stops at one number and one batch of cases. Whether a change over time is real belongs to `perf.variation`; how it is drawn belongs to `perf.dashboards`.

It is for consultants, team leaders and managers who use numbers every week. He does not need to build the data pipeline or run a gauge study. He needs to know what to ask, and whom.

**What makes it different from what the app already has.** Projects teaches a one-time baseline. Engineering teaches gauges and IT systems. This module is about the *recurring* number: recorded every week by busy people, often about their own work, and then used to steer.

## 2. Topics and levels

Four topics, 16 lessons, all new. The research planned three topics (D1 to D3); D0 is an addition, approved on 22 Dec. The research labels are kept so that references in other proposals still work.

Lesson ids are proposals. Every lesson has 3 to 8 micro parts, each with one or two teach blocks, a why and a "Snap ik niet" text. Every lesson has a situation with pushback, at least 80 percent tap answers and at most one gap. Gevorderd lessons have a faded example. The example companies are those of the earlier modules, a grid operator and a parts manufacturer, plus one office or maintenance case per topic.

### D0. Gegevens verzamelen / Collecting data (`collect`)

Purpose: get the few data you need, in a way people keep up.

| Level | Lesson (nl / en), id | What it teaches | What it adds over the level below | Micro parts |
|---|---|---|---|---|
| Basis | *Wat leg je vast?* / *What do you record?*, `perf.data.record` | A KPI is built from records. A record describes one thing: one order, one stop, one visit. It says what happened, when, and which one. Start from the number you need and work back to the fields. Worked example: from "delivered on time" to four fields per order line. | Starting level | 1 Van cijfer naar regel · 2 Eén regel is één ding · 3 Welke velden je nodig hebt |
| Werkkennis | *Een registratie die mensen volhouden* / *A record people keep up*, `perf.data.routine` | Set one up with a team. Look first at what is already recorded. Then: a handful of fields, a short list of reasons, a fixed moment, one person who watches over it, and a one-shift trial. Show the team what happens with it. | From knowing what a record is to setting up a weekly routine | 1 Eerst kijken wat er al is · 2 Weinig velden · 3 Een korte redenenlijst · 4 Eén dienst proberen · 5 Het team ziet het terug |
| Gevorderd | *Met de hand, uit het systeem of een steekproef?* / *By hand, from the system or a sample?*, `perf.data.method` | How to collect, and for how long. Choose by what the number is for, what it costs people and what goes wrong with each way: everything or a sample, and how precise it must be. Set an end date or a review date before you start. Whether the number is needed at all is in `perf.kpis.choose` (link). | From running one way of collecting to choosing between several | 1 Drie manieren · 2 Alles of een steekproef · 3 Zo precies als nodig · 4 Wanneer stop je? |
| Expert | *Als registreren een last wordt* / *When recording becomes a burden*, `perf.data.burden` | Forms pile up and nobody stops them. What a senior weighs: time taken from the work, who benefits, what people fear the data is for, and who may stop a registration. How to clear out old forms without losing one that is required by law or by a customer. | From one collection to everything an organisation asks its people to record | 1 Waarom formulieren blijven · 2 Wie heeft er iets aan · 3 Waar mensen bang voor zijn · 4 Stoppen, en wie dat beslist |

### D1. Kun je het cijfer vertrouwen? / Can you trust the number? (`trust`)

Purpose: know how wrong a number can be, and whether that matters for the decision.

| Level | Lesson (nl / en), id | What it teaches | What it adds over the level below | Micro parts |
|---|---|---|---|---|
| Basis | *Elk cijfer zit er een beetje naast* / *Every number is a little off*, `perf.data.error` | Two ways to be wrong: always to one side (stops rounded down) or sometimes high, sometimes low. More data smooths out the second kind and never repairs the first. Three weak spots: someone forgets, someone guesses, someone chooses. | Starting level | 1 Twee manieren om ernaast te zitten · 2 Meer data helpt niet altijd · 3 Vergeten, schatten, kiezen |
| Werkkennis | *Een cijfer in twee richtingen controleren* / *Checking a number both ways*, `perf.data.twoway` | Check from the system to the floor: did this really happen? Then from the floor to the system: is what I saw recorded? Only the second finds what is missing. Do it with a small sample, note which way the errors lean, and repeat it from time to time. | From naming errors to finding them | 1 Van systeem naar vloer · 2 Van vloer naar systeem · 3 Welke kant op · 4 Af en toe herhalen |
| Gevorderd | *Goed genoeg om op te sturen?* / *Good enough to steer on?*, `perf.data.goodenough` | Put the possible error next to the decision. At 78 against a limit of 90, a few points do not matter; at 91 they do. Choose: use it, use it with a note, repair it first, or stop showing it. One recap line: 20 good records do not prove that all are good (link to `eng.improve.data`). What to ask an engineer when the number comes from a gauge, without pretending to be the expert (short, with a link). The lesson ends with the checklist: five questions for any number someone shows you. | From finding errors to deciding what they mean for the decision | 1 De fout naast het besluit · 2 Vier keuzes · 3 Een kanttekening schrijven · 4 Vragen aan de engineer · 5 Vijf vragen bij elk cijfer |
| Expert | *Scores, oordelen en enquêtes* / *Scores, ratings and surveys*, `perf.data.ratings` | Numbers that are really opinions: audit scores, satisfaction, risk scores. Is the change in the work or in the scorer? Who did not answer? When such a score may support a talk but not a target. | From counted things to judged things, and how much weight a senior gives them | 1 Een oordeel met een cijfer · 2 Ander mens, andere score · 3 Wie antwoordde niet · 4 Gesprek of target |

### D2. Waar komt het cijfer vandaan? / Where does the number come from? (`source`)

Purpose: follow a number back to its source and sort it out when two sources disagree.

| Level | Lesson (nl / en), id | What it teaches | What it adds over the level below | Micro parts |
|---|---|---|---|---|
| Basis | *De weg van werkvloer naar bord* / *From the floor to the board*, `perf.data.path` | The path of one number: something happens, someone or something records it, a system stores it, someone selects and calculates, it appears on the board. At each step something can be lost or changed. The words source, extract and report. | Starting level | 1 Vijf stappen · 2 Bij elke stap kan iets wegvallen · 3 Eén cijfer teruglopen |
| Werkkennis | *Een uitdraai vragen en nakijken* / *Asking for an extract and checking it*, `perf.data.extract` | Write a request someone in IT or planning can carry out: which records, which period, which fields, which filters. Check it before use: does the total match a number people know, does the period start and end where it should, what is empty, double or impossible? Keep the original untouched. | From understanding the path to getting usable data out of it | 1 Een vraag die klopt · 2 Eerst het totaal · 3 Randen, leeg, dubbel, onmogelijk · 4 Het origineel bewaren |
| Gevorderd | *Twee systemen, twee cijfers* / *Two systems, two numbers*, `perf.data.reconcile` | Take the two lists and match them record by record: in both, only in A, only in B, in both but different. Sort the differences by cause. Then decide which source leads for which decision, what to do with the Excel list someone keeps, and when a small gap is fine. | From checking one source to choosing between two | 1 Naast elkaar leggen · 2 Vier stapels · 3 Welke bron leidt · 4 Het Excel-lijstje · 5 Wanneer een verschil mag |
| Expert | *Wie mag een cijfer aanpassen?* / *Who may change a number?*, `perf.data.corrections` | Corrections are normal; silent ones destroy trust. What a senior arranges: until when a week can be corrected, who may do it, a visible trace, and not only the person who is judged on it. What you say when a manager asks you to "just fix" a number before the meeting. | From choosing a source to protecting the number inside an organisation | 1 Corrigeren is normaal · 2 Tot wanneer en door wie · 3 Een zichtbaar spoor · 4 "Pas het even aan" |

### D3. Wat één cijfer verbergt / What one number hides (`shape`)

Purpose: choose a summary that shows the problem instead of covering it.

| Level | Lesson (nl / en), id | What it teaches | What it adds over the level below | Micro parts |
|---|---|---|---|---|
| Basis | *Eén cijfer voor veel gevallen* / *One number for many cases*, `perf.data.average` | An average replaces many cases with one number. See the cases as dots: bunched together, with a long tail, or in two groups. The same average can belong to all three. Average and median in one small example. | Starting level | 1 Van stippen naar één cijfer · 2 Drie vormen, één gemiddelde · 3 Gemiddelde en mediaan |
| Werkkennis | *Welke samenvatting past bij de vraag?* / *Which summary fits the question?*, `perf.data.summary` | Match the question to the summary. What is normal? The median. Do we keep our promise? The share on time. How bad does it get? A percentile or the slowest cases. One check before you report it: are the cases still open left out? One line: show the number of cases next to the percentage (why is in `perf.variation.smallcounts`). | From seeing the shape to choosing a weekly summary | 1 Drie vragen, drie samenvattingen · 2 Wat nog openstaat · 3 Twee cijfers naast elkaar |
| Gevorderd | *Als het totaal iets anders zegt dan de delen* / *When the total tells a different story*, `perf.data.mix` | A total can fall while every group improves, because the mix of work changed. Recognise it, decide whether to show the total, the groups or both, and know what cannot be averaged: percentages of groups of different size, and percentiles. | From one group to several groups added together | 1 Elke groep beter, totaal slechter · 2 De mix · 3 Wat je niet mag middelen · 4 Totaal, groepen of allebei |
| Expert | *Wat de directie niet ziet* / *What senior management does not see*, `perf.data.blindspot` | Two things a correct summary leaves out. First, the rare case with large consequences: before each report, look up the worst cases yourself and list them next to the summary. Second, a summary swapped during the year, such as the average that became a median in July: same records, same definition, better-looking number. Find the moment, ask why, and show both for a while. The sentence on what a number hides is in `perf.kpis.dictionary`; the conversation is in `perf.variation.boardcompare` (links). | From a correct summary to what you check before it goes to the top | 1 Zeldzaam maar ernstig · 2 De ergste gevallen ernaast · 3 Halverwege een andere samenvatting · 4 Oud en nieuw naast elkaar |

**Worked numbers for the writer (checked).** D3 Gevorderd: month 1 has 80 small jobs at 90% on time and 20 large ones at 50%, total 82%. Month 2 has 40 small at 95% and 60 large at 55%, total 71%. Both groups improved and the total fell. D1 Gevorderd: with 20 checked records and no error found, up to about 14% of all records could still be wrong (95% confidence, random sample). D3 Basis, eight cases each, average 20 days: bunched 18, 19, 19, 20, 20, 21, 21, 22 (median 20); long tail 10, 11, 12, 13, 14, 16, 24, 60 (median 13.5); two groups 9, 10, 10, 11, 29, 30, 30, 31 (median 20, though no case is near 20). These numbers are shown and read, never asked as sums.

**The checklist that ends `goodenough` (draft, evidence C).** 1 Where does it come from? 2 What counts, and what does not? 3 What is missing? 4 Which way would a mistake lean? 5 Which decision hangs on it, and would the mistake change that decision?

This list is for a number someone shows you. The check in `perf.kpis.dictionary` is for a number you send to the board yourself; one line and a link.

## 3. Overlap check

The app already teaches more of this subject than the research assumed. The lessons below were read in English. Where the research plan would have repeated one, the plan changed.

| Existing lesson | What it teaches | How `perf.data` differs or links |
|---|---|---|
| `eng.spc.msa`, `eng.spc.measerror` | Bias, repeatability, gauge R&R, the 10 and 30 percent limits, categories | **Changed from the research:** D1 Werkkennis no longer reads a gauge R&R result. One short part of D1 Gevorderd gives the questions to ask an engineer, and links |
| `eng.spc.attribute`, `pm.measure.agree` | Agreement between inspectors or coders, kappa, sharper definitions | D1 Expert links for the test itself. It adds scores and surveys, and the weight they deserve |
| `eng.quality.datatools`, `eng.quality.gauges` | Check sheet, histogram, Pareto, run chart; choosing a gauge | D0 links to the check sheet. D3 Basis uses dots, not histogram construction |
| `eng.industry40.dimensions`, `eng.industry40.dqrules` | The six dimensions of data quality; rules, pass rates, fixing at the source | **Changed from the research:** the dimensions are not taught again. D2 Werkkennis uses plain checks and links for the terms |
| `eng.industry40.ownership` | Data owner, steward, custodian, data contract | D2 Expert links for the roles. It adds rules for correcting numbers afterwards |
| `eng.industry40.machinedata`, `eng.industry40.mes` | Automatic against manual capture, signals, reason codes, master data | D0 Gevorderd takes "machines for when, people for why" as known and links. It adds sampling and end dates |
| `eng.industry40.pipeline`, `eng.itbasics.tables` | Data platform, delay, lineage; tables and keys | D2 Basis stays non-technical: one number, five steps |
| `eng.itbasics.reports` | Four reasons why two reports differ; one source of truth | D2 Gevorderd recalls the four causes in one line. It adds matching record by record and deciding |
| `eng.itbasics.datamodel`, `eng.industry40.powerbi` | Double counting after a join, empty values; dividing sums instead of averaging percentages | D3 Gevorderd gives the averaging rule in one line and links. It adds the mix effect |
| `pm.measure.baseline`, `pm.measure.plan` | Project baseline and a one-page collection plan | D0 is about a routine without an end date. The plan table is linked, not repeated |
| `pm.measure.trust` | Following ten records back to what really happened | The closest neighbour. D1 Werkkennis recalls that check in one part and adds the other direction and repetition |
| `pm.measure.challenge` | Testing a supplier's number; whether a measurement study is worth its cost | D1 Gevorderd stays with your own weekly number and four choices. It does not weigh study costs |
| `eng.improve.data` | The rule of three: zero defects in *n* parts still allows about 3 / *n*; trust the gauge first | D1 Gevorderd has one recap line and links |
| `pm.measure.people`, `pm.consult.data` | Privacy law, works council, observer effect, client data | D0 Expert says "check the works council and privacy first" in one line and links |
| `pm.measure.metrics`, `pm.perform.kpicard` | A percentile next to the average, nearest-rank method | D3 Werkkennis does not compute a percentile. It adds the choice and the open cases |
| `pm.agile.flowmetrics` | Age of unfinished work | D3 Werkkennis links for the measure; its own point is that finished cases alone flatter the result |
| `pm.analyse.split`, `pm.analyse.traps` | Splitting data to find causes; third factors | D3 Gevorderd is about reporting a total, not about finding a cause |
| `perf.kpis` (drafts): `choose`, `prune`, `change`, `dictionary` | Which numbers to keep; clearing a board; changing a definition and marking the break; the sentence on what a number hides | D0 Gevorderd and Expert, D1 Gevorderd and D3 Expert link. The checklist in D1 Gevorderd is for a number someone shows you; the check in `dictionary` is for a number you send to the board yourself. D3 Expert is about another *summary* of the same records, not another definition |
| `eng.spc.nonnormal` | Skewed data in capability studies | D3 has no distributions or capability |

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
- `perf.kpis` K4: what a number *means* is there. What was *recorded*, and whether it is right, is here, so this module has no definitions topic.
- `perf.variation`: data over time, signal or noise, comparing teams.
- `perf.dashboards`: which chart and layout shows a summary. Which summary is honest is here.
- `perf.behaviour` H1: why people bend numbers. D2 Expert covers only the rules for correcting one.

**Level checks for the review.**
- D0 Werkkennis may not slide into a project data plan.
- D0 Gevorderd does not ask whether the number is needed; D0 Expert is about forms, not about numbers on a board.
- D3 Werkkennis has one line on the number of cases, not a part.
- D3 Expert does not teach the conversation, only what to put next to the summary.
- D1 Basis stays away from gauges.
- D1 Werkkennis must spend most of its parts on the second direction.
- D2 Gevorderd must not explain time zones and refresh times again.
- D3 Basis may repeat the median, because it assumes nothing, but in one part only.
- A learner who has done only this subject must be able to follow every lesson. A linked term gets a one-line explanation, so the link is never required reading.

## 4. Evidence

**A** experiments, meta-analysis or a standard. **B** peer-reviewed or consistent expert support. **C** practitioner sources and craft. Where a source was seen only through a search result, abstract or secondary page, that is said. `[check]`: the writer confirms it in the primary text before a lesson relies on it.

| Claim or framework | Used in | Source | Strength and what was checked on 22 Dec |
|---|---|---|---|
| Gauge R&R limits (under 10, 10 to 30, over 30 percent) and at least 5 categories (research S15) | Link only | AIAG, *Measurement Systems Analysis*, 4th ed. (2010) | A as an industry convention. Confirmed on [Minitab's page](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/is-my-measurement-system-acceptable/), not in the manual. This module does not state the limits |
| Data quality means fit for the intended use (S16) | D1 Gevorderd | [UK Government Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework); Wang and Strong (1996), "Beyond accuracy", *Journal of Management Information Systems* 12(4) | B. The framework page was read. Wang and Strong seen in abstract and secondary sources |
| Six dimensions (S16, marked `?`) | Link only | DAMA UK working group (2013), as adopted in the UK framework | C, an agreed vocabulary. Confirmed through the UK framework. The attribution belongs to DAMA **UK**; the DMBOK wording was not confirmed |
| ISO 8000 (S16, marked `?`) | Not taught here | ISO 8000-1:2022 (overview), ISO 8000-8:2015 (concepts and measuring) | A as a standard. Title, scope and edition confirmed in catalogue results; the normative text was not read. No lesson leans on it |
| Checking both ways: system to event finds records that should not be there, event to system finds what is missing | D1 Werkkennis | Standard audit practice; [ACCA on audit assertions](https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f8/technical-articles/assertions.html) and an auditing textbook extract | B as established audit practice, seen in search results. Using it for shop-floor KPIs is our own translation, and the lesson says so |
| Missing data in work orders distorts KPIs, and human errors are probably not random | D1 Basis and Werkkennis | [Conte, Bolland, Phan, Brundage and Sexton (2021)](https://papers.phmsociety.org/index.php/phme/article/view/2814), PHM Society European Conference 6(1) | B, one case study of building maintenance. The abstract page supports the effect of missing values. "Not random" comes from a search extract `[check]` |
| Maintenance systems have typical data problems that distort calculations | D2 Basis | [Gitzel, Subbiah and Ganz (2018)](https://www.scitepress.org/papers/2018/65525/65525.pdf), ICORES, pp. 170–177 | B/C, six case studies inside one company. Abstract seen in part `[check]` |
| Check the last 100 units of work by hand; only 3% of 75 collections were acceptable | D1 Werkkennis, optional | [Redman, MIT Sloan Management Review](https://sloanreview.mit.edu/article/seizing-opportunity-in-data-quality); Nagle, Redman and Sammon (2017), *Harvard Business Review* | C. The MIT page was read. Participants were executives checking their own departments, not a random sample. If used, name the method and do not present 3% as a fact about all companies |
| No error in *n* checks still allows up to about 3 in *n* (95%) | D1 Gevorderd, one recap line | Hanley and Lippman-Hand (1983), *JAMA* 249(13), 1743–1745 | A as statistics. Reference and rule confirmed in secondary sources; the 14% for 20 records was calculated separately |
| Swapping the summary during the year can make a figure look better; list the worst cases next to it | D3 Expert | None found | Reasoning, shown with an example, evidence C |
| Different scorers give different 5S audit scores; training helps | D1 Expert | Natarajan (2011) and Gorrepati, a Wichita State thesis | C, weak: theses, seen in a search result only; the page refused access `[check]`. Without the primary text the lesson says only "test this in your own plant" |
| A low response rate does not by itself prove bias, and a high one does not rule it out; ask who is missing | D1 Expert | Groves (2006), *Public Opinion Quarterly* 70(5), 646–675 | A/B, a review of household surveys. Abstract and citing works seen. Applying it to staff or customer surveys is our step |
| A total can point the other way from its parts | D3 Gevorderd | Bickel, Hammel and O'Connell (1975), *Science* 187, 398–404 | A as arithmetic, with a well-known real case. Confirmed in several sources |
| Percentiles of groups cannot be averaged | D3 Gevorderd | [OpenTelemetry](https://opentelemetry.io/blog/2023/why-histograms/) and [ClickHouse](https://clickhouse.com/resources/engineering/percentiles-vs-averages) documentation | A as mathematics; the sources are technical documentation |
| Finished cases alone make lead time look too short | D3 Werkkennis | None found that states it for order lead times | Logic only, shown with an example and not attributed to research |
| Measure what informs a decision; managers often measure the wrong things (S14) | D0 Basis, one line | Hubbard, *How to Measure Anything*, 3rd ed. (2014) | B/C. Confirmed in secondary sources. The value of information belongs to `perf.variation` |
| Works council consent for systems that *can* monitor staff | D0 Expert, one line plus link | Works Councils Act (WOR), article 27(1)(k) and (l) | Law. Confirmed in legal commentary; the official page did not load `[check]` |

**Could not confirm**
- How much downtime hand-written logs miss. Only suppliers of tracking software give percentages, and they cite no study. No lesson uses such a figure.
- The often quoted gain from cutting a failure-code list from 87 to 22. The study behind it is not named, so it is not used.
- Any controlled test of the collection advice in D0 (few fields, one-shift trial, showing results back), of the correction rules in D2 Expert, or of the checklist in D1 Gevorderd. All are taught as good practice, evidence C, and the lessons say so.
- The primary texts of the AIAG manual, the DMBOK and the ISO 8000 parts.

## 5. Practice-test blueprint

43 items for 16 lessons, all new, because no old bank items move here.

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| D0 Collecting data | 3 | 3 | 3 | 2 | 11 |
| D1 Can you trust the number? | 2 | 3 | 3 | 3 | 11 |
| D2 Where does the number come from? | 2 | 3 | 3 | 2 | 10 |
| D3 What one number hides | 3 | 3 | 3 | 2 | 11 |
| **Total** | 10 | 12 | 12 | 9 | 43 |

Ten Basis items, because the first level test needs them.

- **What it tests:** what to do with a doubtful number on site. Typical items: order the steps of a check, match a question to a summary, choose which source leads, pick the best reply to a manager.
- **Typical traps:** "the system says so", "more data fixes it", "every field is filled in, so it is right", "average the team percentages", "clean it in the report".
- **Rules:** no lesson question appears in the bank. At most 8 items are a `variant:` with every number changed. At least 80 percent are tap answers. At most two are basic one-step calculations, for example the share of checked records that were right.
- **Extra check:** the review compares the items with the banks of `pm.measure`, `eng.industry40` and `eng.itbasics`, because their subjects are close.
- **Charts:** about 8 of the 43 items, mostly in D3.
  - Choose: which picture of the cases answers "do we keep our promise?" (D3 Werkkennis).
  - Read: which of three dot patterns has the long tail (D3 Basis); did the parts or the mix change (D3 Gevorderd).
  - Repair: which figure must stand next to this total; where the break belongs on this line (D3).
  - Put together: which parts a chart needs so that open cases are not forgotten (D3 Werkkennis).
- `perf.data.blueprint.js` comes first. The module has no test until the bank and its review exist.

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

## 6. Pictures and films

**Films: none.** Nothing here needs motion. Records matched between two lists come closest, and a static picture shows that as clearly.

**Pictures per lesson, input for the drawing component.** "Exists" means one of today's six kinds draws it. "New" needs the chart drawing. The validator allows at most two pictures per lesson; panels in one picture count as one. Every value is made up, and every picture must be readable at 390 px.

| Lesson | Picture | What it must show |
|---|---|---|
| D0 `record` | table (exists) | one order line with its four fields filled in |
| D0 `routine` | table (exists) | a small sheet for one shift: machine, minutes, reason from a short list |
| D0 `method` | none | |
| D0 `burden` | none | |
| D1 `error` | dots, two panels, one line (new) | the true value as a line; in panel 1 all dots lie to one side, in panel 2 they lie on both sides |
| D1 `twoway` | table (exists) | the two directions: where you start, what you look up, what you can find |
| D1 `goodenough` | two points, each with a range, and one line (new) | 78 and 91, each a few points either way, against the limit of 90; only the second range crosses it. A table will do if ranges are not built |
| D1 `ratings` | paired bars (new) | up to six areas, each scored by two people; one scorer is higher everywhere |
| D2 `path` | flow (exists) | five steps from the floor to the board, with what can be lost at each |
| D2 `extract` | table (exists) | about eight rows with an empty, a double and an impossible value to find |
| D2 `reconcile` | grid (exists) | four piles: in both and equal, in both but different, only in A, only in B |
| D2 `corrections` | table (exists) | one correction with old value, new value, who, when and why, set out as rows |
| D3 `average` | dots, three panels on one scale (new) | bunched, long tail, two groups; the same average line in all three (values in section 2) |
| D3 `summary` | dots with two lines (new) | delivery times with the median and the promised time; the slowest case marked; open cases as outlined dots |
| D3 `mix` | 1 paired bars (new); 2 table (exists) | 1: small, large and total in two months: 90 to 95, 50 to 55, 82 to 71. 2: the number of jobs, 80 and 20 against 40 and 60 |
| D3 `blindspot` | line with a break (new) | twelve months; after month 6 another summary is used, so the line stops and starts again, with a label at the break |

**From the drawing this module needs:** dots in up to three panels on one shared scale, one or two labelled lines, filled and outlined dots, one marked dot, paired bars, a line with a labelled break, and, if cheap, a point with a range.

**Paintings:** none needed now.

## 7. Decisions (Merijn, 22 Dec 2026)

1. **Collecting data with a team:** added. The module has 16 lessons.
2. **Charts:** drawn in the lessons, and the practice test asks the learner to choose, read, repair and put together a chart, with tap answers.

**Settled in the review of 22 Dec, without a question to Merijn**
- A short checklist for judging a number is the last part of "Goed genoeg om op te sturen?".
- The topic on averages stays.

## 8. For the integrator

This proposal changes none of these.
- The subject design counts 12 lessons for `perf.data`; it is now 16, so the subject grows by one topic and four lessons.
- `perf.data` ships outside the migration waves. `perf.variation` links to `twoway`, `reconcile`, `mix` and `method`, so ship `perf.data` before wave 3. If it comes later, those places name the lesson without a link until then.
- D0 and D2 can be written without any new drawing. D1 and D3 need dots and paired bars.
- Ideas list: the checklist as a page that opens quickly during a visit.
