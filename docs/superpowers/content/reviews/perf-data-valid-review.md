# Review of the validator repair of perf.data (lessons)

## Re-review 1

Reviewed 23 Dec 2026, repair commit dd5949472. Drafts were not edited. All replacements below were applied to a scratch copy and checked there.

### Verdict

Approved with small texts. No key or recall slot changed, nothing gives an answer away.

### The checks

- **Changed sentences:** meaning and references hold in nl and en, apart from R1 to R4. `reasons`, `ways`, `stays`, `leads`, `rules`, `swap`, `beside` and the other `stop` change need nothing.
- **burden/drop and b11:** nothing new is given away. The old card already said that stopping is for the owner of the work process, and the practice order item and the worked example already name the process owner. b11 tests a taught idea on a new case. Only the wording (R2).
- **Five select-all questions:** same key positions in nl and en, answers unchanged, no explanation points at a position.
- **collect.pictures.js:** the same as the removed README block; the values match the worked examples of `record` and `routine` in both languages. Readable at 320 px, light and dark, nothing cut off.
- **b10 and b26:** neither lesson rejects the `close` answer. b10: `burden`, part `who`, teaches asking when it was last used, and also waiting long enough. b26: `extract` says to ask (worked example) and allows leaving lines out if you state how many and why (pushback model). No change.
- **Nine chart items** (b12, b20, b32, b33, b35, b36, b38, b40, b41): read as `chartText` output in both languages. Each can be answered from the text alone; no chart relies on an axis title. No change.
- **Links:** `worst` (R5) and, not in this diff, `goodenough` part `five`, which names a lesson of `perf.kpis`, not live when perf.data ships (R6, R-8). The other quoted lesson titles are in live modules or in perf.data itself.

### Checked with all replacements applied (scratch copy)

Bank check: 0 errors, the one known warning (no num item), lint 0. Wired copy: validator passes; `coursecontent` and `selectallorder` tests green; the one failure in `tests/bank.test.js` is the known missing chart pictures (F7).

### R1. trace: "a trace of five things" reads badly (Minor)

- **nl** source.nl.js, corrections, trace
  - Old: `Laat bij elke correctie een spoor achter van vijf dingen, elk in een eigen veld:`
  - New: `Laat bij elke correctie een spoor achter. Leg daarvoor vijf dingen vast, elk in een eigen veld:`
- **en** source.en.js, corrections, trace
  - Old: `Leave a trace of five things for each correction, each in a field of its own:`
  - New: `Leave a trace for each correction. Record five things, each in a field of its own:`

### R2. drop: the owner now decides twice, under two names (Minor)

"Eigenaar van het werkproces" and then "Voor de rest besluit de proceseigenaar" read as two people, or as if the owner only decides on the rest. The term stays tappable. Bank item b11 quotes the first sentence, so its source quote changes too.

- **nl** collect.nl.js, burden, drop
  - Old: `Stoppen is een besluit van de eigenaar van het werkproces, niet van wie er genoeg van heeft.`
  - New: `Stoppen is een besluit van de proceseigenaar, niet van wie er genoeg van heeft.`
  - Old: `Voor de rest besluit de proceseigenaar: stoppen, samenvoegen of korter maken.`
  - New: `Voor de rest: stop, voeg samen of maak korter.`
- **en** collect.en.js, burden, drop
  - Old: `Stopping is a decision for the owner of the work process, not for whoever is fed up with it.`
  - New: `Stopping is a decision for the process owner, not for whoever is fed up with it.`
  - Old: `For the rest the process owner decides: stop, merge or shorten.`
  - New: `For the rest: stop, merge or shorten.`
- **nl** bank.nl.js, b11, source quote (must follow the card)
  - Old: `Stoppen is een besluit van de eigenaar van het werkproces, niet van wie er genoeg van heeft.`
  - New: `Stoppen is een besluit van de proceseigenaar, niet van wie er genoeg van heeft.`
- **en** bank.en.js, b11, source quote
  - Old: `Stopping is a decision for the owner of the work process, not for whoever is fed up with it.`
  - New: `Stopping is a decision for the process owner, not for whoever is fed up with it.`

### R3. trial: you run a shift, you do not "hold" it (Minor)

- **nl** collect.nl.js, routine, trial
  - Old: `Houd eerst een proefdienst:`
  - New: `Draai eerst een proefdienst:`
- **en** collect.en.js, routine, trial
  - Old: `First hold a trial shift:`
  - New: `First run a trial shift:`

### R4. open: "een openstaand geval ontbreekt" sounds like one particular case (Minor)

- **nl** shape.nl.js, summary, open
  - Old: `Kijk voor je rapporteert of er een openstaand geval ontbreekt.`
  - New: `Kijk voor je rapporteert of er geen openstaand geval ontbreekt.`

### R5. worst: old module name (Important)

The module is "Indicatoren die sturen". "Wat een cijfer verbergt in één zin" also reads as a number that hides inside one sentence.

- **nl** shape.nl.js, blindspot, worst
  - Old: `Wat een cijfer verbergt in één zin, hoort bij de module over KPI’s.`
  - New: `Hoe je in één zin zegt wat een cijfer verbergt, hoort bij de module Indicatoren die sturen.`
- **en** shape.en.js, blindspot, worst
  - Old: `What a number hides, in one sentence, belongs to the module on KPIs.`
  - New: `How to say in one sentence what a number hides belongs to the module Indicators that steer.`

### R6. five: names a lesson of a module that is not live yet (Important)

- **nl** trust.nl.js, goodenough, five
  - Old: `gebruik dan de controle uit de les Wie is eigenaar van de definitie?`
  - New: `gebruik dan de controle uit de module Indicatoren die sturen.`
- **en** trust.en.js, goodenough, five
  - Old: `use the check from the lesson Who owns the definition?`
  - New: `use the check from the module Indicators that steer.`
