# Off-topic wrong options: the rest of Engineering and Projects (24 December)

101 lesson questions, 128 findings (nl and en counted apart), now 0. pm.perform and pm.negotiate have no lesson findings; what the command line shows there comes from the banks, which were not touched.

Blind first: all 101 in Dutch, options shuffled, key and lessons out of sight. 101 of 101 right, which says how easy these questions were. In 28 questions two or more wrong options could be struck out without the lesson, or no option tempted; 4 had an option that seemed defensible (two of them also had two strikes).

| Module | findings | questions | rewritten | question repaired | lintOk only |
|---|---|---|---|---|---|
| eng.switchgear | 23 | 17 | 5 | 1 | 11 |
| eng.ot | 20 | 13 | 5 | 0 | 8 |
| eng.maintenance | 17 | 13 | 5 | 0 | 8 |
| eng.gridplanning | 17 | 13 | 4 | 0 | 9 |
| eng.transformers | 15 | 13 | 0 | 1 | 12 |
| eng.joining | 14 | 14 | 2 | 0 | 12 |
| eng.power | 13 | 11 | 5 | 0 | 6 |
| pm.itproject | 7 | 5 | 1 | 0 | 4 |
| pm.consult | 1 | 1 | 0 | 0 | 1 |
| pm.devops | 1 | 1 | 1 | 0 | 0 |

A rewritten question that still trips the word list has a lintOk too. Keys (text and place), ids and order are unchanged; progress is kept by question id and right or wrong, option text only while a quiz runs.

## Options that seemed defensible

1. eng.switchgear.bei#r1, the push button on a remote desk: kept. The lesson says it, and a KIVI brochure on NEN 3840 gives the same example.
2. eng.switchgear.customer#r2, the level of the year it was built: kept. The question now names NEN 3840. A KIVI presentation says the state of the art and the safety level count.
3. eng.maintenance.pmreview#r2, a monthly check of a conveyor guard: a safety check may well stay. Replaced.
4. eng.transformers.procurement#r2, the Ecodesign Regulation: it applies to the transformers too. The question now asks which rules decide how to tender.

## Sources (24 December 2026, read as search results unless noted)

- NEN 3840, operating actions: https://kivi.nl/_Resources/Persistent/5/e/3/d/5e3dde368076ec485ae35c67bcc6bbb1543d27ee/Info-brochure%20NEN%203840.pdf
- NEN 3840, state of the art: https://kivi.nl/_Resources/Persistent/b/7/3/0/b7306f78ce96601ebfc0b80dcc6dcd1477fd65ef/Nieuw%20in%20de%20NEN%203840%20%2BA2%202018%20KIVI-EL%20d.d.%2013-02-2019.pdf
- Directive 2014/24/EU, recital 21 (opened): contracts in water, energy, transport and postal services fall under 2014/25/EU: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32014L0024
- ISA-95 work areas: https://www.siemens.com/en-gb/technology/isa-95-framework-layers/
- The other new options rest on the lesson text. That aluminium and zinc conduct current well (joining.bonding#p0) and that a breaker, not the gas, sets the breaking capacity (switchgear.installations#r2) is general knowledge, not looked up.

## Doubts

1. eng.power.reactive#r3: overcompensation raises the voltage and so the capacitor current a little; the question asks for the most likely cause.
2. eng.power.airsystem#r2: how much air the dryer uses for itself is a good second question; the key comes first because it may make the big dryer unnecessary.
3. eng.switchgear.installations#r2: gas-insulated and air-insulated types differ in the ratings sold; the explanation ties breaking capacity to the breaker.
4. eng.maintenance.stores#r4: looking up part numbers does go away for the technician; the option says the planner.
5. pm.itproject.fitgap#r3: a controller may defend his own cost price as what sets the company apart.

## Changed questions, for the fresh reader

eng.switchgear: installations#r2, automation#r2, protection#r2, selectivity#r3, bei#r1, customer#r2 (question text)
eng.ot: hierarchy#r1, systems#r2, ownership#r3, patching#r3, governance#r2
eng.maintenance: pmreview#r2, pmreview#r5, tpm#p0, cilt#r4, stores#r4
eng.gridplanning: prioritise#r2 (question text too), prioritise#r5, storage#r3, flex#r3 (question text too)
eng.transformers: procurement#r2 (question text too)
eng.joining: tightening#p0, bonding#p0, defects#r0 (Dutch wording of one option)
eng.power: energy#p0, energy#r2, reactive#r3, air#r3, airsystem#r2
pm.itproject: fitgap#r3
pm.devops: cdflow#r3

## Fresh reader (24 December)

Blind, all 31 matched the keys; no wrong option could be defended as a second right answer after reading the lessons.

Repaired: joining.defects#r0 had a different option B in English (gas flow, while the question says the gas is fine) than in Dutch (arc voltage); joining.bonding#p0 had a right answer that was not natural Dutch ("smelten ver uiteen").

Left open: switchgear.bei#r1 and its lesson say "op een bedieningslessenaar op afstand"; the KIVI brochure says only "op een bedieningslessenaar". joining.defects#r0 keeps "wire too thick", which the question already rules out.

Sources for the doubts, opened or searched 24 December 2026:
- reactive#r3: capacitor current follows voltage, and the voltage rise is about bank kvar / short-circuit kVA, a few percent (search summary of https://industrialmonitordirect.com/blogs/knowledgebase/diagnosing-capacitor-bank-over-correction-on-4160v-feeders, a secondary source); harmonics first for blown fuses: https://www.ecmweb.com/content/article/20886147/ask-the-experts
- airsystem#r2: heatless dryers purge 15 to 20% of rating, match the dew point to the users: https://airbestpractices.com/system-assessments/air-treatmentn2/desiccant-dryers-ten-lessons-learned
- installations#r2: air-insulated switchgear is sold up to 40 kA breaking current: https://assets.new.siemens.com/siemens/assets/api/uuid:e8fb6cbc-9887-4533-939c-9d67a3a130ff/NXAIR-40kA-EN.pdf
- stores#r4: the planner still lists the parts (search results, vendor pages, among them https://limblecmms.com/?p=8894)
- fitgap#r3: overhead and costing are set in Customizing: https://learning.sap.com/courses/configuring-core-product-cost-planning/applying-overhead-costing_c028a623-5c8a-4542-ab87-58239d4cc29a (search summary)
- bonding#p0: resistivity aluminium 2.8, zinc 5.9, carbon steel 14 (10^-8 ohm m): https://en.wikipedia.org/wiki/Electrical_resistivity_and_conductivity
- storage#r3: full transport right at least 85% of the time, on TenneT's grid: https://www.acm.nl/nl/publicaties/codebesluit-operationalisering-tdtr-tijdsduurgebonden-transportrecht
