# world.earth, onderwerp climate: Klimaat / Climate (concept)

Bestanden: `climate.nl.js`, `climate.en.js`, `climate.openers.js`. Nog niet aangesloten in `src/`.

Status: nagekeken en hersteld op 2026-12-26 door een andere lezer dan de schrijver.

## Overlap met world.how (eerst bekeken)

world.how leert over weer en klimaat: luchtdruk, stijgende lucht en wolken, fronten, buien aan de kust, onweer, neerslagkans, kleurcodes, radar, chaos en de pluim, weer tegenover klimaat (30 jaar), wat vaststaat over de oorzaak (IPCC), 6 tot 7 procent meer waterdamp per graad, en attributiestudies. Niets daarvan wordt hier opnieuw geleerd.

| Niveau | Ontwerp (leidend) | world.how heeft al | Dit onderwerp voegt toe |
|---|---|---|---|
| Basis `world.earth.zones` | Klimaatzones, waarom de evenaar warm is, seizoenen | stijgende lucht geeft regen; warme Noordzee voedt herfstbuien | hoek van de zon, schuine aardas, zee als buffer (zacht en laat), regenwoud en woestijn, moesson, vijf klimaatgroepen |
| Werkkennis `world.earth.greenhouse` | Broeikaseffect als mechanisme, waar CO2 vandaan komt | alleen "de mens heeft de aarde opgewarmd" | het mechanisme, welke gassen, waarom een hogere laag minder uitstraalt, sectoren en hoe er geteld wordt, voorraad tegenover instroom |
| Gevorderd `world.earth.delta` | Zeespiegel en Nederland: dijken, Deltawerken, aanpassen of verplaatsen | niets (alleen bodem en dal als factor bij schade) | hoe ijs, zee en rivieren de delta maakten, bodemdaling, zeespiegel met marge, kust en keringen, beschermen of meebewegen, zoet water |
| Expert `world.earth.outlook` | Hoe het IPCC werkt, scenario's en marges, rustig praten met een twijfelaar | IPCC vat samen; KNMI-scenario's noemen geen datum; attributie | wie schrijft en wie goedkeurt, zekerheidswoorden, scenario is geen voorspelling, wereld tegenover Nederland, meting/verwachting/keuze, het gesprek |

Besluiten over de overlap (nagekeken naast `world.how.sky`, `.forecast`, `.chaos`, `.climate` en het kaartonderwerp):

- **Blijft in Expert, want nieuw:** wie schrijft en wie goedkeurt, wat "waarschijnlijk" betekent, beide randen van een scenario, waarom Nederland sneller opwarmt dan de wereld, meting tegenover verwachting en keuze, en horen waar een twijfel over gaat.
- **Eruit:** de vraag "welke vragen maken deze bewering controleerbaar" (leek op c0 van `world.how.climate`), de vraag waarin je een twijfelaar over het klimaat van vroeger antwoordt, en de volgorde "zo praat je met een twijfelaar".
- **Verwijzing:** wat vaststaat over de oorzaak staat in `world.how.climate` ("Klimaat en extreem weer"); het deel `talk` noemt die les en herhaalt haar niet. Dat een scenario geen datum noemt, staat ook alleen daar.
- **Basis:** stijgende lucht die afkoelt en regent komt uit `world.how.sky`; hier gaat het om waar op aarde dat gebeurt. De breedtegraad komt uit het kaartonderwerp en wordt hier alleen gebruikt.

## Lessen

| Les | Titel | Delen (micro) | Vragen (pre + recall + practice) |
|---|---|---|---|
| world.earth.zones | Waarom het daar zo warm is | 6 | 1 + 6 + 3 |
| world.earth.greenhouse | De deken om de aarde | 5 | 1 + 6 + 3 |
| world.earth.delta | Een land op slappe grond | 5 | 1 + 6 + 3 |
| world.earth.outlook | Een klimaatcijfer lezen | 6 | 1 + 6 + 3 |

## Bij het aansluiten

