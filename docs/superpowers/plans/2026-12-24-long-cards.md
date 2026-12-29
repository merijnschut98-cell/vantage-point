# Long cards: where the second card goes (24 December)

Plan only, nothing built. Limits and measure: `scripts/cardwords.mjs` (example 120 words). The twenty examples below were shortened and reviewed; all are still over the limit in nl and en, and what is left teaches something. They need a second card.

## Recommended build: split the example inside its micro lesson

- An optional field on the example, `split: '<first words of card 2>'`, per language. `text` stays one string, so the validator (picture labels), the film fallback text and the lint read it as they do now.
- `reelCards` (src/core/reel.js) makes two example cards from it, as `splitBlock` already does for read cards; the old flow (`partItems` in src/ui/lesson.js) needs the same or may keep one card. The second card carries what closes the card now: pictures after `'example'`, the film link, `said`, and for a faded example the question and the answer.
- `scripts/cardwords.mjs` counts the two pieces; their lines leave `tests/fixtures/long-cards-pending.json`.
- Stored progress: no effect. Progress is kept per part id (`parts[partId] = { ts, ok }`), not per card. Part ids, `tests/fixtures/micro-parts-pins.json`, the questions and their ids do not change. A passed lesson stays passed; a half-done one resumes at the same micro lesson.

## Not recommended

- A new micro lesson for the second half: part ids are pinned in order and a new one can only be appended (`tests/progresskeep.test.js`), so it cannot go before the parts that follow. An appended half would be out of order, needs its own question, and a learner in the middle of the lesson must do one part more before it counts as passed.
- Moving the second half to a read card (`teach`): no effect on progress, but pictures are placed by the number of the teach block (`after: <n>`), which would shift, and it is no longer part of the example.

## Split points

Words per card, nl / en. All these examples are worked ones; none has a picture placed on the example itself.

| Lesson / part | Words (nl / en) | Card 2 starts at (nl / en) | Card 1; card 2 |
|---|---|---|---|
| `eng.process.types/residence` | 52 + 89 / 60 + 96 | "Productie wil" / "Production wants" | the rule and the calculation; then what a faster flow does |
| `eng.reliability.weibull/case` | 46 + 107 / 48 + 118 | "De reliability engineer" / "The reliability engineer" | the first, wrong fit; then what the engineer finds and does |
| `eng.cost.costprice/practice` | 58 + 95 / 61 + 99 | "Reken regel" / "Work line by line" | the data of the bracket; then the sum and the advice |
| `eng.cost.makebuy/practice` | 69 + 72 / 77 + 71 | "Vergelijk alleen" / "Compare only" | the two prices; then the comparison |
| `pm.approach.families/example` | 80 + 77 / 78 + 79 | "Lean-verbeteren:" / "Lean improvement:" | predictive and agile; then lean, DMAIC and hybrid |
| `pm.plan.wbs/package` | 99 + 66 / 103 + 77 | "Onder (1)" / "Under (1)" | goal and deliverables; then work packages |
| `pm.land.standardwork/wip` | 106 + 53 / 118 + 57 | "Stap 3" / "Step 3" | takt, time and sequence; then work-in-process and the sheet |
| `pm.stuck.diagnose/fixes` | 93 + 73 / 97 + 75 | "Dit lijkt" / "This looks" | the situation; then diagnosis and what to do |
| `pm.stuck.pressure/options` | 96 + 84 / 98 + 78 | "Bereid opties" / "Prepare options" | the call and your first answer; then the options and the advice |
| `pm.lead.feedback/receive` | 72 + 68 / 75 + 66 | "Stap 2" / "Step 2" | situation and permission; then SBI and the question |
| `pm.lead.self/recover` | 54 + 114 / 43 + 108 | "Stap 1" / "Step 1" | the meeting; then the three steps |
| `pm.portfolio.programme/board` | 72 + 95 / 72 + 85 | "Je maakt er" / "You make it" | three projects; then the programme |
| `pm.portfolio.prioritise/saynot` | 75 + 91 / 77 + 85 | "Waarde per engineersdag" / "Value per engineer day" | the five projects; then the ranking |
| `pm.portfolio.benefits/follow` | 67 + 91 / 65 + 89 | "Haal de problemen" / "Separate the two" | the question of the CFO; then what you do |
| `pm.consult.proposal/options` | 84 + 94 / 81 + 95 | "Pagina één" / "Page one" | the call; then the proposal |
| `pm.consult.pricing/case` | 73 + 99 / 73 + 103 | "Gok niet" / "Do not bet" | the request; then the price |
| `pm.consult.independence/secret` | 106 + 72 / 111 + 74 | "Vraag deze week" / "Ask for an hour" | the dilemma; then the talk |
| `pm.consult.account/broaden` | 68 + 83 / 68 + 80 | "Feliciteer haar" / "Congratulate her" | where things stand; then the coffee |
| `pm.consult.practice/no` | 67 + 106 / 73 + 104 | "Reken het uit" / "Work it out" | the two offers; then the weighing |
| `pm.scaled.piplanning/board` | 79 + 93 / 84 + 108 | "De Capaciteitscheck hangt" / "The capacity check depends" | the objectives; then the board |

## The rest of the list

The other entries in `tests/fixtures/long-cards-pending.json` have not been judged yet: each is first shortened, and only gets a split point when what is left teaches something. Read cards are never over (the reel already cuts them at 90 words). Explanations over 60 words are shortened, not split.
