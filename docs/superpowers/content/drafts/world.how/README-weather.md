# world.how, topic "Weer" / "Weather" (draft)

Status: written and self-checked 2026-12-25; not yet reviewed. Not wired into the app, no question bank yet.

Files: `weather.nl.js`, `weather.en.js`, `weather.openers.js`, the four `world.how.{sky,forecast,chaos,climate}.*` cards in `models.js`.

| Id | Level | Title | Micro lessons | Questions | What it adds to the level below |
|---|---|---|---|---|---|
| `world.how.sky` | 1 Basis | Waarom het regent | 5 | 9 | Pressure and wind, why rising air gives cloud and rain, warm and cold front, coast and hills, thunder safety |
| `world.how.forecast` | 2 Werkkennis | Een weerbericht lezen | 5 | 9 | Chance against amount, the KNMI colour codes and what each asks, areas and timing, radar against forecast, wet road |
| `world.how.chaos` | 3 Gevorderd | Waarom de verwachting stopt | 5 | 9 | Chaos, ensemble, reading the plume, blocking, deciding with doubt (2 best-answer) |
| `world.how.climate` | 4 Expert | Klimaat en extreem weer | 5 | 9 | Climate against weather, established against uncertain, attribution in two worlds, reading a result, what it does not say (2 best-answer) |

Index entry to add at wiring: `{ id: 'weather', title: { en: 'Weather', nl: 'Weer' }, levels: ['world.how.sky', 'world.how.forecast', 'world.how.chaos', 'world.how.climate'] }`.

## Dated figures (checkBy 2027-12-25)

- Warnings per flexible area instead of per province, since November 2026 (forecast).
- Radar in the KNMI app looks two hours ahead (forecast; "De neerslagradar toont de neerslag 2 uur in het verleden en 2 uur in de toekomst", KNMI app page).
- World about 1.3 degrees warmer than the comparison world (climate; World Weather Attribution methods page).
- Return period of the June 2026 heat (climate).

## Sources (all opened 2026-12-25)

