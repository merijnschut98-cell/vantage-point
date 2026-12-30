# perf.variation: glossary terms that open the wrong meaning

Scope: every place where a term of the module opens (nl and en), and the term hints of the question stems. The replacements were tried on a scratch copy: validator and lint pass, every term stays tappable in its own lesson. Apply them in the order given.

## Findings

1. NL `Bovengrens` (limit of the moving range) opens on the ordinary upper limit. Renamed to `Bovengrens van het bewegend bereik`.
2. NL `Laten` (change nothing on purpose) opens on laten zien. Changed to tonen.
3. EN `Run` opens on the verb run (run checks, time runs, run the van). Renamed to `Long run`; rule two now uses the term.
4. `Reeks` (same side of the average) also opens on the run chart line, where the middle line is the median. NL definition now says middle line.
5. Stem hint of signals r3 hands over the answer; own hint added.

## Re-review 1

- **nl** signal.nl.js, signals, terms
  - Old: `term: 'Bovengrens',`
  - New: `term: 'Bovengrens van het bewegend bereik',`
- **nl** compare.nl.js, polite, teach
  - Old: `“Mag ik je de andere maanden laten zien?”`
  - New: `“Mag ik je de andere maanden tonen?”`
- **nl** compare.nl.js, polite, teach
  - Old: `“Mag ik er één grafiek bij laten zien?”`
  - New: `“Mag ik er één grafiek bij tonen?”`
- **nl** compare.nl.js, polite, reveal
  - Old: `“Mag ik u de 24 maanden laten zien?`
  - New: `“Mag ik u de 24 maanden tonen?`
- **nl** signal.nl.js, readchart, pre question
  - Old: `Je wilt in een grafiek laten zien hoe ver`
  - New: `Je wilt in een grafiek tonen hoe ver`
- **nl** signal.nl.js, readchart, terms
  - Old: `def: 'Een aantal weken op rij aan dezelfde kant van het gemiddelde.'`
  - New: `def: 'Een aantal weken op rij aan dezelfde kant van de middellijn.'`
- **en** signal.en.js, readchart, teach
  - Old: `eight weeks in a row on the same side of the average is a signal too`
  - New: `a long run, eight weeks on one side of the average, is a signal too`
- **en** bank.en.js, b5, source quote
  - Old: `'eight weeks in a row on the same side of the average is a signal too'`
  - New: `'a long run, eight weeks on one side of the average, is a signal too'`
- **en** signal.en.js, readchart, terms
  - Old: `term: 'Run', def: 'A number of weeks in a row on the same side of the average.'`
  - New: `term: 'Long run', def: 'Enough weeks in a row on the same side of the middle line to be a signal.'`
- **nl** signal.nl.js, signals, recall 4, own hint
  - Old: `q: 'Je berekent natuurlijke procesgrenzen uit de weekdata van een team. Wat vertellen die grenzen je over het proces?',`
  - New: `q: 'Je berekent natuurlijke procesgrenzen uit de weekdata van een team. Wat vertellen die grenzen je over het proces?', hint: 'Denk aan het verschil tussen wat een proces doet en wat je ervan wilt.',`
- **en** signal.en.js, signals, recall 4, own hint
  - Old: `q: 'You calculate natural process limits from a team’s weekly data. What do those limits tell you about the process?',`
  - New: `q: 'You calculate natural process limits from a team’s weekly data. What do those limits tell you about the process?', hint: 'Think of the difference between what a process does and what you want from it.',`

## Re-review 2

Second review, 23 Dec 2026. This section is the complete final list. 6 replacements accepted unchanged, 1 changed (the nl definition of Reeks), 4 dropped (the "laten tonen" rewordings) and replaced by 2 new ones: the term Laten becomes "Bewust laten". That also stops it opening in the question stems boardcompare practice and culture practice, which the four rewordings did not reach. The definition no longer starts with "Bewust", so the term question does not give itself away.

- **nl** signal.nl.js, signals, terms
  - Old: `term: 'Bovengrens',`
  - New: `term: 'Bovengrens van het bewegend bereik',`
- **nl** decide.nl.js, react, terms
  - Old: `{ term: 'Laten', def: 'Bewust niets veranderen en zeggen wanneer je weer kijkt.'`
  - New: `{ term: 'Bewust laten', def: 'Niets veranderen, als keuze, en zeggen wanneer je weer kijkt.'`
- **nl** decide.nl.js, react, three, teach
  - Old: `Laten: je verandert niets.`
  - New: `Bewust laten: je verandert niets.`
- **nl** signal.nl.js, readchart, terms
  - Old: `def: 'Een aantal weken op rij aan dezelfde kant van het gemiddelde.'`
  - New: `def: 'Zoveel weken op rij aan dezelfde kant van de middellijn dat het een signaal is.'`
- **en** signal.en.js, readchart, teach
  - Old: `eight weeks in a row on the same side of the average is a signal too`
  - New: `a long run, eight weeks on one side of the average, is a signal too`
- **en** bank.en.js, b5, source quote
  - Old: `'eight weeks in a row on the same side of the average is a signal too'`
  - New: `'a long run, eight weeks on one side of the average, is a signal too'`
- **en** signal.en.js, readchart, terms
  - Old: `term: 'Run', def: 'A number of weeks in a row on the same side of the average.'`
  - New: `term: 'Long run', def: 'Enough weeks in a row on the same side of the middle line to be a signal.'`
- **nl** signal.nl.js, signals, recall 4, own hint
  - Old: `q: 'Je berekent natuurlijke procesgrenzen uit de weekdata van een team. Wat vertellen die grenzen je over het proces?',`
  - New: `q: 'Je berekent natuurlijke procesgrenzen uit de weekdata van een team. Wat vertellen die grenzen je over het proces?', hint: 'Denk aan het verschil tussen wat een proces doet en wat je ervan wilt.',`
- **en** signal.en.js, signals, recall 4, own hint
  - Old: `q: 'You calculate natural process limits from a team’s weekly data. What do those limits tell you about the process?',`
  - New: `q: 'You calculate natural process limits from a team’s weekly data. What do those limits tell you about the process?', hint: 'Think of the difference between what a process does and what you want from it.',`
