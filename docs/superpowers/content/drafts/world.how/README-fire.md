# world.how, topic "Vuur en energie" (draft)

Status: reviewed and repaired 2026-12-25; the checks are named under "Checks". Not wired into the app, question bank in `bank.nl.js`, `bank.en.js` and `bank.blueprint.js` (reviewed 2026-12-26).

Files: `fire.nl.js`, `fire.en.js`, `fire.openers.js`, `models.js`.

| Id | Level | Title | Micro lessons | What it adds to the level below |
|---|---|---|---|---|
| `world.how.burn` | 1 Basis | Hoe vuur werkt | 5 | Fire triangle; never water on fat or electrics; pan fire steps; when to leave and call 112; barbecue and burns |
| `world.how.convert` | 2 Werkkennis | Energie verandert van vorm | 5 | Forms of energy, efficiency, losses multiply in a chain, kW against kWh with simple sums, what a heat pump does |
| `world.how.density` | 3 Gevorderd | Energie per kilo en liter | 5 | Per kilo against per litre for petrol, battery, hydrogen; choosing a carrier for a use; battery fire safety |
| `world.how.heatclaim` | 4 Expert | Een energieclaim beoordelen | 5 | Power against yield, order-of-magnitude ladder, whole-chain boundaries, questions for a too-good plan, both sides of nuclear, wind, heat pumps |

Index entry to add at wiring: `{ id: 'fire', title: { en: 'Fire and energy', nl: 'Vuur en energie' }, levels: ['world.how.burn', 'world.how.convert', 'world.how.density', 'world.how.heatclaim'] }`.

## Dated figures (checkBy 2027-12-25)

Household use 2,430 kWh and 1,040 m3 gas (Milieucentraal, page read 2026-12-25; convert, heatclaim, ladder card). Wind capacity factor 2024 (heatclaim). Dutch electricity use 2024 (heatclaim, ladder card).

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
| Barbecue not on a balcony; coals glow up again with oxygen; no flammable liquid to light it | burn | https://www.brandweer.nl/onderwerpen/barbecueen/ |
| Cannot get out: balcony or room on the street side, cloth against the gap under the door, call for help; the same booklet names the lid before the knob | burn | https://www.brandweer.nl/wp-content/uploads/2021/06/brandveilig-wonen-2020-los.pdf |
| Fire in an electrical appliance: never water, better an extinguisher | burn | https://www.brandweer.nl/onderwerpen/het-juiste-blusmiddel/ |
| Burn: cool 10 to 20 minutes with lukewarm running water, clothes and jewellery off, nothing on it, call after cooling; GP above half a hand or blisters on face, hands, feet or near a joint (read again 2026-12-26); 112 above ten hands, short of breath, drowsy | burn | https://www.thuisarts.nl/brandwonden/ik-heb-me-verbrand |
| After cooling, cover blisters or an open wound with cling film or a clean cloth (both pages name both; opened 2026-12-26). Thuisarts also names greasy gauze, the Rode Kruis sterile dressing | burn | https://www.thuisarts.nl/brandwonden/ik-heb-me-verbrand and https://www.rodekruis.nl/ehbo/brandwond |
| Clothing melted onto the skin stays; cut around it (opened 2026-12-26) | burn | https://www.rodekruis.nl/ehbo/brandwond |
| Cannot get out: a room with a window or balcony, call 112 (opened 2026-12-26) | burn | https://www.brandweer.nl/onderwerpen/studenten/ |
| Fire triangle: fuel, oxygen, temperature | burn | https://nipv.nl/wp-content/uploads/2023/03/20230123-NIPV-Handboek-Gebouwbrandbestrijding.pdf |
| Swollen or smoking lithium-ion battery: leave, call 112, do not put out or move; toxic smoke; charging advice | density | https://www.brandweer.nl/onderwerpen/opladers-batterijen-en-accus/ |
| Energy changes form, is not created; human body usually under 5% efficient | convert | https://www.eia.gov/energyexplained/what-is-energy/laws-of-energy.php |
| EV 87-91% of battery and regenerative energy, petrol car 16-25% | convert, density | https://www.epa.gov/greenvehicles/electric-vehicle-myths |
| Electricity to hydrogen about 25% lost, back about 40% lost; hydrogen stores well for long | convert, density | https://www.milieucentraal.nl/klimaat-en-aarde/energiebronnen/waterstof/ |
| Household gas and electricity | convert, heatclaim | https://www.milieucentraal.nl/energie-besparen/inzicht-in-je-energierekening/gemiddeld-energieverbruik/ |
| Heat pump gives 3 to 5 kWh heat per kWh | convert | https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/warmtepomp-duurzaam-elektrisch-verwarmen/ |
| Petrol 43.3 MJ/kg, natural gas 31.65 MJ/Nm3, hydrogen 10.8 MJ/Nm3 | density | https://www.rvo.nl/sites/default/files/2025-02/Nederlandse-energiedragerlijst-januari-2025.pdf |
| Hydrogen about 33 kWh/kg | density | https://afdc.energy.gov/fuels/properties |
| Hydrogen needs pressure or liquefying (liquid at -252.8 C, low energy per volume) | density | https://www.energy.gov/eere/fuelcells/hydrogen-storage |
| Car battery packs: mostly 150 to 175 Wh/kg, the best about 260 (about 0.2 kWh per kilo in the lesson, so about sixty times less than petrol) | density | https://www.batterydesign.net/pack-gravimetric-energy-density/ (an engineer's site, tier C; no tier A page found) |
| Deep-sea ships: batteries only support; liquid hydrogen needs large volumes; diesel-like fuels can be made sustainably | density | https://www.dnv.com/expert-story/maritime-impact/alternative-fuels/ |
| Single lithium-ion cell about 300 Wh/kg (TNO forecast, 2016) | density | https://publications.tno.nl/publication/34620311/goXxQB/TNO-2016-R10481.pdf |
| Electricity use 2024 about 119 TWh | heatclaim | https://www.cbs.nl/nl-nl/longread/rapportages/2025/hernieuwbare-energie-in-nederland-2024/2-algemene-overzichten |
| Wind capacity factor 2024: land 30%, sea 38% | heatclaim | https://www.cbs.nl/nl-nl/longread/rapportages/2025/hernieuwbare-energie-in-nederland-2024/4-windenergie |
| Wind: little CO2, weather, neighbours (noise, shadow), birds | heatclaim | https://www.milieucentraal.nl/klimaat-en-aarde/energiebronnen/windenergie/ |
| Heat pump: purchase, insulation, radiators | heatclaim | https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/volledige-warmtepomp/ |
| Heat pump and the power grid | heatclaim | https://zoek.officielebekendmakingen.nl/ah-1274311.pdf (answers of the cabinet to Parliament) |
| Studies of nuclear costs differ through their assumptions; little CO2 over the whole chain; steady; expensive; long build; waste | heatclaim | https://www.milieucentraal.nl/klimaat-en-aarde/energiebronnen/kernenergie/ |

