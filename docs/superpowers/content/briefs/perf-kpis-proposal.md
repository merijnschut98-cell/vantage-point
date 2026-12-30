# perf.kpis "Indicators that steer" (Indicatoren die sturen): module proposal

Written 18 Dec 2026. This is the proposal CLAUDE.md asks for before any lesson is written: per topic, what each of the four levels teaches. No lesson content and no code.

**Fixed by Merijn (18 Dec):** subject Prestatiemanagement, tab "Prestaties" (D1); all eight modules (D2); `perf.kpis` first (D3); other modules stay, cross-links only (D4); old `pm.perform` medal and scores kept in the data only (D8); calculations as Engineering (D9): at most one basic one-step item per lesson and two per bank, numbers are read and judged, not computed.
**Still open, and this proposal does not depend on them:** how the 16 old ids join (D5), whether OGSM, OKR and 4DX get a topic each (D6), and when the subject opens (D7). Old lessons are named by their current id. Under any D5 answer each lands in the topic and level given here; under D7 = "when module 1 is done" the four of them simply stay in `pm.perform` until this module is complete and then move together.

**Read for this proposal:** CLAUDE.md; the subject design `docs/superpowers/specs/2026-12-13-perf-subject-design.md` (1, 3, 4, 5); the research `perf-subject-research.md` (`perf.kpis` and table 3a); addendum 3 of `2026-11-13-v17-big-picture-design.md`; `src/content/courses/pm/perform.nl.js` (the four lessons that move); `pm/run.nl.js` (micro parts, why, simpler); the bank `banks/pm.perform.*`; the earlier proposal `docs/superpowers/plans/2026-11-21-dmaic-proposal.md`.

**Levels (addendum 3).** Basis assumes nothing: what it is, the words, a worked example. Werkkennis: what you do with it, simple numbers. Gevorderd: what you decide, trade-offs and exceptions, a faded example. Expert: what a senior weighs (people, risk, governance, the organisation) and the questions that make you credible.

## 1. Purpose

The learner sits with plant managers and engineers who already have too many numbers. This module teaches him to tell a number someone acts on from a number that is only reported, to find the few indicators that steer a team, to link them to a goal, and to define each one so that nobody argues about it in the meeting. It is the base the other seven modules refer to: goals (`perf.goals`) end in indicators, and data, variation, dashboards and rhythm all work on the indicators chosen here.

## 2. Topics and levels

Four topics, 16 lessons: 4 old (reworked to their level, ids kept as they are today), 12 new. New lesson ids are proposals (`perf.kpis.<slug>`) and become fixed once written. Every lesson has 3 to 8 micro parts; each part has one or two teach blocks, a why under each, a "Snap ik niet" simpler text, and its own XP. Thread cases, as in the old lessons: a grid operator (connections, outages, field crews) and a parts manufacturer (press line, deliveries), with one maintenance or office case per topic for variety.

**What changes in the four old lessons.** Today `pm.perform.kpis` teaches nearly the whole module in five blocks: what a KPI is, lead and lag, the written definition, paired indicators and the balanced scorecard. Each of those now has its own place, so the Basis lesson keeps the core and leaves the rest to one line plus a pointer. Its pinned recall questions (a lead indicator for delivery reliability, what makes a number a KPI, why output is paired with quality, one percentage) all stay valid. `pm.perform.kpicard` moves from level 3 to level 2 (Werkkennis). The other three keep their level.

### K1. De paar die tellen / The few that matter (`few`)

