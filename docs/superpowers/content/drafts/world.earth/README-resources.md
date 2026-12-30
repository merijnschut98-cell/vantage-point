# world.earth, onderwerp resources: Grondstoffen en water / Raw materials and water (concept)

Bestanden: `resources.nl.js`, `resources.en.js`, `resources.openers.js`. Nog niet aangesloten in `src/`.

Status: nagekeken en hersteld op 2026-12-26 door een andere lezer dan de schrijver.

## Lessen

| Les | Titel | Voegt toe | Delen (micro) | Vragen (pre + recall + practice) |
|---|---|---|---|---|
| world.earth.sources (Basis) | Uit de grond en van het land / Out of the ground and off the land | herkomst van olie en gas, veel oppompen tegenover veel verkopen, erts en metalen, eten en handel, productie tegenover reserve; uitgewerkt voorbeeld | 5 | 1 + 6 + 3 |
| world.earth.critical (Werkkennis) | Kritieke grondstoffen / Critical raw materials | wat kritiek is, lithium en zeldzame aarden, de keten, graven tegenover verwerken, wat het mijnland eraan heeft, waarom zo veel in China, waarom elders bouwen lastig is; uitgewerkt voorbeeld | 5 | 1 + 6 + 3 |
| world.earth.scarcity (Gevorderd) | Wanneer het wringt / When it starts to pinch | gevolgen afwegen: Groningen (opbrengst, schade, sluiten, heropenen), waterstress, voedselzekerheid; twee best-vragen | 5 | 1 + 6 + 3 |
| world.earth.curse (Expert) | Afhankelijk, en rijk maar arm / Dependent, and rich yet poor | afhankelijkheid wegen (tijd tegen voorraad), vier uitwegen en hun nadeel, Hollandse ziekte, bewijs voor en tegen de grondstoffenvloek, beheer van het geld; twee best-vragen | 5 | 1 + 6 + 3 |

Verwijzingen, niet herhaald: doorgangen (onderwerp map); de 65-procentgrens, de-risking en exportcontroles op gallium (world.money.geo); de energieschok van 2022 (world.money.ecb); energiedichtheid (world.how).

## Bij het aansluiten

- `index.js`, world.earth: `coming` eraf, `topics` met `map` en `resources` (samen 2, genoeg voor de validator), `lessons`, `questions: 6` per les, `parts` uit de bestanden. Openers in `openers.world.js`; `SHELL`, `tests/fixtures/micro-parts-pins.json`, `SIMPLER_MODULES`.
- De topictitel is "Grondstoffen en water" / "Raw materials and water"; in `comingTopics` staat nu nog "Resources and water".
- Voorstel `checkBy: '2027-03-01'` (USGS MCS verschijnt elk jaar rond februari).
- Elke term staat letterlijk in de lestekst (`tests/coursecontent.test.js`). Dat geldt nu voor alle 16 lessen, in beide talen.
- De practice-testbank voor alle vier de onderwerpen staat in `bank.{nl,en,blueprint}.js`; zie `README-bank.md`.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| Olieproductie: VS 18,4 procent, Rusland 12,0, Saoedi-Arabië 11,7; verbruik VS 18,2 procent, het grootst | 2023 | 2027-12 |
| Gasproductie: VS 25,3 procent, Rusland 14,4, Iran 6,4 | 2023 | 2027-12 |
| Ruwe olie VS: 12,9 miljoen vaten per dag gemaakt, 4,1 uitgevoerd (ongeveer een derde) | 2023, afgesloten | geen |
| IJzererts Australië, koper Chili, bauxiet Guinee bovenaan | 2025 (schatting USGS) | 2027-03 |
| Koper: China 1.800 van 23.000 kiloton mijnbouw (8 procent), 14.000 van 29.000 geraffineerd (48 procent) | 2025 | 2027-03 |
| Bauxiet: Guinee 150.000 van 440.000 kiloton (34 procent). Aluminiumoxide: China 93.000 van 150.000 (62 procent), Guinee 360 | 2025 | 2027-03 |
| Zeldzame aarden: China ruim 70 procent graven, 87 procent verwerken | 2024, afgesloten | 2027-12 |
| Lithiumprijs VS 63.700 en 9.000 dollar per ton; 88 procent naar batterijen | 2022 en 2025 | prijs geen, aandeel 2027-03 |
| EU-lijst 34 kritiek, 17 strategisch | lijst 2023 | 2027-03 (herziening minstens elke 3 jaar) |
| Guinee trok na een ruzie over een fabriek vergunningen in | augustus 2025, afgesloten | geen |
| Groningen 363 miljard voor de staat, 66 miljard winst voor Shell en ExxonMobil | zestig jaar, rapport 2023 | geen |
| Bijna 250.000 afgehandelde schades | stand februari 2023 | geen |
| Energie uit het buitenland: 70 en 77 procent | 2015 en 2025 | 2027-07 |
| Groningen blijft dicht (kabinet); TNO wil een paar putten open houden, de NAM raadt dat af | antwoord van 22-9-2026; NOS 14-2-2026 | 2027-03 |
| Water: landbouw 72 procent van de onttrekking, waterstress wereld 17,6 procent | 2023 | 2027-12 |
| Rijst 10 procent verhandeld, tarwe 24, sojabonen ruim 40; rijstprijs hoogste in 15 jaar | 2023, afgesloten | geen |
| Mijn: gemiddeld 15,7 jaar (127 mijnen, 2002-2023), in de EU 10 tot 15 | rapport 2026 | geen |
| Recycling in de EU: lithium en gallium 0 procent, koper 55 procent | gegevens 2016-2020 | 2027-12 |
| Russisch gas naar de EU: 152 en 36 miljard kubieke meter | 2021 en 2025 | geen |
| Botswana: krimp van 2,8 en 0,7 procent | 2024 en 2025 | geen |

