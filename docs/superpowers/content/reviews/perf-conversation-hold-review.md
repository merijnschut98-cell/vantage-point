# Review: perf.conversation C3 `hold` (owner, agree, promise, peers)

22 Dec 2026. Drafts at commit 5ee2589, nl and en. Read in Dutch as the learner first, then against the proposal (C3, shared borders, evidence), `perf.rhythm.followup`, `pm.lead.teams` and the checklist (rules 1 to 15).

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `owner` | **Changes needed** | Clear and useful. The follow-up question is asked before the question it follows. |
| `agree` | **Changes needed** | Good route. One key is the card sentence word for word, and the example has a part of its own for no reason. |
| `promise` | **Changes needed** | The route is right. Seven parts, a recall question that the reveal has just answered, and one key from the card. |
| `peers` | **Changes needed** | The strongest ending. Danger is mixed with cost, one claim about research goes too far, and one question repeats the reveal. |

**Repairs:** text and `ask` lists. In `agree`, `promise` and `peers` the `example` part goes (its content moves into another part). `promise` drops r6 and `peers` drops r4 (old r5 becomes r4). The lessons are new, so no saved progress or slot is touched.

**Checked by script:** all edits below applied to a copy: `checkParts` has no errors and `lintQuestion` has zero findings on every question in nl and en. Model and reveal texts were not linted. Table and flow labels were looked up in the text (all present); the pictures were not rendered.

## The seven points

1. **Useful tomorrow?** Yes. Each lesson ends with something to say in the next meeting.
2. **Levels.** Each adds something: write it down, get a real yes, handle a broken one, make yourself unnecessary. `peers` ends with the step back, as the proposal asks.
3. **Law and care, and the line manager.** No legal claims. The team lead decides on hours (`agree`) and on effort (`promise`). Three small repairs where the consultant arranges the team lead's team (H2, H3).
4. **Slots and carried questions.** None carried: all four lessons are new (proposal C3, each marked "new"). So there is no old slot or right answer to protect.
5. **Questions.** Key positions are spread (nl single-answer and pre questions 8, 8, 9, 9). G1, A2, P2, H4.
6. **Rule for red, chart, pictures.** No signal questions here. "First, second, third time" is called a rule of thumb, and the card says safety does not wait. The flow shows steps two and three before they are taught, which is fine as an overview.
7. **nl and en, "Snap ik niet".** Same content. The simpler texts are good.

## Your questions

**Length.** The writer is wrong that the example must be its own part. `checkParts` asks for exactly one part with an example; that part may also have one or two teach blocks (`perf.rhythm.cadence.chair` does this). The proposal lists 4, 5, 6 and 5 parts. Merge in `agree`, `promise` and `peers` (L1). `owner` stays at 4: there the example part is in the proposal. `where` and `older` in `promise` are not padding: they teach where and how, and merging them would cost content.

**Who holds whom.** Right in every scene: the captain holds his own player, the consultant only speaks about what was promised to him (`promise` card 1), and the team lead asks his own team. Three sentences let the consultant arrange what the team lead arranges (H2, H3).

**Danger.** `promise` c4 shows the difference well, but the card does not say what makes danger different from a late action (P1). `peers` puts danger and cost in one sentence and offers a choice of two people (H1), against rule 13.

