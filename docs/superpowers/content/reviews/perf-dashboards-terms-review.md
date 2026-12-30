# perf.dashboards: glossary terms that open the wrong meaning

Scope: every place where a term of the module opens (nl and en), and the term hints of the question stems. The replacements were tried on a scratch copy: validator and lint pass, every term stays tappable in its own lesson. Apply them in the order given.

## Findings

1. NL `Kijken` (check at a fixed moment) opens on looking back and forth at a legend. Reworded.
2. NL `Melding` (alert to one person) opens on fault reports. Changed to storingsmeldingen.
3. EN `View` (screen of the dashboard) opens on comes into view. Reworded.
4. Stem hint of board r1 (SQDC) hands over the answer; own hint added.

## Re-review 1

- **nl** charts.nl.js, clean, teach
  - Old: `Een losse legenda laat de lezer heen en weer kijken.`
  - New: `Door een losse legenda moeten de ogen van de lezer heen en weer.`
- **nl** charts.nl.js, question, teach
  - Old: `Hoeveel meldingen had Zuid in mei?`
  - New: `Hoeveel storingsmeldingen had Zuid in mei?`
- **nl** charts.nl.js, question, worked example
  - Old: `Een netbeheerder telt per maand de meldingen.`
  - New: `Een netbeheerder telt per maand de storingsmeldingen.`
- **en** board.en.js, three, teach
  - Old: `the phone comes into view.`
  - New: `the phone becomes an option.`
- **nl** board.nl.js, board, recall 2, own hint
  - Old: `q: 'Waar staat SQDC voor op een prestatiebord?',`
  - New: `q: 'Waar staat SQDC voor op een prestatiebord?', hint: 'Het zijn vier Engelse woorden; het eerste gaat over veiligheid.',`
- **en** board.en.js, board, recall 2, own hint
  - Old: `q: 'What does SQDC stand for on a performance board?',`
  - New: `q: 'What does SQDC stand for on a performance board?', hint: 'They are four words; the first is about safety.',`

## Re-review 2

Second review, 23 Dec 2026. This section is the complete final list. All 6 replacements accepted unchanged, 0 changed, 0 dropped.

- **nl** charts.nl.js, clean, teach
  - Old: `Een losse legenda laat de lezer heen en weer kijken.`
  - New: `Door een losse legenda moeten de ogen van de lezer heen en weer.`
- **nl** charts.nl.js, question, teach
  - Old: `Hoeveel meldingen had Zuid in mei?`
  - New: `Hoeveel storingsmeldingen had Zuid in mei?`
- **nl** charts.nl.js, question, worked example
  - Old: `Een netbeheerder telt per maand de meldingen.`
  - New: `Een netbeheerder telt per maand de storingsmeldingen.`
- **en** board.en.js, three, teach
  - Old: `the phone comes into view.`
  - New: `the phone becomes an option.`
- **nl** board.nl.js, board, recall 2, own hint
  - Old: `q: 'Waar staat SQDC voor op een prestatiebord?',`
  - New: `q: 'Waar staat SQDC voor op een prestatiebord?', hint: 'Het zijn vier Engelse woorden; het eerste gaat over veiligheid.',`
- **en** board.en.js, board, recall 2, own hint
  - Old: `q: 'What does SQDC stand for on a performance board?',`
  - New: `q: 'What does SQDC stand for on a performance board?', hint: 'They are four words; the first is about safety.',`
