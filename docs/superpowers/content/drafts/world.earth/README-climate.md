# world.earth, onderwerp climate: Klimaat / Climate (concept)

Bestanden: `climate.nl.js`, `climate.en.js`, `climate.openers.js`. Nog niet aangesloten in `src/`.

Status: concept van de schrijver, nog niet nagekeken door een andere lezer.

## Overlap met world.how (eerst bekeken)

world.how leert over weer en klimaat: luchtdruk, stijgende lucht en wolken, fronten, buien aan de kust, onweer, neerslagkans, kleurcodes, radar, chaos en de pluim, weer tegenover klimaat (30 jaar), wat vaststaat over de oorzaak (IPCC), 6 tot 7 procent meer waterdamp per graad, en attributiestudies. Niets daarvan wordt hier opnieuw geleerd.

| Niveau | Ontwerp (leidend) | world.how heeft al | Dit onderwerp voegt toe |
|---|---|---|---|
| Basis `world.earth.zones` | Klimaatzones, waarom de evenaar warm is, seizoenen | stijgende lucht geeft regen; warme Noordzee voedt herfstbuien | hoek van de zon, schuine aardas, zee als buffer (zacht en laat), regenwoud en woestijn, moesson, vijf klimaatgroepen |
| Werkkennis `world.earth.greenhouse` | Broeikaseffect als mechanisme, waar CO2 vandaan komt | alleen "de mens heeft de aarde opgewarmd" | het mechanisme, welke gassen, waarom een hogere laag minder uitstraalt, sectoren en hoe er geteld wordt, voorraad tegenover instroom |
| Gevorderd `world.earth.delta` | Zeespiegel en Nederland: dijken, Deltawerken, aanpassen of verplaatsen | niets (alleen bodem en dal als factor bij schade) | hoe ijs, zee en rivieren de delta maakten, bodemdaling, zeespiegel met marge, kust en keringen, beschermen of meebewegen, zoet water |
| Expert `world.earth.outlook` | Hoe het IPCC werkt, scenario's en marges, rustig praten met een twijfelaar | IPCC vat samen; KNMI-scenario's noemen geen datum; attributie | wie schrijft en wie goedkeurt, zekerheidswoorden, scenario is geen voorspelling, wereld tegenover Nederland, meting/verwachting/keuze, het gesprek |

