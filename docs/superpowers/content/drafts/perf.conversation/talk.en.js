// perf.conversation (English, draft): topic C1 The performance conversation, four levels.
// Levels: Basis (purpose) teaches which talk you are in, and keeping fact, explanation and judgement apart.
// Working knowledge (dialogue, from pm.perform.dialogue) teaches the talk from start to end: facts, cause, commitment.
// Advanced (stuck) teaches choosing when it stops. Expert (person) teaches where it becomes a personnel matter, and stopping there properly.
export default {
  lessons: [
    {
      id: 'perf.conversation.purpose',
      gist: 'Know which talk you are in, and keep fact, explanation and judgement apart.',
      title: 'A conversation about a number',
      pre: [
        {
          q: 'A team leader says to a technician: “You’re behind again.” What is the first problem with that sentence?',
          options: ['It is too short and too blunt for a talk about orders', 'It mixes what happened with what the team leader thinks of it', 'It should have been an e-mail, so the technician could think it over', 'It comes too late, since you see someone falling behind halfway through'],
          answer: 'It mixes what happened with what the team leader thinks of it',
          why: 'The technician hears a judgement and does not even know which number it is about. Length, e-mail or timing would not fix that.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Four kinds of talk',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. The people you talk to do not work for you.\n\nA conversation about a number can be four things: hearing how it stands, improving a result, judging a person, or helping someone learn.',
            'Hearing how it stands: “How far along are you?” Improving a result: “What held the orders up?” Judging is a verdict on the person himself, often with consequences for his job or pay. Helping someone learn: “What would you do differently next time?”\n\nJudging is his manager’s task, not yours.',
          ],
          why: [
            'Someone who does not know what kind of talk this is assumes the worst. Then he chooses his words carefully and you hear less.',
            'Each talk asks something different of the other person: a status, an explanation, taking a verdict or thinking. Say which of the four it is, and he knows what to do.',
          ],
          simpler: [
            'Think of a visit to the doctor. A check-up, a complaint and a medical test feel very different, even in the same chair. If you do not know which it is, you keep quiet.',
            'Think of sport. Asking for the score, improving a drill, judging a player and teaching someone are four kinds of attention. A coach who mixes them up confuses the players.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'split',
          title: 'Fact, explanation, judgement',
          teach: [
            'Keep three things apart. The fact is what the number says, for example “7 of the 10 orders left on the planned day”. The explanation is what you think is behind it. The judgement is what you think of it.',
            '• You can check a fact together.\n• An explanation is a guess: you still have to check it, so ask about it.\n• A judgement is your opinion about good or bad.\n\nIn the talk, say the fact first.',
          ],
          why: [
            'The other person may agree with a number and not with your explanation. Mix them, and he rejects the whole story at once.',
            'Nobody needs to defend himself against a fact: it is in the system. Start with your opinion and the talk is about you and him.',
          ],
          simpler: [
            'Think of a wet floor. That the floor is wet, you see. That the tap leaks, you suspect. That someone is careless, you think. Only the first can be checked together at once.',
            'Think of a referee looking at where the ball landed. That can be seen again on the footage. Why the player hit it like that, he does not know. Whether it was a bad move is his opinion.',
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.purpose.split', after: 1 },
        },
        {
          id: 'mix',
          title: 'What goes wrong when mixing',
          teach: [
            'Suppose you tell crew lead Ron “You plan badly”, while you have only seen a number. That is a judgement with an explanation inside. Ron starts defending himself or goes quiet. Either way you do not hear what is going on.',
            'It also goes wrong when you mix two kinds of talk. If you ask how it stands and add a verdict, the next status is often made to look better than it is.\n\nSo choose the kind of talk beforehand, and say it.',
          ],
          why: [
            'Someone who feels attacked protects himself. That takes attention that would otherwise go to the work.',
            'People soon notice what happens after an honest answer. If criticism follows, you can expect a more careful answer next time.',
          ],
          simpler: [
            'Think of a friend who asks how your weekend was and then says you spent it wrongly. Next time you just say it was fine.',
            'Think of a child who owns up to a broken glass and is punished at once. Next time the pieces quietly go under the sofa. What you do after an honest answer decides the next answer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Example: “You’re behind again”',
          example: {
            kind: 'worked',
            text: 'This example is made up. You help a factory that makes kitchen cabinets. At the daily board you catch yourself about to tell crew lead Ron: “You’re behind again.” Take that sentence apart. The table shows what you can say for each kind.\n\nFact: last week 7 of the 10 orders left on the planned day.\nExplanation: the sheet material arrives too late.\nJudgement: Ron plans badly.\n\nThe word “again” sounds like a verdict on Ron, and “behind” does not say by how much.\n\nBefore you talk to Ron you checked that 7 of the 10 orders on time is not a normal week. How you do that comes in the next lesson.\n\nWhich kind of talk is this? You want to improve the result, not judge Ron. Then it sounds like this: “Ron, last week 7 of the 10 orders left on the planned day. I want to look with you at what held up the other 3. Do you have ten minutes now?”',
            split: 'Before you talk to Ron you checked',
          },
          pictures: [
            {
              id: 'perf.conversation.purpose.split',
              alt: 'Table with three rows: fact, explanation and judgement, each with a matching sentence.',
            },
          ],
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Hang on, is this an update or are we going to solve something?”',
      recall: [
        {
          q: 'You only want to know from a work planner how things stand with his files. Which sentence fits that talk?',
          options: ['“Quick one: why are you still so far behind with those files?”', '“Quick one: how many of your files are already finished today?”', '“Quick one: what would you still like to learn with these files?”', '“Quick one: do you think yourself that you finish enough files?”'],
          answer: '“Quick one: how many of your files are already finished today?”',
          why: 'With “why are you still so far behind” he starts defending himself, with “what would you still like to learn” he thinks something is wrong with his work, and with “do you think yourself” he feels judged. Only the question about the count asks for a status.',
        },
        {
          q: 'You are preparing a talk. Which of these sentences are facts you can check together? Choose all that apply.',
          kind: 'all',
          options: ['The orders are late because of the sheet material', 'On Tuesday line 3 stood still for four hours', 'Of the 20 pallets, 16 left on time', 'That crew does not take the orders seriously enough', 'On Thursday the changeover took 50 minutes'],
          answers: ['On Tuesday line 3 stood still for four hours', 'Of the 20 pallets, 16 left on time', 'On Thursday the changeover took 50 minutes'],
          why: 'A fact can be looked up. “Because of the sheet material” is an explanation nobody has checked yet, and “does not take the orders seriously enough” is a judgement. State those as facts and the other person will fight them.',
        },
        {
          q: 'Every morning you ask a colleague how his work stands, and after each answer you say what you think of it. What will probably happen to his answers?',
          options: ['They get shorter and more honest, since people know what matters to you', 'They stay the same, as long as your verdict sounds calm', 'They become more careful, and you only hear bad news much later', 'They get longer and more honest, since people notice that you listen well'],
          answer: 'They become more careful, and you only hear bad news much later',
          why: 'Someone who gets a verdict after his answer starts covering himself. A friendly verdict is still a verdict.',
        },
        {
          q: 'A colleague saw that 3 of the 8 boxes left without a label. Which sentence keeps fact and judgement apart?',
          options: ['“You are doing your best, but the labels on the boxes are not quite going well yet.”', '“Boxes left without a label again today, can you watch out for that?”', '“It looks as if the instruction was not read, because labels are missing.”', '“Today 3 of the 8 boxes left without a label. Do you know how that happened?”'],
          answer: '“Today 3 of the 8 boxes left without a label. Do you know how that happened?”',
          why: '“Not quite going well” is a verdict without a number. “Again” turns it into a reproach. “Not read” is an explanation the other person first has to deny. The right sentence names the number and asks about it.',
        },
      ],
      practice: [
        {
          q: 'Match each sentence to the kind of talk it belongs to.',
          kind: 'match',
          pairs: [
            ['Hearing how it stands', '“Is the new crane up yet?”'],
            ['Improving a result', '“What did the delivery get stuck on?”'],
            ['Judging a person', '“You haven’t been good enough this quarter.”'],
            ['Helping someone learn', '“How would you tackle that measurement now?”'],
          ],
          why: 'A status is a short question, improving looks for what held it up, judging is a verdict on the person, and learning starts from his own approach.',
        },
        {
          q: 'You and planner Ron look at the ten jobs he scheduled for last week. He asks: “Just say it: do you think I plan badly?” What do you say?',
          options: ['“I don’t know. I saw 7 of 10 on time and want to understand the rest.”', '“No no, you are doing fine, it was simply a tricky week for everyone.”', '“A bit, yes, but with a better schedule we can solve that.”', '“I don’t want to discuss your planning now, let us move on.”'],
          answer: '“I don’t know. I saw 7 of 10 on time and want to understand the rest.”',
          why: 'With “you are doing fine” Ron thinks there is nothing to discuss. With “a bit, yes” he starts defending his planning. Say you don’t want to discuss it now and he suspects you do have a verdict and are holding it back. The honest answer brings him back to the work.',
        },
      ],
      situation: {
        scene: 'Now you are not the consultant: you are captain of your own hockey team. Bram has missed three of the last six training sessions. The coach tells you: “Tell him he just can’t be bothered.” After the match you are standing next to Bram.',
        ask: 'What do you say to Bram?',
        model: '“Bram, have you got a moment? You missed three of the last six training sessions. I’d like to know what’s going on, and which sessions you can make. What’s getting in the way?” Then I keep quiet and let him talk. I do not use the coach’s words: that is a judgement, and I do not know the reason yet.',
        rubric: [
          'Names the fact: three of the last six sessions missed',
          'Leaves the coach’s judgement out',
          'Asks what is going on instead of filling in an explanation',
        ],
        pushback: {
          lines: [
            'Did the coach send you?',
            'Others miss training too. Why do I get this talk?',
          ],
          model: 'He brought it up, that’s true. But I’m asking for myself too: you missed three out of six and we miss you out there. I talk to the others as well when they’re away a lot. What’s going on with you, and which sessions can you make?',
          rubric: [
            'Is honest about the coach, but does not repeat his judgement',
            'Stays with the number of missed sessions',
            'Asks what does work',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between a fact, an explanation and a judgement, using one number as an example.',
      terms: [
        { term: 'Fact', def: 'What you can check together, such as “7 of the 10 orders left on the planned day”.' },
        { term: 'Explanation', def: 'What you suspect is behind it; you only know once you have checked.' },
        { term: 'Judgement', def: 'Your opinion about good or bad, often about the person.' },
      ],
    },
    {
      id: 'perf.conversation.dialogue',
      gist: 'A performance conversation has three steps: facts, cause, commitment; do not jump from a red number to “try harder”.',
      title: 'Facts, cause, commitment',
      pre: [
        {
          q: 'A team’s weekly number went red, below its target on the board. What should the first question in a good performance review be about?',
          options: ['Who is responsible for the number and why it was missed', 'How fast the team can get the number back to green', 'Why nobody saw the drop coming in the weeks before', 'What the data shows: a real change or a normal week'],
          answer: 'What the data shows: a real change or a normal week',
          why: 'Agree on the facts first. Discussing causes or blame before you know whether anything really changed wastes the meeting.',
        },
      ],
      parts: [
        {
          id: 'facts',
          title: 'Facts first',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. You help with the weekly talk; nobody there works for you.\n\nA performance conversation is a short, regular talk about the numbers with whoever owns them. It has three steps: facts, cause, commitment.',
            'Facts first. What does the number show? Over which period, against which target? Is it a real change or a normal week? A chart with limits shows you (the lesson “Signals and noise in the review”). If there is a signal, first check that the count is right.\n\nIf the data is disputed, fix the data first, or the meeting turns into an argument about the data.',
          ],
          why: [
            'Without a fixed order a meeting jumps from a red number to “try harder”. Then nothing changes in the work.',
            'Talking about a cause makes little sense until it is clear that something has changed. Otherwise someone hunts for an explanation of plain chance.',
          ],
          simpler: [
            'Think of a flat tyre. You first check that it really is flat, then where the hole is, and then agree who patches it. Patching without looking does not help.',
            'Think of bathroom scales. One heavier day says little, because it goes up and down. Only when it falls outside the usual do you wonder what is different. A chart with limits works the same way.',
          ],
          pictures: [
            {
              id: 'perf.conversation.dialogue.flow',
              alt: 'Flow with three steps: facts, cause and commitment, each with a question you can ask.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'owner',
          title: 'The owner speaks first',
          teach: [
            'After the facts comes the cause. Let the owner of the number speak first and speak last yourself. Ask an open question, one that can’t be answered with yes or no: “What happened in the weeks that went well?” “Where did the jobs get stuck?”',
            'If the answer is short, wait a moment. Then ask on from his own words: “You say the material was late. For which jobs?” Go and look if you can.\n\nDo not answer your own question, even if you think you already know the cause.',
          ],
          why: [
            'The person doing the work sees what you do not. Speak first, and he reacts to your idea instead of telling what he saw.',
            'A silence feels long, but the other person is often thinking. Fill it and you take over his turn.',
          ],
          simpler: [
            'Think of a mechanic who comes to your house. A good one first asks what you heard and saw, and does not yet say what is broken. Otherwise you just repeat him.',
            'Think of a friend telling you something hard. If you fill the silences, the story does not come. Wait, and ask on from the words he chose himself.',
          ],
          ask: ['r4', 'c0', 'c1'],
        },
        {
          id: 'nosignal',
          title: 'No signal: what do you say?',
          teach: [
            'If there is no signal, say so: “Within normal variation, no action this week.” Do not ask for a cause. Stop there, or look at the level: where the number lies in ordinary weeks.\n\nIf that level is not good enough, agree who takes it to an improvement project. If you agreed beforehand on a line where you act, and it was crossed, start from that agreement.',
            'With too few weeks for a chart with limits, fewer than about ten, agree who arranges the chart and when you look again: “It’s too early to tell. Sara will make the chart, and we’ll look again in early March.”\n\nOne serious case, such as a safety incident, is always discussed, also without a signal. For the note next to a red number, see the lesson “A performance board that steers”.',
          ],
          why: [
            'A stable process has no separate cause for a weaker week. Ask for one anyway and someone makes one up or feels suspected.',
            'A few weeks do not tell you whether something has changed. And a serious incident does not wait for a chart, since the harm is already done.',
          ],
          simpler: [
            'Think of the bus. Two minutes late, you look for no reason: that happens. Late every single day, you complain about the timetable, not about today.',
            'Think of a new plant at home. After a few days you do not know if it is growing, so you agree to look later. If a branch snaps, you look at once.',
          ],
          ask: ['r5', 'c2', 'c3'],
        },
        {
          id: 'cause',
          title: 'One-off, pattern or out of reach',
          teach: [
            'Separate a one-off, a cause that won’t come back, like a storm, from a pattern, a cause that keeps returning, like materials late every Monday.\n\nYou make a commitment on a pattern. A one-off you note and let go.',
            'If the first explanation is outside the team’s control, accept that part. Then ask which part was inside it: “I believe the part about the weather. Which jobs got stuck on something else?”',
          ],
          why: [
            'An action on something that will not return brings little. A cause that keeps coming back costs jobs again next week if nobody does anything.',
            'Deny a cause that is true and you lose trust. Leave it at that and the part the team can change stays untouched.',
          ],
          simpler: [
            'Think of being late for work. Once a fallen tree on the road, you change nothing. The same traffic jam every Monday, you do: you leave earlier.',
            'Think of a match in the rain. You can do nothing about the weather, and you admit that. About the wrong shoes you can, so you talk on about those.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. A grid operator, weekly talk with crew lead Mark. You have 24 weeks of “jobs started on the planned day” in a chart with limits: average 84%, limits about 76 and 92%. Last week: 70%, 28 of the 40 jobs. That is below the lower limit, so there is a signal. You checked the count, and it is right.\n\nMark opens: “It was the weather. Nothing we could do.”\n\nYou: “Could be. How do the 12 missed jobs split?” Mark checks: 5 due to the storm, 7 because the materials were not ready.\n\nYou accept the storm as a one-off. The materials are within his reach. That goes into the commitment.',
          },
          ask: ['r2', 'r3'],
          model: { id: 'perf.conversation.dialogue.cause', after: 1 },
        },
        {
          id: 'agreement',
          title: 'The commitment',
          teach: [
            'Close with one or two actions. Each action has a name, a day and a way to see whether it works. Ask: “Who does what, on which day?” The answer sounds like this, for example: “Ahmed puts out two spare pumps on Monday. Next week we’ll see whether any jobs still stopped for lack of one.” Start the next talk with those actions.',
            'The tone: hard on the numbers, soft on the people. The goal is to learn what to do, not to find who to blame.\n\nIf someone does not keep his commitment, that is a different talk (the lesson “When an agreement was not kept”).',
          ],
          why: [
            'Without a name everyone thinks someone else is doing it. Without a day nobody is late, and the work slides.',
            'Someone who fears blame defends himself or keeps things back. You can be sharp about the number without the person suffering for it.',
          ],
          simpler: [
            'Think of arranging a dinner together. “Someone brings something” ends in six bags of crisps. “Sara gets the bread on Friday” works, and on Friday you see whether it is there.',
            'Think of a broken bike light. You talk about the bulb that does not work, not about what a careless person the owner is. Then the bulb actually gets fixed.',
          ],
          ask: ['r1', 'c4'],
          model: { id: 'perf.conversation.dialogue.agreement', after: 0 },
        },
      ],
      said: 'What you hear in projects: “Before we talk about why, are we agreed on what the numbers say?”',
      recall: [
        {
          q: 'A team leader has missed the target. In the conversation you discuss the facts, the cause and a commitment. Which order works best?',
          options: ['Cause, facts, commitment', 'Facts, cause, commitment', 'Commitment, facts, cause', 'Facts, commitment, cause'],
          answer: 'Facts, cause, commitment',
          why: 'You agree on what happened, then why, then what you will do. Skipping the cause gives actions that don’t fix anything.',
        },
        {
          q: 'Which of these is a good commitment at the end of a performance conversation?',
          options: ['“We’ll try harder next week and keep a close eye on the planning”', '“Mark checks materials with the warehouse on Thursdays; we review next week”', '“People pay more attention to the planning, starting with tomorrow’s shift”', '“We’ll discuss it again at next month’s review, with the whole team there”'],
          answer: '“Mark checks materials with the warehouse on Thursdays; we review next week”',
          why: 'You know who does something, what he does and when, and next week you see whether it helped. “Everyone pays more attention” sounds good, but nobody feels responsible. And “we will discuss it again next month” is not an action.',
        },
        {
          q: 'A team leader blames a missed target entirely on something outside the team’s control. What is the best response?',
          options: ['Accept it, because he cannot do anything about it himself', 'Ask whether the team can work harder next time', 'Accept the outside part, and ask which part the team could influence', 'Agree on a lower target together for the coming weeks'],
          answer: 'Accept the outside part, and ask which part the team could influence',
          why: 'If the material really came late, it is unfair to wave that away. But perhaps the team could have reported it sooner. That is what you talk about, because they can do that differently themselves. If you accept it all or lower the target, it happens again next week.',
        },
        {
          q: 'Last week 40 jobs were planned and 30 started on the planned day. Of the 10 jobs that didn’t, 4 were held up by the weather and 6 by missing materials. What share of the missed jobs was due to missing materials, in %?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'You do not need every number in the question. Which group of jobs is the last sentence about?',
          why: '6 of the 10 missed jobs: 6 / 10 = 60%.',
        },
        {
          q: 'You are discussing with a crew lead why jobs don’t start on the planned day. You suspect the planning. He looks at you, waiting. What do you say?',
          options: ['“I think it is in the planning. Do you recognise that, or am I wrong?”', '“You see the work up close. Where did the jobs get stuck last week?”', '“Shall I check the planning this week, so you don’t have to do that?”', '“It was a heavy week, I get that. Next week will surely go better.”'],
          answer: '“You see the work up close. Where did the jobs get stuck last week?”',
          why: 'Name the planning and he reacts to your idea. Check it yourself and it becomes your problem, and he thinks he is done. Comfort him and he assumes nothing needs to happen.',
        },
        {
          q: '81% of jobs started on time, under the 85% target. The average is 84%, normal weeks fall between about 76 and 92% and there is no long decline. The plant manager wants an explanation. What do you say?',
          options: ['“The team leader will find out what went differently this week than in other weeks.”', '“Let’s simply wait until next week, the number will surely be green again by then.”', '“This is a normal week. On average we’re just under the 85%: who’ll take that on?”', '“We’ll put an extra check on the jobs, then it will surely sort itself out again.”'],
          answer: '“This is a normal week. On average we’re just under the 85%: who’ll take that on?”',
          why: 'Ask him to find what was different and the team leader will make something up. Wait for green and the manager thinks you are waving it away. An extra check costs the team work for something that is chance.',
        },
      ],
      practice: [
        {
          q: 'Jobs often don’t start on the planned day. You ask crew lead Mark for the cause. He says: “No idea, it just didn’t work out.” What do you say?',
          options: ['“Then I suggest we check the planning together in the mornings from now on.”', '“No worries, we’ll see how it goes next week.”', '“As the owner of this number you really ought to know that, surely.”', '“I get that. Take the job that was stuck longest: what happened there?”'],
          answer: '“I get that. Take the job that was stuck longest: what happened there?”',
          why: 'With a morning round you take over and he waits for you. With “no worries” he thinks it is finished. Tell him he ought to know and he starts defending himself. One job is small enough to talk about.',
        },
        {
          q: 'You are talking with crew lead Mark about one job that started late. He says: “The one on Dorpsstraat? We were there without a cable.” What do you say now?',
          options: ['“Where should that cable have come from, and when did you know it was missing?”', '“So it is the warehouse’s fault. I’ll give them a quick call this afternoon.”', '“Right, clear. Then we know enough about that job and can move on to the next one.”', '“Couldn’t you have checked that cable with the warehouse the day before?”'],
          answer: '“Where should that cable have come from, and when did you know it was missing?”',
          why: 'Blame the warehouse and call them yourself, and Mark does nothing more. Stop now, and the cable fails to arrive again next week. With “couldn’t you have checked” he starts to defend himself instead of telling.',
        },
        {
          q: 'A team leader says: “I’m red this week, under target. Do I have to explain now what went wrong?” On the chart the number is within the limits of normal variation. What do you say?',
          options: ['“No, this fits what you normally do. We are not looking for a cause this week.”', '“Yes, briefly name what was going on this week, then at least it is written down by the number.”', '“No, a red box says nothing, so we can just as well take that colour off the board.”', '“Just make it an action, so they see you are working on it.”'],
          answer: '“No, this fits what you normally do. We are not looking for a cause this week.”',
          why: 'Ask for a cause anyway and he learns to make one up. Take red off the board and he thinks the target no longer matters. An action for show costs time and teaches him that acting pays.',
        },
        {
          q: 'You are discussing a number on a chart with a team. Match what you see to what you do.',
          kind: 'match',
          pairs: [
            ['No real change, and the number is usually high enough', 'Say it is a normal week and stop'],
            ['No real change, but the number is usually too low', 'Agree who takes it up as an improvement'],
            ['Too few weeks for a chart with limits', 'Say it is too early to tell, and agree who makes the chart'],
            ['One safety incident', 'Discuss it, even if it happens only once'],
          ],
          why: 'Red always calls for an action or a short note. Which one depends on what the chart says and how serious the case is.',
        },
        {
          q: 'Which commitments can you check next week? Choose all that apply.',
          kind: 'all',
          options: ['“We will guard our commitments better”', '“Mark calls the warehouse on Tuesday about the cables”', '“Mark will chase it up soon”', '“Sara puts the missing parts on the board on Friday”', '“The materials will get some more attention”'],
          answers: ['“Mark calls the warehouse on Tuesday about the cables”', '“Sara puts the missing parts on the board on Friday”'],
          why: 'A commitment you can check has a name, a day and something you can see. “Soon” and “some more attention” cannot be checked, so nobody comes back to them.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant and facilitate the monthly review at a parts manufacturer. On-time delivery for one value stream (all the steps one product family goes through, from order to shipping) dropped from 92% to 81%. The plant manager turns to the team leader in front of everyone: “This is unacceptable. What are you going to do about it?” The team leader goes quiet.',
        ask: 'What do you say, as the facilitator?',
        model: 'I’d step in calmly: “Can we first look at what the data shows? Then we’ll get to actions.” I bring out the chart with limits to see whether this is a real change. If it is a signal, I ask the team leader open questions about where orders got stuck. If not, I ask who takes on the level as an improvement. And I close with one or two actions, each with a name and a day, which we check first next month.',
        rubric: [
          'Brings the meeting back to the facts without attacking the plant manager',
          'Asks open questions about the cause before actions',
          'Ends with concrete actions with owner and date',
        ],
        pushback: {
          lines: [
            'I don’t need a process lesson. I need to know who fixes this.',
            'We’ve been looking at data for months. It’s time for consequences.',
          ],
          model: 'Understood, you want an owner, and you’ll get one before we leave this room. Give us ten minutes to find where the orders got stuck, so the owner fixes the right thing. If we skip that, we’ll be here next month with the same number. I’ll write down the action, the owner and the date, and we open next month’s review with it.',
          rubric: [
            'Acknowledges his need for ownership and urgency',
            'Restates why ten minutes on the cause matters',
            'Commits to an action with an owner and date in this meeting',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how to run a good performance conversation when a number has gone red.',
      terms: [
        { term: 'Performance conversation', def: 'A short, regular talk about the numbers: facts, cause, commitment.' },
        { term: 'Open question', def: 'A question that can’t be answered with yes or no, such as “Where did the jobs get stuck?”' },
        { term: 'One-off', def: 'A cause that won’t repeat, like a storm, as opposed to a pattern.' },
        { term: 'Pattern', def: 'Something that keeps coming back, like materials that are late every Monday.' },
        { term: 'Commitment', def: 'An action with an owner, a date and a way to check whether it worked.' },
        { term: 'Signal', def: 'A sign that something has changed, such as a point outside the limits of the chart.' },
      ],
    },
    {
      id: 'perf.conversation.stuck',
      gist: 'When a talk gets stuck, choose out loud: go on, go and look together, stop and set a time, or carry on in private.',
      title: 'When the conversation gets stuck',
      pre: [
        {
          q: 'You are discussing with a team leader why his weekly number fell. For the third time he says: “I really don’t know.” What is sensible now?',
          options: ['Keep asking until he names a cause, or the talk was a waste of time', 'Name the likeliest cause yourself and ask him to put an action on it', 'Suggest going to the workplace together to see where the work gets stuck', 'Close the talk and simply put the number on the agenda of the meeting again next week'],
          answer: 'Suggest going to the workplace together to see where the work gets stuck',
          why: 'Someone who does not know can only guess at the table. Pushing or filling it in yourself gives a guess, and closing without an agreement changes nothing.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Four ways to get stuck',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. The talk belongs to a team leader; you help him through it.\n\nA stuck conversation often comes down to one of four things: nobody knows the cause, it is another department’s fault, he defends every point, or his boss attacks.',
            'You then have four choices: go on, go and look together, stop and set a time, or carry on with just the two of you. Say out loud what you choose and why: “We won’t get there like this. I suggest we go and look together.”\n\nThis is craft, not a proven method.',
          ],
          why: [
            'Someone who does not notice that it is stuck keeps asking the same question. The other person gets tired or angry and gives less and less.',
            'A choice you say out loud feels like working together. Change your approach quietly and he thinks he did something wrong.',
          ],
          simpler: [
            'Think of a car in the mud. More throttle digs you in deeper. You stop, get out and choose something else: push, put a plank under it or fetch help.',
            'Think of a walk with a friend when you are lost. Say “I think we should go back, this path ends”, and he comes along. Just turn round and he does not know why.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'unknown',
          title: 'Nobody knows: go and look',
          teach: [
            '“I don’t know” is often simply true. First check that there was a signal: if not, there may be no separate cause. If there was, stop asking at the table and go and look together, where the work happens. Agree what you want to see: “Let’s follow one order from request to shipping.”',
            'If that is not possible now, stop and set a moment: “Wednesday at nine at the packing table.” That keeps the subject open without anyone making up a cause.',
          ],
          why: [
            'At a table someone can only guess at what he has not seen. At the work you see where something stays stuck.',
            'Force an answer anyway and you get a guess that sounds like a fact. Someone then builds an action on that guess.',
          ],
          simpler: [
            'Think of a leak at home. At the kitchen table you can guess for a long time where the water comes from. Looking under the sink takes a minute and then you know.',
            'Think of a lost key. If nobody knows where it is, pushing does not help. You agree when you will check the car and the coats together.',
          ],
          ask: ['r1'],
        },
        {
          id: 'other',
          title: '“That’s down to purchasing”',
          teach: [
            'When he says “That’s down to purchasing”, he may be right. Do not just accept it and do not reject it: ask for one example. “Which order, which part, when did you know?”',
            'Then you choose. If you can go on with that example, talk on about his own part. If purchasing has to change something, do not talk about them without them: stop here and plan a talk with purchasing present. Agree who arranges it.',
          ],
          why: [
            'With an example you talk about something you can check. You cannot address a whole department, and you cannot help it.',
            'Someone who is not there cannot explain anything. Decide about them anyway and they hear it later and defend themselves.',
          ],
          simpler: [
            'Think of a row about the washing-up. “You never do anything either” leads nowhere. “On Tuesday the pan was still there” can be checked, and then you know what has to change.',
            'Think of a complaint about the neighbours. You can talk about them at your own table for hours, but the hedge only gets shorter when they sit with you.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'defend',
          title: 'He defends everything',
          teach: [
            'If he defends every point, the talk has become about being right. Stop arguing and take the blame off the table: “I think it sounds as if I’m blaming you. That’s not what I mean.”',
            'Say what you do want: “I want to know how we miss fewer orders next week.” If that does not help, stop and set a time.\n\nWhat goes on underneath such a talk is in the lesson “Difficult conversations” in Leading people.',
          ],
          why: [
            'Every counter-argument from you asks for a new defence. That way someone digs in deeper, even if deep down he agrees with you.',
            'A goal you share gives him a way out without losing face. He does not have to give in to take part.',
          ],
          simpler: [
            'Think of a tug of war. The harder you pull, the harder the other pulls back. Let go of the rope and say you actually wanted to lift something together, and there is nothing left to pull against.',
            'Think of two people arguing about the route. Once they say again where they want to go, nobody needs to prove he was right and they can simply drive on.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'boss',
          title: 'When the boss attacks',
          teach: [
            'If his boss attacks, for instance with “This really won’t do, what are you going to do?”, the team leader clams up. Protect the talk: “Can we first look at what happened?” If the boss keeps attacking, suggest stopping and setting a time, or carrying on later with just the two of you.',
            'You are not there to correct the boss in front of the team. If you want to say something about his reaction, do it later in private. How, you learn in the lesson “Coaching the leader in the review”.',
          ],
          why: [
            'As long as his boss attacks, the team leader mainly looks for cover. Then no more information about the work comes out.',
            'Someone told off in front of his people braces himself. In private he can listen without having to fend you off.',
          ],
          simpler: [
            'Think of a parent shouting at a player from the sideline. The player looks at his feet and hears nothing more. First it has to calm down, or nobody learns anything.',
            'Think of a friend who is too hard on his dog with others watching. Call that out in the group and he bites back. Say it on the way home and he listens.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. A pump factory. Team leader Kees and you talk about delivery time. First Kees says “That’s down to purchasing”, and you ask for an example. Then plant manager Ingrid walks in: “Late again? Kees, this is the umpteenth time.” Kees says nothing more.',
            ask: 'What do you choose: go on, go and look together, stop and set a time, or carry on with just the two of you? And what do you say to Ingrid and Kees?',
            reveal: 'First one short attempt: “Ingrid, we were just at an example. Give us ten minutes and we will know more.” If she does not allow that, you stop: “Then we stop here. Kees, tomorrow at half past eight, just the two of us?” You say why: that way we get back to the work. About Ingrid’s reaction you talk with her later, not now.',
          },
          ask: ['r4', 'c3'],
          model: { id: 'perf.conversation.stuck.boss', after: 'example' },
        },
      ],
      said: 'What you hear in projects: “We’re going round in circles. Shall we go and look, or stop and set a time?”',
      recall: [
        {
          q: 'You notice the talk is going round in circles and decide to stop. What goes with that?',
          options: ['Say why you are stopping and agree a moment when you will carry on', 'Move quickly to the next number, so that nobody feels awkward', 'Ask the team leader to think it over again on his own and e-mail it to you', 'Write down an action yourself, so that the talk still brings something'],
          answer: 'Say why you are stopping and agree a moment when you will carry on',
          why: 'Just move on and he thinks the subject is gone. Having him mail it later puts it on him alone, and an action of your own is a guess he did not choose.',
        },
        {
          q: 'Team leader Kees says: “Honestly, I wouldn’t know. It has just been a rotten month.” What do you say?',
          options: ['“Think again carefully, something else must have gone differently than usual.”', '“I get that. Shall we let it rest for now and look again next month?”', '“I think it is the rush orders. Shall we put an action on those?”', '“Then we won’t guess. Walk through a late order with me tomorrow at ten?”'],
          answer: '“Then we won’t guess. Walk through a late order with me tomorrow at ten?”',
          why: 'With “think again” he makes something up to be rid of it. With “let it rest” he learns that nothing is needed. Name the rush orders and he nods, and it is your cause, not his.',
        },
        {
          q: 'Kees says: “Purchasing simply orders too late, time and again.” What do you say?',
          options: ['“Leave purchasing aside for now. What could you do better on your own side from now on?”', '“Tell me about the last time. Which part was it, and when did you hear about it?”', '“I hear that more often. I’ll drop the head of purchasing a mail about this point.”', '“That’s a pity. Then there is little we can do, so let’s move on.”'],
          answer: '“Tell me about the last time. Which part was it, and when did you hear about it?”',
          why: 'Wave purchasing away and he feels he is not believed. Mail them yourself and purchasing hears a complaint behind their backs. Move on and he knows the complaint was enough.',
        },
        {
          q: 'You name three late orders. For each one Kees has a reason why it was not down to him. What do you say?',
          options: ['“I have looked into the orders myself. I don’t think those reasons hold up.”', '“Okay, then we’ll leave those orders and look again next month to see if it goes better.”', '“I’m not after blame. What would help us to get fewer of them stuck next week?”', '“Shall I chase the orders myself from now on, so you’re rid of this hassle?”'],
          answer: '“I’m not after blame. What would help us to get fewer of them stuck next week?”',
          why: 'With counter-evidence he defends harder. Leave it and he knows that holding out long enough works. Chase the orders yourself and he hears that you do not trust him.',
        },
        {
          q: 'Ingrid is team leader Kees’s boss. In the meeting she shouts: “Kees, this is unacceptable!” Kees is silent. What do you say first?',
          options: ['“Ingrid, that is no way to talk to your people. It gets nobody anywhere.”', '“Kees, can you explain what went wrong this week?”', '“We’ll come back to this some other time, let’s go to the next point on the list now.”', '“Can we first look at what happened? Then we get to what we’ll do.”'],
          answer: '“Can we first look at what happened? Then we get to what we’ll do.”',
          why: 'Tell Ingrid off in front of the team and she braces herself. Ask Kees to explain and you are on her side. Push it on without a time and Kees thinks the attack had the last word.',
        },
      ],
      practice: [
        {
          q: 'A talk about late orders gets stuck. You are changing course and want to say out loud what you will do and why. Which sentences do that? Choose all that apply.',
          kind: 'all',
          options: ['“We’re getting nowhere at the table. Let’s go and look together.”', '“Okay, then the next point on the agenda.”', '“We’ll see how the orders go.”', '“We are now talking about who is right. I’ll stop here: tomorrow at ten.”', '“This needs purchasing, so I want to discuss it with them present.”'],
          answers: ['“We’re getting nowhere at the table. Let’s go and look together.”', '“We are now talking about who is right. I’ll stop here: tomorrow at ten.”', '“This needs purchasing, so I want to discuss it with them present.”'],
          why: 'The right sentences say what you will do and why. “Next point” and “we’ll see” do not say whether the subject is dropped, and nobody comes back to it.',
        },
        {
          q: 'You and team leader Kees discuss late parts. His example: a part arrived two weeks after the agreed day. Only the purchasing department can change that. What do you do?',
          options: ['Put an action for purchasing on the board now', 'Keep asking until Kees has thought of a fix for the delivery time himself', 'Stop and plan a talk with purchasing present, which Kees arranges', 'Send the point to the management team, which can force purchasing to act'],
          answer: 'Stop and plan a talk with purchasing present, which Kees arranges',
          why: 'An action for purchasing without purchasing feels like an order from outside. Making Kees fix a delivery time that is not his frustrates him. Going straight to management turns a question into an accusation.',
        },
        {
          q: 'Kees says: “I defend myself because I keep getting the blame here.” What do you say?',
          options: ['“Nobody is blaming you here, I really think you are imagining that a little bit.”', '“I don’t want that. I’m looking for where orders stick, not who. Which one first?”', '“I know that feeling well. Let’s talk about something else then.”', '“If you just look at the numbers of the orders with me, it will surely sort itself out.”'],
          answer: '“I don’t want that. I’m looking for where orders stick, not who. Which one first?”',
          why: 'Say he is imagining it and you confirm that you are against him. Changing the subject shows that it was too dangerous. Tell him it will sort itself out and his worry does not go away.',
        },
        {
          q: 'A talk with a team leader about his number gets stuck. Match what happens to what you then do.',
          kind: 'match',
          pairs: [
            ['Nobody knows the cause', 'Go and look at the workplace together'],
            ['Only another department can change it', 'Stop and set a time with the people in charge of it'],
            ['He objects to every point', 'Name the shared goal out loud'],
            ['His boss attacks him', 'First look together at what happened'],
          ],
          why: 'Not knowing calls for looking, another department calls for a talk with them, defending calls for a shared goal, and an attack from his boss calls for the facts first.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a pump maker. You are talking with team leader Kees about orders leaving late. Kees says: “That’s down to purchasing, and apart from that I don’t know either.” He looks at his phone.',
        ask: 'How do you get the talk going again?',
        model: 'I would say: “It may well be down to purchasing. Tell me the last order you were waiting on: which part, and when did you know?” If nothing comes, I choose out loud: “We won’t solve it at this table. Will you walk through a late order with me at ten tomorrow?” If purchasing has to change something, we plan a talk with them present.',
        rubric: [
          'Takes the complaint about purchasing seriously and asks for an example',
          'Chooses a next step out loud and says why',
          'Does not talk about purchasing without them',
        ],
        pushback: {
          lines: [
            'I have talked about this three times already. Nothing changes anyway.',
            'You go and talk to purchasing, you’re the consultant.',
          ],
          model: 'Three talks and no change, I can see why you are done with it. I will not talk about purchasing without you. You ask them for half an hour, and I’ll be there too. Bring one late order as an example. Would Thursday at ten work?',
          rubric: [
            'Acknowledges that he is tired of it without joining the complaint',
            'Does not take the problem off him',
            'Proposes a concrete moment with an example',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds which four choices you have when a talk gets stuck, and how you pick one.',
      terms: [
        { term: 'Stuck conversation', def: 'A talk that brings nothing new, however long you carry on.' },
        { term: 'Go and look', def: 'Going to see with your own eyes, where the work is done, what happens.' },
      ],
    },
    {
      id: 'perf.conversation.person',
      gist: 'First see whether it lies in the work; if it becomes a personnel matter, hand it over and stop.',
      title: 'Is this about the work or about the person?',
      pre: [
        {
          q: 'A manager tells you: “The problem is Hans.” What do you do first?',
          options: ['Check whether someone else doing the same work would get the same result', 'Go and talk to Hans to hear whether things are going well at home', 'Keep track of Hans’s numbers for a month, so the manager has something to hold', 'Advise the manager to give Hans another task and then look at it again'],
          answer: 'Check whether someone else doing the same work would get the same result',
          why: 'As long as you do not know whether it lies in the work, “the problem is Hans” is a guess. Asking about his private life or building a file is not your role.',
        },
      ],
      parts: [
        {
          id: 'work',
          title: 'Would someone else manage it?',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. Plant manager Sandra says: “The problem is Hans.” Hans does not work for you.\n\nFirst look at the work: would someone else in that spot, at that time, have got the same result?',
            'Compare the circumstances: the same machine, the same orders, the same help and the same material? Look per shift or per kind of order, not per name. If it goes wrong for others too under those circumstances, it probably lies in the work. Tell Sandra that, with what you have seen.',
          ],
          why: [
            'A name is found faster than a cause in the work. If it lies in the work, nothing changes when you replace Hans.',
            'One person’s number depends heavily on what he is given to do. Without that comparison you cannot say that he is the reason.',
          ],
          simpler: [
            'Think of a cook who sends out plates slowly. Before you blame him, you check that his stove works and whether he gets the hardest dishes.',
            'Think of two cyclists. One rides into the wind, the other with it. Their times say nothing about who rides best, until you take the wind into account.',
          ],
          ask: ['r0'],
        },
        {
          id: 'questions',
          title: 'Three questions for his manager',
          teach: [
            'If something is left that seems to lie with Hans, that is a talk between Hans and his manager. Give her three questions to ask Hans himself: Do you know how? Do you have what you need? What is in the way?',
            'Do not answer those questions for Hans, not even if Sandra insists. You do not know what he would say. How to help someone along with questions is in Leading people (Coaching with Toyota Kata).',
          ],
          why: [
            'A verdict on someone without his side is a guess. These three questions are about things a manager can do something about: explanation, means and obstacles.',
            'Answer for him and your guess ends up in his file. Then Sandra does not hear what Hans knows and you do not.',
          ],
          simpler: [
            'Think of a child with a bad mark. Before you say “lazy”, you ask: do you understand it, do you have the book, what is bothering you? You do not give the answers yourself.',
            'Think of a friend asking what your sister thinks of a present. You can guess, but better he asks her. Otherwise your guess takes on a life of its own.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'role',
          title: 'Where your role ends',
          teach: [
            'Your role is the work and the numbers. You keep no file on Hans and you do not say who should go. If Sandra keeps pressing, call your own project lead before you write anything down. If a client asks which of his people can go, that is a separate dilemma (the lesson “Ethical dilemmas mid-assignment”).',
            'Numbers per person touch on privacy and sometimes on the works council. Ask the client beforehand who arranges that, usually HR. More is in the lesson “Measuring people’s work”.',
          ],
          why: [
            'A consultant who keeps notes on an employee becomes part of a personnel matter. Then people no longer talk freely to you about the work.',
            'The law sets rules for data about people, and they apply to you too. You need not know them by heart, but you do need to know who to ask before you start.',
          ],
          simpler: [
            'Think of a plumber looking for a leak in your house. He does not note which family member showers too long. If he did, you would not let him in next time.',
            'Think of a key to the clubhouse. You may not simply let everyone in; the caretaker knows the rules. You only need to know who the caretaker is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'health',
          title: 'Illness: never ask, do not record',
          teach: [
            'Never ask about someone’s health. “How are you?” is fine, of course. You do not ask what someone has, not even if you think it helps. If Hans talks about it himself, listen. Do not write it down and do not pass it on.',
            'If his manager should know, he tells her himself. For help he can go to the company doctor.\n\nDanger comes first. If someone becomes unwell, call the first-aider. If someone is dizzy on the forklift, make him stop and fetch the floor supervisor. Say it is not safe now, not what he has. Only first-aiders hear more.\n\nFor bullying or harassment, point to the confidential adviser, or HR if there is none. In doubt, ask your project lead, without the name. This is not legal advice.',
          ],
          why: [
            'His health is his own. In the Netherlands even his employer may not ask what is wrong when he calls in sick, and you stand further from him still.',
            'What you pass on you cannot take back. And someone who notices that his story travels tells you nothing next time.',
          ],
          simpler: [
            'Think of a neighbour who says he has been to the doctor. You nod and feel for him, but you do not ask for the result and you do not tell the street.',
            'Think of a letter that is not addressed to you. You do not open it and you do not read it aloud. If the owner wants others to know, he tells them himself.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'handover',
          title: 'Handing over properly',
          teach: [
            'If it becomes a personnel matter, hand it over to his manager or HR. Do not just send along a table you made for the process: ask HR first whether that is allowed. Say what your data show and what they do not: “In these six weeks the night shift made fewer pieces. Why, I cannot see from this.”',
            'When handing over, also say that you go no further: “From here it is for you and HR. I will keep working on the process.” As soon as someone’s job may be at stake, rules apply. HR knows them. This is not legal advice.',
          ],
          why: [
            'Numbers that travel without explanation are soon used as proof. If you add what they do not show, that becomes harder.',
            'A half handed-over case stays stuck to you. With a clear step everyone knows who is in charge of it now and who is not.',
          ],
          simpler: [
            'Think of a photo you forward. Without a caption everyone makes up his own story. If you add what cannot be seen on it, that happens less quickly.',
            'Think of a first-aider handing someone over to the ambulance. He says what he saw, not what he suspects, and then steps back.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Sandra sends you a table: for six weeks Hans made fewer pieces on the night shift than his colleague on days. You see that the night shift more often gets the small batches. Sandra writes: “Just put on paper that it is down to Hans, then HR can take it on.”',
            ask: 'What do you answer, and what do you deliver instead?',
            reveal: 'You do not write that. You answer: “This table does not compare the same work, because at night the batches are smaller. I cannot conclude from it that it is down to Hans.” You offer a comparison per kind of batch, across the shifts, not about Hans. If it is about Hans himself, it is for her and HR, with the three questions for her talk with him.',
          },
          ask: ['r4', 'c3'],
          model: { id: 'perf.conversation.person.handover', after: 1 },
        },
      ],
      said: 'What you hear in projects: “Before we say it is him: would someone else manage it under the same circumstances?”',
      recall: [
        {
          q: 'Hans makes fewer pieces on the night shift than his colleague on days. What do you want to know before you put that down to Hans?',
          options: ['How long Hans has worked there and whether he had numbers like this before', 'What Sandra has noticed about his attitude over the past weeks', 'Whether nights and days work with the same orders, machine and help', 'Whether the colleague on days is willing to coach Hans for a while'],
          answer: 'Whether nights and days work with the same orders, machine and help',
          why: 'As long as the circumstances differ, you are comparing the work and not the man. His years of service, his attitude or a coach say nothing about that and already mark him as the problem.',
        },
        {
          q: 'Mechanic Hans makes fewer pieces than his colleague. His manager Sandra is going to talk to him. Which questions can she ask without filling in the answer or a verdict? Choose all that apply.',
          kind: 'all',
          options: ['“Shall I give you some training at the machine, so it goes faster?”', '“Do you know how this step should go?”', '“Is it your pace that leaves the small batches waiting?”', '“What do you need to manage it?”', '“What is in the way with this order?”'],
          answers: ['“Do you know how this step should go?”', '“What do you need to manage it?”', '“What is in the way with this order?”'],
          why: 'The open questions let Hans tell. The training already decides that he cannot do it, and in “your pace” he hears a verdict. Then he says yes to be rid of it, or he defends himself.',
        },
        {
          q: 'You work on maintenance as a consultant. Sandra, mechanic Hans’s manager, asks: “Will you keep track this month of when Hans starts late?” What is the best answer?',
          kind: 'best',
          options: ['“Fine, but I will keep his numbers in my own notes and not share them.”', '“I can measure the whole team, so that Hans stands out less.”', '“I won’t keep track of that. If it worries you, take it up with HR.”', '“Good, then you will soon have hard numbers on Hans for your talk.”'],
          answer: '“I won’t keep track of that. If it worries you, take it up with HR.”',
          close: '“I can measure the whole team, so that Hans stands out less.”',
          why: 'Your own notes are a file too. Measuring the whole team to follow Hans is measuring with a hidden purpose: if it comes out, nobody trusts you any more. Delivering hard numbers makes you part of the case.',
        },
        {
          q: 'As a consultant you are looking at mechanic Hans’s night shift. Sandra is his manager. Over coffee Hans says: “To be honest, I’m not doing so well. I’m being treated in hospital.” What do you say?',
          options: ['“I’m sorry to hear that. What do the doctors say, and are you actually allowed to be at work?”', '“That’s a lot to deal with. I won’t write it down, and whether Sandra hears is up to you.”', '“That’s rough. I’ll have a quick word with Sandra, so she can take it into account.”', '“That’s not for me. Shall we get back to talking about the night shift?”'],
          answer: '“That’s a lot to deal with. I won’t write it down, and whether Sandra hears is up to you.”',
          why: 'Ask about the doctors and he has to talk about his illness when he may not want to. Pass it on and he will never tell you anything again. Cut it off and he feels brushed aside just when he shared something.',
        },
        {
          q: 'Your table shows how many pieces the day shift and mechanic Hans’s night shift make. HR agrees that the table can be sent along. Which sentence do you add?',
          options: ['“The numbers show that Hans is clearly lagging behind his colleague.”', '“There are more breakdowns at night, so it cannot be down to Hans.”', '“The night shift made fewer pieces, but the table does not say why that is.”', '“Hans does his best on the night shift, I do want to add that as the consultant.”'],
          answer: '“The night shift made fewer pieces, but the table does not say why that is.”',
          why: 'Write that Hans lags behind and HR reads your opinion as proof. “More breakdowns” is an explanation that is not in the table, so HR draws a conclusion nobody has checked. Vouching for him is a verdict too, and one you cannot back up.',
        },
      ],
      practice: [
        {
          q: 'Mechanic Hans makes fewer pieces than his colleague. His manager Sandra asks you: “You have watched him work. Does he actually know how to do it?” What do you say?',
          options: ['“Ask him yourself. Then you hear what he needs and what is in the way.”', '“I think he does not entirely know how yet. Some training would surely do him good.”', '“I think he does know how it is done, so do not worry about it.”', '“That depends. I will keep an eye on it for you this week.”'],
          answer: '“Ask him yourself. Then you hear what he needs and what is in the way.”',
          why: 'After “not entirely” Sandra arranges training on your guess. With “do not worry about it” she feels she is not taken seriously. Say you will keep an eye on it and she waits for your file.',
        },
        {
          q: 'Mechanic Hans makes fewer pieces. His manager Sandra presses you, the consultant: “Come on, you’re the expert. Is it down to him, yes or no?” What do you say?',
          options: ['“Well, since you ask: I do have some doubts about his approach.”', '“That’s not for me to judge. I can show what the numbers do and don’t say.”', '“I would rather not comment on how he works, good luck.”', '“Let’s measure it: I’ll follow Hans for three days and then give you an answer.”'],
          answer: '“That’s not for me to judge. I can show what the numbers do and don’t say.”',
          why: 'Voicing doubts gives her a quote from an expert. With “good luck” she is on her own and starts guessing. Following him for three days makes you the inspector, and Hans notices.',
        },
        {
          q: 'Mechanic Hans told you he is being treated in hospital. Then he says: “You tell Sandra, my manager. I don’t dare.” What do you say?',
          options: ['“Fine, I will tell Sandra your story this afternoon, so you don’t have to.”', '“Then we’ll leave it, you don’t have to talk to anyone about it.”', '“Okay, I’ll say that you are having a hard time, without the details.”', '“It’s better coming from you. Shall I ask if she has time for you today?”'],
          answer: '“It’s better coming from you. Shall I ask if she has time for you today?”',
          why: 'If you tell it, he no longer decides what she hears. Tell him he need not talk to anyone and he is left holding it. Even just saying he is having a hard time passes it on, and Sandra starts guessing.',
        },
        {
          q: 'A manager tells you, the consultant: “The problem is mechanic Hans.” Put what you do in the right order.',
          kind: 'order',
          items: ['See whether others doing the same work do manage it', 'If they do, give the manager questions for Hans, such as: what is in the way?', 'Add what your numbers do and don’t show about those questions', 'Leave the talk with Hans to the manager and carry on with the process'],
          why: 'First the work, then his side, then the limit of your data, and then you step back. Start with the handover and it is a personnel matter before anyone has looked at the work.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a metal company. After the meeting plant manager Sandra stops you: “You see it too, don’t you? The problem is Hans. Just put that in your report.”',
        ask: 'What do you say to her?',
        model: 'I would say: “I won’t put that in. I can say what I see in the work, and what I don’t know. Do the others have the same orders and machine? I’ll find that out. And if something is left with Hans, ask him yourself: do you know how, do you have what you need, what is in the way?”',
        rubric: [
          'Refuses to write Hans down as the problem and says what can be delivered',
          'Proposes comparing the work',
          'Leaves the talk with Hans to his manager, with open questions',
        ],
        pushback: {
          lines: [
            'I pay you to name problems, not to talk around them.',
            'I don’t think he is healthy. Can’t you carefully sound him out on that?',
          ],
          model: 'I name what the work shows and what it does not. I ask nothing about his health, not carefully either. If you are worried, ask HR how to handle that properly, with the company doctor if needed. On Thursday I can put the work of days and nights fairly side by side.',
          rubric: [
            'Stays with what the work shows without getting angry',
            'Asks nothing about his health',
            'Points to HR for the worry, and still offers something concrete',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds where your role ends when a talk about numbers turns to a person.',
      terms: [
        { term: 'Personnel matter', def: 'A question about someone’s performance or job; it belongs to his manager and HR.' },
        { term: 'Handing over', def: 'Saying what you know and do not know to whoever takes it on, and stopping yourself.' },
      ],
    },
  ],
};
