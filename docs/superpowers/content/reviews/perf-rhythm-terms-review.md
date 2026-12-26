# perf.rhythm: glossary terms that open the wrong meaning

Scope: every place where a term of the module opens (nl and en), and the term hints of the question stems. The replacements were tried on a scratch copy: validator and lint pass, every term stays tappable in its own lesson. Apply them in the order given.

## Findings

1. `Eigenaar` / `Owner` (holds an action) opens on data source owner and red-row owner. Definition widened.
2. NL `Klaar` (done) opens on klaarleggen. Reworded.
3. EN `Quarter` (three months) opens on quarter past seven. Times written as 7:15 and 7:30.
4. `Lijn` / `Line` (line management) opens on chart lines, production line 3 and action line. Renamed to `De lijn` / `The line`; two sentences say this line.
5. EN `Action` opens inside action line. `Actiegrens` / `Action line` added as a term of review monthly.
6. Stem hints of monthly pre0 and r1 hand over the answer; own hints added.

## Re-review 1

- **nl** daystart.nl.js, triage, terms
  - Old: `def: 'De persoon bij wie een actie ligt en die zegt wanneer ze klaar is.'`
  - New: `def: 'De persoon die voor iets verantwoordelijk is, zoals een actie, en die zegt wanneer die klaar is.'`
- **en** daystart.en.js, triage, terms
  - Old: `def: 'The person who holds an action and says when it is done.'`
  - New: `def: 'The person who is responsible for something, such as an action, and who says when it is done.'`
- **nl** daystart.nl.js, leadstart, teach
  - Old: `Leg je eerste zin van tevoren klaar.`
  - New: `Bedenk je eerste zin van tevoren.`
- **nl** review.nl.js, shift, teach
  - Old: `Leg bij elk voorstel drie dingen klaar:`
  - New: `Zet bij elk voorstel drie dingen op papier:`
- **en** daystart.en.js, close, teach
  - Old: `“Sem helps Noor at quarter past seven. Ans calls about the steel at half past seven.”`
  - New: `“Sem helps Noor at 7:15. Ans calls about the steel at 7:30.”`
- **en** daystart.en.js, close, worked example
  - Old: `look at the winch at quarter past seven.`
  - New: `look at the winch at 7:15.`
- **nl** daystart.nl.js, leadstart, terms
  - Old: `term: 'Lijn', def:`
  - New: `term: 'De lijn', def:`
- **en** daystart.en.js, leadstart, terms
  - Old: `term: 'Line', def:`
  - New: `term: 'The line', def:`
- **nl** daystart.nl.js, test, teach
  - Old: `“Klopt, jij kent de lijn beter.`
  - New: `“Klopt, jij kent deze lijn beter.`
- **en** daystart.en.js, test, teach
  - Old: `“True, you know the line better.`
  - New: `“True, you know this line better.`
- **nl** review.nl.js, monthly, terms
  - Old: `{ term: 'Bowlingkaart',`
  - New: `{ term: 'Actiegrens', def: 'De afgesproken waarde waarbij iemand iets doet.' }, { term: 'Bowlingkaart',`
- **en** review.en.js, monthly, terms
  - Old: `{ term: 'Bowling chart',`
  - New: `{ term: 'Action line', def: 'The agreed value at which someone acts.' }, { term: 'Bowling chart',`
- **nl** review.nl.js, monthly, pre 1, own hint
  - Old: `q: 'Wat is een bowlingkaart in een maandelijks prestatieoverleg?',`
  - New: `q: 'Wat is een bowlingkaart in een maandelijks prestatieoverleg?', hint: 'Denk aan wat je over een heel jaar per doel naast elkaar wilt zien.',`
- **en** review.en.js, monthly, pre 1, own hint
  - Old: `q: 'What is a bowling chart, in a monthly performance review?',`
  - New: `q: 'What is a bowling chart, in a monthly performance review?', hint: 'Think of what you want to see side by side for each objective over a whole year.',`
- **nl** review.nl.js, monthly, recall 2, own hint
  - Old: `q: 'In een maandoverleg staan twintig regels op het bord en je hebt drie kwartier. Wat betekent sturen op uitzonderingen dan?',`
  - New: `q: 'In een maandoverleg staan twintig regels op het bord en je hebt drie kwartier. Wat betekent sturen op uitzonderingen dan?', hint: 'Denk aan welke regels de schaarse tijd verdienen.',`
- **en** review.en.js, monthly, recall 2, own hint
  - Old: `q: 'A monthly review has twenty rows on the board and you have forty-five minutes. What does management by exception mean then?',`
  - New: `q: 'A monthly review has twenty rows on the board and you have forty-five minutes. What does management by exception mean then?', hint: 'Think of which rows deserve the scarce time.',`

## Re-review 2

