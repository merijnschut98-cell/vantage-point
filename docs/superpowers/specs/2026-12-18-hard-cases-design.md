# Practice depth: hard cases (design, queue item 11)

Status: design only. Merijn has not answered the decisions yet. The design holds under the recommended options; where another option changes it, a line marked **If D<n> = x** says what changes. No case content in the app and no app code in this commit. The two worked cases in section 8 are drafts for Merijn to read; they still go through the fact check in section 5 before they are built.

Read for this design: `CLAUDE.md`; queue item 11 in `docs/superpowers/plans/2026-11-18-v18-merijn-improvements.md`; the perf subject design (13 Dec) for format; the lesson reel design (16 Dec); the badges design (14 Dec); "Paintings on request" in the look-and-feel design (13 Dec); and the code: `src/ui/situation.js`, `src/ui/quiz.js`, `src/ui/quizkinds.js`, `src/ui/reelpager.js`, `src/core/questionkinds.js`, `course.js` (`applySituation`, `questionById`), `coursereview.js`, `practicetest.js`, `testrules.js`, `flair.js` (`medalFor`), `micro.js` (XP), `reel.js`, `sync.js` (`mergeCourses`), `storage.js`, and `src/content/courses/index.js` (`MODULES`, `FIELDS`, `BANKS`).

Merijn, 8 Dec: "Met de huidige modules bouwen we een mooie basiskennis, maar het vervangt nooit werkelijke praktijkkennis. Met deze lastige casussen en modules wil ik dat enigszins proberen te simuleren."

## 1. What a hard case is for

The lessons teach what is true: what an 8D is, why a sponsor matters, what takt is. Practice asks something else: what do you do on Monday at 7:45, when the production leader wants to keep running, the quality engineer is out, the operator retests failed parts, and you do not yet know whether the supplier, the tester or the assembly is the cause.

A hard case is a short story of 4 to 6 decisions. It simulates four things the lessons cannot:

1. **Several defensible options.** Two or three options are reasonable. One is better for reasons that can be named, and an expert might still pick the second.
2. **Incomplete information.** At the start you do not know the cause. You choose what to find out, and you never get every fact.
3. **People with different interests.** Every person in the case wants something legitimate. The case is hard because those wants collide.
4. **Consequences that show later.** A choice at step 1 can come back at step 4 or in the ending, three months on.

At the end an expert explains how they would have reasoned, step by step, and what nobody could have known.

What a hard case is not:

- Not a test. It has no pass mark and does not gate anything.
- Not a calculation exercise. Numbers appear the way they do at work (a scrap rate, an average, a cost), and are read, never computed. The Engineering rule (at most 2 basic one-step calculations per bank) is not touched, because a case has none.
- Not open text. Every answer is a tap (standing rule, 8 Dec). The existing situation screen (`src/ui/situation.js`) stays what it is: one typed or spoken answer per lesson, rated on a rubric. A case is a different, tap-based thing.
- Not a trick. Section 3.3 lists the rules against gotchas.

## 2. The form of a case

### 2.1 The shape

A case has five parts, always in this order:

1. **Opening.** The scene in 80 to 150 words: the plant, the moment, your role (Merijn's real role: a Lean consultant at the client, not the plant manager or the quality engineer). Then two short lists: "Wat je weet" and "Wat je niet weet".
2. **The people.** A cast card of 3 to 5 people: name, role, and what they want, in one line each. What they fear or hide is not on the card; it comes out in the story or in the debrief.
3. **The steps.** 4 to 6 steps. Each step is a short scene (at most about 120 words, with one or two quotes from the cast) and one decision.
4. **The ending.** "Drie maanden later": a few lines that follow from the choices made. Most of the "consequences that show later" land here.
5. **The debrief.** The expert's reasoning per step, the tier and reason of every option, what was unknowable, each person's view, and 2 or 3 takeaways linked to the lessons that teach them.

A case takes 8 to 12 minutes. It is one sitting by design, but it can be left and resumed at the step where it stopped (section 9.4).

### 2.2 Step kinds

All steps are built from the existing tap kinds, so the question bodies of `src/ui/quiz.js` and `src/ui/quizkinds.js` are reused.

| Step kind | Built on | What the learner does | Used for |
|---|---|---|---|
| `choose` | `best` (one of 3 to 5 options) | picks one course of action | most steps |
| `ask` | `all` (tick a fixed number) | picks 2 of 5 questions to ask or things to check; only the picked ones are answered | incomplete information |
| `flag` | `all` | ticks every risk or concern that applies | a step where seeing the risks is the skill |

`order` and `match` are not used in the first cases. They fit a case badly: a sequence of actions in a real situation rarely has one right order, and matching is recall, not judgement. They can be added later if a case needs them (for example "in which order do you inform these four people").

### 2.3 Incomplete information

Three devices, used together:

- **The opening lists what you do not know.** It is said out loud, so the learner sees the gap.
- **`ask` steps.** You have time for two things before a meeting. Five are possible. Each pick gives a short answer that goes into the **dossier**: a small sheet, reachable from every later step, with every fact you have so far. What you did not ask stays unknown for the rest of the case. Some answers are noise (true, but of little use), as at work.
- **Later steps reveal some facts for everyone.** A measurement comes back, a report arrives. The learner sees which of the earlier hypotheses survive.

The debrief always has a line "Wat je niet kon weten", so the learner can separate a bad decision from bad luck.

### 2.4 People with different interests

- Every person has a legitimate interest, stated on the cast card. The production leader wants Friday's delivery. The buyer wants the contract renewal. The quality engineer wants a formal 8D. None of them is the villain.
- In the steps, people speak in quotes, and their quotes push toward options. The option that follows one person's wish is usually defensible or risky, not harmful; it becomes harmful when it trades away something that cannot be traded (safety, the customer, honest data, trust).
- The debrief has one paragraph per person: what they wanted, what they feared, and how they will remember the choices made.

There are no hidden "relationship meters" with numbers. They turn the case into a game of pleasing people. Reactions are written into the story instead (`then` lines, section 2.5).

### 2.5 Consequences: one spine, coloured by flags

Full branching (each choice opens a different path) multiplies the writing and the fact checking: five steps with four options is hundreds of paths, each of which must be domain-true. Instead:

- **One spine.** Every learner goes through the same steps, in the same order. The facts that arrive later are the same for everyone.
- **An immediate reaction.** Every option has a `then` line, shown at the top of the next step: what happened right after your choice ("Ruud zucht, maar stemt in. Om 10:15 staan er 14 pompen in de rode bak.").
- **Flags for later consequences.** An option can set a flag (`herkeur`, `belofte`). A later step can carry an `if` line that shows only when a flag is set ("Omdat de leverancier pas vandaag is gevraagd, zijn er inmiddels twee leveringen bij gekomen."). The ending has variants per flag. At most two ending variants are shown, harmful ones first, then the default ending.
- **The spine bends back.** If a choice would in reality end the story (you pause the project), the `then` line brings it back in a realistic way ("Twee weken later belt Hans zelf: Marloes wil besparingen zien."). This is honest about what often happens and keeps one spine.

**If D2 = b (real branches):** each case gets two or three paths after a fork step, and writing and review take about twice as long per case. **If D2 = c (linear):** no flags and no ending variants; the case loses "consequences that show later" except in the debrief.

## 3. Scoring when more than one answer can be defended

### 3.1 Four tiers

Every option of every step has a tier, points and a reason.

| Tier | Dutch label | Points | Meaning |
|---|---|---|---|
| `best` | Sterk | 3 | What an experienced consultant would do with the information available at that moment, for reasons that can be named |
| `ok` | Verdedigbaar | 2 | Reasonable; some experts would choose it; it misses one thing the strongest option has |
| `risky` | Riskant | 1 | Understandable, often common, but it creates a problem later or leaves one open |
| `harm` | Schadelijk | 0 | Damages something that should not be traded: safety, the customer, honest data, trust |

Rules for a step:

- At least one `best` and at least one other option that is `best` or `ok`. A step with one defensible answer is a lesson question, not a case step.
- At least one `risky` or `harm`. Not every step needs a `harm`; a case with a harmful option at every step is a morality play.
- Two `best` options are allowed when experts genuinely split. The debrief then says why each could be chosen.

**An `ask` step** scores the mean of the picks: two `best` picks give 3, one `best` and one `risky` give 2. **A `flag` step** scores like a select-all question mapped to tiers: all right is `best`, one tick wrong or missing is `ok`, two is `risky`, more is `harm`.

### 3.2 The case result

The result is the points as a share of the maximum, with a calm word, not a grade:

| Share | Shown as |
|---|---|
| 85 percent or more | "Zoals een ervaren adviseur" |
| 60 to 84 percent | "Verdedigbaar" |
| under 60 percent | "Leerzame run" |

The result screen shows the word, the tiers of the five choices as five small marks, and the ending. It never says "fout" or "gezakt".

### 3.3 No gotchas

The writer and the reviewer check every step against these rules. The validator checks the measurable ones.

1. **Judged on what was known then.** The tier rates the decision with the information on the screen at that step, never with hindsight. A strong decision can have a mixed result; the debrief says so when it happens.
2. **Real options only.** Every option is something real people do under pressure, with a real motive. No option is absurd (Merijn, 18 Nov: "geen opties die nergens op slaan"). The harmful option is usually the tempting one.
3. **No tells.** Options are of similar length and tone. The strongest option is not always the longest or the most careful-sounding. The validator warns when the `best` option is the longest in more than half of a case's steps.
4. **No trick words.** No "altijd", "nooit" or double negatives used to make an option wrong.
5. **The reason is visible.** Every option's reason names the fact in the case that makes it strong or weak. A tier with no reason in the story is a gotcha.
6. **Defensible is a compliment.** The debrief treats `ok` as a real alternative ("Sommige ervaren adviseurs kiezen dit, omdat ..."), not as a near miss.

### 3.4 When the tiers are shown

Recommended (D3 = a): **during the case only the story reacts**; the tiers and every option's reason come in the debrief, step by step. That is how practice works: you see the reaction, not the grade, and you find out later whether it was wise. It also keeps the learner from steering on the labels.

**If D3 = b:** the tier and reason show right after each step, as feedback does in a lesson. Easier to learn from, less like practice. **If D3 = c:** a setting chooses between the two.

## 4. Where cases live

### 4.1 Placement

Cases cut across modules. A supplier quality problem needs quality basics, SPC (is the tester right?), problem solving (8D) and some negotiation. A stalled project needs "Als je vastzit", benefits and leading. So a case does not belong to one module.

Recommended (D1 = a): **per field.** Each field page (`FIELDS` in `src/content/courses/index.js`, for example "De fabriek draaiend houden" or "Mensen en invloed") gets a section "Praktijkcasussen" below its modules. Each case also names an **anchor module** (the module it leans on most) and shows as a small link on that module's screen, after the Expert row: "Praktijkcasus: Lekkende pomphuizen".

**If D1 = b (per module, after Expert):** each case belongs to its anchor module only; the field page shows nothing; a case that leans on four modules is found in one. **If D1 = c (a separate section):** one "Casussen" screen per subject, sorted by field.

### 4.2 When a case opens

Recommended (D4 = a): a case opens when its **anchor module is done** (all four levels passed in every topic, which is also the bronze condition). Before that it shows locked, with the line "Opent als je Kwaliteit: de basis hebt afgerond". This follows the rhythm Merijn chose for the practice tests: things open when the part is done.

**If D4 = b:** it opens when level 3 (Gevorderd) is passed in every topic of the anchor module. **If D4 = c:** always open, with "aanbevolen na ..." as advice.

### 4.3 How many

Recommended (D5 = a): **two pilot cases first** (the two in section 8), built and played by Merijn on his phone before any more are written. After his yes, one case per field (5 Engineering fields and 4 Projects fields: 9 cases), then a second per field where the field is broad. Speaking keeps its own situations and has no cases. Performance management (the planned fourth subject) gets cases once its modules exist.

## 5. How cases are written and fact-checked

A lesson can be checked sentence by sentence against a source. A case must also be **true as a story**: would this plant, these people, this supplier really behave like this, and would an experienced consultant really rate the options this way? That needs more than a normal review.

### 5.1 Pipeline per case

1. **Case brief** (`opus`, design work). One page:
   - the setting: sector, plant size, product, a Dutch region, the moment;
   - **the truth table**: what really happened (the cause the learner may or may not find), and what each person knows, wants and fears;
   - the 4 to 6 decision points and the skill each one trains;
   - the lessons it draws on (ids), so the case never teaches something no lesson covers;
   - the sources (5.2).
   Merijn sees the brief's setting and decision points in one paragraph, as a proposal, before the case is written (as for a new module's level table).
