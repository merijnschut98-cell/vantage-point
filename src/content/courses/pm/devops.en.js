// pm.devops (English): DevOps and delivery: the CI/CD pipeline and test automation, DORA metrics, release and environment management, IT service management and incidents.
export default {
  lessons: [
    {
      id: 'pm.devops.pipeline',
      gist: 'DevOps breaks down the wall between building and running with a pipeline: an automated line that sends every change through the same steps.',
      film: 'pm.devops.pipeline',
      title: 'What DevOps is, and what a pipeline does',
      pre: [
        {
          q: 'A software team at a factory puts new code live once a quarter, after a week of manual testing. What usually happens with such a big quarterly release?',
          options: [
            'It often goes well, because there was a week of testing',
            'Users notice little, because it is a single moment',
            'It holds many changes, so a fault is hard to trace',
            'The team can then spend a quiet quarter on new features',
          ],
          answer: 'It holds many changes, so a fault is hard to trace',
          why: 'The more changes go live at once, the bigger the chance of a fault and the harder it is to find which change caused it. DevOps therefore works in small steps.',
        },
      ],
      parts: [
        {
          id: 'wall',
          title: 'Why DevOps exists',
          teach: [
            'IT used to have two camps. Developers (development) built new software; operators (operations) kept the systems running. One side wanted fast change, the other wanted calm. Code was “thrown over the wall”.\n\nDevOps is the way of working that removes that wall: one team is responsible for building and running, and automates everything that recurs. The word appeared around 2009, when Patrick Debois organised the first DevOpsDays in Ghent, Belgium.',
          ],
          why: [
            'Whoever builds wants change; whoever runs wants calm. While they are separate teams, one team passes the risk on to the other. A team that builds and runs feels for itself what its choices cost.',
          ],
          simpler: [
            'Picture a bike shop where an employee designs bikes and a colleague handles every complaint about broken chains. The designer never hears that the chain is too weak. If the same person designs and repairs, the design changes quickly.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'line',
          title: 'The pipeline as a conveyor belt',
          teach: [
            'The heart of DevOps is the pipeline: an automated conveyor that takes every change to the code through the same steps, from developer to user.\n\nIt starts with version control: a system, usually Git, that keeps every version of the code and shows who changed what. A developer saves a change with a commit: a small package of changes with a short explanation.',
          ],
          why: [
            'A conveyor works because every product gets the same steps. By sending every change over the same belt, the outcome no longer depends on who happens to do it. Version control makes every step traceable.',
          ],
          simpler: [
            'Picture a parcel sorting centre: every parcel passes the same belts and scanners, no matter who sent it. A logbook records who took in each parcel and when. That way you can see where something went wrong.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'steps',
          title: 'The four steps of the belt',
          teach: [
            'After a commit the pipeline starts by itself. Step 1 is the build: the code is turned into something a computer can run. Step 2: automated tests check that everything still works.\n\nStep 3: the result is stored as an artefact, a fixed package that stays as it is. Step 4: that artefact is installed on a test environment and later on the real systems. If a step fails, the conveyor stops and the team is told at once.',
          ],
          why: [
            'Each step checks something the previous step cannot. That is why the belt stops as soon as a step fails: what is not right yet must not move on towards the real systems.',
          ],
          simpler: [
            'Think of the baggage belt at an airport: the suitcase is weighed, scanned and only then loaded on the plane. If a step fails, the belt stops and the suitcase does not go on.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'lean',
          title: 'Lean and the factory floor',
          teach: [
            'For a Lean consultant this is familiar. A pipeline works like standard work for software: every change follows the same route, so the outcome is predictable. Stopping at a fault is jidoka, the Toyota idea that a machine stops as soon as something goes wrong, so faults are not passed on.\n\nAnd small commits are like small batches: less work in between, and you see sooner what goes wrong. In proposals such a pipeline is often called CI/CD (continuous integration and continuous delivery); both come in the next lessons.',
            'What you hear in factories: “We are not a software company, DevOps is not for us.” But an MES (Manufacturing Execution System, the system that tracks orders and production on the floor), label software and links to the ERP are changed more and more often.\n\nA sharp question: “How does a change get from the developer to the floor today, and which steps are manual?” Every manual step is a place where errors and waiting arise.',
          ],
          why: [
            'Standard work makes the outcome predictable, because every change follows the same route. Stopping at a fault keeps that fault small. Small changes show where it went wrong.',
            'Wherever something changes often, the same waiting time and the same chance of faults appear, in a factory too. Every manual step is a moment where something gets lost or waits.',
          ],
          simpler: [
            'Think of a tram that runs the same line every day: the route is fixed, so the arrival is predictable. If a door will not close, the tram stays put until it is fixed, instead of driving on with an open door.',
            'Picture a school that says: we are not a travel agency, so we need not plan anything. Yet every school trip still has to be arranged, with lists, buses and signatures. Do that by hand, and every class waits for someone.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'demo',
          title: 'A change through the pipeline',
          film: true,
          example: {
            kind: 'worked',
            text: 'A dairy plant has its supplier make a small change to the label software: the best-before date must be in a larger font. This is how that change runs through the pipeline.\n\n09:00 The developer makes a commit with the note “larger date on label”. 09:01 The pipeline starts: the build takes 3 minutes. 09:04 The automated tests run for 8 minutes and check, among other things, that the date is still in the right format. 09:12 The artefact, version 4.7.1, is stored. 09:15 It is on the test environment; the quality department prints a test label.\n\nTotal: 15 minutes from commit to test environment, without a single manual step.',
          },
          ask: [
            'r2',
          ],
        },
      ],
      said: 'What you hear from an IT manager: “Every release here is a weekend job with pizza and sweat. That’s why we only do four a year.”',
      recall: [
        {
          q: 'A version has passed its tests on the test environment. On Friday a developer proposes to build the code again for the real systems, so that the latest small edits come along. What do you say?',
          options: [
            'Agree: the build step turns the latest code into software that will run',
            'Agree: the package passed its tests this week, so that covers small edits too',
            'Refuse: that new build makes a different package, one that nobody has tested',
            'Refuse: a Friday is a bad day for a new build, so those edits wait till Monday',
          ],
          answer: 'Refuse: that new build makes a different package, one that nobody has tested',
          hint: 'Which thing did the tests actually look at?',
          why: 'A new build from newer code is a new package. Test results belong to the package that was tested, so the edits go through the belt first.',
        },
        {
          q: 'A pipeline takes new code automatically from the developer to the user. On the way an automated test fails. What happens then?',
          options: [
            'The change goes through and the test is repeated later',
            'The change stops here and the team is told at once',
            'The test is skipped if the build did succeed',
            'The artefact goes ahead to the test environment',
          ],
          answer: 'The change stops here and the team is told at once',
          why: 'Like jidoka in Lean: stop at a fault, so you don’t pass it on to the next step.',
        },
        {
          q: 'What is an artefact in a pipeline?',
          hint: 'Follow a new version from the developer to the factory floor and name what travels along.',
          options: [
            'The fixed package of built software that no longer changes',
            'The report with the test results and the findings for that version',
            'The list of changes since the previous version',
            'A temporary copy of the code to build from',
          ],
          answer: 'The fixed package of built software that no longer changes',
          why: 'Because the artefact no longer changes, you know for sure that exactly what was tested reaches the real systems.',
        },
        {
          q: 'Which problem did DevOps set out to solve?',
          options: [
            'Too few servers for the new software',
            'Too expensive licences for the development tools and the test environments',
            'Too many meetings between IT and the business about the software',
            'The wall between builders who want change and operators who want calm',
          ],
          answer: 'The wall between builders who want change and operators who want calm',
          why: 'DevOps gives building and running to one team and automates the hand-over, so code no longer goes over the wall.',
        },
        {
          kind: 'match',
          q: 'Match each term to what it is.',
          pairs: [
            [
              'Version control',
              'Keeps every version of the code and shows who changed what',
            ],
            [
              'Commit',
              'A small package of changes with a short explanation',
            ],
            [
              'Pipeline',
              'An automated conveyor from developer to user',
            ],
          ],
          why: 'Version control is the memory of the code, a commit is one saved change in it, and after that commit the pipeline gets to work by itself.',
        },
        {
          kind: 'order',
          q: 'Put the steps a pipeline runs after a commit in the right order.',
          items: [
            'Build the code (build)',
            'Run the automated tests',
            'Keep the tested result as an artefact',
            'Install the artefact on the test environment',
          ],
          why: 'There must be something that runs first, then you test it, then you keep exactly what was tested, and that package goes to the test environment next.',
        },
      ],
      situation: {
        scene: 'You are doing a Lean scan at a meat processor. The IT team updates the MES (Manufacturing Execution System, the system that tracks orders and production on the floor) four times a year, each time a whole weekend with ten people. The IT manager asks you: “You do Lean, right? How do you see this?”',
        ask: 'What do you say, with the idea of a pipeline in mind?',
        model: '“I see the same as with big batches in production: many changes wait for months and then go through at once. If something breaks, nobody knows which change it was. I would map the steps of one change, from developer to floor, and see which are manual. We automate those first, so you can do smaller updates more often and more calmly.”',
        rubric: [
          'Compares the quarterly release with a big batch',
          'Proposes mapping the route of one change',
          'Links automation to smaller, calmer updates',
        ],
        pushback: {
          lines: [
            '“Updating more often means more risk on the floor. The plant manager really doesn’t want that.”',
            '“We have no time to build a pipeline, we’re busy enough with the updates themselves.”',
          ],
          model: '“I understand. A small update touches less at once, so if something goes wrong you see straight away what it was. Don’t start with everything: pick one step that costs hours every weekend now, for example the tests, and automate that first. You earn that time back at the next update.”',
          rubric: [
            'Explains that small updates carry less risk each time',
            'Proposes a small first step instead of everything',
            'Shows that the investment pays itself back',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a plant manager what a pipeline is, using the conveyor as a comparison.',
      terms: [
        {
          term: 'DevOps',
          def: 'Way of working in which one team builds software and keeps it running, and automates everything that recurs.',
        },
        {
          term: 'Pipeline',
          def: 'Automated series of steps every change to the code goes through, from commit to the real systems.',
        },
        {
          term: 'Version control',
          def: 'System, usually Git, that keeps every version of the code and shows who changed what.',
        },
        {
          term: 'Commit',
          def: 'A saved package of changes to the code, with a short explanation.',
        },
        {
          term: 'Build',
          def: 'The step that turns code into software a computer can run.',
        },
        {
          term: 'Artefact',
          def: 'The fixed package of built software that the pipeline stores and installs further unchanged.',
        },
      ],
    },
    {
      id: 'pm.devops.tests',
      gist: 'The test pyramid says: many fast unit tests, fewer integration tests, few end-to-end; and a flaky test teaches the team to ignore red alerts.',
      title: 'Test automation: unit, integration and end-to-end',
      pre: [
        {
          q: 'A team has 2,000 automated tests. Which kind of test runs fastest?',
          options: [
            'A test that runs a whole order through MES and ERP',
            'A test that checks whether the MES reads the database',
            'A test that checks one small piece of code on its own',
            'A test in which someone goes through the screens one by one by hand',
          ],
          answer: 'A test that checks one small piece of code on its own',
          why: 'A unit test touches no database, network or screen, so it takes milliseconds. Tests across the whole system take seconds to minutes.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'The three kinds of test',
          teach: [
            'An automated test is a small program that checks whether the software does what it should. It gives a fixed input and checks whether the outcome is right. Run in the pipeline, it checks every change again, without anyone having to click.\n\nThere are three kinds, from small to large: unit tests, integration tests and end-to-end tests.',
            'A unit test checks one small piece of code, for example the function that calculates a best-before date, on its own. It takes milliseconds. A team often has thousands.\n\nAn integration test checks whether two parts work together properly, for example whether the MES reads an order correctly from the database. It takes longer, because real components are involved.',
          ],
          why: [
            'A test repeats the same check the same way every time. Because the pipeline runs it on every change, nobody has to remember that something must be checked.',
            'The smaller the piece you test, the less takes part and the faster the answer comes. An integration test adds real parts and becomes slower because of it.',
          ],
          simpler: [
            'Think of the test button on a smoke detector: you press it and a fixed sound shows that it still works. An automated test is such a button for software, except the pipeline presses it by itself on every change.',
            'Think of a pram you check before lending it out. Testing the brake is quick. Whether brake and wheel work together takes a bit more time, because you must let the pram roll a little way.',
          ],
          ask: [
            'r1',
            'r0',
          ],
        },
        {
          id: 'pyramid',
          title: 'The test pyramid',
          teach: [
            'An end-to-end test plays through a whole task the way a user does it: create an order in the ERP, start it on the line, print the label. It is closest to reality, but slow and fragile: a button that moves can already make it fail.\n\nThat is why many teams recommend the test pyramid: many unit tests at the bottom, fewer integration tests, and few end-to-end tests at the top. Mike Cohn made this picture popular in 2009.',
          ],
          why: [
            'A test that replays the whole chain touches many parts, so it is slow and breaks easily. That is why you keep few of them and catch most faults with fast tests at the bottom.',
          ],
          simpler: [
            'Think of a garage checking a car. Measurements on separate parts go quickly. A full test drive through town tells the most, but takes an afternoon and a traffic jam can spoil it. So you do many measurements and few test drives.',
          ],
          example: {
            kind: 'worked',
            text: 'A supplier of MES software (MES: the system that tracks orders and production on the floor) has these tests in its pipeline.\n\nUnit tests: 3,000 at an average of 0.02 seconds. That is 3,000 × 0.02 = 60 seconds, 1 minute.\nIntegration tests: 200 at 1.5 seconds. 200 × 1.5 = 300 seconds, 5 minutes.\nEnd-to-end tests: 20 at 45 seconds. 20 × 45 = 900 seconds, 15 minutes.\n\nTotal 21 minutes. The 20 end-to-end tests, less than 1% of all tests, take 15 of the 21 minutes. That is the reason for the pyramid: if you want a faster pipeline, look first at the slow tests at the top.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'flaky',
          title: 'The flaky test',
          teach: [
            'A well-known trap is the flaky test: a test that sometimes passes and sometimes fails, without the code having changed. For example because it depends on the time of day or on a slow network.\n\nFlaky tests are dangerous because the team starts ignoring red alerts. Then nobody stops at a real fault any more. It is the same as an andon light that keeps giving false alarms: after a week nobody looks.',
          ],
          why: [
            'A test that sometimes fails for no reason teaches the team that red means nothing. Once red means nothing, a real fault no longer stands out.',
          ],
          simpler: [
            'Think of a car alarm that goes off every night because of a cat on the bonnet. After a week nobody turns over any more. The night someone really is at the door, the whole street sleeps on.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'debate',
          title: 'What experts argue about',
          teach: [
            'What experts argue about: is the pyramid still the right shape? Some argue for more integration tests, because most faults sit between systems. The direction stays the same: many fast tests, few slow ones.\n\nA sharp question for a supplier: “How long do your automated tests take, and which parts do you still test by hand?” If the answer is “we test everything by hand in the acceptance week”, you know where the delay is.',
          ],
          why: [
            'Most faults sit where systems meet, which is why some teams want more integration tests. The aim stays the same: fast tests do most of the work and slow tests are rare.',
          ],
          simpler: [
            'Think of a house move: most damage does not happen inside the cupboards but while carrying them through the narrow hallway. So you would rather check often how cupboards fit through the hallway, and walk the whole route only now and then.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What a tester says: “That test is just flaky, hit re-run again. It usually passes then.”',
      recall: [
        {
          q: 'A colleague checked the best-before date function by hand when it was written, and it was right. Months later someone edits the code around it. What does a unit test for that function add in the pipeline?',
          options: [
            'Little: the function was checked at the time and was found to be right',
            'A lot: a wrong date shows up at this edit, before it reaches a label',
            'Little: edits around a function leave its outcome the way it was before',
            'A lot: it shows that label printer and database still work together',
          ],
          answer: 'A lot: a wrong date shows up at this edit, before it reaches a label',
          hint: 'Compare what a check by hand and a test in the pipeline each tell you, and when.',
          why: 'A check by hand says something about that day only. The unit test repeats it at each change, so a side effect of an edit is caught straight away.',
        },
        {
          q: 'What does an integration test check?',
          hint: 'Look at what each option puts to the test, and how large that is.',
          options: [
            'Whether one function on its own gives the right outcome',
            'Whether a user can complete the whole task',
            'Whether the server has enough memory and processing power',
            'Whether two parts of the system work together properly',
          ],
          answer: 'Whether two parts of the system work together properly',
          why: 'For example the MES and the database. A unit test checks one piece on its own; an end-to-end test the whole task.',
        },
        {
          q: 'What does the test pyramid say?',
          hint: 'Turn the shape into a rule about how many, and ask why that would pay off.',
          options: [
            'Many fast unit tests, fewer integration tests, few end-to-end',
            'Mostly end-to-end tests, because they are the closest to practice',
            'Roughly as many of the three kinds, for balance',
            'Test by hand first, automate afterwards',
          ],
          answer: 'Many fast unit tests, fewer integration tests, few end-to-end',
          why: 'That keeps the pipeline fast and finds most faults early, while a few broad tests check the whole chain.',
        },
        {
          q: 'Why is a flaky test (a test that sometimes fails without the code changing) dangerous?',
          hint: 'Think about what a failed test is for, and who has to act on it.',
          options: [
            'It makes the pipeline run too long',
            'The team starts ignoring red alerts, even for real faults',
            'It checks too many parts of the system at once',
            'It makes the build bigger than needed',
          ],
          answer: 'The team starts ignoring red alerts, even for real faults',
          why: 'Like an andon light that often gives false alarms: people stop reacting, and then a real fault slips through.',
        },
        {
          kind: 'order',
          q: 'Put the kinds of test in order from small to large: how much they check at once.',
          items: [
            'Unit test',
            'Integration test',
            'End-to-end test',
          ],
          why: 'A unit test touches one piece of code, an integration test adds real parts, and an end-to-end test replays the whole action.',
        },
        {
          kind: 'all',
          q: 'A test team discusses how to set up its tests. What is true? Pick all the right answers.',
          options: [
            'Some argue for more integration tests, because most faults sit between systems',
            'If a team tests by hand in an acceptance week, changes wait for that week',
            'You fix a flaky test by simply running it again and again',
            'People agree on the main line: many fast tests, few slow ones',
            'Adding more end-to-end tests makes the pipeline faster',
          ],
          answers: [
            'Some argue for more integration tests, because most faults sit between systems',
            'If a team tests by hand in an acceptance week, changes wait for that week',
            'People agree on the main line: many fast tests, few slow ones',
          ],
          why: 'The direction stays many fast and few slow tests, and testing by hand in an acceptance week is where the waiting sits. Rerunning a flaky test hides the problem, and more slow tests make the pipeline slower.',
        },
      ],
      situation: {
        scene: 'A plastics processor is having a new link built between the weighing scales and the MES. The supplier says: “We test everything thoroughly by hand in the last two weeks.” The project lead asks you whether that is enough.',
        ask: 'What do you advise, and which questions do you ask the supplier?',
        model: '“Testing by hand at the end means faults turn up late, and with every small change you have to go through everything again. I would ask: which automated tests run on every change? Is there a test that checks a weight arrives correctly in the MES? And how long do those tests take? I would ask in the contract for automated tests on the link, not just a test week.”',
        rubric: [
          'Explains why only manual testing at the end is late and costly',
          'Asks about automated tests per change, with a concrete example',
          'Makes it enforceable through the contract',
        ],
        pushback: {
          lines: [
            '“Automated tests cost extra build time. The customer doesn’t pay for that.”',
            '“Our testers know the system inside out, they find everything.”',
          ],
          model: '“The first time it costs time, that’s true. But this link will last for years and be changed often; every manual test round then costs you days again. And good testers are valuable, especially for what can’t be automated. Don’t have them check the same thing every time that a test does in a minute.”',
          rubric: [
            'Acknowledges the extra cost up front',
            'Works out the repeated manual rounds',
            'Gives the testers a role instead of sidelining them',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between a unit test, an integration test and an end-to-end test, with an example from a factory.',
      terms: [
        {
          term: 'Automated test',
          def: 'Small program that checks with a fixed input whether the software gives the right outcome, without anyone clicking.',
        },
        {
          term: 'Unit test',
          def: 'Test that checks one small piece of code on its own. Takes milliseconds.',
        },
        {
          term: 'Integration test',
          def: 'Test that checks whether two parts of a system work together, such as an application and its database.',
        },
        {
          term: 'End-to-end test',
          def: 'Test that plays through a whole task as a user does it. Realistic, but slow and fragile.',
        },
        {
          term: 'Test pyramid',
          def: 'Rule of thumb: many fast unit tests, fewer integration tests and few slow end-to-end tests.',
        },
        {
          term: 'Flaky test',
          def: 'Test that sometimes passes and sometimes fails without the code changing, so the team starts ignoring alerts.',
        },
      ],
    },
    {
      id: 'pm.devops.trunk',
      gist: 'Continuous integration means everyone merges into the trunk at least daily, with build and tests; a branch that stays apart for weeks is inventory.',
      title: 'Continuous integration and trunk-based development',
      pre: [
        {
          q: 'Two developers each work six weeks on their own copy of the code and then combine them. What often happens?',
          options: [
            'Combining goes by itself, version control handles it',
            'They changed the same parts differently and spend days untangling',
            'Tests become unnecessary, since both tested their own part',
            'They pick the newest copy and discard the other',
          ],
          answer: 'They changed the same parts differently and spend days untangling',
          why: 'The longer apart, the further the copies drift. That is called integration pain.',
        },
      ],
      parts: [
        {
          id: 'branch',
          title: 'Branches and merge conflicts',
          teach: [
            'In version control a developer often works on a branch: a separate copy of the code, so he can build without disturbing others. The main line where everything comes together is called the trunk or main.\n\nThe longer a branch stays apart, the further it drifts from the trunk. When combining (merging), merge conflicts arise: two people changed the same lines differently, and someone has to work out by hand what is right.',
          ],
          why: [
            'A copy nobody updates falls behind the original. The more time passes, the more lines others have changed in the meantime. That clashes at merge time.',
          ],
          simpler: [
            'Think of a family where everybody updates a private copy of the shopping list without sharing it. After a week every copy says something different. Then somebody must work out line by line what is right.',
          ],
          ask: [
            'r4',
            'r0',
          ],
        },
        {
          id: 'ci',
          title: 'Continuous integration is a habit',
          teach: [
            'Continuous integration (CI) is the answer: everyone merges their work into the trunk at least daily, and every merge runs the build and the automated tests. That way you find a conflict or fault within minutes, while you still remember what you did.\n\nThe CI in CI/CD is therefore not a tool but a habit. A team with a CI server that only merges after weeks is not doing continuous integration.',
          ],
          why: [
            'A fault is cheapest to find right after you made it, because you still remember what you did. That is why CI uses small daily merges and an automatic check on every merge.',
          ],
          simpler: [
            'Think of a group trip where everybody writes their spending in the shared notebook every evening. If something does not add up, everybody still remembers that day. Whoever settles up after weeks digs through a heap of receipts.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'trunk',
          title: 'Trunk-based development',
          teach: [
            'Trunk-based development goes a step further: branches live a few hours to a day at most. DORA, the research programme behind the State of DevOps reports, lists as signs: three or fewer active branches, merging at least daily, and no code freeze (a period in which nobody may add code).\n\nThe opposite is feature branches that live for weeks, followed by an integration phase. DORA links those to lower performance.',
          ],
          why: [
            'The shorter a branch lives, the less others change in the meantime and the smaller the chance of a conflict. A code freeze is needed when merging feels scary; with short branches it does not.',
          ],
          simpler: [
            'Think of a slip road onto the motorway: cars merge calmly between the other traffic. If they all wait until the end of the day and then drive on together, it jams up.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'small',
          title: 'Cutting work into small pieces',
          teach: [
            'How is that possible when a feature is weeks of work? By cutting the work into small pieces that can each go safely into the trunk, even though the feature isn’t finished. The unfinished part is switched off, behind an on/off switch in the code (a feature flag).\n\nFor Lean people: a long branch is work in progress. It delivers nothing, ages, and hides faults until the merge. Integrating daily is making small batches.',
          ],
          why: [
            'A feature need not be finished to sit safely in the trunk, as long as the unfinished part is switched off. A long branch is work that is ready but yields nothing yet, like semi-finished goods on a shelf.',
          ],
          simpler: [
            'Think of renovating a house while you keep living in it: you do not knock down all the walls at once but room by room. The lived-in part stays intact, and whatever is not finished sits behind a closed door.',
          ],
          example: {
            kind: 'faded',
            text: 'A team of 6 developers builds a planning module for a machine builder. They work with feature branches of 3 weeks on average. Every 3 weeks there is a “merge week”: 2 developers spend 4 days resolving conflicts and hunting faults that only show up after the merge.\n\nStep 1, the cost: 2 developers × 4 days = 8 developer-days per 3 weeks. In 3 weeks the team has 6 × 15 = 90 working days. That is 8 / 90, about 9% of capacity, on merging.\n\nStep 2, the cause: the branches live so long that they drift far from the trunk.',
            ask: 'Which change do you propose, and which three things does the team need to make it safe?',
            reveal: 'Moving to trunk-based development: branches of a day at most, merging at least daily. What it needs: (1) fast automated tests that run on every merge, so a fault shows at once; (2) cutting work into small pieces that can each go safely into the trunk; (3) a switch to turn off half-finished features. The merge week doesn’t vanish in one go, but shrinks with every step.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'review',
          title: 'Pull requests: quality against waiting',
          teach: [
            'What teams argue about: working with pull requests, where a colleague reads every change before it may enter the trunk. That is good for quality, but waiting for a review can take hours or days. Many teams therefore keep pull requests small and review within a few hours.\n\nA sharp question: “How old is your oldest open branch?” Weeks old means the integration pain is still to come.',
          ],
          why: [
            'An extra pair of eyes catches faults before they enter the trunk. But every review is waiting time, and a bigger change waits longer. That is why teams use small pull requests.',
          ],
          simpler: [
            'Think of a newspaper that is proofread by an extra reader before printing. That catches mistakes, but the paper waits until the reader is done. A short page reads quickly, a thick supplement takes hours and then stands still.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear from a developer: “I only merge when my feature is completely done, otherwise I break the trunk.”',
      recall: [
        {
          q: 'A developer’s branch is four weeks old. She says merging it will be easy, because she changed only a few lines. How do you judge that?',
          options: [
            'She is right, since merge conflicts come from large changes on a branch',
            'She is right, since version control fits her lines into the trunk by itself',
            'She is wrong, since lines that sit on a branch for weeks turn stale by themselves',
            'She is wrong, since it also hangs on what others did in the trunk meanwhile',
          ],
          answer: 'She is wrong, since it also hangs on what others did in the trunk meanwhile',
          hint: 'Think about what her estimate leaves out.',
          why: 'The size of your own change is only half the story. The longer the branch lives, the more others have changed in the trunk, possibly in exactly your lines.',
        },
        {
          q: 'A team says it does continuous integration. Which description really fits that way of working?',
          hint: 'Ask how long a mistake could stay unnoticed under each description.',
          options: [
            'A server that builds the code whenever someone asks it to',
            'At the end of the sprint, merge the branches and test',
            'Merge into the trunk at least daily, with build and tests',
            'The testers work in the trunk, the developers on their own branches',
          ],
          answer: 'Merge into the trunk at least daily, with build and tests',
          why: 'CI is a habit. Whoever has a CI server but works apart for weeks is not integrating continuously.',
        },
        {
          q: 'A team works with trunk-based development and looks at the DORA research. Which way of working belongs to it according to that research?',
          options: [
            'Three or fewer active branches, merging at least daily',
            'A short code freeze before the release, to be safe',
            'Feature branches per feature, merged when the feature is done',
            'An integration phase of several days after the development phase',
          ],
          answer: 'Three or fewer active branches, merging at least daily',
          why: 'DORA also names: no code freezes and no integration phases. Long branches and freezes go with lower performance.',
        },
        {
          q: 'A developer works for weeks on their own branch and merges only at the end. What do you call that in Lean terms?',
          options: [
            'A buffer that protects the trunk from faults',
            'Standard work, because everyone works apart that way',
            'A poka-yoke that prevents wrong merges into the trunk',
            'Work in progress that delivers nothing and hides faults',
          ],
          answer: 'Work in progress that delivers nothing and hides faults',
          why: 'Like semi-finished goods on a rack: the work is done, but only pays off once it is merged and live.',
        },
        {
          kind: 'match',
          q: 'Match each term to what it is.',
          pairs: [
            [
              'Branch',
              'A separate copy of the code to build without disturbing others',
            ],
            [
              'Trunk (main)',
              'The main line where everything comes together',
            ],
            [
              'Merging',
              'Bringing the work of a branch back into the trunk',
            ],
            [
              'Merge conflict',
              'Two people changed the same lines in different ways',
            ],
          ],
          why: 'A branch is a side path, the trunk is the main road, merging brings the side path back to the main road, and a conflict arises when the same lines were changed in different ways.',
        },
        {
          kind: 'all',
          q: 'A team considers pull requests. What is true? Pick all the right answers.',
          options: [
            'The longer a pull request stays open, the fewer conflicts arise',
            'A colleague reads the change before it may enter the trunk',
            'It is good for quality, but waiting for a review can cost hours or days',
            'A pull request makes merging daily unnecessary',
            'Many teams keep pull requests small and review within a few hours',
          ],
          answers: [
            'A colleague reads the change before it may enter the trunk',
            'It is good for quality, but waiting for a review can cost hours or days',
            'Many teams keep pull requests small and review within a few hours',
          ],
          why: 'Pull requests give quality but cost waiting time, so teams keep them small and quick. A pull request that stays open drifts away from the trunk, and it does not replace merging daily.',
        },
      ],
      situation: {
        scene: 'At a packaging manufacturer the in-house IT team builds links between ERP and MES. Every month there is a week of “code freeze” before the release, in which nobody may add new code. The team lead says: “That freeze is our quality guarantee.”',
        ask: 'How do you open the conversation about the freeze?',
        model: '“I see why the freeze is there: you don’t want something to break just before a release. But a week of freeze per month is a quarter of the time in which nothing new enters the trunk, and afterwards everything comes at once. What if we build the quality in instead of enforcing it at the end: merge every day with automated tests, so the trunk is always releasable?”',
        rubric: [
          'Acknowledges the reason behind the freeze',
          'Works out the cost of the freeze',
          'Proposes building quality in as an alternative to enforcing it at the end',
        ],
        pushback: {
          lines: [
            '“Without a freeze something is bound to break just before the release. We’ve been through that.”',
            '“Merging daily sounds nice, but our tests cover nowhere near everything.”',
          ],
          model: '“That last point is exactly it: the freeze makes up for tests that don’t catch enough. Let’s not scrap the freeze in one go. First extend the tests on the ERP link, then shorten the freeze to two days, and see whether the number of faults after the release stays the same.”',
          rubric: [
            'Names the freeze as a symptom of too few tests',
            'Proposes a gradual phase-out',
            'Makes it measurable with faults after the release',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why merging daily is safer than after weeks, using the comparison with small batches.',
      terms: [
        {
          term: 'Branch',
          def: 'Separate copy of the code in version control, on which someone can work without disturbing others.',
        },
        {
          term: 'Trunk',
          def: 'The main line of the code where all work comes together, also called main.',
        },
        {
          term: 'Merge conflict',
          def: 'Situation in which two people changed the same lines of code differently, so someone has to choose by hand what is right.',
        },
        {
          term: 'Continuous integration',
          def: 'Habit in which everyone merges into the trunk at least daily, with build and automated tests on every merge.',
        },
        {
          term: 'Trunk-based development',
          def: 'Way of working with branches of a day at most, three or fewer active branches and no code freezes.',
        },
        {
          term: 'Code freeze',
          def: 'Period, often before a release, in which nobody may add new code.',
        },
      ],
    },
    {
      id: 'pm.devops.cdflow',
      gist: 'Continuous delivery can put any version live, but a person chooses when; on the factory floor automatic deployment rarely suits machine software.',
      title: 'Continuous delivery on the factory floor',
      pre: [
        {
          q: 'What is the difference between continuous delivery and continuous deployment?',
          hint: 'Both build and test in the same way. Look for the one step where they can differ.',
          options: [
            'They are two names for the same way of working',
            'Delivery is about hardware, deployment about software',
            'With deployment it stays at testing, with delivery it also really goes live',
            'With delivery a person decides on going live, with deployment not',
          ],
          answer: 'With delivery a person decides on going live, with deployment not',
          why: 'The difference is the last step: in continuous delivery someone presses the button, in continuous deployment nobody does.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Delivery and deployment',
          teach: [
            'The CD in CI/CD has two meanings. Continuous delivery: every version that comes through the pipeline can go live at any moment, but a person chooses when. Continuous deployment: every version that passes all tests goes live by itself, without a button.\n\nThe book Continuous Delivery by Jez Humble and David Farley (2010) made the first idea popular. The core: going live is a boring routine, not a project.',
          ],
          why: [
            'Everything before it is the same: building, testing and getting ready. The difference is who decides on going live, a person or the pipeline itself. Automating going live turns it into a boring routine.',
          ],
          simpler: [
            'Think of a new-build house that is finished and inspected. With continuous delivery the agent hands over the key on a day the buyers choose. With continuous deployment the key drops into the letterbox by itself as soon as the inspection is done.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'window',
          title: 'The maintenance window',
          teach: [
            'In a factory continuous deployment rarely fits everywhere. Software that controls a machine, such as PLC code (the programmable controller in a machine) or SCADA (the system with which operators monitor and operate a plant), you preferably don’t update during a production run, even if the PLC allows changes while running.\n\nThere you work with a maintenance window: an agreed moment, for example at a shift handover or planned stop, when an update is allowed. Continuous delivery is still possible: the version is ready, tested, and waits for the window.',
          ],
          why: [
            'A machine that runs is making product. If the controls change in the middle of a run, quality or safety can be put at risk. A window puts the update at a moment when there is nothing to spoil.',
          ],
          simpler: [
            'Think of a railway track being renewed: that happens at night or at the weekend, when no trains run. The new rails are ready beforehand, but are only laid once the line is closed.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'valid',
          title: 'Safety and validation',
          teach: [
            'A second difference from office IT: in production, safety or food safety depends on software. In the pharmaceutical industry software must also be validated: demonstrably tested according to fixed rules, with documentation.\n\nThat does not mean automation is forbidden. A pipeline that records every test delivers exactly the evidence an auditor wants to see. Much validation work is manual work a pipeline can take over.',
          ],
          why: [
            'Where a fault harms people or product, you must be able to prove that you checked. A pipeline that records every test provides that proof by itself, whereas handwork makes mistakes and costs time.',
          ],
          simpler: [
            'Think of a restaurant that keeps the cold-room temperature on record for the food inspection. If a sensor writes those readings down by itself, you have the proof without extra work and without anybody forgetting a line.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'broken',
          title: 'A broken build comes first',
          teach: [
            'Within a team one rule applies: a broken build, a pipeline that shows red, takes priority over all other work. Nobody adds new code until it is green again.\n\nThat is Toyota’s andon cord in software: the line stops, the team swarms on the problem, and only when it is solved does work continue. A team that leaves a red pipeline for days is working without a safety net.',
          ],
          why: [
            'A red pipeline means nobody knows any longer whether new code works. If you keep building on it, faults pile up on top of the old ones. Stopping and fixing together keeps the fault small.',
          ],
          simpler: [
            'Think of a leak in a camping tent. If you toss more stuff in and wait until tomorrow, everything is wet. If you patch the leak at once, the damage stays small.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'ot',
          title: 'OT in the same pipeline?',
          teach: [
            'What experts argue about: how far to bring OT (operational technology: the systems that control machines and processes) into the same pipeline as IT. Some vendors offer version control and automated tests for PLC code; many factories still do it by hand with a USB stick.\n\nA sharp question: “If we find a fault in the line control tomorrow, how long until the fix is safely on the machine?”',
          ],
          why: [
            'OT drives real machines, where an update has to be handled more carefully than in an office. But without version control and tests nobody knows exactly which code is on the machine, and that makes every repair slower.',
          ],
          simpler: [
            'Think of an old lorry that has been patched by different mechanics over the years, with no service book. If it breaks down, nobody knows which parts are in it and the repair takes long. With a book you know at once.',
          ],
          example: {
            kind: 'faded',
            text: 'A soft-drinks plant has three kinds of software. The question per kind: continuous deployment, continuous delivery or manual with a fixed window?\n\nKind 1, the dashboard showing OEE (Overall Equipment Effectiveness, how well a line uses its time) in the canteen. If it goes wrong for an hour, nothing stops. Advice: continuous deployment, every approved version goes live by itself.\n\nKind 2, the MES that sends orders to the lines. A fault can stop production. Advice: continuous delivery, the version waits tested and goes live in an agreed window at the shift handover, with someone from production present.',
            ask: 'Kind 3 is the PLC code of the filling machine, which controls fill height and the dosing pump. What do you advise?',
            reveal: 'No continuous deployment. Update only in a planned maintenance window during a stop, after a test on a simulation or test rig, with a recorded version you can restore, and a check with production before the line restarts. Version control and automated checks do help here: you know exactly which code is on the machine. The pace is lower because a fault here touches product quality or safety.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear from an OT engineer: “Here a PLC update goes to the machine on a laptop, and the latest version is on Henk’s USB stick.”',
      recall: [
        {
          q: 'A team lets every version that passes all tests go live without a button or a decision. What is that way of working called?',
          options: [
            'Continuous delivery',
            'Continuous deployment',
            'Continuous integration',
            'Going live by hand in a fixed window',
          ],
          answer: 'Continuous deployment',
          why: 'In continuous deployment there is no button; in continuous delivery the version is ready and a person chooses the moment.',
        },
        {
          q: 'A factory puts office software live automatically, but not the PLC code of a machine. Why does continuous deployment rarely fit that PLC code?',
          options: [
            'PLC code is so small that automating doesn’t pay',
            'PLCs technically cannot be linked to version control or a pipeline',
            'A change in the middle of a run can affect quality or safety',
            'PLC code hardly ever changes, so it isn’t needed',
          ],
          answer: 'A change in the middle of a run can affect quality or safety',
          why: 'That is why you update OT at a planned stop or shift change. Continuous delivery, having the version tested and ready, is still possible.',
        },
        {
          q: 'A team’s pipeline has been red since this morning and new work is ready. What does the team do by the common rule?',
          options: [
            'Make the build green again first, only then new code',
            'Carry on with new features and fix the build on Friday',
            'Switch off the failing test for now so work continues',
            'Leave the build alone as long as the change is not in production',
          ],
          answer: 'Make the build green again first, only then new code',
          why: 'Like pulling the andon cord: the line stops until the problem is solved, so faults don’t pile up.',
        },
        {
          q: 'How does a pipeline help with software that must be validated, as in the pharmaceutical industry?',
          options: [
            'It makes validation unnecessary, since everything is automatic',
            'It records every test and version as evidence for the auditor',
            'It has the auditor approve every version before it goes live',
            'It tests so often that documentation per version is no longer needed',
          ],
          answer: 'It records every test and version as evidence for the auditor',
          why: 'Validation asks for demonstrable testing with documentation. A pipeline delivers that automatically, where manual work makes errors. The auditor reviews the evidence afterwards and does not approve versions.',
        },
        {
          kind: 'match',
          q: 'A team makes software for a factory. Match each term from that work to what it is.',
          pairs: [
            [
              'Continuous delivery',
              'Every version can go live, a person chooses when',
            ],
            [
              'Maintenance window',
              'An agreed moment, at a shift change or planned stop, when an update is allowed',
            ],
            [
              'Broken build',
              'A red pipeline that takes priority over other work',
            ],
            [
              'Validation',
              'Demonstrable testing under fixed rules, with documentation',
            ],
          ],
          why: 'Delivery means being ready with a person who chooses, a window fixes the moment, a broken build comes before other work, and validation asks for proof you can show.',
        },
        {
          kind: 'all',
          q: 'A factory wants to update the PLC code of a filling machine. What belongs to a good approach? Pick all the right answers.',
          options: [
            'Update in the middle of a production run, because a PLC can take changes while it runs',
            'Update in an agreed maintenance window, for example at a shift change or planned stop',
            'Put the version live automatically as soon as the tests pass',
            'Have the new version tested and ready when the window starts',
            'Test after the update is on the machine, not before',
          ],
          answers: [
            'Update in an agreed maintenance window, for example at a shift change or planned stop',
            'Have the new version tested and ready when the window starts',
          ],
          why: 'A window and a tested version standing ready belong to continuous delivery for machine software. Updating mid-run touches quality and safety, and testing afterwards is too late.',
        },
      ],
      situation: {
        scene: 'At a bakery with five lines the new IT manager wants “continuous deployment for everything, just like Spotify”. Maintenance is angry: “He’ll be updating our oven control in the middle of the night.” You are asked to mediate.',
        ask: 'What do you propose, so both sides gain something?',
        model: '“Let’s look per kind of software at what a fault costs. For dashboards and reports continuous deployment is fine. For the MES: ready and tested, and live in an agreed window at the shift handover. For the oven control: only at a planned stop, with maintenance present. What we do everywhere: version control and automated tests, so we always know what is running.”',
        rubric: [
          'Distinguishes by what a fault costs per kind of software',
          'Gives OT its own, more careful rhythm',
          'Finds common ground in version control and tests',
        ],
        pushback: {
          lines: [
            '“If we make an exception for OT, nothing will ever change there.” (IT manager)',
            '“Version control for PLCs? We’ve never needed it.” (maintenance)',
          ],
          model: 'To the IT manager: “Not an exception, a different pace. We start with version control on the PLCs, that is already a gain.” To maintenance: “Do you know for sure which version is on oven 3 right now? If it fails tonight, you want to restore the right version in ten minutes.”',
          rubric: [
            'Addresses each side on its own concern',
            'Turns the exception into a different pace, not standstill',
            'Shows the use of version control with a breakdown',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why in a factory you don’t treat all software the same way in the pipeline.',
      terms: [
        {
          term: 'Continuous delivery',
          def: 'Every version from the pipeline can go live at any moment; a person chooses when.',
        },
        {
          term: 'Continuous deployment',
          def: 'Every version that passes all tests goes live by itself, without a human step.',
        },
        {
          term: 'Maintenance window',
          def: 'Agreed moment, such as a planned stop or shift change, when an update may be carried out.',
        },
        {
          term: 'Broken build',
          def: 'A pipeline that shows red. By the common rule, fixing it comes before all other work.',
        },
        {
          term: 'OT',
          def: 'Operational technology: the systems that control machines and processes, such as PLCs and SCADA.',
        },
      ],
    },
    {
      id: 'pm.devops.fourkeys',
      gist: 'DORA measures four keys: deployment frequency and lead time for speed, change fail rate and recovery time for stability, and the best teams have both.',
      title: 'DORA: the four key metrics',
      pre: [
        {
          q: 'An IT team only measures how often it deploys and so thinks it is a top team. What is missing from that picture?',
          options: [
            'How many developers work in the team',
            'How many lines of code the team writes a day',
            'How often it goes wrong and how fast it recovers',
            'How satisfied the team is with its own work',
          ],
          answer: 'How often it goes wrong and how fast it recovers',
          why: 'Delivering often says nothing about the quality of what is delivered. DORA therefore adds measures of stability next to speed: how often it goes wrong and how fast it recovers.',
        },
      ],
      parts: [
        {
          id: 'dora',
          title: 'What DORA is',
          teach: [
            'DORA stands for DevOps Research and Assessment: a research programme that since 2014 has surveyed thousands of IT professionals every year. Nicole Forsgren, Jez Humble and Gene Kim summed up the first years in the book Accelerate (2018). Since late 2018 DORA has been part of Google Cloud.\n\nThe yearly result is called the State of DevOps report. Its best-known contribution is a handful of metrics that show how well a team delivers software.',
          ],
          why: [
            'Without research you do not know which ways of working really go with good results. Every year DORA asks many teams how they work and what they deliver, and looks for what goes together.',
          ],
          simpler: [
            'Think of a beekeepers’ society that asks all its members every year how they look after their hives and how much honey they harvest. After some years you see which habits go with a good harvest. The yearly overview is the report.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'speed',
          title: 'Two keys for speed',
          teach: [
            'Two metrics are about speed. Deployment frequency: how often a team puts a new version into production, the real systems that users use. For example three times a day, or once a month.\n\nChange lead time: how long it takes from a commit, a saved change in version control, until that change runs in production. That is the part of the chain the team controls itself.',
          ],
          why: [
            'Speed shows how often and how quickly value reaches users. Lead time starts at the commit, because the team controls that part of the chain itself.',
          ],
          simpler: [
            'Think of a delivery service: how often does a van leave each day, and how much time passes between loading and handing over? The former is the frequency, the latter the lead time.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'stable',
          title: 'Two keys for stability',
          teach: [
            'Two metrics are about stability. Change fail rate: the share of deployments that need immediate intervention, for example rolling back or an urgent fix.\n\nFailed deployment recovery time: how long it takes to recover when a deployment goes wrong. Until 2023 this metric was called MTTR (mean time to restore); DORA then narrowed it to failures caused by the team’s own change, not by, say, a power cut in the data centre. Newer reports count recovery time under throughput.',
          ],
          why: [
            'A fast delivery is worth little if it often breaks or stays broken long. The fail rate counts how often it goes wrong, the recovery time how long it takes before it works again.',
          ],
          simpler: [
            'Think of a lift in a block of flats: how often does it stop, and how long does the engineer need to get it going again? The former says how often, the latter how long.',
          ],
          ask: [
            'r2',
            'r0',
          ],
        },
        {
          id: 'together',
          title: 'The four keys together',
          teach: [
            'Together they are often called the four keys. The core of DORA: the best teams score well on all four. Speed and stability are not a trade-off but go together, because small changes are easier to test and to recover.\n\nFor you as a Lean consultant: lead time resembles lead time in a value stream, and change fail rate resembles first pass yield, the share that is right first time, but reversed.',
          ],
          why: [
            'A small change is easy to test and to roll back, so little goes wrong and recovery is fast. That is why speed and stability reinforce each other.',
          ],
          simpler: [
            'Think of a cargo ship that sails often with small loads: each load is checked quickly and little is lost if something is damaged. A huge load that rarely sails is slow, and much is gone if it is damaged.',
          ],
          pictures: [
            {
              id: 'pm.devops.fourkeys.keys',
              alt: 'The four keys in two groups: speed with deployment frequency and change lead time, stability with change fail rate and failed deployment recovery time.',
            },
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'practice',
          title: 'Numbers of a sweet factory',
          teach: [
            'What you hear in practice: “We only deploy once a quarter, because then less goes wrong.” DORA shows it is often the other way round: rare, big deployments fail more often and take longer to recover.\n\nA sharp question for an IT team: “How often do you put something into production, and how often do you have to step in straight afterwards?” If nobody knows, nothing is being measured yet.',
          ],
          why: [
            'A rare, big deployment contains many changes at once. That makes a fault hard to find and recovery slow. Whoever counts nothing does not see this.',
          ],
          simpler: [
            'Think of a gardener who trims the hedge only rarely: that is a drastic job and a wrong cut only shows once everything is trimmed. Trimming often keeps every cut small.',
          ],
          example: {
            kind: 'worked',
            text: 'The IT team of a confectionery plant connects ERP and MES. You collect the numbers for the last 4 weeks.\n\nDeployment frequency: 8 deployments in 4 weeks, so 8 / 4 = 2 per week.\nChange lead time: a typical change is in production 6 working days after the commit, mainly because it waits for a weekly test slot.\nChange fail rate: 2 of the 8 deployments had to be rolled back at once. 2 / 8 = 25%.\nRecovery time: the two failed deployments were recovered after 1 hour and after 3 hours.\n\nConclusion: the team delivers fairly often, but one in four deployments goes wrong. That is where the first improvement lies.',
          },
          pictures: [
            {
              id: 'pm.devops.fourkeys.plant',
              alt: 'The four numbers of a confectionery plant: 2 deployments a week, 6 working days lead time, 25% fail rate and recovery after 1 and 3 hours.',
            },
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What an IT manager says: “We hit every deadline, so why would I track DORA numbers?”',
      recall: [
        {
          q: 'A deployment broke the order screen and the team rolled it back. Later that week the internet provider went down and no orders came in. What counts towards failed deployment recovery time?',
          options: [
            'The order screen outage, since it followed from something the team put live',
            'The provider outage, since users could not place orders during that time',
            'Both outages, since the team had to act both times to get orders back',
            'Neither outage, since a change that the team rolls back no longer counts as failed',
          ],
          answer: 'The order screen outage, since it followed from something the team put live',
          hint: 'Ask where each outage came from.',
          why: 'The metric covers recovery from the team’s own deployments that went wrong. A rollback is such a recovery; an outage at a provider is not caused by a deployment.',
        },
        {
          q: 'What does change lead time measure according to DORA?',
          hint: 'Compare where the clock starts and stops, and which of those moments a system can record.',
          options: [
            'The time from the first idea until the change runs in production',
            'The time from commit until the change runs in production',
            'The time a change sits in the test environment',
            'The time from a report until the outage is solved',
          ],
          answer: 'The time from commit until the change runs in production',
          why: 'DORA starts at the commit, because the team controls that part of the chain itself.',
        },
        {
          q: 'Which two DORA metrics are about stability?',
          options: [
            'Deployment frequency and change lead time',
            'Change fail rate and failed deployment recovery time',
            'Number of automated tests and share of successful builds',
            'Availability and number of reports per month',
          ],
          answer: 'Change fail rate and failed deployment recovery time',
          why: 'Deployment frequency and lead time are about speed; fail rate and recovery time about how well it goes.',
        },
        {
          q: 'What is, according to DORA, the relationship between speed and stability?',
          options: [
            'You have to choose: whoever goes faster delivers less stably',
            'Build stability first, speed can come after',
            'Speed helps small teams, not large ones',
            'In the best teams they go together',
          ],
          answer: 'In the best teams they go together',
          why: 'Small, frequent changes are easier to test and roll back, so fast and stable reinforce each other.',
        },
        {
          kind: 'match',
          q: 'Match each term to what it is.',
          pairs: [
            [
              'DORA',
              'The research programme that surveys IT professionals every year',
            ],
            [
              'Accelerate',
              'The 2018 book by Forsgren, Humble and Kim',
            ],
            [
              'State of DevOps',
              'The yearly report with the findings',
            ],
          ],
          why: 'DORA is the research, the State of DevOps report is its yearly outcome, and Accelerate is the book that summarised the first years.',
        },
        {
          kind: 'all',
          q: 'An IT manager doubts whether delivering fast is safe. What is true according to DORA? Pick all the right answers.',
          options: [
            'A team that deploys once a quarter takes less risk because of it',
            'In the best teams speed and stability go together',
            'Rare, big deployments fail more often and take longer to recover',
            'Whoever delivers faster must give up stability for it',
            'Small changes are easier to test and to roll back',
          ],
          answers: [
            'In the best teams speed and stability go together',
            'Rare, big deployments fail more often and take longer to recover',
            'Small changes are easier to test and to roll back',
          ],
          why: 'Small, frequent changes are easy to test and roll back, so fast and stable go together. Rare big deployments fail more often.',
        },
      ],
      situation: {
        scene: 'At a building-materials manufacturer the managing director wants to know whether the IT team “performs well”. The team only measures whether projects finish on time. You may make a proposal in the management meeting.',
        ask: 'Which metrics do you propose, and how do you explain them in plain words?',
        model: '“I propose four numbers used in a lot of IT research. Two about pace: how often does the team put something new live, and how long from done to live. Two about reliability: how often does an update go wrong, and how fast is it fixed then. Together they show whether the team delivers fast and reliably, not just whether a plan was met.”',
        rubric: [
          'Names the four metrics without jargon',
          'Splits them into pace and reliability',
          'Explains what they add beyond finishing on time',
        ],
        pushback: {
          lines: [
            '“Another dashboard. The team will just make the numbers look good.” (managing director)',
            '“We’re not a software company, those numbers are for Google.” (IT manager)',
          ],
          model: '“That’s why they are four numbers that balance each other: whoever only deploys more often sees the fail rate rise. And it’s not about comparing with Google, but with ourselves: are we faster and more reliable in six months than now?”',
          rubric: [
            'Explains that the four numbers check each other',
            'Takes away the comparison with tech companies',
            'Proposes comparing with yourself over time',
          ],
        },
      },
      sayIt: 'Name the four DORA key metrics in 60 seconds and say for each what it measures.',
      terms: [
        {
          term: 'DORA',
          def: 'DevOps Research and Assessment: research programme that since 2014 measures yearly how well IT teams deliver software. Part of Google Cloud since 2018.',
        },
        {
          term: 'Deployment frequency',
          def: 'How often a team puts a new version into production, per day, week or month.',
        },
        {
          term: 'Change lead time',
          def: 'The time from a commit until that change runs in production.',
        },
        {
          term: 'Change fail rate',
          def: 'The share of deployments that need immediate intervention, such as a rollback or urgent fix.',
        },
        {
          term: 'Failed deployment recovery time',
          def: 'How long it takes to recover from a deployment that went wrong. Called MTTR until 2023.',
        },
        {
          term: 'Production',
          def: 'Making products on the floor. In IT: the real systems that users and the factory use, as opposed to test and development environments.',
        },
      ],
    },
    {
      id: 'pm.devops.measure',
      gist: 'Take DORA figures from systems you already have, use the median for times, and measure all of them, not just the easy number.',
      title: 'Measuring DORA without fooling yourself',
      pre: [
        {
          q: 'Five changes have a lead time of 2 hours, 5 hours, 1 day, 3 days and 12 days. Which number best describes a typical change?',
          options: [
            'The average, just over 3 days',
            'The longest, 12 days',
            'The shortest, 2 hours',
            'The median, 1 day',
          ],
          answer: 'The median, 1 day',
          why: 'One outlier of 12 days pulls the average up. The median, the middle number, shows what is typical.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Where the numbers come from',
          teach: [
            'The numbers come from systems the team already has. The commit time is in version control. The moment of going live is in the pipeline. Failed deployments and recovery are in the incident system, where outages are reported.\n\nSo the first question is not “which tool do we buy?” but “what do we call a deployment, and what do we call failed?”. Write those definitions down before you start counting.',
          ],
          why: [
            'A number is only useful if everybody counts the same way. That is why the numbers come from systems that already record what happens, and you fix up front what a deployment and a failure are.',
          ],
          simpler: [
            'Think of a step counter: it counts the same way every day and you need not write anything down. You do have to agree beforehand whether a stroll to the letterbox counts.',
          ],
          ask: [
            'r4',
            'r0',
          ],
        },
        {
          id: 'median',
          title: 'Median instead of average',
          teach: [
            'For times, prefer the median to the average. The median is the middle number when you put all values in order. One change that hung for three weeks pulls the average far up, but the median hardly moves.\n\nAlso look at the spread: how far apart are the times? A team with a median of 1 day, but regularly 20 days, is less predictable than it looks.',
          ],
          why: [
            'An average weighs every value equally, so an outlier drags it along. The middle value shows what is usual, and the spread shows how predictable it is.',
          ],
          simpler: [
            'Think of a street of ordinary homes with a castle on the corner. The average value looks high because of the castle. The middle house in the row shows what an ordinary house costs.',
          ],
          example: {
            kind: 'worked',
            text: 'You help a furniture factory’s IT department with its first DORA measurement, over 4 weeks.\n\nStep 1, definitions: a deployment is any new version in production; failed means a rollback or urgent fix within 24 hours.\nStep 2, counting: 20 deployments, so 20 / 4 = 5 per week. 3 deployments failed: 3 / 20 = 15%.\nStep 3, lead time of five sample changes: 2, 5, 24, 72 and 288 hours. Average: (2 + 5 + 24 + 72 + 288) / 5 = 391 / 5 = about 78 hours, over 3 days. Median: the middle one, 24 hours.\nStep 4: the 288-hour change (12 days) waited for approval. Ask about that at the next meeting.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'rework',
          title: 'The rework rate',
          teach: [
            'In 2024 DORA added a fifth metric: deployment rework rate. That is the share of deployments that were not planned but were needed to fix an incident in production.\n\nSince 2024 DORA splits the metrics into two groups. Throughput: deployment frequency, lead time and recovery time, how many changes move through the system. Instability: change fail rate and rework rate, how well the deployments go.',
          ],
          why: [
            'Work that exists only to repair an incident brings no new value. With an extra figure for unplanned deployments you see how much of the work goes into that.',
          ],
          simpler: [
            'Think of a hairdresser who cuts hair all day, but also sees customers come back because the cut was not right. The number of customers says nothing about the returners. You count those separately.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Two common mistakes',
          teach: [
            'A common mistake: measuring only the easy number. Deployment frequency is simple to count, so it goes on the dashboard, and the rest doesn’t. Then nobody sees that deployments are more frequent while more is also going wrong.\n\nA second mistake: counting per person. DORA measures teams and their system of work. Whoever starts comparing developers on number of deployments gets small fake deployments.',
          ],
          why: [
            'What you do not measure, you do not see getting worse. If you measure people instead of the system, people optimise the number instead of the work.',
          ],
          simpler: [
            'Think of a skating club that only counts how often somebody trains. Skaters then ride short laps to reach the number, while nobody gets faster.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'fail',
          title: 'What counts as failed?',
          teach: [
            'What teams argue about: what counts as “failed”? A deployment that causes a small fault that is only fixed after a week, did it fail? DORA means: needed immediate intervention. Agree with the team where the line is.\n\nA sharp question: “Where do these numbers come from, and do we measure them the same way every month?” Without a fixed definition you mainly measure changes in the way of counting.',
          ],
          why: [
            'Without a fixed line, what counts as failed differs from month to month. Then the number changes because of a different way of counting, not because of better work.',
          ],
          simpler: [
            'Think of a swimming pool that counts how many visitors need a plaster. Does a graze count, or only a real cut? If that rule changes halfway through the year, things look better or worse although nothing changed.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear in a meeting: “Our average lead time is over three days, so we’re slow.” And then it turns out to be one change that waited two weeks for a signature.',
      recall: [
        {
          q: 'A team often repairs a broken deployment after a quick message in the group chat, and nobody opens an incident. What happens to the share of failed deployments (change fail rate) you read from the systems?',
          options: [
            'It looks better than it is, since the system skips a failure when its repair was quick',
            'It looks better than it is, since repairs missing from the system are not counted',
            'It stays right, since the pipeline itself keeps a record of which deployments broke',
            'It stays right, since a deployment that is repaired quickly has not failed',
          ],
          answer: 'It looks better than it is, since repairs missing from the system are not counted',
          hint: 'Where do the figures about failures come from?',
          why: 'Failures are read from the incident system. What is never reported there is missing from the count, however well the pipeline records the deployments.',
        },
        {
          q: 'Why do you prefer the median to the average for lead times?',
          options: [
            'The median comes out lower, which looks better',
            'The average needs more calculation in most tools and dashboards',
            'An outlier pulls the average up, the median hardly moves',
            'DORA prescribes the median in its definitions',
          ],
          answer: 'An outlier pulls the average up, the median hardly moves',
          why: 'Lead times often have a few extreme values. The median shows what is typical.',
        },
        {
          q: 'What does the rework rate, the metric DORA added in 2024, measure?',
          hint: 'Take the word rework to a factory: what is being redone, and why? Then look at delivery.',
          options: [
            'The share of code rewritten within a month',
            'The share of unplanned deployments to fix an incident',
            'The share of tests that had to be re-run after a fault',
            'The share of hours developers spend on old work',
          ],
          answer: 'The share of unplanned deployments to fix an incident',
          why: 'It counts the deployments that bring no new value but repair a fault in production.',
        },
        {
          q: 'A manager wants to compare developers on their number of deployments. What is the risk?',
          options: [
            'They start doing small fake deployments to push the number up',
            'The pipeline gets overloaded by too many deployments',
            'Developers write fewer tests to save time',
            'Little changes, because counting deployments is objective',
          ],
          answer: 'They start doing small fake deployments to push the number up',
          why: 'DORA measures teams and their way of working. Measuring per person invites games with the numbers.',
        },
        {
          kind: 'match',
          q: 'A team wants to get its DORA numbers from its own systems. Which system gives which data?',
          pairs: [
            [
              'The moment of the commit',
              'Version control',
            ],
            [
              'The moment of going live',
              'The pipeline',
            ],
            [
              'Failed deployments and recovery',
              'The incident system',
            ],
          ],
          why: 'The commit time sits in version control, the going-live moment in the pipeline, and outages and recovery in the incident system.',
        },
        {
          kind: 'all',
          q: 'A team discusses what it calls a failed deployment. What is right? Pick all the right answers.',
          options: [
            'A deployment counts as failed once a small fault is fixed a week later',
            'By failed, DORA means that immediate intervention was needed',
            'The vendor of the measuring tool decides what failed is',
            'The team agrees beforehand where the line lies',
            'A fixed definition is not needed if you just measure long enough',
          ],
          answers: [
            'By failed, DORA means that immediate intervention was needed',
            'The team agrees beforehand where the line lies',
          ],
          why: 'At DORA, failed means that immediate intervention was needed, and the team fixes the line itself. Without a fixed definition you mostly measure changes in the way of counting.',
        },
      ],
      situation: {
        scene: 'The IT team of a cardboard factory proudly shows you a dashboard: “We now deploy 30 times a month, last year it was 4!” You notice only deployment frequency is on it.',
        ask: 'What do you say, without killing the enthusiasm?',
        model: '“Nice, that’s a big step. I’m curious about the other side: how often did you have to step in straight after a deployment, and how fast was it fixed? If those are good too, you really have something to show. Shall we add fail rate and recovery time, with a fixed agreement on what ‘failed’ means?”',
        rubric: [
          'Genuinely acknowledges the improvement',
          'Asks about the stability metrics',
          'Proposes a fixed definition of failed',
        ],
        pushback: {
          lines: [
            '“Failed deployments are rare here, we don’t need to measure that.”',
            '“If we also show fail rate, management will only look at that.”',
          ],
          model: '“If they’re rare, the number will show it nicely, and that strengthens your story. And together they protect you: thirty deployments with a low fail rate says far more than thirty deployments without context. Then nobody has to guess.”',
          rubric: [
            'Turns measuring into a chance to stand strong',
            'Explains that the numbers say more together',
            'Stays friendly and concrete',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you use the median for lead time and not the average, with an example.',
      terms: [
        {
          term: 'Median',
          def: 'The middle number when you put all values in order. Less sensitive to outliers than the average.',
        },
        {
          term: 'Spread',
          def: 'How far apart the values are. A lot of spread means less predictable.',
        },
        {
          term: 'Deployment rework rate',
          def: 'The share of deployments that were not planned but needed to fix an incident in production. DORA metric since 2024.',
        },
        {
          term: 'Throughput',
          def: 'In DORA: how many changes move through the system; deployment frequency, lead time and recovery time.',
        },
        {
          term: 'Instability',
          def: 'In DORA: how well deployments go; change fail rate and rework rate.',
        },
      ],
    },
    {
      id: 'pm.devops.benchmark',
      gist: 'DORA clusters such as elite come from a survey of a given year; name the year and look mostly at your own trend.',
      title: 'Benchmarks: elite, low, and what the reports really say',
      pre: [
        {
          q: 'How does DORA mainly collect the numbers for the State of DevOps reports?',
          options: [
            'By reading companies’ pipelines directly',
            'With on-site audits at a sample of companies',
            'From annual reports and public data of large technology companies',
            'With a survey of thousands of IT professionals',
          ],
          answer: 'With a survey of thousands of IT professionals',
          why: 'People estimate their own numbers. That makes the reports broad, but the figures are estimates, not measurements.',
        },
      ],
      parts: [
        {
          id: 'clusters',
          title: 'Groups that shift every year',
          teach: [
            'For years DORA divided participants into groups: performance clusters named low, medium, high and elite. Those groups come from a statistical analysis of the answers, not from fixed thresholds. So the thresholds shift from year to year.\n\nIn 2022 DORA did not even find an elite group; in 2023 it came back. So you always quote a benchmark with the year.',
          ],
          why: [
            'The groups come from the answers themselves: the analysis looks for which teams resemble each other. If the answers differ per year, the boundaries differ too.',
          ],
          simpler: [
            'Think of a hike: the front group is whoever walks at the front that day. Another day, other weather, another front group. So you say which hike you mean.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'elite',
          title: 'Elite and low in 2023',
          teach: [
            'The 2023 report gave for the elite group, about 18% of participants: deploying on demand, often several times a day; change lead time under a day; change fail rate around 5%; recovery within an hour.\n\nThe lowest group, about 18%: deploying between once a week and once a month, recovery in one to six months, and a change fail rate that came out at 64% that year.',
          ],
          why: [
            'The groups were formed by putting teams with similar scores together. That is why each group has a pattern of four figures that belong together.',
          ],
          simpler: [
            'Think of running groups sorted by times. The fastest group posts a short time over any distance, the slowest group a long one. The figures of a group belong together.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'survey',
          title: 'A survey, not a measurement',
          teach: [
            'The numbers in every State of DevOps report come from a survey: people estimate which category their team falls into. They are not measured figures from pipelines. And the participants are mostly software teams, many from tech companies. A team writing PLC code for a factory lives in a different world.\n\nIn 2025 DORA let go of the four groups. The report, now about AI-assisted software development, describes seven named team profiles, based on performance, stability and well-being.',
          ],
          why: [
            'A survey asks people to estimate, and people do not all estimate the same way. That is why the figures are a direction. Reading your own systems gives real measurements.',
          ],
          simpler: [
            'Think of a health survey where people report how much water they drink. It gives a picture, but not a measurement: somebody rounds off, somebody else forgets a glass. A smart bottle that counts every sip would know.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'reliab',
          title: 'Reliability is something else',
          teach: [
            'Besides the delivery metrics DORA looks at reliability: whether a service does what users expect, in availability, speed and scale. In 2018 this was called availability; in 2021 it became reliability and the report called it a fifth metric.\n\nDORA now writes itself that it is more an operational measure than a delivery measure. A team can deliver fast and still have a service that keeps stalling.',
          ],
          why: [
            'Delivering fast says something about the team’s work, reliability something about what users of the service notice. The first can be high while the second disappoints.',
          ],
          simpler: [
            'Think of a taxi that leaves its stand on time every morning but breaks down on the way. The departure says how well the service starts, not how the passengers arrive.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'label',
          title: 'The label elite',
          teach: [
            'What experts argue about: does “elite” drive teams crazy? The label invites comparison with Google, while the context is completely different. DORA itself advises looking mainly at your own trend.\n\nA sharp question when someone says “we are elite”: “According to which year, and measured or estimated?”',
          ],
          why: [
            'A label like elite invites comparison with companies in a very different context. Your own trend shows whether your team is improving, with your systems.',
          ],
          simpler: [
            'Think of a chess player who measures themselves against a grandmaster. That says little about their own progress. Putting their own games of recent months side by side shows whether their play improves.',
          ],
          example: {
            kind: 'faded',
            text: 'A supplier of MES software (MES: the system that tracks orders and production on the floor) says in a proposal: “We are a DORA elite team.” You check it in three steps.\n\nStep 1, the year: the supplier refers to the 2023 thresholds. The 2024 report set new thresholds again, and in 2025 DORA switched to team profiles.\n\nStep 2, the source: you ask for their own numbers. They send an export from their pipeline: 40 deployments a month, median lead time 2 days, change fail rate 4%, median recovery 45 minutes.',
            ask: 'Does the claim match the 2023 thresholds, and what else do you ask?',
            reveal: 'Nearly, but not quite. Deployment frequency (about 2 per working day), fail rate (4%, around 5%) and recovery (45 minutes, within an hour) fit the 2023 elite group, but the lead time of 2 days does not; that threshold was under a day. Also ask: does this apply to the product we buy, or to their whole company? And how do they define a failed deployment? “Nearly elite, with a clear point to improve” is a fairer summary.',
          },
          ask: [
            'r4',
            'r5',
          ],
        },
      ],
      said: 'What you read in a proposal: “We belong to the top 18% elite performers according to DORA.”',
      recall: [
        {
          q: 'According to the 2023 DORA report: roughly which change fail rate belonged to the lowest group?',
          options: [
            'Around 25%',
            'Around 64%',
            'Around 5%',
            'Around 90%',
          ],
          answer: 'Around 64%',
          why: 'In 2023 it was around 64% for the lowest group and around 5% for the elite group. The thresholds shift per year, so always name the year.',
        },
        {
          q: 'A supplier quotes a DORA benchmark without a year. Why do you ask for the year with such a benchmark?',
          options: [
            'Because the groups come from that year and the thresholds shift',
            'Because DORA invents new metrics yearly and drops the old ones',
            'Because older figures were stricter',
            'Because otherwise the reports may not be quoted',
          ],
          answer: 'Because the groups come from that year and the thresholds shift',
          why: 'In 2022 there was not even an elite group. In 2025 DORA worked with seven team profiles instead of four groups.',
        },
        {
          q: 'A manager quotes DORA benchmark figures as hard measurements. What is the main limitation of those figures?',
          options: [
            'They cover large companies in the United States and Asia',
            'They come from a survey: mostly software teams estimate themselves',
            'They are based on fewer than a hundred teams from a handful of companies',
            'They measure speed and say nothing about stability',
          ],
          answer: 'They come from a survey: mostly software teams estimate themselves',
          why: 'That makes them a direction, not a yardstick. An OT team in a factory is in a different context.',
        },
        {
          q: 'A team counts reliability as one of its numbers for software delivery. What does DORA itself now say about reliability?',
          hint: 'Compare reliability with the other metrics: what must happen before you can measure each one?',
          options: [
            'That it is the most important of the delivery metrics',
            'That it measures the same as the failed deployment recovery time',
            'That it is more an operational measure than a delivery measure',
            'That it has not been measured since 2021',
          ],
          answer: 'That it is more an operational measure than a delivery measure',
          why: 'The 2021 report called it a fifth metric; DORA corrected that later. A team can deliver fast with a stalling service.',
        },
        {
          kind: 'all',
          q: 'A supplier says its team is in the elite, the best group in the DORA research on software delivery. Which questions are fair? Pick all the right answers.',
          options: [
            'By the thresholds of which year?',
            'How many teams work on this product at your company?',
            'Are these figures measured or estimated?',
            'How big is your IT budget for this team?',
            'How does this compare with your own trend?',
          ],
          answers: [
            'By the thresholds of which year?',
            'Are these figures measured or estimated?',
            'How does this compare with your own trend?',
          ],
          why: 'The thresholds shift per year, a survey is not a measurement, and your own trend says the most. Team size and budget say nothing about the claim.',
        },
        {
          kind: 'match',
          q: 'Match each year to what happened in the DORA reports.',
          pairs: [
            [
              '2021',
              'Reliability is named as a fifth metric',
            ],
            [
              '2022',
              'There is no elite group',
            ],
            [
              '2023',
              'The elite group is back',
            ],
            [
              '2025',
              'Seven team profiles instead of four groups',
            ],
          ],
          why: 'In 2021 reliability was added, in 2022 the elite group was missing, in 2023 it came back, and in 2025 DORA dropped the groups for team profiles.',
        },
      ],
      situation: {
        scene: 'In a steering group for a new MES the CIO of a food group says: “Our goal: become elite according to DORA within a year, just like Google.” The plant managers look at you questioningly.',
        ask: 'How do you turn that goal into something sensible?',
        model: '“A high bar is good. But ‘elite’ is a group from a survey, with thresholds that shift every year, and in 2025 the group didn’t even exist any more. Let’s make it concrete: we measure the four numbers of our own team now and agree how they should be in a year. For example: lead time from three weeks to one week, and fewer than one in ten updates failing.”',
        rubric: [
          'Values the ambition',
          'Explains why elite is a shaky goal',
          'Turns it into concrete goals against the own baseline',
        ],
        pushback: {
          lines: [
            '“A label like elite motivates people. Your percentages motivate nobody.” (CIO)',
            '“And who is going to measure all that? We’re busy enough.” (plant manager)',
          ],
          model: '“Motivation matters, agreed. Call it our elite goal by all means, as long as they are our own numbers. And measuring needn’t be work: most numbers already come from the pipeline and the incident system. I’ll set up the first overview.”',
          rubric: [
            'Takes the wish to motivate seriously',
            'Holds on to measurable, own goals',
            'Removes the measuring burden with a concrete offer',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what the elite group in the 2023 DORA report meant, and why you use those figures carefully.',
      terms: [
        {
          term: 'State of DevOps report',
          def: 'Yearly DORA report based on a survey of IT professionals. In 2025 it was called State of AI-assisted Software Development.',
        },
        {
          term: 'Performance cluster',
          def: 'Group of teams with similar scores (low, medium, high, elite), determined anew each year from the answers.',
        },
        {
          term: 'Elite',
          def: 'The best-performing DORA group. In 2023 about 18% of participants; in 2022 the group was not found.',
        },
        {
          term: 'Reliability',
          def: 'Whether a service does what users expect: available, fast enough and scalable. According to DORA more an operational measure.',
        },
        {
          term: 'Team profile',
          def: 'One of the seven types of team in the 2025 DORA report, which replaced the four performance groups.',
        },
      ],
    },
    {
      id: 'pm.devops.metricsuse',
      gist: 'DORA figures are outcomes that improve through ways of working; focus on those capabilities, because a measure that becomes a target gets gamed.',
      title: 'Steering with DORA without breaking the measure',
      pre: [
        {
          q: 'A director ties IT’s bonus to “at least 50 deployments a month”. What is likely to happen?',
          options: [
            'The team cuts work into meaningless pieces to hit it',
            'The team will work better by itself thanks to the incentive',
            'The fail rate drops, because the pieces are smaller',
            'Little changes, because the team already deploys nearly that often',
          ],
          answer: 'The team cuts work into meaningless pieces to hit it',
          why: 'Once a measure becomes a target with a reward, people hit the number instead of the goal behind it.',
        },
      ],
      parts: [
        {
          id: 'caps',
          title: 'Metrics and capabilities',
          teach: [
            'DORA metrics are outcomes. They improve through the way of working, not by staring at them. DORA calls those ways of working capabilities: skills and practices such as trunk-based development, test automation, a loosely coupled architecture and a culture in which mistakes can be discussed.\n\nSo the question after a measurement is not “how do we push this number up?” but “which capability is holding us back?”.',
          ],
          why: [
            'An outcome follows from the way of working. Stare at the number and nothing changes; change the practice and the number moves along by itself.',
          ],
          simpler: [
            'Think of the bathroom scale: the number does not change because you glare at it. It changes through what you eat and how you move. The number is the outcome, the habits are what you work on.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'gaming',
          title: 'A measure that becomes a target',
          teach: [
            'Gaming a metric means hitting the number without anything really improving. Examples: deploying every text change separately to push the frequency up, or calling a failed deployment a “planned change” to push the fail rate down.\n\nThat is why you always look at all the metrics together. If frequency goes up and the fail rate goes up too, nothing has been gained.',
          ],
          why: [
            'As soon as a number becomes a target with a reward, it pays to hit it the cheapest way. That is often not the way that serves the real goal.',
          ],
          simpler: [
            'Think of a library that rewards staff for the number of books lent out. Soon every child leaves with a pile of thin comic books. The count is right, but nobody reads any more.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'local',
          title: 'Faster locally, not the chain',
          teach: [
            'A second trap is local optimisation: making one step faster while the whole chain doesn’t get faster. A team that can deploy in an hour, but then waits two weeks for approval from the security department, has a lead time of two weeks.\n\nFor Lean people this is familiar: the lead time of the chain determines the result, not the fastest machine. A value stream map of the route from commit to production shows where it waits.',
          ],
          why: [
            'A chain is as fast as its slowest link. A step that gets faster while another keeps waiting does not change the total time.',
          ],
          simpler: [
            'Think of a funnel: you can make the top wider, but no more water runs through than the narrow neck lets pass. The narrowest spot sets the flow.',
          ],
          example: {
            kind: 'faded',
            text: 'A maker of medical devices measures DORA for its MES team. After six months the picture is: deployment frequency from 2 to 12 a month, median change lead time still 18 working days, change fail rate from 10% to 8%.\n\nYou draw the value stream from commit to production, with the median time per step. Build and tests: 1 hour. Waiting for the test environment: 3 days. Manual validation check by quality: 2 days of work, but 14 days in the queue. Deployment: 1 hour.',
            ask: 'Where is the biggest gain, and which capability do you propose?',
            reveal: 'In the queue for the validation check: 14 of the 18 days. The team itself is already fast. Proposal: partly automate the check with tests that record the evidence quality wants to see, and give small changes a lighter route than big ones. Not making the team work harder, but tackling the queue outside the team. Mind the J-curve: setting it up costs time in the first months.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'jcurve',
          title: 'The J-curve',
          teach: [
            'Don’t expect a straight line up. DORA describes the J-curve: with a change, such as automating tests, the numbers first get worse, because the team is learning and clearing old work. Only after that do they rise.\n\nThat matters for a board’s expectations. Whoever stops after three months because things got worse often stops right in the dip.',
          ],
          why: [
            'A new way of working first costs time and attention while the old work carries on. That is why performance dips before it rises. Stop in the dip and you have paid the cost without the gain.',
          ],
          simpler: [
            'Think of an orchestra rehearsing a new piece: in the beginning it sounds worse than the familiar piece, because everybody is still searching. Only after enough rehearsal does it sound better than ever.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'dash',
          title: 'Numbers on the board dashboard?',
          teach: [
            'What experts argue about: do DORA numbers belong on a board dashboard? For: it makes IT performance visible. Against: as soon as teams are compared or judged on them, the numbers lose their value. Many advisers recommend letting the numbers first belong to the team itself, as a learning tool.\n\nA sharp question: “Which decision will we take based on this number?” If the answer is “nobody knows”, it is decoration.',
          ],
          why: [
            'A figure meant for learning changes as soon as it becomes a report card: people start protecting it. That is why it works better when the team manages its own figures.',
          ],
          simpler: [
            'Think of a thermometer in your own living room: you look at it to adjust. Hang it up in a contest where the lowest temperature wins, and somebody opens the window.',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What a director says: “Fine, those DORA numbers. Then I’ll set a target per team and whoever hits it gets a bonus.”',
      recall: [
        {
          q: 'A team is proud that it installs in an hour. Customers complain that a change takes weeks, and management offers money for a still faster install. What do you propose?',
          options: [
            'Pay for the faster install, since that step is what puts a change in front of users',
            'Pay for a faster build, since a change has to pass the build before anything else',
            'First follow a few changes from commit to live, as the time may sit between steps',
            'Time the install script line by line first, since the team knows that work well',
          ],
          answer: 'First follow a few changes from commit to live, as the time may sit between steps',
          hint: 'Where do you know the time goes, and where do you only assume it?',
          why: 'A faster step only helps when the chain waits on it. Following changes from commit to live shows where the weeks go before any money is spent.',
        },
        {
          q: 'A team talks about the capabilities of DORA. What does DORA mean by that?',
          options: [
            'The four or five metrics DORA reports yearly',
            'Practices like test automation that improve metrics',
            'The targets that are set per team in a bonus',
            'The skills a developer needs to get a job',
          ],
          answer: 'Practices like test automation that improve metrics',
          why: 'The metrics are the outcome; the capabilities are what you work on.',
        },
        {
          q: 'A team starts automating its tests and after three months is shocked by its delivery numbers. What can you expect according to the J-curve?',
          hint: 'Three months is just one point on a line. Ask what each option says about the months after it.',
          options: [
            'The numbers improve at once and then level off',
            'The numbers drop for good if you want too much at once',
            'The numbers first get worse, then better',
            'The costs rise first and then no longer fall',
          ],
          answer: 'The numbers first get worse, then better',
          why: 'Whoever stops in the dip misses the improvement. That matters for a board’s expectations.',
        },
        {
          q: 'Deployment frequency rises from 3 to 15 a month, and the change fail rate rises from 5% to 20%. What is your conclusion?',
          options: [
            'Strong improvement, because deploying more often is the goal',
            'Fine, a higher fail rate comes with deploying more often',
            'Not enough yet, frequency must go up more first',
            'Nothing gained: more deployments, but much more goes wrong',
          ],
          answer: 'Nothing gained: more deployments, but much more goes wrong',
          why: 'That is why you look at all metrics together. One number improving while another worsens is no progress.',
        },
        {
          kind: 'match',
          q: 'A team wants to improve its software delivery and follows the DORA numbers. Match each term to what it is.',
          pairs: [
            [
              'Capability',
              'A way of working such as test automation that improves the metrics',
            ],
            [
              'Gaming a metric',
              'Hitting the number without anything really improving',
            ],
            [
              'Local optimisation',
              'Making a step faster while the chain does not get faster',
            ],
            [
              'J-curve',
              'The numbers first get worse and then better',
            ],
          ],
          why: 'A capability is the way of working, gaming is hitting the number without gain, local optimisation speeds up a link and not the chain, and the J-curve is the dip before the rise.',
        },
        {
          kind: 'all',
          q: 'A manager wants a team’s DORA numbers to go up. Which approaches lead to a nicer number without better work (gaming)? Pick all the right answers.',
          options: [
            'Write more tests to really lower the fail rate',
            'Deploy text changes separately to push up the frequency',
            'Call a failed deployment a planned change',
            'Automate an approval step to shorten the lead time',
            'Compare developers on their number of deployments',
          ],
          answers: [
            'Deploy text changes separately to push up the frequency',
            'Call a failed deployment a planned change',
            'Compare developers on their number of deployments',
          ],
          why: 'Gaming is hitting the number without anything improving, such as fake deployments or a new name for a failure. Comparing developers on deployments invites it. More tests and a faster approval improve the real work.',
        },
      ],
      situation: {
        scene: 'The operations director of a metal foundry wants DORA targets per IT team in the yearly appraisal. He asks you: “You come from Lean, right? KPIs are good, aren’t they?”',
        ask: 'What do you advise?',
        model: '“KPIs are good when they help people learn. If you tie these numbers to an appraisal, teams will hit the number instead of working better, and then the numbers become useless. My proposal: the teams measure themselves, discuss every month what holds them back, and you focus on those improvement actions. It’s the same as on the floor: you don’t appraise an operator on OEE, you solve the downtime together.”',
        rubric: [
          'Explains the risk of tying it to appraisal',
          'Proposes focusing on improvement actions',
          'Uses a factory comparison he knows',
        ],
        pushback: {
          lines: [
            '“Without a target nothing happens. You know that too.”',
            '“Then how do I know whether a team is good?”',
          ],
          model: '“A target is fine, at team level and on the capability: for example ‘automate the tests on the ERP link this quarter’. Whether a team is good you see from the trend in all the numbers together and from what they improved. Come and sit in on a monthly meeting, then you’ll see for yourself.”',
          rubric: [
            'Offers a target at team level and on the cause',
            'Points to the trend in all numbers together',
            'Invites him to go and see for himself',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you don’t tie DORA numbers to a bonus, with an example of gaming.',
      terms: [
        {
          term: 'Capability',
          def: 'In DORA: a practice or skill, such as test automation or trunk-based development, that improves the metrics.',
        },
        {
          term: 'Gaming a metric',
          def: 'Hitting the number without anything really improving, for example by cutting work into fake pieces.',
        },
        {
          term: 'Local optimisation',
          def: 'Making one step faster while the whole chain doesn’t get faster, because the work waits elsewhere.',
        },
        {
          term: 'J-curve',
          def: 'Pattern in a change: the numbers first get worse while the team learns, and only then better.',
        },
      ],
    },
    {
      id: 'pm.devops.environments',
      gist: 'Software moves through environments from development to production; the difference lies in configuration, and in a factory real machines come into it.',
      title: 'Environments: from development to production',
      pre: [
        {
          q: 'A new version of the label software worked perfectly on the developer’s laptop, but fails in the factory. What is the most likely cause?',
          options: [
            'The developer sent the wrong version',
            'The software is too heavy for the older computers in the factory hall',
            'Laptop and factory are set up differently, such as printer or database',
            'The operators use the software in a different way',
          ],
          answer: 'Laptop and factory are set up differently, such as printer or database',
          why: 'That is why environments exist: in-between steps that look more and more like the real situation, so differences show up early.',
        },
      ],
      parts: [
        {
          id: 'otap',
          title: 'From development to production',
          teach: [
            'An environment is a complete set-up on which software runs: servers, database, links and settings. Software doesn’t go from the developer to the factory in one step, but through a few environments that look more and more like the real situation.\n\nThat series is often called DTAP: development, test, acceptance, production. In Dutch companies you will meet the same idea under a Dutch acronym with the same four steps.',
          ],
          why: [
            'Each step looks a bit more like the real situation than the previous one. That way differences between a laptop and the factory surface before users feel them.',
          ],
          simpler: [
            'Think of a play that is rehearsed in the living room, then on stage without an audience, then in a dress rehearsal with costumes, and only then in front of an audience. Each step looks more like the real evening.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'roles',
          title: 'What each environment does',
          teach: [
            'In the development environment the developer builds, often on his own laptop. In the test environment the automated tests run and testers check whether everything works together.\n\nThe acceptance environment is as faithful a copy of production as possible. There users, for example shift leaders or quality staff, check whether the software does what they need. Production is the real situation, with real orders and real machines.',
          ],
          why: [
            'Each environment has its own job and its own kind of checker. Developers look for faults in code, testers in cooperation, and users in whether the work can really be done with it.',
          ],
          simpler: [
            'Think of building a sailing boat: the builder tests the rudder in the workshop, the trial sail on a lake shows whether everything works together, and the owner sails a round personally before signing.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'config',
          title: 'Configuration and drifting apart',
          teach: [
            'The difference between environments is often in the configuration: settings that are not in the code, such as the address of the database, which printer is used or which passwords apply. Same code, different configuration.\n\nA well-known fault is that environments grow apart over time: someone once changed something by hand in production that never reached acceptance. Then a test on acceptance proves little.',
          ],
          why: [
            'The same code behaves differently with different settings, such as another database address or another printer. If environments drift apart, you test something on acceptance other than what runs in production.',
          ],
          simpler: [
            'Think of the same radio in different homes: at yours it works perfectly, at a neighbour’s it crackles, because the socket and the aerial are different. The radio did not change, the surroundings did.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'machines',
          title: 'Real machines in the factory',
          teach: [
            'In a factory something extra comes in: the real machines. An MES (Manufacturing Execution System, the system that tracks orders and production on the floor) talks to PLCs and scales that exist only once. A full copy is often too expensive.\n\nThen you use a simulation of the machine, a test rig with one real machine, or you test in production during a planned stop. Agree beforehand which of the three it will be.',
          ],
          why: [
            'A real machine exists in only one place and costs a lot. So you do not copy it, but replace it with something that behaves enough like it, or test while it stands still anyway.',
          ],
          simpler: [
            'Think of a flight simulator: pilots practise on a rebuilt cockpit instead of on a plane that must carry passengers. Only for the real check do you use the aircraft, at a moment when it is on the ground anyway.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'data',
          title: 'Test data and the GDPR',
          teach: [
            'Another trap: test data. A copy of the real database in acceptance is handy, but may contain names of employees or customer data. The GDPR (the European privacy law) sets requirements for that. Many companies therefore first make that data unrecognisable.\n\nA sharp question: “How do we know acceptance is set up the same as production?” A silence means: not sure.',
          ],
          why: [
            'A copy of the real database also takes the personal data along. Without treatment more people get access to data they were not meant to see, and the GDPR sets requirements for that.',
          ],
          simpler: [
            'Think of a fire brigade exercise with a real address list of residents. You want the streets and house numbers, but nobody needs to read the names. So you leave the names out.',
          ],
          example: {
            kind: 'worked',
            text: 'A dairy plant installs a new version of the MES (MES: the system that tracks orders and production on the floor). This is how it runs through DTAP.\n\nDevelopment, at the supplier: the new feature “block allergen changeover” is built. Test, at the supplier: 1 day of automated tests and integration tests with a simulated ERP. Acceptance, at the plant: a copy of production, linked to a test rig of one filling line. Two shift leaders try real order changeovers for 3 days.\n\nThey find one fault: the block doesn’t work for a rush order. It goes back to development. Only after a second round of acceptance does the version go to production at Sunday’s planned stop.',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear from a developer: “It works on my machine.” And from the plant manager: “Then we’ll put your laptop on the line.”',
      recall: [
        {
          q: 'What does the acronym DTAP stand for?',
          options: [
            'Design, test, analysis, production',
            'Development, training, acceptance, production',
            'Development, test, audit, planning',
            'Development, test, acceptance, production',
          ],
          answer: 'Development, test, acceptance, production',
          why: 'Each step looks more like the real situation.',
        },
        {
          q: 'What is the purpose of the acceptance environment?',
          hint: 'Place it in the row of environments: what has happened before it, and what comes after?',
          options: [
            'Users check on a copy of production whether it is right',
            'Developers try out new ideas there',
            'The automated unit tests run there on a commit by a developer',
            'Old versions are kept there for a rollback',
          ],
          answer: 'Users check on a copy of production whether it is right',
          why: 'The more faithful the copy, the more an approval on acceptance says about what happens in production.',
        },
        {
          q: 'A software team says an outage was caused by the configuration. What is configuration?',
          hint: 'Ask for each option who would change it, and whether the software then behaves differently.',
          options: [
            'The code of the software itself',
            'Settings outside the code, such as database or printer',
            'The contract with the supplier about the service and the price',
            'The manual for the users on the floor',
          ],
          answer: 'Settings outside the code, such as database or printer',
          why: 'The same code can be set up differently in each environment. Many faults are in configuration, not code.',
        },
        {
          q: 'Why is a full copy of production often hard in a factory?',
          options: [
            'Real machines and PLCs exist only once, a copy is expensive',
            'Factory software cannot be copied',
            'The GDPR forbids copies of production data',
            'Production changes too often to keep a copy up to date',
          ],
          answer: 'Real machines and PLCs exist only once, a copy is expensive',
          why: 'That is why you work with simulations, a test rig or testing during a planned stop.',
        },
        {
          kind: 'match',
          q: 'Match each environment to what happens there.',
          pairs: [
            [
              'Development',
              'The developer builds, often on a laptop',
            ],
            [
              'Test',
              'Automated tests run and testers check that everything works together',
            ],
            [
              'Acceptance',
              'Users check on the closest possible copy of production',
            ],
            [
              'Production',
              'The real situation, with real orders and machines',
            ],
          ],
          why: 'The environments look more and more like the real situation: building, testing cooperation, letting users check, and then real production.',
        },
        {
          kind: 'all',
          q: 'A team wants to put a copy of the production database in acceptance. What is true? Pick all the right answers.',
          options: [
            'A copy of production may go into acceptance unchanged, because it is internal',
            'A copy can contain names of employees or customer data',
            'The GDPR forbids copying a database completely',
            'The GDPR sets requirements for the use of such data',
            'A copy is safe because internal people use the test environment',
          ],
          answers: [
            'A copy can contain names of employees or customer data',
            'The GDPR sets requirements for the use of such data',
          ],
          why: 'A copy holds real personal data and the GDPR sets requirements for its use, so companies make it unrecognisable first. Copying is not forbidden outright.',
        },
      ],
      situation: {
        scene: 'At a printing company a new MES goes live next month. The supplier proposes to “test directly in production, because an acceptance environment costs € 40,000 extra”. The project lead hesitates and asks your opinion.',
        ask: 'What do you advise?',
        model: '“Testing directly in production means shift leaders discover the first faults with real orders and a waiting customer. I would weigh the cost against one day of press downtime. If that costs more than € 40,000, acceptance is cheap. If it really can’t be done, agree that we at least work with a simulation and one test rig, and have extra people ready in the first week in production.”',
        rubric: [
          'Makes the risk of testing in production concrete',
          'Weighs the cost against the cost of downtime',
          'Offers a middle way if the budget really can’t stretch',
        ],
        pushback: {
          lines: [
            '“Our software is standard. It works at ten other printers too.” (supplier)',
            '“The budget is spent. Where do I find that € 40,000?” (project lead)',
          ],
          model: 'To the supplier: “The software is standard, but our links and settings aren’t. That’s usually where the faults are.” To the project lead: “Let’s first work out what a day of downtime costs. Then you have an argument for the steering group, or you know the middle way is enough.”',
          rubric: [
            'Points to configuration and links as the real risks',
            'Helps the project lead with an argument instead of a demand',
            'Leaves the choice open based on numbers',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a shift leader what DTAP is and why he is asked to test on acceptance.',
      terms: [
        {
          term: 'Environment',
          def: 'Complete set-up on which software runs: servers, database, links and settings.',
        },
        {
          term: 'DTAP',
          def: 'Development, test, acceptance, production: the series of environments software goes through.',
        },
        {
          term: 'Test environment',
          def: 'Environment where automated tests run and testers check whether the parts work together.',
        },
        {
          term: 'Acceptance environment',
          def: 'As faithful a copy of production as possible, where users approve the software.',
        },
        {
          term: 'Configuration',
          def: 'Settings that are not in the code, such as database address, printer or passwords.',
        },
      ],
    },
    {
      id: 'pm.devops.flags',
      gist: 'Deploy is installing, release is switching on for users; a feature flag separates the two so half-finished work can sit switched off in production.',
      title: 'Deploy is not release: feature flags',
      pre: [
        {
          q: 'A team puts new code into production on Monday, but users only see the new feature on Friday. How is that possible?',
          options: [
            'The deploy takes four days because servers go one by one',
            'The feature is off with a switch and goes on on Friday',
            'The users must first follow a training',
            'The servers process the new code at the weekend',
          ],
          answer: 'The feature is off with a switch and goes on on Friday',
          why: 'Installing and making visible are two separate steps. With a switch you choose yourself when users see something.',
        },
      ],
      parts: [
        {
          id: 'switch',
          title: 'Deploy, release and the switch',
          teach: [
            'Two words are often mixed up. A deploy is the technical installation of a new version in an environment. A release is the moment users can really use a new feature.\n\nThey used to coincide: installing meant everyone saw it at once. By separating them, the team can deploy often and calmly, while the business chooses when to release.',
            'The tool for that is a feature flag (also feature toggle): a switch in the software that turns a feature on or off without a new deploy. The code is in production, but the new screen is only visible when the flag is on.\n\nThe switch can also be on for part of the users: for example only for line 2, or only for the morning shift.',
          ],
          why: [
            'Installing and making visible are two different things, but they used to coincide. Whoever separates them can install often and calmly and still choose when users notice something.',
            'A switch in the code decides whether the new feature is shown. That is why you need not install again to turn something on or off, and it can be on for part of the users.',
          ],
          simpler: [
            'Think of a shop that puts in new shelves on Tuesday but opens the curtains only on Saturday. Putting them in is getting ready, opening the curtains is the moment customers see it.',
            'Think of a light switch in a house where the lamps already hang: the lamp is there, the switch decides whether it burns. You can turn on the light in a room without the rest of the house.',
          ],
          example: {
            kind: 'worked',
            text: 'A cheese maker gets a new screen in the MES (MES: the system that tracks orders and production on the floor) where operators record the brine-bath time per cheese. The plant has 3 lines.\n\nWeek 1, deploy: the code goes into production on Tuesday, flag off. Nobody sees anything.\nWeek 2, release for line 1: the flag goes on for line 1. Operators report the button for “cheese turned” is missing; it is added in week 3, with an ordinary deploy.\nWeek 4: the flag goes on for all 3 lines.\nWeek 6: the team removes the flag from the code, because it is no longer needed.\n\nNot a single evening job, and the risk was always on one line.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'half',
          title: 'Half-done work and the dark launch',
          teach: [
            'That way half-finished work can sit safely in the trunk and even in production, switched off. That makes trunk-based development possible (merging daily into the main line of the code): nobody has to wait weeks.\n\nA dark launch goes further: the new code already runs in production on real data, but the result is not shown. That way you test, for example, whether a new planning calculation comes out the same as the old one, without anyone working with it.',
          ],
          why: [
            'What is switched off does nothing, so unfinished work can safely stay in the trunk. A dark launch lets new code already run on real data, so you can compare the result without anybody working with it.',
          ],
          simpler: [
            'Think of a new traffic light that has been installed and follows the schedule, but still has a bag over it. The engineer sees whether it switches properly, while road users still follow the old light.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'kinds',
          title: 'Release flags and ops flags',
          teach: [
            'There are different kinds of flags. Release flags are temporary: they disappear once the feature is on for everyone. Ops flags (operational switches) stay, as an emergency button to switch off a heavy feature when problems arise. Pete Hodgson described this split in 2017 on Martin Fowler’s site.\n\nFor you as a consultant: a flag gives the business control. Production can say “only after the peak week”, without IT having to deploy anything.',
          ],
          why: [
            'A flag for a rollout is done once everybody has the feature, so it can go. An emergency button is meant to be ready for the moment things go wrong, so it stays.',
          ],
          simpler: [
            'Think of scaffolding at a house and a fire extinguisher in the hall. The scaffolding goes when the facade is finished. The extinguisher stays on the wall, just in case.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'debt',
          title: 'The downside: flags that stay',
          teach: [
            'The downside: every flag is an extra path in the code. Each flag doubles the number of combinations in theory, and nobody tests them all. That is why temporary flags should get an end date.\n\nWhat teams argue about: building flags yourself or buying a tool. With a few flags, building is fine; with dozens you want to see who switched which flag when.\n\nA sharp question: “How many flags are there now, and which can go?”',
          ],
          why: [
            'Each flag doubles the number of paths that can occur in theory. The number of combinations then grows faster than anybody can test, and old flags keep causing surprises.',
          ],
          simpler: [
            'Think of a shed full of power strips, each with its own switch. With little you keep track, but with many nobody knows which switch runs which device, and a forgotten switch causes surprises.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
      ],
      said: 'What you hear in a steering group: “Can we already switch on the new screen for one line, to see what the operators think?” The answer with flags: “Yes, tomorrow.”',
      recall: [
        {
          q: 'A system has a handful of feature flags. For a new one, a tester plans a single test: the new flag on, with the others as they are today. What do you say?',
          options: [
            'Enough, since a flag switches its own code and leaves the other flags alone',
            'Enough, as long as the new flag gets an end date when the team creates it',
            'Too little, since the full set of flag mixes has to be tested before release',
            'Too little, since with other flags set differently it may act differently',
          ],
          answer: 'Too little, since with other flags set differently it may act differently',
          hint: 'How many situations can the new code end up in?',
          why: 'Flags can influence each other. One test shows one combination, while the number of possible combinations doubles with the new flag, so pick the risky ones to test.',
        },
        {
          q: 'What is the difference between a deploy and a release?',
          hint: 'Check for each pair of meanings whether you can do the one without the other.',
          options: [
            'A release is installing, a deploy is switching on for users',
            'They mean the same, the department picks the word',
            'A deploy is installing, a release is switching on for users',
            'A deploy is for servers, a release for apps',
          ],
          answer: 'A deploy is installing, a release is switching on for users',
          why: 'By separating the two, with feature flags, IT can deploy often while the business chooses when to release.',
        },
        {
          q: 'What does a dark launch do?',
          hint: 'Look at the word dark: for each option, ask who cannot see what.',
          options: [
            'New code runs on real data, without the result being visible',
            'New code is installed at night, when nobody in the factory is working',
            'A new feature goes live without announcing it to users',
            'The old version keeps running hidden as a reserve',
          ],
          answer: 'New code runs on real data, without the result being visible',
          why: 'That way you compare, for example, a new calculation with the old one, without users relying on it.',
        },
        {
          q: 'With a feature flag a team turns a function on or off. Which kind of flag deliberately stays in the code for a long time?',
          options: [
            'A release flag, until the next major version of the software',
            'An ops flag, as an emergency button for problems',
            'A test flag, so testers can choose the feature',
            'There is no such flag, they should go within a week',
          ],
          answer: 'An ops flag, as an emergency button for problems',
          why: 'Release flags are temporary and should go once the feature is on for everyone. A release flag still in the code a year later is Christmas lights in June.',
        },
        {
          kind: 'match',
          q: 'A team is bringing new software to its users. Match each term from that work to what it is.',
          pairs: [
            [
              'Deploy',
              'Technically installing a new version in an environment',
            ],
            [
              'Release',
              'The moment users can really use a feature',
            ],
            [
              'Feature flag',
              'A switch that turns a feature on or off without a new deploy',
            ],
            [
              'Dark launch',
              'New code runs on real data without the result being shown',
            ],
          ],
          why: 'A deploy installs, a release makes visible, a flag is the switch in between, and a dark launch runs along without anyone seeing it.',
        },
        {
          kind: 'all',
          q: 'A team uses dozens of feature flags. What is true? Pick all the right answers.',
          options: [
            'A temporary flag may stay, because it costs nothing',
            'A flag is an extra path in the code that has to be tested',
            'With a flag you need not test the new code',
            'Temporary flags should get an end date',
            'With dozens of flags you need not track who switched which flag',
          ],
          answers: [
            'A flag is an extra path in the code that has to be tested',
            'Temporary flags should get an end date',
          ],
          why: 'A flag is an extra path and temporary flags should go. With dozens of flags you want to see who switched which flag when, and you have to keep track of that.',
        },
      ],
      situation: {
        scene: 'A car-parts manufacturer gets a new MES module for traceability: which part comes from which batch. The production manager wants “everything on at once, on all six lines, on 1 January, then it’s done”.',
        ask: 'How do you convince him of a step-by-step release?',
        model: '“If we switch everything on at once and there’s a fault, six lines are waiting at the same time. My proposal: the code is in production from early December, switched off. On 1 January we switch it on for one line. If it works well for a week, the rest. And if something goes wrong, we flip the switch back, without IT having to install anything.”',
        rubric: [
          'Makes the risk of everything at once concrete',
          'Explains the difference between installing and switching on',
          'Names the switch as a fast way back',
        ],
        pushback: {
          lines: [
            '“Then for weeks we work with two systems mixed up. Nobody on the floor will get that.”',
            '“The customer demands traceability from 1 January, not from February.”',
          ],
          model: '“Fair point, so we keep the period short: two weeks, with clear instructions per line. And the customer demands it from 1 January; which lines supply that customer? We switch those on first. Then we meet the demand and spread the risk.”',
          rubric: [
            'Takes the worry about confusion seriously and limits the duration',
            'Links the order to the customer demand',
            'Shows that demand and spreading go together',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between a deploy and a release, with a feature flag as an example.',
      terms: [
        {
          term: 'Deploy',
          def: 'The technical installation of a new version in an environment.',
        },
        {
          term: 'Release',
          def: 'The moment users can really use a new feature.',
        },
        {
          term: 'Feature flag',
          def: 'Switch in the software that turns a feature on or off without a new deploy, also for part of the users.',
        },
        {
          term: 'Dark launch',
          def: 'New code already runs in production on real data, but the result is not shown yet.',
        },
        {
          term: 'Ops flag',
          def: 'Permanent switch that acts as an emergency button to turn off a heavy feature when problems arise.',
        },
      ],
    },
    {
      id: 'pm.devops.strategies',
      gist: 'Blue-green, canary and rolling put a version live safely, each with a different blast radius; choose by how much equipment and traffic you have.',
      title: 'Blue-green, canary and rolling: going live safely',
      pre: [
        {
          q: 'A team first switches a new version on for 5% of users, watches error reports for an hour, and then continues. What is that called?',
          options: [
            'A big-bang release',
            'A rolling update',
            'A canary release',
            'A blue-green deployment',
          ],
          answer: 'A canary release',
          why: 'Named after the canary miners took down as an early warning. A small group notices first.',
        },
      ],
      parts: [
        {
          id: 'radius',
          title: 'Blast radius as the key question',
          teach: [
            'How do you put a new version live without everyone suffering from a fault at once? Three well-known strategies: blue-green, canary and rolling. They differ in how much extra hardware they need and how fast you can go back.\n\nThe core question for every strategy is the blast radius: if it goes wrong, how many users, lines or orders does it hit?',
          ],
          why: [
            'The bigger the part that gets the new version at the same time, the more people notice a fault. Each strategy is a way to keep that part small or the way back short.',
          ],
          simpler: [
            'Think of a firebreak in a forest: if a fire starts, the damage stays limited to the stretch where it started. The break decides how big the damage can get.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'bg',
          title: 'Blue-green deployment',
          teach: [
            'In blue-green deployment you have two nearly identical production environments, blue and green. Blue is live. The new version goes on green and is tested there. Then a router (the device that distributes traffic) switches all traffic to green.\n\nIf it goes wrong, you switch back to blue, in seconds. Martin Fowler described this in 2010. Downside: you need twice the hardware, and the database is tricky.',
          ],
          why: [
            'With two environments side by side the old version stays intact. Switching back then only means sending the traffic to the old side again.',
          ],
          simpler: [
            'Think of a farmer with a spare meadow next to the meadow where the cows graze: on the spare meadow new grass is sown and checked. When it is good, the cows move over. If it still goes wrong, they walk back.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'canary',
          title: 'Canary release',
          teach: [
            'In a canary release a small part of the traffic gets the new version first, for example 5%. The team watches error reports and speed. If it goes well, 25%, 50%, 100%. If it goes wrong, it only hits that small group.\n\nThis needs good monitoring: automatically measuring how the system behaves, so you actually see a difference between old and new.',
          ],
          why: [
            'A small group notices a fault first and takes the blow before everybody suffers. That way you discover a problem while the damage is still small, provided you watch closely.',
          ],
          simpler: [
            'Think of new paving tiles that are laid as a trial in part of the town. If the neighbourhood notices they get slippery in the rain, the damage is small and the rest of the town is spared.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'rolling',
          title: 'Rolling update',
          teach: [
            'In a rolling update you replace the servers one by one, or in small groups. For a while two versions run side by side. You don’t need double hardware, but going back also happens server by server.\n\nIn a factory the equivalent is: first one line, then the next. An update of SCADA (the system with which operators monitor the plant) you do, for example, on one workstation first, before the control room follows.',
          ],
          why: [
            'By replacing servers after each other there is never a moment when everything is down at once, and you need no double equipment. It does take time, and rolling back also goes step by step.',
          ],
          simpler: [
            'Think of replacing the mattresses in a hotel: you do it room by room, so the hotel never has to close completely. You need no spare hotel, but it takes longer than closing every room at once.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'pick',
          title: 'Choosing when traffic is low',
          teach: [
            'What experts argue about: canary only makes sense if you have enough traffic to see a difference. An MES with thirty users gives one person at 5%; statistically you see nothing there. Then rolling out per line or per shift makes more sense.\n\nA sharp question for every go-live moment: “What is the blast radius if this goes wrong, and how fast are we back?”',
          ],
          why: [
            'A trial can only show something if there is enough traffic to notice a difference. With few users you choose a different split, such as per line or per shift.',
          ],
          simpler: [
            'Think of a satisfaction poll in a small village: a small percentage of the inhabitants is so few people that it says nothing. Then you ask street by street how things are going.',
          ],
          example: {
            kind: 'faded',
            text: 'A pet-food producer has a web portal where 2,000 farmers place orders, and an MES in the plant with 4 production lines. Both get an update.\n\nThe portal: many users, traffic day and night. A canary fits: first 5% of the farmers, that is 100. After an hour without extra error reports 25%, then 100%. If it goes wrong, it hits 100 farmers, not 2,000.\n\nThe MES: 4 lines, a few dozen users. 5% of the traffic says nothing here.',
            ask: 'Which strategy suits the MES, and what must be ready?',
            reveal: 'Rolling out per line, a form of rolling update: first one line in a planned stop, watch for a shift, then the next lines. Blue-green is possible too if there is a second server, with a fast switch back. Must be ready: the previous version to restore, someone from production who signs off per line, and agreements on which error reports mean a stop. Blast radius: one line instead of four.',
          },
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear from an IT architect: “Canary? With thirty users that’s one canary. You learn nothing from it.”',
      recall: [
        {
          q: 'An hour into a canary release, the group on the new version reports some errors. Before you call the new version faulty, what do you set those errors against?',
          options: [
            'The errors that showed up in the test environment during last week',
            'The errors that users on the old version ran into during that same hour',
            'The errors that the whole company reported on an ordinary day last month',
            'The errors that the old version gave in its very first hour last month',
          ],
          answer: 'The errors that users on the old version ran into during that same hour',
          hint: 'What would tell you that these errors are new?',
          why: 'A canary works by comparing old and new under the same conditions. If the old version shows the same errors in that hour, the cause lies elsewhere.',
        },
        {
          q: 'With blue-green two production environments stand side by side, with a rolling update you replace the servers one after another. A team chooses blue-green. What is its biggest advantage?',
          hint: 'Picture the two set-ups, blue and green, and compare that with replacing servers one by one.',
          options: [
            'You need one production environment',
            'The database doesn’t have to change along',
            'You need fewer automated tests for the new version',
            'You can switch back to the old environment in seconds',
          ],
          answer: 'You can switch back to the old environment in seconds',
          why: 'The old version is still running on blue. The downside is double hardware, and the database stays tricky.',
        },
        {
          q: 'A team wants to keep the damage of a fault small in an update. What is the blast radius of an update?',
          options: [
            'How many servers get the update at the same time',
            'How many users, lines or orders a fault hits',
            'How long it takes before the update is on the servers',
            'How many lines of code were changed or added in the update',
          ],
          answer: 'How many users, lines or orders a fault hits',
          why: 'Every strategy tries to keep that radius small: a small group, one line, or a fast way back.',
        },
        {
          q: 'In a canary release a small part of the users gets the new version first. Why does that work badly for an MES with 40 users?',
          options: [
            'MES software can run just one version at a time',
            'With so few users canary is too expensive',
            'Canary works for phone apps and websites, not for factories',
            'At 5% there are too few users to see anything',
          ],
          answer: 'At 5% there are too few users to see anything',
          why: '5% of 40 is two people. Rolling out per line or per shift then gives more information.',
        },
        {
          kind: 'match',
          q: 'There are several ways to put a new version live. Match each way to how it works.',
          pairs: [
            [
              'Blue-green',
              'Two production environments, the traffic switches over at once',
            ],
            [
              'Canary',
              'A small part of the traffic gets the new version first',
            ],
            [
              'Rolling',
              'Servers are replaced one after another, for a while two versions run side by side',
            ],
          ],
          why: 'Blue-green switches between two environments, canary starts small and grows, and rolling replaces servers one after another with no double equipment.',
        },
        {
          kind: 'order',
          q: 'Put the steps of a canary release in the right order.',
          items: [
            'A small part of the traffic gets the new version',
            'The team watches error reports and speed',
            'If it goes well, the share grows step by step',
            'All users have the new version',
          ],
          why: 'You start small, watch the signals, let the share grow while it goes well, and end with all users.',
        },
      ],
      situation: {
        scene: 'At a glass factory SCADA (the system with which operators monitor and operate the furnaces) needs a security update. The supplier wants to update all eight workstations in the control room in one night. The shift leader is nervous: the furnaces run 24 hours a day and must never be unmonitored.',
        ask: 'Which approach do you propose?',
        model: '“First we check that the SCADA vendor has approved this patch for our version. Then we do it as a rolling update: first one workstation, while the other seven monitor the furnaces. Watch for a shift whether everything works, alarms included. Then the next two, and so on. That way there is always monitoring, and if the update causes problems, it hits one screen. Agree beforehand how we restore that one workstation.”',
        rubric: [
          'Chooses a step-by-step approach with constant monitoring',
          'Runs a full shift as a check, alarms included',
          'Arranges the way back beforehand',
        ],
        pushback: {
          lines: [
            '“Step by step costs us four times as many hours. That wasn’t in the quote.” (supplier)',
            '“Two versions side by side in the control room, is that safe?” (shift leader)',
          ],
          model: 'To the supplier: “Then we discuss those hours, but one night with eight unmonitored screens is not an option for us.” To the shift leader: “Good question. We check with the supplier beforehand that both versions show the same alarms, and the new workstation first runs alongside an old one.”',
          rubric: [
            'Holds the safety requirement against the cost',
            'Takes the worry about two versions seriously',
            'Makes it checkable with a concrete check',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between blue-green, canary and rolling, and when you choose which.',
      terms: [
        {
          term: 'Blast radius',
          def: 'How many users, lines or orders a fault hits if an update goes wrong.',
        },
        {
          term: 'Blue-green deployment',
          def: 'Two nearly identical production environments; you switch all traffic from the old to the new and can go back in seconds.',
        },
        {
          term: 'Canary release',
          def: 'A new version first goes to a small part of the traffic, and only to everyone after good results.',
        },
        {
          term: 'Monitoring',
          def: 'Automatically measuring how a system behaves, such as error reports and speed.',
        },
        {
          term: 'Rolling update',
          def: 'Replacing servers or workstations one by one or in small groups with the new version.',
        },
      ],
    },
    {
      id: 'pm.devops.rollback',
      gist: 'When an update fails you choose rollback or roll forward; the hard part is the data, so plan beforehand who decides and on which signal.',
      title: 'Rolling back or fixing forward',
      pre: [
        {
          q: 'A new version of the MES changed the database: one column was split into two. After an hour a fault appears. Why is going back to the old version now hard?',
          options: [
            'Old versions are deleted automatically after an update',
            'The old version expects the old database, new data doesn’t fit',
            'Going back needs written permission from the supplier of the system',
            'The old version no longer has a licence after the update',
          ],
          answer: 'The old version expects the old database, new data doesn’t fit',
          why: 'Code is easy to put back; data is not. That is why you plan database changes separately and in small steps.',
        },
      ],
      parts: [
        {
          id: 'choice',
          title: 'Rollback or roll forward',
          teach: [
            'If an update goes wrong, you have two roads. A rollback: going back to the previous version that did work. Or roll forward: quickly making a new version that fixes the fault, and sending it through the pipeline.\n\nRollback is often the safest, because the previous version is proven to work. Roll forward makes sense when the pipeline is fast and the fault small and clear.',
          ],
          why: [
            'Going back relies on a version that is already proven, rolling forward on a fast pipeline and a small, clear fault. What is safer depends on how quickly and how surely you can make a new version.',
          ],
          simpler: [
            'Think of a flat tyre on the road: you can fit the spare wheel, which certainly works, or patch the tyre on the spot. The spare wheel is safe, patching is quicker if the hole is small and clear.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'data',
          title: 'The problem is in the data',
          teach: [
            'The hard part is in the data. A database migration alters the structure of the database, for example splitting a column. The old code no longer understands the new structure, and data that came in after the migration doesn’t fit back.\n\nThat is why good teams work with expand-contract: first expand the database so old and new code both work, then the new code goes live, and only when everything is stable remove the old part.',
          ],
          why: [
            'Code can simply be replaced, but data changes through use itself. After a migration there is new data in a form the old code does not know. Expand-contract keeps old and new readable at the same time.',
          ],
          simpler: [
            'Think of a bridge being replaced: the old bridge stays open until the new one is finished and tested. Only then do you demolish the old one. That way traffic can go back as long as needed.',
          ],
          example: {
            kind: 'faded',
            text: 'A brewery gets an MES update (MES: the system that tracks orders and production on the floor) in which the field “batch number” is split into “brew” and “tank”. The old plan: convert the database and install the new code in one go.\n\nYou propose expand-contract. Step 1, expand: the two new fields are added, the old field stays. The old code just keeps working; a small program fills the new fields from the old one.\n\nStep 2: the new code goes live and writes to all three fields. If something goes wrong, the old code can come back, because the old field is still filled.',
            ask: 'What is step 3, and when is it allowed?',
            reveal: 'Step 3, contract: remove the old field “batch number”, and the code that writes to it. That is only allowed once the new version has run stably for an agreed period, for example two weeks without a rollback, and all reports and links use the new fields. Only after step 3 is going back to the old code no longer possible, and you decide that consciously.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'debt',
          title: 'Flag debt and Knight Capital',
          teach: [
            'Feature flags (switches that turn a feature on or off) have a downside too: flag debt, old switches nobody cleans up. A notorious example is Knight Capital in August 2012: an old flag was reused for new code, but one of the eight servers still had the old code. It went to work. The trading firm lost an estimated 440 to 460 million dollars in about 45 minutes.\n\nThe lesson: clean up temporary flags, and deploy to all servers the same way.',
          ],
          why: [
            'An old flag stays in the code even when nobody thinks about it. If the same flag is later used for something else, it activates code nobody expected. That is why you clean up flags and deploy the same everywhere.',
          ],
          simpler: [
            'Think of an old little key on a bunch that nobody can place any more. You use it by mistake for a new lock, and suddenly the wrong door opens. That is why you label keys and throw away unused ones.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'plan',
          title: 'Last known good and the plan',
          teach: [
            'In the factory the previous working version is often called the last known good version. For PLCs and SCADA it belongs in a fixed place, with a date, and tested that you can restore it.\n\nA rollback plan describes beforehand: who decides to roll back, on which signal, how long it takes and who does it. Whoever only works that out during the outage loses precious time.',
          ],
          why: [
            'During an outage tension is high and there is no time to think. Whoever fixes beforehand who decides, on which signal and how, only has to carry out the plan then.',
          ],
          simpler: [
            'Think of a ferry where the instruction hangs by the lifeboat: who calls what, who lowers the boat. In the middle of the panic nobody has to invent it.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'debate',
          title: 'Must everything be reversible?',
          teach: [
            'What experts argue about: must every change be reversible? Some say yes, always. Others say: with a fast pipeline fixing forward is often faster and safer, and some changes, such as deleted data, cannot be rolled back.\n\nA sharp question for every go-live: “On which signal do we roll back, who decides, and have we practised going back?”',
          ],
          why: [
            'Some changes cannot be rolled back, such as deleted data, and with a fast pipeline a new version is sometimes ready sooner than a restore. That is why the choice depends on the change.',
          ],
          simpler: [
            'Think of a drawing in pencil and a drawing in pen. Pencil you can rub out, that is rolling back. Pen you cannot; you can only draw over it.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear after a failed go-live: “Roll back? We never tested that. Nobody knows where the old version is any more.”',
      recall: [
        {
          q: 'After a failed update a team chooses between two ways. What is the difference between rollback and roll forward?',
          hint: 'Both start from a failed update. Ask which version users run afterwards in each case.',
          options: [
            'Rollback restores the previous version; roll forward quickly makes a new one',
            'Rollback is for servers, roll forward for the database',
            'Roll forward keeps the old version as a reserve, rollback throws it away for good',
            'They are two words for restoring the previous version',
          ],
          answer: 'Rollback restores the previous version; roll forward quickly makes a new one',
          why: 'Rollback leans on a proven version; roll forward on a fast pipeline and a small, clear fault.',
        },
        {
          q: 'A team changes the database with expand-contract. It first extends and only later removes the old part. Why in those two steps?',
          options: [
            'Because it is finished faster in one step',
            'Because the database gets smaller from it',
            'So old and new code both work and you can go back',
            'Because the GDPR prescribes small steps for personal data',
          ],
          answer: 'So old and new code both work and you can go back',
          why: 'Only when everything is stable do you remove the old part. Until then you can go back.',
        },
        {
          q: 'The trading firm Knight Capital lost hundreds of millions of dollars in less than an hour in August 2012. What went wrong?',
          options: [
            'A network fault stopped the trading firm’s servers',
            'A hacker used a leak to switch on a hidden feature in the trading software',
            'A database filled up and refused new orders',
            'A reused flag switched on old code on a server that wasn’t updated',
          ],
          answer: 'A reused flag switched on old code on a server that wasn’t updated',
          why: 'In about 45 minutes the firm lost an estimated 440 to 460 million dollars. A lesson about flag debt and identical deploys.',
        },
        {
          q: 'A team writes a rollback plan for an MES go-live. What belongs in it?',
          hint: 'Picture the moment it goes wrong: which questions do you not want to be discussing then?',
          options: [
            'Who decides, on which signal, how long it takes and who does it',
            'The total cost of the update and who has to pay for it',
            'The list of new features and who is going to test them',
            'The list of the users of the database and which rights they have',
          ],
          answer: 'Who decides, on which signal, how long it takes and who does it',
          why: 'During an outage there is no time to work that out. Recording and practising beforehand saves precious minutes.',
        },
        {
          kind: 'match',
          q: 'A team prepares for an update that could go wrong. Match each term to what it is.',
          pairs: [
            [
              'Rollback',
              'Going back to the previous version that did work',
            ],
            [
              'Roll forward',
              'Quickly making a new version that fixes the fault',
            ],
            [
              'Expand-contract',
              'First extend the database so old and new work, remove the old part later',
            ],
            [
              'Last known good version',
              'The previous working version, kept with a date and tested to be restorable',
            ],
          ],
          why: 'Rollback goes back, roll forward goes ahead, expand-contract makes data safe to migrate, and the last known good version is the fixed restore point.',
        },
        {
          kind: 'all',
          q: 'A team discusses whether every change must be reversible. What is true? Pick all the right answers.',
          options: [
            'Practising rollback is unnecessary if the pipeline is fast',
            'Some changes, such as deleted data, cannot be rolled back',
            'You are best off devising a rollback plan during the outage',
            'With a fast pipeline rolling forward is often quicker and safer',
            'A rollback plan need not be practised if it is on paper',
          ],
          answers: [
            'Some changes, such as deleted data, cannot be rolled back',
            'With a fast pipeline rolling forward is often quicker and safer',
          ],
          why: 'Deleted data does not come back and a fast pipeline makes rolling forward attractive. You devise a plan beforehand, and you do practise going back.',
        },
      ],
      situation: {
        scene: 'A snack factory puts a big MES update live on Saturday. The supplier’s checklist says: “Rollback: if needed.” Nothing else. The project lead says: “It’ll be fine, that supplier does this often.”',
        ask: 'What do you ask, and what do you want arranged before Saturday?',
        model: '“I don’t want to be difficult, but ‘if needed’ is not a plan. Three questions: on which signal do we roll back, for example if line 1 still isn’t running after two hours? Who decides that, you or the plant manager? And can the old version come back if the database has already been converted? I would practise the rollback once on acceptance on Friday.”',
        rubric: [
          'Names that a line on a checklist is not a plan',
          'Asks about signal, decision and the database',
          'Proposes a rehearsal before the go-live',
        ],
        pushback: {
          lines: [
            '“A rehearsal costs a day we don’t have.” (project lead)',
            '“It went fine at all our customers, rolling back has never been needed.” (supplier)',
          ],
          model: '“Then not a whole day: one hour on acceptance, just the rollback. And good that it has gone well so far, but if it doesn’t go well on Saturday, six lines stand still while we search. An hour of practice is cheaper than an hour of downtime.”',
          rubric: [
            'Makes the rehearsal smaller instead of dropping it',
            'Respects the supplier’s experience without leaning on it',
            'Weighs the cost against downtime',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why a database change makes rolling back hard, and how expand-contract helps.',
      terms: [
        {
          term: 'Rollback',
          def: 'Going back to the previous version that did work.',
        },
        {
          term: 'Roll forward',
          def: 'Fixing a fault by quickly making a new version with the fix and sending it through the pipeline.',
        },
        {
          term: 'Database migration',
          def: 'A change to the structure of a database, such as splitting or adding a column.',
        },
        {
          term: 'Expand-contract',
          def: 'Database change in steps: first expand so old and new code work, later remove the old part.',
        },
        {
          term: 'Flag debt',
          def: 'Old feature flags nobody has cleaned up, making the code confusing and risky.',
        },
        {
          term: 'Rollback plan',
          def: 'Recorded beforehand: who decides to roll back, on which signal, how long it takes and who does it.',
        },
      ],
    },
    {
      id: 'pm.devops.incident',
      gist: 'In ITIL you restore an incident fast, remove its cause as a problem, and assess every change that could affect a service.',
      title: 'Incident, problem, change: ITIL in plain words',
      pre: [
        {
          q: 'The label printer on line 4 fails once every week. Each time the service desk restarts it and it works again. What is missing?',
          options: [
            'Nothing, the printer works again after a restart',
            'A spare printer as a reserve next to the line',
            'Someone who finds out why it keeps failing',
            'More people on the service desk to be faster',
          ],
          answer: 'Someone who finds out why it keeps failing',
          why: 'Fixing every failure fast is good, but as long as nobody looks for the cause, it comes back every week.',
        },
      ],
      parts: [
        {
          id: 'itil',
          title: 'What ITIL is',
          teach: [
            'ITIL is the best-known collection of good practice for IT service management: organising IT so that users can work reliably. It began in the late 1980s at the British government. The current version, ITIL 4, appeared in 2019 and is now owned by the company PeopleCert.\n\nYou don’t need to know it by heart. But you must keep three words sharply apart: incident, problem and change.',
          ],
          why: [
            'ITIL is a collection of proven ways of working to keep IT running reliably. It is about shared words, so that everybody means the same by incident, problem and change.',
          ],
          simpler: [
            'Think of a cookbook with tried recipes. You do not learn it by heart, you open it when you look for something. It helps mostly because everybody calls the dishes by the same name.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'incident',
          title: 'Incident: working again fast',
          teach: [
            'An incident is an unplanned interruption of a service, or a service working worse than it should. The MES doesn’t respond, the label printer doesn’t print. The goal with an incident is: working again as fast as possible, even if you don’t know the cause yet.\n\nIncidents come in at the service desk: the central point where users report outages and questions, by phone, email or portal.',
          ],
          why: [
            'During an outage people wait and the damage grows. That is why you restore the service at once, even without knowing the cause. The finding out comes later.',
          ],
          simpler: [
            'Think of a washing machine with water pouring out. You turn off the supply tap and mop the floor, even though you do not know yet why the hose came loose. The finding out comes afterwards.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'problem',
          title: 'Problem: the cause',
          teach: [
            'A problem in ITIL is the cause, or potential cause, of one or more incidents. With a problem the goal is different: understanding why it happens, so it doesn’t come back.\n\nThe printer that fails every week: that is dozens of incidents a year, but maybe only one problem, for example a power supply that dips briefly when the press starts up. Problem management looks for that cause.',
          ],
          why: [
            'Fixing fast does not remove the cause, so the same outage returns. A problem bundles several incidents into one cause that you can tackle.',
          ],
          simpler: [
            'Think of a damp patch on the ceiling that you keep painting over. Only when you find the broken roof tile up on the roof does the patch stay away.',
          ],
          ask: [
            'r0',
            'r1',
          ],
        },
        {
          id: 'change',
          title: 'Change: what has changed?',
          teach: [
            'A change is the addition, modification or removal of anything that could affect a service. A new MES version, a different printer driver, an adjusted firewall rule.\n\nMany incidents are caused by a change. That is why the first question at an outage is often: “What changed recently?” ITIL 4 now calls managing changes change enablement (before that: change management), making changes possible, not stopping them.',
          ],
          why: [
            'A system that worked yesterday and not today has often been adjusted somewhere. That is why you find the cause quickly by asking what changed recently.',
          ],
          simpler: [
            'Think of a door that sticks since the frame got a new coat of paint. Whoever asks what changed recently usually finds the cause quickly.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'lean',
          title: 'Working again versus never again',
          teach: [
            'For you as a Lean consultant: handling an incident is like quickly fixing a breakdown on the line, problem management like doing a root-cause analysis so it doesn’t return. The difference is in the goal: working again, versus never again.\n\nWhat you often see: a service desk that is good at incidents, while nobody has time for problems. A sharp question: “Which five outages came back most often last month, and who is looking for the cause?”',
          ],
          why: [
            'A service desk is judged on fixing fast, so problems stay on the shelf. Whoever counts the recurring outages sees where looking for the cause pays off most.',
          ],
          simpler: [
            'Think of a roof gutter that overflows. You sweep away the leaves so the water runs off again, but only when you find out why the drain keeps clogging does the gutter stay dry.',
          ],
          example: {
            kind: 'worked',
            text: 'At a cooked-meats plant these reports come in at the service desk. This is how you sort them.\n\nMonday 06:10: “Scale on line 2 sends no weights to the MES.” An incident: the service is interrupted. The service desk restarts the link; at 06:25 it works again.\nTuesday 06:05 and Wednesday 06:12: the same report. Two more incidents.\nWednesday afternoon: the IT administrator sees the pattern. Three incidents, always around six o’clock. That becomes one problem: “scale link line 2 fails at shift start”.\nThursday: the cause turns out to be a scheduled backup at 06:00 that blocks the link. Moving the backup to 04:00 is a change, which is first discussed and planned.',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear on the floor: “Just call the helpdesk again, they’ll switch it off and on. They’ve been doing that for a year.”',
      recall: [
        {
          q: 'The order server crashed last week and a restart fixed it; it has not happened since. A colleague says there is nothing for problem management, as a problem needs repeated outages. Your view?',
          options: [
            'Right, since a single outage is an incident that ends at the restart',
            'Right, since problem management starts at the third report',
            'Wrong, since an outage is in itself a problem and needs its own file',
            'Wrong, since a crash that nobody can explain yet may come back',
          ],
          answer: 'Wrong, since a crash that nobody can explain yet may come back',
          hint: 'What did the restart settle, and what did it leave open?',
          why: 'One incident is enough to open a problem when its cause is unknown and it could return. The restart restored service but explained nothing.',
        },
        {
          q: 'What is a problem in ITIL?',
          hint: 'ITIL keeps incidents and problems in separate records. Ask why one record would not do.',
          options: [
            'An incident that lasts longer than a day',
            'The cause, or potential cause, of incidents',
            'A report from a user who has called before',
            'A change that has not been approved',
          ],
          answer: 'The cause, or potential cause, of incidents',
          why: 'An incident is the outage itself; the problem is why it happens. The goal with a problem is that it doesn’t come back.',
        },
        {
          q: 'What is the goal with an incident?',
          hint: 'Compare incident management with problem management: which question belongs to which?',
          options: [
            'Find the cause before you touch anything',
            'Record who caused the outage',
            'Plan a change that fixes it for good',
            'Work again fast, even without a known cause',
          ],
          answer: 'Work again fast, even without a known cause',
          why: 'Restore the service first. Looking for the cause is the work of problem management.',
        },
        {
          q: 'Why is “what changed recently?” often the first question at an outage?',
          options: [
            'Because many incidents come from a change',
            'Because ITIL literally prescribes that question as the first step',
            'Because users like to know that',
            'Because the service desk can then point out who is to blame',
          ],
          answer: 'Because many incidents come from a change',
          why: 'A new version, driver or setting is often the direct cause. That is why an overview of changes is so valuable.',
        },
        {
          kind: 'all',
          q: 'What is true about ITIL? Pick all the right answers.',
          options: [
            'It is a software package that service desks use',
            'It is a collection of good practice for IT service management',
            'It is a law for service desks',
            'It began in the late 1980s at the British government',
          ],
          answers: [
            'It is a collection of good practice for IT service management',
            'It began in the late 1980s at the British government',
          ],
          why: 'ITIL is not a package but a collection of ways of working, and it began in IT at the British government. You do not need to know it by heart.',
        },
        {
          kind: 'match',
          q: 'A factory runs its IT according to ITIL. Match each ITIL term to the example that fits it.',
          pairs: [
            [
              'Incident',
              'The MES does not respond and the line waits',
            ],
            [
              'Problem',
              'Why the MES keeps freezing around the same moment',
            ],
            [
              'Change',
              'Changing a firewall rule',
            ],
          ],
          why: 'An incident is the outage itself, a problem the cause behind it, and a change something you add, modify or remove.',
        },
      ],
      situation: {
        scene: 'You are on a Lean project at a window-frame manufacturer. The shift leaders complain that “IT never solves anything”. The service desk shows that 95% of reports are closed within a day. Both sides are right, you think.',
        ask: 'How do you explain what is going on, and what do you propose?',
        model: '“You’re both right. The service desk solves incidents fast: the outage is gone, the report closes. But the same outages come back, and nobody looks for why. In IT that is called problem management. My proposal: every month we take the five reports that come back most often and look for the cause together, IT and the floor, just like a downtime analysis.”',
        rubric: [
          'Acknowledges that both sides are right',
          'Explains the difference between incident and problem in plain words',
          'Proposes a concrete, joint approach',
        ],
        pushback: {
          lines: [
            '“We have no time for root-cause analyses, we’re busy enough with the reports.” (service desk)',
            '“Why should we spend time on that? Isn’t that IT’s job?” (shift leader)',
          ],
          model: 'To the service desk: “Exactly why. If we solve those five causes, fewer reports come in.” To the shift leader: “You see what happens just before the outage. Without that, IT searches in the dark. Half an hour a month.”',
          rubric: [
            'Shows the service desk it saves work',
            'Gives the shift leader a clear role and a small time investment',
            'Keeps it joint',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between an incident, a problem and a change, with an example from a factory.',
      terms: [
        {
          term: 'ITIL',
          def: 'Best-known collection of good practice for IT service management. Current version ITIL 4, from 2019.',
        },
        {
          term: 'Incident',
          def: 'Unplanned interruption of a service, or a service working worse than it should. Goal: working again fast.',
        },
        {
          term: 'Problem',
          def: 'In ITIL: the cause or potential cause of one or more incidents; goal: preventing it from coming back. In everyday talk also: something that goes wrong.',
        },
        {
          term: 'Change',
          def: 'The addition, modification or removal of anything that could affect a service.',
        },
        {
          term: 'Service desk',
          def: 'Central point where users report outages and questions.',
        },
      ],
    },
    {
      id: 'pm.devops.sla',
      gist: 'An SLA fixes response and resolution time per priority, and availability in percent: 99.9% a month is nearly 45 minutes down.',
      title: 'SLAs, priorities and availability',
      pre: [
        {
          q: 'A supplier promises 99.8% availability of the MES. Roughly how many hours may the system be down in a 30-day month?',
          options: [
            'About 14 minutes',
            'About 1.4 hours',
            'About 14 hours',
            'About 2.9 hours',
          ],
          answer: 'About 1.4 hours',
          why: '30 days × 24 hours = 720 hours. 0.2% of that is 1.44 hours. For a factory running 24 hours that can already be a lot.',
        },
      ],
      parts: [
        {
          id: 'basics',
          title: 'What an SLA fixes',
          teach: [
            'An SLA (service level agreement) is an agreement between a supplier and a customer about how good a service must be. For example: how fast someone responds to an outage, how fast it is solved, and how much of the time the system must be available.\n\nThe supplier can be an outside party, but also the own IT department. An agreement between internal departments is then often called an OLA (operational level agreement).',
            'Two times are often confused. The response time: how soon after the report someone starts. The resolution time: how soon the outage is really fixed.\n\nAn SLA with “response within 15 minutes” therefore says nothing about when the line runs again. Always read which time is meant, and whether it is working hours or all hours. A night shift gains nothing from “within 4 working hours”.',
          ],
          why: [
            'Without a written agreement nobody knows what a good service is. An SLA makes it measurable: how fast, how long and how often available.',
            'A fast response only means that someone starts. When it is really fixed is told by another time, and you have to read that one separately.',
          ],
          simpler: [
            'Think of a tenant and a landlord who put on paper how quickly the landlord reacts to a broken boiler. Then everybody knows what is reasonable.',
            'Think of an ambulance that arrives fast, while the recovery in hospital takes long. Arriving quickly and really getting better are different things.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'priority',
          title: 'Priority from impact and urgency',
          teach: [
            'How fast someone responds depends on the priority. You often set it with a priority matrix: impact, how many people or lines are hit, times urgency, how fast it does damage.\n\nA stopped line with a rush order: high impact, high urgency, priority 1. One office printer not working while there are three others: low impact, low urgency, priority 4.',
          ],
          why: [
            'Not every outage costs the same. By combining impact and urgency, what does the most damage gets the fastest response.',
          ],
          simpler: [
            'Think of the emergency room: someone with a broken leg goes before someone with a splinter. The order depends on how much damage and how fast, not on who is at the top of the list.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'avail',
          title: 'Availability in hours',
          teach: [
            'Availability is the share of time a service works. 99.9% sounds nearly perfect, but in a 30-day month, 720 hours, 0.1% is nearly three quarters of an hour of outage. 99.5% is 3.6 hours.\n\nWatch how the supplier measures: over a month or a year, and does planned maintenance count? In a factory that runs continuously, every hour counts.',
          ],
          why: [
            'A percentage sounds small, but multiplied by the hours of the period it gives the real downtime. What the supplier counts decides what you notice of it.',
          ],
          simpler: [
            'Think of a petrol station that is closed at night. It calls itself almost always open, but whoever must refuel at night gains nothing. What counts is when you need it.',
          ],
          example: {
            kind: 'worked',
            text: 'A food plant runs 24 hours a day, 7 days a week. The MES is in the cloud with a supplier. You read through the SLA.\n\nAvailability: 99.5% per month. Over 30 days × 24 hours = 720 hours it may be down 0.005 × 720 = 3.6 hours.\nResponse for priority 1: within 30 minutes, but only on working days between 8:00 and 17:00.\nResolution time: not specified.\nPlanned maintenance: does not count as downtime.\n\nWhat this means: an outage at 02:00 on Saturday only gets a response on Monday at 8:00, 54 hours later. You advise: 24/7 response for priority 1, and a maximum resolution time.',
          },
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'melon',
          title: 'The watermelon SLA',
          teach: [
            'A well-known trap is the watermelon SLA: green on the outside, red inside. All numbers meet the agreement, but the users are unhappy, because the SLA measures the wrong thing. For example: every report closed within a day, but the same outage keeps coming back.\n\nA sharp question for a new SLA: “Does this measure what the floor really notices, or what is easy to measure?”',
          ],
          why: [
            'A number that is easy to measure does not always say something about what users experience. So an SLA can be green while the work stands still.',
          ],
          simpler: [
            'Think of a cleaning rota that is ticked off every day, while the office looks messy. The list is right, the room is not. The rota measures ticking off, not tidiness.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear from a plant manager: “According to the report they meet the SLA every month. So why does my line keep stopping?”',
      recall: [
        {
          q: 'A supplier promises 99.7% availability, measured over a quarter of 90 days, for a plant that runs 24 hours a day. About how much outage does that allow in the quarter?',
          options: [
            'About 2.2 hours',
            'About 4.3 hours',
            'About 6.5 hours',
            'About 64.8 hours',
          ],
          answer: 'About 6.5 hours',
          hint: 'First work out how many hours the period has.',
          why: '90 days × 24 hours = 2,160 hours. 0.3% of that is 0.003 × 2,160 = 6.48, so about 6.5 hours.',
        },
        {
          q: 'What is the difference between response time and resolution time?',
          hint: 'Take the two words literally and ask what each of the two clocks is waiting for.',
          options: [
            'Response: how soon someone starts; resolution: how soon it is fixed',
            'Response: how soon it is fixed; resolution: how soon someone starts',
            'Response counts working hours, resolution counts the night hours',
            'They are the same, the supplier just uses other words',
          ],
          answer: 'Response: how soon someone starts; resolution: how soon it is fixed',
          why: 'A fast response says nothing about when the line runs again. Always read which time is meant.',
        },
        {
          q: 'How do you set the priority of an incident with a priority matrix?',
          options: [
            'In order of arrival at the service desk',
            'Based on the job and department of the caller',
            'With impact and urgency: how much is hit and how fast the damage',
            'Based on how long the fix will probably take the service desk team',
          ],
          answer: 'With impact and urgency: how much is hit and how fast the damage',
          why: 'A stopped line with a rush order is priority 1; a printer with three alternatives priority 4.',
        },
        {
          q: 'What is a watermelon SLA?',
          hint: 'The name comes from how the fruit looks before and after you cut it. Carry that over to a contract.',
          options: [
            'An SLA whose priority changes per season',
            'An SLA without a penalty if the supplier fails',
            'An SLA that is agreed anew with the supplier per quarter',
            'Numbers green, users unhappy: it measures the wrong thing',
          ],
          answer: 'Numbers green, users unhappy: it measures the wrong thing',
          why: 'Green outside, red inside. Always ask whether the SLA measures what the floor really notices.',
        },
        {
          kind: 'match',
          q: 'A factory makes agreements about its IT services. Match each term from those agreements to what it means.',
          pairs: [
            [
              'SLA',
              'Agreement between supplier and customer about how good a service must be',
            ],
            [
              'OLA',
              'Agreement between departments inside the same company',
            ],
            [
              'Response time',
              'How soon after the report someone starts',
            ],
            [
              'Resolution time',
              'How soon the outage is really fixed',
            ],
          ],
          why: 'An SLA stands between supplier and customer, an OLA between internal departments. Response is starting, resolution is fixing.',
        },
        {
          kind: 'all',
          q: 'What do you check in an availability percentage in an SLA? Pick all the right answers.',
          options: [
            'That 99.9% sounds nearly perfect, so no more explanation is needed',
            'Over which period it is measured, a month or a year',
            'Whether the percentage is written with many digits after the point',
            'Whether planned maintenance counts as downtime',
          ],
          answers: [
            'Over which period it is measured, a month or a year',
            'Whether planned maintenance counts as downtime',
          ],
          why: 'The period and the treatment of planned maintenance decide how much downtime you can really expect. The name or the way of writing says nothing about that.',
        },
      ],
      situation: {
        scene: 'A maker of packaging film is going to buy a new cloud MES. The buyer is happy with the SLA: “99.5% availability and response within 30 minutes, better than the old system.” The plant runs three shifts, weekends included. You get the contract to review.',
        ask: 'What do you tell the buyer?',
        model: '“The numbers look good, but I want three things sharp. One: those 30 minutes only apply on working days, and we run at night and at weekends too. Two: there is no resolution time, so the response can be fast while the line stands still for hours. Three: 99.5% is 3.6 hours a month, and planned maintenance doesn’t count. I would ask for 24/7 response for priority 1 and a maximum resolution time.”',
        rubric: [
          'Values what is already good',
          'Names working hours, resolution time and what 99.5% means in hours',
          'Makes concrete proposals for the negotiation',
        ],
        pushback: {
          lines: [
            '“24/7 response costs 30% more per year. I’ll never get that approved.” (buyer)',
            '“The old system didn’t even have an SLA, this is already progress.”',
          ],
          model: '“That it’s better than nothing is true. Let’s put the extra cost next to one night of downtime: if that costs more than the yearly difference, it’s an easy decision. And maybe 24/7 only for priority 1 is enough, which saves on price.”',
          rubric: [
            'Acknowledges the progress',
            'Weighs the extra cost against the cost of downtime',
            'Offers a cheaper middle form',
          ],
        },
      },
      sayIt: 'Work out in 60 seconds what 99.5% availability means in hours per month, and name two more things you check in an SLA.',
      terms: [
        {
          term: 'SLA',
          def: 'Service level agreement: agreement on how good a service must be, such as response time, resolution time and availability.',
        },
        {
          term: 'Response time',
          def: 'How soon after a report someone starts on the outage.',
        },
        {
          term: 'Resolution time',
          def: 'How soon an outage is really fixed.',
        },
        {
          term: 'Priority matrix',
          def: 'Table that sets an incident’s priority from impact (how much is hit) and urgency (how fast the damage).',
        },
        {
          term: 'Availability',
          def: 'The share of time a service works, usually as a percentage per month or year.',
        },
        {
          term: 'Watermelon SLA',
          def: 'SLA whose numbers are all green while users are unhappy, because it measures the wrong thing.',
        },
      ],
    },
    {
      id: 'pm.devops.postmortem',
      gist: 'A post-mortem is blameless: look for what in the system allowed the error, with a timeline and actions with an owner and a date.',
      title: 'The post-mortem: learning from an outage without a culprit',
      pre: [
        {
          q: 'After a four-hour outage the director asks: “Who did this?” What happens if that question becomes the standard?',
          options: [
            'People become more careful and there are fewer outages',
            'The culprit learns from it, the rest just carry on',
            'People start hiding mistakes and the system learns nothing',
            'Little changes, because outages keep coming anyway',
          ],
          answer: 'People start hiding mistakes and the system learns nothing',
          why: 'If reporting mistakes brings punishment, nobody hears the information needed to prevent a repeat.',
        },
      ],
      parts: [
        {
          id: 'pm',
          title: 'What a post-mortem is',
          teach: [
            'A post-mortem (also incident review) is a structured discussion after a major outage. The goal: understanding what happened, why, and what to do differently so it doesn’t come back. The result is a short document with a timeline, causes and actions with an owner.\n\nGoogle made the approach widely known in the book Site Reliability Engineering (2016), with a chapter on postmortem culture.',
          ],
          why: [
            'Without a structured look back the same outages keep returning. A short document with timeline, causes and actions makes the learning visible.',
          ],
          simpler: [
            'Think of the investigation after an aircraft incident: the black box is read out to learn what happened, not to punish anybody. The result is a report that others can learn from.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'blameless',
          title: 'Blameless means no punishment',
          teach: [
            'The core is that the discussion is blameless: you look for what in the system made the mistake possible, not for who made it. Someone who pressed the wrong button did so because the button was there, the procedure was unclear or it was busy.\n\nThat is not the same as no accountability. Whoever deliberately breaks rules is held to account. But an ordinary slip is information, not guilt.',
          ],
          why: [
            'Whoever expects punishment reports less and tells less. Whoever examines the circumstances hears what really happened and can improve the system.',
          ],
          simpler: [
            'Think of a staircase where people keep slipping. You ask why the stairs are slippery and not why somebody did not watch out better. That way the stairs become safe for everybody.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'timeline',
          title: 'Timeline and 5 Whys',
          teach: [
            'A timeline is the backbone: minute by minute what happened, what people saw and what they did. Then you look for causes, for example with the 5 Whys: asking “why?” again and again until you reach something you can fix. Taiichi Ohno made the method known at Toyota.\n\nCareful: complex outages often have several contributing causes, not one root.',
          ],
          why: [
            'A minute-by-minute timeline shows facts instead of memories. By asking why again and again you get from the symptom to a cause you can change.',
          ],
          simpler: [
            'Think of a stack of boxes in a warehouse that fell over. You look back step by step at what happened and ask why at each step. That way you reach the reason you can change.',
          ],
          example: {
            kind: 'faded',
            text: 'At a soft-drinks manufacturer the MES (MES: the system that tracks orders and production on the floor) was down for hours on Saturday morning. You facilitate the post-mortem.\n\nTimeline: 05:50 a scheduled renewal of the server’s certificate. 06:00 the morning shift cannot log in. 06:20 the on-call team is phoned. 07:40 the cause found. 09:00 everything works again.\n\nWhy 1: why could nobody log in? The new certificate was not recognised by the scanners on the line. Why 2: why was it not recognised? The scanners had an old list of trusted certificates.',
            ask: 'Continue with why 3 and 4, name a workaround and two actions with an owner.',
            reveal: 'Why 3: why was that list old? The scanners fall under OT and were never included in the IT updates. Why 4: why not? There is no overview of which devices depend on which certificates, and IT and OT plan their changes separately. Workaround: at a certificate change, first update the list on the scanners. Actions: the OT administrator makes an overview of the dependencies within a month; the IT manager brings OT into the change meeting from now on. No culprit: the administrator who did the update at 05:50 followed the procedure.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'known',
          title: 'Workaround and known error',
          teach: [
            'Two ITIL words help. A workaround: a temporary way to keep working while the real cause is not yet solved, for example restarting the link by hand every morning.\n\nA known error: a problem whose cause is known, but that has not been solved yet. You record it with the workaround, so the service desk knows straight away what to do at the next report.',
          ],
          why: [
            'Solving a cause takes time, and meanwhile the work must go on. A recorded workaround makes the service desk give the same answer at every report.',
          ],
          simpler: [
            'Think of a wobbly table with a folded piece of cardboard under the leg. It keeps the table steady until the leg is repaired. The cardboard is the temporary fix, the broken leg the known error.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'debate',
          title: 'Threshold and follow-up',
          teach: [
            'What experts argue about: how many post-mortems do you do? For every outage it costs too much time; only for the biggest you miss patterns. Many teams agree a threshold, for example for priority 1 or for every outage that stops a line for more than an hour.\n\nThe weakest point is usually the follow-up: actions without an owner and date. A sharp question: “Which actions from the last post-mortem are done?”',
          ],
          why: [
            'A review for every outage costs too much time, with only the biggest you miss patterns. A good analysis only changes something when the actions are really carried out.',
          ],
          simpler: [
            'Think of cleaning out the fridge: doing it daily costs too much time, never doing it is too little, so you agree a fixed round. The real work is what you throw away and restock afterwards.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'What you hear after an outage: “Jan did that update, so Jan messed it up.” And a week later: “Jan doesn’t report anything any more.”',
      recall: [
        {
          q: 'In a post-mortem the 5 Whys end at a full disk. The timeline also shows that the warning went to a mailbox nobody reads. A colleague says: we have the root cause, so we can close. Your answer?',
          options: [
            'Keep going, since the unread warning let it happen too and needs an action',
            'Close it, since the chain of whys ended at something the team can change',
            'Keep going, since the first cause that a team finds is seldom the real one',
            'Close it, since the unread warning did not fill the disk and is a side issue',
          ],
          answer: 'Keep going, since the unread warning let it happen too and needs an action',
          hint: 'Look at what each of the two findings would change if you acted on it.',
          why: 'Big outages often have more than one contributing cause. Fixing the disk alone leaves the next warning unread.',
        },
        {
          q: 'A team holds a blameless post-mortem after a major outage. What does that mean?',
          hint: 'Think about what people would tell you if they feared for their job.',
          options: [
            'Nobody is held to account for anything',
            'You look for what made the mistake possible, not who',
            'The supplier gets the blame for the outage',
            'You discuss outages in which no person made a mistake',
          ],
          answer: 'You look for what made the mistake possible, not who',
          why: 'An ordinary slip is information. Whoever deliberately breaks rules is held to account.',
        },
        {
          q: 'A service desk records a known error for an outage. What is such a known error in ITIL?',
          options: [
            'A mistake everyone knows but nobody reports',
            'A user mistake that happens more often',
            'A solved outage that is in the knowledge base',
            'A problem with a known cause, not yet solved',
          ],
          answer: 'A problem with a known cause, not yet solved',
          why: 'You record it with the workaround, so the service desk knows straight away what to do at the next report.',
        },
        {
          q: 'After a series of post-mortems a manager wants to know where it goes wrong. What is usually the weakest point?',
          hint: 'For each option, ask what the team would lose if it were true.',
          options: [
            'The timeline, which is rarely right',
            'The follow-up: actions without an owner and date',
            'The number of participants, usually too large',
            'The length, because they are often too short',
          ],
          answer: 'The follow-up: actions without an owner and date',
          why: 'A good analysis without actions carried out changes nothing. So ask which actions from last time are done.',
        },
        {
          kind: 'all',
          q: 'After a major outage a team writes a blameless post-mortem. What belongs in that report? Pick all the right answers.',
          options: [
            'The name of the person who made the mistake',
            'A timeline of what happened',
            'The causes the team found',
            'A decision on which supplier pays for the outage',
            'Actions with an owner',
          ],
          answers: [
            'A timeline of what happened',
            'The causes the team found',
            'Actions with an owner',
          ],
          why: 'The document consists of a timeline, causes and actions with an owner. Pointing out a culprit or dividing the damage does not belong in it.',
        },
        {
          kind: 'order',
          q: 'After a major outage a team does a post-mortem, a review to learn from it. Put the steps in the right order.',
          items: [
            'Write down the timeline of what happened',
            'Look for causes, for example with the 5 Whys',
            'Record actions with an owner and date',
            'Check whether the actions are done at the next review',
          ],
          why: 'You start with the facts, then look for causes, record actions and later check whether they were carried out.',
        },
      ],
      situation: {
        scene: 'After a five-hour outage of the ERP link at a garden-furniture manufacturer, the finance director wants “a report with the name of whoever got it wrong”. The IT administrator who made the change sits there red-faced. You facilitate the discussion.',
        ask: 'How do you set the tone, and what do you explain to the director?',
        model: '“I understand you want to know how this could happen. That’s why I propose we build a timeline and keep asking why something could happen. If we only write down a name, we won’t find why the procedure allowed it, and next month it happens to someone else. The goal is: what do we change, who does it, and when.”',
        rubric: [
          'Acknowledges the director’s need for clarity',
          'Explains why a name doesn’t help',
          'Focuses the discussion on timeline, causes and actions',
        ],
        pushback: {
          lines: [
            '“So nobody is responsible for anything? That’s not how it works in my department.” (director)',
            '“I should just have checked it better.” (IT administrator)',
          ],
          model: 'To the director: “There is accountability: for the actions we agree now, with name and date. Deliberately breaking rules is something else.” To the administrator: “Maybe, but why could one missed check cause five hours of downtime? That’s exactly what we want to understand.”',
          rubric: [
            'Makes accountability concrete through actions',
            'Distinguishes a slip from deliberately breaking rules',
            'Takes the administrator out of the blame without belittling it',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what a blameless post-mortem is and why it yields more than finding a culprit.',
      terms: [
        {
          term: 'Post-mortem',
          def: 'Structured discussion after a major outage, with timeline, causes and actions with an owner.',
        },
        {
          term: 'Blameless',
          def: 'Looking for what in the system made a mistake possible, not for who made it.',
        },
        {
          term: '5 Whys',
          def: 'Asking “why?” again and again until you reach a cause you can change. Known from Toyota.',
        },
        {
          term: 'Workaround',
          def: 'Temporary way to keep working while the real cause is not yet solved.',
        },
        {
          term: 'Known error',
          def: 'In ITIL: a problem whose cause is known, but that has not been solved yet.',
        },
      ],
    },
    {
      id: 'pm.devops.leanops',
      gist: 'There is no evidence that a heavy CAB lowers the fail rate, only that it slows delivery; pre-approve routine changes and use andon and A3.',
      title: 'Lean in IT operations: andon, A3 and changes without the brake on',
      pre: [
        {
          q: 'Every IT change must pass a weekly meeting of managers who don’t know the technology. What did DORA find in 2019 about such heavyweight approval?',
          options: [
            'It prevents most outages, but costs time',
            'It is mandatory for organisations that follow ITIL',
            'No evidence of fewer failed changes, but it slows delivery',
            'It makes teams faster, because there is less discussion after the meeting',
          ],
          answer: 'No evidence of fewer failed changes, but it slows delivery',
          why: 'Heavyweight external approval leads to bigger, rarer changes, and those are riskier.',
        },
      ],
      parts: [
        {
          id: 'cab',
          title: 'The CAB and the research',
          teach: [
            'Many companies have a CAB (change advisory board): a meeting that assesses and approves changes before they go live. That feels safe. But the 2019 State of DevOps report found no evidence that such heavyweight, external approval lowers the change fail rate. It did find that it slows delivery.\n\nThe explanation: whoever has to wait a week bundles changes. Big bundles are riskier and harder to recover.',
          ],
          why: [
            'Whoever has to wait a week for approval saves up changes into one big package. A big package is harder to assess and recover than a small change.',
          ],
          simpler: [
            'Think of a rubbish collection that only comes on a fixed day. You save up until the container is overflowing, and then it is heavy and awkward to handle. Smaller and more often is safer.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'enable',
          title: 'Standard, normal, emergency',
          teach: [
            'ITIL 4 makes room for that with change enablement: making changes possible with as little risk and delay as possible. There are three kinds. A standard change: low risk, pre-approved, goes ahead without a meeting. A normal change is assessed. An emergency change is fast-tracked.\n\nThe gain lies in making more changes standard, with automated tests and a fast way back as a safety net.',
          ],
          why: [
            'A change with low risk does not need the same checking as a risky one. By distinguishing kinds, routine work goes fast and attention stays with what is dangerous.',
          ],
          simpler: [
            'Think of the permit for an event. A neighbourhood barbecue may go ahead without paperwork, a big festival may not. That way the small one gets no needless fuss and the large one gets the attention it deserves.',
          ],
          ask: [
            'r1',
            'r0',
          ],
        },
        {
          id: 'andon',
          title: 'Andon: the flag for problems',
          teach: [
            'This is where Lean comes in. Andon at Toyota is the cord or button with which an operator reports a problem: a light comes on, the team leader comes, and if it isn’t solved within the cycle, the line stops.\n\nIn IT the equivalent is an alert from monitoring that makes the team stop at once and look at the problem together. The condition is the same as in the factory: few false alarms, and someone who really comes.',
          ],
          why: [
            'A signal only works when people trust it. With many false alarms they start to ignore it, and with an alarm nobody responds to they stop reporting.',
          ],
          simpler: [
            'Think of a referee’s whistle in football. As soon as it sounds, the game stops. If it sounds wrongly all the time, nobody listens any more. Then the signal is worth nothing.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'a3',
          title: 'A3: a problem on one sheet',
          teach: [
            'An A3 is a problem-solving report on one sheet of A3-size paper, which originated at Toyota. From left to right: background, current situation, goal, root-cause analysis, countermeasures, plan and follow-up. It forces short, visible thinking.\n\nAn A3 looks like a post-mortem, the blameless look back after a big outage. The difference: an A3 is often also used for recurring problems without a big outage, and the owner discusses it with the manager, who thinks along as a coach.',
          ],
          why: [
            'Whoever has to fit everything on one sheet must choose what matters. That forces clear thinking and makes the conversation about it easy.',
          ],
          simpler: [
            'Think of a metro map on a large sheet. Everything you need is on it, and the details are left out. The small format leaves only what matters.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'debate',
          title: 'Should the CAB go altogether?',
          teach: [
            'What experts argue about: should the CAB go altogether? Many organisations keep a CAB for the truly risky changes, and let colleagues in the team review the rest, with the pipeline as evidence. Regulators in, for example, pharma ask for demonstrable control, not necessarily a meeting.\n\nA sharp question: “What share of our changes could be a standard change, and what has to happen to make that safe?”',
          ],
          why: [
            'Part of the changes is truly risky and deserves discussion. The rest can be checked by colleagues and the pipeline. The question is which part you can safely make standard.',
          ],
          simpler: [
            'Think of the fast lane at customs for travellers who were checked beforehand. The rest are looked at on the spot. That way ordinary traffic flows and there is time for whoever needs extra attention.',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy producer has a weekly CAB for IT and OT together. You collect the numbers over a quarter: 120 changes submitted, all 120 discussed, 117 approved. On average they wait 6 working days for the meeting.\n\nYou sort them. 80 are routine with low risk: a new printer, an extra user, adjusting a report. 30 are normal changes to MES or ERP. 10 touch PLCs or SCADA on the line.\n\nThe CAB spends about as much time a week on a printer as on a PLC update.',
            ask: 'What do you propose, and how do you make it safe?',
            reveal: 'The 80 routine changes become standard changes: pre-approved with a fixed procedure and a fixed way back, without a meeting. That is two thirds of the changes. The 30 normal changes are reviewed by a colleague in the team, with the pipeline as evidence. The CAB keeps the 10 OT changes and now really has time for them. Every month you look at the change fail rate per kind; if it rises for the standard changes, you adjust the procedure, just like an A3 cycle.',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear at a CAB: “It’s just a printer. Why do I have to wait a week for that?”',
      recall: [
        {
          q: 'A weekly tweak to the control software of a filling machine has twice stopped the line. A colleague wants to make it a standard change, because it happens so often. What is your view?',
          options: [
            'Agree: a change that is made weekly is routine, and the team knows its risks',
            'Agree: the line was soon running again, so those stops count as low risk',
            'Disagree: a standard change has to be safe, and this one has not shown that yet',
            'Disagree: a change to machine software belongs in the meeting, however safe it is',
          ],
          answer: 'Disagree: a standard change has to be safe, and this one has not shown that yet',
          hint: 'What earns a change the right to skip the meeting?',
          why: 'Frequent is not the same as low risk. A change that has stopped the line needs safety nets and a good record before it can be pre-approved.',
        },
        {
          q: 'A team wants to let more changes go ahead without a meeting. What is a standard change in ITIL 4?',
          options: [
            'A change that must go through the CAB before it goes live',
            'An emergency change to fix an outage',
            'A change that doesn’t need testing',
            'A pre-approved change with low risk',
          ],
          answer: 'A pre-approved change with low risk',
          why: 'Making more changes standard, with tests and a way back, is where the gain of change enablement lies.',
        },
        {
          q: 'At Toyota an operator can raise an alarm when something goes wrong (andon). An IT team wants this too. What does it need to work well, in the factory and in IT?',
          options: [
            'Few false alarms, and someone who really comes',
            'As many alarms as possible, so nothing is missed',
            'Team leaders raise the alarm, operators do not',
            'The alarm goes straight to the supplier',
          ],
          answer: 'Few false alarms, and someone who really comes',
          why: 'False alarms teach people to ignore; an alarm nobody responds to teaches people to stop pulling.',
        },
        {
          q: 'A Lean team has an A3 on its board. What kind of document is that?',
          hint: 'Lean teams use it while they improve something. Which options could help with that work?',
          options: [
            'A form for requesting changes',
            'An ITIL certificate at the third level',
            'A problem-solving report on one A3 sheet',
            'A priority level for changes with impact and urgency 3',
          ],
          answer: 'A problem-solving report on one A3 sheet',
          why: 'Originated at Toyota. It forces short, visible thinking, and the owner discusses it with a coach.',
        },
        {
          kind: 'all',
          q: 'At one company every change goes through a heavyweight weekly meeting of managers (CAB). What can be expected according to the DORA research? Pick all the right answers.',
          options: [
            'The fail rate demonstrably drops',
            'Changes are bundled into bigger packages',
            'The team gets more room for small changes',
            'Delivering changes becomes slower',
          ],
          answers: [
            'Changes are bundled into bigger packages',
            'Delivering changes becomes slower',
          ],
          why: 'Waiting makes bundling attractive, and big packages are riskier. The research found no evidence of fewer failed changes, but it did find slower delivery.',
        },
        {
          kind: 'match',
          q: 'Match each kind of change to how it proceeds.',
          pairs: [
            [
              'Standard change',
              'Low risk, pre-approved, without a meeting',
            ],
            [
              'Normal change',
              'Is assessed before it goes live',
            ],
            [
              'Emergency change',
              'Is fast-tracked through the assessment',
            ],
          ],
          why: 'Standard is pre-approved, normal is assessed and emergency is fast-tracked. Making more changes standard gives the biggest gain.',
        },
      ],
      situation: {
        scene: 'The IT director of a group with four plants wants to make the CAB “stricter” after two outages caused by changes: from now on every change needs the signature of two managers. He asks you to set up that process.',
        ask: 'What do you say, and what do you propose?',
        model: '“I understand you want grip after two outages. My worry: if every change has to wait longer, teams will bundle them, and big bundles fail more often. DORA research found no evidence that heavyweight approval means fewer failed changes. Let’s first use a post-mortem to see why those two changes went wrong. Then we make routine changes standard and give the risky ones more attention.”',
        rubric: [
          'Acknowledges the wish for grip',
          'Explains the bundling mechanism, with the DORA finding',
          'Proposes root-cause analysis first, then distinguishing by risk',
        ],
        pushback: {
          lines: [
            '“The auditor wants to see that changes are checked. A signature is a check.”',
            '“Two outages in a month. I can’t tell the board we’re going to check less.”',
          ],
          model: '“The auditor wants demonstrable control; a pipeline with tests and a peer review is that too, and better recorded. And it’s not less control, but control in the right place: more attention for the risky changes, less for printers. I’ll make an A3 on the two outages, then you have a story for the board.”',
          rubric: [
            'Shows that automated control is demonstrable too',
            'Reframes it as control in the right place',
            'Gives the director something concrete for his board',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why a stricter CAB doesn’t always mean fewer outages, and what you do instead.',
      terms: [
        {
          term: 'CAB',
          def: 'Change advisory board: meeting that assesses and approves changes before they go live.',
        },
        {
          term: 'Change enablement',
          def: 'ITIL 4 practice: making changes possible with as little risk and delay as possible.',
        },
        {
          term: 'Standard change',
          def: 'Change with low risk that is pre-approved and may go ahead without a meeting.',
        },
        {
          term: 'Andon',
          def: 'Toyota system with which an operator reports a problem, so help comes and the line stops if needed.',
        },
        {
          term: 'A3',
          def: 'Problem-solving report on one A3 sheet: background, current situation, goal, causes, countermeasures and follow-up.',
        },
      ],
    },
  ],
};
