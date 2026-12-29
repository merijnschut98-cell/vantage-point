// perf.variation (English, draft): topic V3 From number to decision, four levels: act, look further or leave it; do you need another number; where do you set the action line; deciding under pressure.
// Noise, signal and the rule for red come from V1, fair comparison from V2; they are not explained again here. All examples and numbers are made up; the one study is given with its limits.
export default {
  lessons: [
    {
      id: 'perf.variation.react',
      gist: 'With a number you can act, look further or leave it; leaving it is also a choice, and you say it out loud.',
      title: 'Act, look further or leave it',
      pre: [
        {
          q: 'A weekly number disappoints and everyone in the meeting looks at the team leader. What choices does he have?',
          options: [
            'To act, because a setback simply calls for action',
            'To act, or to let someone else raise the number',
            'To act, to find out first, or to leave it on purpose',
            'To find out who caused it, and to speak to that person',
          ],
          answer: 'To act, to find out first, or to leave it on purpose',
          why: 'There are three reactions. Changing nothing is one of them, if you choose it on purpose and say so.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three reactions',
          model: { id: 'perf.variation.react.three', after: 1 },
          teach: [
            'When a number is on the table, you can do three things.\n\nAct: you change something in the work now. That fits when you know what is wrong and what helps.\n\nLook further: you first ask what is going on, with a name and a date. That fits when something seems to be there, but you do not know what.\n\nLeave it: you change nothing. That fits when you see nothing unusual and the level is good enough.',
            'This is about ordinary numbers. One serious case, such as a safety incident, is always looked into, red or not.',
          ],
          why: [
            'If all you know is “action or no action”, you step in before you know where, or push the number quietly aside.',
            'A serious case is not something to count or wait out, because someone can get hurt.',
          ],
          simpler: [
            'Think of a beep in your car. You can stop now and do something, you can have the garage look, or you drive on because you know the sound.',
            null,
          ],
          ask: ['r0'],
        },
        {
          id: 'wrong',
          title: 'Two ways to be wrong',
          teach: [
            'You can be wrong in two ways. Reacted to noise: there was nothing special and you do something anyway. People lose time and the work can become unsettled. Missed something real: something did change and you let it lie. The problem runs on.\n\nThe table sets “something real” and “nothing special” against “you react” and “you do not react”. It also shows the good outcomes: rightly reacted and rightly left alone. Looking further is reacting too. “Where control limits come from” calls the two errors Deming’s two mistakes.',
          ],
          why: ['No choice is free of risk. Someone who never wants to miss anything will react to noise more often.'],
          simpler: ['Think of a smoke alarm. If it goes off with every slice of toast, that is a nuisance. If it stays silent in a real fire, that is worse. Both can happen.'],
          pictures: [{ id: 'perf.variation.react.ways', alt: 'Table of something real or nothing special against you react or not: two good outcomes and two mistakes.' }],
          ask: ['r1', 'r2'],
        },
        {
          id: 'leave',
          title: 'Leaving it is also choosing',
          model: { id: 'perf.variation.react.leave', after: 1 },
          teach: [
            'Changing nothing can be a good decision. Then you say it. Say four things: what you see, that you are changing nothing, when you will look again and what would still make you look into it.\n\n“On-time delivery is 83. Over the last twenty weeks it was between 82 and 88. We change nothing. I will look again on Monday. If it drops below 82, I will look into it.”',
            'Say nothing, and one person thinks it is arranged and another thinks nobody cares. Is there no chart with limits yet, one that shows how far the number normally moves? Then note “too early to tell”, and who arranges that chart.\n\nIf the number has not been good enough for a long time, do not leave it: that belongs in an improvement project.',
          ],
          why: ['A choice said aloud can be challenged or added to. Someone who stays silent gives the others nothing to respond to.', 'People fill in silence themselves, and each does it differently.'],
          simpler: ['Think of a doctor who says: “No medicine for now. Come back in two weeks.” You know someone has looked. If the doctor walks out without a word, you know nothing.', null],
          ask: ['r3', 'c0'],
        },
        {
          id: 'example',
          title: 'An example: complaints',
          teach: [
            'A team leader sees ten complaints this week, after seven last week. Before changing anything, they look at the weeks before and read the complaints.',
          ],
          why: ['Two weeks side by side do not show whether ten is a lot. The earlier weeks and the complaints themselves do.'],
          simpler: ['Think of a shopkeeper on a busy day. Before calling in extra staff, they check how busy other days were and who is in the queue now.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. At an installation firm, the twelve weeks before brought 7, 9, 6, 8, 11, 7, 9, 8, 6, 9, 8 and 7 complaints. This week there are 10.\n\nWhat do you see? Ten fits what happened before. The complaints are about different things and there is no serious case among them.\n\nThe firm wants to average nine at most, and it does.\n\nChoice: leave it. You say: “I see nothing unusual yet, but it is too early to be sure. We change nothing. I will ask the analyst for a chart with limits and look again on Monday. If more complaints are about the same thing, I will look into that.”',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What you hear at a client: “Something has to happen now.”',
      recall: [
        {
          q: 'Quotes take twice as long this week as in any week of the past six months. Nobody knows why. Which reaction fits?',
          options: [
            'Look further: someone checks what is going on by Friday',
            'Act: add an extra check on quotes from tomorrow',
            'Leave it: a higher week is simply part of the job',
            'Act: turn the planning of the quotes upside down',
          ],
          answer: 'Look further: someone checks what is going on by Friday',
          why: 'This is not ordinary, but you do not know what is going on. Stepping in is guessing, and leaving it may miss something real.',
        },
        {
          q: 'Over the last fifteen weeks a crew made between 5 and 14 mistakes a week. This week there are 12, and the crew changes its order of work at once. How do you judge that reaction?',
          options: [
            'Missed something real, as 12 is almost the highest count',
            'No mistake, because a new order of work does no harm',
            'Rightly reacted, because 12 mistakes are too many',
            'Reacted to ordinary ups and downs, as 12 is between 5 and 14',
          ],
          answer: 'Reacted to ordinary ups and downs, as 12 is between 5 and 14',
          why: 'Twelve fits the weeks before. The change costs time and can unsettle the work. If the level is too high, that belongs in an improvement project, not in a reaction to one week.',
        },
        {
          kind: 'match',
          q: 'Match each case from a warehouse with the judgement that fits.',
          pairs: [
            ['A week like all the others, yet a new method is brought in', 'Reacted although there was nothing special'],
            ['A new supplier delivers later and later and nobody looks into it', 'Missed something real'],
            ['An ordinary week, noted and nothing more', 'Rightly did nothing'],
            ['A broken printer on the packing table, replaced the same day', 'Rightly reacted'],
          ],
          why: 'Look at two things each time: was there something special, and was there a reaction? Reacting to ordinary ups and downs costs time; leaving something real lets the problem run on.',
        },
        {
          kind: 'all',
          q: 'A weekly number disappoints. You have looked at it and decide not to react to it now. What do you tell your team with that? Choose all correct answers.',
          options: [
            'What you see in the weeks before',
            'Which cause you suspect behind the number',
            'That you are changing nothing now',
            'When you will look again',
            'That next week will surely be better',
            'What would still make you look into the number',
          ],
          answers: ['What you see in the weeks before', 'That you are changing nothing now', 'When you will look again', 'What would still make you look into the number'],
          why: 'That way everyone knows someone has looked and what comes next. You do not look for a cause when you see nothing special, and you do not know whether next week will be better.',
        },
        {
          q: 'A warehouse had 9 wrong deliveries this week; in the twelve weeks before there were 6 to 12. Seven of the nine come from the new packing table. Which reaction fits?',
          options: [
            'Leave it: nine simply fits the weeks before',
            'Look further: someone goes to that table this week',
            'Act: take the new table away before the day is over',
            'Leave it: only above twelve is there reason to look',
          ],
          answer: 'Look further: someone goes to that table this week',
          why: 'The count is ordinary, but the mistakes point to one place. That is why you also read the cases themselves. Taking the table away is guessing while you do not know what goes wrong.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A disappointing number comes to the table. Put your steps in order.',
          items: ['Put the earlier weeks beside it', 'Choose: act, look further or leave it', 'Say aloud what you choose and when you look again'],
          why: 'First see what is ordinary, then choose, then make sure others know the choice.',
        },
        {
          kind: 'best',
          q: 'The team leader says: “Seven complaints, just a normal week. I will not mention it.” What is the best answer?',
          options: [
            '“Say it briefly: we leave it, and we look again Monday.”',
            '“Fine, then the meeting does not need to know anything.”',
            '“Change something anyway, or it looks as if it does not count.”',
            '“Make an improvement plan, one complaint is already too many.”',
          ],
          answer: '“Say it briefly: we leave it, and we look again Monday.”',
          close: '“Fine, then the meeting does not need to know anything.”',
          why: 'Their judgement may be right, but a choice nobody hears looks like forgetting. One sentence is enough.',
        },
      ],
      situation: {
        scene: 'Made-up situation. In the weekly meeting of a wholesaler the dispatch team leader says: “Twelve complaints, last week there were nine. From Monday we check every box twice.” You have seen the ten weeks before: between 8 and 13, and that level is good enough. The complaints have been read; there is no serious case among them. There is no chart with limits yet, but an analyst can make one.',
        ask: 'What do you say?',
        model: 'I can see you want to do something. In the ten weeks before we were between 8 and 13, so twelve is not new. Checking twice costs time every day. I would change nothing now. I will ask the analyst for a chart with limits, and on Monday we look again. If more complaints are then about the same thing, we look into it.',
        rubric: ['Compares with the weeks before', 'Says aloud which of the three reactions they choose', 'Says when they will look again'],
        pushback: {
          lines: ['Doing nothing is no answer to a customer, is it?', 'If it is twelve again next week, you will say nothing again.'],
          model: 'A customer with a complaint still gets an answer, that is separate. The question is whether we change how we work. Next week we look again. If it stays higher than we are used to, I will find out what it is about and come back with that.',
          rubric: ['Keeps helping the customer apart from changing the method', 'Holds to changing nothing now', 'Says when they will look further'],
        },
      },
      sayIt: 'Explain the three reactions to a number, with the two mistakes, in 45 seconds.',
      terms: [
        { term: 'Act', def: 'Change something in the work now.' },
        { term: 'Look further', def: 'First find out what is going on, with a name and a date.' },
        { term: 'Leave it', def: 'Change nothing on purpose, and say when you will look again.' },
      ],
    },
    {
      id: 'perf.variation.nextdata',
      gist: 'Ask for an extra number only if some answer would change your decision, and write the rule down before the number arrives.',
      title: 'Do you need another number?',
      pre: [
        {
          q: 'A manager wants one more breakdown before deciding. When does that make sense?',
          options: [
            'When the breakdown can be made within one week',
            'When the meeting has not seen this number before',
            'When some possible answer would change the choice',
            'When more numbers make the decision easier to defend',
          ],
          answer: 'When some possible answer would change the choice',
          why: 'A number that leads to the same choice whatever it says costs time and changes nothing.',
        },
      ],
      parts: [
        {
          id: 'decision',
          title: 'Which decision hangs on it?',
          teach: [
            '“Can you also split this by customer?” It sounds reasonable and easily costs a day of work. Ask first: which decision hangs on it? A decision is a choice someone has to make, such as: do we run a second van on Monday, yes or no. Also name who chooses, and when.\n\nIf you cannot name a decision, the question is curiosity. That is allowed, but it need not hold anyone up. Whether a number belongs on the board for good is another question: see “Choosing and retiring numbers”.',
          ],
          why: ['Without a decision nobody knows when enough has been found out. Each breakdown is then followed by the next.'],
          simpler: ['Think of the weather forecast. You look at it to choose: bike or car. If you have already decided to stay home, you do not need to know when the shower comes.'],
          ask: ['r0'],
        },
        {
          id: 'change',
          title: 'Which answer would change it?',
          teach: [
            'Write down the answers you could get, and put behind each what you would then do. Then ask: “Does any answer change the decision?” No: decide now. Yes: weigh what waiting costs.\n\nThe question “What would you need to see to decide?” from “Getting decisions made” helps here. You also test the request itself, even when it is your own.',
          ],
          why: ['Going through the answers beforehand shows whether the number can do anything. Afterwards every number looks useful.'],
          simpler: ['Suppose you are unsure about a coat. If you will buy it whatever a friend thinks, you need not ask. If their “no” would stop you, do ask.'],
          pictures: [{ id: 'perf.variation.nextdata.route', alt: 'Steps: the decision, the answers, does one change the decision, then decide now or weigh what waiting costs.' }],
          ask: ['r1', 'c1'],
        },
        {
          id: 'wait',
          title: 'What waiting costs',
          model: { id: 'perf.variation.nextdata.wait', after: 0 },
          teach: [
            'Waiting for a number is not free. Count what happens meanwhile: late orders that keep piling up, an offer that lapses, people who do not know where they stand. Also count the work of making the number.\n\nPut the price of waiting next to what a wrong choice costs. If the choice is small and easy to undo, deciding now is often better. If waiting costs less, ask for the number. See “Acting under uncertainty”. How much proof a large choice needs is in “Defending the analysis at the tollgate”.',
          ],
          why: ['Someone who only sees the price of a mistake always finds waiting safe. Meanwhile the damage of not choosing runs on.'],
          simpler: ['Think of a dripping tap. You could measure the drip for a month before buying a washer. Then you have a fine figure, and a month of water down the drain.'],
          ask: ['r2'],
        },
        {
          id: 'rule',
          title: 'The rule first, then the number',
          model: { id: 'perf.variation.nextdata.rule', after: 0 },
          teach: [
            'Before the number arrives, write down an if-then rule: if this comes out, we do that, otherwise this. Add who delivers the number, when, and what you do if it falls in between or is late.\n\nHow to collect it is in “By hand, from the system or a sample?”.\n\nWith a trial you agree a stop criterion beforehand. This is the same idea for a single number: the answer points to the choice.',
          ],
          why: ['Once the number is in, everyone reads it towards what they already wanted. Beforehand nobody has anything to defend yet.'],
          simpler: ['Think of two brothers rolling dice for the last piece of cake. They agree first what four or higher means. Agreeing after the throw starts a fight.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. A maintenance firm wants to know whether it needs a second van on Monday. Someone asks for the late jobs by weekday.\n\nDecision: second van on Monday, yes or no. Answers: mostly Monday, or spread over the week. Does that change the choice? Yes. What does waiting cost? The data is in the planning system, so a few days.\n\nRule beforehand: if half or more of the late jobs fall on Monday, run the second van. Otherwise not, and then we look at the planning. The planner delivers the count on Thursday. If it is not there, the manager decides on Friday without it.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What you hear at a client: “Let us first look at that by product group.”',
      recall: [
        {
          q: 'A manager asks: “Can you also split the complaints by region?” What do you ask back first?',
          options: [
            '“Over how many months should that split run?”',
            '“Which choice do you want to make with that split?”',
            '“Would you rather see it as a table or a chart?”',
            '“Have you asked customer service what they see?”',
          ],
          answer: '“Which choice do you want to make with that split?”',
          why: 'Without a decision you do not know what the split must show, or when it is done. Period and form come after.',
        },
        {
          q: 'The old printer is going in any case, because parts can no longer be bought. Someone wants to count its faults for three weeks first. What do you advise?',
          options: [
            'Collect for three weeks first, so the decision stands stronger',
            'Count for one week, that costs less and gives a picture too',
            'Replace it now, and count the faults later as proof',
            'Replace it now, because no number will change the choice',
          ],
          answer: 'Replace it now, because no number will change the choice',
          why: 'If every answer leads to the same choice, the number adds nothing to this decision. It only costs time.',
        },
        {
          kind: 'all',
          q: 'Your boss has to choose whether to hire extra people. He could first have the late orders broken down by customer, but that takes two weeks. Which costs come with waiting for that? Choose all correct answers.',
          options: [
            'What a wrong choice would cost',
            'Late orders that keep piling up in the meantime',
            'An offer from an agency that lapses on Friday',
            'The hours that earlier breakdowns have already cost',
            'The hours needed to make the breakdown',
          ],
          answers: ['Late orders that keep piling up in the meantime', 'An offer from an agency that lapses on Friday', 'The hours needed to make the breakdown'],
          why: 'The late orders, the lapsing offer and the hours for the breakdown come with waiting. What a wrong choice costs is what you put next to them. Hours already spent are gone whether you wait or not.',
        },
        {
          q: 'Breakdowns come in during the evening too. To choose whether an extra mechanic is needed then, you have them counted by time of day. What rule do you write down beforehand?',
          options: [
            '“If many fall in the evening, we will talk about an extra mechanic.”',
            '“Once the count is in, the manager chooses with the mechanics.”',
            '“If half or more fall in the evening, we count for four more weeks.”',
            '“Ten or more evening breakdowns in four weeks: a mechanic, otherwise not.”',
          ],
          answer: '“Ten or more evening breakdowns in four weeks: a mechanic, otherwise not.”',
          why: 'Only this rule points to a choice whatever comes out. With “many” or “the manager chooses” the discussion starts once the number is in, and counting again chooses nothing. Add who counts.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Someone asks you for an extra number, for example the late orders by customer. It takes a day’s work. Put the steps in order.',
          items: ['Ask which choice hangs on it and who makes it', 'Check whether some result of that number would change the choice', 'If so, set what waiting costs beside what choosing wrong costs', 'If waiting is worth it, write down what you do with each result', 'Ask for the number'],
          why: 'After each of the first three steps it may turn out that you do not need the number. You agree what each result means before asking, while nobody knows the answer yet.',
        },
        {
          kind: 'best',
          q: 'A manager has to decide whether there will be a fourth shift. He says: “I decide nothing without another report.” What is the best answer?',
          options: [
            '“Fine, I will make you as complete a report as I can.”',
            '“Which answer in that report would change your choice?”',
            '“More numbers will not help, you can simply decide now.”',
            '“Shall I ask your own manager whether she wants to decide?”',
          ],
          answer: '“Which answer in that report would change your choice?”',
          close: '“Fine, I will make you as complete a report as I can.”',
          why: 'That makes clear what the report must show, or that none is needed. A report that is as complete as possible takes much time, and nobody knows whether it helps the choice.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a wholesaler the operations manager has to choose on Friday: a temp for the evening shift, which starts at five, yes or no. On Monday they email you: “First give me the backlog by customer, by product and by driver for the whole year.” That is about a week of work. The system also shows what time orders were left undone; that overview takes you two days.',
        ask: 'What do you send back?',
        model: 'That is possible, but it takes a week and you want to choose on Friday. If the backlog mostly arises in the evening, the temp helps; if it arises during the day, it does not. I can get that from the system by Wednesday. If half or more arises after five, I would take the temp. Do you agree with that rule?',
        rubric: ['Ties the number to Friday’s decision', 'Asks for less, only what can change the choice', 'Proposes an if-then rule beforehand'],
        pushback: {
          lines: ['I simply want the whole picture.', 'And if the director asks why I did not look by customer?'],
          model: 'The whole picture can come later, if you want to take another decision with it. For Friday the split by customer says nothing about the evening shift. If the director asks, you can show the rule: this is what we checked, and this is what we had agreed.',
          rubric: ['Does not flatly refuse the request', 'Holds that a split by customer would not change the choice', 'Gives the manager something to explain with'],
        },
      },
      sayIt: 'Explain in 60 seconds how you test whether you need another number.',
      terms: [
        { term: 'If-then rule', def: 'An agreement written down beforehand: if this comes out, we do that.' },
        { term: 'Price of waiting', def: 'What goes wrong or is lost while no choice is made, plus the work for the number.' },
      ],
    },
    {
      id: 'perf.variation.threshold',
      gist: 'Start your action line at the normal variation, set it earlier or later by what misses and false alarms cost, and agree who does what.',
      title: 'Where do you set the action line?',
      pre: [
        {
          q: 'For a weekly number that should be high, you agree a value below which someone takes a look. A missed problem costs a great deal here, a quick check almost nothing. Where do you put that value?',
          options: [
            'Close to the average, even if there is often little to find',
            'At the target, because a week below it is not good enough',
            'Far from the average, so that an alarm is about something real',
            'At the worst week of last year, as a worse one hardly occurs',
          ],
          answer: 'Close to the average, even if there is often little to find',
          why: 'Looking for nothing costs little here, missing something costs a lot, so you would rather look too early. A target says what you want, not when something is wrong.',
        },
      ],
      parts: [
        {
          id: 'start',
          title: 'Start at the normal variation',
          teach: [
            'An action line is the agreed value at which someone does something. For a number that should be high, it lies below the average; for complaints, above it.\n\nStart at the normal variation: the lower limit from the chart. A week rarely falls below it by chance. “Alerts without alert fatigue” explains why an alert belongs there, with one owner.\n\nAn action line is not a target. How to keep the two apart is in “Targets people believe”.',
          ],
          why: ['If the line sits in the middle of the noise, it often goes off for no reason and the team learns to ignore it.'],
          simpler: ['Think of a child’s temperature. It varies over the day. You do not ring the doctor for every tenth of a degree, you do for a value that does not fit the ordinary swings.'],
          ask: ['r0'],
        },
        {
          id: 'move',
          title: 'Earlier or later',
          teach: [
            'Sometimes you move the line. Earlier, closer to the average: when a missed problem costs much more than a false alarm. You catch more and get alarms for nothing more often. Later, further away: when every alarm is expensive, for instance because someone from outside has to come. You get fewer alarms and see some problems later.\n\nThis is reasoning about two kinds of error, not a tested recipe with a fixed answer.',
            'The chart shows twenty weeks of on-time delivery. The long dashed line is the average, the dotted line the lower limit: 85 and 77, from the first twelve weeks and so provisional. The dash-dot line is the action line. A ring is a week below the action line. The axis starts at 70, not at zero.\n\nAbove, at 80, it goes off four times, also in two ordinary weeks. Below, at 74, only in week 15. Week 19 gives no alarm there, but is still a signal.',
          ],
          why: [
            'Each place for the line trades one mistake for the other. Which costs more differs from number to number.',
            'With the same weeks under two lines you see what you gain and what you pay for it in alarms.',
          ],
          simpler: [
            'Think of the alarm clock for a train. If missing it is very bad, you set it early and sometimes wait for nothing. If getting up early is hard, you set it later.',
            null,
          ],
          pictures: [{ id: 'perf.variation.threshold.lines', alt: 'Twenty weeks, twice. At action line 80, weeks 13, 15, 17 and 19 fall below it, at 74 only week 15. Weeks 15 and 19 are below the lower limit.' }],
          ask: ['r1', 'c0'],
        },
        {
          id: 'who',
          title: 'Who does what at the line',
          model: { id: 'perf.variation.threshold.who', after: 0 },
          teach: [
            'A line without an agreement does nothing. Write beside it: who looks, what they do first, by when, and who they report to. With an early line the first step is small, such as checking the count, because many alarms are noise.\n\nIf the action line is crossed, do what was agreed. If it is not crossed, you still ask whether there is a signal. A late line only postpones the costly step, not the search for the cause.\n\nFor a project budget with tolerances, see “Management by exception”.',
          ],
          why: ['Without a name and a first step the team only starts discussing whose turn it is when the alarm sounds, and the gain in time is lost.'],
          simpler: ['Think of a fire drill. Not only the alarm is agreed, also who opens the door and who counts heads at the meeting point. Otherwise everyone looks at each other.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. A supplier ships spare parts the same day, for 92 percent of orders on average; the lower limit is 84. If a part does not arrive, a machine at the customer stands still. Checking costs the planner half an hour.',
            ask: 'Where do you set the action line, and who does what?',
            reveal: 'Missing it costs far more here than half an hour for nothing, so set the line earlier, for instance at 88. Agree: the planner checks the count and the open orders on Monday, and reports to the team leader on Tuesday. Say that there will be alarms for nothing more often. A large search starts only if the planner finds something or there is a signal.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'one',
          title: 'When one case is enough',
          teach: [
            'For a serious safety incident there is no action line. It is also serious when it only just ended well: someone could have been badly hurt. You look into it, however ordinary the month’s count is.\n\nIf someone could get hurt now, go straight to the supervisor on the floor.',
          ],
          why: ['A line counts how often something happens. With danger to people you do not wait until it has happened often enough.'],
          simpler: ['Think of a stair rail coming loose. You do not wait until three people have pulled on it. The first time is reason enough to close it off and get it fixed.'],
          ask: ['r3'],
        },
      ],
      said: 'What you hear at a client: “Just put an alarm on it as soon as we drop below target.”',
      recall: [
        {
          q: 'A number that should be high averages 90 and does not usually drop below 82. The team wants an alarm as soon as a week falls below the target of 93. What happens then?',
          options: [
            'The alarm goes off when things are going very badly',
            'The alarm goes off in the weeks where something really changed',
            'The alarm goes off in most of the ordinary weeks',
            'The alarm stays silent, because 93 lies above the average',
          ],
          answer: 'The alarm goes off in most of the ordinary weeks',
          why: 'The target lies above the average, so an ordinary week is mostly below it: the alarm keeps going off for nothing. Set the line at the ordinary lower edge and take the low level to an improvement project.',
        },
        {
          q: 'A team agrees an action line: the value at which someone steps in. A missed problem costs little here, but every alarm stops production for an hour. Where do you set that line?',
          options: [
            'Closer to the average, so that nothing slips through',
            'Further from the average, and you keep reading the chart',
            'At the target, so that the team stays sharp on the number',
            'Nowhere, because a costly alarm brings in far too little',
          ],
          answer: 'Further from the average, and you keep reading the chart',
          why: 'With costly alarms and cheap misses you set the line later. A week that then sets off no alarm can still differ from what is ordinary. So you keep reading the chart.',
        },
        {
          kind: 'all',
          q: 'You agree an action line with a team: the value at which someone has to do something. What do you write down beside that value? Choose all correct answers.',
          options: [
            'Who looks when the line is crossed',
            'Which cause is probably behind it',
            'What that person does first, and by when',
            'Who they report their findings to',
            'Which target the team wants to reach this year',
          ],
          answers: ['Who looks when the line is crossed', 'What that person does first, and by when', 'Who they report their findings to'],
          why: 'With a name, a first step and a report someone can start at once. You do not know the cause beforehand; you look for it once there is something. The target belongs to improving, not to the alarm.',
        },
        {
          q: 'A warehouse had one incident this month, fewer than in any other month. A rack fell over, right next to a colleague. The spot is closed off. The manager wants to note it and carry on. What do you say?',
          options: [
            '“Agreed, with one incident this is actually a good month.”',
            '“Note it, and see whether it happens again next month.”',
            '“Nobody was hurt, so adding it to the count is enough.”',
            '“We look into this one, however low the count may be.”',
          ],
          answer: '“We look into this one, however low the count may be.”',
          why: 'Someone could have been badly hurt. The count says how often something happens, not how bad it is.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'An action line is the value at which someone does something. Match each case with the place where you put that line.',
          pairs: [
            ['Missing a problem is costly, checking is cheap', 'Earlier, closer to the average'],
            ['Every alarm is costly, a missed week matters little', 'Later, further from the average'],
            ['Missing and a false alarm differ little in cost', 'Where the ordinary ups and downs of the number end'],
          ],
          why: 'Where the ordinary ups and downs end is the starting point. Only a clear difference between the cost of a miss and of a false alarm is a reason to move.',
        },
        {
          kind: 'order',
          q: 'A team wants to agree at which value of a weekly number someone will do something. Put the steps in order.',
          items: ['Have it worked out how low the number usually drops', 'Check whether the costs are a reason to depart from that low point', 'Having weighed that, fix the value at which someone has to take a look', 'Agree who does what when the number passes that value'],
          why: 'What is ordinary is your starting point. The cost of a miss and of a false alarm decide whether you move, and the agreement belongs to the value you choose.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A customer service team leader says: “The target is 95 percent answered within a day. Put the action line there, then we are on top of it.” The chart of twenty weeks has an average of 92 and a lower limit of 85.',
        ask: 'What do you say?',
        model: 'With the line at 95 the alarm goes off almost every week, because you average 92. Then nobody looks at it any more. I would start at 85, or a bit higher if a late reply costs you a lot, and write down who then does what. Getting to 95 is an improvement project.',
        rubric: ['Explains that a line at the target goes off on noise', 'Starts at the variation and says when to go earlier', 'Keeps the action line apart from improving towards the target'],
        pushback: {
          lines: ['So with 85 you accept that we are below 95.', 'I would rather be called ten times too often than once too late.'],
          model: 'No, 95 stays the target and we work on it through an improvement project. The action line only says when we do something special today. If you want to hear sooner, 88 is possible. Then expect some alarms that turn up nothing. Shall we agree who checks them?',
          rubric: ['Keeps target and action line apart', 'Takes the wish to know sooner seriously', 'Names the price in false alarms'],
        },
      },
      sayIt: 'Explain in 60 seconds when you set an action line earlier or later than the lower limit.',
      terms: [
        { term: 'Action line', def: 'The agreed value at which someone does something, separate from the target.' },
        { term: 'Missed problem', def: 'A real change that nobody acts on.' },
      ],
    },
    {
      id: 'perf.variation.pressure',
      gist: 'Agree beforehand what happens at the line, and judge a decision later by what was known then.',
      title: 'Deciding under pressure',
      pre: [
        {
          q: 'A sponsor chose on good grounds, but it turned out badly. How do people often judge such a choice?',
          options: [
            'More gently than after a good result, out of sympathy',
            'The same, as long as they know the grounds of the time',
            'More harshly than the same choice with a good result',
            'Hardly, since people would rather not discuss a bad result',
          ],
          answer: 'More harshly than the same choice with a good result',
          why: 'The result colours the judgement of the choice, even when the judge knows what the other person knew then.',
        },
      ],
      parts: [
        {
          id: 'before',
          title: 'Agree before it goes wrong',
          teach: [
            'Under pressure people often choose differently than in a calm moment. So before the meeting, record what the sponsor will do if the number crosses the action line or shows a signal, and what they will then leave alone. One dated paragraph is enough.\n\nFirst discuss with your project lead who asks the sponsor. You know the one page and the decision log from “Getting decisions made”; here the reaction is there before the number arrives.',
          ],
          why: ['Beforehand the sponsor can weigh calmly. In the meeting, with a red number and an audience, the wish to be seen acting takes over.'],
          simpler: ['Think of shopping with a list. Hungry in the shop you buy all sorts. The list you wrote after dinner keeps you to what you wanted.'],
          ask: ['r0'],
        },
        {
          id: 'mind',
          title: 'What would change your mind?',
          teach: [
            'If someone holds on to their view while the chart shows something else, ask: “What would change your mind?” Ask it with curiosity, not as a trap.\n\nIf they name something you can check, agree who will do it and when. If they say “nothing”, the talk is not about the numbers. Then do not push on in the room. Discuss afterwards with your project lead what you two will do.',
          ],
          why: ['Piling up more evidence does not help while it is unclear which evidence counts. The question lets them name it themselves.'],
          simpler: ['Suppose a friend says their old car is fine. Arguments bounce off. Ask when they would get rid of it, and they may name the yearly inspection. You can wait for that together.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. Last month it was recorded: with on-time delivery below 80 percent the sponsor hires an extra driver. This week it is 83, inside the limits and with no long run. A large customer has grumbled, and the sponsor says: “I am hiring one anyway, my gut says it is going wrong.”',
            ask: 'What do you and your project lead do?',
            reveal: 'Calmly show the agreement: the line is 80, we are at 83 and there is no signal. You or your project lead asks: “What would change your mind, or what do you see that is not in the number?” They may know something new, such as an order on its way. If they still choose to hire, it is their decision: note what they chose and why, without blame.',
          },
          ask: ['r1'],
        },
        {
          id: 'outcome',
          title: 'Good decision, bad outcome',
          teach: [
            'A good decision can turn out badly and a bad one well. The outcome also depends on things nobody could know. The table sets “good decision” and “bad decision” against “good outcome” and “bad outcome”. Suppose many extra orders have been announced. The good decision is then an extra van: “extra van, on time” or “extra van, still late”. The bad one is arranging nothing on a gamble: “nothing arranged, still on time” or “nothing arranged, late”.',
            'Baron and Hershey (1988) had students judge described choices about medical matters and money gambles. They knew everything the person who chose had known. Still, with a good outcome they rated the thinking better. This is called outcome bias. These were students and cases on paper, not managers.',
          ],
          why: ['An outcome depends partly on chance. That is why it says too little about the choice itself.', 'Judging by the outcome rewards luck and punishes bad luck. People then mostly learn to cover themselves.'],
          simpler: ['Think of someone who drives after drinking and gets home safely. Nobody calls that clever. And someone who drives sober and is hit anyway did not choose wrongly.', null],
          pictures: [{ id: 'perf.variation.pressure.four', alt: 'Table of good or bad decision against good or bad outcome, with an example about an extra van in each cell.' }],
          ask: ['r2'],
        },
        {
          id: 'lookback',
          title: 'Look back fairly',
          model: { id: 'perf.variation.pressure.lookback', after: 0 },
          teach: [
            'Look back in this order. First: what was known then, what had been agreed and which choices were there? Only then the outcome. Finally: should the line or the agreement change for next time?\n\nFor this you need the note from then. From memory it seems afterwards as if you could have seen it coming. Agreeing beforehand and looking back this way come from practice; we found no study for them.',
          ],
          why: ['The order keeps the outcome out of sight for a while, so it does not rewrite what people could reasonably think at the time.'],
          simpler: ['Think of a referee reviewing a call. They look at what they could see at that moment, from their spot, not at what the camera behind the goal showed later.'],
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'What you hear from senior management: “We should have seen that coming.”',
      recall: [
        {
          q: 'You want the sponsor not to react on gut feeling to a red number later. What do you arrange with your project lead beforehand?',
          options: [
            'A dated agreement on what they will then do and what not',
            'An explanation of noise and signal at the start of the meeting',
            'A second chart that the sponsor may put together themselves',
            'A promise that they will call you before deciding anything',
          ],
          answer: 'A dated agreement on what they will then do and what not',
          why: 'Agreed and written down beforehand, you can fall back on it together. An explanation, a chart of their own or a phone call does not settle what they will do.',
        },
        {
          q: 'The sponsor wants an extra driver, but the chart of on-time delivery shows no change. You ask when he would think differently. He says: “If complaints are not going up.” What do you do?',
          options: [
            'Show the chart once more, because it does not show a change',
            'Explain that complaints are not the same as on-time delivery',
            'Agree who checks the complaints and when they will hear',
            'Let the driver come, because his view is fixed anyway',
          ],
          answer: 'Agree who checks the complaints and when they will hear',
          why: 'He names what counts for him, and you can check it. The same chart again or an explanation passes that by. So his view is not fixed.',
        },
        {
          kind: 'all',
          q: 'A planner hired no extra lorry, and by chance everything still arrived on time. Now you look back. What belongs in a fair judgement of his choice? Choose all correct answers.',
          options: [
            'What the planner knew about the orders at that moment',
            'That it arrived on time, so the choice was good',
            'Which agreement applied about when he had to hire',
            'That a colleague would have done otherwise, looking back',
            'Which other choices were open then',
          ],
          answers: ['What the planner knew about the orders at that moment', 'Which agreement applied about when he had to hire', 'Which other choices were open then'],
          why: 'You weigh a choice by the knowledge, agreement and options of that moment. The good outcome and hindsight do not belong there.',
        },
        {
          q: 'A decision of three months ago turned out badly. You lead the review with your project lead. Where do you start?',
          options: [
            'With the note from then: what was known and agreed',
            'With what the outcome has cost in time and money',
            'With who carried the final responsibility at the time',
            'With what people remember about that decision',
          ],
          answer: 'With the note from then: what was known and agreed',
          why: 'That fixes what people could reasonably know before the outcome colours the picture. Memories shift along with what happened afterwards.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Now and then a sponsor has to choose what to do when a number turns bad. With your project lead you help him with that. Put the moments in order.',
          items: ['Write down at which value he does something, and what', 'In the meeting, put that agreement beside the new number', 'Note what he chose and why', 'Weeks later, first reread what he knew then, without looking at the outcome yet', 'Only then look at the outcome and adjust the agreement if needed'],
          why: 'What was recorded beforehand and at the time is later the only thing not coloured by the outcome.',
        },
        {
          kind: 'best',
          q: 'After a setback the sponsor says: “That planner simply chose badly.” What is the best answer?',
          options: [
            '“True, it went wrong, so the choice was not good.”',
            '“Nobody could know this, so it was just bad luck.”',
            '“Let us drop it, otherwise the planner feels attacked.”',
            '“Shall we first reread what the planner knew then?”',
          ],
          answer: '“Shall we first reread what the planner knew then?”',
          close: '“Nobody could know this, so it was just bad luck.”',
          why: 'Whether it was bad luck or a weak choice, you know only once you see what was known then. The other answers choose before looking.',
        },
      ],
      situation: {
        scene: 'Made-up situation. Last month on-time delivery stayed above the action line, with no signal in the chart, and the planner hired no extra driver, as agreed. Then a large order ran late. The sponsor says to you and your project lead: “The planner should have seen that coming.” Your project lead asks you to respond.',
        ask: 'What do you say to the sponsor?',
        model: 'I understand that order hurts. May I first bring in the agreement? The line was not crossed, there was no signal and the planner did what had been agreed. Shall we check what was known about that order then? If it could have been known, we learn from it. If not, we look at whether the line should change.',
        rubric: ['Acknowledges the setback', 'Keeps what was known then apart from the outcome', 'Proposes looking at the agreement instead of looking for someone to blame'],
        pushback: {
          lines: ['The result is what counts, that is what we are judged on.', 'So the line was wrong and nobody did anything wrong?'],
          model: 'The result certainly counts, which is why we want to know what to do differently next time. Whether the line was in the wrong place, I do not know yet. One late order can happen with a good line too. Let us see what was known then and decide after that whether to move it.',
          rubric: ['Takes the pressure on results seriously', 'Draws no conclusion from one outcome', 'Names a concrete next step'],
        },
      },
      sayIt: 'Explain in 60 seconds why you do not judge a decision by its outcome.',
      terms: [
        { term: 'Outcome bias', def: 'Thinking a choice better or worse because of how it turned out.' },
        { term: 'Look back', def: 'Afterwards, checking what was known and agreed, and what to do differently next time.' },
      ],
    },
  ],
};
