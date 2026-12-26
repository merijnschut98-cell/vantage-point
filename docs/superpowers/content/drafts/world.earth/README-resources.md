# world.earth, onderwerp resources: Grondstoffen en water / Raw materials and water (concept)

Bestanden: `resources.nl.js`, `resources.en.js`, `resources.openers.js`. Nog niet aangesloten in `src/`.

## Lessen

| Les | Titel | Voegt toe | Delen (micro) | Vragen (pre + recall + practice) |
|---|---|---|---|---|
| world.earth.sources (Basis) | Uit de grond en van het land / Out of the ground and off the land | herkomst van olie en gas, wie ze oppompt, erts en metalen, eten en handel, productie tegenover reserve | 5 | 1 + 6 + 3 |
| world.earth.critical (Werkkennis) | Kritieke grondstoffen / Critical raw materials | wat kritiek is, lithium en zeldzame aarden, de keten, graven tegenover verwerken, waarom op één plek | 5 | 1 + 6 + 3 |
| world.earth.scarcity (Gevorderd) | Wanneer het wringt / When it starts to pinch | Groningen (opbrengst, schade, afweging), waterstress, voedselzekerheid; drie best-vragen | 5 | 1 + 6 + 3 |
| world.earth.curse (Expert) | Afhankelijk, en rijk maar arm / Dependent, and rich yet poor | afhankelijkheid wegen, uitwegen en hun haken, Hollandse ziekte, grondstoffenvloek en de twijfel eraan, goed beheer; twee best-vragen | 5 | 1 + 6 + 3 |

Verwijzingen, niet herhaald: chokepoints (onderwerp map); de 65-procentgrens, de-risking, exportcontroles en gallium als tegenzet (world.money.geo); de energieschok van 2022 (world.money.ecb); energiedichtheid (world.how).

## Bij het aansluiten

- `index.js`, world.earth: `coming` eraf, `topics` met `map` en `resources` (samen 2, genoeg voor de validator), `lessons`, `questions: 6` per les, `parts` uit de bestanden. Openers in `openers.world.js`; `SHELL`, `tests/fixtures/micro-parts-pins.json`, `SIMPLER_MODULES`.
- De topictitel is "Grondstoffen en water" / "Raw materials and water".
- Voorstel `checkBy: '2027-03-01'` (USGS MCS verschijnt elk jaar rond februari).
- Geen practice-testbank: die is nog niet geschreven.
- De faded-voorbeelden staan alleen op niveau 3 en 4; Werkkennis heeft een uitgewerkt voorbeeld.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| Olie: VS circa een vijfde, dan Saoedi-Arabië en Rusland; verbruik VS grootst | productie 2023, verbruik 2022 | 2027-12 |
| Gas: VS, Rusland, Iran | 2022 | 2027-12 |
| IJzererts Australië, koper Chili, bauxiet Guinee | 2025 (schatting USGS) | 2027-03 |
| Koper: China circa 8 procent van de mijnen, circa 48 procent van het geraffineerde | 2025 | 2027-03 |
| Aluminiumoxide: China circa 62 procent; Guinee circa een derde van het bauxiet | 2025 | 2027-03 |
| Zeldzame aarden: China ruim 70 procent mijnen, 87 procent verwerking | 2024, afgesloten | 2027-12 |
| Lithium: China circa 65 procent verwerkingscapaciteit, 25 procent van de voorraden | tot 2021, afgesloten | geen |
| Lithiumprijs circa 64.000 en 9.000 dollar per ton (VS, contract) | 2022, 2025 | geen |
| Lithium 88 procent batterijen | 2025 | 2027-03 |
| EU-lijst 34 kritiek, 17 strategisch | lijst 2023 | 2027-03 (herziening minstens elke 3 jaar) |
| Groningen ruim 363 miljard (rekening houdend met inflatie, volgens cijfers van Shell), Shell en ExxonMobil 66 miljard | 60 jaar | geen |
| Huizinge 3,6; wet april 2024 | afgesloten | geen |
| Water: landbouw 72 procent van de onttrekking, wereld 17,6 procent stress | 2023 | 2027-12 |
| Rijst circa 10 procent verhandeld, tarwe circa 24; prijs op 15-jaarstop | 2023, afgesloten | geen |
| Mijn: gemiddeld 15,7 jaar (127 mijnen, 2002-2023), in de EU 10 tot 15 | studie 2023 | geen |
| Lithium en gallium niet uit afval teruggewonnen (EU) | rekenkamerrapport 2026 | 2027-12 |
| Russisch gas naar EU: 152 bcm (2021), 36 bcm (2025) | afgesloten | geen |

## Bronnen (geopend 2026-12-26)