**Evidence.**
- Gollwitzer and Sheeran: the meta-analysis itself was not opened. The same authors' overview chapter was opened and read in the relevant passage: [NCI, Implementation Intentions](https://cancercontrol.cancer.gov/brp/constructs/implementation_intentions/goal_intent_attain.pdf), 94 studies, d = .65, health examples. The lesson wording can stay. Put this link in the README.
- Karau and Williams: abstract read through [OpenAlex](https://api.openalex.org/works/doi:10.1037/0022-3514.65.4.681): 78 studies; loafing is robust; "evaluation potential" had an especially strong influence. "People often do less when nobody sees their share" can stay. The part after it cannot (H5). Put this link in the README.
- 65 student teams: the PMC abstract says more effort and no significant gain in task performance. The lesson's "we do not know for sure" is right.
- "What you choose yourself you remember better" (`agree`, part `if`) has no source (A3).

**`pm.lead.teams`.** Read in the live file. It lists "only the consultant chases missed actions" as a sign that nobody holds each other to it. It does not say that chasing causes this. Right sentence in H6.

**Border with `perf.rhythm.followup`.** Nothing is taught twice. `followup` judges the list (done or worked, keep, renew, drop, hand over, hours) and says a person who keeps missing is another conversation; `promise` is that conversation. Both define "owner", in agreement with each other. The two links to `followup` use its real title.

---

## All of `agree`, `promise`, `peers`

### L1. Important. The example part is padding
Move `example` into the part named below, delete the `example` part, and set `ask`:

| Lesson | Example goes to | `ask` |
|---|---|---|
| `agree` | `repeat` | `['r4', 'r5', 'c3']` |
| `promise` | `twice` | `['r2', 'c4']` |
| `peers` | `back` | `['c0', 'c1', 'r4']` |

- `promise`: delete r6 (the reveal states "a later day or fewer figures" just before the question asks it). Recall count 6.
- `peers`: delete r4 ("an action is left lying": the reveal is that answer). The old r5 becomes r4. Recall count 5.
- Update the part counts in the README, and use these counts in the index.

## `owner`

### O1. Important. c1 ("Mark answers") is asked before c0
`day` asks c1; `arrange`, one part later, asks c0. Set:
- `day`: `ask: ['r1', 'c2', 'c3']`
- `arrange`: `ask: ['r2', 'c0', 'c1']`

### O2. Minor. r1: two straw options, and the key is the card
Replace the question. The key stays in position 4.
- nl: q "Op het bord staat: “Sara en Mark: pompen nakijken, deze week.” Welke regel is beter?"
  1. "“Sara en Mark: samen de pompen langslopen, voor vrijdag klaar.”"
  2. "“Ploeg: pompen nakijken, vrijdag, uitslag op het bord.”"
  3. "“Sara: pompen nakijken, deze week, zodra het rustig is.”"
  4. "“Sara: pompen nakijken, vrijdag, uitslag op het bord.”" (answer)
  - why: "Met twee namen of met “ploeg” kan ieder op een ander wachten. “Zodra het rustig is” zegt niet wanneer je kijkt."
- en: q "The board says: “Sara and Mark: check pumps, this week.” Which line is better?"
  1. "“Sara and Mark: look at the pumps together, done by Friday.”"
  2. "“Crew: check pumps, Friday, result on the board.”"
  3. "“Sara: check pumps, this week, as soon as it is quiet.”"
  4. "“Sara: check pumps, Friday, result on the board.”" (answer)
  - why: "With two names or with “crew” each can wait for another. “As soon as it is quiet” does not say when you look."

### O3. Minor. The model answer describes the conversation (rule 1)
`situation.model`:
- nl: "“Voor we klaar zijn: wie zorgt dat iemand naar die ventilator kijkt, en wat ligt er donderdag? Ingrid, wie van de ploeg wil je daarvoor vragen?”"
- en: "“Before we finish: who makes sure someone looks at that fan, and what will be there on Thursday? Ingrid, who in the crew would you ask?”"

## `agree`

### A1. Important. r3: the key is the card sentence word for word (rule 12)
Replace the question (answer stays first).
- nl: q "Mark haalt vrijdag gegevens uit het systeem. Dat ligt er soms uit. Wat vraag je om een als-dan af te spreken?"
  1. "“Stel dat het systeem vrijdag uitligt, wat doe jij dan?”" (answer)
  2. "“Je laat het me wel weten als het vrijdag misgaat, hè?”"
  3. "“Zullen we afspreken dat je dan gewoon wacht tot het weer werkt?”"
  4. "“Het systeem ligt er vrijdag toch niet weer uit, hoop ik?”"
  - why: "Hij bedenkt zelf zijn stap. “Je laat het wel weten” zegt niet wat hij doet, wachten is geen stap, en hopen is geen plan."
- en: q "Mark is to pull data from the system on Friday. It is sometimes down. What do you ask to agree an if-then?"
  1. "“Say the system is down on Friday, what will you do then?”" (answer)
  2. "“You’ll let me know if it goes wrong on Friday, won’t you?”"
  3. "“Shall we agree that you simply wait until it works again?”"
  4. "“The system won’t be down again on Friday, I hope?”"
  - why: "He thinks up his own step. “You’ll let me know” does not say what he does, waiting is no step, and hoping is no plan."

### A2. Minor. r4 key is the card and example sentence; en c0 key is clearly the longest
r4, option 2 (option and answer):
- nl: "“Vertel eens wat jij nu gaat doen? Dan hoor ik of ik duidelijk was.”"
- en: "“What will you do now, as you see it? Then I hear if I was clear.”"

c0, en only, option 3 (option and answer): "“Good. Does it fit beside your usual work, and do you have what you need?”"

### A3. Minor. Part `if`, second why: an unsupported claim about memory
Replace the first sentence of that why.
- nl: "Een stap die hij zelf bedenkt, past meestal beter bij zijn werk dan een stap die jij voorzegt."
- en: "A step he thinks up himself usually fits his work better than one you dictate."

### A4. Minor. The model asks five things in one breath, though the lesson says be quiet
`situation.model`:
- nl: "“Mooi. Lukt donderdag naast je gewone werk?” Ik wacht. “Heb je de gegevens, en moet Kees dit weten? Liever nu een nee dan donderdag niets.” Ik wacht weer. “Wil je even zeggen wat we afspreken? Dan weet ik of ik duidelijk was.”"
- en: "“Good. Does Thursday work next to your normal work?” I wait. “Have you got the data, and should Kees know? I’d rather have a no now than nothing on Thursday.” I wait again. “Can you tell me what we’re agreeing? Then I know if I was clear.”"

## `promise`

### P1. Important. The card does not say what makes danger different from late
Part `twice`, teach 2: replace from "Gaat het om veiligheid" / "When safety is at stake" to the end.
- nl: "Bij gevaar tel je geen keren. Kan iemand nu iets overkomen, bijvoorbeeld door een lek met hete olie, dan ga je meteen naar de leidinggevende op de vloer. Een actie die alleen te laat is, is dat niet."
- en: "In danger you do not count times. If someone can get hurt now, from a leak of hot oil for instance, you go straight to the supervisor on the floor. An action that is only late is not that."

### P2. Important. r3 key repeats the card sentence
Option 3 (option and answer):
- nl: "“Ik ga hiermee naar je teamleider. Dat hoor je eerst van mij.”"
- en: "“I’m taking this to your team lead. I’m telling you first.”"

### P3. Minor. c4 last distractor makes no sense ("note it for the third time")
Option 4:
- nl: "Hem er morgen onder vier ogen op aanspreken"
- en: "Speak to the mechanic about the action tomorrow"

### P4. Minor. Term "Patroon van te laat"
nl term: "Herhaald te laat".

## `peers`

### H1. Important. Danger and cost in one sentence, with a choice of two people (rule 13)
Part `back`, the teach block that starts "Is het gevaarlijk" / "If it is dangerous": replace its first sentence, keep the link sentence.
- nl: "Bij gevaar wacht je niet: ga meteen naar de leidinggevende op de vloer. Dreigt er grote schade voor de klant, meld dat dan aan de teamleider."
- en: "In danger you do not wait: go straight to the supervisor on the floor. If the client risks serious harm, tell the team lead."

c1, option 3 (option and answer):
- nl: "“Je ziet het op het bord. Bij gevaar haal ik de leiding op de vloer.”"
- en: "“The board will show it. In danger I go to the supervisor on the floor.”"

### H2. Minor. The consultant tells the team what to do with its own goal (part `own`)
"Laat het team zijn eigen doel en afspraken kiezen." / "Let the team choose its own goal and agreements." becomes:
- nl: "Spreek met de teamleider af dat het team zelf zijn doel en afspraken kiest."
- en: "Agree with the team lead that the team chooses its own goal and agreements."

### H3. Minor. The consultant summons two team leads (part `between`); "the crew together" (`promise` part `where`)
- `between` nl: "Breng de twee teamleiders samen en vraag:" becomes "Stel voor dat de twee teamleiders samen gaan zitten, en vraag:"
- `between` en: "Bring the two team leads together and ask:" becomes "Suggest that the two team leads sit down together, and ask:"
- `where` nl: "Raakt het een heel team, zoals een afspraak van de ploeg samen, dan kan het wel in de groep." becomes "Beloofde de hele ploeg jou iets, dan kan het wel in de groep."
- `where` en: "If it touches a whole team, such as an agreement of the crew together, the group is fine." becomes "If the whole crew promised you something, the group is fine."

### H4. Note only. r3 key is close to the card sentence
It is the only option without an excuse. Acceptable, since the short line is what the lesson practises.

### H5. Important. "One chaser hides that" is not in the research
Part `chase`, teach 2: replace "; één trekker verbergt dat." / "; one chaser hides that."
- nl: ". Een naam die iedereen ziet, helpt daartegen."
- en: ". A name everyone can see helps against that."

### H6. Minor. What `pm.lead.teams` says
Part `chase`, teach 1:
- nl: "Dat wordt ook in Mensen leiden (Teamdynamiek) genoemd." becomes "In Mensen leiden (Teamdynamiek) is dat een teken dat teamleden elkaar niet aanspreken."
- en: "Leading people (Team dynamics) says this too." becomes "In Leading people (Team dynamics) that is a sign that team members do not hold each other to it."

---

## Re-review 1 (commit fc7184f, diff from 5ee2589)

| Lesson | Verdict |
|---|---|
| `owner` | **Approve** |
| `agree` | **Approve** |
| `promise` | **Approve** |
| `peers` | **Changes needed** (three small text edits) |

All findings L1 to H6 are applied. **Checked by script:** `checkParts` has no errors and `lintQuestion` has zero findings on fc7184f in nl and en, and again with the three edits below applied to a copy.

### The writer's three points

- **`owner` c3 in `day`: can stay.** The first part teaches the sentence "Who makes sure this happens?", and the key uses it. `day` teaches one name. "Zorgen dat, of zelf doen" then goes deeper.
- **`peers` r4 (the team lead forgets to ask): open (R1).** No card or example teaches it.
- **Shortest keys: both can stay.** `owner` r1 nl is 54 characters against 55; `promise` c4 en is 44 against 47. Nobody sees that on a phone.

### The added sentences

- **Danger.** "Gevaar betekent dat iemand gewond kan raken" fits after the instruction. `promise` and `peers` now say the same: someone can get hurt, the supervisor on the floor, at once. A late action or a cost to the client is not danger.
- **The practice label** ("In de praktijk leert het team zo" / "In practice, though"): can stay. It claims no research.

### Merged parts on a phone

Each reads as one story: rule, then the example of that rule. In `agree` the example runs through all four steps and ends with saying it back, so it closes the lesson well, and the order question follows it. `promise.twice` is the fullest (about 190 words over two cards and the example, then two questions), then `peers.back` (about 170) and `agree.repeat` (about 160). None needs splitting.

### Explanations next to changed options

All fit, nl and en.

### Open

**R1. Minor. `peers` r4 has no teaching.** Part `back`, teach 1, after "Laat het team dat zelf zien en oplossen." / "Let the team see and solve it." add:
- nl: "Slaat de teamleider zijn vraag een keer over, stel die dan niet zelf, maar praat onder vier ogen met hem."
- en: "If the team lead skips his question once, do not ask it yourself, but talk with him one-to-one."

**R2. Minor. `peers` c1, nl only: "de leiding op de vloer" is odd Dutch.** This was my own text. Option 3 (option and answer):
- nl: "“Je ziet het op het bord. Bij gevaar ga ik naar de leidinggevende op de vloer.”"

**R3. Minor. `peers` part `chase`, teach 1: the sentence now goes in a circle** ("nobody has to hold each other to it; that is a sign that they do not"). This was also my own text. Replace the whole sentence about `Mensen leiden` / `Leading people`:
- nl: "Mensen leiden (Teamdynamiek) noemt het als herkenningsteken: alleen de consultant loopt achter gemiste acties aan."
- en: "Leading people (Team dynamics) lists it as a warning sign: only the consultant chases missed actions."
