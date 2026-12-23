# perf.kpis: glossary terms that open the wrong meaning

Scope: every place where a term of the module opens (nl and en), and the term hints of the question stems. The replacements were tried on a scratch copy: validator and lint pass, every term stays tappable in its own lesson. Apply them in the order given.

## Findings

1. `Gat` / `Gap` (objective without a measure on the strategy map) opens on the distance to a realistic level and on a missing piece of the tree. Sentences reworded (nl and en, with bank quotes).
2. EN `Outcome` (effect for the customer) opens on a calculated result (restating, multiplication). Changed to result.
3. EN `Guard` (counter-measure) opens on the verb guards (board manager). Changed to watches.
4. Stem hints that hand over the answer get their own hint: meaning r1, dictionary r0, basket r1, steer r0, steer r1, strategymap pre0, drivers r2, shape r0.

## Re-review 1

- **nl** old.nl.js, stop, teach
  - Old: `Zoek de tak met het grootste gat tot een realistisch niveau. Dat`
  - New: `Zoek de tak die het verst van een realistisch niveau af zit. Dat`
- **nl** bank.nl.js, b4, source quote
  - Old: `quote: 'Zoek de tak met het grootste gat tot een realistisch niveau.'`
  - New: `quote: 'Zoek de tak die het verst van een realistisch niveau af zit.'`
- **en** old.en.js, stop, teach
  - Old: `Look for the branch with the biggest gap to a realistic level. That`
  - New: `Look for the branch that is furthest from a realistic level. That`
- **en** bank.en.js, b4, source quote
  - Old: `quote: 'Look for the branch with the biggest gap to a realistic level.'`
  - New: `quote: 'Look for the branch that is furthest from a realistic level.'`
- **nl** tree.nl.js, depends, teach
  - Old: `ontbreekt er een stuk, dan zit er een gat in de boom. Bij twijfel`
  - New: `ontbreekt er een stuk, dan is de boom niet compleet. Bij twijfel`
- **nl** bank.nl.js, b29, source quote
  - Old: `ontbreekt er een stuk, dan zit er een gat in de boom.'`
  - New: `ontbreekt er een stuk, dan is de boom niet compleet.'`
- **en** tree.en.js, depends, teach
  - Old: `if a piece is missing, there is a gap in the tree. When in doubt`
  - New: `if a piece is missing, the tree is not complete. When in doubt`
- **en** bank.en.js, b29, source quote
  - Old: `if a piece is missing, there is a gap in the tree.'`
  - New: `if a piece is missing, the tree is not complete.'`
- **en** define.en.js, restate, teach
  - Old: `and not just the outcome per week.`
  - New: `and not just the result per week.`
- **en** old.en.js, factors, teach
  - Old: `The outcome of a multiplication is called a product.`
  - New: `The result of a multiplication is called a product.`
- **en** few.en.js, grow, teach
  - Old: `who also guards the limit on the number of numbers. Without`
  - New: `who also watches the limit on the number of numbers. Without`
- **nl** define.nl.js, meaning, recall 2, own hint
  - Old: `q: 'Welke vier vragen beantwoordt een operationele definitie van een cijfer?',`
  - New: `q: 'Welke vier vragen beantwoordt een operationele definitie van een cijfer?', hint: 'Denk aan alles waarover twee mensen die meten het oneens kunnen zijn.',`
- **en** define.en.js, meaning, recall 2, own hint
  - Old: `q: 'Which four questions does an operational definition of a number answer?',`
  - New: `q: 'Which four questions does an operational definition of a number answer?', hint: 'Think of everything two people who measure could disagree about.',`
- **nl** define.nl.js, dictionary, recall 1, own hint
  - Old: `q: 'Een regel in het KPI-woordenboek heeft iets extra’s boven de KPI-kaart van een team. Wat is dat?',`
  - New: `q: 'Een regel in het KPI-woordenboek heeft iets extra’s boven de KPI-kaart van een team. Wat is dat?', hint: 'Denk aan wat je nodig hebt als een definitie later verandert.',`
- **en** define.en.js, dictionary, recall 1, own hint
  - Old: `q: 'An entry in a KPI dictionary holds something extra compared with the KPI card of a team. What is it?',`
  - New: `q: 'An entry in a KPI dictionary holds something extra compared with the KPI card of a team. What is it?', hint: 'Think of what you need when a definition changes later.',`
