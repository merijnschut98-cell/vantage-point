# world.power, toetsbank / practice bank (concept)

Bestanden: `bank.nl.js`, `bank.en.js`, `bank.blueprint.js`. Nog niet aangesloten in `src/`.

Status: geschreven, twee keer koud gelezen en nagekeken op 2026-12-29. De tweede lezer was het met elke sleutel eens; daarna zijn de onduidelijke vragen aangepast (zie "Laatste ronde").

## Verdeling

60 items: 12 per onderwerp, 3 per niveau. `netherlands` b1 tot b12, `eu` b13 tot b24, `systems` b25 tot b36, `order` b37 tot b48, `conflict` b49 tot b60.

| Niveau | netherlands | eu | systems | order | conflict |
|---|---|---|---|---|---|
| 1 | b1 mc, b2 mc, b3 all | b13 mc, b14 mc, b15 match | b25 mc, b26 mc, b27 mc | b37 mc, b38 all, b39 mc | b49 mc, b50 mc, b51 match |
| 2 | b4 mc, b5 order, b6 mc | b16 mc, b17 mc, b18 match | b28 mc, b29 mc, b30 mc | b40 mc, b41 mc, b42 mc | b52 mc, b53 order, b54 mc |
| 3 | b7 mc, b8 mc, b9 best | b19 mc, b20 mc, b21 best | b31 mc, b32 all, b33 best | b43 mc, b44 match, b45 best | b55 mc, b56 all, b57 best |
| 4 | b10 mc, b11 best, b12 best | b22 mc, b23 all, b24 best | b34 mc, b35 best, b36 best | b46 mc, b47 best, b48 best | b58 mc, b59 best, b60 best |

35 mc, 14 best, 5 all, 4 match, 2 order. Geen `variant:`. Goed antwoord op plek 1, 2, 3, 4: 12, 12, 12, 13 keer (mc en best).

## Nagekeken op 29 december 2026

- **Sleutel fout.** Bij b33, b57, b59 en b60 stond een ander antwoord als sleutel dan de uitleg verdedigde. De uitleg en de les hadden gelijk. Alle vier zijn herschreven, met een feit in de vraag dat beslist.
- **Nieuwe vraag, omdat een lesvraag terugkwam of twee vragen elkaar verklapten:** b10, b11, b22, b23, b30, b32, b37, b38, b51, b52, b54, b55, b58.
- **Situatie of alle opties herschreven:** b2, b4 tot b9, b16, b17, b19, b20, b24 tot b26, b28, b29, b31, b34 tot b36, b40 tot b50, b53, b56.
- **Ongewijzigd, ook na de laatste ronde:** b1, b3 (Engels: één woord), b13 tot b15, b27.
- Foute opties zijn waar het kan het goede antwoord op een andere situatie; één feit in de vraag sluit ze uit.

## Laatste ronde, alleen duidelijkheid

- Woord of regel uitgelegd op de kaart: b5, b10, b12, b29, b35, b49. Situatie duidelijker: b18, b21, b31, b39, b54, b57.
- Een feit in de vraag sluit de tweede keus nu uit: b24 (een jurist heeft de botsing bevestigd), b33 (de 18 landen staan in de vraag).
- Vragen die elkaar verklapten: b4 en b10, b37 en b50, b49 en b55.
- b22: de regel (15 van de 27 landen, 65 procent van de inwoners) staat met opzet niet op de kaart. Die kennen is wat het item toetst; de uitleg geeft hem.
- Alleen Engels: b28, b43, b53, b56.

## Controles

- `checkBank` op de concepten (lessen platgeslagen met `flatLesson`, na samenvoegen met de nieuwe lessen van `order` en `conflict`): 0 fouten, dus ook alle citaten kloppen en geen lesvraag is gekopieerd. Waarschuwing: geen `num` en geen `gap` (keuze).
- `lintBank`: geen meldingen in nl en en. Plaats 1, 2, 3, 4: 12, 12, 12, 13.
- Sleutel nergens meer dan 1,12 keer de langste foute optie, nergens korter dan 0,88 keer de kortste.
- Vraag en uitleg hooguit ongeveer 50 woorden. Vraag met opties: een paar komen op 86 tot 92 woorden.

## Bronnen geopend op 29 december 2026

- b54: resolutie 502, tekst: https://digitallibrary.un.org/record/34455/files/S_RES_502%281982%29-EN.pdf . Drie punten: het vechten stopt, de Argentijnse troepen vertrekken, beide regeringen zoeken een diplomatieke oplossing.
- b53: https://www.icty.org/en/about/what-former-yugoslavia/conflicts (schatting van doden en vluchtelingen, einde in Dayton), https://www.nato.int/cps/en/natohq/topics_52122.htm en https://www.nato.int/cps/en/natohq/news_126429.htm (getekend in Parijs op 14 december 1995, troepen op 20 december).
- b6: https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/water/waterbeheer-in-nederland (gemeente: riool; waterschap: zuivering; Rijkswaterstaat: grote rivieren en kanalen). De provincie en grondwater: alleen gezien in zoekresultaten van iplo.nl.
- De andere feiten komen uit de lessen; elk item heeft een citaat (`source`).

## Eigen redeneringen en verzonnen gevallen

- Klanten, collega's, Noordland, Zuidland en de getallen in die verhalen zijn verzonnen, ook de 312 burgers in b58 en de zes landen met 70 procent in b22.
- Eigen redenering: b32 (zelfde vier vragen als de les, omgekeerd), b48 (een verklaring toetsen aan een feit dat haar zou tegenspreken), b55 (meer conflicten zegt niets over het aantal doden).
- Lopende oorlogen in twee items: b57 (Oekraïne, stand december 2026) en b59 (Soedan, VN-deskundigen januari 2024, de Emiraten ontkennen). Geen oorzaak, schuld, uitkomst of dodental als sleutel. Eén land met een oordeel van V-Dem: b31.
- Geen item toetst het verschil tussen bestand en wapenstilstand.

## Gedateerd, bij te houden

b22 (stemdrempels), b31 en b33 (V-Dem eind 2025), b41 (NAVO, 32 leden), b55 (telling over 2025), b57, b59.

## Bij het aansluiten

- `banklist.js`, de drie bestanden naar `src/content/courses/banks/world.power.*`, `SHELL`.

## Sources for the review of the model cards (29 December 2026)

Opened: enlargement.ec.europa.eu (steps towards joining), home-affairs.ec.europa.eu (Schengen area), avalon.law.yale.edu (UN Charter, articles 23 and 27), archives.gov (electoral college allocation), bundeswahlleiterin.de (Sperrklausel), rijksoverheid.nl (how a law is made), https://www.parlement.com/bestuurlijke-indeling and the trias politica page, ourworldindata.org/regimes-of-the-world-data, https://ideas.repec.org/a/sae/joupea/v47y2010i2p243-250.html (Kreutz), Bermeo in Journal of Democracy 27(1), https://en.wikipedia.org/wiki/Security_dilemma (Herz, 1950).

Seen only in search results, because the page did not open: the blocking minority in the Council (article 238 TFEU, more than 35 percent), Thorbecke as chairman of the constitution committee of 1848 and minister only from November 1849 (https://www.parlement.com/id/vg09llalluyf), Duverger 1951, UCDP on conflicts inside states.
