// perf.rhythm (English, draft): topic R1 The rhythm of reviews, four levels: which meeting for what, a rhythm that keeps running, actions that really close, fitting the company's calendar.
// Levels: Basis (meetings) teaches what day, week, month and quarter decide. Werkkennis (cadence) is the old lesson pm.perform.rhythm in parts. Gevorderd (followup) teaches judging an action list. Expert (calendar) teaches moving one decision in the client's month. All examples are made up.
export default {
  lessons: [
    {
      id: 'perf.rhythm.meetings',
      gist: 'Day, week, month and quarter each decide something else; put a problem in the meeting where it can be decided.',
      title: 'Which meeting for what?',
      pre: [
        {
          q: 'A company discusses everything in one monthly review, including yesterday’s breakdowns. What goes wrong there first?',
          options: [
            'What is urgent today waits until the month is over',
            'Management hears too few details about the month',
            'The numbers become less accurate through the long wait',
            'The meeting runs so long that the managers stop coming',
          ],
          answer: 'What is urgent today waits until the month is over',
          why: 'A breakdown asks for action the same day. In a monthly review it arrives weeks too late.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Four rhythms',
          teach: [
            'A plant or service usually meets in four rhythms: by day, by week, by month and by quarter. A quarter is three months.\n\nThe daily meeting is often called the daily start. The monthly and the quarterly meeting are also called the monthly review and the quarterly review.\n\nEach rhythm decides something else. That is a common division from practice, not a rule from research. Companies sometimes split it differently.',
            'This is the core:\n• Day: what has to change today. Example: save this order today.\n• Week: which cause keeps coming back. Example: why parts arrive late.\n• Month: whether the trend over months is good enough. Example: on-time delivery per month.\n• Quarter: bigger choices about money or people. Example: choosing a second supplier.\n\nThe trend is the direction of a number over a longer time.',
          ],
          why: [
            'If everything has to fit in one meeting, the urgent waits too long and the big choice gets no turn.',
            'The further ahead a choice reaches, the more time and data it needs before someone can make it.',
          ],
          simpler: [
            'Think of home: tonight what we eat, this week the shopping, this month the bills, this year a rebuild. Each question has its own moment, and nobody plans a rebuild while cooking.',
            null,
          ],
          pictures: [
            { id: 'perf.rhythm.meetings.rhythms', alt: 'Table of day, week, month and quarter, what each decides and an example.' },
          ],
          ask: ['r0'],
        },
        {
          id: 'decides',
          title: 'What each meeting decides',
          teach: [
            'Ask one sentence for each meeting: who decides what here? For example: “In the weekly meeting the production chief decides which cause we take on.”\n\nIf nobody can finish that sentence, it is unclear what that meeting is for.',
            'Other methods work with fixed moments too, such as the weekly 4DX session and the OKR check-in. Those are in Goals and targets (Running 4DX with one team and Writing a small OKR set).',
          ],
          why: ['With that sentence everyone knows where to take a question and who makes the decision.', 'When you meet those words at a client, you know they mean a fixed rhythm.'],
          simpler: ['Think of a sports club. The captain swaps players during the match, the coach plans training and the board buys new goals. Ask each of them: what do you decide?', null],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'wrong',
          model: { id: 'perf.rhythm.meetings.wrong', after: 1 },
          title: 'In the wrong meeting',
          teach: [
            'A problem in the wrong meeting goes wrong in two ways. If today’s shortage only shows up in the monthly review, the order is already late. If a big choice lands at the board, the team talks about something it cannot decide.',
            'Then move it with one sentence: “This is bigger than today. Anja takes it to the weekly meeting on Thursday.” Now there is a name and a moment with it, and it does not get lost.',
          ],
          why: [
            'In both cases the meeting costs people time and the problem still stays where it was.',
            'If you only say that something does not belong here, the question floats. Then it comes back tomorrow.',
          ],
          simpler: ['Think of a leaking tap and a new kitchen. You close the tap now. You do not discuss the kitchen while water runs over the floor, but on a quiet evening.', null],
          ask: ['r3', 'c0'],
        },
        {
          id: 'example',
          title: 'An example: late orders',
          example: {
            kind: 'worked',
            text: 'Made-up example. A maker of pump parts delivers orders late. Four moments, each with its own question.\n\nDay: order 214 has to leave on Friday and a bearing is missing. The shift leader calls the supplier and changes the order of today’s work.\n\nWeek: the bearings have already been late three times. The weekly meeting looks for the reason.\n\nMonth: on-time delivery was below 90 percent for four months. The manager judges that this is not good enough and starts an improvement project.\n\nQuarter: the board chooses whether a second supplier for bearings will come.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear on the floor: “That is not for today. Take it to the weekly meeting, and we will look for the cause there.”',
      recall: [
        {
          kind: 'match',
          q: 'At a workshop four questions come in. Match each question to the meeting it belongs in.',
          pairs: [
            ['“The welder is ill, who takes over his job?”', 'Daily meeting'],
            ['“Why has the paint now been late three times?”', 'Weekly meeting'],
            ['“Is the reject rate coming down fast enough?”', 'Monthly review'],
            ['“Do we buy a second oven?”', 'Quarterly review'],
          ],
          why: 'A sick colleague affects today. A cause that keeps returning is for the week. You look at a trend monthly and a big purchase quarterly.',
        },
        {
          q: 'In the daily start a fitter asks: “Should we start working with a second shift next year?” What do you say?',
          options: [
            '“Good question, we vote on it now, so the whole team knows at once.”',
            '“Put it with this week’s numbers, then we will see whether it is needed.”',
            '“Raise that with the chief yourself, it does not belong in any meeting.”',
            '“That is a choice on money and people; put it in the quarterly review.”',
          ],
          answer: '“That is a choice on money and people; put it in the quarterly review.”',
          why: 'The team cannot decide this at the board, and one week’s number says too little. The quarterly review is the place for choices about money and people.',
        },
        {
          kind: 'all',
          q: 'Which points belong in the weekly meeting of a workshop? Choose all the right answers.',
          options: [
            'Why the same mould has broken three times',
            'Whether we spend a lot of money on a new spray booth',
            'What causes the repeated waiting for paint',
            'Who finds out why labels are often wrong',
            'Who covers for the sick painter today',
          ],
          answers: ['Why the same mould has broken three times', 'What causes the repeated waiting for paint', 'Who finds out why labels are often wrong'],
          why: 'The week is for causes that keep coming back. A new booth is a big choice, and the sick painter needs arranging today.',
        },
        {
          q: 'The monthly review talks for twenty minutes about one pallet that was missing yesterday. What is mainly wrong?',
          options: [
            'This should be picked up the same day, not weeks later',
            'The monthly numbers of the department should have been on the screen first',
            'The meeting lacks a second chair for this kind of matter',
            'Twenty minutes is too little to really find the cause',
          ],
          answer: 'This should be picked up the same day, not weeks later',
          why: 'A missing pallet asks for action on the day itself. More time or a second chair does not fix that it comes too late.',
        },
        {
          q: 'A delivery to a customer will not make it tomorrow. It is the third time this month that a delivery goes wrong. What do you discuss in which meeting?',
          options: [
            'Both in the weekly meeting, because there is time for the cause',
            'Both in the daily meeting, because the customer will not wait longer',
            'Tomorrow’s delivery in the daily meeting, the repeat in the weekly one',
            'Report tomorrow to the chief and keep the repeat for the quarterly review',
          ],
          answer: 'Tomorrow’s delivery in the daily meeting, the repeat in the weekly one',
          why: 'There are two questions: save this delivery and find out why it keeps coming back. Each belongs in its own meeting.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A plant manager says: “All decisions go into my monthly review, so I keep the overview.” What is the best answer?',
          options: [
            '“Fine, then plan an extra hour a month for the urgent matters.”',
            '“Scrap the monthly review and decide it at the board in the mornings.”',
            '“That is right, with one meeting everyone knows where to take questions.”',
            '“Then today’s work waits for weeks. Which decisions can come sooner?”',
          ],
          answer: '“Then today’s work waits for weeks. Which decisions can come sooner?”',
          close: '“Fine, then plan an extra hour a month for the urgent matters.”',
          why: 'An extra hour gives more time, but the urgent still waits for the end of the month. Asking which decisions can come sooner keeps his overview and removes the delay.',
        },
        {
          q: 'You ask: “What does the weekly meeting decide?” The chief says: “We talk about quality there.” What do you ask next?',
          options: [
            '“Which decision about quality is made there, and who makes it?”',
            '“Who writes the minutes of that talk and when?”',
            '“How long does that talk about quality usually take?”',
            '“Which chart about quality does the team usually get to see then?”',
          ],
          answer: '“Which decision about quality is made there, and who makes it?”',
          why: '“Talking about quality” does not say what comes out. Asking for the decision and the person gets you the one sentence.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the manager says: “I want everything in the monthly review, yesterday’s outages too. Then I see the whole picture and miss nothing.”',
        ask: 'What do you say?',
        model: 'I get that, you want to see the whole picture. But an outage from yesterday cannot wait three weeks. Shall we write down for each meeting who decides what? Then yesterday’s outage goes to the morning, and each month you check whether there are getting to be too many.',
        rubric: [
          'Acknowledges that the manager wants to keep the overview',
          'Says that an outage from yesterday cannot wait for the month',
          'Proposes writing down who decides what in each meeting',
        ],
        pushback: {
          lines: ['If it is not in my meeting, I will not hear about it.', 'Even more meetings, I have no time for that.'],
          model: 'You will hear it: the team tells you anything serious the same day, and what keeps coming back shows up in the month. And I am not asking for new meetings. First we look at which ones you already have and what gets decided there. Only yesterday’s outage moves to the morning.',
          rubric: ['Shows how the manager still gets to hear it', 'Says no new meetings are needed to start', 'Keeps the daily handling of outages'],
        },
      },
      sayIt: 'Explain in 60 seconds what the daily, weekly, monthly and quarterly meetings decide, with one example for each.',
      terms: [
        { term: 'Rhythm', def: 'How often a meeting comes back, such as each day or each quarter.' },
        { term: 'Quarter', def: 'A period of three months.' },
        { term: 'Trend', def: 'The direction of a number over a longer time.' },
        { term: 'Cause', def: 'What makes a problem start or keep coming back.' },
      ],
    },
    {
      id: 'perf.rhythm.cadence',
      gist: 'Build a chain of short meetings, daily to monthly, with the same definitions; set the frequency by how often the number can really change.',
      title: 'A rhythm that keeps running',
      pre: [
        {
          q: 'A consultant set up a weekly meeting about the figures at a client. Half a year after he left, nobody comes any more. What is the most likely cause?',
          options: ['The figures turned out to be the wrong ones when he was gone', 'The licence for the dashboard software expired and nobody renewed it', 'No manager at the client felt like the owner of the meeting', 'The targets were too low, so the team lost interest'],
          answer: 'No manager at the client felt like the owner of the meeting',
          why: 'If the meeting ran on the consultant, there is nobody afterwards to call people together. First it is skipped once, and then every time. So let a line manager lead it while you are still there.',
        },
      ],
      parts: [
        {
          id: 'often',
          model: { id: 'perf.rhythm.cadence.often', after: 0 },
          title: 'How often?',
          teach: [
            'Build a review cascade: a chain of short meetings that feed each other.\n• Daily or weekly at team level, about 15 minutes standing at the board\n• Weekly or every two weeks at department level\n• Monthly for management.\nThe same definitions all the way up.\n\nEscalation is how the levels connect: a problem a team can’t solve goes up one level, with a date by which a decision comes back down. The daily ladder in a plant is in Land (Tiered meetings and escalation).',
            'Fit the frequency to the number.\n\nDaily for what changes daily, such as jobs started or breakdowns. Monthly for slow numbers, such as cost per connection or customer satisfaction. Looking at a slow number every day only produces noise and frustration.\n\nA rule of thumb: review a number about as often as it can really change and someone can act on it.',
          ],
          why: [
            'Each level sees different problems. Without a link, a problem stays where nobody can solve it.',
            'A meeting with no news and nothing to do feels like wasted time, and then people drop out.',
          ],
          simpler: [
            'Think of a school: the teacher talks with the class daily, the staff weekly, the head team monthly. What the teacher cannot solve goes up a step and comes back.',
            'Think of stepping on the scales. Weighing every hour tells you nothing, because your weight does not change that fast. Once a week shows something you can act on.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'agenda',
          title: 'Fixed agenda, one action list',
          teach: [
            'Use a fixed agenda, the same short order every time: actions from last time, the numbers against target, one or two problems in depth, new actions. Same time, same place.\n\nKeep one action list: who does what by when. Make it visible, so anyone walking past sees where the team stands. An action list nobody looks at the next time is how a rhythm dies.',
            'Research on meetings in general names a clear purpose and an agenda in advance as things that help. That a rhythm of meetings improves a plant’s results has not been shown. It is a way of working that is widely used in practice.',
          ],
          why: [
            'A fixed order saves anyone from inventing it each time. Then the time goes to the work and not to the meeting itself.',
            'That way you promise a client no more than you can deliver, and you check for yourself whether the rhythm does anything.',
          ],
          simpler: ['Think of cooking with a fixed recipe and a shopping list on the fridge. You know what comes first, and everyone sees what still needs buying.', null],
          ask: ['r2', 'c1'],
        },
        {
          id: 'chair',
          model: { id: 'perf.rhythm.cadence.chair', after: 1 },
          title: 'Who chairs?',
          teach: [
            'Design for your exit from day one. A line manager chairs as early as possible, preferably from the first meeting; you open the first few at most. You coach from the side, then step back. That gradual handover to the people who run the work is the real deliverable.\n\nA line manager runs the daily work, such as a production chief. Coaching means watching along and talking afterwards about what can go better.',
            'The data refreshes without you: no spreadsheet only you can update. Leave a one-page description of who, when, which numbers and how problems go up. Check after you leave whether the meetings still happen.',
          ],
          why: [
            'What people lead themselves feels like theirs. What the adviser leads feels like the adviser’s.',
            'Everything that sits in your head or your file disappears on the day your contract ends.',
          ],
          simpler: [
            'Think of learning to ride a bike. The parent does not hold the handlebars, but walks alongside and lets go as soon as possible. Otherwise the child still cannot do it alone a month later.',
            'Think of going on holiday when you always water the plants. You write down which plant needs what, someone else does it, and after a week you give them a call.',
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example of putting things right. At a parts manufacturer you set up a weekly KPI review. You have chaired it yourself for eight weeks and you update the spreadsheet every Monday morning. That is not how it should be: the production manager should have chaired from the start. He attends and is happy as it is. Your contract ends in four weeks.\n\nYou hand over in steps.\n• Week 1: the production manager chairs and you sit next to him.\n• Week 2: you only attend.\n• Weeks 3 and 4: you stay away and ask afterwards how it went.\n\nBefore you leave you also arrange the data for the KPI review. You move the refresh to an automatic export, or to the planner who owns the source, and test it while you’re still there. You write the one-pager. And you agree with the sponsor on a check four and twelve weeks after you leave. How results are kept up after a project is in Land (Sustaining results).',
            split: 'Before you leave you also',
          },
          ask: ['r0', 'c2', 'c4'],
        },
        {
          id: 'stops',
          model: { id: 'perf.rhythm.cadence.stops', after: 0 },
          title: 'How you see it stopping',
          teach: [
            'What you see when it fails:\n• Meetings cancelled “just this once” in busy weeks, then for good\n• The same action carried over for six weeks\n• A board kept up by one enthusiast who then goes on holiday.\n\nCount the cost honestly: minutes, people and times a week. The meeting must bring more than that time is worth.\n\nA sharp question for the owner: “If I don’t show up next week, will this meeting happen?”',
          ],
          why: ['These signs come before the real stop. If you see them in time, you can still adjust with the owner.'],
          simpler: ['Think of a small sports group. First one person skips once, then half of them, and one day nobody comes. Whoever sees the first skip can still do something.'],
          ask: ['r3', 'c3'],
        },
      ],
      said: 'What you hear in projects: “If this meeting only happens when the consultant is here, we haven’t built anything.”',
      recall: [
        {
          q: 'Next week a new meeting about the figures starts at your client. You leave in three months. Who do you let chair it from the first time?',
          options: ['Yourself, until the meeting runs smoothly on its own', 'The department manager, who will keep doing it after you', 'The most senior person who is able to be there weekly', 'Whoever in the team has the most time that week'],
          answer: 'The department manager, who will keep doing it after you',
          why: 'If the consultant runs the meeting, it stops when he leaves. A line manager is still there next year and can decide about his own people. So let him chair it himself from week one, and you can still help him while you are there.',
        },
        {
          q: 'A grid operator has a short daily meeting and a monthly one. The manager wants four figures in the daily meeting. Which figure do you move to the monthly meeting?',
          options: ['Jobs started today', 'Breakdowns on the bottleneck in the last shift', 'Cost per completed connection', 'People available in the crews tomorrow'],
          answer: 'Cost per completed connection',
          why: 'One expensive connection says nothing yet; over a month you see whether costs are really rising. A breakdown last night or a crew missing tomorrow you need to know about today. After a month there is nothing you can do about it.',
        },
        {
          q: 'A team discusses the numbers each week and comes up with new actions. After two months there are thirty actions on the list, and the numbers are still the same. What do you start the next meeting with?',
          options: ['With the actions from last time: have they been done?', 'With the new numbers: are they better than last week?', 'With the worst number: what causes it?', 'With a round: who has an idea for a new action?'],
          answer: 'With the actions from last time: have they been done?',
          why: 'Thirty actions and no change: probably they are not being carried out. If people know you ask about them first, they do them more often. If you start with the numbers, the team adds a few more actions and time runs out.',
        },
        {
          q: 'A team holds a 15-minute review every working day, 5 days a week. All 8 team members attend every meeting. How many person-hours per week does the review take?',
          number: 10,
          tolerance: 0.1,
          unit: 'person-hours per week',
          hint: 'Work out the minutes per person per week first, then multiply by the people and convert to hours.',
          why: '15 minutes × 5 days = 75 minutes = 1.25 hours per person; 1.25 × 8 people = 10 person-hours per week.',
        },
      ],
      practice: [
        {
          q: 'A manufacturer looks at unplanned stops only in the monthly review. Stops happen every day and the team can usually do something about them itself. What do you propose?',
          options: [
            'Keep it in the monthly review, because management sits there',
            'Look at it daily at the board, and at the trend monthly',
            'Once a week in the department meeting, as a middle way',
            'Have the monthly report split the stops out by day',
          ],
          answer: 'Look at it daily at the board, and at the trend monthly',
          why: 'You look at a number about as often as it changes and someone can act on it. Every day the team can do something; the month shows whether it gets better. A fuller report still comes weeks too late.',
        },
        {
          kind: 'order',
          q: 'Four lines from a weekly meeting with a fixed agenda. Put them in the order in which they are said.',
          items: [
            '“Noor’s action from last week is done.”',
            '“Still, lead time is 12 days, and the target is 10.”',
            '“Why does the final check take so long this time?”',
            '“Tom looks at the schedule for the check on Friday.”',
          ],
          why: 'First last time’s actions, then the numbers against target, then one problem in depth and last the new action.',
        },
        {
          kind: 'best',
          q: 'The director asks whether you will chair the new weekly meeting for the first three months. What is the best answer?',
          options: [
            '“Rather not: a chief chairs from the first week and I coach him.”',
            '“Fine, after three months I hand it over to a team chief in one go.”',
            '“Sure, then the quality of the meeting is fixed for the first period.”',
            '“Let us change the chair weekly, then everyone learns it.”',
          ],
          answer: '“Rather not: a chief chairs from the first week and I coach him.”',
          close: '“Fine, after three months I hand it over to a team chief in one go.”',
          why: 'Handing over later sounds neat, but by then the rhythm is used to you. A chief who chairs from the start learns while you are still there.',
        },
        {
          kind: 'all',
          q: 'A team has fixed meetings about figures and actions. You want to see early whether they are petering out. Which things point to that? Select all that apply.',
          options: [
            '“Not this week, too busy”, for the third week in a row',
            'The same action has been on the board for six weeks',
            'The meeting was five minutes shorter this week',
            'Kim is the one person who updates the board, and she is going on holiday',
            'The production chief has taken over the chair himself',
          ],
          answers: [
            '“Not this week, too busy”, for the third week in a row',
            'The same action has been on the board for six weeks',
            'Kim is the one person who updates the board, and she is going on holiday',
          ],
          why: 'Cancelling, carrying over and hanging on one person are the early signs. A short meeting or a chief who chairs are good news.',
        },
        {
          q: 'After you leave, the board stands still: the numbers came from a file only you updated. What should you have arranged earlier?',
          options: [
            'That the file was protected with a strong password',
            'That the manager got the file from you monthly',
            'That the board got fewer numbers than at the start',
            'That someone in the line can refresh the numbers',
          ],
          answer: 'That someone in the line can refresh the numbers',
          why: 'The problem is that only you could do it. A password, a monthly copy or fewer numbers change nothing about that.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the operations director says three months before you leave: “This works well. Once you’re gone we’ll keep doing it. Just send us the monthly analysis from your side, like you do now.”',
        ask: 'What do you answer?',
        model: 'Thank you, good to hear. Only, if the analysis comes from me, the routine depends on me. Could one of your analysts take it over now, while I am still here? We do the next two monthly analyses together, then she does it alone and I review. The department heads keep chairing their own reviews, and you and I check in a month after I leave.',
        rubric: ['Points out the dependency on the consultant', 'Proposes moving the work to someone in the line while still there', 'Agrees a check after leaving'],
        pushback: {
          lines: ['My analysts are fully booked. You know the analysis best, so it’s more efficient if you keep doing it.', 'Honestly, it sounds like you just don’t want to do the work.'],
          model: 'I understand: your analysts are busy, and in the short run it’s quicker if I do it. But then the review stops the day my contract does, and you’ve paid for something that doesn’t last. It takes about four hours a month. Can we pick one analyst now, do the next two months together, and then she runs it on her own?',
          rubric: [
            'Acknowledges the capacity problem and the short-term efficiency',
            'Restates that the routine must not depend on the consultant',
            'Proposes a concrete handover with one named person and a time frame',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how to set up a review rhythm that keeps running after the consultant has left.',
      terms: [
        { term: 'Review cascade', def: 'A chain of short meetings at team, department and management level, each feeding the next.' },
        { term: 'Escalation', def: 'Moving a problem a team can’t solve to the next level, with a decision coming back.' },
        { term: 'Fixed agenda', def: 'A short fixed list of points for every meeting: last actions, numbers against target, problems, new actions.' },
        { term: 'Action list', def: 'One visible list of who does what by when, opened at the start of every review.' },
        { term: 'Handover', def: 'Moving ownership of a routine to the line in steps, while the consultant can still coach.' },
      ],
    },
    {
      id: 'perf.rhythm.followup',
      gist: 'Done is not the same as worked: look back at the number, keep the list short and choose what happens to each action.',
      title: 'Actions that really close',
      pre: [
        {
          q: 'On an action list nine of the ten actions are marked done. What does that not yet tell you?',
          options: [
            'Who originally put the actions down on the list',
            'How many minutes the meeting about the action list takes',
            'Whether the problems they served have become smaller',
            'Whether the list is on paper or in a spreadsheet',
          ],
          answer: 'Whether the problems they served have become smaller',
          why: 'Done says the work was carried out. Whether it helped, you only see at the problem itself.',
        },
      ],
      parts: [
        {
          id: 'done',
          model: { id: 'perf.rhythm.followup.done', after: 0 },
          title: 'Done is not worked',
          teach: [
            'An action is done when the work is carried out: the instruction is written, the parts are ordered. Worked is something else: the problem you did it for has become smaller.\n\nSo write next to each action which number or complaint should change, and when you will look.',
            'That is the check step of PDCA, an improvement cycle, applied to an action list. The cycle itself is in Engineering problem solving (PDCA: improving as an experiment).',
          ],
          why: [
            'Otherwise you count work done, while the customer or the team still has the same problem.',
            'Without that step you do not know whether the idea was right, and you learn nothing for the next action.',
          ],
          simpler: ['Think of taking medicine. That you finished the course is done. Whether the fever has gone is worked. One says nothing yet about the other.', null],
          ask: ['r0', 'c0'],
        },
        {
          id: 'look',
          title: 'Looking back at the number',
          teach: [
            'First work out the usual level: what the number mostly did in the weeks before the action. Compare the number after the action with that. Do not compare with the bad week that started the action, because a better one often follows by itself.\n\nWhy that happens is in Variation and decisions (After a bad week comes a better one).',
            'If you cannot tell yet, write “cannot tell yet”, with a name and a date. That is an honest answer. Marking an action done and never looking back is not.',
          ],
          why: [
            'If you measure from the worst week, almost every action looks like a success, even one that did nothing.',
            'Without a date everyone forgets the question, and an action that does not work simply stays.',
          ],
          simpler: ['Think of a child who gets one very bad mark. The next test is usually better, with or without punishment. So look at what the child usually gets.', null],
          ask: ['r1', 'c1'],
        },
        {
          id: 'many',
          title: 'Too many open actions',
          teach: [
            'A list with forty open actions is one nobody uses any more. Nobody knows what comes first, and new actions vanish among the old ones. That is experience from practice, not a research finding.',
            'Checking progress does help people reach a goal, especially when it is written down or reported to others. That comes from an overview of many studies, mostly on personal goals such as health. That it also holds for an action list at work is our own step.',
          ],
          why: [
            'A list should show what counts now. If everything is on it, nothing stands in front.',
            'Then you know what you can promise a client: checking is worthwhile, a fixed result is not.',
          ],
          simpler: ['Think of a fridge full of notes. After a while you stop looking, even at the one note about the dentist tomorrow.', null],
          ask: ['r2'],
        },
        {
          id: 'choose',
          model: { id: 'perf.rhythm.followup.choose', after: 0 },
          title: 'Keep, renew, drop or hand over',
          teach: [
            'Go through the list and choose one of four for each action:\n• Keep: still needed, with an owner and a date.\n• Renew: the problem is still there, but this step does not work. New step, new date.\n• Drop: no longer needed. Write why.\n• Hand over: too big for an action list, so to a project with an owner.',
            'If someone keeps failing to do what was agreed, that is another conversation. How to hold it when the agreement was with you is in the lesson When an agreement was not kept in the module The conversations. Here you judge the list, not the person.',
          ],
          why: [
            'With four fixed choices nothing has to linger because nobody dares to decide about it.',
            'Once it is about the person, everyone gets careful and an honest list no longer reaches the table.',
          ],
          simpler: ['Think of a wardrobe. You keep one jumper, have a broken zip replaced, throw out what no longer fits, and plan a rebuild of the wardrobe separately.', null],
          ask: ['r3'],
        },
        {
          id: 'hours',
          model: { id: 'perf.rhythm.followup.hours', after: 1 },
          title: 'How much fits in a week?',
          teach: [
            'Before you add an action, count how many hours people have for it next to their normal work. Say: five people with two hours a week each. That is ten hours. If actions worth forty hours are already open, those alone take four weeks.',
            'If nothing more fits, say it out loud: “Which of these do we let go or move back?” Then the manager chooses, instead of the list growing quietly.',
          ],
          why: [
            'An action without hours does not get done, however clearly the name stands next to it.',
            'An open choice is better than a promise nobody can keep. The manager may choose what goes first.',
          ],
          simpler: ['Think of a weekend. You have ten free hours. If you put forty hours of jobs in it, you are not lazy when it fails. It simply did not fit.', null],
          example: {
            kind: 'faded',
            text: 'Made-up example. A maintenance crew’s action list has twelve open actions. The crew has eight hours a week together. Five of them:\n1. The instruction for replacing filters is up. Stoppages from blocked filters have not been checked.\n2. A new warehouse layout, with building work and dozens of hours, has been open for three months.\n3. A new sticker for a tap that has since been removed.\n4. Weekly greasing, brought in after three breakages. The breakages just go on.\n5. A spare pump has been ordered and arrives in two weeks.\nThe other seven are small or duplicates.',
            ask: 'What do you do with the first five, and what with the other seven?',
            reveal: '1: the instruction is done, whether it worked you do not know yet: add the stoppages and a date. 2: hand over to a project. 3: drop, the tap is gone. 4: renew: greasing does not help, find the cause. 5: keep, with the delivery date. The seven: merge the duplicates and count whether the rest fits in eight hours a week.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “It is marked done, but who has checked whether the problem is gone?”',
      recall: [
        {
          kind: 'all',
          q: 'A team reports that an action is finished. Which reports also say something about whether it worked? Choose all the right answers.',
          options: [
            '“Since 3 May the new instruction hangs at five machines.”',
            '“Rejects from that fault went from eight on average to three a week.”',
            '“The parts came in yesterday and have been put away.”',
            '“That stoppage used to happen weekly, in six weeks now once.”',
            '“Twelve fitters have had the explanation and signed for it.”',
          ],
          answers: ['“Rejects from that fault went from eight on average to three a week.”', '“That stoppage used to happen weekly, in six weeks now once.”'],
          why: 'Only those two say something about the problem itself, compared with what was usual. The other three say that the work was done.',
        },
        {
          q: 'After the worst week of the year the chief brought in an extra check. The week after went far better. What do you say?',
          options: [
            '“Great, the check clearly works, so we keep it on for good.”',
            '“Compare it with the worst week of last year, that is fairer.”',
            '“It was surely pure chance, so the check can go again right away.”',
            '“Great, but compare with a normal week, not that worst one.”',
          ],
          answer: '“Great, but compare with a normal week, not that worst one.”',
          why: 'A very bad week is often followed by recovery on its own. Whether the check did anything only shows next to what was normal. Dropping it is not right yet either, since you do not know that any more.',
        },
        {
          q: 'An action list has 43 open actions, some of them a year old. Why is that a problem?',
          options: [
            'Nobody can see what comes first now, so the list does not help',
            'The oldest actions have by now become the most important ones',
            'The number of actions shows how many problems the department really has',
            'The owners then first have to rewrite their old actions neatly',
          ],
          answer: 'Nobody can see what comes first now, so the list does not help',
          why: 'A list is there to choose what gets attention now. Age or number says nothing about what matters, and rewriting does not shorten the list.',
        },
        {
          kind: 'match',
          q: 'A packing department goes through four open actions. What do you do with each?',
          pairs: [
            ['A new hose is ordered and arrives next week', 'Keep: leave it as it is'],
            ['Extra check brought in, the fault happens just as often', 'Renew: think of a different step'],
            ['Job for a packing line that has since closed', 'Drop: take it off the list'],
            ['Lay out the warehouse again, with building work', 'Hand over: run it as a project'],
          ],
          why: 'What runs and is still needed, you keep. What does not work gets a new step. What no longer matters goes off. What is too big becomes a project.',
        },
        {
          q: 'A team has six hours a week for actions and actions worth eighteen hours are open. The manager wants to add one of four hours. What do you say?',
          options: [
            '“Fine, we add it, the team will see for itself when it gets done.”',
            '“Then something has to go or wait. What do we move aside for this?”',
            '“Then we spread the four hours over the people, nobody will notice.”',
            '“Then we write it down and count the hours at the end of the quarter.”',
          ],
          answer: '“Then something has to go or wait. What do we move aside for this?”',
          why: 'There are already three weeks of work. Adding more without a choice quietly pushes everything back. The manager may choose what goes first.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Orders often go out too late. The action “bring in a new order form” has been carried out. What is the best thing to do now?',
          options: [
            'Tick it as done, because the new form is now in use just as was agreed',
            'Drop it and make a second, bigger order form straight away',
            'Leave it open until the form has been used for a full year',
            'Note it as done and check in four weeks whether orders go on time',
          ],
          answer: 'Note it as done and check in four weeks whether orders go on time',
          close: 'Tick it as done, because the new form is now in use just as was agreed',
          why: 'The form is there, so that work is done. The goal was ordering on time, and you check that on a fixed date.',
        },
        {
          q: 'An action was carried out two weeks ago, but the fault happens only once a month. What do you write on the list?',
          options: [
            'It worked, because the team is happy and the fault was not seen',
            'It failed, because after two weeks no difference can be proven',
            'Cannot tell yet, with a name and a date on which you will look',
            'Cannot tell yet, so leave it open until someone brings it up',
          ],
          answer: 'Cannot tell yet, with a name and a date on which you will look',
          why: 'Two weeks show nothing about a monthly fault. A name and a date make sure the question comes back. Leaving it open without a name and date does not come back.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts maker the production chief says proudly: “We closed 31 actions this quarter. Our best quarter so far.”',
        ask: 'What do you say?',
        model: 'That is a lot of work, good that it got done. Do you also know for which ones the problem really got smaller? Shall we pick five and see what the number did, compared with the weeks before? Where we do not know yet, we put a date.',
        rubric: ['Acknowledges the work done', 'Asks whether the problems have become smaller', 'Proposes a feasible check, with a comparison with what was usual'],
        pushback: {
          lines: ['Now you are spoiling my nice number.', 'If we have to check everything, nobody will close anything.'],
          model: 'I do not want that, those 31 stay work done. I am not asking to check everything. Five actions that cost the most or annoy the most are enough to see what works. Then you can also show that to your own chief.',
          rubric: ['Takes the worry about the number seriously', 'Limits the check to a few important actions', 'Shows what the chief gets out of it'],
        },
      },
      sayIt: 'Explain in 60 seconds why a closed action is not yet the same as an action that worked, and what you do with it.',
      terms: [
        { term: 'Done', def: 'The agreed work has been carried out.' },
        { term: 'Worked', def: 'The problem the work was for has become smaller.' },
        { term: 'Usual level', def: 'What a number mostly did in the weeks before.' },
      ],
    },
    {
      id: 'perf.rhythm.calendar',
      gist: 'Put the client’s month in weeks, find the decision that comes too late and propose one move to whoever decides.',
      title: 'Fitting the company’s calendar',
      pre: [
        {
          q: 'At a client, extra shifts for a month are only decided once that month is already running. You want that to happen sooner. What do you want to know first?',
          options: [
            'Which meeting in the whole company takes the longest time at the moment',
            'When it has to be decided at the latest and when the numbers are there',
            'Whether the manager came on time to the last meeting',
            'How many people worked the previous extra shift',
          ],
          answer: 'When it has to be decided at the latest and when the numbers are there',
          why: 'With those two days you see between which dates the decision can be made. The rest helps later, or not at all.',
        },
      ],
      parts: [
        {
          id: 'late',
          title: 'A decision that comes too late',
          teach: [
            'Sometimes a decision keeps coming after the moment when it could still make a difference. Extra shifts for a month are discussed when that month is already running. Then it costs expensive overtime, or an order slips.',
            'First name the decision in one sentence: what, for when and by whom. This approach comes from practice; research has not tested it.',
          ],
          why: [
            'A decision after the latest moment is no longer a choice. Then people solve it in a hurry.',
            'Without that sentence everyone talks about a vague sense of rush and nobody can move anything.',
          ],
          simpler: ['Think of booking a holiday when the suitcases are already packed. The best flights are gone and you pay more. The choice was not bad, it just came too late.', null],
          ask: ['r0'],
        },
        {
          id: 'month',
          title: 'The month on one page',
          teach: [
            'Draw the client’s month in weeks and put in what returns every time. A made-up example:\n• Week 1: month close, then the monthly review. Now: extra shifts, too late.\n• Week 2: group report.\n• Week 3: order plan for next month, ready on Wednesday. Proposal: decide here.\n• Week 4: roster for next month fixed.',
            'Now the decision is made in week 1, for the month that is already running. At month close the bookkeeping closes the previous month. The group report goes to the parent company.\n\nPut two days next to the decision: the latest day on which it can be made, here Friday in week 3, and the day the numbers are there, here Wednesday in week 3.',
          ],
          why: [
            'On one page you see the order, and where the decision sits now compared with the numbers.',
            'Without those two days you pick a moment too early for numbers or too late for action.',
          ],
          simpler: [null, 'Think of planning a party. You need to know who is coming before you order food, and order before the shop closes. Between those two moments you decide.'],
          pictures: [
            { id: 'perf.rhythm.calendar.month', alt: 'Table of the four weeks of a month: fixed moments and the decision that moves.' },
          ],
          ask: ['r1'],
        },
        {
          id: 'fixed',
          title: 'What stays fixed',
          teach: [
            'Some moments you do not move. The month close and the group report follow the schedule of the company or the group. A meeting in which the manager himself decides can often move or take one more point.',
            'Ask of each moment: who sets this, and can it move?\n\nSome companies also have a fixed cycle, usually monthly, to match demand and production, ending in a meeting of senior management. It is called sales and operations planning. That is how the research literature describes it; companies set it up differently.',
          ],
          why: ['Whoever pulls at a fixed moment loses time and gets a no from someone he does not know.', 'That way you find the one point where your client has a say himself.'],
          simpler: ['Think of your children’s school times. You do not move those. The hour at which you do the shopping you can, and that is where your room is.', null],
          ask: ['r2'],
        },
        {
          id: 'proposal',
          model: { id: 'perf.rhythm.calendar.proposal', after: 0 },
          title: 'One proposal',
          teach: [
            'Propose one change, not five. There are two forms:\n• Move a meeting to after the moment the numbers are there.\n• Take the decision in a meeting that already exists, on the right day.\n\nThe second form usually asks the least extra time, so look there first.',
            'Which meetings can go is another question. That is in Formats and meetings (The meeting as governance).',
          ],
          why: [
            'Someone can try one small change and undo it. Five at once mostly call up resistance.',
            'If you also try to cut meetings straight away, you get an argument about everything and the one decision stays put.',
          ],
          simpler: ['Think of a group of friends who cannot do Saturday. You do not plan an extra evening, you put the subject on the drinks that are already there.', null],
          ask: ['r3'],
        },
        {
          id: 'agree',
          title: 'Who has to say yes?',
          teach: [
            'Before you say it aloud, talk with whoever chairs the meeting, whoever delivers the numbers and whoever makes the decision. Ask each what changes for them. This is called pre-wiring, and it is in Formats and meetings (The meeting as governance).',
            'Extra shifts also touch working hours. HR, the personnel department, knows whether rules apply or staff have a say. Ask them, and give no judgement of your own.',
          ],
          why: [
            'Someone who hears it first in the group tends to defend what they had rather than think along.',
            'A wrong answer about working hours can harm people and cost you their trust as an adviser.',
          ],
          simpler: ['Think of a change in a shared stairwell. You talk with the neighbours and the manager first, and only then put up the note.', null],
          example: {
            kind: 'faded',
            text: 'Made-up example. A maker of plastic crates decides on extra shifts in the monthly review, in week 1 of the month itself. The order plan for that month is already ready on Wednesday in week 3 of the month before. Every Thursday there is a planning meeting with the manager. The roster is fixed in week 4.',
            ask: 'Which date moves, and whom do you talk with first?',
            reveal: 'The decision moves from week 1 of the month itself to the planning meeting on Thursday in week 3 before. That is after Wednesday, when the numbers are there, and before the roster is fixed. Talk first with the manager, the chair of that meeting and the planner who delivers the order plan, and let HR look at the working hours.',
          },
          ask: ['r4', 'c0', 'c1'],
        },
      ],
      said: 'What you hear at the client: “By the time we discuss this, the month has already started.”',
      recall: [
        {
          q: 'You want to make the manager a proposal. Which description of the problem is most useful for that?',
          options: [
            '“The planning is not going smoothly and people notice it late.”',
            '“The team is tired of overtime and wants something to change.”',
            '“There are too many meetings here, so nothing gets a turn in time.”',
            '“You now decide May’s extra shifts in May; that has to be April.”',
          ],
          answer: '“You now decide May’s extra shifts in May; that has to be April.”',
          why: 'That sentence names what, for when and how it goes now. You can build a move on it. The other three complain without a decision.',
        },
        {
          q: 'You have to decide how many agency staff to take on next month. The sales plan is ready on the 18th, and you can order until the 24th at the latest. When do you make that decision?',
          options: [
            'Before the 18th, so there is plenty of time left until the last day',
            'Between the 18th and the 24th, in a meeting that already exists',
            'After the 24th, once the month close has the numbers',
            'In the first week of the next month, at the review',
          ],
          answer: 'Between the 18th and the 24th, in a meeting that already exists',
          why: 'Before the 18th you do not have the plan, after the 24th the order is too late. It fits in between.',
        },
        {
          kind: 'all',
          q: 'At a client, the manager keeps taking a decision too late. You look at which fixed moments in his month can move. Which can he usually move himself? Select all that apply.',
          options: [
            'The item on the agenda of the weekly planning meeting',
            'The day of the month close at bookkeeping',
            'The deadline of the group report to the group',
            'The day on which he himself decides on extra shifts',
          ],
          answers: ['The item on the agenda of the weekly planning meeting', 'The day on which he himself decides on extra shifts'],
          why: 'His own agenda and his own moment of decision belong to the manager. The close and the group report follow someone else’s schedule.',
        },
        {
          kind: 'best',
          q: 'Every Thursday, a day after the numbers are ready, there is already a planning meeting with the manager. Still he wants a new weekly meeting for extra shifts. What is the best proposal?',
          options: [
            '“Start the new meeting on Thursdays, as a three-month trial.”',
            '“Leave that meeting as it is and decide this in the monthly review.”',
            '“Put it as a fixed point in the planning meeting on Thursday.”',
            '“Let the planner decide this on Thursdays.”',
          ],
          answer: '“Put it as a fixed point in the planning meeting on Thursday.”',
          close: '“Start the new meeting on Thursdays, as a three-month trial.”',
          why: 'A trial with an end point is neat, but costs extra time every week while a meeting at the right moment already exists. The monthly review does not help: it comes when the month is already running.',
        },
        {
          q: 'At a client the decision on extra shifts comes too late. You want it to be taken on the Thursday of the third week of the month. What do you do before you propose that in a meeting?',
          options: [
            'Talk separately with the chair, the planner and the manager',
            'Already change the Thursday invitation for the whole group',
            'Send senior management an email with the new date as settled fact',
            'First show the proposal at the monthly review',
          ],
          answer: 'Talk separately with the chair, the planner and the manager',
          why: 'Those three have to change something for it. If you hear their objections first, you can still adjust the proposal.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A client keeps taking a decision too late and asks you to move it to a better moment in the month. Put your steps in order.',
          items: [
            'Say in one sentence which decision it is and who makes it',
            'Draw the month of that decision, with the day of the numbers and the last day',
            'See in that drawing which moments cannot move',
            'In the room that is left, choose one change',
            'Talk about that change with whoever has to say yes, then propose it',
          ],
          why: 'Without a decision you do not know what you are drawing, without a drawing not what is fixed. Only then can you choose, and after that you get the yes.',
        },
        {
          q: 'The manager asks you whether he can simply change working hours for the extra shift. What do you say?',
          options: [
            '“That is fine, it is one extra shift a month.”',
            '“The team will sort that out itself if you ask nicely.”',
            '“Not without the consent of the staff, so just leave the extra shift.”',
            '“I am not sure about that; ask HR before you fix the hours.”',
          ],
          answer: '“I am not sure about that; ask HR before you fix the hours.”',
          why: 'Rules on working hours are not your field. A firm yes or no can be wrong; HR knows what applies here.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At an accounting office the temporary help for the busy first week keeps coming too late. The manager says: “We decide that in the monthly review, that is where it belongs.” The review falls in that first week.',
        ask: 'What do you propose?',
        model: 'I get that it is tidy in the review. Only, by then the busy week has started. Shall we put this as a fixed point in the weekly meeting of the week before? By then there is also a forecast of the amount of work. I will first ask the chair and the person who makes the forecast whether that works.',
        rubric: ['Says that the decision is only made once the busy week is running', 'Proposes one move to an existing meeting', 'Says whom they talk with first'],
        pushback: {
          lines: ['Then I decide on a forecast instead of numbers.', 'One more point, that meeting already overruns.'],
          model: 'True, you decide on a forecast. If you wait for hard numbers, the rush is over. And it is one point with a yes or no, which I prepare on half a page. If it still does not fit, we look together at what can go.',
          rubric: ['Admits that it is a forecast', 'Explains why waiting for numbers is too late', 'Keeps the point small and offers a way out if time is short'],
        },
      },
      sayIt: 'Explain in 60 seconds how you put a decision that comes too late into its place in the client’s month.',
      terms: [
        { term: 'Month close', def: 'The moment at which the bookkeeping closes the previous month.' },
        { term: 'Group report', def: 'The report a company sends to its parent company.' },
        { term: 'Latest day', def: 'The last day on which a decision can still make a difference.' },
        { term: 'Pre-wiring', def: 'Talking with key people about a proposal beforehand.' },
      ],
    },
  ],
};
