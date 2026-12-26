# world.how, topic "Weer" / "Weather" (draft)

Status: written 2026-12-25, reviewed and repaired the same day. Not wired into the app, question bank in `bank.nl.js`, `bank.en.js` and `bank.blueprint.js` (reviewed 2026-12-26).

Files: `weather.nl.js`, `weather.en.js`, `weather.openers.js`, four cards in `models.js`.

| Id | Level | Title | Micro lessons | Questions | What it adds to the level below |
|---|---|---|---|---|---|
| `world.how.sky` | 1 Basis | Waarom het regent | 5 | 10 | Pressure and wind, why rising air gives cloud and rain, warm and cold front, coast and hills, thunder safety |
| `world.how.forecast` | 2 Werkkennis | Een weerbericht lezen | 5 | 9 | Chance against amount, the KNMI colour codes and what each asks, areas and timing, radar against forecast, wet road |
| `world.how.chaos` | 3 Gevorderd | Waarom de verwachting stopt | 5 | 9 | Chaos, ensemble, reading the plume, blocking, deciding with doubt (2 best-answer) |
| `world.how.climate` | 4 Expert | Klimaat en extreem weer | 5 | 9 | Climate against weather, established against uncertain, attribution in two worlds, reading a result, what it does not say (2 best-answer) |

Index entry to add at wiring: `{ id: 'weather', title: { en: 'Weather', nl: 'Weer' }, levels: ['world.how.sky', 'world.how.forecast', 'world.how.chaos', 'world.how.climate'] }`.

## Dated figures (checkBy 2027-12-25)

- Warnings per flexible area instead of per province, since November 2026 (forecast).
- Radar in the KNMI app looks two hours ahead (forecast; "De neerslagradar toont de neerslag 2 uur in het verleden en 2 uur in de toekomst", KNMI app page).
- World about 1.3 degrees warmer than the comparison world (climate; World Weather Attribution methods page).
- Return period of the June 2026 heat (climate): three days in June, in De Bilt.
- KNHB weather protocol: below ten seconds between flash and thunder (season 2026).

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
| Thunder, about 3 s per km, indoors, no trees, open water or open fields | sky | https://www.knmi.nl/kennis-en-datacentrum/waarschuwingen/onweersbuien |
| Next flash can strike as soon as you hear thunder; car with closed metal roof, windows up; metal, bikes, poles; crouch, do not lie down | sky | https://weather.metoffice.gov.uk/warnings-and-advice/seasonal-advice/health-wellbeing/stay-safe-in-thunder-and-lightning and .../seasonal-advice/stay-safe-in-lightning |
| Feet together, never lie down, leave the bike, closed car (spokesperson of the Rode Kruis) | sky | https://radar.avrotros.nl/artikel/onweer-op-komst-dit-moet-je-niet-doen-37571 |
| Stop when you hear thunder, at least 30 minutes after the last thunder, dugout not safe, a victim carries no charge, CPR | sky | https://www.weather.gov/safety/lightning-sports |
| Hockey: stop below ten seconds, better safe than sorry, wait until the storm has passed, no safe building then the car; dugout not safe | sky | https://www.knhb.nl/nieuws/weerprotocol and https://media.static-hw.nl/media/040e6c25-d032-4a10-9031-deb9b5b81243/weerprotocol-2026.pdf |
| Current through the ground, small contact when crouching | sky | https://www.weerplaza.nl/weerinhetnieuws/weerweetjes/wat-te-doen-als-je-overvallen-wordt-door-onweer/7779/ |
| Chance of rain (random fixed place, 00-24, at least 0.3 mm, not duration), 30% "mogelijk", about six days detail, 7-14 trend | forecast, chaos | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/de-weersverwachting |
| Colour code meanings, 48 hours ahead, areas | forecast | https://www.knmi.nl/kennis-en-datacentrum/uitleg/knmi-waarschuwingen and https://www.knmi.nl/over-het-knmi/nieuws/knmi-waarschuwt-vanaf-november-gerichter |
| Red also with a small chance if the risk is large | forecast | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/hoe-komen-de-waarschuwingen-van-het-knmi-tot-stand |
| Heavy rain, gusts, slippery roads: what to do per code; rwsverkeersinfo.nl; 112 only for acute danger | forecast | https://www.knmi.nl/kennis-en-datacentrum/waarschuwingen/zware-regen, .../windstoten, .../gladheid |
| Aquaplaning: ease off, clutch, wheel straight, skid: look and steer where you want to go; hard shoulder is no safe place | forecast | https://www.anwb.nl/auto/rijden/rijden-bij-wateroverlast-en-aquaplaning |
| Aquaplaning, second source: light steering, ease off, wheel straight, brake only when control returns | forecast | https://nationalhighways.co.uk/safety/driving-advice/travelling-in-severe-weather/travelling-when-its-raining/ and Highway Code rule 227, https://www.gov.uk/guidance/the-highway-code/driving-in-adverse-weather-conditions-226-to-237 |
| Hard rain damages fresh concrete, sheeting protects it (tier C) | chaos | https://www.hausjournal.net/beton-regen |
| Radar in the app, two hours ahead; 14-day plume; possibly dangerous weather up to 7 days | forecast, chaos | https://www.knmi.nl/kennis-en-datacentrum/uitleg/knmi-app |
| Radar extrapolation weaker for developing showers; drizzle not always seen | forecast | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/neerslagradar-knmi-uitgebreide-toelichting |
| Chaos, about a week ahead | chaos | https://www.ecmwf.int/en/learning/training/introduction-chaos-predictability-and-ensemble-forecasts |
| Ensemble of about fifty, spread as confidence | chaos | https://www.ecmwf.int/en/about/media-centre/focus/2017/fact-sheet-ensemble-weather-forecasting |
| Plume: 15 days, median, 50% and 90% bands | chaos | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/over-de-weer-en-klimaatpluim-en-expertpluim |
| Blocking high; why it starts and ends is unclear | chaos | https://www.knmi.nl/kennis-en-datacentrum/uitleg/blokkade |
| Climate is the average over 30 years, with extremes | climate | https://www.knmi.nl/kennis-en-datacentrum/uitleg/klimaat |
| 6-7% more water vapour per degree; little change in wind; scenarios | climate | https://www.knmi.nl/klimaat |
| Unequivocal human warming; hot extremes virtually certain; heavy precipitation up | climate | https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf |
| Attribution method; KNMI with World Weather Attribution | climate | https://www.knmi.nl/kennis-en-datacentrum/uitleg/klimaatattributie, https://www.knmi.nl/over-het-knmi/nieuws/snelle-duiding-van-extreem-weer |
| 1.3 degrees; absence of significance is not evidence of no influence | climate | https://www.worldweatherattribution.org/methods/ |
| Heavy rain of July 2021, region between the Alps and the Netherlands: 1.2 to 9 times since 1900; once in 400 years at one place | climate | https://www.knmi.nl/over-het-knmi/nieuws/kans-op-zware-regenval-zoals-op-13-en-14-juli-neemt-verder-toe-door-klimaatverandering |
| Three days of heat, 24 to 26 June 2026, De Bilt: once in 20 years in June now, virtually impossible early last century | climate | https://www.knmi.nl/over-het-knmi/nieuws/hitte-van-vorige-week-was-zonder-klimaatverandering-vrijwel-onmogelijk-geweest |
| Vietnam 2020, rain over 15 days: no significant change, an effect not ruled out | climate | https://www.knmi.nl/over-het-knmi/nieuws/langdurige-overstromingen-vietnam-niet-te-wijten-aan-klimaatverandering |

