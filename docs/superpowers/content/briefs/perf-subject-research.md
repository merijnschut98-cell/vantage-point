# Performance management as a subject: research and proposal (Task 15, step 1)

Status: research only, 12 Dec 2026. No lesson content, no code. Next: Merijn's decisions (section 4), then an opus subject design (Task 15 step 2 and 3).
Learner: a junior Lean consultant who works among engineers and managers, mostly on a phone.

How to read the evidence flags: **A** = meta-analysis, field or lab experiments, or an ISO/industry standard. **B** = consistent peer-reviewed or expert-practice support, no strong test. **C** = practitioner books and case studies only. **?** = I could not check the primary text in this session; it is cited from knowledge and must be checked by the content agent before a lesson relies on it. "Checked" below means a web search this session returned a matching record, mostly secondary pages.

## 1. Ranked methods and practices

Ranking = value for this learner first, then strength of evidence. Hard = numbers and systems, soft = people.

| # | Method or practice | Kind | Why it matters for this learner | Evidence | Sources |
|---|---|---|---|---|---|
| 1 | Goal-setting theory: specific, difficult goals, acceptance, feedback, and its side effects | soft+hard | Every client engagement sets targets; knowing when a target helps and when it backfires is the core skill. | **A** for the core (decades of experiments); **B** for the side effects (lab studies and cases) | S1, S2, S3 |
| 2 | Variation and signal versus noise (Shewhart, Deming, Wheeler XmR) | hard | Stops managers asking "why was this week red?" about noise; the single biggest meeting fix. Engineers already know charts. | **A** as statistics; **B/C** for management-meeting outcomes | S4, S5, S6 |
| 3 | How measures change behaviour: Goodhart, Campbell, Kerr, gaming, "a fine is a price" | soft | Explains why good KPIs rot; a consultant must predict gaming before it happens. | **A** for Gneezy (field experiment); **B** for Campbell/Goodhart/Muller (argument plus cases) | S7, S8, S9, S10 |
| 4 | Leading and lagging indicators; input, output, outcome; KPI definitions and KPI trees | hard | The vocabulary of every performance conversation; the existing lessons teach it, the topic is thin. | **C** (practice; no controlled test found) | S11, S12, S13 |
| 5 | Decision-first measurement: start from the decision, then the number; value of information | hard | "Decisions drive dashboards." Keeps the learner from building 46-KPI boards. | **B** (Hubbard is argued with worked method; limited independent test) | S14 |
| 6 | Measurement system and data quality (gauge R&R, definitions, data quality dimensions, source of truth) | hard | Engineers will ask "can I trust the number?" A consultant who asks it first is credible. | **A** (AIAG MSA is an industry standard; ISO 8000 for data quality, ? not checked) | S15, S16 |
| 7 | Dashboard and chart design (perception research, data-ink, bullet graph, storytelling, IBCS notation) | hard | The learner will make and review boards on phones and A4s. | **A** for perception (Cleveland and McGill); **B** for Tufte, Few, Knaflic (expert opinion); IBCS is a published notation, now ISO 24896, promoted by its own institute, so flag possible vendor interest | S17, S18, S19, S20, S5b |
| 8 | Feedback and the performance conversation | soft | The learner delivers bad news to managers; feedback hurts as often as it helps. | **A** (Kluger and DeNisi: 607 effects, over one third lowered performance); conversation scripts are **B/C** | S21, S22, S23 |
| 9 | Review rhythm and daily management: tier meetings, boards, leader standard work, PDCA cycle | hard+soft | Where performance is actually managed week to week; the Lean consultant's home ground. | **C** (Mann, Rother; strong practice, no controlled test) | S24, S25 |
| 10 | Psychological safety and learning from red | soft | Without it, red is hidden and numbers are managed. | **A/B** (Edmondson 1999 field study; Google "Aristotle" reporting is secondary, treat as **C**) | S26 |
| 11 | Motivation, rewards and recognition (intrinsic motivation, progress principle, rater bias in appraisals) | soft | Pay-linked KPIs and ratings are where gaming starts. | **A/B** for Deci et al. (meta-analysis, still contested), Scullen et al. (large rating studies); **B** for Amabile (diary study, 238 people) | S27, S28, S29 |
| 12 | Hoshin kanri and catchball | hard+soft | Lean's own way to cascade goals; the learner meets it at Lean clients. Already a lesson. | **C** | S30 |
| 13 | Balanced scorecard and strategy maps | hard | The standard multi-perspective frame; the learner will meet it. | **B/C**: widely used, evidence for strategy maps is mixed and critics exist | S11, S31 |
| 14 | Management by objectives (MBO) | hard+soft | Parent of OKR and OGSM; knowing it explains both. | **B**: a meta-analysis reports gains in 68 of 70 studies, larger with top-management commitment (? primary not read, secondary summary only; likely publication bias) | S32, S33 |
| 15 | The 4 Disciplines of Execution (focus, lead measures, scoreboard, cadence) | hard+soft | A simple team-level cascade and a clean lead-measure idea. | **C**; I found no independent evaluation | S34 |
| 16 | OKR | hard | Clients ask for it by name. | **C**; I found no controlled study. A 2023 Microsoft survey of 4,000+ engineers is descriptive only | S35, S36 |
| 17 | OGSM | hard | Merijn named it; Dutch clients use it. | **C**, weakest: origin disputed (Procter & Gamble and post-war Japan both claimed), no peer-reviewed source found | S37 |