| Level | Lesson (nl / en) | What it teaches that the level below does not | Old lesson | Micro parts | Picture or film |
|---|---|---|---|---|---|
| Basis | *Een paar indicatoren die sturen* / *A few indicators that steer* | A KPI is a number someone acts on; a number nobody acts on is a reporting number. Why a team steers on about three to seven numbers [check]. Lead and lag, and pairing, named in one line each, taught in K2 and below. Worked example: delivery reliability as the one plant KPI. | `pm.perform.kpis`, reworked (trimmed; definition, scorecard and standardising move out) | 1 Rapporteren of sturen · 2 Waarom maar een paar · 3 Voor en achter, kort · 4 Een cijfer bewaakt het andere | none |
| Werkkennis | *Kiezen en schrappen* / *Choosing and retiring numbers* (`perf.kpis.choose`) | Choose the few for one team from a long list with three tests: can this team move it this week, does it change a decision, does someone own it. Retire a number: to the report, or gone. Tap-sort a list of 12 into steer, report, drop. | new | 1 Drie toetsen per cijfer · 2 Van twaalf naar vijf · 3 Een cijfer met pensioen sturen · 4 Wie zegt nee, en waarom | none |
| Gevorderd | *Een set die zichzelf bewaakt* / *A set that guards itself* (`perf.kpis.basket`) | Decide the set, not the number: each push number gets a guard (output with quality, speed with safety, cost with service). Different sets per level (director, plant, team) that still connect. Trade-off: one standard set for every team (comparable) against a local set (owned, movable). Faded example. Links `pm.measure.metrics` (balancing measures in a project) without repeating it. | new (takes the standardising block from `pm.perform.kpis`) | 1 Elk duwcijfer een bewaker · 2 Een set per niveau · 3 Standaard of lokaal · 4 Hoe je een set toetst | static picture: one director number above three team sets |
| Expert | *Een geërfd bord van 46 cijfers* / *An inherited board of 46 numbers* (`perf.kpis.prune`) | Pruning is political: every number has an owner who loses visibility. What a senior weighs and asks first: "When this went red last time, what did someone do?", who must agree before a number leaves, keep it in the report for one quarter, and what to do when the director wants all of them back. Faded example: 46 to 9. | new | 1 Waarom borden groeien · 2 De vraag bij elk cijfer · 3 Wie verliest wat · 4 Schrappen zonder ruzie · 5 Als de directie terug wil | none |

### K2. Voorlopend en achterlopend / Leading and lagging (`lead`)

| Level | Lesson (nl / en) | What it teaches that the level below does not | Old lesson | Micro parts | Picture or film |
|---|---|---|---|---|---|
| Basis | *Van inzet tot effect* / *From input to outcome* (`perf.kpis.chain`) | The chain words: input, activity, output, outcome, each with a plant and a grid example. Leading and lagging are positions in that chain, so a number leads the one after it and lags the one before it. Worked example: crews planned, jobs done, connections live, customers satisfied. | new | 1 Vier woorden in een keten · 2 Voor of achter is een plek · 3 Een voorbeeld van begin tot eind | static picture: the four-step chain with arrows |
| Werkkennis | *Een voorlopend cijfer vinden* / *Finding a leading number* (`perf.kpis.findlead`) | Sort a real list into the chain (order and match taps). For a given lagging result, find a leading number the team can move this week: material ready two days before start, preventive maintenance on time, age of open work. One simple read: last month's share, compared with the week before. | new | 1 Een lijst sorteren · 2 Terugwerken vanaf het resultaat · 3 Wat het team deze week kan · 4 Een voorlopend cijfer opschrijven | none |
| Gevorderd | *Voorspelt het echt?* / *Does it really predict?* (`perf.kpis.predict`) | Decide which leading number to keep: it must be in the team's hands and must really move the result. Test the link with data the team already has: put the leading line next to the lagging one over weeks, with the expected delay, and read whether they move together. Exceptions: a long delay, two causes at once, a result that stays green anyway. Read, not computed. Faded example. | new | 1 Twee eisen aan een voorlopend cijfer · 2 Twee lijnen naast elkaar · 3 De vertraging · 4 Als de lijnen niet samen bewegen | static picture: two weekly lines, the result following after a few weeks (no film: a static chart shows the delay as clearly) |
| Expert | *Activiteit is nog geen voorspeller* / *Activity is not yet a predictor* | When a "leading" number is just an activity count (toolbox talks held, audits done) that people learn to fill. Outcomes you cannot measure in time (safety, customer loyalty, a grid that holds in ten years) and what to say honestly about them. The lead-measure idea of 4DX named as practitioner advice, evidence level C [check]. Questions a senior asks: "What would have to be true for this to move the result?" | new | 1 Tellen wat er gedaan is · 2 Uitkomsten die te traag zijn · 3 Eerlijk over onzekerheid · 4 De vragen die je stelt | none |

