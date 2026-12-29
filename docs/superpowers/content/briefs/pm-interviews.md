# Proposal: Interviews en observatie op de vloer (`pm.interviews`)

29 December 2026. A proposal for Merijn to judge. No lesson is written and nothing is wired. First sketch: proposal 4 and part 3 of `docs/superpowers/plans/2026-12-23-roadmap-proposal.md`.

**Verdict: a smaller module. Three topics and 12 lessons, instead of four topics and 16.** The topic "Het gesprek aan de machine" goes out, because the app now teaches it in three other places (section 3).

## 1. Why he needs it

At the start of an assignment a junior Lean consultant knows less about the work than everyone he meets, and most of what he needs is in no system. The app teaches him how to ask a question aloud, and gives one lesson on the interview round as a format. It does not yet teach him whom he fails to hear, what a statement is worth next to what he saw, and how to turn a pile of notes into a finding that survives the sponsor's first "is that so?".

## 2. Topics and levels

Each cell says what this level teaches that the level below does not.

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| `prepare` De ronde voorbereiden | Which question needs a talk, which needs watching and which needs figures | Turn a hunch into a few questions and a round over roles and shifts | Whom the list leaves out, and what that does to your conclusion | A round where people have something to lose: what you can promise and what not |
| `watch` Kijken en luisteren | Keep apart what you saw, what was said and what you think | Combine both at the workplace: watch one job, then ask about the last time | What to do when saying and doing differ, and nobody is lying | Keep your place as a guest when the boss wants to use your notes |
| `finding` Van aantekening naar bevinding | What a finding is, next to an opinion and a solution | Group the notes of a whole round and count people, not remarks | Look for the case against your own finding | Have it checked on the floor without giving a source away, then bring it upstairs |

The levels per definition (design addendum 3): Basis assumes nothing, Werkkennis does it once with simple material, Gevorderd chooses between options that each cost something, Expert weighs people, power and consequences.

## 3. Overlap, lesson by lesson

Read for this proposal: `pm.formats`, `pm.measure`, `pm.outside`, `speak.talk`, and also `pm.stuck`, `pm.lead`, `pm.consult`, `eng.improve`, `perf.data` and `perf.behaviour` (branch `perf-w7`), because the overlap turned out to be there too. The nearest lessons were read in full, the others by their summary line and the titles of their micro lessons; the writer reads each linked lesson in full.

### The topic that goes out

| Sketched for "Het gesprek aan de machine" | Already taught in |
|---|---|
| Opening, reading the place, noise, free hands | `speak.talk.floor` (Op de vloer en in de directiekamer) |
| Open, closed and leading questions | `speak.talk.open`, `pm.lead.listen` |
| Following up, wide to narrow | `speak.talk.hook`, `speak.talk.funnel` |
| The expert with jargon | `pm.outside.jargon`, `pm.outside.humility` |
| "Everything all right?" and polite answers | `perf.behaviour.askred` |
| The talk that turns into a complaint, danger or fraud | `perf.behaviour.confidence` (with the three routes) |

What is left of it is two ideas: asking about the last time, and the boss who stands beside you. Both move into the topic `watch`.

### Where this module stops and links

| Existing lesson | It teaches | This module |
|---|---|---|
| `pm.formats.interviews` | 8 to 10 talks, five fixed open questions, anonymity, themes, playback session | **The closest neighbour.** We start from its round. New: questions from a hunch, gaps in the list, counting people, the opposite case, checking with a small team |
| `pm.formats.floor` | Four formats outside the meeting room and when | `method` links; it chooses by the question, not by the project phase |
| `pm.measure.walk`, `.map` | Follow one item, eight wastes, times per step | No wastes, no map, no timing. We link for all three |
| `pm.measure.people` | Watched people work differently; works council, data minimisation, no names | `guest` links and does not repeat the rules. New: what you say when someone asks for a name |
| `pm.measure.exposes` | A map is sensitive; the people on it see it before the sponsor | `playback` uses the same order and adds the small team in which everyone knows who said it |
| `pm.measure.trust`, `perf.data.twoway` | Checking a figure against the floor | Links. Here a statement is checked, not a figure |
| `pm.stuck.facts` | Paper, floor and people side by side, with a model card | `method` does not draw that card again |
| `pm.stuck.healthcheck` | Interviews in a project review | Link only |
| `pm.outside.phasequestions` | Fixed questions to experts per phase | Link only |
| `pm.outside.keep`, `.credibility` | Your role outside your field | Link only |
| `pm.intake.issuetree` | Working with hypotheses, evidence against | `guide` and `against` start from it and apply it to talks |
| `pm.analyse.hypothesis` | A cause is a hypothesis | Link in `against` |
| `eng.improve.gemba` | Stand still, watch ten cycles, keep seen and told apart | `threecolumns` is wider: three columns, exercises in sorting. The ten cycles stay there |
| `pm.consult.independence` | Bad news first to the sponsor | `playback` links |
| `speak.talk` (all 16) | Saying it aloud | Every lesson that ends in a sentence points there to practise it. No voice exercises here |