## Besluiten over neutraliteit

- **Groningen, bewoners:** schade, onveilige huizen en onzekerheid staan er met een aantal, zonder grap of vergelijking die het klein maakt. Het oordeel "structureel genegeerd" staat er als conclusie van de enquêtecommissie.
- **Groningen, staat en land:** de opbrengst, de verzorgingsstaat en de grotere invoer van energie staan er even zakelijk.
- **Heropenen:** het kabinet (belofte en veiligheid), TNO (reserve voor een crisis) en de NAM (raadt het af) staan er elk met hun reden. Geen bewindspersonen of partijen bij naam.
- **China:** elk aandeel heeft een jaar. De Amerikaanse uitleg (CSIS) staat naast de uitleg van de Chinese regering uit 2012. Of de staat fabrieken "steunde om de markt te krijgen" staat er niet: dat is een duiding.
- **Mijnbouw:** in Guinee belasting en banen naast verloren land en minder schoon water, en het antwoord van de regering.
- **India 2023:** de reden van India en het gevolg voor kopende landen, met El Niño als tweede oorzaak.
- **Grondstoffenvloek:** voorstanders, critici en de verdeling van 43 studies; de les kiest niet.

## Bronnen (geopend 2026-12-26)

| Onderwerp | URL |
|---|---|
| Ontstaan van olie en gas | https://courses.ems.psu.edu/earth104/node/584 |
| Olie en gas per land (Energy Institute, via Our World in Data) | https://ourworldindata.org/grapher/oil-production-by-country , https://ourworldindata.org/grapher/oil-consumption-by-country , https://ourworldindata.org/grapher/gas-production-by-country |
| Uitvoer van ruwe olie door de VS | https://cleantechnica.com/2024/03/20/u-s-crude-oil-exports-reached-a-record-in-2023/ (overgenomen artikel van de EIA) |
| Lithium, zeldzame aarden, koper, ijzererts, bauxiet en aluminiumoxide, gallium | https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf , en daar ook -rare-earths, -copper, -iron-ore, -bauxite-alumina, -gallium |
| China: zeldzame aarden 2024 | https://pubs.usgs.gov/myb/vol3/2024/myb3-2024-china.pdf |
| China: lithium tot 2021 | https://pubs.usgs.gov/myb/vol3/2022/myb3-2022-china.pdf |
| Aandeel van China in magneten | https://www.everycrsreport.com/files/2026-06-12_IF13171_6112ed094acff02757899b8be5938cf8e51478e6.pdf (Congressional Research Service) |
| Waarom de verwerking in China zit | https://chinapower.csis.org/china-rare-earths/ , https://www.npr.org/2025/07/23/nx-s1-5475137/china-rare-earth-elements |
| Eigen uitleg van China | http://english.www.gov.cn/archive/white_paper/2014/08/23/content_281474983043156.htm (de tekst zelf noemt gebeurtenissen tot in 2012) |
| Kritiek: definitie, 34 en 17 | https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials_en , https://commission.europa.eu/topics/competitiveness/green-deal-industrial-plan/european-critical-raw-materials-act_en |
| Mijnduur, recycling | https://www.eca.europa.eu/ECAPublications/SR-2026-04/SR-2026-04_EN.pdf |
| Guinee: baten en schade, fabrieken | https://www.hrw.org/report/2018/10/04/what-do-we-get-out-it/human-rights-impact-bauxite-mining-guinea , https://www.aljazeera.com/features/2026/6/1/before-the-land-sustained-us-who-benefits-from-guineas-bauxite-wealth |
| Rijst, tarwe, sojabonen, India 2023 | https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/07/oecd-fao-agricultural-outlook-2024-2033_e173f332/4c5d2cfb-en.pdf |
| Voedselzekerheid, vier kanten | https://www.worldbank.org/en/topic/agriculture/brief/food-security-update/what-is-food-security |
| Waterstress | https://www.fao.org/sustainable-development-goals-data-portal/data/indicators/642-water-stress/en |
| Slochteren 1959, Hollandse ziekte, productie omlaag vanaf 2014 | https://www.cbs.nl/nl-nl/visualisaties/tijdlijn-historische-energie/1959-aardgas |
| Bevingen: oorzaak, diepte, Huizinge 3,6 | https://www.knmi.nl/kennis-en-datacentrum/uitleg/aardbevingen-door-gaswinning , https://www.knmi.nl/over-het-knmi/nieuws/magnitude-beving-huizinge-wordt-3-6 |
| Enquête: 363 en 66 miljard, schades, conclusie, naschokken | https://www.tweedekamer.nl/nieuws/persberichten/belangen-van-groningers-structureel-genegeerd-bij-gaswinning , https://www.tweedekamer.nl/sites/default/files/2023-02/Groningers-boven-gas_boek1.pdf |
| Na de sluiting blijven bevingen mogelijk, de kans op zware en het aantal nemen af (SodM, KNMI) | https://www.sodm.nl/sectoren/gaswinning-groningen , https://www.knmi.nl/kennis-en-datacentrum/uitleg/aardbevingen-door-gaswinning |
| Wet: verbod sinds 19 april 2024 | https://www.rijksoverheid.nl/onderwerpen/gaswinning-in-groningen/nieuws/2024/04/18/wet-sluiting-groningenveld-gaat-per-19-april-in (Stb. 2024, 95; toelichting en Raad van State: Kamerstukken 36441, nr. 3 en 4) |
| Heropenen: TNO en NAM; kabinet | https://nos.nl/l/2602361 , https://www.tweedekamer.nl/downloads/document?id=2026D45398 |
| Energie uit het buitenland | https://www.cbs.nl/nl-nl/nieuws/2026/27/nederland-meest-afhankelijk-van-energie-uit-vs |
| Russisch gas | https://energy.ec.europa.eu/topics/energy-security/security-gas-supply_en |
| Hollandse ziekte | https://www.imf.org/external/pubs/ft/fandd/2003/03/ebra.htm |
| Sachs en Warner; Mehlum, Moene en Torvik; Brunnschweiler en Bulte | https://econpapers.repec.org/RePEc:nbr:nberwo:5398 , https://econpapers.repec.org/RePEc:ecj:econjl:v:116:y:2006:i:508:p:1-20 , https://econpapers.repec.org/RePEc:eee:jeeman:v:55:y:2008:i:3:p:248-264 (samenvattingen) |
| Overzicht van 43 studies (605 schattingen) | https://econpapers.repec.org/RePEc:eee:wdevel:v:88:y:2016:i:c:p:134-151 (Havranek, Horvath en Zeynalov, samenvatting) |
| Noorwegen | https://www.nbim.no/en/about-us/about-the-fund/ |
| Botswana | https://documents1.worldbank.org/curated/en/099070826083510696/pdf/P508942-f08a6f2c-7c97-43fb-8d55-025555d2a1fb.pdf |