Under any D6 answer: 4DX gets one line here (the lead-measure idea). If D6 gives 4DX its own topic in `perf.goals`, this line becomes a cross-link.

### K3. Van doel naar indicatoren / From goal to indicators (`tree`)

| Level | Lesson (nl / en) | What it teaches that the level below does not | Old lesson | Micro parts | Picture or film |
|---|---|---|---|---|---|
| Basis | *Een driverboom in één plaatje* / *A driver tree in one picture* (`perf.kpis.drivers`) | What a driver tree is: a result at the top, and under it the question "what does this depend on?", step by step. The words result, driver, branch. Worked example: lead time of a new connection split into its steps. No numbers yet. | new | 1 Bovenaan een resultaat · 2 Waar hangt dit van af? · 3 Een boom lezen | static picture: a three-level driver tree |
| Werkkennis | *Van strategie naar de cijfers van een team* / *From strategy to a team's numbers* | Build a tree down to numbers a team can move weekly. Calculation tree against logic tree. An owner per branch; check a branch with data before trusting it; stop where a team can act. Cascading named in one line, taught in `perf.goals` (G2). | `pm.perform.tree`, reworked (split; two calculation recall items, see open point 1) | 1 Tot een team kan handelen · 2 Rekenboom of logische boom · 3 Een eigenaar per tak · 4 Een tak toetsen · 5 Waar je stopt | static picture: the press-line calculation tree (four factors) |
| Gevorderd | *De balanced scorecard* / *The balanced scorecard* (`perf.kpis.scorecard`) | Decide whether the set is balanced: Kaplan and Norton's four perspectives (financial, customer, internal process, learning and growth). What a tree misses (the slow, non-financial side) and the scorecard adds; tree or scorecard or both for a given client. Trade-off: about 20 to 25 measures for a business unit [check] against a few for a team. Faded example. | new (takes the scorecard block from `pm.perform.kpis`) | 1 Vier invalshoeken · 2 Wat de boom mist · 3 Boom, scorecard of allebei · 4 Hoeveel maatstaven op welk niveau | static picture: the four perspectives around one goal |
| Expert | *Strategiekaarten en de verbanden toetsen* / *Strategy maps and testing the links* | Every arrow is a hypothesis; Nørreklit's critique (logic is not cause, the delay is ignored) [check]; testing an arrow with a delay; the map as a pruning tool (orphan numbers, gaps, doubles). What a senior says when a director wants a map "with every department on it". | `pm.perform.strategymap`, reworked (scorecard intro shortened to a recap of the Gevorderd lesson; one recall item, see open point 1) | 1 Een pijl is een gok · 2 De kritiek · 3 Een pijl toetsen · 4 Opruimen met de kaart · 5 Als iedereen een vak wil | static picture: a four-row strategy map with one arrow marked "untested" |

### K4. Een indicator definiëren / Defining an indicator (`define`)

