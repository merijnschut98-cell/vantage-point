# world.power, toetsbank / practice bank (concept)

Bestanden: `bank.nl.js`, `bank.en.js`, `bank.blueprint.js`. Nog niet aangesloten in `src/`.

Status: geschreven op 2026-12-29. Nog niet koud gelezen en niet nagekeken. Nog niet door een verse lezer op alleen de opties geraden.

## Verdeling

60 items: 12 per onderwerp, 3 per niveau. `netherlands` b1 tot b12, `eu` b13 tot b24, `systems` b25 tot b36, `order` b37 tot b48, `conflict` b49 tot b60.

| Niveau | netherlands | eu | systems | order | conflict |
|---|---|---|---|---|---|
| 1 | b1 mc, b2 mc, b3 all | b13 mc, b14 mc, b15 match | b25 mc, b26 mc, b27 mc | b37 mc, b38 all, b39 mc | b49 mc, b50 mc, b51 match |
| 2 | b4 mc, b5 order, b6 mc | b16 mc, b17 mc, b18 match | b28 mc, b29 mc, b30 mc | b40 mc, b41 mc, b42 mc | b52 mc, b53 order, b54 mc |
| 3 | b7 mc, b8 mc, b9 best | b19 mc, b20 mc, b21 best | b31 mc, b32 all, b33 best | b43 mc, b44 match, b45 best | b55 mc, b56 all, b57 best |
| 4 | b10 mc, b11 best, b12 best | b22 mc, b23 all, b24 best | b34 mc, b35 best, b36 best | b46 mc, b47 best, b48 best | b58 mc, b59 best, b60 best |

35 mc, 14 best, 5 all, 4 match, 2 order. Geen `variant:`. Goed antwoord op plek 1, 2, 3, 4: 12, 12, 12, 13 keer (mc en best).

## Controles

- `checkBank` op de concepten (lessen platgeslagen met `flatLesson`): 0 fouten; alleen de waarschuwing dat er geen `num` en geen `gap` is (keuze).
- `lintBank`: geen meldingen. `selectAllPrefix` op de bank: geen.
- Sleutel strikt de langste: 6 van 49 (nl), 9 van 49 (en); nergens meer dan 1,2 keer de volgende.
- Een paar kaarten komen op 86 tot 89 woorden in plaats van hooguit 85.

## Eigen redeneringen en verzonnen gevallen

- Klanten, collega's, stagiairs, Noordland, Zuidland, Veldrië, Oostmark en de genoemde telgetallen in die verhalen zijn verzonnen.
- De feiten komen uit de lessen; elk item heeft een citaat (`source`). Geen nieuwe bronnen geopend.
- Lopende oorlogen in drie items: b55 (Soedan, VN-onderzoekers september 2026), b57 (Oekraïne: eerst wat vaststaat; stand december 2026), b59 (Soedan, VN-deskundigen januari 2024, de Emiraten ontkennen). Geen oorzaak, schuld of uitkomst als sleutel.

## Gedateerd, bij te houden

b22 (stemdrempels), b31 en b33 (V-Dem eind 2025), b38 en b42 (NAVO, 32 leden), b55, b57, b59.

## Bij het aansluiten

- `banklist.js`, de drie bestanden naar `src/content/courses/banks/world.power.*`, `SHELL`.
