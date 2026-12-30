export default {
 "lessons": [
  {
   "id": "perf.conversation.purpose",
   "gist": "Know which talk you are in, and keep fact, explanation and judgement apart.",
   "title": "A conversation about a number",
   "pre": [
    {
     "q": "A team leader says to a technician: “You’re behind again.” What is the first problem with that sentence?",
     "options": [
      "It is too short and too blunt for a talk about orders",
      "It mixes what happened with what the team leader thinks of it",
      "It should have been an e-mail, so the technician could think it over",
      "It comes too late, since you see someone falling behind halfway through"
     ],
     "answer": "It mixes what happened with what the team leader thinks of it",
     "why": "The technician hears a judgement and does not even know which number it is about. Length, e-mail or timing would not fix that."
    }
   ],
   "parts": [
    {
     "id": "kinds",
     "title": "Four kinds of talk",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. The people you talk to do not work for you.\n\nA conversation about a number can be four things: hearing how it stands, improving a result, judging a person, or helping someone learn.",
      "Hearing how it stands: “How far along are you?” Improving a result: “What held the orders up?” Judging is a verdict on the person himself, often with consequences for his job or pay. Helping someone learn: “What would you do differently next time?”\n\nJudging is his manager’s task, not yours."
     ],
     "why": [
      "Someone who does not know what kind of talk this is assumes the worst. Then he chooses his words carefully and you hear less.",
      "Each talk asks something different of the other person: a status, an explanation, taking a verdict or thinking. Say which of the four it is, and he knows what to do."
     ],
     "simpler": [
      "Think of a visit to the doctor. A check-up, a complaint and a medical test feel very different, even in the same chair. If you do not know which it is, you keep quiet.",
      "Think of sport. Asking for the score, improving a drill, judging a player and teaching someone are four kinds of attention. A coach who mixes them up confuses the players."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "split",
     "title": "Fact, explanation, judgement",
     "teach": [
      "Keep three things apart. The fact is what the number says, for example “7 of the 10 orders left on the planned day”. The explanation is what you think is behind it. The judgement is what you think of it.",
      "• You can check a fact together.\n• An explanation is a guess: you still have to check it, so ask about it.\n• A judgement is your opinion about good or bad.\n\nIn the talk, say the fact first."
     ],
     "why": [
      "The other person may agree with a number and not with your explanation. Mix them, and he rejects the whole story at once.",
      "Nobody needs to defend himself against a fact: it is in the system. Start with your opinion and the talk is about you and him."
     ],
     "simpler": [
      "Think of a wet floor. That the floor is wet, you see. That the tap leaks, you suspect. That someone is careless, you think. Only the first can be checked together at once.",
      "Think of a referee looking at where the ball landed. That can be seen again on the footage. Why the player hit it like that, he does not know. Whether it was a bad move is his opinion."
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.purpose.split",
      "after": 1
     }
    },
    {
     "id": "mix",
     "title": "What goes wrong when mixing",
     "teach": [
      "Suppose you tell crew lead Ron “You plan badly”, while you have only seen a number. That is a judgement with an explanation inside. Ron starts defending himself or goes quiet. Either way you do not hear what is going on.",
      "It also goes wrong when you mix two kinds of talk. If you ask how it stands and add a verdict, the next status is often made to look better than it is.\n\nSo choose the kind of talk beforehand, and say it."
     ],
     "why": [
      "Someone who feels attacked protects himself. That takes attention that would otherwise go to the work.",
      "People soon notice what happens after an honest answer. If criticism follows, you can expect a more careful answer next time."
     ],
     "simpler": [
      "Think of a friend who asks how your weekend was and then says you spent it wrongly. Next time you just say it was fine.",
      "Think of a child who owns up to a broken glass and is punished at once. Next time the pieces quietly go under the sofa. What you do after an honest answer decides the next answer."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "example",
     "title": "Example: “You’re behind again”",
     "example": {
      "kind": "worked",
      "text": "This example is made up. You help a factory that makes kitchen cabinets. At the daily board you catch yourself about to tell crew lead Ron: “You’re behind again.” Take that sentence apart. The table shows what you can say for each kind.\n\nFact: last week 7 of the 10 orders left on the planned day.\nExplanation: the sheet material arrives too late.\nJudgement: Ron plans badly.\n\nThe word “again” sounds like a verdict on Ron, and “behind” does not say by how much.\n\nBefore you talk to Ron you checked that 7 of the 10 orders on time is not a normal week. How you do that comes in the next lesson.\n\nWhich kind of talk is this? You want to improve the result, not judge Ron. Then it sounds like this: “Ron, last week 7 of the 10 orders left on the planned day. I want to look with you at what held up the other 3. Do you have ten minutes now?”",
      "split": "Before you talk to Ron you checked"
     },
     "pictures": [
      {
       "id": "perf.conversation.purpose.split",
       "alt": "Table with three rows: fact, explanation and judgement, each with a matching sentence."
      }
     ],
     "ask": [
      "r3",
      "c1"
     ]
    }
   ],
   "said": "What you hear in projects: “Hang on, is this an update or are we going to solve something?”",
   "recall": [
    {
     "q": "You only want to know from a work planner how things stand with his files. Which sentence fits that talk?",
     "options": [
      "“Quick one: why are you still so far behind with those files?”",
      "“Quick one: how many of your files are already finished today?”",
      "“Quick one: what would you still like to learn with these files?”",
      "“Quick one: do you think yourself that you finish enough files?”"
     ],
     "answer": "“Quick one: how many of your files are already finished today?”",
     "why": "With “why are you still so far behind” he starts defending himself, with “what would you still like to learn” he thinks something is wrong with his work, and with “do you think yourself” he feels judged. Only the question about the count asks for a status."
    },
    {
     "q": "You are preparing a talk. Which of these sentences are facts you can check together? Choose all that apply.",
     "kind": "all",
     "options": [
      "The orders are late because of the sheet material",
      "On Tuesday line 3 stood still for four hours",
      "Of the 20 pallets, 16 left on time",
      "That crew does not take the orders seriously enough",
      "On Thursday the changeover took 50 minutes"
     ],
     "answers": [
      "On Tuesday line 3 stood still for four hours",
      "Of the 20 pallets, 16 left on time",
      "On Thursday the changeover took 50 minutes"
     ],
     "why": "A fact can be looked up. “Because of the sheet material” is an explanation nobody has checked yet, and “does not take the orders seriously enough” is a judgement. State those as facts and the other person will fight them."
    },
    {
     "q": "Every morning you ask a colleague how his work stands, and after each answer you say what you think of it. What will probably happen to his answers?",
     "options": [
      "They get shorter and more honest, since people know what matters to you",
      "They stay the same, as long as your verdict sounds calm",
      "They become more careful, and you only hear bad news much later",
      "They get longer and more honest, since people notice that you listen well"
     ],
     "answer": "They become more careful, and you only hear bad news much later",
     "why": "Someone who gets a verdict after his answer starts covering himself. A friendly verdict is still a verdict."
    },
    {
     "q": "A colleague saw that 3 of the 8 boxes left without a label. Which sentence keeps fact and judgement apart?",
     "options": [
      "“You are doing your best, but the labels on the boxes are not quite going well yet.”",
      "“Boxes left without a label again today, can you watch out for that?”",
      "“It looks as if the instruction was not read, because labels are missing.”",
      "“Today 3 of the 8 boxes left without a label. Do you know how that happened?”"
     ],
     "answer": "“Today 3 of the 8 boxes left without a label. Do you know how that happened?”",
     "why": "“Not quite going well” is a verdict without a number. “Again” turns it into a reproach. “Not read” is an explanation the other person first has to deny. The right sentence names the number and asks about it."
    }
   ],
   "practice": [
    {
     "q": "Match each sentence to the kind of talk it belongs to.",
     "kind": "match",
     "pairs": [
      [
       "Hearing how it stands",
       "“Is the new crane up yet?”"
      ],
      [
       "Improving a result",
       "“What did the delivery get stuck on?”"
      ],
      [
       "Judging a person",
       "“You haven’t been good enough this quarter.”"
      ],
      [
       "Helping someone learn",
       "“How would you tackle that measurement now?”"
      ]
     ],
     "why": "A status is a short question, improving looks for what held it up, judging is a verdict on the person, and learning starts from his own approach."
    },
    {
     "q": "You and planner Ron look at the ten jobs he scheduled for last week. He asks: “Just say it: do you think I plan badly?” What do you say?",
     "options": [
      "“I don’t know. I saw 7 of 10 on time and want to understand the rest.”",
      "“No no, you are doing fine, it was simply a tricky week for everyone.”",
      "“A bit, yes, but with a better schedule we can solve that.”",
      "“I don’t want to discuss your planning now, let us move on.”"
     ],
     "answer": "“I don’t know. I saw 7 of 10 on time and want to understand the rest.”",
     "why": "With “you are doing fine” Ron thinks there is nothing to discuss. With “a bit, yes” he starts defending his planning. Say you don’t want to discuss it now and he suspects you do have a verdict and are holding it back. The honest answer brings him back to the work."
    }
   ],
   "situation": {
    "scene": "Now you are not the consultant: you are captain of your own hockey team. Bram has missed three of the last six training sessions. The coach tells you: “Tell him he just can’t be bothered.” After the match you are standing next to Bram.",
    "ask": "What do you say to Bram?",
    "model": "“Bram, have you got a moment? You missed three of the last six training sessions. I’d like to know what’s going on, and which sessions you can make. What’s getting in the way?” Then I keep quiet and let him talk. I do not use the coach’s words: that is a judgement, and I do not know the reason yet.",
    "rubric": [
     "Names the fact: three of the last six sessions missed",
     "Leaves the coach’s judgement out",
     "Asks what is going on instead of filling in an explanation"
    ],
    "pushback": {
     "lines": [
      "Did the coach send you?",
      "Others miss training too. Why do I get this talk?"
     ],
     "model": "He brought it up, that’s true. But I’m asking for myself too: you missed three out of six and we miss you out there. I talk to the others as well when they’re away a lot. What’s going on with you, and which sessions can you make?",
     "rubric": [
      "Is honest about the coach, but does not repeat his judgement",
      "Stays with the number of missed sessions",
      "Asks what does work"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds the difference between a fact, an explanation and a judgement, using one number as an example.",
   "terms": [
    {
     "term": "Fact",
     "def": "What you can check together, such as “7 of the 10 orders left on the planned day”."
    },
    {
     "term": "Explanation",
     "def": "What you suspect is behind it; you only know once you have checked."
    },
    {
     "term": "Judgement",
     "def": "Your opinion about good or bad, often about the person."
    }
   ]
  },
  {
   "id": "perf.conversation.dialogue",
   "gist": "A performance conversation has three steps: facts, cause, commitment; do not jump from a red number to “try harder”.",
   "title": "Facts, cause, commitment",
   "pre": [
    {
     "q": "A team’s weekly number went red, below its target on the board. What should the first question in a good performance review be about?",
     "options": [
      "Who is responsible for the number and why it was missed",
      "How fast the team can get the number back to green",
      "Why nobody saw the drop coming in the weeks before",
      "What the data shows: a real change or a normal week"
     ],
     "answer": "What the data shows: a real change or a normal week",
     "why": "Agree on the facts first. Discussing causes or blame before you know whether anything really changed wastes the meeting."
    }
   ],
   "parts": [
    {
     "id": "facts",
     "title": "Facts first",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. You help with the weekly talk; nobody there works for you.\n\nA performance conversation is a short, regular talk about the numbers with whoever owns them. It has three steps: facts, cause, commitment.",
      "Facts first. What does the number show? Over which period, against which target? Is it a real change or a normal week? A chart with limits shows you (the lesson “Signals and noise in the review”). If there is a signal, first check that the count is right.\n\nIf the data is disputed, fix the data first, or the meeting turns into an argument about the data."
     ],
     "why": [
      "Without a fixed order a meeting jumps from a red number to “try harder”. Then nothing changes in the work.",
      "Talking about a cause makes little sense until it is clear that something has changed. Otherwise someone hunts for an explanation of plain chance."
     ],
     "simpler": [
      "Think of a flat tyre. You first check that it really is flat, then where the hole is, and then agree who patches it. Patching without looking does not help.",
      "Think of bathroom scales. One heavier day says little, because it goes up and down. Only when it falls outside the usual do you wonder what is different. A chart with limits works the same way."
     ],
     "pictures": [
      {
       "id": "perf.conversation.dialogue.flow",
       "alt": "Flow with three steps: facts, cause and commitment, each with a question you can ask."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "owner",
     "title": "The owner speaks first",
     "teach": [
      "After the facts comes the cause. Let the owner of the number speak first and speak last yourself. Ask an open question, one that can’t be answered with yes or no: “What happened in the weeks that went well?” “Where did the jobs get stuck?”",
      "If the answer is short, wait a moment. Then ask on from his own words: “You say the material was late. For which jobs?” Go and look if you can.\n\nDo not answer your own question, even if you think you already know the cause."
     ],
     "why": [
      "The person doing the work sees what you do not. Speak first, and he reacts to your idea instead of telling what he saw.",
      "A silence feels long, but the other person is often thinking. Fill it and you take over his turn."
     ],
     "simpler": [
      "Think of a mechanic who comes to your house. A good one first asks what you heard and saw, and does not yet say what is broken. Otherwise you just repeat him.",
      "Think of a friend telling you something hard. If you fill the silences, the story does not come. Wait, and ask on from the words he chose himself."
     ],
     "ask": [
      "r4",
      "c0",
      "c1"
     ]
    },
    {
     "id": "nosignal",
     "title": "No signal: what do you say?",
     "teach": [
      "If there is no signal, say so: “Within normal variation, no action this week.” Do not ask for a cause. Stop there, or look at the level: where the number lies in ordinary weeks.\n\nIf that level is not good enough, agree who takes it to an improvement project. If you agreed beforehand on a line where you act, and it was crossed, start from that agreement.",
      "With too few weeks for a chart with limits, fewer than about ten, agree who arranges the chart and when you look again: “It’s too early to tell. Sara will make the chart, and we’ll look again in early March.”\n\nOne serious case, such as a safety incident, is always discussed, also without a signal. For the note next to a red number, see the lesson “A performance board that steers”."
     ],
     "why": [
      "A stable process has no separate cause for a weaker week. Ask for one anyway and someone makes one up or feels suspected.",
      "A few weeks do not tell you whether something has changed. And a serious incident does not wait for a chart, since the harm is already done."
     ],
     "simpler": [
      "Think of the bus. Two minutes late, you look for no reason: that happens. Late every single day, you complain about the timetable, not about today.",
      "Think of a new plant at home. After a few days you do not know if it is growing, so you agree to look later. If a branch snaps, you look at once."
     ],
     "ask": [
      "r5",
      "c2",
      "c3"
     ]
    },
    {
     "id": "cause",
     "title": "One-off, pattern or out of reach",
     "teach": [
      "Separate a one-off, a cause that won’t come back, like a storm, from a pattern, a cause that keeps returning, like materials late every Monday.\n\nYou make a commitment on a pattern. A one-off you note and let go.",
      "If the first explanation is outside the team’s control, accept that part. Then ask which part was inside it: “I believe the part about the weather. Which jobs got stuck on something else?”"
     ],
     "why": [
      "An action on something that will not return brings little. A cause that keeps coming back costs jobs again next week if nobody does anything.",
      "Deny a cause that is true and you lose trust. Leave it at that and the part the team can change stays untouched."
     ],
     "simpler": [
      "Think of being late for work. Once a fallen tree on the road, you change nothing. The same traffic jam every Monday, you do: you leave earlier.",
      "Think of a match in the rain. You can do nothing about the weather, and you admit that. About the wrong shoes you can, so you talk on about those."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. A grid operator, weekly talk with crew lead Mark. You have 24 weeks of “jobs started on the planned day” in a chart with limits: average 84%, limits about 76 and 92%. Last week: 70%, 28 of the 40 jobs. That is below the lower limit, so there is a signal. You checked the count, and it is right.\n\nMark opens: “It was the weather. Nothing we could do.”\n\nYou: “Could be. How do the 12 missed jobs split?” Mark checks: 5 due to the storm, 7 because the materials were not ready.\n\nYou accept the storm as a one-off. The materials are within his reach. That goes into the commitment."
     },
     "ask": [
      "r2",
      "r3"
     ],
     "model": {
      "id": "perf.conversation.dialogue.cause",
      "after": 1
     }
    },
    {
     "id": "agreement",
     "title": "The commitment",
     "teach": [
      "Close with one or two actions. Each action has a name, a day and a way to see whether it works. Ask: “Who does what, on which day?” The answer sounds like this, for example: “Ahmed puts out two spare pumps on Monday. Next week we’ll see whether any jobs still stopped for lack of one.” Start the next talk with those actions.",
      "The tone: hard on the numbers, soft on the people. The goal is to learn what to do, not to find who to blame.\n\nIf someone does not keep his commitment, that is a different talk (the lesson “When an agreement was not kept”)."
     ],
     "why": [
      "Without a name everyone thinks someone else is doing it. Without a day nobody is late, and the work slides.",
      "Someone who fears blame defends himself or keeps things back. You can be sharp about the number without the person suffering for it."
     ],
     "simpler": [
      "Think of arranging a dinner together. “Someone brings something” ends in six bags of crisps. “Sara gets the bread on Friday” works, and on Friday you see whether it is there.",
      "Think of a broken bike light. You talk about the bulb that does not work, not about what a careless person the owner is. Then the bulb actually gets fixed."
     ],
     "ask": [
      "r1",
      "c4"
     ],
     "model": {
      "id": "perf.conversation.dialogue.agreement",
      "after": 0
     }
    }
   ],
   "said": "What you hear in projects: “Before we talk about why, are we agreed on what the numbers say?”",
   "recall": [
    {
     "q": "A team leader has missed the target. In the conversation you discuss the facts, the cause and a commitment. Which order works best?",
     "options": [
      "Cause, facts, commitment",
      "Facts, cause, commitment",
      "Commitment, facts, cause",
      "Facts, commitment, cause"
     ],
     "answer": "Facts, cause, commitment",
     "why": "You agree on what happened, then why, then what you will do. Skipping the cause gives actions that don’t fix anything."
    },
    {
     "q": "Which of these is a good commitment at the end of a performance conversation?",
     "options": [
      "“We’ll try harder next week and keep a close eye on the planning”",
      "“Mark checks materials with the warehouse on Thursdays; we review next week”",
      "“People pay more attention to the planning, starting with tomorrow’s shift”",
      "“We’ll discuss it again at next month’s review, with the whole team there”"
     ],
     "answer": "“Mark checks materials with the warehouse on Thursdays; we review next week”",
     "why": "You know who does something, what he does and when, and next week you see whether it helped. “Everyone pays more attention” sounds good, but nobody feels responsible. And “we will discuss it again next month” is not an action."
    },
    {
     "q": "A team leader blames a missed target entirely on something outside the team’s control. What is the best response?",
     "options": [
      "Accept it, because he cannot do anything about it himself",
      "Ask whether the team can work harder next time",
      "Accept the outside part, and ask which part the team could influence",
      "Agree on a lower target together for the coming weeks"
     ],
     "answer": "Accept the outside part, and ask which part the team could influence",
     "why": "If the material really came late, it is unfair to wave that away. But perhaps the team could have reported it sooner. That is what you talk about, because they can do that differently themselves. If you accept it all or lower the target, it happens again next week."
    },
    {
     "q": "Last week 40 jobs were planned and 30 started on the planned day. Of the 10 jobs that didn’t, 4 were held up by the weather and 6 by missing materials. What share of the missed jobs was due to missing materials, in %?",
     "number": 60,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "You do not need every number in the question. Which group of jobs is the last sentence about?",
     "why": "6 of the 10 missed jobs: 6 / 10 = 60%."
    },
    {
     "q": "You are discussing with a crew lead why jobs don’t start on the planned day. You suspect the planning. He looks at you, waiting. What do you say?",
     "options": [
      "“I think it is in the planning. Do you recognise that, or am I wrong?”",
      "“You see the work up close. Where did the jobs get stuck last week?”",
      "“Shall I check the planning this week, so you don’t have to do that?”",
      "“It was a heavy week, I get that. Next week will surely go better.”"
     ],
     "answer": "“You see the work up close. Where did the jobs get stuck last week?”",
     "why": "Name the planning and he reacts to your idea. Check it yourself and it becomes your problem, and he thinks he is done. Comfort him and he assumes nothing needs to happen."
    },
    {
     "q": "81% of jobs started on time, under the 85% target. The average is 84%, normal weeks fall between about 76 and 92% and there is no long decline. The plant manager wants an explanation. What do you say?",
     "options": [
      "“The team leader will find out what went differently this week than in other weeks.”",
      "“Let’s simply wait until next week, the number will surely be green again by then.”",
      "“This is a normal week. On average we’re just under the 85%: who’ll take that on?”",
      "“We’ll put an extra check on the jobs, then it will surely sort itself out again.”"
     ],
     "answer": "“This is a normal week. On average we’re just under the 85%: who’ll take that on?”",
     "why": "Ask him to find what was different and the team leader will make something up. Wait for green and the manager thinks you are waving it away. An extra check costs the team work for something that is chance."
    }
   ],
   "practice": [
    {
     "q": "Jobs often don’t start on the planned day. You ask crew lead Mark for the cause. He says: “No idea, it just didn’t work out.” What do you say?",
     "options": [
      "“Then I suggest we check the planning together in the mornings from now on.”",
      "“No worries, we’ll see how it goes next week.”",
      "“As the owner of this number you really ought to know that, surely.”",
      "“I get that. Take the job that was stuck longest: what happened there?”"
     ],
     "answer": "“I get that. Take the job that was stuck longest: what happened there?”",
     "why": "With a morning round you take over and he waits for you. With “no worries” he thinks it is finished. Tell him he ought to know and he starts defending himself. One job is small enough to talk about."
    },
    {
     "q": "You are talking with crew lead Mark about one job that started late. He says: “The one on Dorpsstraat? We were there without a cable.” What do you say now?",
     "options": [
      "“Where should that cable have come from, and when did you know it was missing?”",
      "“So it is the warehouse’s fault. I’ll give them a quick call this afternoon.”",
      "“Right, clear. Then we know enough about that job and can move on to the next one.”",
      "“Couldn’t you have checked that cable with the warehouse the day before?”"
     ],
     "answer": "“Where should that cable have come from, and when did you know it was missing?”",
     "why": "Blame the warehouse and call them yourself, and Mark does nothing more. Stop now, and the cable fails to arrive again next week. With “couldn’t you have checked” he starts to defend himself instead of telling."
    },
    {
     "q": "A team leader says: “I’m red this week, under target. Do I have to explain now what went wrong?” On the chart the number is within the limits of normal variation. What do you say?",
     "options": [
      "“No, this fits what you normally do. We are not looking for a cause this week.”",
      "“Yes, briefly name what was going on this week, then at least it is written down by the number.”",
      "“No, a red box says nothing, so we can just as well take that colour off the board.”",
      "“Just make it an action, so they see you are working on it.”"
     ],
     "answer": "“No, this fits what you normally do. We are not looking for a cause this week.”",
     "why": "Ask for a cause anyway and he learns to make one up. Take red off the board and he thinks the target no longer matters. An action for show costs time and teaches him that acting pays."
    },
    {
     "q": "You are discussing a number on a chart with a team. Match what you see to what you do.",
     "kind": "match",
     "pairs": [
      [
       "No real change, and the number is usually high enough",
       "Say it is a normal week and stop"
      ],
      [
       "No real change, but the number is usually too low",
       "Agree who takes it up as an improvement"
      ],
      [
       "Too few weeks for a chart with limits",
       "Say it is too early to tell, and agree who makes the chart"
      ],
      [
       "One safety incident",
       "Discuss it, even if it happens only once"
      ]
     ],
     "why": "Red always calls for an action or a short note. Which one depends on what the chart says and how serious the case is."
    },
    {
     "q": "Which commitments can you check next week? Choose all that apply.",
     "kind": "all",
     "options": [
      "“We will guard our commitments better”",
      "“Mark calls the warehouse on Tuesday about the cables”",
      "“Mark will chase it up soon”",
      "“Sara puts the missing parts on the board on Friday”",
      "“The materials will get some more attention”"
     ],
     "answers": [
      "“Mark calls the warehouse on Tuesday about the cables”",
      "“Sara puts the missing parts on the board on Friday”"
     ],
     "why": "A commitment you can check has a name, a day and something you can see. “Soon” and “some more attention” cannot be checked, so nobody comes back to them."
    }
   ],
   "situation": {
    "scene": "You are a junior Lean consultant and facilitate the monthly review at a parts manufacturer. On-time delivery for one value stream (all the steps one product family goes through, from order to shipping) dropped from 92% to 81%. The plant manager turns to the team leader in front of everyone: “This is unacceptable. What are you going to do about it?” The team leader goes quiet.",
    "ask": "What do you say, as the facilitator?",
    "model": "I’d step in calmly: “Can we first look at what the data shows? Then we’ll get to actions.” I bring out the chart with limits to see whether this is a real change. If it is a signal, I ask the team leader open questions about where orders got stuck. If not, I ask who takes on the level as an improvement. And I close with one or two actions, each with a name and a day, which we check first next month.",
    "rubric": [
     "Brings the meeting back to the facts without attacking the plant manager",
     "Asks open questions about the cause before actions",
     "Ends with concrete actions with owner and date"
    ],
    "pushback": {
     "lines": [
      "I don’t need a process lesson. I need to know who fixes this.",
      "We’ve been looking at data for months. It’s time for consequences."
     ],
     "model": "Understood, you want an owner, and you’ll get one before we leave this room. Give us ten minutes to find where the orders got stuck, so the owner fixes the right thing. If we skip that, we’ll be here next month with the same number. I’ll write down the action, the owner and the date, and we open next month’s review with it.",
     "rubric": [
      "Acknowledges his need for ownership and urgency",
      "Restates why ten minutes on the cause matters",
      "Commits to an action with an owner and date in this meeting"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how to run a good performance conversation when a number has gone red.",
   "terms": [
    {
     "term": "Performance conversation",
     "def": "A short, regular talk about the numbers: facts, cause, commitment."
    },
    {
     "term": "Open question",
     "def": "A question that can’t be answered with yes or no, such as “Where did the jobs get stuck?”"
    },
    {
     "term": "One-off",
     "def": "A cause that won’t repeat, like a storm, as opposed to a pattern."
    },
    {
     "term": "Pattern",
     "def": "Something that keeps coming back, like materials that are late every Monday."
    },
    {
     "term": "Commitment",
     "def": "An action with an owner, a date and a way to check whether it worked."
    },
    {
     "term": "Signal",
     "def": "A sign that something has changed, such as a point outside the limits of the chart."
    }
   ]
  },
  {
   "id": "perf.conversation.stuck",
   "gist": "When a talk gets stuck, choose out loud: go on, go and look together, stop and set a time, or carry on in private.",
   "title": "When the conversation gets stuck",
   "pre": [
    {
     "q": "You are discussing with a team leader why his weekly number fell. For the third time he says: “I really don’t know.” What is sensible now?",
     "options": [
      "Keep asking until he names a cause, or the talk was a waste of time",
      "Name the likeliest cause yourself and ask him to put an action on it",
      "Suggest going to the workplace together to see where the work gets stuck",
      "Close the talk and simply put the number on the agenda of the meeting again next week"
     ],
     "answer": "Suggest going to the workplace together to see where the work gets stuck",
     "why": "Someone who does not know can only guess at the table. Pushing or filling it in yourself gives a guess, and closing without an agreement changes nothing."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Four ways to get stuck",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. The talk belongs to a team leader; you help him through it.\n\nA stuck conversation often comes down to one of four things: nobody knows the cause, it is another department’s fault, he defends every point, or his boss attacks.",
      "You then have four choices: go on, go and look together, stop and set a time, or carry on with just the two of you. Say out loud what you choose and why: “We won’t get there like this. I suggest we go and look together.”\n\nThis is craft, not a proven method."
     ],
     "why": [
      "Someone who does not notice that it is stuck keeps asking the same question. The other person gets tired or angry and gives less and less.",
      "A choice you say out loud feels like working together. Change your approach quietly and he thinks he did something wrong."
     ],
     "simpler": [
      "Think of a car in the mud. More throttle digs you in deeper. You stop, get out and choose something else: push, put a plank under it or fetch help.",
      "Think of a walk with a friend when you are lost. Say “I think we should go back, this path ends”, and he comes along. Just turn round and he does not know why."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "unknown",
     "title": "Nobody knows: go and look",
     "teach": [
      "“I don’t know” is often simply true. First check that there was a signal: if not, there may be no separate cause. If there was, stop asking at the table and go and look together, where the work happens. Agree what you want to see: “Let’s follow one order from request to shipping.”",
      "If that is not possible now, stop and set a moment: “Wednesday at nine at the packing table.” That keeps the subject open without anyone making up a cause."
     ],
     "why": [
      "At a table someone can only guess at what he has not seen. At the work you see where something stays stuck.",
      "Force an answer anyway and you get a guess that sounds like a fact. Someone then builds an action on that guess."
     ],
     "simpler": [
      "Think of a leak at home. At the kitchen table you can guess for a long time where the water comes from. Looking under the sink takes a minute and then you know.",
      "Think of a lost key. If nobody knows where it is, pushing does not help. You agree when you will check the car and the coats together."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "other",
     "title": "“That’s down to purchasing”",
     "teach": [
      "When he says “That’s down to purchasing”, he may be right. Do not just accept it and do not reject it: ask for one example. “Which order, which part, when did you know?”",
      "Then you choose. If you can go on with that example, talk on about his own part. If purchasing has to change something, do not talk about them without them: stop here and plan a talk with purchasing present. Agree who arranges it."
     ],
     "why": [
      "With an example you talk about something you can check. You cannot address a whole department, and you cannot help it.",
      "Someone who is not there cannot explain anything. Decide about them anyway and they hear it later and defend themselves."
     ],
     "simpler": [
      "Think of a row about the washing-up. “You never do anything either” leads nowhere. “On Tuesday the pan was still there” can be checked, and then you know what has to change.",
      "Think of a complaint about the neighbours. You can talk about them at your own table for hours, but the hedge only gets shorter when they sit with you."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "defend",
     "title": "He defends everything",
     "teach": [
      "If he defends every point, the talk has become about being right. Stop arguing and take the blame off the table: “I think it sounds as if I’m blaming you. That’s not what I mean.”",
      "Say what you do want: “I want to know how we miss fewer orders next week.” If that does not help, stop and set a time.\n\nWhat goes on underneath such a talk is in the lesson “Difficult conversations” in Leading people."
     ],
     "why": [
      "Every counter-argument from you asks for a new defence. That way someone digs in deeper, even if deep down he agrees with you.",
      "A goal you share gives him a way out without losing face. He does not have to give in to take part."
     ],
     "simpler": [
      "Think of a tug of war. The harder you pull, the harder the other pulls back. Let go of the rope and say you actually wanted to lift something together, and there is nothing left to pull against.",
      "Think of two people arguing about the route. Once they say again where they want to go, nobody needs to prove he was right and they can simply drive on."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "boss",
     "title": "When the boss attacks",
     "teach": [
      "If his boss attacks, for instance with “This really won’t do, what are you going to do?”, the team leader clams up. Protect the talk: “Can we first look at what happened?” If the boss keeps attacking, suggest stopping and setting a time, or carrying on later with just the two of you.",
      "You are not there to correct the boss in front of the team. If you want to say something about his reaction, do it later in private. How, you learn in the lesson “Coaching the leader in the review”."
     ],
     "why": [
      "As long as his boss attacks, the team leader mainly looks for cover. Then no more information about the work comes out.",
      "Someone told off in front of his people braces himself. In private he can listen without having to fend you off."
     ],
     "simpler": [
      "Think of a parent shouting at a player from the sideline. The player looks at his feet and hears nothing more. First it has to calm down, or nobody learns anything.",
      "Think of a friend who is too hard on his dog with others watching. Call that out in the group and he bites back. Say it on the way home and he listens."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. A pump factory. Team leader Kees and you talk about delivery time. First Kees says “That’s down to purchasing”, and you ask for an example. Then plant manager Ingrid walks in: “Late again? Kees, this is the umpteenth time.” Kees says nothing more.",
      "ask": "What do you choose: go on, go and look together, stop and set a time, or carry on with just the two of you? And what do you say to Ingrid and Kees?",
      "reveal": "First one short attempt: “Ingrid, we were just at an example. Give us ten minutes and we will know more.” If she does not allow that, you stop: “Then we stop here. Kees, tomorrow at half past eight, just the two of us?” You say why: that way we get back to the work. About Ingrid’s reaction you talk with her later, not now."
     },
     "ask": [
      "r4",
      "c3"
     ],
     "model": {
      "id": "perf.conversation.stuck.boss",
      "after": "example"
     }
    }
   ],
   "said": "What you hear in projects: “We’re going round in circles. Shall we go and look, or stop and set a time?”",
   "recall": [
    {
     "q": "You notice the talk is going round in circles and decide to stop. What goes with that?",
     "options": [
      "Say why you are stopping and agree a moment when you will carry on",
      "Move quickly to the next number, so that nobody feels awkward",
      "Ask the team leader to think it over again on his own and e-mail it to you",
      "Write down an action yourself, so that the talk still brings something"
     ],
     "answer": "Say why you are stopping and agree a moment when you will carry on",
     "why": "Just move on and he thinks the subject is gone. Having him mail it later puts it on him alone, and an action of your own is a guess he did not choose."
    },
    {
     "q": "Team leader Kees says: “Honestly, I wouldn’t know. It has just been a rotten month.” What do you say?",
     "options": [
      "“Think again carefully, something else must have gone differently than usual.”",
      "“I get that. Shall we let it rest for now and look again next month?”",
      "“I think it is the rush orders. Shall we put an action on those?”",
      "“Then we won’t guess. Walk through a late order with me tomorrow at ten?”"
     ],
     "answer": "“Then we won’t guess. Walk through a late order with me tomorrow at ten?”",
     "why": "With “think again” he makes something up to be rid of it. With “let it rest” he learns that nothing is needed. Name the rush orders and he nods, and it is your cause, not his."
    },
    {
     "q": "Kees says: “Purchasing simply orders too late, time and again.” What do you say?",
     "options": [
      "“Leave purchasing aside for now. What could you do better on your own side from now on?”",
      "“Tell me about the last time. Which part was it, and when did you hear about it?”",
      "“I hear that more often. I’ll drop the head of purchasing a mail about this point.”",
      "“That’s a pity. Then there is little we can do, so let’s move on.”"
     ],
     "answer": "“Tell me about the last time. Which part was it, and when did you hear about it?”",
     "why": "Wave purchasing away and he feels he is not believed. Mail them yourself and purchasing hears a complaint behind their backs. Move on and he knows the complaint was enough."
    },
    {
     "q": "You name three late orders. For each one Kees has a reason why it was not down to him. What do you say?",
     "options": [
      "“I have looked into the orders myself. I don’t think those reasons hold up.”",
      "“Okay, then we’ll leave those orders and look again next month to see if it goes better.”",
      "“I’m not after blame. What would help us to get fewer of them stuck next week?”",
      "“Shall I chase the orders myself from now on, so you’re rid of this hassle?”"
     ],
     "answer": "“I’m not after blame. What would help us to get fewer of them stuck next week?”",
     "why": "With counter-evidence he defends harder. Leave it and he knows that holding out long enough works. Chase the orders yourself and he hears that you do not trust him."
    },
    {
     "q": "Ingrid is team leader Kees’s boss. In the meeting she shouts: “Kees, this is unacceptable!” Kees is silent. What do you say first?",
     "options": [
      "“Ingrid, that is no way to talk to your people. It gets nobody anywhere.”",
      "“Kees, can you explain what went wrong this week?”",
      "“We’ll come back to this some other time, let’s go to the next point on the list now.”",
      "“Can we first look at what happened? Then we get to what we’ll do.”"
     ],
     "answer": "“Can we first look at what happened? Then we get to what we’ll do.”",
     "why": "Tell Ingrid off in front of the team and she braces herself. Ask Kees to explain and you are on her side. Push it on without a time and Kees thinks the attack had the last word."
    }
   ],
   "practice": [
    {
     "q": "A talk about late orders gets stuck. You are changing course and want to say out loud what you will do and why. Which sentences do that? Choose all that apply.",
     "kind": "all",
     "options": [
      "“We’re getting nowhere at the table. Let’s go and look together.”",
      "“Okay, then the next point on the agenda.”",
      "“We’ll see how the orders go.”",
      "“We are now talking about who is right. I’ll stop here: tomorrow at ten.”",
      "“This needs purchasing, so I want to discuss it with them present.”"
     ],
     "answers": [
      "“We’re getting nowhere at the table. Let’s go and look together.”",
      "“We are now talking about who is right. I’ll stop here: tomorrow at ten.”",
      "“This needs purchasing, so I want to discuss it with them present.”"
     ],
     "why": "The right sentences say what you will do and why. “Next point” and “we’ll see” do not say whether the subject is dropped, and nobody comes back to it."
    },
    {
     "q": "You and team leader Kees discuss late parts. His example: a part arrived two weeks after the agreed day. Only the purchasing department can change that. What do you do?",
     "options": [
      "Put an action for purchasing on the board now",
      "Keep asking until Kees has thought of a fix for the delivery time himself",
      "Stop and plan a talk with purchasing present, which Kees arranges",
      "Send the point to the management team, which can force purchasing to act"
     ],
     "answer": "Stop and plan a talk with purchasing present, which Kees arranges",
     "why": "An action for purchasing without purchasing feels like an order from outside. Making Kees fix a delivery time that is not his frustrates him. Going straight to management turns a question into an accusation."
    },
    {
     "q": "Kees says: “I defend myself because I keep getting the blame here.” What do you say?",
     "options": [
      "“Nobody is blaming you here, I really think you are imagining that a little bit.”",
      "“I don’t want that. I’m looking for where orders stick, not who. Which one first?”",
      "“I know that feeling well. Let’s talk about something else then.”",
      "“If you just look at the numbers of the orders with me, it will surely sort itself out.”"
     ],
     "answer": "“I don’t want that. I’m looking for where orders stick, not who. Which one first?”",
     "why": "Say he is imagining it and you confirm that you are against him. Changing the subject shows that it was too dangerous. Tell him it will sort itself out and his worry does not go away."
    },
    {
     "q": "A talk with a team leader about his number gets stuck. Match what happens to what you then do.",
     "kind": "match",
     "pairs": [
      [
       "Nobody knows the cause",
       "Go and look at the workplace together"
      ],
      [
       "Only another department can change it",
       "Stop and set a time with the people in charge of it"
      ],
      [
       "He objects to every point",
       "Name the shared goal out loud"
      ],
      [
       "His boss attacks him",
       "First look together at what happened"
      ]
     ],
     "why": "Not knowing calls for looking, another department calls for a talk with them, defending calls for a shared goal, and an attack from his boss calls for the facts first."
    }
   ],
   "situation": {
    "scene": "You are a junior Lean consultant at a pump maker. You are talking with team leader Kees about orders leaving late. Kees says: “That’s down to purchasing, and apart from that I don’t know either.” He looks at his phone.",
    "ask": "How do you get the talk going again?",
    "model": "I would say: “It may well be down to purchasing. Tell me the last order you were waiting on: which part, and when did you know?” If nothing comes, I choose out loud: “We won’t solve it at this table. Will you walk through a late order with me at ten tomorrow?” If purchasing has to change something, we plan a talk with them present.",
    "rubric": [
     "Takes the complaint about purchasing seriously and asks for an example",
     "Chooses a next step out loud and says why",
     "Does not talk about purchasing without them"
    ],
    "pushback": {
     "lines": [
      "I have talked about this three times already. Nothing changes anyway.",
      "You go and talk to purchasing, you’re the consultant."
     ],
     "model": "Three talks and no change, I can see why you are done with it. I will not talk about purchasing without you. You ask them for half an hour, and I’ll be there too. Bring one late order as an example. Would Thursday at ten work?",
     "rubric": [
      "Acknowledges that he is tired of it without joining the complaint",
      "Does not take the problem off him",
      "Proposes a concrete moment with an example"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds which four choices you have when a talk gets stuck, and how you pick one.",
   "terms": [
    {
     "term": "Stuck conversation",
     "def": "A talk that brings nothing new, however long you carry on."
    },
    {
     "term": "Go and look",
     "def": "Going to see with your own eyes, where the work is done, what happens."
    }
   ]
  },
  {
   "id": "perf.conversation.person",
   "gist": "First see whether it lies in the work; if it becomes a personnel matter, hand it over and stop.",
   "title": "Is this about the work or about the person?",
   "pre": [
    {
     "q": "A manager tells you: “The problem is Hans.” What do you do first?",
     "options": [
      "Check whether someone else doing the same work would get the same result",
      "Go and talk to Hans to hear whether things are going well at home",
      "Keep track of Hans’s numbers for a month, so the manager has something to hold",
      "Advise the manager to give Hans another task and then look at it again"
     ],
     "answer": "Check whether someone else doing the same work would get the same result",
     "why": "As long as you do not know whether it lies in the work, “the problem is Hans” is a guess. Asking about his private life or building a file is not your role."
    }
   ],
   "parts": [
    {
     "id": "work",
     "title": "Would someone else manage it?",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. Plant manager Sandra says: “The problem is Hans.” Hans does not work for you.\n\nFirst look at the work: would someone else in that spot, at that time, have got the same result?",
      "Compare the circumstances: the same machine, the same orders, the same help and the same material? Look per shift or per kind of order, not per name. If it goes wrong for others too under those circumstances, it probably lies in the work. Tell Sandra that, with what you have seen."
     ],
     "why": [
      "A name is found faster than a cause in the work. If it lies in the work, nothing changes when you replace Hans.",
      "One person’s number depends heavily on what he is given to do. Without that comparison you cannot say that he is the reason."
     ],
     "simpler": [
      "Think of a cook who sends out plates slowly. Before you blame him, you check that his stove works and whether he gets the hardest dishes.",
      "Think of two cyclists. One rides into the wind, the other with it. Their times say nothing about who rides best, until you take the wind into account."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "questions",
     "title": "Three questions for his manager",
     "teach": [
      "If something is left that seems to lie with Hans, that is a talk between Hans and his manager. Give her three questions to ask Hans himself: Do you know how? Do you have what you need? What is in the way?",
      "Do not answer those questions for Hans, not even if Sandra insists. You do not know what he would say. How to help someone along with questions is in Leading people (Coaching with Toyota Kata)."
     ],
     "why": [
      "A verdict on someone without his side is a guess. These three questions are about things a manager can do something about: explanation, means and obstacles.",
      "Answer for him and your guess ends up in his file. Then Sandra does not hear what Hans knows and you do not."
     ],
     "simpler": [
      "Think of a child with a bad mark. Before you say “lazy”, you ask: do you understand it, do you have the book, what is bothering you? You do not give the answers yourself.",
      "Think of a friend asking what your sister thinks of a present. You can guess, but better he asks her. Otherwise your guess takes on a life of its own."
     ],
     "ask": [
      "r1",
      "c0",
      "c1"
     ]
    },
    {
     "id": "role",
     "title": "Where your role ends",
     "teach": [
      "Your role is the work and the numbers. You keep no file on Hans and you do not say who should go. If Sandra keeps pressing, call your own project lead before you write anything down. If a client asks which of his people can go, that is a separate dilemma (the lesson “Ethical dilemmas mid-assignment”).",
      "Numbers per person touch on privacy and sometimes on the works council. Ask the client beforehand who arranges that, usually HR. More is in the lesson “Measuring people’s work”."
     ],
     "why": [
      "A consultant who keeps notes on an employee becomes part of a personnel matter. Then people no longer talk freely to you about the work.",
      "The law sets rules for data about people, and they apply to you too. You need not know them by heart, but you do need to know who to ask before you start."
     ],
     "simpler": [
      "Think of a plumber looking for a leak in your house. He does not note which family member showers too long. If he did, you would not let him in next time.",
      "Think of a key to the clubhouse. You may not simply let everyone in; the caretaker knows the rules. You only need to know who the caretaker is."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "health",
     "title": "Illness: never ask, do not record",
     "teach": [
      "Never ask about someone’s health. “How are you?” is fine, of course. You do not ask what someone has, not even if you think it helps. If Hans talks about it himself, listen. Do not write it down and do not pass it on.",
      "If his manager should know, he tells her himself. For help he can go to the company doctor.\n\nDanger comes first. If someone becomes unwell, call the first-aider. If someone is dizzy on the forklift, make him stop and fetch the floor supervisor. Say it is not safe now, not what he has. Only first-aiders hear more.\n\nFor bullying or harassment, point to the confidential adviser, or HR if there is none. In doubt, ask your project lead, without the name. This is not legal advice."
     ],
     "why": [
      "His health is his own. In the Netherlands even his employer may not ask what is wrong when he calls in sick, and you stand further from him still.",
      "What you pass on you cannot take back. And someone who notices that his story travels tells you nothing next time."
     ],
     "simpler": [
      "Think of a neighbour who says he has been to the doctor. You nod and feel for him, but you do not ask for the result and you do not tell the street.",
      "Think of a letter that is not addressed to you. You do not open it and you do not read it aloud. If the owner wants others to know, he tells them himself."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "handover",
     "title": "Handing over properly",
     "teach": [
      "If it becomes a personnel matter, hand it over to his manager or HR. Do not just send along a table you made for the process: ask HR first whether that is allowed. Say what your data show and what they do not: “In these six weeks the night shift made fewer pieces. Why, I cannot see from this.”",
      "When handing over, also say that you go no further: “From here it is for you and HR. I will keep working on the process.” As soon as someone’s job may be at stake, rules apply. HR knows them. This is not legal advice."
     ],
     "why": [
      "Numbers that travel without explanation are soon used as proof. If you add what they do not show, that becomes harder.",
      "A half handed-over case stays stuck to you. With a clear step everyone knows who is in charge of it now and who is not."
     ],
     "simpler": [
      "Think of a photo you forward. Without a caption everyone makes up his own story. If you add what cannot be seen on it, that happens less quickly.",
      "Think of a first-aider handing someone over to the ambulance. He says what he saw, not what he suspects, and then steps back."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Sandra sends you a table: for six weeks Hans made fewer pieces on the night shift than his colleague on days. You see that the night shift more often gets the small batches. Sandra writes: “Just put on paper that it is down to Hans, then HR can take it on.”",
      "ask": "What do you answer, and what do you deliver instead?",
      "reveal": "You do not write that. You answer: “This table does not compare the same work, because at night the batches are smaller. I cannot conclude from it that it is down to Hans.” You offer a comparison per kind of batch, across the shifts, not about Hans. If it is about Hans himself, it is for her and HR, with the three questions for her talk with him."
     },
     "ask": [
      "r4",
      "c3"
     ],
     "model": {
      "id": "perf.conversation.person.handover",
      "after": 1
     }
    }
   ],
   "said": "What you hear in projects: “Before we say it is him: would someone else manage it under the same circumstances?”",
   "recall": [
    {
     "q": "Hans makes fewer pieces on the night shift than his colleague on days. What do you want to know before you put that down to Hans?",
     "options": [
      "How long Hans has worked there and whether he had numbers like this before",
      "What Sandra has noticed about his attitude over the past weeks",
      "Whether nights and days work with the same orders, machine and help",
      "Whether the colleague on days is willing to coach Hans for a while"
     ],
     "answer": "Whether nights and days work with the same orders, machine and help",
     "why": "As long as the circumstances differ, you are comparing the work and not the man. His years of service, his attitude or a coach say nothing about that and already mark him as the problem."
    },
    {
     "q": "Mechanic Hans makes fewer pieces than his colleague. His manager Sandra is going to talk to him. Which questions can she ask without filling in the answer or a verdict? Choose all that apply.",
     "kind": "all",
     "options": [
      "“Shall I give you some training at the machine, so it goes faster?”",
      "“Do you know how this step should go?”",
      "“Is it your pace that leaves the small batches waiting?”",
      "“What do you need to manage it?”",
      "“What is in the way with this order?”"
     ],
     "answers": [
      "“Do you know how this step should go?”",
      "“What do you need to manage it?”",
      "“What is in the way with this order?”"
     ],
     "why": "The open questions let Hans tell. The training already decides that he cannot do it, and in “your pace” he hears a verdict. Then he says yes to be rid of it, or he defends himself."
    },
    {
     "q": "You work on maintenance as a consultant. Sandra, mechanic Hans’s manager, asks: “Will you keep track this month of when Hans starts late?” What is the best answer?",
     "kind": "best",
     "options": [
      "“Fine, but I will keep his numbers in my own notes and not share them.”",
      "“I can measure the whole team, so that Hans stands out less.”",
      "“I won’t keep track of that. If it worries you, take it up with HR.”",
      "“Good, then you will soon have hard numbers on Hans for your talk.”"
     ],
     "answer": "“I won’t keep track of that. If it worries you, take it up with HR.”",
     "close": "“I can measure the whole team, so that Hans stands out less.”",
     "why": "Your own notes are a file too. Measuring the whole team to follow Hans is measuring with a hidden purpose: if it comes out, nobody trusts you any more. Delivering hard numbers makes you part of the case."
    },
    {
     "q": "As a consultant you are looking at mechanic Hans’s night shift. Sandra is his manager. Over coffee Hans says: “To be honest, I’m not doing so well. I’m being treated in hospital.” What do you say?",
     "options": [
      "“I’m sorry to hear that. What do the doctors say, and are you actually allowed to be at work?”",
      "“That’s a lot to deal with. I won’t write it down, and whether Sandra hears is up to you.”",
      "“That’s rough. I’ll have a quick word with Sandra, so she can take it into account.”",
      "“That’s not for me. Shall we get back to talking about the night shift?”"
     ],
     "answer": "“That’s a lot to deal with. I won’t write it down, and whether Sandra hears is up to you.”",
     "why": "Ask about the doctors and he has to talk about his illness when he may not want to. Pass it on and he will never tell you anything again. Cut it off and he feels brushed aside just when he shared something."
    },
    {
     "q": "Your table shows how many pieces the day shift and mechanic Hans’s night shift make. HR agrees that the table can be sent along. Which sentence do you add?",
     "options": [
      "“The numbers show that Hans is clearly lagging behind his colleague.”",
      "“There are more breakdowns at night, so it cannot be down to Hans.”",
      "“The night shift made fewer pieces, but the table does not say why that is.”",
      "“Hans does his best on the night shift, I do want to add that as the consultant.”"
     ],
     "answer": "“The night shift made fewer pieces, but the table does not say why that is.”",
     "why": "Write that Hans lags behind and HR reads your opinion as proof. “More breakdowns” is an explanation that is not in the table, so HR draws a conclusion nobody has checked. Vouching for him is a verdict too, and one you cannot back up."
    }
   ],
   "practice": [
    {
     "q": "Mechanic Hans makes fewer pieces than his colleague. His manager Sandra asks you: “You have watched him work. Does he actually know how to do it?” What do you say?",
     "options": [
      "“Ask him yourself. Then you hear what he needs and what is in the way.”",
      "“I think he does not entirely know how yet. Some training would surely do him good.”",
      "“I think he does know how it is done, so do not worry about it.”",
      "“That depends. I will keep an eye on it for you this week.”"
     ],
     "answer": "“Ask him yourself. Then you hear what he needs and what is in the way.”",
     "why": "After “not entirely” Sandra arranges training on your guess. With “do not worry about it” she feels she is not taken seriously. Say you will keep an eye on it and she waits for your file."
    },
    {
     "q": "Mechanic Hans makes fewer pieces. His manager Sandra presses you, the consultant: “Come on, you’re the expert. Is it down to him, yes or no?” What do you say?",
     "options": [
      "“Well, since you ask: I do have some doubts about his approach.”",
      "“That’s not for me to judge. I can show what the numbers do and don’t say.”",
      "“I would rather not comment on how he works, good luck.”",
      "“Let’s measure it: I’ll follow Hans for three days and then give you an answer.”"
     ],
     "answer": "“That’s not for me to judge. I can show what the numbers do and don’t say.”",
     "why": "Voicing doubts gives her a quote from an expert. With “good luck” she is on her own and starts guessing. Following him for three days makes you the inspector, and Hans notices."
    },
    {
     "q": "Mechanic Hans told you he is being treated in hospital. Then he says: “You tell Sandra, my manager. I don’t dare.” What do you say?",
     "options": [
      "“Fine, I will tell Sandra your story this afternoon, so you don’t have to.”",
      "“Then we’ll leave it, you don’t have to talk to anyone about it.”",
      "“Okay, I’ll say that you are having a hard time, without the details.”",
      "“It’s better coming from you. Shall I ask if she has time for you today?”"
     ],
     "answer": "“It’s better coming from you. Shall I ask if she has time for you today?”",
     "why": "If you tell it, he no longer decides what she hears. Tell him he need not talk to anyone and he is left holding it. Even just saying he is having a hard time passes it on, and Sandra starts guessing."
    },
    {
     "q": "A manager tells you, the consultant: “The problem is mechanic Hans.” Put what you do in the right order.",
     "kind": "order",
     "items": [
      "See whether others doing the same work do manage it",
      "If they do, give the manager questions for Hans, such as: what is in the way?",
      "Add what your numbers do and don’t show about those questions",
      "Leave the talk with Hans to the manager and carry on with the process"
     ],
     "why": "First the work, then his side, then the limit of your data, and then you step back. Start with the handover and it is a personnel matter before anyone has looked at the work."
    }
   ],
   "situation": {
    "scene": "You are a junior Lean consultant at a metal company. After the meeting plant manager Sandra stops you: “You see it too, don’t you? The problem is Hans. Just put that in your report.”",
    "ask": "What do you say to her?",
    "model": "I would say: “I won’t put that in. I can say what I see in the work, and what I don’t know. Do the others have the same orders and machine? I’ll find that out. And if something is left with Hans, ask him yourself: do you know how, do you have what you need, what is in the way?”",
    "rubric": [
     "Refuses to write Hans down as the problem and says what can be delivered",
     "Proposes comparing the work",
     "Leaves the talk with Hans to his manager, with open questions"
    ],
    "pushback": {
     "lines": [
      "I pay you to name problems, not to talk around them.",
      "I don’t think he is healthy. Can’t you carefully sound him out on that?"
     ],
     "model": "I name what the work shows and what it does not. I ask nothing about his health, not carefully either. If you are worried, ask HR how to handle that properly, with the company doctor if needed. On Thursday I can put the work of days and nights fairly side by side.",
     "rubric": [
      "Stays with what the work shows without getting angry",
      "Asks nothing about his health",
      "Points to HR for the worry, and still offers something concrete"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds where your role ends when a talk about numbers turns to a person.",
   "terms": [
    {
     "term": "Personnel matter",
     "def": "A question about someone’s performance or job; it belongs to his manager and HR."
    },
    {
     "term": "Handing over",
     "def": "Saying what you know and do not know to whoever takes it on, and stopping yourself."
    }
   ]
  },
  {
   "id": "perf.conversation.task",
   "gist": "Feedback can help and can harm: talk about the work and what you saw, for good news too.",
   "title": "About the work, not the person",
   "pre": [
    {
     "q": "Researchers added up a great many measurements: what does feedback do to how well people perform?",
     "options": [
      "On average it helps, but quite often people actually perform worse",
      "It helps in practically any case, as long as the intention is honest",
      "On average it does nothing, since people forget it within a day",
      "Praise helps, while criticism makes performance worse instead"
     ],
     "answer": "On average it helps, but quite often people actually perform worse",
     "why": "In a large summary of research, performance went up on average, but in more than a third of the measurements it went down. Whether it was praise or criticism did not explain that."
    }
   ],
   "parts": [
    {
     "id": "harm",
     "title": "Feedback can also harm",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. You see work and numbers; the people do not work for you.\n\nFeedback is saying what you see in someone’s work or result. Kluger and DeNisi (1996) added up a lot of research: on average performance got better.",
      "But in more than a third of the measurements it got worse. Praise or criticism did not explain it. According to the researchers, feedback helps less as attention moves from the task to the person."
     ],
     "why": [
      "Many people think feedback helps by itself. Once you know it can backfire, you choose your words and watch what happens next.",
      "A person has only so much attention. If it goes to the question of what you think of them, less is left for the work."
     ],
     "simpler": [
      "Think of cooking for friends. If someone says the soup is too salty, you change the recipe. If they say you can’t cook, you think about yourself and forget the salt.",
      "Think of a driving lesson. A tip about the clutch helps. A sigh about your driving makes you watch the instructor and forget the road."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "work",
     "title": "The work or the person",
     "teach": [
      "“You’re careless” is about the person. “Three of the ten labels were missing” is about the work. You can check the second one together, and the other person sees where to start.",
      "A useful sentence names what you saw, where and when, and ends with a question. A fixed structure for it, with situation, behaviour and impact, is in Leading people (Feedback that lands). You do not learn it again here."
     ],
     "why": [
      "A word like careless does not say what has to change. He can only argue with it or swallow it, and the labels stay missing.",
      "With a question after it, he need not defend himself. He also knows more about the work than you, so his answer gives you something."
     ],
     "simpler": [
      "Think of a bike at the repair shop. “You treat your things badly” does not help. “Your chain is dry and rusty” does, because then you reach for the oil.",
      "Think of a home-cooked meal. You can talk about the meal and change something. Talk about how good a cook someone is, and you mostly get a quarrel."
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.task.work",
      "after": 1
     }
    },
    {
     "id": "praise",
     "title": "Praise is about the work too",
     "teach": [
      "Good news counts too. “Well done, you’re stars” does not say what to do again. “This week every pallet had a label, even on the rush order” does.\n\nPraise you cannot check is a judgement with a friendly face.",
      "Give concrete praise for good news, and be as exact as you are with bad news. First check that it is more than chance: one good day says little. Then name what you saw and ask what they did differently."
     ],
     "why": [
      "Someone who knows what went well can do it again. With vague praise he keeps guessing, or thinks you are just saying something.",
      "Praise chance and next week you have to explain why it is down again. Then nobody believes your good news any more."
     ],
     "simpler": [
      "Think of a child’s drawing. “Nice” is soon forgotten. “You made those wheels so round” sticks, and the next drawing has round wheels again.",
      "Think of a cake that worked. Ask what was different and it turns out to be the oven heat. Say only that it tastes good and the next one is a gamble again."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "example",
     "title": "Example: five sentences rewritten",
     "example": {
      "kind": "worked",
      "text": "This example is made up. A warehouse. You rewrite five sentences.\n\n“You lot are careless.” becomes: “Three of the ten labels were missing.”\n“You never pay attention.” becomes: “Order 12 left with the wrong address.”\n“That crew is lazy.” becomes: “At two o’clock the last cart was still full.”\n“Great, you’re the best.” becomes: “Today every cart was ready before three.”\n“That really has to improve.” becomes: “Of the 20 boxes, 4 were open. Do you know how that happened?”\n\nEach new sentence holds something you can check. It says nothing about the people."
     },
     "ask": [
      "r3",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear in projects: “Just tell me what you saw, then I can do something with it.”",
   "recall": [
    {
     "q": "A colleague wants to start giving feedback after every shift. What do you tell him about what research shows?",
     "options": [
      "“Go ahead, it works in practically any case, as long as you stay friendly.”",
      "“Leave it: it does harm more often than good, so it is not worth the risk.”",
      "“On average it helps, but it can harm too. Watch what happens afterwards.”",
      "“Give praise and no criticism, then performance cannot go wrong.”"
     ],
     "answer": "“On average it helps, but it can harm too. Watch what happens afterwards.”",
     "why": "Someone who thinks it works by itself does not notice people shutting down. Praise aimed at the person can pull attention off the work too."
    },
    {
     "q": "A technician left two of the five readings blank on the form. Which sentence fits best?",
     "options": [
      "“You have not been taking the readings very seriously lately, have you?”",
      "“You’re someone who would rather skip the paperwork, is that right?”",
      "“Two of the five are blank. Paperwork is not really your thing, is it?”",
      "“Two of the five readings are blank. What made filling them in hard?”"
     ],
     "answer": "“Two of the five readings are blank. What made filling them in hard?”",
     "why": "The other sentences are about what kind of person he is. Then he defends himself or shrugs, and the form stays half blank."
    },
    {
     "q": "The evening crew had less scrap three weeks in a row, and it has been checked. Which sentence helps them most?",
     "options": [
      "“Brilliant, so little scrap, you are simply the best crew on this floor!”",
      "“Less scrap, three weeks running. What are you doing differently at setup?”",
      "“Nice, but don’t let it go to your head, it can easily turn right around again.”",
      "“Good going, do carry on with whatever it is you are doing at the moment.”"
     ],
     "answer": "“Less scrap, three weeks running. What are you doing differently at setup?”",
     "why": "Praise for who they are, or “carry on”, does not say what to hold on to. A warning on the end takes the good news away."
    },
    {
     "q": "Which sentences are about the work and can be checked together? Choose all that apply.",
     "kind": "all",
     "options": [
      "“The changeover for the rush order took 50 minutes.”",
      "“You are not much for tidying up your work.”",
      "“At station 4 the tools for the rush order were on the floor.”",
      "“Sara is a real go-getter on a rush order.”",
      "“Three pallets left without a packing slip.”"
     ],
     "answers": [
      "“The changeover for the rush order took 50 minutes.”",
      "“At station 4 the tools for the rush order were on the floor.”",
      "“Three pallets left without a packing slip.”"
     ],
     "why": "The other two say what kind of people they are, and you cannot check that. “Go-getter” is a judgement too, even if it sounds kind."
    }
   ],
   "practice": [
    {
     "q": "You want to give someone feedback about his work, not about what sort of person he is. Match each sentence about the person to the sentence about what happened.",
     "kind": "match",
     "pairs": [
      [
       "“You’re slow.”",
       "“The order stayed open two hours longer.”"
      ],
      [
       "“You’re sloppy.”",
       "“Three boxes had no slip with them.”"
      ],
      [
       "“You’re a star.”",
       "“You called the customer before he called us.”"
      ],
      [
       "“You don’t plan ahead.”",
       "“The material ran out at ten.”"
      ]
     ],
     "why": "The sentence about the work names something that happened. Even the praise becomes something he can do again."
    },
    {
     "q": "Ahmed shows you his plan and says: “So, am I any good at this?” What do you say?",
     "options": [
      "“Oh yes, you really have a great feel for planning, I see that from how you go at it.”",
      "“Not quite yet, this work is something you pick up slowly.”",
      "“You’re doing better than the last planner in any case, so that helps.”",
      "“Look at the work: four of the five jobs fitted. How did you pick them?”"
     ],
     "answer": "“Look at the work: four of the five jobs fitted. How did you pick them?”",
     "why": "With a verdict on his talent, good or bad, he does not know what to do. A comparison with the last planner does not say that either."
    },
    {
     "q": "A team leader says about a colleague: “He just isn’t precise.” He asks whether you agree. What do you say?",
     "options": [
      "“What went wrong, and how often? Then we can look at that work.”",
      "“A bit, yes, though I don’t want to be too hard about his work.”",
      "“No, to my mind he is a good man who works very hard out there.”",
      "“I’ll stay out of it, because his work is between the two of you.”"
     ],
     "answer": "“What went wrong, and how often? Then we can look at that work.”",
     "why": "Agreeing or objecting keeps the talk on the man. The question brings the team leader back to the work, where something can change."
    }
   ],
   "situation": {
    "scene": "You are a junior consultant walking through a workshop. Team leader Sara has seen that her crew’s bins are full of wrong parts again. She asks: “Will you tell them to stop being so sloppy?”",
    "ask": "What do you say to Sara, and what could the crew hear?",
    "model": "“Shall we not call it sloppy? They will push back on that. This morning three of the eight bins held wrong parts. Would you tell them that yourself and ask how it happens? I’ll stand with you.” That keeps it about the bins, and it stays hers.",
    "rubric": [
     "Names what was there to see, without taking over the word sloppy",
     "Leaves Sara to say it to her own crew",
     "Ends with a question about how it happens"
    ],
    "pushback": {
     "lines": [
      "But they are sloppy, aren’t they? Everyone can see that.",
      "Questions take time. Just telling them to do better is quicker."
     ],
     "model": "I can see why it annoys you. But that word does not tell them what to do differently tomorrow. Name the three bins and ask how it happens. That takes five minutes, and you may hear that the labels on the rack are wrong.",
     "rubric": [
      "Acknowledges her annoyance without taking over the verdict",
      "Explains what the crew can do with a fact",
      "Stays with the bins and not with the people"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why feedback about the work helps more often than feedback about the person.",
   "terms": [
    {
     "term": "Feedback",
     "def": "Saying what you see in someone’s work or result."
    },
    {
     "term": "Concrete praise",
     "def": "Praise that names what went well, so that someone can do it again."
    }
   ]
  },
  {
   "id": "perf.conversation.teamnumbers",
   "gist": "Give a team its own numbers back: their own past, their view first, and one thing to try.",
   "title": "Giving a team its own numbers back",
   "pre": [
    {
     "q": "You show a crew the chart of their own weeks. Where do you start the talk?",
     "options": [
      "With your own explanation of what the chart is showing them",
      "With the score of the best crew in the company next to it",
      "With the question what they themselves see happening in it",
      "With the target that management has set for this crew"
     ],
     "answer": "With the question what they themselves see happening in it",
     "why": "They know the weeks behind the points. Start with your explanation and they react to that, and you miss what they know."
    }
   ],
   "parts": [
    {
     "id": "chart",
     "title": "One chart, ten minutes",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. You show a crew how their own work is going; none of them works for you.\n\nTake ten minutes and one chart, for example: jobs started on the planned day, per week. More numbers can come later.",
      "Ask the team leader beforehand whether the moment suits, who will be there and whether he will join: it is his crew, and what they want to try needs his yes. Print the chart large or put it on the screen, and say in one sentence what it shows.\n\nIn research with healthcare staff, giving people their own figures back usually helped a little to moderately. Do not expect a miracle."
     ],
     "why": [
      "A crew that gets five charts picks one for itself or drops out. With one chart and a short time, everyone knows what this is about.",
      "Someone who promises a big effect and sees a small one stops doing it. Knowing beforehand that it is modest, you keep going and stay honest."
     ],
     "simpler": [
      "Think of a step counter. One number a day you can follow. With twenty charts added, you would stop looking within a week.",
      "Think of a diet. Someone who expects a miracle gives up. Someone who knows it goes slowly steps on the scales again in a month."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "past",
     "title": "Their own past beside it",
     "teach": [
      "Compare the crew with itself first: these weeks next to the weeks before. That is our choice, not a proven rule. They know their own past, and nobody has to beat another crew.",
      "Before the talk, check whether something has changed or it is a normal week (the lesson “Signals and noise in the review”). One bad week needs no cause. If things really are better, say so just as clearly as when they are worse. With no chart with limits, or one with fewer than about ten weeks or months, it is too early to tell: agree who arranges the chart and when you look."
     ],
     "why": [
      "Another crew has different work, so there is nearly always something to object to. About their own weeks they can tell you what was different.",
      "Ask for a cause for plain chance and someone makes one up. Talk to them only after setbacks and the chart comes to mean bad news."
     ],
     "simpler": [
      "Think of running. Your time next to last month’s says something about you. Your time next to a professional’s mostly says that he is a professional.",
      "Think of the energy bill. You put this year next to last year. One cold week explains little; a whole year lower does."
     ],
     "pictures": [
      {
       "id": "perf.conversation.teamnumbers.weeks",
       "alt": "Line chart of twelve weeks: the first six around 71 percent, the last six around 80 percent started on the planned day."
      }
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.teamnumbers.past",
      "after": 1
     }
    },
    {
     "id": "see",
     "title": "“What do you see?”",
     "example": {
      "kind": "worked",
      "text": "This example is made up. Mark’s crew, twelve weeks, jobs started on the planned day. The first six weeks were around 71%, the last six around 80%. You checked that this is a real change.\n\nYou: “These are your own weeks. What do you see?” Then you wait.\n\nSara: “Since we started loading the van the evening before, we get away on time.” Mark: “And the stores now have the kit ready.”\n\nOnly then do you say what you see: “I also see it has been higher since week 7. I want to remember that evening loading.”"
     },
     "ask": [
      "r2",
      "c0",
      "c4"
     ]
    },
    {
     "id": "doubt",
     "title": "If they don’t believe it",
     "teach": [
      "“That number is wrong.” Don’t argue. Ask which week or which job they think is wrong, and look it up together. Often something else was counted than they think; sometimes the count really is wrong.",
      "If the count is wrong, say so out loud, repair it and come back. If it is right, show how it was counted. Either way, only then do you carry on talking about the work."
     ],
     "why": [
      "Someone who does not believe the number will do nothing with it. You do not win an argument about who is right; checking together does work.",
      "Admit a mistake and they see the chart is theirs and not yours. Next time they report an error sooner."
     ],
     "simpler": [
      "Think of a shop receipt you believe is wrong. You do not quarrel about the total; you go down the lines together until you see the difference.",
      "Think of scales that behave oddly. First you put something on them that you know. Only then do you talk about your weight."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "try",
     "title": "One thing to try",
     "teach": [
      "Close with one thing to try, chosen by them and in their own words. Ask: “What do you want to try over the next few weeks?” Write it down as they say it, with a name and a day when you look again.",
      "If they have nothing, you need not force it. Say when you will be back. Invent the action yourself and it is your plan, and they wait and see."
     ],
     "why": [
      "An action they thought of fits their work and feels like their own. A list of five actions usually stays where it is.",
      "Fill in yourself what they must do and they are only carrying out your idea. If it disappoints, it was your mistake."
     ],
     "simpler": [
      "Think of a plan with friends. One you name yourselves, like cooking together on Fridays, lasts longer than a little list from someone else.",
      "Think of a garden. Someone who wants to try one bed himself looks after it. Hand him a whole schedule and he just looks at it."
     ],
     "ask": [
      "r4",
      "c1",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “Nice chart, but what are we supposed to do with it?”",
   "recall": [
    {
     "q": "You want to show a crew their numbers. What do you take with you?",
     "options": [
      "Five charts, so that they can pick what matters to them",
      "One chart of their own weeks, with ten minutes to talk",
      "A league table of the crews, with theirs circled on it",
      "A report with your own explanation written out per week"
     ],
     "answer": "One chart of their own weeks, with ten minutes to talk",
     "why": "With five charts a crew drops out. A league table sets them defending, and a written-out explanation leaves them nothing to say."
    },
    {
     "q": "Kees’s crew had fewer jobs on time this week. It is within what they usually manage. What do you say?",
     "options": [
      "“A weaker week. Who can explain what went wrong this time?”",
      "“Mark’s crew did more. What are they doing that you are not?”",
      "“This is a normal week for you. We don’t need to find a cause for it.”",
      "“You are slipping, so I want to hear a proper action from you today, please.”"
     ],
     "answer": "“This is a normal week for you. We don’t need to find a cause for it.”",
     "why": "Ask for an explanation anyway and someone makes one up. A comparison with Mark or a demand for action turns the chart into something to fight."
    },
    {
     "q": "You put a crew’s chart of their own weeks in front of them. Nobody says anything. What do you say?",
     "options": [
      "“Let me explain: from week 7 it is clearly going better.”",
      "“Come on, someone must have a view on these weeks, surely?”",
      "“No questions? Then I’ll just pin the chart up.”",
      "“Take a moment. What do you see happening here?”"
     ],
     "answer": "“Take a moment. What do you see happening here?”",
     "why": "Explain it and they nod. Pressing feels like a quiz, and pinning it up says it does not count. An open question and a short wait give them the first word."
    },
    {
     "q": "You are looking with a crew at a chart of the share of jobs on time per week. Mechanic Ahmed says: “That 70% in week 4 is wrong, we were a man short then.” What do you say?",
     "options": [
      "“Shall we go through the jobs of week 4 together, to see what was counted?”",
      "“The system counts this automatically, so the number really cannot be the problem here.”",
      "“A man short is no excuse, the jobs were simply planned for that day.”",
      "“Okay, then we take week 4 out of the chart and we are done.”"
     ],
     "answer": "“Shall we go through the jobs of week 4 together, to see what was counted?”",
     "why": "Being a man short does not make the number wrong, but he only sees that once you look. Defend the system or drop the week and nobody trusts the chart."
    },
    {
     "q": "You look at a crew’s chart of their own weeks with them. At the end the crew says: “You tell us what to do.” What do you say?",
     "options": [
      "“Fine. From tomorrow, load the van the evening before and report at seven.”",
      "“You know the work. Which one thing would help your mornings most?”",
      "“Then I’ll draw up an action list and we’ll go through it next week.”",
      "“If you have no ideas, we will leave the chart alone for now.”"
     ],
     "answer": "“You know the work. Which one thing would help your mornings most?”",
     "why": "Name the action and it is your plan. A list from you waits for you, and giving up says their knowledge did not matter."
    }
   ],
   "practice": [
    {
     "q": "You are looking with a crew at their chart of loads that left on time. Sara says: “Nice, those last weeks. That’s the evening loading.” What do you say?",
     "options": [
      "“That makes sense. What exactly do you do differently when you load?”",
      "“You can’t know that for sure, those weeks may just as well be chance.”",
      "“Superb, you have cracked it, we need not discuss this any further.”",
      "“I think it is down to the stores, I have seen that for myself.”"
     ],
     "answer": "“That makes sense. What exactly do you do differently when you load?”",
     "why": "Wave her off or put your own cause against hers and she keeps what she knows to herself. Close it and nobody knows what to hold on to."
    },
    {
     "q": "A crew’s chart has improved. You asked Sara what they do differently now. She answers: “We set the kit out per job, with the slip on it.” What do you say now?",
     "options": [
      "“Great. Then I’ll write down that you have to do that from now on.”",
      "“Good to hear. I will pass that on to the other crews for you.”",
      "“What do you want to keep of that, and when do we look again?”",
      "“Fine. Then this point is done and I can take the chart away.”"
     ],
     "answer": "“What do you want to keep of that, and when do we look again?”",
     "why": "Turn it into an order and it is no longer theirs. Spread it around without asking and they feel used as an example."
    },
    {
     "q": "Kees says: “That chart is there to rap our knuckles.” What do you say?",
     "options": [
      "“Oh no, you really don’t need to worry about that, honestly.”",
      "“As long as you perform well, you have nothing to fear from a chart.”",
      "“Management wants to see it, so we have to work with it anyway.”",
      "“I get that. What should happen with the chart for it to help you?”"
     ],
     "answer": "“I get that. What should happen with the chart for it to help you?”",
     "why": "He will not believe reassurance, and the other two confirm his fear. The question gives him a say in how the chart is used."
    },
    {
     "q": "You have ten minutes to look at a crew’s chart of their own weeks with them. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Put the chart down and say what it shows",
      "Ask what they see in it",
      "Let them finish, then say what you see",
      "Ask what they want to try after this talk"
     ],
     "why": "Without knowing what it shows they cannot look. Their view comes before yours, and the thing to try grows out of that talk."
    },
    {
     "q": "You are looking at a crew’s chart of their own weeks with them. Which sentences let them talk, without you filling in the answer? Choose all that apply.",
     "kind": "all",
     "options": [
      "“Can you see too that it has been better since the summer?”",
      "“What do you see across these weeks as a whole?”",
      "“That must be down to the new rota, surely?”",
      "“What strikes you when you put these weeks next to spring?”",
      "“Shall I first explain what the chart means?”"
     ],
     "answers": [
      "“What do you see across these weeks as a whole?”",
      "“What strikes you when you put these weeks next to spring?”"
     ],
     "why": "With “can you see too” or “surely” they need no more than a nod. Explain first and they wait for your story."
    }
   ],
   "situation": {
    "scene": "Now you are not the consultant: you captain your hockey team. You count the goals conceded from penalty corners. There were 3 in the last six matches and 7 in the six before. You have no chart with limits. After training you have ten minutes.",
    "ask": "What do you say to the team?",
    "model": "“I count the goals we concede from penalty corners: 3 in the last six matches, 7 in the six before. Those are small numbers, so it may be chance. Have you noticed anything at the corner?” I wait and let the defenders go first. Then I say: “I’ll keep counting, and after the next six matches we look again.”",
    "rubric": [
     "Compares with the team’s own past",
     "Says it is too early to call it an improvement",
     "Agrees who counts and when you look again"
    ],
    "pushback": {
     "lines": [
      "Are you keeping statistics now? It’s only hockey.",
      "Six matches means nothing, we had easy opponents."
     ],
     "model": "You have a point: six is not many and the opponents may play a part. That is why I don’t call it an improvement yet. It costs nobody anything if I keep counting, and in six matches we know more. What do you feel at the corner?",
     "rubric": [
      "Keeps it small and honest",
      "Admits it may be chance",
      "Asks back for what the team itself notices"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you give a crew its own numbers back in ten minutes.",
   "terms": [
    {
     "term": "Own past",
     "def": "The same crew’s earlier weeks, used for comparison instead of another crew."
    },
    {
     "term": "Thing to try",
     "def": "One small change the team names itself, with a moment to look at it."
    }
   ]
  },
  {
   "id": "perf.conversation.nohelp",
   "gist": "If nothing changes, find out why first, and dare to propose stopping or changing the work.",
   "title": "When feedback does not help",
   "pre": [
    {
     "q": "For months a crew has seen its lead time every week, and nothing changes. What do you do first?",
     "options": [
      "Show the numbers more often to the crew, so that they sink in better",
      "Find out whether they can do something about it, and know what",
      "Make the chart bigger and hang it where the crew sits",
      "Offer a reward to the crew that improves the fastest"
     ],
     "answer": "Find out whether they can do something about it, and know what",
     "why": "More of the same changes nothing if the problem is not about seeing. First you ask what sits between the number and the work."
    }
   ],
   "parts": [
    {
     "id": "reasons",
     "title": "Four reasons",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. A crew has had its numbers for months and nothing changes.\n\nDo not ask for more effort. First find which of four reasons is at play. This comes from practice; it is not a proven classification.",
      "They have no influence on the number, because the cause lies elsewhere. It comes too late, when nobody remembers what happened. They do not know what to do differently. Or it feels like a league table, and they protect themselves."
     ],
     "why": [
      "Each reason asks for something different. Pick a remedy at random, such as an extra meeting, and it costs time while the cause stays.",
      "A crew that changes nothing is not unwilling by definition. Someone who thinks so starts pushing and stops hearing the real reason."
     ],
     "simpler": [
      "Think of a drooping plant. Looking at it more does not help. You feel whether it is too dry, too dark or in too small a pot, and then do something else.",
      "Think of a lamp that will not light. Pressing the switch harder does not help. First you check whether it is the bulb, the fuse or the power."
     ],
     "ask": [
      "r0"
     ],
     "model": {
      "id": "perf.conversation.nohelp.reasons",
      "after": 1
     }
    },
    {
     "id": "influence",
     "title": "Can they do anything about it?",
     "example": {
      "kind": "faded",
      "text": "This example is made up. For five months a packing department has seen, every Monday, how many orders left late. Nothing changes. You shadow them for a week: most late orders only arrive from production after three o’clock. The crew itself packs them within an hour.",
      "ask": "Which reason is at play here, and what do you propose?",
      "reveal": "The crew cannot reach it: the orders arrive too late. Showing it more often will not help. You propose to the plant manager that the number is discussed with production present, or that the crew gets a number it does affect, such as the time from arrival to departure. The plant manager decides."
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "unit",
     "title": "Per person or per team?",
     "teach": [
      "In research with healthcare professionals, feedback on a person’s own work seemed to work better than feedback on a team’s. In a workshop that is harder: a number per name is data about a person, and the law sets rules for it.",
      "So start per crew or per shift. If the client wants to measure per person, first ask who arranges that, usually HR, before you count anything. Someone can also keep track of his own number and keep it to himself."
     ],
     "why": [
      "A team number tells one member little about his own share. A name beside it says a lot, but soon becomes a personnel matter.",
      "Measure per name unasked and nobody trusts you any more, even if you mean well. Then you get numbers that have been made to look right."
     ],
     "simpler": [
      "Think of a shared kitchen. A note saying the dishes are left makes everyone look around. A list of names on the wall makes it personal at once.",
      "Think of a sports team. The score tells one player little about his own game. He can keep his own count, without it going up on the board."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "compare",
     "title": "Comparing with others",
     "teach": [
      "Comparing can help. In the healthcare research it seemed to work better with a comparison with the best or with a norm, and with concrete advice added.",
      "A league table is something else. It draws attention to who is on top, and then the talk is probably less about the work. Rather ask: “What does that crew do differently?” and go and look together. First check that the work is comparable."
     ],
     "why": [
      "A good example shows that it can be done and how. A place at the bottom only shows that you are losing, with no step to take.",
      "Crews with different work win or lose because of the work, not their approach. Compare them anyway and the talk is about fairness."
     ],
     "simpler": [
      "Think of learning to swim. Watching how a good swimmer moves her arms helps. Hearing that you are last in the group helps little.",
      "Think of two bakers, one with a large oven and one with a small one. Who bakes more loaves then says little about who bakes better."
     ],
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "stop",
     "title": "Stop, and change the work",
     "teach": [
      "Feedback is a tool. If it does not fit, you propose something else: another number, a smaller group, less often, or stopping altogether. If the level stays too low and daily work cannot fix it, it belongs in an improvement project.",
      "Stopping is a good answer when the crew cannot reach it or knows it already. Tell whoever runs the board: “Discussing this number does not help. I propose we take it off and change the handover.” He decides. Agree who does it and when you look. Do not promise more than you know."
     ],
     "why": [
      "Keep discussing something nobody can change and the crew learns that the meeting is a ritual. That spills over onto the other numbers.",
      "Stop without saying why and you seem to give up. With a reason and a new step, the crew sees that you take their time seriously."
     ],
     "simpler": [
      "Think of a child who hears every day that his coat is on the floor. If that does not work, you put up a hook at his height.",
      "Think of a door that keeps blowing open. You can say each time that it must be shut, or you fit a door closer."
     ],
     "ask": [
      "r4",
      "c2",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “They see it every week and do nothing with it.”",
   "recall": [
    {
     "q": "A team leader says: “They see the number every week, they just don’t want to.” What do you say?",
     "options": [
      "“Then add pressure, or nothing will change next month either.”",
      "“Then we had better show the chart more often, in the mornings.”",
      "“You are right there, motivation is the issue with that crew.”",
      "“Maybe. Can they do anything about it, and do they know what?”"
     ],
     "answer": "“Maybe. Can they do anything about it, and do they know what?”",
     "why": "Agreeing or adding pressure makes the crew the problem before anyone has looked. Showing it more often is more of what did not work."
    },
    {
     "q": "On the twentieth of the month a crew gets the numbers for the month before. Nobody remembers the weeks. What do you propose?",
     "options": [
      "Discuss the numbers sooner, soon after the work they are about",
      "Put the numbers in a thicker report with more notes",
      "Ask the crew to remember better what was going on then",
      "Print the numbers larger and hang them by the coffee machine"
     ],
     "answer": "Discuss the numbers sooner, soon after the work they are about",
     "why": "If nobody knows any more what happened, nobody can learn from it. More notes or a bigger sheet do not make the weeks fresher."
    },
    {
     "q": "The client asks you to record from Monday how many jobs each technician finishes. What do you say?",
     "options": [
      "“Fine, I will put the names of the technicians in a list and keep that list to myself.”",
      "“Good, then I’ll pin up the list with numbers instead of names.”",
      "“First I want to know who arranges that, usually HR. Until then I count per crew.”",
      "“I won’t, because measuring per person is banned in any case.”"
     ],
     "answer": "“First I want to know who arranges that, usually HR. Until then I count per crew.”",
     "why": "Your own list, or numbers instead of names, is still data about people. You do not know that it is banned, and the client stops listening."
    },
    {
     "q": "Management wants a league table of the three crews on the board. Their work differs a lot. What do you propose?",
     "options": [
      "A league table with medals, so that the crews want to overtake each other",
      "Each crew’s own trend, and a joint look at what another does differently",
      "Send the league table to the team leaders, without the crews seeing it",
      "Make the league table with a correction that you work into the numbers"
     ],
     "answer": "Each crew’s own trend, and a joint look at what another does differently",
     "why": "With unequal work, a place in the table says little. A quiet table leaks out, and your own correction makes you the referee."
    },
    {
     "q": "After five months it turns out that nothing the crew does in its own work changes the number on its board. What is the best step?",
     "options": [
      "Keep the number on the board, because removing it looks like giving up",
      "Propose that the crew comes up with a weekly action regardless",
      "Propose dropping the number, with the reason, and changing the work",
      "Give the number another colour, so that it hurts less"
     ],
     "answer": "Propose dropping the number, with the reason, and changing the work",
     "why": "Made-up actions cost time and teach that acting pays. What the crew cannot reach belongs with those who can change it."
    }
   ],
   "practice": [
    {
     "q": "You show a crew the chart of late orders. Kees says: “That chart again. There’s nothing we can do about it.” What do you say?",
     "options": [
      "“If you want to, you can surely change something about it.”",
      "“I hear that a lot, but we will just carry on discussing it anyway.”",
      "“Okay, then you need not sit in on these numbers from now on.”",
      "“What keeps it out of your reach? Show me one of the late orders.”"
     ],
     "answer": "“What keeps it out of your reach? Show me one of the late orders.”",
     "why": "Say it is a matter of wanting and he drops out. Talking on or sending him away teaches him that his point does not matter."
    },
    {
     "q": "A team leader says: “Just put up a league table with names, that will get things moving.” What do you say?",
     "options": [
      "“With names on it, HR needs a look first. What do you want to change?”",
      "“That could work, I will make one for you later this week.”",
      "“Better not, I think people will get upset about that.”",
      "“Then make it a league table without a last place, that is a bit kinder.”"
     ],
     "answer": "“With names on it, HR needs a look first. What do you want to change?”",
     "why": "Going along or softening it keeps the names on the list. He can wave off “people will get upset”. Naming HR and asking about the aim keeps the talk open."
    },
    {
     "q": "A crew sees its numbers every week but does not work any differently. Which reasons can explain that? Choose all that apply.",
     "kind": "all",
     "options": [
      "The cause is out of the crew’s reach",
      "There is no reward for the crew yet",
      "The numbers arrive weeks after the work",
      "Nobody knows what to do differently",
      "The crew’s chart on the wall is too small"
     ],
     "answers": [
      "The cause is out of the crew’s reach",
      "The numbers arrive weeks after the work",
      "Nobody knows what to do differently"
     ],
     "why": "A reward or a bigger sheet does not change what someone can do, knows or still remembers. The other three do."
    },
    {
     "q": "A crew sees its number but nothing changes. Match each reason to what you then do.",
     "kind": "match",
     "pairs": [
      [
       "They cannot change it",
       "Discuss it with whoever does control it"
      ],
      [
       "The number comes too late",
       "Discuss it closer to the work"
      ],
      [
       "They don’t know what to do",
       "Look for an approach together on the floor"
      ],
      [
       "It feels like a league table",
       "Compare with their own past"
      ]
     ],
     "why": "Each reason has its own step. A step for the wrong reason costs time without anything moving."
    }
   ],
   "situation": {
    "scene": "As a junior consultant you support a packing department. Plant manager Ingrid says: “Five months of the same number on that board. Will you show it to them every day from now on?” You know the orders arrive late from production.",
    "ask": "What do you say to Ingrid?",
    "model": "“I suggest not showing it more often. Most late orders reach the crew after three, and they can do nothing about that. My proposal is to discuss it with production there and to take it off this board. Is that what you want? Then I will track when the orders come in and show you in four weeks.”",
    "rubric": [
     "Says why showing it more often will not help",
     "Proposes another step that fits the reason",
     "Agrees a moment to look again"
    ],
    "pushback": {
     "lines": [
      "So you want to hide the number?",
      "Production says it is down to planning. So that’s that."
     ],
     "model": "Not hide it: my proposal is that the number stays but moves to the meeting with production, where someone can act on it. And if production says it is planning, I suggest we walk through one late order with them and the planner. Then we see where it gets stuck instead of guessing.",
     "rubric": [
      "Says where the number will be discussed instead",
      "Proposes going through one case together",
      "Blames nobody"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds when stopping feedback is the best answer.",
   "terms": [
    {
     "term": "Influence",
     "def": "What a crew itself can change about a number."
    },
    {
     "term": "League table",
     "def": "A list that puts crews or people in order from best to worst."
    }
   ]
  },
  {
   "id": "perf.conversation.coach",
   "gist": "The leader’s first reaction to red decides whether people keep reporting; as a coach, observe first, then give feedback in private.",
   "title": "Coaching the leader in the review",
   "pre": [
    {
     "q": "Two hospital wards have equally serious patients and equally experienced nurses. Ward A works together better, but reports far more medication errors than ward B. What is the most likely explanation, following researcher Amy Edmondson?",
     "options": [
      "On A trust is greater, so people look less for errors",
      "On A the management is stricter, so it counts more errors",
      "On A it is busier, so more goes wrong as well",
      "On A it is safer to speak, so you hear about more"
     ],
     "answer": "On A it is safer to speak, so you hear about more",
     "why": "Probably B makes as many errors, but there they stay under the table. In Edmondson’s study it was the better teams that reported more. Strict management often works the other way: people report less. So do not be pleased too soon with a ward that reports nothing."
    }
   ],
   "parts": [
    {
     "id": "look",
     "title": "Watch first",
     "teach": [
      "In this lesson you are a junior Lean consultant coaching a plant manager, who is not your boss. His first reaction to red decides whether people keep showing red.\n\nPsychological safety is a shared belief that the team is safe for interpersonal risk-taking (Edmondson, 1999). More is in Leading people (Building psychological safety).",
      "Don’t coach at once. First watch a whole review, observation sheet in hand: who talks most, what he says first at a red number, and whether anyone brings a problem that is not on the board yet."
     ],
     "why": [
      "People daring to report is what the review needs: without reports the manager steers by a rosier picture than the real one.",
      "Advise at once and you are guessing. With what you saw you can show him what his words did."
     ],
     "simpler": [
      "Think of a family where a broken vase earns a lecture. After a few times you hear nothing about vases, though they still break.",
      "Think of a coach who watches a whole match before saying anything about the defending. Then he knows what he means."
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.coach.look",
      "after": 1
     }
    },
    {
     "id": "count",
     "title": "Count questions and statements",
     "example": {
      "kind": "faded",
      "text": "This example is made up. You sit in on a plastics plant manager’s weekly review with his department heads. In 30 minutes you tally 42 statements and 6 questions from him. At both red numbers his first words are “Who was on that shift?” No head brings up anything that isn’t already on the board. Afterwards he asks: “Good meeting, right?”",
      "ask": "What do you ask him first, and which counts do you then put side by side?",
      "reveal": "Ask how he saw it. Then, in private: “I counted 42 statements and 6 questions. At both reds your first question was who was on shift. After that, nobody raised anything new.” Ask what he wants from the meeting."
     },
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "private",
     "title": "In private, and soon",
     "teach": [
      "Give feedback privately and soon after, about specific behaviour and its effect. So: what he did, what happened next. Ask what he wanted to achieve.",
      "You know the structure for it from Leading people (Feedback that lands). Speaking up to someone senior is in Negotiating and holding your ground (Disagreeing with someone more senior).\n\nSay what went well too: “At line 4 you first asked what had happened. Then Peter raised a second problem.”"
     ],
     "why": [
      "In private he need not save face in front of his people. Soon after, he still remembers the moment.",
      "Praise for a moment you saw teaches him what to do again. Criticism alone makes you the one who complains."
     ],
     "simpler": [
      "Think of a colleague who says after a meeting: you cut Sam off, and after that he said nothing. You can hear that, certainly without an audience.",
      "Think of a choir leader who says after the singing which entry was good. The singer then knows what to do again tomorrow."
     ],
     "ask": [
      "r2",
      "c1",
      "c4"
     ]
    },
    {
     "id": "try",
     "title": "One thing to try",
     "teach": [
      "Agree one behaviour, not five. Often it is the first question at red: “What do we know so far?” brings in more than “Who was on that shift?”. With no signal, the note “within normal variation, no action this week” is enough. A serious case or a crossed action line is still discussed. Agree a small sign you may give and look back together after two weeks.",
      "What goes wrong: you become the leader’s bodyguard or his scold, you give feedback in front of his team, or you coach only the juniors.\n\nSome say safety means lower standards. Edmondson disagrees: she pairs high safety with high standards.\n\nPut the review in his fixed rounds: see Land (Leader standard work and the gemba walk)."
     ],
     "why": [
      "One behaviour he can remember in the meeting. With five at once he falls back into his old reaction as soon as things get tense.",
      "Speak for him or cut him down and his team learns that you are in charge of the review."
     ],
     "simpler": [
      "Think of a tennis lesson. Watch grip, feet and eyes at once and you miss. One tip a week sticks.",
      "Think of a friend who helps you stop biting your nails. You agree on a tap on the table, not a lecture in front of others."
     ],
     "ask": [
      "r3",
      "c2",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “My door is always open. Nobody ever comes in with problems, so things must be going fine.”",
   "recall": [
    {
     "q": "You coach a plant manager and tally 30 minutes of his review: 42 statements and 6 questions from him. What share of everything he said were questions, in %?",
     "number": 12.5,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Read in the last sentence what you are taking a share of. Which of the things you tallied belong to it?",
     "why": "42 + 6 = 48 contributions; 6 / 48 = 0.125, so 12.5% were questions."
    },
    {
     "q": "You visit four teams and want to know where it is “psychologically safe”: where people dare to say what goes wrong. In which meeting do you see that most clearly?",
     "options": [
      "The meeting where people quickly agree with one another",
      "The meeting where a mistake is forgiven and they move on",
      "The meeting where someone brings up their own mistake",
      "The meeting where the mood is good and people laugh a lot"
     ],
     "answer": "The meeting where someone brings up their own mistake",
     "why": "Naming your own mistake takes courage, and you only do it if it is not held against you. A good mood or quick agreement may mean that nobody dares to say anything difficult. Forgiving a mistake is kind, but if you move on at once, you learn nothing from it. Safe is not the same as easy."
    },
    {
     "q": "Three times a plant manager did not let team leader Jan finish his sentence. After that nobody said anything, although he wants people to report problems. An hour later you speak to him privately. How do you begin?",
     "options": [
      "“You cut Jan off three times. After that it went quiet.”",
      "“Your meeting did not feel safe for people today.”",
      "“A few team leaders think you are a poor listener.”",
      "“Next time, let your people finish what they are saying.”"
     ],
     "answer": "“You cut Jan off three times. After that it went quiet.”",
     "why": "This is what you saw and what happened next, and there is no arguing about that. Then ask what he wanted to achieve with the meeting. A tip can come after that: if it comes first, he does not know why. With a judgement, or what others think, he starts to defend himself."
    },
    {
     "q": "You help a plant manager to start differently at a red number, so that people keep reporting problems. Which first question helps?",
     "options": [
      "“Who was on that shift?”",
      "“Why didn’t anyone catch this?”",
      "“Who will fix this red number by Friday?”",
      "“What do we know so far?”"
     ],
     "answer": "“What do we know so far?”",
     "why": "A question about facts invites information. “Who?” and “why didn’t anyone?” teach people to hide the next red."
    }
   ],
   "practice": [
    {
     "q": "You coach a plant manager. In his review you counted many statements and few questions from him. Afterwards he asks: “Good meeting, right?” What do you say first?",
     "options": [
      "“Oh yes, a fine meeting, a lot got covered in half an hour.”",
      "“How did you see it? After that I’d like to say what I noticed.”",
      "“To be honest, no, you did most of the talking yourself.”",
      "“I’ll leave that open, your people are a better judge of it.”"
     ],
     "answer": "“How did you see it? After that I’d like to say what I noticed.”",
     "why": "With a yes he thinks it should stay this way. A bare no puts him on the defensive, and dodging makes you useless as a coach."
    },
    {
     "q": "After his review the plant manager you coach says: “I saw a tight meeting.” You saw that after he asked who was on shift, nobody added anything. What do you say?",
     "options": [
      "“After you asked who was on shift, nothing new came up. What did you want to happen?”",
      "“Tight it was, though for my part it could be a bit more cosy.”",
      "“I think your people are a bit afraid of you, I saw it on their faces the whole meeting.”",
      "“Leave it then, if it went well for you, then that is fine too.”"
     ],
     "answer": "“After you asked who was on shift, nothing new came up. What did you want to happen?”",
     "why": "“More cosy” does not say what to do, and “afraid” is a verdict he will fight. Backing off leaves everything as it was."
    },
    {
     "q": "You coach a plant manager on how he runs his review. He says: “Just give me five things to improve, I can take it.” What do you say?",
     "options": [
      "“Great, then I’ll mail you my list of five points this evening.”",
      "“Let’s do three, so you can still manage them in the meeting and miss nothing.”",
      "“One is enough: a different first question at a red number. Shall we try it for two weeks?”",
      "“Ask your department heads, they know better what is needed.”"
     ],
     "answer": "“One is enough: a different first question at a red number. Shall we try it for two weeks?”",
     "why": "A list of five or three points disappears in the rush. Sending him to his people puts them in an awkward spot."
    },
    {
     "q": "You are going to coach a plant manager on how he runs his review. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Sit in on a whole review and tally what he does",
      "Ask him afterwards how he saw it",
      "Set beside his view what he did and what happened next",
      "From that talk, agree one behaviour to try",
      "Look back together at that behaviour after two weeks"
     ],
     "why": "Without watching you have nothing to say. His view comes before yours, and you can only look back once something has been tried."
    },
    {
     "q": "You sat in on a plant manager’s review. Match what you saw him do to the sentence you give him back afterwards.",
     "kind": "match",
     "pairs": [
      [
       "He asks a department head to say more",
       "“You asked Peter for more, and then more came.”"
      ],
      [
       "His first question is who was on shift",
       "“After your question about the shift, it went quiet.”"
      ],
      [
       "He does most of the talking himself",
       "“I counted far more statements than questions.”"
      ],
      [
       "He tells a team leader: “We need to talk about your position.”",
       "“After that sentence, the team leader said no more.”"
      ]
     ],
     "why": "Each sentence names something he did and what happened next. He can work with that, with the good moment too."
    }
   ],
   "situation": {
    "scene": "As a junior consultant you facilitate the monthly review at a metal parts plant. When the scrap number of the press shop is red for the third month, the plant manager says to its team leader in front of everyone: “If this happens again, we’ll need to talk about your position.” After the meeting he asks you: “How did I do?”",
    "ask": "What do you answer?",
    "model": "Honestly? You made it clear this is urgent. After that remark nobody said anything else, the team leader included, and he may know why scrap is up. What did you want to happen? My suggestion: next month, open the red row with “What have you found so far?”, and talk to your team leader one-to-one this week about what he needs.",
    "rubric": [
     "Credits his intent and names the effect of the specific behaviour",
     "Asks what he wanted to achieve",
     "Proposes one concrete behaviour and a private follow-up"
    ],
    "pushback": {
     "lines": [
      "People here need pressure. Without it, nothing happens.",
      "You’re a junior consultant. I’ve been running plants for twenty years."
     ],
     "model": "You know this plant far better than I do, and pressure has its place. What I saw is that after that remark the information stopped, and you need information to steer. Try one month: same standard, but open the red row with a question. If it doesn’t help, you’ve lost nothing. Shall I tally again next month?",
     "rubric": [
      "Acknowledges his experience and the role of pressure",
      "Restates the effect on information, which he needs",
      "Proposes a low-risk one-month trial with a way to check it"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how a leader’s reaction to a red number shapes what people tell him next time.",
   "terms": [
    {
     "term": "Psychological safety",
     "def": "A shared belief that the team is safe for interpersonal risk-taking, such as admitting a mistake (Edmondson, 1999)."
    },
    {
     "term": "Observation sheet",
     "def": "A simple tally of what a leader does in a meeting, such as questions against statements and first words at a red number."
    },
    {
     "term": "Interpersonal risk-taking",
     "def": "Doing something in a team that could make you look ignorant, incompetent or negative, such as admitting a mistake or bringing a red number."
    }
   ]
  },
  {
   "id": "perf.conversation.owner",
   "gist": "Give every action one name, one day and something you can see when it is done.",
   "title": "Whose action is this?",
   "pre": [
    {
     "q": "At the end of a meeting about a leaking tap someone says: “We’ll look into it.” What will probably happen to the leak?",
     "options": [
      "Nobody does it, because each thinks someone else will",
      "The team leader picks it up, he was there",
      "It gets done faster, because the whole meeting heard it",
      "It comes back by itself on the board at the next meeting"
     ],
     "answer": "Nobody does it, because each thinks someone else will",
     "why": "Without a name nobody feels addressed. The word “we” sounds like teamwork, but nobody starts tomorrow."
    }
   ],
   "parts": [
    {
     "id": "we",
     "title": "“We’ll look into it”",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. You sit in on the daily meeting; the people do not work for you. The team leader hands out the work.\n\n“We’ll look into it” sounds fine, but it is still a vague action: no name goes with it. Everyone can think someone else will do it.",
      "You may ask about it, even as a guest. The sentence you say in the meeting: “Who makes sure this happens?” Ask it calmly, as a question and not as a reproach."
     ],
     "why": [
      "An action without a name sits there until someone happens to see it. Meanwhile everyone believes it is handled.",
      "A question about the action accuses nobody. It shows what is missing, and the group fills it in themselves."
     ],
     "simpler": [
      "Think of a student house. “We should put the bins out” leaves you with a full kitchen. “Will you put them out tonight?” does not.",
      "Think of dinner with friends. Everyone says someone should get more wine. Only when somebody asks who will, does anyone go."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "day",
     "title": "One name, one day",
     "teach": [
      "An action has three things: one name, one day and something you can see when it is done. Not “Sara and Mark”, because each will wait for the other. Not “soon”, but a day.",
      "“Something you can see” is, for example, a list on the board or a part on the shelf. The sentence you say in the meeting: “What will be there on Thursday?”"
     ],
     "why": [
      "With two names nobody is really the owner. With a day the other person knows when to start, and you know when to look.",
      "Something visible prevents an argument about whether it is done. You look at it together instead of talking about it."
     ],
     "simpler": [
      "Think of a parcel. “It will arrive soon” does not help. “Thursday at your front door” does, because you know where to look.",
      "Think of a birthday cake. If two people were meant to get it, you end up with none or two. One person, one day, and it is there."
     ],
     "ask": [
      "r1",
      "c2",
      "c3"
     ]
    },
    {
     "id": "arrange",
     "title": "Making sure, or doing it",
     "teach": [
      "The owner makes sure it happens. He need not do it himself: he may ask a colleague, order something or let someone else help. He is the one who knows where it stands.",
      "More on owners is in Plan (Roles and the sponsor) and in Run (Tracking and solving issues). The sentence in the meeting: “You make sure of it; who does the work?”"
     ],
     "why": [
      "Someone who thinks being the owner means doing it all himself would rather say nothing. Then the action stays nameless.",
      "One person who knows where it stands is enough to spare you ringing around. The work itself can be shared."
     ],
     "simpler": [
      "Think of arranging a day out. One person makes sure there is a bus, but does not drive it himself.",
      "Think of a leaking tap in your rented house. You make sure it gets fixed; the plumber does the actual work."
     ],
     "ask": [
      "r2",
      "c0",
      "c1"
     ],
     "model": {
      "id": "perf.conversation.owner.arrange",
      "after": 1
     }
    },
    {
     "id": "example",
     "title": "Example: four vague actions",
     "example": {
      "kind": "worked",
      "text": "This example is made up. A daily meeting in a workshop. At the end four vague actions are on the board. With the team leader you make them concrete; the table shows each action vague and clear.\n\nVague: “Check stock.” Clear: “Kees counts the bearings, Thursday, number on the board.”\nVague: “Call planning.” Clear: “Sara calls planning, today, new date on the job slip.”\nVague: “Make an instruction.” Clear: “Mark arranges the instruction, Friday, at the machine.”\nVague: “Have a look.” Clear: “Ahmed tests the pump, tomorrow, result in the log.”\n\nWhether the action then helped is in the lesson “Actions that really close”."
     },
     "pictures": [
      {
       "id": "perf.conversation.owner.table",
       "alt": "Table of four actions: vague in one column, clear with name, day and visible result in the other."
      }
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear in projects: “But we talked about that? I thought you were doing it.”",
   "recall": [
    {
     "q": "At the end the team leader says: “We really must sort that out.” You may think along. What do you say?",
     "options": [
      "“Good point. I’ll note it, done.”",
      "“Good point. I’ll pick up that action myself, then it’s sorted.”",
      "“Good point. Whose name goes down next to that action?”",
      "“Good point. Next week we can have another look at it together in the meeting.”"
     ],
     "answer": "“Good point. Whose name goes down next to that action?”",
     "why": "Putting it on the list does not yet say who will do it. Take it yourself and the consultant does the crew’s work. Putting it off leaves it lying."
    },
    {
     "q": "The action board says: “Sara and Mark: check pumps, this week.” Next week you want to be able to see whether it was done. Which line is best to write for that?",
     "options": [
      "“Sara and Mark: look at the pumps together, done by Friday.”",
      "“Crew: check pumps, Friday, result on the board.”",
      "“Sara: check pumps, this week, as soon as it is quiet.”",
      "“Sara: check pumps, Friday, result on the board.”"
     ],
     "answer": "“Sara: check pumps, Friday, result on the board.”",
     "why": "With two names or with “crew” each can wait for another. “As soon as it is quiet” does not say when you look."
    },
    {
     "q": "A broken pump is on the action board. You ask Kees to own that action. He says: “I can’t own it, I can’t fix that pump myself.” What do you say?",
     "options": [
      "“Then we’ll find someone in the crew who can fix that pump himself.”",
      "“You needn’t fix it. Can you make sure it happens and know where it stands?”",
      "“I get it. I’ll put my own name next to it for now.”",
      "“Come on, with a bit of effort you can surely fix it yourself, and then the action is done too.”"
     ],
     "answer": "“You needn’t fix it. Can you make sure it happens and know where it stands?”",
     "why": "Owning is not the same as repairing it yourself: an owner makes sure it happens and knows where it stands. Put your name on it and it is no longer the crew’s, and pushing turns a question into a reproach."
    },
    {
     "q": "There are five lines with agreements on the action board. For which ones can you check later whether it really happened? Choose all that apply.",
     "kind": "all",
     "options": [
      "“Kees counts the filters, Wednesday, number on the board.”",
      "“The crew will keep filters in mind at the meeting.”",
      "“Sara arranges the new label, Friday, on the machine.”",
      "“Filters get checked as soon as possible.”",
      "“Mark and Ahmed sort out the delivery.”"
     ],
     "answers": [
      "“Kees counts the filters, Wednesday, number on the board.”",
      "“Sara arranges the new label, Friday, on the machine.”"
     ],
     "why": "Those two have one name, a day and something to see. “The crew”, “as soon as possible” and two names leave open who and when."
    }
   ],
   "practice": [
    {
     "q": "In the daily meeting Sara says: “We’ll do that.” The team leader looks at you. What do you say?",
     "options": [
      "“Say clearly what you mean, we can’t work with an action like that.”",
      "“Fine, sorted then.”",
      "“I’ll keep out of it, it’s your own meeting and action.”",
      "“Which of you is the owner of that one?”"
     ],
     "answer": "“Which of you is the owner of that one?”",
     "why": "A sharp tone puts Sara on the defensive, and assuming it works out leaves the action nameless. Looking away does not help the team leader."
    },
    {
     "q": "In the meeting you ask who will take on an action. Mark says: “Me, but I don’t know when I’ll manage.” What do you say now?",
     "options": [
      "“Pick a day when you can show something, even if it isn’t finished.”",
      "“No problem, just do it whenever you have time for it, we’ll see how it goes.”",
      "“Then the action must be done tomorrow, or it slips.”",
      "“Then someone else had better take the action, someone who does know a day.”"
     ],
     "answer": "“Pick a day when you can show something, even if it isn’t finished.”",
     "why": "Without a day nothing comes. Impose a day or find someone else and you take the choice away from Mark, who knows his own week."
    },
    {
     "q": "After a meeting four vague lines are on the board. Match each line with what it lacks.",
     "kind": "match",
     "pairs": [
      [
       "“There will be a new cart on Friday.”",
       "A name"
      ],
      [
       "“Kees emails the supplier a photo of the damage.”",
       "A day"
      ],
      [
       "“Sara looks at the instruction on Friday.”",
       "Something to see"
      ],
      [
       "“We’ll look at it as soon as possible.”",
       "All three"
      ]
     ],
     "why": "Every action needs a name, a day and something visible. What is missing, you ask out loud."
    },
    {
     "q": "You spot something broken that a team leader’s crew has to sort out. He says: “You saw it, just put your name on it on the action board.” What do you say?",
     "options": [
      "“Fine, I’ll arrange it myself, I know about this work anyway.”",
      "“I won’t, that work belongs to your crew and not to me.”",
      "“Happy to think along. Who in your crew will make sure of it?”",
      "“Put both our names down and we’ll see who does the action and when it happens.”"
     ],
     "answer": "“Happy to think along. Who in your crew will make sure of it?”",
     "why": "With your name on it the crew stops watching. A flat no costs goodwill, and with two names nobody really feels responsible."
    }
   ],
   "situation": {
    "scene": "As a junior consultant you sit in on the daily meeting of a maintenance crew. Team leader Ingrid closes with: “That rattling fan, we’ll look into it.” Nobody writes anything down.",
    "ask": "What do you say?",
    "model": "“Before we finish: who makes sure someone looks at that fan, and what will be there on Thursday? Ingrid, who in the crew would you ask?”",
    "rubric": [
     "Asks for a name and a day",
     "Asks what will be there to see",
     "Lets the team leader and crew choose"
    ],
    "pushback": {
     "lines": [
      "Does it all have to be so formal?",
      "We know perfectly well who does it."
     ],
     "model": "It needn’t be formal, one line on the board is enough. If everyone already knows, adding the name takes ten seconds. And whoever is not here tomorrow can see it too.",
     "rubric": [
      "Keeps it small",
      "Explains what the name brings",
      "Does not push as a reproach"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you recognise an action that really belongs to someone.",
   "terms": [
    {
     "term": "Owner",
     "def": "The one person who makes sure it happens and knows where it stands."
    },
    {
     "term": "Vague action",
     "def": "An action without a name, a day or something to see."
    }
   ]
  },
  {
   "id": "perf.conversation.agree",
   "gist": "Ask directly, check time, ability and permission, and make an honest no possible.",
   "title": "Making an agreement that holds",
   "pre": [
    {
     "q": "You ask a mechanic for something by Thursday. Which answer can you rely on least?",
     "options": [
      "“Thursday won’t work, but Friday after lunch will.”",
      "“Yeah sure, it’ll be fine.”",
      "“Yes, if it’s in.”",
      "“I’ll have to check that with my team leader first.”"
     ],
     "answer": "“Yeah sure, it’ll be fine.”",
     "why": "A yes without a day or condition says little about what will happen. A no, a condition or checking first are more honest."
    }
   ],
   "parts": [
    {
     "id": "direct",
     "title": "Ask directly",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. You ask people for things they agree with you; they do not work for you.\n\nAsk by name and with a day: “Ahmed, can you have the count ready on Tuesday?”",
      "Then be quiet. Silence gives him time to think. Fill it with “it needn’t be perfect” and you withdraw the question. More on keeping quiet is in the lesson “Silence as an instrument”."
     ],
     "why": [
      "A question to the whole group gets a nod. A question to one person asks for a real answer.",
      "Someone who talks on immediately never hears the answer. A few seconds of silence feel long, and the other person uses them."
     ],
     "simpler": [
      "Think of moving house. “Who can help?” in the group stays silent. “Sam, can you do Saturday at ten?” gets an answer.",
      "Think of a marriage proposal. After the question you wait. Talk on and nobody knows any more what was asked."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "check",
     "title": "Time, ability, permission",
     "teach": [
      "A yes is only worth something if three things hold. Does he have the time? Can he do it, that is, does he know how? And may he, for example from his team leader or in a system?",
      "Ask each briefly: “Does this fit your week?”, “Have you got what you need?”, “Does someone have to approve this?” When it is about his hours, his team leader decides, not you and not he alone."
     ],
     "why": [
      "People say yes out of politeness. These three questions bring up the ordinary reasons why a yes still fails.",
      "A yes that the team leader later reverses costs you both. So ask him beforehand."
     ],
     "simpler": [
      "Think of asking a babysitter. Is she free, can she handle a baby, and may she stay out until eleven? Only then you have a sitter.",
      "Think of asking to borrow a car. It must be at home, spare for the day, and his to lend."
     ],
     "ask": [
      "r1",
      "c0",
      "c2"
     ]
    },
    {
     "id": "no",
     "title": "An honest no is a gain",
     "teach": [
      "Make it easy to say no now: “If it doesn’t fit, I’d rather hear it now than on Thursday.” A no now leaves time for another day or another way. Keeping quiet and not delivering leaves none.",
      "If he says no, ask what would work. Do not push until he says yes after all: that yes will not hold. More on saying no is in Negotiating and holding your ground (Saying no and offering a trade)."
     ],
     "why": [
      "Someone who has to say yes to get rid of you will not do it. The agreement then exists only on paper.",
      "With a no on the table you can trade, move or ask the team leader together. With silence you cannot."
     ],
     "simpler": [
      "Think of a dinner. You would rather hear on Tuesday that a friend cannot come than sit beside an empty chair on Saturday.",
      "Think of a builder who honestly says he can only come in three weeks. Annoying, but you can plan around it."
     ],
     "ask": [
      "r2",
      "c1"
     ],
     "model": {
      "id": "perf.conversation.agree.no",
      "after": 1
     }
    },
    {
     "id": "if",
     "title": "“If Wednesday fails”",
     "teach": [
      "Think through the if-then beforehand: “If the part is not in on Wednesday, what will you do?” He picks the step, for instance phoning or doing other work first.",
      "Research, mostly on personal goals such as exercise or health, found that such an if-then thought out in advance helps people do what they meant to. That it holds for work agreements too is our own step."
     ],
     "why": [
      "A setback you have talked about beforehand is no surprise. He need not invent what to do on the spot.",
      "A step he thinks up himself usually fits his work better than one you dictate. So ask for his step, do not give it."
     ],
     "simpler": [
      "Think of a walk. You agree: if it rains, we go the next day. Then nobody hesitates on the day.",
      "Think of running. Someone who knows beforehand that rain means the treadmill will skip the planned training session less often."
     ],
     "ask": [
      "r3"
     ],
     "model": {
      "id": "perf.conversation.agree.if",
      "after": 1
     }
    },
    {
     "id": "repeat",
     "title": "Have it said back",
     "teach": [
      "Ask him to say the agreement back: “Can you tell me what we agreed, so I know I put it well?” That way any mistake lies in how you explained it, not in him.",
      "If you hear something else than you meant, correct it at once. Then write it where he can see it. Saying it back is a habit from practice; that it gets more agreements kept is not proven."
     ],
     "why": [
      "Two people can hear different things in one conversation. Saying it back shows that before a week is lost.",
      "Saying it is about your own explanation keeps it from feeling like a test. Otherwise it sounds as if you do not trust him."
     ],
     "simpler": [
      "Think of an order in a café. The waiter repeats it, and you hear in time that your tea became coffee.",
      "Think of an address over the phone. You read it back to the caller, because one digit is easily misheard."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. You ask Sara, a planner, for the parts list.\n\nYou: “Sara, can you send me the parts list on Thursday?” You wait.\nSara: “I think so.”\nYou: “Does it fit your week, have you got the data, and should your team leader know?”\nSara: “I have the data. Kees will need to be fine with it.”\nYou: “Then I’ll ask Kees today. And if it turns out on Wednesday that it won’t work?”\nSara: “Then I’ll ring you.”\nYou: “Could you say it back? Then I know I put it well.”"
     },
     "ask": [
      "r4",
      "r5",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “He said yes, didn’t he? Then he should have done it.”",
   "recall": [
    {
     "q": "You want Sara to send the fault list by Tuesday. Which sentence fits best?",
     "options": [
      "“Can someone send that list Tuesday?”",
      "“Sara, while you’re at it, that fault list will surely turn up some time this week, right?”",
      "“Sara, can you send me the fault list on Tuesday?”",
      "“Sara, I need that list on Tuesday, I’m counting on it.”"
     ],
     "answer": "“Sara, can you send me the fault list on Tuesday?”",
     "why": "Nobody feels asked by “someone”. A vague request gets a vague yes, and saying you count on it is an order without a question."
    },
    {
     "q": "You ask Ahmed to count something before Tuesday. He says yes. Which questions show you whether he can really manage it? Choose all that apply.",
     "kind": "all",
     "options": [
      "“Does this fit your week?”",
      "“Do you know how the count is done?”",
      "“Do you find the count important enough?”",
      "“Does your team leader need to approve this?”",
      "“You really will do this, won’t you?”"
     ],
     "answers": [
      "“Does this fit your week?”",
      "“Do you know how the count is done?”",
      "“Does your team leader need to approve this?”"
     ],
     "why": "Time, knowing how and permission are about the task itself. “Important enough” and “you really will” ask for a promise, not for a fact."
    },
    {
     "q": "You ask Kees to spend half an hour with you on Tuesday. He says: “Tuesday’s no good, I have three breakdowns waiting.” What do you say?",
     "options": [
      "“Come on, it’s just half an hour, that’ll fit your week.”",
      "“Shame. Then I’ll ask someone else in the crew.”",
      "“Put it on Tuesday anyway, we’ll see.”",
      "“Good that you say so. Which day does work?”"
     ],
     "answer": "“Good that you say so. Which day does work?”",
     "why": "Pushing gets a yes that will not hold. Going to someone else at once teaches that no is risky, and planning it anyway makes the date false."
    },
    {
     "q": "On Friday Mark will pull figures for you from a system that is sometimes down. You want to agree an if-then now: what he does if that happens. What do you ask?",
     "options": [
      "“Say the system is down on Friday, what will you do then?”",
      "“You’ll let me know if it goes wrong on Friday, won’t you?”",
      "“Shall we agree that you simply wait until it works again?”",
      "“The system won’t be down again on Friday, I hope?”"
     ],
     "answer": "“Say the system is down on Friday, what will you do then?”",
     "why": "He thinks up his own step. “You’ll let me know” does not say what he does, waiting is no step, and hoping is no plan."
    },
    {
     "q": "You want to know whether you both agreed the same thing. What do you say?",
     "options": [
      "“Repeat what I said, so I know whether you were listening.”",
      "“What will you do now, as you see it? Then I hear if I was clear.”",
      "“That’s clear, isn’t it? Then I needn’t say more about the agreement.”",
      "“I’ll email you the agreement, then it’s on paper.”"
     ],
     "answer": "“What will you do now, as you see it? Then I hear if I was clear.”",
     "why": "“Whether you were listening” sounds like a test. “That’s clear” gets a nod, and a later email comes too late to spot a misunderstanding."
    },
    {
     "q": "You ask Sara to make a list of spare parts before Friday. She says: “Yes, if my team leader is fine with it.” The team leader is not there. What do you do?",
     "options": [
      "Ask the team leader for approval and then agree the day",
      "Put it on the board, Sara said yes",
      "Ask Sara to make the list without telling the team leader",
      "Make the parts list yourself, then it is there quickly"
     ],
     "answer": "Ask the team leader for approval and then agree the day",
     "why": "Her hours belong to her team leader. Without approval the action hangs loose, going round him costs trust, and doing it yourself is not your role."
    }
   ],
   "practice": [
    {
     "q": "You ask Ahmed for the count by Tuesday. He says: “Yes, fine.” What do you say?",
     "options": [
      "“Great, I’ll see the count turn up on Tuesday then. Good luck with it!”",
      "“Are you sure? I don’t want to sit in Tuesday’s meeting with empty hands.”",
      "“Good. Does it fit beside your usual work, and do you have what you need?”",
      "“Lovely, then I’ll put your name on the board with an exclamation mark.”"
     ],
     "answer": "“Good. Does it fit beside your usual work, and do you have what you need?”",
     "why": "A bare “yes” says little. Pressing for “sure” or adding an exclamation mark puts on pressure without telling you anything."
    },
    {
     "q": "Ahmed agreed to count something before Tuesday. Now he says: “Honestly, I don’t know how to do that count.” What do you say?",
     "options": [
      "“Then I’ll ask Mark. He is sure to know how that count is done.”",
      "“You could have said so sooner, we had already agreed on Tuesday for it.”",
      "“Look in the folder, the count is probably described there.”",
      "“Shall we do it together once, before Tuesday? When do you have time?”"
     ],
     "answer": "“Shall we do it together once, before Tuesday? When do you have time?”",
     "why": "He dares to say what he cannot do. Punish that or pass it on, and next time you get a false yes."
    },
    {
     "q": "You ask three people for a task and get three different answers. Where is the problem in each answer?",
     "kind": "match",
     "pairs": [
      [
       "“I’m full this week.”",
       "He has no time for it"
      ],
      [
       "“I’ve never done that.”",
       "He does not know how to do it"
      ],
      [
       "“My team leader has to approve that.”",
       "He cannot decide it himself"
      ]
     ],
     "why": "Each problem needs another step: another day, doing it together, or bringing in the team leader."
    },
    {
     "q": "You ask a colleague to do something and want the agreement to work out. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Ask him by name and give a day",
      "Check the request is workable: time, ability and permission",
      "If it is workable, have him plan for that day going wrong",
      "Have him say back the whole agreement, plan included"
     ],
     "why": "First there is a question, then a workable yes, then the plan for setbacks. Saying it back comes last, because by then everything is in it."
    }
   ],
   "situation": {
    "scene": "You have discussed with planner Mark that he supplies the lead times for your improvement analysis. He says: “Yeah, that’ll be fine.” His team leader is Kees.",
    "ask": "What do you say to Mark now?",
    "model": "“Good. Does Thursday work next to your normal work?” I wait. “Have you got the data, and should Kees know? I’d rather have a no now than nothing on Thursday.” I wait again. “Can you tell me what we’re agreeing? Then I know if I was clear.”",
    "rubric": [
     "Asks for a day and for time, ability and permission",
     "Makes a no now possible",
     "Asks to say it back without testing him"
    ],
    "pushback": {
     "lines": [
      "That’s quite a checklist for something so small.",
      "Kees needn’t be in this, I’ll just do it."
     ],
     "model": "You’re right that it is small, so it is three short questions. Kees needn’t look on, but these are his hours. Shall we send him one line? Then you are not on your own if it runs over.",
     "rubric": [
      "Keeps it short and takes the irritation seriously",
      "Lets the team leader decide on the hours",
      "Says what Mark gets out of it"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why an honest no is better than a vague yes.",
   "terms": [
    {
     "term": "If-then",
     "def": "Agreed beforehand: if this goes wrong, then I do that."
    },
    {
     "term": "Saying it back",
     "def": "The other person repeats the agreement, so misunderstandings show up."
    }
   ]
  },
  {
   "id": "perf.conversation.promise",
   "gist": "Not kept? Say it soon and plainly, ask what happened, and take a heavier step with each repeat.",
   "title": "When an agreement was not kept",
   "pre": [
    {
     "q": "A colleague promised to send you figures on Thursday. It is Friday and you have nothing. What is a good start?",
     "options": [
      "Wait until next week, the figures may turn up by themselves",
      "Say they are not there and ask what happened",
      "Email his team leader at once",
      "Mention in the meeting that his figures are late again"
     ],
     "answer": "Say they are not there and ask what happened",
     "why": "A late action is not yet a person who fails. First you hear what got in the way, then you decide what fits."
    }
   ],
   "parts": [
    {
     "id": "first",
     "title": "The first sentence",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. This is about agreements someone made with you. Agreements between the team leader and his people are his.\n\nSay it soon and plainly: “We agreed Thursday. I haven’t got it. What happened?”",
      "Plainly means: no sigh, no “again” and no account of how awkward it is for you. A late action is not a failed person. First find out what got in the way."
     ],
     "why": [
      "Wait too long and it looks as if the agreement did not matter. What you say now need not pile up into irritation later.",
      "A question leaves room for an ordinary cause. A reproach makes the other defend himself before you know anything."
     ],
     "simpler": [
      "Think of a friend who borrowed your bike and did not bring it back. “Were you going to bring it Friday? Is something up?” works better than “you always”.",
      "Think of a train that does not come. First you ask what is going on, only then do you decide to take a taxi."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "once",
     "title": "The first time",
     "teach": [
      "The first time you ask and help. Perhaps time was short, something was missing or the agreement was understood differently. Remove the obstacle together, and pick a new day that he names.",
      "If he says he forgot, take that seriously too. Ask what would help: a reminder, a note by the machine. Do not preach: forgetting once is human."
     ],
     "why": [
      "Usually something is in the way that you do not see. Take it away, and next time he more often makes it.",
      "Preaching after one time teaches that admitting mistakes is risky. From then on you hear them too late."
     ],
     "simpler": [
      "Think of a housemate who forgot the bins. A calendar on the fridge helps more than ten minutes of preaching.",
      "Think of a child who forgets the gym bag. You help with a fixed spot by the door, not with an angry look."
     ],
     "pictures": [
      {
       "id": "perf.conversation.promise.flow",
       "alt": "Flow in three steps: first time ask and help, second time name the pattern, third time go to who decides."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "twice",
     "title": "The second time: the pattern",
     "teach": [
      "The second time you name the pattern, as a fact: “This is the second time the day has passed.” Then ask what keeps getting in the way. Agree something smaller or a later day that he can make.",
      "First, second and third time is a rule of thumb from practice, not research. In danger you do not count times. If someone can get hurt now, from a leak of hot oil for instance, you go straight to the supervisor on the floor. An action that is only late is not that."
     ],
     "why": [
      "Twice is no longer bad luck, but not yet a verdict. Naming the pattern is honest and lets him think along.",
      "A smaller step that succeeds is worth more than a big promise that fails again. You build trust."
     ],
     "simpler": [
      "Think of a bus that is late twice. You do not conclude the driver is lazy, you wonder what keeps going wrong on that route.",
      "Think of a sports buddy who cancels twice. Perhaps the hour does not suit him. Agree another one that does."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Mark was to send you the breakdown figures on Tuesday. The first time they did not come he said it was busy, and they arrived on Wednesday. Now another Tuesday has passed without figures.",
      "ask": "What do you say to Mark, and what do you agree?",
      "reveal": "One-to-one: “This is the second time Tuesday has passed. What keeps getting in the way?” If Tuesday is full, you agree a later day or fewer figures. If it happens a third time, you first tell Mark that you will go to his team leader."
     },
     "ask": [
      "r2",
      "c4"
     ]
    },
    {
     "id": "third",
     "title": "Third time: him first",
     "teach": [
      "The third time calls for escalating: you take it to someone who can decide, usually his team leader. He hears that from you first: “I’m going to talk to Kees about this, because without those figures I can’t go on. Do you want to be there?”",
      "Tell Kees the facts: what was agreed, what did not come and what you already tried. No verdict on the person. His effort is for the team leader to judge."
     ],
     "why": [
      "If he hears it from someone else, it feels like an attack behind his back. From you he can still do something.",
      "The team leader divides time and work. You cannot decide what goes first, he can."
     ],
     "simpler": [
      "Think of a neighbour with loud music. After asking twice you go to the landlord, but you tell the neighbour first that you will.",
      "Think of a group assignment. Before going to the teacher, you tell the classmate first. Then he can still respond."
     ],
     "ask": [
      "r3",
      "c2",
      "c3"
     ]
    },
    {
     "id": "where",
     "title": "In the group or apart?",
     "teach": [
      "A missed agreement is usually discussed apart, one-to-one. In the group it feels like a sentence, and people save face. Only the status may show: the board says the action is still open.",
      "If the whole crew promised you something, the group is fine. Then you talk about the action and not about who failed."
     ],
     "why": [
      "Nobody learns anything while feeling ashamed. Apart, he can say honestly what went wrong.",
      "A group talk about a group agreement lets everyone think along. About one person it becomes a public reckoning."
     ],
     "simpler": [
      "Think of a choir member who misses a note. A word after rehearsal works better than saying it before the whole choir.",
      "Think of a family. If everyone forgot the chores, you discuss it at the table. If one child did, you take them aside."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "older",
     "title": "When he is older than you",
     "teach": [
      "If he is much older or more experienced, say the same sentence, without an apology first and without a lecture. Ask for his knowledge: “What do you see that I missed?” Respect is in asking, not in keeping quiet.",
      "Do not skirt the issue out of awe. Say it, one-to-one, and stick to the agreement. Disagreeing with someone senior is in Negotiating and holding your ground (Disagreeing with someone more senior)."
     ],
     "why": [
      "Keeping quiet out of respect helps nobody: you lack the figures and he does not know it matters. A calm sentence does no harm.",
      "Someone with long experience often sees a reason you do not know. Asking brings it to the table."
     ],
     "simpler": [
      "Think of a grandad who promised to fix your bike. Kindly asking how it stands is not rude. Silence leaves you walking.",
      "Think of an elderly neighbour who was to take in a parcel. You just ask, with a smile, and listen."
     ],
     "ask": [
      "r5"
     ],
     "model": {
      "id": "perf.conversation.promise.older",
      "after": 1
     }
    }
   ],
   "said": "What you hear in projects: “I didn’t say anything, he’s been here twenty years.”",
   "recall": [
    {
     "q": "Kees promised to send the readings on Thursday. They are not there. What do you say?",
     "options": [
      "“Late again, Kees. Thursday was clear, surely?”",
      "“Kees, send them whenever it suits.”",
      "“Kees, I have passed it on to your team leader, so now you know.”",
      "“Kees, Thursday was the day. What got in the way?”"
     ],
     "answer": "“Kees, Thursday was the day. What got in the way?”",
     "why": "With “again” he starts defending himself. “Whenever it suits” removes the agreement, and telling the lead at once skips the question."
    },
    {
     "q": "Kees promised to deliver figures and did not. It is the first time. He says: “I simply forgot.” What do you do?",
     "options": [
      "Agree a reminder or fixed spot and a new day",
      "Explain why agreements matter so much for the project",
      "Ask his team leader to say something about it",
      "Pull the figures from the system yourself and drop the agreement"
     ],
     "answer": "Agree a reminder or fixed spot and a new day",
     "why": "Forgetting once needs help, not a lecture or a boss. Do it yourself, and Kees learns that you will always catch it."
    },
    {
     "q": "Kees promised you something and misses the agreed day for the second time. Which steps fit now? Choose all that apply.",
     "kind": "all",
     "options": [
      "Say he obviously doesn’t find the agreement important",
      "Say that this is the second time",
      "Ask what keeps getting in the way",
      "Inform the director straight away",
      "Agree something smaller or a later day"
     ],
     "answers": [
      "Say that this is the second time",
      "Ask what keeps getting in the way",
      "Agree something smaller or a later day"
     ],
     "why": "You name the pattern as a fact and look for the cause. A verdict on his effort or bringing in the director is a leap."
    },
    {
     "q": "Kees promised some readings. Now he has failed to deliver them for the third time, even after a new day. What do you say to him?",
     "options": [
      "“I’ll drop it, but your team leader hears it from me this afternoon.”",
      "“Like this you are holding up the project and you know it.”",
      "“I’m taking this to your team leader. I’m telling you first.”",
      "“Forget it, I’ll find someone else who does send the readings.”"
     ],
     "answer": "“I’m taking this to your team leader. I’m telling you first.”",
     "why": "Going behind his back destroys trust. A verdict on him does not help, and finding a replacement is not up to you."
    },
    {
     "q": "A mechanic has not finished his action for you. Where do you discuss it?",
     "options": [
      "In the daily meeting, so that the crew learns from it",
      "Apart, one-to-one, and the board shows it is still open",
      "In an email to the whole crew with his name on the action",
      "Nowhere, since an unfinished action happens to the best of us"
     ],
     "answer": "Apart, one-to-one, and the board shows it is still open",
     "why": "In front of the group he saves face. An email to all is public, and saying nothing makes the agreement worthless."
    },
    {
     "q": "On Tuesday you agreed that a mechanic would check something on a machine. He did not. He is twenty years older than you and knows the machine better. What do you say?",
     "options": [
      "“Sorry to mention it, it’s probably me, but I’m waiting for the action.”",
      "“With your experience I honestly expected better.”",
      "“We agreed Tuesday. What do you see in that machine that I missed?”",
      "“I won’t mention the agreement, you surely know what you’re doing.”"
     ],
     "answer": "“We agreed Tuesday. What do you see in that machine that I missed?”",
     "why": "Apologising shrinks the question, a jab about experience hurts, and silence leaves you without data. A question draws out what he knows."
    }
   ],
   "practice": [
    {
     "q": "Ahmed was to send you the list on Monday, late for the first time. What do you say?",
     "options": [
      "“Ahmed, I’m missing Monday’s list. Is something not working?”",
      "“Ahmed, I expected the list on Monday. That was the agreement, you know.”",
      "“No stress, I’ll see if I can make the list myself.”",
      "“Ahmed, I can’t work like this, do you get that?”"
     ],
     "answer": "“Ahmed, I’m missing Monday’s list. Is something not working?”",
     "why": "The open question makes it easy to say what is going on. A reproach or taking over shuts that talk down."
    },
    {
     "q": "Ahmed promised you a list from the system. It is not there. He says: “The export hasn’t worked since the update.” What do you say now?",
     "options": [
      "“We agreed Monday, you could have told me that then.”",
      "“Then let’s sort it out together. By which day can you have the list?”",
      "“Annoying for you, but the list is still needed.”",
      "“Then I’ll sort the export with IT and you needn’t do a thing, I’ll give you the list.”"
     ],
     "answer": "“Then let’s sort it out together. By which day can you have the list?”",
     "why": "What holds him up is now on the table. A reproach or just repeating the demand does not help, and taking over everything removes the agreement from him."
    },
    {
     "q": "Someone does not deliver what he promised you. Match the first, second and third time to the step that fits.",
     "kind": "match",
     "pairs": [
      [
       "First time",
       "Ask what happened and help"
      ],
      [
       "Second time",
       "Say it keeps happening and agree something smaller"
      ],
      [
       "Third time",
       "Go to his team leader, after telling him"
      ]
     ],
     "why": "The step gets heavier as it repeats. At every step you stick to the facts."
    },
    {
     "q": "A colleague fails to deliver for the third time, and you are taking it to his team leader. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Tell the colleague you are going to his team leader",
      "Give the team leader the facts, and say the colleague knows",
      "Let the team leader decide, on those facts, what happens"
     ],
     "why": "He hears it first. Only then the facts go to the team leader, and he decides on time and effort."
    },
    {
     "q": "You see a mechanic working on a running machine without its guard. There is already an action about that guard on the board, with a day that has not passed yet. What do you do?",
     "options": [
      "Bring in the supervisor on the floor at once",
      "Wait until the agreed day of that action has passed",
      "Mention the missing guard at the next meeting about safety",
      "Speak to the mechanic about the action tomorrow"
     ],
     "answer": "Bring in the supervisor on the floor at once",
     "why": "Safety does not wait for a rule of thumb about repeats. Waiting, meeting or putting it off until tomorrow leaves the danger in place."
    }
   ],
   "situation": {
    "scene": "Now you are not the consultant: you captain your hockey team. Wim, twenty years older than you, was to bring the goalkeeper kit. It was not there, for the first time. After training you stand by the cars.",
    "ask": "What do you say to Wim?",
    "model": "“Wim, the keeper kit wasn’t there this afternoon. Did something come up?” I wait. If he forgot, I say: “It happens. Shall I message you on Thursday evening, or will you put it in your boot now?”",
    "rubric": [
     "Says it plainly, without apology or reproach",
     "Asks what got in the way",
     "Offers help for next time"
    ],
    "pushback": {
     "lines": [
      "I’ve been playing longer than you’ve been alive.",
      "It was only a training session, wasn’t it?"
     ],
     "model": "True, and that is why I ask you: you know how it should go. It was training, but the keeper couldn’t join in. Would it help if I send you a message on Thursday?",
     "rubric": [
      "Acknowledges his experience without dropping the matter",
      "Names what the effect was",
      "Brings something for next time"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what you do differently the first, second and third time.",
   "terms": [
    {
     "term": "Missed agreement",
     "def": "What was promised and is not there on the agreed day."
    },
    {
     "term": "Escalating",
     "def": "Taking it to someone who can decide, after the other has heard it from you."
    }
   ]
  },
  {
   "id": "perf.conversation.peers",
   "gist": "As long as you chase everyone, the team need not: hand it back and step back.",
   "title": "A team that holds each other to it",
   "pre": [
    {
     "q": "Every week you remind everyone of their action, and it works. What happens when you leave?",
     "options": [
      "The team carries on, because the habit of doing actions is there now",
      "The actions go faster without your messages",
      "It will probably stop, because you were the engine",
      "Someone on the team takes over your reminders at once"
     ],
     "answer": "It will probably stop, because you were the engine",
     "why": "Someone who is always reminded need not watch. When the reminder goes, nothing stands in its place."
    }
   ],
   "parts": [
    {
     "id": "chase",
     "title": "You chase everyone",
     "teach": [
      "In this lesson you are a junior Lean consultant at a client. You guide a team; you are not their boss and one day you leave.\n\nAs long as you chase everyone, nobody has to hold each other to anything. Leading people (Team dynamics) lists it as a warning sign: only the consultant chases missed actions.",
      "You usually do it with good intentions: it has to happen. In practice, though, the team learns that you guard the agreements. In group tasks people often do less when nobody sees their share. A name everyone can see helps against that."
     ],
     "why": [
      "A consultant who is the engine delivers a result that stops when he leaves. The client pays to be able to do it himself.",
      "If you always ask, the team leader need not. Then the question stays yours."
     ],
     "simpler": [
      "Think of a parent who checks the school bag every single morning. The child never learns to do it alone.",
      "Think of a friend who keeps checking the date of the dinner. The others stop remembering it, because he does."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "own",
     "title": "The team’s own agreements",
     "teach": [
      "Agree with the team leader that the team chooses its own goal and agreements. Each piece gets an owner everyone can see, on the board. The team leader asks the question, not you: “Who has something open, and what do you need?” If one team member asks another about an action, let it happen.",
      "Whether holding each other to it also makes teams perform better we do not know for sure; the research is thin. The aim is that the work also runs without you."
     ],
     "why": [
      "What people chose themselves they are more willing to defend and guard. A visible name makes quietly dropping out harder.",
      "The team leader is still there when you have gone. His question stays, yours does not."
     ],
     "simpler": [
      "Think of a group of friends planning a day out together. Each picks a job and everyone sees who does what.",
      "Think of a class making its own rules. They point them out to each other sooner than rules from the teacher."
     ],
     "ask": [
      "r1",
      "c3"
     ]
    },
    {
     "id": "between",
     "title": "Between two departments",
     "teach": [
      "Two departments each think the other is the owner, say of a delivery. As long as nobody says so, it lies there.",
      "Suggest that the two team leaders sit down together, and ask: “Whose piece is this, and what does the other expect from it?” You may ask the question and help write it down. They decide the owner, or else their shared boss."
     ],
     "why": [
      "Two teams pointing at each other usually both have a good reason. Without a talk nobody wins.",
      "If you pick the owner, it is your decision and either side can later ignore it."
     ],
     "simpler": [
      "Think of two neighbours with a shared hedge. Each thinks the other trims it, and it grows. One talk fixes it.",
      "Think of two housemates and the shared fridge. As long as nobody says who cleans it, it does not get done."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "mine",
     "title": "Your own missed agreement",
     "teach": [
      "If you miss an agreement yourself, say so first, in front of everyone who was there: “I promised the list for Friday. It isn’t there. That’s on me, I’ll have it Tuesday.”",
      "Short: what you promised, that it is not there, and when it will be. No long excuses. The team sees that a missed agreement may be said out loud."
     ],
     "why": [
      "What you do with your own mistake teaches more than what you say about other people’s. If you keep quiet, so do they.",
      "A long explanation sounds like a defence. One short line and a new day are enough."
     ],
     "simpler": [
      "Think of a coach who is late and simply says so. After that the players dare to say it too.",
      "Think of a parent who forgot a promise and simply admits it. The child learns that admitting it is not scary."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "back",
     "title": "A step back",
     "teach": [
      "Take a step back: tell the team leader beforehand that you will stop reminding, and ask whether he takes over. Then really stop. Something will be left lying once. Let the team see and solve it. If the team leader skips his question once, do not ask it yourself, but talk with him one-to-one.",
      "In danger you do not wait: go straight to the supervisor on the floor. Danger means that someone can get hurt. If the client risks serious harm, tell the team leader. How to keep the action list itself short is in the lesson “Actions that really close”."
     ],
     "why": [
      "Without a missed action the team does not notice it must now look itself. A small cost teaches more than your message.",
      "Stopping is not walking away if you announce it and someone takes over. Simply vanishing is."
     ],
     "simpler": [
      "Think of stabilisers on a child’s bike. Taking them off gives one wobble, and after that the child rides alone.",
      "Think of a parent who stops asking about homework. One time it goes wrong, and after that the child watches."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. An assembly team has a board with actions. You sent the reminders every Monday and have stopped, as agreed with the team leader. Ahmed’s action, a new label on the cart, is left lying.",
      "ask": "What do you do, and what does the team leader do?",
      "reveal": "You say nothing and wait. There is no danger. The team leader asks in the meeting: “Who has something open?” Ahmed names it himself, or a colleague asks about it. Afterwards you go over with the team leader what went well."
     },
     "ask": [
      "c0",
      "c1",
      "r4"
     ],
     "model": {
      "id": "perf.conversation.peers.back",
      "after": 1
     }
    }
   ],
   "said": "What you hear in projects: “As long as you’re here it happens. After that, I don’t know.”",
   "recall": [
    {
     "q": "You notice that a team picks up its actions only after you send a message. What is the best first step?",
     "options": [
      "Send a message more often, so that the pace holds",
      "Send a stricter message with the team leader in copy",
      "Take over the actions yourself, then they are surely on time",
      "Discuss with the team leader how the team can track this itself"
     ],
     "answer": "Discuss with the team leader how the team can track this itself",
     "why": "More or sharper messages make you even more the one who keeps it all going. Taking over the actions removes the work from the team altogether."
    },
    {
     "q": "You want the people in a team to hold each other to their agreements. Which things help? Choose all that apply.",
     "kind": "all",
     "options": [
      "The consultant phones whoever is behind",
      "The team chooses the agreements itself",
      "A fine for anyone whose agreement is late",
      "Each action has a visible name next to it",
      "The consultant dictates the actions"
     ],
     "answers": [
      "The team chooses the agreements itself",
      "Each action has a visible name next to it"
     ],
     "why": "If you phone or dictate the actions, it stays with you. A fine turns holding each other to it into punishing, and then people hide their mistakes."
    },
    {
     "q": "Planning and the warehouse each say the other must call off the material under the contract, meaning order a delivery. Nothing happens. What do you do?",
     "options": [
      "Decide yourself that the warehouse calls it off, to move on",
      "Ask the two team leaders together whose job this is",
      "Email the call-off rules to the people involved",
      "Wait until one of the two departments takes up the call-off"
     ],
     "answer": "Ask the two team leaders together whose job this is",
     "why": "If you choose, it is your rule. An email to many is nobody’s own, and if you wait, nothing gets delivered."
    },
    {
     "q": "You promised the analysis for Friday and do not have it. What do you say in the meeting?",
     "options": [
      "“The analysis is on its way, a lot has been going on at work lately.”",
      "“There was a problem with the data for the analysis, I couldn’t help that.”",
      "“I’ll send the analysis on later, let’s not make a big thing of it.”",
      "“I promised it for Friday and haven’t got it. It will be here Tuesday.”"
     ],
     "answer": "“I promised it for Friday and haven’t got it. It will be here Tuesday.”",
     "why": "Vagueness or blaming the data sounds like an excuse. Playing it down teaches the team that a missed day does not count."
    },
    {
     "q": "You and a team leader agreed that he would ask in his weekly meeting how the actions stand. A week later he forgets. What do you do?",
     "options": [
      "Ask the question yourself so the actions still move",
      "Say in the meeting that he is forgetting the question again",
      "Talk with him after the meeting about what got in the way",
      "Leave the question, since it is his meeting now"
     ],
     "answer": "Talk with him after the meeting about what got in the way",
     "why": "Step in and everyone leans on you again. Pointing it out in the meeting costs him face, and saying nothing leaves him alone with it."
    }
   ],
   "practice": [
    {
     "q": "You are nearly done at this client. Until now you sent the team a reminder about the actions every week. The team leader asks: “You’ll remind them again, won’t you?” What do you say?",
     "options": [
      "“Yes, I’ll do that, then the whole team can count on my weekly reminder.”",
      "“I want to stop doing that. Will you ask about the actions in your meeting?”",
      "“No, that really isn’t my job now, you should have known.”",
      "“Maybe, if I have time for the actions that week.”"
     ],
     "answer": "“I want to stop doing that. Will you ask about the actions in your meeting?”",
     "why": "Say yes and it stays with you, even once you are gone. A blunt no costs goodwill, and with “maybe” nobody knows where they stand."
    },
    {
     "q": "You are stopping your reminders: the team tracks its actions on a board itself. The team leader asks, worried: “And if something then goes wrong?” What do you say?",
     "options": [
      "“That’s for the department then, I’ll be gone by that time.”",
      "“Then I’ll take over the actions again, don’t you worry.”",
      "“The board will show it. In danger I go to the supervisor on the floor.”",
      "“That won’t happen, the team can carry those actions perfectly well and I’ll watch.”"
     ],
     "answer": "“The board will show it. In danger I go to the supervisor on the floor.”",
     "why": "Waving it off or promising everything does not ease his worry. Say what he can see and when you would still step in."
    },
    {
     "q": "You work with a team as a consultant and are slowly stepping back. Match what happens to what you do.",
     "kind": "match",
     "pairs": [
      [
       "Actions move only after your message",
       "Have the team leader ask about the actions himself from now on"
      ],
      [
       "Two crews point at each other over who does something",
       "Have the two team leaders choose together who does it"
      ],
      [
       "You miss an agreement yourself",
       "Say so out loud and name a new day"
      ]
     ],
     "why": "Each case asks for something else, but every time ownership becomes visible again."
    },
    {
     "q": "You want a crew to hold each other to their agreements. In the meeting one mechanic says to another, about an action left undone: “That was yours, wasn’t it?” What do you do?",
     "options": [
      "Step in and explain how to ask about an agreement politely",
      "Take over the question yourself",
      "Tell the one who asked afterwards not to do that",
      "Do nothing for a moment and let the other answer"
     ],
     "answer": "Do nothing for a moment and let the other answer",
     "why": "This is what it sounds like when colleagues hold each other to it. Cut in or forbid it, and they stop, leaving you as referee again."
    }
   ],
   "situation": {
    "scene": "For two months you have been guiding an assembly team as a junior consultant. Every Monday you send the reminders. Team leader Sara says: “Great that you do that, I never get round to it.” You leave in six weeks.",
    "ask": "What do you say to Sara?",
    "model": "“I’m gone in six weeks, so I want to stop reminding now. Will you ask on Monday in the meeting: what is open and what do you need? I’ll sit in the first weeks and say nothing, unless there is danger. What gets in your way if you want to do that?”",
    "rubric": [
     "Announces that they will stop and why",
     "Lets the team leader take over the question",
     "Asks what stands in her way"
    ],
    "pushback": {
     "lines": [
      "I really don’t have time for that.",
      "If you stop, nothing will happen."
     ],
     "model": "I believe time is tight. It is a five-minute question in a meeting you already have. If something stalls, you see it on the board, and we can talk about it while I am still here.",
     "rubric": [
      "Acknowledges that her time is short",
      "Makes the step small",
      "Admits that something may be left lying"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why a consultant must stop reminding in time.",
   "terms": [
    {
     "term": "Holding each other to it",
     "def": "Team members ask about one another’s agreements themselves."
    },
    {
     "term": "Step back",
     "def": "Announced end to guarding, so the team takes it over."
    }
   ]
  }
 ]
};