Weigerden automatisch lezen, niet gebruikt: EIA, IEA, de pdf van het Energy Institute, het FAO-jaarboek.

Eigen redenering (geen bron): de vier vragen om afhankelijkheid te wegen; waarom spreiden over Italië en Polen niet helpt; de vier onderdelen met weken voorraad (verzonnen); streek A en B (verzonnen); 6 miljard per jaar (363 gedeeld door 60); waarom water zelden ver reist; waarom gas sneller te vervangen was dan metaal; de vergelijkingen in "simpler" (de prijzen bij de ijssalon zijn verzonnen).

## Termen per niveau

Basis: erts, reserve, raffinaderij. Werkkennis: kritieke grondstof, zeldzame aardmetalen, raffineren. Gevorderd: waterstress, voedselzekerheid, parlementaire enquête. Expert: Hollandse ziekte, grondstoffenvloek, instituties.

## Gewenste modelkaarten (niet getekend)

Negen, in eigen tekening. Het `work`-voorbeeld op de achterkant mag geen geval uit een vraag herhalen; per kaart staat er een dat vrij is.

1. **Van mijn tot motor** (`world.earth.critical.chain`, na blok 0; met percentages op zijn vroegst na `where` blok 0). Ketting van vier schakels met China's aandeel als gevuld deel. Bron per stap apart: de cijfers komen uit twee reeksen.

   | Stap | Aandeel China | Jaar en bron |
   |---|---|---|
   | Graven (erts) | ruim 70 procent | 2024, USGS |
   | Zuiveren (oxide en metaal) | 87 procent | 2024, USGS |
   | Magneet maken | ongeveer 94 procent | CRS, rapport juni 2026 |
   | Motor bouwen | geen cijfer: open schakel | geen bron geopend |

   Achterkant: valt één schakel weg, dan stopt de rest. Voorbeeld: een windmolenbouwer. De volgorde van de vier stappen is vraag c0, dus de kaart komt na die vraag.
