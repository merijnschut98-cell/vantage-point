# perf.behaviour, topic H2 "Belonen en waarderen / Rewards and recognition" (draft)

| Level | Lesson | id | Parts | Pre | Recall | Practice |
|---|---|---|---|---|---|---|
| Basis | Een boete is een prijs / A fine is a price | `perf.behaviour.fine` | 4 | 1 | 4 | 2 |
| Werkkennis | Een bonusregeling lezen / Reading a bonus scheme | `perf.behaviour.bonusread` | 5 | 1 | 5 | 2 |
| Gevorderd | Een beloning, een compliment of niets / A reward, a compliment or nothing | `perf.behaviour.recognise` | 5 | 1 | 5 | 2 |
| Expert | Meepraten over beloning / Having a say when pay is discussed | `perf.behaviour.payround` | 5 | 1 | 6 | 2 |

Files: `reward.nl.js`, `reward.en.js`, `reward.pictures.js` (one table, `perf.behaviour.bonusread.scheme`). All four lessons are new; no old lesson moves in. No practice-test items, no films, no paintings, nothing wired. No calculations.

## Sources and how far each claim goes

| Claim in the lesson | Source |
|---|---|
| Day care: ten centres in Haifa, fine in six, late arrivals rose to almost twice as many and stayed there after the fine was removed (four weeks observed); two possible explanations, neither chosen or proven | Gneezy and Rustichini, "A Fine is a Price", Journal of Legal Studies 29(1), 2000 |
| A later questionnaire did not find the effect; a questionnaire is not a trial | Metcalf, Satterthwaite and others, "Is a Fine Still a Price?" |
| Windscreen company: output per fitter up 44 percent, about half through who joined and stayed; a badly fitted windscreen was redone in own time | Lazear, "Performance Pay and Productivity", American Economic Review 90(5), 2000 |
| 183 samples from 154 sources from school, work and sport: a reward mostly predicts how much, enjoying the work mostly how well; need not clash | Cerasoli, Nicklin and Ford, Psychological Bulletin 140(4), 2014 |
| Researchers disagree whether rewards harm enjoyment | Deci, Koestner and Ryan 1999 against Cameron, Banko and Pierce 2001 |
| Over 300 people, mostly students, three hours of data entry, unexpected thank-you cards: better also when everyone got one; cards for only the best seemed to do a bit more, not a certain difference | Bradler, Dur, Neckermann and Non, Management Science 62(11), 2016 |
| One factory: a reward for one day (cash, meal voucher or compliment), output higher that day, afterwards below the old level after cash and not after the compliment. No percentage is named in the lesson, because the two versions of the paper differ | Bareket-Bojmel, Hochman and Ariely, Journal of Management 43(2), 2017 |
| Works council can have a say, also in changing or ending a scheme; a collective agreement and the works council set limits | Works Councils Act art. 27 |

### What was really read (from the review)

| Source | What I could read | Holds? |
|---|---|---|
| Gneezy and Rustichini 2000, "A Fine is a Price" | **Full paper** (author's copy, rady.ucsd.edu) | Numbers hold: 10 centres, 6 fined, more than 10 minutes, rate almost twice as high, unchanged in the 4 weeks after. Explanation: two, not one (F1) |
| Gneezy and Rustichini 2005, second day-care study (not cited) | Full note, 3 pages (first page and graph text read) | Again found more late arrivals that stayed after the fine; same authors. So "one study in one city" is slightly narrow, but not wrong enough to change |
| Metcalf and others, "Is a Fine Still a Price?" | **Abstract only** (law faculty working paper page). A search lists a journal version, Int. Rev. Law & Econ. 2020; not opened | Holds: online vignette survey, fines reduced lateness, behaviour went back after removal |
| Lazear 2000, AER | **Full text copy**, abstract, introduction, results and quality section read | 44 percent holds; about half incentive, half other (m3). Quality went up under a redo rule, with a guaranteed minimum wage |
| Cerasoli, Nicklin and Ford 2014 | **Full PDF copy**, abstract and introduction read | Holds as association; R1 for "why". 183 samples from 154 sources, school, work, physical |
| Deci, Koestner and Ryan 1999 | **Abstract only** (PubMed) | Holds: expected tangible rewards lowered intrinsic motivation |
| Cameron, Banko and Pierce 2001 | **Abstract only** (PMC page, partly as a summary by the fetch tool) | Holds: not pervasive; harm mainly with expected tangible rewards loosely tied to performance |
| Bradler, Dur, Neckermann and Non 2016 | Published **abstract**; **working paper** (IZA 8311, 2014) introduction and results read. Published article not opened | R4 |
| Bareket-Bojmel, Hochman and Ariely 2017 | **Full 2014 online-first version** (author's page), read up to the references. Final 2017 text not opened | R3. In this version cash gave 4.9% and the average was 5.7%; the published abstract, as quoted by search results, says over 5% for all types |
| Works Councils Act art. 27 | **Official text** (repository.officiele-overheidspublicaties.nl), lid 1 to 3 | The line holds. The README's "not verified" can be updated |

Labelled as practice, not research, in the lessons: the five questions for reading a scheme, removing what annoys people, praise for everyone says little, a compliment feels cheap when people ask for something else. The behaviour around a limit is presented as what follows from the rule, to be checked on the floor. The steps for changing an existing bonus are a proposal, not a finding.

## Departures and doubts

- The proposal's Basis line "A bonus gets more of what it pays for" is stated as "can get you more of the work it pays for", with one company and its limit (work that is easy to count).
- The bonus-removal finding concerns a one-day reward in one factory. The Expert lesson says that study says nothing about a bonus that has run for years.
- The Expert lesson sends a doubt about the assignment to the learner's own project lead, and pay questions to the client and HR. The half page goes past the project lead to the client contact, for HR and management, who decide.
- `payround` is a talk-practice lesson: five tap questions with spoken answers, two linked pairs (recall 1-2 and 3-4), and the open situation as extra.
- Situations in `fine` and `bonusread` use a team leader and a production manager at a client; no team-captain scenes.
- Links to `target` (gaming), `pm.lead.feedback`, `pm.stuck.smallwins`, `perf.goals.okrpay` are plain sentences. No link to `perf.conversation`.
- Doubt: the sources marked "abstract" in the table above were not read in full, and the final published texts of Bradler and Bareket-Bojmel were not opened.

## Checks

Own script over both languages (checkLesson, checkParts, danglingRefs, select-all spread, question lint on every item, key positions and lengths, picture checks, nl/en parity): 0 findings. Key positions 6/6/6/6. `node src/content/courses/validate.js`: all content checks passed (it does not read drafts). The table was rendered at 320 px in Chromium with the app's styles, in a plain lesson card, light theme: it fits, no text leaves its cell, the text is about 10.5 px.