| Level | Lesson (nl / en) | What it teaches that the level below does not | Old lesson | Micro parts | Picture or film |
|---|---|---|---|---|---|
| Basis | *Een cijfer zonder definitie is een mening* / *A number without a definition is an opinion* (`perf.kpis.meaning`) | Why two honest people measure the same week and get two numbers. The four questions of a definition: what counts, how you count, when, from which source. Worked example: three answers to "late" (asked date, first confirmed date, latest new promise). | new (takes the "on time" opening of `pm.perform.kpicard`) | 1 Twee mensen, twee cijfers · 2 Vier vragen · 3 Wat "te laat" betekent | none |
| Werkkennis | *Een KPI definiëren zodat niemand discussieert* / *Defining a KPI so nobody argues* | Fill a KPI card: name and decision it serves, formula, in and out, source, frequency, owner, target and action limit, direction. Numerator and denominator move a ratio while the work stays the same. Put a percentile next to an average. Record a definition change on the card and mark the break on the chart. | `pm.perform.kpicard`, moved from level 3 to level 2 and reworked (OEE detail becomes a link to `eng.flow`) | 1 De kaart, veld voor veld · 2 Teller en noemer · 3 Het gemiddelde en de staart · 4 Een breuk in de reeks | static picture: a filled KPI card |
| Gevorderd | *Een definitie veranderen* / *Changing a definition* (`perf.kpis.change`) | Decide whether to change a definition at all: what you gain against the history you lose. Ways to keep a series readable: run old and new side by side for a period, restate the history, or start a new series. Comparing plants that use different rules. A new ERP or a new dashboard as the usual silent cause. Faded example. | new | 1 Wat een wijziging kost · 2 Twee definities naast elkaar · 3 De geschiedenis herschrijven of niet · 4 Fabrieken vergelijken · 5 Het nieuwe systeem | none |
| Expert | *Wie is eigenaar van de definitie?* / *Who owns the definition?* (`perf.kpis.dictionary`) | A KPI dictionary for a company and who may change an entry. Group definition against local variant. What a senior checks before a number goes to the board (definition, source, version, owner, one sentence on what it hides). One example from Merijn's own work: one shared definition of a measure in a Power BI semantic model instead of one per report (see open point 3). | new (takes the group-or-local block of `pm.perform.kpicard`) | 1 Een woordenboek van cijfers · 2 Wie mag wijzigen · 3 Groep of lokaal · 4 De check voor de directie | none |

**Level checks the review must make.** K1 Basis and K2 Basis both touch lead and lag: K1 only names it, K2 teaches it as positions in a chain. K3 Gevorderd teaches the scorecard; K3 Expert must not re-teach it, only recap it in one block. K4 Werkkennis keeps the break in the series as a card rule (a pinned recall item asks about it); K4 Gevorderd teaches how to decide and carry the change. K1 Gevorderd must not repeat `pm.measure.metrics`.

**Films.** None. Nothing here moves or is spatial in a way text and a static picture cannot show (film triage, 6 Dec). Static pictures: eight candidates above (chain, sets per level, two lines with a delay, driver tree, calculation tree, four perspectives, strategy map, KPI card). Paintings or figures are requested from Merijn when each lesson is written; no push waits on a missing picture.

**Cross-links, not repeated.** `pm.measure.metrics` (balancing measures, percentiles), `pm.measure.baseline` (operational definition in a project), `eng.flow.oee` and `eng.flow.oeecase` (the OEE definition), `eng.maintenance.kpiset`, `pm.run.earned` (a lag and lead pair in a project), `pm.land.benefits` (outcome), `eng.industry40.kpi`. Inside the subject: `perf.goals` G2 (cascading) and G4 (frameworks), `perf.data` D1 to D3 (trusting the data, averages and shapes), `perf.variation` V1 (red is not yet a signal), `perf.dashboards` B1 (decisions first), `perf.behaviour` H1 (gaming).

**Level openers.** One per topic for levels 2 to 4 in `openers.perf.js`, written with each topic.

## 3. Bank plan

About 40 items, 2 to 3 per topic and level (`pm.run` has 40 for 16 lessons). The 10 `indicators` items of the current `pm.perform` bank (b1 to b10) move with their source lessons and are re-filed by what they test, not by their old level. Examples: an item that sorts measures into the four perspectives goes to K3 Gevorderd; an item that orders numbers from early warning to late result goes to K2 Werkkennis. Each one is checked against the new lesson text. About 30 new items.

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| K1 The few that matter | 2 | 3 | 3 | 2 | 10 |
| K2 Leading and lagging | 2 | 3 | 3 | 2 | 10 |
| K3 From goal to indicators | 2 | 3 | 3 | 2 | 10 |
| K4 Defining an indicator | 2 | 3 | 3 | 2 | 10 |