- `index.js`, world.earth: samen met `map` (de validator wil minstens 2 onderwerpen). `topics: [{ id: 'climate', title: { en: 'Climate', nl: 'Klimaat' }, levels: [de vier ids] }]`, `questions: 6` per les, `parts` uit de bestanden.
- Openers in `openers.world.js`; `SHELL`, `tests/fixtures/micro-parts-pins.json`, `SIMPLER_MODULES`.
- Voorstel `checkBy: '2027-10-01'` voor de module (nieuwe WMO-cijfers eind oktober).
- De practice-testbank voor alle vier de onderwerpen staat in `bank.{nl,en,blueprint}.js`; zie `README-bank.md`.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| CO2 426,8 deeltjes per miljoen, 153 procent van 1750 ("ongeveer anderhalf keer") | 2025 (WMO, najaar 2026) | 2027-11 |
| 2025: 1,43 (±0,13) graad boven 1850-1900, op één of twee na het warmste jaar; 2024: ongeveer 1,55, warmst gemeten jaar | WMO, 23-3-2026 | 2027-04 |
| Nederland sinds 1901 ongeveer 2 graden warmer | KNMI, nieuwe reeksen januari 2026 | 2028-12 |
| Uitstoot per sector: energiesector 34, industrie 24, landbouw en bos 22, vervoer 15, gebouwen 6; met de gekochte stroom en warmte erbij industrie 34 en gebouwen 16 | 2019, afgesloten | geen |
| Zee en land nemen 29 en 21 procent op | 2015-2024, afgesloten | geen |
| Zeespiegel Nederlandse kust 2100: 26-73 cm (lage uitstoot) en 59-124 cm (hoge), tegenover begin deze eeuw; in een zeer extreem geval 2 tot 2,5 m | KNMI'23 | 2028-10 (nieuwe scenario's) |
| Opwarming wereld in 2100: 1,7 graad (lage uitstoot, SSP1-2.6) en 4,9 (hoge, SSP5-8.5), tegenover eind 19e eeuw | KNMI'23 | 2028-10 |
| Wereldwijde zeespiegel ongeveer 20 cm hoger dan rond 1900 | KNMI'23 | 2028-10 |
| 26 procent onder NAP; ruim de helft kan overstromen (PBL 59 procent) | Rijkswaterstaat, stand 26-12-2026; PBL 2010 | 2028-10 |
| Gemiddeld 10 miljoen m3 zand per jaar (de Hoofdlijnen van juni 2026 zeggen 11) | Rijkswaterstaat, stand 26-12-2026 | 2027-12 |
| Bescherming in elk geval tot 3 m stijging als we blijven investeren, in principe tot 5 m als het niet te snel gaat; bij 0,5 m in een droge zomer twee keer zoveel rivierwater nodig | Kennisprogramma Zeespiegelstijging, juni 2026 | 2029-06 |
| IPCC: bijna 200 landen, rapporten om de 5 tot 6 jaar | stand 26-12-2026 | 2028-12 |

### Verbeterd bij het nakijken

- **Sectoren.** "Stroom en warmte maken: 34 procent" klopte niet. De 34 is de hele energiesector. Stroom en warmte alleen is 23 procent, net onder de industrie (24); de rest is onder meer winnen en verwerken van brandstof. De EPA-pagina geeft de 34 een verkeerde naam. Tekst en vraag r3 zijn aangepast.
- **1,1 en 2,3 graden "in 2023".** De 1,1 is het gemiddelde over 2011-2020, niet het jaar 2023. De 2,3 is ingehaald: het KNMI noemt sinds januari 2026 ongeveer 2 graden sinds 1901. Nu: 1,4 (2025) en ongeveer 2.
- **3 en 5 meter.** De voorwaarden ontbraken: blijven investeren, en een zee die niet te snel stijgt.
- **Twee keer zoveel zoet water.** Dat geldt in een droge zomer; dat stond er niet bij.
- **Hoog scenario.** Het KNMI schrijft dat dit pad minder waarschijnlijk is geworden en dat de werkelijkheid waarschijnlijk tussen de twee uitkomt. Staat er nu bij; een twijfelaar heeft daar een punt.
- **Veen en klei.** De zee legde niet overal klei over het veen: het veen groeide achter strandwallen, en vooral in Zeeland en het Waddengebied sloeg de zee later veen weg en legde er klei op. Bron nu Geologie van Nederland in plaats van een oude bodemstudie.
- **Samenvatting IPCC.** Toegevoegd dat regeringen op concepten van het rapport mogen reageren, maar het niet schrijven.

## Bronnen (geopend 2026-12-26)