- **nl** few.nl.js, basket, recall 2, own hint
  - Old: `q: 'Een persteam duwt op stuks per uur, met uitval in procenten als bewaker. De operators tellen de uitval zelf en worden beoordeeld op stuks per uur. Wat is hier het probleem?',`
  - New: `q: 'Een persteam duwt op stuks per uur, met uitval in procenten als bewaker. De operators tellen de uitval zelf en worden beoordeeld op stuks per uur. Wat is hier het probleem?', hint: 'Kijk wie wat telt, en wie daar belang bij heeft.',`
- **en** few.en.js, basket, recall 2, own hint
  - Old: `q: 'A press team pushes on parts per hour, with scrap in percent as the guard. The operators count the scrap themselves and are judged on parts per hour. What is the problem here?',`
  - New: `q: 'A press team pushes on parts per hour, with scrap in percent as the guard. The operators count the scrap themselves and are judged on parts per hour. What is the problem here?', hint: 'Look at who counts what, and who gains from the result.',`
- **nl** old.nl.js, steer, recall 1, own hint
  - Old: `q: 'Welke van deze is een voorlopende indicator voor leverbetrouwbaarheid?',`
  - New: `q: 'Welke van deze is een voorlopende indicator voor leverbetrouwbaarheid?', hint: 'Zoek het cijfer dat al beweegt voordat er iets te laat is.',`
- **en** old.en.js, steer, recall 1, own hint
  - Old: `q: 'Which of these is a leading indicator for on-time delivery?',`
  - New: `q: 'Which of these is a leading indicator for on-time delivery?', hint: 'Look for the number that moves before anything is late.',`
- **nl** old.nl.js, steer, recall 2, own hint
  - Old: `q: 'Wat maakt van een cijfer een KPI?',`
  - New: `q: 'Wat maakt van een cijfer een KPI?', hint: 'Denk aan het verschil tussen een cijfer op een lijst en een cijfer dat stuurt.',`
- **en** old.en.js, steer, recall 2, own hint
  - Old: `q: 'What turns a figure into a KPI?',`
  - New: `q: 'What turns a figure into a KPI?', hint: 'Think of the difference between a number in a list and a number that steers.',`
- **nl** old.nl.js, strategymap, pre 1, own hint
  - Old: `q: 'Hoe verbindt de strategiekaart van Kaplan en Norton de vier invalshoeken van de balanced scorecard?',`
  - New: `q: 'Hoe verbindt de strategiekaart van Kaplan en Norton de vier invalshoeken van de balanced scorecard?', hint: 'Denk aan hoe het ene doel het andere mogelijk maakt.',`
- **en** old.en.js, strategymap, pre 1, own hint
  - Old: `q: 'How does Kaplan and Norton’s strategy map connect the four perspectives of the balanced scorecard?',`
  - New: `q: 'How does Kaplan and Norton’s strategy map connect the four perspectives of the balanced scorecard?', hint: 'Think of how one objective makes the next one possible.',`
- **nl** tree.nl.js, drivers, recall 3, own hint
  - Old: `q: 'In de boom van de aansluiting zijn “intake” en “ontwerp en vergunningen” samen de tak “voorbereiding”. Een collega voegt “vergunningen aanvragen” toe als aparte tak naast “ontwerp en vergunningen”. Wat is er mis?',`
  - New: `q: 'In de boom van de aansluiting zijn “intake” en “ontwerp en vergunningen” samen de tak “voorbereiding”. Een collega voegt “vergunningen aanvragen” toe als aparte tak naast “ontwerp en vergunningen”. Wat is er mis?', hint: 'Ga na onder welke tak een vergunningsaanvraag nu al valt.',`
- **en** tree.en.js, drivers, recall 3, own hint
  - Old: `q: 'In the connection tree, “intake” and “design and permits” together are the branch “preparation”. A colleague adds “apply for permits” as a separate branch next to “design and permits”. What is wrong?',`
  - New: `q: 'In the connection tree, “intake” and “design and permits” together are the branch “preparation”. A colleague adds “apply for permits” as a separate branch next to “design and permits”. What is wrong?', hint: 'Check under which branch a permit application already falls.',`
- **nl** tree.nl.js, shape, recall 1, own hint
  - Old: `q: 'Welke van deze is een goede reden om een logische boom te tekenen in plaats van een rekenboom?',`
  - New: `q: 'Welke van deze is een goede reden om een logische boom te tekenen in plaats van een rekenboom?', hint: 'Denk aan wat een rekenboom nodig heeft voordat je hem kunt tekenen.',`
