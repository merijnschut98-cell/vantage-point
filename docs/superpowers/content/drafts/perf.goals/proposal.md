# perf.goals "Goals and targets" (Doelen en targets): module proposal

Written 22 Dec 2026. Wave 2 of the Performance subject. This is the proposal CLAUDE.md asks for before any lesson is written: per topic, what each of the four levels teaches. No lesson content, no code, nothing under `src/`.

**Fixed already:** D1 a (subject Prestatiemanagement), D2 a (eight modules), D4 a (cross-links only), D5 c (new ids plus the alias fold, `docs/superpowers/specs/2026-12-21-perf-id-migration-design.md`), D6 b (a topic each for OGSM, OKR and 4DX), D7 b (module by module: this module ships as one wave with all its old lessons), D8 b, D9 a (calculations as Engineering: at most one basic one-step item per lesson and two per bank).

**Read for this proposal:** CLAUDE.md; addendum 14 Nov (3) of `2026-11-13-v17-big-picture-design.md`; `2026-12-13-perf-subject-design.md` (all, including the decisions); migration design 3.2 and 3.4; research `perf-subject-research.md` (`perf.goals`, table 3a, sources); `pm/perform.{nl,en}.js` (smart, targets, hoshin, deming); the bank `banks/pm.perform.{en,blueprint}.js` (b11 to b20); the sibling `briefs/perf-kpis-proposal.md` and `drafts/perf.kpis/`.

**Levels (addendum 3).** Basis assumes nothing: what it is, the words, a worked example. Werkkennis: what you do with it, simple numbers. Gevorderd: what you decide, trade-offs and exceptions, a faded example. Expert: what a senior weighs (people, risk, governance, the organisation) and the questions that make you credible. For a method: Basis names it, Werkkennis runs it, Gevorderd chooses and decides, Expert adapts it and handles what goes wrong.

**Evidence rule (subject design 1 and D6).** OGSM, OKR and 4DX are taught as "what clients ask for and how to run it", evidence level C, and each Basis lesson says so in one line. Their Gevorderd and Expert levels do not claim the framework works: they apply the tested theory (goal setting, feedback, Goodhart and Campbell, MBO evidence) to that framework. No lesson says a framework "improves performance".

## 1. Purpose

The learner sits with plant managers who want "a goal for next year", a group that mails targets "not for discussion", and a client who asks "should we do OKR?". This module teaches him what makes a goal work (and when it backfires), how a plant goal reaches a team without losing ownership, and how to run the three frameworks clients ask for by name, with an honest word on their evidence. It hands off to `perf.kpis` for the indicators themselves and to `perf.rhythm` for the review meetings.

## 2. Topics and levels

Five topics, 20 lessons: 4 old (reworked to their level under new ids), 16 new. Order: theory first, then the cascade, then the three frameworks, which lean on both (open decision 3). New lesson ids are proposals (`perf.goals.<slug>`), fixed when written; none clashes with a `perf.kpis` slug or an earlier id (migration rule 6). Every lesson has 3 to 8 micro parts with one or two teach blocks, a why and a "Snap ik niet" text each, XP per part, a situation with pushback (Projects rule), at least 80 percent tap answers and at most one gap. Thread cases as in `perf.kpis`: a grid operator and a parts manufacturer, with one office or maintenance case per topic.

None of the four old lessons changes level against table 3.2. One changes topic: hoshin leaves the old "targets" topic for G2. A learner who passed it sees it at Gevorderd with a new, unpassed Basis below it (`levelVisible` keeps a passed level visible).