2. **Graven naast verwerken** (`world.earth.critical.where`, na blok 0). Per stof twee balken op een schaal van 0 tot 100.

   | Stof | Graven | Verwerken | Jaar |
   |---|---|---|---|
   | Koper, China | 8 | 48 | 2025 |
   | Zeldzame aarden, China | 70 (ruim) | 87 | 2024 |
   | Bauxiet en aluminiumoxide, China | 20 | 62 | 2025 |
   | Bauxiet en aluminiumoxide, Guinee | 34 | 0,2 | 2025 |

   Guinee als spiegelbeeld onderaan. Koper is de pre-vraag; dat mag, want die is dan al geweest. Achterkant: "wie graaft?" en "wie verwerkt?" zijn twee vragen.
3. **Vier kanten van voedselzekerheid** (`world.earth.scarcity.food`, na blok 0). Vorm `quad`; World Food Summit, 1996. Beschikbaarheid (is er genoeg?), toegang (kun je het betalen en bereiken?), gebruik (ben je gezond, is het water schoon?), stabiliteit (ook volgend jaar?). Eronder een balk: "alle vier nodig". Voorbeeld: een overstroming spoelt de weg naar de markt weg (toegang).
4. **De Hollandse ziekte als keten** (`world.earth.curse.disease`, na blok 0, na vraag c0). Corden en Neary, 1982. Vijf stappen: gas verkocht, kopers ruilen geld voor de munt, munt sterker, machines duurder in het buitenland, minder bestellingen. Naast stap 3 een aftakking: invoer wordt juist goedkoper. Voorbeeld: een bloemenkweker die veel uitvoert.
5. **Reserve en productie** (`world.earth.sources.reserve`, na blok 0). Doorsnede van de grond in twee delen: "loont nu" (reserve) en "loont nog niet". Een schuif "prijs of techniek" verlegt de grens. Uit het bovenste deel loopt een pijl "productie, per jaar". Geen getallen. Voorbeeld: tin.
6. **Waarom de aarde beeft in Groningen** (`world.earth.scarcity.quakes`, na blok 0). Doorsnede in twee vakken, voor en na: zandsteen op ongeveer 3 kilometer, een breuk erdoor, erboven een zoutlaag en andere lagen. Links ronde poriën met gas; rechts minder druk, een dunnere laag en een verschoven breuk. Zakelijk, geen instortend huis. Achterkant: ondiep, dus voelbaar; na het stoppen kunnen er nog jaren bevingen volgen. De zoutlaag staat niet in de les; controleer die voor het tekenen of laat hem weg.
7. **Waterstress als twee regentonnen** (`world.earth.scarcity.water`, na blok 0). Twee even hoge tonnen met een onderste streep "voor de natuur". Ton 1: 18 procent van de rest gebruikt (wereld, 2023); ton 2: 90 procent (verzonnen voorbeeld, zo noemen). Achterkant: gebruikt gedeeld door wat er te gebruiken is. Voorbeeld: een eiland met veel toeristen. Niet "driekwart tegen een tiende": dat is vraag r3.
8. **Tijd tegen voorraad** (`world.earth.curse.risk`, na blok 0). Twee balken onder elkaar op één tijdas: "voorraad" en "overstappen". Loopt de tweede langer door, dan is het verschil gekleurd: "stilstand". Rechts de vier vragen als lijstje. Voorbeeld: voorraad 8 weken, overstappen 20 weken, dus 12 weken stil.
9. **Wat 43 studies vonden** (`world.earth.curse.curse`, na blok 0). Havranek, Horvath en Zeynalov, 2016. Tien stippen: vier "minder groei", vier "geen verband", twee "meer groei". Achterkant: Sachs en Warner (1995, uitvoer), Mehlum, Moene en Torvik (2006, instituties), Brunnschweiler en Bulte (2008, wat er in de grond zit). De verdeling staat ook in vraag r4: de kaart mag laten zien, niet concluderen.