## 4. The lessons

All scenes and figures are invented and are labelled as examples. No film is needed in any lesson: nothing here is about motion, and a card that turns shows the drawings well enough.

The sample question carries the right answer in bold. In the app it must be spread over the four places.

### Topic `prepare`: De ronde voorbereiden

**1. `pm.interviews.method`, Basis: Vragen, kijken of cijfers?**
- One question: which of the three do you use for what you want to know?
- Micro lessons (4): Three ways of finding out; What a talk is good at; What only watching shows; What only figures show.
- Scene: a packing hall where the manager says "the line is always down" and you have one morning.
- Model card: own drawing, a table with the kind of question on the left and the best source on the right.
- Sample: *A plant manager says a packing line stops too often. He wants to know how often it stops per shift, and for how long. The line stores every stop by itself. You have one morning. Where do you start?*
  - In a talk with the operator who has run it longest
  - Beside the line, with a sheet to note each stop
  - **In the stored stops of the past few weeks**
  - In a talk with the team leaders of all the shifts
  - Why: how often and how long are counts, and the counts exist. One morning beside the line shows one morning. Talk afterwards: the stored stops rarely tell you why.

**2. `pm.interviews.guide`, Werkkennis: Van vermoeden naar vragen**
- One question: which questions do you take into this talk?
- Micro lessons (4): Write down your hunch; What would you hear if it is wrong?; Three questions that must be asked; The same subject for an operator and a planner.
- Scene: a maintenance workshop, 25 minutes with a mechanic, nine questions on your list.
- Model card: own drawing, a tree from one hunch to three questions.
- Sample (best answer): *You think repairs take long because parts are missing. You have 25 minutes with a mechanic, and too many questions. Which question is the best one to keep?*
  - "How many repairs do you do in a normal week?"
  - **"What did you have to wait for in your last repair?"**
  - "How often is a part missing when you need it?" (also defensible)
  - "What would you change first in this workshop?"
  - Why: the second question lets him name a part, a permit or a crane, so your hunch can turn out wrong. The third puts your hunch in his mouth. It is right later, when others have named parts themselves and you want to know how often.

**3. `pm.interviews.missing`, Gevorderd: Wie hoor je niet?**
- One question: whom does your list leave out, and what does that do to your conclusion?
- Micro lessons (5): Who made the list?; Shifts, temps and drivers; The critic; How many talks are enough?; Saying what you did not hear.
- Scene: a sponsor sends you eight names within the hour, all from the day shift.
- Model card: own drawing, a grid of roles by shifts with the empty squares visible.
- Fact to use with care: in one method study six to seven interviews gave most of the themes, in a group of similar people (S1). So more groups means more talks; it is not a rule for a plant.
- Sample: *Scrap is twice as high at night as by day. Your list of talks has the night team leader, the quality manager and four operators from the day shift. You may add two people. Whom do you choose?*
  - **Two temps who run the machine at night**
  - Two inspectors who measure the scrap by day
  - Two team leaders from the other shifts
  - Two planners who divide the orders over the shifts
  - Why: nobody on the list runs the machine when the problem is there. The planners become the better choice if the night gets other products.