Added by the research (Merijn said "more of what I forgot"): rows 5 (decision-first and value of information), 6 (data quality), 10 (psychological safety), 11 (motivation and appraisal bias), and under row 3 the "fine is a price" finding. Dropped as separate topics: Kano and "voice of the customer" (belongs to Quality), SMART (kept, but only as one lesson, see map), 360-feedback tools (thin evidence, plus rater bias covered in row 11).

Honest note on strength: the three frameworks Merijn named first (OGSM, OKR, 4DX) have the weakest evidence. The proposal teaches them, but at Basis and Werkkennis as "what clients ask for and how to run it", and gives the evidence-backed theory (goal-setting, variation, behaviour) the Gevorderd and Expert weight.

## 2. Proposed subject structure

**Subject:** Performance management (nl: Prestatiemanagement), id suggestion `perf`, a fourth subject. Three fields, eight modules, 27 topics, 108 lessons (16 exist, 92 new). It is large; section 4 offers a smaller set.

Level meaning (design addendum 3): Basis = what it is, the words, one worked example. Werkkennis = what you do with it, simple numbers. Gevorderd = what you decide, trade-offs and exceptions. Expert = what a senior weighs (people, risk, governance, the organisation) and the questions that make you credible. Tools and methods: Basis names the options, Werkkennis runs one, Gevorderd chooses between them, Expert adapts them to the organisation and to what goes wrong.

Level lines below are one-liners. **(old)** = an existing lesson, already written; the new ones are to be written.

### Field A: Direction and indicators

**Module perf.goals: Goals and targets** (sources S1, S2, S11, S30, S32 to S37)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| G1 Strategy on one page (OGSM) | What O, G, S and M are; one filled example | Fill an OGSM for a plant: write measurable goals and link each strategy to a measure | Choose: OGSM or strategy map or A3; what fits a 50-person team versus a business unit | Where one-pagers fail: strategies that are just activities, goals nobody owns; questions to test a client's page |
| G2 Cascading and catchball | What a cascade is; "line of sight" from plant goal to a team | Run a cascade with the 4DX shape: one wildly important goal, lead measures, scoreboard | **hoshin** (old): three to five breakthrough goals and catchball | Cascade versus local ownership: when a cascade removes ownership, how to reconcile conflicting goals between functions |
| G3 A goal people reach | **smart** (old): the shape of a goal, and its limits | **targets** (old): goal-setting theory (specific, difficult, accepted, feedback) | What stretch does: learning goals versus performance goals, risk and side effects, goal overload (S2) | **deming** (old): a goal without a method, and what the system allows |
| G4 Choosing a framework | One line each: MBO, OKR, OGSM, balanced scorecard, hoshin, 4DX; where each came from | Run a small OKR set; what a good key result looks like | Choose for a situation; how to combine (OKR on top of KPIs) | Adapt to the organisation: when it is theatre, how to retire a framework, what evidence there is and is not |

