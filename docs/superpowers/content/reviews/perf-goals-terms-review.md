# perf.goals: glossary terms that open the wrong meaning

Scope: every place where a term of the module opens (nl and en), and the term hints of the question stems. The replacements were tried on a scratch copy: validator and lint pass, every term stays tappable in its own lesson. Apply them in the order given.

## Findings

1. NL `Eigenaar` (person on a line) opens on people owning a plan. Reworded.
2. NL `Toezegging` (weekly 4DX promise) opens on what departments commit to and on re-promised delivery dates. Reworded.
3. `Means` / `Middelen` (actions) opens on people and money (NL) and on the verb means (EN). EN renamed to `The means`; both definitions now include people and money where needed.
4. NL `Objective` opens inside management by objectives. NL term `Sturen op doelstellingen` renamed to `Management by objective`.
5. `Doel` / `Goal` (what and why) opens on OGSM Goals, which are numbers. Definition extended.
6. `Objective` (short statement in words) opens on numeric hoshin objectives. Definition widened.
7. `Actieplan` / `Action plan` (under each Strategy) opens on the action plan under a key result. Definition widened.
8. EN `Promise` (weekly promise) opens on promises to customers. Reworded.
9. `Score` (key result grade) opens on a person's own score in the group goal study. Changed to result (nl and en).
10. Stem hints that hand over the answer get their own hint: linesight pre0, linesight r0, hoshin pre0, hoshin r1, wig r2, smart r0, targets r1, okrbasics r0, okrwrite r2.

## Re-review 1

- **nl** cascade.nl.js, catchball, teach
  - Old: `en eigenaar van zijn.`
  - New: `en dat zij als het hunne zien.`
- **nl** cascade.nl.js, matrix, teach
  - Old: `Tel de toezeggingen van de afdelingen op tegenover het doel`
  - New: `Tel op wat de afdelingen toezeggen, leg dat naast het doel`
- **nl** goal.nl.js, method, reveal
  - Old: `meten tegen nieuwe toezeggingen.`
  - New: `meten tegen nieuwe leverbeloftes.`
- **en** cascade.en.js, means, terms
  - Old: `term: 'Means', def:`
  - New: `term: 'The means', def:`
- **nl** cascade.nl.js, means, terms
  - Old: `def: 'De acties of veranderingen waarmee een team zijn doel gaat halen.'`
  - New: `def: 'Waarmee een team zijn doel gaat halen: acties of veranderingen, en soms mensen en geld.'`
- **en** cascade.en.js, means, terms
  - Old: `'The means', def: 'The actions or changes by which a team will reach its goal.'`
  - New: `'The means', def: 'What a team will reach its goal with: actions or changes, and sometimes people and money.'`
- **nl** goal.nl.js, deming, terms
  - Old: `term: 'Sturen op doelstellingen', def: 'Managen met getalsdoelen per niveau of persoon (management by objective);`
  - New: `term: 'Management by objective', def: 'Managen met getalsdoelen per niveau of persoon (sturen op doelstellingen);`
- **nl** goal.nl.js, smart, terms
  - Old: `term: 'Doel', def: 'Wat je wilt bereiken en waarom, zoals minder klachten van klanten.'`
  - New: `term: 'Doel', def: 'Wat je wilt bereiken en waarom, zoals minder klachten van klanten. In OGSM zijn de Goals de Objective in cijfers.'`
- **en** goal.en.js, smart, terms
  - Old: `def: 'What you want to achieve and why, such as fewer customer complaints.'`
  - New: `def: 'What you want to achieve and why, such as fewer customer complaints. In OGSM, the Goals are the Objective in numbers.'`
- **nl** okr.nl.js, okrbasics, terms
  - Old: `def: 'Een korte zin in woorden over waar je heen wilt.'`
  - New: `def: 'Waar je heen wilt; in OGSM en OKR een korte zin in woorden.'`
- **en** okr.en.js, okrbasics, terms
  - Old: `def: 'A short statement in words of where you want to go.'`
  - New: `def: 'Where you want to go; in OGSM and OKR a short statement in words.'`
