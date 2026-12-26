# world.earth, toetsbank / practice bank (concept)

Bestanden: `bank.nl.js`, `bank.en.js`, `bank.blueprint.js`. Nog niet aangesloten in `src/`.

Status: geschreven op 2026-12-26 en geschud zonder sleutel herlezen door de schrijver zelf. Een lezer die de vragen niet kent, moet ze nog lezen.

## Verdeling

36 items: 12 per onderwerp, 3 per niveau. `map` is b1 tot b12, `resources` b13 tot b24, `people` b25 tot b36. Klimaat gaat verder vanaf b37.

| Niveau | map | resources | people |
|---|---|---|---|
| 1 | b1 mc, b2 mc, b3 mc | b13 all, b14 mc, b15 mc | b25 mc, b26 mc, b27 all |
| 2 | b4 mc, b5 mc, b6 mc | b16 mc, b17 mc, b18 match | b28 mc, b29 mc, b30 order |
| 3 | b7 mc, b8 mc, b9 best | b19 mc, b20 mc, b21 best | b31 mc, b32 match, b33 best |
| 4 | b10 mc, b11 all, b12 best | b22 mc, b23 all, b24 best | b34 mc, b35 mc, b36 best |

Geen `variant:`. Goede antwoord op plek 1, 2, 3, 4: 8, 7, 7, 7 keer (mc en best).

## Bij het aansluiten

- `banklist.js`, de drie bestanden naar `src/content/courses/banks/world.earth.*`, `SHELL`.
- De validator meldt nu één tekort: 9 items op niveau 1, nodig zijn er 10. Met klimaat erbij is dat weg. Er is geen `gap`: dat is een keuze, geen fout.
- In de blueprint ontbreekt `climate` nog; de validator eist elk onderwerp van de module.

## Nieuwe feiten, niet in de lessen (geopend 2026-12-26)

| Item | Feit | Bron |
|---|---|---|
| b5 | Londen: 0°08' west, UTC in de winter. Madrid: 3°42' west, UTC+1 in de winter. Beide gingen in 2026 op 29 maart en 25 oktober om | https://www.timeanddate.com/worldclock/uk/london , https://www.timeanddate.com/worldclock/spain/madrid |
| b31 | 304 miljoen mensen buiten hun geboorteland in 2024, 154 miljoen in 1990; 3,7 tegen 2,9 procent van de wereldbevolking | https://www.un.org/en/global-issues/migration , https://www.destatis.de/EN/Themes/Countries-Regions/International-Statistics/Data-Topic/Population-Labour-Social-Issues/DemographyMigration/Migrants.html |

## Eigen redenering (geen bron)

- b4: de kortste weg van Amsterdam (52,3 N, 4,8 O) naar Los Angeles (33,9 N, 118,4 W) is zelf berekend: hij loopt over Groenland, tot ongeveer 64 graden noord. De wind verandert de echte route per dag; dat staat in de uitleg.
- b7: van Roemenië over land naar een haven aan een andere zee volgt uit de kaart.
- b28: het land is verzonnen. Het effect van school is een van de vier redenen uit de les.
- b35: 600 is 20 procent van 3.000 en 30 procent van 2.000.
- Alle andere landen, bedrijven, dorpen en aantallen zijn verzonnen.

## Neutraliteit

- Migratie (b31 tot b33): de items vragen welk cijfer of welke reden past, niet wat goed is.
- Groningen (b19): alleen de diepte van de beving. De scheuren staan in de vraag, zodat het geen lichte zaak lijkt.
- Grens Canada en VS (b6): de geldende afspraak tussen beide landen.
- Koper en armoede (b22), gasgeld (b23): welke verklaring of welk plan past bij het genoemde doel.