| Onderwerp | URL |
|---|---|
| Schuine as, zon hoger en langer | https://www.knmi.nl/kennis-en-datacentrum/uitleg/seizoenen |
| Afstand verklaart seizoenen niet, januari dichtstbij | https://spaceplace.nasa.gov/seasons/en |
| Stijgende en dalende lucht, ITCZ, woestijnen | https://weather.metoffice.gov.uk/learn-about/weather/atmosphere/global-circulation-patterns |
| Zeeklimaat, halverwege, warmst eind juli-begin augustus | https://www.knmi.nl/kennis-en-datacentrum/uitleg/februari-de-temperatuur-in-ons-zeeklimaat |
| Moesson, tot 90 procent van de jaarregen | https://www.metoffice.gov.uk/blog/2025/met-office-explains-what-are-monsoons |
| Köppen 1884, planten, vijf groepen, droog op droogte | https://sos.noaa.gov/catalog/datasets/koppen-geiger-climate-classification-2007/ |
| Broeikaseffect, -18 en circa 15 graden, hogere koudere laag, stikstof en zuurstof | https://www.knmi.nl/kennis-en-datacentrum/achtergrond/hoe-warmen-broeikasgassen-de-aarde-op , https://www.knmi.nl/kennis-en-datacentrum/uitleg/broeikaseffect |
| CO2 2025, helft blijft in de lucht | https://wmo.int/media/press-release/greenhouse-gas-levels-once-again-reach-record-high |
| Sectoren 2019, direct en met stroom en warmte bij de gebruiker | https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (B.2.1) , https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_TechnicalSummary.pdf (stroom en warmte 23 procent) |
| Aandeel zee, land en lucht | https://www.carbonbrief.org/analysis-fossil-fuel-co2-emissions-to-set-new-record-in-2025-as-land-sink-recovers/ |
| Temperatuur 2025 en 2024 | https://wmo.int/media/press-release/earths-climate-swings-increasingly-out-of-balance |
| Stuwwallen, circa 150.000 jaar, meer dan 100 meter | https://www.geologischedienst.nl/publish/pages/8752/tno-2020-geologische.pdf |
| Veen, strandwallen en klei in het westen, Zeeland en Waddengebied | https://www.geologievannederland.nl/landschap/landschappen/veenlandschap , https://www.geologievannederland.nl/tijd/reconstructies-tijdvakken/holoceen |
| Zee stijgt, grondwater en slechte afwatering, dan veen | https://edepot.wur.nl/573514 (Kiden, Makaske en Van de Plassche) |
| Ontwatering, veen zakt, CO2 | https://www.pbl.nl/nieuws/nieuwsberichten/2016/veenbodemdaling-leidt-tot-hoge-kosten |
| 26 procent onder NAP; 59 procent kan overstromen | https://www.rijkswaterstaat.nl/zakelijk/open-data/normaal-amsterdams-peil/geschiedenis-nap , https://www.pbl.nl/correctie-formulering-over-overstromingsrisico |
| Zeespiegel wereld en kust 2100 | https://klimaatadaptatienederland.nl/kennisdossiers/overstroming/neemt-kans-overstroming-toe/zeespiegelstijging , https://www.knmi.nl/over-het-knmi/nieuws/knmi23klimaatscenario-s |
| Vier scenario's, geen kansen, 1,7 en 4,9 graden | https://knmi.nl/kennis-en-datacentrum/achtergrond/knmi-23-klimaatscenario-s |
| Zandsuppletie, duinen | https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/maatregelen-om-overstromingen-te-voorkomen/kustonderhoud |
| Oosterscheldekering 1986 | https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/waterkeringen/deltawerken/oosterscheldekering |
| Maeslantkering 1997 | https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/waterkeringen/deltawerken/maeslantkering |
| 3 en 5 meter met voorwaarden, zoet water in een droge zomer, beschermen en meebewegen | https://zoek.officielebekendmakingen.nl/blg-1256168.pdf (Hoofdlijnen, juni 2026) , https://www.rijkswaterstaat.nl/nieuws/archief/2026/06/kennisprogramma-zeespiegelstijging-komt-met-resultaten |
| IPCC vat samen | https://www.knmi.nl/kennis-en-datacentrum/uitleg/ipcc |
| Samenvatting regel voor regel | https://www.knmi.nl/over-het-knmi/nieuws/ipcc-in-zwaar-weer-addis-ababa-tijdlijn-global-stocktake-budget |
| Bijna 200 landen, snelste opwarming in 2000 jaar | https://www.knmi.nl/over-het-knmi/nieuws/vn-klimaatpanel-ipcc-aanpak-klimaatverandering-en-beperken-gevolgen-urgenter-dan-ooit |
| Klimaatgevoeligheid 2,5 tot 4, waarschijnlijk | https://www.knmi.nl/over-het-knmi/nieuws/ipcc-menselijke-beinvloeding-van-het-klimaatsysteem-vaststaand-feit-1-5-graden-grens-tien-jaar-eerder-bereikt-dan-verwacht |
| Waarschijnlijk 66 tot 100, zeer waarschijnlijk 90 tot 100 procent (rapport van 2021); 1,09 graad over 2011-2020; land 1,59 en zee 0,88 | https://www.energy.gov/sites/default/files/2023-05/Attachment%20FF%20-%20IPCC%2C%20AR6%20Physical%20Science%20Summary%20for%20Policymakers.pdf (kopie van de samenvatting) |
| Nederland ongeveer 2 graden warmer sinds 1901 | https://www.knmi.nl/over-het-knmi/nieuws/verbeterde-homogene-temperatuurreeksen/ |

