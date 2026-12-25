# world.how, topic "Chips, internet en AI" (draft)

Status: draft, not yet reviewed; the checks are named under "Checks". Not wired into the app, no question bank yet.

Files: `chips.nl.js`, `chips.en.js`, `chips.openers.js`, `models-chips.js`.

| Id | Level | Title | Micro lessons | What it adds to the level below |
|---|---|---|---|---|
| `world.how.web` | 1 Basis | Wat er gebeurt als je een site opent | 4 | The route phone, wifi or mast, cables, server; name to number; packets; finding the weak link |
| `world.how.gps` | 2 Werkkennis | Hoe je telefoon weet waar hij is | 5 | A second kind of radio link where the phone only listens; time becomes distance, distances become a position; why it fails; help from wifi, masts, sensors |
| `world.how.chips` | 3 Gevorderd | Waarom chips zo moeilijk zijn | 5 | The hardware under it all; why making it is hard (layers, light); who depends on whom; why a shortage lasts; export licences; reading a market-share figure |
| `world.how.ai` | 4 Expert | AI op het werk | 6 | Judging a system: predicting is not looking up; invented facts; what may go in (privacy); who checks, cost, EU rules; power and jobs with their uncertainty; when not to |

Ten questions per lesson (1 pre, 6 recall, 3 practice). Two best-answer questions each at Gevorderd and Expert.

Index entry to add at wiring: `{ id: 'chips', title: { en: 'Chips, the internet and AI', nl: 'Chips, internet en AI' }, levels: ['world.how.web', 'world.how.gps', 'world.how.chips', 'world.how.ai'] }`, plus `meta.parts` with the part ids of each lesson.

Networks and IT basics are taught in eng.itbasics and automation in eng.industry40; this topic only points to them.

## Dated figures (checkBy 2027-06-25)

- About 5 metres accuracy of a phone under open sky (gps).
- ASML sole maker of EUV systems (annual report 2025); TSMC 40 per cent of its own "Foundry 2.0" market in 2025 (chips).
- Dutch licence rules for chip machines: 1 September 2023, widened 1 April 2025 (chips). Amendments after 2025 were not looked up.
- EU AI Act dates, "stand december 2026" (ai).
- IEA data centre use 2024 and outlook 2030; Google 0.24 Wh (2025); ILO 2025 (ai). The AI energy figures move fastest.

## Sources (all opened 2026-12-25)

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
| TSMC 40 per cent of "Foundry 2.0" (incl. packaging, testing, mask making; without memory) | chips | https://investor.tsmc.com/static/annualReports/2025/english/pdf/2025_tsmc_ar_e_ch2.pdf |
| Arizona site 2020, mass production end 2024 | chips | https://www.tsmc.com/static/abouttsmcaz/index.htm |
| 2021 shortage; car production down by a third in some member states | chips | https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_22_729/ip_22_729_en.pdf |
| Licence requirement since 1-9-2023, widened 1-4-2025, per application, not a ban, security reasons | chips | https://www.rijksoverheid.nl/actueel/nieuws/2025/01/15/klever-aanscherping-exportcontrole-op-geavanceerde-productieapparatuur-voor-halfgeleiders |
| Predicts the next word; invented content follows from the design | ai | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf |
| Training and testing reward guessing over "I do not know" (authors at OpenAI) | ai | https://arxiv.org/abs/2509.04664 |
| Median text prompt 0.24 Wh, Google's own measurement | ai | https://arxiv.org/abs/2508.15734 |
| Data centres about 415 TWh, about 1.5 per cent, 2024; about 945 TWh by 2030 (IEA, quoted by a paper) | ai | https://arxiv.org/pdf/2509.07218 |
| IEA 2026 slides: outlook to 2030 close to the 2025 one; heavy tasks use far more | ai | https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf |
| One worker in four in a job with some exposure; change more likely than loss | ai | https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure |
| Personal data in a chatbot against the rules is a data breach; often must be reported; most providers store input | ai | https://www.autoriteitpersoonsgegevens.nl/actueel/let-op-gebruik-ai-chatbot-kan-leiden-tot-datalekken |
| AI literacy measures required since 2 February 2025, no set level after the Digital Omnibus | ai | https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers |
| Transparency rules August 2026; high-risk uses such as CV sorting from 2 December 2027 | ai | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai |

Not opened: iea.org (HTTP 403), so the IEA figures are second hand (the paper and the slide copy above). Also refused or gone: the European Parliament PDF, build-up.ec.europa.eu, nature.com, cloudflare.com.

Textbook ideas without their own source: after wifi or mast the route is mostly cables; lost packets are sent again; the phone-book comparison; a navigation app estimating from speed and route in a tunnel; known positions of wifi networks (the Google page only supports this broadly); the network knows which mast you are on; a chatbot varies because it chooses among candidates; a design is tied to one factory's recipe; checking time as a cost.

## Terms per level

Basis: server, IP-adres, DNS. Werkkennis: satellietnavigatie, Galileo, zendmast. Gevorderd: lithografie, foundry, EUV. Expert: taalmodel, hallucineren, datalek.

## Model cards

`world.how.web.route` (steps), `world.how.chips.chain` (steps), `world.how.ai.nextword` (stack), `world.how.ai.questions` (stack), all `own: true`.

GPS has no card: no existing shape shows it honestly. To draw (new shape): 300 wide; a ground line with one dot for the phone; three satellites at the top; from each a circle arc labelled "afstand" (distance), the three arcs crossing only at the dot. Labels "satelliet", "afstand", "jouw plek". A second stage could show that two circles leave two candidate spots and the third picks one. The card back says that a fourth satellite corrects the phone's clock.

## Checks

No script for drafts. Used, with a made-up index entry for one topic: `validateModule`, `selectAllOrderFindings`, `checkOpeners` (validate.js), `checkModuleModels` (validatemodels.js of next-814), `lintModule` (questionlint.js, on the flattened lessons), `textsOf` with `LIMITS` (cardwords.mjs), question length, key length and key position (0-3: 6, 7, 9, 8), and that Dutch and English have the same structure, numbers and right option.

Left standing: "needs 2-8 topics" only (the made-up index entry has one topic).

## Paintings (not sent yet)

1. A phone in a hand on a train, a mast passing outside the window, 3:2, no text.
2. A cleanroom worker in a white suit holding a round silicon disc, 3:2, no text.
