# world.how, topic body ("Het lichaam" / "The body")

Draft, not wired in, no bank. Files: `body.nl.js`, `body.en.js`, `body.openers.js`, `models-body.js`.
Index entry to add at wiring: `{ id: 'body', title: { en: 'The body', nl: 'Het lichaam' }, levels: ['world.how.body', 'world.how.recover', 'world.how.germs', 'world.how.claims'] }`, plus `parts` per lesson (the part ids in the files).

| Id | Level | Title | Micro lessons | What it adds |
|---|---|---|---|---|
| world.how.body | Basis | Vier systemen, één lichaam | 7 | What lungs, heart, gut and immune system do and how they depend on each other; 112 signs for heart, stroke and severe allergy |
| world.how.recover | Werkkennis | Energie, slaap en herstel | 7 | Where energy is stored, sleep pressure and body clock, night shift, the afternoon dip, short and long stress, recovery after a match, a blow to the head |
| world.how.germs | Gevorderd | Virus, bacterie, vaccin en antibiotica | 6 | Why antibiotics miss viruses, how vaccine memory works, side effects, herd protection, why resistance grows; weighing an advice (best answer) |
| world.how.claims | Expert | Een gezondheidsclaim lezen | 6 | Relative against absolute risk, kinds of study, confounders, chance hits, margin, why one study rarely settles it (best answer) |

Each lesson: 10 questions (pre 1, recall 7, practice 2). Three model cards: circulation (`loop`), relative and absolute risk (`stack`), ladder of evidence (`stairs`). No dated figures, so no checkBy. No paintings asked.

## Model cards: what would be better

`world.how.claims.risk` uses `stack`, which shows two columns of counts but not their size. A better picture (needs a new shape): two groups of 1,000 small dots side by side, 20 dots filled left and 10 right. Not built; no shared code changed.

## Sources (all opened 2026-12-25)

| Used for | Address |
|---|---|
| Heart, double circulation | https://www.hartstichting.nl/hart-en-vaatziekten/bouw-en-werking-hart |
| Heart chambers, gas exchange, digestion | https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy, /22-4-gas-exchange, /23-1-overview-of-the-digestive-system, /23-5-the-small-and-large-intestines |
| Immune system, glycogen, stress hormones | OpenStax A&P 2e, /21-2-barrier-defenses-and-the-innate-immune-response, /21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies, /24-2-carbohydrate-metabolism, /17-6-the-adrenal-glands |
| Heart attack, stroke, cardiac arrest | https://www.hartstichting.nl/hart-en-vaatziekten/hartinfarct, /beroerte, /hartstilstand; https://www.thuisarts.nl/pijn-op-je-borst/pijn-op-borst-wat-kan-het-zijn; https://www.thuisarts.nl/beroerte/tia-herseninfarct-hersenbloeding-herkennen |
| Severe allergy | https://www.rodekruis.nl/ehbo/ehbo-tips/allergische-reactie/ |
| Sleep | https://www.nhlbi.nih.gov/health/sleep/sleep-wake-cycle, /why-sleep-important, /how-much-sleep; https://www.hersenstichting.nl/de-hersenen/gezonde-hersenen/slaap/ |
| Caffeine, carbohydrates, protein | https://www.voedingscentrum.nl/encyclopedie/cafeine.aspx, /koolhydraten.aspx, /eiwitten.aspx |
| Afternoon dip | https://pubmed.ncbi.nlm.nih.gov/15892914/ (abstract) |
| Night shift | https://www.rivm.nl/nachtwerk, https://www.rivm.nl/nachtwerk/maatregelen |
| Driving when sleepy | https://www.anwb.nl/verkeer/veiligheid/moe-achter-het-stuur-is-levensgevaarlijk |
| Stress | https://www.thuisarts.nl/stress/ik-wil-beter-omgaan-met-stress, /ik-heb-al-heel-lang-stress |
| Concussion | https://www.veiligheid.nl/themas/sportblessurepreventie/interventie/hersenschudding-check-de-hoofdletselapp; https://www.sportzorg.nl/sportblessures/hersenschudding; https://www.thuisarts.nl/val-of-klap-op-hoofd/ik-ben-op-mijn-hoofd-gevallen-of-heb-klap-op-mijn-hoofd-gehad-vanaf-16-jaar |
| Virus, bacterium, antibiotics, resistance | https://openstax.org/books/microbiology/pages/6-1-viruses, /3-3-unique-characteristics-of-prokaryotic-cells, /14-3-mechanisms-of-antibacterial-drugs, /14-5-drug-resistance; https://www.thuisarts.nl/antibiotica/ik-wil-meer-weten-over-antibiotica-en-resistentie, /waarom-krijg-ik-wel-of-geen-antibiotica; https://www.rivm.nl/antimicrobiele-resistentie/wat-is-resistentie |
| Vaccines | https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work; https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety; https://rijksvaccinatieprogramma.nl/over-vaccineren/bijwerkingen |
| Risk, studies, chance | https://pmc.ncbi.nlm.nih.gov/articles/PMC6464912/ (Cochrane review), PMC4877414 (P values), PMC1182327 (Ioannidis); https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15; https://www.cochrane.org/evidence/what-are-systematic-reviews; https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings |

## Not opened or not confirmed

- KNHB's own concussion sticker and playing rules (the PDF addresses redirect to a web page). The advice rests on VeiligheidNL, Sportzorg and Thuisarts.
- "Not back the same day" is not said in those pages in so many words; the text says "substitute or stop, also in doubt".
- A figure on antibiotic resistance (WHO, 1 in 6) was opened but left out, so nothing is dated.
- All numbers in the Expert lesson (1,000 players, 4 of 1,000, 40 remedies) are invented examples and are worded as such.

## Checks

No script for drafts. Run with a made-up one-topic index entry and the check functions of branch next-814: `validateModule`, `selectAllOrderFindings`, `checkOpeners`, `checkModuleModels`, `lintModule` (nl and en), card word limits (`textsOf`), key length and key position, and the numbers of nl beside en. Expected only: "needs 2-8 topics" and `offtopic` lint notes (fire has them too).