Eigen redenering (geen bron): de beelden (zaklamp, dekbed, bad, lasagne, auditrapport), dalende lucht warmt op, de rekenloze uitleg van de stuwende ijsrand, de scenes in de vragen (klant in Marokko, fabriek in de polder, gesprekken), de vraag waar een twijfel over gaat (oefening, geen onderzocht recept), dat schuiven meer onderhoud vragen dan een dichte dam, dat zand en grind nauwelijks zakken naast veen, dat een hogere zee het rivierwater langer tegenhoudt, de twee rapporten met 50 en 100 centimeter en de uitspraken van collega’s (verzonnen).

## Neutraliteit en houdbaarheid

- **Gemeten, verwacht en gekozen** staan overal los van elkaar. Bij elke verwachting staat de marge of de voorwaarde.
- **Beschermen en meebewegen** krijgen elk hun sterkste punt en hun prijs, in ongeveer evenveel woorden. De overheid ziet er in 2026 vier richtingen (ook zeewaarts en meegroeien); de les zegt daarom "twee hoor je het meest". Ze noemt verhuizen de laatste optie; dat oordeel staat niet in de les.
- **De vraag over huizen in een polder** (delta r4) had één "beste" beleid. Hij vraagt nu welke samenvatting beide groepen recht doet; de foute zetten elk een kant lager of poetsen het verschil weg.
- **Kernenergie** (outlook r4) is alleen een voorbeeld van een keuze. De foute antwoorden trekken elk een andere kant op.
- **Een toespraak met metingen** (outlook c0): de twee zinnen die een keuze zijn, wijzen elk een andere kant op (sneller verlagen, te strenge regels).
- **De twijfelaar** heeft in elke scène een punt (goedkeuring door regeringen, hoge scenario, wie betaalt), en geen vraag laat hem verliezen. In r5 is het beste antwoord een vraag naar wat hij eerlijk vindt, zonder partij te kiezen.
- Geen partijen, geen personen, geen rampen met slachtoffers. 1953 is bewust niet genoemd.

## Termen per niveau

Basis: zeeklimaat, moesson, klimaatzone. Werkkennis: broeikasgas, warmtestraling, uitstoot. Gevorderd: NAP, polder, zandsuppletie, stormvloedkering. Expert: IPCC, scenario, bandbreedte (Engels: range).

## Gewenste modelkaarten (niet getekend)

Zeven, allemaal in eigen tekening (`own: true`). Labels staan als nl / en. Geen kaart gebruikt een geval uit de vragen van zijn les.

