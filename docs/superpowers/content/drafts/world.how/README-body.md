# world.how, topic body ("Het lichaam" / "The body")

Status: reviewed and repaired 2026-12-26. Not wired in; question bank in `bank.nl.js`, `bank.en.js` and `bank.blueprint.js` (reviewed 2026-12-26). Files: `body.nl.js`, `body.en.js`, `body.openers.js`, `models-body.js`.
Index entry to add at wiring: `{ id: 'body', title: { en: 'The body', nl: 'Het lichaam' }, levels: ['world.how.body', 'world.how.recover', 'world.how.germs', 'world.how.claims'] }`, plus `parts` per lesson (the part ids in the files). `questions` (recall count): 8, 8, 7, 7.

| Id | Level | Title | Micro lessons | Questions | What it adds |
|---|---|---|---|---|---|
| world.how.body | Basis | Vier systemen, één lichaam | 8 | 11 | What lungs, heart, gut and immune system do and how they depend on each other; what to do at a heart attack, cardiac arrest, stroke and severe allergy |
| world.how.recover | Werkkennis | Energie, slaap en herstel | 8 | 10 | Fuel stores, sleep pressure and clock, night shift and the drive home, the afternoon dip, short and long stress, recovery, a blow to the head |
| world.how.germs | Gevorderd | Virus, bacterie, vaccin en antibiotica | 6 | 10 | Why a virus is hard to hit, what a vaccine leaves behind, side effects, herd protection, selection and resistance |
| world.how.claims | Expert | Een gezondheidsclaim lezen | 6 | 10 | Relative against absolute, kinds of study, confounders, chance hits, margin, why one study rarely settles it |

## Where sources differ: the stricter one, and why

| Situation | Sources | In the lesson |
|---|---|---|
| Heart attack, less clear signs | Hartstichting: call when they last longer than 5 minutes at rest | Taken over. Clear pressure on the chest at rest: call at once, no waiting |
| Stroke signs that pass | Hartstichting: 112, but same-day GP if already gone; Hersenstichting: 112, also in doubt; NHS: call too if they stopped | 112, also when it has passed |
| Allergy, which signs | Rode Kruis: a combination of signs; NHS: any one | One sign is enough |
| Allergy, pen or 112 first | NHS, Jext leaflet and the NWZ action plan: pen first, then call | Pen at once while someone else calls 112; alone: pen, then 112; no own pen: 112 |
| Allergy, second pen | NHS after 5 minutes; Jext 5 to 15; Apotheek.nl 5 to 10 | After 5 minutes |
| Allergy, someone else's pen | Rode Kruis: only his own pen, and help when he indicates it | Taken over |
| Concussion, 112 or GP | CRT6: ambulance for neck pain, double vision, vomiting, worse headache, weakness, drowsiness; Thuisarts sends some of these to the GP | 112 for the whole CRT6 list; the rest of the Thuisarts list: GP at once |
| Concussion, back the same day | CRT6: not before a medical assessment, even if signs are gone; KNVB: the player does not decide. An old KNHB protocol (2009) let players return after 15 minutes | Off, not back that day, no driving until a doctor agrees. The old protocol is out of date and is not followed |
| Sleepy driving | ANWB: stop and sleep about 20 minutes | Taken over, plus: do not leave when sleepy, and have yourself picked up if it does not help |

## Sources (opened 2026-12-25)