- **nl** ogsm.nl.js, onepage, terms
  - Old: `def: 'De acties onder elke Strategy, met wat, wie en voor wanneer.'`
  - New: `def: 'De acties met wat, wie en voor wanneer, in OGSM onder elke Strategy.'`
- **en** ogsm.en.js, onepage, terms
  - Old: `def: 'The actions under each Strategy, with what, who and by when.'`
  - New: `def: 'The actions with what, who and by when, in OGSM under each Strategy.'`
- **en** cascade.en.js, clash, teach
  - Old: `and promises short delivery times;`
  - New: `and offers short delivery times;`
- **en** ogsm.en.js, onepage, worked example
  - Old: `because we deliver what we promise.`
  - New: `because we deliver what we say we will.`
- **en** ogsm.en.js, onepage, worked example
  - Old: `Strategy 2: promise dates only from the real plan.`
  - New: `Strategy 2: give dates only from the real plan.`
- **nl** goal.nl.js, team, teach
  - Old: `gericht op de eigen score het groepsresultaat`
  - New: `gericht op het eigen resultaat het groepsresultaat`
- **en** goal.en.js, team, teach
  - Old: `aimed at one’s own score hurt`
  - New: `aimed at one’s own result hurt`
- **nl** cascade.nl.js, linesight, pre 1, own hint
  - Old: `q: 'Een fabriek wil meer orders op tijd leveren. Wanneer heeft een assemblageteam zichtlijn?',`
  - New: `q: 'Een fabriek wil meer orders op tijd leveren. Wanneer heeft een assemblageteam zichtlijn?', hint: 'Stel je voor dat je een teamlid vraagt waarom zijn werk ertoe doet voor de fabriek.',`
- **en** cascade.en.js, linesight, pre 1, own hint
  - Old: `q: 'A plant wants to deliver more orders on time. When does an assembly team have line of sight?',`
  - New: `q: 'A plant wants to deliver more orders on time. When does an assembly team have line of sight?', hint: 'Imagine asking a team member why their work matters to the plant.',`
- **nl** cascade.nl.js, linesight, recall 1, own hint
  - Old: `q: 'Wat is een cascade van doelen?',`
  - New: `q: 'Wat is een cascade van doelen?', hint: 'Denk aan water dat van trede naar trede valt.',`
- **en** cascade.en.js, linesight, recall 1, own hint
  - Old: `q: 'What is a cascade of goals?',`
  - New: `q: 'What is a cascade of goals?', hint: 'Think of water falling from step to step.',`
- **nl** cascade.nl.js, hoshin, pre 1, own hint
  - Old: `q: 'Wat is catchball in hoshin kanri?',`
  - New: `q: 'Wat is catchball in hoshin kanri?', hint: 'Denk aan de naam: een bal die heen en weer gaat.',`
- **en** cascade.en.js, hoshin, pre 1, own hint
  - Old: `q: 'In hoshin kanri, what is catchball?',`
  - New: `q: 'In hoshin kanri, what is catchball?', hint: 'Think of the name: a ball going back and forth.',`
- **nl** cascade.nl.js, hoshin, recall 2, own hint
  - Old: `q: 'Wat onderscheidt een doorbraakdoel in het jaarplan van de dagelijkse sturing aan het bord?',`
  - New: `q: 'Wat onderscheidt een doorbraakdoel in het jaarplan van de dagelijkse sturing aan het bord?', hint: 'Denk aan wat dagelijkse sturing doet, en wat daar niet in past.',`
- **en** cascade.en.js, hoshin, recall 2, own hint
  - Old: `q: 'What sets a breakthrough objective in the annual plan apart from daily management at the board?',`
  - New: `q: 'What sets a breakthrough objective in the annual plan apart from daily management at the board?', hint: 'Think of what daily management does, and what does not fit in it.',`
- **nl** execution.nl.js, wig, recall 3, own hint
  - Old: `q: 'Wat voegt een voorlopend cijfer toe aan een achterlopend cijfer?',`
  - New: `q: 'Wat voegt een voorlopend cijfer toe aan een achterlopend cijfer?', hint: 'Denk aan het moment waarop je het resultaat pas ziet.',`