2. **Writing** (`sonnet`, content with a brief). Dutch first, then English, both in one run. Every option with tier, reason, `then` line and flags.
3. **Blind tier check** (`opus` for the first two cases and for any case touching safety; `sonnet` after). A second agent gets the case **without the tiers** and tiers every option itself, with a reason. Every option where the two differ by two tiers or more (for example `best` against `risky`) is rewritten or re-argued. A difference of one tier is noted in the debrief as a real split ("experts verschillen hier") or fixed. This is the main guard against gotchas and against a writer's private opinion becoming the "right" answer.
4. **Domain review** (`opus` for the first two, `sonnet` after). The usual review plus a plausibility list: would a supplier account manager say this; is this the order things happen in a real 8D; are the numbers in a realistic range; is every claim in a reason traceable to a source or a lesson. For Engineering cases the reviewer loads the `master-quality-engineer` skill where the case is about quality or suppliers.
5. **Merijn plays it.** For the two pilots this is the acceptance test. Later he can flag a step with the existing "Snap ik niet" or report flag, as for lessons.

Every case gets a review agent before merge (standing rule). The ledger line goes into `docs/superpowers/plans/model-ledger.md` as for every agent.

### 5.2 Sources

A case cites the sources for the claims its reasons make, in a `sources` list in the case file (not shown in the app, kept for the reviewer). Kinds of sources:

