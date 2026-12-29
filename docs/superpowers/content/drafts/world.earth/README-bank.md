# world.earth, toetsbank / practice bank (concept)

Bestanden: `bank.nl.js`, `bank.en.js`, `bank.blueprint.js`. Nog niet aangesloten in `src/`.

Status: geschreven op 2026-12-26. Dezelfde dag koud gelezen door een lezer die de vragen niet kende, en daarna hersteld. De herstelde vragen zijn geschud en zonder sleutel herlezen, maar door de nakijker zelf.

## Koude lezing (Nederlands, 48 vragen)

- 45 duidelijk, 3 een tweede keer lezen (b16, b45, b46), 0 vaag. 48 van 48 goed; bij b46 en b9 niet zeker. Denkwerk gemiddeld 2,3.
- Alleen de antwoorden gelezen, zonder de vraag: 36 van 48 goed. De foute antwoorden waren dus vaak te zwak. Daar zit de meeste reparatie.
- Hersteld: b9, b10, b16, b17, b19, b20, b28, b29, b32, b40, b41, b42, b44, b45, b46, b47, b48. Alleen Engels: b6, b35.
- b46 is een nieuwe vraag op dezelfde plek: de oude leek te veel op een lesvraag (Nederland 2 graden, de wereld 1,4). b9 gaat niet meer over tuinstoelen, want die staan in een lesvraag.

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
- Geen enkele vraag heeft nog een `lintOk`.

## Nieuwe feiten, niet in de lessen (geopend 2026-12-26)

| Item | Feit | Bron |
|---|---|---|
| b5 | Londen en Madrid verschillen het hele jaar een uur en zetten de klok op dezelfde dag om. Spanje ging in 1940 over op Midden-Europese tijd | IANA-tijdzones (`Europe/London`, `Europe/Madrid`, alle maanden van 2026), https://en.wikipedia.org/wiki/Time_in_Spain |
| b6 | De grens op de 49e breedtegraad loopt in rechte lijnen van grensteken naar grensteken (verdrag van 1925) | https://www.internationalboundarycommission.org/en/about/history.php |
| b19 | Bevingen in Groningen zijn ondiep, ongeveer 3 kilometer. Een ondiepe beving heeft boven meer effect dan een diepe van dezelfde sterkte; klei en veen versterken dat | https://www.knmi.nl/kennis-en-datacentrum/uitleg/aardbevingen-door-gaswinning |
| b31 | 304 miljoen mensen buiten hun geboorteland in 2024, 154 miljoen in 1990; 3,7 tegen 2,9 procent van de wereldbevolking | https://www.un.org/en/global-issues/migration |
| b39 | Singapore: ongeveer 2.113 mm regen en 171 regendagen per jaar, het hele jaar warm | https://en.wikipedia.org/wiki/Climate_of_Singapore |
| b41 | Bij veel waterdamp blijft een heldere, windstille nacht warmer; bij droge lucht koelt het sterk af | https://courses.ems.psu.edu/meteo3/node/1972 |

De nakijker opende deze bronnen zelf op 2026-12-26. timeanddate.com en weather.gov.sg, de bronnen van de schrijver, weigerden automatisch lezen; daarom staan er andere.

## Eigen redenering (geen bron)

- b4: de kortste weg van Amsterdam (52,3 N, 4,8 O) naar Los Angeles (33,9 N, 118,4 W) is zelf berekend: hij loopt over Groenland, tot ongeveer 64 graden noord.
- b7: van Roemenië over land naar een haven aan een andere zee volgt uit de kaart.
- b10: het eiland en het dorp zijn verzonnen. Dat een dorp dat van land wisselt meer zegt dan een vergelijking van twee landen, is eigen redenering.
- b20: een tiende van 75 procent is 7,5; de helft van 10 is 5; een kwart van 15 is 3,75.
- b28: het land is verzonnen. Het effect van school is een van de vier redenen uit de les.
- b35: 600 is 20 procent van 3.000 en 30 procent van 2.000.
- b37: een schuin paneel vangt meer bij lage zon; volgt uit de les over de hoek van de zon.
- b38: december tot en met maart valt buiten de moessonmaanden uit de les. De vraag zegt dat de zomermoesson daar bijna alle regen brengt; voor het zuidoosten van India geldt dat niet.
- b43: gevolgen van een hoger peil zijn de les andersom gelezen. De nattere grond komt uit de lesvraag over de trekker.
- b45: dat storm bij tien jaar zwaarder telt, is eigen redenering.
- Alle andere landen, bedrijven, dorpen en aantallen zijn verzonnen.

## Neutraliteit

- Migratie (b31 tot b33): de items vragen welk cijfer past of wat een verandering met een keuze doet, niet wat goed is.
- Groningen (b19): de diepte van de beving en de slappe bodem. De scheuren staan in de vraag, zodat het geen lichte zaak lijkt.
- Grens Canada en VS (b6): de geldende afspraak tussen beide landen.
- Koper en armoede (b22), gasgeld (b23): welke verklaring of welk plan past bij het genoemde doel.
- Klimaat (b37 tot b48): geen beleidskeuze is het goede antwoord. b43 noemt winst en nadeel van een hoger peil, b44 vraagt of zand werkt en niet of het moet, b47 scheidt gemeten en verwacht van keuze, b46 gaat over één jaar tegenover een lange lijn, b48 over een kans die als verwachting wordt gelezen.

## Gedateerde cijfers in de items

| Item | Cijfer | Nakijken |
|---|---|---|
| b25 | kans van 80 procent op een daling vóór 2100 (VN 2024) | nieuwe VN-cijfers |
| b31 | 304 miljoen migranten (2024) | nieuwe VN-cijfers |
| b45, b48 | 124 centimeter en 2,5 meter voor 2100 (KNMI'23) | 2028-10 |
| b46 | 1,55 graad in 2024 en 1,4 in 2025, tegenover eind 19e eeuw | 2027-10 (dan is er ook een cijfer over 2026) |