- **en** execution.en.js, wig, recall 3, own hint
  - Old: `q: 'What does a lead measure add to a lag measure?',`
  - New: `q: 'What does a lead measure add to a lag measure?', hint: 'Think of the moment at which you first see the result.',`
- **nl** goal.nl.js, smart, recall 1, own hint
  - Old: `q: 'Waar staat de A van SMART voor in de oorspronkelijke versie van Doran uit 1981?',`
  - New: `q: 'Waar staat de A van SMART voor in de oorspronkelijke versie van Doran uit 1981?', hint: 'Het is niet de A van ‘acceptabel’ die je vaak hoort.',`
- **en** goal.en.js, smart, recall 1, own hint
  - Old: `q: 'In Doran’s original 1981 version, what does the A in SMART stand for?',`
  - New: `q: 'In Doran’s original 1981 version, what does the A in SMART stand for?', hint: 'It is not the A of “achievable” that you often hear.',`
- **nl** goal.nl.js, targets, recall 2, own hint
  - Old: `q: 'Waarom werk je met een bandbreedte in plaats van één doelwaarde?',`
  - New: `q: 'Waarom werk je met een bandbreedte in plaats van één doelwaarde?', hint: 'Denk aan wat een cijfer van week tot week doet.',`
- **en** goal.en.js, targets, recall 2, own hint
  - Old: `q: 'Why use a target range instead of a single point?',`
  - New: `q: 'Why use a target range instead of a single point?', hint: 'Think of what a number does from week to week.',`
- **nl** okr.nl.js, okrbasics, recall 1, own hint
  - Old: `q: 'Welke rol hebben de kernresultaten in een OKR?',`
  - New: `q: 'Welke rol hebben de kernresultaten in een OKR?', hint: 'Vraag je af hoe je na drie maanden weet of het gelukt is.',`
- **en** okr.en.js, okrbasics, recall 1, own hint
  - Old: `q: 'What is the role of the key results in an OKR?',`
  - New: `q: 'What is the role of the key results in an OKR?', hint: 'Ask how you would know, after three months, whether it worked.',`
- **nl** okr.nl.js, okrwrite, recall 3, own hint
  - Old: `q: 'Waarvoor is de wekelijkse check-in op OKR’s vooral bedoeld?',`
  - New: `q: 'Waarvoor is de wekelijkse check-in op OKR’s vooral bedoeld?', hint: 'Denk aan het verschil met een verslag aan de baas.',`
- **en** okr.en.js, okrwrite, recall 3, own hint
  - Old: `q: 'What is the weekly check-in on OKRs mainly for?',`
  - New: `q: 'What is the weekly check-in on OKRs mainly for?', hint: 'Think of how it differs from a report to the boss.',`

## Re-review 2

Second review, 23 Dec 2026. This section is the complete final list. 28 replacements accepted unchanged, 8 changed (four hints, nl and en: linesight recall 1, hoshin pre 1, smart recall 1, targets recall 2), 0 dropped.

- **nl** cascade.nl.js, catchball, teach
  - Old: `en eigenaar van zijn.`
  - New: `en dat zij als het hunne zien.`
- **nl** cascade.nl.js, matrix, teach
  - Old: `Tel de toezeggingen van de afdelingen op tegenover het doel`
  - New: `Tel op wat de afdelingen toezeggen, leg dat naast het doel`
- **nl** goal.nl.js, method, reveal
  - Old: `meten tegen nieuwe toezeggingen.`
  - New: `meten tegen nieuwe leverbeloftes.`
- **en** cascade.en.js, means, terms
  - Old: `term: 'Means', def:`
  - New: `term: 'The means', def:`
- **nl** cascade.nl.js, means, terms
  - Old: `def: 'De acties of veranderingen waarmee een team zijn doel gaat halen.'`
  - New: `def: 'Waarmee een team zijn doel gaat halen: acties of veranderingen, en soms mensen en geld.'`
- **en** cascade.en.js, means, terms
  - Old: `'The means', def: 'The actions or changes by which a team will reach its goal.'`
  - New: `'The means', def: 'What a team will reach its goal with: actions or changes, and sometimes people and money.'`