Burn, when to call the GP: Thuisarts (text of 2 March 2026) says above half a hand, or a blister on the face, hands, feet, near a joint or on the genitals. The Rode Kruis says for any partly or fully burned skin, so for any blister, and already while cooling. The lesson follows Thuisarts, the page of the GPs themselves; the bank (b1, b3) tells people to call in both of its cases.

Not opened: brandwondenstichting.nl (HTTP 403) and iea.org (HTTP 403).

Milieu Centraal is now called Kenniscentrum Duurzaam Leven; the web address is still milieucentraal.nl.

Textbook ideas without their own source: units and sums; an electric heater gives about 1 kWh heat per kWh; brakes turn motion into heat; a gas power station (gas, steam, turbine, generator); a firebreak; wet cloth and water conduct electricity.

Power strip on fire: the Brandweer allows putting out a starting fire if you can get away, says never water on an electrical appliance and names an extinguisher. Without one no safe means is left, so the lesson says leave, door closed, 112. This follows from those rules; no Brandweer page says it for a power strip in so many words. The lesson gives the reason.

Swollen battery: the same Brandweer page also says to put a dropped or damaged device outside if that is safe. For swelling, smoke or a chemical smell it says call 112, leave, do not move it. The lesson keeps to that.

## Terms per level

Basis: branddriehoek, brandstof, koolmonoxide. Werkkennis: rendement, kilowattuur, warmtepomp. Gevorderd: energiedichtheid, energiedrager, seizoensopslag. Expert: vermogen, opbrengst, capaciteitsfactor.

## Model cards

`world.how.burn.triangle` (shape `blocks` with `under`, which is on branch next-814), `world.how.convert.chain` (shape `shrink`), `world.how.heatclaim.ladder` (shape `steps`), all `own: true`. A real triangle is better; until it exists `blocks` is right in meaning.

Triangle shape to build (`shape: 'triangle'`, `draw: { inside, sides: [3 labels] }`): an equal-sided triangle, about 220 wide and 190 high, in the 300 wide drawing. Three thick sides of the same colour and weight, small gaps at the corners, so that each side reads as a part you can take away. No arrows and no numbers. `inside` in the middle ("Vuur"). The labels stand outside: the first left of the left side, the second right of the right side, both level with the middle and wrapped at 70 wide, the third centred under the base. Exactly three sides. The card changes to it by replacing `draw`; the back stays.

Fridge with the door open (convert r4): own reasoning from the heat pump card and conservation of energy; no source page.

## Checks

There is no script for drafts. Used in the review, with a made-up index entry for one topic: `validateModule`, `selectAllOrderFindings`, `checkOpeners` (validate.js), `checkModuleModels` (validatemodels.js of next-814), `lintModule` (questionlint.js), `textsOf` with `LIMITS` (cardwords.mjs), key length and key position. Only expected finding: "needs 2-8 topics" when one topic is checked alone; with all four there is none.

`lintModule` needs the flat lessons (`lessons.map(flatLesson)`, from `src/core/micro.js`), as `loadModule` gives them. On the raw files it does not see the text inside `parts` and reports false `offtopic` findings: 13 (nl) and 12 (en) on this topic, 39 and 32 on all four. Flat: none.

## Paintings (not sent yet; style "Lesson paintings" in briefs/gemini-image-kit.md)

1. A kitchen stove with a pan under a lid, a small flame just gone out, 3:2, no people, no text.
2. A heat pump unit beside a brick house in winter light, 3:2, no people, no text.
