# Texts that contradict each other: perf.data and eleven pm modules

24 December. Branch `clash-pm`. Read: perf.data, pm.intake, pm.approach, pm.stuck, pm.agile, pm.portfolio, pm.lead, pm.consult, pm.formats, pm.perform, pm.negotiate, pm.outside.

How: the Dutch lessons and banks read in full and the sums redone. English compared by script on numbers and keys, and read where something was off; it was not read through in full. The "why" and "simpler" texts without digits were not read one by one; explanations were scanned for place words.

Kinds: 1 two places differ; 2 a sum; 3 an explanation points at a place or fits other options; 4 the lesson does not support the right answer; 5 nl and en differ.

## Repaired

| Kind | Place | Text 1 | Text 2 | State |
|---|---|---|---|---|
| 3 | 18 explanations: pm.agile user stories p0, cycle time r1, work item age r2; pm.intake problem statement p0, bank b40, b44; pm.lead bank b5, b12, b18, b25; pm.negotiate concede p0, assertive p0, appreciation r3, bank b11; pm.consult positioning p1; pm.portfolio bank b4, b26; pm.stuck bank b11, b32 | "the first", "the third option" | options are shuffled, and in pm.lead b5 and pm.portfolio b4 the place was wrong | done, option named by its words |
| 1 | pm.intake bank b21 | formal advice of the works council | lesson: a roster change needs consent | done |
| 2 | pm.approach board | five minutes per card, 24 cards | set up "in an hour" | done, two minutes |
| 4 | pm.approach toolchoice r3 | six of twelve in Jira, six on the board | the answer follows the larger group | done, eight and four |
| 1 | pm.approach term Certificate | proof of a course and an exam | lesson: proof of an exam | done |
| 1 | pm.stuck resistance term, bank b21 (nl) | "ik vertrouw jou niet" | lesson: "ik mag jou niet" | done |
| 4 | pm.agile whyagile r4 | true waterfall statement counted as wrong | lesson says it | done, counted as right |
| 1 | pm.agile leanroots | waste list "in their 2003 book" | the 2003 list has motion and extra process, not handoffs and relearning | done, "books (the first from 2003)" |
| 1 | pm.agile bank b14 | Daily Scrum begins the next working day | lesson: every working day | done |
| 5 | pm.intake bank b16 | nl: the operator saw 40 metres of walking | en: the operator walked 40 metres | done |
| 5 | pm.portfolio programme p0 | en: a grid operator wants 92% | nl: the factory, 82% to 92% | done |
| 3 | pm.lead bank b23 | "the other three" | two wrong options | done |
| 3 | pm.lead bank b21 | explains open question and empathy | neither is among the pairs | done |
| 5 | pm.lead bank b36 | nl sentence without its preposition | en right | done |
| 1 | pm.lead premortem | 30% better at finding the causes | pm.outside: 30% more reasons, counted, not their quality | done, "more reasons" |
| 1 | pm.consult ROI (nl) | what the client keeps | term and en: what the client gets | done |
| 5 | pm.consult account r5 | nl stem names a person the lesson does not have | en does not | done |
| 3 | pm.consult r4 | explains a full diary | the option is a large client with a known name | done |
| 1 | pm.formats 1-2-4-All | a quarter of an hour | lesson: twelve minutes | done |
| 1 | pm.formats gemba, situation | "without asking or changing anything" | lesson: ask | done |
| 4 | pm.formats interviews r4 | sponsor's list plus your own names marked wrong | lesson tells you to do that | done, option is now the sponsor's list as given |
| 1 | pm.formats bank b19 | psychological safety = rules | lesson: the feeling | done |
| 1 | pm.formats demo length | 30 to 60 minutes | demo lesson: 30 to 45 | done |
| 1 | pm.outside humility p0 (nl) | "nepbescheidenheid" | lesson and term: "valse bescheidenheid" | done |
| 1 | pm.outside credibility, title and r4 (nl) | "intimiteit" | lesson: "nabijheid" | done |
| 1 | pm.outside progress, situation and pushback | the cable is laid and tested; two of five "is what has been tested" | scene: nothing has been tested | done |

Sources opened on 24 December: https://gcallah.github.io/DevOps/reviews/LeanSoftwareDevelopmentAgileTookit.html (the seven wastes in the first book) and https://www.infoq.com/articles/poppendieck-implementing-lean (there is a second book). That handoffs and relearning come from the later book was seen only in search summaries. For the 30%: the comment in `films/pm.plan.risk/build.mjs` (the 1989 paper counted reasons; "better" is Klein's reading). The HBR page shows only an introduction without the figure.

## Left, for a decision

