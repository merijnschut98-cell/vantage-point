# world.how, topic "Chips, internet en AI" (draft)

Status: reviewed and repaired 2026-12-26; the checks are named under "Checks". Not wired into the app, question bank in `bank.nl.js`, `bank.en.js` and `bank.blueprint.js` (reviewed 2026-12-26).

Files: `chips.nl.js`, `chips.en.js`, `chips.openers.js`, `models-chips.js`.

| Id | Level | Title | Micro lessons | What it adds to the level below |
|---|---|---|---|---|
| `world.how.web` | 1 Basis | Wat er gebeurt als je een site opent | 4 | The route phone, wifi or mast, cables, server; name to number; packets; finding the weak link |
| `world.how.gps` | 2 Werkkennis | Hoe je telefoon weet waar hij is | 5 | A second kind of radio link where the phone only listens; time becomes distance, distances become a position; why it fails; help from wifi, masts, sensors |
| `world.how.chips` | 3 Gevorderd | Waarom chips zo moeilijk zijn | 5 | The hardware under it all; why making it is hard (layers, light); who depends on whom; why a shortage lasts; export licences; reading a market-share figure |
| `world.how.ai` | 4 Expert | AI op het werk | 6 | Judging a system: predicting is not looking up; invented facts; what may go in (privacy); who checks, cost, EU rules; power and jobs with their uncertainty; when not to |

Ten questions per lesson (1 pre, 6 recall, 3 practice). Two best-answer questions each at Gevorderd and Expert. The data, check and footprint parts of the AI lesson have two read cards each.

Index entry to add at wiring: `{ id: 'chips', title: { en: 'Chips, the internet and AI', nl: 'Chips, internet en AI' }, levels: ['world.how.web', 'world.how.gps', 'world.how.chips', 'world.how.ai'] }`, plus `meta.parts` with the part ids of each lesson.

Networks and IT basics are taught in eng.itbasics and automation in eng.industry40; this topic only points to them.

## Dated figures (checkBy 2027-06-25)

- About 5 metres accuracy of a phone under open sky (gps).
- ASML sole maker of EUV systems (annual report 2025); TSMC 40 per cent of the revenue of its own "Foundry 2.0" market in 2025 (chips).
- Export rules, "stand 26 december 2026" (chips): Dutch licence since September 2023, more types in 2025, part of it on the EU list since 15 November 2025. **Check first at wiring:** the US Congress passed the Export Controls Modernization Act (with the MATCH Act) on 21 December 2026; on 22 December it was not signed. It asks allies to follow within 150 days. The lesson says only that the US sets demands of its own and that the rules change often; the bill belongs in "Wereld nu".
- EU AI Act dates, "stand december 2026", after the Digital Omnibus (ai).
- IEA data centre share 2025 and 2030; Google 0.24 Wh (2025); ILO 2025 (ai). The AI energy figures move fastest.

## Sources (opened 2026-12-25 by the writer; the rows marked * opened again or new on 2026-12-26)

