// pm.perform (EN): Performance management: the performance conversation and coaching the leader in the review. The lessons on behaviour are in perf.behaviour, those on rhythm in perf.rhythm. The indicator lessons are in perf.kpis, the goal lessons in perf.goals, the lesson on variation in perf.variation.
export default {
  lessons: [
    {
      id: 'pm.perform.dialogue',
      gist: 'A performance conversation has three steps: facts, cause, agreement; do not jump from a red number to “try harder”.',
      title: 'The performance conversation',
      pre: [
        {
          q: 'A team’s weekly number went red, below its target on the board. What should the first question in a good performance review be about?',
          options: ['Who is responsible for the number and why it was missed', 'How fast the team can get the number back to green', 'Why nobody saw the drop coming in the weeks before', 'What the data shows: a real change or a normal week'],
          answer: 'What the data shows: a real change or a normal week',
          why: 'Agree on the facts first. Discussing causes or blame before you know whether anything really changed wastes the meeting.',
        },
      ],
      teach: [
        'A performance conversation is a short, regular talk about the numbers between a manager and the team or person who owns them; at team level often weekly, 15 to 30 minutes. It has three steps: facts, cause, commitment.\n\nMost reviews skip the middle and jump from a red number, one below target, to “try harder”.',
        'Facts. What does the number show, against which target, over which period? Is it a real change or a normal week?\n\nLook at the trend, six to eight points rather than one. Agree on the facts before discussing why. If the data is disputed, fix the data first, or the meeting turns into an argument about the data.',
        'Cause. Ask an open question, one that can’t be answered with yes or no: “What happened in the weeks that went well?” “Where did the jobs get stuck?” Go and look if you can.\n\nSeparate a one-off, a cause that won’t come back, like a storm, from a pattern, a cause that keeps returning, like materials late every Monday. If the first explanation is outside the team’s control, accept that part and ask which part was inside it.',
        'A commitment closes the conversation: one or two actions, each with an owner, a date and a way to see whether it worked. Next time, start with those actions.\n\nThe tone: hard on the numbers, soft on the people. The goal is to learn what to do, not to find who to blame. The skills behind it are in Leading people (Feedback that lands).',
        'What you see go wrong: the meeting becomes a status round where everyone reads out numbers; actions pile up without an owner; the manager answers his own questions. A useful habit: the owner of the number speaks first, the manager last.\n\nPractitioners argue about public versus private: a red number on a team board is open, but one person’s performance belongs in a private talk.\n\nA sharp question: “What did we agree last time, and did it work?”',
      ],
      example: {
        kind: 'worked',
        text: 'A grid operator, weekly review with crew lead Mark. Target: 85% of jobs start on the planned day. The last four weeks: 84, 86, 83 and 70%. Last week 40 jobs were planned and 12 didn’t start on the planned day. Mark opens with: “It was the weather. Nothing we could do.”\n\nFacts: 70% (28 of 40) is clearly below the normal 83 to 86%, so it is worth discussing.\n\nCause: you ask how the 12 missed jobs split. Mark checks: 5 were due to the storm, 7 to materials not being ready. You accept the storm as a one-off and focus on the part inside the team’s control, the materials.\n\nCommitment: Mark checks materials for next week’s jobs with the warehouse every Thursday. The next review starts with how that check went.',
      },
      said: 'What you hear in projects: “Before we talk about why, are we agreed on what the numbers say?”',
      recall: [
        {
          q: 'What is the order of the three steps in a performance conversation?',
          options: ['Cause, facts, commitment', 'Facts, cause, commitment', 'Commitment, facts, cause', 'Facts, commitment, cause'],
          answer: 'Facts, cause, commitment',
          why: 'You agree on what happened, then why, then what you will do. Skipping the cause gives actions that don’t fix anything.',
        },
        {
          q: 'Which of these is a good commitment at the end of a performance conversation?',
          options: ['“We’ll try harder next week and keep a close eye on the planning”', '“Mark checks materials with the warehouse on Thursdays; we review next week”', '“People pay more attention to the planning, starting with tomorrow’s shift”', '“We’ll discuss it again at next month’s review, with the whole team there”'],
          answer: '“Mark checks materials with the warehouse on Thursdays; we review next week”',
          why: 'It has an owner, a date and a way to check whether it worked. The others have none of these.',
        },
        {
          q: 'A team lead blames a missed target entirely on something outside the team’s control. What is the best response?',
          options: ['Accept it and move on quickly to the next number on the board', 'Tell him it sounds like an excuse and ask him to try harder next time', 'Accept the outside part, and ask which part the team could influence', 'Escalate it to his manager, who can judge whether it holds'],
          answer: 'Accept the outside part, and ask which part the team could influence',
          why: 'Denying a real outside cause costs trust. Asking about the inside part keeps the conversation on what the team can change.',
        },
        {
          q: 'Last week 40 jobs were planned and 30 started on the planned day. Of the 10 jobs that didn’t, 4 were held up by the weather and 6 by missing materials. What share of the missed jobs was due to missing materials, in %?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'Divide the jobs lost to missing materials by all missed jobs, not by all planned jobs.',
          why: '6 of the 10 missed jobs: 6 / 10 = 60%.',
        },
      ],
      situation: {
        scene: 'You facilitate the monthly performance review at a parts manufacturer. On-time delivery for one value stream (all the steps one product family goes through, from order to shipping) dropped from 92% to 81%. The plant manager turns to the team leader in front of everyone: “This is unacceptable. What are you going to do about it?” The team leader goes quiet.',
        ask: 'What do you say, as the facilitator?',
        model: 'I’d step in calmly: “Can we first look at what the data shows? Then we’ll get to actions.” I’d show the trend and ask whether the drop is spread over the month or in one week. Then ask the team leader open questions about where orders got stuck. And I’d close with one or two actions, each with an owner and date, which we check first next month.',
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
        { term: 'Pattern', def: 'A cause that keeps coming back, like materials that are late every Monday.' },
        { term: 'Commitment', def: 'An action with an owner, a date and a way to check whether it worked.' },
      ],
    },
    {
      id: 'pm.perform.coach',
      gist: 'The leader’s first reaction to red decides whether people keep reporting; as a coach, observe first, then give feedback in private.',
      title: 'Coaching the leader in the review',
      pre: [
        {
          q: 'In Amy Edmondson’s study of hospital nursing teams, the better teams reported more medication errors. What was her explanation?',
          options: ['The better teams had more new nurses on their wards', 'The better teams worked longer shifts with more patients', 'Their managers counted errors more strictly than others', 'They felt safe to speak up, so more errors came to light'],
          answer: 'They felt safe to speak up, so more errors came to light',
          why: 'They probably didn’t make more errors; they reported more, because it was safe to.',
        },
      ],
      teach: [
        'Psychological safety, in Amy Edmondson’s 1999 definition, is a shared belief that the team is safe for interpersonal risk-taking: speaking up, admitting a mistake, bringing a red number. Her earlier hospital study found that the better nursing teams reported more medication errors, apparently because they felt safe to.\n\nIn a performance review, the leader’s first reaction to red decides whether red keeps appearing.',
        'Observe before you coach. In a plant manager’s review, watch who talks most, how many questions he asks against statements he makes, his first words at a red number (“Who?” or “What happened?”), and whether anyone brings a problem that isn’t on the board yet.\n\nA simple observation sheet works: tally his questions and statements, and note his first words at each red.',
        'Give feedback privately and soon after, about specific behaviour and its effect: “When line 2 showed red, your first question was who was on shift. After that, nobody raised another problem.” Then ask what he wanted to achieve.\n\nThe basics are in Leading people (Feedback that lands); speaking up to someone senior is in Negotiating and holding your ground (Disagreeing with someone more senior).',
        'Agree one behaviour to try, not five. For example: at every red number, his first question is “What do we know so far?” Agree a small signal you may give in the meeting, and review together after two weeks.\n\nModel it yourself when you facilitate. Leader standard work, in Land (Leader standard work and the gemba walk), puts him in these meetings; your coaching makes that time count.',
        'What goes wrong: the consultant becomes the leader’s bodyguard or his scold; feedback given in front of his team; only the juniors get coached.\n\nSome argue that safety means lower standards. Edmondson disagrees: she pairs high safety with high standards. Her four zones and her toolkit for leaders are in Leading people (Building psychological safety).\n\nA sharp question for the leader: “What did people stop telling you after the last review?”',
      ],
      example: {
        kind: 'faded',
        text: 'You sit in on a plastics plant manager’s weekly review with his department heads. In 30 minutes you tally 42 statements and 6 questions from him. At both red KPIs his first words are “Who was on that shift?” No department head brings up a problem that isn’t already on the board. Afterwards he asks you: “Good meeting, right?”',
        ask: 'How do you give him feedback, and what do you propose?',
        reveal: 'Ask first how he saw it, then give the facts privately: “I counted 42 statements and 6 questions from you. At both reds your first question was who was on shift. After that, nobody raised anything new.” Ask what he wants from the meeting; most leaders say they want to hear problems early.\n\nPropose one change: at each red, his first question is “What do we know so far?”, and you tally again next week.',
      },
      said: 'What you hear in projects: “My door is always open. Nobody ever comes in with problems, so things must be going fine.”',
      recall: [
        {
          q: 'In 30 minutes of a plant manager’s review you tally 42 statements and 6 questions from him. What share of his contributions were questions, in %?',
          number: 12.5,
          tolerance: 0.5,
          unit: '%',
          hint: 'Add questions and statements to get all his contributions, then take the questions’ share.',
          why: '42 + 6 = 48 contributions; 6 / 48 = 0.125, so 12.5% were questions.',
        },
        {
          q: 'You want to judge a team’s climate using the idea of psychological safety. How did Edmondson define it?',
          options: ['A plant record of a full year without a lost-time injury in the team', 'An agreement that nobody in the team is judged on results', 'A shared belief that the team is safe for interpersonal risk-taking', 'An agreement that targets are not raised during the year'],
          answer: 'A shared belief that the team is safe for interpersonal risk-taking',
          why: 'It is about speaking up, admitting mistakes and raising problems, not about lower standards.',
        },
        {
          q: 'When do you give a plant manager feedback on how he ran the review?',
          options: ['Privately and soon, about specific behaviour and its effect', 'In the meeting itself, so that everyone sees the standard is high', 'At the end of the project, as a section in the final report', 'Not until he asks for it himself, so it isn’t pushy'],
          answer: 'Privately and soon, about specific behaviour and its effect',
          why: 'Private keeps his face; soon keeps the memory fresh; specific makes it usable.',
        },
        {
          q: 'You agree one behaviour with a plant manager for the next review. Which first question at a red number keeps people bringing problems?',
          options: ['“Who was on that shift?”', '“Why didn’t anyone catch this?”', '“Who will fix this red number by Friday?”', '“What do we know so far?”'],
          answer: '“What do we know so far?”',
          why: 'A question about facts invites information. “Who?” and “why didn’t anyone?” teach people to hide the next red.',
        },
      ],
      situation: {
        scene: 'You facilitate the monthly review at a metal parts plant. When the scrap number of the press shop is red for the third month, the plant manager says to its team leader in front of everyone: “If this happens again, we’ll need to talk about your position.” After the meeting he asks you: “How did I do?”',
        ask: 'What do you answer?',
        model: 'I’d answer honestly, in private: “You made the urgency clear. And after that remark, nobody raised anything for the rest of the meeting, including the team leader, who probably knows why scrap is up.” Then ask what he wanted to happen. I’d propose that next month he opens the red row with “What have you found so far?”, and that he sees the team leader one-to-one this week about support.',
        rubric: [
          'Credits his intent and names the effect of the specific behaviour',
          'Asks what he wanted to achieve',
          'Proposes one concrete behaviour and a private follow-up',
        ],
        pushback: {
          lines: [
            'People here need pressure. Without it, nothing happens.',
            'You’re a junior consultant. I’ve been running plants for twenty years.',
          ],
          model: 'You know this plant far better than I do, and pressure has its place. What I saw is that after that remark the information stopped, and you need information to steer. Try one month: same standard, but open the red row with a question. If it doesn’t help, you’ve lost nothing. Shall I tally again next month?',
          rubric: [
            'Acknowledges his experience and the role of pressure',
            'Restates the effect on information, which he needs',
            'Proposes a low-risk one-month trial with a way to check it',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a leader’s reaction to a red number shapes what people tell him next time.',
      terms: [
        { term: 'Psychological safety', def: 'A shared belief that the team is safe for interpersonal risk-taking, such as admitting a mistake (Edmondson, 1999).' },
        { term: 'Observation sheet', def: 'A simple tally of what a leader does in a meeting, such as questions against statements and first words at a red number.' },
        { term: 'Interpersonal risk-taking', def: 'Doing something in a team that could make you look ignorant, incompetent or negative, such as admitting a mistake or bringing a red number.' },
        { term: 'Leader standard work', def: 'A fixed list of what a leader does daily and weekly to check the process, such as attending reviews and walking the floor.' },
      ],
    },
  ],
};
