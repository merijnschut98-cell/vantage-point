# Review of the validator repair of perf.dashboards (lessons)

## Re-review 1

Reviewed 23 Dec 2026, repair commit e0ed874bf. Drafts were not edited. The replacements below were applied to a scratch copy and checked there.

### Verdict

Approved with small texts. No key, recall slot, practice item or bank item changed, and nothing gives an answer away.

### The checks

- **Changed sentences:** meaning and references hold in nl and en, apart from R1 to R4. `sketch` test, `layers` down, `owner` seen and after, `line`, `bars`, `zero`, `pie`, `meaning` ("Kleur naar betekenis" is explained by the rest of the sentence), `first`, `sidebyside`, `mix` and `message` need nothing.
- **Answers:** the changes add term names, not new content. No recall, practice or bank item is given away more than before, and no `why` is contradicted.
- **Links:** no sentence in the lessons or the bank names a lesson of a module that is not live when perf.dashboards ships. "Gedrag en prikkels" and "Ritme en overleg" (with their English titles) equal the titles in F2.
- **Charts:** every chart item in the lessons and the bank can be answered from `chartText`. Units are in the text through the axis unit, the series name or the stem. No replacement needed for this. One cosmetic point (R5): a chart title that ends in a question mark reads "?." in the text alternative.
- **nl and en:** same content. The select and match items did not change.

### Checked with all replacements applied (scratch copy)

Validator passes, lint 0 findings for perf.dashboards, every term tappable in nl and en. Bank check: 0 errors (the two known warnings, no num and no gap item), lint 0, chart check clean, nl and en the same shape. Node tests: 2462 pass, 7 fail: six from the stand-ins of the wiring script and `tests/bank.test.js`, because the script does not wire the bank pictures (F7).

### R1. variance scale: "an equal scale" is not English (Minor)

The old sentence already said "the same scale". Rename the term instead of bending the sentence; it stays tappable.

- **nl** notation.nl.js, variance, scale, teach
  - Old: `geef ze dan een gelijke schaal:`
  - New: `geef ze dan dezelfde schaal:`
- **nl** notation.nl.js, variance, terms
  - Old: `term: 'Gelijke schaal',`
  - New: `term: 'Dezelfde schaal',`
- **en** notation.en.js, variance, scale, teach
  - Old: `give them an equal scale:`
  - New: `give them the same scale:`
- **en** notation.en.js, variance, terms
  - Old: `term: 'Equal scale',`
  - New: `term: 'Same scale',`

### R2. dying: "Zo ontstaat een dood bord" announces a cause that does not follow (Minor)

"Zo ontstaat" / "This is how ... comes about" promises how it happens, but the next sentence lists the signs. "A dead board ... it dies" also runs in a circle.

- **nl** board.nl.js, alive, dying, teach
  - Old: `Zo ontstaat een dood bord: het sterft stil.`
  - New: `Een bord kan ongemerkt een dood bord worden.`
- **en** board.en.js, alive, dying, teach
  - Old: `This is how a dead board comes about: it dies quietly.`
  - New: `A board can quietly turn into a dead board.`

### R3. story ask: "Noem wat" reads as "name something" (Minor)

"Say what, for how long" is just as clipped, and "put a management question" is not idiomatic.

- **nl** board.nl.js, story, ask, teach
  - Old: `Noem wat, hoelang en wanneer jullie terugkomen.`
  - New: `Zeg daarin wat je vraagt, voor hoelang en wanneer jullie terugkomen.`
- **en** board.en.js, story, ask, teach
  - Old: `put a management question: one to which senior management can say yes or no. Say what, for how long and when you come back.`
  - New: `ask a management question: one that senior management can answer with yes or no. Say what you want, for how long and when you come back.`

### R4. period: a chart is not itself the "uitsnede" (Minor)

The term is defined as the period and the groups that a chart shows.

- **nl** charts.nl.js, mislead, period, teach
  - Old: `Elke grafiek is een uitsnede.`
  - New: `Elke grafiek toont een uitsnede.`
- **en** charts.en.js, mislead, period, teach
  - Old: `Every chart is a selection.`
  - New: `Every chart shows a selection.`

### R5. question.pick: the text alternative reads "Welke grafiek geeft antwoord?." (Minor, older than this repair)

One file holds both languages.

- **en** charts.pictures.js, question.pick, title
  - Old: `L('Which chart answers it?',`
  - New: `L('Four charts to choose from',`
- **nl** charts.pictures.js, question.pick, title
  - Old: `'Welke grafiek geeft antwoord?'), axis`
  - New: `'Vier grafieken om uit te kiezen'), axis`