Not opened: rodekruis.nl and knvb.nl on thunderstorms (404, KNVB in maintenance), redcross.org.uk (403). The KNHB rules of the game pdf did not load; its weather protocol did. SWOV has no driving advice on aquaplaning that we could find.

Amount of rain: the KNMI gives an average for the whole country and the amount does not depend on the chance; locally much more can fall (page read again 2026-12-26). Bank b16 says so.

Fishing rods and umbrellas are on the Met Office list of things that can conduct or attract lightning (opened 2026-12-26; bank b14, b15).

Differences between the sources, and our choice: the KNHB lets umpires stop below ten seconds, the Met Office and the US weather service say you are in range as soon as you hear thunder. The lesson takes the stricter one and gives the reason; the feedback names the KNHB rule. Only the US weather service gives a waiting time (30 minutes). The two pages of the US weather service that we opened say no place outside is safe and do not mention crouching; the Met Office, the Rode Kruis and Weerplaza do advise it, so the lesson calls it a last resort. No sea breeze in this topic: the coast is about showers.

## Own reasoning, not on a source page in so many words

- Braking hard or jerking the wheel can cause a skid when grip returns (physics; the ANWB page gives the steps, not this reason).
- Skimming stone and pinball: comparisons of our own.
- The margin "from 2 to 50" (climate c0) and the sum on the back of the card "two worlds" are made-up examples and say so.
- The barbecue, roof, concrete, street market, scaffolding, hockey and broken machine cases are made up.

## Terms per level

Basis: Luchtdruk, Front, Lagedrukgebied. Werkkennis: Neerslagkans, Code geel/oranje/rood, Aquaplaning. Gevorderd: Chaotisch systeem, Ensemble, Pluim. Expert: Klimaat, Attributiestudie, IPCC.

## Model cards

In `models.js`, both `own: true`: `world.how.forecast.codes` (`stairs`; the arrow of that shape points at the lowest step, so the note says "minst ernstig") and `world.how.climate.worlds` (`stack`, `split: true`).

Built 2026-12-26 in `src/ui/modelworld.js`, both `own: true`: `world.how.sky.front` (`fronts`) and `world.how.chaos.plume` (`plume`).

- Front, checked against the KNMI page on fronts (order, weather per front, clearing) and TR323 (warm air rises over the cold). The slope of a real warm front is about 1 in 200 (https://en.wikipedia.org/wiki/Warm_front, tier C, opened 2026-12-26; Britannica, NOAA and the AMS glossary gave 403). The back says that the real slope is far gentler. The drizzle falls through the cold air to the ground, ahead of the warm front.
- Plume, checked against the KNMI page on the plume (median, half in the dark band, 90 percent in the light one). The labels do not say "dark" and "light": in the dark theme the inner band is the lighter one. The back says how the KNMI draws them.
- Questions changed in `sky`: r2 (now a roof between the two fronts) and c1 (now four messages from a campsite), because the card shows the order.

## Checks

A scratch script with a made-up index entry for this one topic ran `validateModule`, `selectAllOrderFindings`, `checkOpeners`, `checkModuleModels` (of next-814), `lintModule`, `textsOf` with `LIMITS`, question and feedback length, key length and key position. No findings. Key positions over the 27 questions with one right option: 6, 5, 9, 7. `lintOk` only for the rule `offtopic`, with the reason per question; `absolute` and `echo` findings were repaired. `validateModule` allows one example per lesson.

## Paintings (not sent yet; style "Lesson paintings" in briefs/gemini-image-kit.md)

1. A cyclist on a Dutch dike with a dark shower coming in over flat fields, 3:2, no text.
2. A garden table set for a barbecue under a sky that is half blue, half cloud, 3:2, no people, no text.
