# Review of the validator repair of perf.behaviour (lessons)

## Re-review 1

Reviewed 23 Dec 2026, repair commit e0978bee7. Drafts were not edited. The replacements below were applied to a scratch copy and checked there.

R2 and R4 include the two bank source quotes (b23, b3) that quote the changed sentences; without them the validator fails.

### Verdict

Approved with small texts. The repair changed no key, option, recall slot, practice item or bank item, and nothing gives an answer away.

### The checks

- **Changed sentences:** true and the same meaning in nl and en, apart from R1 and R2. "Ook dat is erkenning" fits the definition of Erkenning.
- **askred:** "Open vraag / Open question" is what the card teaches ("Stel een open vraag ... en ga ervan uit dat er iets is"). The assumption stays in the teach text, so pre, recall, `why` and rubric still fit. "Zorgvraag / worry question" is used nowhere else.
- **Removed terms:** a junior can follow. Pick and "first time right" are explained in the sentence where they appear (attention and payround examples, and again in the payround and redesign situations), HR in the fine example, Dagoverleg stays tappable through the attention term.
- **Terms from the whole module:** confirmed. `src/ui/lesson.js` passes the glossary of the whole module to the lesson text, and `linkTerms` also matches plurals. See R3 to R5.
- **Research claims:** scope and source unchanged.
- **Answers:** no changed sentence gives away an item or contradicts a `why`.
- **Links:** no sentence in lessons or bank names a lesson of a module that is not live at W6. "De leidinggevende coachen in het overleg" is live as `pm.perform.coach` until W7 and keeps its title in the conversation draft. Lesson and module titles match.
- **Charts:** every bank chart item can be answered from `chartText` with its stem; the lesson charts are explained by their teach text.

### R1. askred hour: "Vergeet ook het terugkoppelen niet" reads as tacked on (Minor)

The sentence before already says when he hears back and "then you do it".

- **nl** red.nl.js, askred, hour, teach
  - Old: `Vergeet ook het terugkoppelen niet.`
  - New: `Tot slot moet je terugkoppelen wat eruit kwam.`
- **en** red.en.js, askred, hour, teach
  - Old: `Do not forget to report back.`
  - New: `Then you report back what happened.`

### R2. recognise money: "the cash" now points at nothing (Minor)

The sentence before says "a money bonus" since the repair. Dutch "het geld" still works.

- **en** reward.en.js, recognise, money, teach
  - Old: `output after the cash even fell`
  - New: `output after the money even fell`
- **en** bank.en.js, b23, source quote
  - Old: `output after the cash even fell`
  - New: `output after the money even fell`

### R3. The term "Grens / Limit" opens in four other places with the wrong meaning (Major)

It means the payout point, but opens on: the green threshold (gaming, nl "met de grens op 90%"), what you can keep to yourself (confidence, nl and en), control limits (blame, en "chart with limits") and legal limits (payround, en "set limits"). One rename in bonusread repairs all of them.

- **nl** reward.nl.js, bonusread, teach
  - Old: `De grens is het punt waarboven geld komt.`
  - New: `De uitbetaalgrens is het punt waarboven geld komt.`
- **nl** reward.nl.js, bonusread, terms
  - Old: `term: 'Grens',`
  - New: `term: 'Uitbetaalgrens',`
- **en** reward.en.js, bonusread, teach
  - Old: `The limit is the point above which money comes.`
  - New: `The payout threshold is the point above which money comes.`
- **en** reward.en.js, bonusread, terms
  - Old: `term: 'Limit',`
  - New: `term: 'Payout threshold',`

### R4. "fine" in the sense of all right opens the penalty "Fine" (Major, English only, older than this repair)

- **en** target.en.js, attention, teach
  - Old: `If you can do without it, fine.`
  - New: `If you can do without it, no problem.`
- **en** bank.en.js, b3, source quote
  - Old: `If you can do without it, fine.`
  - New: `If you can do without it, no problem.`
- **en** reward.en.js, recognise, money, teach
  - Old: `another says it mostly turns out fine.`
  - New: `another says it is usually not so bad.`
- **en** red.en.js, askred, call, teach
  - Old: `a call for nothing now and then is fine.`
  - New: `a call for nothing now and then is no problem.`

### R5. "Client" is defined as a person, but opens on the company (Minor, English only, older than this repair)

"At a client", "who the adviser is at the client" and "the client's rules" mean the company. Dutch uses "klant" there and "Opdrachtgever" for the person.

- **en** red.en.js, blame, terms
  - Old: `def: 'The person at the company who gave the assignment and decides about it.'`
  - New: `def: 'The company you do an assignment for, or the person there who gave it and decides about it.'`
