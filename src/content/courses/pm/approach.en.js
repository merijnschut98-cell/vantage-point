// pm.approach (EN): approach and tools: the route of a project, the method that fits, the tools you choose and the systems of large clients.
export default {
  lessons: [
    {
      id: 'pm.approach.route',
      gist: 'A project follows the DMAIC route from Define to Control; each phase leaves a phase product, and a decision point guards each move on.',
      title: 'The whole route in one picture',
      pre: [
        {
          q: 'The director of a grid operator says: “Make sure job preparation gets faster.” You will lead the project. What do you do first?',
          options: [
            'Make a plan for the solution, with tasks and dates for the coming year',
            'Spend a few weeks measuring how long job preparation takes at the moment',
            'Agree what the problem is, and who wants and pays for the project',
            'Prepare the handover to whoever will run job preparation afterwards',
          ],
          answer: 'Agree what the problem is, and who wants and pays for the project',
          why: '“Faster” can mean many things: less work per request, or less waiting. If you do not know which, you may measure the wrong thing or plan for the wrong thing. And without someone who wants and pays for the project, nobody will take the decisions later.',
        },
      ],
      parts: [
        {
          id: 'phases',
          title: 'Five questions in a fixed order',
          teach: [
            'A director at a grid operator says: “Make the job preparation faster.” You cannot start straight away, because you do not yet know what is slow.\n\nThat is why a project follows a route of five questions, in a fixed order: the DMAIC route. Define: what is the problem? Measure: how does it run now, in numbers? Analyse: where is the loss, and why? Improve: which solution works? Control: does it stay that way?',
          ],
          why: [
            'Whoever solves at once often solves the wrong thing. Each question depends on the one before: you cannot measure what you have not agreed on, and you cannot improve what you have not understood.',
          ],
          simpler: [
            'Think of a doctor who does not hand you a pill straight away. First they ask what is wrong, then they measure, then they look for the cause, then they treat it and afterwards check that it helped. The five phases of the route run exactly like that.',
          ],
          model: { id: 'pm.approach.route.phases', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'products',
          title: 'What each phase leaves behind',
          teach: [
            'Each phase leaves one thing behind that the next one needs: a phase product. Without it, the next phase does not know what it builds on.\n\nDefine delivers a project charter: one page with the agreed problem. Measure delivers a baseline: how long it takes now, in numbers everyone agrees with. Analyse delivers verified causes, checked with figures. Improve delivers a tested solution with an introduction plan. Control delivers a handover plan, a handover and the proven result.',
          ],
          why: [
            'Phases build on each other. If a phase leaves its product behind, the next one has to guess what the last one decided, and it guesses differently from the rest.',
          ],
          simpler: [
            'Think of a relay race. Each runner hands over a baton, and the next one can only start once they hold it. A phase product is that baton: what one phase leaves behind is what the next needs to be able to run.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'start',
          title: 'The problem first, then the plan',
          teach: [
            'The order matters. A grid operator had software built to process permits faster, but the waiting time was in permits that arrived late. The plan was good; the problem had been chosen wrongly. So plan twice: briefly in Define, for what you deliver in Measure, and in full in Improve, when you know the solution.',
            'A project starts with a mandate: the assignment and the authority to start. It comes from the sponsor: the manager who holds the budget and takes the big decisions. Without a sponsor you can only guess what is allowed.',
          ],
          why: [
            'A plan works out a problem. If the problem was chosen wrongly, every following step becomes a neat working-out of the wrong thing, and you only notice once the money is spent.',
            'A project costs other people money and time. Only someone with a budget can release that, so without that person none of your decisions holds.',
          ],
          simpler: [
            'Think of a builder who draws a beautiful plan for a house when you actually wanted a shed. The plan can be perfect and still useless. First agree on what is to be built, only then draw.',
            'Think of a job at home. You may not start on the kitchen if nobody says it is allowed and who pays. The sponsor is that person: they give the order and the money, and with that go-ahead you may begin.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'gates',
          model: { id: 'pm.approach.route.gates', after: 0 },
          title: 'Who decides at the hand-over',
          teach: [
            'At the end of each phase someone decides whether the project continues. That is the governance layer: who decides when. In Lean Six Sigma such a decision point is called a tollgate review; in stage-gate, a method with fixed gates, it is a gate; in PRINCE2, a widely used project method, a stage boundary. In this app it is the steering group: the managers who steer the project.\n\nPRINCE2 divides a project into management stages. They follow the DMAIC phases or group them, often Measure and Analyse together.',
          ],
          why: [
            'Each phase costs time and money, and what it delivers decides whether continuing still pays. A fixed decision point forces someone with a mandate to look, instead of letting the project run on autopilot.',
          ],
          simpler: [
            'Think of a mountain walk with a hut halfway. At the hut you look at the weather and your legs and decide together whether to go on or turn back. The steering group is that moment at every phase: look, then consciously go on or stop.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'The route in an example',
          teach: [
            'Not every project improves an existing process. A delivery project, such as a line move or an ERP rollout (introducing a new business system), follows the same phases with a light Measure and Analyse. Measure records what you must not lose. Analyse looks for risks and dependencies instead of causes.\n\nNo running process to measure, or designing something new? Then DMADV (the variant of DMAIC for designing something new) or stage-gate fits better.',
          ],
          why: [
            'A move or rollout improves nothing that already runs, so there is no cause to look for. The five questions remain, but the answer shifts: what must not go wrong, and what depends on what?',
          ],
          simpler: [
            'Think of moving to another house. There is no fault in the old house to hunt for; you make a list of what has to come along and what is fragile. A delivery project works like that: you look for risks and dependencies, not causes.',
          ],
          example: {
            kind: 'worked',
            text: 'A grid operator wants “faster job preparation for low-voltage connections”. You walk the route.\n\nDefine: job preparation now takes 15 working days on average and must go to 10. Phase product: a project charter, signed by the head of planning (the sponsor).\nMeasure: forty connections over four weeks give 15 working days as the baseline.\nAnalyse: the waiting time sits mostly with permits that arrive late.\nImprove: a pilot in week 8, finished in week 20, on a plan with a baseline schedule.\nControl: the new checklist is part of the regular work of four planners; the team leader takes it over. After eight weeks of measuring, the average is 11 working days. The steering group takes the closing decision.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “We have been at it for three weeks, but who actually wants this?”',
      recall: [
        {
          q: 'An improvement project runs in five phases. The first is called Define. What must be ready at the end of that phase?',
          options: [
            'A measurement of how the project’s process runs now, which everyone accepts',
            'A proven result and a plan to hold on to it',
            'An agreed problem, written down in a project charter',
            'A tested solution, brought in on a plan',
          ],
          answer: 'An agreed problem, written down in a project charter',
          why: 'At the end of Define everyone knows which problem you solve, and it is written in a project charter. The measurement comes in Measure, the tested solution in Improve and the proven result in Control.',
        },
        {
          q: 'A sponsor wants to see a schedule tomorrow. In the department people name different problems that the project should solve. What do you do first?',
          options: [
            'Make a rough schedule and adjust it later',
            'Choose one problem to solve with the sponsor',
            'Sort the problems by size and put them in the schedule like that',
            'Ask for a week to work out the schedule',
          ],
          answer: 'Choose one problem to solve with the sponsor',
          why: 'A plan is as good as the problem it is built on. Suppose you plan a year of new software while the work is stuck on permits: after months nothing has got faster. A rough schedule feels quick, and sorting feels tidy, but you do not know yet what the sponsor wants to solve.',
        },
        {
          q: 'A grid operator is moving its control room. You are not solving a problem: the move simply has to go well. You already have a list of what must work on day one. Now the analysis phase starts. What do you mainly look into?',
          options: [
            'What the move depends on, and what happens if one of those runs late',
            'What the old room does today and what must work on the first day',
            'Why the old room is so slow in handling incidents',
            'Which features the operators want, and which of those they value most',
          ],
          answer: 'What the move depends on, and what happens if one of those runs late',
          why: 'Nothing is broken, so there is no cause to look for. But something can go wrong: if the power connection comes late, the whole move shifts. You want to know that now. New wishes are nice, but they do not make a move fail.',
          hint: 'Compare this with an improvement project: what would Analyse look at there, and what changes here?',
        },
        {
          q: 'You are ready to start leading a project. A colleague asks: “Do you actually have a mandate?” What does she want to know?',
          hint: 'Ask what would be missing if you started on a project without one.',
          options: [
            'Whether there is a schedule to compare your progress with later on',
            'Which manager holds the budget and will take the big decisions',
            'Whether someone with the authority gave you leave to start',
            'Whether the problem has been agreed, with a goal in numbers',
          ],
          answer: 'Whether someone with the authority gave you leave to start',
          why: 'A mandate is the assignment and the authority to begin. Without one, a department can simply refuse to help you. The manager who gives it is called the sponsor. You need a schedule and a goal too, but those do not give you permission to start.',
        },
        {
          kind: 'order',
          q: 'The director of a grid operator says: “Make work preparation faster.” That becomes an improvement project. In which order do you answer these five questions?',
          items: [
            'What is the problem, and is it worth it?',
            'How does it run now, in numbers?',
            'Where is the loss, and why?',
            'Which solution works, and how do you introduce it?',
            'Does it stay that way, and did it work?',
          ],
          why: 'Without an agreed problem you do not know what to measure. Without figures you do not see where the loss is. If you do not know the cause, a solution is a gamble. And you can see whether it lasts once something has been introduced.',
        },
        {
          q: 'A project moves on to the next phase. Who decides, at the moment between two phases, whether the project continues?',
          options: [
            'The project leader, because they know the progress best',
            'The steering group, at a fixed decision point',
            'The team, by voting when the phase seems done',
            'The client, as soon as they have assessed the phase',
          ],
          answer: 'The steering group, at a fixed decision point',
          why: 'The steering group holds the people who are responsible for the money. A fixed moment makes them check whether the project is still worth it. The project manager knows the progress best, but usually wants to go on and would then be approving their own work.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'In an improvement project each phase delivers something the next one builds on. What does each phase deliver?',
          pairs: [
            ['Define', 'A project charter with an agreed problem'],
            ['Measure', 'A measurement of how things go now, which everyone accepts'],
            ['Analyse', 'Causes that data has confirmed'],
            ['Control', 'A handover and a plan to hold on to the result'],
          ],
          why: 'If you measure before the problem has been agreed, you may measure the wrong thing. The figures point to where you should look for causes. And you can hand something over once there is a solution that works.',
        },
      ],
      situation: {
        scene: 'You are at a grid operator. A department head says: “I know exactly what has to happen. Just make a plan, talking only costs time.” Nothing is on paper about the problem and nobody else has been involved.',
        ask: 'What do you say?',
        model: '“I understand you want speed. I am happy to make a plan, and it will be better if we first have one page with the problem, the goal and who approves it. That costs an hour. Then I plan on what we have agreed, and nobody can say later it was something else.”',
        rubric: [
          'Acknowledges the wish to start quickly',
          'Asks for a short record of problem and goal',
          'Makes the cost small and the benefit concrete',
        ],
        pushback: {
          lines: [
            '“Write a page? I have talked for weeks, it is obvious.”',
            '“Next another form appears and we lose a month.”',
          ],
          model: '“If it is that clear, the page costs you ten minutes to read and sign. It is not about a form but about being sure I plan the right things. I write it today, you correct what is wrong, and tomorrow I start.”',
          rubric: ['Takes the irritation seriously', 'Makes the other person’s effort small', 'Offers a concrete, quick next step'],
        },
      },
      sayIt: 'Explain in 60 seconds which phases the DMAIC route has, what each one must deliver and who decides at the move on.',
      terms: [
        {
          term: 'Route',
          def: 'The order of phases a project passes through, from Define to Control.',
        },
        {
          term: 'Phase',
          def: 'A part of the route with its own question and its own result.',
        },
        {
          term: 'Phase product',
          def: 'The one result a phase must leave behind before the next begins.',
        },
        {
          term: 'Mandate',
          def: 'The assignment and the authority to start the project, given by the sponsor.',
        },
        {
          term: 'Sponsor',
          def: 'The senior manager who owns the project’s goal and budget and takes its big decisions.',
        },
        {
          term: 'Governance layer',
          def: 'The decision points at the end of each phase: who decides whether the project goes on.',
        },
      ],
    },
    {
      id: 'pm.approach.takeover',
      gist: 'Take over a running project with five questions, the documents in fixed order and a status check in numbers; then fill the missing phase product.',
      title: 'Taking over a running project',
      pre: [
        {
          q: 'On Tuesday you take over a running project from a colleague who has left. The sponsor says: “Everything is going fine.” What is the best first step?',
          options: [
            'Rewrite the project plan so that it is yours and you understand it well',
            'Hold a new kick-off to have the team commit again to the plan',
            'Ask the team for a new status report with the actions listed in one place',
            'Read the project charter, the plan and the latest status reports and talk to the team',
          ],
          answer: 'Read the project charter, the plan and the latest status reports and talk to the team',
          why: 'First see what is really there: reading and talking, two days spent on understanding and not on changing. Rewriting or starting over throws away good agreements before you know them.',
        },
      ],
      parts: [
        {
          id: 'start',
          title: 'Understand first, for two days',
          teach: [
            'Say you take over a project on Tuesday from a colleague who has left. The sponsor says: “Everything is going fine.” You do not start with a blank page but with someone else’s promises, and you do not yet know which hold. Such a project take-over is often the start of a consulting assignment.\n\nThe first two days are therefore about understanding, not changing. Whoever overturns everything at once finds out later that part of the old agreements was good after all.',
          ],
          why: [
            'You do not yet know the background of each agreement. An agreement that looks awkward may have a reason only your predecessor knew, and you lose that reason if you overturn it.',
          ],
          simpler: [
            'Think of a new resident in a house with a strange switch in the hallway. You do not rewire everything at once, because you do not yet know why it was done that way. First look and ask, only then change.',
          ],
          ask: ['r4'],
        },
        {
          id: 'questions',
          title: 'Five questions and the plan',
          teach: [
            'Ask five questions. Who decides, and has that person said so? What was promised to whom? What is the plan everyone agreed to? What is late, and why? What does the team think is really wrong?\n\nYou ask the last one in private. People rarely say what they think in a group.',
            'An example for the third question: the team works with its own planning in Excel, newer than the one in the project file. Which counts? The one that sponsor and client agreed to: the plan of record. You measure progress against it. The new planning only becomes the plan once they approve it.',
          ],
          why: [
            'Each answer exposes a different risk: a decision, a promise, a yardstick, a delay, a silent worry. Together the five show where the project is stuck, before you touch anything.',
            'Measuring needs a fixed point. If everyone takes their own planning as the yardstick, every deviation can be disputed and every conversation becomes an argument about versions.',
          ],
          simpler: [
            'Think of a new family doctor who takes over your file. They ask who treats you, what was agreed, what is behind and what you yourself think is wrong. They ask that last one in the consulting room, not the waiting room.',
            'Think of a train timetable. The railway has fixed it, and that is how you measure whether a train is late. A driver may say it will be faster later, but the yardstick stays the timetable. The plan of record is that timetable for your project.',
          ],
          ask: ['r1'],
        },
        {
          id: 'documents',
          title: 'Documents in a fixed order',
          teach: [
            'Read the documents in a fixed order: the project charter, the plan, the last three status reports (the project leader’s regular updates), the decision list and the risk list. The charter shows what was intended, the reports show what happened.\n\nThe difference between the two is your job. If every report says “green” while the actions pile up, the report measures something other than reality.',
          ],
          why: [
            'A report tells you what the writer wants you to know. Only when laid next to the charter do you see what is missing, such as actions piling up while the colour stays green.',
          ],
          simpler: [
            'Think of a shopping list and the receipt. The list shows what you meant to buy, the receipt what you really bought. The difference between the two tells the story. That is how you lay the charter next to the status reports.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'check',
          title: 'A status check in numbers',
          teach: [
            'Then do a status check: a first measurement, in numbers, of where the project really stands. Say a project has 14 open actions and 9 of them are older than four weeks. That is 64%, and it is harder than “it is going fine”.\n\nOld open actions are often a sign that nobody picks them up. Count the tasks without an owner too. The status check is not a verdict on your predecessor but a starting point you can compare with later.',
          ],
          why: [
            'A number cannot be talked away and can be measured again later. That shows not only where the project stands now, but also whether your interventions make a difference.',
          ],
          simpler: [
            'Think of a set of scales at the start of a diet. You do not ask whether you feel lighter, you weigh yourself on day one. With that number you can see later whether it works. The status check is that first weighing of the project.',
          ],
          ask: ['r2'],
        },
        {
          id: 'missing',
          title: 'The missing phase product',
          teach: [
            'Then walk the DMAIC route and look for the missing phase product. Is there a project charter with an agreed problem, a baseline everyone agrees with, a plan with a baseline schedule (the approved schedule you measure against later), a working rhythm? Fill in what is missing, in the order of the route: not everything at once and not by starting over.\n\nIf the charter is missing, start there: without it the rest has nothing to rest on.',
          ],
          why: [
            'A missing phase product is a hole under everything that comes after. Whoever fills the holes in route order builds on what already stands instead of tearing it down.',
          ],
          simpler: [
            'Think of a house whose foundation was never finished. You do not add a new floor before it is complete, and you do not demolish the house either. You look for what is missing and fill it in, starting at the bottom.',
          ],
          example: {
            kind: 'worked',
            text: 'At a manufacturer you take over a project preparing a production line move.\n\nDay 1: talk with the sponsor, who decides and confirms the budget. Day 2: you read the charter, the plan and three status reports; all three say “green”. Day 3: four conversations of 20 minutes with team members. Two independently say that the machine supplier hasn’t confirmed a date. Day 4: status check: 14 open actions, 9 older than four weeks (64%). The plan has no baseline schedule and the line’s current throughput is recorded nowhere: two phase products are missing. Day 5: you give the sponsor three findings and one proposal: first the supplier’s date, then a baseline of the line and a baseline schedule.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “The previous project lead had it all under control. They said everything was on schedule.”',
      recall: [
        {
          kind: 'best',
          q: 'You take over a running project. You want to see where the work now differs from what was once agreed. What shows you that best?',
          options: [
            'The plan as the sponsor and the client approved it',
            'The steering group’s decision log since the start',
            'The last three status reports, next to the project charter',
            'The risk register as the previous project manager wrote it',
          ],
          answer: 'The last three status reports, next to the project charter',
          close: 'The steering group’s decision log since the start',
          why: 'The charter says what was agreed, the status reports say how far the work is now. Side by side you see the difference. The plan alone shows what was intended. The decision log is the better choice when you want to know why the project went another way.',
        },
        {
          q: 'The team works with its own schedule in Excel that is newer than the schedule in the project file. Against which do you measure progress?',
          options: [
            'Against the plan the sponsor and client formally approved',
            'Against the schedule the team now finds most realistic',
            'Against the version of the plan that was saved last',
            'Against the plan the previous project manager last explained',
          ],
          answer: 'Against the plan the sponsor and client formally approved',
          why: 'You measure against the plan of record: the parties agreed on it. A newer or more realistic schedule only becomes the project’s plan once the sponsor and the client have approved it. Not even if the file is called plan_v7_final_really.xlsx.',
        },
        {
          q: 'Six weeks ago you took over a project. In your first week you counted how much work was done and how much was late. Now the sponsor asks whether things are better. What do you do?',
          options: [
            'Count the same things for the work that began after you came',
            'Count again as you did then and set the two results side by side',
            'Have the team give a score and set that beside your first count',
            'List your actions since week one and show those as progress',
          ],
          answer: 'Count again as you did then and set the two results side by side',
          why: 'Your first count was the starting point. If you count again in exactly the same way, you see whether things are better. A score from the team, a list of actions or a count of other work cannot be compared with the first figure.',
          hint: 'Think about why you counted in the first week.',
        },
        {
          q: 'You take over a project. The schedule is neat and the team works hard. You ask three team members what the project is for, and you get three answers. What do you do first?',
          options: [
            'Carry on with the schedule, because the team is on track',
            'Ask the sponsor what the project has to deliver',
            'Choose one goal with the team, and write it down',
            'Make a new schedule for the project with the team',
          ],
          answer: 'Ask the sponsor what the project has to deliver',
          why: 'Without a clear goal you do not know whether the tasks in the schedule are the right ones. The sponsor pays and later decides whether the result is good, so start there. Choosing one goal with the team sounds logical, but the sponsor may want something quite different.',
        },
        {
          kind: 'all',
          q: 'On Tuesday you take over a running project from a colleague. What do you do in your first two days? Select all that apply.',
          options: [
            'Write a new plan in your own way',
            'Talk to the sponsor and read what is already there',
            'Bring the team together for a fresh start',
            'Find out what your predecessor promised to others',
            'Leave the current agreements as they are for now',
          ],
          answers: [
            'Talk to the sponsor and read what is already there',
            'Find out what your predecessor promised to others',
            'Leave the current agreements as they are for now',
          ],
          why: 'You do not know yet what is going well. If you change something now, you may break a promise that someone counts on. Read, talk and leave the agreements in place. A new plan or a fresh start is still possible later, if it turns out to be needed.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'You take over a running project and read five documents to understand what is going on. Each document answers one question. Put them in the order in which you read them.',
          items: ['The project charter: what must the project deliver?', 'The plan: how and when will that assignment be carried out?', 'The status reports: where does the work differ from that plan?', 'The decision list: what was decided about those differences?', 'The risk list: what can still go wrong after those decisions?'],
          why: 'A report says little if you do not know the intention and the plan: you cannot see what is different. For each difference you look up which decision was behind it. With that story in mind you can judge which risks still matter.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The previous project lead has left and the director says: “Pick it up tomorrow, we have no time to lose.” You want two days first to read and talk.',
        ask: 'How do you ask for those two days?',
        model: '“I start tomorrow. The first two days are for understanding: on day one I talk with you, on day two I read the charter, the plan and the latest reports. Then I hear the team and measure the status in numbers. On day five you get three findings and one proposal.”',
        rubric: [
          'Promises to start tomorrow',
          'Turns the two days into a concrete programme',
          'Names a clear moment to report back',
        ],
        pushback: {
          lines: [
            '“The team is already unsettled. If you start asking questions it only gets worse.”',
            '“The plan is there, you only have to execute it.”',
          ],
          model: '“That is exactly why I want to listen: what people do not know makes them uneasy. I keep the conversations short and say I am not overturning the plan but understanding it. If the plan holds, you will hear that on day five and I carry it out. If there is a gap, we know now and not in three months.”',
          rubric: [
            'Acknowledges the unease in the team',
            'Makes clear it is about understanding, not overturning',
            'Links the conversations to a benefit for the director',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you spend the first two days of a project take-over.',
      terms: [
        {
          term: 'Project take-over',
          def: 'Taking over a running project from someone who left or can no longer carry it.',
        },
        {
          term: 'Plan of record',
          def: 'The plan the sponsor and client formally agreed to and that you measure against.',
        },
        {
          term: 'Status check',
          def: 'A first measurement in numbers of where the project really stands, as a starting point.',
        },
        {
          term: 'Missing phase product',
          def: 'A result an earlier phase should have delivered but did not.',
        },
      ],
    },
    {
      id: 'pm.approach.tailor',
      gist: 'Give a project a route sized by duration, money, parties and consequences: Measure and Analyse merged or light, never dropped, and the minimum governance always.',
      title: 'How much route: tailoring',
      pre: [
        {
          q: 'A plant wants to set up the label printer on line 2 differently within two weeks. Three people do the work and the risk is low. How do you approach this small project?',
          options: [
            'In five phases with separate documents, a steering group and an approval per phase',
            'With problem, measurement and cause on one page, a decider and a goal',
            'With a task list; a decider and a goal are not needed for such small work',
            'With a plan on one page, without measuring or checking afterwards',
          ],
          answer: 'With problem, measurement and cause on one page, a decider and a goal',
          why: 'Small work gets a short approach: problem, measurement and cause on one page. Four things stay: someone who decides, a written goal, a fixed meeting and a closure. Five phases with documents is too much. A task list, or a plan without measuring, is too little.',
        },
      ],
      parts: [
        {
          id: 'size',
          model: { id: 'pm.approach.tailor.size', after: 1 },
          title: 'How much route fits this',
          teach: [
            'Two projects at one client, a manufacturer. The first is a two-week job: setting up the label printer on line 2 differently, with three people and little risk. The second is a six-month programme: moving a production line, with three suppliers. The same route with twelve documents would smother the first and give the second too little steering.\n\nTailoring means deciding how much of the route a project needs.',
            'The principle is proportionality: the route grows with size and risk. Look at four things: duration, money, the number of parties involved and what happens if it goes wrong.\n\nA six-month programme gets every phase product and a decision point between the phases, a two-week job one page. Too much route makes people cynical, too little makes decisions invisible.',
          ],
          why: [
            'Every document costs time of people who would rather do the work. That time only pays off if the mistake the document prevents is bigger than what it costs, and that depends on size and risk.',
            'A route exists to prevent expensive mistakes. The more money, parties and consequences, the more expensive a mistake becomes and the more control pays for itself.',
          ],
          simpler: [
            'Think of moving house. For a student room you arrange a van and two friends; for a whole house you hire a removal firm with a schedule. The same job needs a different amount of organisation, depending on how big and risky it is.',
            'Think of a recipe. Whoever follows a cookbook with twelve steps for a sandwich gets tired and quits. Whoever writes nothing down for a big dinner forgets things. A project looks for the balance between the two.',
          ],
          ask: ['r3'],
        },
        {
          id: 'merge',
          model: { id: 'pm.approach.tailor.merge', after: 1 },
          title: 'Merge phases, do not drop them',
          teach: [
            'How much Measure and Analyse a project gets is the biggest choice. For a two-week job you do Define, Measure and Analyse on one page (merging phases): the problem, the current duration in a few numbers and the first cause. If you drop them, you choose a solution for a problem you have not measured.',
            'In a delivery project you keep Measure and Analyse light, but separate. A good test of whether your route is enough: can you say in three sentences what the problem was, who decided and what it delivered?',
          ],
          why: [
            'Merging shortens the paper, not the questions. The problem, the current state and the first cause must be there, otherwise you do not know whether your solution solves anything.',
            'A route that works can be retold in a few sentences. If that fails, a step was skipped or has become invisible.',
          ],
          simpler: [
            'Think of a short recipe on one card instead of a whole cookbook. It still contains what you need, what you do and how you know it is done. Only the explanation around it goes, not the steps.',
            'Think of retelling a film to a friend. If you can say in three sentences what it was about, who did what and how it ended, you understood it. If you cannot, you missed something.',
          ],
          ask: ['r1'],
        },
        {
          id: 'minimum',
          model: { id: 'pm.approach.tailor.minimum', after: 0 },
          title: 'The four things that stay',
          teach: [
            'Some things you never drop, however small the project. That is the minimum governance: a named decision-maker, a written goal, a fixed rhythm of meetings and a closing. Together they cost a few hours. Everything above that is a choice you justify per project, not a tick box. A client may also have a PMO (project management office), the department that supports and checks projects. It may ask for more, and then you weigh the extra against the size of the project.',
          ],
          why: [
            'Without a decision-maker nobody can settle anything, without a goal you do not know what done means, without a rhythm the project drops out of sight and without a closing nobody knows it is finished. Each fills a gap.',
          ],
          simpler: [
            'Think of a football match, even on the school playground. There is a referee who decides, a goal to score in, a fixed rhythm of halves and a final whistle. Without those four it is no longer a match but running around.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'nosponsor',
          title: 'When the basis is missing',
          teach: [
            'Sometimes the basis is missing. Say you are asked to lead a ten-week improvement project and nobody can say who gave the assignment or who holds the budget. Then you first look for a sponsor, or you stop: without a decision-maker you can only guess. If the mandate is unclear, write down what you think it is and have it confirmed. If the project already began “last month” without an order, record the order afterwards.',
          ],
          why: [
            'A plan without a decision-maker is a proposal without a recipient. What you make without a written, confirmed mandate can later be denied by anyone, even the person who said “yes”.',
          ],
          simpler: [
            'Think of ordering for a party when nobody says who pays. You can plan as well as you like; at the till it turns out nobody signs. First find someone who signs, only then order.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Three projects, three routes',
          example: {
            kind: 'faded',
            text: 'Three projects at one client, a manufacturer.\n\nA. Two weeks: setting up the label printer on line 2 differently. Three people, no external parties, low risk.\nB. Six months: moving a production line. Twenty people, three suppliers, steel with a lead time of 14 weeks, a downtime of at most one weekend.\nC. Ten weeks: improving the maintenance planning. There is an enthusiastic team leader, but nobody has written down who actually wants the project.',
            ask: 'How much Measure and Analyse does each project get, which phase products do you keep, and what do you never drop?',
            reveal: 'A: Define, Measure and Analyse on one page (problem, current duration, first cause), Control in one conversation; the minimum governance is enough. B: the full route with every phase product, Measure and Analyse light but separate because the line’s current throughput must not be lost, and a decision point before ordering the steel and before the downtime, because those two cannot be undone. C: first a sponsor and a written goal, before you plan anything; it is a mid-sized project that stalls without a decision-maker. In all three the minimum governance stays: decision-maker, goal, rhythm, closing.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “This is only a small thing, we do not need a mandate for that.”',
      recall: [
        {
          q: 'A project takes three weeks. The sponsor wants to cut meetings and paper to save time. Which four things do you keep anyway?',
          options: [
            'A steering group, a fixed meeting, a risk list and a final report',
            'A decider, a schedule per phase, a status report and a final report',
            'A decider, a written goal, a fixed meeting and a proper closure',
            'A sponsor, a detailed schedule, a sign-off by the project office and an evaluation',
          ],
          answer: 'A decider, a written goal, a fixed meeting and a proper closure',
          why: 'These four take a few hours together and keep even a small project on course: someone decides, the goal is written down, you talk regularly and you close. The other sets hold heavier paper, and the goal or the meeting is missing.',
        },
        {
          q: 'A project takes three weeks. You put the problem, the measurement and the cause on one page instead of in three documents. The sponsor asks what is dropped now. What do you answer?',
          options: [
            'The measurement, because three weeks is too short to measure anything',
            'Your approval, because with one page it is no longer needed',
            'The search for the cause, because with small work it is usually clear',
            'None of the content: we answer the same questions on less paper',
          ],
          answer: 'None of the content: we answer the same questions on less paper',
          why: 'You shorten the paper, not the thinking. You still agree on the problem, measure how long it takes now and look for the first cause. The sponsor’s approval stays too.',
        },
        {
          q: 'You are asked to lead a ten-week improvement project. The team leader is keen. But nobody can say who asked for it or who pays for it. What do you do first?',
          options: [
            'Make the team leader the client, since they want the project most',
            'Start now, and look for a client when there is something to show',
            'Write the project plan now, and look for a signature under it later',
            'Look for a client with a budget, and do not start until then',
          ],
          answer: 'Look for a client with a budget, and do not start until then',
          why: 'Later someone has to free up money or choose between two departments. A keen team leader is not allowed to do that. If you start anyway, the work may be stopped as soon as a real choice is needed. The person who asks and pays is called the sponsor.',
        },
        {
          q: 'You run two projects at the same client: one of two weeks with three people, and one of six months with three suppliers. What tells you how many documents and decision points each project needs?',
          options: [
            'The duration, the money, the number of parties and what happens if it goes wrong',
            'The duration, the money, the number of team members and the project manager’s experience',
            'The duration, the money, the wishes of the sponsor and the pace of the team',
            'The duration, the money, the number of phases at the client and the size of the office',
          ],
          answer: 'The duration, the money, the number of parties and what happens if it goes wrong',
          why: 'The approach grows with size and risk: how long, how much money, how many parties and what happens if it goes wrong. That is called proportionality. Team size and experience say something about the work, but not how many decision points you need.',
        },
        {
          kind: 'match',
          q: 'Three projects each need a different approach. Which approach fits which project?',
          pairs: [
            ['Moving a label printer: two weeks, three people', 'Problem, measurement and cause on one page'],
            ['Moving a production line: six months, with steps you cannot undo', 'Five full phases, with a decision before the steel order'],
            ['Planning maintenance better: ten weeks, but nobody gave the order', 'First find a sponsor and write down a goal'],
          ],
          why: 'Small work gets a short approach. Large work with steps you cannot undo gets all phases and decision points. And a project nobody ordered starts with finding someone who decides.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'A colleague wants to make the approach for a three-week project as light as possible. Which two things can they drop? Select all that apply.',
          options: ['Someone who takes the decisions', 'A separate document per phase', 'A goal in writing', 'An approval after each phase', 'A fixed moment to meet'],
          answers: ['A separate document per phase', 'An approval after each phase'],
          why: 'Four things stay, even in a small project: someone who decides, a written goal, a fixed meeting and a closure. A document or an approval per phase is a choice. You make it when the money or the risk calls for it.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The PMO employee says: “For this three-week project you still have to fill in the full template.” You think that is too heavy for a small change to a packaging line.',
        ask: 'What do you propose?',
        model: '“I want to do it properly, but at the scale of the project. May I answer the three questions the template asks on one page: problem, decider, goal? Then you have what you need for your overview, and the team spends the hours on the line instead of on paper.”',
        rubric: [
          'Takes the PMO’s requirement seriously',
          'Proposes a shorter form that answers the same questions',
          'Names the benefit for the project and for the PMO',
        ],
        pushback: {
          lines: [
            '“If I allow this for you, everyone will want an exception.”',
            '“The rules are there for a reason. A small project can also go badly wrong.”',
          ],
          model: '“Then I propose a rule instead of an exception: below a certain size the short form applies, above that limit the full template. The four fixed things always stay: decider, goal, rhythm and closure. That way you keep control and it stays fair for everyone.”',
          rubric: [
            'Acknowledges the risk of exceptions',
            'Turns the exception into a rule with a limit',
            'Keeps the minimum governance intact',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you decide how much route a project needs and what you never drop.',
      terms: [
        {
          term: 'Tailoring',
          def: 'Adjusting the route to the size and risk of this project without losing the core.',
        },
        {
          term: 'Proportionality',
          def: 'The principle that the amount of route grows with size and risk.',
        },
        {
          term: 'Merging phases',
          def: 'With small work, doing Define, Measure and Analyse in one document while keeping each phase product.',
        },
        {
          term: 'Minimum governance',
          def: 'The four things you never drop: decider, goal, rhythm and closure.',
        },
      ],
    },
    {
      id: 'pm.approach.clientroute',
      gist: 'Ask the PMO about gates, templates and tolerances before you propose your own route, so that your route fits inside the client\'s.',
      title: 'The client’s route: gates, PMO and not starting',
      pre: [
        {
          q: 'A client’s project office (PMO) works with twelve forms. Your project is short, so you want to leave some out. Your proposal is due next week, and you do not know the rules yet. What do you ask the PMO?',
          options: [
            '“May I propose a shorter set that saves us ten hours?”',
            '“Which forms are mandatory, and which does someone really read?”',
            '“Do you have an example of a set that was filled in well?”',
            '“Can the sponsor grant an exception for this project?”',
          ],
          answer: '“Which forms are mandatory, and which does someone really read?”',
          why: 'You do not know yet what is fixed, so a proposal may break a rule and then you quickly get a no. Perhaps only some are mandatory. Proposing a shorter set is a good second step, once you know what you may leave out.',
        },
      ],
      parts: [
        {
          id: 'client',
          title: 'What the client already has',
          teach: [
            'At a manufacturer, the PMO requires five gates and twelve templates for every project. The PMO (project management office) is the department that supports, checks or steers projects. A gate is a fixed decision point; together they form the client gate model. A template is a form you have to fill in.\n\nThose gates lie over the ends of your DMAIC phases. Your route has to fit in them, otherwise you are not read and not paid.',
            'The PMO often also guards the tolerances: how far a project may deviate in time or money before it has to go back to whoever decides. These are sometimes tighter than what you would choose. Do not only ask what the tolerances are, but also who sets them and what happens if you exceed them.',
          ],
          why: [
            'A client with many projects wants to compare and steer them in the same way. That is why it prescribes the decision points and forms itself, and your route has to fit in.',
            'Every deviation costs the client money or schedule. A tolerance decides who may weigh it up: up to the limit you decide, above it someone with more budget and overview.',
          ],
          simpler: [
            'Think of a guest in a large hotel with house rules. The hotel has fixed mealtimes, forms at the desk and a key policy. You may propose a better layout, but first you need to know which rules the hotel already has.',
            'Think of a pocket-money rule: up to a certain amount you may spend yourself, above it you ask your parents. A tolerance is that limit for a project. Knowing who sets it prevents an unpleasant conversation afterwards.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ask',
          title: 'Five questions to the PMO',
          teach: [
            'Five questions to the PMO before you propose your own route. Which gates are there, and who decides at each? Which templates are mandatory, and which are really read? What are the tolerances? Where is my project reported? And: what happens if I shorten a template?\n\nThe answer to the last question says a lot about how strict the rules are in practice.',
          ],
          why: [
            'A rule on paper and a rule in practice often differ. The questions bring the practice to the surface: who really decides, what is really read and what it costs to deviate.',
          ],
          simpler: [
            'Think of moving to a new neighbourhood. Before you lay out your garden, you ask the neighbours which rules apply and what happens if you break them. The answer to that last question tells you more than the rulebook.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'A contract before the plan',
          teach: [
            'Sometimes you have to fix a price or route before it is clear what the problem is: a contract before the plan. Say a grid operator wants a fixed price for an improvement project while nobody knows where the loss is. The risk is that you fix a plan on a problem you do not yet know. A sensible way out is to make the first phase a separate, short assignment with a new decision afterwards.',
            'That comes with the no-go decision. After the first phase it may turn out that the problem is smaller than thought, or that the solution costs more than it yields. Then the honest answer is: do not start. Make that easy for the sponsor by showing the figures. Pushing on because the first phase was already paid for is a fallacy: that money is spent anyway.',
          ],
          why: [
            'Whoever fixes price and plan before they know the problem fixes what they do not yet know. A short first phase buys insight first, and only then do you fix the rest.',
            'Spent money does not come back, whatever you decide. Only costs and benefits from now on count, so the figures are the only reason to go on or to stop.',
          ],
          simpler: [
            'Think of a builder who does a small survey before quoting a fixed price for a renovation. They only know what is in the walls once they have looked. Such a short first phase makes an honest quote possible.',
            'Think of a restaurant where the starter disappoints. You do not have to order three more courses to get your money back. The starter is paid for; choose what you now think is sensible.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'change',
          model: { id: 'pm.approach.clientroute.change', after: 0 },
          title: 'The change alongside',
          teach: [
            'Many clients work alongside the project phases with an approach to the human side of change (change management). Prosci, a well-known approach for it, has three phases: prepare the approach, manage the change and sustain the outcomes. See that as the counterpart of your project phases, not a replacement. You only need to know here that many clients have this alongside.',
          ],
          why: [
            'A solution only works when people use it. That is why a second line often runs next to the technical project, focused on who will work differently.',
          ],
          simpler: [
            'Think of a new roundabout. The road builders construct it, and a second team makes sure drivers know how to use it. Without that second team there is a fine roundabout that nobody uses well.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Gates and templates worked out',
          example: {
            kind: 'faded',
            text: 'A PMO at a manufacturer requires five gates and twelve templates for every project. Your project is a ten-week improvement with three people at 40 hours a week. Filling in a template takes 3 hours on average. The sponsor mainly wants quick results on line 2.',
            ask: 'What do you ask the PMO, and what do you propose?',
            reveal: 'The templates cost 12 × 3 = 36 hours of 1,200 hours of capacity: 3%. That is affordable, so the problem is not in the hours but in the gates that stop the project five times in ten weeks. Ask which gates have a light form for projects below a certain size, who decides at each gate and what is really read. Propose: two gates (start and closing) in full, the rest as a short one-page check, with the four fixed things intact. Hang the gates on the phase ends: the start at Define, the closing at Control. Have the PMO confirm that this fits within the rules.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What you hear in projects: “The template is filled in, so the project is under control.”',
      recall: [
        {
          q: 'A project has 3 people working for 5 weeks, 40 hours a week. The client’s project office asks for six forms, which take 5 hours each on average. What percentage of the working hours goes to those forms?',
          options: [
            '1%',
            '5%',
            '15%',
            '25%',
          ],
          answer: '5%',
          why: 'The team has 3 × 5 × 40 = 600 hours. The forms take 6 × 5 = 30 hours, and 30 out of 600 is 5%. With a figure like that you can calmly discuss whether the paperwork is worth it.',
          hint: 'First work out how many hours the team has in total, then how many hours the forms take.',
        },
        {
          kind: 'best',
          q: 'Your client’s project office has standard forms. You want to know how strict they are when someone deviates. Which question gives the best answer?',
          options: [
            '“Which forms do you really read?”',
            '“What happens if I shorten a form?”',
            '“How many forms are mandatory?”',
            '“Who decides how far a project may overrun?”',
          ],
          answer: '“What happens if I shorten a form?”',
          close: '“Which forms do you really read?”',
          why: 'The answer shows what they do when you deviate: nothing, a talk or a rejection. Asking what is read is better when you want to save time, because then you know where your work matters. But an unread form can still be strictly mandatory.',
        },
        {
          q: 'A grid operator asks for a fixed price and a complete plan for an improvement project. But nobody knows yet why the work there takes so long. What is a sensible proposal?',
          options: [
            'A fixed price with a generous margin, and a plan in outline',
            'A fixed price per phase, agreed now before the work starts',
            'A plan in outline, which the team adds to while the work goes on',
            'First a short, separate assignment, then decide again',
          ],
          answer: 'First a short, separate assignment, then decide again',
          why: 'A price for something you do not know is a gamble: one of the two pays too much. With a short first assignment you find out where the time goes. After that you both know what the rest is worth, or that it is better to stop.',
        },
        {
          q: 'You studied a client’s problem for four weeks. It is smaller than expected, and the solution costs more than it brings in. What do you propose to the sponsor?',
          options: [
            'To stop, and show the figures that lead to that',
            'Go on with a smaller project, so that the study was not for nothing',
            'First a pilot in one department, and then decide',
            'Four more weeks of measuring, as the problem may grow',
          ],
          answer: 'To stop, and show the figures that lead to that',
          why: 'Stopping is a good result too: you save the client an expensive project. A pilot or more measuring sounds careful, but costs money for a question you have already answered. And the money for the study is gone, whatever you choose.',
        },
        {
          kind: 'match',
          q: 'You hear three terms from the PMO. Match each term to what it means.',
          pairs: [
            ['PMO', 'The department that supports, checks or steers projects'],
            ['Gate', 'A fixed decision point where it is decided whether the project continues'],
            ['Tolerance', 'The margin in time or money within which you may adjust yourself'],
          ],
          why: 'They belong together. The PMO watches over the projects, and at a gate a project can be stopped. Between two gates you may adjust things yourself, as long as you stay within your tolerance. If you are about to go over it, you first go back to whoever decides.',
        },
        {
          q: 'A client guides its people through a change with Prosci, a well-known method for change management. It runs next to your project phases. Which three steps does that method have?',
          options: [
            'Plan decision points, fill in templates and guard the limits',
            'Choose the approach, plan the project phases and close the change',
            'Prepare the approach, manage the change and make sure it lasts',
            'Measure the change, look for causes and improve the project phases',
          ],
          answer: 'Prepare the approach, manage the change and make sure it lasts',
          why: 'Prosci is about the people: you prepare, manage the change and make sure the new behaviour lasts. Measuring, looking for causes and improving are the phases of your own improvement project (DMAIC).',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A client wants to sign for the whole project today, but nobody knows yet why its deliveries are late. You advise doing it in two goes. Put in order what happens then.',
          items: [
            'A short, separate assignment: find out where the time is lost',
            'Show the sponsor in figures what you found',
            'Decide together again what is worth doing',
            'Start on the rest, or stop here',
          ],
          why: 'The client can choose whether to go on once they have seen what you found. And you can name a fair price for the rest once you know the problem. That way nobody promises an amount for something they do not know.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The PMO requires five gates for a ten-week improvement project. The sponsor wants you to “just start” and convince the PMO later.',
        ask: 'What do you say to the sponsor?',
        model: '“Starting is possible, but without the PMO we risk the project being stopped at the first gate. I suggest we first look with the PMO at which gates can be lighter for a project this small. That costs me a one-hour conversation and you keep the speed. Then I just start.”',
        rubric: [
          'Names the risk of starting without the PMO',
          'Proposes a short conversation with the PMO',
          'Keeps the sponsor’s interest, speed, central',
        ],
        pushback: {
          lines: [
            '“The PMO only holds things up. I did not hire you to hold meetings with them.”',
            '“If you cannot do it, I will find someone who can.”',
          ],
          model: '“I do not want to hold you up; I want to prevent the PMO from holding us up in week four. One conversation now is cheaper than a standstill later. If they say no, you know today and can decide. If they say yes, I start tomorrow with their agreement in hand.”',
          rubric: [
            'Stays calm at the threat',
            'Compares the cost now with the cost later',
            'Gives the sponsor a clear decision point',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds which questions you ask a PMO before proposing your own route.',
      terms: [
        {
          term: 'Client gate model',
          def: 'The fixed decision points the organisation prescribes for all its projects.',
        },
        {
          term: 'PMO',
          def: 'Project or programme management office: supports, controls or directs projects, depending on its type.',
        },
        {
          term: 'Tolerance',
          def: 'The agreed margin per objective (time, money, scope) within which the project manager may steer on their own.',
        },
        {
          term: 'No-go decision',
          def: 'The decision, often after a first phase, that the project had better not begin.',
        },
      ],
    },
    {
      id: 'pm.approach.families',
      gist: 'Four method families and a mix; DMAIC is a project structure for any improvement, not only for Six Sigma.',
      title: 'The method families',
      pre: [
        {
          q: 'A client says: “We work according to PRINCE2.” What does that tell you about how the project runs?',
          options: [
            'That the team works in two-week sprints with a review at the end',
            'That the project managers have earned a diploma in the method',
            'That there is a method, not how strictly it is followed',
            'That the project is improved with DMAIC in five phases',
          ],
          answer: 'That there is a method, not how strictly it is followed',
          why: 'At one client someone really decides after each stage, at another the manual sits in a cupboard. So ask what they did in their last project. Sprints belong to agile, and DMAIC is yet another approach.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'One problem, four families',
          teach: [
            'At a grid operator, 30 of the 100 work orders per week reach the fitters too late. For that one problem there are four ways of working, the method families: groups of ways of working with the same basic idea. They are predictive, agile, Lean improvement and improving with DMAIC. Each method family has well-known methods.\n\nBesides those there is a mix: hybrid, for example fixed milestones with short rounds inside.',
          ],
          why: [
            'Each family answers a different kind of uncertainty: do you already know what to build, or are you still finding out? That is why there is no single approach for everything, and why you have to choose.',
          ],
          simpler: [
            'Think of four ways to deal with a leaking roof. You draw a new roof and build it, you repair piece by piece and look after each piece, the residents try small things themselves, or you first measure where the water comes in. Each way fits a different problem.',
          ],
          ask: ['r5'],
        },
        {
          id: 'predagile',
          title: 'Predictive and agile',
          teach: [
            'Predictive: plan first, then carry out and manage deviations. You design a new order process, build it and introduce it; it takes about six months. Waterfall (phases in a fixed order), PRINCE2 (a method with stages, practices and roles) and stage-gate (a decision gate after each phase) belong here.',
            'Agile: short rounds that each deliver something that works. In rounds of two weeks you test a new weekly cut-off time with one team, see what happens and adjust. Scrum (working in sprints, short rounds), Kanban (work on a board, with a limit on what runs at once) and SAFe (agile for many teams together) belong here.',
          ],
          why: [
            'Whoever knows up front what they need wins by thinking it all through: a change afterwards costs more than an error on paper. That is why you plan everything first and then manage the deviations.',
            'If you do not yet know exactly what works, a short round teaches more than a long plan. Each round delivers something to react to, so you correct after two weeks instead of after six months.',
          ],
          simpler: [
            'Think of building a house from a blueprint. You draw everything up front, the builder builds it, and every deviation from the drawing is judged separately. That works well when you know what you want, because changing afterwards is expensive.',
            'Think of cooking a new dish for guests. You taste after every addition and adjust, instead of fixing the whole recipe in advance. That way you notice in time what does not work. Short rounds with something working are that tasting.',
          ],
          ask: ['r6'],
        },
        {
          id: 'lean',
          title: 'Lean improvement',
          teach: [
            'Lean improvement: the people who do the work improve it with small experiments. In a three-day kaizen event, a team with the planners draws the value stream of an order and removes the first waiting time.\n\nPDCA (plan, do, check, act), the A3 (an improvement report on one sheet), the kaizen event (a team improves an area in a few days) and value stream analysis (you draw how the work flows and where it waits) belong here.',
          ],
          why: [
            'The people who do the work see the waste first. A small experiment costs little and teaches fast, so they can improve things themselves without waiting for a big project.',
          ],
          simpler: [
            'Think of a family that wants to improve the morning routine. Nobody hires an adviser: the family members try a small change, see whether the morning runs smoother and keep it or undo it. Lean improvement is such small trials, done by those who do the work.',
          ],
          ask: ['r7'],
        },
        {
          id: 'dmaic',
          title: 'Improving with DMAIC',
          teach: [
            'Improving with DMAIC: a project structure for any improvement, not only for Six Sigma. You set the goal, measure for four weeks where the orders wait, find that approval is the biggest delay, improve that step and set up a weekly measurement that holds it. That is five phases: Define, Measure, Analyse, Improve, Control. Each phase delivers something the next one needs.',
            'Six Sigma adds statistics. Lean projects often use the same phases without those statistics, for example with a kaizen event in the Improve phase. Related are 8D (eight steps for one quality problem, often a customer complaint) and DMADV (when you design something new). A hybrid approach combines families, such as DMAIC with short rounds in the Improve phase.',
          ],
          why: [
            'An improvement often fails because nobody first established what was wrong. The fixed order forces you to measure the problem before you solve it, and to secure the result before the attention disappears.',
            'Statistics is a tool to confirm causes, not the structure itself. That is why you can follow the five phases without calculations, and Six Sigma adds the statistics where the figures call for it.',
          ],
          simpler: [
            'Think of losing weight. You set a goal, you weigh yourself, you look for where the calories come from, you adjust your eating and you make it a fixed habit. DMAIC is that path, but for a problem in a company.',
            'Think of a route planner. The route in steps is the structure, the statistics is an extra map with traffic and weather. That map helps, but you can follow the route without it. Six Sigma is DMAIC with that extra map.',
          ],
          pictures: [
            {
              id: 'pm.approach.families.map',
              alt: 'Table of the four method families and the hybrid mix, each with the well-known methods that belong to it.',
            },
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'framework',
          title: 'Framework, method and certificate',
          teach: [
            'The PMBOK Guide of PMI and the ICB of IPMA are not a method but a body of knowledge: they describe what a project manager must know and be able to do. PMI and IPMA are organisations of project managers. PRINCE2 is a method, with stages, roles and practices: fixed subjects such as risk and quality. They used to be called themes, and you will still hear that.',
            'A certificate proves that someone passed an exam, not how a project works. Ask further: which parts do you really use? PeopleCert, the owner of PRINCE2, also writes that the latest PRINCE2 works together with Agile, Lean and ITIL (a management method for IT services).',
          ],
          why: [
            'A body of knowledge describes what you must know, a method prescribes what you do and in what order. Those are different kinds of documents, even if they often sit side by side on the same shelf.',
            'An exam tests whether you know what is in the book, not whether you apply it under pressure. How someone works shows only in what they really use, so you ask further.',
          ],
          simpler: [
            'Think of a cookbook and a dictionary of the kitchen. The dictionary explains what a roux is and what a cook must know. The cookbook says what you do at which moment. A body of knowledge is the dictionary, a method the cookbook.',
            'Think of passing the driving test. It proves that someone passed, not that they drive well in rush hour. A certificate says the same: someone knows the material. How they work, you hear by asking what they really use.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'example',
          model: { id: 'pm.approach.families.example', after: 'example' },
          title: 'One problem, every approach',
          example: {
            kind: 'worked',
            text: 'One problem at a grid operator: of the 100 work orders per week, 30 reach the fitters too late. How does each family tackle it?\n\nPredictive: you design, build and introduce a new order process; it is done after about six months. A new idea halfway is first weighed against the plan; whoever approved the plan decides.\n\nAgile: in rounds of two weeks you test a new weekly cut-off time with one team, see what happens and adjust.\n\nThe same problem, 30 of 100 work orders reaching the fitters too late, can also be tackled like this.\n\nLean improvement: in a three-day kaizen event a team with the planners draws the value stream of an order and removes the first waiting time.\n\nDMAIC: you set the goal, measure for four weeks where orders wait, find the biggest delay (approval), improve that step and hold it with a weekly measurement. With statistics this is called Six Sigma; without, it is a well-structured improvement project.\n\nHybrid: DMAIC as the structure, with short test rounds in the Improve phase.',
            split: 'The same problem',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “We do PRINCE2, so the templates have to be filled in.”',
      recall: [
        {
          q: 'You start at a client that runs its projects with PRINCE2. A new colleague asks you what PRINCE2 is. What do you answer?',
          options: [
            'A handbook that describes what a project manager has to know',
            'A way of working with small teams in short sprints',
            'A project method with fixed stages, roles and rules',
            'A certificate that a project manager gets after an exam',
          ],
          answer: 'A project method with fixed stages, roles and rules',
          why: 'PRINCE2 tells you how to run a project: who decides, in which stages and what you keep track of. A handbook of knowledge is, for example, the PMBOK Guide. You can take an exam in PRINCE2, but the paper then proves that you know the method. It is not the method itself.',
        },
        {
          q: 'Someone applies for a job as project manager and shows a certificate of a well-known project method. What does that tell you?',
          hint: 'For each claim, ask what someone would have had to watch before they could make it.',
          options: [
            'That their projects end well more often than those of others',
            'That they are good at mixing the method with other methods',
            'That their previous clients followed the method strictly',
            'That they passed an exam about the content of that method',
          ],
          answer: 'That they passed an exam about the content of that method',
          why: 'An exam measures what someone knows on one day. How they work when a supplier is late or the sponsor hesitates is not visible in it. So ask about a project they led, and which parts of the method they used then.',
        },
        {
          q: 'A grid operator wants fewer jobs to finish late. You propose DMAIC: improving in five fixed phases. A colleague says: “We can’t, we have no statistician.” What do you answer?',
          options: [
            '“We can: the phases give us a grip, and plain counting is often enough.”',
            '“True: the phases are about statistical tests, so we have to find one.”',
            '“We can: DMAIC is meant for building new products, not for measuring.”',
            '“We can: DMAIC describes what a project manager should know.”',
          ],
          answer: '“We can: the phases give us a grip, and plain counting is often enough.”',
          why: 'The five phases make sure that you look for the problem and the cause first, and for a solution after that. You can simply count how many jobs are late. Heavy statistics belong to Six Sigma, and you need them when the difference is small or uncertain.',
        },
        {
          q: 'A manufacturer builds a new packing line on a plan the sponsor approved beforehand. Halfway, an operator proposes a different layout. What happens to that idea?',
          options: [
            'It is parked until after handover, as the approved plan is now fixed',
            'The project leader adds it to the plan, as operators know the line',
            'It is built in now while that is cheap, and the plan is updated later',
            'Its effect on time and cost is worked out, and the sponsor decides',
          ],
          answer: 'Its effect on time and cost is worked out, and the sponsor decides',
          why: 'Predictive means plan first and then manage deviations. A new idea is weighed for its effect on the approved plan, and whoever approved the plan decides. It is neither refused out of hand nor slipped in.',
          hint: 'Think ahead to handover: for each answer, what could someone hold against you there?',
        },
        {
          kind: 'match',
          q: 'These are four well-known ways to approach a project. Which idea belongs to which approach?',
          pairs: [
            ['Predictive', 'First make a complete plan, then carry it out and adjust'],
            ['Agile', 'Short rounds, with something that works after each round'],
            ['Lean improvement', 'People on the floor improve their own work with small trials'],
            ['DMAIC', 'Five fixed phases, from a problem to a lasting result'],
          ],
          why: 'Predictive works well when you know in advance what has to come, agile when you find that out along the way. Lean improvement suits small problems in people’s own work. You use DMAIC when you first have to measure a problem to find its cause.',
        },
        {
          q: 'A project leader fixes the milestones for the whole year in advance. In between, the team works in short rounds of two weeks. What is this approach called?',
          options: ['Predictive', 'Agile', 'Hybrid', 'Lean improvement'],
          answer: 'Hybrid',
          why: 'Planning it all in advance is called predictive, and short rounds belong to agile. If you use them together in one project, it is called hybrid. Lean improvement is something else: there people improve their own work with small trials.',
        },
        {
          kind: 'all',
          q: 'A client wants to work “agile”: in small steps, adjusting to what you learn along the way. Which methods fit that? Select all that apply.',
          options: ['PRINCE2: a plan per stage, and a decision before the next one starts', 'Scrum: rounds of a few weeks, with something that works at the end', 'Stage-gate: go on once the design has been approved in advance', 'Kanban: the work on a board, with a limit on what runs at the same time', 'SAFe: short rounds for a large number of teams that build something together'],
          answers: ['Scrum: rounds of a few weeks, with something that works at the end', 'Kanban: the work on a board, with a limit on what runs at the same time', 'SAFe: short rounds for a large number of teams that build something together'],
          why: 'With Scrum, Kanban and SAFe you keep finishing something small, so you soon notice whether it is right. With PRINCE2 and stage-gate you fix more in advance and decide per stage. That works well when you already know what it has to become.',
        },
        {
          q: 'A group of planners wants to improve something in their own work together. They can free up three days, and after that things really have to be different. Which Lean method fits?',
          options: ['An A3: one person works out a problem and puts it on one sheet', 'A kaizen event: a team takes on one area in a short time', 'A value stream analysis: a drawing of the steps and the waiting', 'A DMAIC project: five phases, usually spread over a few months'],
          answer: 'A kaizen event: a team takes on one area in a short time',
          why: 'In a kaizen event the people themselves think up the change and make it, within a few days. A drawing just shows where things falter. An A3 is one person’s work, and DMAIC does not fit into three days.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The director says: “I want this project done agile, because that is modern.” It concerns moving a production line with a fixed design and a fixed end date.',
        ask: 'What do you say?',
        model: '“I understand you want short feedback. A line move has a fixed design and a fixed date, which fits a predictive approach. Where we can use short rounds is tuning the line and training the operators. Then we combine the two: fixed milestones for you, short rounds where learning is needed.”',
        rubric: [
          'Acknowledges the wish for short feedback',
          'Explains which family fits the fixed design',
          'Proposes a hybrid that includes the wish',
        ],
        pushback: {
          lines: [
            '“So you are saying agile is not possible? Other consultants do it.”',
            '“Isn’t a hybrid a compromise nobody is happy with?”',
          ],
          model: '“Agile is certainly possible, in the places where there is still something to learn. A hybrid is not a compromise but giving each part of the work the approach that fits it. The move stays on schedule for you, and the operators see something working every two weeks.”',
          rubric: [
            'Does not get defensive',
            'Explains why a hybrid is not a compromise',
            'Links it to a benefit for the director',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds which method families exist and what separates PRINCE2, the PMBOK Guide and a certificate.',
      terms: [
        {
          term: 'Method family',
          def: 'A group of ways of working with the same basic idea: predictive, agile, Lean improvement, improving with DMAIC or a mix.',
        },
        {
          term: 'Body of knowledge',
          def: 'A description of what a professional must know and be able to do, without prescribing one way of working.',
        },
        {
          term: 'Method',
          def: 'A prescribed way of working with steps, roles and products, such as PRINCE2.',
        },
        {
          term: 'Certificate',
          def: 'Proof that someone passed an exam.',
        },
        {
          term: 'DMAIC',
          def: 'Five phases that structure an improvement project and hold it together: define, measure, analyse, improve and control. Used in Lean, Six Sigma and beyond.',
        },
      ],
    },
    {
      id: 'pm.approach.dmaic',
      gist: 'DMAIC is a project structure for any improvement: define, measure, analyse, improve and control, with a tollgate review after each phase.',
      title: 'DMAIC on a small problem',
      pre: [
        {
          q: 'A supplier takes about 6 working days on average over a quote, and the client wants 3. Nobody knows where the time goes. You lead the improvement project. What do you do first?',
          options: [
            'Go through a month of quotes and tackle the slowest step straight away',
            'Look for a new quoting system and see what difference it would make',
            'Sit down with the team for three days to make the quote faster',
            'Fix the goal in numbers and measure for a few weeks how it goes now',
          ],
          answer: 'Fix the goal in numbers and measure for a few weeks how it goes now',
          why: 'If you measure first, you can show later that things improved, and you know where to look. A slowest step, a system or a session is a solution already, while you do not know the cause yet. In DMAIC these first steps are called Define and Measure.',
        },
      ],
      parts: [
        {
          id: 'case',
          title: 'A quote that takes too long',
          example: {
            kind: 'worked',
            text: 'At a supplier, a quote takes 6 working days on average; the customer wants 3.\n\nDefine: goal, 80% of the quotes within 3 working days. Measure: 40 quotes over four weeks, 6.0 working days on average. Analyse: you count where a quote waits; of the 6 days, 4 go on waiting for the technical check by one engineer. Improve: quotes for repeat parts go through without that check; a three-week test gives 3.4 days on average. Control: a weekly chart, the sales assistant as owner and a check after eight weeks.',
          },
          ask: ['r2'],
        },
        {
          id: 'define',
          title: 'Defining and measuring',
          teach: [
            'DMAIC is a project structure with five phases. Define: you write a project charter: the problem, the goal in numbers, the scope (what is and is not part of the project), the team and the date. For the quote: 80% within 3 working days, instead of “faster”.',
            'Measure: you make a baseline of current performance, with a fixed definition, a fixed source and a fixed period. For the quote: 40 quotes over four weeks, 6.0 working days on average. Result of these two phases: one number everybody agrees on, and a goal you can check later.',
          ],
          why: [
            'Without a goal in numbers nobody can say whether it worked. Everything you measure later is compared with it, so the goal must be clear before you measure.',
            'A number without a fixed definition, source and period is a guess: one week counts it differently from the next. Only when everyone measures the same does a difference mean something.',
          ],
          simpler: [
            'Think of a runner who says they want to get faster. Without a target time and date they never know whether it worked. With a goal they can check on a fixed day whether they made it.',
            'Think of two people comparing their height, one with shoes and one without, on another day. Their difference says nothing. Measuring only works if you measure the same way every time: the same instrument, the same moment.',
          ],
          ask: ['r0'],
        },
        {
          id: 'analyse',
          title: 'Analysing and improving',
          teach: [
            'Analyse: you look for where the loss is. A simple way is to count where the work waits. For the quote, of the 6 days, 4 go on waiting for the technical check by one engineer.',
            'Improve: you test a solution on a small scale and measure whether the number moves. Quotes for repeat parts go through without that check; a three-week test gives 3.4 days on average. Only then do you roll it out widely.',
          ],
          why: [
            'Loss is seldom where the gut feeling looks for it. Counting where the work waits shows which step takes the most time, and that step you tackle first.',
            'A solution on a small scale costs little if it does not work. The number shows whether it does anything, before you invest heavily.',
          ],
          simpler: [
            'Think of a traffic jam on the motorway. You do not solve it by everyone driving faster, but by looking at where the traffic stands still. First find where the work waits, only then intervene.',
            'Think of a test ride on a new bike. You ride a lap before you buy it and notice whether you like it better. A test on a small scale is that lap: cheap, quick, and the number tells you whether the approach really helps.',
          ],
          ask: ['r4'],
        },
        {
          id: 'control',
          title: 'Control',
          teach: [
            'Control: you make sure it keeps working, with an owner, a fixed measurement and agreements in daily work. For the quote: a weekly chart, the sales assistant as owner and a check after eight weeks.\n\nThe last phase is often skipped. Then the result slips back as soon as the attention is gone.',
          ],
          why: [
            'A change that nobody owns and nobody measures fades by itself: people fall back into old habits as soon as nobody looks. An owner and a fixed measurement keep the attention there.',
          ],
          simpler: [
            'Think of a new exercise routine. Without a fixed day, a buddy and a logbook it stops after a few weeks. Control is that fixed moment, that buddy and that logbook, but for an improvement in a company.',
          ],
          pictures: [
            {
              id: 'pm.approach.dmaic.flow',
              alt: 'Flow of the five DMAIC phases, each with the result the next phase needs.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'gate',
          title: 'The tollgate',
          teach: [
            'At the end of each phase there is a tollgate review: a short decision moment with the sponsor. Is what we have right, and do we continue? That way you stop in time if the problem proves smaller or the data is missing.\n\nIt is not an exam but a conversation: what do we know now, what is the number, what is the next step?',
          ],
          why: [
            'An early stop costs little, a late stop a lot. A fixed moment to look prevents the project from running on out of habit while the assumption it began with no longer holds.',
          ],
          simpler: [
            'Think of a stop on a long car journey. You look at the map, check the fuel and decide whether to follow the route or take a detour. A tollgate is such a stop for the project.',
          ],
          ask: ['r5'],
        },
        {
          id: 'size',
          model: { id: 'pm.approach.dmaic.size', after: 0 },
          title: 'Which improvement route fits',
          teach: [
            'Which improvement route fits which size? As a rule of thumb: an A3 (an improvement report on one sheet) for one owner who tackles one problem in a few weeks. A kaizen event for one area in a few days, often three to five, with the people who do the work. DMAIC for an improvement project with a fixed structure over several months, with or without Six Sigma statistics.',
          ],
          why: [
            'Structure costs time. The smaller the problem and the shorter the road, the lighter the structure may be. A big problem with many people involved needs a heavier structure to hold together.',
          ],
          simpler: [
            'Think of tidying a room, a garage and a whole house. A room you do in an afternoon on your own, a garage with the family over a weekend, a whole house you plan over months with a list. The improvement route grows with the job.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “We know what the problem is, let us just start on the solution.”',
      recall: [
        {
          q: 'A team wants to send quotes faster. The Measure phase is almost done, and then the sponsor decides whether the team may go on. What must the team show?',
          options: [
            'A list of causes why quotes take so long',
            'A goal in numbers, and what does and does not belong to the project',
            'A small trial which shows that quotes can go faster',
            'How long a quote takes now, with a fixed definition, source and period',
          ],
          answer: 'How long a quote takes now, with a fixed definition, source and period',
          why: 'The Measure phase delivers the starting figure, the baseline. Without it you cannot say later whether things improved. The causes come in Analyse, the trial in Improve, and the goal was already set after Define.',
        },
        {
          q: 'A team now makes a quote in 3.4 days instead of 6. The team leader says: “It works, so we can skip the last phase, control.” What is that phase still needed for?',
          hint: 'Test each answer against the words “it works”: what do those words leave open?',
          options: [
            'To arrange an owner and a fixed measurement, or the gain slips away',
            'To test the solution longer, since three weeks do not prove much',
            'To bring the quote time down even more, for example to 3 days',
            'To let the sponsor take another decision about the budget',
          ],
          answer: 'To arrange an owner and a fixed measurement, or the gain slips away',
          why: 'After a project, attention moves to something else and the old way of working often creeps back. So in the control phase you agree who keeps following the figure and what they do when it rises. Testing is part of improving itself, and getting even faster is a new goal.',
        },
        {
          q: 'A team counts where purchase orders wait and finds that most of the time goes on one manager’s signature. Which next step fits?',
          options: [
            'Let one department’s small orders skip it for a few weeks and count again',
            'Scrap the signature for the whole company, as the count already proves it',
            'Let a deputy sign small orders and roll that out company-wide at once',
            'Carry on counting for some months until the cause is beyond any doubt',
          ],
          answer: 'Let one department’s small orders skip it for a few weeks and count again',
          why: 'In Improve you test a solution on a small scale and measure whether the number moves; only then do you roll it out widely. Dropping the signature at once, adding a signer everywhere or counting on for months skips that test.',
          hint: 'Think about which phase comes after finding where the work waits.',
        },
        {
          q: 'A manager wants one department to improve something within a single working week, together with the people who work there. Which way of improving fits?',
          options: [
            'A DMAIC project: five phases, starting with weeks of measuring',
            'An A3: one person works it out on one sheet in a few weeks',
            'A PRINCE2 project: a steering group decides after a phase',
            'A kaizen event: the whole team makes changes for three days',
          ],
          answer: 'A kaizen event: the whole team makes changes for three days',
          why: 'A kaizen event is short and you do it with the team, so it fits into a working week. DMAIC and an A3 are better when you still have to find the cause: that takes weeks or months. PRINCE2 is for large projects with a steering group.',
        },
        {
          q: 'A team takes 6 working days on average over a quote. You want to know where those days go, before you change anything. How do you approach that?',
          options: [
            'You ask the team to work a bit faster for one month and see what changes',
            'You try out a new system on the whole flow of quotes',
            'You count for a number of quotes how long they wait at each step',
            'You make a chart that shows per week how fast quotes go',
          ],
          answer: 'You count for a number of quotes how long they wait at each step',
          why: 'A quote of 6 days is just a few hours of work. The rest of the time it lies still, and by counting you see at which step. A weekly chart shows that it takes long, not where. You try out a system once you know the cause.',
        },
        {
          kind: 'all',
          q: 'A phase of your improvement project is finished. The team and the sponsor discuss how to go on. Which questions belong in that conversation? Select all that apply.',
          options: [
            'Who made mistakes in this phase?',
            'What do we know now, and which number shows it?',
            'Do we continue, or do we stop?',
            'What is the next step?',
          ],
          answers: [
            'What do we know now, and which number shows it?',
            'Do we continue, or do we stop?',
            'What is the next step?',
          ],
          why: 'Such a conversation is called a tollgate. It is about what you know, whether you go on and what the next step is. It is not an exam in which you judge someone.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A team made sure that quotes went out faster. Which work belonged to which phase?',
          pairs: [
            ['Define', 'Choose a goal: 80% of quotes within 3 working days'],
            ['Measure', 'Count how long forty quotes took'],
            ['Analyse', 'Look for where a quote is left waiting'],
            ['Control', 'Keep a chart every week, with one owner'],
          ],
          why: 'The goal says when it is good enough. The count shows how far you are from it, and the search for waiting shows where there is something to gain. The chart with an owner comes last: it has to show whether the result slips back.',
        },
      ],
      situation: {
        scene: 'You are at a supplier. The sales manager says: “We know the technical check is the problem. Just add a second engineer.” You have no measurement yet.',
        ask: 'What do you say?',
        model: '“You may be right, and then this is quickly solved. I first want to count for four weeks where quotes wait, otherwise we pay an engineer for a guess. If it really is the check, you have the evidence and the budget case. If it is something else, we have filled an expensive hole.”',
        rubric: [
          'Takes the manager’s intuition seriously',
          'Asks for a short measurement before the solution',
          'Names the risk of an expensive guess',
        ],
        pushback: {
          lines: [
            '“Four weeks of measuring? That is a month in which the client keeps complaining.”',
            '“I have years of experience, I know where it is.”',
          ],
          model: '“I understand, and your experience helps me measure in a focused way. If we count the waiting time per step, we have a first picture after two weeks. If it is the check, the solution starts with evidence. Until then you can give the client a date you stand behind.”',
          rubric: ['Acknowledges the client’s pressure', 'Uses the manager’s experience', 'Offers a shorter first measurement'],
        },
      },
      sayIt: 'Explain in 60 seconds what each DMAIC phase delivers and why you do not start on a solution at once.',
      terms: [
        {
          term: 'Project charter',
          def: 'The short agreement at the start of DMAIC on problem, goal in numbers, scope, team and date.',
        },
        {
          term: 'Baseline',
          def: 'The measured performance before the change, with a fixed definition, source and period.',
        },
        {
          term: 'Tollgate review',
          def: 'A short decision moment at the end of a phase: is it right and do we go on?',
        },
        {
          term: 'Control',
          def: 'Making sure an improvement keeps working, with an owner, a fixed measurement and agreements in daily work.',
        },
      ],
    },
    {
      id: 'pm.approach.choose',
      gist: 'Choose the method with five questions about solution, requirements, data, team and contract; often a hybrid form is the answer.',
      title: 'Choosing the method for this project',
      pre: [
        {
          q: 'A grid operator wants an app in which fitters plan their work. The fitters do not really know yet what they need. You have a fixed team, and the contract leaves open what exactly is made. Which approach fits?',
          options: [
            'First make a complete design, have it approved and then build it',
            'Short rounds, in which fitters keep trying something that works',
            'First an approved design, and short rounds once the building starts',
            'First measure for four weeks how the fitters plan their work today',
          ],
          answer: 'Short rounds, in which fitters keep trying something that works',
          why: 'People who do not know yet what they want find out when they have something in their hands. In short rounds you can then adjust, and this contract allows it. An approved design fixes choices that the fitters could not make yet.',
        },
      ],
      parts: [
        {
          id: 'five',
          model: { id: 'pm.approach.choose.five', after: 1 },
          title: 'Five questions first',
          teach: [
            'A grid operator wants an app for planning fitters. The users do not know exactly what they need, the team is fixed and the contract is a framework agreement without a fixed scope. Which approach fits? Five questions decide that, the selection criteria. How clear is the solution? How clear are the requirements? Is there data about the problem? Is the team fixed or borrowed, so partly available? What does the contract fix, such as scope and price?',
            'DMAIC stays the backbone of the route. The choice is about how you work inside the Improve phase: predictive, in sprints or hybrid. Ask the five questions to the sponsor and the team, and write down the answers.',
          ],
          why: [
            'A method is an answer to a kind of uncertainty. The five questions measure that uncertainty: what do you already know about the solution, the requirements, the data, the team and the contract? Only then can you choose.',
            'The phases of DMAIC are questions, not a way of working. How you build or test the solution can be done in several ways, and that choice depends on what you know.',
          ],
          simpler: [
            'Think of a family doctor who asks questions before they choose a treatment: since when, where, how bad. Five questions about the project do the same: they show what you know and what is still unclear, and then you choose the approach.',
            'Think of a fixed route to a holiday destination. You pass the same places, but whether you drive, fly or take the train depends on the weather and the luggage. DMAIC is the route, the method the means of transport on the last stretch.',
          ],
          ask: ['r3'],
        },
        {
          id: 'read',
          title: 'Reading the answers',
          teach: [
            'Read the answers together. An unclear solution and requirements that still move point to short rounds (agile). A known solution, fixed requirements and a fixed contract point to predictive. An improvement project with a number you can measure points to DMAIC; with plenty of data, Six Sigma statistics come in.',
            'One owner, one area and a few weeks point to an A3 or kaizen event. An A3 is an improvement report on one sheet, a kaizen event a team that improves an area in a few days. A borrowed team asks for few fixed meetings and clear weekly agreements.',
          ],
          why: [
            'Each answer says something about how much you already know. If you know little, trying quickly and adjusting pays. If you know a lot, thinking it through first pays, because adjusting then only costs money.',
            'A small problem with one owner does not need a big structure. And whoever is only partly available cannot sit at the table every day, so you work with fixed weekly agreements.',
          ],
          simpler: [
            'Think of choosing a route. If you know the road, you follow the map. If you do not, you drive a bit and look again. Whoever knows a lot plans in advance; whoever knows little tries and adjusts.',
            'Think of a neighbourhood action. One resident with a small job tackles it alone, and a group of volunteers who can only come on Saturday agrees on a fixed hour. The set-up fits who is there and how big the job is.',
          ],
          pictures: [
            {
              id: 'pm.approach.choose.map',
              alt: 'Table linking answers to the five selection questions to the approach they point to.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'hybrid',
          model: { id: 'pm.approach.choose.hybrid', after: 0 },
          title: 'Hybrid, not a compromise',
          teach: [
            'Often the answer is a hybrid form. Say a manufacturer builds hardware with fixed deliveries from suppliers, but the software around it is not yet thought out. For the hardware you plan up front, for the software you work in short rounds. Another example is a DMAIC project with a kaizen event in the Improve phase.\n\nHybrid is not a half-hearted compromise. You give each part the approach that fits that part, and you make clear where the boundary runs.',
          ],
          why: [
            'A project consists of parts that differ in what you know. One approach for everything makes one part too tight or too loose, so you adapt the approach per part.',
          ],
          simpler: [
            'Think of a renovation where the walls are put up from a drawing, but the furnishing you decide as you go. For one part you use the blueprint, for the other you try out furniture. You choose per part and you know where the boundary is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'imposed',
          title: 'When the client has chosen',
          teach: [
            'The exception: the client has already chosen the method, an imposed method. Do not fight it. Ask what is fixed, such as gates and templates, and what is free, namely how the team works within the frame.',
          ],
          why: [
            'A client has reasons for its method: reporting, audit, comparability. You gain nothing by fighting that, but there is usually room within the frame, and whoever finds it keeps trust and still moves.',
          ],
          simpler: [
            'Think of a house in a neighbourhood with rules on the colour of the front. You do not fight over the colour, you ask what the rules are, and within them you lay out the garden as you like.',
          ],
          ask: ['r2'],
        },
        {
          id: 'people',
          title: 'The people side',
          teach: [
            'The best method is the one that sponsor and team stick to. A predictive approach that nobody follows is worse than a light approach that is used.\n\nA sharp question to yourself: “Which two answers to the five questions weigh most here, and what would change my mind?” That way you can also explain your choice to a critical sponsor.',
          ],
          why: [
            'A method only works through behaviour: people who follow it. What people do not use delivers nothing, however well it was designed.',
          ],
          simpler: [
            'Think of a ten-page diet plan that nobody keeps up, against a simple rule that does work. The simple rule wins. A method only counts if the people who work with it really use it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Three cases, three choices',
          example: {
            kind: 'faded',
            text: 'Three cases at three clients.\n\n1. A grid operator wants an app for planning fitters. Users do not know exactly what they want, the team is fixed, the contract is a framework agreement without a fixed scope.\n2. A manufacturer replaces a conveyor belt to a fixed design, with a fixed price and a fixed end date.\n3. A factory has had 8% scrap on a line for a year; the machine logs data every second.',
            ask: 'Which family do you choose per case, and on which two answers do you base it?',
            reveal: '1. Short rounds (agile): an unknown solution and requirements that still move, and a contract without a fixed scope allows it. 2. Predictive: a known solution and a fixed contract; but short rounds for the fine-tuning and the training of operators, so lightly hybrid. 3. DMAIC: a recurring problem with plenty of data; a kaizen event can sit in the Improve phase. For each case you write down the two heaviest answers and what would make you change.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “We always do the same thing, so this project too.”',
      recall: [
        {
          q: 'You choose how to approach a project: make the whole plan up front, or work in short rounds and learn on the way. In which situation do you make the plan up front?',
          options: [
            'The solution is known, the requirements are fixed and so is the contract',
            'The solution is known, the requirements still change and the team is borrowed',
            'The solution is unknown, there is plenty of data and the team is fixed',
            'The solution is known, the requirements are fixed, but the contract is still open',
          ],
          answer: 'The solution is known, the requirements are fixed and so is the contract',
          why: 'When there is little left to learn and almost everything is fixed, a plan up front pays. That is called predictive working. If the requirements still change, or the contract is open, such a plan is soon out of date.',
        },
        {
          q: 'For a new machine the parts are fixed, but much about the software is still unclear. You plan the build up front and make the software in short rounds. The sponsor calls that half-hearted. What do you answer?',
          options: [
            'Mixing two approaches is cheaper than choosing one',
            'Each part gets the approach that fits it, with a clear boundary',
            'We sit between the two approaches, so that the risk is shared fairly',
            'We fix the milestones and leave the rest to the team',
          ],
          answer: 'Each part gets the approach that fits it, with a clear boundary',
          why: 'Mixing (hybrid working) is not looking for the middle. You choose what fits per part: a plan up front for what is fixed, short rounds for what you still have to discover. It is not automatically cheaper, and with loose milestones the team still has no approach.',
        },
        {
          kind: 'best',
          q: 'A client requires PRINCE2, a project method with fixed stages and forms. Your team wants to show something often and then adjust. What is the best first question to the client?',
          options: [
            '“Would you use another method for this project?”',
            '“Which parts of the method do you really use, and which can go?”',
            '“What in the method is fixed for you, and what may our team decide?”',
            '“Who introduced the method here, and why?”',
          ],
          answer: '“What in the method is fixed for you, and what may our team decide?”',
          close: '“Which parts of the method do you really use, and which can go?”',
          why: 'You hear at once how much room you have, and the client does not have to give anything up. Often the stages are fixed, but not how you work within a stage. Asking what can go is better when the client says themselves that they follow the method loosely.',
        },
        {
          q: 'You have to choose how to approach a project: with a plan up front, or in short rounds. The sponsor wants to know what you look at. Which question should not count?',
          options: [
            'How clear are the requirements at this moment?',
            'Is the team fixed, or borrowed from other departments?',
            'Which way of working do you know best yourself?',
            'What does the contract fix about work and price?',
          ],
          answer: 'Which way of working do you know best yourself?',
          why: 'The approach follows from the project, not from what you know best. You look at five things: is the solution known, are the requirements clear, is there data, is the team fixed and what does the contract say.',
        },
        {
          q: 'A sponsor finds the approach you propose too light for a ten-week project. What is your strongest argument?',
          options: [
            'A heavier approach gives the sponsor more chances to steer',
            'A light approach people use works better than a heavy one they ignore',
            'A light approach is cheaper, and cost counts for more than the result',
            'A light approach fits a small team, even if the sponsor thinks otherwise',
          ],
          answer: 'A light approach people use works better than a heavy one they ignore',
          why: 'If the team has to fill in three forms every week, it stops doing so after a month. One page that everyone keeps up to date helps the sponsor more. Just “cheaper” doesn’t convince, because he wants to know whether the project will succeed.',
        },
        {
          kind: 'match',
          q: 'Three projects each need a different approach. Which approach fits which project?',
          pairs: [
            ['Making an app when the fitters do not know yet what they want', 'Short rounds with regular feedback (agile)'],
            ['Building a conveyor belt with a fixed design and a fixed price', 'Plan up front and then carry it out (predictive)'],
            ['Improving a line that has had 8% scrap for a year, with plenty of data', 'Measure and look for the cause (DMAIC)'],
          ],
          why: 'If nobody knows yet what it should become, you learn in short rounds. If everything is fixed, you make a plan up front. And with a measurable problem and plenty of data you look for the cause first.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'You choose the approach for a new project. Which signals argue for working in short rounds, rather than a plan up front? Select all that apply.',
          options: ['The solution is already known', 'It is still unclear what the solution will be', 'The contract fixes the work and the price', 'The requirements still change', 'The team is borrowed from other departments'],
          answers: ['It is still unclear what the solution will be', 'The requirements still change'],
          why: 'In short rounds you learn on the way. That helps when the solution or the requirements are not fixed yet. If the solution is known and the contract is fixed, a plan up front pays. A borrowed team has little time for many short meetings.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The sponsor says: “We do everything with Six Sigma, so this project too.” It concerns a new ordering portal for customers, and nobody knows what it should look like.',
        ask: 'What do you say?',
        model: '“Six Sigma is strong when we have a recurring problem with data. Here we do not yet know what customers want to see, so I suggest we do short rounds with a few customers. For your reporting I link that to the fixed phases, so your own language stays correct. That way you can explain it to the board.”',
        rubric: [
          'Values the client’s method',
          'Explains why this situation asks for another approach',
          'Links it to the client’s language',
        ],
        pushback: {
          lines: [
            '“My colleagues will no longer understand what we are doing.”',
            '“An exception for you, and tomorrow everybody wants one.”',
          ],
          model: '“Then we keep your concepts, such as phase and final report, and fill them with short rounds. It is not an exception but a rule with a condition: where the solution is unknown, we work in rounds. I will write down when that applies, so everybody can use it.”',
          rubric: [
            'Keeps the client’s words',
            'Turns the exception into a rule with a condition',
            'Offers something on paper',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you choose the method for a project with five questions.',
      terms: [
        {
          term: 'Selection criteria',
          def: 'The questions with which you decide which approach fits a project, such as clarity of solution and requirements.',
        },
        {
          term: 'Hybrid form',
          def: 'A combination of approaches in which each part of the project gets the way of working that fits it.',
        },
        {
          term: 'Imposed method',
          def: 'A method the client has already chosen and that you must follow.',
        },
      ],
    },
    {
      id: 'pm.approach.translate',
      gist: 'Translate between methods without losing the core, tailor openly, and expose method theatre by asking which decision a document made.',
      title: 'Working in the client’s method',
      pre: [
        {
          q: 'A client wants a project with fixed stages and an approval after each stage (PRINCE2). But the operators must often be able to try something out in between. What is a good first reaction?',
          options: [
            'Ask what is mandatory, and propose short rounds within the stages',
            'Run the short rounds as a project of their own next to the client’s',
            'Follow the stages and keep the operators’ reactions until the end',
            'Explain why PRINCE2 does not fit and propose a lighter method',
          ],
          answer: 'Ask what is mandatory, and propose short rounds within the stages',
          why: 'The client gets its stages and approvals, and you hear in time what the operators think. If you keep their reactions, everything has been built by the time it turns out to be wrong. Two projects side by side soon go their own ways.',
        },
      ],
      parts: [
        {
          id: 'language',
          title: 'Translating between methods',
          teach: [
            'A factory asks for a “PRINCE2 project” to improve the shift handover, but the operators must help think along every two weeks. That seems to clash. Often it is a language problem: “we do PRINCE2” or “we do agile” is a language and a set of templates.',
            'Your job is translating between methods without losing the core: a client’s status report is a sprint overview in other words, a phase is a series of rounds with a decision at the end. Use their words; a set of terms of your own costs you trust.',
          ],
          why: [
            'Methods rest on the same basis: planning work, doing it, checking it and deciding. They give it different names, so they seem to clash while the content matches.',
            'People trust whoever uses their words. A set of your own terms makes the client translate, which costs effort and makes you the outsider.',
          ],
          simpler: [
            'Think of two people talking about the same dish, one in Dutch and the other in French. They seem to disagree, but they mean the same. A method is often another language for the same things.',
            'Think of a guest in a foreign country who learns the local words for bread and bus. They get help faster than someone who keeps speaking their own language. Likewise, you use the client’s terms while you know what is behind them.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tailor',
          title: 'Tailoring openly',
          teach: [
            'Tailor the method openly. PMI, the organisation behind the PMBOK Guide, builds it on principles and performance domains and offers processes only as a guide to adapt. PeopleCert, the owner of PRINCE2, puts more emphasis in the latest version on tailoring, people and sustainability.\n\nSo you can say: “The framework itself asks for adjustment to this project.” That is a stronger argument than “I would rather do it differently”.',
          ],
          why: [
            'A method that itself asks for adjustment gives you an argument that does not come from you. That takes personal preference out of the discussion and shows that you take the method seriously.',
          ],
          simpler: [
            'Think of a recipe that itself says: taste and adjust the herbs to your liking. Whoever then changes the salt and pepper follows the recipe. Likewise a method book itself asks for adjustment: whoever adjusts follows the intention.',
          ],
          ask: ['r3'],
        },
        {
          id: 'theatre',
          model: { id: 'pm.approach.translate.theatre', after: 1 },
          title: 'Spotting method theatre',
          teach: [
            'Watch for method theatre: templates are filled in, gates are passed, but no decisions are made. Signs: the status report never changes, every gate is approved without discussion, nobody reads the risk list, and the real decisions are made outside the meeting.',
            'A test question for every document: “Which decision did this make or prevent?” If there is no answer, it is theatre.',
          ],
          why: [
            'A document exists to make a decision possible. If nobody reacts to it, the form has come loose from the reason and it only costs time.',
            'The question forces every document to be defended with a consequence. A document that made or prevented no decision might as well not have existed.',
          ],
          simpler: [
            'Think of a fire drill where everyone fills in the form but nobody takes the exit. The tick is there, the purpose is gone. That is how method theatre works: everything looks in order, but nothing is decided.',
            'Think of an attic full of boxes. For each box you ask: did I use this in the past year? A document that fed no decision is such a box you might as well throw away.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'pmo',
          title: 'The PMO reads you too',
          teach: [
            'A PMO (project management office, the client department that supports and checks projects) that asks for certificates shows how you are assessed: also on language and compliance, not only on results. That is no insult, it is information. Show your craft in their words and show results alongside.\n\nWhoever sees certificates as proof of behaviour is mistaken; whoever ignores them misses how the organisation reads you.',
          ],
          why: [
            'An organisation that has to assess many people cannot look over everyone’s shoulder. It therefore relies on what is visible and checkable: language, papers and compliance. That says something about its way of working, not about your quality.',
          ],
          simpler: [
            'Think of a job application where the employer asks for your diplomas. That does not mean they distrust you: that is how they read you. You show your diplomas in their terms and then you show what you can do.',
          ],
          ask: ['r2'],
        },
        {
          id: 'experts',
          title: 'Purists and practitioners',
          teach: [
            'What experts discuss: purists say that a mixed approach is no longer real PRINCE2. Practitioners ask what the sponsor and the auditor (someone who checks that the project was done according to the rules) need to be able to explain and defend the project.\n\nA sharp question: “If an auditor looks at this project in a year, which decisions and evidence do I want to be able to show?” That tells you how much of the method you need.',
          ],
          why: [
            'A method serves a purpose: making the project succeed and be accountable. The purist asks whether it is still the method, the practitioner whether the goal is reached. The question about the auditor connects the two.',
          ],
          simpler: [
            'Think of a recipe for a traditional stew. One person says: stick to the recipe, otherwise it is not that stew. The other asks: does it taste good, and can we explain what is in it? For a project the second question weighs more, especially if someone checks later.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'PRINCE2 with short rounds',
          example: {
            kind: 'faded',
            text: 'A factory asks for a “PRINCE2 project” to improve the shift handover on four lines. The operators have to see and think along with the new handover every two weeks. The PMO demands an end stage report and a highlight report (a short status message) per phase.',
            ask: 'How do you comply with the client’s method and keep the short rounds?',
            reveal: 'Make each phase a series of two-week rounds: the phase keeps the PMO’s gate, the rounds are the work packages inside it (small pieces of work with a result of their own). The highlight report is the summary of the last round with what the operators saw and said. The end stage report shows which decisions the rounds fed. Use their terms, present the operators as a user group and ask the PMO whether they accept a one-page template for the rounds. That way the method is followed and the feedback kept.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What you hear in projects: “We filled in all templates and passed all gates, so the project is healthy.”',
      recall: [
        {
          q: 'In a project the forms are filled in and the stages approved. Yet the status report has said the same for months, and nobody reads the risk register. What is going on?',
          options: [
            'It is going well: the forms and the approvals are in order',
            'The project stays within the agreements, so nothing needs adjusting',
            'The paperwork is kept up, but nobody uses it to take a decision',
            'The project office asks for too few forms for this project',
          ],
          answer: 'The paperwork is kept up, but nobody uses it to take a decision',
          why: 'Something always changes in a project. If the report stays the same for months, someone fills it in because they have to. That is called method theatre. Problems are then noticed when it is too late. Adding a form does not solve that.',
        },
        {
          lintOk: 'Goedkeuren, lezen en uren zijn echte vragen over een document; de vraag laat zien waarom ze hier tekortschieten.',
          q: 'A project team makes twelve documents a month. They are filled in neatly, read and approved. Still you think some of them achieve nothing. Which question shows that for each document?',
          options: [
            'Who approved it, and on which date?',
            'Who has read it, and how thoroughly?',
            'Who wrote it, and how many hours did that take?',
            'Who decided something because of it, and what was it?',
          ],
          answer: 'Who decided something because of it, and what was it?',
          why: 'A document is there to help a decision. If nobody can name such a decision, it can probably go. The hours show what it costs, but not whether it achieves anything: an expensive document may be worth it. Paper without decisions is also called method theatre.',
        },
        {
          kind: 'best',
          q: 'The project office of your new client asks about your certificates. You have none in their method, but good results at two factories. Next week they read your first report. What is the best way to win their trust?',
          options: [
            'Put the results at those two factories at the front of the report',
            'Sign up for their certificate and mention that in the report',
            'Write the report in the words and structure of their method',
            'Ask the sponsor to explain your experience to the project office',
          ],
          answer: 'Write the report in the words and structure of their method',
          close: 'Put the results at those two factories at the front of the report',
          why: 'Their question tells you that they also look at language and rules. A report in their words shows at once that you know their way. Your results are still needed, and win with a director who only wants the outcome. A certificate takes longer than a week.',
        },
        {
          q: 'A client works with the project method PRINCE2. You made it shorter for a small project. The project office says: “This is no longer real PRINCE2.” What is your strongest argument?',
          options: [
            '“The sponsor has already approved this short PRINCE2.”',
            '“Full PRINCE2 costs more time here than it brings in.”',
            '“Another client works with a short PRINCE2 as well.”',
            '“Fitting it to the project is itself a rule of PRINCE2.”',
          ],
          answer: '“Fitting it to the project is itself a rule of PRINCE2.”',
          why: 'The project office trusts the method, so show what it says itself: fit it to the size of the project. That is what PeopleCert, the owner of PRINCE2, writes. That the sponsor agrees or that it saves time is true as well, but then the office can still say that it is not PRINCE2.',
        },
        {
          q: 'A client decides after each three-month phase whether a project goes on. Management meets once a quarter. Your team works in rounds of two weeks, because the operators often need to adjust things. How do you combine the two?',
          options: [
            'Ask management to decide after a round of two weeks',
            'Turn the phase into one long round that ends at the decision',
            'Let the rounds run until it is finished, then ask for a decision',
            'Do a number of rounds in the phase, then ask for a decision',
          ],
          answer: 'Do a number of rounds in the phase, then ask for a decision',
          why: 'This way the operators adjust every two weeks and management keeps its moment to decide. Deciding more often only suits a management that has time for it. With one long round you only hear after months whether it is right.',
        },
        {
          q: 'You lead a small project in a client’s project method and do not want to make needless paper. In a year an auditor comes, who knows nobody on the team. Which question helps you choose which documents to make?',
          options: [
            'Which documents does the method prescribe for a large project?',
            'Which documents does the steering group like to read now?',
            'Which documents did this client’s previous project make?',
            'Which decisions must an outsider be able to follow then?',
          ],
          answer: 'Which decisions must an outsider be able to follow then?',
          why: 'An auditor wants to see who decided what and what it was based on. What you need for that, you make; the rest can go. The steering group likes something short and was there itself: for them that is enough, for an outsider it is not.',
        },
        {
          kind: 'all',
          q: 'A client works with PRINCE2, a method with fixed phases and reports. Your team works in rounds of two weeks. How do you bring the two together? Select all that apply.',
          options: [
            'A phase consists of a series of two-week rounds',
            'The phases no longer need approval by the project office',
            'The progress report sums up the latest round',
            'The end report of a phase shows which decisions the rounds led to',
            'The reports use words the team makes up itself',
          ],
          answers: [
            'A phase consists of a series of two-week rounds',
            'The progress report sums up the latest round',
            'The end report of a phase shows which decisions the rounds led to',
          ],
          why: 'You keep the client’s phases, approvals and reports, in the client’s words. Inside a phase your team works in rounds. In PRINCE2 the progress report is called a highlight report.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Your team works in rounds of two weeks. The client works with fixed phases and reports. What is each of the client’s things in your way of working?',
          pairs: [
            ['The status report', 'An overview of the latest round'],
            ['A phase', 'A series of rounds with a decision at the end'],
            ['A document nobody reacts to', 'Paper for show (method theatre)'],
          ],
          why: 'Much of the client’s way you already know under another name: a status report is an overview of your round, a phase is a series of rounds. A document nobody reads and that leads to no decision has no counterpart. Ask whether it can go.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The PMO wants you to set up an improvement project according to PRINCE2. The team prefers to work in short rounds. A fellow consultant says: “Just do what you want, they do not check anyway.”',
        ask: 'What do you do?',
        model: '“I do not pretend. I go to the PMO and show how the rounds fit within their stages, in their own words. That way they get their gates and reports, and the team keeps the short feedback. If they do not accept something, I know before it becomes a problem.”',
        rubric: [
          'Rejects secretly working around it',
          'Places the rounds within the client’s stages',
          'Gets the PMO’s agreement up front',
        ],
        pushback: {
          lines: [
            '“You are making it needlessly complicated. Do it like everybody else.”',
            '“If the PMO discovers we deviate, we are in trouble.”',
          ],
          model: '“That is exactly why I tell them myself. Deviating openly with their permission is safe, deviating in secret is not. And it is not more complicated: the gates stay, the reports stay, only the work in between happens in rounds. I will put one A4 in front of them.”',
          rubric: [
            'Chooses openness over working around',
            'Shows that the core of the method stays standing',
            'Makes the next step small and concrete',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you work in a client’s method while keeping the core of your approach.',
      terms: [
        {
          term: 'Method theatre',
          def: 'Templates and gates are completed without any decisions being taken.',
        },
        {
          term: 'Translating between methods',
          def: 'Expressing your approach in the words and forms of the client’s method without losing the core.',
        },
        {
          term: 'Principles',
          def: 'The basic rules a framework such as the PMBOK Guide rests on; processes and templates follow from them.',
        },
      ],
    },
    {
      id: 'pm.approach.toolfamilies',
      gist: 'A tool is worth it when it returns more than it costs; think in tool families per kind of work and pick the smallest set.',
      title: 'Tool families and when a tool pays off',
      pre: [
        {
          q: 'A project team of five keeps its task list in Excel and mails round a new version every week. What is the first sign that a tool would pay off?',
          options: [
            'Two people have improved the same version and nobody knows which one counts',
            'The list has grown beyond ten lines and is less pleasant to read',
            'The sponsor wants a nicer overview of the task list for the steering group',
            'A colleague recommends a well-known brand and finds the Excel version outdated',
          ],
          answer: 'Two people have improved the same version and nobody knows which one counts',
          why: 'Version chaos and double work are the real costs of a spreadsheet. Length, looks and a brand say nothing about what the tool returns.',
        },
      ],
      parts: [
        {
          id: 'pays',
          title: 'When a tool pays off',
          teach: [
            'Say five people keep the task list in Excel and email a new version every week. Two improve the same version and nobody knows which. Now a tool starts to pay off: a tool is worth it when it delivers more than it costs.\n\nA spreadsheet is enough as long as you keep a list with one or two people. It gets hard once tasks depend on each other, many people update at once, or you must be able to show afterwards who did what and when (an audit trail).',
          ],
          why: [
            'A spreadsheet is a loose file: every edit makes a new version. With one or two people that stays manageable, but with more people or dependent tasks the versions drift apart quickly.',
          ],
          simpler: [
            'Think of a shopping list on the fridge. With two people, pen and paper works fine. With ten housemates adding things at the same time, you argue over what is already on it, and then a shared app pays off.',
          ],
          ask: ['r0'],
        },
        {
          id: 'families',
          title: 'Seven tool families',
          teach: [
            'Think in terms of a tool family: one kind of tool for one kind of work. Spreadsheet, for example Excel: lists and calculations. Scheduling tool, for example Microsoft Project or Smartsheet: tasks with dependencies and dates. Task board, for example Planner or Trello: cards in columns for who does what.\n\nThe names are examples, not a recommendation.',
            'Backlog: an ordered list of work still to be done, for example in Jira or Azure DevOps Boards. Documentation and knowledge: SharePoint, Teams, Loop or Confluence for decisions and agreements. Whiteboard: a digital board for sessions, for example Miro or Mural. Reporting: Power BI shows figures that come from other systems.',
          ],
          why: [
            'Each kind of work has a different shape: a list calculates, a schedule guards dependencies, a board shows who does what. A tool built for one shape is clumsy for the others.',
            'A backlog must stay ordered, decisions must be findable, a session needs room to draw together and figures come from other sources. Each need asks for a different build.',
          ],
          simpler: [
            'Think of a kitchen drawer. A knife cuts, a whisk beats, scissors snip herbs. You can try everything with one knife, but each kind of job goes faster with the tool made for it. Tool families are those drawers.',
            'Think of a hardware shop with sections for paint, wood and electrics. You do not look for a brand first but for the section that fits your job. The families are those sections, and the brands sit on the shelves.',
          ],
          pictures: [
            {
              id: 'pm.approach.toolfamilies.map',
              alt: 'Table of the seven tool families, the kind of work each does and example tools.',
            },
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'brands',
          title: 'Families, not brands',
          teach: [
            'Why families and not brands? Products change names, merge and disappear; the work they do stays. Whoever knows the family can place any new tool in a minute: what is its job, who enters data, who reads along?\n\nThat also lets you quickly see, at a client who uses something quite different, what the thing does for the project.',
            'Tools serve every phase of the route. A board helps in each phase, a spreadsheet or Power BI shows the baseline in Measure, and you only need a statistics package if the project calls for Six Sigma statistics.',
          ],
          why: [
            'A product is packaging, the work is the content. Packaging changes with takeovers and new names, while the question who fills it in and who reads along stays the same.',
            'Each phase asks for a different kind of work: recording, measuring, searching, testing, securing. The tool follows that work, not the other way round, so the same family returns in more than one phase.',
          ],
          simpler: [
            'Think of a delivery service. The company may change its name or be taken over, but you still ask what is brought, who accepts it and who opens it. Whoever knows those questions can place any new courier at once.',
            'Think of a building site. Groundwork, walls and roof are different phases, but the same spirit level and hammer come back in each of them. The builder picks a tool by the kind of work, not by the phase.',
          ],
          ask: ['r3'],
        },
        {
          id: 'human',
          title: 'People side and sharp question',
          teach: [
            'Every extra tool is an extra place to keep up to date, and people only fill in what gives them something back. Choose the smallest set that carries the work.\n\nA sharp question before you propose a tool: “Which two things get better because of it, and who has to put something in it every week?” If you cannot answer that, the spreadsheet is still enough.',
          ],
          why: [
            'Filling in costs time and often gives the person filling in nothing back. What gives no benefit falls behind, and then the tool is wrong and nobody trusts it.',
          ],
          simpler: [
            'Think of a shared list on the fridge that nobody gets anything out of. After a few weeks nobody writes on it. A list that helps everyone stays up to date; a list that only serves control dies.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Excel against a board',
          example: {
            kind: 'worked',
            text: 'The same project with 20 tasks and 5 people, in two ways.\n\nIn Excel: a list of 20 rows and a column for the owner. Every week a new version goes round by email; everyone spends 12 minutes reading and updating. Sometimes two people have improved the same version.\n\nIn a board in the style of Planner: the same 20 cards, the owner shows on the card, a card with a date sends a notification by itself, and there is one source. What changes: owners are visible, notifications replace emails, and nobody doubts the latest version any more.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “Which version is this? Is this the latest?”',
      recall: [
        {
          q: 'You keep the tasks of your project in a spreadsheet. A colleague thinks you need a real project tool. When is your spreadsheet still enough?',
          options: [
            'As long as tasks do not depend on each other and few people update it',
            'As long as the project is done within a year and stays within budget',
            'As long as one person checks the figures in the list once a month',
            'As long as the team sits in the same building and talks often',
          ],
          answer: 'As long as tasks do not depend on each other and few people update it',
          why: 'A spreadsheet does not show what shifts when one task runs late. And if many people work in it, they overwrite each other’s work. Then a tool is worth it. How long the project lasts or where the team sits changes nothing about that.',
        },
        {
          q: 'On Friday you want to run a session in which eight people place sticky notes and draw at the same time. Which tool family fits?',
          options: [
            'A scheduling tool with dependencies, such as Microsoft Project',
            'A task board with columns and cards, such as Planner',
            'A backlog with ordered items, such as Jira',
            'A whiteboard, such as Miro or Mural',
          ],
          answer: 'A whiteboard, such as Miro or Mural',
          why: 'A whiteboard is a digital board on which several people write, draw and stick notes at the same time. The other three track tasks, dependencies and work still to be done.',
        },
        {
          q: 'A team of 8 people each spend 25 minutes a week updating a mailed list. With a task board it takes each of them 10 minutes. How many minutes a week does the team save?',
          options: [
            '15 minutes',
            '80 minutes',
            '120 minutes',
            '200 minutes',
          ],
          answer: '120 minutes',
          why: 'Before: 8 × 25 = 200 minutes. With the board: 8 × 10 = 80 minutes. Saved: 120 minutes a week.',
          hint: 'Work out the weekly time of the whole team before and after, then compare.',
        },
        {
          q: 'A colleague wants to learn the brands of project tools: Planner, Trello, Jira. You prefer to look at the kind: is it a task board, a schedule or a list? Why is that more useful?',
          options: [
            'A brand changes or disappears, but the kind of work stays',
            'Per kind a client expects one brand as the standard',
            'Brands differ too much to be able to compare them',
            'A client picks the brand that the adviser names anyway',
          ],
          answer: 'A brand changes or disappears, but the kind of work stays',
          why: 'When a new brand comes along, you need to know one thing: what is it for? A task board works much the same everywhere. So you can join in quickly at a new client, even if you have never seen their tool.',
        },
        {
          kind: 'match',
          q: 'You are looking for a tool that fits what you want to do in your project. Match each kind of tool to what you use it for.',
          pairs: [
            ['Spreadsheet', 'Working out amounts and keeping a simple list'],
            ['Scheduling tool', 'Seeing what shifts when one task finishes later'],
            ['Task board', 'Seeing who works on what and what is stuck'],
            ['Backlog', 'Putting in order what still has to be made later'],
          ],
          why: 'If you pick the wrong kind, you miss exactly what you need. A task board does not work out what shifts, and a schedule does not quickly show where someone is stuck. That is why larger projects often use two side by side.',
        },
        {
          kind: 'all',
          q: 'You want to propose an extra tool to your team. Which two things do you find out first? Select all that apply.',
          options: [
            'Which brands the client knows best',
            'Which two things get better because of it',
            'Which tool has the most functions',
            'Who has to put something in it weekly',
            'Whether a colleague has worked with the tool before',
          ],
          answers: [
            'Which two things get better because of it',
            'Who has to put something in it weekly',
          ],
          why: 'A tool pays off when it delivers something and somebody maintains it. The brand, the number of functions and a colleague’s earlier experience say nothing about that.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The project sponsor says: “We need a tool for this project. Which package is best?” The team is six people, the project lasts three months and so far they work with a list.',
        ask: 'What do you say?',
        model: '“Good question. First I want to know what goes wrong with the list now: versions, forgotten tasks, or who does what? A board with owners and dates often solves that, and it is a small step. If it turns out later that tasks depend on each other, we look at a scheduling tool. That way you do not pay for more than needed.”',
        rubric: [
          'First asks which problem the tool must solve',
          'Proposes the smallest step',
          'Names a clear moment to scale up',
        ],
        pushback: {
          lines: [
            '“The board thinks a board is too light. We have to look professional.”',
            '“We will have to switch anyway later, so we might as well take the big package right away.”',
          ],
          model: '“Professional lies in clear owners and dates, not in the package. A large package needs a month of set-up and training, and then people do not fill it in. I propose we start small now and scale up at a signal we agree beforehand. That is cheaper and we learn what we really need.”',
          rubric: [
            'Moves professional from package to way of working',
            'Names the hidden costs of a large package',
            'Proposes an agreed scale-up signal',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds when a tool pays off and which tool families you distinguish.',
      terms: [
        {
          term: 'Tool family',
          def: 'A kind of tool for a kind of work, such as scheduling, task board or reporting, regardless of brand.',
        },
        {
          term: 'Task board',
          def: 'A board with cards in columns that shows who has which task and how far it is.',
        },
        {
          term: 'Scheduling tool',
          def: 'Software for tasks with dependencies and dates, with which you calculate and monitor a schedule.',
        },
        {
          term: 'Backlog',
          def: 'An ordered list of work still to be done, with the most important at the top.',
        },
        {
          term: 'Whiteboard',
          def: 'A digital board on which several people write, draw and stick notes at the same time during a session.',
        },
      ],
    },
    {
      id: 'pm.approach.board',
      gist: 'Set up a board around the work, give every card an owner, date and done criterion, and discuss only what is behind.',
      title: 'Setting up a task board in the first hour',
      pre: [
        {
          q: 'In the first hour you set up a task board for a team of five with 24 tasks. What do you base the columns on?',
          options: [
            'The team members, one column per person so that everyone sees their own work',
            'The months of the project, from start to handover',
            'The priority of the tasks, from high to low',
            'The work, such as prepare, execute and waiting for client',
          ],
          answer: 'The work, such as prepare, execute and waiting for client',
          why: 'Columns based on work show where it gets stuck, for instance in Waiting for client. Columns per person hide overload; months and priority say nothing about the flow of the work.',
        },
      ],
      parts: [
        {
          id: 'buckets',
          model: { id: 'pm.approach.board.buckets', after: 0 },
          title: 'Buckets follow the work',
          teach: [
            'Say your team of five has 24 tasks and you make a column per colleague. If someone is away for two weeks, their work sits in a column nobody looks at. Better is a board in the style of Planner with cards in buckets, the columns. A card is one piece of work. A bucket follows the work, not the people: Prepare, Execute, Waiting for client.\n\nA bucket such as Waiting for client shows where the project is stuck.',
          ],
          why: [
            'Work flows through phases and people change. A column per phase shows where work piles up. A column per person only shows who is there, and hides what stays behind when that person drops out.',
          ],
          simpler: [
            'Think of a post room with slots per department, not per postman. If a postman is ill, the mail still lies in the department’s slot and someone else picks it up. A bucket per kind of work keeps the work visible in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'card',
          model: { id: 'pm.approach.board.card', after: 0 },
          title: 'Three things on a card',
          teach: [
            'Each card has three things. An owner: one name, not a group. A date by which it must be done. And a done criterion: how do we see that it is finished? For example: “wiring tested and signed by the electrician”.\n\nTwo minutes per card, during set-up.',
          ],
          why: [
            'Every missing thing leaves a gap. Without an owner everyone thinks someone else does it, without a date there is no signal when it is late, and without a done criterion the team argues about what done means.',
          ],
          simpler: [
            'Think of an order slip at the bakery with a name, a pick-up time and exactly what was ordered. Without a name nobody knows whose it is, without a time nobody knows when it is due, and without the exact order you argue about whether it is complete. A card is that slip.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'labels',
          title: 'Labels and decisions',
          teach: [
            'A label is a coloured marker, for example for a workstream or a risk. Use three to five, not fifteen. Too many colours make the board unreadable and nobody filters on them any more.\n\nDecisions and agreements do not belong on cards but in the documentation tool next to it, for example a shared page with a link from the board.',
          ],
          why: [
            'A label only works if you see the difference at a glance; with fifteen colours they look alike. A card disappears when the work is done, but a decision must stay findable.',
          ],
          simpler: [
            'Think of highlighter pens. With three colours you see at once what matters; with fifteen you no longer know. And you do not write an agreement on a sticky note you throw away when the job is done, but in a notebook.',
          ],
          ask: ['r3'],
        },
        {
          id: 'meeting',
          title: 'The weekly from the board',
          teach: [
            'Run the weekly from the board. Before the meeting, everyone updates their own cards. In the meeting you switch on the filter on overdue: it shows only cards whose date has passed, or that are stuck. For each card you ask what is holding it up, and you record decisions in the documentation tool.\n\nYou do not read out every card.',
            'The people side. A board shows everyone who is late. Do not make it a pillory: ask about a late card “what is holding you up?” and not “why are you late?”.\n\nA sharp question for the first hour: “What has to be on this board so we can hold the meeting without an extra list?”',
          ],
          why: [
            'Only what is behind needs a decision. Whoever reads out every card spends most of the time on work that simply runs and has little time left for what is stuck.',
            'Someone who is pointed out in public starts defending and hides problems. A question about what holds it up lets the other think along instead of making excuses.',
          ],
          simpler: [
            'Think of a shop inspector who only walks to the shelves that are empty. They do not need to count everything. The filter on overdue shows you only the empty shelves.',
            'Think of a neighbour who asks if you need help because your grass is long, against a neighbour who asks why you do not mow it. With the first you keep talking, with the second you start defending yourself.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'First hour, first weekly',
          example: {
            kind: 'worked',
            text: 'A team of 5 people at a manufacturer has 24 tasks for moving a line. In an hour you set up a board with three buckets: Prepare (8 cards), Execute (10) and Waiting for client (6). Each card gets an owner, a date and a done criterion, for example “wiring tested and signed by the electrician”.\n\nThe first weekly: 24 cards of 2 minutes on average is 48 minutes. With the filter on overdue there are 5 cards, 3 of them in Waiting for client. You discuss those 5 at 4 minutes per card: 20 minutes.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “I did do that, I just did not put it on the board.”',
      recall: [
        {
          q: 'On a task board each team member has their own column with cards. A colleague is away for two weeks and nine cards sit in their column. What does that say about how the board is set up?',
          options: [
            'The board is set up well, because you see whose card it is',
            'It carries too many labels, so nobody searches by column any more',
            'The cards lack a date, so nobody got an alert about them',
            'The columns follow people, not work, so their work drops out of sight',
          ],
          answer: 'The columns follow people, not work, so their work drops out of sight',
          why: 'With a column per person you do not see which kind of work gets stuck, and the work of an absent colleague is left lying. Make columns per kind of work. Who the owner is already stands on the card.',
        },
        {
          q: 'A card on the board has an owner and a date, but the team argues about when it is finished. What is missing?',
          hint: 'Owner and date say who and when. What does the card not say yet?',
          options: [
            'A label for the workstream the card belongs to',
            'A done criterion: how we see it is finished',
            'An estimate in hours from the owner',
            'A second owner who looks along',
          ],
          answer: 'A done criterion: how we see it is finished',
          why: 'Without a done criterion there is discussion about what done means. A label or an estimate does not help with that, and a card has one owner.',
        },
        {
          q: 'On your task board six cards are overdue. Five of them are in the column “Waiting for client”. What do you do with those five?',
          options: [
            'Go through what is missing with the client, and agree a date per card',
            'Ask the client for a later end date and leave the cards where they are',
            'Tell the sponsor that the client is late and do something else meanwhile',
            'Move the dates on the cards back two weeks and look again then',
          ],
          answer: 'Go through what is missing with the client, and agree a date per card',
          why: 'Just the client can free these five, and perhaps they do not even know that you are waiting for them. In one conversation you hear what is missing for each card. If you move the date, in two weeks you still will not know.',
          hint: 'Think about what the name of the column tells you about where the work stops.',
        },
        {
          q: 'In the weekly meeting you decide that the delivery moves back a week. Six months from now someone must still be able to find out why. Where do you record that decision?',
          options: [
            'On a card in the Done column, so that the team sees it',
            'In the project’s shared documents, with a link on the board',
            'In a comment under the card of the delivery',
            'In the minutes that the project manager mails afterwards',
          ],
          answer: 'In the project’s shared documents, with a link on the board',
          why: 'A card disappears from the board when the work is done, and a mail is with the people who got it. In the shared documents someone who joins later can find the decision too. With a link on the board the team knows where it is.',
        },
        {
          kind: 'match',
          q: 'Three things belong on a card of a task board. What goes wrong when one of them is missing?',
          pairs: [
            ['The name of an owner', 'Nobody picks up the task'],
            ['An end date', 'Nobody notices that the task is late'],
            ['A sentence that says what is ready by then', 'People argue about whether the task is finished'],
          ],
          why: 'The owner makes sure somebody does it. The date shows that it is late. And with a done criterion, a sentence that says what must be finished, there is no argument at the end.',
        },
        {
          kind: 'order',
          q: 'Every week you go through the task board with your team. Put the steps of that meeting in the right order.',
          items: [
            'Everyone updates their own cards',
            'You show the cards that are late',
            'You ask for each late card what holds it up',
            'You write down the decisions where everyone can find them',
          ],
          why: 'If the cards are not up to date, work that is finished looks late. Once you know which cards are really late, it makes sense to ask what holds them up. And that answer leads to a decision that you can write down.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. After two weeks the board is full of cards without owner or date. The team lead says: “The board does not work, let us go back to Excel.”',
        ask: 'What do you do?',
        model: '“I understand the frustration. The board is not the cause, the cards are not finished. Let us take half an hour and give every card an owner, a date and a done criterion, and delete what nobody knows any more. Then we hold the meeting from the board for a week. If it still does not work, we talk about Excel.”',
        rubric: [
          'Acknowledges the frustration',
          'Points at the cause: cards that are not complete',
          'Proposes a short trial of a week',
        ],
        pushback: {
          lines: [
            '“My people have no time to update cards.”',
            '“In Excel at least I see everything at a glance.”',
          ],
          model: '“Updating costs five minutes before the meeting, and the meeting gets twenty minutes shorter. That is a gain. And everything at a glance is possible on the board too, with a filter on overdue. I will show you on Friday with your own cards.”',
          rubric: [
            'Sets time against gain',
            'Takes the concern about overview seriously',
            'Offers a concrete demonstration',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you set up a task board in the first hour and run the weekly meeting from it.',
      terms: [
        {
          term: 'Bucket',
          def: 'A column on the board that bundles a kind of work, such as Prepare or Waiting for client.',
        },
        {
          term: 'Card',
          def: 'One piece of work on the board, with an owner, a date and a done criterion.',
        },
        {
          term: 'Owner',
          def: 'The one person or body responsible for something, such as getting a card done.',
        },
        {
          term: 'Done criterion',
          def: 'The sentence that says how you can see that a card is finished.',
        },
        {
          term: 'Label',
          def: 'A tag or sticker on something. On a board: a coloured marker on a card, for example for a workstream or a risk.',
        },
        {
          term: 'Filter on overdue',
          def: 'A view that shows only cards whose date has passed or that are stuck.',
        },
      ],
    },
    {
      id: 'pm.approach.toolchoice',
      gist: 'Choose the tool per project with five things in view: the client\'s rules first, and a selection grid to make the choice explainable.',
      title: 'Choosing the tool for this project',
      pre: [
        {
          kind: 'best',
          q: 'A client allows no external tools for project data, while your team works comfortably in Trello. What is the best choice?',
          options: [
            'Ask the sponsor whether the rule can be lifted for this project',
            'Use Trello for tasks without client data and the rest in the client’s tool',
            'Anonymise the data and then put it in your own tool',
            'Use the client’s tool and set up your work in it',
          ],
          answer: 'Use the client’s tool and set up your work in it',
          close: 'Use Trello for tasks without client data and the rest in the client’s tool',
          why: 'Rules about client data come before convenience: use the client’s tool. Trello for tasks without client data is defensible and wins when the security officer approves, but it creates a second source and a second place to maintain.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'Five things per project',
          teach: [
            'A job of two weeks and a line move of six months do not need the same tool. You choose a tool per project, not per preference. Look at five things: size and duration, how the team is split between client and consultancy, the client’s rules, what the client already uses, and whether you want one tool per purpose or one for everything.\n\nSmall projects mostly weigh convenience; large projects mostly weigh agreements and overview.',
          ],
          why: [
            'Each of the five changes what the tool must be able to do or may do. Size sets how many agreements are needed, the client sets what is allowed and the team split sets who must have access.',
          ],
          simpler: [
            'Think of choosing transport. For a trip round the corner you take the bike, for a house move a van. How far, how much stuff and which rules apply decide the choice, not what you like best yourself.',
          ],
          ask: ['r6'],
        },
        {
          id: 'rules',
          title: 'The client’s rules first',
          teach: [
            'The client’s rules come first. Guest access: may an outsider enter the client’s system, and with which rights? Client data: where may it sit, and who may access it? Many clients do not allow external tools for their data.\n\nAsk this early of their IT or security. A good tool that is not allowed is worthless.',
          ],
          why: [
            'The client is responsible for its data, not you. That is why it decides what is allowed, and a rule you find out late forces you to move halfway through your work.',
          ],
          simpler: [
            'Think of a house guest who brings their own washing machine to a rented house. Whether that is allowed is up to the landlord, not the guest. You ask beforehand, before you plug the machine in.',
          ],
          ask: ['r2'],
        },
        {
          id: 'oneper',
          title: 'One tool or several',
          teach: [
            'One tool per purpose suits a plan, a board and a documentation place each in its own spot; it is precise but gives more places to maintain. One tool for everything is easy to find but serves each purpose less well.\n\nOne rule helps in both cases: every fact lives in exactly one place. If a milestone’s date sits on the board and in the plan, one will run ahead or the other lag behind.',
          ],
          why: [
            'Two places for the same fact are not updated at the same moment. They drift apart, and then nobody knows which of the two is right.',
          ],
          simpler: [
            'Think of two diaries, one on the wall and one on your phone. Put an appointment in one of the two and one day you miss it in the other. Better is one diary that the rest points to.',
          ],
          ask: ['r1'],
        },
        {
          id: 'grid',
          model: { id: 'pm.approach.toolchoice.grid', after: 0 },
          title: 'A selection grid',
          teach: [
            'A selection grid makes the choice explainable: rows with your requirements, such as dependencies, external guests, data rules and team size; columns with two or three options. Fill in what fits and what does not.\n\nIt is not about a total score but about which requirement decides the choice. That lets you show a sponsor or the client’s IT why you choose as you do.',
          ],
          why: [
            'A total score hides that one requirement can decide everything: a tool that is not allowed does not score low but drops out. If you show which requirement it was, the other can follow the choice and contradict it.',
          ],
          simpler: [
            'Think of choosing a car with a list: seven seats, tow bar, fits in the garage. A car that does not fit in the garage drops out, however nice the rest. You show which requirement decides it.',
          ],
          ask: ['r5'],
        },
        {
          id: 'bend',
          title: 'When the choice bends',
          teach: [
            'Exceptions. The client forbids external tools: use theirs and set up your work in it. Half the team lives in another tool: follow the larger half, or build a bridge with a weekly export, never a move in the middle of the project.\n\nA plan with many dependencies is not carried by a board: put the plan in a scheduling tool and the daily tasks on a board.',
          ],
          why: [
            'Moving in the middle of a project costs attention and leaves data behind, while a bridge or following the larger group costs little. And a board does not show dependencies, a scheduling tool does.',
          ],
          simpler: [
            'Think of a family that swaps cars halfway through a trip because half of them want the other one. It costs time and things get left behind. Better to drive on, or agree on a place where everyone catches up.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'example',
          title: 'Three projects, three choices',
          example: {
            kind: 'faded',
            text: 'Three projects.\n\nA. Two weeks: reorganise the label printer set-up of line 2. Three people from one department.\nB. Six months: move a production line. Twenty people, three suppliers, steel with a lead time of 14 weeks on which much depends.\nC. Three months: an IT roll-out at a grid operator, where the client’s team works in Jira and you can join as an external guest.',
            ask: 'Which tool do you choose per project, and which requirement decides?',
            reveal: 'A: a spreadsheet or a simple board; it is too small for more and the only requirement is that everyone has access. B: a scheduling tool for the dependencies, above all the steel, plus a board for daily tasks; the dependencies decide. C: the client’s Jira as a guest; data rules and the existing way of working decide, and a board of your own would be a second source. For C, first check your guest access and rights.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “We work with our own tool here; yours is not allowed.”',
      recall: [
        {
          kind: 'best',
          q: 'You run a project with twenty people and three suppliers. The steel has a 14-week lead time and many tasks wait for it. Which tools are the best choice?',
          options: [
            'A task board for the plan and the tasks, because that is simplest for the team',
            'A spreadsheet, with colours for owners and for tasks that wait on one another',
            'A scheduling tool for the plan and a task board for the daily work',
            'A scheduling tool for the whole project, the daily work included',
          ],
          answer: 'A scheduling tool for the plan and a task board for the daily work',
          close: 'A scheduling tool for the whole project, the daily work included',
          why: 'A scheduling tool shows what moves when the steel comes later; a task board cannot. For the daily work of twenty people a board is handier. One scheduling tool for the whole is also defensible, and wins when the team is small and already works in it. Then every fact sits in one place.',
        },
        {
          q: 'A milestone date sits in the board and in the schedule and the two drift apart. Which rule would have prevented this?',
          options: [
            'One place per date or decision; the rest refers to it',
            'Keep the whole project in one package, documents and plan included',
            'Have two people enter the same date and compare the differences',
            'Make the schedule leading and update the board by hand once a month',
          ],
          answer: 'One place per date or decision; the rest refers to it',
          why: 'One place per fact prevents two versions drifting apart; the other system shows or exports it. Everything in one tool does not enforce it, and entering twice is precisely double entry. Updating the board by hand keeps two places, so they drift apart again.',
        },
        {
          q: 'In a week you start at a grid operator and want to prepare your tool. Which question do you ask their IT or security first?',
          options: [
            'Which tool has the best dashboards for the sponsor?',
            'May outsiders enter and may client data sit there?',
            'Which tool is the cheapest for the whole project?',
            'Which tools do their other projects already use?',
          ],
          answer: 'May outsiders enter and may client data sit there?',
          why: 'The client’s rules come first: what is not allowed, you need not compare. Dashboards, price and what other projects use come after.',
        },
        {
          q: 'Your project is halfway. Eight of the twelve team members keep their tasks in the tool Jira, the other four on your task board. You want one overview. What do you do?',
          options: [
            'Have the eight in Jira switch to your task board this week',
            'Let both overviews exist and compare them once a week',
            'Let the four work in Jira, or copy their tasks into it weekly',
            'Pick a third tool that both groups will switch to',
          ],
          answer: 'Let the four work in Jira, or copy their tasks into it weekly',
          why: 'Halfway through, switching takes a lot of time, so let as few people as possible do it: four instead of eight or twelve. If that is too much as well, you copy their tasks across each week. With two overviews you keep wondering which of the two is right.',
        },
        {
          kind: 'match',
          q: 'Three projects each need a different tool. Which tool fits which project?',
          pairs: [
            ['Moving a label printer: two weeks, three people', 'A spreadsheet or a simple task board'],
            ['Moving a line: six months, and many tasks wait for steel', 'A scheduling tool plus a task board'],
            ['Bringing in software as an outsider at a grid operator', 'The tool the client already uses'],
          ],
          why: 'With small work, ease counts. If many tasks wait on one another, you need a scheduling tool. And as a guest at a client, their data rules apply and you work in their tool, such as Jira.',
        },
        {
          q: 'In a table with requirements you compared five tools, and you chose tool B. The client’s IT department asks: “Why not A? We already have that.” What is the best answer?',
          hint: 'Think about what IT must be able to argue against.',
          options: [
            '“Guests from outside can work in B, and in A they cannot.”',
            '“B got 41 points in our table, and A came to 36.”',
            '“We compared five of them, and B came out best.”',
            '“Our team has used B for years, so we can start faster.”',
          ],
          answer: '“Guests from outside can work in B, and in A they cannot.”',
          why: 'This is the requirement that decided the choice. IT can do something with it: perhaps there are no guests, or A can do it by now too. There is nothing to discuss about 41 or 36 points, because they come from your own table. That your team knows B is pleasant for you, but weighs less for the client.',
        },
        {
          kind: 'all',
          q: 'You are choosing a tool for a new project. Which three things do you check? Select all that apply.',
          options: ['Which tool you like best yourself', 'How big and how long the project is', 'The client’s rules on external tools', 'Which tool has the most functions', 'What the client already uses'],
          answers: ['How big and how long the project is', 'The client’s rules on external tools', 'What the client already uses'],
          why: 'The choice follows the project and the client: size and duration, their rules and what they already use. Your own taste or the number of functions decides nothing.',
        },
      ],
      situation: {
        scene: 'You are at a grid operator. The client’s team works in Jira. Your fellow consultant proposes setting up a board of your own for reporting, “because it is clearer”.',
        ask: 'What do you say?',
        model: '“It is certainly clearer, but then we have two sources and somebody has to retype every week. I propose we set up a view in their Jira that feeds our reporting. Then the work stays in one place and we can still show the overview you want. I will first check with their administrator what I may do as a guest.”',
        rubric: [
          'Acknowledges the wish for overview',
          'Names the risk of two sources',
          'Proposes a view in their tool and checks the rights',
        ],
        pushback: {
          lines: [
            '“Their Jira is messy. Our own board is much clearer for the steering group.”',
            '“If we put everything in their tool, we depend on their administrator.”',
          ],
          model: '“Then we make the view for the steering group neat, so that it is right in their Jira. And the dependence on their administrator exists anyway if we have a board of our own: it is about their data. Better to get to know them now than to defend a deviating number in three months.”',
          rubric: [
            'Takes the wish for overview seriously',
            'Points out that the dependence exists anyway',
            'Chooses a relationship with the administrator',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you choose the tool for a project and which requirement decides.',
      terms: [
        {
          term: 'One tool per purpose',
          def: 'A separate tool for planning, tasks and documents, instead of everything in one package.',
        },
        {
          term: 'Guest access',
          def: 'Access of an outsider to the client’s system, with limited rights.',
        },
        {
          term: 'Client data',
          def: 'Data of the client for which the client decides where it may sit and who may access it.',
        },
        {
          term: 'Selection grid',
          def: 'A table of requirements and options that shows which requirement decides the choice.',
        },
      ],
    },
    {
      id: 'pm.approach.toolcost',
      gist: 'A tool costs more than it seems: tool sprawl, data residency, double entry and ownership after you leave belong in the weighing.',
      title: 'What a tool really costs',
      pre: [
        {
          kind: 'best',
          q: 'A client says: “Just bring your own Miro and Trello.” Those are online tools for sketching together and keeping track of tasks. What is the best first question?',
          options: [
            '“Who runs and pays for the tools once I have left?”',
            '“Which teams will be working in which tool?”',
            '“Do your rules allow your data to be in those tools?”',
            '“Can the tools fetch data from your own systems?”',
          ],
          answer: '“Do your rules allow your data to be in those tools?”',
          close: '“Who runs and pays for the tools once I have left?”',
          why: 'If it is not allowed, the other questions are pointless, and there may already be data in a place where they do not belong. Who runs the tool later is the best first question when security has already said yes.',
        },
      ],
      parts: [
        {
          id: 'sprawl',
          title: 'Tool sprawl',
          teach: [
            'Say four teams of a client each bring their own tool. After a year there are four boards and nobody knows which is the plan. That is called tool sprawl. Every tool is a place where people must learn, log in and maintain.\n\nDo not only ask what the tool can do, but what it does to the total number of places where work lives.',
          ],
          why: [
            'Every tool is a small burden: a password, a way of working, a place to look. Those costs add up per team, while each single tool looks sensible.',
          ],
          simpler: [
            'Think of a kitchen with a separate gadget for each thing: an egg cooker, a toaster, a juicer. Each is handy, but together they fill the cupboard and you no longer know where the knife is. Each extra tool fills the cupboard more.',
          ],
          ask: ['r6'],
        },
        {
          id: 'residency',
          title: 'Where client data sits',
          teach: [
            'Say your consultancy has a board of its own that works well. If you put client data in it, that may go against the client’s rules. Data residency is about where data sits and who can access it under which rules.\n\nYou give no legal advice here; you ask the client’s security officer and write down the answer. At a grid operator or plant with sensitive data this is often decisive.',
          ],
          why: [
            'Where data sits decides which rules apply and who is in charge. The client bears the consequences of a leak, so it sets the rules, and no feature of the tool can replace that.',
          ],
          simpler: [
            'Think of a neighbour who gives you a house key to water the plants. You may not leave a copy in your office drawer without asking, because the owner decides where the key sits. Client data works the same way: the client decides where it sits.',
          ],
          ask: ['r5'],
        },
        {
          id: 'integration',
          title: 'Links and double entry',
          teach: [
            'Say four team leads each retype their figures into the monthly report for 3 hours a month. That is double entry: it costs hours and gives errors, and every link between tools can break. Three short questions bring order: which system is the system of record (where the truth sits), who feeds it, and what is the cut-off moment at which the figures are fixed?\n\nIf nobody can answer those three, you are building not a tool but an argument.',
          ],
          why: [
            'Without one source of truth every figure exists in more versions. Whoever retypes makes a new copy that can differ, so the errors and the hours grow with the number of places.',
          ],
          simpler: [
            'Think of three people who each keep their own member list for a club. Whoever puts a new member’s address in one list forgets the other two. The membership administration is the system of record: that is where it is right.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'ownership',
          title: 'After you leave, and adoption',
          teach: [
            'Say you build a board the team uses well. On the day you leave, nobody asks who maintains it. Ownership after you leave: who maintains and pays for the tool when you are gone? Without an answer an empty spot is left behind.',
            'Adoption is a change in itself: people must want and be able to use the tool, and that does not happen by itself. A tool without adoption is a cost item.',
          ],
          why: [
            'A tool lives off somebody who updates, maintains and pays for it. That was you, and if you leave without a handover the updating stops and nobody trusts it any more.',
            'A tool nobody uses still costs maintenance and time. The benefit only comes when people start using it in their daily work, and that takes attention.',
          ],
          simpler: [
            'Think of a vegetable garden you laid out for the neighbours. With no agreement on who waters it, it is full of weeds after your holiday. The garden was fine; a gardener was missing.',
            'Think of a gym membership. It costs money every month, even if you never go. Only when you actually go does it give something back. A tool without adoption is such a membership.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ai',
          title: 'AI assistants in project tools',
          teach: [
            'One line on AI assistants in project tools. They can be useful for summaries and first drafts, but they summarise what is in the tool. Data quality and confidentiality rules remain decisive: if outdated cards sit in it, the summary is outdated too.\n\nSee them as writing help, not as a source of truth, and ask the client whether their rules allow the use.',
          ],
          why: [
            'A summary only knows what is in the tool. If the input is outdated or incomplete, the output is written smoothly but wrong, and that is less noticeable than a messy list.',
          ],
          simpler: [
            'Think of a secretary who writes up your notes neatly. If there is a mistake in your notes, it now sits in a nice sentence. You still have to check what you get back.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'A client with four tools',
          example: {
            kind: 'faded',
            text: 'A client, a manufacturer, says: “Just bring your own Miro and Trello, then we work in those.” Four teams each work in a tool of their own. The four team leads each retype their figures into the monthly report for 3 hours a month. The client has a security officer, but nobody has spoken to them yet.',
            ask: 'What do you weigh, and what do you propose?',
            reveal: 'You weigh: may client data sit in those tools (ask the security officer), who feeds which system and what is the system of record, and who maintains and pays after you leave. The retyping costs 4 × 3 × 12 = 144 hours a year, a sign of sprawl. Propose: first one conversation with the security officer, then one tool as the source with a link or export to the monthly report, and a named administrator at the client. Agree that your Miro is used only for sessions without client data.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “Everybody has their own sheet, I just work with that.”',
      recall: [
        {
          q: 'Until now four team leaders retyped their figures into the monthly report. From now on that happens automatically. The source and the closing date per month have been agreed. Whom do you still need to appoint?',
          options: [
            'Someone in IT who decides what the figures mean',
            'Someone who may change the figures in the report itself',
            'Someone who sends the report to its readers monthly',
            'Someone who checks monthly that the figures came through',
          ],
          answer: 'Someone who checks monthly that the figures came through',
          why: 'Whoever retypes notices by himself that a figure is missing. A link that breaks stays silent, and then the report holds old figures. Changing them in the report seems handy, but then you have two truths again. You correct an error in the source.',
          hint: 'Think about what you saw without looking for it while you were typing.',
        },
        {
          q: 'Three people at a client each name a different system that would hold the project budget. You want to know which system counts. What do you ask?',
          options: [
            'Who bought the tool, who uses it most and what does it cost per user?',
            'Where does the figure come from, who enters it and until when?',
            'Which systems are linked, what passes through and who manages the logins?',
            'Which system is fastest, which is cheapest and which is used most?',
          ],
          answer: 'Where does the figure come from, who enters it and until when?',
          why: 'The system that counts is the one where the figure is entered, by someone responsible for it, up to a fixed cut-off. The other systems often show a copy. Price, links and usage are useful to know, but they do not settle this.',
        },
        {
          q: 'You set up a task board at a client. The team liked it and the subscription still runs. Three months after you left the work is the same, but the cards are all old. What is the most likely cause?',
          options: [
            'Nobody was given the task of keeping the board up to date',
            'The team got too little training to use the board',
            'The board had too few functions for their work',
            'The work changed, and the board no longer fitted it',
          ],
          answer: 'Nobody was given the task of keeping the board up to date',
          why: 'A board needs someone who keeps it up to date. That the team liked working with it does not arrange that: people thought someone else was doing it. Often a board no longer fits because the work changed, but here the work stayed the same. So before you leave, agree who maintains the board, and also who pays for it.',
        },
        {
          q: 'A team member suggests having an AI assistant in the project board summarise the weekly status. Many cards have not been updated for months. What is the wisest use?',
          options: [
            'Have it write a first version and go through that yourself',
            'Share the summary and add that AI wrote it',
            'Have the summary made more often, so it stays up to date',
            'Have it skip the old cards in the summary',
          ],
          answer: 'Have it write a first version and go through that yourself',
          why: 'The assistant summarises what the cards say, and part of that is no longer true. Summarising more often does not renew old cards, and nor does a warning. If you skip them, you may miss the very work that is stuck. So you have to go through it yourself.',
        },
        {
          kind: 'match',
          q: 'A client lets each team choose its own project tools. You explain what can go wrong there in the long run. Match each term you use to what it means.',
          pairs: [
            ['Tool sprawl', 'There are too many plans and nobody knows which plan counts'],
            ['Data residency', 'Where data are stored and who may access them under the rules'],
            ['System of record', 'The place where the official figure is kept'],
            ['Ownership after you leave', 'Who runs and pays for the tool when the adviser is gone'],
          ],
          why: 'With tool sprawl, people keep searching for the right plan. If nobody knows where data are, they can leak. Without a system of record you keep arguing about figures. And without an owner, a tool stops as soon as the adviser leaves.',
        },
        {
          q: 'Your consultancy wants to put client data in its own board. Who decides whether that is allowed?',
          options: [
            'You yourself, because it is your tool and you are responsible for the work',
            'The client’s security officer, and you write down the answer',
            'The sponsor, based on what the tool can do',
            'The team, by voting on which tool works best',
          ],
          answer: 'The client’s security officer, and you write down the answer',
          why: 'It is the client’s data, so the client decides where it may be kept. If you have the answer in writing, there is no discussion later. That your board is pleasant to use says nothing about whether it is safe enough.',
        },
        {
          kind: 'all',
          q: 'At a client the projects sit in more and more different programs: tool sprawl. By which two things do you recognise it? Select all that apply.',
          options: [
            'One team replaces its old tool by a new one and closes the old one',
            'After a year four boards and nobody knows which is the plan',
            'Teams bring their own tool',
            'The client has one standard tool that is old and slow',
          ],
          answers: [
            'After a year four boards and nobody knows which is the plan',
            'Teams bring their own tool',
          ],
          why: 'Sprawl arises when teams bring their own tool and more boards appear than anyone can oversee. Replacing a tool or having one old standard tool does not add places to keep up to date.',
        },
      ],
      situation: {
        scene: 'You are at a manufacturer. The sponsor wants you to introduce a new tool “because that is modern”. The team already has three tools. Nobody can say which one holds the plan.',
        ask: 'What do you say?',
        model: '“I understand you want to modernise. Before we add anything, I want to know which of the three holds the plan now, who feeds it and when the figures are fixed. Once we have that, I will see whether we can drop one instead of adding one. That brings you gain and less hassle for the team.”',
        rubric: [
          'Acknowledges the wish to modernise',
          'Asks the three questions on record, feeding and cut-off',
          'Proposes to drop rather than add',
        ],
        pushback: {
          lines: [
            '“A new tool is a signal to the board that we are doing something.”',
            '“Tidying up only costs time; I want to see results.”',
          ],
          model: '“The signal can also be that you tidy the landscape and make the reporting reliable within a week. That is a result the board sees: one figure everyone stands behind. In two weeks I will show you how many hours the team now loses to retyping and how much that improves.”',
          rubric: [
            'Offers the sponsor another signal',
            'Links tidying up to a result for the board',
            'Promises a measurable interim result',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds which costs of a tool you weigh as a senior, besides what it can do.',
      terms: [
        {
          term: 'Tool sprawl',
          def: 'The phenomenon that every team brings its own tools until nobody knows which holds the plan.',
        },
        {
          term: 'Data residency',
          def: 'Where data sits and who can access it under which rules, as the client prescribes.',
        },
        {
          term: 'Ownership after you leave',
          def: 'Who maintains and pays for a tool once the consultant is gone.',
        },
        {
          term: 'Adoption',
          def: 'People actually using the new way of working, also when nobody is watching.',
        },
      ],
    },
    {
      id: 'pm.approach.systems',
      gist: 'In a large company each system has one job; the system of record has the last word when sources disagree.',
      title: 'A large client’s systems',
      pre: [
        {
          q: 'You want to know how many hours have been booked on your project so far. In which kind of client system do you look?',
          options: [
            'The ITSM system, where incidents and changes sit',
            'The PLM system, where drawings and parts are managed',
            'The ERP system, with hours and costs per project number',
            'The PPM system, where projects and capacity are shown',
          ],
          answer: 'The ERP system, with hours and costs per project number',
          why: 'Booked hours and costs belong in the ERP, under a project number. ITSM, PLM and PPM keep other facts: changes, drawings and the portfolio list.',
        },
      ],
      parts: [
        {
          id: 'jobs',
          title: 'One system, one job',
          teach: [
            'A sponsor asks what your project has cost so far. That is not in your board. A large client has many systems, and each has one job. ERP (enterprise resource planning): money, hours and materials, per project number. Planning for large projects: big schedules with many dependencies. PPM (project and portfolio management): which projects exist, what they ask for and who has capacity for them.\n\nThey are families, as with your own tools: learn the job, not the brand name.',
            'PLM (product lifecycle management): product data such as drawings, parts and engineering changes. ITSM (IT service management): incidents, changes and requests in IT, such as an outage or a planned adjustment. Reporting: tools such as Power BI that show figures from other systems.',
          ],
          why: [
            'A system is built around one kind of data and one group of users. The controller wants money guarded tightly, the designer wants versions of drawings. One system for everything would suit nobody well.',
            'Product data changes with versions, IT work runs through requests and approvals, and a report only retrieves. Each kind of data needs its own rules, so it gets its own system.',
          ],
          simpler: [
            'Think of a hospital with a desk for payments, a pharmacy for medicines and an archive for files. You do not ask the pharmacy what a treatment costs. Each counter does one thing.',
            'Think of a town with a town hall, a library and a fire station. You know which building to go to for your question. In the same way you know which system answers your question at a client.',
          ],
          pictures: [
            {
              id: 'pm.approach.systems.map',
              alt: 'Table of a large client’s systems and the job of each: ERP, planning, PPM, PLM, ITSM and reporting.',
            },
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'record',
          title: 'The system of record',
          teach: [
            'Say your board shows the hours on budget, and the ERP says otherwise. Who is right? A system of record is the system in which an official fact sits and that counts when sources contradict each other. Hours officially sit in the ERP, a change in the ITSM, a drawing in the PLM.',
            'Your own board is handy for daily work, but it is rarely where a controller or auditor looks. So always ask: “In which system does this figure officially sit?”\n\nIn Measure the client’s systems are your data source: the baseline comes from the system of record, not from your board.',
          ],
          why: [
            'An organisation needs one answer to what a fact is, otherwise each department picks its own truth. The system of record is that answer, appointed in advance.',
            'A controller looks at what can be checked and kept. A board is a working tool that anyone on the team can change, without the checks official figures need, so it does not count as proof.',
          ],
          simpler: [
            'Think of a birth certificate. At home you say you were born on a certain day, but at the town hall only what is in the register counts. The register decides when there is doubt.',
            'Think of your own notebook of spending next to the bank statement. The notebook is handy on the road, but in a discussion with the tax office you show the statement.',
          ],
          ask: ['r0'],
        },
        {
          id: 'codes',
          title: 'Project code and WBS code',
          teach: [
            'One project has several keys. The project code or WBS code ties hours and costs in the ERP to your project. The WBS is the breakdown of the work into small pieces (work breakdown structure).\n\nIf someone books hours on the wrong code, your project looks cheaper than it is and the bill lands elsewhere. In the first week, ask for your codes and pass them on to the team.',
          ],
          why: [
            'The ERP counts per code. An hour booked on another code vanishes from your sum and shows up in another, without anyone seeing it.',
          ],
          simpler: [
            'Think of a restaurant where two parties are dining. If the waiter puts a dish on the wrong bill, one bill looks cheaper and the other party pays too much. The code is the table number.',
          ],
          ask: ['r2'],
        },
        {
          id: 'names',
          title: 'Who uses what, and sources',
          teach: [
            'In the sector you often meet Primavera P6 for large schedules, Clarity for PPM and Polarion for requirements and traceability. That is what is common, not what every client has.',
            'Which companies use what? Only where a source shows it. According to a Siemens case study, ASML uses Teamcenter for lifecycle management and NX for design. According to SAP, Enexis was preparing for SAP S/4HANA in 2020; according to Enexis itself, ServiceNow is the platform for employee workflows; according to Mendix, Enexis built more than a hundred apps in Mendix, including a project management app linked to SAP.\n\nSuppliers’ sources are advertising: read them as a pointer, not as proof.',
          ],
          why: [
            'A sector often uses the same packages because they are built for the same needs. A particular client may still have chosen differently, so a common package is a question, not an assumption.',
            'A supplier writes to sell and so leaves out what disappoints. Such a source says what is possible, not what works daily at that client.',
          ],
          simpler: [
            'Think of bicycles in the Netherlands: most people have one, but you do not know whether your neighbour does. You ask them instead of assuming.',
            'Think of a car dealer’s brochure. It tells you why its cars are good and stays silent about what disappoints. You use it as a pointer and ask an owner how the car really drives.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'One project in four systems',
          example: {
            kind: 'worked',
            text: 'A project at a grid operator: “faster work preparation for low-voltage connections”. You see it in four systems.\n\nIn the ERP it sits under a project number, with planned and booked hours. In the PPM system it is one line in the portfolio list, with status amber and a sponsor. In the ITSM there is a change request for the new checklist in the planning system, scheduled three weeks out. On the team’s task board are the 24 tasks.\n\nFour systems, four answers to four questions: what does it cost, how does it stand in the portfolio, when does something change in production, and who does what today.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “That is in the system.” “Which system?”',
      recall: [
        {
          q: 'Your task board shows different hours from the client’s administration. The controller says: “Then the system of record counts.” Which system do they mean?',
          options: [
            'The system that has been agreed to count officially',
            'The system that the team uses most on a working day',
            'The system that the consultant brought along',
            'The system that holds the newest data of this week',
          ],
          answer: 'The system that has been agreed to count officially',
          why: 'When two systems say different things, one must have the last word, or you keep arguing. You agree on which one. A board may be newer or open more often, but someone may have made a mistake on it without anybody checking.',
        },
        {
          q: 'From now on a pump gets a different type of part. The drawing and the parts list must keep matching what is really in it. In which of the client’s systems is that officially recorded?',
          options: ['ERP: money, hours and orders', 'PLM: technical data of products', 'ITSM: incidents and changes in IT', 'PPM: overview of the projects'],
          answer: 'PLM: technical data of products',
          why: 'A fitter must be able to see later which part is in there. That is why drawings, parts and changes are kept together in the PLM. The ITSM also holds changes, but those are about computers and software. The ERP knows what the part costs.',
        },
        {
          q: 'A colleague works on your project for a day. By accident they book the hours on another project’s code, and nobody notices. What is the consequence?',
          options: [
            'Your project looks cheaper than it is, and the other one more expensive',
            'The hours fall outside both projects until the controller restores them',
            'The sponsor gets an alert and the hours are moved automatically',
            'Nothing changes for your project: the monthly closing corrects it',
          ],
          answer: 'Your project looks cheaper than it is, and the other one more expensive',
          why: 'The code decides which project gets the costs. The system does not see that it is the wrong code. You then think that you still have money left, while it has already been spent. So check now and then who books on your project.',
        },
        {
          q: 'A software supplier writes on its website that your client uses its system and is very happy with it. Why do you still check that with the client?',
          options: [
            'Suppliers are not allowed to mention the name of a client',
            'The experience of a client says nothing about the system',
            'Such a message counts once the project office confirms it',
            'The supplier has an interest: its story is advertising',
          ],
          answer: 'The supplier has an interest: its story is advertising',
          why: 'The supplier wants to sell, so it tells the best story. That may be true and is a good pointer, but it is not proof. The client itself knows how things really are.',
        },
        {
          kind: 'all',
          q: 'Your client’s finance department works with an ERP system. You are allowed to read along. Which two facts about your project do you find there? Select all that apply.',
          options: [
            'The latest drawing of a part',
            'The hours that people have booked on the project',
            'The request to change something in IT',
            'How the project is doing next to other projects',
            'The costs that have been made so far',
          ],
          answers: [
            'The hours that people have booked on the project',
            'The costs that have been made so far',
          ],
          why: 'In an ERP a company keeps track of its money, hours and materials. So you can see whether your project is getting more expensive than planned. Drawings, changes in IT and the overview of projects are usually in other systems, each with its own administrator.',
        },
        {
          kind: 'match',
          q: 'A large organisation uses four systems around its projects. Which question does each system answer?',
          pairs: [
            ['ERP, the records of money and hours', 'What has this project cost?'],
            ['PPM, the overview of the projects', 'How does this project stand next to the others?'],
            ['ITSM, the management of IT', 'When does something change in a running system?'],
            ['The team’s task board', 'Who does what today?'],
          ],
          why: 'If you look in the wrong system, you get no answer or half of one. The task board knows who is at work today, but not what that costs. The records of money and hours know the costs, but do not show whether this project is behind the others.',
        },
      ],
      situation: {
        scene: 'You start at a large grid operator. You ask the IT employee for “access to all systems”. The IT employee answers: “Which ones? We have dozens.”',
        ask: 'What do you answer?',
        model: '“I need a few, by job. Read access to the ERP to see booked hours, to the portfolio system where my project sits, and membership of the team’s task board. Which project numbers do I work with? That means I do not need the rest.”',
        rubric: ['Asks per job instead of everything', 'Names the families they really need', 'Asks about the project numbers'],
        pushback: {
          lines: [
            '“For read access to the ERP you have to fill in a form and your manager has to sign.”',
            '“That takes a week, and then you still need the conversation with security.”',
          ],
          model: '“Then I start the form today so it runs during the week. Meanwhile I ask a PMO colleague to send me the booked hours as an export so I need not wait. Could you schedule the conversation with security while the form runs?”',
          rubric: ['Accepts the process without complaining', 'Finds a temporary way to carry on', 'Asks for help on a concrete point'],
        },
      },
      sayIt: 'Explain in 60 seconds which kinds of systems a large client has and what a system of record is.',
      terms: [
        {
          term: 'System of record',
          def: 'The system in which an official fact sits and that counts when sources contradict each other.',
        },
        {
          term: 'ERP',
          def: 'Enterprise resource planning: the system for money, hours and materials, per project number.',
        },
        {
          term: 'PPM',
          def: 'Project and portfolio management: the system that shows all projects, their demand and the available capacity.',
        },
        {
          term: 'PLM',
          def: 'Product lifecycle management: the system for drawings, parts and engineering changes.',
        },
        {
          term: 'ITSM',
          def: 'IT service management: the system for incidents, changes and requests in IT.',
        },
        {
          term: 'Project code',
          def: 'The code in the ERP under which hours and costs of your project are booked, often a WBS code.',
        },
      ],
    },
    {
      id: 'pm.approach.guest',
      gist: 'As a guest you ask for read access and a project code, read the backlog board, and set booked hours next to finished work.',
      title: 'A guest in the client’s systems',
      pre: [
        {
          q: 'As an outsider you may look into the client’s systems. What do you ask first?',
          options: [
            'Write rights, so you can change cards yourself when the team is slow',
            'A board of your own next to the backlog board to keep your own plan',
            'Access to the change calendar to schedule your changes straight away',
            'Read access and the project code your project sits under',
          ],
          answer: 'Read access and the project code your project sits under',
          why: 'As a guest you start with reading and with the key that makes your project findable. Write rights, a second board and the change calendar come later or are not needed.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Four things as a guest',
          teach: [
            'You lead an improvement project at a grid operator and get guest access to their systems. As a guest you do four things. You ask for read access and your project code. You join the team’s backlog board and read it. You take booked against planned hours from the ERP. And you report what you change on the client’s change calendar.\n\nNo click order: it is about what you read and what you do with it.',
          ],
          why: [
            'Each of the four gives a different part of the picture: the board says how far the work is, the ERP what it costs and the calendar when something may change. Together they show whether the project adds up.',
          ],
          simpler: [
            'Think of visiting someone in a hospital: you report at the desk, read the board in the hall, ask the nurse how it is going and keep to visiting hours. You are a guest, so you first look and ask, and you fit in with their rules.',
          ],
          ask: ['r4'],
        },
        {
          id: 'items',
          model: { id: 'pm.approach.guest.items', after: 0 },
          title: 'Kinds of work items',
          teach: [
            'A backlog board contains work items of different kinds: an epic is a large piece of work, a feature part of that, a story a small need of a user and a bug a defect. Say “Faster work preparation” is the epic, with features and stories hanging under it.\n\nEach item has a work item state, such as To do, In progress, Blocked and Done; the names differ per team.',
          ],
          why: [
            'A large piece of work cannot be overseen in one go. Cut into layers, you can follow at each level how far it is and where it is stuck.',
          ],
          simpler: [
            'Think of a book: the book is the epic, a chapter a feature and a paragraph a story. A misprint is a bug. With those layers you know where you are when someone says the book is nearly done.',
          ],
          ask: ['r0', 'r6'],
        },
        {
          id: 'read',
          title: 'Reading the board',
          teach: [
            'Filter on your epic and read three things: how many items in total, how many done, and what is blocked and why. Four blocked items with the same cause are one problem, not four.\n\nLink an item to your own plan with a shared code in the title or a link. That way you retype nothing: the board is the source for the tasks, your plan for the dates.',
          ],
          why: [
            'A blockage is a cause, not an item. Remove the cause and all items waiting on it come free at once, whereas four separate fixes only give you work.',
          ],
          simpler: [
            'Think of a traffic jam on the motorway. Four cars stand still because of one broken-down car at the front. You do not call the breakdown service four times, you get that one car out of the way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'hours',
          model: { id: 'pm.approach.guest.hours', after: 0 },
          title: 'Booked hours against progress',
          teach: [
            'From the ERP you take the booked hours: what people have written down on your project. Put them next to the planned hours and next to how much work is done. If 78% of the hours are booked at 40% done, the budget runs ahead of progress.\n\nNote: booked hours sometimes lag, because people fill them in later, or sit on the wrong code.',
          ],
          why: [
            'Hours and progress come from two sources and should run level. If one runs far ahead of the other, the work costs more than planned or something has not been counted.',
          ],
          simpler: [
            'Think of a taxi ride. The meter already shows most of the fare, yet you have covered less than half the route. Either the driver took a detour, or the meter runs too fast. Booked hours are the meter, finished work is the distance.',
          ],
          ask: ['r2'],
        },
        {
          id: 'calendar',
          model: { id: 'pm.approach.guest.calendar', after: 0 },
          title: 'The change calendar',
          teach: [
            'Changes to live systems go through a change calendar at many clients: a place where planned changes and their time slots sit, so two things do not hit production at once. You report your change through their process. A change is a planned adjustment to a system that is in use.\n\nPlan your work around their slots, not the other way round.',
          ],
          why: [
            'A live system carries the work of many people. If two changes hit it at once, nobody knows which caused the outage, so one is planned at a time.',
          ],
          simpler: [
            'Think of the planning of roadworks. The council does not close two roads at once when the traffic must go round. Whoever wants to do work reports it and gets a slot.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'An epic, hours and one cause',
          example: {
            kind: 'worked',
            text: 'You lead an improvement project at a grid operator. Your epic on the backlog board has 31 items: 12 done, 15 in progress or to do and 4 blocked. All 4 wait on the same test environment.\n\nIn the ERP, 310 of the 400 planned hours are booked, and you estimate 40% of the work done.\n\nTogether they say: progress (12 of 31, about 39%) matches your estimate, but the hours (78%) run far ahead. One cause, the test environment, holds 4 items back. Remove it and re-plan: that is your message to the sponsor.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What you hear in projects: “It is yellow in Jira, but it runs differently in the ERP.”',
      recall: [
        {
          q: 'A client keeps track of the work for a project on a digital board. One line is called “Faster job preparation”, and 31 other lines hang under it. What is that top line?',
          hint: 'Read the item’s name and the number under it: at which level of the backlog does that sit?',
          options: [
            'An epic: a large goal, divided into smaller pieces',
            'A story: something small that one user needs',
            'A bug: an error in the work that still has to be fixed',
            'A feature: one part of such a large goal',
          ],
          answer: 'An epic: a large goal, divided into smaller pieces',
          why: 'Faster job preparation is not a job for one day. That is why it has been cut into 31 pieces that someone can pick up. If you see an epic on such a board, look at how many of the pieces under it are done: that says more than the title.',
        },
        {
          q: 'In the client’s systems you see that six tasks have stopped. They are all waiting for a supplier to approve one drawing. The booked hours are right. What do you tell the sponsor?',
          options: [
            '“Could you call the supplier? Then we will re-plan after that.”',
            '“Could you help with six tasks? I will send you the list.”',
            '“The hours are right. We are waiting for the supplier to respond.”',
            '“The hours are right. With two extra people we will catch up.”',
          ],
          answer: '“Could you call the supplier? Then we will re-plan after that.”',
          why: 'Just one thing is wrong, and the sponsor has influence on it: a call from the sponsor weighs more than a mail from you. With a list of six tasks it is unclear where to start. Extra people will be waiting too as long as the drawing has not been approved.',
          hint: 'What do the six tasks have in common?',
        },
        {
          q: 'For a project 400 hours were planned. In the client’s administration you see that 310 have been booked. On the task board 40% of the work is done. What do you conclude?',
          options: [
            'The project is ahead, because many hours have been worked already',
            'The hours are going too fast: find out why and adjust the plan',
            'There is still enough budget, because there are 90 hours left',
            'It must be a booking error: wait until the controller fixes it',
          ],
          answer: 'The hours are going too fast: find out why and adjust the plan',
          why: '310 of the 400 hours is 78%, for 40% of the work. If this goes on, the hours are gone before the work is done. Wrong bookings may be one cause, but you find that out. Waiting just makes it later.',
        },
        {
          q: 'On your team’s board four tasks have stopped: logging in, searching, paying and printing. Each task says: “waiting for the test environment”, the place where you try out software. What do you report to the sponsor?',
          options: [
            'Four problems, with a separate action per task',
            'One problem, which is now holding up four tasks',
            'Four tasks that finish later, with the new dates',
            'No problem, because the team can pick up something else',
          ],
          answer: 'One problem, which is now holding up four tasks',
          why: 'If you solve the test environment, all four can move on. That is good news, and the sponsor knows at once where to help. Four actions or four new dates make it look worse than it is, and then the cause stays in place.',
        },
        {
          kind: 'all',
          q: 'As an outsider you run a project at a client that already has its own systems. Which three things do you do? Select all that apply.',
          options: [
            'You make your own task board next to the team’s',
            'You ask for access to read along and for your project code',
            'You compare booked with planned hours in their records',
            'You copy their task board to your own spreadsheet',
            'You put your change on their calendar for changes',
          ],
          answers: [
            'You ask for access to read along and for your project code',
            'You compare booked with planned hours in their records',
            'You put your change on their calendar for changes',
          ],
          why: 'As a guest you read what is already there and report what you change. A board of your own or a copy in a spreadsheet creates a second truth next to the client’s.',
        },
        {
          q: 'Next week you want to make a change in a system the client uses daily. What do you do?',
          options: [
            'Make the change at the weekend, when hardly anyone is working',
            'Ask the team whether Tuesday suits them, and then start',
            'Report the change on the change calendar and agree a free time slot',
            'Email the users about the change a day beforehand, and then start',
          ],
          answer: 'Report the change on the change calendar and agree a free time slot',
          why: 'The calendar also holds other people’s changes. That way two do not happen at once. That can happen at the weekend too, so you report it then as well. The team and the users know whether it suits them, but not what someone else is changing that day.',
        },
        {
          kind: 'match',
          q: 'A client is having an app built with which fitters plan their work. The work is on a digital board. Match each word on that board to the example that belongs to it.',
          pairs: [
            ['Epic', 'The large goal: fitters plan their whole week themselves'],
            ['Feature', 'One part of that: the calendar'],
            ['Story', 'One wish: “I want to be able to swap my shift”'],
            ['Bug', 'The Save button does nothing'],
          ],
          why: 'A large goal is too big to make in one go. So you divide an epic into features, and those into stories: wishes that a team can build in a few days. A bug is not new work, but something that already exists and does not work well.',
        },
      ],
      situation: {
        scene: 'You are a guest at a grid operator. A product owner of the team says: “You may not change anything in our Jira. If you want something, you ask me.”',
        ask: 'What do you say?',
        model: '“Fine, that is clear. I only read along and filter on my epic. If I miss an item or see a blockage, I email you instead of changing it myself. May I go through what is blocked with you for five minutes every Friday? Then you need not guess what I need.”',
        rubric: ['Accepts the guest’s boundary', 'Says how they still get their information', 'Proposes a small fixed conversation'],
        pushback: {
          lines: [
            '“Next you start about our way of working and make it complicated.”',
            '“I have no time for a weekly conversation.”',
          ],
          model: '“I am not starting on your way of working; I only want to know what is blocked. Five minutes a week, or an email if that is easier. Everything I need from you fits on one line per item.”',
          rubric: ['Reassures about the way of working', 'Makes the request small', 'Offers a lighter alternative'],
        },
      },
      sayIt: 'Explain in 60 seconds what you do as a guest in a client’s systems and what you read from them.',
      terms: [
        {
          term: 'Work item',
          def: 'One piece of work on a backlog board, such as an epic, feature, story or bug.',
        },
        {
          term: 'Epic',
          def: 'A large piece of work made up of several features and stories.',
        },
        {
          term: 'Work item state',
          def: 'Where an item stands in its course, such as To do, In progress, Blocked or Done.',
        },
        {
          term: 'Booked hours',
          def: 'The hours people have written on a project code, found in the ERP.',
        },
        {
          term: 'Change calendar',
          def: 'The overview of planned changes to live systems and their time slots.',
        },
      ],
    },
    {
      id: 'pm.approach.recordof',
      gist: 'Your board is the working tool, the client\'s system keeps the official figures; give every fact one home and avoid double entry.',
      title: 'What lives where: working tool and system of record',
      pre: [
        {
          q: 'According to your board the project is going well: it is on green. According to the project office’s report it is on red. The steering group meets the day after tomorrow. What do you do first?',
          options: [
            'Find out which system each colour comes from and how it is set there',
            'Adopt the report and adjust your board to it to avoid discussion',
            'Ask the sponsor whether they believe the board or the report',
            'Wait a week until the report has refreshed again and then compare once more',
          ],
          answer: 'Find out which system each colour comes from and how it is set there',
          why: 'Two sources often differ because they were updated at different times or count “done” differently. Once you know where the difference is, you also know which colour is right. If you simply adopt red or let the sponsor choose, you are guessing.',
        },
      ],
      parts: [
        {
          id: 'home',
          model: { id: 'pm.approach.recordof.home', after: 0 },
          title: 'One home for every fact',
          teach: [
            'Your board says 18 of 20 tasks are done, the client’s system counts differently. Distinguish your working tool from the system of record. The board is for the team’s daily work; the client’s system keeps the official figures, such as hours, costs and portfolio status.\n\nOne rule: a fact has one home. The other system shows it, receives it through a link or export, or is updated according to an agreement.',
          ],
          why: [
            'If a fact sits in two places, it is updated at two moments and they drift apart. A fixed home gives one source, and every other system points to it.',
          ],
          simpler: [
            'Think of your home address. It officially sits in the population register, not on every card in your wallet; those cards show it or point to it. If you move, you change one place.',
          ],
          ask: ['r5'],
        },
        {
          id: 'double',
          model: { id: 'pm.approach.recordof.double', after: 1 },
          title: 'Preventing double entry',
          teach: [
            'Prevent double entry: typing the same figure twice. It costs hours and gives differences. Establish which system is the source, who feeds it and what the cut-off is: the date on which the figures for reporting are fixed. The PMO is the project management office, the client department that tracks all projects.\n\nAlways update the PMO tool before that moment, not after, otherwise your project is wrong for a month.',
            'Is the PMO tool mandatory? Sometimes budget release or reporting depends on it, and then you comply, with the minimum of fields. Ask whether you can get an export of the template that you can fill from your board.\n\nThat way your working tool stays for the team and you meet the requirement without the team working in two systems.',
          ],
          why: [
            'Each retyping is a chance of a typo and a moment when one system lags behind. One source, one feeder and a fixed cut-off remove those chances.',
            'A mandatory tool is the client’s requirement, not your choice. The aim is to meet it with as little extra work as possible, so the team keeps using its own board.',
          ],
          simpler: [
            'Think of a family that puts the shopping on the fridge list and then copies it into an app. Each retyping costs time and sometimes you forget something. Agree which list counts.',
            'Think of a tax form when you already keep books. You fill in the compulsory boxes from your books, instead of working everything out again.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'report',
          model: { id: 'pm.approach.recordof.report', after: 1 },
          title: 'Reading a report',
          teach: [
            'Power BI appears here only as a source you read, not as something you design. Read a report well: which page, which filter, which date? A dashboard shows what someone feeds it.',
            'Trace each figure back. Which system does it come from? What is the refresh time, the last time the data was loaded? And what is the metric definition: what counts as done, which hours count?',
          ],
          why: [
            'A report is a view of data at a certain moment, with a certain filter. Whoever does not know those two reads a figure without knowing what it is about.',
            'The same figure may come from another system, be from another day or use another counting rule. Only when you know those three can you talk about the content instead of the figure.',
          ],
          simpler: [
            'Think of a photo in the newspaper. You ask where it was taken, when and what lies outside the frame. Without that you read the photo wrongly. A report is such a photo of the data.',
            'Think of two people who talk about an hour, one meaning working hours and the other billable hours. They seem to disagree about the figure, but they count differently. First the definition, then the figure.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mismatch',
          title: 'Board green, report red',
          teach: [
            'The exception: your board says green and the PMO report says red. There are three common causes. The report has not been refreshed. The report counts “done” differently from you. Hours were booked on another code.\n\nCheck them in that order, cheapest first.',
          ],
          why: [
            'The refresh time you check in a minute, a definition needs a conversation and tracing a booking costs hours. Start with what can be ruled out fastest, and you often need not look at the rest.',
          ],
          simpler: [
            'Think of a lamp that does not light. First you check whether the plug is in, then whether the bulb is broken, and only then do you pull the wiring out of the wall. You start with what is cheapest to check.',
          ],
          ask: ['r3', 'r6'],
        },
        {
          id: 'example',
          title: 'Difference between board and report',
          example: {
            kind: 'faded',
            text: 'Your board says your project is green: 18 of 20 tasks are done. The PMO report, in Power BI, says red: 60% done and hours 15% over plan. The report refreshes every Monday morning and you read it on Thursday. The report counts a task as done only after acceptance by the client. Since last week two colleagues from another project have been booking their hours on your project’s code.',
            ask: 'Which three causes can explain the difference, and how do you check them?',
            reveal: 'Refresh time: the report is three days old, so tasks of this week are not in it; check the date of the last refresh. Definition: you count “done” at completion, the report after acceptance; show how many of the 18 still await acceptance. Code: two colleagues of another project book on your code, so your hours look too high; ask for the bookings of the past weeks. None of the three is anyone’s mistake; they are three differences in source, moment and definition. Record them and agree which figure counts officially.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What you hear in projects: “My board says green, that report is wrong.”',
      recall: [
        {
          q: 'Four team leaders retype the figures from their task board into the project office’s system every month. You want to get rid of the retyping. What is the first step?',
          options: [
            'Abolish the task board and have the team work in the other system',
            'Have two people check whether the retyping was done correctly',
            'Ask the project office to fetch the figures from the board from now on',
            'Agree where the figure officially sits, who enters it and by which day',
          ],
          answer: 'Agree where the figure officially sits, who enters it and by which day',
          why: 'Once one place is in charge, the other can fetch the figure there. Without that agreement you replace the typing with arguments about which figure is right. Checking costs extra work, and the project office does not know yet which figure to take.',
        },
        {
          q: 'The client’s administration (the ERP) shows more hours on your project than your board. The ERP counts travel time and the board does not. The sponsor asks which of the two is wrong. What do you answer?',
          options: [
            'The board; we add travel hours to the cards so that both totals match',
            'The ERP; we have the travel time taken off our project',
            'Neither; they count differently, so we agree which figure we report',
            'Neither; we agree to report the average of the two figures from now on',
          ],
          answer: 'Neither; they count differently, so we agree which figure we report',
          why: 'The two count different things, so they can both be right. Write down what counts and which figure you report to the sponsor, or you will have the same discussion next month. An average of two different things means nothing.',
          hint: 'Picture the sponsor seeing both figures again next month. What should they know by then?',
        },
        {
          q: 'Your client’s project office has a report in which your project is red: 60% of the work is said to be done. You think it is more. What do you ask first?',
          options: [
            'Who made the report and which program they used for it',
            'Which system and day the 60% comes from and what counts',
            'From which percentage the report turns a project green',
            'Who the report belongs to and who may change something in it',
          ],
          answer: 'Which system and day the 60% comes from and what counts',
          why: 'Perhaps the figure is from last week, or the report counts something as done after an approval. Then the difference is explained at once. Who made the report or where green starts is useful too, but it does not explain where the 60% comes from.',
        },
        {
          q: 'On your task board 18 of the 20 tasks are done, but the client’s report says 60%. That difference can have four causes. You can check one of them with a single glance at the report itself, so you start there. Which one?',
          options: [
            'Whether the report counts “done” differently from your board',
            'Whether hours were booked on another project code',
            'Whether the report shows data that is out of date',
            'Whether someone wrongly ticked off tasks on the board',
          ],
          answer: 'Whether the report shows data that is out of date',
          why: 'A report usually says when it was last refreshed. You see that at once. After that you ask what the report calls “done” and which code the hours are on. Going through your own board takes the most time.',
        },
        {
          kind: 'match',
          q: 'A team works on a task board. Each month the figures also go to the client’s administration. Match each term to what it is in this example.',
          pairs: [
            ['Working tool', 'The task board, which the team looks at all day'],
            ['Double entry', 'Someone retypes the hours from the board into the administration'],
            ['Cut-off', 'The 25th: after that nobody changes that month’s figures any more'],
            ['System of record', 'The administration, where the official hours are kept'],
          ],
          why: 'The task board may be quick and rough, because the administration has the last word. Retyping costs time and gives typing errors, so you want to be rid of it. And without a fixed last day the figure keeps changing while the report has already gone out.',
        },
        {
          q: 'The steering group asks how many tasks are done. Your team’s board says 18, the client’s system says 15. The client steers all its projects with that system. Which figure do you give, and why?',
          options: [
            '18, because the team’s board has the latest state',
            'Between 15 and 18, because both sources count',
            '18, because the team agrees on what is done',
            '15, because that system is official for the client',
          ],
          answer: '15, because that system is official for the client',
          why: 'The system the client steers by is called the system of record: when sources differ, it has the last word. Otherwise each project picks the figure that suits it best. Do mention that your board says 18, and find out where the difference comes from.',
        },
        {
          kind: 'all',
          q: 'On your task board the project is green, but in the project office’s report it is red. Which three causes are common? Select all that apply.',
          options: [
            'Someone ticked off a task on the board by accident',
            'The report shows data that is out of date',
            'The report calls something else “done” than you do',
            'Hours were booked on another project code',
            'The maker of the report does not know the project',
          ],
          answers: [
            'The report shows data that is out of date',
            'The report calls something else “done” than you do',
            'Hours were booked on another project code',
          ],
          why: 'Usually the report has not been refreshed yet, it counts “done” differently, or hours sit on another code. Look there first. A wrong tick or the maker of the report is seldom the reason.',
        },
      ],
      situation: {
        scene: 'You are at a grid operator. The PMO employee says: “Your project is red in our report. You must update it in our tool, today.” On your board everything is green and the team has no time for double work.',
        ask: 'What do you say?',
        model: '“I will update it today, that is sensible. But I also want to know why our pictures differ: I think your report only counts a task as done after acceptance. Can we put the definitions side by side? Then I can make an export for your template from our board, and the team need not enter things twice.”',
        rubric: [
          'Meets today’s requirement',
          'Looks for the cause of the difference in the definition',
          'Proposes an export against double work',
        ],
        pushback: {
          lines: [
            '“We did not invent our definition for you. You must adapt.”',
            '“Making an export costs me time I do not have.”',
          ],
          model: '“I adapt, that is not the question. I only want to know exactly when you count a task as done, so my figure measures the same thing. I make the export myself; I only need your field names. That saves you the retyping every week.”',
          rubric: ['Adapts without fighting', 'Takes the work of the export on', 'Asks only for the field names'],
        },
      },
      sayIt: 'Explain in 60 seconds what lives in your working tool and what in the system of record, and how you find out a difference between two reports.',
      terms: [
        {
          term: 'Working tool',
          def: 'The tool in which the team works daily, such as the board; not necessarily the system of record.',
        },
        {
          term: 'Double entry',
          def: 'Typing the same figure into two systems, which costs hours and produces differences.',
        },
        {
          term: 'Cut-off',
          def: 'The moment after which nothing more is taken in, such as the date on which the figures for reporting are fixed.',
        },
        {
          term: 'Refresh time',
          def: 'The moment a report or data warehouse last received new data.',
        },
        {
          term: 'Metric definition',
          def: 'The agreement on what exactly a figure counts, such as what “done” is or which hours count.',
        },
      ],
    },
    {
      id: 'pm.approach.landscape',
      gist: 'Find the data owner per kind of data, negotiate early with the PMO on your measures, and allow for vendor risk and technical changes.',
      title: 'The tool landscape as a senior',
      pre: [
        {
          q: 'Two of the client’s managers read the same report but quote a different figure for the hours on your project. One counts travel time, the other does not. The day after tomorrow this comes up in the steering group. What helps most?',
          options: [
            'Find out who at the client decides what “hours” means here',
            'Have the report rebuilt, with one filter for the two managers',
            'Have the maker of the report say which of the two figures is right',
            'Put the two figures side by side in the report, with an explanation',
          ],
          answer: 'Find out who at the client decides what “hours” means here',
          why: 'The managers are not calculating wrongly, they mean something different. Someone with the authority must decide on that: the data owner. The maker of the report knows how it was built, but not what it should mean. With two figures side by side the argument starts again in the steering group.',
        },
      ],
      parts: [
        {
          id: 'owner',
          title: 'The data owner',
          teach: [
            'Say at the client “done” is counted differently in three systems. What a senior weighs: who is the data owner? It differs per kind of data: the controller owns hours and costs, the IT owner the system, a business manager the definitions. A dispute about a figure is almost always about the definition.\n\nFind the owner before the dispute arises, and write the definition where everybody can see it.',
          ],
          why: [
            'Whoever owns a piece of data may decide what it means. If that is not said in advance, a dispute is settled by whoever shouts loudest and not by whoever is responsible.',
          ],
          simpler: [
            'Think of a club treasury with a treasurer. Whoever wants to know what membership fee means asks the treasurer, not the members who each have their own idea. The treasurer has the last word.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pmo',
          title: 'The PMO and assurance',
          teach: [
            'The PMO often decides how you are measured: which indicators, which template, what “green” is. Negotiate that early and not after the first red status.\n\nAssurance is an independent check that the project does what it says; your tools must be able to withstand it too.',
          ],
          why: [
            'Whoever measures decides what counts. A measure you learn only after a red status feels like a new rule in the middle of the game, and then you get discussion instead of steering.',
          ],
          simpler: [
            'Think of a match where the referee explains the rules beforehand or only after the first foul. Beforehand you can steer by them, afterwards you get a row. Agree the measure before the whistle.',
          ],
          ask: ['r4'],
        },
        {
          id: 'vendor',
          title: 'Vendor risk',
          teach: [
            'Vendor risk: tools change, merge or disappear. An example, according to Microsoft itself: Project for the web was retired in 2025 and its users were sent to Planner; Project Online followed in 2026.\n\nSo do not tie your plan to one product without a plan B. Write down which function you need and when you would move; that is cheaper than an emergency move.',
          ],
          why: [
            'A vendor decides about its products, not the client and not you. If a product is retired, everyone who depends on it must move at a moment they did not choose.',
          ],
          simpler: [
            'Think of a rented house. The landlord can sell the home, and then you must leave. Whoever knows what they need in a house and which other homes fit moves calmly.',
          ],
          ask: ['r1'],
        },
        {
          id: 'change',
          title: 'Engineering changes reach you',
          teach: [
            'In technical companies an engineering change in the PLM system shifts your plan: a new drawing revision or a different part means other lead times and extra work. Ask how changes reach you: who reports them, with what lead time, and where can you subscribe?\n\nWithout that route you hear about it only when the fitter notices.',
          ],
          why: [
            'A design change starts with the designer and reaches the planning only if somebody makes the link. Without a fixed route you find out only when parts do not fit or cannot be delivered.',
          ],
          simpler: [
            'Think of a cook who changes the recipe halfway without phoning the buyer. The buyer still orders the old ingredients. Only at the table does it go wrong. An agreed route prevents that.',
          ],
          ask: ['r2'],
        },
        {
          id: 'questions',
          title: 'Questions per role',
          teach: [
            'The credible questions per role. To the controller: which hours and costs count officially and when is the cut-off? To the PMO: what does “green” mean here, and what happens at red? To the IT owner: what changes in the systems over the coming months, and what does an integration cost?\n\nThat shows you understand the landscape and not only your own board.',
          ],
          why: [
            'Each role guards one part of the landscape and knows the answer there. A question to the wrong person gets a guess or a referral; a well aimed question shows you know who manages what.',
          ],
          simpler: [
            'Think of a house move: you ask the estate agent about the price, the builder about the renovation and the neighbour about the area. Whoever asks all three the same question gets three half answers.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'A system that gets replaced',
          example: {
            kind: 'faded',
            text: 'Your project at a grid operator runs from week 1 through week 26. The IT owner announces that the portfolio system will be replaced at the start of week 15. The PMO says: “You will not notice a thing.” You report weekly from the old system and your plan depends on a link with the ERP.',
            ask: 'Which risks do you see for the project and which questions do you ask?',
            reveal: 'Twelve of the twenty-six weeks run on the new system. Risks: the link with the ERP stops working, historical data and definitions shift, and reporting drops out around the switch. Questions: who is the data owner of my data during the migration, are my project codes and baselines carried over, what date is the cut-off around the switch, and what is plan B for reporting? Put them in your risk list with an owner at the client and ask for a test report before week 15.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “IT will sort out that link, you need not worry about it.”',
      recall: [
        {
          kind: 'best',
          q: 'At your client “done” is counted differently in three systems. In three months management judges your project on one number: how many requests are done. There is no argument about it yet. What is the best step now?',
          options: [
            'Put the three counts side by side in your report, with a note',
            'Choose the strictest count yourself and explain it in your report',
            'Find out who decides on the meaning, and have them choose now',
            'Ask the IT department to make the three systems count alike',
          ],
          answer: 'Find out who decides on the meaning, and have them choose now',
          close: 'Put the three counts side by side in your report, with a note',
          why: 'Management looks at one number, so it must be settled beforehand which one. If the owner chooses now, nobody can turn it round later when it disappoints. Three counts side by side is honest, and best as long as no owner has been found. IT is in charge of the system, not of the meaning.',
        },
        {
          q: 'Your 26-week project uses a scheduling tool the supplier will retire in four months. What do you do?',
          options: [
            'Wait for the supplier’s announcement about the successor',
            'Write down the function you need and plan a date to move',
            'Move the data to a spreadsheet already now',
            'Ask the sponsor to lobby the supplier for one more year of support',
          ],
          answer: 'Write down the function you need and plan a date to move',
          why: 'Now you still have four months to choose something else calmly. If you know which function you really need, you can search with a purpose. A spreadsheet doesn’t work out what shifts, and waiting turns it into a rush job later.',
        },
        {
          q: 'In a factory, designers sometimes change the drawing of a part. Then it arrives later, and you find out when the fitter is already there. Which question helps your plan most?',
          options: [
            '“Which drawings were changed last year, and what did that cost?”',
            '“Who tells me about such a change, and how far in advance?”',
            '“Who is allowed to approve a change in a drawing?”',
            '“Which drawings have been agreed with suppliers already?”',
          ],
          answer: '“Who tells me about such a change, and how far in advance?”',
          why: 'You cannot prevent changes, but you can hear about them sooner. Then you simply schedule the fitter later. What changed last year or who may approve something does not tell you when the message reaches you.',
        },
        {
          q: 'In the middle of your project your client switches to a new version of its administration system. Your weekly report takes figures from it. How do you know before the switch whether your report will still be right?',
          options: [
            'Hear from IT that they have tested the link with the new version',
            'Read in the supplier’s notes what changes in the new version',
            'Ask the project office how reports did at the previous switch',
            'Run your report on the new version already and compare the figures',
          ],
          answer: 'Run your report on the new version already and compare the figures',
          why: 'A tested link means that data come through. A field can still have another name or meaning, and then there is a wrong figure in your report. You see that when you put the old and the new result side by side.',
          hint: 'For each option, ask what could still turn out different on the day of the switch.',
        },
        {
          kind: 'match',
          q: 'You lead a project at a large client and work with its figures and systems. Match each term you hear there to what it means.',
          pairs: [
            ['Data owner', 'Who decides what exactly a figure means'],
            ['PMO (project office)', 'Who makes the rules against which your progress is measured'],
            ['Assurance', 'Someone from outside checks whether things really go as you say'],
            ['Vendor risk', 'The chance that your tool changes or stops while you still need it'],
          ],
          why: 'If you know this in advance, you avoid surprises. You ask the data owner what a figure means and the PMO what it wants to see. For assurance you have evidence ready. And for a tool that may stop, you think of another one in time.',
        },
        {
          kind: 'all',
          q: 'You start a project at a client and speak to the controller, who guards the finances. Which two questions do you ask them, and not someone else? Select all that apply.',
          options: [
            'When is a project green, and what happens at red?',
            'Which hours and costs count officially?',
            'What changes in the systems over the coming months?',
            'Until which day can I book hours for this month?',
            'What does a link between two systems cost?',
          ],
          answers: ['Which hours and costs count officially?', 'Until which day can I book hours for this month?'],
          why: 'The controller is in charge of hours and costs, and knows when the month closes. What green and red mean, you ask the project office. The IT department knows about changes in the systems and the price of a link.',
        },
      ],
      situation: {
        scene: 'You are at a grid operator. The IT owner announces that the portfolio system will be replaced halfway through your project. The PMO says: “You will not notice a thing, we will take care of it.”',
        ask: 'What do you say?',
        model: '“Good that you are taking care of it. May I know three things so I can prepare my project for it? Will my project code be carried over, when is the cut-off around the switch, and can I see a test report beforehand? Then I put it in my list as a risk and need not disturb you later.”',
        rubric: ['Appreciates that the PMO is handling it', 'Asks three concrete questions', 'Puts it as a risk in their own list'],
        pushback: {
          lines: [
            '“You are exaggerating. At the last switch nobody noticed anything.”',
            '“We have no time for your questions now, the schedule is full.”',
          ],
          model: '“Then it is good if it goes like that again. I only ask for three answers on one A4, whenever it suits you, so I can protect the project. If it goes smoothly, it has cost us both only a quarter of an hour.”',
          rubric: ['Does not argue about exaggerating', 'Makes the request small and flexible', 'Sets cost against possible gain'],
        },
      },
      sayIt: 'Explain in 60 seconds which questions you ask as a senior of the controller, the PMO and the IT owner about the tool landscape.',
      terms: [
        {
          term: 'Data owner',
          def: 'Person or department that decides what a piece of data means and makes sure it is right.',
        },
        {
          term: 'Vendor risk',
          def: 'The risk that a tool changes, merges or disappears while your project depends on it.',
        },
        {
          term: 'Engineering change',
          def: 'A change in a drawing, part or design that can shift planning and lead times.',
        },
        {
          term: 'Assurance',
          def: 'An independent check that gives decision makers confidence a programme is on track and reports honestly.',
        },
      ],
    },
  ],
};
