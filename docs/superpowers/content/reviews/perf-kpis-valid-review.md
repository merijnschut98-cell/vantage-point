# Review of the validator repair of perf.kpis (lessons)

## Re-review 1

Reviewed 23 Dec 2026, repair commit c3ac039b5. Drafts were not edited. All replacements below were tried on a scratch copy (`/tmp/claude-0/s/442179695426/scratchpad/rereview-kpis-valid/`, `patch.py`): validator passes, bank 0 errors, lint 0 findings for perf.kpis, node tests the same 7 failures as without them (2462 pass).

### Verdict

Approved with small texts: three Important items (R1 to R3), six Minor ones. No recall slot moved.

### The checks

- **Shortened shape blocks:** every point that a recall, practice, situation or bank item needs is still taught (the three conditions, parallel steps, interaction and guard, where to go deeper, one owner, scorecard against tree). The dropped “je tekent niet drie bomen maar één” is carried by “Eén boom wordt op verschillende diepten gelezen”. Only R7 and R8.
- **“Twee niveaus erbij”:** true. The picture shows one extra level (three boxes) under finding the cause, so the old text contradicted it. The new wording matches.
- **New `simpler` texts:** all four explain the same idea truly and in everyday words. No change.
- **Pushbacks:** all three fit the scene and a learner who answered well. R1, R3 and R4.
- **Terms:** Schrapvraag, Kwartaalproef, Bordbeheerder, Terugwerken, Beïnvloedbaar, Voorspellend, Vertraging tussen twee lijnen, Wisselwerking tussen takken, Gedeelde tak and Naast elkaar meten are worth keeping. “Diepte van een boom” exists mainly to be a term (its definition sums up the part); it may go, but does no harm. No bank item uses any of the term names.
- **Chain picture:** see below. R6.
- **nl and en:** same, except R9. **Recall slots:** none changed; the one practice change is the reordered select-all in `dictionary`, same keys. **Bank:** `check.mjs` gives 0 errors, the two known warnings.
- **Outside this diff, for the wiring:** node test 96 (`tests/bank.test.js`) reports that the bank charts of b24 and b38 are “not a chart in the module’s picture file”, although the wired copy has them; it also failed before the repair.

### The chain picture

Rendered at 320 and 390 px, nl and en (the 320 px shots were taken during the fade-in). It reads well at both widths: four steps in order, both companies side by side, nothing cut off. It teaches the chain and lets the learner compare the two examples. It does not show working back and does not need to: it sits in the part with the four words, and working back comes in `findlead`. A table is enough; arrows would add little. The long cell “aansluitingen die in bedrijf zijn” wraps over four lines; that is acceptable.

### R1. basket pushback: the model answer fails its own rubric (Important)

Rubric point 2 is “explains why someone else measures the guard”; the model only says the crew “had better not”. Add the reason the lesson teaches. In the same nl line, “ranken” is English. The second nl change (the spoken line) is a small one: “haar” for a crew is stiff in speech.

- **nl** few.nl.js, basket pushback
  - Old: `“Iemand anders laten meten kost extra werk. Laat de ploeg haar eigen uitval gewoon zelf tellen.”`
  - New: `“Iemand anders laten meten kost extra werk. Laat de ploeg gewoon zelf de uitval tellen.”`
  - Old: `“Vergelijken kan op de kern: die twee cijfers zijn voor beide teams gelijk. De eigen cijfers zijn om te sturen, niet om te ranken. Het tellen door een ander kan klein blijven, bijvoorbeeld wat de volgende stap afkeurt. Een ploeg die op een cijfer wordt beoordeeld, kan beter niet zelf haar bewaker tellen.”`
  - New: `“Vergelijken kan op de kern: die twee cijfers zijn voor beide teams gelijk. De eigen cijfers zijn om te sturen, niet voor een ranglijst. Wie op een cijfer wordt beoordeeld en zelf de bewaker telt, kan die mooier maken dan het werk is. Het tellen door een ander kan klein blijven, bijvoorbeeld wat de volgende stap afkeurt.”`
- **en** few.en.js, basket pushback model
  - Old: `The count by someone else can stay small, for example what the next step rejects. A crew that is judged on a number had better not count its own guard.`
  - New: `A crew that is judged on a number and counts its own guard can make it look better than the work is. The count by someone else can stay small, for example what the next step rejects.`

### R2. prune: the board manager is “a name, and a limit” (Important)

The sentence changed for the term now says a board manager consists of a name and a limit, and in Dutch you do not “afspreken” a person.

- **nl** few.nl.js, prune, part grow
  - Old: `Spreek eerst een bordbeheerder af: een naam, en een grens op het aantal cijfers.`
  - New: `Spreek eerst af wie bordbeheerder is: één naam, die ook de grens op het aantal cijfers bewaakt.`