**Module perf.kpis: Indicators that steer** (S11 to S14)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| K1 The few that matter | **kpis** (old): a KPI is a number someone acts on; lead and lag | Choose the vital few for a team; retire a number | Basket of linked indicators (output with quality, speed with safety); the balanced scorecard perspectives | Pruning an inherited 46-KPI board politically: who loses what, what to ask first |
| K2 Leading, lagging; input, output, outcome | The words with plant examples | Sort a real list; find a lead measure for a lag | Choose lead measures that the team controls and that really predict; test the link with data | When a "leading" measure is just an activity count; outcomes you cannot measure in time; honest uncertainty |
| K3 From goal to indicators | A driver tree in one picture | **tree** (old): build a KPI tree down to weekly numbers | Balanced scorecard and its links as hypotheses | **strategymap** (old): testing the arrows |
| K4 Defining an indicator | A number without a definition is an opinion; example of two answers to "late" | **kpicard** (old): the KPI card | Changing a definition: comparability, versions, history | A KPI dictionary and who owns it; what a senior checks before a number goes to the board |

### Field B: Data and decisions

**Module perf.data: Measurement and data quality** (S14, S15, S16)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| D1 Can you trust the measurement? | Measurement error exists; accuracy, repeatability in plain words | Read a gauge R&R result (percent of tolerance, percent of variation); one-step only | Decide when the measurement system is too weak to steer on; fix or replace | Measurement for non-physical things (counts, ratings, surveys); what to ask an engineer about their gauges |
| D2 Data quality and source of truth | The dimensions: right, complete, on time, consistent | Check a data set against them with a short checklist | Manual versus automatic collection; reconciling two systems; lineage | Data ownership and governance; who may change a number; consultants' data ethics and access |
| D3 Averages, percentiles, shapes | Mean versus median in one example | Report a percentile next to the average (**pm.measure.metrics** stays in Projects; this topic links to it) | Skewed data and tails; what one number hides | Choosing what a board sees: the number that hides the tail, and the question to ask |

**Module perf.variation: Variation and decisions** (S4, S5, S6, S14; links to eng.quality and eng.spc, which stay)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| V1 Signal and noise | Common versus special cause; a run chart | Draw an XmR chart by hand; the three simple signal rules | **signals** (old): ask "is there a signal?" instead of "why red?" | Wheeler's case against false alarm myths; running a meeting culture shift without shaming |
| V2 Comparisons and small numbers | Ranking two teams on one week is unfair | Regression to the mean in one example | Rates on small counts; league tables and when to compare | Year-on-year and budget comparisons the board makes; how to challenge a bad comparison politely |
| V3 Deciding under uncertainty | Why you decide with imperfect numbers | Value of information: how much is another measurement worth | Decide, measure or wait; thresholds | Risk appetite and reversibility: which decisions justify more data |

**Module perf.dashboards: Dashboards and decisions** (S5b, S17 to S20; links to eng.industry40.kpi, pm.run.status, pm.portfolio.boardroom)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| B1 Decisions first | Who decides what, with which number | Turn a decision list into three questions, then the numbers | Cut a dashboard to what changes a decision; one screen versus a drill-down | Dashboard politics: owners, audiences, what happens when the board asks for 30 more KPIs |
| B2 Choosing the chart | Bars, lines, tables: what each is for | Position beats angle; no gauges and 3D (Cleveland and McGill) | Bullet graph, small multiples, sparklines | Charts that mislead (axes, scale, selection); how to review a client's chart |
| B3 One notation: plan, actual, variance | Show actual, plan and last year consistently | IBCS ideas: same scale for compared charts, colour carries meaning, variance bars | Choosing a notation standard for a company; mobile-sized versions | Adopting a standard across a company: cost, tools, resistance; limits of any standard |
| B4 The board and the one-minute read | What a team board shows | **board** (old): a board that steers in one minute, with actions at red | Physical or digital; phone view; keeping the board alive | Storytelling to executives with the same data; link to the A4 for the board |