| Used for | Address |
|---|---|
| Heart, 5 litres, 4 to 5 litres a minute | https://www.hartstichting.nl/hart-en-vaatziekten/bouw-en-werking-hart |
| Heart, blood shared out in exercise, immune system, adrenal glands | https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy, /19-4-cardiac-physiology, /20-4-homeostatic-regulation-of-the-vascular-system, /21-2-barrier-defenses-and-the-innate-immune-response, /21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies, /22-4-gas-exchange, /17-6-the-adrenal-glands |
| Heart attack | https://www.hartstichting.nl/hart-en-vaatziekten/hartinfarct; https://www.thuisarts.nl/pijn-op-je-borst/pijn-op-borst-wat-kan-het-zijn; https://www.rodekruis.nl/ehbo/ehbo-tips/pijn-op-de-borst/ |
| Cardiac arrest | https://www.rodekruis.nl/ehbo/ehbo-tips/reanimatie/; https://www.hartstichting.nl/hart-en-vaatziekten/hartstilstand |
| Stroke, TIA | https://www.hartstichting.nl/hart-en-vaatziekten/beroerte, /beroerte/tia; https://www.hersenstichting.nl/hersenaandoeningen/beroerte/; https://www.thuisarts.nl/beroerte/ik-wil-weten-hoe-je-beroerte-herkent; https://www.rodekruis.nl/ehbo/ehbo-tips/beroerte/; https://www.nhs.uk/conditions/stroke/symptoms/ |
| Severe allergy | https://www.nhs.uk/conditions/anaphylaxis/; https://www.rodekruis.nl/ehbo/ehbo-tips/allergische-reactie/; https://www.geneesmiddeleninformatiebank.nl/smpc/h106307_smpc.pdf (Jext); https://nwz.nl/portals/1/uploads/NWZ-11474-NL.pdf (action plan); apotheek.nl (adrenaline pen) |
| Concussion | https://assets.fis-ski.com/f/252177/x/b3ffcf0345/crt6_fis.pdf (CRT6); https://www.thuisarts.nl/val-of-klap-op-hoofd/ik-ben-op-mijn-hoofd-gevallen-of-heb-klap-op-mijn-hoofd-gehad-vanaf-16-jaar; https://www.hersenstichting.nl/hersenaandoeningen/hersenschudding/; https://www.sportzorg.nl/sportblessures/hersenschudding; https://www.knvb.nl/assist-trainers/voetbalfit/voetbalblessures/hersenschudding; https://www.veiligheid.nl/themas/sportblessurepreventie/interventie/hersenschudding-check-de-hoofdletselapp |
| Sleep | https://www.nhlbi.nih.gov/health/sleep/sleep-wake-cycle, /why-sleep-important; https://www.hersenstichting.nl/de-hersenen/gezonde-hersenen/slaap/ |
| Caffeine, glycogen (about 1 hour), protein | https://www.voedingscentrum.nl/encyclopedie/cafeine.aspx, /koolhydraten.aspx, /eiwitten.aspx |
| Afternoon dip | https://pubmed.ncbi.nlm.nih.gov/15892914/ (abstract) |
| Night shift | https://www.rivm.nl/nachtwerk, /nachtwerk/maatregelen |
| Driving when sleepy | https://www.anwb.nl/auto/rijden/moe-achter-het-stuur |
| Stress | https://www.thuisarts.nl/stress/ik-heb-al-heel-lang-stress |
| Virus, bacterium, antibiotics | https://openstax.org/books/microbiology/pages/6-1-viruses, /14-3-mechanisms-of-antibacterial-drugs, /14-4; https://www.thuisarts.nl/antibiotica/ik-wil-meer-weten-over-antibiotica-en-resistentie, /waarom-krijg-ik-wel-of-geen-antibiotica |
| Resistance | https://www.rivm.nl/antimicrobiele-resistentie/wat-is-resistentie; https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance |
| Vaccines | https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work; https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety; https://rijksvaccinatieprogramma.nl/over-vaccineren/bijwerkingen; https://www.rivm.nl/mazelen |
| Relative against absolute | PMC6464912 (Cochrane review, 2011) |
| What significant means, margins | PMC4877414 (Greenland and others, 2016); https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15 |
| Small studies, confounders | PMC1182327 (Ioannidis, 2005); https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings |
| Hockey warm-up, 291 players, hazard ratio 0.64 (0.38 to 1.07), not randomised | https://doi.org/10.4085/1062-6050-79-18 (Barboza and others, abstract) |

## Not confirmed, or left out

- Why the ambulance wants to know when a stroke began: no page we opened says it, so the lesson only says to remember the time.
- "A half-finished course breeds resistance" is gone: no source we opened supports it, and RIVM names use that is too frequent, too long or at the wrong moment. The rule stays "as prescribed, never stop without your GP".
- KNHB's current concussion rules could not be opened (404). KNHB is a co-maker of VeiligheidNL's Hoofdletselapp.
- Numbers in Expert (1,000 players, insole, herbs, ointment, spray, club programme) are invented, and worded with "stel" or as a scene. The hockey study is real.
- No dated figures, so no checkBy. The safety rules deserve a new look when the Red Cross or the CRT changes.

## Model cards

Kept: `world.how.claims.ladder` (`stairs`), without the note: that shape points its note at the lowest step.
Left out until the shapes exist: the two below. `loop` draws one ring, and the blood makes two; `stack` shows no size. At building, add `model: { id, after: 0 }` to the part.

**`world.how.body.circuit`, "Dubbele bloedsomloop" / "Double circulation", own, width 300, height 360, lesson world.how.body, part `heart`.** Seen from the front, so the right half of the heart is on the left of the drawing.