Geen kaart bij heropenen van Groningen: een tekening zou een kant laten winnen.

## Schilderingen op verzoek (ontbreken blokkeert niets)

Vorm van `briefs/world-paintings.md`. Eerst de vaste regel in de chat: "From now on until I say otherwise: no Ken. A scene, not a portrait. Same style rules as before; no legible text or numbers anywhere." Formaat 3:2 liggend, opgeslagen als 960x640, onder 120 kB, `brand/scenes/<id>.webp`.

> "Scene - world.earth.sources. Landscape 3:2. A sea cliff cut open by the waves, showing thick bands of rock in different colours, tilted slightly. At its foot, near the centre, a calm shallow sea; on top of the cliff a narrow strip of ripe grain field. The layers fill the lower two thirds and stay readable when the sides are cut off; the top third is quiet, pale sky so text can sit near it. Opaque gouache on warm paper, a muted palette of ochre, slate and grey-green. No oil rigs, no fossils, no people, no legible text, no signature, no frame."

> "Scene - world.earth.critical. Landscape 3:2. A worn wooden workbench in soft side light. Close together near the centre lie, from left to right, a rough lump of reddish ore, a small heap of pale powder in a plain dish, and a smooth dark magnet with a few steel screws clinging to it. Behind them the rounded housing of an opened electric motor with copper windings. The subject sits in the lower two thirds, the top third is a calm, dim wall so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, warm grey and dull copper. No flags, no labels, no people, no legible text, no signature, no frame."

> "Scene - world.earth.scarcity. Landscape 3:2. A flat Groningen landscape on a still, overcast morning. Near the centre stands an old brick farmhouse with a large barn roof; a few sturdy wooden beams lean against one side wall to support it. The house is cared for: tidy yard, curtains, a light on behind one window. A straight ditch with still water leads towards it through green fields. The subject sits in the lower two thirds, the top third is quiet, pale grey sky so text can sit near it. Calm and respectful, not dramatic: no ruins, no falling bricks, no storm. Opaque gouache on warm paper, a muted palette of grey-green, brick red and slate. No people, no gas flares, no legible text, no signature, no frame."

> "Scene - world.earth.curse. Landscape 3:2. A small harbour town at dusk seen from a low hill. Near the centre one large ore ship lies at a bright, busy loading quay with a tall crane; right beside it a row of old brick workshops stands quiet, a few windows lit and the others dark. The contrast is gentle, both sides are well kept. The subject sits in the lower two thirds, the top third is calm evening sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, warm grey and dull orange. No flags, no people, no legible text on ship or buildings, no signature, no frame."

Nakijken voor het uploaden: geen leesbare tekst, ook niet op schip of machine; het onderwerp staat nog in beeld als links en rechts een kwart wegvalt; bovenste derde rustig, licht en donker; de boerderij ziet er bewoond uit, niet als een ruïne.

## Controles

