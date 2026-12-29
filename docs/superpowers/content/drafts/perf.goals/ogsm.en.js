// perf.goals (English, draft): topic G3 OGSM on one page (`ogsm`), four levels, evidence level C.
// Levels: Basis (onepage) teaches the four parts on one filled page. Werkkennis (ogsmrun) fills a page in with a client and takes it one level down. Gevorderd (ogsmfit) decides whether an OGSM fits and tests the page against goal-setting theory. Expert (ogsmtest) finds where one-pagers fail and says honestly what the evidence is.
export default {
  lessons: [
    // Basis. Adds (from nothing): what O, G, S and M are, strategy as choice, one filled made-up plant page, the evidence note. Recall r0 to r3.
    {
      id: 'perf.goals.onepage',
      gist: 'An OGSM puts a plan on one page: an aim in words, goals in numbers, chosen strategies, and measures for each.',
      title: 'What O, G, S and M are',
      pre: [
        {
          q: 'A page has four headings: Objective, Goals, Strategies and Measures. What belongs under Goals?',
          options: ['A sentence on where the plant wants to stand', 'Numbers that show whether that was reached', 'The choices on how the plant will get there', 'The actions, with names and dates added'],
          answer: 'Numbers that show whether that was reached',
          why: 'The Objective says it in words. The Goals translate those words into numbers you can check.',
        },
      ],
      parts: [
        {
          id: 'letters',
          title: 'Four letters, one page',
          teach: [
            'OGSM, named in one line in the cascade topic, is a plan on one page. O is the Objective, G the Goals, S the Strategies and M the Measures. Together they answer four questions: what do we want, how will we know, which way do we go, and who does what?',
            'OGSM is a practitioner method, and where it comes from is unclear: accounts name management by objectives, Japanese carmakers and Procter & Gamble. The Dutch authors of Businessplan op 1 A4 (2012) trace it to management by objectives. We found no peer-reviewed study of OGSM itself. Use it as a way of working, not as a proven recipe.',
          ],
          why: [
            'A long plan is rarely reread. One page forces the writers to decide what matters and lets a team see the whole plan at once.',
            'Clients may present OGSM as proven. Knowing what the support is lets you use the page without promising more than you can show.',
          ],
          simpler: [
            'Think of planning a holiday on a single sheet. Where you want to be, how you know you arrived, which route you take, and who books what.',
            'Think of a popular recipe passed around a family. Many cook it and like it, yet nobody has tested it against other recipes.',
          ],
          ask: ['r0'],
        },
        {
          id: 'words',
          title: 'Words first, then numbers',
          teach: [
            'The Objective is written in words. It says where you want to stand at the end of a period, ambitious but achievable. Check that the people involved mean the same by each word, such as “reliable”.',
            'Goals are the Objective in numbers: at the end they show whether it was reached. The authors ask for SMART goals, with A for acceptable and R for result-oriented.',
          ],
          why: [
            'Words give direction and can move people. But two readers can each believe they succeeded, so words alone cannot settle whether it happened.',
            'A number with a date makes the discussion short at the end. Without it, any result can be described as progress.',
          ],
          simpler: [
            'Think of wanting a “comfortable house”. One person means warm, another means tidy. Say what you mean before you start buying things.',
            'Think of wanting to get fit. “Fit” is the wish. Running a set distance in a set time by summer tells you whether you got there.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'choose',
          title: 'Strategy means choosing',
          teach: [
            'A Strategy is a choice about how to reach the Objective and its Goals. The authors advise at most five.\n\nTheir test: if there is no serious alternative, it is not a good strategy. “Deliver good quality” fails, because nobody would choose bad quality. “Stabilise two machines before buying a third” passes.',
          ],
          why: [
            'People, money and time are limited. Naming a route means leaving another one, and that tells a team where not to spend its hours.',
          ],
          simpler: [
            'Think of saving for a trip. “Be sensible with money” rules nothing out. “Cook at home instead of eating out” is a choice you can actually follow or break.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'page',
          model: { id: 'perf.goals.onepage.page', after: 0 },
          title: 'A filled page',
          teach: [
            'Measures have two sides. The action plan says who does what by when. The dashboard holds numbers that show on the way whether each Strategy is on course. All four parts must fit on one A4.\n\nThe page below is made up, for a plant that makes metal housings.',
          ],
          why: [
            'Actions alone show that people were busy. A dashboard number beside them shows whether the chosen route is working, while there is still time to change it.',
          ],
          simpler: [
            'Think of losing weight. The plan says who shops and when you walk. The scale and the step counter tell you along the way whether it helps.',
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example.\n\nObjective: by the end of next year, customers choose us because we deliver what we say we will.\n\nGoals: orders on the promised day from 82% to 92% by December next year. Delivery complaints from 30 to 15 a month by December next year.\n\nStrategy 1: stabilise the two bottleneck machines before buying a third. Strategy 2: give dates only from the real plan.\n\nDashboard for strategy 1: unplanned stop hours per week. For strategy 2: share of promised dates taken from the plan.\n\nAction, strategy 1: the maintenance lead tackles the most frequent fault by March.\n\nAction, strategy 2: the planning lead gives dates only from the plan from 1 February.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “We have an OGSM. Which of these lines did you actually choose?”',
      recall: [
        {
          q: 'OGSM is a year plan on one page with four parts, one per letter. Which question does the part S answer?',
          options: ['How will we know that we got there?', 'Which way do we choose to get there?', 'Who does what, and by which date?', 'What do we want to reach in the end?'],
          answer: 'Which way do we choose to get there?',
          why: 'O says what we want, G how we know, S which way we go and M who does what.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A year plan on one page starts with the Objective: where the plant wants to go, in words. Which line is best for it?',
          kind: 'best',
          options: ['Deliver 92% of orders on the promised day in December', 'Be the supplier customers trust to deliver as was agreed', 'Buy a new machine and train the operators in using it', 'Carry on with our daily work as well as we can manage'],
          answer: 'Be the supplier customers trust to deliver as was agreed',
          close: 'Deliver 92% of orders on the promised day in December',
          why: 'The Objective states the direction in words. The percentage is useful, but it belongs under Goals.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'On a year plan on one page (OGSM), a Strategy picks the route to the aim. Which line is such a choice?',
          options: ['Make sure that we deliver good quality to our customers', 'Raise orders on time from 82% to 92% by next December', 'Win on reliable delivery rather than on the lowest price', 'Hold the planning meeting on Monday mornings at eight'],
          answer: 'Win on reliable delivery rather than on the lowest price',
          why: 'It picks one route over another that a sensible firm could also take.',
        },
        {
          q: 'A year plan on one page (OGSM) has four parts. Match each part to what it holds.',
          kind: 'match',
          pairs: [
            ['Objective', 'Where we want to stand, in words'],
            ['Goals', 'Figures that prove we got there'],
            ['Strategies', 'The routes we pick over others'],
            ['Measures', 'Who acts when, and what we track'],
          ],
          why: 'Read from top to bottom, the page goes from a wish to work with a name on it.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'On a year plan on one page, “Goals” holds the figures that show whether the aim was reached. Which lines could stand there? Select all that apply.',
          kind: 'all',
          options: ['Scrap from 5% to 3% of parts by December', 'Start a training course for the operators', 'Complaints from 30 to 15 a month by June', 'Be the most reliable plant in the region', 'Improve delivery as much as we possibly can'],
          answers: ['Scrap from 5% to 3% of parts by December', 'Complaints from 30 to 15 a month by June'],
          why: 'A Goal has a number and a date. The others are a direction, an action and a wish.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A year plan lists “work safely” among its chosen routes (Strategies). The authors test each route for a real choice. Why does this one fail?',
          options: ['It has no number, so it cannot be put on the page', 'Nobody would pick the opposite, so it chooses nothing', 'Safety is tracked daily, so it does not belong on the page', 'It is too short to tell the operators what they must do'],
          answer: 'Nobody would pick the opposite, so it chooses nothing',
          why: 'A route picks one thing over another. No sensible firm chooses “work unsafely”, so there is nothing to choose. A route needs no number, and safety may well be on the page if a choice comes with it.',
        },
        {
          q: 'OGSM is a year plan on one page: first the aim in words (O), then the figures (G), the chosen routes (S) and the actions (M). Put the lines in that order.',
          kind: 'order',
          items: ['Be the supplier customers trust', 'Orders on time from 82% to 92% by December', 'Stabilise two machines before buying a third', 'Maintenance lead tackles the biggest fault before March'],
          why: 'Direction, proof, route, then who acts.',
        },
      ],
      situation: {
        scene: 'A plant manager at a parts maker shows you his page. Objective: “Be number one”. Goals: “Growth” and “Quality”. Under Strategies stand eleven running projects. He asks: “Good page, right?”',
        ask: 'What do you say, and what would you work on first?',
        model: 'I’d say it is a good start to have it on one page, and I’d begin at the top. Number one in what, and for whom? Then we turn that sentence into a few numbers with a date. After that we sort the eleven projects: which routes have we really chosen, and which projects serve none of them?',
        rubric: [
          'Asks what the words in the Objective mean',
          'Wants Goals as numbers with a date',
          'Separates chosen routes from a list of projects',
        ],
        pushback: {
          lines: [
            'All eleven projects matter. I can’t call one of them less important.',
            'Numbers limit us. The ambition is bigger than a percentage.',
          ],
          model: 'I understand, each was started for a reason. Choosing a route does not stop the others tomorrow, it shows where your best people go first. And the number doesn’t replace the ambition, it tells us next December whether we got closer. Shall we try it on two projects and see which Goal they move?',
          rubric: [
            'Acknowledges why the projects and the ambition exist',
            'Explains what choosing and numbers add',
            'Offers a small first step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what the four parts of an OGSM are, with a plant as your example.',
      terms: [
        { term: 'OGSM', def: 'A plan on one page: Objective, Goals, Strategies and Measures.' },
        { term: 'Strategy', def: 'A chosen route towards the Objective, where another route was possible.' },
        { term: 'Dashboard', def: 'In OGSM, the numbers that show whether each Strategy is on course.' },
      ],
    },
    // Werkkennis. Adds: run a page with a client: from the words of the Objective to Goals, choosing and dropping strategies, a dashboard number per strategy, the action plan, and the next level down. Recall r0 to r4.
    {
      id: 'perf.goals.ogsmrun',
      gist: 'Build the page from the Objective down, choose few strategies, give each a number and owned actions, then go one level lower.',
      title: 'Filling in an OGSM with a client',
      pre: [
        {
          q: 'A team is making a year plan on one page and starts by listing all its current projects. What is the main risk?',
          options: ['The page will have too little text to be understood', 'The plan describes current work instead of the aim', 'The team will set its goals far too high to reach', 'The projects cannot be given a budget on one page'],
          answer: 'The plan describes current work instead of the aim',
          why: 'Start from where you want to stand. Then ask which work gets you there.',
        },
      ],
      parts: [
        {
          id: 'goals',
          title: 'From O to G',
          teach: [
            'Start at the end, not with the list of actions. Take the Objective word by word and ask: how would we see this? “Trusted to deliver” might show in orders on the promised day and in complaints.\n\nAs our advice, keep two to four Goals, each with the level now, the level to reach and a date.',
          ],
          why: [
            'A list of actions describes what people already do. Working back from the aim shows what is missing and what adds nothing.',
          ],
          simpler: [
            'Think of planning a party. If you start with what is in the cupboard, you get a meal of leftovers. Start with what the guests should enjoy.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'strategies',
          title: 'Choose the strategies',
          teach: [
            'Collect many possible routes first, then choose. The authors set a ceiling of five; we would aim for three.\n\nWrite down what you dropped as well. A “no” list, such as “no third machine this year”, shows the team that a choice was made and saves the argument next month.',
          ],
          why: [
            'A dropped route that was never named tends to return as a side project. Naming it lets people object now, in the room.',
          ],
          simpler: [
            'Think of packing one suitcase. You lay everything on the bed, then decide what stays at home. Saying it out loud stops someone slipping it back in.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'number',
          title: 'A number per strategy',
          teach: [
            'Give each Strategy at least one dashboard number of its own. Pick one that moves before the Goal does, so you learn early whether the route works. The lesson Finding a leading number in the module Indicators that steer teaches how to choose such leading numbers.\n\nIf no number can be found, the Strategy is probably still too vague.',
          ],
          why: [
            'A Goal such as yearly complaints reacts late. A number close to the Strategy tells you within weeks, when changing course is still cheap.',
          ],
          simpler: [
            'Think of baking. The finished cake tells you too late. The oven temperature tells you now whether things are going as intended.',
          ],
          ask: ['r2'],
        },
        {
          id: 'actions',
          title: 'The action plan underneath',
          teach: [
            'Under each Strategy, write the action plan: what, who and by when. We advise one name per action, not a department.\n\nAt each review ask two questions. Is the action done? Did the dashboard number move? Done but no movement means the action or the Strategy needs another look.',
          ],
          why: [
            'A shared action is easy to assume someone else does. Keeping the two questions apart stops a finished to-do list from passing as success.',
          ],
          simpler: [
            'Think of a shared house. “Somebody buys milk” often means no milk. One name and a day, and then a look in the fridge.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'lower',
          model: { id: 'perf.goals.ogsmrun.lower', after: 0 },
          title: 'One level lower',
          teach: [
            'A department can take a Strategy from the page above as its own Objective and write its own page. This is the idea behind hoshin kanri, taught in full at level 3 of the cascade topic: the means of one level become the objectives of the next.\n\nLet the department answer back, as in catchball, before the page is fixed.',
          ],
          why: [
            'This keeps a line of sight: each lower page can point to the line above it that it serves. The reply shows what the level above could not see.',
          ],
          simpler: [
            'Think of a family trip. One person’s task is “arrange the travel”. For that person, the task is now the aim, with its own choices and steps.',
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example, continuing the housing plant.\n\nPlant Strategy 1: stabilise the two bottleneck machines before buying a third.\n\nMaintenance takes it as its Objective: the two machines run when production needs them.\n\nGoal: unplanned stop hours from 14 to 7 a week by September.\n\nStrategy: remove repeat faults rather than speed up repairs.\n\nDashboard: repeat faults per week. Action: the maintenance lead reviews the top fault with operators by March.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “If this action is done and the number stays put, what do we change?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A year plan states its aim in words: “a plant where people want to work”. What is the best way to find figures for it?',
          kind: 'best',
          options: ['Copy the figures that another plant in the group has chosen', 'List the running projects and count how many are finished', 'Ask how you would see it, then choose a few dated figures', 'Leave it in words, since a wish like this cannot be counted'],
          answer: 'Ask how you would see it, then choose a few dated figures',
          close: 'Copy the figures that another plant in the group has chosen',
          why: 'Staff leaving and absence are possible signs. Another plant’s figures may answer another aim.',
        },
        {
          q: 'A year plan on one page picks the routes to a goal (Strategies). A team has thought of nine good ones and wants them all. What is the best next step?',
          kind: 'best',
          options: ['Keep the nine, with a smaller budget per Strategy', 'Choose a few and write down which ones are dropped', 'Merge them into three headings with the nine below', 'Let the manager pick in private and send the page'],
          answer: 'Choose a few and write down which ones are dropped',
          close: 'Merge them into three headings with the nine below',
          why: 'Headings make the page look shorter while the same work competes for the same hours.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A year plan has chosen the route “prevent repeat faults”. Which figure tells you soonest whether that route works?',
          options: ['Yearly complaints from customers', 'Faults that return within a week', 'Maintenance budget spent this year', 'Number of meetings about the faults'],
          answer: 'Faults that return within a week',
          why: 'It sits close to the Strategy and moves early. Meetings and spend show activity, not effect.',
        },
        {
          q: 'A year plan lists a few actions under a chosen route. All are done, but the figure for that route has not moved. What is the best response?',
          kind: 'best',
          options: ['Report the route as completed, since the list is done', 'Add more actions of the same kind to push harder', 'Ask why, and then change the actions or the route', 'Replace the number with one that did move this month'],
          answer: 'Ask why, and then change the actions or the route',
          close: 'Add more actions of the same kind to push harder',
          why: 'Done actions without an effect are information about the route. More of the same assumes the route is right.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A plant has its year plan on one page, with chosen routes. The maintenance department makes a page like it too. How does it connect to the plant’s page?',
          options: ['Maintenance copies the plant’s goals word for word', 'Maintenance turns a route chosen by the plant into its own aim', 'Maintenance writes its page first and the plant adds it up', 'The two pages stay separate and meet in the yearly budget'],
          answer: 'Maintenance turns a route chosen by the plant into its own aim',
          why: 'The route the plant chose becomes the aim for maintenance, with its own figures and routes. So maintenance works on what the plant needs. Copying gives maintenance nothing of its own, and adding up pages only works once a link exists.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A year plan on one page holds numerical goals (Goals). What must be stated with such a goal before you can use it? Select all that apply.',
          kind: 'all',
          options: ['The last meeting’s minutes', 'The level as it is today', 'The running projects', 'The level you want to reach', 'The date it should be met'],
          answers: ['The level as it is today', 'The level you want to reach', 'The date it should be met'],
          why: 'Start, end and date let anyone check it later.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A year plan also names what the firm deliberately will not do this year, the “no” list. Which entry is clearest?',
          options: ['We will not waste money this year', 'We will not add a night shift this year', 'We will not forget about our customers', 'We will not accept poor work from anyone'],
          answer: 'We will not add a night shift this year',
          why: 'It rules out a route someone might well have proposed.',
        },
        {
          q: 'A warehouse puts its year plan on one page with four parts: Objective (aim in words), Goals (figures), Strategies (routes) and Measures (actions and tracking). Where does each line belong?',
          kind: 'match',
          pairs: [
            ['Orders leave complete on the first try', 'Objective'],
            ['Picking errors from 3% to 1% by June', 'Goals'],
            ['Fix the locations before adding scanners', 'Strategies'],
            ['Lena relabels aisle 4 by 15 March', 'Measures'],
          ],
          why: 'Direction, proof, route, then a named action.',
        },
      ],
      situation: {
        scene: 'You run an OGSM session with the service manager of a grid operator. After an hour there is an Objective and, under it, fourteen actions written straight down. There are no Goals and no Strategies. The manager says: “We’re nearly done.”',
        ask: 'How do you take the session further?',
        model: 'I’d say the actions are useful material, and park them on the side. Then we read the Objective and ask how we would see it in a few figures with dates. Next we group the actions by the route they follow, name the routes we choose and those we drop, give each chosen route a number, and put only the actions that serve it back.',
        rubric: [
          'Keeps the actions as material and goes back to Goals',
          'Makes the team choose and drop routes',
          'Gives each Strategy a number and owned actions',
        ],
        pushback: {
          lines: [
            'This is going backwards. We know what has to be done.',
            'My team will never agree on dropping actions.',
          ],
          model: 'You likely do know a lot of it, and nothing gets thrown away. The step back shows which actions move your aim and which only fill the week. Your team need not agree on every action, first on two or three routes. Shall we spend twenty minutes on the Goals and look again?',
          rubric: [
            'Respects what the manager and team already know',
            'Gives a practical reason for the step back',
            'Proposes a bounded next step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you get from an Objective to actions with a client.',
      terms: [
        { term: 'Action plan', def: 'The actions with what, who and by when, in OGSM under each Strategy.' },
        { term: 'Leading number', def: 'A number that moves before the Goal does, so you can still change course.' },
        { term: '“No” list', def: 'The routes a team deliberately decided not to take.' },
      ],
    },
    // Gevorderd. Adds: choose between an OGSM, a strategy map and an A3 (X-matrix named), test the page with goal-setting theory, and decide what stays on the KPI board. Recall r0 to r3.
    {
      id: 'perf.goals.ogsmfit',
      gist: 'Pick the page by the question the client has, then test its goals for clarity, acceptance, ability and feedback.',
      title: 'Does an OGSM fit here?',
      pre: [
        {
          q: 'A team has one stubborn fault and nobody knows the cause. You pick a sheet to start with. Which helps most?',
          options: ['An OGSM (year plan), to set the direction for the team’s year', 'A strategy map, a diagram that links the firm’s aims together', 'An A3, a single sheet to work through that one problem in steps', 'A KPI board, to show the daily number of faults'],
          answer: 'An A3, a single sheet to work through that one problem in steps',
          why: 'With an unknown cause, the first job is to find it. A plan of strategies would be guessing.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three one-pagers',
          teach: [
            'An OGSM answers: what do we choose, and who does what? A strategy map (Kaplan and Norton, 2004) answers: how do our aims lead to one another, from people and process, via customers, up to money? The lesson Strategy maps and testing the links in the module Indicators that steer teaches the strategy map. A problem-solving A3 takes one problem: current state, target, causes, countermeasures, plan and follow-up.',
            'The X-matrix from the cascade topic is a fourth form. It links long-term and yearly objectives, priorities, figures and owners on one sheet, which suits a plant that already cascades across several departments.',
          ],
          why: [
            'Each page is built around a different question. Using one for another leaves that question unanswered, however neat the sheet looks.',
            'The extra links are useful when departments depend on each other. For one small team they are mostly boxes to fill.',
          ],
          simpler: [
            'Think of three kinds of paper at home: a plan for the year, a drawing of how things hang together, and a note for fixing the leaking tap.',
            'Think of a family calendar with every person in a column. It helps a busy household and is heavy for someone living alone.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'which',
          model: { id: 'perf.goals.ogsmfit.which', after: 0 },
          title: 'Which for which client',
          teach: [
            'Our rule of thumb, not a research finding. A team or unit that must choose a direction for the year: OGSM. A management team that disagrees about what drives what: a strategy map first. One problem with an unknown cause: an A3.\n\nSize alone does not decide. A team of 50 may need one A3, and a business unit an OGSM.',
          ],
          why: [
            'The question the client is stuck on tells you where the work is. A familiar template chosen out of habit can hide that the real disagreement is elsewhere.',
          ],
          simpler: [
            'Think of a visit to a doctor. The treatment follows the complaint, not the size of the patient or whatever was used last week.',
          ],
          ask: ['r1'],
        },
        {
          id: 'test',
          title: 'Test the page',
          teach: [
            'Goal-setting research (Locke and Latham, 2002) finds that specific, difficult goals help when there is commitment and people are able and get feedback. So ask of each Goal: is it clear, do its people accept it, can they reach it, do they see progress?\n\nFor each Strategy: does a number move before the Goal does? Note that this research tested goals, not OGSM pages.',
          ],
          why: [
            'A page can be complete in form and still fail on these points. They are where the evidence is stronger than for the page itself.',
          ],
          simpler: [
            'Think of checking a bike before a trip. The frame may look fine, so you test the brakes, tyres and lights, the parts you know can fail.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'kpis',
          title: 'OGSM next to the KPIs',
          teach: [
            'The page is for what must change. The daily KPIs, such as safety or quality, keep running on their own boards. As our advice, do not copy the whole board onto the page.\n\nA figure belongs on the page if a chosen Strategy is meant to move it. A Strategy with a new, unknown method may need a learning goal first, as in level 3 of the first topic.',
          ],
          why: [
            'A page filled with every routine figure no longer shows the choices. Readers cannot tell what deserves extra hours.',
          ],
          simpler: [
            'Think of a to-do list for the month. You do not write “eat” and “sleep” on it, though both matter every day.',
          ],
          example: {
            kind: 'faded',
            text: 'A management team at a grid operator wants an OGSM for next year. In the first talk, the operations head says faster repairs will win customer trust. The finance head says fewer outages will, and that repair speed only costs money. Both want their own line on the page.',
            ask: 'What do you propose before anyone writes the page?',
            reveal: 'The disagreement is about what causes what. Draw the assumed links together, as in a strategy map, and look at what your own data says about each link. Then choose the Strategies on the OGSM, and write down which assumption each one rests on, so a review can test it.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Which question are you stuck on? That decides which page we use.”',
      recall: [
        {
          q: 'Managers disagree on whether staff training really leads to fewer complaints. Which sheet is best for finding out?',
          kind: 'best',
          options: ['An action plan, so the training gets a date and a name', 'A strategy map, a diagram of what leads to what, to test', 'An OGSM (year plan), with both views as separate routes', 'A KPI board, to show the training hours weekly'],
          answer: 'A strategy map, a diagram of what leads to what, to test',
          close: 'An OGSM (year plan), with both views as separate routes',
          why: 'The open question is cause and effect. Listing both views on a plan leaves the argument where it was.',
        },
        {
          q: 'A department of 50 asks for an OGSM, a year plan on one page. Its real trouble is one defect that keeps returning. What is the best advice?',
          kind: 'best',
          options: ['“With 50 people an OGSM is the right size, so let’s fill it in.”', '“Work that defect through on an A3, whatever your headcount.”', '“Split into small teams and let them write their own OGSMs.”', '“Draw a strategy map first, since the department is large.”'],
          answer: '“Work that defect through on an A3, whatever your headcount.”',
          close: '“With 50 people an OGSM is the right size, so let’s fill it in.”',
          why: 'The kind of question picks the page. Headcount alone does not.',
        },
        {
          q: 'A year plan has clear numerical goals and actions, but the team had no say and thinks the goals are absurd. Which condition for a goal to work is missing?',
          options: ['Specific wording of the goals', 'Acceptance of the goal by the team', 'A deadline for the actions', 'A second number on the dashboard'],
          answer: 'Acceptance of the goal by the team',
          why: 'Difficult goals help when people are committed to them. A clear number that nobody accepts does not give that.',
        },
        {
          q: 'A packing department chose “pack right the first time” as a route in its year plan. Which figure belongs with that route on the page?',
          options: ['The safety and quality figures the team already tracks', 'The count of damaged boxes this route aims to bring down', 'The figures that head office has ever asked this team for', 'Whichever figure has looked the best over the last quarter'],
          answer: 'The count of damaged boxes this route aims to bring down',
          why: 'The page shows the change you chose. Routine figures stay on their boards.',
        },
      ],
      practice: [
        {
          q: 'A client comes with a question and you pick the sheet to start with. Match each question to the sheet that fits.',
          kind: 'match',
          pairs: [
            ['“What do we go for next year?”', 'OGSM (year plan on one page)'],
            ['“Does skill really drive our margin?”', 'Strategy map (what leads to what)'],
            ['“Why does this seal keep failing?”', 'A3 (work out one problem)'],
            ['“Do all departments’ priorities line up?”', 'X-matrix (goals across departments)'],
          ],
          why: 'Direction, cause between aims, one problem, and alignment across departments.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team gets a hard numerical goal. Which things that you observe make it more likely to work, according to research? Select all that apply.',
          kind: 'all',
          options: ['The team was heard before the goal was set', 'There are as many goals as ways to reach them', 'The crew has the tools and training for it', 'The page is printed in the official house colours', 'A weekly figure shows them how far they are'],
          answers: ['The team was heard before the goal was set', 'The crew has the tools and training for it', 'A weekly figure shows them how far they are'],
          why: 'Commitment, ability and feedback come from the research. Layout and equal counts do not.',
        },
        {
          q: 'A year plan picks a route that asks a team to use a method that is new to everyone. What is the best first numerical goal?',
          kind: 'best',
          options: ['A hard output figure from the first week on', 'Find out by June which way of working works', 'No goal until the method is fully known', 'The same figure as an experienced team has'],
          answer: 'Find out by June which way of working works',
          close: 'No goal until the method is fully known',
          why: 'For a new task a goal to learn helps more than a goal on the outcome. It still has a date and a result you can check. An experienced team’s figure assumes a method this team does not have yet.',
        },
      ],
      situation: {
        scene: 'A business unit director at a parts maker says: “Every team writes an OGSM by the end of the month.” One of them, a toolroom of six people, spends its year on repair jobs that arrive unplanned. Its leader asks you what to put on the page.',
        ask: 'What do you advise the toolroom leader and the director?',
        model: 'I’d ask the leader what the toolroom wants to change this year. If that is one stubborn problem, an A3 serves better and can hang under a line on the unit’s page. If it is mainly keeping up with repairs, a few daily figures are enough. I’d take that to the director as an offer: the toolroom shows its link to the unit’s page in one line.',
        rubric: [
          'Asks what the team wants to change before picking a page',
          'Offers a fitting alternative to a full OGSM',
          'Keeps a visible link to the director’s page',
        ],
        pushback: {
          lines: [
            'The director wants the same format everywhere. Don’t make me the exception.',
            'An empty page looks as if we have no ambition.',
          ],
          model: 'I see why you don’t want to stand out. The director likely wants to see how you contribute, and we can show that: one line from the unit’s page, what you will change, and a figure. That is not empty. Shall I join you when you show it to him?',
          rubric: [
            'Takes the worry about standing out seriously',
            'Looks for what the director needs behind the format',
            'Offers concrete support',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds when you would use an OGSM and when an A3 or a strategy map.',
      terms: [
        { term: 'A3', def: 'One problem on one sheet: state, target, causes, countermeasures, plan, follow-up.' },
        { term: 'Strategy map', def: 'A drawing of how objectives are assumed to cause one another.' },
        { term: 'Commitment', def: 'People’s resolve to reach a goal; goal-setting research names it as a condition.' },
      ],
    },
    // Expert. Adds: weigh where a page fails in an organisation (activities as strategy, no owner, written by the consultant, no review, blame), answer a claim of "proven", and test a client's page with questions. Recall r0 to r4.
    {
      id: 'perf.goals.ogsmtest',
      gist: 'A neat page can still fail: activities posing as choices, goals without owners, no review, and claims of proof nobody can show.',
      title: 'Where a one-pager fails',
      pre: [
        {
          q: 'A consultant writes a client’s year plan on one page on their own, and it looks excellent. What is the biggest risk?',
          options: ['The page is too short for head office to approve', 'The people who must act do not treat it as theirs', 'The page will be judged on layout instead of content', 'The aim in words sounds different from what people are used to'],
          answer: 'The people who must act do not treat it as theirs',
          why: 'Goals work better when people are committed to them. A page handed over gives little reason to be.',
        },
      ],
      parts: [
        {
          id: 'activities',
          title: 'Activities posing as strategies',
          teach: [
            '“Run a training programme” or “introduce the new system” are activities. They say what will be done, not which route was chosen or why.\n\nAsk: what do you expect this to change, and what else could you have done for that? The answer is often the real Strategy, and the activity moves to the action plan.',
          ],
          why: [
            'An activity can be completed while nothing improves. If the page calls it a Strategy, finishing it looks like success and the question of effect is never asked.',
          ],
          simpler: [
            'Think of someone who says the plan is “go to the gym”. What is it for: strength, sleep, meeting people? The answer may point to quite another route.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'owners',
          title: 'Goals nobody owns',
          teach: [
            'A Goal owned by “the team” or “all departments” has no one who must raise the alarm. As our advice, give each Goal and Strategy one name, with the standing to ask others for help.\n\nWatch who wrote the page. If you wrote it for the client, the named owner may never have accepted it.',
          ],
          why: [
            'An owner without any say over the means can only report. A name helps when that person can actually move something and helped shape the line.',
          ],
          simpler: [
            'Think of a plant in a shared office. Everyone likes it and nobody waters it, until one person says it is theirs and has a watering can.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rhythm',
          title: 'A page without a rhythm',
          teach: [
            'A page that is written in January and opened in December is a poster. Agree before you start when the dashboard is reviewed, by whom, and what may change.\n\nThen weigh how a red figure is received. If it brings blame, people can learn to report green. How this review connects to the other meetings is in the lesson A rhythm that keeps running in the module Rhythm and reviews.',
          ],
          why: [
            'Goal-setting research names feedback as a condition. Without a review there is little of it, and the page cannot be corrected while it matters.',
          ],
          simpler: [
            'Think of a sailing route drawn once and never checked at sea. Wind and current push you off, and you find out at the wrong harbour.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'proof',
          model: { id: 'perf.goals.ogsmtest.proof', after: 0 },
          title: 'Honest about the evidence',
          teach: [
            'When a client calls OGSM “proven”, ask which study, and say what you know. The Dutch authors themselves call it proven, but we found no peer-reviewed study of OGSM. Many users make it popular, not proven.\n\nParts of it have better support: research on specific goals with commitment and feedback. That supports those habits, not the page as a whole.',
          ],
          why: [
            'A promise you cannot back comes back to you when results lag. An honest answer keeps room to change the page without anyone losing face.',
          ],
          simpler: [
            'Think of a lunchbox sold as making children smarter. Good food may help, but that does not show that this particular box does anything.',
          ],
          ask: ['r3'],
        },
        {
          id: 'questions',
          title: 'Questions that test a page',
          teach: [
            'What did you choose not to do? Who owns each Goal, and did they help write it? Which figure would tell you a Strategy is not working, and what happens then? When did the page last change?\n\nAsk them kindly. You are testing the page together, not grading the people who wrote it.',
          ],
          why: [
            'These questions reach what the layout hides. A page can have every box filled and still have no answer to any of them.',
          ],
          simpler: [
            'Think of looking at a second-hand car. The paint shines, so you ask who drove it, what broke, and when it was last serviced.',
          ],
          example: {
            kind: 'faded',
            text: 'A plant director shows a page an earlier consultant wrote. Strategies: “launch a culture programme” and “implement the planning tool”. Every Goal is owned by “management team”. All boxes are green, and the page has not changed in ten months. The director wants you to roll the format out to all teams.',
            ask: 'What do you do before any roll-out?',
            reveal: 'Test the existing page first with those responsible: what each programme should change, who owns each Goal by name, what a red figure would look like and when the page is reviewed. Say that rolling out now would copy these gaps to every team. Offer to repair one page and run one review before deciding about the rest.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Which figure would make you change this page, and who would say so?”',
      recall: [
        {
          q: 'A year plan lists, among the routes the firm chose (Strategies), “roll out 5S training”, a course on keeping a tidy workplace. What is the best question?',
          kind: 'best',
          options: ['“How many people will attend the training this year?”', '“What should this change, and what other routes exist?”', '“Which training firm gives the best price per person?”', '“Can the training be finished before the summer break?”'],
          answer: '“What should this change, and what other routes exist?”',
          close: '“How many people will attend the training this year?”',
          why: 'It looks for the choice behind the activity. Attendance counts the activity itself.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'On a year plan on one page, every goal has “the management team” as its owner. What is the best advice?',
          kind: 'best',
          options: ['Agree with them who takes each goal and has room to act', 'Leave it, since managers are jointly responsible anyway', 'Give all goals to the quality manager, who keeps the page', 'Add a column showing which meeting will discuss each goal'],
          answer: 'Agree with them who takes each goal and has room to act',
          close: 'Add a column showing which meeting will discuss each goal',
          why: 'With one name you know who acts when the number falls behind, provided that person is allowed to act. A meeting discusses but does not act, and a keeper of the page usually cannot move the goals.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A company’s figure overview has been all green for months while customers complain more. What do you check first?',
          options: ['Whether a red figure can be reported without being blamed', 'Whether all targets can go up ten percent next year', 'Whether customers now expect more than they did before', 'Whether the aim in words can be made more inspiring'],
          answer: 'Whether a red figure can be reported without being blamed',
          why: 'Constant green beside a worsening result suggests the figures or the reporting. Fear of blame is one possible cause to rule out.',
        },
        {
          q: 'OGSM is a year plan on one page. A client says: “It is proven, big firms all use it.” What is the best reply?',
          kind: 'best',
          options: ['“Agreed, so we can safely expect better results this year.”', '“It is popular; I found no study that tested OGSM itself.”', '“It is unproven, so I advise you to drop the whole page.”', '“Goal research has proven that the OGSM page works well.”'],
          answer: '“It is popular; I found no study that tested OGSM itself.”',
          close: '“It is unproven, so I advise you to drop the whole page.”',
          why: 'It is accurate and leaves the page usable. Lack of a study is not proof that it fails.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A plant’s year plan has been on the wall for a year. Which question best tests whether it still steers decisions?',
          kind: 'best',
          options: ['“Do the boxes on the page have some text in them?”', '“Has everyone in the company received a copy by now?”', '“What kind of result would make you change a line?”', '“Would you say the Objective sounds ambitious enough?”'],
          answer: '“What kind of result would make you change a line?”',
          close: '“Would you say the Objective sounds ambitious enough?”',
          why: 'A page that no result could change is not steering anything.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In a year plan, routes should be choices: this and not that. Which lines are just activities written down as routes? Select all that apply.',
          kind: 'all',
          options: ['Introduce the new planning software', 'Organise monthly customer visits', 'Serve fewer clients, but faster', 'Prevent faults, not speed repairs', 'Set up a culture programme'],
          answers: ['Introduce the new planning software', 'Organise monthly customer visits', 'Set up a culture programme'],
          why: 'The other two name a route and, in the same line, the route left aside.',
        },
        {
          lintOk: 'select-all, no single key: the absolute word is in a right answer; the other options are plausible ideas',
          q: 'A team has put its year plan on one page. Which signs show that the page has become a poster that no longer steers anything? Select all that apply.',
          kind: 'all',
          options: ['A figure turned red last week', 'No review date is agreed', 'A team asked to drop an action', 'The lines have never been changed', 'Owners cannot say their figure'],
          answers: ['No review date is agreed', 'The lines have never been changed', 'Owners cannot say their figure'],
          why: 'A red figure and a request to drop an action show the page is in use.',
        },
        {
          q: 'A client has a year plan on one page that is full of loose activities and steers nothing. You help to improve it. Put the steps in a sensible order.',
          kind: 'order',
          items: ['Ask what the writers meant to change', 'Turn activities back into chosen routes', 'Agree an owner for each line with them', 'Fix when those owners review the figures'],
          why: 'Intent first, then the choice, then who carries it, then how it is followed.',
        },
      ],
      situation: {
        scene: 'At a grid operator, a director asks you to write the OGSM for her maintenance department: “You know the method. My managers are too busy. I want a draft on my desk that they just sign.”',
        ask: 'How do you respond?',
        model: 'I’d say I can prepare material and run the sessions, but the choices have to be theirs, or they will sign and carry on as before. I’d propose two short sessions with her managers: one on the Objective and Goals, one on Strategies and owners. I bring examples and questions, they decide, and we agree the first review date in the room.',
        rubric: [
          'Declines to make the choices for the people who must act',
          'Offers a practical way that respects their time',
          'Includes owners and a review rhythm',
        ],
        pushback: {
          lines: [
            'I’m paying you to save their time, not to use it.',
            'They have signed plans before. It was never a problem.',
          ],
          model: 'That’s fair, their time is scarce and I’ll use as little as I can. I do the preparation; they only make the choices. A signature shows they saw the page. It may be worth asking what changed after the last plan. Would two sessions of ninety minutes be workable?',
          rubric: [
            'Takes cost and time seriously',
            'Separates signing from owning without accusing anyone',
            'Makes a concrete, limited proposal',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you test a client’s OGSM page and what you say about the evidence.',
      terms: [
        { term: 'Activity', def: 'Something you do; on its own it does not say which route you chose or why.' },
        { term: 'Owner', def: 'One named person who follows a line, can act on it and raises the alarm.' },
        { term: 'Peer-reviewed study', def: 'Research checked by other researchers before a journal publishes it.' },
      ],
    },
  ],
};