### Field C: Rhythm and people

**Module perf.rhythm: Review rhythm and daily management** (S24, S25)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| R1 The rhythm of reviews | Daily, weekly, monthly, quarterly: what each is for | **rhythm** (old): a chain of short meetings with the same definitions | The PDCA review cycle; closing actions, not listing them | Aligning with budget and S&OP; the cost of meetings and when to cancel one |
| R2 Daily management and tiers | The stand-up at the board; tier 1 to 3 | Run a tier meeting; leader standard work | Escalation design; what a tier should not discuss (links to pm.run.tiers and pm.land.tiered, which stay) | Introducing tiers where leaders resist; sustaining it after the consultant leaves |
| R3 The monthly and quarterly review | What a monthly review decides | **monthly** (old): trends, bowling chart, exceptions | Linking monthly review to targets and budget re-forecast | The business review as a governance tool; the A3 and decision log |

**Module perf.behaviour: Behaviour and incentives** (S7 to S10, S26 to S29)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| H1 Gaming and Goodhart | What happens when a measure becomes a target | **gaming** (old): how people move the number | **campbell** (old): measure to learn versus to judge | Redesign a measure set against gaming; what to say to a client who wants a league table |
| H2 Incentives and pay | Rewards change behaviour, not always as meant (day care study) | Link of pay to measures: what to avoid | Intrinsic versus extrinsic motivation; recognition | Pay design with HR and works council (Dutch context); questions to ask |
| H3 Motivation and safety | Why red numbers get hidden | Psychological safety: the leader's first reaction (links to **coach** below) | Small wins and visible progress | Building a learning climate in a blame culture; what a consultant can and cannot change |

**Module perf.conversation: The conversations** (S21 to S23, S26)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| C1 The performance conversation | What it is and is not | **dialogue** (old): facts, cause, agreement | Difficult cases: no cause found, performance and person | Conversations between levels; confidentiality and HR boundaries |
| C2 Feedback and coaching | Feedback targets the task, not the person (Kluger and DeNisi) | Give feedback in four lines; ask, do not tell | Feedback that is received: timing, setting; when feedback hurts | **coach** (old): coaching the leader in the meeting |
| C3 Accountability and ownership | Owner, deadline, what done means | Making an owner real: who agreed, who can act | Shared goals and unclear owners; escalation | Accountability without blame; culture and the consultant's own accountability |

Overlap with `pm.lead.feedback` (stays): C2 Basis and Werkkennis must not repeat it; the content brief cross-links.

Topics where the four levels were hard to separate: D3 and V3 are thinner than the rest and could merge into one topic if Merijn wants fewer lessons. H3 level 1 and 2 are close and need a clear split.

## 3. Mapping

### 3a. Every pm.perform lesson id

Module ids: the new modules are `perf.*`. The id prefix decides the module today: `moduleOf(id)` in `src/content/courses/index.js` takes the first two parts of a lesson id, so `pm.perform.kpis` can only belong to module `pm.perform`. See decision 5.