- **en** tree.en.js, shape, recall 1, own hint
  - Old: `q: 'Which of these is a good reason to draw a logic tree instead of a math tree?',`
  - New: `q: 'Which of these is a good reason to draw a logic tree instead of a math tree?', hint: 'Think of what a math tree needs before you can draw it.',`

## Re-review 2

Second review, 23 Dec 2026. This section is the complete final list. 25 replacements accepted unchanged, 2 changed (the strategymap pre 1 hint, nl and en: it restated the key, a chain of cause and effect), 0 dropped.

- **nl** old.nl.js, stop, teach
  - Old: `Zoek de tak met het grootste gat tot een realistisch niveau. Dat`
  - New: `Zoek de tak die het verst van een realistisch niveau af zit. Dat`
- **nl** bank.nl.js, b4, source quote
  - Old: `quote: 'Zoek de tak met het grootste gat tot een realistisch niveau.'`
  - New: `quote: 'Zoek de tak die het verst van een realistisch niveau af zit.'`
- **en** old.en.js, stop, teach
  - Old: `Look for the branch with the biggest gap to a realistic level. That`
  - New: `Look for the branch that is furthest from a realistic level. That`
- **en** bank.en.js, b4, source quote
  - Old: `quote: 'Look for the branch with the biggest gap to a realistic level.'`
  - New: `quote: 'Look for the branch that is furthest from a realistic level.'`
- **nl** tree.nl.js, depends, teach
  - Old: `ontbreekt er een stuk, dan zit er een gat in de boom. Bij twijfel`
  - New: `ontbreekt er een stuk, dan is de boom niet compleet. Bij twijfel`
- **nl** bank.nl.js, b29, source quote
  - Old: `ontbreekt er een stuk, dan zit er een gat in de boom.'`
  - New: `ontbreekt er een stuk, dan is de boom niet compleet.'`
- **en** tree.en.js, depends, teach
  - Old: `if a piece is missing, there is a gap in the tree. When in doubt`
  - New: `if a piece is missing, the tree is not complete. When in doubt`
- **en** bank.en.js, b29, source quote
  - Old: `if a piece is missing, there is a gap in the tree.'`
  - New: `if a piece is missing, the tree is not complete.'`
- **en** define.en.js, restate, teach
  - Old: `and not just the outcome per week.`
  - New: `and not just the result per week.`
- **en** old.en.js, factors, teach
  - Old: `The outcome of a multiplication is called a product.`
  - New: `The result of a multiplication is called a product.`
- **en** few.en.js, grow, teach
  - Old: `who also guards the limit on the number of numbers. Without`
  - New: `who also watches the limit on the number of numbers. Without`
- **nl** define.nl.js, meaning, recall 2, own hint
  - Old: `q: 'Welke vier vragen beantwoordt een operationele definitie van een cijfer?',`
  - New: `q: 'Welke vier vragen beantwoordt een operationele definitie van een cijfer?', hint: 'Denk aan alles waarover twee mensen die meten het oneens kunnen zijn.',`
- **en** define.en.js, meaning, recall 2, own hint
  - Old: `q: 'Which four questions does an operational definition of a number answer?',`
  - New: `q: 'Which four questions does an operational definition of a number answer?', hint: 'Think of everything two people who measure could disagree about.',`
- **nl** define.nl.js, dictionary, recall 1, own hint
  - Old: `q: 'Een regel in het KPI-woordenboek heeft iets extra’s boven de KPI-kaart van een team. Wat is dat?',`
  - New: `q: 'Een regel in het KPI-woordenboek heeft iets extra’s boven de KPI-kaart van een team. Wat is dat?', hint: 'Denk aan wat je nodig hebt als een definitie later verandert.',`
- **en** define.en.js, dictionary, recall 1, own hint
  - Old: `q: 'An entry in a KPI dictionary holds something extra compared with the KPI card of a team. What is it?',`
  - New: `q: 'An entry in a KPI dictionary holds something extra compared with the KPI card of a team. What is it?', hint: 'Think of what you need when a definition changes later.',`
- **nl** few.nl.js, basket, recall 2, own hint
  - Old: `q: 'Een persteam duwt op stuks per uur, met uitval in procenten als bewaker. De operators tellen de uitval zelf en worden beoordeeld op stuks per uur. Wat is hier het probleem?',`
  - New: `q: 'Een persteam duwt op stuks per uur, met uitval in procenten als bewaker. De operators tellen de uitval zelf en worden beoordeeld op stuks per uur. Wat is hier het probleem?', hint: 'Kijk wie wat telt, en wie daar belang bij heeft.',`