- Lungs: rounded box x 90 to 210, y 20 to 70. Heart: rounded box x 95 to 205, y 140 to 220, with a wall at x 150. Body: rounded box x 90 to 210, y 290 to 340.
- Four curved arrows. Oxygen-poor (cool tone): heart right to lungs, (110,140) by (40,105) to (90,45); body to heart right, (90,315) by (40,255) to (110,220). Oxygen-rich (warm tone): lungs to heart left, (210,45) by (260,105) to (190,140); heart left to body, (190,220) by (260,255) to (210,315).
- Fill the left half of the heart cool and the right half warm. The two rounds meet in the heart only; no arrow through the wall.
- Labels (6): "longen" middle (150,50); "rechts" middle (122,184); "links" middle (178,184); "lichaam" middle (150,320); "zuurstofarm" start (4,184); "zuurstofrijk" end (296,184). English: lungs, right, left, body, oxygen-poor, oxygen-rich.
- Alt: "Twee rondes die elkaar in het hart raken: boven langs de longen, onder langs het lichaam. De rechterhelft van het hart krijgt zuurstofarm bloed, de linkerhelft zuurstofrijk." / "Two rounds that meet in the heart: past the lungs above, past the body below. The right half of the heart gets oxygen-poor blood, the left half oxygen-rich blood."
- Back: 1. Hart rechts: "Krijgt zuurstofarm bloed uit het lichaam en pompt het naar de longen." 2. Hart links: "Krijgt zuurstofrijk bloed uit de longen en pompt het het lichaam in." 3. Links en rechts: "Van de persoon zelf, dus in de tekening omgekeerd." Work: "Tijdens een sprint klopt je hart vaker, dus het bloed gaat deze twee rondes per minuut vaker rond."
- Back in English: 1. Heart right: "Gets oxygen-poor blood from the body and pumps it to the lungs." 2. Heart left: "Gets oxygen-rich blood from the lungs and pumps it into the body." 3. Left and right: "Of the person himself, so the other way round in the drawing." Work: "During a sprint your heart beats more often, so the blood makes these two rounds more often a minute."

**`world.how.claims.risk`, "Relatief en absoluut" / "Relative and absolute", own, width 300, height 290, lesson world.how.claims, part `risk`.** Two groups of 1,000 dots.

- Each group: 25 columns by 40 rows, 5 apart. Left group: first dot (17.5,52.5), last (137.5,247.5). Right group: first dot (162.5,52.5), last (282.5,247.5).
- Empty dot: r 1.5, muted. Filled dot: r 2.3, accent. Filled on the left: the first 20 of the top row. On the right: the first 10 of the top row. Nothing else differs.
- Draw the dots as one path per colour, not as 2,000 elements.
- Labels (4): "zonder programma" middle (77.5,20); "20 van de 1.000" middle (77.5,38); "met programma" middle (222.5,20); "10 van de 1.000" middle (222.5,38). One line under both, middle (150,275): "elke stip is een speler". English: without programme, 20 in 1,000, with programme, 10 in 1,000, each dot is a player.
- Alt: "Twee vakken met elk 1.000 stippen. Links zijn 20 stippen gevuld, rechts 10. De rest is in beide vakken leeg." / "Two boxes of 1,000 dots each. On the left 20 dots are filled, on the right 10. The rest is empty in both."
- Back: 1. Relatief: "10 is de helft van 20: de blessures halveren." 2. Absoluut: "10 spelers minder op de 1.000, dus 1 op de 100." 3. Vraag: "De helft van welk getal?" Work: "Zie je ‘halveert’ staan? Zoek dan de gevulde stippen: hoeveel waren het er eerst, en van hoeveel?"
- Back in English: 1. Relative: "10 is half of 20: the injuries are halved." 2. Absolute: "10 players fewer in 1,000, so 1 in 100." 3. Question: "Half of what number?" Work: "Do you read ‘halves’? Then look for the filled dots: how many were there at first, and out of how many?"

## Checks

A scratch script with a made-up index entry for this one topic ran `validateModule`, `selectAllOrderFindings`, `checkOpeners`, `checkModuleModels` (of next-814), `lintModule` (nl and en), `textsOf` with `LIMITS`, question length, key length, key position, and the numbers of nl beside en. Left over: "needs 2-8 topics" and `offtopic` lint notes, as with fire. Key positions over the 33 questions with one right option: 7, 9, 10, 7.
No paintings asked.
