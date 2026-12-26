# world.earth, toetsbank / practice bank (concept)

Bestanden: `bank.nl.js`, `bank.en.js`, `bank.blueprint.js`. Nog niet aangesloten in `src/`.

Status: geschreven op 2026-12-26 en geschud zonder sleutel herlezen door de schrijver zelf. Een lezer die de vragen niet kent, moet ze nog lezen.

## Verdeling

48 items: 12 per onderwerp, 3 per niveau. `map` is b1 tot b12, `resources` b13 tot b24, `people` b25 tot b36, `climate` b37 tot b48.

| Niveau | map | resources | people | climate |
|---|---|---|---|---|
| 1 | b1 mc, b2 mc, b3 mc | b13 all, b14 mc, b15 mc | b25 mc, b26 mc, b27 all | b37 mc, b38 mc, b39 mc |
| 2 | b4 mc, b5 mc, b6 mc | b16 mc, b17 mc, b18 match | b28 mc, b29 mc, b30 order | b40 mc, b41 mc, b42 mc |
| 3 | b7 mc, b8 mc, b9 best | b19 mc, b20 mc, b21 best | b31 mc, b32 match, b33 best | b43 all, b44 mc, b45 best |
| 4 | b10 mc, b11 all, b12 best | b22 mc, b23 all, b24 best | b34 mc, b35 mc, b36 best | b46 best, b47 all, b48 best |

Geen `variant:`. Goede antwoord op plek 1, 2, 3, 4: 9, 10, 10, 10 keer (mc en best).

## Bij het aansluiten

- `banklist.js`, de drie bestanden naar `src/content/courses/banks/world.earth.*`, `SHELL`.
- De validator waarschuwt dat er geen `num` en geen `gap` is: dat is een keuze, geen fout.
- b40, b46 en b47 (nl) hebben een `lintOk`: hun afleiders horen in de scène, maar delen geen woord met de les.

## Nieuwe feiten, niet in de lessen (geopend 2026-12-26)

| Item | Feit | Bron |
|---|---|---|
| b5 | Londen: 0°08' west, UTC in de winter. Madrid: 3°42' west, UTC+1 in de winter. Beide gingen in 2026 op 29 maart en 25 oktober om | https://www.timeanddate.com/worldclock/uk/london , https://www.timeanddate.com/worldclock/spain/madrid |
| b31 | 304 miljoen mensen buiten hun geboorteland in 2024, 154 miljoen in 1990; 3,7 tegen 2,9 procent van de wereldbevolking | https://www.un.org/en/global-issues/migration , https://www.destatis.de/EN/Themes/Countries-Regions/International-Statistics/Data-Topic/Population-Labour-Social-Issues/DemographyMigration/Migrants.html |
| b39 | Singapore ligt dicht bij de evenaar: 31 tot 33 graden overdag, ongeveer 2.113 mm regen en 171 regendagen per jaar | https://www.weather.gov.sg/climate-climate-of-singapore/ |
| b41 | Bij veel waterdamp blijft een heldere, windstille nacht warmer; bij droge lucht daalt de temperatuur snel | https://courses.ems.psu.edu/meteo3/node/1972 |

## Eigen redenering (geen bron)

- b4: de kortste weg van Amsterdam (52,3 N, 4,8 O) naar Los Angeles (33,9 N, 118,4 W) is zelf berekend: hij loopt over Groenland, tot ongeveer 64 graden noord.
- b7: van Roemenië over land naar een haven aan een andere zee volgt uit de kaart.
- b28: het land is verzonnen. Het effect van school is een van de vier redenen uit de les.
- b35: 600 is 20 procent van 3.000 en 30 procent van 2.000.
- b37: een schuin paneel vangt meer bij lage zon; volgt uit de les over de hoek van de zon.
- b38: december tot en met maart valt buiten de moessonmaanden uit de les. De vraag zegt dat de zomermoesson daar bijna alle regen brengt; voor het zuidoosten van India geldt dat niet.
- b43: gevolgen van een hoger peil zijn de les andersom gelezen. De nattere grond komt uit de lesvraag over de trekker.
- b45: dat storm bij tien jaar zwaarder telt, is eigen redenering.
- Alle andere landen, bedrijven, dorpen en aantallen zijn verzonnen.

## Neutraliteit

- Migratie (b31 tot b33): de items vragen welk cijfer of welke reden past, niet wat goed is.
- Groningen (b19): alleen de diepte van de beving. De scheuren staan in de vraag, zodat het geen lichte zaak lijkt.
- Grens Canada en VS (b6): de geldende afspraak tussen beide landen.
- Koper en armoede (b22), gasgeld (b23): welke verklaring of welk plan past bij het genoemde doel.
- Klimaat (b37 tot b48): geen beleidskeuze is het goede antwoord. b43 noemt winst en nadeel van een hoger peil, b44 vraagt of zand werkt en niet of het moet, b47 scheidt gemeten en verwacht van keuze, b48 gaat over een kans die als verwachting wordt gelezen.

## Gedateerde cijfers in de items

| Item | Cijfer | Nakijken |
|---|---|---|
| b25 | kans van 80 procent op een daling vóór 2100 (VN 2024) | nieuwe VN-cijfers |
| b31 | 304 miljoen migranten (2024) | nieuwe VN-cijfers |
| b45, b48 | 124 centimeter en 2,5 meter voor 2100 (KNMI'23) | 2028-10 |
| b46 | 2 graden sinds 1901; 1,7 graad bij lage uitstoot | 2028-10 |