| Claim | Lesson | Source |
|---|---|---|
| Name lookup, request, server, packets, browser assembles | web | https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works |
| Internet on the train: moving between masts, metal and coated windows, shared capacity, tunnels | web, gps | https://zoek.officielebekendmakingen.nl/blg-952500.pdf |
| Phone connects to a mast, another takes over; users per mast affect quality | web, gps | https://www.antennebureau.nl/antennes-en-techniek/hoe-werken-antennes |
| Satellites send time and position; speed of light; at least four, one for the clock; thunder comparison | gps | https://www.esa.int/Applications/Satellite_navigation/How_satellite_navigation_works |
| Galileo is Europe's system, usable by smartphones | gps | https://www.esa.int/Applications/Satellite_navigation/Galileo/What_is_Galileo |
| Distance from travel time | gps | https://gssc.esa.int/navipedia/index.php/GNSS_Basic_Observables |
| Typically within 4.9 m under open sky; buildings, bridges, indoors, reflections | gps | https://www.gps.gov/gps-accuracy |
| Satellites transmit to users | gps | https://www.gps.gov/space-segment |
| Phone location also uses wifi, mobile networks and sensors | gps | https://support.google.com/android/answer/3467281 and https://support.google.com/android/answer/15157297 |
| ASML only EUV maker; Zeiss sole supplier of the optics | chips | https://ourbrand.asml.com/m/8ab959d4926657b/original/asml-2025-annual-report-strategic-report-section.pdf |
| Hundreds of steps, up to 100 layers, nanometres, cleanroom about 10,000 times cleaner; foundry and designers without a factory | chips | https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made |
| EUV light, tin droplets 50,000 a second | chips | https://www.asml.com/en/technology/lithography-principles/light-and-lasers |
| Mirrors, vacuum, more than two decades | chips | https://www.asml.com/en/products/euv-lithography-systems |
| * TSMC 40 per cent of "Foundry 2.0" (US$305 billion of revenue, incl. packaging, testing, mask making; without memory); 34 per cent in 2024 | chips | https://investor.tsmc.com/static/annualReports/2025/english/pdf/2025_tsmc_ar_e_ch2.pdf |
| * Coarser layers on older light (DUV), cheaper to buy and maintain; EUV for one or two complex layers | chips | https://www.asml.com/en/products/duv-lithography-systems |
| * A design is tied to one foundry's process kit; moving is a new port with testing | chips | https://anysilicon.com/changing-wafer-foundries-costs-timeline-risks-and-qualification-checklist/ (trade site, tier C) |
| * Up to four months from design to mass production; protective suits; one particle can ruin a chip | chips | https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made |
| Arizona site 2020, mass production end 2024 | chips | https://www.tsmc.com/static/abouttsmcaz/index.htm |
| 2021 shortage; car production down by a third in some member states | chips | https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_22_729/ip_22_729_en.pdf |
| * Licence requirement since 1-9-2023, widened 1-4-2025, per application, not a ban, security reasons | chips | https://www.rijksoverheid.nl/actueel/nieuws/2025/01/15/klever-aanscherping-exportcontrole-op-geavanceerde-productieapparatuur-voor-halfgeleiders |
| * Part of the Dutch list moved to Annex I of the EU dual-use regulation on 15-11-2025; the rest stays national | chips | https://zoek.officielebekendmakingen.nl/stcrt-2025-38653.html and the ASML annual report 2025 (EU, Dutch and US export controls) |
| * US bill passed, not signed (not in the lesson) | chips | https://www.computable.nl/2026/12/21/huis-van-afgevaardigden-stemt-in-met-strengere-exportregels-voor-asml/ |
| Predicts the next word; invented content follows from the design | ai | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf |
| Training and testing reward guessing over "I do not know" (authors at OpenAI) | ai | https://arxiv.org/abs/2509.04664 |
| Median text prompt 0.24 Wh, Google's own measurement | ai | https://arxiv.org/abs/2508.15734 |
| * Data centres 485 TWh, about 1.7 per cent of electricity demand in 2025; 950 TWh, about 3 per cent, in 2030; video, reasoning and agentic tasks hundreds or thousands of times a simple text question | ai | https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf (IEA, 2026, the primary report) |
| * One worker in four in an occupation with some exposure (34 per cent in high-income, 11 per cent in low-income countries); 3.3 per cent in the highest group; change more likely than loss | ai | https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure |
| * Personal data in a chatbot against the rules is a data breach; allowed by policy it is no breach but often not lawful; often must be reported, also to the people concerned; most providers store input; a provider can agree not to | ai | https://www.autoriteitpersoonsgegevens.nl/actueel/let-op-gebruik-ai-chatbot-kan-leiden-tot-datalekken (6 August 2024) |
| * AI literacy measures required since 2 February 2025, no set level after the Digital Omnibus | ai | https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers |
| * Transparency rules August 2026; high-risk uses such as CV sorting from 2 December 2027 | ai | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai |
| * The chatbot duty was not postponed, except where it is obvious; Omnibus is Regulation (EU) 2026/1744 | ai | https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force |
| * Lost packets are found by number and sent again | web | https://www.rfc-editor.org/rfc/rfc9293.html |
| * Sea cables carry about 99 per cent of the world's internet traffic according to the ITU (support for "usually cables") | web | https://www.itu.int/en/mediacentre/backgrounders/Pages/submarine-cable-resilience.aspx |
| * Beacons in some tunnels | gps | https://news.yahoo.com/google-maps-now-stay-connected-103708644.html and https://support.google.com/waze/partners/answer/9416071 |

