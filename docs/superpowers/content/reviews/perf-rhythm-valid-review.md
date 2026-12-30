# Review: perf.rhythm validator repairs (commit 76dce620f)

Verdict: approved with small texts.

## Findings

1. decidemonth, terms: "Rood jaar / Red year" is not a trade term. Replace it with "Plantmanager / Plant manager", a word the lesson already uses in both languages; no teach text changes.
2. Bank b12: the key is the only option phrased as a question. Make it a statement; the source quote and the `why` stay.
3. moreteams ritual.0, en: "You recognise such a daily start for show like this" is stiff, and the sentence before it has no "for show" for "such" to point to.
4. triage ways.0, en (older than this diff): "is called escalating" does not match the term "Escalation", so the word cannot be tapped where it is introduced.

## Checked

- followup look.0, calendar month.1, tenminutes order.0, quarter list.0, monthly chart.1 and moreteams ritual.0 (nl): natural, same meaning, no contradiction. The `why` and rubric lines that say "wat gewoon was / what was usual" still agree with "gewoon niveau / usual level".
- Level order: decidemonth (Basis) comes before monthly (Werkkennis). "Bowlingkaart" and "Jaar tot nu toe" stay tappable in decidemonth without any change, because the lesson screen uses the glossary of the whole module (`src/ui/lesson.js`, `run(..., glossary([...]))`). Leaving them defined in monthly keeps the term positions of `pm.perform.monthly`.
- followup "Eigenaar": still defined in triage, so tappable in followup. triage "Escaleren": defined in cadence (Werkkennis, lower than triage).
- Links: every named lesson belongs to a live module or to data, kpis, goals, variation, dashboards or rhythm itself. None points at behaviour or conversation. Module names match task F2.
- Chart items (b25, b27, b29, b30 and the adjust.year lesson chart): each makes sense from `chartText` alone.
- No changed sentence gives away a recall, practice or bank item.

## Re-review 1

- **nl** review.nl.js, decidemonth, terms
  - Old: `{ term: 'Rood jaar', def: 'Een jaar waarin het totaal sinds januari het plan niet haalt.' },`
  - New: `{ term: 'Plantmanager', def: 'De leidinggevende van de hele fabriek, boven de afdelingshoofden.' },`
- **en** review.en.js, decidemonth, terms
  - Old: `{ term: 'Red year', def: 'A year in which the total since January does not meet the plan.' },`
  - New: `{ term: 'Plant manager', def: 'The person in charge of the whole plant, above the department heads.' },`
- **nl** bank.nl.js, b12, option
  - Old: `        '“Sanne, jij wacht op papier. Ik heb een pallet over, wil je die?”',`
  - New: `        '“Sanne, jij wacht op papier. Ik heb een pallet over, die mag je hebben.”',`
- **nl** bank.nl.js, b12, answer
  - Old: `answer: '“Sanne, jij wacht op papier. Ik heb een pallet over, wil je die?”',`
  - New: `answer: '“Sanne, jij wacht op papier. Ik heb een pallet over, die mag je hebben.”',`
- **en** bank.en.js, b12, option
  - Old: `        '“Sanne, you are waiting for paper. I have a spare pallet, want it?”',`
  - New: `        '“Sanne, you are waiting for paper. I have a spare pallet, take it.”',`
- **en** bank.en.js, b12, answer
  - Old: `answer: '“Sanne, you are waiting for paper. I have a spare pallet, want it?”',`
  - New: `answer: '“Sanne, you are waiting for paper. I have a spare pallet, take it.”',`
- **en** daystart.en.js, moreteams, ritual.0
  - Old: `You recognise such a daily start for show like this:`
  - New: `You can tell a daily start for show by this:`
- **en** daystart.en.js, triage, ways.0
  - Old: `Going up a level is called escalating.`
  - New: `Going up a level is called escalation.`

Tried on a scratch copy of the worktree: all eight replacements apply once each, validator passes, no lint findings for perf.rhythm, all terms tappable. `node --test`: 7 failures, the same seven names as in the author's run before these texts (six stand-in subject tests, one bank test that does not load the module's picture file).