Second review, 23 Dec 2026. This section is the complete final list. 13 replacements accepted unchanged, 3 changed (the Owner definition nl and en, because "says when it is done" does not fit the owner of a source or a row; the shift sentence, so that nl says the same as "have ready" in en), 0 dropped, 2 added (own hint on monthly recall 4, nl and en).

- **nl** daystart.nl.js, triage, terms
  - Old: `def: 'De persoon bij wie een actie ligt en die zegt wanneer ze klaar is.'`
  - New: `def: 'De persoon die voor iets verantwoordelijk is; bij een actie zegt die ook wanneer die klaar is.'`
- **en** daystart.en.js, triage, terms
  - Old: `def: 'The person who holds an action and says when it is done.'`
  - New: `def: 'The person who is responsible for something; for an action, they also say when it is done.'`
- **nl** daystart.nl.js, leadstart, teach
  - Old: `Leg je eerste zin van tevoren klaar.`
  - New: `Bedenk je eerste zin van tevoren.`
- **nl** review.nl.js, shift, teach
  - Old: `Leg bij elk voorstel drie dingen klaar:`
  - New: `Neem bij elk voorstel drie dingen mee:`
- **en** daystart.en.js, close, teach
  - Old: `“Sem helps Noor at quarter past seven. Ans calls about the steel at half past seven.”`
  - New: `“Sem helps Noor at 7:15. Ans calls about the steel at 7:30.”`
- **en** daystart.en.js, close, worked example
  - Old: `look at the winch at quarter past seven.`
  - New: `look at the winch at 7:15.`
- **nl** daystart.nl.js, leadstart, terms
  - Old: `term: 'Lijn', def:`
  - New: `term: 'De lijn', def:`
- **en** daystart.en.js, leadstart, terms
  - Old: `term: 'Line', def:`
  - New: `term: 'The line', def:`
- **nl** daystart.nl.js, test, teach
  - Old: `“Klopt, jij kent de lijn beter.`
  - New: `“Klopt, jij kent deze lijn beter.`
- **en** daystart.en.js, test, teach
  - Old: `“True, you know the line better.`
  - New: `“True, you know this line better.`
- **nl** review.nl.js, monthly, terms
  - Old: `{ term: 'Bowlingkaart',`
  - New: `{ term: 'Actiegrens', def: 'De afgesproken waarde waarbij iemand iets doet.' }, { term: 'Bowlingkaart',`
- **en** review.en.js, monthly, terms
  - Old: `{ term: 'Bowling chart',`
  - New: `{ term: 'Action line', def: 'The agreed value at which someone acts.' }, { term: 'Bowling chart',`
- **nl** review.nl.js, monthly, pre 1, own hint
  - Old: `q: 'Wat is een bowlingkaart in een maandelijks prestatieoverleg?',`
  - New: `q: 'Wat is een bowlingkaart in een maandelijks prestatieoverleg?', hint: 'Denk aan wat je over een heel jaar per doel naast elkaar wilt zien.',`
- **en** review.en.js, monthly, pre 1, own hint
  - Old: `q: 'What is a bowling chart, in a monthly performance review?',`
  - New: `q: 'What is a bowling chart, in a monthly performance review?', hint: 'Think of what you want to see side by side for each objective over a whole year.',`
- **nl** review.nl.js, monthly, recall 2, own hint
  - Old: `q: 'In een maandoverleg staan twintig regels op het bord en je hebt drie kwartier. Wat betekent sturen op uitzonderingen dan?',`
  - New: `q: 'In een maandoverleg staan twintig regels op het bord en je hebt drie kwartier. Wat betekent sturen op uitzonderingen dan?', hint: 'Denk aan welke regels de schaarse tijd verdienen.',`
- **en** review.en.js, monthly, recall 2, own hint
  - Old: `q: 'A monthly review has twenty rows on the board and you have forty-five minutes. What does management by exception mean then?',`
  - New: `q: 'A monthly review has twenty rows on the board and you have forty-five minutes. What does management by exception mean then?', hint: 'Think of which rows deserve the scarce time.',`
- **nl** review.nl.js, monthly, recall 4, own hint (new: without "De lijn" the stem now shows Tegenmaatregel, whose definition hands over the key)
  - Old: `q: 'Het maandoverleg bekijkt een rode regel voor uitval op lijn 2. Welke tegenmaatregel is bruikbaar?',`
  - New: `q: 'Het maandoverleg bekijkt een rode regel voor uitval op lijn 2. Welke tegenmaatregel is bruikbaar?', hint: 'Denk aan wat je een paar weken later kunt nakijken.',`
- **en** review.en.js, monthly, recall 4, own hint (parity with nl)
  - Old: `q: 'The monthly review looks at a red scrap row on line 2. Which countermeasure is usable?',`
  - New: `q: 'The monthly review looks at a red scrap row on line 2. Which countermeasure is usable?', hint: 'Think of what you can check a few weeks later.',`
