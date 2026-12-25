# world.how, topic "Vuur en energie" (draft)

Status: draft for review. Not wired into the app, no question bank yet (comes after all four topics).

Files: `fire.nl.js`, `fire.en.js`, `fire.openers.js`, `models.js`.

| Id | Level | Title | Micro lessons | What it adds to the level below |
|---|---|---|---|---|
| `world.how.burn` | 1 Basis | Hoe vuur werkt | 5 | Fire triangle; never water on fat or electrics; pan fire steps; when to leave and call 112; barbecue and burns |
| `world.how.convert` | 2 Werkkennis | Energie verandert van vorm | 5 | Forms of energy, efficiency, losses multiply in a chain, kW against kWh with simple sums, what a heat pump does |
| `world.how.density` | 3 Gevorderd | Energie per kilo en liter | 5 | Per kilo against per litre for petrol, battery, hydrogen; choosing a carrier for a use; battery fire safety |
| `world.how.claim` | 4 Expert | Een energieclaim beoordelen | 5 | Power against yield, order-of-magnitude ladder, whole-chain boundaries, questions for a too-good plan, both sides of nuclear, wind, heat pumps |

Index entry to add at wiring: `{ id: 'fire', title: { en: 'Fire and energy', nl: 'Vuur en energie' }, levels: ['world.how.burn', 'world.how.convert', 'world.how.density', 'world.how.claim'] }`.

## Dated figures (checkBy 2027-12-25)

Household use 2,430 kWh and 1,040 m3 gas (Milieucentraal, page read 2026-12-25; convert, claim, ladder card). Wind capacity factor 2024 (claim). Dutch electricity use 2024 (claim, ladder card).

## Sources (all opened 2026-12-25)

| Claim | Lesson | Source |
|---|---|---|
| Pan fire: no water, do not walk with the pan, lid, baking tray or tray, heat off, hood off, leave covered until cool, no fire blanket, early lifting can reignite, oil can self-ignite around 315 C | burn | https://www.brandweer.nl/onderwerpen/vlam-in-de-pan/ |
| Wait at least half an hour | burn | https://www.brandweer.nl/wp-content/uploads/2021/06/brandveilig-wonen-2020-los.pdf |
| No water on electrical fires; extinguish only if you can get away safely | burn | https://www.brandweer.nl/onderwerpen/het-juiste-blusmiddel/ |
| Often only three minutes; smoke is the biggest danger; close doors; call 112 | burn | https://www.brandweer.nl/onderwerpen/vlucht-met-je-vluchtplan/ |
| Stay low in smoke | burn | https://www.brandweer.nl/wp-content/uploads/2021/07/bw-ned-senioren-brochure-2020-los.pdf |
| Barbecue only outside, never flammable liquid on a lit barbecue | burn | https://www.brandweer.nl/onderwerpen/barbecueen/ |
| CO cannot be seen or smelled | burn | https://www.brandweer.nl/onderwerpen/koolmonoxide/ |
| Cool a burn 10 to 20 minutes, lukewarm running water | burn | https://www.thuisarts.nl/brandwonden/ik-heb-me-verbrand |
| Fire triangle: fuel, oxygen, temperature | burn | https://nipv.nl/wp-content/uploads/2023/03/20230123-NIPV-Handboek-Gebouwbrandbestrijding.pdf |
| Swollen or smoking lithium-ion battery: leave, call 112, do not put out or move; toxic smoke; charging advice | density | https://www.brandweer.nl/onderwerpen/opladers-batterijen-en-accus/ |
| Energy changes form, is not created; human body usually under 5% efficient | convert | https://www.eia.gov/energyexplained/what-is-energy/laws-of-energy.php |
| EV 87-91% of battery and regenerative energy, petrol car 16-25% | convert, density | https://www.epa.gov/greenvehicles/electric-vehicle-myths |
| Electricity to hydrogen about 25% lost, back about 40% lost; hydrogen stores well for long | convert, density | https://www.milieucentraal.nl/klimaat-en-aarde/energiebronnen/waterstof/ |
| Household gas and electricity | convert, claim | https://www.milieucentraal.nl/energie-besparen/inzicht-in-je-energierekening/gemiddeld-energieverbruik/ |
| Heat pump gives 3 to 5 kWh heat per kWh | convert | https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/warmtepomp-duurzaam-elektrisch-verwarmen/ |
| Petrol 43.3 MJ/kg, natural gas 31.65 MJ/Nm3, hydrogen 10.8 MJ/Nm3 | density | https://www.rvo.nl/sites/default/files/2025-02/Nederlandse-energiedragerlijst-januari-2025.pdf |
| Hydrogen about 33 kWh/kg | density | https://afdc.energy.gov/fuels/properties |
| Hydrogen needs pressure or liquefying (liquid at -252.8 C, low energy per volume) | density | https://www.energy.gov/eere/fuelcells/hydrogen-storage |
| Lithium-ion about 300 Wh/kg achievable (2016) | density | https://publications.tno.nl/publication/34620311/goXxQB/TNO-2016-R10481.pdf |
| Electricity use 2024 about 119 TWh | claim | https://www.cbs.nl/nl-nl/longread/rapportages/2025/hernieuwbare-energie-in-nederland-2024/2-algemene-overzichten |
| Wind capacity factor 2024: land 30%, sea 38% | claim | https://www.cbs.nl/nl-nl/longread/rapportages/2025/hernieuwbare-energie-in-nederland-2024/4-windenergie |
| Nuclear: steady, no CO2 in operation, expensive, long build, waste | claim | https://www.milieucentraal.nl/klimaat-en-aarde/energiebronnen/kernenergie/ |

Not opened: brandwondenstichting.nl (HTTP 403) and iea.org (HTTP 403).

Textbook ideas without their own source: water turning to steam expands and throws oil; units (kWh, MWh, GWh, TWh) and the sums; an electric resistance heater gives about 1 kWh heat per kWh; the fridge as a heat pump; no device gives energy without a source.

Own reasoning, for the reviewer to check: the advice to leave and call 112 for a burning power strip without an extinguisher (stricter than the Brandweer pages, which allow extinguishing a starting fire); the "for and against" lines on wind and heat pumps (weather, landscape, purchase, insulation, grid); liquid fuel as the best choice for a two-week voyage; "roughly forty times" (12 against 0.3 kWh per kg, cell level; a whole pack is lower).

## Terms per level

Basis: branddriehoek, brandstof, koolstofmonoxide. Werkkennis: rendement, kilowattuur, warmtepomp. Gevorderd: energiedichtheid, energiedrager, seizoensopslag. Expert: vermogen, opbrengst, capaciteitsfactor.

## Model cards

`world.how.burn.triangle` (shape `steps`), `world.how.convert.chain` (shape `shrink`), `world.how.claim.ladder` (shape `steps`), all `own: true`. There is no triangle shape in `src/ui/modelshapes.js`; the fire triangle deserves one. Adding it is shared code (opus review), so it waits for wiring.

## Paintings (not sent yet; style "Lesson paintings" in briefs/gemini-image-kit.md)

1. A kitchen stove with a pan under a lid, a small flame just gone out, 3:2, no people, no text.
2. A heat pump unit beside a brick house in winter light, 3:2, no people, no text.