Not opened: iea.org itself (HTTP 403; its own PDF store does open), wetten.overheid.nl (bot check), eur-lex (empty answer).

Without a source of their own: the phone-book comparison; a navigation app estimating from speed and route in a tunnel (only news pages say so); the network knows which mast you are on (follows from the Antennebureau page); a chatbot varies because it chooses among candidates; permission of the client before his figures go in (a working rule, not a quoted law); checking time as a cost.

## Terms per level

Basis: server, IP-adres, DNS. Werkkennis: satellietnavigatie, Galileo, zendmast. Gevorderd: lithografie, foundry, EUV. Expert: taalmodel, hallucineren, datalek.

## Model cards

`world.how.web.route` (steps), `world.how.chips.chain` (steps), `world.how.ai.nextword` (stack), `world.how.ai.questions` (stack), all `own: true`.

GPS has no card yet: no existing shape shows it honestly. To draw, id `world.how.gps.distances`, in the part `distance`, after 0; drawing 300 wide, 370 high; tried at that size, every label fits at font 13:

- Phone: filled accent dot at (150,185), radius 8.
- Satellite 1 (95,125) with a circle of radius 81.4; satellite 2 (215,140), radius 79.1; satellite 3 (160,262), radius 77.6. Small dots, radius 5. The three circles meet only at the phone.
- A thin dashed line from each satellite to the phone; one label "afstand" / "distance" at (166,232), left-aligned.
- An open ring, radius 5, at (163,80): the other point where circles 1 and 2 meet. A line up from it to (163,28), label centred at (150,20): "met 1 en 2: ook hier mogelijk" / "with 1 and 2: here too".
- "Satelliet 1" right-aligned at (86,129), "Satelliet 2" left-aligned at (224,144), "Satelliet 3" centred at (160,284). "Jouw plek" / "Your spot" centred at (38,246), with a line from (56,232) to (142,189).
- Under it, centred at (150,362): "Een vierde zet de klok van je telefoon gelijk" / "A fourth sets your phone's clock right".
- No arrows and no order: the circles are distances, not signals. The back says: this is a flat drawing. In reality the satellites are high above you and the circles are spheres. Three distances give your spot, a fourth satellite corrects the phone's clock.

Footprint, 0.24 watt-hours next to a lamp: own arithmetic, 0.24 / 10 watt = 0.024 hour, about a minute and a half.

## Checks

No script for drafts. Used, with a made-up index entry for one topic: `validateModule`, `selectAllOrderFindings`, `checkOpeners` (validate.js), `checkModuleModels` (validatemodels.js of next-814), `lintModule` (questionlint.js, on the flattened lessons), `textsOf` with `LIMITS` (cardwords.mjs), question length, key length and key position (0-3: 6, 7, 9, 8), and that Dutch and English have the same structure, numbers and right option.

Left standing: "needs 2-8 topics" only (the made-up index entry has one topic).

## Paintings (not sent yet)

1. A phone in a hand on a train, a mast passing outside the window, 3:2, no text.
2. A cleanroom worker in a white suit holding a round silicon disc, 3:2, no text.