| Lesson id | Today (topic, level) | New module | New topic | New level |
|---|---|---|---|---|
| pm.perform.kpis | indicators, 1 | perf.kpis | K1 | 1 Basis |
| pm.perform.tree | indicators, 2 | perf.kpis | K3 | 2 Werkkennis |
| pm.perform.kpicard | indicators, 3 | perf.kpis | K4 | 2 Werkkennis (was 3: the card is a how-to, so level 2; migration test must handle it) |
| pm.perform.strategymap | indicators, 4 | perf.kpis | K3 | 4 Expert |
| pm.perform.smart | targets, 1 | perf.goals | G3 | 1 Basis |
| pm.perform.targets | targets, 2 | perf.goals | G3 | 2 Werkkennis |
| pm.perform.hoshin | targets, 3 | perf.goals | G2 | 3 Gevorderd |
| pm.perform.deming | targets, 4 | perf.goals | G3 | 4 Expert |
| pm.perform.dialogue | behaviour, 1 | perf.conversation | C1 | 2 Werkkennis (was 1) |
| pm.perform.gaming | behaviour, 2 | perf.behaviour | H1 | 2 Werkkennis |
| pm.perform.campbell | behaviour, 3 | perf.behaviour | H1 | 3 Gevorderd |
| pm.perform.coach | behaviour, 4 | perf.conversation | C2 | 4 Expert |
| pm.perform.board | rhythm, 1 | perf.dashboards | B4 | 2 Werkkennis (was 1) |
| pm.perform.rhythm | rhythm, 2 | perf.rhythm | R1 | 2 Werkkennis |
| pm.perform.monthly | rhythm, 3 | perf.rhythm | R3 | 2 Werkkennis (was 3) |
| pm.perform.signals | rhythm, 4 | perf.variation | V1 | 3 Gevorderd (was 4) |

Six lessons change level (kpicard, dialogue, board, monthly, signals, and dialogue/board gain new Basis lessons beneath them). Their level numbers differ from today, so a learner may see a lesson locked or unlocked differently; the migration test of Task 15 step 3 covers this. All 16 ids are kept; no id is lost; every lesson sits in exactly one topic at one level.

### 3b. Performance lessons in other modules

| Lesson id | Proposal | Reason |
|---|---|---|
| pm.run.earned | stay | Project control (EVM); cross-link from perf.kpis K2 as an example of a lag/lead pair |
| pm.run.status | stay | Project RAG status; cross-link from B1 and B4 |
| pm.run.tiers, pm.land.tiered | stay (both); content brief for R2 cross-links and does not repeat them | They overlap with each other already; merging them is a separate decision (decision 4 offers it) |
| pm.land.benefits, pm.portfolio.benefits, pm.portfolio.benefitsmap, pm.portfolio.tracking | stay | Benefits realisation belongs to project and portfolio steering; K2 (outcome) cross-links |
| pm.land.standardwork | stay | Lean process lesson; R2 leader standard work cross-links |
| pm.measure.metrics | stay | Main measure with counter-measures and percentiles; D3 links |
| pm.plan.control | stay | Baseline and tolerances in a project |
| pm.portfolio.boardroom | stay | The A4 for the board; B4 Expert links |
| pm.close.runchart, pm.close.report | stay | Project closing material |
| pm.agile.flowmetrics, pm.devops.measure, pm.devops.metricsuse | stay | Domain metrics in agile and DevOps |
| pm.lead.feedback, pm.lead.kata | stay | Leadership topics; C2 avoids repeating feedback |
| eng.flow.oee, eng.flow.oeecase | stay | The engineering KPI; used as an example in K2 |
| eng.maintenance.kpiset, eng.maintenance.metrics | stay | Domain KPIs; K1 example |
| eng.industry40.kpi | merge candidate | It teaches dashboard design in Industry 4.0. Keep the id; after B1 and B2 exist, shorten it to the plant-specific part and point to the subject |
| eng.quality.variation, eng.quality.spc, eng.quality.chartchoice, eng.spc.charts, eng.spc.msa | stay | The technical, shop-floor way (construction of charts, gauges); perf teaches management reading and links to them. D1 must not repeat eng.spc.msa |

Rule: no lesson id leaves its module (a move would change `moduleOf`); only `pm.perform.*` ids are redistributed and that needs the design in decision 5.

## 4. Open decisions for Merijn

Asked as multiple choice, each with a recommendation. Answer by letter.

1. **Subject name**
   a. Prestatiemanagement / Performance management (recommended: the plain term clients use, matches `pm.perform` history)
   b. Sturen op prestaties / Steering on performance (the old module name)
   c. Prestaties sturen en meten / Measuring and steering performance