- **Standards and manuals** for what good practice is: the 8D method (VDA volume "8D Problemlösung in 8 Disziplinen"; Ford Global 8D), ISO 9001:2015 clauses 8.4 (control of externally provided processes) and 8.7 (control of nonconforming outputs), the AIAG MSA manual (checking a gauge before trusting it), seal design guides such as the Parker O-Ring Handbook (surface finish of sealing faces).
- **Research and practitioner books** for the people side: sponsor research (Prosci's best-practice studies on active and visible sponsorship; PMI Pulse of the Profession on executive sponsors), change and resistance (as already cited in `pm.stuck` and `pm.land`), Shingo's SMED book for changeover work, cost accounting on unused capacity versus cash (Kaplan and Cooper, "Cost and Effect").
- **The app's own lessons.** Every takeaway links to a lesson id. A case never contradicts a lesson; if it must, the lesson is wrong and is fixed first.

Where a value in a case comes from memory rather than a source (for example a roughness value or a typical scrap rate), the writer checks it against a source or keeps it out. The two drafts in section 8 mark the values that must be checked.

### 5.3 Validator rules

`node src/content/courses/validate.js` gets a case section:

- 4 to 6 steps; `choose` steps have 3 to 5 options; `ask` steps have 5 options and a `pick` of 2 (or 3).
- Every option has `tier`, `why` (20 to 90 words) and `then` (`ask` options have `answer` instead of `then`).
- Each `choose` step: at least one `best`, at least two options that are `best` or `ok`, at least one `risky` or `harm`.
- Every flag that is set is used (an `if` line or an ending variant), and every flag that is used is set.
- Every cast id in a quote exists; every lesson id in a takeaway exists.
- nl and en have the same ids, tiers, flags and structure.
- No step stem and no option equals a lesson question or a bank question, and no bank item equals a case step (the no-reuse rule of 6 Dec, extended both ways).
- The review questions of a case (section 6.4) follow the question standard and lint, like bank items.
- Warnings, not errors: a step text over 120 words; the `best` option the longest in more than half the steps.

## 6. Cases and the rest of the app

### 6.1 XP

- **First play:** 30 XP for finishing the case, plus 10 XP when the first play scores 85 percent or more. 30 is more than a lesson's 20, for a longer and harder sitting.
- **Replays:** no XP. After a first play you know the tiers; a replay is for learning, not for points.
- XP goes through `creditXp` and counts for the daily goal and the streak, as any course work does. A finished case counts as a session for the day (`kind: 'case'`).

### 6.2 Medals and badges

Recommended (D6 = a): **cases do not change medals.** Medals mean "you know this module" (bronze, silver, gold by the existing rules in `flair.js`). A case is practice across modules, so it would muddy that. Cases get **badges** instead, on the badge shelf (14 Dec design): for example "Eerste casus", "Vijf casussen", and "Zoals een ervaren adviseur" (a first play at 85 percent or more). Each badge gets its painting prompt when the badge is built (Paintings on request; never a blocker).

**If D6 = b:** a case at 85 percent or more becomes an alternative route to gold for its anchor module. That changes `medalFor` and needs an `opus` review. **If D6 = c:** no XP and no badges; cases are pure practice.

### 6.3 Banks and practice tests

- Case steps are **not** bank items and never appear in practice tests. A step only makes sense inside its story.
- Bank items never quote a case, and case steps never reuse a lesson or bank question (validator, 5.3). So the 6 Dec rule (no lesson question in a test) and the bank rules stay as they are.
- A case is not a module, so the rule "every new module gets a bank" does not apply. Every case gets its own review (5.1).
- **If D1 = b and cases become module parts:** still no bank items from cases; the module's bank is unchanged.

### 6.4 Spaced review

The case itself is too long to come back as a due item. What comes back is **its lesson**, as 2 short review questions per case:

- Each is a new, short scenario that tests the case's main takeaway in a different setting (a transfer question), as `best` or `mc`. Example in 8.1 and 8.2.
- They join the course review pile (`scheduleCourseReview` in `coursereview.js`) after the first play, with the normal boxes (1, 3, 7, 21, 60, 120 days).
- Their ids have the form `eng.case.pomphuis#c1`. `questionById` in `course.js` must learn to find them (today it only finds `#r` recall ids in lessons). `subjectOf` gives `eng`, so they show in the right subject's due list.
- They count toward the daily review limit like any other review.

Recommended (D7 = a): review questions into spaced review, and the case can be replayed any time without XP. **If D7 = b:** the whole case comes back once, after 30 days, as a suggestion on Today. **If D7 = c:** nothing from a case comes back.

### 6.5 Today

When a case has just opened (its anchor module done), Today may show it once as "Nieuw: een praktijkcasus", as it does for a test that opens. It is never a daily nag.

## 7. With and without the reel

The reel (16 Dec) is built as a pilot (`src/ui/reelpager.js`, `src/core/reel.js` with `REEL_MODULES = ['eng.gridbasics']`), and Merijn has not yet approved it for all modules. A case must work either way. It is designed as a sequence of cards, which fits both.

**Without the reel (the default until Merijn says yes):** a case screen with a step flow, like the lesson and situation screens: a header with ✕ and a thin progress line with one segment per step; the opening card; the cast card; per step a scene block with the `then` and `if` lines on top and the question body below; "Dossier" as a button that opens a sheet; after the last step the ending, the result, then the debrief as a scrolling page with one block per step.

**With the reel (if Merijn approves it):** the same parts become cards in `reelpager.js`. The opening and the cast card are read cards. Each step is a read card (the scene) and a question card (the decision), so the scene is off screen when you decide; that is fine here, because a scene is short and the dossier sheet holds the facts. A question card is locked until answered, as in the reel. Swiping back to an earlier step shows its scene and the choice made, read-only. The debrief is one card per step.

**Recommended (D8 = a):** build the case screen now in the step flow, with its parts written as separate card functions, so the reel can host them later without a rewrite. **If D8 = b:** wait for the reel's approval and build cases only in the reel.

## 8. Two worked cases

The texts below are the Dutch drafts. They are complete enough to judge the form and the tiers. Values marked [check] must be checked against a source before the case is built (5.2).

### 8.1 Engineering: "Lekkende pomphuizen" (`eng.case.pomphuis`)

Field: De fabriek draaiend houden (`eng.field.run`). Anchor module: Kwaliteit: de basis (`eng.quality`). Draws on: `eng.quality.nonconform`, `eng.quality.eightd`, `eng.improve.8d`, `eng.improve.isisnot`, `eng.improve.verify`, `eng.spc.msa`.

**Truth table (for the writer, not shown):** the supplier moved the finishing of the sealing face (where the O-ring seals) from its usual CNC machine to a second machine in week 40, for capacity, with a different tool and a higher feed. The casting process did not change. The sealing faces from the second machine are too rough; the O-ring leaks there. The supplier did not report the change. The leak tester's seals were replaced last Thursday, but the tester is fine. A few leaks through the cast wall (porosity) are the normal background.

**Opening**

> Je werkt sinds twee weken als Lean-consultant bij een fabrikant van hydraulische tandwielpompen in Overijssel, voor een doorstroomproject op lijn 3. Het is maandag, 7:45, productieoverleg. Sinds vorige week dinsdag keurt de lektest aan het eind van de lijn ongeveer 3 procent van de pompen af. Normaal is dat 0,4 procent [check: realistisch bereik]. De aluminium pomphuizen komen gegoten en nabewerkt van één leverancier. Vrijdag moeten er 900 pompen naar de grootste klant, een bouwer van landbouwmachines. De productieleider kijkt jou aan: "Jij kijkt toch naar de lijn. Wat vind jij?"
>
> **Wat je weet:** de uitval steeg vorige week dinsdag; de lektest is een drukvervaltest met lucht op elke pomp; de huizen komen van één leverancier.
> **Wat je niet weet:** of het aan de huizen, de O-ringen, de montage of de tester ligt; hoeveel verdachte pompen al bij de klant zijn.

**De mensen**

- **Ruud**, productieleider: wil vrijdag leveren en de lijn laten draaien.
- **Sandra**, leverancierskwaliteit (SQE): wil een formele klacht en een 8D van de leverancier. Ze is tot 10:00 bij een klant.
- **Joost**, inkoper: wil het contract met de leverancier, dat over twee maanden afloopt, goed verlengen. Het is de enige leverancier van dit huis.
- **Lisa**, operator bij de lektester: wil haar aantallen halen.
- **Piotr**, accountmanager bij de leverancier: wil de klant houden en zijn fabriek beschermen.

**Stap 1. Maandag 7:45, het productieoverleg** (`choose`)

> Lisa: "Ze slaan af, maar als ik ze nog een keer test, is de helft gewoon goed." Ruud: "Vrijdag 900 pompen. Ik wil geen gedoe."
>
> Wat stel je voor?

| Optie | Tier | Waarom | Daarna (`then`) | Vlag |
|---|---|---|---|---|
| A. Elke afgekeurde pomp apart zetten en labelen, niet opnieuw testen. De lektest blijft op elke pomp. De afgekeurde huizen bewaren voor onderzoek, en Sandra vanochtend bellen. | best | Eerst beheersen: niets verdachts gaat naar de klant, en het bewijs blijft bewaard. De lijn draait door, dus Ruud verliest niets. Herkeuren stopt, want een kleine lekker kan bij een tweede test toevallig goed meten. | Ruud zucht, maar stemt in. Lisa zet een rode bak bij de tester. Om 10:15 staan er 14 pompen in. | |
| B. Doorgaan zoals Lisa doet: een afgekeurde pomp één keer opnieuw testen, en doorlaten als hij dan goed is. | harm | Testen tot het goed is laat echte lekkers door: een lek op de rand meet de ene keer goed en de andere keer fout. En je gooit de informatie weg over welke pompen lekten. Het is een gewoonte die in veel fabrieken bestaat, juist omdat het werkt voor de aantallen. | De lijn draait door op volle snelheid. Ruud is tevreden. Niemand houdt bij welke pompen pas bij de tweede test goed waren. | `herkeur` |
| C. De lijn stilzetten tot de leverancier verklaart wat er aan de hand is. | risky | Er is nog geen bewijs dat de leverancier de oorzaak is, en beheersen kan terwijl de lijn draait. Stilzetten kost de levering en maakt van een kwaliteitsvraag een machtsstrijd. | Ruud weigert: "Op basis waarvan?" Het overleg loopt uit in een discussie. Tot de middag verandert er niets aan de lijn. | `herkeur` |
| D. Onderhoud vandaag de lektester laten controleren met een lekmaster, en tot de uitslag verder niets veranderen. | ok | Eerst de meting controleren is goed vakwerk: meet de tester wel goed? Maar "niets veranderen" betekent dat het herkeuren doorgaat, en dat verdachte pompen tot de uitslag gewoon de deur uitgaan. | Onderhoud zet de controle op 13:00. Lisa blijft opnieuw testen tot de uitslag er is. | `herkeur` |

**Stap 2. 10:30, Sandra is terug** (`ask`, kies 2 van 5)

> Om 14:00 is er een telefoongesprek met de leverancier. Je hebt tijd om twee dingen uit te zoeken. Wat kies je?

| Optie | Tier | Antwoord (gaat in het dossier) | Waarom |
|---|---|---|---|
| a. Waar lekt het precies? Een paar afgekeurde pompen in het waterbad houden en kijken waar de bellen komen. | best | Bij 11 van de 14 komen de bellen bij de afdichting tussen huis en deksel, rond de O-ring. Bij 3 komen ze door de gietwand. | Waar het lekt halveert het aantal mogelijke oorzaken: de afdichting, niet het gietwerk. |
| b. Wat is er de laatste weken veranderd aan onze tester, de O-ringen en de montage? | best | Vorige donderdag zijn de afdichtingen van de testkop vervangen. De O-ringen komen uit hetzelfde lot als in september. In de montage is niets veranderd. | Eerst je eigen kant kennen. Nu weet je dat de tester verdacht is en dat de O-ringen het waarschijnlijk niet zijn. |
| c. Uit welke leveringen komen de afgekeurde huizen? | ok | De huizen hebben geen code per stuk, alleen de doos heeft er een. Aan de lijn worden dozen gemengd. Je ziet alleen dat de uitval begon in de week dat de levering van week 41 binnenkwam. | Nuttig, maar de traceerbaarheid is te grof om veel te zeggen. |
| d. Piotr van de leverancier alvast bellen en vragen wat hij ervan denkt. | risky | Piotr: "Ons gietproces is niet veranderd en onze röntgensteekproef is in orde. Kijk eerst naar jullie tester." | Om 14:00 hoor je dit toch. Je hebt je tijd gebruikt om een standpunt op te halen in plaats van een feit. |
| e. Hoeveel pompen met huizen van na week 41 zijn al bij de klant? | ok | Ongeveer 600 [check]. Allemaal door de lektest gekomen. | Belangrijk voor het risico bij de klant, maar het helpt niet om de oorzaak te vinden voor 14:00. |

`if herkeur` bij antwoord e: "Een deel daarvan is pas bij de tweede test goedgekeurd. Hoeveel, weet niemand."

**Stap 3. 14:00, het gesprek met de leverancier** (`choose`)

> Piotr: "Ons proces is niet veranderd. Onze röntgensteekproef is goed. Het ligt aan jullie tester." Joost, vooraf, op de gang: "Het contract loopt over twee maanden af, en zij zijn de enige die dit huis maken. Laten we het niet meteen formeel maken." Sandra wil een 8D.
>
> In je dossier staat wat je om 10:30 uitzocht. Wat stel je voor?

| Optie | Tier | Waarom | Daarna | Vlag |
|---|---|---|---|---|
| A. Formeel een 8D vragen, met een tijdelijke maatregel bij de leverancier binnen 24 uur. Onze feiten delen (waar het lekt, sinds wanneer) en vragen om een lijst van álle wijzigingen sinds september, in mens, machine, methode en materiaal, ook in de nabewerking. Zelf vandaag de tester met een lekmaster controleren. | best | Formeel, maar op feiten. De vraag naar alle wijzigingen gaat verder dan "het gietproces", en dat is precies waar Piotr het over had. Omdat je je eigen tester tegelijk controleert, kan het gesprek niet vastlopen op "eerst jullie". | Piotr zegt toe binnen 24 uur te reageren. Joost kijkt zuur, Sandra knikt. | |
| B. Piotr het voordeel van de twijfel geven: eerst zelf de tester grondig onderzoeken, en pas daarna de leverancier aanspreken. | risky | De tester controleren is goed, maar na elkaar kost het dagen. Intussen komen er nieuwe verdachte huizen binnen, en de leverancier hoeft niets te beheersen. | Piotr is opgelucht. Joost ook. | `traag` |
| C. Meteen de kosten claimen en zeggen dat jullie een tweede leverancier gaan zoeken. | risky | Er is nog geen bewijs, en er is geen tweede leverancier die dit huis kan maken. Een loos dreigement verzwakt je positie en zet Piotr in de verdediging. | Piotr wordt formeel: "Dan wil ik eerst bewijs zien." Het gesprek duurt vijf minuten. | `traag` |
| D. Een gezamenlijke meting voorstellen: vijf afgekeurde en vijf goede huizen naar beide meetkamers, en het afdichtvlak meten. Een formele 8D pas als de metingen ernaar wijzen. | ok | Op feiten en goed voor de relatie, en de meting is precies de goede. Maar er komt nu geen tijdelijke maatregel bij de leverancier, en de meting kost dagen. Sommige ervaren SQE's kiezen dit bij een leverancier waar ze van afhankelijk zijn. | Piotr stemt graag in. De huizen gaan morgen op transport. | `traag` |

**Stap 4. Woensdag** (`choose`)

> De lekmaster-test van gisteren is goed: de tester meet zoals het hoort. De meetkamer heeft het afdichtvlak gemeten: de afgekeurde huizen hebben een ruwheid van Ra 2,0 tot 2,8 µm, de goede van 0,5 tot 0,7. De tekening vraagt maximaal Ra 0,8 [check: Parker-handboek voor statische afdichting met lucht].
>
> De eerste 8D van de leverancier is binnen. Oorzaak volgens de leverancier: "beschadiging bij het inpakken door een nieuwe medewerker". Maatregel: training.
>
> Ruud: "Vrijdag 900 pompen. Erik van de montage zegt: met een dikkere O-ring en wat extra vet houden ze het wel. Dat is zo geregeld." Mark, de ontwerper, is tot maandag op vakantie.
>
> Wat adviseer je?

`if traag` boven de scène: "Omdat de leverancier pas gisteren is gevraagd, zijn er intussen twee leveringen bij gekomen, niet gesorteerd."

| Optie | Tier | Waarom | Daarna | Vlag |
|---|---|---|---|---|
| A. De oorzaak van de leverancier niet accepteren: inpakschade verklaart geen te ruw afdichtvlak. Vragen wat er aan de nabewerking van dat vlak is veranderd. Intussen elk huis bij binnenkomst op ruwheid laten sorteren, door de leverancier of een sorteerbedrijf, op kosten van de leverancier. Alleen goede huizen monteren. | best | "Training" is zelden een grondoorzaak, en deze verklaart de meting niet. De meting wijst naar de nabewerking. Sorteren bij binnenkomst beschermt vrijdag en de klant, zonder het ontwerp aan te raken. | Het sorteerbedrijf staat donderdagochtend aan de poort. Vrijdag gaan er 860 pompen weg; Ruud belt de klant zelf over de laatste 40. | |
| B. Eriks dikkere O-ring met extra vet invoeren tot de leverancier het oplost, zodat vrijdag gehaald wordt. | harm | Dat is een ontwerpwijziging zonder ontwerper, zonder vrijgave en zonder dat de klant het weet. De pomp haalt de test misschien, maar niemand weet hoe die O-ring zich houdt bij drukwisselingen, warmte en olie. En het probleem verdwijnt uit beeld. | Vrijdag gaan alle 900 pompen weg. Erik noteert de nieuwe O-ring op een briefje bij de lijn. | `oring` |
| C. Doorgaan met de lektest op elke pomp en de 3 procent uitval als schroot accepteren tot de oplossing er is. Alleen pompen die de test halen gaan weg. Maandag Mark vragen of een te ruw vlak dat de test haalt later alsnog kan gaan lekken. | ok | De test is een echte beheersmaatregel en de kosten zijn bekend. Maar een te ruw vlak dat vandaag dicht is, kan na veel drukwisselingen alsnog gaan lekken; daar is het oordeel van de ontwerper voor nodig. Als korte brug tot maandag verdedigbaar. | De lijn draait door. De rode bak loopt vol. Vrijdag gaan er 870 pompen weg. | |
| D. Overstappen op de tweede leverancier die inkoop vorig jaar heeft bezocht. | risky | Die leverancier is niet vrijgegeven. Monsters, een vrijgave en capaciteit kosten maanden. Het helpt deze week niet, en de huidige leverancier hoort het binnen een dag. | Joost belt de tweede leverancier. Die kan op zijn vroegst in maart leveren. | |

**Stap 5. Twee weken later** (`choose`)

> De herziene 8D is binnen. De leverancier heeft in week 40 de nabewerking van het afdichtvlak naar een tweede CNC-machine verplaatst, met een ander gereedschap en een hogere voeding, om capaciteit te winnen. Dat is niet gemeld. Het vlak wordt nu weer op de oude machine gemaakt, en elke partij krijgt een ruwheidsmeting. De uitval is terug op 0,5 procent.
>
> De kosten voor jouw klant, sorteren en schroot, zijn ongeveer 18.000 euro. Joost: "Piotr biedt 4 procent korting op het nieuwe contract, als we de claim laten vallen en de klacht niet in de leveranciersbeoordeling zetten." Sandra: "Dan is het nooit gebeurd." Ruud: "Als het maar loopt."
>
> Wat adviseer je?

| Optie | Tier | Waarom | Daarna | Vlag |
|---|---|---|---|---|
| A. De klacht vastleggen in de leveranciersbeoordeling, de werkelijke kosten claimen, en afspreken dat elke wijziging in proces, machine of locatie vooraf wordt gemeld. De 8D pas sluiten na een paar leveringen zonder uitval. | best | De beoordeling is het geheugen van de fabriek: zonder deze klacht ziet niemand het patroon als het weer gebeurt. De meldafspraak pakt de echte oorzaak aan, het niet melden. Sluiten na bewezen effect is de laatste stap van een 8D. | Piotr is niet blij, maar tekent de meldafspraak. Joost onderhandelt verder over de prijs. | |
| B. De korting aannemen en de klacht laten vervallen. Dat levert op termijn meer op dan 18.000 euro. | harm | Je ruilt eerlijke kwaliteitsgegevens voor geld. Een kwaliteitssysteem moet de prestaties van leveranciers bijhouden [check: ISO 9001 8.4.1]; een gewiste klacht maakt de beoordeling onbetrouwbaar, en de leverancier leert dat niet melden loont. | Joost is blij. Sandra zegt die middag weinig. | `geschrapt` |
| C. De klacht vastleggen, maar de claim laten vallen in ruil voor een harde meldafspraak en gratis sorteren bij een volgende fout. Inkoop onderhandelt over het geld. | ok | De gegevens blijven eerlijk, en het geld wordt een onderhandelingsmiddel bij een leverancier waar je van afhankelijk bent. Sommige ervaren SQE's kiezen dit juist bij één leverancier. Het mist dat de 8D pas sluit na bewezen effect. | Piotr stemt meteen in. Sandra noteert de klacht. | |
| D. De leverancier op "geen nieuwe opdrachten" zetten tot er een tweede leverancier is. | risky | De leverancier heeft het opgelost, en er is geen tweede bron. Straffen na herstel beschadigt een relatie waar je van afhankelijk bent. Dit past pas bij een patroon, niet bij één geval. | Piotr escaleert naar zijn directeur. Joost moet de schade herstellen. | |

**Drie maanden later (einde)**

- `herkeur`: "In januari meldt de klant twee lekkende pompen uit de eerste week. Beide waren bij de eerste test afgekeurd en bij de tweede goed. De klant vraagt nu om een 8D, van jullie."
- `oring`: "Bij de audit van de klant in het voorjaar vindt de auditor een O-ring die niet op de tekening staat. Niemand kan laten zien dat de wijziging is beoordeeld. Het wordt een major non-conformity."
- `geschrapt`: "Een half jaar later zit er weer een te ruw afdichtvlak tussen, nu na een nieuw gereedschap. In de beoordeling staat de leverancier op 'uitstekend'. Niemand legt het verband met het najaar."
- default: "De uitval blijft op 0,4 procent. In februari stuurt de leverancier uit zichzelf een wijzigingsmelding voor een nieuwe matrijs. Sandra stuurt je er een foto van."

**Debrief: hoe een ervaren adviseur redeneert**

- **Stap 1.** Op maandag weet niemand de oorzaak, en dat hoeft ook niet. Eerst beheersen: niets verdachts naar de klant, bewijs bewaren, en de lijn draaiend houden waar dat kan. Herkeuren tot het goed is, is de gevaarlijkste gewoonte in deze scène, juist omdat het zo redelijk klinkt. De tester controleren (D) is goed vakwerk, maar is een onderzoeksstap, geen beheersmaatregel.
- **Stap 2.** Twee vragen leveren het meest op: waar het lekt, en wat er bij jezelf veranderd is. Samen verkleinen ze het zoekveld van vier mogelijke oorzaken naar twee. Piotr bellen geeft geen feit.
- **Stap 3.** De sleutel is de vraag naar álle wijzigingen. "Ons gietproces is niet veranderd" was waar. De wijziging zat in de nabewerking. Wie vraagt "is uw proces veranderd?", krijgt een eerlijk nee op de verkeerde vraag. Formeel worden en tegelijk je eigen kant controleren haalt de wind uit "het ligt aan jullie".
- **Stap 4.** "Training" als grondoorzaak verklaart zelden een meting. Een dikkere O-ring is verleidelijk omdat het werkt voor vrijdag; het is een ontwerpwijziging via een briefje. Sorteren beschermt vrijdag zonder iets te verbergen.
- **Stap 5.** De korting is echt geld, en Joosts belang is echt. Het wordt pas schadelijk als je de klacht wist. De beoordeling is het geheugen dat de volgende stille wijziging zichtbaar maakt.

**Wat je niet kon weten:** op maandag kon het de tester, de O-ringen, de montage of de leverancier zijn. De bellen bij de afdichting wezen naar de afdichting, maar niet naar het vlak of de O-ring. Pas de ruwheidsmeting besliste het.

**De mensen:** Ruud had gelijk dat de lijn kon blijven draaien. Hij zal onthouden of jij hem vrijdag hebt laten halen. Joost beschermde een contract met de enige leverancier; dat is zijn werk. Piotr loog niet, hij beantwoordde de vraag die gesteld werd. Lisa herkeurde omdat niemand haar ooit had gezegd dat het niet mag. Sandra wilde formeel worden, en kreeg gelijk, maar niet op maandag om 7:45.

**Om mee te nemen** (gelinkt):

1. Eerst beheersen, dan zoeken. Bewaar het bewijs. (`eng.quality.nonconform`, `eng.quality.eightd`)
2. Vraag naar alle wijzigingen in mens, machine, methode en materiaal, ook in de stappen ná het proces waar iedereen naar kijkt. (`eng.improve.isisnot`, `eng.improve.8d`)
3. Controleer je eigen meting tegelijk, niet eerst of daarna. (`eng.spc.msa`)

**Reviewvraag c1 (voorbeeld, gaat in de spaced review):**

> Een leverancier van kunststof kappen zegt na een klacht: "Ons spuitgietproces is niet veranderd." Wat is de beste vervolgvraag?
>
> - Welke wijzigingen waren er sinds de laatste goede levering in mensen, machines, methoden en materiaal, ook in stappen na het spuitgieten zoals nabewerken en verpakken? **(antwoord)**
> - Kunt u de instellingen van de spuitgietmachine van de laatste levering sturen, zodat we ze met de vorige kunnen vergelijken? **(close)**
> - Kunt u schriftelijk bevestigen dat het spuitgietproces sinds de laatste goede levering niet veranderd is?
> - Welke medewerkers zijn sinds de laatste goede levering nieuw begonnen bij het spuitgieten?
>
> Waarom: "Niet veranderd" gaat over het proces waar de vraag over ging. Een wijziging zit vaak in een stap ervoor of erna. De instellingen opvragen is goed, maar kijkt alleen naar dezelfde stap.

### 8.2 Projects: "Het omstelproject dat stil valt" (`pm.case.omstellen`)

Field: Mensen en invloed (`pm.field.people`). Anchor module: Als je vastzit (`pm.stuck`). Draws on: `pm.stuck.diagnose`, `pm.stuck.sponsor`, `pm.stuck.reset`, `pm.stuck.blocker`, `pm.run.rescope`, `pm.land.savings`, `pm.land.benefits`, `pm.land.sustain`.

**Truth table (not shown):** the plant director, Marloes, has been told to save 300,000 euro this year; the budget for new moulds is cut, and everything that does not show money is under pressure. Hans, the sponsor, does not see how the changeover project helps with that, and his old colleague Bas, now a team leader, complains that the project adds work. The customer audit is real, but it needs the quality department and the planner, not most of the project team. Shorter changeovers can save real money only if someone decides to use the freed hours: for example to drop the Saturday shift on line 4.

**Opening**

> Je leidt als Lean-consultant sinds acht weken een omstelproject bij een spuitgieterij van kunststof verpakkingen in Noord-Brabant, 180 mensen. Het charter, getekend door Hans, de operationsmanager: de omsteltijd op lijn 4 in twaalf weken van gemiddeld 90 naar 45 minuten. De nulmeting is klaar: gemiddeld 92 minuten over 20 omstellingen, van 70 tot 140. Van de laatste vier workshops gingen er twee niet door. Op de gang houdt Hans je staande.
>
> **Wat je weet:** het charter, de nulmeting, dat het team minder tijd krijgt.
> **Wat je niet weet:** waarom de prioriteit van Hans verschuift, en hoe het team er echt over denkt.

**De mensen**

- **Hans**, operationsmanager en sponsor: wil grip houden en goed voor de dag komen bij de directeur.
- **Marloes**, directeur: wil dit jaar zichtbaar besparen.
- **Bas**, ploegleider ochtendploeg: wil dat zijn ploeg haar aantallen haalt zonder extra gedoe.
- **Peter**, controller: wil alleen besparingen die echt in de cijfers terugkomen.
- **Dennis**, operator en teamlid: wil dat het omstellen minder gedoe wordt.

**Stap 1. Week 8, de gang** (`choose`)

> Hans: "Over zes weken hebben we een grote klantaudit. Iedereen moet daarop gericht zijn. Laten we het omstelproject parkeren tot na de zomer. Wim van onderhoud heb ik deze week sowieso nodig."
>
> Wat zeg je?

| Optie | Tier | Waarom | Daarna | Vlag |
|---|---|---|---|---|
| A. "Prima, dan parkeren we het. Zullen we een datum na de zomer prikken?" | risky | Je accepteert zonder te weten wat er veranderd is. Een geparkeerd project start zelden weer op, en je mist de kans om te horen wat Hans nu nodig heeft. | Hans is opgelucht. Twee weken later belt hij zelf: Marloes wil besparingen zien, en hij vraagt of het project "daar iets mee kan". | `geparkeerd` |
| B. Vragen om twintig minuten deze week, om te horen wat er veranderd is en wat hij nu nodig heeft. Je neemt mee waar het project staat. Op de gang besluit je niets. | best | Een sponsor die van prioriteit wisselt, geeft informatie, geen verraad. Eerst begrijpen, dan voorstellen. Twintig minuten is weinig voor hem en genoeg voor jou. | "Donderdag 8:00. Twintig minuten." | |
| C. Meteen de businesscase erbij halen: "Als we nu stoppen, is acht weken werk weggegooid. Dit levert tonnen op." | risky | Argumenteren voor je luistert, zet de sponsor in de verdediging van zijn eigen besluit. En "tonnen" is nog niet aangetoond: je hebt alleen een nulmeting. | Hans wordt kortaf: "Ik heb hier nu geen tijd voor." Hij loopt door. Donderdag krijg je alsnog een gesprek, maar hij begint met zijn armen over elkaar. | |
| D. Het via Marloes, de directeur, proberen te redden. Zij heeft het project ooit goedgekeurd. | harm | Over de sponsor heen gaan breekt het vertrouwen. Ook als je wint, verlies je je sponsor, en Hans hoort het binnen een uur. | Marloes zegt dat ze het met Hans zal bespreken. Een uur later belt Hans je. | `omheen` |

**Stap 2. Donderdag 8:00** (`ask`, kies 2 van 5)

`if geparkeerd`: "Het project heeft twee weken stilgelegen. Hans heeft je zelf gebeld."
`if omheen`: "Hans begint koel: 'Je had ook eerst naar mij kunnen komen.'"

> Hans, met koffie: "De audit, en eerlijk gezegd: ik zie de besparing nog niet." Je hebt tijd voor twee vragen. Welke stel je?

| Optie | Tier | Antwoord (dossier) | Waarom |
|---|---|---|---|
| a. Wat is er veranderd sinds de kick-off? | best | "Marloes moet dit jaar 300.000 euro besparen. Het budget voor de nieuwe matrijzen is geschrapt. Alles wat niet meteen geld oplevert, ligt onder vuur." | De open vraag naar de verandering haalt de echte reden boven: geld, niet de audit. |
| b. Wie heeft de audit nodig, en wie van het team? | best | Hans denkt na. "De audit gaat over kwaliteit en hygiëne. Van lijn 4 hebben ze eigenlijk alleen Anouk nodig, de planner, voor de traceerbaarheid." | Het splitst de echte vraag van de reden die genoemd werd. Het team is grotendeels nog beschikbaar. |
| c. Hoe kijkt Bas tegen het project aan? | ok | "Bas zegt dat zijn mensen het er niet bij kunnen hebben. Hij heeft hier drie projecten zien komen en gaan." | Nuttig: het verklaart een deel van de terughoudendheid, maar niet de prioriteitswissel. |
| d. U wilt het project toch nog steeds? | risky | "Ja, natuurlijk. Maar niet nu." | Een gesloten vraag die om een ja vraagt, krijgt een ja zonder inhoud. |
| e. Kunnen we de scope halveren? | risky | "Misschien. Wat levert dat dan op?" Je hebt nog niets om op te antwoorden. | Je springt naar een oplossing voor je het probleem kent. |

**Stap 3. Hetzelfde gesprek: je voorstel** (`choose`)

> In je dossier staat wat Hans net vertelde. Wat stel je voor?

| Optie | Tier | Waarom | Daarna | Vlag |
|---|---|---|---|---|
| A. De scope verkleinen: alleen de omstellingen van de productfamilie met de meeste wissels, vier weken, met de ochtendploeg, hooguit drie uur per week per persoon en zonder Wim. Laten zien hoe kortere omstellingen kunnen helpen om de zaterdagdienst of uitbesteding te schrappen. Over vier weken samen besluiten: doorgaan of stoppen. | best | Het voorstel sluit aan op wat Hans nu nodig heeft (geld), vraagt minder van het team en heeft een besluitmoment. Het belooft geen bedrag dat je nog niet kent. | Hans: "Vier weken. Dan wil ik iets zien." | |
| B. Vasthouden aan het charter: Hans heeft de mensen toegezegd, dus vragen om ze vrij te maken zoals afgesproken. | risky | Het charter is een afspraak uit een andere situatie. Iemand aan papier houden levert meegaandheid op, geen steun. | Hans "kijkt wat hij kan doen". Bij de volgende workshop zijn er twee van de vier mensen. | |
| C. Het project netjes stoppen: de resultaten tot nu toe vastleggen (de nulmeting, de video's), overdragen aan Bas, en vastleggen onder welke voorwaarde het herstart. | ok | Eerlijk stoppen is beter dan een project dat als zombie doorloopt, en sommige adviseurs kiezen dit. Maar het mist dat de nieuwe prioriteit, besparen, juist is waar kortere omstellingen bij helpen. | Hans leest je voorstel en zegt: "Stoppen is ook zonde. Doe een kleine versie, met de ochtendploeg." | |
| D. Toezeggen dat het project dit jaar 300.000 euro oplevert, zodat het in het besparingsplan van Marloes past. | harm | Dat weet je niet: je hebt alleen een nulmeting. Een bedrag in andermans besparingsplan wordt jouw doel, en het team betaalt de prijs als het niet lukt. | Hans fleurt op: "Dat kan ik aan Marloes verkopen." | `belofte` |

**Stap 4. Week 11, het ploegoverleg** (`choose`)

> Een eerste omstelling met de nieuwe aanpak (voorbereiden terwijl de machine nog draait, gereedschap klaar bij de machine) duurde 61 minuten, één keer. Dennis deed hem. In het ploegoverleg zegt Bas: "Weer zo'n adviseursproject. Mijn mensen hebben geen tijd voor jouw post-its." De operators zwijgen. Bas' ploeg doet ongeveer 60 procent van de omstellingen.
>
> Wat doe je?

| Optie | Tier | Waarom | Daarna | Vlag |
|---|---|---|---|---|
| A. Bas apart spreken: vragen wat de vorige projecten hem hebben opgeleverd, en hem eigenaar maken van de nieuwe omstelstandaard van zijn ploeg. Dennis presenteert zijn 61 minuten zelf bij de dagstart. | best | Weerstand van een ploegleider heeft vaak een geschiedenis. Eigenaarschap geeft hem een rol in plaats van een last, en een resultaat van een collega overtuigt meer dan een adviseur. | Bas zegt weinig, maar de week erna hangt de checklist bij de machine, in zijn handschrift. | |
| B. Hans vragen om Bas te zeggen dat hij moet meewerken. | risky | Een opdracht van boven levert het minimum op, en het kost je sponsor krediet voor iets wat je zelf kunt oplossen. Soms is het nodig, maar als laatste stap, niet als eerste. | Bas werkt mee, zonder een woord te veel. | `bas` |
| C. Verder met de middagploeg, waar de ploegleider wel enthousiast is. | risky | Het vermijdt het conflict, maar de standaard splitst zich tussen de ploegen, en de ploeg die de meeste omstellingen doet, doet niet mee. | De middagploeg haalt mooie tijden. De ochtendploeg doet het op de oude manier. | `bas` |
| D. De 61 minuten breed delen in de nieuwsbrief als resultaat van het project, met een foto van het team. | risky | Het is één omstelling, geen trend. Je zet een getal neer waar mensen je aan houden, en Bas leest het als het succes van de adviseur. | De nieuwsbrief komt uit. Marloes stuurt een duim. Bas zegt in de volgende workshop niets meer. | `bas` |

**Stap 5. Week 14, het managementoverleg** (`choose`)

> Met de nieuwe standaard duurden tien omstellingen gemiddeld 58 minuten, van 50 tot 75. Het doel van 45 is niet gehaald. Marloes: "Is dit project geslaagd? Ik wil één getal: wat levert het op?" Peter, de controller: "Minder minuten is pas geld als je er iets mee doet: minder overuren, of meer verkopen." Hans kijkt naar jou.
>
> Wat zeg je?

`if belofte` boven de scène: "Marloes: 'Hans zei 300.000 euro.'"

| Optie | Tier | Waarom | Daarna | Vlag |
|---|---|---|---|---|
| A. Eerlijk rapporteren: van gemiddeld 92 naar 58 minuten over tien omstellingen, het doel van 45 nog niet gehaald. Uitleggen hoeveel uren dat per week vrijmaakt, en dat het pas geld wordt bij een besluit, zoals de zaterdagdienst schrappen. Dat besluit voorleggen, met Bas als eigenaar van de standaard. | best | Peter heeft gelijk: capaciteit is geen geld tot iemand iets besluit. Wie dat besluit voorlegt, maakt van een tijdwinst een besparing, en blijft geloofwaardig. Het gemiddelde met de spreiding is wat de fabriek elke dag beleeft. | Marloes: "Dan wil ik volgende maand een voorstel voor de zaterdag." | |
| B. De beste omstelling, 50 minuten, als de nieuwe standaard presenteren: dat laat zien wat haalbaar is. | harm | Dat is het beste geval uitkiezen. De fabriek leeft met het gemiddelde, en de eerste die de cijfers naast elkaar legt, trekt alles in twijfel. | Peter vraagt om de tien metingen. | `beste` |
| C. De vrijgekomen uren vermenigvuldigen met het machinetarief en dat bedrag als besparing presenteren. | risky | Het machinetarief bevat vaste kosten die niet verdwijnen als een machine korter omstelt. Peter heeft net gezegd waarom dit geen geld is; het bedrag wordt in de vergadering afgebroken, en je geloofwaardigheid met het bedrag. | Peter: "Dat is papieren geld." Marloes kijkt naar Hans. | |
| D. Zeggen dat het te vroeg is voor een getal, en drie maanden extra vragen. | risky | Deels waar, maar het managementteam moet nu besluiten, en je hebt genoeg gegevens voor een eerlijk beeld met een bandbreedte. | Marloes: "Dan hoor ik het over drie maanden." Het project verdwijnt van de agenda. | |

**Drie maanden later (einde)**

- `belofte`: "Bij de jaarafsluiting staat 'omsteltijd lijn 4: 300.000 euro' in het besparingsplan van Marloes, met een rode stip. Hans noemt je project niet meer."
- `beste`: "Peter legt de tien metingen naast je presentatie. Het verhaal gaat de fabriek rond: 'die 50 minuten'. Bij het volgende project vraagt hij eerst om de ruwe data."
- `omheen`: "Het project haalt de eindstreep, maar voor het volgende project vraagt Hans een ander bureau."
- `bas`: "De middagploeg haalt nog 55 minuten. De ochtendploeg zit weer op 85: de checklist hangt er, maar niemand gebruikt hem."
- default: "In het voorjaar schrapt Marloes de zaterdagdienst op lijn 4 voor twee maanden. Bas presenteert de omstelstandaard op de kwartaalbijeenkomst. Hans vraagt je voor lijn 2."

**Debrief: hoe een ervaren adviseur redeneert**

- **Stap 1.** Als een sponsor van prioriteit wisselt, is er iets veranderd dat jij nog niet weet. Niet tegenspreken, niet accepteren, maar vragen om een gesprek. Over de sponsor heen gaan is de snelste manier om een project te winnen en je sponsor te verliezen.
- **Stap 2.** De open vraag naar wat er veranderd is, haalt de echte reden boven: besparingen, niet de audit. De vraag wie de audit echt nodig heeft, laat zien dat het team grotendeels beschikbaar is. De genoemde reden en de echte reden zijn vaak niet dezelfde.
- **Stap 3.** Het sterkste voorstel koppelt het project aan wat de sponsor nu nodig heeft, maakt het kleiner en zet er een besluitmoment in. Eerlijk stoppen (C) is een echte optie en beter dan een zombieproject. Een bedrag beloven dat je niet kent, is de meest verleidelijke fout in deze casus.
- **Stap 4.** Bas is geen tegenstander maar iemand met een geschiedenis. Eigenaarschap en een collega die het resultaat laat zien, werken beter dan een opdracht van boven.
- **Stap 5.** Tijdwinst is capaciteit, en capaciteit wordt pas geld door een besluit. Breng het besluit mee. Rapporteer het gemiddelde met de spreiding, ook als het doel niet gehaald is.

**Wat je niet kon weten:** dat Marloes 300.000 euro moest besparen, tot je ernaar vroeg. Of Hans na de zomer echt was herstart, weet niemand.

**De mensen:** Hans stond onder druk van boven en wilde laten zien dat hij grip had. Marloes wilde geld dit jaar, geen belofte. Peter beschermde de cijfers, en had gelijk. Bas had drie projecten zien komen en gaan, en zijn ploeg betaalde steeds de rekening. Dennis wilde vooral dat het omstellen minder gedoe werd; hij was je beste argument.

**Om mee te nemen** (gelinkt):

1. Een sponsor die van prioriteit wisselt: eerst vragen wat er veranderd is, dan het project laten aansluiten op wat hij nu nodig heeft. (`pm.stuck.sponsor`, `pm.stuck.diagnose`, `pm.stuck.reset`, `pm.run.rescope`)
2. Weerstand heeft vaak een geschiedenis. Geef de weerstandbieder eigenaarschap. (`pm.stuck.blocker`, `pm.land.sustain`)
3. Vrijgekomen capaciteit is pas geld na een besluit. Breng het besluit mee. (`pm.land.savings`, `pm.land.benefits`)

**Reviewvraag c1 (voorbeeld):**

> Een sponsor zegt halverwege een project: "Ik zie de besparing nog niet." Je project maakt capaciteit vrij, maar verlaagt nog geen kosten. Wat zeg je het best?
>
> - Dat vrijgekomen capaciteit pas geld wordt door een besluit, welk besluit dat hier kan zijn, en wie het moet nemen. **(antwoord)**
> - Hoeveel uur het project vrijmaakt, met een voorzichtige schatting in euro's tegen het machinetarief. **(close)**
> - Dat besparingen van Lean-projecten meestal pas na een jaar in de cijfers zichtbaar worden.
> - Dat het project vooral baten heeft die niet in geld uit te drukken zijn, zoals betrokkenheid.
>
> Waarom: tijd is capaciteit, geen geld. Het machinetarief bevat vaste kosten die blijven. Pas een besluit (minder overuren, een dienst minder, meer volume) maakt het geld.

## 9. What the app needs

### 9.1 Data

One file per case per language, next to the banks: `src/content/courses/cases/<caseId>.nl.js` and `.en.js`. A list in `src/content/courses/index.js`:

```js
export const CASES = [
  { id: 'eng.case.pomphuis', subject: 'eng', field: 'eng.field.run', anchor: 'eng.quality',
    title: { nl: 'Lekkende pomphuizen', en: 'Leaking pump housings' }, minutes: 10 },
  { id: 'pm.case.omstellen', subject: 'pm', field: 'pm.field.people', anchor: 'pm.stuck',
    title: { nl: 'Het omstelproject dat stil valt', en: 'The changeover project that stalls' }, minutes: 10 },
];
```

A case file:

```js
export default {
  id: 'eng.case.pomphuis',
  opening: { scene: '...', known: ['...'], unknown: ['...'] },
  cast: [{ id: 'ruud', name: 'Ruud', role: 'Productieleider', wants: '...' }],
  steps: [
    { id: 's1', kind: 'choose', scene: '...', said: [{ who: 'lisa', line: '...' }],
      if: { traag: '...' },              // shown above the scene when the flag is set
      q: 'Wat stel je voor?',
      options: [{ id: 'a', text: '...', tier: 'best', why: '...', then: '...', sets: [] }] },
    { id: 's2', kind: 'ask', pick: 2, scene: '...', q: '...',
      options: [{ id: 'a', text: '...', tier: 'best', why: '...', answer: '...', if: { herkeur: '...' } }] },
  ],
  ending: { variants: [{ flag: 'herkeur', text: '...' }], default: '...' },
  debrief: { steps: { s1: '...' }, unknowable: '...', people: { ruud: '...' },
    takeaways: [{ text: '...', lessons: ['eng.quality.nonconform'] }] },
  review: [{ id: 'c1', kind: 'best', q: '...', options: ['...'], answer: '...', close: '...', why: '...' }],
  sources: ['...'],
};
```

Option ids are stable letters, so a stored pick survives a reword. Shown options are shuffled with the existing `shuffled(items, seed)` from `questionkinds.js`, so the strongest option is not always first.

### 9.2 Pure core (`src/core/cases.js`, new)

- `caseOpen(state, meta)`: the unlock rule (D4), from the anchor module's lessons.
- `scoreStep(step, picked)` and `scoreCase(caseFile, picks)`: tiers to points, the `ask` mean, the `flag` mapping, the share and the band.
- `flagsOf(caseFile, picks)`, `ifLines(step, flags)`, `endingOf(caseFile, flags)`.
- `applyCase(state, subject, caseId, picks, today, now)`: stores the record, credits XP (first play only), logs the session, and schedules the review questions with `scheduleCourseReview`.

### 9.3 UI

- `src/ui/casescreen.js` (new): opening, cast, steps, dossier sheet, ending, result, debrief. Each part is its own card function (section 7). The question body of a step reuses the `best` and `all` bodies of `quiz.js` and `quizkinds.js`, with an option that submits without showing right or wrong (D3 = a).
- The field page and the module screen get a "Praktijkcasussen" row and link.
- A route `case` in `app.js`, with ✕ back to where the case was opened (`moduleexit.js`).
- i18n strings for the tier labels, the bands, "Dossier", "Drie maanden later", "Wat je niet kon weten".
- No film. A painting is optional: one per case for the opening card, asked as a request when the case is built (gouache, 3:2, style block, no people, so a plant hall or a loading dock). Never a blocker.

### 9.4 State and sync

- A record per case in `state.courses[subject].cases[caseId]`: `{ first, best, last, plays, lastDay, progress }`. `first` is the first play's share and stays; `progress` is `{ step, picks }` while a play is unfinished, so a case can be resumed, and is removed at the end.
- `storage.js`: `cases: {}` in `defaultState` for every subject, and a `cleanCases` in load.
- `sync.js`: a `mergeCases` in `mergeCourses`: `first` from the record with the earliest first play, `best` the higher, `plays` the higher, `last` and `lastDay` from the later play, `progress` from the later one or dropped when either side finished. Without it, the `...cy, ...cx` spread takes one side's `cases` whole and a play on the other device is lost.
- An old client keeps `cases` through that spread but cannot merge it; the loss is at most one play's record on one device. Acceptable, and the same as for any new key.

### 9.5 Tests first

1. Scoring: tiers to points, the `ask` mean, the `flag` mapping, the bands at 60 and 85 percent.
2. Flags: every `sets` reaches its `if` lines and ending variants; at most two ending variants are shown, harmful first.
3. XP: first play gives 30, plus 10 at 85 percent or more; a replay gives none; the bonus is never given on a replay.
4. Unlock: closed before the anchor module is done, open after.
5. Review ids: `eng.case.pomphuis#c1` is found by `questionById`, shows in the `eng` due list and nowhere else, and never enters a practice test.
6. Sync: `mergeCases` is idempotent and order-free; an unfinished play on one device and a finished one on the other keep the finished one.
7. Validator: each rule in 5.3 with a fixture that breaks it.
8. Medals unchanged: `medalFor` gives the same tier with and without case records (D6 = a).

Each new file, case and painting goes into `SHELL` in `sw.js`, and `CACHE` is bumped once per push.

## 10. Build order

| Step | What | Who | Opus review |
|---|---|---|---|
| 0 | Merijn answers D1 to D8 | integrator | no |
| 1 | Fact check of the two drafts (the [check] values, the sources), the blind tier check, then the final nl and en files | `sonnet` writer, `opus` tier check and review | yes (first cases of a new pattern) |
| 2 | Tests first (9.5), then `cases.js`, the validator rules, storage and `mergeCases` | `sonnet` | yes (sync and storage) |
| 3 | The case screen without the reel, the links on field and module screens, i18n, `SHELL` | `sonnet` | no, `sonnet` review |
| 4 | Merijn plays both cases on his phone | Merijn | no |
| 5 | After his yes: case briefs for the other seven fields, one at a time, each with its tier check and review | `opus` brief, `sonnet` writer and review | first case of each subject only |
| 6 | If the reel is approved: the case cards in the reel | `sonnet` | no |

The cases come after everything else in the queue (Merijn: low priority, item 11). Step 1 and steps 2 and 3 touch different files and can run as two agents at once.

## 11. Risks

1. **A case that is not domain-true.** One false detail (a supplier who would never say that, a wrong order of an 8D) and the case teaches practice wrongly, which is worse than no case. Mitigation: the truth table, the sources, the domain review, the [check] marks, and Merijn as first player; he works among these people.
2. **Tiers that are opinion.** The writer's taste becomes "the right answer". Mitigation: the blind tier check, `ok` treated as a real alternative, and a debrief that names a split where experts differ.
3. **Gotchas.** Tells in length or wording, or a tier whose reason is not in the story. Mitigation: the rules in 3.3 and the validator warnings.
4. **Writing cost.** A case is three to four times the work of a lesson, plus the tier check. Mitigation: two pilots first; one spine instead of branches; about 9 cases in all, not one per module.
5. **Learners optimising for the labels.** Mitigation: tiers hidden during play (D3 = a), XP for the first play only, no medals.
6. **Sync.** A new key in the course record. Mitigation: `mergeCases` with tests and an `opus` review.
7. **Tone.** A case with a harmful option at every step reads as a sermon. Mitigation: at least one step per case without a `harm` option is allowed and welcome.

## 12. Decisions for Merijn (multiple choice)

Answer by letter. The recommended option is first and marked.

1. **Waar staan de casussen?**
   a. Per vakgebied, in een blok "Praktijkcasussen" onder de modules, met een link op de module waar de casus het meest op leunt (aanbevolen)
   b. Per module, als laatste stap na Expert
   c. In een eigen scherm "Casussen" per vak
2. **Hoe vertakt een casus?**
   a. Eén verhaallijn: je keuzes kleuren wat er daarna gebeurt en hoe het afloopt, maar iedereen loopt dezelfde stappen (aanbevolen)
   b. Echte vertakkingen: na een keuze ga je een ander pad op (ongeveer twee keer zoveel werk per casus)
   c. Lineair: geen gevolgen in het verhaal, alleen de uitleg achteraf
3. **Wanneer zie je hoe goed je keuze was?**
   a. Pas aan het eind, in de nabespreking; tijdens de casus reageert alleen het verhaal (aanbevolen)
   b. Na elke stap, zoals bij een les
   c. Je kiest het zelf in de instellingen
4. **Wanneer gaat een casus open?**
   a. Als de module waar hij op leunt helemaal af is, alle vier de niveaus (aanbevolen)
   b. Als Gevorderd in die module af is
   c. Altijd open, met een advies wanneer je hem het best doet
5. **Hoeveel casussen, en in welke volgorde?**
   a. Eerst de twee uit dit ontwerp; jij speelt ze op je telefoon; daarna één per vakgebied (negen in totaal) (aanbevolen)
   b. Meteen twee per vakgebied (achttien)
   c. Eén per module (ongeveer veertig)
6. **XP, medailles en badges**
   a. XP bij de eerste keer spelen, extra XP bij een sterke eerste keer; geen invloed op medailles; een paar badges voor casussen (aanbevolen)
   b. Als (a), en een sterke casus telt ook als route naar goud voor de module
   c. Geen XP en geen badges: puur oefening
7. **Wat komt er terug in de herhaling?**
   a. Per casus twee korte vragen over de les van de casus, in een nieuwe situatie; de casus zelf kun je altijd opnieuw spelen, zonder XP (aanbevolen)
   b. De hele casus komt na 30 dagen eenmaal terug als suggestie
   c. Niets: een casus speel je één keer
8. **Casussen en de reel**
   a. Nu bouwen in de gewone stappenweergave, opgebouwd uit losse kaarten, zodat de reel ze later kan overnemen (aanbevolen)
   b. Wachten tot de reel is goedgekeurd en de casussen alleen in de reel bouwen

## Merijn's answers (23 Dec 2026)

D1 a: per subject, a block of practice cases under the modules, with a link from the module a case leans on. D2 a: one storyline that his choices colour. D3 a: quality of the choices only in the review at the end. D4 a: opens when the module it leans on is finished, all four levels. D5 a: two pilots, he plays them on his phone, then one per field, nine in all. D6 a: XP the first time, extra for a strong first try, a few badges, no effect on medals. D7 c: nothing comes back in the reviews (differs from the recommendation: drop the two review questions per case, the ids `#c1`, their tests and the due-list work; replaying stays possible, without XP). D8: on the card stack (asked anew now that the deck goes to every module); building starts when the deck is live everywhere.

## As built (23 Dec 2026, after the review of the core)

Where this differs from sections 2, 5 and 9, this holds; the reasons are in `docs/superpowers/content/reviews/cases-core-review.md`.

- The case files are `src/content/cases/<caseId>.nl.js` and `.en.js`, and they are the only copy. The list `CASES` is in `src/content/cases/index.js`. The drafts folder keeps the truth table, the sources and the played paths.
- A case has a version `v`; an ending variant has a `month`, and the two endings shown are told in the order of time.
- A half-finished run is `{ s, v, n, p }`: seed, version of the case, which play it is, and the picks.
- Step kinds are `choose` and `ask`. The kind `flag` (2.2) is not built: it has one right set of ticks, so it is a lesson question.
- `node src/content/courses/validate.js` replaces the script that checked the drafts.
- The screens (23 Dec 2026): `src/ui/casescreen.js` is the lesson's card stack, loaded on demand (`caseloader.js`); the block on the subject home and the row on the anchor module are `caseblock.js`. A choice is confirmed by turning the card. A run with two or more harmful picks is never "Verdedigbaar".
- The record is `state.courses.<subject>.cases.<caseId> = { plays, first, firstDay, done, progress }` (`src/core/caserecord.js`); `best`, `last` and `lastDay` of 9.4 are not kept. A record of a later case (an id of the shape `eng.case.x`) is carried along, so an older app does not drop it.
