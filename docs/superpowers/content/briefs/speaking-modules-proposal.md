# The four coming Speaking modules: level proposal

Written 23 Dec 2026, for Merijn to approve. Nothing is written or built yet. No lesson text and no code in this document.

Modules: `speak.words` (Wat je zegt), `speak.structure` (Structuren), `speak.talk` (Gesprek en luisteren), `speak.pressure` (Onder druk). Example for form and level: `speak.voice` (Hoe je het zegt), which is live.

## 1. Summary (half a page)

**What you get.** Four modules, each with four topics and four levels: 64 lessons. In every lesson you say something out loud. Reading about it is never enough.

- **Wat je zegt:** short, assertive, without weakening words, and able to disagree.
- **Structuren:** answer first, explain, tell a story, give a short talk.
- **Gesprek en luisteren:** listen (MORE PIES, a few letters at a time), ask on, make contact, calm a tense talk.
- **Onder druk:** nerves, thinking fast, interruptions and hard questions, holding your view.

**What is different from Projects.** Projects already explains feedback, saying no, difficult talks and MORE PIES. Speaking does not explain them again. It gives one short reminder, and then you say it yourself, with the clock running, often after someone pushes back.

**Your 16 drills** all get a place in a lesson. Their progress, medals and personal bests stay as they are. You can still open a drill directly.

**What the app needs.** Two small additions: a lesson can start one of your drills, and a new exercise in which someone says something and you answer aloud. The rest exists. Recordings in lessons stay on your phone. Drills use the phone's speech recognition, as they do today.

**Order I recommend:** Wat je zegt, Structuren, Onder druk, Gesprek en luisteren.

**How sure is the science?** Mixed. Some of it is well studied, such as naming the counterargument and answering it. Much of it is craft: good trainers teach it, but nobody has tested it well. The lessons will say which is which.

There are five questions for you in section 7.

## 2. Starting points

**Decided since the design of 10 Dec** (`docs/superpowers/specs/2026-12-10-speaking-modules-design.md`), checked in the code and the plan:

| Point | Status |
|---|---|
| Speaking is a course subject with a map; drills shown on their module; small "Alle oefeningen" link | Built. The four modules are in the index as `coming`, with the topic names used below |
| Each drill has one home module | Built (`DRILL_MODULE` in `src/core/speakmodules.js`) |
| Old medals: structure, conversation and pressure count for their module; `basics` stays a badge | Built |
| No speech recognition in voice parts; drills use on-device recognition when the phone has it | Built |
| Gold needs the practice test plus a spoken module check (Q8, answer B) | Decided on 10 Dec, but I found no code for it, and the plan of 18 Dec still calls it open. See question 5 |
| A lesson part can start a drill (`drill` on a part, design 4.2) | Designed, not built. The pilot uses only voice parts |
| Pitch picture, baseline profile over weeks | The pilot shows a strip of phrases and pauses, plus numbers. The full picture was left out. These modules do not need it |

**What the pilot taught.** Lessons have 4 or 5 parts and 5 or 6 recall questions, with one or two voice parts in between. A take never fails on a number. The learner answers a self-check and compares with an earlier take of his own. The four modules keep all of that.

**The levels in Speaking** (addendum 3, applied to saying it):

- **Basis:** know it and hear it. One sentence, no pushback. Worked example.
- **Werkkennis:** do it yourself in an ordinary work moment. Worked example.
- **Gevorderd:** choose. Which version for this person, and when not to. Faded example.
- **Expert:** stakes, power and people. What a senior weighs, and what to do when it goes wrong. Faded example.

**Rule for overlap.** Where Projects or Prestaties already teaches the idea, Speaking gives one card as a reminder with a link. The rest of the lesson is saying it. No scene, example sentence or question is copied.

**Codes in the "Out loud" column**

| Code | Meaning | Exists? |
|---|---|---|
| **Take** | Voice part: read a text or speak freely, listen back, self-check, compare | Yes |
| **Drill** `name` (id) | A round of an existing drill with a fixed prompt from `prompts.nl.js` | The drill exists; starting it from a lesson is new |
| **Reply** | Someone says one to three lines, and you answer aloud after each | New (section 5) |

New lesson ids are proposals and become fixed when written.

## 3. The modules

### 3.1 `speak.words`: Wat je zegt