### G1. Een doel dat mensen halen / A goal people reach (`goal`), evidence A for the core, B for side effects

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Old lesson | Micro parts |
|---|---|---|---|---|
| Basis | *SMART-doelen en hun grenzen* / *SMART goals and their limits*, `perf.goals.smart` (alias of `pm.perform.smart`, 1 → 1) | The shape of a goal: Doran's SMART (Assignable, not Achievable); goal, KPI, target and deadline as four separate words; SMART checks form, not whether it is the right goal; add first actions and a guard. Worked example: "improve OEE" rewritten. | kept, light rework | 1 Wat SMART is · 2 Vier woorden uit elkaar · 3 Wat SMART niet toetst · 4 Sterker maken · 5 Wat misgaat |
| Werkkennis | *Doelen waar mensen in geloven* / *Targets people believe*, `perf.goals.targets` (alias of `pm.perform.targets`, 2 → 2) | Goal-setting theory as a how-to: specific and difficult beats "do your best" given acceptance, ability and feedback. Set a target from the baseline and the best weeks; a range and a separate trigger; involve the team. Simple numbers only. | reworked: the stretch debate line moves to Gevorderd; the "trigger from the data" pointer goes to `perf.variation` | 1 Wat werkt: specifiek en moeilijk · 2 Te moeilijk · 3 Vanaf de baseline · 4 Bandbreedte en actiegrens · 5 Het team erbij |
| Gevorderd | *Welk soort doel?* / *Which kind of goal?*, `perf.goals.stretch` (new) | Decide the kind of goal: a performance goal against a learning goal ("find three ways to…") when the task is new or complex [check]; when a stretch goal fits (spare resources, room to learn) and when it hurts (Sitkin's paradox, moved here from deming); goal overload and goals that pull against each other; team against individual goals. Faded example. | new (takes the stretch block of `pm.perform.deming`) | 1 Prestatiedoel of leerdoel · 2 Wanneer een stretchdoel past · 3 Te veel doelen · 4 Team of individu |
| Expert | *Doelen en spreiding: de uitdaging van Deming* / *Targets and variation: Deming's challenge*, `perf.goals.deming` (alias of `pm.perform.deming`, 4 → 4) | What a senior weighs: Deming's point 11, the system sets the result in a stable process, Joiner's three ways to meet a target, the "Goals gone wild" debate and the reconciliation (hard goals help when people control the means and the method is known). "By what method?" | reworked: stretch block out (to Gevorderd), the rest kept; variation detail points to `perf.variation` | 1 Punt 11 · 2 Het systeem bepaalt · 3 Drie manieren · 4 Het debat · 5 De vraag die je stelt |

### G2. Doelen door de organisatie / Cascading goals (`cascade`), evidence B (MBO) and C (hoshin)

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Old lesson | Micro parts |
|---|---|---|---|---|
| Basis | *Van fabrieksdoel naar teamdoel* / *From plant goal to team goal*, `perf.goals.linesight` (new) | What a cascade is and "line of sight": a team can say how its number moves the plant's. The family named in one line each with its origin: MBO (Drucker) as the parent, hoshin, OGSM, OKR, 4DX. Worked example: plant on-time delivery down to one assembly team. | new | 1 Een doel dat afdaalt · 2 Zichtlijn · 3 De familie, kort · 4 Een voorbeeld van boven naar beneden |
| Werkkennis | *Een doel vertalen voor één team* / *Translating a goal for one team*, `perf.goals.translate` (new) | Do one step of a cascade with a team: what part of the plant goal this team controls, why "everyone minus 20 percent" fails, one or two goals per team, the line-of-sight check both ways, and the means question ("how will you get there?"). Simple numbers. | new | 1 Wat dit team in handen heeft · 2 Niet gelijk verdelen · 3 Eén of twee doelen · 4 De zichtlijn toetsen |
| Gevorderd | *Hoshin kanri en catchball* / *Hoshin kanri and catchball*, `perf.goals.hoshin` (alias of `pm.perform.hoshin`, 3 → 3) | Decide what is a breakthrough and what is daily management; three to five breakthroughs [check]; means of one level become objectives of the next; catchball as information, not resistance; the X-matrix and its debate. | reworked: opening shortened (Basis now names the family); topic moves from "targets" to G2 | 1 Doorbraak of dagelijks · 2 Een paar, niet vijftien · 3 Middelen worden doelen · 4 Catchball · 5 De X-matrix · 6 Wat misgaat |
| Expert | *Als de cascade het eigenaarschap wegneemt* / *When the cascade takes ownership away*, `perf.goals.ownership` (new) | What a senior weighs: cascade against local ownership; goals that conflict between functions (sales volume against plant stock); a group target "not for discussion"; top-management commitment as the factor the MBO evidence points to (Rodgers and Hunter) [check]; the questions to ask before cascading anything. | new | 1 Doelen van boven, eigenaars beneden · 2 Afdelingen die elkaar tegenwerken · 3 Wat het MBO-onderzoek zegt · 4 Je vragen vooraf |

### G3. OGSM: strategie op één pagina / OGSM: strategy on one page (`ogsm`), evidence C

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Old lesson | Micro parts |
|---|---|---|---|---|
| Basis | *Wat O, G, S en M zijn* / *What O, G, S and M are*, `perf.goals.onepage` (new) | The four parts (Objective in words, Goals measurable, Strategies as choices, Measures per strategy) on one filled page for a plant. The evidence note: practitioner method, origin disputed. | new | 1 Vier letters · 2 Doel in woorden, doelen in cijfers · 3 Strategie is kiezen · 4 Een ingevulde pagina |
| Werkkennis | *Een OGSM invullen met de klant* / *Filling in an OGSM with a client*, `perf.goals.ogsmrun` (new) | Run one: write measurable goals from the objective, three to five strategies, one measure per strategy, the action plan underneath; one level's S becomes the next level's O (the hoshin mechanism, cross-linked). | new | 1 Van O naar G · 2 Strategieën kiezen · 3 Een maat per strategie · 4 Het actieplan · 5 Eén niveau lager |
| Gevorderd | *Past een OGSM hier?* / *Does an OGSM fit here?*, `perf.goals.ogsmfit` (new) | Choose OGSM, a strategy map (`perf.kpis`) or an A3 or X-matrix for a given client (a 50-person team against a business unit). Test the page with goal-setting theory: are the goals specific and accepted, does every strategy have a measure that leads (cross-link `perf.kpis` K2). Faded example. | new | 1 Drie one-pagers · 2 Welke bij welke klant · 3 De pagina toetsen · 4 OGSM naast de KPI's |
| Expert | *Waar een pagina stukloopt* / *Where a one-pager fails*, `perf.goals.ogsmtest` (new) | Strategies that are activities, goals nobody owns, a page written by the consultant, no review rhythm behind it; what to say about the evidence when a client calls OGSM "proven"; the questions that test a client's page. | new | 1 Activiteiten als strategie · 2 Doelen zonder eigenaar · 3 Een pagina zonder ritme · 4 Eerlijk over bewijs · 5 Je vragen |

### G4. OKR: objectives and key results (`okr`), evidence C

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Old lesson | Micro parts |
|---|---|---|---|---|
| Basis | *Een doel en drie kernresultaten* / *An objective and three key results*, `perf.goals.okrbasics` (new) | An objective in words, a few key results as measurable outcomes (not tasks), a quarter cycle; origin at Intel (Grove), spread by Doerr [check]; MBO as the parent. The evidence note. | new | 1 Doel en kernresultaat · 2 Uitkomst, geen taak · 3 Een kwartaal · 4 Waar het vandaan komt |
| Werkkennis | *Een kleine OKR-set schrijven* / *Writing a small OKR set*, `perf.goals.okrwrite` (new) | Write one team's set: key results from a baseline to a level, a weekly check-in, scoring at the end of the quarter [check: the 0 to 1 scale]. Spot a key result that is a task list. | new | 1 Een kernresultaat herschrijven · 2 Van baseline naar niveau · 3 De wekelijkse check-in · 4 Scoren aan het eind |
| Gevorderd | *Toezeggen of reiken* / *Committed or aspirational*, `perf.goals.okrstretch` (new) | Decide committed against aspirational key results, using G1 Gevorderd (stretch, learning goals); OKRs on top of KPIs (KPIs keep the work running, OKRs change something); when a plant with a stable process should not use OKRs; too many objectives. Faded example. | new | 1 Twee soorten kernresultaten · 2 OKR boven op KPI's · 3 Wanneer niet · 4 Te veel tegelijk |
| Expert | *OKR's aan beloning koppelen* / *Linking OKRs to pay*, `perf.goals.okrpay` (new) | What a senior weighs: OKRs in the appraisal invite sandbagging and gaming (Goodhart and Campbell, cross-link `perf.behaviour`); Doerr's own advice to keep them apart from pay [check]; OKR as theatre and how to slim or retire it; the evidence (no controlled study; the Microsoft survey is descriptive). | new | 1 Doelen laag inzetten · 2 Wat Doerr zelf zegt · 3 OKR als toneel · 4 Afbouwen · 5 Eerlijk over bewijs |

### G5. 4DX: de vier disciplines / 4DX: the four disciplines (`execution`), evidence C

| Level | Lesson (nl / en), id | What it teaches that the level below does not | Old lesson | Micro parts |
|---|---|---|---|---|
| Basis | *Vier disciplines en de wervelwind* / *Four disciplines and the whirlwind*, `perf.goals.wig` (new) | The four disciplines: one wildly important goal ("from X to Y by when"), lead measures, a scoreboard the team keeps, a weekly cadence; the whirlwind of daily work. The evidence note. | new | 1 De wervelwind · 2 Eén belangrijkst doel · 3 Voorlopende cijfers, kort · 4 Bord en ritme |
| Werkkennis | *Eén team door 4DX* / *Running 4DX with one team*, `perf.goals.wigrun` (new) | Run it: write the WIG, pick two lead measures (taught in `perf.kpis` K2, linked, not repeated), a scoreboard the players read in seconds, a short weekly WIG session with one commitment each [check: length]. | new | 1 Het doel van X naar Y · 2 Twee voorlopende cijfers kiezen · 3 Een spelersbord · 4 De wekelijkse sessie |
| Gevorderd | *Wanneer 4DX past* / *When 4DX fits*, `perf.goals.wigfit` (new) | Decide: a team with a clear lag and leads it controls; 4DX next to tier meetings (`perf.rhythm`) or instead of part of them; one WIG against hoshin breakthroughs. The tested theory behind the parts: feedback and public commitment (Locke and Latham; Klein et al.) [check], and the activity-count trap (`perf.kpis` K2 Expert). Faded example. | new | 1 Welk team, welk doel · 2 Naast het dagritme · 3 Waarom het bord werkt · 4 Als het voorlopende cijfer alleen telt |
| Expert | *Als het bord een schandpaal wordt* / *When the scoreboard turns into blame*, `perf.goals.wiglast` (new) | What a senior weighs: a scoreboard used to blame, leaders who keep adding WIGs, the cadence that dies when the consultant leaves; the evidence (the book's cases come from the authors' own client work); the questions to ask before a client buys it. | new | 1 Bord als schandpaal · 2 Nog een doel erbij · 3 Na de consultant · 4 Eerlijk over bewijs |

**Level checks for the review.** G1 Werkkennis keeps "too hard makes people give up or cut corners" as one block; G1 Gevorderd decides the kind of goal and must not repeat it. G1 Expert keeps "Goals gone wild" (a pinned recall asks about it); G1 Gevorderd only cites Ordóñez for overload. G2 Basis names hoshin in one line; G2 Gevorderd teaches it. G3 to G5 Werkkennis must not re-teach lead measures, the strategy map or tier meetings: they link to `perf.kpis` and `perf.rhythm`. Each framework's Gevorderd and Expert must carry a tested-theory point, not more framework detail.

**Old lessons, one line each.**
- `pm.perform.smart` → `perf.goals.smart`: **kept**, split into 5 parts; light edit only.
- `pm.perform.targets` → `perf.goals.targets`: **reworked**, split into 5 parts; the stretch-debate line moves to `stretch`; r2 retyped (below).
- `pm.perform.hoshin` → `perf.goals.hoshin`: **reworked**, split into 6 parts; opening shortened, new topic G2; r0 retyped (below).
- `pm.perform.deming` → `perf.goals.deming`: **reworked**, split into 5 parts; the stretch block (Sitkin) moves to `stretch`. No pinned slot asks about it.

## 3. Recall slots (migration design 3.2)

All 16 slots keep their index. No slot is seeded and none is appended. Two are retyped from num to mc on the same concept: they carry, and they are listed in `tests/fixtures/micro-retyped-slots.json` with a reason (rule 8). Under open decision 1 b or c, this table changes.

| Old slot | Asks | Plan | Reason |
|---|---|---|---|
| smart#r0 | Doran's A | carried | taught in part 1 |
| smart#r1 | main limit of SMART | carried | part 3 |
| smart#r2 | num: 4% to 3% of 50,000 parts | carried, stays num | the lesson's one basic one-step item (one percentage point of a volume) |
| smart#r3 | what turns a target into a plan | carried | part 4 |
| targets#r0 | acceptance, ability, feedback | carried | part 1 |
| targets#r1 | why a range | carried | part 4 |
| targets#r2 | num: average of ten weeks (82) | **carried, retyped to mc** | a ten-number sum is not a basic one-step item on a phone; the new mc asks which of four readings is the baseline of those ten weeks (same concept: the baseline is the average of recent weeks). Fixture reason: "82% average of ten weekly values, now: which reading of the ten weeks is the baseline" |
| targets#r3 | most defensible target | carried | parts 3 and 4 |
| hoshin#r0 | num: 20% of €2.5 m minus three commitments (50) | **carried, retyped to mc** | multi-step; the new mc gives the commitments (450 of 500 requested) and asks what catchball has surfaced and what the plant manager does with it (same concept: add the commitments against the target and show the gap openly). If the wave review judges it a new concept, it is seeded instead (as `strategymap#r0` in wave 1) |
| hoshin#r1 | breakthrough against daily management | carried | part 1 |
| hoshin#r2 | catchball answer "can't with current people" | carried | part 4 |
| hoshin#r3 | fifteen breakthroughs | carried | part 2 |
| deming#r0 | Joiner's three ways | carried | part 3 |
| deming#r1 | num: months below a stable 88% (6) | carried, stays num | the lesson's one basic one-step item (half of 12), and it tests the idea, not arithmetic |
| deming#r2 | what "Goals gone wild" argued | carried | part 4 keeps the debate |
| deming#r3 | when hard targets help | carried | part 4 |

The wave-2 block in `ALIAS_WAVES`: four lesson pairs, no `slots` entries (both retyped slots carry at the same index). The retyped slots need the rewritten nl and en text drafted before wiring, as `drafts/perf.kpis/old-calc-rewrites.md` did; checked on 22 Dec: the `pm.perform` bank has no `variant:` on either slot.

## 4. Sources per topic

Grades as in the research: **A** experiments, meta-analysis or standard; **B** consistent peer-reviewed or expert support; **C** practitioner books and cases. `[check]`: the writer confirms it in the primary text before a lesson relies on it.

**G1 A goal people reach**
- Doran, G. T. (1981), "There's a S.M.A.R.T. way to write management's goals and objectives", *Management Review* 70(11). C (origin of the acronym). Already in the old lesson; [check] the "not every objective quantified" line.
- Locke, E. A. and Latham, G. P. (2002), *American Psychologist* 57(9), 705–717. A. Specific, difficult goals; moderators acceptance, ability, feedback. "Some 400 studies" in the old lesson: [check] the figure against the 2002 text (1990 book as fallback).
- Seijts, G. H. and Latham, G. P. (2005), "Learning versus performance goals: when should each be used?", *Academy of Management Executive* 19(1). A/B. [check] title, issue and the "new or complex task" condition.
- Schweitzer, M. E., Ordóñez, L. and Douma, B. (2004), *Academy of Management Journal* 47(3). A (lab). Already used.
- Ordóñez, L. D. et al. (2009), "Goals gone wild", *Academy of Management Perspectives* 23(1). B. Locke, E. A. and Latham, G. P. (2009), "Has goal setting gone wild…", same issue. B. [check] page numbers of the reply.
- Sitkin, S. B. et al. (2011), "The paradox of stretch goals", *Academy of Management Review* 36(3). B. [check] the paradox as the old lesson states it.
- Deming, W. E. (1986), *Out of the Crisis*, point 11. B (argument). Joiner, B. L. (1994), *Fourth Generation Management*: the three ways. C. [check] that the three ways are Joiner's wording.

**G2 Cascading goals**
- Drucker, P. (1954), *The Practice of Management* (MBO). C. [check] that the term appears there.
- Rodgers, R. and Hunter, J. E. (1991), *Journal of Applied Psychology* 76: MBO gains in 68 of 70 studies, larger with top-management commitment. B. [check] in the primary text, and say "likely publication bias".
- Akao, Y. (1991), *Hoshin Kanri*; Jackson, T. L. (2006), *Hoshin Kanri for the Lean Enterprise*. C. [check] "three to five breakthroughs" as practitioner advice, and the X-matrix description.

**G3 OGSM** (all C; no peer-reviewed source exists, research S37)
- Van Eck, M. and Leenhouts, E., *Het geheim van OGSM* (Dutch practitioner book). [check] title, year, publisher and the four definitions the lesson uses.
- Dutch consultancy pages cited in research S37: used only for the disputed origin (Procter & Gamble; post-war Japan), never as fact. [check] that the lesson says "disputed".
- Kaplan and Norton (2004), *Strategy Maps*, and Akao/Jackson above, for the Gevorderd comparison (B/C, already used in `perf.kpis`).

**G4 OKR** (C for the method)
- Doerr, J. (2018), *Measure What Matters*. C. [check] the Intel origin, the 0 to 1 scoring, committed against aspirational, and the advice to keep OKRs apart from pay.
- Grove, A. S. (1983), *High Output Management*. C. [check] what he calls the method there.
- Microsoft study on OKRs in software teams, arXiv 2311.00236. Descriptive only, say so. Checked in the research.
- Goodhart (1975) and Campbell (1979) via `perf.behaviour` (B); Kerr (1975), "On the folly of rewarding A, while hoping for B" (B) [check].

**G5 4DX** (C for the method)
- McChesney, C., Covey, S. and Huling, J. (2012; 2nd ed. 2021), *The 4 Disciplines of Execution*. C. [check] the WIG formula "from X to Y by when", "predictive and influenceable", the scoreboard rules, the WIG session length, and that the cases come from the authors' own client work (the `perf.kpis` drafts already say so; keep one wording).
- Locke and Latham (2002) for feedback as a moderator (A); Klein, H. J. et al. (1999), goal-commitment meta-analysis, *Journal of Applied Psychology* 84 (A/B) [check] that public commitment raises commitment; Kluger and DeNisi (1996) for feedback that hurts (A), cross-linked to `perf.conversation`.

## 5. Bank plan

About 48 items, 2 to 3 per topic and level. The 10 `targets` items of the `pm.perform` bank move with their source lessons under new ids (`<newLessonId>#b<n>`, migration 3.3) and are re-filed by what they test: b11, b12 (smart) to G1 Basis; b13 to b15 (targets) to G1 Werkkennis; b16 to b18 (hoshin) to G2 Gevorderd; b19, b20 (deming) to G1 Expert. Each is checked against the reworked text (b19 is a gap; its word must still be taught). About 38 new items.

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| G1 A goal people reach | 3 | 3 | 3 | 3 | 12 |
| G2 Cascading goals | 2 | 3 | 3 | 2 | 10 |
| G3 OGSM | 2 | 3 | 2 | 2 | 9 |
| G4 OKR | 2 | 3 | 2 | 2 | 9 |
| G5 4DX | 2 | 2 | 2 | 2 | 8 |

The theory topics get the most items; the framework items test running the method and spotting misuse, never "the framework works".

How "no lesson question in a practice test" is kept:
- A blueprint `perf.goals.blueprint.js` first, with aims and real traps per cell, built from the `targets` part of `pm.perform.blueprint.js` for the four old lessons.
- Items are new questions. At most 9 (20 percent) are a `variant:` of a lesson question with every number changed; the retyped targets#r2 and hoshin#r0 are mc and cannot be variant targets.
- The validator (`validatebank.js`) fails on any bank item equal to a pre, recall, term or practice question. The review also checks the 16 new lessons against all bank items, because the new lessons are written after the moved items and could copy one by accident.
- At most two basic one-step calculation items in the whole bank; at least 80 percent tap kinds (`best`, `all`, `order`, `match`, `mc`); a gap is one word or number.
- The module has no test until the bank and its review exist.

## 6. Pictures, films, paintings

**Films: none.** Nothing here moves in a way text and a static picture cannot show (film triage, 6 Dec). Catchball is a back-and-forth, but one static picture with arrows shows it as clearly.

**Static data pictures** (pictures kind, like `drafts/perf.kpis/pictures.*.js`), six candidates: a plant goal cascading to two teams with the line of sight (G2 Basis); catchball arrows between two levels (G2 Gevorderd); a filled OGSM page for a plant (G3 Basis); an OKR card with one objective and three key results (G4 Basis); a 4DX players' scoreboard, lag on top and two leads under it (G5 Werkkennis); a target range with a trigger line over eight weeks (G1 Werkkennis). The X-matrix stays text unless the writer finds it unreadable at 390 px.

**Paintings:** none now. If a lesson needs one (for example Ken in a catchball meeting), the prompt is written with that lesson and asked of Merijn then. No push waits on a picture.

**Cross-links, not repeated.** `perf.kpis` K2 (lead measures, the 4DX lead-measure line) and K3 (strategy map, cascading named), `perf.variation` V1 (triggers and limits), `perf.rhythm` R1 to R3 (cadence, monthly check), `perf.behaviour` H1 (gaming), `perf.conversation` C2 (feedback), `pm.measure.metrics`. Wave 1 drafts refer to "perf.goals G2 (cascading) and G4 (frameworks)": G2 stays; "G4" becomes G3 to G5 when those drafts are wired.

**Level openers.** One per topic for levels 2 to 4 in `openers.perf.js`, written with each topic; the `pm.perform/targets` opener goes in this wave.

## 7. Open decisions for Merijn

Answer by letter. The recommended option is first and marked.

1. **The old calculation recall items** (smart r2, targets r2, hoshin r0, deming r1)
   a. Rewrite the two that are not basic one-step (targets r2, a ten-week average; hoshin r0, three steps) as read-and-judge mc in the same slot; keep smart r2 and deming r1 as each lesson's one basic item (recommended: the same rule as wave 1)
   b. Rewrite all four as mc
   c. Keep all four as they are
2. **Choosing between frameworks**
   a. No separate topic: G2 Basis names the family, and each framework's Gevorderd lesson decides when it fits (recommended: 20 lessons, no repeated comparison)
   b. A sixth topic "Choosing a framework" at four levels (24 lessons)
3. **Topic order**
   a. Theory first: goal, cascade, OGSM, OKR, 4DX (recommended: the frameworks build on what a goal needs and on the cascade)
   b. Frameworks first, as clients ask: OGSM, OKR, 4DX, then goal and cascade
4. **The upper levels of OGSM, OKR and 4DX**
   a. Gevorderd and Expert apply tested theory to the framework (goal setting, feedback, gaming, MBO evidence), with the evidence note (recommended: matches D6's "theory carries the weight")
   b. Gevorderd and Expert go deeper into the framework itself (more method detail, more practitioner cases)
5. **OGSM example**
   a. A made-up plant OGSM, marked as an example (recommended)
   b. You give an anonymised OGSM from your own work, and the Werkkennis and Gevorderd lessons are built on it

## Decisions (Merijn, 22 Dec)
1. Old calculation recall items: (c) keep all four as they are (smart r2, targets r2, hoshin r0, deming r1 stay number answers; nothing goes in micro-retyped-slots.json for them).
2. Choosing between frameworks: (a) no separate topic; 20 lessons.
3. Topic order: not asked; integrator ruling (a) theory first: goal, cascade, OGSM, OKR, 4DX. Merijn may overrule.
4. Upper levels of OGSM, OKR, 4DX: (a) apply tested theory, with the evidence note.
5. OGSM example: (a) a made-up plant OGSM, marked as an example.