| Claim | Lesson | Source |
|---|---|---|
| One litre of air about 1.3 g; warmer air lighter, lower pressure | sky | https://www.knmi.nl/kennis-en-datacentrum/uitleg/luchtdruk |
| Air flows high to low, spirals in, can only go up, cools, cloud and rain | sky | https://www.knmi.nl/kennis-en-datacentrum/uitleg/lagedrukgebied |
| Larger pressure difference, harder wind | sky | https://www.knmi.nl/kennis-en-datacentrum/uitleg/depressie |
| Cloud and drops | sky | https://www.knmi.nl/kennis-en-datacentrum/uitleg/wolken and .../uitleg/regen |
| Fronts, order, what each brings; a front can slow | sky | https://www.knmi.nl/kennis-en-datacentrum/uitleg/fronten |
| Rising air cools; warm air over cold at a warm front; Veluwe; little wind around high pressure | sky | https://cdn.knmi.nl/knmi/pdf/bibliotheek/knmipubTR/TR323.pdf |
| Veluwe and coast rainfall maxima | sky | https://www.knmi.nl/over-het-knmi/nieuws/meer-regen-door-de-randstad |
| Shower usually under an hour; coast in autumn, inland in spring | sky | https://www.knmi.nl/kennis-en-datacentrum/uitleg/buien |
| Thunder, about 3 s per km, wind ahead of the shower, shelter advice | sky | https://www.knmi.nl/kennis-en-datacentrum/waarschuwingen/onweersbuien |
| Chance of rain (random fixed place, 00-24, at least 0.3 mm, not duration), 30% "mogelijk", about six days detail, 7-14 trend | forecast, chaos | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/de-weersverwachting |
| Colour code meanings, 48 hours ahead, areas | forecast | https://www.knmi.nl/kennis-en-datacentrum/uitleg/knmi-waarschuwingen and https://www.knmi.nl/over-het-knmi/nieuws/knmi-waarschuwt-vanaf-november-gerichter |
| Red also with a small chance if the risk is large | forecast | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/hoe-komen-de-waarschuwingen-van-het-knmi-tot-stand |
| Heavy rain, gusts, slippery roads: what to do per code; rwsverkeersinfo.nl; 112 only for acute danger | forecast | https://www.knmi.nl/kennis-en-datacentrum/waarschuwingen/zware-regen, .../windstoten, .../gladheid |
| Aquaplaning steps (tier C, motorists' association) | forecast | https://www.anwb.nl/auto/rijden/rijden-bij-wateroverlast-en-aquaplaning |
| Radar in the app, two hours ahead; 14-day plume; possibly dangerous weather up to 7 days | forecast, chaos | https://www.knmi.nl/kennis-en-datacentrum/uitleg/knmi-app |
| Radar extrapolation weaker for developing showers; drizzle not always seen | forecast | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/neerslagradar-knmi-uitgebreide-toelichting |
| Chaos, butterfly attractor, Edward Lorenz | chaos | https://www.ecmwf.int/en/learning/training/introduction-chaos-predictability-and-ensemble-forecasts |
| Ensemble of about fifty, spread as confidence | chaos | https://www.ecmwf.int/en/about/media-centre/focus/2017/fact-sheet-ensemble-weather-forecasting |
| Plume: 15 days, median, 50% and 90% bands | chaos | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/over-de-weer-en-klimaatpluim-en-expertpluim |
| Blocking high; why it starts and ends is unclear | chaos | https://www.knmi.nl/kennis-en-datacentrum/uitleg/blokkade |
| Climate is the average over 30 years, with extremes | climate | https://www.knmi.nl/kennis-en-datacentrum/uitleg/klimaat |
| 6-7% more water vapour per degree; little change in wind; scenarios | climate | https://www.knmi.nl/klimaat |
| Unequivocal human warming; hot extremes virtually certain; heavy precipitation up | climate | https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf |
| Attribution method; KNMI with World Weather Attribution | climate | https://www.knmi.nl/kennis-en-datacentrum/uitleg/klimaatattributie, https://www.knmi.nl/over-het-knmi/nieuws/snelle-duiding-van-extreem-weer |
| 1.3 degrees; absence of significance is not evidence of no influence | climate | https://www.worldweatherattribution.org/methods/ |
| Limburg and Ardennes July 2021: 1.2 to 9 times; once in 400 years at one place | climate | https://www.knmi.nl/over-het-knmi/nieuws/kans-op-zware-regenval-zoals-op-13-en-14-juli-neemt-verder-toe-door-klimaatverandering |
| June 2026 heat: once in 20 years now, virtually impossible early last century | climate | https://www.knmi.nl/over-het-knmi/nieuws/hitte-van-vorige-week-was-zonder-klimaatverandering-vrijwel-onmogelijk-geweest |
| Vietnam 2020: limited role | climate | https://www.knmi.nl/over-het-knmi/nieuws/langdurige-overstromingen-vietnam-niet-te-wijten-aan-klimaatverandering |

Not found or not opened: no Rode Kruis or Rijksoverheid page on thunderstorms was found (404), so the safety text follows the KNMI only. The IPCC headline statements page gave HTTP 403 (the SPM pdf was used). Crisis.nl did not load properly.

## Own reasoning, not on a source page in so many words

- Braking hard or jerking the wheel can cause a skid when grip returns (physics; the ANWB page gives the steps, not this reason).
- "Do not wait for the count" is stricter than the source and the lesson gives the reason.
- Car as shelter and crouching in the open are left out on purpose: no opened official page.
- The layer borders on the plume card ("about a week", "two weeks") are an illustration.
- The barbecue, picnic, concrete, street market and fence cases are made up.

## Terms per level

Basis: Luchtdruk, Front, Lagedrukgebied. Werkkennis: Neerslagkans, Code geel/oranje/rood, Aquaplaning. Gevorderd: Chaotisch systeem, Ensemble, Pluim. Expert: Klimaat, Attributiestudie, IPCC.

## Model cards

All `own: true`, existing shapes: `world.how.sky.front` (`steps`), `world.how.forecast.codes` (`stairs`), `world.how.chaos.plume` (`funnel`, `up: true`), `world.how.climate.worlds` (`stack`, `split: true`). Two of them would be better as drawings of their own (a change to shared code, not made):

- Front cross-section (`sky.front`): side view with a ground line. A wedge of cold air (cool tone, "koude lucht") with a shallow slope; lighter "warme lucht" sliding up it, one arrow along the slope; thin "sluierwolken" high and far ahead, a thicker layer lower down with drizzle strokes, "motregen"; the point where the slope meets the ground marked "warmtefront"; one arrow for the direction of movement.
- Plume (`chaos.plume`): time left to right, temperature up. One black middle line, a dark band and a light band around it that start as a point and widen; labels "vandaag", "twee weken", "donker: de helft", "licht: 90 procent". No numbers.

## Checks

A scratch script with a made-up index entry for this one topic ran `validateModule`, `selectAllOrderFindings`, `checkOpeners`, `checkModuleModels` (of next-814), `lintModule`, `textsOf` with `LIMITS`, question and feedback length, key length and key position. Only finding: "needs 2-8 topics", expected. Key positions over the four-option questions: 6, 5, 8, 7. Questions whose lint rule does not fit carry `lintOk` with the reason.

## Paintings (not sent yet; style "Lesson paintings" in briefs/gemini-image-kit.md)

1. A cyclist on a Dutch dike with a dark shower coming in over flat fields, 3:2, no text.
2. A garden table set for a barbecue under a sky that is half blue, half cloud, 3:2, no people, no text.