**4. `pm.interviews.charged`, Expert: Een ronde waarbij mensen iets te verliezen hebben**
- One question: what can you honestly promise before someone starts to talk?
- Micro lessons (5): What is at stake for them?; Agree it with the sponsor first; Three answers: yes, no, I do not know; When you know something you may not say; Postpone or stop the round.
- Scene: a plant with three lines, a rumour about closing one, and a first talk at 7:00.
- Links instead of repeats: danger, fraud and harassment are in `perf.behaviour.confidence`.
- Model card: own drawing, three stacks: I can promise, I will try, I cannot promise.
- Sample: *You interview operators about how a line runs. The sponsor told you in confidence that this line may close. An operator asks: "Are you here to see who can go?" What do you say?*
  - "No, I only look at how the line runs, not at people or jobs."
  - "Nothing has been decided, so for now I would not worry about it."
  - "Good question. I will ask the plant manager to come and explain."
  - **"I look at how the line runs. I do not decide about jobs, and I cannot tell you everything."**
  - Why: the first is half the truth, and he will remember it. The second gives comfort you cannot stand behind. The third fits if the sponsor has agreed to explain it; you do not know that.

### Topic `watch`: Kijken en luisteren

**5. `pm.interviews.threecolumns`, Basis: Gezien, gehoord, gedacht**
- One question: what did you see, what did someone say, and what did you make of it?
- Micro lessons (4): Three columns; Words that hide a judgement; A quote is not a fact; Fill in the sheet the same day.
- Scene: ten minutes beside a machine where an operator keeps walking to a cupboard.
- Model card: own drawing, a note sheet with three columns.
- Sample: *You watch an operator for ten minutes and note four things. Which one belongs in the column "seen"?*
  - The tools are too far away from his machine
  - He loses a lot of time looking for tools
  - The cupboard has annoyed him for months
  - **He walks to the tool cupboard three times**
  - Why: anyone standing there could count three walks. "Too far" and "a lot" are your judgement, and the annoyance is something he has to tell you.

**6. `pm.interviews.lasttime`, Werkkennis: Laat het zien, en vraag naar de laatste keer**
- One question: how do you get from "usually" to what really happened?
- Micro lessons (5): Watch first, then ask; "Usually" is a summary; The last time, step by step; Say back what you understood; Stop when he has to work.
- Scene: a changeover on a filling line, with a team leader who has done it for fifteen years.
- Model card: contextual inquiry, by Hugh Beyer and Karen Holtzblatt (S2): watch at the workplace, ask, check your explanation.
- Sample: *A team leader says: "A changeover usually takes half an hour." You want to know what really happens in one. What do you ask next?*
  - "Would the other shifts give the same time?"
  - "What was the longest one you ever had?"
  - **"How did the last one go, from the start?"**
  - "What makes one take longer than another?"
  - Why: the last one is a real event with an order and a time. The longest is real too, but it is an exception. Causes come after you know what happened.

**7. `pm.interviews.saydo`, Gevorderd: Als zeggen en doen verschillen**
- One question: what do you do with a statement that does not match what you saw?
- Micro lessons (5): Four versions of the same work; Why someone tells you the neat version; The boss beside you; Ask about the gap without catching anyone; Which version goes into your notes?
- Scene: a measuring step that is on the instruction, that everyone confirms, and that you hardly saw.
- Model card: the varieties of human work, Steven Shorrock, 2016 (S3): imagined, prescribed, disclosed, done. Dutch labels: bedacht, voorgeschreven, verteld, gedaan.
- Sample (best answer): *An operator tells you she measures every tenth part. You just watched forty parts and saw her measure twice. The machine has stopped and she has time. What is the best next step?*
  - Write down that the measuring is not done as agreed
  - Watch another shift before you say anything (also defensible)
  - Ask the team leader how often it should be done
  - **Tell her you saw two, and ask how it goes on a busy day**
  - Why: she can explain it now, and you may have missed something. Another shift is the better step if you had no chance to ask, or if asking would make her look bad in front of others.

