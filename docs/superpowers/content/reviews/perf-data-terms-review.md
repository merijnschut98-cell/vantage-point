# perf.data: glossary terms that open the wrong meaning

Scope: every place where a term of the module opens (nl and en), and the term hints of the question stems. The replacements were tried on a scratch copy: validator and lint pass, every term stays tappable in its own lesson. Apply them in the order given.

## Findings

1. EN `Note` (a short sentence next to a number) opens on the verb note and on handover, record-field and method notes. Renamed to `Caveat`, with the wording in trust.en.js goodenough and bank b-items following.
2. EN `Report` (a calculated view) opens on fault and inspection reports and on the verb reports; it also showed as a stem hint there. Renamed to `Management report`.
3. `Totaal` / `Total` (all kinds of work together) opens on weekly totals and totals of cases. Definition widened to cases or kinds of work (nl and en).

## Re-review 1

- **en** trust.en.js, goodenough, teach, choices
  - Old: `Use it with a note: the reader must know something.`
  - New: `Use it with a caveat: the reader must know something.`
- **en** trust.en.js, goodenough, micro lesson title
  - Old: `title: 'Writing a note',`
  - New: `title: 'Writing a caveat',`
- **en** trust.en.js, goodenough, teach, note
  - Old: `A good note says three things`
  - New: `A good caveat says three things`
- **en** bank.en.js, b17, source quote
  - Old: `A good note says three things`
  - New: `A good caveat says three things`
- **en** trust.en.js, goodenough, five, ask
  - Old: `what do you put in the note?`
  - New: `what do you put in the caveat?`
- **en** trust.en.js, goodenough, five, reveal
  - Old: `Until then, use it with a note.`
  - New: `Until then, use it with a caveat.`
- **en** trust.en.js, goodenough, recall question
  - Old: `Which note helps the reader most?`
  - New: `Which caveat helps the reader most?`
- **en** trust.en.js, goodenough, match pair
  - Old: `'Use it with a note'],`
  - New: `'Use it with a caveat'],`
- **en** bank.en.js, b19, option
  - Old: `Propose: use it, add a note, repair it first or stop showing it`
  - New: `Propose: use it, add a caveat, repair it first or stop showing it`
- **en** trust.en.js, goodenough, model answer
  - Old: `we can use the number with a short note.`
  - New: `we can use the number with a short caveat.`
- **en** trust.en.js, goodenough, terms
  - Old: `term: 'Note', def:`
  - New: `term: 'Caveat', def:`
- **en** source.en.js, path, teach, three words
  - Old: `A report is the calculated view that people read`
  - New: `A management report is the calculated view that people read`
- **en** source.en.js, path, terms
  - Old: `term: 'Report', def:`
  - New: `term: 'Management report', def:`
- **en** shape.en.js, mix, terms
  - Old: `def: 'All kinds of work together in one number.'`
  - New: `def: 'All cases or kinds of work together in one number.'`
- **nl** shape.nl.js, mix, terms
  - Old: `def: 'Alle soorten werk samen in één getal.'`
  - New: `def: 'Alle gevallen of soorten werk samen in één getal.'`

## Re-review 2

Second review, 23 Dec 2026. This section is the complete final list. All three findings hold: 14 replacements accepted unchanged, 1 changed ("three words" became "three terms", because "management report" is two words), 0 dropped.


- **en** trust.en.js, goodenough, teach, choices
  - Old: `Use it with a note: the reader must know something.`
  - New: `Use it with a caveat: the reader must know something.`
- **en** trust.en.js, goodenough, micro lesson title
  - Old: `title: 'Writing a note',`
  - New: `title: 'Writing a caveat',`
- **en** trust.en.js, goodenough, teach, note
  - Old: `A good note says three things`
  - New: `A good caveat says three things`
- **en** bank.en.js, b17, source quote
  - Old: `A good note says three things`
  - New: `A good caveat says three things`
- **en** trust.en.js, goodenough, five, ask
  - Old: `what do you put in the note?`
  - New: `what do you put in the caveat?`
- **en** trust.en.js, goodenough, five, reveal
  - Old: `Until then, use it with a note.`
  - New: `Until then, use it with a caveat.`
- **en** trust.en.js, goodenough, recall question
  - Old: `Which note helps the reader most?`
  - New: `Which caveat helps the reader most?`
- **en** trust.en.js, goodenough, match pair
  - Old: `'Use it with a note'],`
  - New: `'Use it with a caveat'],`
- **en** bank.en.js, b19, option
  - Old: `Propose: use it, add a note, repair it first or stop showing it`
  - New: `Propose: use it, add a caveat, repair it first or stop showing it`
- **en** trust.en.js, goodenough, model answer
  - Old: `we can use the number with a short note.`
  - New: `we can use the number with a short caveat.`
- **en** trust.en.js, goodenough, terms
  - Old: `term: 'Note', def:`
  - New: `term: 'Caveat', def:`
- **en** source.en.js, path, teach, three words
  - Old: `You will meet three words here. The source is the place where a piece of data was first recorded, for example the fault system. An extract is a copy of a selection from that source, often in Excel. A report is the calculated view that people read`
  - New: `You will meet three terms here. The source is the place where a piece of data was first recorded, for example the fault system. An extract is a copy of a selection from that source, often in Excel. A management report is the calculated view that people read`
- **en** source.en.js, path, terms
  - Old: `term: 'Report', def:`
  - New: `term: 'Management report', def:`
- **en** shape.en.js, mix, terms
  - Old: `def: 'All kinds of work together in one number.'`
  - New: `def: 'All cases or kinds of work together in one number.'`
- **nl** shape.nl.js, mix, terms
  - Old: `def: 'Alle soorten werk samen in één getal.'`
  - New: `def: 'Alle gevallen of soorten werk samen in één getal.'`