- **en** few.en.js, prune, part grow
  - Old: `Agree on a board manager first: a name, and a limit on the number of numbers.`
  - New: `First agree who is board manager: one name, who also guards the limit on the number of numbers.`

### R3. prune pushback: English says the opposite, Dutch is off (Important)

“Do not go past all the owners” reads as “do not bypass them” or is unclear. “Only the measuring I stop later” is Dutch word order. “Spreekt hij vooraf, dan weet u” means “if he speaks beforehand”.

- **nl** few.nl.js, prune pushback model
  - Old: `“Van het bord halen kan meteen. Alleen het meten stoppen doe ik later:`
  - New: `“Van het bord halen kan meteen. Alleen met meten stoppen we later:`
  - Old: `Spreekt hij vooraf, dan weet u ook wat verplicht is.`
  - New: `In die gesprekken hoor ik ook wat verplicht is.`
- **en** few.en.js, prune pushback
  - Old: `“Do not go past all the owners first.`
  - New: `“Do not go and see every owner first.`
  - Old: `“Taking them off the board can happen at once. Only the measuring I stop later:`
  - New: `“We can take them off the board right away. I would only stop measuring later:`
  - Old: `Talking beforehand also shows you what is required.`
  - New: `The talks also show what is required.`

### R4. choose pushback: the material number gets no place (Minor)

The model’s own rubric says “says where the number goes”; for the material number it does not. “Daar kun je de regiomanager hem laten zien” is also awkward.

- **nl** few.nl.js, choose pushback model
  - Old: `kun je de regiomanager hem laten zien. Voor het materiaalcijfer vraag ik bij de inkoop wie erop handelt.`
  - New: `kun je hem aan de regiomanager laten zien. Voor het materiaalcijfer vraag ik bij de inkoop wie erop handelt; wij zien het in het rapport.`
- **en** few.en.js, choose pushback model
  - Old: `For the material number I ask purchasing who acts on it.`
  - New: `For the material number I ask purchasing who acts on it, and we still see it in the report.`

### R5. predict: “die je verwacht” now belongs to the lines (Minor)

Changed to make the term tappable; it now reads “two lines that you expect”. The term stays tappable.

- **nl** lead.nl.js, predict, part delay
  - Old: `Zo toets je de vertraging tussen twee lijnen die je verwacht.`
  - New: `Zo toets je de verwachte vertraging tussen twee lijnen.`
- **en** lead.en.js, predict, part delay
  - Old: `That is how you test the delay between two lines that you expect.`
  - New: `That is how you test the expected delay between two lines.`

### R6. chain, part story: “left to right” against a picture that runs top to bottom (Minor)

The new table puts the chain from top to bottom. “Leg de keten naast elkaar” was already odd.

- **nl** lead.nl.js, chain, part story
  - Old: `Leg de keten naast elkaar en loop hem van links naar rechts.`
  - New: `Zet de keten op een rij en loop hem van input naar outcome.`
- **en** lead.en.js, chain, part story
  - Old: `Lay the chain side by side and walk it from left to right.`
  - New: `Lay out the chain and walk it from input to outcome.`

### R7. shape, part audience: “een van hen” has no clear referent in nl (Minor)

“Van planning én het veld ... een van hen ... het andere team”: “het veld” is not a team. The English is fine.

- **nl** tree.nl.js, shape, part audience
  - Old: `Een gedeelde tak, zoals wachten op een ploeg, hangt van planning én het veld af. Geef een van hen de rol van eigenaar en het andere team een ondersteunend cijfer, anders is de tak van niemand.`
  - New: `Een gedeelde tak, zoals wachten op een ploeg, hangt van twee teams af: planning en veld. Geef één team de rol van eigenaar en het andere een ondersteunend cijfer, anders is de tak van niemand.`

### R8. shape, part fit: the third condition lost the formula (Minor)

“Het resultaat ontstaat echt zo” follows a bracket about units, so “zo” points nowhere. The condition is what `pre` and recall 1 test. The block stays within 90 words. The English is fine.

- **nl** tree.nl.js, shape, part fit
  - Old: `de takken overlappen niet, en het resultaat ontstaat echt zo.`
  - New: `de takken overlappen niet, en de formule is echt hoe het resultaat ontstaat.`

### R9. shape gist: nl and en differ (Minor)

The English dropped “measure”. Both changes keep the gist within 25 words. Apply as one replacement.

- **en** tree.en.js, shape gist
  - Old: `Decide per branch whether a formula fits and how deep to go: deep where the gap is big and unclear, shallow where nobody can act.`
  - New: `Decide per branch on formula and depth: deep where the gap is big and unclear, shallow where nobody can measure or act.`
