// pm.itproject (English): Leading IT projects: requirements and scope (MoSCoW, MVP), vendor and SaaS selection and contracts, ERP/MES implementation (data migration, cutover, go-live, hypercare), testing and adoption (UAT, training, change).
export default {
  lessons: [
    {
      id: 'pm.itproject.requirements',
      gist: 'A requirement is testable and follows the to-be process, not the old screens: functional says what the system does, non-functional how well.',
      title: 'What a requirement is, and how to write one',
      pre: [
        {
          q: 'A factory is getting new software to divide orders over the lines. The planners write down what it must be able to do: 240 lines, often “just like the old screen, but better”. What is the biggest risk of that list?',
          options: [
            'The list is too short to be able to ask for a good price',
            'The planners may not write such a list; IT does that',
            'You rebuild the old system, detours included',
            'The supplier does not read a list of 240 lines',
          ],
          answer: 'You rebuild the old system, detours included',
          why: 'The old screen is full of detours that were once needed. If you order a copy of it, you pay a lot of money to keep working the same way. First ask how the work should run, and only then what the system must be able to do.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a requirement is',
          teach: [
            'A requirement is something the new system must do or must be, written so that you can check it later. It is the basis for the vendor’s quote, the tests and the acceptance.\n\nThere are two kinds. A functional requirement says what the system does: “The system blocks a batch that quality has not released.” A non-functional requirement says how well it does it: speed, availability, security. “A label prints within 3 seconds of the last box being weighed.”',
          ],
          why: [
            'The supplier, the tester and the user all read the same line. Only if the line can be checked can they agree on what must be delivered.',
          ],
          simpler: [
            'Think of the order slip at the kitchen shop. It lists which cabinets and which worktop are coming. The shop prices from it, the fitter builds from it, and on delivery the customer compares what it says with what hangs on the wall. What is not on the slip cannot be checked.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'process',
          title: 'Start from the process',
          teach: [
            'Start from the process, not from the screens. First describe the to-be process: how the work will run after go-live, step by step. Then ask for each step what the system must do to support it.\n\nIf you start from the old system, you get a wish list: everything the old screens did plus every irritation of the last ten years. That rebuilds the old system with new colours, including its detours.',
          ],
          why: [
            'The old system was built around the old way of working, detours included. Starting there writes those detours down again as requirements.',
          ],
          simpler: [
            'Think of the move to the new house. Anyone who copies the old room layout puts the sofa against the wall where the stove used to stand, even though the stove is gone. Work out how you will live in the new house, then choose the furniture.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'testable',
          title: 'A requirement you can test',
          teach: [
            'A good requirement is testable. “The system must be user-friendly” is not: nobody can say pass or fail. “After one hour of training, a new operator records a line stop in under 30 seconds” is.\n\nGive every requirement an ID, a source (who asked for it and why) and later a priority. The ID comes back in the test scripts and in the contract, so you can always trace where a line came from.',
          ],
          why: [
            'With a line nobody can answer yes or no to, each party decides for itself whether it is met. That is where the argument comes from later. A number and a source show where the line came from.',
          ],
          simpler: [
            'Think of the running race in the park. With “run as fast as you can” nobody can win or lose. With the finish line and the stopwatch everyone knows whether the time was made. The bib number on the shirt shows whose time it is.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'needs',
          title: 'Need or solution?',
          teach: [
            'Requirements are written by the people who know the work, the planners, operators and quality staff, together with a business analyst: the person who translates between the business and IT and writes it down precisely.\n\nWatch out for solutions disguised as requirements. “We need an Excel export of all orders” is a solution. The real need may be: “The planner sees tomorrow’s orders per line with their materials.” The new system may meet that need without any Excel.',
          ],
          why: [
            'A solution rules out other ways before anyone has written down the need. With the need on paper there is room for a better or cheaper way to meet it.',
          ],
          simpler: [
            'Think of the bike shop. The customer asks for new brake pads, but the real complaint is that the bike squeaks. With the complaint, the mechanic can look for the cause, perhaps the chain. With only the brake pads asked for, the fix is already settled.',
          ],
          example: {
            kind: 'worked',
            text: 'A meat products plant is replacing its MES (Manufacturing Execution System, the system that runs orders on the floor and records production). Three workshops with planners, shift leaders and quality produce 240 wishes.\n\nStep 1: remove duplicates. 60 lines say the same thing in other words, so 180 remain.\nStep 2: rewrite solutions as needs. “Excel export of orders” becomes R-031: “The planner sees tomorrow’s orders per line, with materials and their stock.”\nStep 3: make the 180 MES needs testable. “Fast labels” becomes R-047, a non-functional requirement: “The label prints within 3 seconds after the last box is weighed, in 95 out of 100 tests.”\nStep 4: check each line against the to-be process. 36 lines serve no step in it and are parked.\n\nResult: 144 requirements, each with an ID, a source and a test.',
            split: 'Step 3: make the 180',
          },
          ask: [
            'r4',
          ],
        },
        {
          id: 'pitfalls',
          title: 'What often goes wrong',
          teach: [
            'What often goes wrong: requirements are collected in two big workshops, nobody checks them against the to-be process, and the vendor quotes on 300 vague lines. Every vague line later becomes a discussion about whether something was “in scope”, the agreed content of the project.\n\nA sharp question for each requirement: “Which step or decision gets better because of this?” If nobody can answer, it is probably habit, not need.',
          ],
          why: [
            'Vague lines look harmless in a workshop. Only at quoting and building does it turn out that everyone reads something different into them, and then every explanation costs time and money.',
          ],
          simpler: [
            'Think of clearing the garage for the new car. What is surplus goes out, then whatever belongs to nothing. What stays fits in the cupboards and has a place. A long wish list is cleaned the same way.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
      ],
      said: 'What you hear from a key user: “Just make sure it can do everything the old system could. Then we’ll talk about extras.”',
      recall: [
        {
          q: 'You are making a list of what a new system must be able to do. A warehouse manager wants a printed delivery overview on Fridays. “We have always had that.” Who reads it, she does not know. What do you do with that wish?',
          options: [
            'Make it compulsory, because the warehouse has had the overview for years',
            'Write it down precisely: the overview is printed on Friday at 17:00',
            'Set it aside until someone can say what the overview is for',
            'Drop it today, because she does not know who reads the overview',
          ],
          answer: 'Set it aside until someone can say what the overview is for',
          why: 'What is on the list gets built and paid for, even if nobody uses it. So first ask which decision it improves. Dropping it at once is too fast: perhaps a colleague does use it on Mondays.',
          hint: 'What gets better thanks to this overview, and who can tell you?',
        },
        {
          q: 'A requirement says what the system does (functional) or how well it does it (non-functional). Which of these is non-functional?',
          options: [
            'The order screen opens within 2 seconds, even with 50 users at once',
            'The system blocks a batch that quality has not yet released for shipping',
            'The system shows the planner tomorrow’s orders per line with their materials',
            'The system creates a work order automatically as soon as a customer order comes in',
          ],
          answer: 'The order screen opens within 2 seconds, even with 50 users at once',
          why: 'Showing, blocking and creating are things the system does. The speed is about how well it does them. Write that down too: a system that can do it all but takes a minute to load is one nobody likes to use.',
        },
        {
          q: 'A team writes down what a new system must be able to do. At the end it wants to be able to test per line whether it was met: yes or no. With which line does that work?',
          options: [
            'The system must feel logical to operators on the shop floor',
            'The system helps the planner with his work as well as possible',
            'The screens look modern, in the style of the company',
            'After an hour of training an operator reports a stop within 30 seconds',
          ],
          answer: 'After an hour of training an operator reports a stop within 30 seconds',
          why: 'With a stopwatch you know after an hour of training. You can go on talking about “logical”, “as well as possible” and “modern”: you think so, the supplier does not, and nobody is wrong.',
        },
        {
          q: 'A team is choosing a new system. Before it writes down what that system must be able to do, it describes how the work will run. Why in that order?',
          options: [
            'This way the team need not test the new system later',
            'This way the requirements fit the new work, and not the old screens',
            'This way the team meets the standard for systems in factories',
            'This way the supplier can work out what the new system will cost',
          ],
          answer: 'This way the requirements fit the new work, and not the old screens',
          why: 'If you ask people directly what they want, they describe today’s screen, with all its detours. If you know how the work will run, you see per step what is really needed. That new course is called the to-be process.',
        },
        {
          kind: 'all',
          q: 'A factory collects wishes for a new planning system. A good wish says what someone must know or be able to do, not what the system looks like. Which wishes already name a solution? Select all that apply.',
          options: [
            'The system gets a button that lets the planner print the orders',
            'The planner sees whether the material is in stock for the order',
            'We want a dashboard with red and green boxes for the orders',
            'The shift leader knows before the morning shift which line must change over',
            'The system prepares a short mail for the planners in the morning',
          ],
          answers: [
            'The system gets a button that lets the planner print the orders',
            'We want a dashboard with red and green boxes for the orders',
            'The system prepares a short mail for the planners in the morning',
          ],
          why: 'With a button, ask: what do you need it for? Perhaps the planner wants to know whether the material is there, and then an alert is better. If you write down the button, you get a button and keep the problem.',
        },
        {
          kind: 'order',
          q: 'A team writes down what a new system must be able to do. Put the steps in the right order.',
          items: [
            'Describe how the work will run step by step',
            'Ask per step what the system has to do for it',
            'Write that down so that you can test it later',
            'Give the requirement a number, and note who it comes from',
          ],
          why: 'If you do not know how the work will run, you will naturally ask for the old screen. Once a requirement is there, you can make it so that a test says yes or no. The number comes last, so that it belongs to the right text.',
        },
      ],
      situation: {
        scene: 'A grid operator is replacing the system its field technicians use for work orders. The IT lead proudly shows you a requirements list of 320 lines: the functions of the old system, screen by screen, plus wishes from a survey. Tenders go out in three weeks.',
        ask: 'What do you say, and what do you propose for the next three weeks?',
        model: '“A lot of work has gone into this, and it is a good start. My worry is that we are asking the market to rebuild the old system. I would spend two weeks on the to-be process with three technicians and a planner, from fault report to completed job, and check each line against it. Lines without a step go on a parking list. And I would rewrite the vague ones so a test can say pass or fail.”',
        rubric: [
          'Acknowledges the work before naming the risk',
          'Proposes describing the to-be process with the people who do the work',
          'Makes requirements testable and parks lines without a process step',
        ],
        pushback: {
          lines: [
            '“We don’t have time for process sessions, the tender date is fixed.”',
            '“The technicians asked for these functions themselves. If we drop them, they’ll reject the system.”',
          ],
          model: '“Then let’s keep it small: two half-day sessions, one end-to-end job, and only the lines that feed into the tender. Nothing is dropped without them: parked lines stay visible, and the technicians decide with us which ones really serve their work. That gives them more say, not less.”',
          rubric: [
            'Makes the process work fit the fixed date',
            'Keeps parked lines visible instead of deleting them',
            'Gives the technicians the decision, not just the list',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between a functional and a non-functional requirement, and what makes a requirement testable.',
      terms: [
        {
          term: 'Requirement',
          def: 'Something a new system must do or be, written so you can check it later.',
        },
        {
          term: 'Functional requirement',
          def: 'Requirement that says what the system does, such as blocking a batch that quality has not released.',
        },
        {
          term: 'Non-functional requirement',
          def: 'Requirement that says how well the system works: speed, availability, security, ease of use.',
        },
        {
          term: 'To-be process',
          def: 'How the work will run after go-live, step by step; the basis for the requirements.',
        },
        {
          term: 'Business analyst',
          def: 'Person who translates between the business and IT and writes requirements down precisely.',
        },
      ],
    },
    {
      id: 'pm.itproject.mvp',
      gist: 'MoSCoW: a Must is what would make you postpone go-live if missing; an MVP covers the whole process, thin but complete.',
      title: 'MoSCoW and the MVP',
      pre: [
        {
          q: 'A company introduces a new system. Users call 80% of their wishes “really needed”. Halfway through, the project meets a setback. What usually happens then?',
          options: [
            'The project goes faster, because people know what matters',
            'The supplier delivers what is really needed at its own cost',
            'The team can test less, because the wishes matter equally',
            'Nothing can go, so it finishes later or costs more',
          ],
          answer: 'Nothing can go, so it finishes later or costs more',
          why: 'With a setback something has to go: wishes, time or money. If almost everything is really needed, the wishes cannot go. That is why you ask at the start what may wait. That is then your reserve.',
        },
      ],
      parts: [
        {
          id: 'buckets',
          title: 'Four bins and the Must test',
          teach: [
            'MoSCoW is a way to sort requirements into four bins: Must have, Should have, Could have and Won’t have this time. The two o’s are only there to make it pronounceable.\n\nDai Clegg devised it in 1994, for development projects with little time. It later became a fixed part of DSDM, an agile project method now kept by the Agile Business Consortium. It is the most common way to prioritise requirements in ERP and MES projects.',
            'A Must have is something without which go-live makes no sense, or is unsafe or illegal. DSDM calls the Musts the Minimum Usable SubseT. The test question: “If this is missing, do we postpone go-live?” If the answer is “no, we would work around it”, it is not a Must.\n\nA Should have is important, but a workaround is possible for a while. A Could have is nice to have and goes first when time runs short.',
          ],
          why: [
            'MoSCoW forces a choice for each line, so that not everything stays “important”. The four bins show what must happen, what can and what comes later.',
            'The test question turns an opinion into a check: there is a clear test, and any line that fails it is not a Must.',
          ],
          simpler: [
            'Think of setting the table for visitors. The plates and cutlery must be there, or nobody can eat. The napkins matter, but you can use small cloths. The flowers are nice if there is time left.',
            'Think of packing the rucksack for the mountain hike. The question is always: can I still reach the summit without this? Without sunscreen I can, without water I cannot. The same question for each item gives a clear yes or no.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'wont',
          title: 'Won’t have and rules of thumb',
          teach: [
            'Won’t have this time means: agreed not to deliver now. It goes on the list anyway, so everyone sees it was discussed and it does not creep back in through the side door.\n\nDSDM gives two rules of thumb: Musts typically take no more than 60% of the effort, and Coulds around 20%. The Coulds are your reserve. If everything is a Must, a setback cannot be absorbed by the scope, so the date or the budget breaks.',
          ],
          why: [
            'A line that is deliberately left out but written down cannot creep back unnoticed. The reserve of Coulds absorbs a setback without moving the date.',
          ],
          simpler: [
            'Think of the list on the fridge marked “next time”. What stands there has been discussed and is not forgotten. So nobody asks again next week for the pizza oven. If the bag at the till is already full, the extra sweets stay behind.',
          ],
          example: {
            kind: 'worked',
            text: 'A plastics injection moulder is introducing an MES. Until go-live the team has 300 person-days of build capacity. The 40 requirements have been sorted with MoSCoW: Musts 210 days, Shoulds 30 days, Coulds 60 days. Exactly 300, but with no room to spare.\n\nStep 1, check: Musts are 210 / 300 = 70% of the effort, above DSDM’s 60%.\nStep 2 for the MES: test every Must, together 210 of the 300 days, with “do we postpone go-live without it?”. Six requirements, together 45 days, have a workable workaround, such as a weekly report that the planner can make by hand for a while. They move to Should.\nStep 3, new split: Musts 165 days (55%), Shoulds 75 days (25%), Coulds 60 days (20%).\n\nThe MVP cut line now sits under the Musts: 165 days, covering order to shipment on line 1. The Coulds are the reserve.',
            split: 'Step 2 for the MES',
          },
          ask: [
            'r2',
            'r0',
            'r4',
          ],
        },
        {
          id: 'term',
          title: 'What an MVP is',
          model: { id: 'pm.itproject.mvp.term', after: 0 },
          teach: [
            'MVP stands for minimum viable product. Frank Robinson coined the term in 2001; Eric Ries made it famous with The Lean Startup (2011), as the smallest version that lets you learn the most from real users.\n\nIn ERP and MES projects people use it more loosely: the smallest scope you can go live with on a real line. The MVP cut line is the line in the sorted list above which everything must be ready for go-live.',
          ],
          why: [
            'The term comes from the startup world, where building little teaches a lot. In a plant, learning costs more, so it is about the smallest scope with which you can really go live.',
          ],
          simpler: [
            'Think of the plank across the ditch. The plank is narrow and bare, but it runs from bank to bank. You can cross at once and learn how sturdy it is. The wide bridge with railings comes later.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'whole',
          title: 'The whole process, thin but complete',
          model: { id: 'pm.itproject.mvp.whole', after: 0 },
          teach: [
            'An MVP must cover the whole process from start to finish, thin but complete: order in, produce, label, ship, invoice. Half the screens of every step is not an MVP; nobody can work with it.\n\nFor a Lean consultant it is familiar: start small and learn on one line first. Where it differs: legal and safety Musts, such as tracing food batches, are never trimmed. A sharp question: “What do we do on the first Monday if this is not there?”',
          ],
          why: [
            'A process is only as good as the step that is missing: if it does not work, the line stops. So the MVP covers every step, however simple.',
          ],
          simpler: [
            'Think of the garden hose from the tap to the sprinkler. If the hose is thin but continuous, water comes out. If a piece is missing in the middle, even the biggest sprinkler does not help. Thin and whole works, thick with a gap does not.',
          ],
          ask: [
            'r3',
            'r6',
          ],
        },
      ],
      said: 'What you hear in a prioritisation workshop: “Everything on my list is a Must. If it’s not in at go-live, we’ll never get it.”',
      recall: [
        {
          q: 'A team has 450 working days to build a system, and the date is fixed. The approach DSDM advises: spend at most 60% on what really must be done. How many working days is that here?',
          options: [
            '90 working days',
            '180 working days',
            '270 working days',
            '360 working days',
          ],
          answer: '270 working days',
          why: '0.60 × 450 = 270. The other 180 days go to things that may be dropped. If things go wrong, you drop those and still make the date. If you fill it all with what must be done, there is no room for a setback.',
          hint: 'Take 60% of the total.',
        },
        {
          lintOk: 'What is already in the package feels like a safe Must; the lesson asks what a missing item does to the go-live.',
          q: 'A team sorts the wishes for a new system. The most important group is called Must: without those wishes the system cannot be used. Which question do you use to check whether a wish really belongs there?',
          hint: 'Can a wish that scores “yes” on this still be missed?',
          options: [
            'Would we postpone the start if this is missing?',
            'Has someone from management asked for this?',
            'Is it already in the supplier’s standard package?',
            'Would users like to have this on the first day?',
          ],
          answer: 'Would we postpone the start if this is missing?',
          why: 'Users like to have a lot on day one, and so does a director. But if you can do without for the first weeks, with a list on paper if need be, the start does not have to wait for it. Then the wish belongs in a lower group.',
        },
        {
          q: 'A team decides together that a wish for the new system will not be included now. Still it stays on the list, under “not now”. Why does the team not simply remove it?',
          hint: 'What happens in a month to a wish that is not written down anywhere?',
          options: [
            'The supplier will then still build it right after the start',
            'The rules forbid taking a wish off the list',
            'The supplier calculates its price per wish on the list',
            'This way people see that this has already been decided',
          ],
          answer: 'This way people see that this has already been decided',
          why: 'If the wish has disappeared, it comes back in three weeks as a new idea and the talk starts again. Now you point to the list. You can still choose it for a later version. In the MoSCoW sorting this is called Won’t have.',
        },
        {
          q: 'A factory wants to start quickly with a new system and first builds a small version. People do have to be able to really work with it. Which version does it choose?',
          hint: 'Can an order get all the way through, from arrival to lorry?',
          options: [
            'The new screen for orders, with as many functions as possible',
            'The steps from order to dispatch, in a simple form',
            'The parts that the supplier can build fastest',
            'The screens for management, so that they see the progress',
          ],
          answer: 'The steps from order to dispatch, in a simple form',
          why: 'An order has to be able to go through the system from start to finish, otherwise people keep paper next to it. It need not be pretty yet. Such a smallest usable version is called an MVP, minimum viable product.',
        },
        {
          kind: 'match',
          q: 'A team sorts the wishes for a new system into four groups: MoSCoW. What does each group mean?',
          pairs: [
            [
              'Without this wish the system cannot be put into use',
              'Must have',
            ],
            [
              'Important, but for a while it can be done another way',
              'Should have',
            ],
            [
              'Nice to have, and the first thing to go',
              'Could have',
            ],
            [
              'Decided together: not this time',
              'Won’t have',
            ],
          ],
          why: 'If the project runs into trouble, the Coulds go first and only then the Shoulds, without quarrelling. That works only if there are few Musts. If people all call their wish a Must, there is nothing left to choose.',
        },
        {
          q: 'A team puts the wishes for a new system in order of importance and draws a line somewhere. What is above the line is together called the MVP. What does that line mean?',
          options: [
            'What is above it must be finished before the system is put into use',
            'What is above it is built in the first two weeks',
            'What is below it will not be included later either',
            'What is above it is paid by the supplier out of its own pocket',
          ],
          answer: 'What is above it must be finished before the system is put into use',
          why: 'Below the line is work that comes later, so it is not gone. The line forces a choice: if someone wants something above it, you ask whether the start has to wait for that.',
        },
        {
          kind: 'all',
          q: 'A meat factory decides what a new system must be able to do on day one. Compulsory is just what is needed to deliver safely and by law. Which wishes are compulsory? Select all that apply.',
          options: [
            'Of a batch of meat you can see which customers it went to',
            'The planner gets a weekly report, which he can also make himself',
            'A rejected batch of meat cannot leave the building',
            'The planner’s screens are in the factory’s house style',
            'The night shift can give the screens another colour',
          ],
          answers: [
            'Of a batch of meat you can see which customers it went to',
            'A rejected batch of meat cannot leave the building',
          ],
          why: 'Without these two, bad meat may reach a customer, or you cannot recall it. You can make a report yourself in Excel for a few weeks, and colours or a house style can always come later.',
        },
      ],
      situation: {
        scene: 'At a metal parts maker the ERP project is in its prioritisation round. The sales manager has marked all 35 of his requirements as Must, including a customer portal and a forecast dashboard. The project lead looks at you: “You talk to him.”',
        ask: 'How do you approach the sales manager?',
        model: '“I can see these all matter to you, and I don’t want anything to disappear. Can we take them one by one with one question: if this isn’t there on the first Monday, do we postpone go-live? The customer portal: today customers phone and email, and that can carry on for a few months. Then it’s a Should, with a date in the next release. That way your real Musts get the space they need.”',
        rubric: [
          'Acknowledges his interest before challenging the labels',
          'Uses the test question per requirement instead of arguing in general',
          'Offers a next release date for what moves down',
        ],
        pushback: {
          lines: [
            '“If it’s not a Must, it will never be built. I’ve seen that happen in every project.”',
            '“Production gets all its wishes as Musts. Why should sales give in?”',
          ],
          model: '“That fear is fair, and it’s why we write down the next release date now, in the steering group minutes. And the same test applies to production: every Must there gets the same question, today. If they can’t answer it either, theirs move too.”',
          rubric: [
            'Takes the fear seriously and makes the next release concrete',
            'Applies the same rule to every department',
            'Stays calm and does not take sides',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what MoSCoW is, why Musts should stay under about 60% of the effort, and what an MVP is in an ERP project.',
      terms: [
        {
          term: 'MoSCoW',
          def: 'Sorting requirements into Must have, Should have, Could have and Won’t have this time; devised by Dai Clegg in 1994.',
        },
        {
          term: 'Must have',
          def: 'Requirement without which go-live makes no sense or is unsafe or illegal; you would postpone go-live without it.',
        },
        {
          term: 'Should have',
          def: 'Important requirement for which a workaround is possible for a while.',
        },
        {
          term: 'Could have',
          def: 'Nice-to-have requirement that is dropped first when time runs short; together the reserve.',
        },
        {
          term: 'Won’t have',
          def: 'Requirement agreed not to be delivered this time, recorded so it does not creep back in.',
        },
        {
          term: 'MVP',
          def: 'Minimum viable product; in ERP and MES projects the smallest scope covering the whole process that you can go live with.',
        },
      ],
    },
    {
      id: 'pm.itproject.fitgap',
      gist: 'Custom code costs again with every update; choose it only if it sets you apart or the law or a large customer demands it.',
      title: 'Standard or custom: fit-to-standard',
      pre: [
        {
          q: 'A company rents a software package and has its own code added in 40 places. The supplier brings out a new version twice a year. What does that mean for the coming years?',
          options: [
            'After a new version someone has to test whether those 40 things still work',
            'Nothing changes, because the supplier maintains that code for free',
            'The new version skips the 40 adapted places by itself',
            'No testing is needed, because the supplier has already tested the new version',
          ],
          answer: 'After a new version someone has to test whether those 40 things still work',
          why: 'Your own code leans on the package. If the package changes, that code can break without anyone seeing it. The supplier tests its own part, but not yours. That is why your own code keeps costing money year after year.',
        },
      ],
      parts: [
        {
          id: 'gap',
          title: 'Fit or a gap',
          teach: [
            'An ERP or MES package comes with standard processes that the vendor has built for hundreds of customers. A fit-gap analysis compares your process with that standard, step by step: does it fit (fit) or is there a gap?\n\nFor each gap there are four answers: change your process to the standard; solve it with configuration; add an extension next to the system; or have customisation built, your own code inside the system.',
          ],
          why: [
            'A package is built for hundreds of customers at once. If you compare your work step by step with that standard work, you see where it chafes and where it does not.',
          ],
          simpler: [
            'Think of trying on the coat in the clothes shop. If the coat fits, you take it to the till. If the sleeve is too long, you pick another size, have the sleeve shortened or look for a coat that suits you.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'custom',
          title: 'Configuration or customisation',
          model: { id: 'pm.itproject.fitgap.custom', after: 0 },
          teach: [
            'Configuration means using settings the vendor supports: a field that becomes mandatory, an approval step, your own label layout. It survives updates.\n\nCustomisation means writing your own code to make the system behave differently. That costs money once, and again at every update, because someone has to check and test that it still works. In SaaS, software you rent and the vendor runs, customisation is often limited to extensions through fixed interfaces, precisely because updates come several times a year for every customer.',
          ],
          why: [
            'Settings belong to the package, so the vendor carries them along in an update. The vendor does not know your own code, so with each update someone must test again whether it still works.',
          ],
          simpler: [
            'Think of the washing machine. You turn the temperature knob yourself, and new software does not change that. If you rebuild the drum, you have to check after every repair whether everything still runs. Setting stays cheap, rebuilding does not.',
          ],
          ask: [
            'r1',
            'r0',
          ],
        },
        {
          id: 'standard',
          title: 'Fit-to-standard: see it work first',
          teach: [
            'Fit-to-standard is SAP’s name, in its implementation method SAP Activate, for workshops in which consultants show the standard process in a sandbox, a practice system with sample data, and users judge it. Gaps go on a list.\n\nThe question turns around. Not “what do you want?” but “why couldn’t you work like this?” Users often find that the standard is good enough, once they see it working instead of reading about it.',
          ],
          why: [
            'Anyone who sees the standard process working for real can judge it by what it does. On paper every difference looks bigger, because you use the old habit as the measure.',
          ],
          simpler: [
            'Think of the test drive in the showroom. In the brochure you find the car odd. Once behind the wheel, you soon notice you get used to it. That is how the workshop works: see how the standard does it, and only then say what really cannot work.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'legit',
          title: 'When customisation is justified',
          teach: [
            'Some gaps are legitimate. Two kinds: what makes your company different in the market, and what law or a major customer demands, such as an automotive customer’s label format or a grid operator’s regulatory report. For the rest, adapting the process is usually cheaper.\n\nLet a design authority decide on each gap: a small group of process owners and an IT architect who weigh the cost over the system’s life, not just the build price.',
          ],
          why: [
            'Customisation only pays when it stands for something that cannot be done otherwise: what makes you different or what the law or a major customer demands. For the rest, the price over the whole lifetime outweighs habit.',
          ],
          simpler: [
            'Think of orthopaedic insoles. For someone with an unusual foot, made-to-measure insoles are worth the trouble. If ordinary shoes fit well, you buy those in the shop. A small group decides in the same way for each gap whether customisation pays.',
          ],
          example: {
            kind: 'faded',
            text: 'A metal parts maker has finished its fit-to-standard workshops for a SaaS ERP. There are 60 gaps.\n\nStep 1, sort: 25 can be solved by changing the process to the standard, 20 by configuration, 15 need customisation.\nStep 2, cost of the 15 customisations: building takes about 10 person-days each, 150 days. The vendor updates twice a year; checking and retesting one customisation takes about 1 day per update. Over 5 years that is 15 × 2 × 5 = 150 days. Total: 300 person-days.\nStep 3 for the SaaS ERP. The 15 customisations cost 300 person-days over 5 years: each takes 10 days to build and 1 day per update, with 2 updates a year. The design authority tests them against the line “differentiator, legal requirement or major customer demand”. Four pass: two customer label formats, a calculation for the company’s own patented product and a customs report.',
            split: 'Step 3 for the SaaS ERP',
            ask: 'What does it cost now, and what happens with the other 11?',
            reveal: 'Four customisations cost 4 × 10 = 40 days to build and 4 × 2 × 5 = 40 days of retesting over 5 years: 80 person-days instead of 300, a saving of 220. The other 11 are solved by changing the process, sometimes with a configuration or a small report. Each decision goes in the decision log with the reason, so the discussion does not return after go-live.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'lean',
          title: 'Lean reflex, standard first',
          teach: [
            'For a Lean consultant this goes against instinct: Lean adapts the tool to the process. With ERP the balance differs. Customisation is like a special fixture that costs extra at every changeover, and here every update is a changeover.\n\nOne defensible line: standard unless it is a differentiator, a legal requirement or a major customer’s demand. A sharp question: “What does this customisation cost at every update, and who pays for it in year three?”',
          ],
          why: [
            'In Lean you adapt the tool to the work. With a package that is updated often, it is different, because every adjustment has to go along with each update and so keeps costing.',
          ],
          simpler: [
            'Think of the locksmith. A custom key fits exactly, but with every new lock it has to be ground again. A standard key fits the lock as it comes. Each update is such a new lock.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear from a plant manager: “We’re special. The standard is for companies that don’t know how they work.”',
      recall: [
        {
          q: 'A company had 7 things built onto its software package. The supplier brings out a new version 4 times a year. Then each of the 7 has to be tested again, in 2 days apiece. How many working days does that take in 3 years?',
          options: [
            '42 working days',
            '56 working days',
            '168 working days',
            '336 working days',
          ],
          answer: '168 working days',
          why: '7 × 4 × 2 = 56 working days a year, for three years: 168. This is hardly ever in the proposal to have something built. So do the sum yourself, before someone says yes.',
          hint: 'First work out what it costs in one year.',
        },
        {
          q: 'Planners want a boss to approve closed work orders. In the new package you can switch that on with a tick box, without building anything. The supplier brings out a new version twice a year. What happens to that approval then?',
          options: [
            'It has to be built once more after a new version',
            'It disappears, because it deviates from the package',
            'You have to switch it on again after a new version',
            'It keeps working, as it is a setting of the package',
          ],
          answer: 'It keeps working, as it is a setting of the package',
          why: 'The tick box belongs to the package, so the supplier makes sure it keeps working. That is called configuration. If you have something built on yourself, it is called customisation: you have to test it again after a new version and sometimes repair it.',
        },
        {
          q: 'A company buys a ready-made software package. It holds a “fit to standard” workshop: staying as close to the package as possible. How does such a workshop go?',
          hint: 'Read the name: what has to fit onto what?',
          options: [
            'Users see the package work and say where it really does not fit',
            'The supplier decides which wishes of users it is going to build',
            'Users write down per screen what they want to see in the package',
            'IT looks at the package’s technology, and users hear the outcome',
          ],
          answer: 'Users see the package work and say where it really does not fit',
          why: 'You turn the question round: not “what do you want?”, but “why would this not work?” Often a wish turns out to be a habit. What is left really does not fit, and for that you can then choose a solution.',
        },
        {
          q: 'A new software package does not fit the way a metal company works on four points. Having something built on is expensive, later too. For which point is that most worthwhile?',
          options: [
            'The planners prefer to make the weekly plan in their own Excel',
            'The controller has calculated the cost price differently for years',
            'A big customer refuses boxes without its own label',
            'The report has one column more than the planners want',
          ],
          answer: 'A big customer refuses boxes without its own label',
          why: 'Without that label you lose the customer, so you cannot get round it. The same goes for a law. The other three are habits: the company can change those itself, and that costs almost nothing.',
        },
        {
          kind: 'all',
          q: 'A factory must later be able to prove digitally who approved an order. The new package does that differently from the factory now. That difference is called a gap. How can you solve it? Select all that apply.',
          options: [
            'Put the approval on paper and keep it in a folder',
            'Start working the way the package does it',
            'Use a setting of the package',
            'Have something built inside the package itself',
            'Have a separate small program built next to the package',
          ],
          answers: [
            'Start working the way the package does it',
            'Use a setting of the package',
            'Have something built inside the package itself',
            'Have a separate small program built next to the package',
          ],
          why: 'Try them in this order: first work differently yourself, then a setting, then something next to it and only last build inside the package. Each step costs more money and upkeep. Paper solves nothing, because digital proof is needed.',
        },
        {
          kind: 'match',
          q: 'A company introduces a ready-made software package. Four terms come up in the project. What do they mean?',
          pairs: [
            [
              'Configuration',
              'Changing a setting of the package, without building',
            ],
            [
              'Customisation',
              'Having your own code built, which you must maintain yourself',
            ],
            [
              'Sandbox',
              'A practice system to try out the package',
            ],
            [
              'Design authority',
              'A small group that decides whether something may be built',
            ],
          ],
          why: 'Configuration or customisation makes a difference in cost for years: the supplier maintains a setting, you maintain your own code. That is why you first try the package in a practice system, and a fixed group decides whether building is really needed.',
        },
      ],
      situation: {
        scene: 'At a fit-to-standard workshop for a new ERP at a dairy plant, the head of planning says after every demo: “That’s not how we do it here.” After two hours the gap list has 30 lines. The implementation partner happily writes them all down: every customisation is extra work for them.',
        ask: 'What do you do, in the room and afterwards?',
        model: '“In the room I’d ask for each gap: what goes wrong if you work like the standard? Often the answer is ‘nothing, it’s just different’, and then we write that down too. Afterwards I’d propose that a small design authority decides on every gap, with the cost over five years next to it, including retesting at every update. And I’d ask the partner to give that number for each customisation.”',
        rubric: [
          'Asks what really goes wrong with the standard',
          'Proposes a design authority that decides per gap',
          'Makes the lifetime cost visible, including the partner’s interest',
        ],
        pushback: {
          lines: [
            '“Our planning is our strength. If we adopt the standard, we lose what makes us good.” (head of planning)',
            '“The customer decides. If they want customisation, we build customisation.” (partner)',
          ],
          model: '“If planning really is your strength, that is exactly the kind of gap we keep. Let’s name which part makes the difference, and adopt the standard for the rest. And yes, the customer decides, which is why the customer needs the cost per customisation over five years before deciding.”',
          rubric: [
            'Takes the strength argument seriously and narrows it down',
            'Keeps the decision with the client',
            'Asks the partner for the numbers instead of attacking its motive',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between configuration and customisation, and why customisation keeps costing money after go-live.',
      terms: [
        {
          term: 'Fit-gap analysis',
          def: 'Comparing your process step by step with the standard of a package: where it fits and where there is a gap.',
        },
        {
          term: 'Configuration',
          def: 'Adapting a system with settings the vendor supports; survives updates.',
        },
        {
          term: 'Customisation',
          def: 'Own code that makes a package behave differently; has to be checked and tested again at every update.',
        },
        {
          term: 'Fit-to-standard',
          def: 'Workshops in which users see the standard process working and only record gaps they can justify; SAP’s term.',
        },
        {
          term: 'Sandbox',
          def: 'A practice system with sample data where you can show and try things without risk.',
        },
        {
          term: 'Design authority',
          def: 'Small group of process owners and an architect that decides on gaps and design choices, weighing lifetime cost.',
        },
      ],
    },
    {
      id: 'pm.itproject.scopegov',
      gist: 'Fix time and money and let the scope move; the Coulds, about 20% of the effort, are the reserve that drops first.',
      title: 'Fixed date, flexible scope',
      pre: [
        {
          q: 'A new system has to be there on 31 December, because support for the old one stops then. Halfway through, the project is four weeks behind. What is usually the best thing to do?',
          options: [
            'Switch in March, and buy extra support for the old system until then',
            'Put more advisers on the project, so that the date is still met',
            'Test four weeks less, so that the project catches up the delay',
            'Deliver the least important parts later, in a second version',
          ],
          answer: 'Deliver the least important parts later, in a second version',
          why: 'The date is fixed, so you deliver less, and you start with what will be missed least. Less testing looks like a gain, but then you find the faults when people are all working with it. New people have to be trained first, and that takes time.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          title: 'Time, cost and scope',
          teach: [
            'Every project balances time, cost and scope, the iron triangle. Traditional projects fix the scope and let time and money slip when things go wrong.\n\nDSDM turns it around: fix the time and the cost, and let the scope flex. MoSCoW is the instrument for that. In ERP projects this often fits reality, because the date is hard: the old system loses support, the year-end close is coming, or the peak season starts.',
          ],
          why: [
            'Time, cost and scope balance each other: fix one and another has to give. With a hard date that is usually the scope, because time and money often cannot move.',
          ],
          simpler: [
            'Think of the picnic basket for the walk that starts at a fixed time. The basket has a fixed size. You choose in advance what goes in: the drinks, then the sandwiches and then the extra fruit that may stay behind.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'reserve',
          title: 'The scope contingency',
          model: { id: 'pm.itproject.scopegov.reserve', after: 0 },
          teach: [
            'Flexing only works with scope contingency: a planned part of the scope that you may drop. DSDM’s rule of thumb is that Coulds take about 20% of the effort. If a setback comes, you drop Coulds first, then Shoulds, and not the date.\n\nAgree that up front with the sponsor and the implementation partner. And check the contract: a fixed price for a fixed scope makes every dropped line a negotiation.',
          ],
          why: [
            'Without a planned part that may drop, every setback is a decision under pressure. With a reserve the decision is already taken: the Coulds drop first, then the Shoulds.',
          ],
          simpler: [
            'Think of the dinner for guests who arrive late. The dessert is the part that is dropped when time gets short. Starter and main course stay. You agree that beforehand, not only when the guests are on the doorstep.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator is replacing its work-order system. Go-live is fixed on 1 January: the old system loses support on 31 December. The build is planned at 1,000 person-days: Musts 58%, Shoulds 22%, Coulds 20%.\n\nIn week 20 of 40 the partner reports a delay of four weeks for a team of 10.\nStep 1, size it: 10 people × 5 days × 4 weeks = 200 person-days.\nStep 2, compare: the Coulds are 20% of 1,000 = 200 person-days. That covers it exactly.',
            ask: 'What do you propose to the steering group, and what do you check first?',
            reveal: 'Propose moving all Coulds to a follow-up release with a date, for example April, and keeping 1 January. Check first in the traceability matrix that no Could is linked to a legal report or needed for a Must test. Tell the key users the April date in the same week, so the Coulds do not come back as Musts. Record the decision in the decision log. If the delay grows further, the Shoulds are next, with a risk check on the workarounds.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'matrix',
          title: 'The traceability matrix',
          teach: [
            'A traceability matrix links every requirement to the process step it serves, the test script that proves it, and the outcome it supports, such as a shorter order lead time.\n\nThen you can answer hard questions quickly. Which Musts have no test yet? Which requirements serve no outcome at all? Those are candidates for Won’t have. Go-live is output, what the project delivers; the outcome is the change in performance; the benefit is the money that change earns.',
          ],
          why: [
            'A matrix puts the chain from need to proof in one table. Gaps in that chain, such as a Must without a test, show up at once instead of only at delivery.',
          ],
          simpler: [
            'Think of the library. On the spine of each book is its code. The catalogue shows for that code where the book stands and who has borrowed it. Without the code the book is lost. In the same way each requirement has its step, its test and its outcome.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'inflation',
          title: 'Must inflation and the follow-up release',
          teach: [
            'Watch out for Must inflation close to go-live: users promote Shoulds to Musts because they fear they will never get them. Their fear is often justified.\n\nThe answer is a credible follow-up release: a second release with a date, a budget and a team, agreed in the steering group. “Won’t have this time” is only believed if there really is a next time.',
          ],
          why: [
            'People promote what they think they will not get later. If the next round has a date, nobody has to fight now for a place in this round.',
          ],
          simpler: [
            'Think of the Christmas wish list. A child who thinks there will never be another chance puts everything at the top. If the child knows the birthday comes in spring, the list stays short. Certainty about the next round makes the list shorter.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'legal',
          title: 'Scope that cannot flex',
          teach: [
            'Where experts differ: some scope cannot flex. A grid operator’s regulatory report or the batch tracing a food plant must show by law is never a Could. Flex the rest.\n\nThe sharp question for the steering group, before anything goes wrong: “If we lose four weeks, which 20% do we drop?” If nobody can answer, the contingency exists only on paper.',
          ],
          why: [
            'What the law or the regulator demands cannot be postponed without a fine or a standstill. So that scope belongs to the fixed core, whatever the project goes through.',
          ],
          simpler: [
            'Think of the annual car inspection. However tight the diary, without the inspection the car may not go on the road. The wiper blade with the nice logo can wait, the brakes cannot. What the law asks goes at the top.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear from a sponsor: “The date is fixed, the budget is fixed, and I want everything. That’s what we’re paying the partner for.”',
      recall: [
        {
          q: 'The date of a project is fixed, but a team of 9 people is out for three weeks of five working days. Least important wishes worth 110 working days may be dropped. How many working days of other wishes then still have to go?',
          options: [
            '0 working days',
            '25 working days',
            '135 working days',
            '245 working days',
          ],
          answer: '25 working days',
          why: 'You lose 9 × 3 × 5 = 135 working days. The least important wishes absorb 110, so 135 − 110 = 25 must come from the group above. This way you see at once what three weeks of absence cost, without moving the date.',
          hint: 'First work out how many working days the team loses.',
        },
        {
          q: 'A project has a fixed end date and a fixed budget. DSDM is an approach meant for that. Halfway there turns out to be too much work. What does DSDM adjust?',
          options: [
            'The date: the project goes on until the work is finished',
            'The money: more people are added to finish the work',
            'The quality: the team tests less to gain time',
            'The wishes: less important parts are dropped or come later',
          ],
          answer: 'The wishes: less important parts are dropped or come later',
          why: 'One of the three has to give: time, money or what you deliver. DSDM chooses the last in advance. That is why you divide the wishes at the start into what must be done and what may be dropped. The quality does not go down.',
        },
        {
          q: 'A team keeps a table for a new system. On each row is a requirement, with why it is needed and which test checks it. With three requirements the box “test” is empty. What does that tell you?',
          options: [
            'Nobody would notice if those requirements did not work',
            'Those requirements are not important and can go off the list',
            'The supplier has not built those requirements yet',
            'Those requirements are so simple that they will go right anyway',
          ],
          answer: 'Nobody would notice if those requirements did not work',
          why: 'Without a test you notice only after the start that something does not work. An empty box under “why” is a signal too: then you may be paying for something nobody needs. Such a table is called a traceability matrix.',
        },
        {
          kind: 'best',
          q: 'Three weeks before the start of a new system users suddenly call a lot of “later” a “must now”. The start date is fixed. They say: “Later never comes, we saw that last time.” What is the best response?',
          options: [
            'Allow the new requirements and shorten the testing for it',
            'Fix a second version, with a date, money and a team',
            'Explain why the list is fixed so shortly before the start',
            'Have them choose per new requirement which other one goes',
          ],
          answer: 'Fix a second version, with a date, money and a team',
          close: 'Have them choose per new requirement which other one goes',
          why: 'They fear that later never comes. A real second version, with money and people, takes that fear away. Swapping is best when one requirement really cannot be missed at the start, but with many at once it becomes a fight. Less testing makes the start unsafe.',
        },
        {
          kind: 'match',
          q: 'A grid operator introduces a new system to work faster. The project plan contains four terms. Which example goes with which term?',
          pairs: [
            [
              'The new system is in use',
              'Output: what the project delivers',
            ],
            [
              'An order is now finished in three days instead of five',
              'Outcome: what changes in the work because of it',
            ],
            [
              'That saves 80,000 euros a year',
              'Benefits: what that change yields in money',
            ],
            [
              'An extra report, which can be left out if need be',
              'Scope contingency: wishes that may be dropped when things go wrong',
            ],
          ],
          why: 'A system that runs is not a gain yet: that comes when the work goes faster, and the money follows from that. So do not just measure whether you started on time. The scope contingency gives you room when the project meets setbacks.',
        },
        {
          kind: 'all',
          q: 'A project is four weeks behind. It follows DSDM, an approach in which date and budget are fixed and the wishes give way. Those are divided into what must be there (Must), what really should (Should) and what is nice (Could). What fits this? Select all that apply.',
          options: [
            'First drop what is nice',
            'If that is too little, also drop something that really should be there',
            'Move the start of the system by a month',
            'Ask for more budget to add extra people',
            'Agree a second version for what is dropped now',
          ],
          answers: [
            'First drop what is nice',
            'If that is too little, also drop something that really should be there',
            'Agree a second version for what is dropped now',
          ],
          why: 'You start with what will be missed least. If that is not enough, the layer above follows. A second version helps people accept it. If you move the date or the budget, you let go of exactly what was fixed.',
        },
        {
          q: 'The law obliges a grid operator to send a report quarterly. The new system has to make it. The project is behind and wishes have to go. What do you do with the report?',
          options: [
            'It stays in, even if you have to drop other wishes for it',
            'It goes first, because nobody in the company reads it',
            'It comes later, because the first months can do without it',
            'It comes in a second version, together with the other wishes',
          ],
          answer: 'It stays in, even if you have to drop other wishes for it',
          why: 'Without that report the company breaks the law, and a later version does not make up for that. So look for wishes you can really do without. An obligation never belongs in the group that may be dropped.',
        },
      ],
      situation: {
        scene: 'At a snack maker the MES must go live before the Christmas peak; after that there is no window until March. The plan has no Coulds: everything is Must or Should. The project lead says: “We’ll cross that bridge when we come to it.”',
        ask: 'What do you raise, and what do you want agreed now?',
        model: '“I’d rather cross it now, while it’s calm. With a hard date the scope is our only lever, and right now there’s nothing to drop. I’d go through the Shoulds with the process owners and mark about a fifth as the first to go if we fall behind, with a date for a follow-up release. And I’d put that in the steering group minutes, so it’s not a surprise later.”',
        rubric: [
          'Explains why a hard date makes scope the lever',
          'Proposes marking a reserve of about 20% now',
          'Gets it agreed in the steering group, with a follow-up release',
        ],
        pushback: {
          lines: [
            '“If we mark things as droppable now, the business will think they’re not getting them at all.”',
            '“The partner promised everything fits. Why plan for failure?”',
          ],
          model: '“That’s why the follow-up release gets a date, so dropping means later, not never. And I hope the partner is right. But a reserve costs nothing if we don’t need it, and if we do need it, we decide calmly instead of in the last week before Christmas.”',
          rubric: [
            'Links droppable to a dated follow-up release',
            'Frames the reserve as cheap insurance, not distrust',
            'Points to the cost of deciding under pressure',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why a project with a hard go-live date should flex the scope, and how you prepare that before anything goes wrong.',
      terms: [
        {
          term: 'Iron triangle',
          def: 'The balance between time, cost and scope: if one is fixed, another has to give.',
        },
        {
          term: 'Scope contingency',
          def: 'A planned part of the scope, usually the Coulds, that you may drop to keep the date and budget.',
        },
        {
          term: 'Traceability matrix',
          def: 'Table that links each requirement to its process step, test script and the outcome it supports.',
        },
        {
          term: 'Follow-up release',
          def: 'A later release with its own date, budget and team, for what was dropped from the first.',
        },
      ],
    },
    {
      id: 'pm.itproject.saas',
      gist: 'For ERP and MES you mostly choose between buying and renting (SaaS), and you agree in writing who does what: supplier, implementation partner or you.',
      title: 'Build, buy or rent: SaaS and who does what',
      pre: [
        {
          q: 'A company rents a new software package for 137,000 euros a year. A consultancy still has to set it up: transfer data, connect, test and train people. That takes months. A director expects it to cost a few thousand euros. What do you say?',
          options: [
            '“Count on a few times the rent of one year.”',
            '“That is right, because the software itself is finished.”',
            '“It costs nothing extra, that is in the rent.”',
            '“Count on roughly a month of rent.”',
          ],
          answer: '“Count on a few times the rent of one year.”',
          why: 'Setting it up keeps people busy for months, from the consultancy and from your own company. A consultancy that asks 350,000 euros for it is already at more than two and a half times the yearly rent. So ask for two quotes before you choose: for the rent and for the set-up.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Build, buy or rent',
          teach: [
            'There are three ways to get a new system. Build it yourself, custom software that fits exactly but that you maintain forever. Buy a package and run it on your own servers, on-premises. Or rent it as SaaS, software as a service: you use it through the browser and the vendor runs everything.\n\nFor ERP and MES, building is rare now. The choice is mostly between buying and renting.',
          ],
          why: [
            'Whoever builds maintains the software themselves for good. Whoever buys runs the package on their own servers. Whoever rents lets the vendor take care of everything.',
          ],
          simpler: [
            'Think of housing. You have a house built, and everything fits but the upkeep is yours for good. You buy a house and look after it yourself. Or you rent: the landlord repairs the roof and you pay monthly.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'parties',
          title: 'Vendor and implementation partner',
          teach: [
            'Two parties are almost always involved. The software vendor makes the package, such as SAP, Microsoft or an MES maker. The implementation partner is a separate company that configures it for you, migrates your data, builds the interfaces and trains your people.\n\nYou often sign contracts with both. When something goes wrong, each can point at the other. So agree early who is responsible for what.',
          ],
          why: [
            'Making the package and setting it up are different work, with different skills. So often two companies do it, and when something goes wrong one can point at the other.',
          ],
          simpler: [
            'Think of solar panels. The manufacturer makes the panels, the installer puts them on the roof and connects them. If the yield disappoints, the installer points at the manufacturer and the manufacturer at the installer.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'money',
          title: 'Licence or subscription',
          teach: [
            'The money works differently. On-premises you buy a licence, the right to use the software, with a large payment up front and a yearly maintenance fee. With SaaS you pay a subscription: a fixed amount per user per month, often for three to five years, including hosting and updates.\n\nThat moves the cost from capex, an investment written off over years, to opex, operating costs in each year’s results. A finance director looks at that difference.',
          ],
          why: [
            'You buy a licence in one go and write it off over the years. You pay a subscription every year, as costs in the result. So the money shifts from investment to operating costs.',
          ],
          simpler: [
            'Think of the coffee machine at the office. If you buy the machine, you pay a lot up front and write the amount off over the years. If you take the machine on subscription, you pay every month and the supplier handles the servicing and refilling.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'plant',
          title: 'SaaS on the factory floor',
          teach: [
            'SaaS has its own points for a factory. Updates come on the vendor’s schedule, several times a year, and you test each one. The system depends on the internet connection, and a line cannot stop when it drops; an MES on the floor therefore often keeps a local part that carries on.\n\nAnd your data sits with the vendor: where, under which rules, and how do you get it back?',
          ],
          why: [
            'A line does not stop for an internet outage. So part of the system keeps running locally, and you agree in advance where the data is held and how you get it back.',
          ],
          simpler: [
            'Think of the card terminal in the staff canteen. If the internet connection drops, the terminal keeps accepting payments, stores them and sends them on later. In the same way the factory keeps a local part that carries on.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'who',
          title: 'Who does what',
          teach: [
            'What often goes wrong: the choice is made on a demo and the licence price, while setting it up costs at least as much. And nobody has written down who does what, so the first weeks are spent on “that’s not in our scope”.\n\nA sharp question at the start: “Who does what: the vendor, the partner, and us?” Put the answer in one table that all three sign.',
          ],
          why: [
            'Choosing on demo and price overlooks the setting up and the division of tasks. Tasks that nobody owns fall through the gaps between the three parties.',
          ],
          simpler: [
            'Think of the washing-up after the house party. With no agreement everybody thinks somebody else will do the glasses, and the glasses stay where they are. If a list with names hangs on the kitchen door, the task is no longer open.',
          ],
          example: {
            kind: 'worked',
            text: 'A bakery group with four bakeries chooses a SaaS ERP for 120 users.\n\nThe subscription: 120 users × €95 per user per month = €11,400 per month, so €136,800 a year. The contract runs for 3 years: €410,400.\nThe implementation partner quotes €350,000 for set-up: configuration, data migration, interfaces with oven control and label printers, testing and training.\n\nThen the project lead makes one table with three columns, vendor, partner and bakery group, and a row per task. Three rows have no owner at first: cleaning the article data, the interface with the transport planner’s system, and training the night shift. Those belong to the bakery group itself and get a name before the contract is signed.',
          },
          ask: [
            'r6',
            'r0',
          ],
        },
      ],
      said: 'What you hear from an IT manager: “It’s SaaS, so the vendor handles everything. We just log in.”',
      recall: [
        {
          q: 'A company rents software for 40 users: 100 euros per user per month. A consultancy sets the system up for a one-off 130,000 euros. What does the company pay in total in the first year?',
          options: [
            '€48,000',
            '€134,000',
            '€178,000',
            '€1,608,000',
          ],
          answer: '€178,000',
          why: 'The rent is 40 × 100 × 12 = 48,000 euros a year. With the set-up added that is 178,000 euros. From the second year on you pay only the rent. So if you look only at the rent, the first year will be a shock.',
          hint: 'What do you pay per month, and what once?',
        },
        {
          q: 'A company has bought a software package from a big supplier. It also hires a second company: the implementation partner. What does that second company mainly do?',
          hint: 'The package is finished, but does not know your company yet. What has to happen then?',
          options: [
            'Make and bring out new versions of the package',
            'Find out which package suits the company best',
            'Manage the computers the package runs on',
            'Set up the package, and train people to use it',
          ],
          answer: 'Set up the package, and train people to use it',
          why: 'The package does not know your products, customers and other systems yet. The partner arranges that, together with your people. The supplier makes new versions, and the choice has already been made here. There are often two contracts, so record who does what, or they will point at each other.',
        },
        {
          q: 'A company used to buy software: one large amount, and then use it for years on its own computers. Now it wants to rent software over the internet (SaaS). What changes about the costs?',
          options: [
            'From an amount per year to a large amount up front',
            'Nothing changes, because the software stays the same',
            'From a large amount up front to an amount per year',
            'From now on the company pays once it uses the software',
          ],
          answer: 'From a large amount up front to an amount per year',
          why: 'With buying you spend a lot up front, and after that just maintenance. With renting it starts small, but it never stops. So calculate over five years, otherwise renting always seems cheaper. Accountants call this from capex to opex.',
        },
        {
          q: 'A factory rents software that works over the internet. It tells the machines which order to make. Yet the supplier also puts a computer in the factory itself. Why?',
          options: [
            'Because a machine may not use software over the internet',
            'So that the line can keep running if the internet fails',
            'Because software on your own computer is cheaper',
            'So that operators at the machines need no screen',
          ],
          answer: 'So that the line can keep running if the internet fails',
          why: 'Without that computer the line stands still as soon as the internet falters. Now it keeps the orders and reports, and sends them on later. Do ask how long it can carry on by itself: an hour is different from a day.',
        },
        {
          kind: 'match',
          q: 'A company needs a new system and can choose from three ways. Which description goes with which way?',
          pairs: [
            [
              'Exactly what you want, but you have to maintain it yourself',
              'Have it built',
            ],
            [
              'An existing package, on computers you manage yourself',
              'Buy (on-premises)',
            ],
            [
              'An existing package over the internet; the supplier manages it',
              'Rent (SaaS)',
            ],
          ],
          why: 'If you have it built you decide most, but you also have to maintain most. With renting the supplier arranges almost everything, but also decides when something changes. Most companies buy or rent what already exists.',
        },
        {
          kind: 'all',
          q: 'A factory wants to start renting the software that controls its machines over the internet (SaaS). What does it have to watch when renting? Select all that apply.',
          options: [
            'The factory pays one large amount up front for the whole package',
            'The supplier chooses when a new version comes',
            'The machines have to keep running if the internet fails',
            'The factory has to manage the computers for the package itself',
            'The data is with the supplier, so arrange how you get it back',
          ],
          answers: [
            'The supplier chooses when a new version comes',
            'The machines have to keep running if the internet fails',
            'The data is with the supplier, so arrange how you get it back',
          ],
          why: 'You hand over the management. As a result someone else decides when something changes and where your data is, and you need the internet. A large amount up front and your own computers belong to buying.',
        },
        {
          q: 'A company introduces a new package, with a supplier and a consultancy. Two weeks after the start the consultancy says: “Train people? We do not do that.” The supplier says the same. How could the company have prevented this?',
          options: [
            'By choosing a consultancy that introduced this package before',
            'By choosing one party that supplies software and advice',
            'By recording together beforehand, per task, who does it',
            'By giving people a training before the start',
          ],
          answer: 'By recording together beforehand, per task, who does it',
          why: 'Each thought another was doing it. With a table with a row per task you see an empty box before anything is signed. A training before the start is good, but someone has to take that on too, and you do not see the next gap that way. The same goes for an experienced consultancy or one party.',
        },
      ],
      situation: {
        scene: 'A furniture maker has signed with a SaaS ERP vendor. The partner starts next month. In the kick-off the operations manager says: “It’s all in the cloud now, so IT and the partner do it. My people keep producing.”',
        ask: 'What do you say to the operations manager?',
        model: '“The vendor runs the servers, that’s true. But nobody outside this company knows your articles, your routings and your exceptions. Your planners and shift leaders have to clean the data, test their own processes and help train colleagues. I’d make one table of who does what, vendor, partner and you, and name a key user per department this month.”',
        rubric: [
          'Separates what SaaS takes over from what stays with the company',
          'Names the concrete work for his people: data, testing, training',
          'Proposes a responsibility table and named key users',
        ],
        pushback: {
          lines: [
            '“We’re paying the partner a fortune. Let them do it.”',
            '“My planners are already working overtime. I can’t spare anyone.”',
          ],
          model: '“The partner can configure, but it can’t know which of your 9,000 articles are still in use. That knowledge sits with your planners. If you can’t spare them, let’s plan backfill for those months, or move go-live. Going live with nobody from your side in the tests is the expensive option.”',
          rubric: [
            'Explains what the partner cannot know',
            'Offers backfill or a later date instead of giving in',
            'Names the cost of going live without the business',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between the software vendor and the implementation partner, and what still stays with you when you choose SaaS.',
      terms: [
        {
          term: 'SaaS',
          def: 'Software as a service: you rent complete software through the browser; the vendor runs it.',
        },
        {
          term: 'Software vendor',
          def: 'The company that makes the package and releases its updates, such as SAP or an MES maker.',
        },
        {
          term: 'Implementation partner',
          def: 'The company that configures the package for you, migrates data, builds interfaces and trains people.',
        },
        {
          term: 'Licence',
          def: 'The right to use software, usually bought with a large payment up front and a yearly maintenance fee.',
        },
        {
          term: 'Subscription',
          def: 'A fixed amount per user per month for SaaS, including hosting and updates, often for several years.',
        },
        {
          term: 'Opex',
          def: 'Operating costs that land in each year’s results, as opposed to capex, an investment written off over years.',
        },
      ],
    },
    {
      id: 'pm.itproject.selection',
      gist: 'Fix criteria and weights before you see the proposals, and have every supplier show your scenarios in a scripted demo.',
      title: 'A selection that holds',
      pre: [
        {
          q: 'A team gave two suppliers marks from 1 to 5, on price, quality and service. One ends up at 3.55 and the other at 3.65. What do you do with that difference?',
          options: [
            'Choose the supplier with 3.65, because it is clearly better',
            'Redo the comparison completely, because something is wrong',
            'Look for another supplier, because 3.65 out of 5 is too low',
            'Look further, because such a small difference says almost nothing',
          ],
          answer: 'Look further, because such a small difference says almost nothing',
          why: 'A mark from 1 to 5 is an opinion. Had one colleague given a 4 instead of a 3, the order would have been reversed. So look at where the two really differ, or ask their customers.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'From longlist to RFP',
          teach: [
            'A selection runs in steps. A longlist of eight to ten candidates from market research. An RFI, request for information: a short questionnaire to see who fits at all. A shortlist of about three. Then an RFP, request for proposal: your requirements, scenarios and contract terms, to which they respond with a proposal and a price.\n\nGrid operators must follow procurement rules for large contracts: criteria fixed and published up front, and no informal favourites.',
          ],
          why: [
            'Each step makes the group smaller and the comparison deeper. Cheap questions weed out, and the expensive work of scenarios and prices is left for the candidates that remain.',
          ],
          simpler: [
            'Think of choosing the campsite for the summer. You search the map for campsites, send a short question whether there is room, and ask the remaining campsites about the price and the conditions. You grow more critical without looking up everything.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'matrix',
          title: 'The scoring matrix',
          model: { id: 'pm.itproject.selection.matrix', after: 0 },
          teach: [
            'Agree the scoring matrix before you see the proposals: the criteria, their weights and what a 1 and a 5 mean. For example: functional fit 35%, total cost 25%, strength of the partner 20%, technology and interfaces 20%.\n\nEach vendor gets a score of 1 to 5 per criterion; multiply by the weight and add up. Fixing the weights first keeps people from steering the outcome afterwards.',
          ],
          why: [
            'Weights you choose after the scores are known take the side of the favourite without anyone noticing. Fixing them in advance makes the outcome fair, also for the party that loses.',
          ],
          simpler: [
            'Think of the jury of the talent show. The points for singing, show and originality are set in advance. If they change after the acts are done, the winner is whoever the jury happened to like.',
          ],
          ask: [
            'r2',
            'r0',
          ],
        },
        {
          id: 'demo',
          title: 'The scripted demo',
          model: { id: 'pm.itproject.selection.demo', after: 0 },
          teach: [
            'The scripted demo is the heart of it. Each vendor demonstrates your scenarios with your data, using the same script: “A batch that quality puts on hold, a rework order, a customer recall.” Not their own polished tour.\n\nKey users score live, per scenario. You soon see who really has it in the standard and who is showing slides or promising “that’s on the roadmap”.',
          ],
          why: [
            'A vendor’s own tour shows only what works well. With your scenarios and your data you see what the package itself does, and you can put the vendors side by side.',
          ],
          simpler: [
            'Think of the audition for the play. All actors perform the same text, so the director compares directly. If each actor chooses a monologue, you compare the texts and not the actors.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'reference',
          title: 'Reference visit and partner team',
          teach: [
            'Then a reference visit: you visit or call a customer of similar size and sector, preferably one that worked with the same partner. Ask: “What would you do differently? How did the first weeks after go-live go? How many change requests did you have?”\n\nThe partner’s team matters as much as the software. Ask for the names of the consultants who will actually do the work, and talk to them.',
          ],
          why: [
            'A customer who has been through the project tells what the brochure does not. And because the partner’s consultants do the work, their experience counts as much as the package.',
          ],
          simpler: [
            'Think of having the bathroom refitted. The contractor’s brochure is nice. A family that refitted the year before tells you whether the work was done on time. You also want to know who from the crew will work in your bathroom.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'pitfalls',
          title: 'What often goes wrong',
          teach: [
            'What often goes wrong: the decision is made before the process, because the IT director already has a favourite; or the weights are adjusted after the scores are in. Both make the matrix a decoration.\n\nWhen the scores are close, do not choose on the decimals. Go back to the scenarios where the vendors really differ, and to the references. A sharp question: “Did we fix the weights before we opened the proposals?”',
          ],
          why: [
            'A score with decimals looks exact, but the scores are estimates. A small difference falls within the uncertainty, so the decimals decide nothing.',
          ],
          simpler: [
            'Think of the scales at home. If you step on them again and again, the digits after the decimal point differ slightly each time. That small difference says nothing about your weight. Look instead at what clearly differs.',
          ],
          example: {
            kind: 'worked',
            text: 'A cable manufacturer compares two MES vendors on its shortlist. The weights were fixed before the proposals came in: functional fit 35%, total cost 25%, partner 20%, technology 20%.\n\nVendor A scores 4, 3, 4, 3. Weighted: 0.35 × 4 + 0.25 × 3 + 0.20 × 4 + 0.20 × 3 = 1.40 + 0.75 + 0.80 + 0.60 = 3.55.\nVendor B scores 5, 2, 3, 4. Weighted: 1.75 + 0.50 + 0.60 + 0.80 = 3.65.\n\nOn the MES shortlist, vendor B leads vendor A by 0.10. As a check, the team tries other reasonable weights: fit 30% and partner 25%. Then A scores 1.20 + 0.75 + 1.00 + 0.60 = 3.55 and B 1.50 + 0.50 + 0.75 + 0.80 = 3.55. A tie.\n\nSo the decimals do not decide. The team goes back to the demo scenario where they differed most, the recall, and calls a second reference for each.',
            split: 'On the MES shortlist',
          },
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear after a vendor demo: “Did you see that dashboard? That’s exactly what we need.”',
      recall: [
        {
          q: 'A team gives suppliers marks. How well the software fits counts for 50%, the price for 30% and the consultancy for 20%. A supplier gets a 5, a 2 and a 2. What is its final mark?',
          options: [
            '2.6',
            '3.0',
            '3.5',
            '9.0',
          ],
          answer: '3.5',
          why: '0.50 × 5 = 2.5; 0.30 × 2 = 0.6; 0.20 × 2 = 0.4. Together 3.5. The ordinary average is 3.0. Because the software itself weighs most, the 5 pulls the mark up. So look at the separate marks too.',
          hint: 'A mark that counts for 50% you include for half.',
        },
        {
          q: 'Three suppliers show their software. The first time each chose its own story, and you could not compare them. Now you ask for a “scripted demo”. What changes?',
          hint: 'What has to be the same to compare three suppliers fairly?',
          options: [
            'The three of them show the same situations from your company',
            'They get less time and show the finest parts of the software',
            'They show their own examples, at their own office',
            'They have a consultancy present the software to you',
          ],
          answer: 'The three of them show the same situations from your company',
          why: 'In a story of their own people show just what goes well. If all three have to process the same rush order, with your data, you see who can do it and who talks around it. It does cost you work beforehand to think of the situations.',
        },
        {
          q: 'A team is going to compare quotes with marks. Beforehand it agrees how heavily price, quality and service count. Why does it do that before the quotes are opened?',
          options: [
            'Because the law prescribes how heavily the price must count',
            'So that nobody can steer the outcome towards a favourite',
            'Because suppliers have to calculate their price with it',
            'So that giving marks takes less time later',
          ],
          answer: 'So that nobody can steer the outcome towards a favourite',
          why: 'Anyone who already knows the marks can keep turning the percentages until his favourite wins, sometimes without noticing it. If they are fixed beforehand, the outcome follows from what the team found important.',
        },
        {
          q: 'Before you choose a software package, you visit a company that already uses it. Which question gets you the most there?',
          options: [
            'How many users and sites do you have on the system today?',
            'Are you satisfied with the software and with the vendor?',
            'Which version of the software are you running right now?',
            'What would you do differently, and how did go-live go?',
          ],
          answer: 'What would you do differently, and how did go-live go?',
          why: 'Someone who looks back tells you about the mistakes and what it really cost. That is still of use to you. “Are you satisfied?” usually gets a polite yes, certainly if the supplier arranged the visit.',
        },
        {
          kind: 'order',
          q: 'A company is looking for a supplier for a new system. Having a full proposal made takes much time, for both sides. Put the steps in the right order.',
          items: [
            'Make a long list of possible suppliers',
            'Send them short questions to see who fits',
            'Keep the best three or four',
            'Have those make a full proposal with a price',
          ],
          why: 'You start with something that costs little: finding names and asking short questions (an RFI). Most drop out that way. Only from the few that are left do you ask for a full proposal with a price (an RFP). The other way round you read twenty thick proposals for nothing.',
        },
        {
          kind: 'all',
          q: 'A factory chooses a supplier with a table full of marks. Sometimes such a table is just for show: the outcome was in fact already fixed. How do you notice that? Select all that apply.',
          options: [
            'The team agrees beforehand how heavily the points count',
            'The IT director already has a favourite before there are marks',
            'The suppliers show the same situations with the same data',
            'After the marks someone still changes how heavily a point counts',
            'The users give their marks during the presentation',
          ],
          answers: [
            'The IT director already has a favourite before there are marks',
            'After the marks someone still changes how heavily a point counts',
          ],
          why: 'The table has to make the decision, not justify it. If the winner was already fixed or someone shifts the percentages afterwards, the marks are decoration. Agreeing beforehand and giving everyone the same task makes the choice fair.',
        },
      ],
      situation: {
        scene: 'A packaging maker is selecting a new ERP. After the first demo the IT director says: “Vendor X is the one, their screens are much nicer. Let’s skip the other two demos and save time.” The scoring matrix has not been agreed yet.',
        ask: 'What do you propose?',
        model: '“Nice screens matter for the users, so let’s keep that as a criterion. But before we choose, I’d fix the criteria and weights this week, and give all three vendors the same script with our three hardest scenarios: a quality hold, a rush order with a material shortage, and a recall. Two more demos cost two days. A wrong ERP choice costs years.”',
        rubric: [
          'Keeps the director’s point as one criterion among others',
          'Proposes fixing criteria and weights before more demos',
          'Asks for the same scripted scenarios for all vendors',
        ],
        pushback: {
          lines: [
            '“I’ve done three ERP projects. I know a good system when I see one.”',
            '“The other two are clearly weaker. Why waste their time and ours?”',
          ],
          model: '“Your experience is exactly why I’d like you to help write the scenarios. If X is the best, the scripted demo will show it in black and white, and then the board can’t question the choice. Two days now protects your decision later.”',
          rubric: [
            'Uses his experience instead of fighting it',
            'Frames the process as protection for his choice',
            'Keeps the cost of two more demos in proportion',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you set up a vendor selection, from longlist to choice, and why you fix the scoring matrix first.',
      terms: [
        {
          term: 'RFI',
          def: 'Request for information: a short questionnaire to see which vendors fit at all.',
        },
        {
          term: 'RFP',
          def: 'Request for proposal: your requirements, scenarios and terms, to which vendors respond with a proposal and a price.',
        },
        {
          term: 'Shortlist',
          def: 'The few candidates, often about three, left after the first round who get a full comparison.',
        },
        {
          term: 'Scoring matrix',
          def: 'Criteria with weights and scores of 1 to 5, agreed before the proposals are opened.',
        },
        {
          term: 'Scripted demo',
          def: 'A demo in which each vendor shows your scenarios with your data, using the same script.',
        },
        {
          term: 'Reference visit',
          def: 'Visiting or calling a similar customer of the vendor to hear how the project and go-live really went.',
        },
      ],
    },
    {
      id: 'pm.itproject.tco',
      gist: 'TCO is all costs over the lifetime, not just the licence; count your own hours when they need backfill or push out other work.',
      title: 'Total cost over five years',
      pre: [
        {
          q: 'A company compares suppliers of a new system on the price of the software. Which big cost item is then forgotten most often?',
          options: [
            'The VAT on the software and on the consultancy’s invoices',
            'The hours of your own people, and who does their work meanwhile',
            'The costs the supplier makes to win the order',
            'The costs of printing and signing the contracts',
          ],
          answer: 'The hours of your own people, and who does their work meanwhile',
          why: 'Experienced people think along, test and give training for months. Meanwhile someone has to do their ordinary work, and that costs money. No supplier puts that in its quote, so you have to think of it yourself.',
        },
      ],
      parts: [
        {
          id: 'tco',
          title: 'All costs over the lifetime',
          teach: [
            'TCO, total cost of ownership, is all the costs of a system over its life, usually compared over five years. Not just the licence or subscription.\n\nThe usual list: licences or subscription; the implementation partner; your own hours; interfaces with the MES, the scales, the label printers or the finance system; data migration; training; hosting and hardware; support and maintenance; upgrades; and at the end, the cost of leaving.',
          ],
          why: [
            'The price in the quote is only part of what the system costs. Only when you add up all cost items over five years can you compare quotes fairly.',
          ],
          simpler: [
            'Think of the printer that costs little in the shop. After that you buy ink cartridges and paper for years, and sometimes there is a repair. Anyone who looks only at the price on the sign picks the wrong printer.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'hours',
          title: 'Your own hours and backfill',
          model: { id: 'pm.itproject.tco.hours', after: 0 },
          teach: [
            'Your own hours are the most forgotten line. Key users, the experienced employees who help design, test and train, often spend a large part of their week on the project for months.\n\nIf their normal work has to be done by someone else, that is backfill: a temporary replacement or overtime, and it costs money. Count it. If you do not, the project silently takes capacity from production.',
          ],
          why: [
            'Key users do the project work next to or instead of their normal work. That work is left undone or has to be done by someone else, and that costs real money or capacity.',
          ],
          simpler: [
            'Think of the cashier who is freed for a week to test the new till. Who fills the hours at the till meanwhile? A stand-in or overtime costs money, and those costs belong to the new till, even though they are not on the supplier’s invoice.',
          ],
          example: {
            kind: 'faded',
            text: 'A metalworking company compares the five-year TCO of a SaaS ERP. Assume no price increases first.\n\nSubscription: €120,000 a year × 5 = €600,000.\nImplementation partner: €450,000.\nOwn hours: 6 key users spend 40% of their time on the project for 12 months, so 6 × 0.4 = 2.4 full-time years. Backfill costs €70,000 per full-time year: 2.4 × €70,000 = €168,000.\nInterfaces with the MES and the scales: €80,000.',
            ask: 'What is the five-year TCO, and what does a price indexation of 4% a year from year 2 add?',
            reveal: 'Without indexation: €600,000 + €450,000 + €168,000 + €80,000 = €1,298,000. With 4% a year from year 2, the subscription becomes €120,000, €124,800, €129,800, €135,000 and €140,400: about €650,000, so about €50,000 more. TCO about €1,348,000. The licence is less than half the story. Ask for a cap on indexation in the contract.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'curves',
          title: 'Cost curves and price indexation',
          teach: [
            'The cost curves differ. On-premises means a large amount up front, then maintenance, and every few years new hardware. SaaS starts lower but keeps going every year.\n\nOver five years the two are often close; over ten they can differ a lot. Check the price indexation in a SaaS contract: the yearly price increase. Without a cap, a few percent a year adds up.',
          ],
          why: [
            'A subscription runs on every year, so a yearly increase works through on the new amount each time. Without a cap every rise stacks on the previous one.',
          ],
          simpler: [
            'Think of the gym membership. If the price rises every year by a percentage of the previous price, next time you pay on a higher amount. If the terms contain a cap, the rise stays within limits.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'estimates',
          title: 'Estimates and exit costs',
          teach: [
            'Implementation estimates tend to grow. Ask the partner for a range, not one number, and keep a reserve. Ask what is not in the quote: travel, licences for test environments, the interfaces with your other systems.\n\nAnd look at exit costs: what it costs to leave, such as getting your data out, a migration to the next system, or paying out the rest of a contract.',
          ],
          why: [
            'In an estimate the unknown is still in the work, and it shows up later. So you ask for a range and keep a reserve. Leaving also costs money, because that bill comes at the end.',
          ],
          simpler: [
            'Think of having the house painted. The painter names an amount, but the bill grows if there is wood rot under the paint. So ask for a margin in advance, and ask what it costs to take the scaffolding away again.',
          ],
          ask: [
            'r4',
            'r5',
          ],
        },
        {
          id: 'experts',
          title: 'Do you count your own hours?',
          teach: [
            'Where experts differ: should you count your own employees’ hours at all, since they are paid anyway? One defensible line: count them when they need backfill or push other work aside. That is almost always the case for key users.\n\nA sharp question for every proposal: “Which costs are in this quote, and which land on us?” Put both in one five-year table.',
          ],
          why: [
            'Paid hours are not free if they push something else aside. The measure is whether the work is left undone or costs a replacement.',
          ],
          simpler: [
            'Think of the volunteers who set up the village fair. They get no pay, but if they join on a working day, their own work stands still. That costs something, even though no amount is on an invoice.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in a board meeting: “The SaaS option is €120,000 a year. That’s a lot cheaper than what we spend on the old system.”',
      recall: [
        {
          q: 'Four experienced employees work on a project for ten months, each for a quarter of their time. For their ordinary work you hire a replacement. A full-time replacement costs 5,000 euros a month. What does the replacement cost in total?',
          options: [
            '€12,500',
            '€50,000',
            '€60,000',
            '€200,000',
          ],
          answer: '€50,000',
          why: 'Four times a quarter makes one full-time job. Ten months × 5,000 euros = 50,000 euros. No quote contains this amount, so put it in your budget yourself. It is called backfill.',
          hint: 'How many full-timers are four times a quarter together?',
        },
        {
          q: 'A director compares two software packages. He looks just at the yearly price of the software itself. What had you better let him compare?',
          options: [
            'What a consultancy asks for setting up the software',
            'What the package costs per user per month',
            'What the supplier asks for help and maintenance',
            'What the package costs in total over five years or so',
          ],
          answer: 'What the package costs in total over five years or so',
          why: 'A cheap package can become expensive through setting up, training, connecting and later leaving again. So add it all up over five years or so, including the hours of your own people. That total is called the TCO, total cost of ownership.',
        },
        {
          q: 'A company rents software for five years. The quote says that the price may go up yearly, but not by how much at most. Why is that a risk?',
          options: [
            'Small rises add up to a large amount',
            'The supplier may then remove parts of the software',
            'A yearly rise is not allowed by Dutch law',
            'The number of users in the quote no longer counts',
          ],
          answer: 'Small rises add up to a large amount',
          why: 'This year’s rise comes on top of last year’s. At 4% a year, software of 120,000 euros already costs about 50,000 euros extra over five years. Switching is expensive by then, so agree a limit beforehand.',
        },
        {
          q: 'A planner works on a project for a new system two days a week for half a year. A colleague says: “That costs nothing, she is on the payroll anyway.” When do you count her hours after all?',
          options: [
            'Once the project goes over its budget',
            'Once she earns more than the other planners',
            'If her ordinary work is left lying or someone replaces her',
            'You do not, because you pay her salary without the project too',
          ],
          answer: 'If her ordinary work is left lying or someone replaces her',
          why: 'Her own planning has to be made as well. If you hire someone, you pay. If it is left lying, you pay in another way. If she really had time to spare, her hours cost nothing extra, but that is rare with experienced people.',
        },
        {
          kind: 'all',
          q: 'A company gets a quote from a consultancy for setting up a new package. Such a quote usually covers only the hours spent on the package itself. Which costs therefore often come as a surprise? Select all that apply.',
          options: [
            'The consultancy’s hours to make the design',
            'Connecting the package with your other systems',
            'The consultancy’s hours to configure the package',
            'The travel expenses of the consultants',
            'The extra copies of the package to test in',
          ],
          answers: [
            'Connecting the package with your other systems',
            'The travel expenses of the consultants',
            'The extra copies of the package to test in',
          ],
          why: 'The consultancy charges for its own work: designing and configuring. What happens around that comes later as a separate bill. So always ask for a list of what is not included, and add that up before you compare two consultancies.',
        },
        {
          kind: 'match',
          q: 'A company calculates what a new system will cost over five years. The spreadsheet has four items. What do they mean?',
          pairs: [
            [
              'Backfill',
              'Replacement for people who work on the project',
            ],
            [
              'Price indexation',
              'The price of the subscription rises yearly',
            ],
            [
              'Exit costs',
              'What it costs to leave the system again later',
            ],
            [
              'Range',
              'A lowest and a highest estimate instead of one figure',
            ],
          ],
          why: 'Replacement, price rises and leaving are often forgotten, because they are not in the quote for the software. A range makes your sum honest: at the start you know little yet, so a single figure seems more certain than it is.',
        },
      ],
      situation: {
        scene: 'At a food producer the CFO has received two ERP proposals. On one slide: SaaS €110,000 a year, on-premises €400,000 once plus €80,000 maintenance a year. He asks you: “Which is cheaper?”',
        ask: 'What do you answer?',
        model: '“On these two lines, SaaS looks cheaper over five years. But they are maybe half the costs. I’d put both options in one five-year table: the partner, our own key users and their backfill, interfaces, hardware for the on-premises option, price increases and the cost of leaving. Then the difference may be smaller, or reversed. I can have that table ready next week.”',
        rubric: [
          'Answers the question on the numbers given first',
          'Names the missing cost lines concretely',
          'Proposes one five-year table with a date',
        ],
        pushback: {
          lines: [
            '“I don’t need a study, I need a number for Thursday.”',
            '“Our own people are already on the payroll. Don’t inflate the numbers.”',
          ],
          model: '“Thursday works: I’ll give you a range instead of one number, with the three biggest unknowns named. And our people are on the payroll, true. I only count their hours where we have to hire backfill or delay other projects, and I’ll show those separately so you can decide.”',
          rubric: [
            'Meets the deadline with a range',
            'Separates paid hours from real extra cost',
            'Leaves the decision visibly with the CFO',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what TCO is, and which three costs are most often missing from an ERP comparison.',
      terms: [
        {
          term: 'TCO',
          def: 'Total cost of ownership: all costs of a system over its life, usually compared over five years.',
        },
        {
          term: 'Backfill',
          def: 'Temporary replacement or overtime to do the normal work of employees who are on the project.',
        },
        {
          term: 'Price indexation',
          def: 'The yearly price increase in a contract, often linked to inflation; ideally with a cap.',
        },
        {
          term: 'Exit costs',
          def: 'What it costs to leave a system: getting data out, migrating and paying out the rest of a contract.',
        },
      ],
    },
    {
      id: 'pm.itproject.contract',
      gist: 'Tie payments to accepted results, and set down in the contract how you get all your data back when the contract ends.',
      title: 'The contract: what you fix before signing',
      pre: [
        {
          q: 'A consultancy is going to set up a new system. It wants 40% of the money at signing, 40% when the design is there and 20% at the start. What is the biggest risk for you as the customer?',
          options: [
            'The consultancy may not be able to start the work on time',
            'The price can still rise, because there is no design yet',
            'The consultancy has no reason left to help at the start',
            'You have paid most of it before you know whether it works',
          ],
          answer: 'You have paid most of it before you know whether it works',
          why: 'A design is paper. Whether the system works you know only after testing, and by then you have paid 80%. If it goes wrong there, you have little left to press with. So pay more once something really works.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Fixed price or time and materials',
          teach: [
            'There are usually two contracts. The subscription with the software vendor, with the service level agreement on availability and support. And the implementation contract with the partner.\n\nFor the implementation, the big choice is fixed price or time and materials. A fixed price, scope and price agreed up front, puts the risk with the partner but needs a fixed scope; every change becomes a negotiation. Time and materials means paying per hour worked: flexible, but you have to steer hard yourself.',
          ],
          why: [
            'With a fixed price the partner carries the risk and so defends the scope closely. With time and materials the customer carries that risk and the work can flex.',
          ],
          simpler: [
            'Think of the taxi to the airport. If you agree a fixed amount in advance, you pay that even with a detour through traffic, but the driver does not want an extra stop. If the meter runs, you can adjust along the way, but the ride may cost more.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'milestones',
          title: 'Paying after proof',
          teach: [
            'A common middle way: time and materials up to and including the design, then a fixed price per phase once the scope is clear.\n\nLink payments to proof. A milestone payment is paid when a result is accepted, not when a date passes: after the design is approved, after the user acceptance test is signed off, at go-live, and a final part after the first weeks of support.',
          ],
          why: [
            'Whoever pays before something is proven to work has no leverage left. A payment after acceptance keeps the partner tied to the result.',
          ],
          simpler: [
            'Think of the wedding photographer. If you pay everything when booking, you only learn at the album whether the photos are good. If you pay part after the photos and the rest after the album, the photographer stays involved to the end.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'exit',
          title: 'Exit clause and lock-in',
          teach: [
            'Your data is yours. An exit clause says how you get all your data back when the contract ends: in which format, within how many days, at what cost, and how long the vendor keeps it before deleting.\n\nWithout it you risk vendor lock-in: you stay with a vendor not because it is good, but because leaving costs too much.',
          ],
          why: [
            'Anyone who cannot leave without losing the data has to stay and swallow every price rise. An exit clause makes leaving affordable and keeps the vendor sharp.',
          ],
          simpler: [
            'Think of switching phone plans. If you can take your number and your contacts along, you switch without fuss. If you have to rebuild everything, you stay with the old provider, even if it is expensive.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'gdpr',
          title: 'Personal data and security',
          teach: [
            'If the vendor processes personal data for you, such as names of employees or customers, the GDPR requires a data processing agreement: a contract on what the vendor may do with that data and how it protects it. Also ask where the data is stored.\n\nFor a grid operator, part of critical infrastructure, add security requirements and the right to audit them.',
          ],
          why: [
            'A vendor that processes personal data for you does so under your responsibility. The law therefore wants it on paper what may happen with that data.',
          ],
          simpler: [
            'Think of the dog sitter during your holiday. You hand over the key and the vet’s details. You agree in advance what the sitter may and may not do with your house and your dog, and how the key stays safe.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'watch',
          title: 'What else to watch',
          teach: [
            'Also check: the cap on price indexation; whether you can reduce the number of users, not only increase it; and what is included, such as test environments.\n\nWhere experts differ: lawyers focus on liability caps, while ERP projects mostly fail on vague scope and acceptance. Spend your time where the risk is. A sharp question before signing: “On which accepted results do we pay, and how do we leave?”',
          ],
          why: [
            'These points feed into what you pay every year, and negotiating afterwards is harder than agreeing in advance, because by then you have no alternative left.',
          ],
          simpler: [
            'Think of health insurance. You want to know what is included, whether you can scale down later and whether the premium can rise without limit. What you do not read in advance, you discover only with the bill.',
          ],
          example: {
            kind: 'faded',
            text: 'A food producer is about to sign a fixed-price implementation contract of €450,000. The partner proposes: 40% at signing, 40% after the design, 20% at go-live.\n\nStep 1: you note that €360,000 would be paid before a single test.\nStep 2: you propose a new plan, each payment after an accepted result: 10% at signing (€45,000), 20% when the design is approved (€90,000), 30% after the user acceptance test is signed off (€135,000), 25% at go-live (€112,500).',
            ask: 'What is the last part, how much is it, and on what condition is it paid?',
            reveal: 'The last 15%, €67,500, is paid after hypercare, the extra support in the first weeks after go-live, has ended on agreed criteria: for example no open priority-1 tickets for two weeks and the first month-end close done in the new system. That keeps the partner’s best people on site until the system is stable. Check: 10 + 20 + 30 + 25 + 15 = 100%.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear from a partner’s account manager: “This is our standard contract. All our customers sign it as it is.”',
      recall: [
        {
          q: 'A small consultancy designs your new system. The contract says: pay 30% on 1 June, because the design is finished then. Another client got its design on time, but half done. What do you turn that agreement into?',
          options: [
            'Pay half on 1 June, and the rest a month later',
            'Pay the 30% when you have approved the design',
            'Pay the 30% when the design has been handed in',
            'Pay the 30% when the system is in use later on',
          ],
          answer: 'Pay the 30% when you have approved the design',
          why: 'A date or a handover says nothing about the quality. With your approval as the condition, the consultancy itself gains by finishing it well. Waiting until the system runs gives you certainty, but then a small firm works for months without money. Keep a last part for that.',
        },
        {
          q: 'A company has a system built for one fixed amount. That gives certainty. What is the biggest drawback of such an agreement?',
          options: [
            'You have to negotiate again about a new wish',
            'You pay extra yourself if the work takes longer than planned',
            'The builder may stop the work without a reason',
            'You are not allowed to make such an agreement for software',
          ],
          answer: 'You have to negotiate again about a new wish',
          why: 'The builder pays when it takes longer, so it does what is written and nothing more. If you think of something else halfway, a new price and a discussion follow. When paying per hour that risk lies with you.',
        },
        {
          lintOk: 'Opzeggen is een echte contractafspraak bij overstappen; het levert de gegevens niet.',
          q: 'A company will rent planning software. If it switches in three years, the planning cannot stand still for a week. The salesman says: “The data stay yours, that is in the contract.” What else must be in it?',
          options: [
            'At what notice and with what penalty it can cancel',
            'In which country and how securely they are kept',
            'Within how many days and in what form it gets them',
            'For how many years and at what place they are kept',
          ],
          answer: 'Within how many days and in what form it gets them',
          why: 'Being the owner does not mean that you have them. Without this agreement you may get them after months, in a form the new system cannot read. Cancelling easily is needed too, but then you stand outside without data. This is called an exit clause; fix the price as well.',
        },
        {
          q: 'A company rents three packages over the internet. In which case does the privacy law (GDPR) require an extra contract with the supplier, a data processing agreement?',
          options: [
            'For a package with a contract of more than a year',
            'For a package that holds employees’ names and absence',
            'For a package from a supplier outside Europe',
            'For a package in which the company keeps its drawings',
          ],
          answer: 'For a package that holds employees’ names and absence',
          why: 'Names and absence are about people, and the supplier stores them for you. Such a contract says what it may do with them, how it secures them and what happens if they leak. Where the computers are or how big you are does not matter.',
        },
        {
          kind: 'all',
          q: 'A company is going to rent software and pays per user. It is still negotiating the contract. Which agreements protect the company against costs that turn out higher later? Select all that apply.',
          options: [
            'The price may rise yearly by an agreed percentage at most',
            'The number of users may not go down after the start',
            'The number of users may also go down, and then the price drops',
            'It says which test versions are included in the price',
            'The supplier may set the price itself yearly',
          ],
          answers: [
            'The price may rise yearly by an agreed percentage at most',
            'The number of users may also go down, and then the price drops',
            'It says which test versions are included in the price',
          ],
          why: 'If people leave, you want to pay less. If the price rises, you want to know how far. And if you have to pay separately later to be able to test, that is a surprise. Ask now, because after signing you have less of a say.',
        },
        {
          kind: 'match',
          q: 'A company has a system built and makes agreements with the builder. The contract contains four terms. What do they mean?',
          pairs: [
            [
              'Fixed price',
              'One amount for it all; if it takes longer, the builder pays for that',
            ],
            [
              'Time and materials',
              'You pay the hours that were worked, so keep a close eye yourself',
            ],
            [
              'Milestone payment',
              'You pay a part as soon as you have approved a result',
            ],
            [
              'Exit clause',
              'How you get your data back when the contract stops',
            ],
          ],
          why: 'With a fixed price the builder pays when things go wrong, with time and materials you do. A milestone payment keeps the builder sharp, because there is money only when something has been approved. You need the exit clause on the day you part ways.',
        },
      ],
      situation: {
        scene: 'A grid operator is about to sign a SaaS contract for its new asset management system. The draft has no exit clause and no data processing agreement. The purchasing manager says: “Legal looked at the liability. Let’s sign, the vendor wants it done this quarter.”',
        ask: 'What do you raise before signing?',
        model: '“The liability is covered, good. Two things are missing that bite later. An exit clause: how we get all our asset data back, in what format and how fast, if we ever leave. And a data processing agreement, because the system holds names of our technicians. And for critical infrastructure I’d add our security requirements and an audit right. The vendor’s quarter is their deadline, not ours.”',
        rubric: [
          'Acknowledges what has been done before naming the gaps',
          'Names the exit clause and the data processing agreement concretely',
          'Adds the security point for critical infrastructure',
        ],
        pushback: {
          lines: [
            '“If we reopen the contract now, we lose the discount they offered.”',
            '“They’re a big vendor. They won’t run off with our data.”',
          ],
          model: '“Let’s ask them: most big vendors have a standard exit annex and processing agreement ready, so it may take days, not months. And I hope they never run off with anything. The clause is for the day we want to leave, or they’re taken over. A discount is worth little if leaving costs us a year.”',
          rubric: [
            'Shows the fix may be quick and standard',
            'Explains the clause is for normal events, not distrust',
            'Weighs the discount against the cost of leaving',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what you fix in an ERP or SaaS contract before signing: payments, data and leaving.',
      terms: [
        {
          term: 'Time and materials',
          def: 'Contract in which you pay per hour worked; flexible, but you have to steer the work yourself.',
        },
        {
          term: 'Milestone payment',
          def: 'A payment made when a result is accepted, not when a date passes.',
        },
        {
          term: 'Exit clause',
          def: 'Part of a contract that says how you get your data back when it ends: format, time, cost and deletion.',
        },
        {
          term: 'Vendor lock-in',
          def: 'Being stuck with a vendor because leaving costs too much, not because it is the best.',
        },
        {
          term: 'Data processing agreement',
          def: 'Contract required by the GDPR when a vendor processes personal data for you.',
        },
      ],
    },
    {
      id: 'pm.itproject.rollout',
      gist: 'A rollout is big bang or phased: phased costs extra but shrinks the risk per step; never go live in your peak season.',
      title: 'How an implementation runs: big bang or phased',
      pre: [
        {
          q: 'A group with three dairy plants gets a new system that controls production. It starts in one plant, and the others follow later. What is the biggest advantage?',
          options: [
            'A fault hits less production, and the other two learn from it',
            'It is cheaper than having the three plants start together',
            'The supplier gives a discount to the plant that starts',
            'The old system can be switched off sooner in the three plants',
          ],
          answer: 'A fault hits less production, and the other two learn from it',
          why: 'If it goes wrong, two plants are simply running. And what failed in the first you solve before the rest begins. It is not cheaper: the project takes longer and you have two systems for a while.',
        },
      ],
      parts: [
        {
          id: 'phases',
          title: 'ERP, MES and the phases',
          teach: [
            'An ERP is the business system for orders, purchasing, stock and costs, such as SAP. An MES is the system on the floor that runs orders per line and records what is made, used and scrapped.\n\nIntroducing one runs in phases. SAP’s method, SAP Activate, calls the core phases prepare, explore, realize, deploy and run: get ready, compare the standard with your process, build and test, switch over, and keep it running. Every vendor uses other names; the order is the same.',
          ],
          why: [
            'An ERP and an MES do different work and affect different people, but every implementation follows the same order from preparing to running. The names differ per vendor, the order does not.',
          ],
          simpler: [
            'Think of laying out the vegetable garden. You prepare the soil, lay the beds next to the plan of your garden, sow and plant, let the harvest begin and keep the garden going afterwards. What the beds are called does not matter; the order stays the same.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'golive',
          title: 'The go-live day',
          teach: [
            'Go-live is the day the new system becomes the official one: from then on new orders, stock movements and confirmations go only into the new system. The old one, the legacy system, is no longer used for new work.\n\nEverything in the project points at that day. That is why the date is chosen carefully.',
          ],
          why: [
            'As long as the old and the new system both accept new orders, nobody knows which stock is right. That is why there is a day on which the old system stops for new work.',
          ],
          simpler: [
            'Think of the new bank card. From the day on the letter, the old card no longer works for payments. If the old card and the new card kept working together, nobody would know which balance is right.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'bang',
          title: 'Big bang or phased',
          teach: [
            'There are two ways to go live. Big bang: all sites and departments switch on the same day. The advantage: one switchover, and no temporary links between old and new. The drawback: everything is at risk at once.\n\nA phased rollout goes per site, per line or per module. It often starts with a pilot: one site or line that goes first, so you learn before the rest follows.',
          ],
          why: [
            'With a big bang there is one changeover and so one moment of risk, but for everything at once. A phased implementation spreads the risk, but keeps old and new side by side for longer.',
          ],
          simpler: [
            'Think of replacing the computers at school. All classrooms over the weekend is quick, but if something fails, the whole school has no lessons. Classroom by classroom takes longer and needs temporary links, but you learn from the classrooms that are already done.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'mes',
          title: 'MES per line, ERP per site',
          teach: [
            'In factories, an MES is often rolled out per line or per plant. An ERP covers finance and stock for a whole company or site, so it usually switches a whole site at once.\n\nPhased costs extra: temporary interfaces between old and new systems, and a longer project. That is the price of a smaller risk per step.',
          ],
          why: [
            'An MES controls a line and can switch line by line. An ERP ties together the finance and stock of the whole site, so it often goes at once. Phasing costs extra: temporary links and a longer project.',
          ],
          simpler: [
            'Think of the traffic lights in the town. You replace the installation junction by junction, like an MES per line. The central control for the whole town centre switches all at once, like an ERP for the site.',
          ],
          example: {
            kind: 'worked',
            text: 'A dairy group is introducing a new MES at three plants. Plant A makes 20% of the volume, B 35% and C 45%. December is the peak, with the Christmas desserts.\n\nOption 1, big bang: all three plants switch over in one weekend in October. If it goes wrong, 100% of production is at risk, two months before the peak.\nOption 2 for the three dairy plants, phased: A as the pilot in March, B in June, C in September. A temporary interface keeps B and C linked to the old system for a few months; the partner quotes €40,000 for it, and the project runs six months longer.\n\nThe group chooses option 2. If the pilot goes wrong, 20% of the volume is at risk instead of 100%, and the lessons from A make B and C smoother. C, the biggest, goes live in September, with three months to settle before December.',
            split: 'Option 2 for',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'timing',
          title: 'Timing: not in peak season',
          model: { id: 'pm.itproject.rollout.timing', after: 0 },
          teach: [
            'Timing matters as much as the approach. In 1999 the American chocolate maker Hershey went live with a new ERP in July, and according to CIO magazine its order problems in the Halloween season meant it could not deliver about 100 million dollars of orders.\n\nThe lesson: never go live in your peak season. A sharp question: “What is our quietest month, and is go-live planned there?”',
          ],
          why: [
            'In peak season there is no room to fix problems, and every missed order costs revenue you do not win back. A quiet month gives time to stabilise.',
          ],
          simpler: [
            'Think of the ice-cream parlour. In January you can calmly try out the new till. If you swap the till on a hot Saturday in July, the queue stretches outside and every mistake costs customers.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear from a plant manager: “Just switch it all on in one go. Then the pain is over in a week.”',
      recall: [
        {
          q: 'In a wholesale company an order passes sales, stock and purchasing within an hour. A new system is coming. Do you have the three departments switch at the same time or one after another? Which reasoning is right?',
          options: [
            'One after another, because then a department can calmly solve its faults',
            'One after another, because purchasing notices nothing while sales goes first',
            'Together, because one weekend is the safest way to switch',
            'Together, because otherwise an order jumps between two systems',
          ],
          answer: 'Together, because otherwise an order jumps between two systems',
          why: 'If just sales switches, each order has to go from the new system to the old and back again. Someone has to build that or retype it. Switching together (big bang) prevents that, but more is at stake that day, so practise it well.',
          hint: 'Where does an order go if one department has already switched?',
        },
        {
          q: 'A factory builds and tests a new system for months, while it works with the old one. On 1 March is the go-live. What happens that day?',
          hint: 'What really counts from that moment?',
          options: [
            'The supplier delivers the software and the licences',
            'The users start testing in the new system',
            'The contract for the new system is signed',
            'The real work goes through the new system from now on',
          ],
          answer: 'The real work goes through the new system from now on',
          why: 'From then on what is in the new system counts: orders, stock, invoices. A mistake is no longer practice. That is why extra people stand ready to help that day. The old system can still be read for a while.',
        },
        {
          q: 'A company with five sites introduces a new system, site by site. That way it learns from the first. What is the biggest drawback of that approach?',
          options: [
            'Something goes wrong in the whole company on one day',
            'It takes longer, and old and new must be connected',
            'The last sites no longer get any training',
            'The supplier charges a new licence per site',
          ],
          answer: 'It takes longer, and old and new must be connected',
          why: 'For a month or longer one site works in the new system and another in the old. Stock and orders have to go back and forth between them. Building and maintaining that is the price you pay for less risk.',
        },
        {
          q: 'Chocolate maker Hershey switched to new systems in 1999, just when the orders for Halloween came in. Much went wrong and the company could not deliver orders worth about 100 million dollars. What do you learn from this?',
          options: [
            'Switch on a Monday morning, then people are present',
            'Switch in one go, then the pain is shortest',
            'Do not switch in the period when you are busiest',
            'Do not switch with orders and stock in one system',
          ],
          answer: 'Do not switch in the period when you are busiest',
          why: 'With a new system the work goes more slowly in the first weeks, even if it was tested well. In a quiet month you can absorb that. In your busiest weeks you cannot, and that is when a missed order costs most.',
        },
        {
          kind: 'match',
          q: 'A factory introduces two systems with software from SAP. The project plan uses four names: two for the systems, two for phases. What do they mean?',
          pairs: [
            [
              'Orders, purchasing, stock and costs of the whole company',
              'ERP, a system',
            ],
            [
              'Which order is running on which line now',
              'MES, a system',
            ],
            [
              'Seeing whether the package suits how you work',
              'Explore, a phase',
            ],
            [
              'Configuring, building and testing the system',
              'Realize, a phase',
            ],
          ],
          why: 'ERP is about the whole company and about money, MES about what happens on the line today. First you look where the package fits and where not, and only then do you build. The other way round you build things the package already had.',
        },
        {
          kind: 'all',
          q: 'A company with three sites wants to switch to a new system with everything in one weekend: a big bang. What belongs to that? Select all that apply.',
          options: [
            'The three sites switch on the same day',
            'The first site learns, and the others use those lessons',
            'You need not connect old and new temporarily',
            'The project takes longer than when switching step by step',
            'If something goes wrong, the whole company is affected',
          ],
          answers: [
            'The three sites switch on the same day',
            'You need not connect old and new temporarily',
            'If something goes wrong, the whole company is affected',
          ],
          why: 'After that weekend the old system is gone, so nothing has to run between old and new. On the other hand, a fault strikes everywhere at once. Learning from a first site is no longer possible, so practise the weekend beforehand.',
        },
      ],
      situation: {
        scene: 'A plastics processor with two sites is planning its ERP go-live for 1 November, because the budget year ends then. Sales tells you in passing that November and December are the busiest months, with half the yearly orders for the garden season.',
        ask: 'What do you raise, and with whom?',
        model: '“I’d raise it with the sponsor this week, before the plan is fixed. Going live in the two busiest months means every start-up problem hits half our yearly orders. I’d look at two options: go live in late August, so we have two quiet months to settle, or go live in January after the peak. The budget year is a finance question; a lost order season is not.”',
        rubric: [
          'Takes it to the sponsor early',
          'Explains the risk in orders, not in IT terms',
          'Offers two concrete alternative dates',
        ],
        pushback: {
          lines: [
            '“The budget is for this year. If we go live in January, we lose the money.”',
            '“The partner says the system will be stable from day one.”',
          ],
          model: '“Then August is the option: it stays in this budget year. And I hope the partner is right, but nearly every go-live has a few rough weeks. I’d rather have those in September than in November, when every lost order hurts twice.”',
          rubric: [
            'Finds the option that respects the budget constraint',
            'Treats the stable-from-day-one claim with realism, not cynicism',
            'Keeps the focus on the cost of problems in the peak',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between a big bang and a phased rollout, and why the go-live date matters so much.',
      terms: [
        {
          term: 'Go-live',
          def: 'The day the new system becomes the official one: from then on new work goes only into it.',
        },
        {
          term: 'Legacy system',
          def: 'The old system that the new one replaces.',
        },
        {
          term: 'Big bang',
          def: 'All sites and departments switch to the new system on the same day.',
        },
        {
          term: 'Phased rollout',
          def: 'Going live step by step: per site, per line or per module.',
        },
        {
          term: 'Pilot',
          def: 'The first site or line that goes live, so you learn before the rest follows.',
        },
      ],
    },
    {
      id: 'pm.itproject.migration',
      gist: 'Clean data before you move it, practise with trial migrations, and let the business sign for the reconciliation of old and new.',
      title: 'Data migration: moving, cleaning and counting',
      pre: [
        {
          q: 'As a trial a company transfers 9,950 items to a new system. The system refuses 79, for instance because a weight is missing. What do you do?',
          options: [
            'Leave it like that, because more than 99% did go well',
            'Type them in by hand in the weekend of the start',
            'Leave them out of the new system and see later who misses them',
            'Have them repaired per cause by whoever manages the data',
          ],
          answer: 'Have them repaired per cause by whoever manages the data',
          why: 'A refused item may have stock or a running order, and those will then be wrong. Solve the cause, and often dozens disappear at once. Whoever manages the data knows what should have been there. A trial is there to notice that in time.',
        },
      ],
      parts: [
        {
          id: 'data',
          title: 'Master data and open items',
          teach: [
            'Data migration is moving data from the old system into the new one. There are two kinds. Master data is the fixed information that many orders use: articles, bills of materials, routings, customers, suppliers. Open items are what is in progress on the day of go-live: open orders, stock, unpaid invoices.\n\nHistory, such as orders from past years, is usually not migrated. It stays readable in the old system or in an archive.',
          ],
          why: [
            'Master data are the fixed data every order leans on, open items are what is still running on go-live day. The history can stay in the old system, because it no longer changes.',
          ],
          simpler: [
            'Think of the new calendar app. You take the contacts along and the appointments of the coming weeks. The appointments of years ago stay in the old app or in the archive.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'cleanse',
          title: 'Cleanse first, by the business',
          teach: [
            'Before you move data, you clean it. Data cleansing means removing duplicates, articles nobody has used for years, wrong units and empty fields. Rubbish in the old system becomes rubbish in the new one. A migration is a removal van, not a washing machine.\n\nCleaning is work for the business, the people who own the data, such as purchasing for suppliers and engineering for bills of materials. IT can show what is wrong, but cannot know which of two near-identical articles is the real one.',
          ],
          why: [
            'What is messy in the old system becomes messy in the new one. Only people who know the work can see which of two almost identical items is the real one, so the business has to cleanse.',
          ],
          simpler: [
            'Think of the wardrobe before a move. Only you know which jumper you still wear and which almost identical jumper can go. Somebody else can count empty hangers, but cannot choose.',
          ],
          ask: [
            'r5',
            'r2',
          ],
        },
        {
          id: 'etl',
          title: 'Extract, transform, load, practise',
          teach: [
            'The migration itself runs in three steps: extract the data from the old system, transform it into the new structure, and load it into the new system.\n\nYou rehearse that several times in a mock migration: a trial run into a test environment. Each trial is cleaner and faster than the last. The last trial is timed exactly, because that time goes into the go-live weekend plan.',
          ],
          why: [
            'Each trial migration shows what goes wrong before it really counts. The final trial is timed, so that the duration in the go-live weekend plan is right.',
          ],
          simpler: [
            'Think of moving the photos from the old to the new computer. You fetch the folder, convert the files to the new format and place them. With a trial folder you see what goes wrong and how long it takes.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'sign',
          title: 'Reconciliation and sign-off',
          teach: [
            'After every load comes reconciliation: comparing the numbers in the old and new systems and explaining every difference. How many articles went out, how many came in, how many were rejected and why? Does the stock value in euros match? Do the quantities per warehouse match?\n\nThe business signs off on the result, not IT. A finance controller signs for the stock value, a planner for the open orders.',
          ],
          why: [
            'Only the numbers of old and new side by side prove that the data arrived correctly. The business signs, because only the business knows whether the stock value and the open orders are right.',
          ],
          simpler: [
            'Think of the inventory list when handing over a holiday cottage. You count together what is in the cupboard and compare it with the list; every difference gets an explanation. The owner signs for the list.',
          ],
          example: {
            kind: 'worked',
            text: 'A metal parts maker is moving to a new ERP. This is the second mock migration.\n\nCleaning: the old system has 12,480 articles. 2,530 have not been used for five years and go to the archive. So 9,950 should be migrated.\nLoad: 9,871 arrive. 9,950 − 9,871 = 79 rejected. The cause: 52 have no unit of measure, 27 have a drawing number that already exists.\nStock value: the old system says €4,212,000, the new one €4,198,500. The difference is €13,500, 0.32%. It turns out to be exactly the stock of the 79 rejected articles.\n\nAction after the second mock migration: engineering fixes the 27 duplicate drawing numbers, purchasing fills in the 52 missing units, each with a date before the third mock migration. The target for that trial: 0 rejected and a stock difference of €0, signed off by the controller.',
            split: 'Action after the second',
          },
          ask: [
            'r3',
            'r0',
          ],
        },
        {
          id: 'late',
          title: 'What often goes wrong',
          teach: [
            'What often goes wrong: the migration starts late, and the cleaning only starts at the third trial, a few weeks before go-live. Then there is no time left, and dirty data goes live “to be fixed later”.\n\nA sharp question at every project meeting: “How many records failed in the last mock migration, and who owns fixing them?”',
          ],
          why: [
            'Cleansing takes time because people must judge every line. If it starts late, there is no time left at the trial before go-live and dirty data goes live.',
          ],
          simpler: [
            'Think of exam week. Anyone who starts studying only the evening before has no time left for the hard material. That is how dirty data goes live: the cleansing started too late.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear from a project lead: “We’ll migrate everything and clean it up in the new system. That’s much easier.”',
      recall: [
        {
          q: 'A company with five warehouses transferred its stock to a new system as a trial. The total number and the total value match the old one. What else do you check?',
          options: [
            'Whether the total is right again on a second transfer',
            'Whether the number is also right in the separate warehouses',
            'Whether the orders from years ago have come across',
            'Whether the transfer per warehouse is fast enough',
          ],
          answer: 'Whether the number is also right in the separate warehouses',
          why: 'If there are a hundred too many in one warehouse and a hundred too few in another, the total is simply right. On Monday someone will then stand in front of an empty shelf. So look one level deeper than the total.',
        },
        {
          q: 'Master data is the basic information that stays the same for a long time and is used by many orders. Which of these belongs to it?',
          options: [
            'The list of parts that make up a product',
            'An order from a customer for next week',
            'The stock on a pallet in the warehouse',
            'An invoice for an order delivered last week',
          ],
          answer: 'The list of parts that make up a product',
          why: 'The list of parts of a product stays the same for years, and each order reads from it. An order, a pallet or an invoice is there once and keeps changing. So a mistake in master data works through in what comes after.',
        },
        {
          lintOk: 'Clients often expect the partner to clean the data; the partner cannot know which items are right.',
          q: 'A company is moving to a new system. The old one contains “bolt M8” and “bolt M8 new”. One of the two has to go. Who can best say which one?',
          options: [
            'IT, because it sees which of the two was used last',
            'The consultancy, because it sets up the new system',
            'Engineering, because it puts the bolts in the designs',
            'The project manager, because he guards the schedule',
          ],
          answer: 'Engineering, because it puts the bolts in the designs',
          why: 'Engineering knows which bolt is really in the products. IT can show what looks double and when it was used, and that helps, but the last one used may also be the wrong one. With thousands of items this takes weeks, so start in time.',
        },
        {
          q: 'A company has transferred its data to a new system. Before anyone works with it, the reconciliation follows. What does the company do then?',
          hint: 'What would make you trust the new figures?',
          options: [
            'Transfer the data once more, to be sure',
            'Compare counts in old and new, and look into differences',
            'Delete the data that was refused, so that the count is right',
            'Have the supplier sign that the transfer succeeded',
          ],
          answer: 'Compare counts in old and new, and look into differences',
          why: 'The system also says “successful” if a hundred orders are missing. You see that only when you put old and new side by side. The departments sign themselves, because they have to trust those figures on Monday.',
        },
        {
          kind: 'order',
          q: 'A company transfers the data from its old system to a new system, which stores them differently. Put the steps in the right order.',
          items: [
            'Take the data out of the old system',
            'Adapt the data to the new system',
            'Put the data into the new system',
          ],
          why: 'You can change something only when you have taken it out. And you have to change it before it goes in, because the new system refuses what does not fit its boxes. That is why you find most errors in the middle step.',
        },
        {
          kind: 'all',
          q: 'A maker of metal parts is moving to a new system. He takes along just what he needs to carry on working on Monday. What belongs to that? Select all that apply.',
          options: [
            'The orders from years ago',
            'The items that are still in use',
            'The parts lists and the operations per product',
            'The items nobody has used for years',
            'The orders that have not been delivered yet',
          ],
          answers: [
            'The items that are still in use',
            'The parts lists and the operations per product',
            'The orders that have not been delivered yet',
          ],
          why: 'What you take along you have to clean and check. So old orders and forgotten items cost work, while nobody misses them on Monday. Keep them in an archive, and you can still look them up.',
        },
        {
          q: 'A company switches to a new system in a few weeks. Only now do the departments start correcting errors in their old data. What usually happens?',
          options: [
            'The supplier corrects the errors during the transfer',
            'The errors move to the new system and stay there',
            'The new system repairs the errors itself when reading them in',
            'The departments calmly finish it in the last week',
          ],
          answer: 'The errors move to the new system and stay there',
          why: 'Going through thousands of lines takes weeks. The date is fixed, so the errors come along, with the promise that someone will solve it later. By then people are all busy with the new system and it is left lying. So start months earlier.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the migration of 180,000 assets, such as cables, joints and substations, to a new system is behind. The second mock migration rejected 6,000 records. The data owner in asset management says: “We don’t have time for that. IT can fix it.”',
        ask: 'What do you say, and what do you propose?',
        model: '“I understand, your team is full. But IT can’t know which of two joints in the database is the one in the ground. I’d sort the 6,000 by cause; usually three or four causes explain most of them, and some can be fixed in bulk. Then we agree with your team a number per week and a date before the third mock migration. If that doesn’t fit, it goes to the steering group as a risk to go-live.”',
        rubric: [
          'Explains why only the data owner can decide what is correct',
          'Proposes sorting by cause to make the work smaller',
          'Sets a weekly target and escalates if it does not fit',
        ],
        pushback: {
          lines: [
            '“We can fix the data after go-live, when things are quieter.”',
            '“6,000 out of 180,000 is only 3%. That’s fine.”',
          ],
          model: '“After go-live is never quieter; that’s when the first problems arrive. And 3% sounds small, but a technician sent to a joint that’s on the wrong street is a lost day, and those records won’t be in the new system at all. Let’s at least fix the ones with open work orders before go-live.”',
          rubric: [
            'Counters the “after go-live” idea with reality',
            'Translates the 3% into work on the street',
            'Offers a smaller first step: records with open work',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what data migration involves, from cleaning to reconciliation, and who has to do the work.',
      terms: [
        {
          term: 'Data migration',
          def: 'Moving data from the old system into the new one: master data and open items.',
        },
        {
          term: 'Master data',
          def: 'Fixed information that many orders use, such as articles, bills of materials, routings and customers.',
        },
        {
          term: 'Data cleansing',
          def: 'Removing duplicates, unused records, wrong units and empty fields before the migration.',
        },
        {
          term: 'Mock migration',
          def: 'A trial run of the migration into a test environment; the last one is timed for the go-live plan.',
        },
        {
          term: 'Reconciliation',
          def: 'Comparing the numbers in old and new systems and explaining every difference.',
        },
      ],
    },
    {
      id: 'pm.itproject.cutover',
      gist: 'Practise the cutover weekend in a dress rehearsal; let a named person decide at the go/no-go on criteria agreed in advance.',
      title: 'The cutover weekend',
      pre: [
        {
          q: 'A company switches to a new system in a weekend. Going back to the old one takes 10 hours. On Monday at 06:00 the first shift starts. Why does it agree a time beforehand after which going back is no longer possible?',
          options: [
            'Starting later means being too late on Monday',
            'The supplier charges a higher rate after that time',
            'The law prescribes such a time for a switch',
            'The people of the project go home at that time',
          ],
          answer: 'Starting later means being too late on Monday',
          why: 'If you decide on Sunday at 23:00 to go back, the shift on Monday faces a system that does not work yet. At night and under pressure you tend to put off such a decision. A time put on paper beforehand prevents that.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'Cutover, plan and freeze',
          teach: [
            'The cutover is the planned switch from the old system to the new one: stop the old, move the last data, start the new. It usually happens over a weekend or a planned shutdown.\n\nThe cutover plan is the hour-by-hour script for it: every task with an owner, a start time, a duration and a check. Often 200 to 400 lines. Nothing in it is improvised.',
            'It starts with a freeze: from a fixed moment, for example Friday 18:00, nobody enters anything new in the old system. Last orders, last goods movements, then a final stock count.\n\nIf production carries on during the weekend, it is recorded on paper and entered into the new system afterwards. Weeks before, there is also a freeze on settings, so nobody changes the configuration at the last moment.',
          ],
          why: [
            'A weekend has few hours, and a task in the wrong order costs many. So every task, with owner, start time, duration and check, stands in a script.',
            'During counting and moving the data must not change. The freeze keeps the old system still, so that the total stays right.',
          ],
          simpler: [
            'Think of the feed station along the cycling race. Each helper has a task and a place in advance, and the rider must not stand still. None of it is invented on the spot.',
            'Think of the yearly stocktake in the DIY store. While counting goes on, nothing leaves the shelves. Otherwise the total no longer matches as soon as you finish.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'gono',
          title: 'The go/no-go',
          teach: [
            'At fixed points there is a go/no-go: the decision to go ahead or stop, against criteria agreed in advance. For example: the reconciliation of stock and open orders is within tolerance, the key interfaces work, there are no open blocking defects, the key users are ready.\n\nA named person decides, usually the sponsor or plant manager. Not the partner, who has an interest in going ahead.',
          ],
          why: [
            'A decision against criteria agreed in advance cannot be swayed by the mood on the night itself. Whoever has an interest in going on advises but does not decide.',
          ],
          simpler: [
            'Think of the referee at the match that is on the edge because of rain. The rules for calling it off are fixed in advance, and the referee decides, not the teams. That keeps the decision fair.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'ponr',
          title: 'The point of no return',
          teach: [
            'The rollback point, also called the point of no return, is the last moment you can go back to the old system without losing work. Before it, a rollback plan is ready. After it, problems are fixed in the new system, because going back would cost more.\n\nPlace it so that a restore would still be finished well before the first shift. Rehearse the whole weekend once in a dress rehearsal: a full trial of the cutover, with a stopwatch.',
          ],
          why: [
            'Restoring takes hours and new work is lost then. From the point where that can no longer be done in time, repairing forward is cheaper than going back.',
          ],
          simpler: [
            'Think of canoeing on the river. Above the rapids you can still paddle back against the current, but not after the bend. Then you make the best of the current and keep steering.',
          ],
          example: {
            kind: 'faded',
            text: 'A snack maker switches to a new ERP and MES over one weekend. The cutover plan, timed in the dress rehearsal:\n\nFriday 18:00 freeze in the old system. 18:00–21:00 final stock count. 21:00–06:00 migration of open orders and stock (7.5 hours in the dress rehearsal, plus a 20% margin: 9 hours). Saturday 06:00–12:00 reconciliation. Saturday 12:00 go/no-go 1. Saturday 12:00–20:00 interfaces on, test orders, test labels. Saturday 20:00 to Sunday 08:00 key users run the main scenarios and the team fixes defects. Sunday 08:00 go/no-go 2, which is also the rollback point: restoring the old system takes 10 hours. Monday 06:00 first shift on the new system.\n\nAt 11:30 on the cutover Saturday, half an hour before go/no-go 1: the stock difference is 0.2%, within the agreed tolerance of 0.5%. But the interface with the checkweighers fails. Later in the plan: Sunday 08:00 go/no-go 2, the rollback point (restoring takes 10 hours), and Monday 06:00 the first shift.',
            split: 'At 11:30 on the cutover',
            ask: 'What do you advise at go/no-go 1, and what has to be true by Sunday 08:00?',
            reveal: 'Go, with a condition. The checkweigher interface is only needed from Monday 06:00, so there is a window until Sunday 08:00 to fix it. By then it must work, or a manual workaround must be tested: operators enter weights by hand, checked by a second person. If neither is true at 08:00, it is no-go: the old system is restored by about 18:00 on Sunday, well before Monday’s first shift. The decision, with the reason, goes in the cutover log.',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'clock',
          title: 'The Monday morning clock',
          model: { id: 'pm.itproject.cutover.clock', after: 0 },
          teach: [
            'In a factory the clock is set by Monday morning: the first shift needs orders, labels and the scales at 06:00. Work back from that time.\n\nWhat often goes wrong: no dress rehearsal, so the data load takes far longer than planned, and the go/no-go turns into “we’re too far in to stop now”. A sharp question: “If the go/no-go on Saturday says no, what do the lines do on Monday?”',
          ],
          why: [
            'In the factory the clock of the first shift decides what is possible. Counting back from Monday 06:00 shows how much time restoring may take.',
          ],
          simpler: [
            'Think of the school bus that leaves at a fixed time. You count back from departure: dressing, breakfast, bag. Whoever has never practised it only notices on the morning itself that it takes longer.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
      ],
      said: 'What you hear at 02:00 on a cutover night: “We’re too far in to stop now. Let’s just push through.”',
      recall: [
        {
          q: 'A factory was going to switch to a new system on Saturday, but it is called off. That morning the lines wrote their production on paper. The plan says how the old system is switched on again. What else must it contain?',
          options: [
            'Who enters the papers in the new system, and when',
            'Who keeps the old system closed until there is a new date',
            'Who enters the papers in the old system, and when',
            'Who counts the stock for the new system, and when',
          ],
          answer: 'Who enters the papers in the old system, and when',
          why: 'On Monday people all work in the old system again. If Saturday’s production is not in it, the stock is wrong and someone goes looking for things that are there. In the new system it is of no use to anyone now.',
        },
        {
          q: 'A company switches to a new system this weekend. The plan says: “Friday 18:00: freeze”. What does that mean for the warehouse?',
          hint: 'What has to stand still to be able to count properly?',
          options: [
            'The new system is switched off once more for testing',
            'The consultancy stops working until Monday morning',
            'It may no longer book anything in the old system',
            'It can no longer look anything up in the old system either',
          ],
          answer: 'It may no longer book anything in the old system',
          why: 'You count what is in the old system and transfer that. If someone books another pallet meanwhile, the count is no longer right. If work does go on, it goes on paper for a while. Reading in the old system is still possible.',
        },
        {
          q: 'A company switches to a new system this weekend. On Saturday at 12:00 the decision falls: do we go on or not? The consultancy and the supplier both say: go on. Who decides?',
          options: [
            'The consultancy, because it knows the new system best',
            'One person from the company itself, named beforehand',
            'The supplier, because it made the software',
            'The users together, by voting on it',
          ],
          answer: 'One person from the company itself, named beforehand',
          why: 'If it goes wrong on Monday, the company has the damage, not the consultancy. And the consultancy would like to go on, because then its work is done. So it gives advice. One name beforehand prevents a vote on Saturday.',
        },
        {
          q: 'A company switches to a new system in a weekend. The plan says “point of no return” at Sunday 08:00: after that it cannot go back. At 11:00 printing labels does not work. What does the team do?',
          options: [
            'It puts the old system back, even if Monday then fails',
            'It stops the new system until the cause is known',
            'It has the users vote on going back or going on',
            'It solves it in the new system and goes on',
          ],
          answer: 'It solves it in the new system and goes on',
          why: 'Going back takes hours, and then the old system is not ready on Monday morning. A broken printer costs less. That is why the team looks extra carefully before 08:00: later there is just one direction left.',
        },
        {
          kind: 'match',
          q: 'A factory switches to a new system in one weekend. The plan contains four terms. What do they mean?',
          pairs: [
            [
              'Cutover',
              'The switch from the old to the new system',
            ],
            [
              'Cutover plan',
              'The plan for the weekend, hour by hour',
            ],
            [
              'Freeze',
              'From then on nobody books in the old system',
            ],
            [
              'Dress rehearsal',
              'Practising the whole weekend once, against the clock',
            ],
          ],
          why: 'They belong together: the plan says what happens when, standing still makes sure nothing changes meanwhile, and practising shows whether it fits in one weekend. If you skip the last, you notice only on Sunday night that you are short of time.',
        },
        {
          kind: 'all',
          q: 'A snack factory decides on Saturday whether it goes on with the switch to a new system. Which points are a good reason to go on? Select all that apply.',
          options: [
            'The stock and open orders in old and new match',
            'The weekend has already begun and much work has been done',
            'The most important connections with other systems work',
            'No faults are open any more that stop the work',
            'The consultancy would like the switch to go on',
          ],
          answers: [
            'The stock and open orders in old and new match',
            'The most important connections with other systems work',
            'No faults are open any more that stop the work',
          ],
          why: 'These three say whether the company can work on Monday. That the weekend has already begun or that the consultancy is keen says nothing about that. So write the points down weeks beforehand: on Saturday people want to go on.',
        },
      ],
      situation: {
        scene: 'A meat processor goes live with a new MES in three weeks. The partner’s cutover plan is two pages long, without times or a rollback point. There has been no dress rehearsal: “No time, and the data load went fine in the last mock migration.”',
        ask: 'What do you want arranged before the go-live weekend?',
        model: '“The data load went fine, good. But two pages isn’t a script for a weekend where six lines must run on Monday. I’d want three things: an hour-by-hour plan with owners, two go/no-go moments with criteria, and a rollback point placed so a restore is done well before the first shift. And one dress rehearsal next weekend, with a stopwatch, even if it’s only the data load and the interfaces.”',
        rubric: [
          'Acknowledges the good mock migration but names the gap',
          'Asks for an hourly plan, go/no-go criteria and a rollback point',
          'Insists on a timed dress rehearsal, scaled down if needed',
        ],
        pushback: {
          lines: [
            '“We’ve done fifty of these. Our people know what to do.” (partner)',
            '“A dress rehearsal means another weekend for my key users.” (operations manager)',
          ],
          model: '“Fifty is a lot of experience, so writing it down should be quick, and it lets our people check their part. And yes, it costs a weekend. But finding out on the real weekend that the load takes 14 hours costs a Monday with six lines waiting. I’d trade one Saturday for that.”',
          rubric: [
            'Uses the partner’s experience as a reason to write it down',
            'Acknowledges the cost to the key users',
            'Compares it with the cost of a failed Monday',
          ],
        },
      },
      sayIt: 'Walk through a cutover weekend in 60 seconds, from the freeze to Monday’s first shift, and say where the go/no-go and the rollback point are.',
      terms: [
        {
          term: 'Cutover',
          def: 'The planned switch from the old system to the new one: stop the old, move the last data, start the new.',
        },
        {
          term: 'Cutover plan',
          def: 'The hour-by-hour script for the cutover: every task with an owner, start time, duration and check.',
        },
        {
          term: 'Freeze',
          def: 'The moment from which nothing new is entered in the old system, or no settings are changed.',
        },
        {
          term: 'Go/no-go',
          def: 'A decision moment where someone decides to go ahead or stop, against criteria agreed in advance.',
        },
        {
          term: 'Rollback point',
          def: 'The last moment you can go back to the old system without losing work; also called the point of no return.',
        },
        {
          term: 'Dress rehearsal',
          def: 'A full trial of the cutover in a test environment, timed, before the real weekend.',
        },
      ],
    },
    {
      id: 'pm.itproject.hypercare',
      gist: 'Hypercare is temporary extra support with a war room and floor support; stop on exit criteria, not on a calendar date.',
      title: 'Hypercare: the IT side of the first weeks',
      pre: [
        {
          q: 'A company started with a new system for orders and accounting on 3 March. An extra team has been helping since then. It is now 28 March, and reports are down 75% from the first week. Can the team go?',
          options: [
            'Yes, because the busiest time is clearly over',
            'Yes, provided there is a workaround for open problems',
            'No, because the first month-end is still to come',
            'No, because reports are still coming in',
          ],
          answer: 'No, because the first month-end is still to come',
          why: 'At the end of March accounting closes a month in the new system for the first time. That is when it shows whether everything is right. That there are still reports is normal: that never stops completely. Fewer reports is a good sign, but sometimes people have quietly found a workaround. This period is called hypercare.',
        },
      ],
      parts: [
        {
          id: 'team',
          title: 'Hypercare, war room and tickets',
          teach: [
            'Hypercare is the extra support right after go-live: often two to six weeks, with an end date, before normal support takes over. This lesson is about what the IT side does in those weeks.\n\nThree things: a war room, floor support, and a daily rhythm of sorting problems.',
            'The war room is one room, or one channel, where key users, the partner’s consultants and your own IT sit together, so a problem goes from report to fix without emails. Floor support means people who know the system stand at the lines and in the warehouse during the first shifts, night shift included.\n\nEvery problem becomes a ticket: a logged report with a description, a priority and an owner. Priority 1: a line stops or you cannot ship. Priority 2: there is a workaround.',
          ],
          why: [
            'The first weeks after go-live bring the problems no test found. So extra support comes with an end date, so that no gap opens between the project and normal support.',
            'When key users, partner and IT sit in one room, a problem does not have to travel through mails and queues. A ticket records what is going on and who takes it, so nothing gets lost.',
          ],
          simpler: [
            'Think of the weeks after a new swimming pool opens. The builders stay in the building a little longer, until the lifeguards know everything. After that the pool runs on its normal staffing.',
            'Think of the control room of the music festival. Everybody who can fix something sits together, and every report gets a slip with a name and a priority. That way nothing waits in a mailbox.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'rhythm',
          title: 'The daily rhythm',
          teach: [
            'Every morning the war room reviews the open priority-1 and priority-2 tickets. But also watch the business numbers: orders shipped on time, production confirmed within the shift, messages stuck between the MES and the ERP, invoices sent.\n\nTickets usually peak in the first week and then fall. A dip in performance in the first weeks is common; plan for it, for example with extra stock built up before go-live and fewer orders scheduled in week 1.',
          ],
          why: [
            'Tickets count only what people report. The business numbers show whether orders, production and invoices really flow, even if nobody complains.',
          ],
          simpler: [
            'Think of the nurse at the patient’s bed. The nurse watches not only the alarm bell, but also the monitor with heart rate and oxygen. A silent bell does not mean everything is fine.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'exit',
          title: 'Stopping on exit criteria',
          teach: [
            'End hypercare on exit criteria, not on a calendar date. For example: no open priority-1 tickets for two weeks, the interface queue empty every day, and the first month-end close, closing the books at the end of the month, done in the new system.\n\nThen the system goes to application management: the team, internal or at the partner, that maintains it from then on, with agreed response times.',
          ],
          why: [
            'A date says nothing about the state of the system. Criteria such as quiet weeks and a completed month-end close prove that the whole chain works, and only then can application management take over.',
          ],
          simpler: [
            'Think of the handover of a new-build house. The resident signs only when the list of defects is dealt with and the heating has survived a cold night. A date on the calendar is no proof.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator has gone live with a new system for its field technicians’ work orders. Hypercare was planned for four weeks; the partner’s team of six leaves on Friday.\n\nNew tickets per week: 180, 110, 70, 45. No open priority-1 ticket since day 9. So far it looks good.\nBut: 300 completed work orders are stuck in the queue to the finance system, so their costs are not booked. One type of job, meter replacements, is still done on paper because the app’s form does not fit. And the first month-end close is next week.',
            ask: 'Do you end hypercare on Friday? What do you propose?',
            reveal: 'No. The ticket count is falling, but the business numbers are not stable: the stuck queue means costs not booked, the paper workaround is a hidden ticket, and the month-end close has not been done yet. Propose two more weeks with a smaller partner team, two people instead of six, and clear exit criteria: the queue empty every day for five days, the first month-end close done, and the meter form fixed or the workaround formally accepted. Then hand over to application management.',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'pitfalls',
          title: 'What often goes wrong',
          teach: [
            'What often goes wrong: hypercare stops on the planned date while the first month-end close is still coming, or the partner’s best consultants leave after week two. And workarounds quietly become permanent; log each one as a ticket.\n\nLink this to the contract: a final payment after hypercare keeps the partner on site. A sharp question: “Which business number tells us we are stable, not just the ticket count?”',
          ],
          why: [
            'The partner is finished with the contract on the planned date, not with the work. Without a final payment and recorded workarounds, both the team and the view of what is not yet done disappear.',
          ],
          simpler: [
            'Think of the builders of the playground who leave on the agreed day while the swing is still loose. Only a list of what is not yet finished, and a payment that waits, keeps them there.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear from a partner in week 3: “The ticket count is way down. We’re wrapping up hypercare on Friday as planned.”',
      recall: [
        {
          q: 'From Monday a sauce factory works with a new system. The sales department has planned a big offer for that same week. What do you advise?',
          options: [
            'Keep the offer and make a lot of extra stock',
            'Keep the offer and count the stock twice a day',
            'Postpone the offer and stop the extra help after one quiet week',
            'Postpone the offer and make some extra stock beforehand',
          ],
          answer: 'Postpone the offer and make some extra stock beforehand',
          why: 'In the first weeks things go more slowly, because people have to get used to it. Fewer orders and some extra stock absorb that. Stock by itself is too little: packing and shipping are slower too. After one quiet week you do not know enough yet to stop the extra help.',
          hint: 'How fast does the work go in the first week with a new system?',
        },
        {
          q: 'A factory has just started a new system. The night shift e-mails a problem, and the mail passes three people before it reaches the consultancy. The consultancy then has questions, but the shift has gone home. What shortens this most?',
          options: [
            'One room where users, consultancy and IT sit day and night',
            'One e-mail address that goes straight to the consultancy',
            'One form on which the shift states how urgent it is',
            'One agreement that the consultancy responds within a day',
          ],
          answer: 'One room where users, consultancy and IT sit day and night',
          why: 'The questions back and forth take the time, not just the forwarding. If a user sits next to the solver at night too, a question is answered in a minute. One e-mail address saves three people, and is enough when reports are clear at once. Such a room is called a war room.',
        },
        {
          q: 'A company has worked with a new system for four weeks. An extra team is still helping. It wants a good reason to be able to say: that team may go. What is the best reason?',
          options: [
            'The end date from the project plan and the contract has been reached',
            'The consultancy has written down that the system works well',
            'Fewer reports came in this week than last week',
            'Two weeks without a standstill, and the month-end succeeded',
          ],
          answer: 'Two weeks without a standstill, and the month-end succeeded',
          why: 'This shows that the work runs, even at the hardest moment of the month. A date in the plan was chosen when nobody knew yet how it would go. A lower number of reports is a good sign, but does not yet say whether the accounts are right.',
        },
        {
          q: 'A factory has just started with a new system. The scanner cannot read a number, so the planners retype it. The work simply goes on. Does this belong on the list of problems?',
          options: [
            'No, because the planners have already solved it themselves',
            'Yes, because retyping sooner or later gets a number wrong',
            'No, because the list is for problems that stop the work',
            'Yes, because a long list gets the consultancy back to work',
          ],
          answer: 'Yes, because retyping sooner or later gets a number wrong',
          why: 'Anyone who retypes a number daily makes a typing mistake sooner or later, and then the wrong batch is at a customer’s. But the work runs, so nobody complains. Once it is on the list, someone will fix the scanner.',
        },
        {
          kind: 'match',
          q: 'A factory has just started with a new system and still gets extra help. The plan contains four terms. What do they mean?',
          pairs: [
            [
              'War room',
              'Users, consultancy and IT sit together to solve problems',
            ],
            [
              'Help on the shop floor',
              'People who know the system walk around by the lines',
            ],
            [
              'Ticket',
              'A recorded report: what is wrong, how bad, and who picks it up',
            ],
            [
              'Priority 1',
              'The line stands still or nothing can be shipped',
            ],
          ],
          why: 'This is how a problem travels: someone on the shop floor helps at once, what remains becomes a report, and that goes to the place where all the knowledge is together. The highest priority goes first, because a standstill costs money straight away.',
        },
        {
          kind: 'all',
          q: 'A company has worked with a new system for a few weeks. It wants to know whether the ordinary work runs through it well. Which figures show that? Select all that apply.',
          options: [
            'How many reports came in during the first week',
            'How many orders were shipped on time',
            'How many messages between two systems get stuck',
            'How many advisers walk around on the shop floor',
            'How many invoices have gone out',
          ],
          answers: [
            'How many orders were shipped on time',
            'How many messages between two systems get stuck',
            'How many invoices have gone out',
          ],
          why: 'These three follow an order from start to money. If something gets stuck on the way, you see it here. The number of reports in week 1 is high anyway and says little about now. How many advisers walk around says something about help, not about the work.',
        },
      ],
      situation: {
        scene: 'Three weeks after an ERP go-live at a furniture maker, the partner wants to end hypercare. Tickets are falling. The finance manager mentions in the corridor that she has not yet tried a month-end close, and the warehouse still keeps a paper list of pallets “because the system sometimes loses them”.',
        ask: 'What do you do?',
        model: '“I’d bring both points to tomorrow’s war room meeting. The paper pallet list is a ticket we don’t have yet; let’s log it and find out why pallets get lost. And I’d propose ending hypercare on criteria: the first month-end close done in the new system, the pallet problem solved, and no priority-1 tickets for two weeks. If that takes ten more days, the partner can stay with a smaller team.”',
        rubric: [
          'Turns the corridor remarks into tickets and agenda items',
          'Proposes exit criteria instead of a date',
          'Offers a smaller partner team to make an extension acceptable',
        ],
        pushback: {
          lines: [
            '“Hypercare was budgeted for three weeks. Extra days aren’t in the contract.” (partner)',
            '“The month-end close is finance’s problem, not the project’s.” (project lead)',
          ],
          model: '“Then let’s look at the contract together; if the last payment is linked to stable operation, this is exactly that. And the month-end close is the first time the whole chain, from warehouse to books, runs for real. If it breaks, it’s the project’s system that broke. Better to have the partner here when it happens.”',
          rubric: [
            'Points to the contract terms calmly',
            'Explains why the month-end close is a system test',
            'Keeps the focus on stable operation, not blame',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what IT does in hypercare, and why you end it on exit criteria instead of a date.',
      terms: [
        {
          term: 'War room',
          def: 'One room or channel where key users, partner and IT solve go-live problems together.',
        },
        {
          term: 'Floor support',
          def: 'People who know the new system standing at the lines and in the warehouse during the first shifts.',
        },
        {
          term: 'Ticket',
          def: 'A logged report of a problem, with a description, a priority and an owner.',
        },
        {
          term: 'Month-end close',
          def: 'Closing the books at the end of the month; the first one in a new ERP tests the whole chain.',
        },
        {
          term: 'Application management',
          def: 'The team, internal or at the partner, that maintains a system after go-live, with agreed response times.',
        },
      ],
    },
    {
      id: 'pm.itproject.uat',
      gist: 'In UAT, key users check with scenarios from their real work and data from the trial migration whether the system supports their work.',
      title: 'The user acceptance test',
      pre: [
        {
          q: 'A factory gets a new system to control production. Just before the start there is a last test: can we do our work with this? Who carries out that test?',
          options: [
            'The consultancy, because it knows the system best',
            'A test agency from outside, because it is independent',
            'The IT department, because it will manage the system',
            'The people who will work with it, such as planners',
          ],
          answer: 'The people who will work with it, such as planners',
          why: 'A planner notices that he has nowhere to put a rush order; a tester from outside does not even know that those exist. The consultancy and IT test earlier whether it works technically. This test is called the user acceptance test, or UAT.',
        },
      ],
      parts: [
        {
          id: 'levels',
          title: 'Test levels up to the UAT',
          teach: [
            'An ERP or MES project has several test levels. First the partner tests its own configuration: the system test. Then the chain test: a whole process across all systems, such as order to MES to label to shipment to invoice.\n\nThen the UAT, the user acceptance test: the future users check whether the system supports their work, and accept it. According to the glossary of ISTQB, the international board for software testing, acceptance testing is about deciding whether to accept the system.',
          ],
          why: [
            'Each test level catches different faults: the partner tests its own work, the chain test the handovers between systems, and only the UAT checks whether the work of the users fits. So one level cannot replace another.',
          ],
          simpler: [
            'Think of a new bookcase for the living room. The builder checks each shelf, then you see whether the case fits the wall, and then the family decides whether it suits them. Checking only the shelves does not tell you whether the books fit.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'keyusers',
          title: 'Key users and scenarios',
          model: { id: 'pm.itproject.uat.keyusers', after: 0 },
          teach: [
            'The testing is done by key users: experienced employees from each department who help design the system, test it and later train their colleagues. Not by the partner.\n\nThey test with test scenarios taken from real work: “A rush order arrives while a material is short.” “Quality blocks a batch that is already half packed.” “A customer returns a pallet.” Each scenario links back to the requirements, so you know every Must has been tested.',
          ],
          why: [
            'Only people who do the work every day recognise what is missing or wrong in a scenario. With scenarios that link back to requirements, you also know whether every Must has been tested.',
          ],
          simpler: [
            'Think of a new desk chair for the office. People who sit all day soon notice that the backrest is too low; the salesperson does not. So let the people who work on it all day try it out.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'scripts',
          title: 'Test scripts with real data',
          teach: [
            'A test script spells a scenario out: the steps, the input data and the expected result. The tester carries it out and writes down what actually happened: pass or fail.\n\nUse real data, from the last mock migration. A key user recognises at once when a familiar article has the wrong unit or a routing misses a step. With invented test data, those errors stay hidden until go-live.',
          ],
          why: [
            'A script turns a scenario into a repeatable check: steps, input and expected result are fixed. Real data shows errors that only people who know the items can recognise.',
          ],
          simpler: [
            'Think of a pilot’s checklist before take-off. Every step is on paper, with what you should see, and the pilot notes whether it is right. With the real passenger list, missing names stand out straight away; with an invented list they do not.',
          ],
          example: {
            kind: 'worked',
            text: 'A food producer plans the UAT for its new ERP. Four processes are tested: order to cash, production, purchasing and quality. Together they have 120 test scripts, including the awkward cases: a quality hold, a recall, a rush order with a shortage.\n\nEffort: one script takes 1.5 hours on average, including preparing the data. 120 × 1.5 = 180 hours for the first round.\nCapacity: 8 key users, each freed for half of a 36-hour week, so 18 hours. 8 × 18 = 144 hours per week.\nTime: 180 / 144 = 1.25 weeks.\n\nThe sum for the UAT says 1.25 weeks, yet the project lead plans two weeks for round 1, to leave room for defects and waiting, and one week for round 2: retesting what failed. The backfill for the key users is arranged with the shift leaders before the UAT starts.',
            split: 'The sum for the UAT',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'signoff',
          title: 'Sign-off, no new wishes',
          teach: [
            'The UAT ends with sign-off: the formal acceptance by the process owners that the test met the agreed criteria. It is often linked to a payment to the partner.\n\nUAT is not the training, although it helps the key users learn. And it is not the moment for new wishes: “It would be handy if…” goes to the change process, not into the test.',
          ],
          why: [
            'Sign-off records that the process owners have seen the work and approved it against criteria agreed in advance. Wishes do not belong in the test, because then the bar moves while you measure.',
          ],
          simpler: [
            'Think of the delivery of a new sofa. You check the sofa before you sign the delivery note, because complaints afterwards are harder. A wish to have the legs made differently is a new order, not a complaint.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'pitfalls',
          title: 'What often goes wrong',
          teach: [
            'What often goes wrong: the build runs late, the UAT is squeezed from four weeks to one, and the key users test in between their normal work. Or they only test the “happy path”, where everything goes right.\n\nA sharp question when planning the UAT: “Who tests, how many hours per week are they freed for it, and with which data?”',
          ],
          why: [
            'When the build runs late, the test is the first thing cut, although that is when there are more faults to find. Without freed hours, key users test between normal work and the awkward cases stay untouched.',
          ],
          simpler: [
            'Think of practising for the driving test. Anyone who drives only on empty, quiet roads gets a shock in the rush hour. Plan the practice hours in advance and include the difficult junctions.',
          ],
          ask: [
            'r0',
          ],
        },
      ],
      said: 'What you hear from a partner: “We’ve tested everything already. The UAT is just a formality, a couple of days.”',
      recall: [
        {
          q: 'Five employees are going to test a new system. There are 50 tests of 3 hours each. Each employee has 10 hours a week for it. How many weeks does that take?',
          options: [
            '3 weeks',
            '10 weeks',
            '15 weeks',
            '30 weeks',
          ],
          answer: '3 weeks',
          why: '50 × 3 = 150 hours of work. Together they have 5 × 10 = 50 hours a week. 150 ÷ 50 = 3 weeks. If you find faults, part of it has to be done again. So plan more than these three weeks.',
          hint: 'How many hours of work is it, and how many hours do they have together per week?',
        },
        {
          q: 'An order comes in at the sales system, goes to the factory’s system and ends as an invoice in accounting. Before the start the company does a “chain test”. What does it test then?',
          hint: 'What does a chain consist of?',
          options: [
            'Whether an order gets through the three systems',
            'Whether an order is shown correctly on the sales screen',
            'Whether the systems are fast enough when everybody logs in',
            'Whether the users find it pleasant to work with',
          ],
          answer: 'Whether an order gets through the three systems',
          why: 'Each system can work well separately, while the order gets stuck on the way. You notice that when you follow one from start to finish. The faults are often at the spot where one system passes something to the other.',
        },
        {
          q: 'Employees test a new system. They do that with their own items and customers, not with made-up examples. Why?',
          options: [
            'Because the privacy law forbids made-up examples',
            'Because their own data can be read in faster',
            'Because they see mistakes in data they know',
            'Because the supplier of the system prescribes it',
          ],
          answer: 'Because they see mistakes in data they know',
          why: 'If their own item says “box” instead of “piece”, a warehouse worker sees that at once. With “Test item 1” nobody notices anything. This way you also test whether the data was transferred well.',
        },
        {
          q: 'An employee tests whether a new system does what was agreed. She says: “Handy if this screen also showed the customer’s phone number.” That was not agreed. What happens with it?',
          options: [
            'It becomes a serious fault, because the screen is not complete',
            'It goes on the list of changes, and a decision is made there',
            'The consultancy adds it at once, because it is small',
            'The testing stops until the screen has been changed',
          ],
          answer: 'It goes on the list of changes, and a decision is made there',
          why: 'Nothing is broken, so it is not a fault. If you add it at once, twenty more of those small things follow and you have to test all over again. Record the wish and decide calmly later what it costs and yields.',
        },
        {
          kind: 'match',
          q: 'A company is going to test a new system before it is put into use. The test plan contains four terms. What do they mean?',
          pairs: [
            [
              'Key user',
              'Experienced employee who tests on behalf of the department',
            ],
            [
              'Test script',
              'Step by step what you do and what should come out',
            ],
            [
              'System test',
              'The consultancy checks its own work',
            ],
            [
              'Sign-off',
              'The owner of the work approves the system',
            ],
          ],
          why: 'The consultancy first tests its own work, otherwise the users find faults that could have been gone long ago. Then they follow their steps, on paper, so that someone else can repeat it. Once that is right, someone signs who will suffer too if it goes wrong.',
        },
        {
          kind: 'all',
          q: 'A company introduces a new system and chooses a key user per department. That is the regular user who helps the project and whom colleagues ask for help. Who do you choose, and what does that person do? Select all that apply.',
          options: [
            'Someone who knows the department’s work well',
            'Someone from the consultancy who knows the system well',
            'He teaches the system to his colleagues later',
            'He is done with the project as soon as the test is over',
            'Someone who works at the software supplier',
          ],
          answers: [
            'Someone who knows the department’s work well',
            'He teaches the system to his colleagues later',
          ],
          why: 'You want someone who knows how the work really goes and to whom colleagues listen. Someone from outside does know the system, but not the work. After the testing it only starts: then the questions from colleagues come.',
        },
      ],
      situation: {
        scene: 'At a cable manufacturer the ERP build is three weeks late. The partner proposes to shorten the UAT from four weeks to one, “because we’ve tested thoroughly ourselves”. Go-live stays on 1 March. The project lead asks your view.',
        ask: 'What do you advise?',
        model: '“The partner has tested whether the system does what they built. The UAT tests whether our people can do their work with it. Those are different questions. In one week our key users can run maybe a third of the scripts. I’d keep at least the scenarios behind every Must, and look at the go-live date in the steering group if that doesn’t fit. A rushed UAT moves the testing to the first week after go-live.”',
        rubric: [
          'Separates the partner’s test from the users’ test',
          'Makes the effect concrete in scripts and Musts',
          'Puts the date question to the steering group',
        ],
        pushback: {
          lines: [
            '“Moving go-live costs us the partner’s team. They’re booked for another client in April.”',
            '“The key users are needed in production anyway. One week is all we can spare.”',
          ],
          model: '“Then let’s find the middle: two weeks, only the Must scenarios, with backfill so the key users can really test. And let’s ask the partner what a week’s delay would cost against a bad go-live. If they’re booked in April, a stable go-live is in their interest too.”',
          rubric: [
            'Proposes a scaled-down but real UAT',
            'Solves the key-user problem with backfill',
            'Shows the partner’s own interest in a stable go-live',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what a user acceptance test is, who does it, and with which scenarios and data.',
      terms: [
        {
          term: 'UAT',
          def: 'User acceptance test: the future users check whether the system supports their work, and accept it.',
        },
        {
          term: 'Chain test',
          def: 'Test of a whole process across all systems, such as order to MES to label to shipment to invoice.',
        },
        {
          term: 'Key user',
          def: 'Experienced employee from a department who helps design and test the system and later trains colleagues.',
        },
        {
          term: 'Test scenario',
          def: 'A situation from real work to test, such as a rush order during a material shortage.',
        },
        {
          term: 'Test script',
          def: 'A scenario spelled out in steps, input data and expected result, on which the tester records pass or fail.',
        },
        {
          term: 'Sign-off',
          def: 'Formal acceptance by the process owners that a test or delivery met the agreed criteria.',
        },
      ],
    },
    {
      id: 'pm.itproject.defects',
      gist: 'Severity is a defect\'s impact, priority is how fast it must be fixed; the process owner sets the severity, not the partner.',
      title: 'Defects, triage and exit criteria',
      pre: [
        {
          q: 'Employees test a new system and write down 23 problems. With 6 of them the system turns out to do just what was agreed. How can it be that those are on the list all the same?',
          options: [
            'The test data was wrong, or someone did not know the screen yet',
            'The testers wrote down one fault six times',
            'The 6 problems are too rare to be worth repairing',
            'They are faults that the supplier does not want to solve',
          ],
          answer: 'The test data was wrong, or someone did not know the screen yet',
          why: 'To the tester it feels like a fault, but the solution is different: correcting data, explaining something or recording a wish. So go through the list together daily. Then the builder works on the 17 real faults.',
        },
      ],
      parts: [
        {
          id: 'record',
          title: 'Defect, severity and priority',
          teach: [
            'A defect is a test result that differs from the expected result. The tester logs it with the steps, a screenshot and the ID of the test script, so someone else can repeat it.\n\nNot every defect is a fault in the system. It can be wrong test data, something the tester has not learned yet, or a new wish disguised as a fault. That last kind goes to the change process.',
            'Each defect gets a severity: how big the impact is. A common scale: 1, blocking, the process cannot continue, for example you cannot ship or book stock; 2, serious, but there is a workaround; 3, minor; 4, cosmetic, such as a typo.\n\nPriority is something else: how fast it must be fixed. It usually follows severity, but a date can raise it, such as a label format for a customer who launches next month.',
          ],
          why: [
            'A defect with steps, screenshot and script ID can be repeated by someone else, and only then can anything be done with it. Not every defect is a fault in the system.',
            'Severity measures the impact on the work, priority the urgency, and the two are not always equal. A date at a customer can make a minor fault urgent after all.',
          ],
          simpler: [
            'Think of a report to the council about a broken street lamp. With address, photo and pole number the engineer can find the lamp. It may also turn out that nothing is broken there.',
            'Think of the pile of post on your desk. The tax letter weighs more than the flyer, but the invoice that expires tomorrow is dealt with today. How much it weighs and how fast it must go are different questions.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'triage',
          title: 'Triage with the process owner',
          teach: [
            'Triage is the daily meeting where defects are sorted: the test lead, the partner, key users and a process owner. For each new defect: is it really a fault, what is the severity, who fixes it and by when?\n\nFor a Lean consultant it resembles an andon response: deal with problems quickly, close to the work, with the people who know it. The process owner has the last word on severity, not the partner.',
          ],
          why: [
            'A daily meeting with everyone involved sorts new defects quickly, close to the work. The process owner knows the impact on the work, so the process owner decides on the severity.',
          ],
          simpler: [
            'Think of the morning meeting on a building site. The site manager, the plumber, the electrician and the client walk through the new damage. Whoever pays for the work decides how serious a crack is.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'retest',
          title: 'Retest and regression test',
          teach: [
            'After a fix, the tester runs the script again: a retest. If it passes, the defect is closed.\n\nBut a fix can break something elsewhere. That is why there is a regression test: running a set of scripts again that passed earlier, to check that they still pass. The bigger the fix, the bigger the set.',
          ],
          why: [
            'A retest proves that the fix works; a regression test proves that nothing else broke. A fix sometimes touches a screen or interface that worked before, and the retest does not look there.',
          ],
          simpler: [
            'Think of the repair of a roof. You check whether the spot that leaked is dry now. But you also walk over the rest of the loft, because a moved tile can leave a gap elsewhere.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'exit',
          title: 'Exit criteria',
          teach: [
            'The UAT ends on exit criteria: conditions agreed before the test that say when it is finished. For example: 100% of the scripts run, at least 95% passed, no open severity 1, and severity 2 only with an accepted workaround and a fix date.\n\nA sharp question at the start: “Who decides the severity, and can the partner lower it on its own?” If yes, the exit criteria are only as strong as the partner wants.',
          ],
          why: [
            'An end that was agreed in advance cannot be stretched when the schedule gets tight. Whoever can lower the severity can meet the criteria without the system getting any better.',
          ],
          simpler: [
            'Think of a school diploma. The requirements are fixed in advance, and nobody lowers them because the school year is ending. Anyone who may adjust the requirements personally gets the diploma without having learned the subject.',
          ],
          example: {
            kind: 'worked',
            text: 'Day 8 of the UAT for a new MES at a plastics processor. Of the 120 test scripts, 112 have been run and 101 passed. There are 23 open defects.\n\nTriage: 6 are not faults in the system: 3 are wrong test data, 2 are a training gap, 1 is a new wish that goes to the change process. 17 remain: severity 1: 2 (a work order cannot be closed; the label misses the batch number), severity 2: 5, severity 3: 7, severity 4: 3. Check: 2 + 5 + 7 + 3 = 17.\n\nThe exit criteria of this UAT: all 120 scripts run, at least 95% passed, no open severity 1. 95% of 120 is 114 and 101 have passed, so 13 more scripts must pass, and both severity-1 defects must be fixed, retested and covered by a regression set. The partner gets both severity-1 defects first, with a date.',
            split: 'The exit criteria of this UAT',
          },
          ask: [
            'r0',
          ],
        },
      ],
      said: 'What you hear in a triage meeting: “That’s not a severity 1, there’s a workaround: they can just write the batch number on by hand.”',
      recall: [
        {
          q: 'A company agreed: we go on once 95% of the tests pass. In the last week it is just below that. The consultancy says: “Make it 90%, then we meet the date.” What is the best reaction?',
          options: [
            'Accept 90% of the tests, and tell management afterwards',
            'Keep the 95%, and let management decide on a later date',
            'Remove the failed tests, so that the 95% is reached',
            'Keep the 95%, and count tests with a detour as passed',
          ],
          answer: 'Keep the 95%, and let management decide on a later date',
          why: 'The limit was agreed when there was no pressure yet. If you lower it now, it no longer measures anything. Starting later costs money, starting with faults does too. Management has to weigh those two, not the consultancy.',
          hint: 'Why do you agree such a limit before the testing starts?',
        },
        {
          q: 'With a test fault you note two things: the severity and the priority. In a new system the year-end closing fails completely. It is now February, and that closing is not needed until December. What do you fill in?',
          options: [
            'Low severity and high priority',
            'High severity and high priority',
            'High severity and low priority',
            'Low severity and low priority',
          ],
          answer: 'High severity and low priority',
          why: 'Severity is about the damage: without a year-end closing the company is stuck. Priority is about how much hurry there is, and there are ten months left. Usually they go together, but a date can pull them apart.',
        },
        {
          q: 'During testing a new system printed the wrong labels. That was repaired and tested again: it works. Yet the team also repeats a number of old tests that had already passed. Why?',
          hint: 'What can go wrong in parts nobody meant to touch?',
          options: [
            'To see whether the label is now really printed correctly',
            'To let the users get used to the new label',
            'Because the contract prescribes two tests per fault',
            'To see whether the repair broke nothing else',
          ],
          answer: 'To see whether the repair broke nothing else',
          why: 'In software a lot hangs together. The correction of the label can break the packing slip, and otherwise you notice that at the customer’s. The first test sees whether the fault is gone, this one looks at the rest. It is called a regression test.',
        },
        {
          q: 'During the testing of a new system a fault turns up in the warehouse screen. The consultancy calls it small, the testers call it serious. Who has the last word?',
          options: [
            'The consultancy, because it knows how much work the repair is',
            'The warehouse manager, because he is in charge of the work there',
            'The test leader, because he keeps the list of faults',
            'The testers, because they saw the fault themselves',
          ],
          answer: 'The warehouse manager, because he is in charge of the work there',
          why: 'How bad a fault is depends on what comes to a halt on the floor. The person in charge of the work knows, and will have to live with it. How much work the repair is says something else: even a five-minute fault can bring the warehouse to a halt.',
        },
        {
          kind: 'order',
          q: 'During testing an employee finds something that does not work. Put the steps in the right order.',
          items: [
            'The tester writes down what he did and what went wrong',
            'The team decides whether it is a fault, and how serious',
            'The builder solves the fault',
            'The tester repeats the steps on paper, and now it works',
            'The report is closed',
          ],
          why: 'Without a description nobody can repeat the problem, and without a judgement someone may solve something that is not a fault. The report is closed once the person who found it has seen that it works. If only the builder says so, it often comes back.',
        },
        {
          kind: 'match',
          q: 'A company tests a new system and gives faults a number. Severity 1 is the worst, severity 4 the least bad. Which number does each fault get?',
          pairs: [
            [
              'Nobody can book stock any more, so the warehouse stands still',
              'Severity 1',
            ],
            [
              'Shipping does not work in the system, but it does with a list on paper',
              'Severity 2',
            ],
            [
              'A search field is awkward, but you find what you are looking for',
              'Severity 3',
            ],
            [
              'A screen says “warehuose”',
              'Severity 4',
            ],
          ],
          why: 'The question is: can the work go on? If it stands still, you solve that before the start. If there is a detour, you have a little time. A typing mistake can wait. This way the builder spends its time on what hurts most.',
        },
      ],
      situation: {
        scene: 'In the UAT of a new ERP at a bakery group, the partner has lowered two blocking defects to severity 2: “There’s a workaround.” The workaround for one of them is that the shift leader recalculates the dough quantities in Excel for every order. The exit criteria say: no open severity 1.',
        ask: 'What do you raise in the next triage meeting?',
        model: '“I’d ask the process owner to look at both workarounds with us. A workaround that means recalculating every order in Excel isn’t one you can run for months: it’s a source of new errors, every shift. If the process owner says that’s blocking, it stays severity 1. And I’d propose that, from now on, the process owner sets the severity and the partner advises.”',
        rubric: [
          'Tests whether the workaround can really be lived with',
          'Puts the severity decision with the process owner',
          'Proposes a clear rule for the rest of the UAT',
        ],
        pushback: {
          lines: [
            '“If we keep calling everything severity 1, we’ll never pass the exit criteria.” (partner)',
            '“The shift leader is good with Excel. It’s only for a few weeks.” (project lead)',
          ],
          model: '“Agreed, not everything is severity 1, and most of the list isn’t. These two are about the core of the process. And if it’s only for a few weeks, let’s write down the fix date now and accept the workaround formally until then, with the shift leader’s agreement. Then it’s a decision, not a hope.”',
          rubric: [
            'Agrees where the partner is right',
            'Turns a vague “few weeks” into a dated, accepted workaround',
            'Involves the shift leader who carries the workaround',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how defects are triaged in a UAT, and what exit criteria are for.',
      terms: [
        {
          term: 'Defect',
          def: 'A test result that differs from the expected result, logged so someone else can repeat it.',
        },
        {
          term: 'Severity',
          def: 'How big the impact of a defect is, from 1 (blocking) to 4 (cosmetic).',
        },
        {
          term: 'Triage',
          def: 'The daily sorting of defects: is it a fault, how severe, who fixes it and by when.',
        },
        {
          term: 'Retest',
          def: 'Running a test script again after a fix, to check that the defect is solved.',
        },
        {
          term: 'Regression test',
          def: 'Running scripts that passed earlier again, to check that a fix did not break anything else.',
        },
        {
          term: 'Exit criteria',
          def: 'Conditions agreed in advance that say when a test phase or a period of support is finished.',
        },
      ],
    },
    {
      id: 'pm.itproject.roles',
      gist: 'Set up authorisations and training per role, test authorisations with real user accounts, and train through key users in a training environment.',
      title: 'Roles, authorisations and training for a new system',
      pre: [
        {
          q: 'On Monday a factory starts with a new system. Ten operators cannot report their orders. The screen says: “No access to this function.” What was probably skipped beforehand?',
          options: [
            'Transferring the open orders to the new system',
            'Training the operators on the new screens',
            'Testing with the operators’ own accounts',
            'An agreement with the supplier on the number of users',
          ],
          answer: 'Testing with the operators’ own accounts',
          why: 'Testers often get an account that may do anything, so they notice nothing. So have people log in once with their own name a week beforehand and do their own work. A quarter of an hour per person prevents such a Monday.',
        },
      ],
      parts: [
        {
          id: 'role',
          title: 'Roles and role-based training',
          teach: [
            'A good training teaches a task with one A4 page per task, showing and practising at the workplace, and training shortly before go-live. A new system adds a question: who gets what?\n\nA role is a set of tasks with the screens and rights that go with it, such as “production planner”, “shift leader” or “warehouse operator”. Role-based training means each person learns only the scenarios of their own role, on the screens that go with that role.',
          ],
          why: [
            'Learning only the tasks of your own role keeps the training short and shows only screens that really belong to the work. What you use straight away, you remember.',
          ],
          simpler: [
            'Think of handing out parts in a school orchestra. The violinist gets the violin part, the trumpeter the trumpet part. Nobody practises the parts of the whole orchestra.',
          ],
          example: {
            kind: 'faded',
            text: 'A meat processor goes live with a new MES in five weeks. There are 260 users in four roles: 200 operators, 24 shift leaders, 6 planners and 30 quality staff. 12 key users will train them. A session takes 2 hours, with at most 8 people, in the training environment.\n\nStep 1, sessions per role: operators 200 / 8 = 25; shift leaders 24 / 8 = 3; quality 30 / 8 = 3.75, so 4; planners 6, so 1. Total 33 sessions.\nStep 2, spread: 33 sessions over 12 key users is about 3 each, 6 hours of training plus preparation.',
            ask: 'When do you plan the sessions, and what goes into the go/no-go?',
            reveal: 'In the last two weeks before go-live, so it is not forgotten, and in every shift, night and weekend included, because operators work in all of them. Into the go/no-go: at least 90% of operators trained, 100% of shift leaders and planners trained, and every user’s account tested with their own role. Those who are missing on the day get a short session at the line in the first week, from the key user on their shift.',
          },
          ask: [
            'r1',
          ],
        },
        {
          id: 'auth',
          title: 'Authorisations and segregation of duties',
          teach: [
            'An authorisation is a right in the system: what a role may see and do. Set them per role and test them in the UAT with real user accounts, not with one broad test account. “No authorisation” on Monday morning is a classic.\n\nWatch segregation of duties: one person may not do two steps that together allow fraud, such as creating a supplier and paying it. Auditors check this.',
          ],
          why: [
            'A right that has not been set, you notice only when somebody needs it, often on Monday morning. A real account per role shows that in advance, and rights that together allow fraud you keep with different people.',
          ],
          simpler: [
            'Think of the room card of a hotel. The card opens your room and the lift, but not the room of somebody else. Whether that is right, you notice only when you try the card on the real door.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'trainer',
          title: 'Train-the-trainer',
          teach: [
            'Train-the-trainer means the partner trains the key users, and the key users train their colleagues. That scales, builds support, and the trainer speaks the floor’s language.\n\nAnd those same key users are the first help on the floor during the first weeks after go-live. A colleague who explains it at the line works better than a helpdesk number.',
          ],
          why: [
            'A key user speaks the language of the floor and stays reachable for colleagues afterwards. That way you reach many people with little partner time and build support.',
          ],
          simpler: [
            'Think of explaining a new board game at a family party. Uncle Jan reads the rules and explains them to the cousins. They then help the rest of the table, in plain words, during the game itself.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'env',
          title: 'Training environment and readiness',
          teach: [
            'Train in a training environment: a copy of the system with your own recognisable data, reset before every session. Practising on the real system mixes training orders with real ones; practising on demo data teaches screens without meaning.\n\nTrack training readiness: the share of users per role who have been trained and can log in with their own account. Make it a criterion in the go/no-go before go-live.',
          ],
          why: [
            'In a copy with recognisable data you practise without polluting real orders, and by resetting each group starts equal. Readiness per role shows whether a line can really run on the first day.',
          ],
          simpler: [
            'Think of the practice track of a traffic park for children. The signs and crossings look like real traffic, but a fall costs nothing. After each group the cones are put back.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'pitfalls',
          title: 'What often goes wrong',
          teach: [
            'What often goes wrong: training happens two months early and is forgotten, or in a classroom with demo data; the night shift and the weekend crew are forgotten; accounts are created on Friday.\n\nWhere experts differ: some want everyone trained in every function, “just in case”. One defensible line: role first, and extra only for backups. A sharp question: “Can every user log in with their own account and do their top three tasks, tested?”',
          ],
          why: [
            'What was trained too early or on demo data is forgotten by go-live. Whoever forgets the roster or the accounts leaves without access the people who need the system the soonest.',
          ],
          simpler: [
            'Think of going to a concert. Tickets bought months too early get lost. The late support act is missing from your schedule, and tickets that are only ready at the door cause a queue.',
          ],
          ask: [
            'r5',
          ],
        },
      ],
      said: 'What you hear from an HR manager: “Just give everyone the full training. Then they can stand in for each other.”',
      recall: [
        {
          q: 'A factory runs day and night and has just started with a new system. Eight experienced colleagues who know it well help at the line in the first weeks. How do you deploy them?',
          options: [
            'A few at night, even though that leaves fewer by day',
            'By day, with a phone number for the night shift',
            'By day, and in the morning they go through the night',
            'By day, because then there are the most people to help',
          ],
          answer: 'A few at night, even though that leaves fewer by day',
          why: 'At three in the morning you need someone next to you, not a phone number. The night also has fewer people to fall back on. Going through the problems in the morning helps too, but by then the shift has struggled for a night.',
        },
        {
          q: 'From Monday the night shift of a meat factory works with a new system. What is the best way to teach the operators to work with it?',
          options: [
            'They practise themselves with the screens they use in their work',
            'They learn the whole system, in case they have to stand in',
            'Their managers get training and pass it on',
            'The whole night shift watches a presentation with examples',
          ],
          answer: 'They practise themselves with the screens they use in their work',
          why: 'An operator may use three screens. If he practises those a few times himself, they stick. With a hundred screens or a presentation he has lost it all by Monday. Anyone who also stands in for another gets those screens too.',
        },
        {
          q: 'In a new system one employee can add a supplier and also pay that supplier’s invoice. Why is that a problem?',
          options: [
            'He has too few rights to finish his work',
            'He has had too little training for those two tasks',
            'He tested his work himself, so the test does not count',
            'He can transfer money to a fake company unnoticed',
          ],
          answer: 'He can transfer money to a fake company unnoticed',
          why: 'He can invent a company and transfer money to it, without anyone seeing it. An honest mistake does not show either. If you divide the steps over two people, someone else looks along. That is called segregation of duties.',
        },
        {
          q: 'A company already works with a new system. New colleagues learn it in a practice system: a copy, separate from the real one. Why not simply in the real one?',
          hint: 'What happens to an order that someone types in for practice?',
          options: [
            'The real system becomes too slow if many people practise',
            'A practice order would then go into the factory as a real one',
            'The supplier charges money for practising in the real system',
            'The real system is switched on in the weekend of the start',
          ],
          answer: 'A practice order would then go into the factory as a real one',
          why: 'In the real system a practice order simply goes to the factory, and someone makes it. In a copy anything may go wrong, and after the lesson you reset it. Do use your own items and customers, so that they recognise it.',
        },
        {
          kind: 'match',
          q: 'A meat factory teaches its people to work with a new system. The training plan contains four terms. What do they mean?',
          pairs: [
            [
              'Role',
              'Tasks that belong together, with the screens you need for them',
            ],
            [
              'Authorisation',
              'What someone may see and do in the system',
            ],
            [
              'Train-the-trainer',
              'The consultancy teaches a few colleagues, and they teach the rest',
            ],
            [
              'Training readiness',
              'How many people are trained and can log in',
            ],
          ],
          why: 'What someone does decides what he may see and which training he needs. Learning from a colleague works well, because that person knows the work. Measure per job who is ready: an average of 90% hides a night shift that has had nothing yet.',
        },
        {
          kind: 'all',
          q: 'A factory starts with a new system in two months and makes a plan for the training. Which choices make sure that people can all work with it on day one? Select all that apply.',
          options: [
            'One presentation about the system with made-up examples',
            'Giving the training just before the start',
            'Training the day shift, which explains it to the rest later',
            'Also scheduling training for the night and the weekend',
            'Making and trying out the accounts well beforehand',
          ],
          answers: [
            'Giving the training just before the start',
            'Also scheduling training for the night and the weekend',
            'Making and trying out the accounts well beforehand',
          ],
          why: 'What you learn two months too early is gone. The night and the weekend are soon forgotten, while there is less help there. And with an account that does not work, your training is of no use.',
        },
      ],
      situation: {
        scene: 'At a grid operator the new work-order app goes live for 400 field technicians in four weeks. The training plan: one classroom day per region, next week, with the vendor’s demo data. User accounts will be created “in the week before go-live”.',
        ask: 'What do you propose?',
        model: '“The classroom day is a good start for the why, but next week is three weeks before go-live, and demo data teaches screens without meaning. I’d move the hands-on part to the last two weeks, in a training environment with real assets from their own region, given by key users from the regions. And I’d create the accounts now, so every technician logs in with their own role during training. Then Monday morning isn’t the first test.”',
        rubric: [
          'Keeps what is good in the current plan',
          'Moves practice closer to go-live, with real regional data and key users',
          'Creates and tests accounts during training, not after',
        ],
        pushback: {
          lines: [
            '“The trainers are booked for next week. Rescheduling 400 technicians is a nightmare.”',
            '“Accounts can’t be created earlier, the roles aren’t final yet.”',
          ],
          model: '“Then let’s keep next week for the why, and add one short session per team in the last two weeks, at the start of their shift, given by their own key user. And if the roles aren’t final four weeks before go-live, that’s a risk for the go/no-go. Let’s get them fixed this week, then create the accounts.”',
          rubric: [
            'Keeps the booking and adds a light second step',
            'Uses key users and shift starts to keep it practical',
            'Flags unfinished roles as a go-live risk',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why roles and authorisations matter for training, and what you check before go-live.',
      terms: [
        {
          term: 'Role',
          def: 'A set of tasks with the screens and rights that go with it, such as planner or shift leader.',
        },
        {
          term: 'Authorisation',
          def: 'A right in the system: what a role may see and do.',
        },
        {
          term: 'Segregation of duties',
          def: 'Keeping steps that together allow fraud, such as creating and paying a supplier, with different people.',
        },
        {
          term: 'Train-the-trainer',
          def: 'The partner trains the key users, who then train their colleagues.',
        },
        {
          term: 'Training environment',
          def: 'A copy of the system with your own recognisable data, reset before every session.',
        },
        {
          term: 'Training readiness',
          def: 'The share of users per role who are trained and can log in with their own account.',
        },
      ],
    },
    {
      id: 'pm.itproject.change',
      gist: 'Measure adoption in the usage data; a shadow system or workaround is a signal that the system does not fit yet, not sabotage.',
      title: 'Adoption: is the system really used?',
      pre: [
        {
          q: 'Eight weeks after the start of a new planning system the planners still keep their own Excel list as well. What do you do first?',
          options: [
            'Agree an end date for the list with the planners',
            'Give the planners an extra training in the system',
            'Have the system send data to their Excel automatically',
            'Ask what the list gives them that the system does not',
          ],
          answer: 'Ask what the list gives them that the system does not',
          why: 'Nobody does double work for fun. Usually something is missing, such as an overview of the whole week. A training or an end date does not solve that: they keep the list and you still know nothing. First solve what is missing, and then the list can go.',
        },
      ],
      parts: [
        {
          id: 'usage',
          title: 'Measuring adoption with usage data',
          teach: [
            'Adoption is whether people really take up a new way of working. With an IT system you have an advantage: you can measure it. The system logs every transaction.\n\nUsage data shows who uses the system, for what and when. For example: the share of production confirmed in the MES within the shift, the number of manual stock corrections, orders entered after the fact.',
          ],
          why: [
            'An IT system logs every transaction, so you do not have to guess about use. The numbers show which shift or line is lagging, before anybody has an opinion about it.',
          ],
          simpler: [
            'Think of the step counter on your phone. It shows how much you walk, even if you think you move a lot. The numbers give no opinion but a position.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'shadow',
          title: 'Shadow system as a signal',
          teach: [
            'A shadow system is an Excel list, whiteboard or paper form that runs next to the new system because the system does not fit yet. It is a signal, not sabotage.\n\nFind them by asking: “What do you open first in the morning?” Then ask what the list adds. Often it is information the system lacks, such as real changeover times that are not in the routing.',
          ],
          why: [
            'A list next to the system exists because it gives something the system does not. Whoever asks what the list adds finds the real missing information instead of culprits.',
          ],
          simpler: [
            'Think of the paper map next to the navigation app in the car. The map stays open because the app misses a narrow lane. Ask why the map is still needed, and you know what the app misses.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'workaround',
          title: 'Workarounds and the benefits',
          teach: [
            'A workaround is a way round a problem in the system, such as typing a batch number by hand because the scanner cannot read it. Each one costs time and causes errors. Collect them, and fix them or accept them on purpose.\n\nFor the benefits, the chain applies: go-live is output; the outcome is a change in performance, such as stock accuracy from 92% to 98%; the benefit is the money. Without use, no outcome.',
          ],
          why: [
            'A workaround costs time every time and causes errors, so choosing on purpose is better than letting it happen. Without use there is no outcome, and without outcome no benefit.',
          ],
          simpler: [
            'Think of a sticking door at home. You push against it every day and get used to it, but the sticking does not go away. Note it down and list what you repair and what you knowingly live with.',
          ],
          example: {
            kind: 'faded',
            text: 'Eight weeks after the go-live of a new ERP and MES at a cable manufacturer, you look at the usage data.\n\nOrders confirmed within the shift: lines 1 to 3 around 95%, line 4 55%. Manual stock corrections: 140 a week, against a target of under 30. And the planners still keep their own Excel planning.\n\nStep 1: at line 4, with only 55% of orders confirmed in time, you hear why. The finished cable drums stand in the outside yard, and in the cold the handheld scanner often cannot read the labels. Operators note the drum numbers on paper and confirm at the end of the shift.\nStep 2: most stock corrections come from line 4: drums confirmed late or with a typo. One cause, two symptoms. The fix: labels that hold up in the cold and a fixed scanner at the yard gate.',
            split: 'Step 1',
            ask: 'What do you do about the planners’ Excel and the old planning tool?',
            reveal: 'Ask the planners what the Excel adds. Here: real changeover times between cable types, which are not in the routings. Put them into the master data, so the system plans with them. Then agree a date on which the old planning tool becomes read-only, and track stock accuracy as the outcome: are the corrections falling towards 30 a week?',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'phaseout',
          title: 'Decommissioning the old system',
          teach: [
            'Decommissioning means switching off the old system. As long as people can still enter things in it, some will go back. Keep read-only access for a fixed period: people can look up history but not change anything. After that, archive.\n\nDecide the date at the go/no-go, and tell everyone. An old system without an end date keeps half your users in the past.',
          ],
          why: [
            'As long as the old system can be written to, some people go back to it. Read-only allows look-ups without new work going in, and an end date makes the decision visible.',
          ],
          simpler: [
            'Think of closing an old bridge next to the new bridge. If you can still walk over it, traffic stays divided. Close the bridge to cars, let pedestrians still look and announce the day of demolition.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'experts',
          title: 'Enforce or listen first',
          teach: [
            'Where experts differ: enforce or listen first? Forcing use too early hides problems; people enter data just to make the screen happy. Only listening lets the old way live on.\n\nOne defensible line: use the data to find who is not using the system, ask why, fix the top three reasons, and then switch off the old way on a date. A sharp question: “What do the usage data say about who is not using it, and why?”',
          ],
          why: [
            'Forcing use too early hides problems because people keep the screen happy; only listening keeps the old way alive. Data to find the non-users, with a date added, joins the two.',
          ],
          simpler: [
            'Think of a new litter bin in the park. If you put up a fine straight away, people throw litter under the bush. If you only ask for understanding, the old habit stays. Find out where people avoid the bin, fix that and name a date.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear from a planner two months after go-live: “The system is fine for the bookkeeping. The real planning I still do in my own sheet.”',
      recall: [
        {
          q: 'Operators are supposed to report an order in the system as soon as it is finished. One line does so only the next morning, all at once. In the weekly report the orders are all shown as reported. What does that report not tell you?',
          options: [
            'Whether the line ever uses the system',
            'Whether the number of reported orders is right',
            'Whether the system knew in time what was finished',
            'Whether the line did make its orders',
          ],
          answer: 'Whether the system knew in time what was finished',
          why: 'The report only counts whether an order was reported. So in the evening the planner thinks that nothing is finished yet, while the pallets are already there. Look at the time of the report too, and you will see it.',
          hint: 'What does the planner see at eight in the evening?',
        },
        {
          q: 'Planners have worked well with a new system for months and trust its figures. Still they keep their own Excel list, with one extra column: how long changing over a machine really takes. What does that list tell you?',
          options: [
            'The system lacks something they use for their work',
            'The planners want some extra training in the system',
            'The planners are still attached to their old way',
            'The old system was switched off sooner than was wise',
          ],
          answer: 'The system lacks something they use for their work',
          why: 'With the times from the system their planning is not right, so they keep the real ones themselves. You would expect habit if the list held the same as the system. Add the column to the system, and the list disappears. Such a list next to the real system is called a shadow system.',
        },
        {
          q: 'A company works with a new system. The old one stays on for another year, but you can only read in it. Why does the company do it that way?',
          options: [
            'The supplier of the old system prescribes it',
            'This way the company can go back if the new system fails',
            'People can look up old orders, but not keep working in it',
            'There is no other way to store old data',
          ],
          answer: 'People can look up old orders, but not keep working in it',
          why: 'If you can still write in it, some keep using the old one and orders are in two places. If you switch it off completely, nobody can look into an old complaint. After that year you keep the data in an archive.',
        },
        {
          q: 'A company works with a new system, but some of the people still use the old one. What is the best approach?',
          options: [
            'Agree an end date and announce it well in advance',
            'Find and solve the reason, and then agree an end date',
            'Ask the team leaders to set a good example',
            'Give a compulsory course and then close the old system',
          ],
          answer: 'Find and solve the reason, and then agree an end date',
          why: 'Often there is a real reason: a screen that is slow, or a function that is missing. If you just announce a date, an Excel list takes its place. A course helps only if they do not understand it. Without a date some people stay behind.',
        },
        {
          kind: 'all',
          q: 'A cable factory has worked with a new system for eight weeks. It wants to know whether people really use it, and on time. Which data shows that? Select all that apply.',
          options: [
            'How much production is reported during the shift',
            'How many people have followed the training',
            'How often someone has to correct the stock by hand',
            'How many orders are entered afterwards, not at once',
            'How many breakdowns the system has had',
            'How many people enter something in it per week',
          ],
          answers: [
            'How much production is reported during the shift',
            'How often someone has to correct the stock by hand',
            'How many orders are entered afterwards, not at once',
            'How many people enter something in it per week',
          ],
          why: 'This way you see who works in it and when. If something often has to be put right by hand, something was not booked earlier. People who followed the training may still work on paper afterwards. And breakdowns say something about the system, not about who uses it.',
        },
        {
          kind: 'match',
          q: 'A cable factory looks at what its new system has brought. Which example goes with which term?',
          pairs: [
            [
              'Workaround',
              'Retyping a batch number because the scanner cannot read it',
            ],
            [
              'Output',
              'The new system is in use',
            ],
            [
              'Outcome',
              'An order is finished a day earlier',
            ],
            [
              'Benefits',
              '60,000 euros less a year is spent on rush transport',
            ],
          ],
          why: 'Output, outcome and benefits follow each other: first there is a system, then the work changes, and after that the money comes. If you stop measuring at the first, you just know that it is switched on. A detour is a sign that something still does not work.',
        },
      ],
      situation: {
        scene: 'Three months after an ERP go-live at a packaging maker, the managing director says: “The project was delivered on time and on budget. But stock is still wrong and the planners complain. Was it worth it?” The project has already been closed.',
        ask: 'What do you answer, and what do you propose?',
        model: '“On time and on budget is the output. Whether it was worth it depends on the outcome, and we haven’t measured that yet. I’d look at the usage data for two weeks: where stock is corrected by hand, who confirms late, which Excel lists are still running. That usually points to three or four causes. Fix those, switch off the old ways on a date, and measure stock accuracy every month. Then we can answer your question with numbers.”',
        rubric: [
          'Separates output from outcome',
          'Proposes using the usage data to find causes',
          'Commits to measuring the outcome over time',
        ],
        pushback: {
          lines: [
            '“The project is closed. There’s no budget for more consultancy.”',
            '“The planners always complain. They didn’t want a new system.”',
          ],
          model: '“It doesn’t need a project: one analyst for two weeks and the process owners can do this, and I can coach them. And maybe some complaining is resistance, but the data will show it. If the planners’ Excel holds information the system lacks, that’s a fix, not a mood.”',
          rubric: [
            'Makes the follow-up small and owned by the line',
            'Lets the data separate resistance from real problems',
            'Turns a complaint into a concrete check',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you measure whether a new system is really used, and what you do about shadow systems.',
      terms: [
        {
          term: 'Usage data',
          def: 'What the system logs about who uses it, for what and when; the basis for measuring adoption.',
        },
        {
          term: 'Shadow system',
          def: 'An Excel list, whiteboard or paper form running next to the new system because it does not fit yet.',
        },
        {
          term: 'Workaround',
          def: 'A way round a problem in the system, such as typing a batch number by hand.',
        },
        {
          term: 'Decommissioning',
          def: 'Switching off the old system, usually after a period of read-only access.',
        },
        {
          term: 'Read-only access',
          def: 'Being able to look up data in a system without being able to change anything.',
        },
      ],
    },
  ],
};