1. **De schuine as** (`world.earth.zones.seasons`, na blok 0). Eigen tekening. Zon in het midden, links de aarde in juni, rechts in december. De as helt in beide tekeningen precies dezelfde kant op, 23 graden naar rechts; links wijst de bovenkant dus naar de zon, rechts ervan af. De helft naar de zon licht, de andere donker gearceerd. Niet op schaal; zet beide aardes even ver van de zon.
   Labels (6): zon / sun; as / axis; evenaar / equator; juni / June; december / December; Nederland / Netherlands (een stip op ruim de helft tussen evenaar en pool).
   Achterkant: As: "Wijst het hele jaar dezelfde kant op." / "Points the same way all year." Hoge zon: "In juni staat de zon hier op de middag ruim 60 graden hoog, in december nog geen 15." / "In June the midday sun here stands over 60 degrees high, in December under 15." Lange dag: "Meer uren zon om op te warmen." / "More hours of sun to warm up." (90 - 52 ± 23,4 = 61,4 en 14,6.)
   Voorbeeld: "Een kantoor met ramen op het zuiden: in de winter schijnt de lage zon tot achter in de kamer, in de zomer valt ze vooral op de vensterbank." / "An office with windows facing south: in winter the low sun shines to the back of the room, in summer it mostly lands on the sill."
   Beschrijving: "De aarde aan twee kanten van de zon, met een as die steeds dezelfde kant op helt." / "The Earth on two sides of the sun, with an axis that always leans the same way."
2. **Het rondje van de lucht** (`world.earth.zones.belts`, na blok 0). Eigen tekening, dwarsdoorsnede van evenaar (links) naar 60 graden noord (rechts). Pijl omhoog bij 0 graden met wolk en regen, boven langs naar rechts, omlaag bij 30 graden met een heldere hemel, over de grond terug naar links. Op de grond links bomen, bij 30 graden zand.
   Labels (6): evenaar / equator; 30 graden / 30 degrees; stijgt en koelt af / rises and cools; daalt en warmt op / sinks and warms; regenwoud / rainforest; woestijn / desert.
   Achterkant: Omhoog: "Warme lucht stijgt, koelt af en laat haar water vallen." / "Warm air rises, cools and drops its water." Opzij: "Hoog in de lucht stroomt ze naar het noorden en zuiden." / "High up it flows north and south." Omlaag: "Dalende lucht warmt op, dus er komen weinig wolken." / "Sinking air warms up, so few clouds form."
   Voorbeeld: "Een koelbox openen op een warme dag: waar vochtige lucht afkoelt, zie je druppels. Waar lucht opwarmt, verdwijnen ze." / "Opening a cool box on a warm day: where moist air cools you see droplets. Where air warms, they vanish."
3. **De laag die opschuift** (`world.earth.greenhouse.more`, na blok 0). Eigen tekening, twee kolommen naast elkaar, allebei met de grond onderaan en de ruimte boven. In elke kolom een gele pijl omlaag (even dik) en een rode pijl omhoog die begint bij een stippellijn. Links ligt die lijn op 5 kilometer, rechts iets hoger, en daar is de rode pijl dunner.
   Labels (6): eerst / before; meer CO2 / more CO2; zon erin / sun in; warmte eruit / heat out; hier ontsnapt warmte / heat escapes here; grond / ground.
   Achterkant: Lijn: "Boven deze hoogte zit weinig broeikasgas, dus daar kan de warmte weg." / "Above this height there is little greenhouse gas, so heat can leave." Hoger is kouder: "Een koude laag straalt minder weg." / "A cold layer radiates less away." Gevolg: "Er komt meer binnen dan eruit gaat, tot de aarde warmer is." / "More comes in than goes out, until the Earth is warmer."
   Voorbeeld: "Dakisolatie: de verwarming staat even hoog, maar het huis wordt warmer tot er weer evenveel weglekt." / "Roof insulation: the heating stays the same, but the house gets warmer until as much leaks out again."
4. **Het bad** (`world.earth.greenhouse.bath`, na blok 0). Eigen tekening. Bad van opzij, kraan linksboven met een dikke straal, putje rechtsonder met een straal die half zo dik is (de helft wordt opgenomen), waterlijn met een pijl omhoog.
   Labels (4): uitstoot / emissions; CO2 in de lucht / CO2 in the air; zee en planten / sea and plants; peil stijgt / level rises.
   Achterkant: Kraan: "Wat er per jaar bij komt." / "What is added each year." Bad: "De voorraad in de lucht." / "The stock in the air." Putje: "Zee en planten nemen ongeveer de helft op." / "Sea and plants take up about half." Peil: "Hangt af van het verschil tussen kraan en putje." / "Depends on the difference between tap and drain."
   Voorbeeld: "Openstaande acties: sluit het team er elke week vijf en komen er tien bij, dan groeit de lijst, ook in een rustige week." / "Open actions: if the team closes five a week and ten are added, the list grows, even in a quiet week."
   Let op: vraag c2 vraagt wat het peil doet als de kraan dichter gaat. Zet dat niet op de achterkant.