**W1. Kort en helder** (`short`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Je kernzin*, `speak.words.core` | The difference between a subject ("the changeover time") and a message ("the changeover time has halved"). One sentence with the point and what it means for the listener. | A colleague at the coffee machine: "How is the pilot going?" | Take, 15 seconds: only the core sentence. Say it again, shorter |
| Werkkennis | *De helft eraf*, `speak.words.trim` | From one sentence to a whole update: core sentence, at most three points, stop. How to cut: run-up, repetition, history. | Your turn in the Monday stand-up | Drill `minute` (free topic), then a Take on the same topic in half the time |
| Gevorderd | *Wat laat je weg?*, `speak.words.leaveout` | Choose per listener what to drop. What you may never drop: danger, the decision you need, a doubt about your own numbers. | The same pilot result for the plant manager and for the night shift | Drill `real` (w36, three observations for the plant manager), then a Take for the shift |
| Expert | *Kort over iets lastigs*, `speak.words.nuance` | Be brief about something painful without hiding it: say what you leave out, why, and when they will hear it. Judge when short sounds cold or evasive. | The MT asks "Did it work?" The time went down, but one shift is unhappy | Take, 30 seconds |

**W2. Assertief zonder hard** (`assert`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Zacht, hard of helder*, `speak.words.tone` | Hear one request in three versions. Build the clear one: what I see, what I think, what I want. | A colleague sends you the data late again | Take: read three versions, then your own clear one |
| Werkkennis | *Eén vraag, één nee*, `speak.words.ask` | Ask something (what, who, by when) and refuse something, each in one sentence. Then be quiet, without explaining or apologising. | A player wants to skip training for a month but play every match | Drill `real` (c11, "one sentence") |
| Gevorderd | *Blijven staan*, `speak.words.hold` | Someone pushes. Acknowledge, repeat your boundary in other words, stop. Choose when to hold, when to trade, and when new information should change your answer. | Your manager wants you to take a fourth client, and asks twice | Reply, two lines (new scene, close to w35) |
| Expert | *Captain van je vrienden*, `speak.words.rank` | Match firmness to the relationship: friends you now lead, someone above you, someone from a more indirect culture. Show appreciation without putting yourself below them. Repair it when you were too hard. | You tell your friend that he starts on the bench | Reply, two lines (new scene, close to c02) |

**W3. Woorden die je boodschap verzwakken** (`hedges`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Wat je zin kleiner maakt*, `speak.words.spot` | Recognise four kinds: the hedge ("misschien"), the shrinking word ("even", "een beetje"), the tag question ("toch?"), and the needless sorry. | "Sorry, misschien een domme vraag, maar…" | Take: read a sentence with and without them, and hear the difference |
| Werkkennis | *Dezelfde zin, zonder*, `speak.words.swap` | Find your own most common one and replace it: with silence, with a plain verb, or with "thank you for waiting" in place of "sorry". | Opening your own proposal in a project meeting | Take, twice. Count your own weakening words by ear, then compare |
| Gevorderd | *Wanneer een voorbehoud klopt*, `speak.words.fair` | Keep the hedge on purpose: when you really do not know, when you want others to think along, or when you disagree. Choose between the firm and the open version. | You have an idea in a kaizen week, but you want the operators to speak first | Take, two versions: one to decide, one to invite |
| Expert | *Onzeker én stevig*, `speak.words.range` | Say an uncertain thing to a senior in one breath: a range, what it depends on, and what would change your mind. Withstand the push for a single number. | The director: "What will this save us? Just give me the number." | Reply, two lines |

**W4. Oneens zijn en feedback geven** (`disagree`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Eerst erkennen, dan jouw kijk*, `speak.words.differ` | Disagree in two sentences: what you understood or share, then your own view, without "ja, maar". | A colleague wants to start with a new form, you want to watch the work first | Take, 20 seconds |
| Werkkennis | *Feedback in vier zinnen*, `speak.words.feedback` | Say feedback aloud in under 40 seconds: situation, behaviour, effect, request. The sentence stays about what you saw. | Your left back is late for the third week in a row | Drill `real` (c01, SBI) |
| Gevorderd | *Vragen of zeggen*, `speak.words.askortell` | Choose for this person and moment: ask, or tell. A question that hides a judgement is worse than either. Switch when it does not work. | Your colleague's A3 jumps straight to a solution, and he presents tomorrow | Drill `real` (w23), then a Take of the other version |
| Expert | *Slecht nieuws in je eerste zin*, `speak.words.badnews` | The news first, then silence. Expect the first reaction and do not soften the news because of it. When one warning sentence helps. | You tell the sponsor that go-live moves by three weeks | Reply, two lines |

### 3.2 `speak.structure`: Structuren

**S1. Antwoord eerst** (`answer`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Je antwoord in de eerste zin*, `speak.structure.first` | Hear the question behind the question, answer it in sentence one, give one reason. | "Will we make Friday, yes or no?" | Take, 15 seconds |
| Werkkennis | *Dertig seconden met PREP*, `speak.structure.prep` | The whole frame: point, reason, example, point. The example must prove the reason, and the end repeats the point. | "Should managers spend most of their time on the floor?" | Drill `prep` (o03) |
| Gevorderd | *Welk raamwerk past?*, `speak.structure.pick` | Choose: PREP for an opinion, STAR for experience, what / so what / now what for news, problem-solution-benefit for a proposal. | Attendance at the client's stand-up drops from ten to four | Drill `frame` (f03), after a match question on choosing |
| Expert | *Twee minuten voor het MT*, `speak.structure.mt` | Situation, complication, question, answer, with the decision you need. Judge when a frame gets in the way, and drop it when they interrupt. | You have two minutes on lead time in the steering group | Drill `frame` with one new frame (`scqa`, see section 5) |

**S2. Uitleggen** (`explain`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Eerst het beeld, dan de term*, `speak.structure.picture` | Start from something the listener knows, and only then name the term. Why your own knowledge gets in the way. | You explain a bottleneck to a friend | Drill `explain` (c02) |
| Werkkennis | *Zestig seconden op de vloer*, `speak.structure.floor` | Tie it to the listener's own work: what it is, where he sees it on his line, what changes for him. | An operator has never heard of takt time | Drill `real` (w02) |
| Gevorderd | *Wat weet hij al?*, `speak.structure.check` | Ask first, then choose the depth. Check understanding by having him apply it, not with "is dat duidelijk?". Notice where the comparison breaks down. | An R&D engineer knows more about statistics than you do | Reply, two lines |
| Expert | *Een keuze uitleggen*, `speak.structure.tradeoff` | Two or three options on the same measures, the price of each, your advice. Fair to the option you do not want. | The plant manager must choose: an extra shift, or a stock before the slow machine | Take, 90 seconds |

**S3. Verhalen met een punt** (`story`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Begin, draai, punt*, `speak.structure.turn` | The three parts of a story, and the turn that makes it one. | What happened on your first day at a client | Drill `story` (st02), then say the point of it in one sentence |
| Werkkennis | *Vertel wat jij deed*, `speak.structure.star` | A true work example with STAR: your own part, and a result someone can check. | "Tell me about a time you had to convince someone without having any say." | Drill `frame` (f02, STAR) |
| Gevorderd | *Eén detail, één punt*, `speak.structure.detail` | Choose the one detail that lets people see it, and cut the rest. Keep the client unrecognisable. Choose between a story and a number. | You want a sceptical team lead to look at rework | Take, 60 seconds, after your own first version |
| Expert | *Een verhaal dat iets in beweging zet*, `speak.structure.move` | Choose the story for this group and this step. Say honestly that one case is not proof. What to do when it falls flat. | The season opens and half the squad is new | Drill `real` (c36, short and with energy) |

**S4. Een korte presentatie** (`present`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Openen, drie punten, sluiten*, `speak.structure.shape` | The shape of a short talk, and the signposts that let people follow ("three things", "the most important one"). | You close a workshop with three actions | Take: read a marked text with signposts |
| Werkkennis | *Van punt naar punt*, `speak.structure.bridge` | Give two minutes yourself: an opening without a run-up, and a linking sentence between points. | A toolbox talk before the shift | Drill `bridge`, then a Take of 90 seconds |
| Gevorderd | *Een voorstel pitchen*, `speak.structure.pitch` | Make people choose: their problem, your solution, what it brings, your question. Decide where questions go. | Operators lose twenty minutes per shift looking for tools | Drill `frame` (f10) |
| Expert | *Als je tijd gehalveerd wordt*, `speak.structure.cut` | Cut live: keep the decision, drop the proof, offer the rest later. Read which part this group needs. | "Sorry, we have three minutes left." You had ten | Take of 90 seconds, then the same in 30 |

### 3.3 `speak.talk`: Gesprek en luisteren

MORE PIES is spread over the first two topics, two or three letters per lesson. The full list with its meaning stays in `pm.lead.listen`.

**T1. Actief luisteren** (`listen`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Eerst stil, dan samenvatten*, `speak.talk.summary` | **S**ilence and **P**araphrasing: let someone finish, then say the content back in one sentence and ask if it is right. The Dutch name LSD in one line. | A supplier sent the wrong parts, and a colleague tells you about it | Drill `listen` (l03) |
| Werkkennis | *Het gevoel teruggeven*, `speak.talk.feeling` | **R**eflecting and **E**mpathy: hear what it does to someone, not only what happened. Name it carefully, so that he can correct you. | An operator: "Another project. In a year you'll be gone." | Reply, two lines |
| Gevorderd | *De zorg achter het bezwaar*, `speak.talk.worry` | **M**ood and **I**nquiry: read how the talk stands, then choose: content, feeling, or the worry underneath. When not to dig. | A planner: "We have no time for improvement, with all these outages." | Reply, three lines |
| Expert | *Luisteren naar een hele groep*, `speak.talk.room` | Notice who says nothing and what nobody says. Draw someone in without exposing him. **E**xperience: one sentence of your own as a bridge, then hand it back. | A silent dressing room after a 4-0 defeat | Take: your opening question and the sentence that follows the silence |

**T2. Doorvragen** (`ask`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Vragen die openen*, `speak.talk.open` | **O**pen and closed questions, and the fake question that already holds your answer. | "Don't you think the board should be updated daily?" | Take: say three closed questions again as open ones |
| Werkkennis | *Haak in op zijn woorden*, `speak.talk.hook` | Build your next question from something he just said, not from your list. | Someone started last month at a company that builds wind farms | Drill `followUp` (u02) |
| Gevorderd | *Van breed naar precies*, `speak.talk.funnel` | Choose the order: broad, then precise, then check. Choose the aim: a question to find out, or a question to make him think. | A pile of half-finished panels next to station 4 | Drill `real` (w05), then a Take with the coaching version |
| Expert | *Een lastige vraag naar boven*, `speak.talk.upward` | Ask what nobody asks: say why you ask, ask one thing, and let the silence stand. Accept that he may not answer. | You ask the sponsor why the previous project stopped | Reply, two lines |

**T3. Contact maken** (`contact`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Een eerste zin*, `speak.talk.opener` | Small talk is a greeting, not an information round. Openers from what you both see. One detail about yourself, one question back. | At the coffee machine with someone you hardly know | Drill `smalltalk` (s01) |
| Werkkennis | *Doorpraten en netjes stoppen*, `speak.talk.exit` | Leave a hook the other can use, pick up his, and close with one friendly sentence. | A client dinner, next to the plant manager | Drill `smalltalk` (s02), then a Take of your closing sentence |
| Gevorderd | *Op de vloer en bij de directie*, `speak.talk.floor` | Adapt to the place: noise, someone's hands are busy, who approaches whom, how long. Curious without being nosy, and without playing a part. | Your first day at a new client, with an operator at her machine | Drill `real` (w22) |
| Expert | *Van praatje naar werk*, `speak.talk.business` | Make the step to business openly, or choose not to today. Feel when closeness becomes a tactic. | At a reception a client mentions a problem that you could solve | Reply, two lines. Extra for who has a coach key: the conversation partner |

**T4. Spanning in een gesprek** (`tension`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Ja, en*, `speak.talk.yesand` | What "ja, maar" does. "Ja, en" means: I take your idea seriously, not: I agree. | A teammate has a wild idea for training | Drill `yesAnd` |
| Werkkennis | *Voortbouwen op een idee van de vloer*, `speak.talk.build` | Take the useful part of a real idea, add to it, and only then name the problem. | An operator wants to put all tools on one trolley | Reply, two lines |
| Gevorderd | *De spanning laten zakken*, `speak.talk.cool` | Choose what this moment needs: slow down, name what you hear, return to the shared aim, or take a break. Where calming down stops: threats, or someone who can get hurt. | Two department heads blame each other in your workshop | Reply, three lines (new scene, close to w33) |
| Expert | *De groep terugbrengen*, `speak.talk.steer` | Interrupt without anyone losing face: honour the point, park it, name the question. Weigh whether the side track is the real subject. | The dressing room has argued for twenty minutes about the colour of the kit | Drill `real` (c08, "one sentence") |

### 3.4 `speak.pressure`: Onder druk

**P1. Zenuwen en kalmte** (`nerves`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Ze zien het minder dan jij denkt*, `speak.pressure.visible` | Your nerves are louder inside than outside. Nerves are normal and need not go away first. | Your first update in front of the MT | Take: record it, guess how nervous it sounds, then listen |
| Werkkennis | *Je eerste dertig seconden*, `speak.pressure.start` | A fixed start: stand still, breathe out, look at one person, say the sentence you prepared. | You open a workshop for eight planners who are older than you | Drill `pause`, then a Take of your own opening |
| Gevorderd | *Als je de draad kwijt bent*, `speak.pressure.blank` | Choose a way back: a pause, repeat your last point, go to your core sentence, or say it openly. Which one suits which room. | Halfway through your steering group update, your head is empty | Take: stop on purpose halfway and come back |
| Expert | *Een dag met drie grote momenten*, `speak.pressure.longday` | Divide your attention: what you prepare word for word, what you leave loose, and how you put a bad one behind you before the next. | MT in the morning, a client at noon, a team talk in the evening | Take: three openings after each other |

**P2. Snel denken** (`quick`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Begin met je keuze*, `speak.pressure.choice` | The first words are the answer, then one reason. Good enough now beats perfect too late. | "Describe your work in one sentence." | Drill `rapid` |
| Werkkennis | *Drie seconden, dan een zin*, `speak.pressure.holding` | Buy time honestly: a short silence, or the core of the question in your own words. No empty praise ("goede vraag"). | "And what does our consultant think?" | Reply, three lines; the app shows how long you waited |
| Gevorderd | *Een kapstok in vijf seconden*, `speak.pressure.hanger` | Choose a frame on the spot, and leave it when it does not fit. Link to S1. | Someone interviews you about something you know nothing about | Drill `expert` |
| Expert | *“Zeg jij ook even iets”*, `speak.pressure.impromptu` | A short speech out of nowhere: one person, one moment, one wish. Weigh whether the moment is yours, and stop on time. | The end-of-season party, or a client's farewell drinks | Take, 60 seconds, without preparation time |

**P3. Onderbrekingen en lastige vragen** (`hard`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Erken, antwoord, check*, `speak.pressure.abc` | Three steps for one direct interruption. | "Sorry, just give me the number. Did it get faster or not?" | Drill `pressure` (p01) |
| Werkkennis | *Je zin afmaken*, `speak.pressure.floor` | Keep the floor with one calm sentence, or give it away on purpose and take it back. | The operations manager interrupts you for the third time | Drill `real` (w21) |
| Gevorderd | *Een vraag met een addertje*, `speak.pressure.loaded` | Hear the assumption in a loaded question. Name it, answer the fair part, and choose whether to go on. Do not dodge: listeners may miss it, but you owe them an answer. | "How old are you? Have you ever run a warehouse yourself?" | Drill `pressure` (p10), then a Reply with a new question |
| Expert | *“Dat weet ik niet” in een volle zaal*, `speak.pressure.dontknow` | Three critical questions in a row. Keep apart what you know, what you think and what you do not know. See when the question is really about trust. | An expert at the client takes your analysis apart | Reply, three lines |

**P4. Je standpunt verdedigen** (`defend`)

| Level | Lesson, id | Teaches, on top of the level below | Example situation | Out loud |
|---|---|---|---|---|
| Basis | *Bewering, reden, bewijs*, `speak.pressure.claim` | Tell an opinion from a reason and from evidence. What counts as evidence for this listener. (PREP is about order; this is about what carries the point.) | You think the daily start should stay at ten minutes | Take, 30 seconds |
| Werkkennis | *De andere kant het woord geven*, `speak.pressure.both` | Argue the opposite so well that its supporter would nod. Find the weakest spot in your own case. | For and against managers being on the floor | Drill `debate` (o03) |
| Gevorderd | *Geef een punt toe*, `speak.pressure.concede` | Choose which objection you grant and which you answer. Naming an objection without answering it weakens your case. | "We moved the stations last year, and that failed." | Reply, two lines |
| Expert | *Buigen of blijven*, `speak.pressure.yield` | Decide beforehand what would change your mind. Move a senior without beating him in public. Give in aloud without shrinking. | A regional manager wants a finding out of your report | Reply, three lines |

### 3.5 Level checks for the reviewer

- **W1 Basis and S1 Basis.** W1 is about *having* one message. S1 is about answering a *question*. No shared examples.
- **W2 Gevorderd and P4 Gevorderd.** W2 holds a *boundary* (you need no proof for a no). P4 defends a *view* (you do).
- **W3 Expert and P3 Expert.** W3 is one uncertain number, said well. P3 is a series of hostile questions.
- **W4 Expert and S1 Expert.** W4 is news that hurts, and the reaction to it. S1 is an ordinary update with a decision.
- **P1 and `speak.voice.calm`.** Breathing and what tension does to your voice stay in `speak.voice.calm`. P1 gives one line and a link.
- **The thinnest topic is T3 Contact maken.** If its Expert level turns into tricks for being liked, merge it into Gevorderd and tell Merijn.

### 3.6 Overlap with other modules

| Subject | Stays there | Speaking adds |
|---|---|---|
| Feedback | `pm.lead.feedback`: SBI explained, timing, upward, receiving. `pm.lead.candor`. `perf.conversation` topic `feedback`: feedback on results, with a team and its numbers | W4 Werkkennis: say it in four sentences within 40 seconds. No numbers from a board |
| Asking or telling | `pm.lead.situational`: which style for which person | W4 Gevorderd: the sentence for both, and switching halfway |
| Difficult conversations | `pm.lead.difficult`: preparing, the third story, closing with an agreement. `perf.conversation.stuck`: a talk about a number that gets stuck | T4: one tense minute in a group |
| Holding people to agreements | `perf.conversation` topic `hold`, all four levels | Nothing. W2 is about your own request and your own boundary. One link |
| Assertive, saying no | `pm.negotiate.assert` (theory, writing rules), `pm.negotiate.no` (yes-no-yes, trade), `pm.intake.no` | W2: the sentence aloud, and what you say when he pushes a second time |
| Disagreeing with a senior | `pm.negotiate.senior`: fact, view, request; when to stop; escalating | P4 Expert: the exchange itself in three turns, and giving in aloud |
| Negotiating | `pm.negotiate`, all of it, also pressure tactics | Nothing. No price, offer or concession scenes in Speaking |
| MORE PIES | `pm.lead.listen` (the letters, wait three seconds), `pm.intake.firsttalk`, `pm.outside.jargon` | T1 and T2: two or three letters at a time, spoken as an answer to someone |
| Hedges, sounding sure | `pm.outside.stakeholders` (hedge the forecast, not the facts), `pm.negotiate.assert`, `pm.lead.self` | W3: hearing your own words, replacing them, and choosing on purpose |
| Conclusion first, Minto | `pm.outside.stakeholders`, and intake for written pieces | S1: spoken, within 30 seconds or two minutes |
| Bad news, status | `pm.run.status` (four parts, early) | W4 Expert: the first sentence, the silence, the first reaction |
| Not knowing | `pm.stuck.buytime` (know, think, do not know) | P3 Expert: under three questions in a row |
| Translating jargon | `pm.outside.jargon` (from expert to sponsor) | S2: from you to someone who does not know it |
| Leading a meeting or workshop | `pm.formats` (agenda, roles, deciding, dominant voices) | T4 Expert: the one sentence that brings a group back. S4: your own two minutes |
| Nerves | `pm.lead.self` (nerves as energy, recovering within 24 hours), `speak.voice.calm` (breath) | P1: what others notice, the first 30 seconds, a blank, the next moment on the same day |

## 4. Where each drill goes

Every drill keeps its id, its home module, its history, level, mastery and personal bests. A round started from a lesson counts as a normal round. Nothing is moved in the stored data, so nothing can be lost.

| Drill | Home module (as built) | Lesson that introduces it | Also used in |
|---|---|---|---|
| `real` Echte situaties | Wat je zegt | `speak.words.ask` | `leaveout`, `feedback`, `askortell` in Wat je zegt; `floor` and `move` in Structuren; `funnel`, `floor`, `steer` in Gesprek; `floor` in Onder druk |
| `minute` Eén minuut | Hoe je het zegt | `speak.words.trim` | a link from `speak.voice.pace` |
| `pause` Pauze, geen eh | Hoe je het zegt | `speak.pressure.start` | a link from `speak.voice.pause` |
| `prep` PREP | Structuren | `speak.structure.prep` | |
| `frame` Spreekstructuren | Structuren | `speak.structure.pick` | `star`, `pitch`, `mt` |
| `explain` Leg het uit | Structuren | `speak.structure.picture` | |
| `story` Verhalenketting | Structuren | `speak.structure.turn` | |
| `bridge` Woordbrug | Structuren | `speak.structure.bridge` | |
| `listen` Luister en antwoord | Gesprek en luisteren | `speak.talk.summary` | |
| `followUp` Doorvragen | Gesprek en luisteren | `speak.talk.hook` | |
| `smalltalk` | Gesprek en luisteren | `speak.talk.opener` | `speak.talk.exit` |
| `yesAnd` Ja, en… | Gesprek en luisteren | `speak.talk.yesand` | |
| `rapid` Snelvuur | Onder druk | `speak.pressure.choice` | |
| `expert` Expertinterview | Onder druk | `speak.pressure.hanger` | |
| `pressure` Onder druk | Onder druk | `speak.pressure.abc` | `speak.pressure.loaded` |
| `debate` Debat | Onder druk | `speak.pressure.both` | |
| `boss` Eindbaas (a check, not in `DRILLS`) | Speaking home | none; stays where it is | |

- `minute` and `pause` belong to the voice module, which is live. They are introduced in a new lesson, so no finished lesson changes. The two links are lines of text without a new question.
- The conversation partner stays an extra on the home, because it needs a coach key.
- The test "speaking modules: drill progress and medals survive" (`tests/progresskeep.test.js`) already exists. Add one case: a drill round started from a lesson leaves older rounds and medals untouched.

## 5. What the app needs

Kept as small as possible. A Take and all the tap questions already exist, and so does the situation screen with two objections ("They push back"). It is optional in Speaking lessons; use it where a lesson has no Reply.

| # | Addition | Why | Needed first by | Size |
|---|---|---|---|---|
| 1 | **A lesson part starts a drill** (`drill: { id, promptId }`). It opens the normal round with that prompt and returns to the part. Done after a round, or "I said it out loud". `challengePrompt` in `src/core/share.js` already rebuilds a prompt from an id; I ran it for all 16 drills with prompts named here, and each one came back | 30 of the 64 lessons use it | Wat je zegt | Small to medium. Review by opus: shared round code |
| 2 | **Reply**: a new voice kind with 1 to 3 lines from the other person. The line is on the screen, with a button to hear it. Tap, answer, next line. One recording, no speech recognition. It shows the seconds before you started | 16 lessons use it; it is what Projects does not have | Wat je zegt | Medium. Review by opus: microphone code. The phone voice must stop before recording starts, or it is measured as your own voice |
| 3 | **Self-check items**: about three new ones per module on the fixed list (for example "Did you stop after your request?") | The existing list is about the voice only | each module | Small |
| 4 | **Validator**: every Speaking lesson has at least one part done out loud (voice or drill), the same in nl and en | Today this is checked for `speak.voice` only | Wat je zegt | Small |
| 5 | **"Say it" button** on a Speaking lesson starts that lesson's own drill, or is left out | Today it always starts an `explain` round, so 64 lessons would push up the mastery of that one drill | Wat je zegt | Small |
| 6 | **A list of weakening words** next to the filler list, counted in drills that have a transcript | W3. Lessons do without it: he counts by ear | Wat je zegt, may come later | Small. "Even", "gewoon" and "toch" are often harmless, so show them as "look at these", never as mistakes |
| 7 | **Extra frames** for the `frame` drill (question 4) | S1 Expert needs `scqa` | Structuren | Small for four, medium for all fifteen. Plan: `docs/superpowers/plans/2026-11-12-v17-speaking-formats.md` |
| 8 | **Spoken module check for gold** (question 5) | Decided on 10 Dec, not found in the code | any module | Medium. Review by opus: medals. A medal already earned never drops |

**Not needed:** new recognition, a server, a model that judges his answer, films, a new screen, a database change.

**Security and privacy.** Voice parts and Reply keep the audio in memory and only log numbers, as now. Lines from the other person come from the lesson files, never from stored data, and are drawn as text. A drill may send audio to the browser's recogniser when the phone has none of its own. A lesson part that starts a drill says so in one line, because the lessons next to it promise the opposite.

**Android.** Chrome on Android cannot record and recognise at the same time on every phone. So a drill may give a transcript but no recording, and a Take gives a recording but no transcript. That is why lessons with a drill often add a short Take.

**Pictures.** None are required. A static figure may help in S1 (four frames side by side) and T1 (the eight letters). Paintings are asked for as usual, and nothing waits on them.

## 6. Sources, and how strong they are

**How I checked.** On 23 Dec I looked sources up by web search and mostly saw abstracts or summaries, not full papers. Before a lesson relies on a claim, the writer opens the source itself.

- **A** studied well · **B** some studies, or mixed results · **C** craft: respected practice, little or no testing
- **[seen]** abstract or summary found on 23 Dec · **[in app]** already cited in a live lesson · **[check]** from memory or only second-hand; look it up before use

| Topic | Source | Strength and caution |
|---|---|---|
| W1 Kort en helder | Minto, *The Pyramid Principle* [in app] | C. No good test found that shorter is always better; say so |
| W2 Assertief | Speed, Goldstein and Goldfried (2018), review of assertiveness training [seen]. Ames and Flynn (2007); Ames and Wazlawek (2014) [in app]. Repeating calmly: Manuel Smith, *When I Say No, I Feel Guilty* (1975) [check the book]. Pfeffer, *7 Rules of Power* (2022) [in app] | B. The training research is mainly about people with anxiety or other complaints, not consultants. Smith and the four sentence rules are C. Pfeffer's book does not contain those four rules; the app already says so. "Show up in powerful fashion" is the closest rule |
| W3 Verzwakkende woorden | Hosman (1989): hedges and hesitations lower how authoritative a speaker seems [seen]. Erickson and others (1978) [in app]. Gaertig and Simmons (2018), 11 studies: people do not dislike uncertain advice as such; confident wording helps, false certainty is not needed [seen]. Van der Bles and others (2020), 5 experiments: numbers with a range cost little trust, vague words a bit more [seen; result per format second-hand, check] | B. Mostly English texts and students or online panels. Nothing found on Dutch words like "even" [check]. Do not claim that every hedge harms |
| W4 Oneens, feedback, slecht nieuws | Yeomans and others (2020), conversational receptiveness: showing that you take the other view seriously made people better liked as partners and more persuasive [seen; which words exactly: check]. SBI: Center for Creative Leadership [in app]. Kluger and DeNisi (1996): feedback helps on average, but in over a third of cases performance fell [seen]. Manning and Amare (2017): most people prefer bad news with little run-up [seen, press reports] | B for the first and third. SBI is C. The bad news study asked 145 people about imagined cases. Yeomans also makes W3 Gevorderd fair: some softening helps when you disagree [check] |
| S1 Antwoord eerst | Minto: situation, complication, question [in app]. PREP, STAR and what / so what / now what: see the plan of 12 Nov | C. Useful order, no proof that one frame beats another |
| S2 Uitleggen | Newton (1990), Stanford thesis: people who tapped a song expected half to be recognised; it was 3 of 120 [seen, second-hand]. Rozenblit and Keil (2002), illusion of explanatory depth [seen]. Teach-back in health care [seen] | B. Newton's thesis is cited under two titles; use "The rocky road from actions to intentions" [check]. A 2026 review of 18 trials found no clear gain in knowledge from teach-back, very low certainty. So present it as a check, not as a guarantee |
| S3 Verhalen | Zebregs and others (2015): numbers work more on beliefs, stories more on intention [seen; authors: check]. A 2022 meta-analysis over 50 studies found no difference between them [seen]. Story spine: Kenn Adams, not Pixar (plan of 12 Nov) | B, mixed, mostly health messages. Never write "stories are 22 times more memorable" |
| S4 Presenteren | Titsworth (2001, 2004): spoken signposts in lectures lead to better notes and learning [seen]. Menzel and Carrell (1994), 119 students: rehearsing aloud and for people goes together with better speeches [seen] | B. Students in lecture rooms. Menzel is a correlation: good students also practise more |
| T1 Luisteren | Rogers and Farson (1957) [in app]. Weger and others (2014), 115 students: paraphrasing made people feel more understood; they did not like the talk more than when they got advice [seen]. Bavelas, Coates and Johnson (2000): people tell their story worse to a distracted listener [seen]. MORE PIES: FBI crisis negotiators [seen, second-hand] | B. The letters differ per source: the older version has *minimal encouragers* and *I-messages* where the app has *mood* and *inquiry*. Keep the app's version and say in one line that others exist. LSD: a Dutch training term, no origin found |
| T2 Doorvragen | Huang and others (2017): people who ask more follow-up questions are liked more [seen]. Schein, *Humble Inquiry* [in app through `pm.consult.humble`] | B. The dating part was criticised (Kluger and Malloy, 2019) and defended by the authors. A shared author of this paper and of Yeomans (2020), Francesca Gino, had other papers retracted over data concerns, which she denies having caused. I found nothing about these two; check both before naming them [check]. Funnel: C |
| T3 Contact maken | Methot and others (2021), 151 workers over 15 days: small talk lifts mood and helpfulness, and also distracts [seen] | B. One study. The openers themselves are C |
| T4 Spanning | "Yes, and" comes from improvisation theatre. Felsman and others (2020): twenty minutes of improv raised comfort with uncertainty a little more than ordinary talk [seen]. Lieberman and others (2007) on putting feelings into words [in app] | C. Improv: an earlier poster by the same group found no such effect. Lieberman had people label *pictures*. I found no test showing that naming someone else's anger calms him. Say "many negotiators do this" |
| P1 Zenuwen | Savitsky and Gilovich (2003): speakers overrate how visible their nerves are, and knowing that helps [seen, second-hand]. Ebrahimi and others (2019), meta-analysis of treatments for fear of public speaking [seen]. Brooks (2014), "I am excited" [in app] | B. **New:** a direct replication (Poynter and Pasqualini, 2025) found that people *felt* more excited, but observers saw no better speeches [seen]. Speaking will not promise better performance from this |
| P2 Snel denken | Abrahams, *Think Faster, Talk Smarter* (2023) [check] | C. Improv finding as in T4 |
| P3 Lastige vragen | Rogers and Norton (2011): listeners often miss it when a speaker answers another question, and still like him [seen]. Acknowledge-bridge-message comes from media training, origin unknown | B for the finding, C for the technique. The lesson uses it as a warning, not as a trick. I found no test of what works best when you are interrupted |
| P4 Verdedigen | O'Keefe (1999), 107 studies: naming the counterargument *and answering it* persuades better than one side only; naming it without an answer does worse [seen] | A for the average, but effects are small and mostly about written messages. When to give in is C |

**Not used:** power poses, "93 percent is body language", "the limbic brain decides", and numbers without a source.

**Side finding for a live lesson.** `pm.lead.self`, part "Zenuwen als energie", says that saying "ik heb er zin in" improves performance, and names Brooks (2014). It needs one sentence about the 2025 replication. That is separate work.

## 7. Order, size and questions

| Step | What | Size in agent runs (estimate) |
|---|---|---|
| 0 | App: items 1 to 5 of section 5, with review | 3 to 4 |
| 1 | **Wat je zegt.** Closest to his goal. Topic W2 first; he tries it on his phone; then the other three topics and the bank | about 10 |
| 2 | **Structuren.** Onder druk leans on its frames. Plus the extra frames | about 10, plus 1 to 2 |
| 3 | **Onder druk** | about 10 |
| 4 | **Gesprek en luisteren.** Last, because `pm.lead.listen` already covers most of the knowledge | about 10 |
| any | Spoken check for gold (question 5) | 2 |

Together about 45 runs. The ten per module are eight for the topics (write and review) and two for the bank. The numbers follow the estimate in the design of 10 Dec and are not measured. The design had Onder druk second; I moved Structuren ahead of it because P2 Gevorderd uses frames that S1 teaches.

Per module: 16 lessons of 4 or 5 parts, level openers, an intro, and a bank of about 40 items. The bank has tap questions only, no lesson question, at most 20 percent `variant:`, and no calculations. The index moves topics from `comingTopics` to `topics` one at a time, as in the pilot.

### Questions for Merijn

**1. Which module do you want first?**
- A. Wat je zegt: short, assertive, no weakening words, disagreeing. **(recommended)**
- B. Onder druk: nerves, thinking fast, interruptions, defending your view.
- C. Structuren: answer first, explaining, stories, a short talk.
- D. Gesprek en luisteren: listening, asking on, small talk, tension.

**2. Projects already explains some of this, such as how to give feedback and how to say no. What should a Speaking lesson do with that?**
- A. One short reminder with a link, then practise saying it. **(recommended)**
- B. Explain it again in full, so that you never need the other lesson.
- C. No reminder, only practice.

**3. How many example situations should be about your team as captain, instead of about work?**
- A. About one in four. **(recommended)**
- B. About half.
- C. Almost none; keep it to work.

**4. The app has a drill with seven ways to build an answer, such as PREP and STAR. There is an older plan to add fifteen more. How many do you want?**
- A. Four that the new lessons use: for an MT update, for choosing between two options, for bad news, and for a loaded question. **(recommended)**
- B. All fifteen.
- C. Only the one for an MT update.

**5. On 10 December you chose that a gold medal in a Speaking module needs two things: the practice test and one spoken recording that you judge yourself. The recording is not built yet. What now?**
- A. Build it together with the first new module, for all Speaking modules. Medals you already have stay. **(recommended)**
- B. First finish all four modules, then build it.
- C. Drop it: the practice test alone is enough for gold.

## 8. Still unsure

- Whether every drill comes back to the lesson cleanly after its round. Fixing the prompt works (section 5), but the way back is not built or tested.
- How a spoken line sounds with the Dutch voice on his phone. The text on the screen always works.
- Whether counting your own weakening words by ear is accurate enough to be useful. Try it in the first topic.
- The items marked [check] in section 6.
