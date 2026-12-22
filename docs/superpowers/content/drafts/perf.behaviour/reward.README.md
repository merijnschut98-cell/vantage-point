# perf.behaviour, topic H2 "Belonen en waarderen / Rewards and recognition" (draft)

| Level | Lesson | id | Parts | Pre | Recall | Practice |
|---|---|---|---|---|---|---|
| Basis | Een boete is een prijs / A fine is a price | `perf.behaviour.fine` | 4 | 1 | 4 | 2 |
| Werkkennis | Een bonusregeling lezen / Reading a bonus scheme | `perf.behaviour.bonusread` | 5 | 1 | 5 | 2 |
| Gevorderd | Een beloning, een compliment of niets / A reward, a compliment or nothing | `perf.behaviour.recognise` | 5 | 1 | 5 | 2 |
| Expert | Meepraten over beloning / Having a say when pay is discussed | `perf.behaviour.payround` | 5 | 1 | 6 | 2 |

Files: `reward.nl.js`, `reward.en.js`, `reward.pictures.js` (one table, `perf.behaviour.bonusread.scheme`). All four lessons are new; no old lesson moves in. No practice-test items, no films, no paintings, nothing wired. No calculations.

## Sources and how far each claim goes

| Claim in the lesson | Source | What was read |
|---|---|---|
| Day care: ten centres in Haifa, fine in six, late arrivals rose to almost twice as many and stayed there after the fine was removed (four weeks observed); "what kind of deal this is" given as the authors' explanation | Gneezy and Rustichini, "A Fine is a Price", Journal of Legal Studies 29(1), 2000 | full paper |
| Later questionnaires did not find the effect; a questionnaire is not a trial | Metcalf, Satterthwaite and others, "Is a Fine Still a Price?" (law faculty working paper) | abstract only |
| Windscreen company: output per fitter up 44 percent, partly through who joined and stayed | Lazear, "Performance Pay and Productivity", American Economic Review 90(5), 2000 | abstract (and abstract of the NBER version) |
| 183 studies: amount goes more with rewards, quality more with enjoying the work; need not clash | Cerasoli, Nicklin and Ford, Psychological Bulletin 140(4), 2014 | abstract |
| Researchers disagree whether rewards harm enjoyment | Deci, Koestner and Ryan 1999 (finds harm for expected tangible rewards) against Cameron, Banko and Pierce 2001 (generally not harmful) | abstracts |
| Over 300 people, three hours of data entry, unexpected recognition, strongest when only the best were named, mainly the others improved | Bradler, Dur, Neckermann and Non, Management Science 62(11), 2016 | abstract |
| One factory: three short rewards over 5 percent more output; drop after the money stopped, not after the compliment | Bareket-Bojmel, Hochman and Ariely, Journal of Management 43(2), 2017 | abstract |
| Works council | No article named. Article 27 of the Dutch works councils act could only be seen in a secondary source, so the lesson says "ask HR whether the works council has a say" (the proposal's sentence) | not verified |

Labelled as practice, not research, in the lessons: the five questions for reading a scheme, removing what annoys people, praise for everyone says little, a compliment feels cheap when people ask for something else. The behaviour around a limit is presented as what follows from the rule, to be checked on the floor. The steps for changing an existing bonus are a proposal, not a finding.

## Departures and doubts

- The proposal's Basis line "A bonus gets more of what it pays for" is stated as "can pull work towards what it pays for", with one company and its limit (work that is easy to count).
- The bonus-removal finding concerns short bonuses in one factory. The Expert lesson says it has not been studied for a bonus that has run for years.
- The Expert lesson sends a doubt about the assignment to the learner's own project lead, and pay questions to the client and HR.
- `payround` is a talk-practice lesson: five tap questions with spoken answers, two linked pairs (recall 1-2 and 3-4), and the open situation as extra.
- Situations in `fine` and `bonusread` use a team leader and a production manager at a client; no team-captain scenes.
- Links to `target` (gaming), `pm.lead.feedback`, `pm.stuck.smallwins`, `perf.goals.okrpay` are plain sentences. No link to `perf.conversation`.
- Doubt: the sources marked "abstract" were not read in full.

## Checks

Own script over both languages (checkLesson, checkParts, danglingRefs, select-all spread, question lint on every item, key positions and lengths, picture checks, nl/en parity): 0 findings. Key positions 6/6/6/6. `node src/content/courses/validate.js`: all content checks passed (it does not read drafts).