Kleine raakvlakken die de nakijker moet wegen: Expert noemt het IPCC opnieuw (andere vraag: hoe het werkt), en r5 van Expert gaat net als world.how over een twijfelaar (daar: wat staat vast; hier: hoe voer je het gesprek). Het kaartonderwerp noemt breedtegraad en zee al in één blok; hier wordt de zee uitgelegd, zonder Amsterdam/Calgary.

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
- Geen practice-testbank.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| CO2 426,8 ppm, ongeveer 1,5 keer het niveau van 1750 | 2025 (WMO, 27-10-2026) | 2027-11 |
| 2025: 1,43 (±0,13) graad boven 1850-1900; 2024 ongeveer 1,55, warmste gemeten jaar | WMO, 23-3-2026 | 2027-04 |
| Wereld 1,1 en Nederland 2,3 graad opgewarmd | KNMI, 20-3-2023, met die datum in de tekst | geen |
| Uitstoot per sector 34/24/22/15/6 (16 voor gebouwen met stroom) | 2019, afgesloten | geen |
| Zee en land nemen 29 en 21 procent op | 2015-2024, afgesloten | geen |
| Zeespiegel Nederlandse kust 2100: 26-73 en 59-124 cm; tot 2,5 m niet uitgesloten; scenario's 1,7 en 4,9 graden | KNMI'23 | 2028-10 (nieuwe scenario's) |
| Wereldwijde zeespiegel circa 20 cm hoger dan rond 1900 | tot 2018 | 2028-10 |
| 26 procent onder NAP, 59 procent overstromingsgevoelig | PBL, 2010 | 2028-10 |
| Gemiddeld 10 miljoen m3 zand per jaar | Rijkswaterstaat, stand 26-12-2026 | 2027-12 |
| Huidige aanpak technisch tot 3 m, waarschijnlijk 5; bij 0,5 m twee keer zoveel doorspoelwater | Kennisprogramma Zeespiegelstijging, 23-6-2026 | 2029-06 |
| IPCC: bijna 200 landen, rapporten om de 5 tot 6 jaar | stand 26-12-2026 | 2028-12 |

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
| Sectoren 2019 (IPCC-cijfers, via EPA; ipcc.ch weigert, 403) | https://www.epa.gov/ghgemissions/global-greenhouse-gas-overview |
| Aandeel zee, land en lucht | https://www.carbonbrief.org/analysis-fossil-fuel-co2-emissions-to-set-new-record-in-2025-as-land-sink-recovers/ |
| Temperatuur 2025 en 2024 | https://wmo.int/media/press-release/earths-climate-swings-increasingly-out-of-balance |
| Stuwwallen, circa 150.000 jaar, meer dan 100 meter | https://www.geologischedienst.nl/publish/pages/8752/tno-2020-geologische.pdf |
| Veen, klei en duinen in het westen (oude studie) | https://edepot.wur.nl/110106 |
| Ontwatering, veen zakt, CO2 | https://www.pbl.nl/nieuws/nieuwsberichten/2016/veenbodemdaling-leidt-tot-hoge-kosten |
| 26 en 59 procent | https://www.pbl.nl/correctie-formulering-over-overstromingsrisico |
| Zeespiegel wereld en kust 2100 | https://klimaatadaptatienederland.nl/kennisdossiers/overstroming/neemt-kans-overstroming-toe/zeespiegelstijging , https://www.knmi.nl/over-het-knmi/nieuws/knmi23klimaatscenario-s |
| Vier scenario's, geen kansen, 1,7 en 4,9 graden | https://knmi.nl/kennis-en-datacentrum/achtergrond/knmi-23-klimaatscenario-s |
| Zandsuppletie, duinen | https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/maatregelen-om-overstromingen-te-voorkomen/kustonderhoud |
| Oosterscheldekering 1986 | https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/waterkeringen/deltawerken/oosterscheldekering |
| Maeslantkering 1997 | https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/waterkeringen/deltawerken/maeslantkering |
| 3 en 5 meter, zoet water | https://www.rijkswaterstaat.nl/nieuws/archief/2026/06/kennisprogramma-zeespiegelstijging-komt-met-resultaten |
| IPCC vat samen | https://www.knmi.nl/kennis-en-datacentrum/uitleg/ipcc |
| Samenvatting regel voor regel | https://www.knmi.nl/over-het-knmi/nieuws/ipcc-in-zwaar-weer-addis-ababa-tijdlijn-global-stocktake-budget |
| Bijna 200 landen, 1,1 en 2,3 graden, snelste in 2000 jaar | https://www.knmi.nl/over-het-knmi/nieuws/vn-klimaatpanel-ipcc-aanpak-klimaatverandering-en-beperken-gevolgen-urgenter-dan-ooit |
| Klimaatgevoeligheid 2,5 tot 4, waarschijnlijk | https://www.knmi.nl/over-het-knmi/nieuws/ipcc-menselijke-beinvloeding-van-het-klimaatsysteem-vaststaand-feit-1-5-graden-grens-tien-jaar-eerder-bereikt-dan-verwacht |
| Waarschijnlijk 66, zeer waarschijnlijk 90 procent | https://cdn.knmi.nl/system/data_center_publications/files/000/069/527/original/ntvt_ipcc_vandorland.pdf |

Eigen redenering (geen bron): de beelden (zaklamp, dekbed, bad, lasagne, auditrapport), dalende lucht warmt op, de rekenloze uitleg van de stuwende ijsrand, de scenes in de vragen (klant in Marokko, fabriek in de polder, gesprekken), de gespreksaanpak met de twijfelaar (oefening, geen onderzocht recept), dat ruimte reserveren nu goedkoper is dan later.

## Neutraliteit en houdbaarheid

- Beschermen of meebewegen: beide met wat ze kosten en opleveren, geen oordeel. Kernenergie komt alleen voor als voorbeeld van een keuze.
- Geen partijen, geen personen, geen rampen met slachtoffers. 1953 is bewust niet genoemd.
- De best-vraag over de polderwijk (delta r4) kiest "nu ruimte regelen" boven "niet bouwen"; dat is een afweging, geen meting. De feedback zegt wanneer de ander wint. De nakijker moet hier streng op zijn.

## Termen per niveau

Basis: zeeklimaat, moesson, klimaatzone. Werkkennis: broeikasgas, warmtestraling, uitstoot. Gevorderd: NAP, polder, zandsuppletie, stormvloedkering. Expert: IPCC, scenario, bandbreedte.

## Gewenste modelkaarten (niet getekend)

Alle vier eigen tekening (`own: true`).

1. **Schuine aardas** (`world.earth.zones.seasons`, na blok 0). De zon in het midden, links en rechts de aarde met dezelfde scheve as. Labels: zon / sun; as / axis; evenaar / equator; juni: noorden naar de zon / June: north towards the sun; december: zuiden naar de zon / December: south towards the sun. Achterkant: "Schuine as: die blijft het hele jaar dezelfde kant op wijzen." "Hoge zon: meer warmte op elke vierkante meter." "Lange dag: meer uren om op te warmen." Voorbeeld: "Een leverancier in Zuid-Afrika sluit in december voor de zomervakantie, terwijl jij je winterjas draagt." Beschrijving: "De aarde aan twee kanten van de zon, met een schuine as."
2. **Het bad** (`world.earth.greenhouse.bath`, na blok 0). Bad met kraan en putje. Labels: uitstoot / emissions; CO2 in de lucht / CO2 in the air; zee en planten / sea and plants; peil stijgt / level rises. Achterkant: "Kraan: wat er per jaar bij komt." "Bad: de voorraad in de lucht." "Putje: ongeveer de helft gaat weer weg." "Peil: stijgt zolang de kraan harder loopt." Voorbeeld: "Orders die sneller binnenkomen dan je ze afhandelt: de stapel groeit, ook al komen er elke week evenveel." Beschrijving: "Een bad waar meer in stroomt dan eruit loopt." Let op: vraag r4 gebruikt de redenering, niet het voorbeeld.
3. **Doorsnede van de polder** (`world.earth.delta.soft`, na blok 0). Van links naar rechts: zee, duin, polder op veen, gemaal, dijk, rivier; zeeniveau als stippellijn. Labels: zee / sea; duin / dune; veen / peat; polder; gemaal / pumping station; dijk / dike; rivier / river; NAP. Achterkant: "Duin en dijk: houden het water buiten." "Gemaal: pompt regen en kwel weg." "Veen: zakt als het droog komt te staan." Voorbeeld: "Een bedrijfsterrein op veen: de vloer staat op palen, de parkeerplaats ernaast verzakt." Beschrijving: "Doorsnede van zee tot rivier met een polder onder zeeniveau."
4. **Drie soorten uitspraken** (`world.earth.outlook.sort`, na blok 0). Vorm `blocks` (3). Gemeten / Measured; Verwacht met marge / Expected, with a range; Keuze / Choice. Achterkant: "Gemeten: af te lezen, zoals CO2 in de lucht." "Verwacht: doorgerekend, met laag en hoog." "Keuze: wat mensen willen en wie betaalt." Voorbeeld: "Uitval op de lijn was 4 procent (gemeten), daalt misschien naar 2 (verwacht), een nieuwe machine kopen (keuze)." Beschrijving: "Drie vakken: gemeten, verwacht en gekozen."

## Schilderingen op verzoek (ontbreken blokkeert niets)

Vorm van `briefs/world-paintings.md`. Eerst de vaste regel in de chat: "From now on until I say otherwise: no Ken. A scene, not a portrait. Same style rules as before; no legible text or numbers anywhere." Formaat 3:2 liggend, opgeslagen als 960x640, onder 120 kB, `brand/scenes/<id>.webp`.

> "Scene - world.earth.zones. Landscape 3:2. A wide view from a hill where the land changes in one sweep: dense dark-green rainforest under tall cloud on the left, an open dry sand plain in the middle, a green temperate field with a few trees on the right, low morning sun. The middle stays readable when the sides are cut off. The subject sits in the lower two thirds, the top third is calm sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, sand and slate. No people, no legible text, no signature, no frame."

> "Scene - world.earth.greenhouse. Landscape 3:2. A quiet valley at dusk, a small house with one lit window near the centre, the ground still glowing faintly warm after a sunny day, a thin soft layer of haze high above the valley like a light blanket. The subject sits in the lower two thirds, the top third is calm evening sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, warm grey and dull orange. No factory chimneys, no people, no legible text, no signature, no frame."

> "Scene - world.earth.delta. Landscape 3:2. A Dutch polder seen from a dike: flat green fields with straight ditches lying clearly lower than the water of a wide river behind the dike on one side, a small brick pumping station near the centre, grazing cows in the distance, soft cloudy light. The subject sits in the lower two thirds, the top third is calm sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm grey. No flood, no people, no legible text, no signature, no frame."

> "Scene - world.earth.outlook. Landscape 3:2. A plain wooden kitchen table by a window in soft afternoon light, two cups of coffee facing each other, a folded newspaper with only blank grey columns, a simple thermometer on the windowsill, rain clouds clearing outside. The subject sits in the lower two thirds, the top third is a calm pale wall and sky so text can sit near it. Opaque gouache on warm paper, a muted palette of warm grey, slate and dull green. No people, no legible text, no numbers, no signature, no frame."

Nakijken voor het uploaden: geen leesbare tekst of cijfers, ook niet op krant of thermometer; het onderwerp staat nog in beeld als links en rechts een kwart wegvalt; bovenste derde rustig.

## Controles

Scratchscript met een index voor map en climate samen: `validateModule` (schoon), `checkOpeners`, `selectAllOrderFindings`, `lintModule` nl en en (niets open), kaart- en uitleglengtes, vraaglengte (hooguit 40 woorden), sleutellengte (binnen ongeveer 12 procent), sleutelpositie in nl 6/7/7/8. Alle 40 Nederlandse vragen geschud en zonder sleutel herlezen door de schrijver zelf; een lezing door iemand die ze niet kent staat nog open. `npm test` draait niet op deze bestanden (niet aangesloten).