- **nl** goal.nl.js, deming, terms
  - Old: `term: 'Sturen op doelstellingen', def: 'Managen met getalsdoelen per niveau of persoon (management by objective);`
  - New: `term: 'Management by objective', def: 'Managen met getalsdoelen per niveau of persoon (sturen op doelstellingen);`
- **nl** goal.nl.js, smart, terms
  - Old: `term: 'Doel', def: 'Wat je wilt bereiken en waarom, zoals minder klachten van klanten.'`
  - New: `term: 'Doel', def: 'Wat je wilt bereiken en waarom, zoals minder klachten van klanten. In OGSM zijn de Goals de Objective in cijfers.'`
- **en** goal.en.js, smart, terms
  - Old: `def: 'What you want to achieve and why, such as fewer customer complaints.'`
  - New: `def: 'What you want to achieve and why, such as fewer customer complaints. In OGSM, the Goals are the Objective in numbers.'`
- **nl** okr.nl.js, okrbasics, terms
  - Old: `def: 'Een korte zin in woorden over waar je heen wilt.'`
  - New: `def: 'Waar je heen wilt; in OGSM en OKR een korte zin in woorden.'`
- **en** okr.en.js, okrbasics, terms
  - Old: `def: 'A short statement in words of where you want to go.'`
  - New: `def: 'Where you want to go; in OGSM and OKR a short statement in words.'`
- **nl** ogsm.nl.js, onepage, terms
  - Old: `def: 'De acties onder elke Strategy, met wat, wie en voor wanneer.'`
  - New: `def: 'De acties met wat, wie en voor wanneer, in OGSM onder elke Strategy.'`
- **en** ogsm.en.js, onepage, terms
  - Old: `def: 'The actions under each Strategy, with what, who and by when.'`
  - New: `def: 'The actions with what, who and by when, in OGSM under each Strategy.'`
- **en** cascade.en.js, clash, teach
  - Old: `and promises short delivery times;`
  - New: `and offers short delivery times;`
- **en** ogsm.en.js, onepage, worked example
  - Old: `because we deliver what we promise.`
  - New: `because we deliver what we say we will.`
- **en** ogsm.en.js, onepage, worked example
  - Old: `Strategy 2: promise dates only from the real plan.`
  - New: `Strategy 2: give dates only from the real plan.`
- **nl** goal.nl.js, team, teach
  - Old: `gericht op de eigen score het groepsresultaat`
  - New: `gericht op het eigen resultaat het groepsresultaat`
- **en** goal.en.js, team, teach
  - Old: `aimed at one’s own score hurt`
  - New: `aimed at one’s own result hurt`
- **nl** cascade.nl.js, linesight, pre 1, own hint
  - Old: `q: 'Een fabriek wil meer orders op tijd leveren. Wanneer heeft een assemblageteam zichtlijn?',`
  - New: `q: 'Een fabriek wil meer orders op tijd leveren. Wanneer heeft een assemblageteam zichtlijn?', hint: 'Stel je voor dat je een teamlid vraagt waarom zijn werk ertoe doet voor de fabriek.',`
- **en** cascade.en.js, linesight, pre 1, own hint
  - Old: `q: 'A plant wants to deliver more orders on time. When does an assembly team have line of sight?',`
  - New: `q: 'A plant wants to deliver more orders on time. When does an assembly team have line of sight?', hint: 'Imagine asking a team member why their work matters to the plant.',`
- **nl** cascade.nl.js, linesight, recall 1, own hint
  - Old: `q: 'Wat is een cascade van doelen?',`
  - New: `q: 'Wat is een cascade van doelen?', hint: 'Denk aan een waterval en welke kant het water op gaat.',`
- **en** cascade.en.js, linesight, recall 1, own hint
  - Old: `q: 'What is a cascade of goals?',`
  - New: `q: 'What is a cascade of goals?', hint: 'Think of a waterfall and which way the water goes.',`
- **nl** cascade.nl.js, hoshin, pre 1, own hint
  - Old: `q: 'Wat is catchball in hoshin kanri?',`
  - New: `q: 'Wat is catchball in hoshin kanri?', hint: 'Denk aan de naam: wat doe je met een bal nadat je hem hebt gevangen?',`
