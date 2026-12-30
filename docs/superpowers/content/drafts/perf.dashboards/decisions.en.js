// perf.dashboards (English, draft): topic B1 Decisions first, four levels: who decides what, from wish to sketch, what goes where, whose dashboard it is.
// All companies, people and numbers are made up.
export default {
  lessons: [
    {
      id: 'perf.dashboards.decide',
      gist: 'A dashboard serves a decision; say in one sentence who decides what, in which meeting and on which number.',
      title: 'Who decides what?',
      pre: [
        {
          q: 'Every Monday a team leader gets a screen with twelve numbers. She calls it handy, but never does anything differently because of it. What does that tell you?',
          options: [
            'The screen should be refreshed more often than once a week',
            'There are still too few numbers on it for a good overview',
            'The screen probably does not serve a decision of hers',
            'The numbers should be larger and shown in more colour'
          ],
          answer: 'The screen probably does not serve a decision of hers',
          why: 'A dashboard is there to decide or do something. If nothing changes after looking, it is not clear what it is for.'
        },
      ],
      parts: [
        {
          id: 'purpose',
          title: 'What a dashboard is for',
          teach: [
            'A dashboard is a screen or sheet with a few numbers that someone looks at again and again, to decide or do something. It is not a collection of everything you measure.\n\nAsk of every screen: what does the reader do differently after looking? If the answer is “nothing”, it serves no decision. Which numbers a team keeps is taught in “Choosing and retiring numbers”; what a good dashboard looks like, in “What makes a good KPI dashboard”.',
          ],
          why: ['Without a decision nobody knows which number matters, so everything goes on and nobody reads it.'],
          simpler: ['Think of a shopping list. You write it for tonight’s meal, not to name everything that the shop around the corner sells.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sentence',
          title: 'One sentence per decision',
          teach: [
            'A decision sentence has four parts: who decides what, in which meeting, on which number. For example at a parts manufacturer: “The shift lead decides in the morning meeting which press gets a mechanic first, on yesterday’s downtime per press.”\n\nOne dashboard can serve a few decisions. Each gets its own sentence. If you cannot fill a part in, go and ask; do not fill it in yourself.',
          ],
          why: ['Four fixed places show at once what is missing. A wish such as “more insight” fills none of them.'],
          simpler: ['It is like making an appointment: who, what, when and about what. Leave one out and nobody turns up at the right moment.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. A planner at a grid operator says: “I want a dashboard of our jobs.” You ask what he decides with it. He answers: on Monday I choose which late jobs get priority this week.\n\nThe decision sentence, part by part.\n• Who: the planner.\n• Decides what: which late job gets priority.\n• Which meeting: the Monday meeting.\n• Which number: days late per job.',
          },
          pictures: [
            {
              id: 'perf.dashboards.decide.sentence',
              alt: 'Table with the four parts of the planner’s decision sentence: who, decides what, which meeting and which number.',
            },
          ],
          ask: ['r1', 'r4', 'r5'],
        },
        {
          id: 'uses',
          title: 'Watching, finding out, looking up',
          teach: [
            'People use numbers in three ways.\nWatching: is it going as intended? Short, at a set moment.\nFinding out: why is it going this way? You click through or ask for more data, about one question.\nLooking up: where does this one thing stand? A list or a table.\n\nA dashboard is mainly for watching. Finding out and looking up often need their own screen or report.\n\nOn Monday the planner watches his late jobs. Asking why one is late is finding out. Checking one customer’s appointment is looking up.',
          ],
          model: { id: 'perf.dashboards.decide.uses', after: 0 },
          why: ['Each use needs a different level of detail. Everything on one screen makes watching slow and searching hard.'],
          simpler: ['Think of your bank account. A glance at the balance, working out where the money went and finding one payment are three different things.'],
          ask: ['r2', 'r3'],
        },
      ],
      said: 'What you hear at a client: “Just give me a dashboard, we will see what it says.”',
      recall: [
        {
          q: 'A parts manufacturer has four screens. Which screen clearly serves a decision?',
          options: [
            'A screen with every reading from every machine, refreshed each minute',
            'A screen the buyer opens every Friday to choose what to reorder',
            'A screen in the hall with the group’s sales since January',
            'A screen the shift goes through each morning and then closes',
          ],
          answer: 'A screen the buyer opens every Friday to choose what to reorder',
          why: 'This screen has a reader, a moment and something he does next. The other three show data without it being clear who decides anything.',
        },
        {
          q: 'For a new screen you write down a decision in one sentence. So far you have: “The maintenance team leader decides which machine is serviced first, on its running hours.” You do not know in which meeting he does that. What do you do?',
          options: [
            'Fill in the weekly meeting, as he is usually there',
            'Leave the sentence, it will become clear once the screen is up',
            'Propose a screen that will suit any meeting he picks',
            'Ask him in which meeting he takes this decision'
          ],
          answer: 'Ask him in which meeting he takes this decision',
          why: 'The meeting settles when the numbers have to be ready and who else is looking. In the sentence, a guess looks just as certain as an answer.'
        },
        {
          kind: 'match',
          q: 'You use a dashboard in different ways. Match each question with what you are doing then.',
          pairs: [
            ['Are we on schedule today?', 'Watching'],
            ['What made line 3 fall behind yesterday?', 'Finding out'],
            ['Where is the order for customer Jansen?', 'Looking up'],
          ],
          why: 'On schedule is a regular glance, the cause asks for digging, and one order is something you look up in a list.',
        },
        {
          q: 'A mechanic wants to know which part belongs to fault report 214. What helps her most?',
          options: [
            'A list of all fault reports and their parts',
            'A list with the number of reports per line this month',
            'One big number with the count of open reports right now',
            'A screen that turns red when there are many faults',
          ],
          answer: 'A list of all fault reports and their parts',
          why: 'She is looking up one thing. A count or a colour is for watching and does not give her the part.',
        },
        {
          q: 'For a new screen you ask an office team that handles applications for a decision sentence: one sentence on the decision they take with the screen. Four colleagues write one. Which one is complete?',
          options: [
            'The team leader shares out the applications in the morning meeting, on the number of days each is open',
            'The team leader looks in the morning meeting at the number of days each application is open',
            'The team leader shares out the applications in the morning meeting, so that everyone has enough to do',
            'The applications are shared out in the morning meeting, on the number of days that each is open'
          ],
          answer: 'The team leader shares out the applications in the morning meeting, on the number of days each is open',
          why: 'This sentence names who, what, which meeting and which number. Looking is not yet a decision, “enough to do” is not a number, and “are shared out” does not say by whom.'
        },
        {
          kind: 'all',
          q: 'For a new screen you write a decision sentence with a planner: one sentence on the decision he takes with the screen. Which of his answers belong in that sentence? Choose all that are right.',
          options: [
            'If needed, I move a mechanic to another job',
            'The screen has to be easy to read on my phone',
            'I do that in the half past seven meeting',
            'We have had the data in the system since last year',
            'I look at the jobs that go past their promised date',
          ],
          answers: ['If needed, I move a mechanic to another job', 'I do that in the half past seven meeting', 'I look at the jobs that go past their promised date'],
          why: 'The decision, the meeting and the number belong in the sentence. Phone layout and what sits in the system are wishes for later.',
        },
      ],
      practice: [
        {
          q: 'A warehouse manager says: “I want to see how many pallets there are.” Which question do you ask first?',
          options: [
            '“Which type of chart would you most like for the pallets?”',
            '“Which system can I pull the pallet counts from for you?”',
            '“How often should the number of pallets be refreshed?”',
            '“What do you do differently if there are many or few?”',
          ],
          answer: '“What do you do differently if there are many or few?”',
          why: 'That brings the decision to the surface. Chart, source and refresh follow once you know what it is for.',
        },
      ],
      situation: {
        scene: 'Made-up situation. You are at a parts manufacturer. The quality team leader says: “Can you make a dashboard with our quality on it? Then I will look at it in the weekly meeting.”',
        ask: 'What do you say?',
        model: 'Gladly. I already have who and which meeting: you, in the weekly meeting. What do you choose or change there when you see the quality? And which number tells you? Then we write it as one sentence: in the weekly meeting you decide this, on that number. With that sentence we know what the screen needs.',
        rubric: [
          'Picks up what is already known: who and which meeting',
          'Asks for the decision and for the number',
          'Says that together it becomes one sentence'
        ],
        pushback: {
          lines: [
            'I do not know yet what I will decide. I just want to see how it goes.',
            'You are the specialist, you work it out.'
          ],
          model: 'Seeing how it goes is a good start. Suppose next week you see it getting worse. What would you do differently from now? That is your decision. I am happy to help with a suggestion, but the decision is yours, so I will not fill it in for you.',
          rubric: [
            'Takes the uncertainty seriously',
            'Asks what the team leader would do differently',
            'Leaves the decision with the team leader'
          ]
        }
      },
      sayIt: 'Explain in 30 seconds why you ask about the decision before you ask about the screen.',
      terms: [
        { term: 'Dashboard', def: 'A screen or sheet with a few numbers that someone looks at again and again to decide or do something.' },
        { term: 'Decision sentence', def: 'One sentence: who decides what, in which meeting, on which number.' },
        { term: 'Watching', def: 'Briefly seeing at a set moment whether things go as intended.' },
        { term: 'Finding out', def: 'Digging to learn why something is going the way it is.' },
        { term: 'Looking up', def: 'Finding where one particular thing stands in a list or table.' },
      ],
    },
    {
      id: 'perf.dashboards.sketch',
      gist: 'Turn “put everything on it” into decisions, then questions and numbers, and test a sketch on paper.',
      title: 'From wish to sketch',
      pre: [
        {
          q: 'A client says: “Just put everything on it, then I miss nothing.” What do you do?',
          options: [
            'Build the full overview, the client knows what he needs',
            'Say that a full screen fails and pick five numbers yourself',
            'Ask which decisions he wants to take with the screen',
            'Build a prototype with lots of numbers first and cut later',
          ],
          answer: 'Ask which decisions he wants to take with the screen',
          why: 'His worry about missing something is real. With the decisions you learn what he truly needs, without choosing for him.',
        },
      ],
      parts: [
        {
          id: 'drawout',
          title: 'Drawing out the wish',
          teach: [
            '“Put everything on it” often comes from fear of missing something. So do not say no straight away. Ask about moments: “When did you last decide something about this work, and what did you want to know then?”\n\nWrite down the decisions that come out. What does not belong is not thrown away: put it on a list for a report.',
          ],
          why: ['A real example produces decisions; the question “what do you want to see?” only produces a longer list.'],
          simpler: ['If someone wants to pack “everything” in his suitcase, you help by asking what he really used on the last trip.'],
          ask: ['r0'],
        },
        {
          id: 'question',
          title: 'From decision to question',
          teach: [
            'Turn each decision into a question in plain words, ending in a question mark. From “I move people when we fall behind” comes: “Which orders are behind their promised date?”\n\nAim for about three questions on one screen. That is a rule of thumb, not a law. If you have eight, check whether two ask the same, or whether one belongs to another reader.',
          ],
          why: ['A question shows what an answer has to be. A topic such as “stock” leaves that open.'],
          simpler: ['Think of a doctor. “Heart” says nothing, but “is the blood pressure too high?” tells you exactly what to measure.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'number',
          title: 'From question to number',
          teach: [
            'Only now do you choose numbers: for each question the number that answers it, preferably with something beside it, such as the plan. Start from the numbers the team already chose (“Choosing and retiring numbers”).\n\nIf a number answers none of the questions, it stays off the screen, even if it is easy to get. No number that answers the question? Say so, and do not invent a stand-in.',
          ],
          why: ['Starting from the data you have builds a screen that says what the system knows, not what the reader asks.'],
          simpler: ['You do not take ingredients out of the cupboard just because they happen to be there. You take what tonight’s dish needs.'],
          ask: ['r3'],
        },
        {
          id: 'paper',
          title: 'A sketch on paper',
          teach: [
            'Draw the screen by hand, on paper or a whiteboard. Fill in made-up values and write “made up” at the top. Include a bad week, so the reader has something to react to.\n\nA sketch costs little. You can cross things out without anyone seeing work disappear.',
          ],
          why: ['A tidy, built version invites talk about colours. A rough sketch invites talk about the content.'],
          simpler: ['A builder first draws on scrap paper where the door goes. Moving it then costs a line, not a wall.'],
          ask: ['r4'],
        },
        {
          id: 'test',
          title: 'The test with the reader',
          teach: [
            'Then do the test with the reader: give the sketch to the person who has to work with it and ask: “What would you do now?” Wait for the answer and explain nothing.\n\nIf he says “I don’t know” or “I would ring someone first”, something is missing or there is too much. Change the sketch and ask again. Only when he can name a decision does anyone build. Do not expect the first sketch to be right.',
          ],
          why: ['Explaining first tests your explanation instead of the screen. Later nobody stands next to the reader.'],
          simpler: ['Think of a road sign. You test it with someone who does not know the way, without standing beside him pointing.'],
          pictures: [
            {
              id: 'perf.dashboards.sketch.steps',
              alt: 'Five steps one under another: decision, question, number, sketch on paper and test with the reader.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. The maintenance team leader at a parts manufacturer wants “everything about the work orders”. You ask about his last decision: which machine gets a mechanic tomorrow?\n• Decision: assign a mechanic.\n• Question: which machines were down longest this week?\n• Number: hours of downtime per machine this week.\n• Sketch on paper: a list of four machines with made-up hours.\n\nTest with the reader: “What would you do now?” He says: “First ask whether there are parts.” You add “parts available: yes or no” next to each machine and ask again. Now he points at a machine.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What you hear at a client: “Just make it, we will see if it is right once it is there.”',
      recall: [
        {
          q: 'A planner says: “I really want to see everything about the routes.” Which question gets you furthest?',
          options: [
            '“Which of the data about the routes do you find most important?”',
            '“When did you last change a route, and what did you want to know then?”',
            '“Shall we start with the route data and see what you use?”',
            '“How many route numbers do you think fit on one screen?”',
          ],
          answer: '“When did you last change a route, and what did you want to know then?”',
          why: 'A real moment gives you a decision and the question behind it. The other questions keep the talk on the list.',
        },
        {
          q: 'A warehouse manager decides every morning how many people will pack. Which question goes with that decision?',
          options: [
            'How many orders has the warehouse handled this year?',
            'Which employee has packed the most orders?',
            'How many orders still have to leave today?',
            'How satisfied are customers with the packing of orders?',
          ],
          answer: 'How many orders still have to leave today?',
          why: 'That number tells how many hands are needed today. The other questions are about a whole year, about one person or about the customer.',
        },
        {
          kind: 'match',
          q: 'Match each decision with the question that goes with it.',
          pairs: [
            ['Put on a second shift', 'Will we make the week plan with today’s staffing?'],
            ['Ring a supplier', 'Which parts are arriving later than agreed?'],
            ['Warn a customer in advance', 'Which orders will miss the promised date?'],
          ],
          why: 'Each question gives just what the decision needs: capacity, supply or customer.',
        },
        {
          q: 'The question is: “Which requests have waited longest?” The system mainly counts numbers per month. What do you do?',
          options: [
            'Say that those counts do not answer it and ask for the waiting time',
            'Show the monthly counts, since those are already available',
            'Estimate the waiting time from the counts and show that estimate',
            'Change the question so that the monthly counts will fit it',
          ],
          answer: 'Say that those counts do not answer it and ask for the waiting time',
          why: 'Counts do not say how long someone waits. An estimate or an adjusted question hides that the number is missing.',
        },
        {
          q: 'Before anything is built, you test a sketch of a new screen with its reader. A colleague fills that sketch with numbers from good weeks, “it looks tidier”. What then goes wrong in the test?',
          options: [
            'The reader cannot see how much work the building will take',
            'The reader has nothing to decide, so you learn little',
            'The reader will talk about the colours, not about the numbers',
            'The reader cannot use the sketch as a first version'
          ],
          answer: 'The reader has nothing to decide, so you learn little',
          why: 'In a good week “do nothing” is already an answer. Only a bad week shows whether the screen helps him choose.'
        },
        {
          kind: 'best',
          q: 'You are testing a sketch of a new screen with the man who will use it. He looks at the sketch and says: “Looks nice.” What is the best next step?',
          options: [
            '“Good, then I will have it built just as it is here.”',
            '“Do you see this bar going up in week three?”',
            '“What would you do now, with this week in front of you?”',
            '“Did you expect another number to be on it?”',
          ],
          answer: '“What would you do now, with this week in front of you?”',
          close: '“Did you expect another number to be on it?”',
          why: 'Nice says nothing about use. Explaining tests your explanation, and asking for missing numbers asks for a list again.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Someone wants a new dashboard. Put the steps from that wish to a tested sketch in order.',
          items: ['Draw the decisions out of the wish', 'Turn each decision into a question', 'Choose a number for each question', 'Draw a sketch with those numbers, using made-up values', 'Ask the reader, with that sketch, what he would do now'],
          why: 'Each step builds on the one before: no question, no number, and without a sketch there is nothing to test.',
        },
        {
          kind: 'all',
          q: 'You are testing a sketch of a new screen and ask the reader what he would do now. He says: “I would ring someone first.” Which steps do you then take? Choose all that are right.',
          options: [
            'Ask whom he would ring and what he wants to know',
            'Explain how he should have read the sketch',
            'Add what he is missing to the sketch',
            'Have it built already and add that item later',
            'Ask again what he would do now'
          ],
          answers: [
            'Ask whom he would ring and what he wants to know',
            'Add what he is missing to the sketch',
            'Ask again what he would do now'
          ],
          why: 'Ringing shows that something is missing. You find out what, change the sketch and do the test again. Later nobody will stand next to him to explain it.'
        },
      ],
      situation: {
        scene: 'Made-up situation. The production manager of a parts manufacturer tells you and your project lead: “Put everything about the presses on it. I do not want to miss anything.” Your project lead asks you to answer.',
        ask: 'What do you say?',
        model: 'Not wanting to miss anything is fair. May I go back to last week? What choice did you make about the presses, and what did you wish you knew first? We turn that into a few questions and give each a number. The rest goes on a list for a report, so nothing gets lost.',
        rubric: ['Acknowledges the fear of missing something', 'Asks about a recent decision', 'Says what happens to the rest'],
        pushback: {
          lines: ['Drawing first? Just have it built, that saves time.', 'I know those lists for later. Nothing ever comes of them.'],
          model: 'A sketch costs an hour and a change costs one line. If it is built and still wrong, it can cost weeks. For the list we set a date: then we look together at what you need in the report. Shall we start now with one question?',
          rubric: ['Compares the cost of sketching and building', 'Gives the list a date', 'Proposes a small first step'],
        },
      },
      sayIt: 'Explain in 45 seconds how you get from “put everything on it” to a sketch.',
      terms: [
        { term: 'Sketch', def: 'A hand-drawn trial version of a screen, with made-up values.' },
        { term: 'Test with the reader', def: 'Showing the sketch and asking what the reader would do now, without explaining.' },
        { term: 'Rule of thumb', def: 'A guideline from practice that often helps, but is not a law.' },
      ],
    },
    {
      id: 'perf.dashboards.layers',
      gist: 'Put on the first screen what the decision needs; the rest goes a click deeper, into an alert or into a report.',
      title: 'One screen or drill down?',
      pre: [
        {
          q: 'A team leader and a regional manager want “the same dashboard”. What decides whether that works?',
          options: [
            'Whether they take the same decisions, as often and in as much detail',
            'Whether they work at the same site and use the same system',
            'Whether the screen is large enough for the numbers they ask for',
            'Whether the manager allows the team to see his own numbers',
          ],
          answer: 'Whether they take the same decisions, as often and in as much detail',
          why: 'A dashboard follows the decision. If decisions, rhythm or detail differ, one screen serves neither of them well.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'What belongs on the first screen',
          teach: [
            'The first screen holds what the decision of this meeting hangs on, with something to compare it with. Test every item: would the reader decide differently without it? If not, it does not belong there.\n\nEvery extra block makes the rest harder to find. Also say which device the reader uses: a phone holds far less without scrolling.',
          ],
          why: ['The reader has only a moment. What does not help the decision takes attention from what does.'],
          simpler: ['In a car the speed is right in front of you and the service booklet is in the glove box. Both useful, not needed equally often.'],
          ask: ['r0'],
        },
        {
          id: 'down',
          title: 'The way down',
          teach: [
            'You drill down to find something out. A click deeper holds what you need for that: per line, per week, the reasons. For each number, write the next question: if this is off, what do you want to know? Then you design a path, not a pile of screens. A driver tree helps (“A driver tree in one picture”).\n\nA chart with limits also sits a click deeper (“Reading a chart with limits”). Hide nothing that the meeting needs every time.',
          ],
          model: { id: 'perf.dashboards.layers.down', after: 0 },
          why: ['What sits behind a click is seen less easily. So you keep it for the moments when someone really asks further.'],
          simpler: ['Think of a map: first the whole country, then the town, then the street. You take each step because you are looking for something.'],
          ask: ['r1'],
        },
        {
          id: 'kinds',
          title: 'Dashboard, alert or report',
          teach: [
            'Ask three questions about each number, from top to bottom. At a yes you stop; at a no you go to the next question.\n• Must someone act on this number now? Yes: alert, to one person (“Alerts without alert fatigue”).\n• Does the decision of this meeting hang on it? Yes: first screen.\n• Does anyone use it to find something out? Yes: a click deeper, such as a chart with limits.\n• Three times no: report, to look up later or to record.',
          ],
          why: ['An alert interrupts a person, so it is only for what cannot wait. The rest has a calmer place.'],
          simpler: ['A fire alarm, the notice board in the hall and a folder in the cupboard: all three inform, but not with the same hurry.'],
          pictures: [
            {
              id: 'perf.dashboards.layers.ladder',
              alt: 'Three questions one under another. Yes gives alert, first screen or a click deeper; no goes to the next question. Three times no gives report.',
            },
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'readers',
          title: 'Two readers',
          teach: [
            'One dashboard for two readers works if they take the same decisions, as often and in as much detail. If that differs, make two views from the same source, with the same definitions.\n\nTwo views cost upkeep: a change has to work on both. One screen for everyone costs more reading. Say that price aloud when you choose.',
          ],
          why: ['Two sources give two numbers for one thing. Then the meeting argues about who is right instead of about the work.'],
          simpler: ['A railway has one timetable. The traveller sees his own train, the planner the whole network. Same data, different view.'],
          ask: ['r3'],
        },
        {
          id: 'fresh',
          title: 'How fresh must it be?',
          teach: [
            'Refresh as often as the next decision needs. If someone can step in every hour, refresh at least every hour. If someone decides each morning, last night’s figures will do. Always show when the data was last updated.\n\nLive sounds attractive, but it costs more to build, and numbers that jump during a meeting start arguments.',
          ],
          why: ['Freshness nobody uses costs money and upkeep. Without a time stamp the reader cannot tell he is looking at old news.'],
          simpler: ['You do not need next week’s forecast every minute. The rain radar, when you are about to get on your bike, you do.'],
          ask: ['r4', 'c1'],
          example: {
            kind: 'faded',
            text: 'Made-up example. The connections team of a grid operator. The team leader shares out mechanics every morning. The regional manager decides once a month about extra staff. The wish list holds: today’s appointments without a mechanic, waiting time per request, the number of requests per month, reasons for delay and the details of one customer.',
            ask: 'What goes where, for whom, and how fresh?',
            reveal: '• Team leader, first screen: appointments without a mechanic and the longest waiting requests, updated before the morning meeting. A click deeper: reasons for delay. Customer details: look them up in the request system.\n• Regional manager: a monthly view of his own with requests per month and waiting time, from the same source.\nAn alert only makes sense if an appointment today still has no mechanic and someone can fix that now.',
          },
        },
      ],
      said: 'What you hear at a client: “Can’t it all just go on one screen, and live?”',
      recall: [
        {
          kind: 'all',
          q: 'A maintenance planner chooses every morning who goes where. What belongs on his first screen? Choose all that are right.',
          options: [
            'Today’s jobs that nobody has yet',
            'Waiting time per job over the past few years',
            'Which mechanics are available today',
            'The phone numbers and invoices of the customers',
          ],
          answers: ['Today’s jobs that nobody has yet', 'Which mechanics are available today'],
          why: 'This morning’s choice hangs on open jobs and available people. Yearly figures do not help him this morning, and a phone number or an invoice he looks up.',
        },
        {
          q: 'A team leader’s screen shows yesterday’s scrap per line. What do you put a click deeper?',
          options: [
            'Scrap by type of fault and by shift, for the line that is off',
            'Yearly scrap for the whole company, over ten years back',
            'Yesterday’s scrap once more, now as a chart instead of a number',
            'Yesterday’s orders and delivery times, per line',
          ],
          answer: 'Scrap by type of fault and by shift, for the line that is off',
          why: 'That is the next question when a line is off. The rest does not hang on that question.',
        },
        {
          kind: 'match',
          q: 'A dashboard has a first screen and details one click deeper. Besides that there are reports and alerts on someone’s phone. Where does each case belong?',
          pairs: [
            ['A cooler fails and the stock is at risk now', 'Alert to the technician on duty'],
            ['The orders that the morning meeting shares out', 'First screen'],
            ['The reasons why an order was late', 'A click deeper'],
            ['All of last quarter’s deliveries for the accounts', 'Report'],
          ],
          why: 'What asks for action now is an alert; what the meeting shares out is up front; the why sits deeper; what you need later is a report.',
        },
        {
          kind: 'best',
          q: 'A team leader and a regional manager each have a view from the same source. The manager wants to call an order “late” only after two days, the team leader after one. What is the best proposal?',
          options: [
            'State on both views how the counting is done there',
            'Choose one definition together and use it on both',
            'Take the manager’s count, as he decides about more',
            'Set up two sources, so that both can count their own way'
          ],
          answer: 'Choose one definition together and use it on both',
          close: 'State on both views how the counting is done there',
          why: 'Otherwise the same word means two things on two screens, and the meeting is about the counting. A note is honest, but does not solve that.'
        },
        {
          q: 'The visiting team plans next week’s visits every Friday. The team leader asks for a live screen. What do you say?',
          options: [
            'Live is better, as the screen is then right at any moment',
            'Live is not possible while the data is still typed in by hand',
            'Thursday evening’s figures will do for the decision on Friday',
            'Once a month is enough, as a plan hardly changes anyway',
          ],
          answer: 'Thursday evening’s figures will do for the decision on Friday',
          why: 'The decision falls on Friday. Refreshing more often adds little, and monthly is too old to plan a week with.',
        },
      ],
      practice: [
        {
          q: 'A manager wants an alert whenever daily output is below target. In practice that happens on half of all days. What do you do?',
          options: [
            'Build the alert and ask him to filter the messages himself from now on',
            'Send the alert to the whole team, so that someone is sure to respond',
            'Send the alert to his assistant, who can then let him know',
            'Ask what he must do then, and otherwise put the number on the screen',
          ],
          answer: 'Ask what he must do then, and otherwise put the number on the screen',
          why: 'An alert that fires on half of all days and asks for no action gets ignored. On the screen the number stays visible for the meeting.',
        },
        {
          kind: 'all',
          q: 'A team looks every morning at a screen that is updated at night. Now it wants a live screen that follows the system all day. Which drawbacks do you mention? Choose all that are right.',
          options: [
            'It costs more to build and maintain',
            'The screen can no longer be read on a phone',
            'Numbers can jump while the meeting is going on',
            'The reader can no longer see when it was updated',
          ],
          answers: ['It costs more to build and maintain', 'Numbers can jump while the meeting is going on'],
          why: 'Live costs more and pulls the talk towards the numbers themselves. You can always show a time stamp, and whether it fits a phone depends on what you put on it.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the regional manager wants to take over the team leader’s daily screen, “so we look at the same thing”. Your project lead sits next to you and lets you make the proposal.',
        ask: 'What do you propose?',
        model: 'The daily screen helps the team leader share out mechanics today. You decide about capacity once a month, which needs trends over weeks. I propose two views from the same source, with the same definitions, so the same word means the same on both. A change then goes into both. Which decision do you take most often?',
        rubric: ['Names the difference in decision and rhythm', 'Keeps one source and one definition', 'Asks about the manager’s decision'],
        pushback: {
          lines: ['Two screens is twice the work. I will just look at the daily one.', 'So I am not allowed to see what my team sees?'],
          model: 'We do not want to hide anything: both come from the same source. Looking in on the daily screen is something we would like to discuss together with the team leader. It just does not help your monthly decision. Two views do cost a bit more upkeep, that is true. Shall we show you a monthly view on paper first and then choose? Then you weigh it yourself.',
          rubric: ['Hides nothing and involves the team leader', 'Is honest about the extra upkeep', 'Proposes a trial with a sketch'],
        },
      },
      sayIt: 'Explain in 45 seconds what goes on the first screen and what goes elsewhere.',
      terms: [
        { term: 'First screen', def: 'What the reader sees without clicking or scrolling.' },
        { term: 'Drill down', def: 'Going from a number to more detail in order to find something out.' },
        { term: 'Alert', def: 'A message to one person who has to do something now.' },
        { term: 'View', def: 'A particular look at the same data, for a particular reader.' },
      ],
    },
    {
      id: 'perf.dashboards.owner',
      gist: 'Ask who becomes visible, who looks after the screen when you leave, and whether a dashboard is the answer at all.',
      title: 'Whose dashboard is it?',
      pre: [
        {
          q: 'A new screen shows how many requests each employee handles. What does an experienced adviser weigh first?',
          options: [
            'Whether the chart can be read easily on a phone screen',
            'Who now becomes visible, and what that does to people',
            'Whether the numbers can be refreshed by the hour',
            'Which employees are above and below the average',
          ],
          answer: 'Who now becomes visible, and what that does to people',
          why: 'A screen makes people visible. That touches trust and privacy, and you talk about it before anyone builds.',
        },
      ],
      parts: [
        {
          id: 'seen',
          title: 'Who becomes visible?',
          teach: [
            'Check visibility: who appears on the screen, who sees it and what can the viewer do with it? Do the people know? Numbers per person quickly put someone on display. People can be recognisable without a name too. A number per team is often enough. Involve the people who appear on it, before you build.\n\nWhen a number becomes a target, people start to game it (part of the module Behaviour and incentives). Team numbers shown to senior management also come up in “Steering with DORA without breaking the measure”.',
            'Where a Dutch company has a works council, the council usually has a right of consent over arrangements for systems that can be used to follow employees’ attendance, behaviour or performance (Works Councils Act, article 27). That counts even if following people is not the aim. If a number is about a recognisable person, privacy rules apply as well. Do not judge this yourself: put it to your project lead before anything is built.',
          ],
          why: [
            'People who feel watched start to protect the number. Then it loses its value and trust is damaged.',
            'A screen that turns out not to be allowed has to go again, and that costs trust among the employees.',
          ],
          simpler: [
            'Imagine your own step counter pinned on the office notice board. You would walk differently, or simply leave it at home.',
            'Before a camera goes up on the shop floor you ask what is allowed. A screen that follows people is no different.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'after',
          title: 'An owner after you',
          teach: [
            'A dashboard without an owner goes stale. Before building, agree on a dashboard owner: a person at the client who has time for it. That person checks whether it is used, adjusts definitions, removes what no longer serves and switches it off if need be.\n\nHand it over before you leave: where the data comes from, whom to ring when it breaks. If you find nobody, discuss with your project lead whether not to build, or to build with an end date.',
          ],
          why: ['You leave, the work stays. Whatever only you can keep up stops on the day you go.'],
          simpler: ['A vegetable garden you lay out for someone stays green only if afterwards somebody is there to water and weed it.'],
          ask: ['r1'],
        },
        {
          id: 'not',
          title: 'When a dashboard will not help',
          teach: [
            'Sometimes there is enough information and still nothing happens: people are not allowed to step in, there is no capacity, no meeting where the decision falls, or nobody dares to say it. A new screen does not fix that.\n\nTalk over your hunch with your project lead first. Then bring it to the client together, as a question. See also “Which helper are you? Roles per Block and Schein”.',
          ],
          model: { id: 'perf.dashboards.owner.not', after: 0 },
          why: ['A dashboard shows something; it gives nobody time, authority or safety. That calls for a different kind of work.'],
          simpler: ['Suppose the office is cold and nobody is allowed to touch the heating. Hanging up a second thermometer will not make it any warmer.'],
          ask: ['r2'],
        },
        {
          id: 'off',
          title: 'Switching off',
          teach: [
            'Switch a dashboard off when the decision is gone, the meeting has stopped or another screen shows the same. Ask the readers whether they still use it. If you look in log files to see who opens it, you make people visible too.\n\nAnnounce a date, keep the definitions and agree how it can come back. Retiring numbers is taught in “An inherited board of 46 numbers”.',
          ],
          why: ['An abandoned screen keeps showing old numbers. Someone who happens to look may take them for true.'],
          simpler: ['You take down a sign with an offer that has expired, or someone turns up at the counter for it.'],
          ask: ['r3', 'c1'],
        },
        {
          id: 'evidence',
          title: 'Honest about evidence',
          teach: [
            'Do not promise that a dashboard will improve results. Xie and colleagues (2022) reviewed 11 trials in healthcare, about the use of medicines and the ordering of tests. In 8 the dashboard stood alone, with mixed results. In 3 it was part of a wider package, and all three reported improvement. The authors call the evidence limited. We found no such trials in factories.',
          ],
          why: ['Promise too much and you lose credibility the moment the numbers stay put. Say what a screen does: it makes things visible.'],
          simpler: ['A map helps you see the way ahead. Whether you actually set off and arrive depends on much more than the map.'],
          ask: ['r4'],
          example: {
            kind: 'faded',
            text: 'Made-up example. In the invoicing department of a parts manufacturer the manager asks for a screen with the backlog per employee, with names, for the team meeting. The team knows nothing about it. Invoices pile up because two managers have to approve them and rarely do. Nobody has been named as owner.',
            ask: 'What do you advise, and to whom first?',
            reveal: 'Your project lead first. The problem lies mainly in the approval, not in the employees, so names on a screen solve little and can damage trust. Propose: a team number with the waiting time for approval, after talking with the team, and with an owner. Ask whether the works council and privacy come into it.',
          },
        },
      ],
      said: 'What you hear at a client: “Put the names on it, then at least everyone knows who is behind.”',
      recall: [
        {
          q: 'A screen shows downtime per line, without names. Each line has one regular operator. What do you say to your project lead?',
          options: [
            '“There are no names on it, so privacy plays no part here.”',
            '“It is about machines, so we need not ask anyone.”',
            '“Everyone can still see how one person works. Who should know this?”',
            '“I read up on the law, and as far as I can see it is allowed.”'
          ],
          answer: '“Everyone can still see how one person works. Who should know this?”',
          why: 'With one regular operator, the line is a person. Then privacy and the works council may come into it. Your project lead discusses with the client who judges that.'
        },
        {
          kind: 'all',
          q: 'Before you leave, you want the dashboard to keep working. Which things do you arrange? Choose all that are right.',
          options: [
            'A person at the client with time to look after it',
            'A password for the dashboard that you keep yourself',
            'A note on the data sources and whom to ring on failure',
            'The agreement that the screen stays up for good',
          ],
          answers: ['A person at the client with time to look after it', 'A note on the data sources and whom to ring on failure'],
          why: 'An owner and knowledge of source and failure keep it going. Knowledge that only you hold disappears, and a screen should be able to stop.',
        },
        {
          q: 'The planners see every day which orders are behind. They then ask the shift leads to move things, who usually say no. What does that mean for your dashboard proposal?',
          options: [
            'A better screen lets the planners see faster what is behind',
            'A screen with colours makes clear who is causing the backlog',
            'A dashboard with more detail would still give the planners more grip',
            'The bottleneck is authority, and a screen does not fix that',
          ],
          answer: 'The bottleneck is authority, and a screen does not fix that',
          why: 'The information is already there. What is missing is room to act, and someone has to take a decision about that.',
        },
        {
          q: 'You want to know whether a dashboard is still used. IT can make a list of who opens it, with names. What do you do?',
          options: [
            'Ask for the list, as it is about use and not about performance',
            'Leave the list and check with the readers whether it still helps them',
            'Ask for the list and throw it away as soon as you know',
            'Switch the dashboard off unannounced and see who rings'
          ],
          answer: 'Leave the list and check with the readers whether it still helps them',
          why: 'A list with names shows what each person does, even if you are not looking for that. Switching off unannounced hits exactly those who still need it.'
        },
        {
          q: 'In a talk with your project lead present, the director asks you: “Is it proven that this dashboard will improve our results?” What do you answer?',
          options: [
            '“Yes, research in healthcare shows that a dashboard improves results.”',
            '“No, research shows that a dashboard has no effect whatsoever.”',
            '“No. In healthcare, a screen by itself gave mixed results.”',
            '“Surely, as long as we discuss the numbers often enough in meetings.”',
          ],
          answer: '“No. In healthcare, a screen by itself gave mixed results.”',
          why: 'That says what is known: results in healthcare were mixed, and trials of a wider package reported improvement. We know of no such trials in factories.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A team leader says: “Put the backlog per person on the screen in the corridor.” What is the best first reply?',
          options: [
            '“Shall we leave the names off and show the team as a whole?”',
            '“I will not do that, it is not decent towards your people.”',
            '“I will build it and let the works council look at it later.”',
            '“What do you want it to solve, and do your people know?”',
          ],
          answer: '“What do you want it to solve, and do your people know?”',
          close: '“Shall we leave the names off and show the team as a whole?”',
          why: 'This way you hear the aim, and whether the people know. Leaving names off is often right, but you do not know yet what he wants to solve. Refusing, or building already, skips the conversation.',
        },
        {
          kind: 'order',
          q: 'The decision that a dashboard was made for no longer exists. Put the steps in order.',
          items: ['Ask the readers whether they still use it', 'Announce a date on which it stops', 'Switch it off and keep the definitions'],
          why: 'First learn whether anyone misses it, then warn, and only then switch off, with a way back.',
        },
      ],
      situation: {
        scene: 'Made-up situation. The team leader of an applications department wants a screen with the number of applications each employee has handled, with names. Your project lead asks you to take the first talk, and is there.',
        ask: 'What do you say to the team leader?',
        model: 'What do you want to achieve with it: share out help, or speak to someone? For help, the team’s backlog is often enough, with the oldest applications listed. Names on a screen touch trust, and maybe the works council and privacy. Shall we first ask the team what they need, and then choose?',
        rubric: ['Asks about the aim behind the names', 'Offers a team number as an alternative', 'Involves the team and names the rules'],
        pushback: {
          lines: ['Otherwise everyone hides behind the team. I want to see it.', 'Once this dashboard is up, the numbers will go up, right?'],
          model: 'I understand that you want to see where it gets stuck. That is better raised in a conversation than on a wall. I cannot promise that numbers improve by themselves: in healthcare a screen by itself gave mixed results. What we can do is look at which applications are left lying, and why.',
          rubric: ['Takes the worry about the team seriously', 'Promises no better results', 'Offers another way to insight'],
        },
      },
      sayIt: 'Say in 60 seconds which questions you ask before you build a dashboard that makes people visible.',
      terms: [
        { term: 'Dashboard owner', def: 'The person at the client who looks after it, adjusts it and switches it off if need be.' },
        { term: 'Visibility', def: 'Who can see what about whom through the screen.' },
        { term: 'Right of consent', def: 'For certain decisions the employer needs the works council’s consent beforehand.' },
      ],
    },
  ],
};