2. **Module set and order** (eight modules proposed)
   a. All eight, in this order: Goals, Indicators, Data, Variation, Dashboards, Rhythm, Behaviour, Conversations (recommended: it follows the learner from "what do we want" through "what do we see" to "how do we act with people"; 108 lessons over time)
   b. Six: merge Data into Variation, merge Behaviour and Conversations (about 80 lessons, quicker to finish)
   c. Four: Goals and indicators, Data and dashboards, Variation and rhythm, People (about 55 lessons, each module fatter)
3. **First module to build**
   a. Indicators that steer, `perf.kpis` (recommended: four existing lessons, the foundation every other module refers to, only 12 new lessons)
   b. Dashboards and decisions (the biggest gap and the one clients ask about; 15 new lessons)
   c. Variation and decisions (the highest-value idea; engineers know the charts, so quick to review)
   Whichever first, the migration (rehoming the 16 old ids) happens in the same step, not later.
4. **What moves out of other modules**
   a. Nothing moves; the engineering and project lessons stay, with cross-links; only `eng.industry40.kpi` is shortened later (recommended: it keeps progress and avoids breaking `moduleOf`)
   b. As (a), and also merge `pm.run.tiers` and `pm.land.tiered` into one, with the other turned into a pointer
   c. Move the benefits lessons (`pm.land.benefits`, `pm.portfolio.*`) into the subject as a ninth module (needs new ids or a lookup)