5. **Doorsnede van de polder** (`world.earth.delta.soft`, na blok 0). Eigen tekening, van links naar rechts: zee, duin, polder met sloot, dijk, rivier. Eén stippellijn over de hele breedte: NAP. De zee ligt op die lijn, de polder duidelijk eronder, de rivier er iets boven. Hoogte overdreven getekend; zeg dat in de beschrijving. Onder de polder een dikke laag veen op zand; een dunne pijl van zee onder het duin door naar de sloot. Bij de dijk een gemaal met een pijl van de sloot omhoog naar de rivier.
   Labels (8): zee / sea; duin / dune; polder / polder; veen / peat; gemaal / pumping station; dijk / dike; rivier / river; NAP / NAP.
   Achterkant: Duin en dijk: "Houden het water buiten." / "Keep the water out." Gemaal: "Pompt regen en water dat omhoog sijpelt weg." / "Pumps away rain and water that seeps up." Veen: "Zakt zolang het droog wordt gehouden." / "Sinks as long as it is kept dry." NAP: "Het nulpunt, ongeveer het gemiddelde zeeniveau." / "The zero point, roughly average sea level."
   Voorbeeld: "Een bedrijf op veen: de hal staat op palen en blijft liggen, de parkeerplaats ernaast zakt." / "A company on peat: the hall stands on piles and stays put, the car park beside it sinks."
6. **De zee in 2100: twee balken** (`world.earth.delta.rise`, na blok 0). Eigen tekening, één verticale liniaal van 0 tot 250 centimeter, met streepjes om de 50. Balk 1 van 26 tot 73, balk 2 van 59 tot 124. Een dunne stippellijn van 124 tot 250 met een open punt bovenaan. Teken op schaal.
   Labels (5): lage uitstoot 26 tot 73 / low emissions 26 to 73; hoge uitstoot 59 tot 124 / high emissions 59 to 124; kleine kans / small chance; centimeter / centimetres; 2100, Nederlandse kust / 2100, Dutch coast.
   Achterkant: Balk: "De marge bij één pad van uitstoot." / "The range for one path of emissions." Overlap: "Tussen 59 en 73 past het getal bij allebei." / "Between 59 and 73 the figure fits both." Stippellijn: "Als het ijs op Antarctica veel sneller smelt dan verwacht." / "If the ice on Antarctica melts far faster than expected." Bron: KNMI, 2023.
   Voorbeeld: "Een planning met een gunstig en een ongunstig geval: je belooft geen datum, je laat zien waar het van afhangt." / "A schedule with a good and a bad case: you promise no date, you show what it depends on."
7. **Gemeten, verwacht, gekozen** (`world.earth.outlook.sort`, na blok 0). Vorm `stack` met `split: true`, drie groepen naast elkaar, zoals `world.how.climate.worlds`; `blocks` met `under` kan ook als dat op 360 px rustiger is. Geen pijlen: er is geen volgorde.
   Koppen met items (9 labels): Gemeten / Measured: "aflezen" / "read it off", "klopt het?" / "is it right?"; Verwacht / Expected: "doorrekenen" / "work it out", "hoe breed is de marge?" / "how wide is the range?"; Gekozen / Chosen: "afwegen" / "weigh it up", "wie wil wat?" / "who wants what?".
   Achterkant: Gemeten: "Iets wat al gebeurd is, met een meetfout." / "Something that has happened, with a measuring error." Verwacht: "Iets wat nog komt, met een marge en een voorwaarde." / "Something still to come, with a range and a condition." Gekozen: "Wat mensen belangrijk vinden en wie betaalt." / "What people value and who pays."
   Voorbeeld: "Uitval op de lijn was 4 procent (gemeten). Een nieuwe machine brengt dat naar 1 tot 3 (verwacht). Of je hem koopt, is een keuze." / "Scrap on the line was 4 percent (measured). A new machine brings it to 1 to 3 (expected). Whether you buy it is a choice."

Geen kaart bij beschermen of meebewegen: een tekening laat al snel een van de twee winnen.

## Schilderingen op verzoek (ontbreken blokkeert niets)

Vorm van `briefs/world-paintings.md`. Eerst de vaste regel in de chat: "From now on until I say otherwise: no Ken. A scene, not a portrait. Same style rules as before; no legible text or numbers anywhere." Formaat 3:2 liggend, opgeslagen als 960x640, onder 120 kB, `brand/scenes/<id>.webp`.