| Place | Text 1 | Text 2 | Why left |
|---|---|---|---|
| pm.consult and pm.outside, pm.close (nl) | intimiteit, zelfgerichtheid | nabijheid, eigenbelang | one name for the trust formula: a choice |
| pm.consult proposal | the client asks for delivery above 85% | page one promises above 95% | the film has both numbers; a higher promise is not untrue |
| pm.approach takeover | five things in the first two days | the worked example spreads them over five | which of the two is meant |
| pm.approach Define | projectopdracht | projectdefinitie (project charter) | one name: a choice |
| pm.approach families | PRINCE2 "themes" | version 7 says "practices" (not looked up) | needs a source |
| pm.outside keep | RACI: exactly one A | the A stays "with you and the sponsor" | who holds it is a choice |
| pm.lead and pm.consult (nl) | meegaandheid: minimal effort | meegaandheid: yes to everything, nothing changes | two authors, one word |
| pm.consult term time and materials with a cap | hourly rate | lesson counts days | small |
| pm.consult resistance example | asked twice for more data | "the third time we go back" | can both be true |
| pm.portfolio bank b3 | en adds "in four months" | nl does not | harmless |
| all | premortem | pre-mortem | spelling |

## Review and decisions (24 December)

Merged with `bank-weak`; where both sides rewrote an explanation, the clearer sentence stays, nl = en.

**The repairs, read again:** the changed texts are true, the sums hold and each question has one right answer (or the right set). Corrected: pm.intake b21 now says that the decision only becomes final when the works council consents; pm.lead b25 has the runner-up without a date (from bank-weak).

**Sources opened on 24 December**
- Works council: https://maxius.nl/wet-op-de-ondernemingsraden/artikel27 (article 27, paragraph 1b: working and rest times need consent; paragraph 3: not where the collective agreement covers it; paragraph 5: void without consent when the council invokes it) and https://www.rendement.nl/instemmingsrecht-artikel-27-wor/nieuws/instemmingsrecht-or-bij-wijziging-rooster.html (a structural roster change).
- Wastes: https://en.wikipedia.org/wiki/Lean_software_development (2003: motion, extra processes, no relearning) and https://dev.to/danlebrero/book-notes-implementing-lean-software-development-5180 (second book: relearning, hand-offs, task switching, delays).
- Premortem: Klein's article (https://comprobo24.github.io/assignments/performing_a_project_premortem.pdf) says the ability "to correctly identify reasons" rises by 30%. That the 1989 paper counted reasons rests on the comment in the film source; the paper itself was not opened.
- PRINCE2: https://www.ilxgroup.com/uk/blog/what-does-the-change-from-themes-to-practices-in-prince2-7-mean-for-you-and-your-organisation and https://www.knowledgetrain.co.uk/project-management/prince2/prince2-course/prince2-7th-edition (themes became practices, September 2023). PeopleCert's own page does not explain it.

**Decided**

| Point | Now |
|---|---|
| Trust formula | nabijheid (intimacy) and eigenbelang (self-orientation) in pm.consult, its bank and blueprint too |
| Takeover | the model answer follows the worked example: sponsor, documents, team, status, day five; question r4 says sponsor and documents for the first two days |
| Define | projectopdracht, in en "project charter" (was order, mandate and charter); "mandate" stays for the authority; the picture label follows |
| RACI | one A: the sponsor for the project's result, the project lead for the plan and the risk picture |
| Meegaandheid | stays in pm.lead (minimal effort); in pm.consult it is "jaknikken" / "nodding along", with Block's word once |
| PRINCE2 | practices, "used to be called themes"; no version number, a test forbids it in pm.approach |
| Premortem | one spelling, as Klein writes it |
| Small | cap contract in a day rate; the resistance example counts two requests; b3 without "in four months" |

**Kept:** the 85% and 95% in pm.consult.proposal, as the lesson has it.

**Lint rule `byplace`:** too narrow and too wide at once. It now also sees "answer C", "option 2", "the last two options", "the bottom option" and three ordinals in a row; it lets pass "his first answer", "as a last option", "the first option that comes up", a unit after the number, and what the question itself calls the second option. Not seen: an ordinal alone ("the third blames"). In the content that is nearly always a step, a number or a sentence, so a reviewer has to catch it. The brief for generated questions now asks for the option's words.

**Left:** film sources `films/pm.plan.risk` (spells pre-mortem; not in the app) need the new spelling and lesson quotes when they are built again. eng.cost.cashflow r4 is repaired on another branch; its line in the lint baseline goes with it. pm.case.omstellen (nl) says "het charter" where the lessons say projectopdracht.