5. **How the 16 old ids join the new modules** (this decides how the app finds a lesson's module, so it is a design-step choice, but it needs your preference)
   a. Replace the prefix rule by a lookup table lesson to module, with the old ids kept as they are (recommended: nothing is renamed, progress and review boxes keep working, the opus design checks sync and storage)
   b. Keep `pm.perform` as one big module with the 16 old lessons plus a few new ones; only the new modules get `perf.*` ids (least risk, but the old four-topic structure stays and the subject looks half-built)
   c. Give the old lessons new ids and write a one-time state migration (cleanest names, highest data risk)
6. **Weight of the named frameworks** (OGSM, OKR, 4DX have the weakest evidence)
   a. Teach them at Basis and Werkkennis as "what clients ask for", with the evidence note, theory at the higher levels (recommended)
   b. Give each its own topic at all four levels
   c. Leave OKR and 4DX to one comparison topic and drop OGSM as separate content

## 5. Sources

Checked = a search this session returned a matching record. ? = cited from knowledge, primary text and exact details to be verified by the content agent. 38 entries (S1 to S37 plus S5b): about 25 checked by search (several only through secondary pages), 13 not checked.

S1 Locke, E. A., and Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: a 35-year odyssey. American Psychologist 57(9), 705-717. Checked.
S2 Ordóñez, L. D., Schweitzer, M. E., Galinsky, A. D., and Bazerman, M. H. (2009). Goals gone wild: the systematic side effects of overprescribing goal setting. Academy of Management Perspectives 23(1), 6-16. Checked.
S3 Latham, G. P., and Locke, E. A. (2006). Enhancing the benefits and overcoming the pitfalls of goal setting. Organizational Dynamics 35(4). ?
S4 Wheeler, D. J. (2000). Understanding Variation: The Key to Managing Chaos (2nd ed.), SPC Press; and Wheeler's Quality Digest columns on XmR charts (qualitydigest.com). Checked (columns); book ?.
S5 Deming, W. E. (1986) Out of the Crisis; (1993) The New Economics. Partly checked (red bead experiment mentioned only in passing).
S5b IBCS Association, International Business Communication Standards, version 2.0 (ibcs.com); the notation part aligns with ISO 24896. Checked (the seven SUCCESS rules: Say, Unify, Condense, Check, Express, Simplify, Structure; 2.0 restructures them into Notation and Composition).
S6 Shewhart, W. A. (1931) Economic Control of Quality of Manufactured Product. ?
S7 Gneezy, U., and Rustichini, A. (2000). A fine is a price. Journal of Legal Studies 29(1), 1-17. Checked.
S8 Campbell, D. T. (1979). Assessing the impact of planned social change. Evaluation and Program Planning 2. Checked (exact title not confirmed), with Goodhart, C. (1975), and Strathern, M. (1997), "Improving ratings: audit in the British university system", European Review. Checked secondary.
S9 Kerr, S. (1975). On the folly of rewarding A, while hoping for B. Academy of Management Journal 18(4). ?
S10 Muller, J. Z. (2018). The Tyranny of Metrics. Princeton University Press. Checked secondary.
S11 Kaplan, R. S., and Norton, D. P. (1992). The balanced scorecard: measures that drive performance. Harvard Business Review; and (2004) Strategy Maps. Critique: Lueg (2015) and Modell (2012) on strategy maps. Checked secondary.
S12 Parmenter, D. (2015). Key Performance Indicators (3rd ed.), Wiley. Search returned nothing; ?
S13 Neely, A., Gregory, M., and Platts, K. (1995). Performance measurement system design. International Journal of Operations and Production Management. ?
S14 Hubbard, D. W. (2014). How to Measure Anything (3rd ed.), Wiley (expected value of information, "measurement inversion"). Checked.
S15 AIAG (2010). Measurement Systems Analysis Reference Manual (4th ed.). Checked (acceptance rule of thumb under 10 percent, 10 to 30, over 30 is from secondary pages; verify against the manual).
S16 ISO 8000 (data quality) and DAMA-DMBOK data quality dimensions. ?
S17 Cleveland, W. S., and McGill, R. (1984). Graphical perception. Journal of the American Statistical Association 79. Checked.
S18 Tufte, E. R. (1983). The Visual Display of Quantitative Information. Checked; Few's critique of chartjunk noted.
S19 Few, S. (2006/2013). Information Dashboard Design; bullet graph specification (Perceptual Edge). Checked.
S20 Knaflic, C. N. (2015). Storytelling with Data, Wiley. Search returned nothing; ?
S21 Kluger, A. N., and DeNisi, A. (1996). The effects of feedback interventions on performance. Psychological Bulletin 119, 254-284. Checked.
S22 Stone, D., Patton, B., and Heen, S. (1999). Difficult Conversations. Penguin. ?
S23 Scullen, S. E., Mount, M. K., and Goff, M. (2000). Understanding the latent structure of job performance ratings. Journal of Applied Psychology 85. Checked (idiosyncratic rater effects 53 to 62 percent of variance; later work disputes the reading).
S24 Mann, D. (2014). Creating a Lean Culture (3rd ed.), CRC Press. Checked (leader standard work).
S25 Rother, M. (2009). Toyota Kata. McGraw-Hill. ?
S26 Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly 44. Checked secondary (Google Aristotle only via secondary pages).
S27 Deci, E. L., Koestner, R., and Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. Psychological Bulletin 125. Checked (contested; Cameron and Pierce 1994 disagree).
S28 Amabile, T., and Kramer, S. (2011). The Progress Principle. Harvard Business Review Press. Checked (diary study of 238 people at seven companies).
S29 Pink, D. (2009). Drive. Not checked, popular summary, evidence only via S27; not recommended as lesson source.
S30 Jackson, T. L. (2006). Hoshin Kanri for the Lean Enterprise. Productivity Press; Akao, Y. (1991) Hoshin Kanri. ?
S31 Kaplan and Norton, see S11; Hoque, Z. (2014), 20 years of studies on the balanced scorecard. Checked as a search result only.
S32 Drucker, P. (1954). The Practice of Management (MBO). ?
S33 Rodgers, R., and Hunter, J. E. (1991). Impact of management by objectives on organizational productivity. Journal of Applied Psychology 76. Checked secondary (68 of 70 studies positive; primary not read).
S34 McChesney, C., Covey, S., and Huling, J. (2012). The 4 Disciplines of Execution. Free Press. ? (no independent evaluation found)
S35 Doerr, J. (2018). Measure What Matters. Portfolio. Checked as a practitioner book.
S36 Microsoft study on OKRs in software teams, arXiv 2311.00236 (47 interviews, survey of 4,000+ engineers); descriptive only. Checked.
S37 OGSM: no primary source found; Wikipedia and consultancy pages disagree on origin (Procter & Gamble, post-war Japan). Checked; treat all OGSM claims as C.