> "Scene - world.earth.zones. Landscape 3:2. A wide view from a high hill where the land changes in one sweep from left to right: dense dark-green rainforest under tall cloud on the left, an open dry sand plain in the middle, a green temperate field with a few trees on the right, low morning sun. The middle stays readable when the sides are cut off. The subject sits in the lower two thirds, the top third is calm sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, sand and slate. No people, no legible text, no signature, no frame."

> "Scene - world.earth.greenhouse. Landscape 3:2. A quiet valley at dusk, a small house with one lit window near the centre, the ground still glowing faintly warm after a sunny day, a thin, even layer of haze high above the valley like a light blanket. The house stays near the centre so it survives when the sides are cut off. The subject sits in the lower two thirds, the top third is calm evening sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, warm grey and dull orange. No factory chimneys, no people, no legible text, no signature, no frame."

> "Scene - world.earth.delta. Landscape 3:2. A Dutch polder seen from the top of a grassy dike that runs straight ahead through the centre: on one side a wide river almost level with the path, on the other side flat green fields with straight ditches, clearly lower than the river. A small brick pumping station on the dike near the centre, a few cows far away, soft cloudy light. The subject sits in the lower two thirds, the top third is calm sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm grey. No flood, no people, no legible text, no signature, no frame."

> "Scene - world.earth.outlook. Landscape 3:2. A plain wooden kitchen table by a window in soft afternoon light, two cups of coffee facing each other near the centre and two empty chairs pulled up close, a small plain glass thermometer without any scale on the windowsill, rain clouds clearing outside over flat fields. The subject sits in the lower two thirds, the top third is a calm pale wall and sky so text can sit near it. Opaque gouache on warm paper, a muted palette of warm grey, slate and dull green. No people, no legible text, no numbers, no signature, no frame."

Nakijken voor het uploaden: geen leesbare tekst of cijfers, ook niet op krant of thermometer; het onderwerp staat nog in beeld als links en rechts een kwart wegvalt; bovenste derde rustig.

## Controles

Kladkopie met `map` en `climate` samen als `world.earth` in `index.js`: `validate.js` schoon, `lintquestions.js` niets, geen te lange kaarten, `tests/simpler.test.js` en `tests/questionlint.test.js` groen. In `tests/coursecontent.test.js` blijven twee punten over die bij het aansluiten horen: de bestanden staan nog niet in `sw.js`, en in `map.nl.js` staat de term "Werelddeel" alleen als "werelddelen" in de lestekst van `globe` (inmiddels hersteld). Alle termen van klimaat staan in beide talen in hun eigen lestekst. Vragen hooguit 45 woorden, plaats van het goede antwoord 6/8/7/7.

Eerste koude lezing (nl, geschud, zonder sleutel): 40 vragen, 37 duidelijk, 3 een tweede keer lezen, 0 vaag; 9 gaven zich weg; alle 40 goed beantwoord. Herschreven: 23 vragen (zones 3, greenhouse 4, delta 7, outlook 9), en de uitleg bij p0 van delta. De herstelde vragen zijn geschud en zonder sleutel herlezen door de nakijker zelf; daarna zijn nog zes zinnen aangepast.

Laatste koude lezing (2026-12-26, lezer die ze niet kende, geschud met grondstoffen): 40 vragen, 39 duidelijk, 1 een tweede keer lezen, 0 vaag; 2 gaven zich weg; alle 40 goed beantwoord. Hersteld: delta c2 (meer rivierwater stond niet in de les en had geen bron, nu wat er met droog veen gebeurt), delta r4 en outlook r4 (gaven zich weg), outlook r0, r2 en c0 en zones r2. Zeven kaartteksten herschreven. De herstelde vragen zijn geschud en zonder sleutel herlezen.

## Eindreview, 26 december 2026 (de tekst in `src/` is leidend, dit concept is niet bijgewerkt)

- `zones`, de zee als buffer: "Nederland zit ongeveer halverwege" klonk alsof Nederland geen zeeklimaat heeft. Het KNMI zegt beide: een zeeklimaat, en ongeveer halverwege tussen het uiterste landklimaat en het uiterste zeeklimaat (KNMI-pagina hierboven, opnieuw geopend 2026-12-26).
- `delta`, Engels: "move along" is nu "adapt".