Rules, all checked by the validator or the review:
- No lesson question (pre, recall, term, practice) appears as it stands. At most 8 items (20 percent) are a `variant:` of a lesson question with every number changed; new questions are preferred.
- At most two basic one-step calculation items in the whole bank (for example one ratio in K4 Werkkennis and one read of a share in K2 Werkkennis). All other items read and judge numbers.
- At least 80 percent tap kinds: `order` (chain and lead to lag), `match` (number to perspective, field to KPI card), `best` (which number to keep or drop), `all` (what a definition must say), `mc`. At most a few gaps, one word or number each.
- A blueprint `perf.kpis.blueprint.js` with aims and real traps per cell, written before the items, built from the current `pm.perform` blueprint for the four old lessons.
- Writer and review per CLAUDE.md; the module has no test until the bank exists.

## 4. Sources to check before writing

Books and papers (the writer checks each `[check]` claim in the primary text before a lesson relies on it):
- Kaplan, R. S. and Norton, D. P. (1992), "The balanced scorecard: measures that drive performance", Harvard Business Review; (1996) *The Balanced Scorecard*; (2004) *Strategy Maps*. Already used in the old lessons.
- Nørreklit, H. (2000), "The balance on the balanced scorecard: a critical analysis of some of its assumptions", *Management Accounting Research* 11. [check: title, issue and the two points the lesson cites]
- Lueg, R. (2015) and Modell, S. (2012) on strategy maps (research S11). [check]
- Deming, W. E. (1986), *Out of the Crisis*, the chapter on operational definitions.
- Parmenter, D. (2015), *Key Performance Indicators*, 3rd ed., Wiley: result indicators against performance indicators, few true KPIs. [check: the research could not find it]
- Neely, A., Gregory, M. and Platts, K. (1995), "Performance measurement system design", *IJOPM*. [check]
- Hubbard, D. W. (2014), *How to Measure Anything*, 3rd ed.: measure what informs a decision (K1 Werkkennis test "does it change a decision").
- McChesney, C., Covey, S. and Huling, J. (2012), *The 4 Disciplines of Execution*: lead measures as "predictive and influenceable". [check; evidence C, say so]
- ISO 22400-2 (KPIs for manufacturing operations management, definitions and descriptions): a published KPI card for manufacturing. [check edition and what it prescribes]

Claims marked `[check]` in this proposal or carried from the old lessons:
- "A team can steer on about three to seven numbers": a rule of thumb from practice, hedged as such in the lesson.
- Kaplan and Norton's "about 20 to 25 measures" per business-unit scorecard.
- The 1992 name of the fourth perspective ("innovation and learning"); the old brief records it as checked, recheck when moving the block.
- Nørreklit's two points (causal against logical links; time lag ignored).
- Evidence on strategy maps is mixed (Lueg 2015).
- The 4DX lead-measure definition and the absence of an independent evaluation.

## 5. Open points for Merijn

**Answered (Merijn, 21 Dec):** 1a (rewrite the three calculation items into read-and-judge mc in the same slots), 2b (the balanced scorecard stays in Basis; K3 Gevorderd teaches choosing tree type and depth), 3a (tool-neutral, one Power BI example in K4 Expert).

Answer by letter. The recommended option is first.

1. **Old recall questions that break the calculation rule.** `pm.perform.tree` has two calculation recall items (a four-factor multiplication and a sum after halving one step), and `pm.perform.strategymap` has a two-step count. Their slots are pinned, so learners have them in review.
   a. Rewrite them into read-and-judge questions in the same slot and of the same kind (mc), so each lesson keeps at most one basic one-step item (recommended)
   b. Keep them as they are: old lessons are an exception to the rule
   c. Keep one calculation per lesson (simplified to one step) and rewrite the rest
2. **Where the balanced scorecard is taught.**
   a. In its own Gevorderd lesson in K3; the Basis lesson only names it (recommended: Basis stays light, and the scorecard sits next to the tree it complements)
   b. Leave it in the Basis lesson as today; K3 Gevorderd then teaches choosing tree type and depth
3. **Power BI in the lessons.**
   a. Tool-neutral lessons, with one Power BI example in K4 Expert (one shared measure definition in the semantic model) (recommended)
   b. Fully tool-neutral
   c. A Power BI example in every topic
