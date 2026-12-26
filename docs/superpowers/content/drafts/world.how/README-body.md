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
Built 2026-12-26 in `src/ui/modelworld.js`, both `own: true`: `world.how.body.circuit` (`circuit`) and `world.how.claims.risk` (`dots`).

- Circulation, checked against OpenStax 19-1 (right side to the lungs, left side to the body). Seen from the front; the card says on both sides whose left and right it is. Oxygen-poor is dashed, oxygen-rich a full line.
- Dots: 20 in a row, so 20 of 1,000 is one row and 10 is half a row. Relative against absolute checked against https://www.cochrane.org/CD006776 (opened 2026-12-26).
- Question changed in `body`: r1 (was: why the left chamber is stronger; the card answers that) is now why blood from a vein in the arm is dark. Sources: https://openstax.org/books/anatomy-and-physiology-2e/pages/18-1-an-overview-of-blood and /18-3-erythrocytes (opened 2026-12-26).

## Checks

A scratch script with a made-up index entry for this one topic ran `validateModule`, `selectAllOrderFindings`, `checkOpeners`, `checkModuleModels` (of next-814), `lintModule` (nl and en), `textsOf` with `LIMITS`, question length, key length, key position, and the numbers of nl beside en. Left over: "needs 2-8 topics" and `offtopic` lint notes, as with fire. Key positions over the 33 questions with one right option: 7, 9, 10, 7.
No paintings asked.