Scratchkopie met de nagekeken `map` (f0fbccc31) en `resources` samen aangesloten: `validate.js` slaagt, `lintquestions.js` niets open voor world.earth, `cardwords.mjs` niets te lang. Eigen script: vragen hooguit 45 woorden, opties hooguit 12, sleutellengte binnen 15 procent, getallen en sleutelplaats van nl gelijk aan en. Sleutelpositie 6/7/6/6 (15 vragen hebben een andere vorm).

Eerste koude lezing (nl, geschud, zonder sleutel): 40 vragen, 37 duidelijk, 3 een tweede keer lezen, 0 vaag; 13 gaven zich weg; bij 2 was een tweede antwoord verdedigbaar. Herschreven: 28 vragen helemaal (sources 3, critical 7, scarcity 9, curse 9), 11 deels. De herstelde vragen zijn daarna geschud en zonder sleutel herlezen, maar door de nakijker zelf.

Laatste koude lezing (2026-12-26, lezer die ze niet kende, geschud met klimaat): 40 vragen, 38 duidelijk, 2 een tweede keer lezen, 0 vaag; alle 40 goed beantwoord. Hersteld: scarcity r3 ("het nieuwe water") en c2 (de oorzaak "weggenomen" was te betwisten; nu dat de kans op zware bevingen afneemt), critical r2 (een tweede verdedigbaar antwoord) en curse r2 (te makkelijk voor Expert). Zeven kaartteksten herschreven, waaronder waterstress. De herstelde vragen zijn geschud en zonder sleutel herlezen.

## Modelkaarten: extra bronnen (geopend 2026-12-26)

- Gasbevingen (zandsteen op 3 km, compactie, breuk, ondiep, slappe klei en veen): https://www.knmi.nl/kennis-en-datacentrum/uitleg/aardbevingen-door-gaswinning
- Zoutlaag boven de zandsteen (Zechstein boven het reservoir): Fugro, KEM-24 literatuurstudie voor EZK, 2022, https://zoek.officielebekendmakingen.nl/blg-1063513.pdf . Het KNMI noemt het zout niet.
- Magneten uit zeldzame aardmetalen, China ongeveer 94%: CRS IF13171, juni 2026, https://www.everycrsreport.com/files/2026-06-12_IF13171_6112ed094acff02757899b8be5938cf8e51478e6.pdf (andere reeks dan USGS; jaar staat per stap op de kaart)
- Bauxiet en aluminiumoxide 2025: https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-bauxite-alumina.pdf (China 87.000 van 440.000 en 93.000 van 150.000; Guinee 150.000 en 360). Koper 2025: mcs2026-copper.pdf (1.800 van 23.000; 14.000 van 29.000).
- Voedselzekerheid, vier kanten (1996): https://www.worldbank.org/en/topic/agriculture/brief/food-security-update/what-is-food-security
- Grondstoffenvloek, 40/40/20: https://econpapers.repec.org/RePEc:eee:wdevel:v:88:y:2016:i:c:p:134-151
- Hollandse ziekte: Corden en Neary 1982, https://doi.org/10.2307/2232670

## Eindreview, 26 december 2026 (de tekst in `src/` is leidend, dit concept is niet bijgewerkt)

- `sources`: olie komt uit zeeresten, maar het gas onder Groningen kwam uit steenkool, dus uit moerasbossen. Bronnen, geopend 2026-12-26: https://nl.wikipedia.org/wiki/Aardgasveld_van_Slochteren en https://scientias.nl/komt-gas-groningen-eigenlijk-vandaan/. De uitzondering staat nu in het deel over olie en gas; de kernzin gaat alleen nog over olie.
- `scarcity` p0, hint: "het grootste gasveld van Europa", gelijk aan de les (CBS).

Nagekeken bij de review van de kaarten (alles geopend 2026-12-26):

- 87 procent verwerking van zeldzame aarden: staat in het USGS Minerals Yearbook 2024 over China (myb3-2024-china.pdf), niet in de Mineral Commodity Summaries.
- Zoutlaag boven het Groningse gas: KEM-24, rapport van Fugro ("Zechstein salt thickness").
- Curse-studies: het abstract van Havranek, Horvath en Zeynalov (2016) geeft 40/40/20 als beeld van de literatuur; hun eigen 43 studies zijn een aparte telling. De kaart zegt daarom niet meer dat het om die 43 gaat.
- Naam "Dutch disease": The Economist, 26 november 1977, via https://en.wikipedia.org/wiki/Dutch_disease
