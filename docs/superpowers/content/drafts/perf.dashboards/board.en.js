// perf.dashboards (English, draft): topic B4 The board in use, four levels: reading a team board, a board that steers, wall/screen/phone, from board to senior management.
// Level 2 is the old lesson pm.perform.board in parts. All companies, people and numbers are made up.
export default {
  lessons: [
    {
      id: 'perf.dashboards.readboard',
      gist: 'Read a team board row by row, safety first: the number, the plan, the trend and then the action.',
      title: 'Reading a team board',
      pre: [
        {
          q: 'A team board shows only “46 crates” under delivery. What do you need most to know whether that is good?',
          options: [
            'How many crates the other team sent off',
            'Who in the team got the crates ready',
            'The plan: how many crates were due',
            'A bigger chart with clearer colours',
          ],
          answer: 'The plan: how many crates were due',
          why: 'With nothing agreed beforehand, 46 is just a count. With the plan next to it you see whether something is up.',
        },
      ],
      parts: [
        {
          id: 'hangs',
          title: 'What is on it',
          teach: [
            'A team board is a board at the workplace where a team keeps track of its own work. It can be a whiteboard or a screen.\n\nEach subject usually has four things: the number (what came out), the plan (what should have come out), the trend (how the last weeks went) and the action (who does what, and when). A name next to an action says who picks it up. It is not a verdict on that person.',
          ],
          why: [
            'A number on its own does not say whether it is good. Plan, direction and action turn it into something a team can work with.',
          ],
          simpler: [
            'Think of being ill: what the thermometer reads, what is normal, whether it has been going up for days and what you do about it.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rows',
          title: 'The four rows',
          teach: [
            'On a team board the numbers are often sorted as SQDC (safety, quality, delivery, cost).\n\n• Safety: accidents, near misses, dangerous spots.\n• Quality: is it right first time? Think of rejects and complaints.\n• Delivery: is it on time and enough?\n• Cost: what the work costs, such as overtime or wasted material.',
            'Safety comes first, because someone can get hurt there. A safety event gets its own line and you report it separately, never as an aside to a late order.\n\nSome teams add a row, for example for people. Which numbers go in a row is in “Choosing and retiring numbers”.',
          ],
          why: [
            'With fixed rows everyone knows where to look, and it shows when a team measures only one side of the work.',
            'Inside a sentence about a late load, a reader slides straight past the danger.',
          ],
          simpler: [
            'Think of a car inspection: brakes, exhaust, lights. Each says something different about the same car, and good lights do not make up for bad brakes.',
            null,
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'order',
          title: 'The reading order',
          teach: [
            'Start at the top, with safety. Then read each row in a fixed order: first the number, then the plan, then the trend, then the action. Keep the trend short: rising, falling or steady.\n\nSay it as one short account: this is what came out, this was agreed, this is how the last weeks went, and this is what someone is doing about it.\n\nThis order and these words are habits from practice, not a standard.',
          ],
          why: [
            'That way the listener first knows what is going on. An action without that start sounds like an order out of nowhere.',
          ],
          simpler: [
            'Think of a weather report: first what it is now, then what is normal for the time of year, then the line over the week, and only then whether to take a coat.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.readboard.board',
              alt: 'Table of a team board with the rows safety, quality, delivery and cost, each with number, plan, trend and action.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. The press section of a parts manufacturer. On Tuesday morning the team leader reads Monday’s board aloud, row by row: the status (number, plan, trend) and the action.\n\nSafety, accidents: 0, plan 0, steady. Action: none.\nQuality, rejected parts: 5, plan 2, red, rising. Action: “die shifted, Ali resets it at 10:00”.\nDelivery, crates: 46, plan 50, red, steady. Action: “steel late, Noor calls at 9:00”.\nCost, hours of overtime: 4, plan 6, falling. Action: none.\n\nWith rejects and overtime, lower is better. That is why 5 against a plan of 2 is red, and 4 against a plan of 6 is not. More on this is in “Showing variances”.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'normal',
          title: 'Normal or not',
          teach: [
            'On a good board you see at a glance what is normal and what is not. Normal: things run as agreed. Abnormal: the plan was missed, something is missing or something is dangerous.\n\nTeams often colour this green and red. Add a word or a sign, because not everyone can tell those two colours apart.',
            'Red only says it is not according to plan. It does not say why, and not that someone did something wrong.\n\nDanger is separate. If someone could get hurt, you go straight to the supervisor on the floor, even when the whole board is green. What you write at a red is in “A performance board that steers”. The colours of a project are in “Honest status”. The order of a daily start belongs to the module Rhythm and reviews.',
          ],
          why: [
            'A team has little time at the board. What is off has to stand out by itself, so that the talk goes there.',
            'Someone who reads red as blame will rather avoid it than show it.',
          ],
          simpler: [
            'Think of a warning light in a car. You do not have to check every component: what needs attention announces itself.',
            null,
          ],
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear on the floor: “That board is there, but what does it actually say?”',
      recall: [
        {
          kind: 'match',
          q: 'A team board in a warehouse. Match each line to what it is.',
          pairs: [
            ['“180 orders packed yesterday”', 'The number'],
            ['“200 orders a day agreed”', 'The plan'],
            ['“A bit lower three weeks running”', 'The trend'],
            ['“Mo restocks the boxes before 7:00”', 'The action'],
          ],
          why: 'What came out is the number, what was agreed is the plan, the direction over weeks is the trend, and who does what is the action.',
        },
        {
          q: 'A team tracks on its board: orders on time, rejected items and overtime. Which subject that belongs on a team board is missing?',
          options: [
            'Safety: nothing is about injury or danger',
            'Cost: there is no amount in euros anywhere',
            'Delivery: it does not say how much was ordered',
            'Quality: there is nothing about customers',
          ],
          answer: 'Safety: nothing is about injury or danger',
          why: 'On time is delivery, rejects are quality and overtime is cost. None of the three is about someone getting hurt.',
        },
        {
          kind: 'order',
          q: 'At a grid operator you read the delivery row on the team board aloud, about installing meters. Put your sentences in an order that someone without the board can follow.',
          items: [
            '“31 meters were installed yesterday.”',
            '“That is four fewer than the 35 that had been agreed.”',
            '“That shortfall has been growing a little for three weeks.”',
            '“Because the shortfall is growing, Daan finds out why at 10:00.”',
          ],
          why: 'First the number, then the plan beside it, then the trend of the gap and last the action that follows from it.',
        },
        {
          kind: 'all',
          q: 'You walk past a packing table and look for anything that is not as it should be. Which things are abnormal? Choose all that are right.',
          options: [
            '30 boxes were packed and the plan was 40',
            '40 boxes were packed and the plan was 40',
            'The space for today’s number is empty',
            'The team was busy and met its plan',
            'An open blade is lying on the packing table',
          ],
          answers: [
            '30 boxes were packed and the plan was 40',
            'The space for today’s number is empty',
            'An open blade is lying on the packing table',
          ],
          why: 'A missed plan, a missing number and something dangerous are abnormal. Meeting the plan is normal, on a busy day too. Someone can get cut by the blade: tell the supervisor on the floor at once.',
        },
      ],
      practice: [
        {
          q: 'A team board has fixed rows, such as safety, delivery and cost. A forklift nearly hit someone, so a load left late. In the delivery row the team leader writes: “load late, near collision”. What do you suggest?',
          options: [
            '“Leave it like that, the late load came from that event.”',
            '“Put it under cost, because late delivery costs money.”',
            '“Take the collision off, nobody was actually hit.”',
            '“Give the near miss a line of its own under safety.”',
          ],
          answer: '“Give the near miss a line of its own under safety.”',
          why: 'A near miss belongs under safety and stands on its own. As an aside to a late load it gets too little attention. Do not wait for the board: report it to the supervisor on the floor at once.',
        },
        {
          q: 'At the board the team leader starts with: “Noor calls the supplier.” A new colleague asks: “What for?” What should she have said first?',
          options: [
            'Who in the team had missed the delivery',
            'What came out and what had been agreed',
            'How long Noor’s phone call is going to take',
            'Which actions were still open last month',
          ],
          answer: 'What came out and what had been agreed',
          why: 'With the number and the plan the colleague knows what is going on. Then he understands what the action is for.',
        },
        {
          q: 'Every row on the board is green. An operator tells you he nearly got trapped while loading. What do you do?',
          options: [
            'Write it on the board and mention it at tomorrow’s meeting',
            'Ask him to add it to the board himself when he can',
            'Go with him to the supervisor on the floor right away',
            'Change nothing, as the safety row shows green',
          ],
          answer: 'Go with him to the supervisor on the floor right away',
          why: 'Danger does not wait for the board or the next meeting. A green row says nothing about what has just happened.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a depot of a grid operator a new mechanic stands in front of the team board. “All those boxes,” he says, “what am I supposed to do with them?” The team leader is away for a moment.',
        ask: 'What do you explain?',
        model: 'The board belongs to your team, for the work you are doing now. We start at the top with safety. In each row you see what came out, what was meant to, how the last weeks went and who is doing something about it. Look, under delivery: 18 jobs, 20 planned, and Kim is sorting out the material. What you put on the board is best checked with your team leader.',
        rubric: [
          'Explains the rows and the reading order in plain words',
          'Shows it on one row of the board',
          'Points to the team leader for what this team has agreed',
        ],
        pushback: {
          lines: [
            'That board is for the boss, surely, not for me.',
            'And if something goes red because of me, do I get a telling-off?',
          ],
          model: 'You are the first to know what got in the way, so it is yours too. Red means the plan was not met, not that someone did something wrong. How your team deals with red is for your team leader to say. Shall we ask him together later?',
          rubric: [
            'Explains why the board is the mechanic’s too',
            'Says what red does and does not mean',
            'Promises nothing for the team leader and suggests asking him',
          ],
        },
      },
      sayIt: 'Explain in 45 seconds how you read a team board.',
      terms: [
        {
          term: 'Team board',
          def: 'A board at the workplace where a team keeps its own numbers, plan, trend and actions.',
        },
        { term: 'SQDC', def: 'Safety, quality, delivery, cost: four fixed rows on many team boards.' },
        { term: 'Trend', def: 'The direction of a number over several weeks.' },
        { term: 'Abnormal', def: 'Not as agreed: the plan missed, something missing or something dangerous.' },
      ],
    },
    {
      id: 'perf.dashboards.board',
      gist: 'A board steers when you see in a minute whether the team is on schedule, and every red has an action or note beside it.',
      title: 'A performance board that steers',
      pre: [
        {
          q: 'What should a passer-by be able to see on a team’s performance board within about a minute?',
          options: ['The team’s full set of KPIs, for full transparency on the board', 'The team’s ranking against the other teams in the plant this month', 'Whether the team is on plan today, and what is being done where it isn’t', 'The full monthly report, printed and pinned up for anyone to read'],
          answer: 'Whether the team is on plan today, and what is being done where it isn’t',
          why: 'If you see that the team is twelve pieces behind and who will solve that this afternoon, the board works. If everything is on it, nobody can read it in a minute.',
        },
      ],
      parts: [
        {
          id: 'minute',
          title: 'Steering in a minute',
          teach: [
            'Daily management means keeping the normal work at its standard every day: plan, check, react. Its visible tool is the performance board at the team’s own area, the tier 1 board in a ladder of short daily meetings. That ladder, with escalation between levels, is in Land (Tiered meetings and escalation).\n\nA board steers if a passer-by sees in about a minute whether the team is on plan, where it isn’t, and who is doing what about it. The minute is a rule of thumb.',
            'The board shows plan against actual for each number, often in the rows SQDC: safety, quality, delivery, cost. What is on it and how to read it is in “Reading a team board”. This lesson is about what happens next: putting things right.\n\nA trend of the last weeks and an action list with owner and date belong on it too.',
          ],
          why: [
            'A board that takes long to study gets skipped. Then the reaction comes too late or not at all.',
            'Plan next to actual shows the gap, and the action list shows whether someone is picking it up.',
          ],
          simpler: [
            'Think of the departures board at a station. You glance up and know whether your train is on time and what you need to do.',
            null,
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'red',
          title: 'Every red: action or note',
          teach: [
            'Each day is marked red or green against the target. The rule that makes it work: every red has an action or a note next to it.\n\nAnything serious, such as a safety incident, is always looked into, red or not.\n\nMissed hour or day: write the reason next to it; if it keeps coming back, it becomes an action with an owner. Limits and signals are in “Where do you set the action line?” and “Signals and noise in the review”.',
            'Weekly or monthly KPI:\n• Action line crossed, do what was agreed.\n• Otherwise: is there a signal? Yes: check the count, then find the cause. No: note “within normal variation, no action this week” (or: this month).\n• No chart with limits yet, or fewer than about ten points: “too early to tell”, with who arranges the chart and when you look again.\n• Level not good enough, signal or not: improvement project.',
          ],
          model: { id: 'perf.dashboards.board.red', after: 1 },
          why: [
            'You still know a reason when it has just happened, and someone can still help. A week later it is guesswork.',
            'One red week can be chance. Whoever still looks for a cause in it changes something that was not broken.',
          ],
          simpler: [
            'Think of a flat tyre: you note that reason at once. A month with slightly higher fuel costs than usual does not need picking apart straight away.',
            null,
          ],
          ask: ['r2', 'r4', 'c1'],
        },
        {
          id: 'hourly',
          title: 'The hour-by-hour chart',
          teach: [
            'The hour-by-hour chart shows, for every hour, the planned count, the actual count and, when behind, the reason. David Mann describes it in Creating a Lean Culture as a tool that lets a supervisor react within the hour instead of the next day.',
            'Many practitioners want it filled in by hand at the line: the person who writes the number sees the miss.\n\nThe plan per hour follows from the working minutes and the takt: the time you have per unit to meet demand. Divide the working minutes of that hour, without breaks, by the takt. More is in “Takt, cycle and lead time”.',
          ],
          why: [
            'Looking every hour leaves time to do something the same day. A daily total comes too late for that.',
            'A plan that ignores breaks turns red without anything having gone wrong.',
          ],
          simpler: [
            'Think of a long walk with stops. Check your watch at each stop and you can still speed up. Check it only on arrival and you cannot.',
            null,
          ],
          pictures: [
            {
              id: 'perf.dashboards.board.hours',
              alt: 'Table of three hours with plan, actual and reason: 40 and 38, 40 and 29, 30 and 27.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. An assembly cell works to a takt of 1.5 minutes per unit. Every hour the team leader fills in plan, actual and reason.\n\nHour 7–8, no break: plan 60 / 1.5 = 40, actual 38. Reason: “jig changed”.\nHour 8–9: plan 40, actual 29. Reason: “waiting for housings”, the third time this week. At 8:45 the cell stands still and the team leader calls logistics; at 9:04 the housings arrive.\nHour 9–10, 15-minute break: plan 45 / 1.5 = 30, actual 27. Reason: “started at 9:04”.\n\nThe assembly cell per hour, plan and actual: 40 and 38, 40 and 29, 30 and 27. Together 94 of 110, so 16 behind. At the 10:00 meeting the action list gets: “Housings at the cell by 6:45, check for a week. Owner: logistics lead.”',
            split: 'The assembly cell per hour, plan',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'leaders',
          title: 'Leaders who follow up',
          teach: [
            'Mann names four elements of lean management: leader standard work, visual controls, daily accountability and leadership discipline. The board is a visual control: it shows normal against abnormal at a glance. On its own it is wallpaper; it works only if leaders look at it at fixed times and follow up the actions.\n\nThe other elements are in Land (Leader standard work and the gemba walk).',
            'In practice it looks like this.\n• Leader standard work: the manager has a fixed round.\n• Daily accountability: whoever has an action says where it stands.\n• Discipline: the round happens when it is busy too.\n\nAt the board the manager asks about the work and the actions, not about who got it wrong.',
          ],
          model: { id: 'perf.dashboards.board.leaders', after: 1 },
          why: [
            'A team stops writing things down if nothing happens with the reasons. Following up shows that filling in is worth it.',
            'A manager who looks for a culprit at the board gets vague reasons next time.',
          ],
          simpler: [
            'Think of an exercise plan on the fridge. It only helps when someone looks along on fixed days and asks how it went.',
            null,
          ],
          ask: ['r5', 'c2'],
        },
        {
          id: 'wrong',
          title: 'What goes wrong',
          teach: [
            'What goes wrong:\n• A board updated by an office clerk for visitors\n• Yesterday’s data from the system\n• Twenty-five charts nobody can read from two metres\n• Red days that stay red for weeks without a note.\n\nA ranking with names belongs on this list too: then the board is about people instead of about the work, and nobody is keen to write an honest reason any more. See also “When the scoreboard turns into blame”.',
            'A sharp question to ask at the board: “What changed on the floor because of what was on this board yesterday?”',
          ],
          why: [
            'In all these cases something is hanging there, but nobody in the team uses it to do anything differently today.',
            'The question is not about how neat the board is, but about what it has set in motion.',
          ],
          simpler: [
            'Think of a plastic plant in a waiting room. From a distance it looks alive, but nobody waters it and nothing grows.',
            null,
          ],
          ask: ['r6', 'c3'],
        },
      ],
      said: 'What you hear in projects: “If you have to explain the board, it isn’t working yet.”',
      recall: [
        {
          q: 'In a work cell one part has to be ready every 2 minutes to keep up with the customer, the takt. The board shows the planned parts for each hour. From 9:00 to 10:00 there is a 10-minute break. How many parts do you plan for that hour?',
          number: 25,
          tolerance: 0.5,
          unit: 'parts',
          hint: 'Take the working minutes in that hour, then divide them by the takt.',
          why: '60 − 10 = 50 working minutes; 50 / 2 = 25 parts.',
        },
        {
          q: 'A crew’s board carries the letters SQDC: four topics it goes through every day, the most important one first. What do the letters stand for?',
          hint: 'Each letter is a row on the board. What does a team look at every day, from top to bottom?',
          options: ['Speed, quality, delivery, cost', 'Safety, quantity, delivery, cost', 'Safety, quality, delivery, cost', 'Safety, quality, downtime, cost'],
          answer: 'Safety, quality, delivery, cost',
          why: 'Safety comes first, because no order is worth an accident. Then comes what the customer notices: is the product good, and is it on time? Quantities and downtime fall under delivery. Cost comes last. So a crew sees at once what takes priority when there is too little time.',
        },
        {
          q: 'On a team’s board eight days were red this month: the target was missed then. The box “cause and action” stayed empty. The team leader now wants to lower the target. What do you advise him first?',
          options: ['Wait a month, because the team will make up for a bad one', 'Lower the target, because eight red days discourage people', 'Have the figures checked, because so much red cannot be right', 'Write down for each red day what went wrong and who acts on it'],
          answer: 'Write down for each red day what went wrong and who acts on it',
          why: 'Red means that something went wrong. If nobody asks what, it comes back tomorrow and the board is just paperwork. Whether the target really is too high, you know only once you know the causes. Lower it now, and the board turns green while nothing changes on the floor.',
        },
        {
          q: 'A board at the line shows for each hour how many parts were planned and how many were made. A computer could keep track of that too. Why do many factories still have an operator write it down himself?',
          options: ['Auditors want to see a paper list, hour by hour', 'A handwritten number is more accurate than the count', 'It is cheaper than buying a screen for the line', 'He sees at once what is missing and can still adjust'],
          answer: 'He sees at once what is missing and can still adjust',
          why: 'If you write down 34 yourself where 40 was planned, you wonder what caused it. You can still do something about it that hour, or ask for help. A screen fills itself in, and then sometimes nobody looks for a whole shift. The machine does usually count more accurately.',
        },
        {
          q: 'On a team board, an hour you missed this morning has the note “normal variation”. The red weekly complaints figure has the note “busy week”. That figure is not unusual, stays under the action line and the level is good enough. What do you tell the team?',
          options: [
            '“Well done, because both misses have a note next to them.”',
            '“Put an action with an owner next to the weekly figure too.”',
            '“Take both away, as one hour and one week are just chance.”',
            '“Turn it round: a reason for the hour, not for the week.”',
          ],
          answer: '“Turn it round: a reason for the hour, not for the week.”',
          why: 'The team still knows why it missed an hour, so you write that down. When a weekly figure is not unusual, “busy week” is a guess. The note there is: “within normal variation, no action this week”.',
        },
        {
          q: 'A manager comes to the board at a fixed time every morning, reads the reasons, nods and walks on. At first the team wrote down exactly what went wrong. Now it only says “breakdown”. What do you suggest to the manager?',
          options: [
            'Put up a list of fixed reasons, so that choosing is quicker',
            'Tackle one reason and let the team know what came of it',
            'Ask the team to go back to writing full reasons from now on',
            'Come by twice a day, so that the team feels it is being seen',
          ],
          answer: 'Tackle one reason and let the team know what came of it',
          why: 'The team knew how to do it, but nothing happened with the reasons. A list, a request or one more round does not change that. Seeing that a reason sets something in motion does.',
        },
        {
          kind: 'best',
          q: 'A customer service board shows “errors per employee”, with names. The team leader wants to steer more sharply that way. Your project lead asks what you both propose. What is best?',
          options: [
            'Swap the names for numbers, so that nobody reads them by name',
            'Keep the list and mark the three best ones in green',
            'Track errors by type and discuss someone’s work in private',
            'Keep the list and add that it is not meant as a judgement',
          ],
          answer: 'Track errors by type and discuss someone’s work in private',
          close: 'Swap the names for numbers, so that nobody reads them by name',
          why: 'By type of error the team can steer without putting anyone on show, and the team leader discusses someone’s work with that person alone. With numbers, in a small team it often stays clear who is who.',
        },
      ],
      practice: [
        {
          q: 'A team leader asks whether their board can be read in about a minute. How do you test that?',
          options: [
            'Have someone from another team tell you where it is behind now',
            'Ask the team itself whether the board is clear enough to them',
            'Count whether there are no more than ten numbers on the board',
            'Check whether today’s boxes have been filled in neatly',
          ],
          answer: 'Have someone from another team tell you where it is behind now',
          why: 'What counts is what a passer-by sees. The team itself already knows what is going on, and few numbers or full boxes do not say whether the gap stands out.',
        },
        {
          kind: 'all',
          q: 'A packing team writes a note next to every red box, where a target was missed. No number is over the action line. A signal is an outlier or pattern that chance does not explain. Which notes will do? Choose all that are right.',
          options: [
            'Hour 9–10 red: “out of tape, Sam gets new rolls at 10:00”',
            'Tuesday: “we should pay more attention next time”',
            'Weekly figure without a signal: “within normal variation, no action this week”',
            'Six weeks of data: “too early to tell; Eva makes the chart, look on 3 May”',
            'Weekly figure with a signal: “seen, we will keep an eye on it”',
          ],
          answers: [
            'Hour 9–10 red: “out of tape, Sam gets new rolls at 10:00”',
            'Weekly figure without a signal: “within normal variation, no action this week”',
            'Six weeks of data: “too early to tell; Eva makes the chart, look on 3 May”',
          ],
          why: 'A reason for an hour, the fixed note without a signal and “too early” with name and date will do. A good intention is not a reason, and with a signal you look for the cause.',
        },
        {
          kind: 'match',
          q: 'Lean also asks something of the way managers lead. This is called lean management and it has four elements. Match what you see in a factory to the element it shows.',
          pairs: [
            ['The manager’s card says: 8:30 line 2, 8:45 warehouse', 'Leader standard work'],
            ['On the tool board an empty spot stands out at once', 'Visual control'],
            ['Ali says the pump has not been ordered yet, and why', 'Daily accountability'],
            ['A customer is visiting, yet the manager is at line 2 at 8:30', 'Leadership discipline'],
          ],
          why: 'The card with times is the leader’s standard work, the empty spot makes the gap visible, Ali accounts for his action and the manager coming despite a visitor is discipline.',
        },
        {
          kind: 'all',
          q: 'Which observations suggest that a board is not steering? Choose all that are right.',
          options: [
            'The board hangs at the reception, far from the workplace',
            'The team points at it when discussing a problem',
            'Nobody in the team knows what it said yesterday',
            'Next to a red box there is a name and a date',
            'The reasons on the board are in several handwritings',
          ],
          answers: [
            'The board hangs at the reception, far from the workplace',
            'Nobody in the team knows what it said yesterday',
          ],
          why: 'A board at the reception is there for visitors, and what nobody remembers has set nothing in motion. Pointing, a name with a date and different handwritings show that the team uses it.',
        },
      ],
      situation: {
        scene: 'At a plastics plant, the operations manager proudly shows you a large screen above every line, with 18 charts refreshed every minute from the machine data. You notice the team leaders never look up at it during the start-of-shift meeting; they talk from a paper list.',
        ask: 'What do you propose?',
        model: 'I’d keep the screens, but cut what the team sees to four or five numbers, with plan against actual for today and a trend. I’d ask the team leaders what they use the paper list for and build that in. Then add what the screens lack: a place for the reason and the action next to every red, filled in by the team. Test it on one line for four weeks and ask the team leaders whether it helps.',
        rubric: [
          'Builds on the investment instead of dismissing it',
          'Cuts the content to what the team steers by and adds reasons and actions',
          'Involves the team leaders and tests on one line',
        ],
        pushback: {
          lines: [
            'We spent forty thousand euros on those screens. I’m not going back to paper.',
            'The data is all there. The team leaders just need to use it.',
          ],
          model: 'No need to go back to paper; the screens can stay. But a screen with 18 charts shows data, not decisions. Let’s cut it to the five numbers the team acts on and add a field for the reason and the action. If the team leaders start using it, your investment pays off. Can we try it on line 3 for four weeks?',
          rubric: [
            'Acknowledges the investment and that the data is good',
            'Restates the difference between showing data and steering',
            'Proposes a short trial on one line',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what makes a team’s performance board steer instead of decorate.',
      terms: [
        {
          term: 'Daily management',
          def: 'Keeping the normal work at its standard every day: plan, check, react, at the team’s board.',
        },
        {
          term: 'Performance board',
          def: 'A board at the team’s area showing a few numbers, plan against actual, trends and actions.',
        },
        { term: 'Takt', def: 'The time you have per unit to meet customer demand.' },
        {
          term: 'Hour-by-hour chart',
          def: 'A chart showing for each hour the planned count, the actual count and the reason for any gap.',
        },
        {
          term: 'Visual control',
          def: 'A board, marking or signal that shows normal against abnormal at a glance; one of Mann’s four elements.',
        },
      ],
    },
    {
      id: 'perf.dashboards.alive',
      gist: 'Choose wall, screen or phone by who sees it, who writes and how fast; repair or stop a dead board together with the team.',
      title: 'Wall, screen or phone?',
      pre: [
        {
          q: 'Six mechanics work at customers all day and rarely come to the depot. The team leader wants a board on the wall there. What is your first concern?',
          options: [
            'A whiteboard looks old-fashioned next to a screen',
            'The mechanics rarely see it, so who will use it?',
            'A wall board can show fewer numbers than a screen',
            'The depot may not have any room left for one',
          ],
          answer: 'The mechanics rarely see it, so who will use it?',
          why: 'A board works for whoever stands in front of it. If the team does not come there, no layout helps.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three questions for the form',
          teach: [
            'Wall, screen or phone? Ask three questions first:\n1. Who has to see it, and where are they then?\n2. Who writes on it?\n3. How fast does it have to change?\n\nA team in one place that writes for itself is well served by a wall board. If a number changes every minute from a system, a screen is the obvious choice. If the team is out on the road, the phone becomes an option.',
            'Experts disagree about screens and whiteboards. A screen is current and saves writing. A board the team fills in itself gives ownership. Both come from experience, not from hard evidence. The difference from a management report is in “Shop-floor screen or management report”.',
          ],
          model: { id: 'perf.dashboards.alive.three', after: 1 },
          why: [
            'The form follows from the use. Start with the device and you find out later that the people cannot get to it.',
            'Make the evidence bigger than it is and you cannot live up to it later with the client.',
          ],
          simpler: [
            'Think of a note for your housemates. On the fridge if they all pass it, in the group chat if they are away, and large on the door if it must be seen at once.',
            null,
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'mix',
          title: 'Counting and writing',
          teach: [
            'You do not have to choose one form: a mixed form is possible too. Let the system count what it counts well, such as numbers and stoppages. Let people add what the system does not know: the reason, who does something and when.\n\nAgree where the reason goes and who fills it in, so that there are never two stories side by side. Why a board and a report can differ is in “What lives where: working tool and system of record”.',
          ],
          why: [
            'A sensor notices that the line has stopped, but not that the right glue had run out. People have that knowledge.',
          ],
          simpler: [
            'Think of a step counter with a diary next to it. The device counts, you write down why you stayed on the sofa today.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'phone',
          title: 'On the phone',
          teach: [
            'A phone travels with you, but only those who open it see anything. There is no natural moment at which the team looks together, so agree one.\n\nThe screen is small: a few numbers one below the other, the most important at the top, a word next to the colour. Figures per person spread fast in a group chat. So do not put them there. If the client asks for it all the same, go to your project lead first: privacy rules may apply (“Whose dashboard is it?”).',
          ],
          why: [
            'Without a shared moment each person reads for himself, or not at all. Then nobody picks anything up together.',
          ],
          simpler: [
            'Think of a club newsletter by email against a notice in the canteen. The email gets everywhere, but you do not know who reads it and nobody talks it over.',
          ],
          ask: ['r2'],
        },
        {
          id: 'dying',
          title: 'A board that is dying',
          teach: [
            'A board can quietly turn into a dead board. You see it in dates that are old, red boxes without a note, actions without an owner and a meeting in which nobody points at it.\n\nOne old date says little. Look back a few weeks and ask the team what the board gives them now. Do not look for blame in whoever fills it in: often the decision or the moment has gone.',
          ],
          why: [
            'Conclude too early and you take away something the team still uses. Look too late and you let people fill it in for nothing.',
          ],
          simpler: [
            'Think of a vegetable patch. One day without water is nothing. If the plants have drooped for weeks and nobody comes to look, something else is going on.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'repair',
          title: 'Repair or stop',
          teach: [
            'There are three ways out.\n• Repair: the decision still exists, but a fixed moment or an owner is missing.\n• Shrink: a few numbers are needed, the rest are not.\n• Stop: nobody decides anything with it any more.\n\nYou do not choose that alone. The team and its team leader decide. You bring what you saw, together with your project lead. For a dashboard that can go, see “Whose dashboard is it?”.',
          ],
          model: { id: 'perf.dashboards.alive.repair', after: 0 },
          why: [
            'They do the work and have to carry on with it. A board removed or done up from outside is once again not theirs.',
          ],
          simpler: [
            'Think of a housemate’s old bike. You can say what you see: get it fixed, just do the lights or get rid of it. He chooses, because he has to ride it.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.alive.dying',
              alt: 'Table of a board showing for each row the date, 2 March, and empty notes or an action without an owner.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. A maintenance team of a grid operator, today 24 March. The wall board shows for each row the date and the note or action:\nSafety: 2 March, empty.\nQuality: 2 March, red, no note.\nDelivery: 2 March, “check generator”, no owner.\nStill, every morning the team does share out the work, at the coffee table and without the board.',
            ask: 'Repair, shrink or stop? What do you propose, and to whom?',
            reveal: 'The decision still exists: who goes where today. So propose shrinking and repairing: only what they need to share out the work, plus safety, at the coffee table, with a name at each action. You put this forward with your project lead. Team leader and team choose. Agree to look at it together after four weeks.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'What you hear at a client: “That board? Nobody has looked at it for weeks.”',
      recall: [
        {
          kind: 'match',
          q: 'Three teams ask for a board. Match each team to the most obvious form.',
          pairs: [
            ['A crew that notes a tally mark and a reason after each pallet', 'A board on the wall'],
            ['A control room where the number of waiting callers keeps jumping', 'A screen fed by the system'],
            ['Couriers who only see each other again after their rounds', 'A view on the phone'],
          ],
          why: 'Writing it yourself in one place calls for a wall board, fast-changing system figures for a screen, and people on the road for a phone.',
        },
        {
          q: 'At a press the system reports “planned stop”, and the operator wrote “die broken” on the board. What do you agree with the team?',
          options: [
            'The system’s reason counts, as it is recorded automatically',
            'One place for the reason, filled in by whoever was there',
            'Keep both, so that the reader picks what he finds right',
            'The operator stops writing reasons next to the system',
          ],
          answer: 'One place for the reason, filled in by whoever was there',
          why: 'Whoever was there knows what happened, and one place prevents two stories. Also agree that the system is updated from it, if possible.',
        },
        {
          q: 'A mechanics team’s board hung in the depot, where they had coffee on Mondays. Now it is on the phone. Everyone opens it, but the actions are not getting done. What has probably been lost?',
          options: [
            'The space to show enough numbers and charts on the board',
            'The reminder that makes everyone think of the board',
            'The trust that the numbers on the board are correct',
            'The moment when they decided together who does what',
          ],
          answer: 'The moment when they decided together who does what',
          why: 'Over coffee they looked together and someone took on an action. On the phone everyone reads alone. They do open the board, so a reminder or more numbers will not solve this.',
        },
        {
          kind: 'all',
          q: 'You join a team for a morning. Which observations point to a board that is dying? Choose all that are right.',
          options: [
            'The delivery figure is from three weeks ago',
            'Friday shows red with the reason “out of glue” next to it',
            '“Check press” has been open for five weeks with no name',
            'The team talks from a list of its own, backs to the board',
            'An operator crosses out a wrong number and corrects it',
          ],
          answers: [
            'The delivery figure is from three weeks ago',
            '“Check press” has been open for five weeks with no name',
            'The team talks from a list of its own, backs to the board',
          ],
          why: 'An old number, a forgotten action and a meeting that goes round the board are warnings. A reason and a correction show someone still works with it.',
        },
        {
          kind: 'match',
          q: 'Three team boards no longer work as intended. Match each board to what you and your project lead propose to the team and its team leader.',
          pairs: [
            ['The team still shares out work at the board, but nobody has filled it in since Ria left', 'Repair'],
            ['The delivery row is discussed every day, the six charts below it never', 'Shrink'],
            ['The line has closed and the people now work with the board in hall 2', 'Stop'],
          ],
          why: 'Where work is still shared out at the board, the decision still exists and an owner is missing. Where only one row is discussed, only part of it is needed. With the closed line nobody decides anything with it any more. The team and its team leader choose.',
        },
      ],
      practice: [
        {
          q: 'A team fills in its board by hand and it works well. The director wants a screen, “that is more modern”. What do you answer?',
          options: [
            '“Fine, then the numbers appear on it by themselves and without mistakes.”',
            '“Who will still write on it then? I will look at that with the team first.”',
            '“Do not do it, a screen simply does not work on the shop floor.”',
            '“Then we hang the screen next to the board and keep both up.”',
          ],
          answer: '“Who will still write on it then? I will look at that with the team first.”',
          why: 'The form hangs on who sees it, who writes and how fast. A plain yes, no or both skips those questions. Agree your answer with your project lead afterwards.',
        },
        {
          q: 'A screen counts the stoppages. Next to it is a sheet on which the crew writes the reason. After a week half of the sheet is empty. What do you ask first?',
          options: [
            'Whether the screen cannot get the reason from the data itself',
            'Whether it was agreed who fills in the reason, and at what moment',
            'Which people on the crew left those lines empty this week',
            'Whether the screen can be larger, so the crew sees the stoppages',
          ],
          answer: 'Whether it was agreed who fills in the reason, and at what moment',
          why: 'If it was not agreed, everyone thinks someone else is doing it. A machine often does not know the reason, a larger screen fills no sheet, and asking who left lines empty looks for a culprit.',
        },
        {
          q: 'A board has not been updated for three weeks. The manager says: “That team leader is simply sloppy.” What do you tell him?',
          options: [
            '“I think so too, I will take it up with him today.”',
            '“No, it is the board, which is badly designed.”',
            '“Then someone from the office can fill in the board.”',
            '“I first want to ask what the board still gives the team.”',
          ],
          answer: '“I first want to ask what the board still gives the team.”',
          why: 'Old dates say something is wrong, not yet what. Picking a culprit or letting someone else fill it in hides the cause.',
        },
        {
          kind: 'best',
          q: 'In an office the team discusses two of the eight numbers every Monday. The other six have been blank for weeks. What is the best proposal to team and team leader?',
          options: [
            'Cut back to what they discuss, and check whether anything is missed',
            'Give the blank rows owners who will start filling them in again',
            'Stop the board, since most of it is not being filled in',
            'Leave the board as it is, as the two numbers already work',
          ],
          answer: 'Cut back to what they discuss, and check whether anything is missed',
          close: 'Give the blank rows owners who will start filling them in again',
          why: 'The Monday decision exists, so stopping goes too far. Blank rows nobody discusses can go, if the team wants. Assigning owners saves numbers without a user.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer a team board has not been updated for four weeks. The plant manager says to you: “Get rid of that thing, or make sure they fill it in.”',
        ask: 'What do you say?',
        model: 'I can see it has stalled too. Before we do anything, I want to know whether the team still takes a decision with it. I will ask the team leader and his people, together with my project lead. Then they choose what it becomes: repaired, smaller or stopped. Could you be there when they choose?',
        rubric: [
          'Takes the plant manager’s concern seriously',
          'First asks team and team leader what the board still does',
          'Leaves the choice with them and names the project lead',
        ],
        pushback: {
          lines: ['I have no time for little chats, you decide.', 'If this board can go, every team will want rid of theirs.'],
          model: 'It takes a quarter of an hour with the team. If I choose, it is not theirs and it will stall again within a month. And stopping is only possible if nobody decides anything with it. Where they do, the board stays. Shall I send you three lines afterwards?',
          rubric: [
            'Explains why the choice belongs to the team',
            'Says when stopping is and is not possible',
            'Keeps it small and concrete for the manager',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you choose between a board on the wall, a screen and the phone.',
      terms: [
        { term: 'Wall board', def: 'A board at the workplace on which the team usually writes by hand itself.' },
        { term: 'Mixed form', def: 'A board where the system counts and people add reasons and actions.' },
        { term: 'Dead board', def: 'A board that is still up, but with which nobody decides anything any more.' },
      ],
    },
    {
      id: 'perf.dashboards.story',
      gist: 'For senior management, put the message as a title above one chart, mention what you leave out and ask for what you need.',
      title: 'From board to senior management',
      pre: [
        {
          q: 'You show senior management the numbers from a team board. They were not there and have little time. What should they hear first?',
          options: [
            'How the numbers were collected and who did it',
            'Which rows there are on the team board',
            'What the numbers say together, in one sentence',
            'The actions of the past weeks on the team board',
          ],
          answer: 'What the numbers say together, in one sentence',
          why: 'Senior management wants to know what to remember. The rest can follow if they ask.',
        },
      ],
      parts: [
        {
          id: 'message',
          title: 'The message as the title',
          teach: [
            'Give your page a message title: put above it what senior management should remember, not what the page is about.\n\n“Connections on time per month” is a topic. “On time up from 82 to 89 percent, target 90” is a message.\n\nYou do not present this alone: you do it together with your project lead. Agree who tells which part.',
            'The chart below appears twice, with the same points: first with the topic as its title, then with the message. The level line “target” is the target of 90 percent. The line “on time” starts in January; the axis does not start at zero but at 60.',
          ],
          why: [
            'A topic leaves the reader to work out what is going on, and each may find something else. A message says it.',
            'This shows what the title alone does: the points stay the same, what the reader takes from them changes.',
          ],
          simpler: [
            'Think of a newspaper headline. “Council on the swimming pool” tells you little. “Pool stays open” you get at once.',
            null,
          ],
          pictures: [
            {
              id: 'perf.dashboards.story.titles',
              alt: 'The same line from January to June twice, from 82 to 89 with target 90, with two different titles.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'one',
          title: 'One chart that carries it',
          teach: [
            'Choose one chart that shows your title, with period, unit and target on it. Other charts go at the back, for whoever asks.\n\nTwo separate points do not show whether something moved gradually or comes from one outlier. A line over the months does. If the chart does not carry the title, change the title or the chart.',
          ],
          why: ['With five charts the talk goes all over the place. With one, everyone knows what you are talking about.'],
          simpler: ['Think of a photo you show with a story. One good photo of the damage says more than the whole album.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'omit',
          title: 'What you leave out, yet mention',
          teach: [
            'You leave a lot out, and that is fine. What would change the picture, you do mention. A total that rises while one team drops is such a thing.\n\nName the team, not people, and do not say it works badly if you do not know that. Discuss it with the team leader beforehand, so he does not hear it first in the room. What a number can hide is in “Who owns the definition?”.',
          ],
          why: ['If senior management finds out later for themselves, they will stop trusting your other numbers too.'],
          simpler: [
            'Think of selling a car. You need not tell the buyer about every scratch, but you do tell him the air conditioning is broken.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'ask',
          title: 'The question to senior management',
          teach: [
            'End with what you want from senior management: a decision, help, or only that they know. Say which of the three it is.\n\nFor a decision or help, ask a management question: one that senior management can answer with yes or no. Say what you want, for how long and when you come back. Someone who can free up people or money then has to be in the room. For the paper and the meeting itself: “In front of the board” and “Closing report and presentation”.',
          ],
          why: ['Without a question everyone nods, the next slide comes up and the team is left with the same problem.'],
          simpler: [
            'Think of phoning a friend about your move. “It will be a lot of work” gets sympathy. “Can you drive on Saturday?” gets an answer.',
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. A grid operator with three teams. From January to June connections on time went up from 82 to 89 percent for all of them together; the target is 90. Team South, which does about a sixth of the work, dropped from 85 to 74. The team leader of South says a mechanic has been missing since April. North has one to spare for a while.',
            ask: 'What title do you put above it, what do you mention with it and what do you ask?',
            reveal: 'Title: “On time up from 82 to 89 percent, target 90”. Mention: “South dropped from 85 to 74; its team leader has been a mechanic short since April.” Question, if the team leaders and your project lead agree: “May a mechanic from North work in South until September? We will then come back with the figures.” Also say that six months is too few to call the rise, or South’s drop, lasting. The request rests on the mechanic who is missing, not on that one figure.',
          },
          ask: ['r3'],
        },
        {
          id: 'cannot',
          title: 'What your chart does not show',
          teach: [
            'Say yourself what your chart cannot carry, before a director reads too much into it. Six monthly points are too few to say whether something is lasting (“Signals and noise in the review”). A line that rises does not say why either.\n\nIf you want to correct someone else’s figure, see “The comparison senior management makes”.',
          ],
          model: { id: 'perf.dashboards.story.cannot', after: 0 },
          why: ['A director decides on what he thinks he sees. If nobody names the limit, policy gets built on chance.'],
          simpler: [
            'Think of a photo of a laughing child. You see that it is laughing, not why, and not whether it was cheerful the rest of the day.',
          ],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear at a client: “Just put that whole board on one slide for senior management.”',
      recall: [
        {
          q: 'At a customer service desk complaints went down from 40 to 25 a week after the queue was changed. Which title do you put above your chart?',
          options: [
            'Complaints per week at the customer service desk',
            'Complaints went down from 40 to 25 a week',
            'Customer service overview for the first half of the year',
            'New queue solves the complaints problem for good',
          ],
          answer: 'Complaints went down from 40 to 25 a week',
          why: 'The title says what senior management should remember and no more than the numbers carry. Two titles only name the topic, and “for good” promises too much.',
        },
        {
          q: 'Your title reads: “Breakdowns halved since January.” Your chart shows 40 breakdowns in January and 31 in June, with a falling line in between. What do you do?',
          options: [
            'Change the title to “Breakdowns down from 40 to 31 a month”',
            'Keep the title, as the line is falling and the direction is right',
            'Start the axis at 25, so that the drop stands out more clearly',
            'Add a second chart next to it that also shows the drop',
          ],
          answer: 'Change the title to “Breakdowns down from 40 to 31 a month”',
          why: 'Halved would be 20. The chart is sound and does not carry this title, so the title changes. Moving the axis only makes the difference larger to the eye.',
        },
        {
          q: 'Your title reads: “Requests handled up from 300 to 340 a month.” In the same months the waiting time went up from 6 to 9 days. What do you do with that waiting time?',
          options: [
            'Leave it out, as the title and the chart are about the numbers',
            'Put it at the back, in case one of the directors asks about it',
            'Discuss it with the team leader, and otherwise keep it out of the story',
            'Mention it in one sentence, as it changes how people read the rise',
          ],
          answer: 'Mention it in one sentence, as it changes how people read the rise',
          why: 'More requests handled sounds good, until you hear that customers wait longer. One sentence is enough. The team leader hears it first, but then senior management hears it too.',
        },
        {
          q: 'A planner from another team is helping with maintenance planning until October. You and your project lead want him to stay longer. Which closing line of your presentation fits that?',
          options: [
            '“So you can see how much planning work is still waiting.”',
            '“Do we agree that an extra planner is useful here?”',
            '“May the planner stay with this team until December?”',
            '“Would you think about the staffing for next year?”',
          ],
          answer: '“May the planner stay with this team until December?”',
          why: 'Senior management can say yes or no to this, and it says until when. Everyone can also agree that an extra planner is useful, but then nothing has been arranged.',
        },
        {
          q: 'Your chart shows six months. The line has risen since January, a bit faster after March. A director says: “Great, so March’s planning board works.” What do you answer?',
          options: [
            '“Yes, after March the line clearly goes up faster than it did before.”',
            '“It may, but these six points do not show what the cause is.”',
            '“No, the planning board has had nothing to do with this rise.”',
            '“I would rather not go into that, it was not today’s question.”',
          ],
          answer: '“It may, but these six points do not show what the cause is.”',
          why: 'The line shows that the figure rose, not why. Yes and no both claim more than you know.',
        },
      ],
      practice: [
        {
          q: 'You are presenting to senior management with one chart that carries your message, and you have made three more. While you rehearse, your project lead asks whether those should go in too, “so they see how hard we worked”. What do you suggest?',
          options: [
            'The four on one slide, small and side by side, to be complete',
            'Four slides in a row, with the most important one first',
            'The three at the back for questions, and stay with the one up front',
            'Throw the three away, as senior management will not want them',
          ],
          answer: 'The three at the back for questions, and stay with the one up front',
          why: 'One chart keeps the talk on the message, and the rest is there if someone asks further. Throwing them away makes a later question awkward.',
        },
        {
          kind: 'all',
          q: 'Your chart shows the total on time per month. Which points do you mention with it, although they are not in it? Choose all that are right.',
          options: [
            'Team South dropped while the total rose',
            'Which mechanic had the most late jobs',
            'Since April the system counts “on time” differently',
            'On which days of the month a box was red',
            'June’s figures are not yet complete',
          ],
          answers: [
            'Team South dropped while the total rose',
            'Since April the system counts “on time” differently',
            'June’s figures are not yet complete',
          ],
          why: 'A dropping team, a changed count and incomplete figures change what senior management may conclude. Names and single days do not do that here.',
        },
        {
          kind: 'match',
          q: 'You showed only the line of the total. Match each remark by a director to what that line does not show about it.',
          pairs: [
            ['“This will carry on like this.”', 'Whether it will last'],
            ['“Our new planning is doing it.”', 'Why it rose'],
            ['“So each team has improved.”', 'How each team did'],
            ['“Customers must be happy now.”', 'What the customer thinks'],
          ],
          why: 'Six months do not predict, a line names no cause, a total hides the teams and on time is not yet satisfaction.',
        },
      ],
      situation: {
        scene: 'Made-up situation. In three days you present with your project lead to senior management of a grid operator. The total looks good, team South dropped. The regional manager says: “Leave South out, it only distracts.”',
        ask: 'What do you say?',
        model: 'I understand you want the good news to come across clearly, and the rise stays the title. But South changes the picture: if a team drops from 85 to 74 and they hear it later, they will doubt everything. I suggest one sentence, about the team, with what is going on and what we ask. May I draft it beforehand with South’s team leader and my project lead?',
        rubric: [
          'Keeps the good message standing',
          'Explains why South is mentioned all the same, without names',
          'Involves the team leader and the project lead beforehand',
        ],
        pushback: {
          lines: [
            'If they see South, the whole half hour will go on that.',
            'You were hired to make it look good, weren’t you?',
          ],
          model: 'That is why we bring it briefly and with a proposal, so nobody has to go digging. And looking good, to me, means a picture that still holds later. Let me write the one sentence and the question with my project lead, and you see whether you can stand behind it.',
          rubric: [
            'Says how the talk will not derail',
            'Keeps mentioning South and explains why',
            'Offers the wording beforehand',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you turn a team board into a page for senior management.',
      terms: [
        {
          term: 'Message title',
          def: 'A title that says what the reader should remember, not only what the page is about.',
        },
        {
          term: 'Management question',
          def: 'The concrete request to senior management for a decision or help, to which they can say yes or no.',
        },
      ],
    },
  ],
};
