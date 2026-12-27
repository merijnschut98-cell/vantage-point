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
          q: 'A team moves a factory’s software to a new version once a quarter, with all the changes of three months in it. What is the biggest drawback of that?',
          options: [
            'The users notice little of the new version',
            'The team has no work for three months after such a version',
            'If something goes wrong, it is hard to find which change it was',
            'The new version no longer fits on the factory’s computers',
          ],
          answer: 'If something goes wrong, it is hard to find which change it was',
          why: 'After such a big step something does not work, and it may be due to eighty changes. After a small step you know at once where to look. That is why DevOps, a way of working for software teams, often puts something small live.',
        },
      ],
      parts: [
        {
          id: 'wall',
          model: { id: 'pm.devops.pipeline.wall', after: 0 },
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
          q: 'A new version of the software was tested and approved this week. On Friday a developer wants to quickly add a few small changes and put that version live. What do you say?',
          options: [
            'Fine: the version was tested this week, so this can be added',
            'Fine: the changes are small, so the risk is too',
            'Do not: the version with those changes has not been tested yet',
            'Do not: you may not put a version live on a Friday any more',
          ],
          answer: 'Do not: the version with those changes has not been tested yet',
          hint: 'Which thing did the tests actually look at?',
          why: 'The test was about this week’s version. With the changes in it, it is a different one, and even one line can break something. Let it go through the same tests first. With an automatic test line that often takes less than an hour.',
        },
        {
          q: 'New software automatically passes through a fixed series of steps: building, testing and getting ready. In one test something goes wrong. What should happen then?',
          options: [
            'The software goes on, and the team repeats the test later',
            'The software stops there, and the team is told at once',
            'The test is skipped if the building did succeed',
            'The software goes on, with a note for the users',
          ],
          answer: 'The software stops there, and the team is told at once',
          why: 'If you let the fault through, it is found later, when more has been built on it. Now the team still knows what it just changed. In Lean you know this as jidoka: stop as soon as something is wrong. The series of steps is called a pipeline.',
        },
        {
          q: 'A software team builds a version and keeps it as a fixed package (an artefact). That same package first goes through the tests and then to the users. Why does the team not build it again for each step?',
          hint: 'What does a test tell you something about, and what not?',
          options: [
            'This way users get the same version that was tested',
            'This way users can see what has changed in the version',
            'This way the team can still change something in the package',
            'This way the team no longer has to test the version',
          ],
          answer: 'This way users get the same version that was tested',
          why: 'If you build again, something slightly different may be in it: a new line of code or another tool. Then your test says nothing about what users get. Passing on the same package is what makes the test worth something.',
        },
        {
          q: 'One department builds software, another keeps it running. At each failure they point at each other. What would a company do that works with DevOps?',
          options: [
            'Let the operators have a say in what gets built',
            'Release a new version less often, so that less goes wrong',
            'Appoint a manager who mediates between the departments',
            'Make the builders responsible for running it as well',
          ],
          answer: 'Make the builders responsible for running it as well',
          why: 'People who are woken up themselves when it goes wrong build more carefully and test better. And people who know the software repair it faster. Fewer versions sounds safe, but each version then gets bigger, and with a fault you search longer. Mediating leaves the wall between the two standing.',
        },
        {
          kind: 'match',
          q: 'A software team explains how it works and uses three terms. What does it mean by each?',
          pairs: [
            [
              'Version control',
              'The archive with the old versions, and who changed what',
            ],
            [
              'Commit',
              'Saving a small change, with a short explanation',
            ],
            [
              'Pipeline',
              'The automatic steps from saving to ready for use',
            ],
          ],
          why: 'A developer saves something, with a line of explanation. It is all kept, so you can go back to yesterday. And after saving, building and testing start by themselves, so nobody can forget a step.',
        },
        {
          kind: 'order',
          q: 'A developer saves a change in the software. After that it all goes automatically. Put the steps in the right order.',
          items: [
            'Turn the code into a working program',
            'Test that program automatically',
            'Keep the program that passed as a fixed package',
            'Put the package where testers can try it',
          ],
          why: 'Loose code cannot be tested; first there has to be something that runs. If you keep the package only after the test, you know there is no rejected version among them. That kept package goes on, so testers get what was approved.',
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
          q: 'A team has 2,000 automatic tests for its software. One test takes a few thousandths of a second, another a minute. Which kind is the fastest?',
          options: [
            'A test whether two systems pass on data to one another',
            'A test in which someone goes through the screens by hand',
            'A test of one small piece of code, without the rest',
            'A test that sends an order through the whole system',
          ],
          answer: 'A test of one small piece of code, without the rest',
          why: 'Such a test does not have to start anything up: no database, no screen, no other system. That is why you can run thousands after every change. Tests of a whole system keep waiting for all those parts. A test of one piece is called a unit test.',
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
          model: { id: 'pm.devops.tests.debate', after: 0 },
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
          q: 'A piece of software calculates the use-by date for a label. A colleague checked it by hand and it was right. So she sees no need for an automatic test. What is your best answer?',
          options: [
            '“Agreed, because the calculation was right and does not change.”',
            '“It is needed: it also notices when a later change breaks the date.”',
            '“It is needed: it checks whether the printer prints the label well.”',
            '“Agreed, because a person sees more faults than an automatic test.”',
          ],
          answer: '“It is needed: it also notices when a later change breaks the date.”',
          hint: 'A year from now, what will a check you do by hand today still tell you?',
          why: 'Her check was good, but holds for that day. Months later someone changes something nearby and nobody checks the date any more. An automatic test (unit test) looks again after every change, without anybody having to think of it.',
        },
        {
          q: 'The order system and the database each work well on their own. Yet orders sometimes end up wrong in the database. Which kind of test finds such a fault?',
          hint: 'Where is the fault: in one part, in the other, or in between?',
          options: [
            'A unit test: checks one piece of code apart from the rest',
            'A load test: checks whether the system can handle many orders',
            'A screen test: checks whether the buttons are in place',
            'An integration test: checks whether two parts work together well',
          ],
          answer: 'An integration test: checks whether two parts work together well',
          why: 'Both parts do what they should do on their own, so a test of one piece stays green. The fault is in the handover: one sends “1.5”, the other reads “15”. An integration test really connects them and looks at what arrives.',
        },
        {
          q: 'After each change your team wants to know whether the software still works. A test of one piece takes a second. A test of the whole system takes ten minutes. Which mix do you choose?',
          hint: 'How long do you want to wait for a result, and what do you want to know then?',
          options: [
            'Many tests of pieces, and a few of the whole system',
            'Mostly tests of the whole system, because they resemble practice',
            'Tests of pieces, and the whole system when there are complaints',
            'As many of both kinds, so that you overlook little',
          ],
          answer: 'Many tests of pieces, and a few of the whole system',
          why: 'A hundred short tests take less than two minutes together, and you see at once which piece is broken. After that a few long ones show whether the pieces work together too; without those the customer is the first to notice. With mostly long tests you wait hours for a result. This mix is called the test pyramid.',
        },
        {
          q: 'An automatic test of your software sometimes reports a fault. If you run it again, it passes. The team says: “Just restart it, we have been doing that for weeks.” What is the biggest danger?',
          hint: 'Think about what a failed test is for, and who has to act on it.',
          options: [
            'That restarting costs the team too much time',
            'That the team will soon click away a real fault too',
            'That the test slowly damages the software itself',
            'That customers get to see the fault report of the test',
          ],
          answer: 'That the team will soon click away a real fault too',
          why: 'After ten false alarms nobody looks up any more. The eleventh time the fault is real, and it slips through. Just like a lamp on the line that keeps lighting up for no reason. The lost time is a nuisance, but costs you no customer. Repair such a flaky test, or remove it.',
        },
        {
          kind: 'order',
          q: 'A team tests an ordering system with three kinds of tests. Put them from small to big: begin with the test that checks the smallest piece.',
          items: [
            'Unit test: is the calculation of the discount right?',
            'Integration test: does the discount arrive well in the database?',
            'End-to-end test: can a customer order and pay?',
          ],
          why: 'The bigger the piece, the slower the test and the harder it is to find where it goes wrong. That is why you start small. If the big test fails while the small ones pass, you know the fault is between the parts.',
        },
        {
          kind: 'all',
          q: 'A team tests all its software in one fixed week a month, by hand. It wants to improve that. Which statements about testing are true? Select all that apply.',
          options: [
            'A change that is ready just after the test week waits weeks for a test',
            'Professionals disagree about how much to test the way systems work together',
            'If an automated test sometimes fails for no reason, running it again is enough',
            'If a small, fast test finds the same fault as a slow one, you choose the small one',
            'With more tests of the whole system you get a result sooner',
          ],
          answers: [
            'A change that is ready just after the test week waits weeks for a test',
            'Professionals disagree about how much to test the way systems work together',
            'If a small, fast test finds the same fault as a slow one, you choose the small one',
          ],
          why: 'If a change is ready just after the test week, it lies still until the next one. Some professionals mainly want to test the handover between systems, others mainly small pieces. They agree on one thing: few slow tests. A test that sometimes fails for no reason you repair, or nobody pays attention to red any more.',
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
          q: 'Two developers work on the same software for six weeks, each in their own copy. Then they merge the copies. What often happens?',
          options: [
            'The merging goes by itself, because the computer takes care of it',
            'They changed the same pieces and spend days sorting it out',
            'They keep the newest copy and throw the other away',
            'The software need not be tested, because they did that already',
          ],
          answer: 'They changed the same pieces and spend days sorting it out',
          why: 'One has rewritten a line that the other had just removed. You have to solve such clashes by hand, one by one, and after six weeks there are many. Merging more often keeps it small.',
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
          model: { id: 'pm.devops.trunk.trunk', after: 0 },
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
          q: 'A developer has been working in her own copy of the software for four weeks. She still has to merge her work with that of the others. “That is quickly done, I changed just a few lines.” What do you think?',
          options: [
            'She is right, because with a few lines little goes wrong',
            'She is right, because the computer merges the lines by itself',
            'She is wrong, because lines of four weeks old no longer work',
            'She is wrong, because the others changed things as well meanwhile',
          ],
          answer: 'She is wrong, because the others changed things as well meanwhile',
          hint: 'Think about what her estimate leaves out.',
          why: 'Her own piece is small, but the others also carried on for four weeks. Perhaps somebody just removed her lines, or something she counts on. The longer you wait, the bigger that chance. That is why you prefer to merge daily.',
        },
        {
          q: 'A developer merges his work with that of colleagues and then has it tested automatically. A team says it does so continuously (continuous integration). How can you tell that is true?',
          hint: 'Ask how long a mistake could stay unnoticed under each description.',
          options: [
            'The team has a separate computer that can test the software',
            'The testers work together, the developers in their own copies',
            'The developers merge their work at least once a day',
            'The team merges the work in the last week before a new version',
          ],
          answer: 'The developers merge their work at least once a day',
          why: 'Then a clash is a day old at most, and you still know what you did yesterday. Buying a test computer does not help if people keep working in their own copy for weeks. It is about the habit, not the tools.',
        },
        {
          q: 'DORA, a big study of software teams, looked at how well-performing teams merge their work. One team has nine copies of the code open, some for weeks. Which advice fits the study?',
          options: [
            'At most three copies at once, and merge daily',
            'A fixed week at the end to merge the copies',
            'Keep a copy open until the whole function is finished',
            'Change nothing for a few days before you merge',
          ],
          answer: 'At most three copies at once, and merge daily',
          why: 'The fewer copies and the shorter they exist, the fewer clashes and the sooner something can go live. A fixed week or a stop on changes does not remove the clashes, but saves them up. This is called trunk-based development.',
        },
        {
          q: 'A developer works in his own copy of the software for four weeks. Only then does he merge his work with the rest. You look at it as a Lean consultant. What does that work resemble most?',
          options: [
            'Standard work: the fixed, best way of doing something',
            'Safety stock: extra work that makes up for a shortage',
            'A poka-yoke: an aid that prevents mistakes in the work',
            'Work in progress: it lies waiting and yields nothing yet',
          ],
          answer: 'Work in progress: it lies waiting and yields nothing yet',
          why: 'The work is done, but nobody benefits from it and nobody knows whether it fits. You see faults only when merging. You know that from a rack of semi-finished goods: it costs money and hides problems.',
        },
        {
          kind: 'match',
          q: 'Developers work together on one program. They use four words for it. What do they mean?',
          pairs: [
            [
              'Branch',
              'A copy of your own, to build without disturbing others',
            ],
            [
              'Trunk (also called main)',
              'The shared version, where people’s work ends up',
            ],
            [
              'Merge',
              'Putting your own work back into the shared version',
            ],
            [
              'Merge conflict',
              'Two people changed the same line, each in their own way',
            ],
          ],
          why: 'Think of a document you work on with several people. You make a copy, change something and put it back. If someone else has changed the same sentence meanwhile, somebody has to choose. The shorter your copy exists, the less often that happens.',
        },
        {
          kind: 'all',
          q: 'In a software team a colleague reads each change before it may go in: a pull request. Changes lie waiting for days. The team leader wants to scrap the reading. What do you answer? Select all that apply.',
          options: [
            '“Save them up and read them together once a week”',
            '“The problem is the waiting, not the reading itself”',
            '“Make the changes smaller, then they are read faster”',
            '“Let people carry on in their own copy, so waiting costs nothing”',
            '“A second pair of eyes takes faults out of the work”',
          ],
          answers: [
            '“The problem is the waiting, not the reading itself”',
            '“Make the changes smaller, then they are read faster”',
            '“A second pair of eyes takes faults out of the work”',
          ],
          why: 'If you scrap the reading, faults get in unseen. A small piece is read quickly, so it need not lie waiting. If you save up changes, or people carry on in their own copy, the differences grow. Then the work clashes when you merge it.',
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
          q: 'Two teams have new versions of their software tested automatically. One works with continuous delivery, the other with continuous deployment. What is the difference?',
          hint: 'Both build and test in the same way. Look for the one step where they can differ.',
          options: [
            'Delivery is for equipment in the factory, deployment for websites',
            'Delivery skips the tests, deployment does run them',
            'They are two names for the same: testing and going live automatically',
            'With delivery a person puts it live, with deployment it goes by itself',
          ],
          answer: 'With delivery a person puts it live, with deployment it goes by itself',
          why: 'Up to and including the tests they work the same. After that, with delivery a person chooses the moment, which is useful when a change during a production run is dangerous. With deployment there is no button any more: passed is live.',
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
          model: { id: 'pm.devops.cdflow.window', after: 0 },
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
          q: 'A team makes an app. If a new version passes all the automatic tests, it is with the users a minute later. Nobody presses a button. What is this way of working called?',
          options: [
            'Continuous delivery: the version is ready, a person chooses the moment',
            'Continuous deployment: a version that passes goes live by itself',
            'Continuous integration: developers merge their work daily',
            'Release train: new versions go live together on fixed dates',
          ],
          answer: 'Continuous deployment: a version that passes goes live by itself',
          why: 'This works if your tests are good and a fault does little harm and is quickly repaired. If there is a person who chooses the moment, it is called continuous delivery. That suits software that controls machines better.',
        },
        {
          q: 'A factory runs day and night. Four new software versions are ready, and all have passed the automatic tests. Which one may go live by itself, without anyone choosing the moment?',
          options: [
            'The one for the filling machine, with the old version at hand',
            'The one for the robot arm, tested the longest of the four',
            'The one for time registration, which has small faults more often',
            'The one for the oven control, with the smallest change',
          ],
          answer: 'The one for time registration, which has small faults more often',
          why: 'A fault in time registration can be repaired tomorrow. A machine that starts to act differently while running can injure someone or spoil a batch. Long testing and an old version at hand are good, but even then a person chooses a planned stop.',
        },
        {
          q: 'A team has its software built and tested automatically. Since this morning that fails: the light is red. There is also new work waiting. What does the team do by common agreement?',
          options: [
            'First repair the fault together, and then add new work',
            'Build on, and free up one colleague to look for the fault',
            'Switch off the failing test for now, so that new work can go on',
            'Do add new work, but do not put it live yet',
          ],
          answer: 'First repair the fault together, and then add new work',
          why: 'As long as it is red, you do not notice a second fault: red stays red. If one colleague searches while the rest builds on, he will have to sort out ten changes instead of one. It is just like a line that stops when someone pulls the andon cord.',
        },
        {
          q: 'A pharmaceutical factory must be able to prove at an inspection that its software was tested before it was put into use. How does it help to automate the testing?',
          options: [
            'The inspector can approve the new version before it goes live',
            'The result of the tests is kept automatically per version',
            'The factory then no longer has to prove that tests were done',
            'The tests are then so good that no faults are left in the software',
          ],
          answer: 'The result of the tests is kept automatically per version',
          why: 'By hand someone forgets a form or fills it in afterwards. For every version the computer notes which tests ran, when and with what result. The inspector can read that later. Demonstrable testing by fixed rules is called validation.',
        },
        {
          kind: 'match',
          q: 'A team makes software for a pharmaceutical factory that runs day and night. What does it mean by these four terms?',
          pairs: [
            [
              'Continuous delivery',
              'New versions lie ready and tested; a person chooses when they go live',
            ],
            [
              'Maintenance window',
              'The agreed time when the machines stand still for an update',
            ],
            [
              'Broken build',
              'The automatic building or testing fails, and you repair that first',
            ],
            [
              'Validation',
              'Testing by fixed rules and keeping the proof of it',
            ],
          ],
          why: 'In such a factory you cannot just change something. So you want a tested version to be ready, to choose the moment yourself and to be able to show what was tested. If the build is red, all of that stalls.',
        },
        {
          kind: 'all',
          q: 'A factory wants to update the software of a filling machine. A faulty version can stop the line or spoil the product. What belongs to a good approach? Select all that apply.',
          options: [
            'Update while it is running, because then you see at once if it works',
            'Update at an agreed moment when the machine is standing still',
            'Test after the new version is on the machine',
            'Make sure the new version lies ready and tested beforehand',
            'Put the version live automatically as soon as the tests pass',
          ],
          answers: [
            'Update at an agreed moment when the machine is standing still',
            'Make sure the new version lies ready and tested beforehand',
          ],
          why: 'If the machine is standing still anyway, an update costs no production. And that time is short, so you do not want to be testing then. Going live automatically is fine for a website, but here production determines the moment.',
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
      gist: 'DORA is known for four keys: two for speed, two for stability. In the best teams they go together. Since 2024 DORA counts five metrics.',
      title: 'DORA: the four key metrics',
      pre: [
        {
          q: 'A software team puts a new version live ten times a week. “So we are a top team,” it says. Which information do you still miss?',
          options: [
            'How many developers there are in the team',
            'How many lines of code the team writes per week on average',
            'How often it goes wrong, and how fast it is repaired',
            'How satisfied the team is with its own work',
          ],
          answer: 'How often it goes wrong, and how fast it is repaired',
          why: 'Ten versions of which four go wrong is worse than two good ones. DORA, a big study of software teams, therefore looks at two things: how fast something goes live and how often it breaks. Satisfaction and team size say nothing about this.',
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
            'Two metrics are about stability. Change fail rate: the share of deployments that need immediate intervention, for example rolling back or an urgent fix.\n\nFailed deployment recovery time: how long it takes to recover when a deployment goes wrong. Until 2023 this metric was called MTTR (mean time to restore); DORA then narrowed it to failures caused by the team’s own change, not by, say, a power cut in the data centre. Since 2024 DORA groups recovery time differently; you see that in the next step.',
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
          model: { id: 'pm.devops.fourkeys.together', after: 1 },
          title: 'The four keys together',
          teach: [
            'Together they are often called the four keys. The core of DORA: the best teams score well on all four. Speed and stability are not a trade-off but go together, because small changes are easier to test and to recover.\n\nFor you as a Lean consultant: lead time resembles lead time in a value stream, and change fail rate resembles first pass yield, the share that is right first time, but reversed.',
            'Since 2024 DORA counts five metrics, in two other groups. Throughput is about how fast a change goes live. Recovery time now belongs there. Instability is about extra work caused by a deployment: the change fail rate, and as a new metric the rework rate. That is the share of deployments that were unplanned, to fix a fault.\n\nDoes an IT team show four keys, with recovery time under stability? Then it uses the grouping from before 2024. The metrics themselves are still useful.',
          ],
          why: [
            'A small change is easy to test and to roll back, so little goes wrong and recovery is fast. That is why speed and stability reinforce each other.',
            'A repair is also a change that has to go live. So recovery time mainly shows how fast a team gets something live. And change fail rate and rework rate belong together: both count extra work after a deployment.',
          ],
          simpler: [
            'Think of a cargo ship that sails often with small loads: each load is checked quickly and little is lost if something is damaged. A huge load that rarely sails is slow, and much is gone if it is damaged.',
            'Think of a baker who counts how fast a cake is ready, also when he makes a failed cake again. That is throughput. How many cakes he has to redo is instability.',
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
          q: 'A team measures how fast it recovers when a new version goes wrong. This week an update broke the order screen: down for 2 hours. Later the provider’s internet failed: down for 6 hours. Which figure belongs in the measurement?',
          options: [
            '2 hours, because the team did not cause the second failure',
            '4 hours, because that is the average of the two',
            '6 hours, because the longest failure counts most',
            '8 hours, because that is how long customers could not order',
          ],
          answer: '2 hours, because the team did not cause the second failure',
          hint: 'Ask where each outage came from.',
          why: 'The figure should show how well the team deals with its own changes. It cannot change anything about the provider. If you count that too, you no longer know whether the team is improving. DORA calls this the failed deployment recovery time.',
        },
        {
          q: 'On Monday a customer asks for a button. On Wednesday a developer saves the code, on Friday the button works for the customer. DORA, a study of software teams, measures the lead time of a change. From when to when?',
          hint: 'Compare where the clock starts and stops, and which of those moments a system can record.',
          options: [
            'From Monday to Wednesday: from the request until the code is there',
            'From Wednesday to Friday: from saving until the customer uses it',
            'From Monday to Friday: from the request until the customer uses it',
            'The Friday itself: the time the installing takes',
          ],
          answer: 'From Wednesday to Friday: from saving until the customer uses it',
          why: 'Before Wednesday it is about choosing and planning; that differs per company and is hard to measure. From saving (the commit) a system records the time. So you see how fast finished work reaches the customer. This is called change lead time.',
        },
        {
          q: 'An IT team shows you the four keys of DORA, a big study of software teams. Two figures are listed under “speed” and two under “stability”. Which two are under stability?',
          options: [
            'How often a new version comes, and how long a change takes to reach the users',
            'How often a new version goes wrong, and how fast that is repaired',
            'How many automatic tests there are, and how many of them pass',
            'How many users call, and how fast they get an answer',
          ],
          answer: 'How often a new version goes wrong, and how fast that is repaired',
          why: 'Both are about what happens when a new version goes wrong: how often, and how long the user is bothered by it. How often you deliver and how long a change is on its way say something about speed. This is the well-known grouping. Since 2024 DORA has put recovery time in another group.',
        },
        {
          q: 'A director says: “If we bring out a new version more often, more will surely break.” What did DORA, a big study of software teams, find about that?',
          options: [
            'That is right: fast teams have the most failures on average',
            'That is right for big teams, but not for small teams',
            'A team first has to work a year without failures, then go faster',
            'The best teams bring something out more often and have fewer failures',
          ],
          answer: 'The best teams bring something out more often and have fewer failures',
          why: 'Those who deliver often deliver small pieces. A small piece is easy to test and a fault is quickly found. So fast and stable go together. That is no free pass: if you go faster without small pieces and good tests, the director is right.',
        },
        {
          kind: 'match',
          q: 'Three names keep coming up in talks about good software teams. What is each?',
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
          why: 'The study has run for years and asks people in IT how they work. A report comes out yearly, so with a figure, mention the year. The book sums up the first years; newer figures are not in it.',
        },
        {
          kind: 'all',
          q: 'A company brings out a big new version of its software four times a year. A manager thinks that is safer than a small one weekly. What is true according to DORA, a big study of software teams? Select all that apply.',
          options: [
            'A company that delivers four times a year runs less risk because of it',
            'A big version goes wrong more often, and repair takes longer',
            'The best teams deliver often and still have few failures',
            'A company that delivers faster gets more failures because of it',
            'A small version is easier to test and to undo',
          ],
          answers: [
            'A big version goes wrong more often, and repair takes longer',
            'The best teams deliver often and still have few failures',
            'A small version is easier to test and to undo',
          ],
          why: 'A big version contains a hundred changes. If it goes wrong, searching takes long and going back is painful. With a small one you know at once what it was. So few versions does not mean little risk: the risk is just saved up.',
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
          def: 'How long it takes to recover from a deployment that went wrong. Called MTTR until 2023. DORA has counted it under throughput since 2024, before that under stability.',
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
          q: 'Five changes in the software took 2 hours, 5 hours, 1 day, 3 days and 12 days to reach the users. A colleague asks how long an ordinary change takes. Which figure do you give?',
          options: [
            'The average, just over 3 days',
            'The longest, 12 days',
            'The shortest, 2 hours',
            'The median, 1 day',
          ],
          answer: 'The median, 1 day',
          why: 'One change of 12 days pulls the average up to more than 3 days, while four of the five took 3 days at most. The median is the middle figure and is not affected by that. Do look separately at why that one took so long.',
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
          q: 'A team counts in a system how often a new version goes wrong. Often somebody fixes a fault quickly after a text message, without reporting it. The figure says: 4% goes wrong. What do you think of that figure?',
          options: [
            'It is right, because a fault that is fixed quickly is not a failure',
            'It is too low, because faults that were not reported are missing',
            'It is too high, because quickly fixed faults count double',
            'It is right, because the system itself sees which versions go wrong',
          ],
          answer: 'It is too low, because faults that were not reported are missing',
          hint: 'Where do the figures about failures come from?',
          why: 'The system counts reports. A fault solved through a text message did happen, but is not in there. So the team looks better than it is, and learns nothing from those faults. Quickly repaired still means it went wrong.',
        },
        {
          q: 'You want to show how long an ordinary change in the software is on its way. Most take a day or two, but now and then one takes weeks. Why do you use the median and not the average?',
          options: [
            'The median turns out lower, and that looks better in a report',
            'The average is harder to calculate',
            'A few very long times pull the average up',
            'The median gives the longest changes extra weight',
          ],
          answer: 'A few very long times pull the average up',
          why: 'With the median you put the times in a row and take the middle one. Whether the longest takes 12 or 60 days, the middle one stays the same. The average does move, and then an ordinary change seems slower than it is.',
        },
        {
          q: 'A factory counts how much work it has to redo because something was wrong. Software teams have done so too since 2024, with DORA’s rework rate. What does it count?',
          hint: 'In software, what is done over when something is broken for users?',
          options: [
            'The share of the code that was rewritten within a month',
            'The share of new versions that was unplanned, to repair a fault',
            'The share of the tests that was run once more after a fault',
            'The share of working time that goes to old software, not to new',
          ],
          answer: 'The share of new versions that was unplanned, to repair a fault',
          why: 'Such a version brings nothing new: it exists because something was broken. If the share rises, more and more time goes into repairing. You do not see that from how often a team delivers, because a repair counts there as well.',
        },
        {
          q: 'A manager wants to track per developer how many new versions they put live. Whoever does the most gets praise. What will probably happen?',
          options: [
            'They cut their work into small pieces to get a higher figure',
            'They start helping colleagues, so that the group ends up equal',
            'They put fewer versions live, because they fear mistakes',
            'Nothing changes, because a version is a version',
          ],
          answer: 'They cut their work into small pieces to get a higher figure',
          why: 'A developer can easily cut one change into five versions. The figure rises and the customer notices nothing. Also, nobody helps a colleague any more, because that does not count. So measure the whole team, and use it to learn.',
        },
        {
          kind: 'match',
          q: 'You want to know how fast changes in the software reach the user, and how often that goes wrong. You get the data from three systems. Where do you find what?',
          pairs: [
            [
              'When a developer saved his change',
              'The archive of the code (version control)',
            ],
            [
              'When the change reached the users',
              'The automatic line that tests and puts live (pipeline)',
            ],
            [
              'When something broke and worked again',
              'The system with reports of failures',
            ],
          ],
          why: 'If you subtract the first moment from the second, you know how long a change was on its way. People fill in the third system themselves. If they forget to report a failure, the team looks better than it is.',
        },
        {
          kind: 'all',
          q: 'A team counts per month how many new versions of its software fail. It counts the way DORA does, a big study of software teams. Which agreements fit that? Select all that apply.',
          options: [
            'We look again per month at what we call failed',
            'We fix beforehand what we call failed',
            'A typo that can wait a week counts too',
            'A version has failed if we have to step in at once',
            'A version has failed if it is finished later than planned',
          ],
          answers: [
            'We fix beforehand what we call failed',
            'A version has failed if we have to step in at once',
          ],
          why: 'DORA counts a version as failed if the team has to step in at once. A typo that goes along next week does not count, and being late is another problem. If the limit shifts from month to month, your figure can drop while just as much goes wrong.',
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
          q: 'DORA publishes yearly how fast and stable software teams work. Companies like to compare themselves with those figures. How does DORA mainly get them?',
          options: [
            'DORA reads the systems of companies automatically',
            'DORA sends inspectors to a number of companies',
            'DORA uses the annual reports of big tech companies',
            'DORA asks people in IT to estimate their own team',
          ],
          answer: 'DORA asks people in IT to estimate their own team',
          why: 'Thousands of people fill in how often their team delivers and how often it goes wrong. That gives a broad picture, but they remain estimates. So you cannot simply put a proper measurement of your own team next to them.',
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
          q: 'The 2023 DORA report divided software teams into groups. In the best group about 5% of new versions went wrong. Roughly how much was that in the lowest group?',
          options: [
            'Around 25%',
            'Around 64%',
            'Around 5%',
            'Around 90%',
          ],
          answer: 'Around 64%',
          why: 'So in the lowest group about two in three versions went wrong. That is how big the difference between teams is. The limits shift per year and people estimate themselves, so mention the year and use it as a direction.',
        },
        {
          q: 'A supplier says: “We belong to DORA’s best group.” DORA compares software teams yearly and sorts them. Why do you ask which year that sorting is from?',
          options: [
            'The limits of the groups differ each year',
            'DORA makes completely new measurements each year',
            'You are no longer allowed to use an old report',
            'In earlier years the requirements were stricter',
          ],
          answer: 'The limits of the groups differ each year',
          why: 'What was the best group in 2021 need not be so in 2023. In 2022 there was no top group at all, and in 2025 DORA worked with team profiles. So without a year “the best group” means nothing.',
        },
        {
          q: 'A manager of a factory wants his IT team to reach the figures of the best group of DORA, a yearly study of software teams. What is the main objection to that comparison?',
          options: [
            'DORA looked at speed and not at how often it goes wrong',
            'The figures are estimates, mostly from ordinary software teams',
            'Most participants come from Asia, where people work differently',
            'Fewer than a hundred teams took part in the study',
          ],
          answer: 'The figures are estimates, mostly from ordinary software teams',
          why: 'A web shop can change something twenty times a day, a team that controls machines cannot. Moreover, the participants estimate themselves. Use the figures as a direction, and compare your team mainly with itself of last year.',
        },
        {
          q: 'A team often delivers new versions without faults. Yet the website is regularly down, because the server cannot cope. Does that failure count in the figures on how well the team delivers new versions?',
          hint: 'Was the failure caused by a new version, or by something else?',
          options: [
            'Yes, because a website that is down is a failed delivery',
            'Yes, but not until the failure lasts longer than a day',
            'No, running reliably is something else than delivering well',
            'No, because you cannot measure anything about a server failure',
          ],
          answer: 'No, running reliably is something else than delivering well',
          why: 'Delivering is about bringing a change to the user. Whether the service keeps running afterwards is something else: that is about operations. In 2021 DORA counted reliability as a fifth figure, but now calls it a measure of running, not of delivering.',
        },
        {
          kind: 'all',
          q: 'A software supplier says: “Our team is elite according to DORA.” DORA is a yearly study that sorts teams into groups, based on what they fill in themselves. What do you ask to find out what that is worth? Select all that apply.',
          options: [
            'Were your figures measured or estimated?',
            'How big is the budget of your team?',
            'With the limits of which year did you compare?',
            'How many people work in your team?',
            'What were your own figures a year ago?',
          ],
          answers: [
            'Were your figures measured or estimated?',
            'With the limits of which year did you compare?',
            'What were your own figures a year ago?',
          ],
          why: 'The limit for elite shifts, and an estimate often turns out too rosy. Most telling is how the team develops: going from monthly to weekly delivery is real progress. Budget and number of people do not tell you whether the claim is true.',
        },
        {
          kind: 'match',
          q: 'DORA studies yearly how software teams work and sorts them into groups; the best is called elite. A supplier quotes a figure from such a report. What was different in each year?',
          pairs: [
            [
              '2021',
              'Reliability was added as a fifth measure',
            ],
            [
              '2022',
              'There was no elite group that year',
            ],
            [
              '2023',
              'The elite group was back again',
            ],
            [
              '2025',
              'Seven kinds of teams, instead of four groups',
            ],
          ],
          why: 'So the sorting is not a fixed yardstick. A team that calls itself elite in 2022 refers to a group that did not exist that year. So with a DORA figure, ask for the year, and prefer to compare a team with itself.',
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
          q: 'A software team puts 20 new versions live per month. From 50 it gets a bonus. The team decides what counts as a version, and nothing changes in the way of working. What will you probably see after three months?',
          options: [
            'Over 50 versions, of which customers notice little',
            'Over 50 versions, of which fewer go wrong than before',
            'Around 35 versions, with more functions per version',
            'Around 20 versions, because the pace depends on the technology',
          ],
          answer: 'Over 50 versions, of which customers notice little',
          why: 'Changing the text on a button counts as a version too. That way the team earns the bonus without any use to a customer. Delivering more often can improve quality, but then the way of working must change as well, such as automatic testing. Use such a figure to learn, not to reward.',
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
          model: { id: 'pm.devops.metricsuse.jcurve', after: 0 },
          title: 'The J-curve',
          teach: [
            'Don’t expect a straight line up. DORA describes the J-curve. With a change, such as automating tests, there are sometimes some quick wins first. Then the numbers get worse, because the team is learning and clearing old work. Only later do they really rise.\n\nThat matters for a board’s expectations. Whoever stops after three months because things got worse often stops right in the dip. But not every fall is such a dip. Check whether the work behind it moves forward, and agree beforehand when you will look again.',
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
          lintOk: 'Meer programmeurs is een gewone reflex bij traag leveren; de drie dagen in de vraag sluiten het uit.',
          q: 'A change in the software takes five weeks to reach the customer. Programming takes three days, and installing an hour. Nobody knows where the rest of the time goes. Management wants to speed it up. What do you suggest?',
          options: [
            'Automate the installing, so that it takes minutes',
            'Add a programmer, so that the code is ready sooner',
            'Follow ten changes, from the start to the customer',
            'Install twice as often, so that less is waiting',
          ],
          answer: 'Follow ten changes, from the start to the customer',
          hint: 'How much time do you gain at most if installing takes no time at all?',
          why: 'Of an hour you gain an hour at most. If you follow ten changes, you see where they lie waiting: for a review, a test or permission. That is where the weeks are. Installing more often helps if they turn out to wait for the installation day, but you do not know that yet.',
        },
        {
          q: 'DORA, a study of software teams, measures how fast and stable a team delivers new versions. You want your team to get better at it. What do you work on?',
          options: [
            'The target, for example 10% faster per quarter',
            'The way of working, for example automating the tests',
            'The staffing, for example one more tester',
            'The meeting, for example discussing the figures more often',
          ],
          answer: 'The way of working, for example automating the tests',
          why: 'You cannot improve a figure directly, any more than your weight on the scales. You can improve the habits behind it: automating tests, delivering small pieces. DORA calls such practices capabilities. An extra tester still works by hand, and a target or a meeting does not change the work.',
        },
        {
          q: 'A team has been automating its tests for three months. It now delivers less often, because that work takes time. Management asks whether the team is making progress. Which figure shows that best right now?',
          hint: 'Look for something that should already move forward during the dip.',
          options: [
            'How often the team delivers a new version this month',
            'How many team members still believe in automating',
            'What share of the testing is already automated',
            'How deep the dip was for other teams at the start',
          ],
          answer: 'What share of the testing is already automated',
          why: 'In a dip, time goes into learning and building, and you should see that back. If more and more of the testing is automated, the team is building towards the rise. If that stands still, waiting does not help. Delivering more often only comes after the dip. Belief, or another team’s dip, says nothing about this team.',
        },
        {
          q: 'A team put 3 new versions live per month, of which 5% went wrong. Now it is 15 per month, of which 20% goes wrong. The manager is happy with the speed. What is your conclusion?',
          options: [
            'The team has improved, because it delivers five times as often',
            'It is normal, because those who deliver more often make more mistakes',
            'The team must deliver even more often, then the percentage will drop',
            'The team has not moved forward, because much more goes wrong now',
          ],
          answer: 'The team has not moved forward, because much more goes wrong now',
          why: 'At first about one version per half year went wrong, now three per month. Delivering more often should mean small pieces, with fewer faults. So look at both figures together, and first work on the testing.',
        },
        {
          kind: 'match',
          q: 'A team wants to deliver software faster and more stably and keeps figures on it. An adviser uses four terms. Which meaning goes with which term?',
          pairs: [
            [
              'Capability',
              'A good way of working, such as automating the tests',
            ],
            [
              'Gaming',
              'Hitting the target figure without the work getting better',
            ],
            [
              'Local optimisation',
              'Speeding up one step while the whole stays just as slow',
            ],
            [
              'J-curve',
              'After a change comes a dip, and after that the figure rises',
            ],
          ],
          why: 'Two of them are pitfalls: your figure rises, or one step gets faster, but the customer notices nothing. The last warns you not to stop too early. The first is what you can really work on, and then the figure follows.',
        },
        {
          kind: 'all',
          q: 'A manager wants the figure “number of new versions per month” to go up and fewer versions to count as failed. What makes the figures look better without the work improving? Select all that apply.',
          options: [
            'Making more tests, so that fewer faults reach the customer',
            'Putting separate text changes live, each as its own version',
            'Calling a failed version a planned change afterwards',
            'Automating an approval, so that a version does not have to wait',
            'Rewarding the developers who put the most versions live',
          ],
          answers: [
            'Putting separate text changes live, each as its own version',
            'Calling a failed version a planned change afterwards',
            'Rewarding the developers who put the most versions live',
          ],
          why: 'Separate bits of text and another name for a failure just change the count. And if you compare people on numbers, you invite that. Making tests and automating a step take effort, but the customer does notice those.',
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
          def: 'Pattern in a change: after sometimes a few quick wins the numbers get worse while the team learns, and only then really better.',
        },
      ],
    },
    {
      id: 'pm.devops.environments',
      gist: 'Software moves through environments from development to production; the difference lies in configuration, and in a factory real machines come into it.',
      title: 'Environments: from development to production',
      pre: [
        {
          q: 'A new label program works well on the developer’s laptop. In the factory nothing comes out of the printer. The version is the same. What is the most likely cause?',
          options: [
            'The people in the factory click on the wrong buttons',
            'The program is too heavy for the computers in the factory',
            'In the factory it is set up differently, for example the printer',
            'The developer did not build the program well enough',
          ],
          answer: 'In the factory it is set up differently, for example the printer',
          why: 'The program is the same, so the difference is around it: another printer, another database, other rights. That is why you first test in a place that closely resembles the factory. Then you find such a difference before the line stands still.',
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
          q: 'Software passes through four places before people use it: DTAP. The D is Development: that is where it is built. What do the T, A and P stand for?',
          options: [
            'Training, Adjustment, Publication: people learn to work with it',
            'Technology, Analysis, Planning: find out what is needed',
            'Triage, Audit, Production: check and release',
            'Test, Acceptance, Production: test, approve, use',
          ],
          answer: 'Test, Acceptance, Production: test, approve, use',
          why: 'Builders first test whether it works. Then the users look whether it is what they need: acceptance. After that people get to use it. With each step the place resembles the real situation more, so you find faults early.',
        },
        {
          q: 'A new program has been built and the testers find no more faults. Before people get it, it first goes to a copy of the real environment: the acceptance environment. What happens there?',
          hint: 'The testers are finished. Who has not looked at it yet?',
          options: [
            'Users try whether they can do their work with it',
            'Developers build the last parts of the program there',
            'Old versions of the program are kept there as a reserve',
            'The computer tests separate pieces of the program’s code there',
          ],
          answer: 'Users try whether they can do their work with it',
          why: 'Testers check whether the program does what was asked. A planner sees whether you can get through a Monday morning with it. The more the copy resembles the real environment, the more their approval is worth.',
        },
        {
          q: 'A program works in one place and not in another. A developer says: “It is not the code, it is the configuration.” What does he mean?',
          hint: 'The code is the same in both places. What can still differ then?',
          options: [
            'The users in that place have a different manual',
            'A setting is wrong, such as the name of the printer',
            'The program was built by someone else in that place',
            'The contract with the supplier does not cover that place',
          ],
          answer: 'A setting is wrong, such as the name of the printer',
          why: 'The same program has to know which printer and which database to use in every place. That is in settings you fill in per place. If one name is wrong there, good code still does not work. So keep settings as carefully as code.',
        },
        {
          q: 'Before you change software in a factory, you want to test it on an exact copy of the factory. Why does that usually fail?',
          options: [
            'Buying a second set of real machines costs too much',
            'You cannot copy the software of a factory',
            'The privacy law forbids imitating a factory',
            'The people in the factory have no time to test',
          ],
          answer: 'Buying a second set of real machines costs too much',
          why: 'Putting up a second filling line for testing is too expensive. So you imitate machines on a computer, test on a loose control unit or use a planned stop. For office software a copy is easy to make.',
        },
        {
          kind: 'match',
          q: 'A new program for a factory passes through four places before the line runs on it. Who does what in each place?',
          pairs: [
            [
              'Development',
              'A developer builds, often on their own laptop',
            ],
            [
              'Test',
              'Testers and automatic tests look for faults',
            ],
            [
              'Acceptance',
              'Users check whether they can do their work with it',
            ],
            [
              'Production',
              'The real factory works with it, with real orders',
            ],
          ],
          why: 'A fault in the first place costs a developer an hour. The same fault in the last place stops the line. That is why you let the program through only when the place before is right, and why the places look more and more like the real factory.',
        },
        {
          kind: 'all',
          q: 'A team wants to test a new program with real data. For that it wants to copy the database of customers and employees. Which statements are true? Select all that apply.',
          options: [
            'The copy is simply allowed, because it stays within the company',
            'The copy contains data about people, such as names and addresses',
            'The privacy law forbids copying a database',
            'The privacy law also applies to data you test with',
            'The copy is safe, because your own colleagues work with it',
          ],
          answers: [
            'The copy contains data about people, such as names and addresses',
            'The privacy law also applies to data you test with',
          ],
          why: 'In a test environment more people look on, and security is often looser there. The privacy law (GDPR) also applies inside your own company. So you may not just copy, but it is not forbidden outright either: first replace the names and addresses, for example.',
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
          q: 'On Monday a team installs a new version of an app. Users see the new button in it only on Friday, without anything being installed then. How is that possible?',
          options: [
            'The users first have to take a training for the button',
            'The button is in it, but off until someone switches it on',
            'The computers need four days to install the app',
            'The new app is not fully installed until the weekend',
          ],
          answer: 'The button is in it, but off until someone switches it on',
          why: 'This way the team can install calmly and the business chooses when customers get the button. If it goes wrong on Friday, you switch it off again, without a new installation. Such a switch in the software is called a feature flag.',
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
          model: { id: 'pm.devops.flags.kinds', after: 0 },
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
          q: 'An app contains five switches with which you turn functions on or off. A sixth is added. A tester wants to test it once, with the other five as they are today. What do you say?',
          options: [
            'Enough, because a switch has no influence on the other five',
            'Enough, if the team removes the sixth switch again later',
            'Too little, because test the 64 settings first before it may go in',
            'Too little, because with another setting the function may work differently',
          ],
          answer: 'Too little, because with another setting the function may work differently',
          hint: 'How many situations can the new code end up in?',
          why: 'Tomorrow someone flips another switch, and then those two functions may not work together. You cannot test it all: with six switches there are 64 settings. So choose the combinations that really occur or can do much damage.',
        },
        {
          q: 'On Thursday a web shop installs new software, in which the new prices are still switched off. On Monday it switches the prices on for customers. Which of the two moments is the deploy and which the release?',
          hint: 'On which day does the customer notice something?',
          options: [
            'Thursday is the release, Monday is the deploy',
            'Thursday is both; technically nothing happens on Monday any more',
            'Thursday is the deploy, Monday is the release',
            'Monday is both, because customers see the prices then',
          ],
          answer: 'Thursday is the deploy, Monday is the release',
          why: 'Deploy is about technology: the software is on the computers. Release is about the customer: they can use it. If you separate the two, you install at a quiet moment and the shop chooses when the prices start.',
        },
        {
          q: 'A team has rebuilt the calculation of the delivery time. For a week the new version calculates along with real orders, but customers get the result of the old one. What does the team know after that week?',
          hint: 'Who sees the new result, and who does not?',
          options: [
            'Whether the new calculation is right, with odd orders too',
            'Whether customers like the new delivery times better',
            'Whether customers order faster with the new version',
            'Whether the team can quickly go back to the old one',
          ],
          answer: 'Whether the new calculation is right, with odd orders too',
          why: 'The team puts the two results side by side. Real orders bring cases you had not thought of yourself, and a mistake reaches no customer. What customers think of it, you don’t know yet: they have not seen anything. Running along like this is called a dark launch.',
        },
        {
          q: 'An app contains four switches with which the team turns a function on or off. It normally clears up old switches. Which one does it deliberately leave in for years?',
          options: [
            'The switch with which testers try a new function',
            'The switch that turns off a heavy function when it gets too busy',
            'The switch that turns on a new function for customers on Monday',
            'The switch for a trial with two colours of buttons',
          ],
          answer: 'The switch that turns off a heavy function when it gets too busy',
          why: 'When it is busy you want to be able to switch off something heavy at once, without a new version. Such an emergency button (ops flag) is still useful in two years. The other three are finished once people have the function or the trial is over.',
        },
        {
          kind: 'match',
          q: 'A web shop is making a new payment page. The team uses four terms to tell how far it is. What do they mean?',
          pairs: [
            [
              'Deploy',
              'Installing the new page on the computers',
            ],
            [
              'Release',
              'Making the new page available to customers',
            ],
            [
              'Feature flag',
              'A switch that turns the page on or off',
            ],
            [
              'Dark launch',
              'The page runs along with real data, but customers do not see it',
            ],
          ],
          why: 'Thanks to the switch, installing and showing no longer coincide. You get the page ready, first let it run along invisibly and switch it on when it goes well. If it goes wrong, you switch it off again.',
        },
        {
          kind: 'all',
          q: 'An app contains thirty switches that turn functions on or off (feature flags). Nobody knows any more which ones are still needed, and sometimes something breaks when someone flips one. Which agreements help? Select all that apply.',
          options: [
            'We don’t test what sits behind a switch that is off',
            'A temporary switch gets an end date when it is made',
            'We leave an old switch in: when it is off, it does nothing',
            'We test with the switch on and with the switch off',
            'Whoever flips one reports it once complaints come in',
          ],
          answers: [
            'A temporary switch gets an end date when it is made',
            'We test with the switch on and with the switch off',
          ],
          why: 'An old switch does cost work: on and off are two things to test, and someone can flip it by accident. With an end date the team clears it out. And keep track of who flips what, so you find the cause of a failure sooner.',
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
          q: 'A web shop has thousands of visitors per hour. First 5% of them get the new version. The team watches the error reports for an hour and then gives it to the rest. What is this approach called?',
          options: [
            'Big bang: people get the new version at the same moment',
            'Blue-green: two complete environments, and you switch over',
            'Canary release: a small group is the first to notice a fault',
            'Rolling update: the computers are updated one after another',
          ],
          answer: 'Canary release: a small group is the first to notice a fault',
          why: 'If it goes wrong, just a small part notices. The name comes from the canary that miners took along: it fell first when there was poison gas, so that they could still get away. Here the small group is the canary.',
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
          model: { id: 'pm.devops.strategies.pick', after: 0 },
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
          q: 'A web shop first gives a new version to 5% of its visitors. After an hour the team sees 12 error reports in that group. Is the new version the cause? What do you compare it with?',
          options: [
            'With the faults of an ordinary day last month',
            'With the faults on the old version in this same hour',
            'With the faults the testers found last week',
            'With the faults of the previous new version in its first hour',
          ],
          answer: 'With the faults on the old version in this same hour',
          hint: 'What would tell you that these errors are new?',
          why: 'Perhaps the payment service is faltering at the moment, and then it affects them all. You see that only if you look at the old version in the same hour, per hundred visitors. An ordinary day or a test environment is a different situation.',
        },
        {
          q: 'A web shop can put a new version live in two ways. Blue-green: a second complete environment next to it, and then switch the visitors over. Or rolling: update the computers one by one. What is the biggest advantage of blue-green?',
          hint: 'Picture the two set-ups, blue and green, and compare that with replacing servers one by one.',
          options: [
            'You need fewer computers than with rolling',
            'You have to test the new version less beforehand',
            'You then need not bring along the visitors’ data',
            'With a fault you go back to the old version in seconds',
          ],
          answer: 'With a fault you go back to the old version in seconds',
          why: 'The old environment is still running, so going back is flipping one switch. With rolling you have to put the computers back one by one. You pay for it with double equipment. And you still have to bring along data stored in the meantime.',
        },
        {
          q: 'A team is going to update software in a factory. Beforehand somebody asks: “How big is the blast radius if it goes wrong?” What does he want to know?',
          options: [
            'How long it takes before the new version is everywhere',
            'How many lines, orders and people will be affected',
            'How many lines of code have changed in the new version',
            'How much money the team spends on the new version',
          ],
          answer: 'How many lines, orders and people will be affected',
          why: 'A fault on one line is annoying, on ten lines at once a disaster. That is why you start small: one line, one shift. How long the update takes or how big it is does not tell you who will be affected.',
        },
        {
          q: 'Big websites first give a new version to 5% of their visitors and then watch for faults. A factory with 40 users wants to do the same. Why does that work badly there?',
          options: [
            'In a factory you notice a fault after a few weeks',
            'The other 38 people then have to wait too long for the version',
            'A factory can no longer roll back a new version',
            'Two people use the program too little to find faults',
          ],
          answer: 'Two people use the program too little to find faults',
          why: '5% of 40 is two people. If it stays quiet for an hour, you still know nothing: perhaps those two were doing something else. That the rest wait a while is the whole idea. Better take one whole line or shift. Then the ordinary work comes by and you still keep the damage small.',
        },
        {
          kind: 'match',
          q: 'A web shop runs on five computers and gets a new version. There are three well-known ways to put it live. How does each work?',
          pairs: [
            [
              'Blue-green',
              'Get a second set of computers ready and switch people over in one go',
            ],
            [
              'Canary',
              'A small part of the visitors first, and then more step by step',
            ],
            [
              'Rolling',
              'Update the five computers one after another while the rest keep running',
            ],
          ],
          why: 'Each way keeps a way back open, but at a different price. With the first you pay for double equipment. The second needs many visitors to see faults. With the third old and new run together for a while, and that has to be possible.',
        },
        {
          kind: 'order',
          q: 'A big web shop wants to introduce a new version carefully, with a small group of customers first. Put the steps in the right order.',
          items: [
            'Give the new version to 5% of the customers',
            'Watch for a while whether they get more faults than the rest',
            'If it goes well, make the group bigger: 25%, 50%',
            'Give the new version to the last customers',
          ],
          why: 'Without a first group there is nothing to look at, and without looking you do not know whether you may go on. If you expanded first and looked later, a fault would already have hit many more customers. This is called a canary release.',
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
          q: 'A new version of an ordering program stores name and address separately; they used to share one field. After an hour of orders it shows a fault, and a colleague wants the old version back. What is the biggest problem?',
          options: [
            'The fault is probably in the old version as well',
            'The old version cannot read the orders from that hour',
            'The users have to get used to the old screens again',
            'The old version has to be tested completely again first',
          ],
          answer: 'The old version cannot read the orders from that hour',
          why: 'The old version looks for one field that is no longer there. You can put the program back easily, but not the data. That is why you change the storage in small steps, so that old and new can both work with it for a while. Testing is hardly needed: the old version ran well this morning.',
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
          kind: 'best',
          q: 'After an update an ordering program uses a wrong VAT rate. The cause is known, and a repaired version can be tested in twenty minutes. The previous version had a security leak, now closed. What is the best choice?',
          hint: 'How long does going forward take, and what do you bring back if you go backwards?',
          options: [
            'Test the repaired version and put it live',
            'Put the previous version back and repair after that',
            'Switch the program off until the next update',
            'Correct the invoices by hand until the next update',
          ],
          answer: 'Test the repaired version and put it live',
          close: 'Put the previous version back and repair after that',
          why: 'The fault is small and clear and the way forward is short: a roll forward. Going back, a rollback, is often safest, because the previous version has proved itself. Choose that when you do not know the cause yet. Here it would bring the leak back.',
        },
        {
          q: 'A program keeps name and address in one field. There have to be two. The team first adds the two new fields and removes the old one only weeks later. Why this way?',
          options: [
            'Because this makes the database smaller and faster',
            'Because the privacy law prescribes small steps with addresses',
            'Because with a fault you can still go back to the old version',
            'Because in one step it is too much work for the team',
          ],
          answer: 'Because with a fault you can still go back to the old version',
          why: 'As long as the old field is still there and is being filled, the old version can simply run. So you can go back. Only when the new one has proved itself do you clear up. This approach is called expand-contract: first add, then remove.',
        },
        {
          q: 'In 2012 trading firm Knight Capital updated eight computers, but forgot one. An old switch in the software was given a new meaning. In 45 minutes the firm lost hundreds of millions of dollars. What went wrong?',
          options: [
            'The forgotten computer stood still, so orders were not sent',
            'The network failed, so orders were sent out twice',
            'The updated computers read the switch the wrong way',
            'The forgotten computer read the switch the old way',
          ],
          answer: 'The forgotten computer read the switch the old way',
          why: 'On the forgotten computer the switch turned on old code, and that started trading by itself. Had it stood still, the damage would have stayed small. The other computers did what they had to do. Two lessons: remove old code instead of reusing a switch, and check whether the computers have the same version.',
        },
        {
          q: 'At the previous update the team kept looking for the fault all night. At six the shift started, and then it was too late to go back to the old system. Which agreement in the plan prevents that on Saturday?',
          hint: 'They were able to go back. What was missing that night?',
          options: [
            'Who decides at which moment to go back',
            'Who looks for the fault, and who helps',
            'Who calls the shift, and with which message',
            'Who can be reached this weekend, and on which number',
          ],
          answer: 'Who decides at which moment to go back',
          why: 'As long as nobody has to take the decision, everyone keeps looking a little longer. If it is settled who decides, at which sign and how long going back takes, you also know the latest time for it. More helpers or people on call are useful, but otherwise they keep looking too.',
        },
        {
          kind: 'match',
          q: 'On Saturday a team puts a new version of a program live and thinks about what may go wrong. It uses four terms. What do they mean?',
          pairs: [
            [
              'Rollback',
              'With a fault, going back to the previous version',
            ],
            [
              'Roll forward',
              'With a fault, quickly making a new, repaired version',
            ],
            [
              'Expand-contract',
              'First adding the new storage, and removing the old later',
            ],
            [
              'Last known good version',
              'The version of which you are sure that it worked',
            ],
          ],
          why: 'Going back is possible only if you are sure that the kept version works and the data still fit. That is what the last two are for. If going back fails, or the fault is very small, you quickly make a new version.',
        },
        {
          kind: 'all',
          q: 'Tonight your team puts a new version of the stock program live. A colleague says: “If it goes wrong, we just put the old version back.” What do you answer? Select all that apply.',
          options: [
            '“True, with the old version the old data come back too”',
            '“Data that the new version erases does not come back that way”',
            '“That plan is on paper, so we need not practise”',
            '“Sometimes repairing the fault is faster than going back”',
            '“Little changes tonight, so we do not need a plan”',
          ],
          answers: [
            '“Data that the new version erases does not come back that way”',
            '“Sometimes repairing the fault is faster than going back”',
          ],
          why: 'What has been erased does not come back by installing an old version: that only brings back the program. And if a fault is repaired and tested in ten minutes, going forward is often fastest. For the other cases you need a plan that you practised beforehand, for a small change too.',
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
          q: 'The label printer on line 4 fails once a week. The help desk restarts it quickly and then it works again. It has been like this for three months. What is missing?',
          options: [
            'A second printer that stands ready when this one fails',
            'More people at the help desk, so that restarting goes faster',
            'Someone who finds out why the printer keeps failing',
            'Nothing is missing, because the printer works after a restart',
          ],
          answer: 'Someone who finds out why the printer keeps failing',
          why: 'Restarting quickly keeps the line running, but next week it stands still again. In ITIL, a collection of practices for IT management, these are two kinds of work: fixing the failure (incident) and taking away the cause (problem).',
        },
      ],
      parts: [
        {
          id: 'itil',
          title: 'What ITIL is',
          teach: [
            'ITIL is the best-known collection of good practice for IT service management: organising IT so that users can work reliably. It began in the late 1980s at the British government. It is now owned by the company PeopleCert. ITIL 4 appeared in 2019, ITIL 5 in early 2026. The two versions run side by side for a while, so you will hear both names.\n\nYou don’t need to know it by heart. But you must keep three words sharply apart: incident, problem and change.',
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
          model: { id: 'pm.devops.incident.change', after: 0 },
          title: 'Change: what has changed?',
          teach: [
            'A change is the addition, modification or removal of anything that could affect a service. A new MES version, a different printer driver, an adjusted firewall rule.\n\nMany incidents are caused by a change. That is why the first question at an outage is often: “What changed recently?” Since ITIL 4, managing changes has been called change enablement (before that: change management): making changes possible, not stopping them.',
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
          q: 'Last week the computer with all the orders froze. After a restart it worked again, and it has been fine since. Nobody knows what caused it. A colleague says: “Once is no reason to look into it.” What do you think?',
          options: [
            'Agree, because after a restart a failure has been dealt with',
            'Agree, because you start searching once it has happened three times',
            'Disagree, because after a failure there should be a new computer',
            'Disagree, because without a cause it may well happen again',
          ],
          answer: 'Disagree, because without a cause it may well happen again',
          hint: 'What did the restart settle, and what did it leave open?',
          why: 'The restart took away the failure, not the cause. It may happen again tomorrow, and then the orders stand still. The worse the consequence, the sooner you search. With a printer that has a spare next to it, you would wait a while.',
        },
        {
          q: 'This month the same program failed three times. ITIL, a collection of practices for IT management, calls each failure an incident. Besides that there is a problem. What is that?',
          hint: 'What is left when all three failures have been fixed?',
          options: [
            'A failure that lasts longer than a day',
            'The cause that lies behind the failures',
            'A user who calls more than once',
            'A change that nobody gave permission for',
          ],
          answer: 'The cause that lies behind the failures',
          why: 'You can neatly solve three failures and still get a fourth. By recording the cause separately, somebody keeps working on it, even when things work again. In everyday language a problem is something annoying; in ITIL it is something more precise.',
        },
        {
          q: 'The program that controls the production line fails. The line stands still. The help desk does not know yet what causes it, but a restart usually helps. What does the help desk do first?',
          hint: 'What is costing money by the minute now?',
          options: [
            'Plan a change that takes away the fault for good',
            'Find out who used the program wrongly, and record that',
            'Look for the cause, and start the program again after that',
            'Restart the program, and have the cause looked for after that',
          ],
          answer: 'Restart the program, and have the cause looked for after that',
          why: 'A minute of standstill costs money, and you can still look for the cause later. Do note what you saw before you restart, because that helps the search. If people are in danger, you obviously do not just switch the line back on.',
        },
        {
          q: 'A system that still worked yesterday fails this morning. The administrator first asks: “What has changed since yesterday?” Why is that a smart question?',
          options: [
            'Many failures come from a change made shortly before',
            'Users like to know what has changed',
            'This way the administrator knows whom to blame for the fault',
            'Without a change it is not a real failure',
          ],
          answer: 'Many failures come from a change made shortly before',
          why: 'Something that worked rarely breaks by itself. Often a new version was installed or a setting changed. If you know which, you can undo it. So keep a list of what changed when. It is not about finding someone to blame.',
        },
        {
          kind: 'all',
          q: 'A help desk wants to “start working by ITIL”. A colleague has never heard of it. What can you truthfully tell him? Select all that apply.',
          options: [
            'It is a program for entering users’ reports',
            'It is a collection of good practices for IT management',
            'It is a law that help desks have to obey',
            'It began in the 1980s with the British government',
          ],
          answers: [
            'It is a collection of good practices for IT management',
            'It began in the 1980s with the British government',
          ],
          why: 'It describes how other organisations deal with failures, causes and changes. You choose from it what suits you. A help desk program may use ITIL words, but the program itself is not ITIL. And nobody obliges you.',
        },
        {
          kind: 'match',
          q: 'The program that controls a production line freezes every Monday. IT does three things this week. ITIL, a collection of practices for IT management, gives each kind of work its own name. Which work goes with which name?',
          pairs: [
            [
              'Incident',
              'On Monday IT restarts the program, so that the line runs again',
            ],
            [
              'Problem',
              'On Tuesday IT searches the logs for why it always goes wrong on Monday',
            ],
            [
              'Change',
              'On Friday the server gets more memory, after talking to the shift',
            ],
          ],
          why: 'Restarting helps the line today, but next Monday it goes wrong again. In the logs IT looks for what causes it. And more memory alters something, so you plan that first. You keep them apart because they have different aims. If you lump it all together, you never get to the cause.',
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
          def: 'Best-known collection of good practice for IT service management. ITIL 4 is from 2019, ITIL 5 from 2026.',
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
          q: 'A supplier promises that a factory’s system works 99.8% of the time. The factory runs day and night. Roughly how many hours may the system be down in a month of 30 days?',
          options: [
            'About 14 minutes',
            'About 1.4 hours',
            'About 14 hours',
            'About 2.9 hours',
          ],
          answer: 'About 1.4 hours',
          why: '30 days × 24 hours = 720 hours. Of that 0.2% may be down: 0.002 × 720 = 1.44 hours. That seems little, but if it falls in the middle of a big order, the line stands still for almost an hour and a half. So convert a percentage into hours.',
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
          model: { id: 'pm.devops.sla.priority', after: 0 },
          title: 'Priority from impact and urgency',
          teach: [
            'How fast someone responds depends on the priority. You often set it with a priority matrix: impact, how many people or lines are hit, times urgency, how fast it does damage.\n\nA stopped line with a rush order: high impact, high urgency, priority 1. One office printer not working while there are three others: low impact, low urgency, priority 4. If one is high and the other low, it becomes 2 or 3. Agree beforehand which of the two.',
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
          q: 'A supplier promises that a system works 99.7% of the time, measured over a quarter of 90 days. The factory runs day and night. Roughly how many hours may the system be down in that quarter?',
          options: [
            'About 2.2 hours',
            'About 4.3 hours',
            'About 6.5 hours',
            'About 64.8 hours',
          ],
          answer: 'About 6.5 hours',
          hint: 'First work out how many hours the period has.',
          why: '90 days × 24 hours = 2,160 hours. Of that 0.3% may be down: 0.003 × 2,160 = 6.48 hours. That may also fall on one day. If you measure per month instead of per quarter, less is allowed at a time.',
        },
        {
          q: 'A supplier promises a response time of 15 minutes. Your program fails. Fifteen minutes later somebody calls, but it takes another six hours before things work again. Has the supplier kept its promise?',
          hint: 'What exactly was promised, and what happened within 15 minutes?',
          options: [
            'Yes, because the response time is about when somebody starts',
            'Yes, because six hours is a normal time for a failure',
            'No, because the program should have worked after 15 minutes',
            'No, because response time counts once the failure is over',
          ],
          answer: 'Yes, because the response time is about when somebody starts',
          why: 'Response just means that somebody starts on it. How long the repair may take is the resolution time, and nothing was promised about that here. For you mainly the second counts. So with a contract, ask about both.',
        },
        {
          q: 'In an office of 200 people one laptop fails. In half an hour its owner needs it for a presentation to a customer. IT weighs impact (how many people it affects) and urgency (how much of a hurry there is). Both high is priority 1, both low is 4. Which priority fits here?',
          options: [
            'Priority 1: with this much hurry, impact does not count',
            'Priority 1: a waiting customer makes the impact high',
            'Priority 2 or 3: the urgency is high, the impact low',
            'Priority 4: with one user, the hurry does not count',
          ],
          answer: 'Priority 2 or 3: the urgency is high, the impact low',
          why: 'The priority matrix looks at two things. The impact is low: one person. The urgency is high: half an hour. That puts you in between. If you only look at the hurry, the laptop goes before a production line that stops. If you only look at the number of people, help comes too late.',
        },
        {
          q: 'The contract with an IT supplier contains agreements, and the monthly report shows that they have all been met: all green. Yet the people on the shop floor complain weekly. What is going on here?',
          hint: 'How can an agreement be met while it is no use to the user?',
          options: [
            'The people on the shop floor expect too much of IT',
            'The supplier has falsified the figures in the report',
            'The agreements in the contract are too strict for the supplier',
            'The contract measures things that are no use to the shop floor',
          ],
          answer: 'The contract measures things that are no use to the shop floor',
          why: 'Perhaps the contract measures whether the phone is answered quickly, while the line stands still for hours. This is called a watermelon SLA: green outside, red inside. Ask the shop floor what counts, and measure that.',
        },
        {
          kind: 'match',
          q: 'A factory has its computers managed by a supplier. The agreements contain four terms. What do they mean?',
          pairs: [
            [
              'SLA',
              'The agreement with a supplier on how good its service is',
            ],
            [
              'OLA',
              'Such an agreement between two departments of one company',
            ],
            [
              'Response time',
              'The time until someone starts on your report',
            ],
            [
              'Resolution time',
              'The time until the failure is over',
            ],
          ],
          why: 'If the supplier promises repair within four hours, your own network department has to help in time as well. That is what the second agreement is for. And mind the two times: starting fast is not the same as finishing fast.',
        },
        {
          kind: 'all',
          q: 'A supplier promises that a system works 99.9% of the time. You want to know how much downtime you can really expect. What do you ask about? Select all that apply.',
          options: [
            'How many other customers use the same system',
            'Whether it is measured per month or per year',
            'How the percentage appears in the supplier’s advertising',
            'Whether downtime for planned maintenance counts as well',
          ],
          answers: [
            'Whether it is measured per month or per year',
            'Whether downtime for planned maintenance counts as well',
          ],
          why: '99.9% per year is almost nine hours, and those may fall on one day. Per month it is three quarters of an hour at most. And if maintenance does not count, the system can be down on Sundays while the figure is right.',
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
          q: 'A system was down for four hours. The director comes in and asks: “Who did this?” It goes like that after each failure. What is the consequence?',
          options: [
            'The person who did it learns from it, and then it is solved',
            'People pay more attention, so that there are fewer failures',
            'People keep quiet about their mistakes, and the cause remains',
            'Little changes, because any company has failures',
          ],
          answer: 'People keep quiet about their mistakes, and the cause remains',
          why: 'An employee who saw that the screen was unclear no longer says so. Then the screen stays unclear and the next person falls for it. Better ask: “How could this happen?” Then you hear what has to improve.',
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
          q: 'A system failed because the disk was full. A week earlier a warning had been mailed, to a mailbox nobody reads. The disk is bigger now. A colleague says: “Cause found, done.” What do you answer?',
          options: [
            '“Not yet: also arrange that someone sees those warnings.”',
            '“Not yet: the first cause you find is rarely the real one.”',
            '“Agreed: the disk was the cause, and it is big enough now.”',
            '“Agreed: no system fails because of an e-mail nobody reads.”',
          ],
          answer: '“Not yet: also arrange that someone sees those warnings.”',
          hint: 'Look at what each of the two findings would change if you acted on it.',
          why: 'The full disk brought the system down, but with an e-mail that was read it would not have come to that. If you leave it, the team will also miss the next warning, about something quite different. A big failure often has more than one cause.',
        },
        {
          q: 'An employee clicked on a wrong button and a system failed. The team discusses it without looking for someone to blame (blameless). Which question fits that?',
          hint: 'Think about what people would tell you if they feared for their job.',
          options: [
            '“How do we make sure this employee pays more attention?”',
            '“What made that button so easy to confuse with another one?”',
            '“How do we keep the employee’s name out of the report?”',
            '“What can the supplier of the system pay towards this?”',
          ],
          answer: '“What made that button so easy to confuse with another one?”',
          why: 'Tomorrow somebody else will be behind that button. If two buttons look alike, it will happen again. So you look for what made the mistake possible. That does not mean anything goes: a person who knowingly breaks a rule is spoken to.',
        },
        {
          q: 'A program freezes with very long orders. The cause has been found, but the repair comes in two months. The help desk records this as a known error. What use is that to it?',
          options: [
            'It can see which user made the mistake',
            'It no longer has to have the error repaired',
            'It can ask the users not to call any more',
            'It knows at once what is wrong and what helps',
          ],
          answer: 'It knows at once what is wrong and what helps',
          why: 'If somebody calls, the help desk sees at once: split the order in two. Nobody has to search again. Such a temporary way round is called a workaround. When the repair comes, you take the error off the list.',
        },
        {
          q: 'After each big failure a company discusses what went wrong and writes down improvements. Yet the same failures come back. Where does it probably go wrong?',
          hint: 'For each option, ask what the team would lose if it were true.',
          options: [
            'Too many people take part in the talk',
            'Nobody carries out the improvements that are on paper',
            'The report of what went wrong is not detailed enough',
            'The discussion is too short to find the cause of failures',
          ],
          answer: 'Nobody carries out the improvements that are on paper',
          why: 'A good talk feels like done, but something changes only when somebody does it. Put a name and a date with each improvement, and begin the next talk by asking what has been finished from the previous list.',
        },
        {
          kind: 'all',
          q: 'A system was down for half a day. The team writes a report to learn from it, without looking for someone to blame. What belongs in it? Select all that apply.',
          options: [
            'The name of the employee who made the mistake',
            'What happened, from minute to minute',
            'What made it possible',
            'Which supplier of the system has to pay for the damage',
            'What will be improved, by whom and when',
          ],
          answers: [
            'What happened, from minute to minute',
            'What made it possible',
            'What will be improved, by whom and when',
          ],
          why: 'This way a colleague who was not there can follow what happened and why. And the agreements make sure it does not stop at talking. A name or a bill makes people careful about what they tell, and then you miss the cause.',
        },
        {
          kind: 'order',
          q: 'A system was down for half a day. The team wants to learn from it (a post-mortem). Put the steps in the right order.',
          items: [
            'Write down what happened, and at what time',
            'Find out what made that possible',
            'Agree what will improve, who will do it and when',
            'Look a few weeks later whether it has been done',
          ],
          why: 'If you look for causes before the facts are clear, you are guessing. If you choose improvements before you know the cause, you may solve the wrong thing. And if you do not look back later, nobody knows whether anything came of it.',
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
          q: 'At a company changes in the software have to wait for a weekly meeting of managers. They do not know the technology. In 2019 DORA studied what such a meeting yields. What came out?',
          options: [
            'Clearly less goes wrong, but it does take time',
            'Less goes wrong, and it saves time too',
            'It takes time, without proof that less goes wrong',
            'It makes no difference, not even to the speed',
          ],
          answer: 'It takes time, without proof that less goes wrong',
          why: 'Someone who does not know the technology does not spot a fault either. Meanwhile changes pile up into one big package, and that is more likely to go wrong. Better: a colleague reads along and automatic tests check after every change.',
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
          model: { id: 'pm.devops.leanops.andon', after: 0 },
          title: 'Andon: the flag for problems',
          teach: [
            'This is where Lean comes in. Andon at Toyota is the signal that there is a problem. An operator pulls a cord or presses a button: a light comes on, the team leader comes, and if it isn’t solved within the cycle, the line stops.\n\nIn IT the equivalent is an alert from monitoring that makes the team stop at once and look at the problem together. The condition is the same as in the factory: few false alarms, and someone who really comes.',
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
          q: 'A team changes the software of a filling machine weekly. In ten weeks the line stood still twice afterwards. The meeting beforehand takes three days each time. The team asks to skip it from now on. What do you answer?',
          options: [
            '“Yes, but bundle it into one change per month then.”',
            '“Yes, once we have approved your way of working.”',
            '“Not yet. First build a test and a quick way back.”',
            '“No. Have the supplier join that meeting as well.”',
          ],
          answer: '“Not yet. First build a test and a quick way back.”',
          hint: 'What earns a change the right to skip the meeting?',
          why: 'A standstill two times out of ten is no small risk, however well the team knows the work. With a test and a quick way back it becomes one, and then approving it once is enough. ITIL calls that a standard change. Bundling makes a fault bigger and harder to find.',
        },
        {
          q: 'A help desk puts a few new colleagues into the system daily. That has gone well for years, but a meeting still has to give permission each time. What is the best solution according to ITIL, a collection of practices for IT management?',
          options: [
            'Hold the meeting more often, so that colleagues wait less',
            'Treat it as urgent, so that the meeting looks at it afterwards',
            'Let the colleagues make their own account in the system',
            'Approve the procedure once, and then do it without a meeting',
          ],
          answer: 'Approve the procedure once, and then do it without a meeting',
          why: 'The risk is small and known, so a meeting adds nothing except waiting. You assess the procedure once, not each time it is carried out. That is called a standard change. This way the meeting has time left for what is risky.',
        },
        {
          q: 'An IT team gets 300 alerts a day from its systems, and nearly always nothing is wrong. Someone looks at them all day. Still a real failure was missed yesterday. What helps most to see the next one?',
          options: [
            'Drop alerts until nearly every alert is a real one',
            'Divide the alerts, so that everyone looks at thirty',
            'Have a second person go through the alerts in the evening',
            'Sort the alerts by the system that they come from',
          ],
          answer: 'Drop alerts until nearly every alert is a real one',
          why: 'Whoever keeps getting false alarms stops believing the real one. Divided, the failure is still one real alert among thirty of noise. Dividing fits when the alerts are right and there is simply too much work. An andon cord in a factory works the same way: it has to mean something, and somebody has to come.',
        },
        {
          lintOk: 'Een grafiek van storingen is een echt stuk bij een terugkerende storing; het is alleen geen A3.',
          q: 'A small failure comes back every month. Your team leader wants to talk it through with you and says: “Make an A3 of it.” What do you put before him tomorrow?',
          hint: 'A3 is a paper size. What does one sheet force you to do?',
          options: [
            'A timeline of the last failure, with who did what',
            'An instruction with photos, for whoever fixes the failure',
            'One sheet with the situation, the cause and the measures',
            'A chart of the failures, from frequent to rare',
          ],
          answer: 'One sheet with the situation, the cause and the measures',
          why: 'An A3 tells the whole story on one sheet, from the situation to the plan. That forces you to be brief, and the team leader can see where your reasoning goes wrong. A timeline belongs to the review of a major failure. The chart can be a part of your A3.',
        },
        {
          kind: 'all',
          q: 'In a company changes in the software have to go past a weekly meeting of managers. What can you expect according to DORA, a big study of software teams? Select all that apply.',
          options: [
            'There is proof that fewer changes go wrong',
            'Teams save up changes into one big package',
            'Teams get more time for small changes',
            'A change reaches the user later',
          ],
          answers: [
            'Teams save up changes into one big package',
            'A change reaches the user later',
          ],
          why: 'If you have to wait a week anyway, you save up and submit ten changes at once. That package is harder to assess and to repair. So a check that was meant to be safe makes the work riskier.',
        },
        {
          kind: 'match',
          q: 'Not each change in an IT system is equally risky. That is why ITIL, a collection of practices for IT management, has three routes. How does each route go?',
          pairs: [
            [
              'Standard change',
              'The procedure has already been approved, so you can start at once',
            ],
            [
              'Normal change',
              'Someone first looks at the risk and then gives permission',
            ],
            [
              'Emergency change',
              'There is haste, so the assessment comes as soon as possible',
            ],
          ],
          why: 'This way a change gets the attention that suits its risk. If it all goes through the middle route, small work waits for nothing. If too much goes through the last, something is wrong with the planning, because haste increases the chance of mistakes.',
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
          def: 'ITIL practice, under this name since ITIL 4: making changes possible with as little risk and delay as possible.',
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