- **en** few.en.js, basket, recall 2, own hint
  - Old: `q: 'A press team pushes on parts per hour, with scrap in percent as the guard. The operators count the scrap themselves and are judged on parts per hour. What is the problem here?',`
  - New: `q: 'A press team pushes on parts per hour, with scrap in percent as the guard. The operators count the scrap themselves and are judged on parts per hour. What is the problem here?', hint: 'Look at who counts what, and who gains from the result.',`
- **nl** old.nl.js, steer, recall 1, own hint
  - Old: `q: 'Welke van deze is een voorlopende indicator voor leverbetrouwbaarheid?',`
  - New: `q: 'Welke van deze is een voorlopende indicator voor leverbetrouwbaarheid?', hint: 'Zoek het cijfer dat al beweegt voordat er iets te laat is.',`
- **en** old.en.js, steer, recall 1, own hint
  - Old: `q: 'Which of these is a leading indicator for on-time delivery?',`
  - New: `q: 'Which of these is a leading indicator for on-time delivery?', hint: 'Look for the number that moves before anything is late.',`
- **nl** old.nl.js, steer, recall 2, own hint
  - Old: `q: 'Wat maakt van een cijfer een KPI?',`
  - New: `q: 'Wat maakt van een cijfer een KPI?', hint: 'Denk aan het verschil tussen een cijfer op een lijst en een cijfer dat stuurt.',`
- **en** old.en.js, steer, recall 2, own hint
  - Old: `q: 'What turns a figure into a KPI?',`
  - New: `q: 'What turns a figure into a KPI?', hint: 'Think of the difference between a number in a list and a number that steers.',`
- **nl** old.nl.js, strategymap, pre 1, own hint
  - Old: `q: 'Hoe verbindt de strategiekaart van Kaplan en Norton de vier invalshoeken van de balanced scorecard?',`
  - New: `q: 'Hoe verbindt de strategiekaart van Kaplan en Norton de vier invalshoeken van de balanced scorecard?', hint: 'Vraag je af: als dit doel lukt, wat doet dat voor de andere doelen?',`
- **en** old.en.js, strategymap, pre 1, own hint
  - Old: `q: 'How does Kaplan and Norton’s strategy map connect the four perspectives of the balanced scorecard?',`
  - New: `q: 'How does Kaplan and Norton’s strategy map connect the four perspectives of the balanced scorecard?', hint: 'Ask yourself: if one objective succeeds, what does that do for the others?',`
- **nl** tree.nl.js, drivers, recall 3, own hint
  - Old: `q: 'In de boom van de aansluiting zijn “intake” en “ontwerp en vergunningen” samen de tak “voorbereiding”. Een collega voegt “vergunningen aanvragen” toe als aparte tak naast “ontwerp en vergunningen”. Wat is er mis?',`
  - New: `q: 'In de boom van de aansluiting zijn “intake” en “ontwerp en vergunningen” samen de tak “voorbereiding”. Een collega voegt “vergunningen aanvragen” toe als aparte tak naast “ontwerp en vergunningen”. Wat is er mis?', hint: 'Ga na onder welke tak een vergunningsaanvraag nu al valt.',`
- **en** tree.en.js, drivers, recall 3, own hint
  - Old: `q: 'In the connection tree, “intake” and “design and permits” together are the branch “preparation”. A colleague adds “apply for permits” as a separate branch next to “design and permits”. What is wrong?',`
  - New: `q: 'In the connection tree, “intake” and “design and permits” together are the branch “preparation”. A colleague adds “apply for permits” as a separate branch next to “design and permits”. What is wrong?', hint: 'Check under which branch a permit application already falls.',`
- **nl** tree.nl.js, shape, recall 1, own hint
  - Old: `q: 'Welke van deze is een goede reden om een logische boom te tekenen in plaats van een rekenboom?',`
  - New: `q: 'Welke van deze is een goede reden om een logische boom te tekenen in plaats van een rekenboom?', hint: 'Denk aan wat een rekenboom nodig heeft voordat je hem kunt tekenen.',`
- **en** tree.en.js, shape, recall 1, own hint
  - Old: `q: 'Which of these is a good reason to draw a logic tree instead of a math tree?',`
  - New: `q: 'Which of these is a good reason to draw a logic tree instead of a math tree?', hint: 'Think of what a math tree needs before you can draw it.',`