**8. `pm.interviews.guest`, Expert: Meekijken zonder controleur te worden**
- One question: how do you stay welcome when others want to use what you saw?
- Micro lessons (5): Say what you write and for whom; Photos, names and recordings; "Who is the slowest?"; Six people are easy to recognise; When your notes are used against someone.
- Scene: two days beside a team of six, and a supervisor who walks up to you at the coffee machine.
- Facts: notes about a person you can recognise are personal data; the GDPR asks you to tell people the purpose when you collect it, and to take no more than needed (S4, S5). The works council rules stay in `pm.measure.people`. "Check this with your project lead" stands in the lesson; it gives no legal advice.
- Model card: none. Reason for `noModel`: the lesson is about what you say, and a drawing adds nothing.
- Sample: *You watched a team of six for two days and promised them that you would report no names. Their supervisor asks: "Who works the slowest?" What do you do?*
  - Tell him how far apart the fastest and the slowest are
  - **Tell him what you agreed, and show what holds up all six**
  - Ask the six whether he may know it, and come back to him
  - Refer him to your project lead, who decides about names
  - Why: a gap without a name is easily traced in a team of six. Asking the six puts pressure on them. Your project lead must hear about it, but the promise is yours and the answer is clear now.

### Topic `finding`: Van aantekening naar bevinding

**9. `pm.interviews.whatis`, Basis: Wat is een bevinding?**
- One question: when is a note a finding?
- Micro lessons (4): Four kinds of sentence; What you found, how you know it, what it leads to; No solution yet; No culprit.
- Scene: a flipchart with twelve sentences after three days at a moulding company.
- Model card: own drawing, three blocks: what, evidence, consequence.
- Sample: *You watched nine changeovers at a moulding company. Which sentence is a finding?*
  - Changeovers take longer than this plant needs
  - The mould should be ready before the machine stops
  - **In seven of nine changeovers the machine stood waiting for the mould**
  - The internal transport team brings the moulds too late
  - Why: it says what you saw and how often, so someone can check it. The others are an opinion, a solution and a verdict on a team.

**10. `pm.interviews.themes`, Werkkennis: Van stapel naar thema's**
- One question: what do these notes say together?
- Micro lessons (4): One note, one point; Group first, then name; Count people, not remarks; What stands alone is not worthless.
- Scene: a wall with 80 notes from nine talks.
- Start from the theming step of `pm.formats.interviews`; new here is how counting goes wrong.
- Model card: affinity diagram (KJ method), Jiro Kawakita, 1960s (S6: only an encyclopedia page was opened; a better source is needed at writing).
- Sample: *You held nine interviews. "Missing tools" is on 22 notes, 14 of them from one mechanic. "The plan changes" is on eight notes, from seven people. Which theme is shared most widely?*
  - Missing tools, because it is on the most notes
  - Missing tools, because the mechanic knows it best
  - Neither yet, because nine talks are too few to count
  - **The changing plan, because seven of the nine raised it**
  - Why: 22 notes can still be one voice. Keep the mechanic's point: he may see something the others do not. It is just not a widely shared one.

**11. `pm.interviews.against`, Gevorderd: Zoek je eigen ongelijk**
- One question: what would show that your finding is wrong?
- Micro lessons (4): Why you hear what you expect; Write down what would prove you wrong; Go and look for it; Adjust, narrow or drop.
- Scene: a finding that is half a page long and that everyone in your team already likes.
- Model card: own drawing, a pair of scales with notes for and against.
- Sample: *The night shift reports half as many faults as the day shift. You think they do not report everything. The machine also stores its own faults. What tells you most clearly that you may be wrong?*
  - **The machine itself also stored half as many faults at night**
  - The night shift says it reports every fault it has
  - The night team leader has reminded his crew about reporting
  - The night shift reported few faults in earlier months as well
  - Why: the machine counts whether or not anyone reports. The shift's own word is what you doubt, and earlier months would look the same in both cases.

**12. `pm.interviews.playback`, Expert: Eerst terug naar de vloer**
- One question: who sees the finding first, and in which words?
- Micro lessons (6): Check before you present; A small team has no anonymous quote; Rewrite without losing the point; When floor and figures disagree; The finding about the sponsor himself; The room comes last.
- Scene: a team of four, a draft report, and a steering group on Friday.
- Model card: own drawing, four steps: source, team, sponsor, room.
- Sample: *Two people in a team of four told you that their team leader hides stops. One asked you to keep it quiet. You want to be sure that your text does not give them away. What do you do first?*
  - Show the whole team the text, with quotes but no names
  - Have the team leader read it before the sponsor does
  - **Let the two read it separately, and ask what points to them**
  - Leave it out, and only describe the stops themselves
  - Why: only they can see which word gives them away. Leaving it out is right if they still say no after reading. In a team of four a quote is as good as a name.