| Onderwerp | URL |
|---|---|
| Ontstaan van olie en gas | https://www.eia.gov/energyexplained/oil-and-petroleum-products/ |
| Olieproducenten en -verbruikers | https://www.eia.gov/tools/faqs/faq.php?id=709&t=6 |
| Gas: VS, Rusland, Iran | https://www.eia.gov/international/analysis/country/IRN |
| Lithium, zeldzame aarden, koper, ijzererts, bauxiet (4 ton per ton aluminium), gallium | https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf, -rare-earths.pdf, -copper.pdf, -iron-ore.pdf, -bauxite-alumina.pdf, -gallium.pdf |
| China: zeldzame aarden 2024 | https://pubs.usgs.gov/myb/vol3/2024/myb3-2024-china.pdf |
| China: lithiumverwerking tot 2021 | https://pubs.usgs.gov/myb/vol3/2022/myb3-2022-china.pdf |
| Kritiek: definitie, 34 en 17 | https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials_en , https://commission.europa.eu/topics/competitiveness/green-deal-industrial-plan/european-critical-raw-materials-act_en |
| Mijnduur, recycling | https://www.eca.europa.eu/ECAPublications/SR-2026-04/SR-2026-04_EN.pdf |
| Rijst, tarwe, sojabonen, India 2023 | https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/07/oecd-fao-agricultural-outlook-2024-2033_e173f332/4c5d2cfb-en.pdf |
| Voedselzekerheid, vier kanten | https://www.worldbank.org/en/topic/agriculture/brief/food-security-update/what-is-food-security |
| Waterstress | https://www.fao.org/sustainable-development-goals-data-portal/data/indicators/642-water-stress/en |
| Slochteren 1959, grootste veld van Europa, Hollandse ziekte, productie omlaag vanaf 2014 | https://www.cbs.nl/nl-nl/visualisaties/tijdlijn-historische-energie/1959-aardgas |
| Sluiting | https://www.rijksoverheid.nl/onderwerpen/gaswinning-in-groningen/nieuws/2024/04/18/wet-sluiting-groningenveld-gaat-per-19-april-in |
| Huizinge, compactie, 3 km diep | https://www.knmi.nl/over-het-knmi/nieuws/zwaarste-aardbeving-in-groningen-gasveld-10-jaar-geleden , https://www.knmi.nl/over-het-knmi/nieuws/magnitude-beving-huizinge-wordt-3-6 |
| Enquête: conclusie, 363 en 66 miljard | https://www.tweedekamer.nl/nieuws/persberichten/belangen-van-groningers-structureel-genegeerd-bij-gaswinning , https://www.tweedekamer.nl/sites/default/files/2023-02/Groningers-boven-gas_boek1.pdf |
| Russisch gas | https://energy.ec.europa.eu/topics/energy-security/security-gas-supply_en |
| Hollandse ziekte | https://www.imf.org/external/pubs/ft/fandd/2003/03/ebra.htm |
| Sachs en Warner | https://econpapers.repec.org/RePEc:nbr:nberwo:5398 |
| Mehlum, Moene, Torvik | https://econpapers.repec.org/RePEc:ecj:econjl:v:116:y:2006:i:508:p:1-20 |
| Brunnschweiler, Bulte | https://econpapers.repec.org/RePEc:eee:jeeman:v:55:y:2008:i:3:p:248-264 |
| Noorwegen | https://www.nbim.no/en/about-us/about-the-fund/ |
| Botswana | https://documents1.worldbank.org/curated/en/099070826083510696/pdf/P508942-f08a6f2c-7c97-43fb-8d55-025555d2a1fb.pdf , https://www.worldbank.org/ext/en/country/botswana |

Niet geopend: IEA (site weigerde, 403), FAO-jaarboek (403). Daarom geen IEA-cijfers. "Mede door kunstmatige diamanten" (Botswana) volgt het Wereldbankrapport. "Zoals China met steun van de overheid" en de redenen voor concentratie zijn een samenvatting van gangbare verklaringen, niet uit één geopende bron (zie twijfels).

Eigen redenering (geen bron): de vier vragen om afhankelijkheid te wegen, de afweging bij Groningen (beide kanten), waarom water een streekprobleem is, waarom een reserve kan groeien, de vergelijkingen in "simpler".

## Termen per niveau

Basis: erts, reserve, raffinaderij. Werkkennis: kritieke grondstof, zeldzame aardmetalen, raffineren. Gevorderd: waterstress, voedselzekerheid, parlementaire enquête. Expert: Hollandse ziekte, grondstoffenvloek, instituties.

## Gewenste modelkaarten (niet getekend)

1. **Van mijn tot motor** (Werkkennis, deel `chain`/`where`). Vorm: keten van vier stappen (erts, zuiveren, magneet, motor) met onder de eerste twee het aandeel van China: graven ruim 70 procent, verwerken 87 procent (zeldzame aarden, USGS 2024). Eigen tekening.
2. **Graven naast verwerken** (Werkkennis, deel `where`). Vorm: twee balken per grondstof, China: koper 8 en 48 procent, aluminiumoxide tegenover Guinee bauxiet 34 en 0 (USGS MCS 2026, 2025). Eigen tekening. Alleen als kaart 1 te vol wordt.
3. **Vier kanten van voedselzekerheid** (Gevorderd, deel `food`). Vorm: vier blokken (beschikbaarheid, toegang, gebruik, stabiliteit), Wereldbank/FAO (World Food Summit 1996). Met voorbeeld: volle winkel, lege portemonnee.
4. **De Hollandse ziekte als keten** (Expert, deel `disease`). Vorm: vondst, buitenlands geld, sterkere munt, andere uitvoer duurder; Corden en Neary 1982 (IMF). Voorbeeld: machinefabriek.

Geen kaart voor watergebruik van dagelijkse dingen: geen goede bron geopend.

## Schilderingen op verzoek (ontbreken blokkeert niets)

Stijl van de lesschilderingen (gouache, 3:2, geen Ken, geen mensen, geen leesbare tekst of cijfers).

1. Basis: een doorsnede van de aarde met gelaagd gesteente en een oude zee erboven.
2. Werkkennis: een houten tafel met een stuk erts, een glanzend metaal en een magneet op een rij.
3. Gevorderd: een Gronings landschap met een boerderij met stutten tegen de muur, bewolkte lucht (rustig, niet dramatisch).
4. Expert: een volle regenton naast een lege graanschuur en een havenkraan in de verte.

## Controles

Scratchkopie met `map` en `resources` aangesloten: `validate.js` slaagt (all content checks passed), `lintquestions.js` niets open voor world.earth, `cardwords.mjs` niets te lang, vragen max 40 woorden, sleutelpositie 6/8/7/6, koude lezing geschud (alle 40). Twee Engelse opties zijn 12 woorden.