- **en** cascade.en.js, hoshin, pre 1, own hint
  - Old: `q: 'In hoshin kanri, what is catchball?',`
  - New: `q: 'In hoshin kanri, what is catchball?', hint: 'Think of the name: what do you do with a ball after you catch it?',`
- **nl** cascade.nl.js, hoshin, recall 2, own hint
  - Old: `q: 'Wat onderscheidt een doorbraakdoel in het jaarplan van de dagelijkse sturing aan het bord?',`
  - New: `q: 'Wat onderscheidt een doorbraakdoel in het jaarplan van de dagelijkse sturing aan het bord?', hint: 'Denk aan wat dagelijkse sturing doet, en wat daar niet in past.',`
- **en** cascade.en.js, hoshin, recall 2, own hint
  - Old: `q: 'What sets a breakthrough objective in the annual plan apart from daily management at the board?',`
  - New: `q: 'What sets a breakthrough objective in the annual plan apart from daily management at the board?', hint: 'Think of what daily management does, and what does not fit in it.',`
- **nl** execution.nl.js, wig, recall 3, own hint
  - Old: `q: 'Wat voegt een voorlopend cijfer toe aan een achterlopend cijfer?',`
  - New: `q: 'Wat voegt een voorlopend cijfer toe aan een achterlopend cijfer?', hint: 'Denk aan het moment waarop je het resultaat pas ziet.',`
- **en** execution.en.js, wig, recall 3, own hint
  - Old: `q: 'What does a lead measure add to a lag measure?',`
  - New: `q: 'What does a lead measure add to a lag measure?', hint: 'Think of the moment at which you first see the result.',`
- **nl** goal.nl.js, smart, recall 1, own hint
  - Old: `q: 'Waar staat de A van SMART voor in de oorspronkelijke versie van Doran uit 1981?',`
  - New: `q: 'Waar staat de A van SMART voor in de oorspronkelijke versie van Doran uit 1981?', hint: 'Het is niet ‘achievable’: dat woord kwam pas in latere versies.',`
- **en** goal.en.js, smart, recall 1, own hint
  - Old: `q: 'In Doran’s original 1981 version, what does the A in SMART stand for?',`
  - New: `q: 'In Doran’s original 1981 version, what does the A in SMART stand for?', hint: 'It is not “achievable”: that word only came in later versions.',`
- **nl** goal.nl.js, targets, recall 2, own hint
  - Old: `q: 'Waarom werk je met een bandbreedte in plaats van één doelwaarde?',`
  - New: `q: 'Waarom werk je met een bandbreedte in plaats van één doelwaarde?', hint: 'Denk aan wat een cijfer doet als er aan het werk niets verandert.',`
- **en** goal.en.js, targets, recall 2, own hint
  - Old: `q: 'Why use a target range instead of a single point?',`
  - New: `q: 'Why use a target range instead of a single point?', hint: 'Think of what a number does when nothing about the work changes.',`
- **nl** okr.nl.js, okrbasics, recall 1, own hint
  - Old: `q: 'Welke rol hebben de kernresultaten in een OKR?',`
  - New: `q: 'Welke rol hebben de kernresultaten in een OKR?', hint: 'Vraag je af hoe je na drie maanden weet of het gelukt is.',`
- **en** okr.en.js, okrbasics, recall 1, own hint
  - Old: `q: 'What is the role of the key results in an OKR?',`
  - New: `q: 'What is the role of the key results in an OKR?', hint: 'Ask how you would know, after three months, whether it worked.',`
- **nl** okr.nl.js, okrwrite, recall 3, own hint
  - Old: `q: 'Waarvoor is de wekelijkse check-in op OKR’s vooral bedoeld?',`
  - New: `q: 'Waarvoor is de wekelijkse check-in op OKR’s vooral bedoeld?', hint: 'Denk aan het verschil met een verslag aan de baas.',`
- **en** okr.en.js, okrwrite, recall 3, own hint
  - Old: `q: 'What is the weekly check-in on OKRs mainly for?',`
  - New: `q: 'What is the weekly check-in on OKRs mainly for?', hint: 'Think of how it differs from a report to the boss.',`