## 5. Practice test

- 36 items: 12 per topic, at least five kinds of question in the module and three per topic.
- Per level: 10, 9, 9, 8. The checker asks for at least ten items at Basis for a level test, so one topic gets four there. This meets every minimum in `validatebank.js` (two per topic and level, eight per topic).
- No sums beyond counting what is on the card.
- Best-answer items mainly at Gevorderd and Expert, about eight.
- What a wrong option may use: "more notes is more support", "without a name is anonymous", "what everyone says is what happens", "a finding needs a solution", "the sponsor's list is a fair sample".
- None of the twelve sample questions above may come back in the bank.

## 6. Size of the work

- About 13 agent runs: three writers (one topic each, nl and en), three reviews, two cold readings in Dutch, one guessing test, one for the bank and one for its reading, one for cards and wiring, one final review. That is the pattern of `world.earth` on 26 December, with three topics instead of four.
- Depends on: the yes on the level lines. `perf.behaviour` must be live before this module, or its two links wait.
- Place: field "Een project van begin tot eind", next to "Werkvormen en overleggen". It needs a place on the Projects map; check the phone map first, because the last station there cost extra work.
- If it stays smaller still: four lessons (`missing`, `lasttime`, `saydo`, `playback`) hold most of what is new. They cannot be one topic, since a topic needs four levels of one subject, so they would become extra micro lessons in `pm.formats.interviews`. That lesson would then be too full. Hence three topics.
- Stop rule from the sketch, kept: if he scores above 80 percent on the Gevorderd items before reading a lesson, the module was not needed.

## 7. Sources, opened 29 December 2026

| | Source | Used for |
|---|---|---|
| S1 | Guest, Namey and Chen, A simple method to assess and report thematic saturation, PLOS ONE, 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7200005/ | Six to seven interviews give most themes in a similar group; 11 to 12 may be needed |
| S2 | Nielsen Norman Group, Contextual Inquiry. https://www.nngroup.com/articles/contextual-inquiry/ | Watching and asking at the workplace; names of the makers |
| S3 | Steven Shorrock, The varieties of human work, 5 December 2016. https://humanisticsystems.com/2016/12/05/the-varieties-of-human-work/ | The four varieties; what is told is partial and fitted to its purpose |
| S4 | GDPR article 13 (text on a private site). https://gdpr-info.eu/art-13-gdpr/ | Telling people the purpose when you collect their data |
| S5 | GDPR article 5. https://gdpr-info.eu/art-5-gdpr/ | Data minimisation |
| S6 | Wikipedia, Affinity diagram. https://en.wikipedia.org/wiki/Affinity_diagram | Maker and decade of the affinity diagram |
| S7 | McCambridge, Witton and Elbourne, Systematic review of the Hawthorne effect, 2014. https://pmc.ncbi.nlm.nih.gov/articles/PMC3969247/ | Being studied does change behaviour; when and how much is not known |
| S8 | Jerolmack and Khan, Talk Is Cheap, 2014 (abstract only). https://ideas.repec.org/a/sae/somere/v43y2014i2p178-209.html | What people say is a weak guide to what they do. Disputed: search results name a critical reply by Cerulo, which was not opened |
| S9 | Nielsen Norman Group, Avoid Leading Questions. https://www.nngroup.com/articles/leading-questions/ | People tend to repeat the words of the interviewer |

Our own practice advice, without a source, and to be labelled so in the lessons: the three columns, counting people instead of notes, three questions that must be asked, the four steps of playing back.

### Not confirmed

- Flanagan's critical incident technique (1954), the likely origin of asking about a real event: the article and its library page would not open. It is not named in the lessons.
- The Dutch privacy authority's page on checking staff would not open. The privacy lines rest on the GDPR text only.
- Photos and sound recordings on the floor: no official page found. That micro lesson says "ask first, and follow the client's rules" and no more.
- The article on Braun and Clarke's six steps would not open; the module does not use them.
- The year of contextual inquiry is not on the opened page; look it up at writing or leave it off the card.
