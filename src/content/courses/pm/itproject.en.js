// pm.itproject (English): Leading IT projects: requirements and scope (MoSCoW, MVP), vendor and SaaS selection and contracts, ERP/MES implementation (data migration, cutover, go-live, hypercare), testing and adoption (UAT, training, change).
export default {
  lessons: [
    {
      id: 'pm.itproject.requirements',
      gist: 'A requirement is testable and follows the to-be process, not the old screens: functional says what the system does, non-functional how well.',
      title: 'What a requirement is, and how to write one',
      pre: [
        {
          q: 'A food plant asks its planners what the new MES must do. The list comes back with 240 lines, many of them “just like the old screen, but better”. What is the biggest risk of that list?',
          options: [
            'It is too short to give the vendor a fair and complete price quote',
            'Planners may not write requirements; that is the job of the IT department',
            'It copies the old system instead of describing the new way of working',
            'The vendor will refuse to read and price a list of more than 100 lines',
          ],
          answer: 'It copies the old system instead of describing the new way of working',
          why: 'A wish list built on the old screens rebuilds the old system, including its detours. Requirements should start from how the work will run after go-live.',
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
          q: 'A warehouse manager’s list for a new system has the line: “Print a delivery summary every Friday.” She says the warehouse has always had it, but cannot say who reads it. What do you do with the line?',
          options: [
            'Strike it from the list today, as she cannot say who reads it herself',
            'Make it testable: the summary is printed by Friday at 17:00',
            'Set it aside until someone can say what the summary is used for',
            'Mark it as a Must, because the warehouse has had that summary for years',
          ],
          answer: 'Set it aside until someone can say what the summary is used for',
          why: 'A requirement should improve a step or a decision. If nobody can say which one, the line is probably habit, and the vendor would still price and build it. One person not knowing is no reason to delete it yet; others may use it.',
          hint: 'Ask yourself what a requirement is meant to improve.',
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
          why: 'It says how well the system works (speed under load), not what it does. The other three describe functions.',
        },
        {
          q: 'Which requirement is testable?',
          options: [
            'The system must feel intuitive and logical to the operators on the floor',
            'The system supports the planner as well as possible in his work',
            'The screens look modern and clear, in the company’s own house style',
            'After one hour of training, an operator logs a stop in under 30 seconds',
          ],
          answer: 'After one hour of training, an operator logs a stop in under 30 seconds',
          why: 'Only this one gives a measurable result under stated conditions, so a test can say pass or fail.',
        },
        {
          q: 'For a new system you first describe how the work should run from then on (the to-be process). Why do you do that before you write the requirements?',
          options: [
            'Because the vendor needs the to-be process to calculate the licence price',
            'So the requirements support the new way of working, not the old screens',
            'Because the ISA-95 standard requires a to-be process before any requirement',
            'So the project can skip the user acceptance test at the end',
          ],
          answer: 'So the requirements support the new way of working, not the old screens',
          why: 'Requirements written from the old system rebuild its detours. The to-be process says what the work needs.',
        },
        {
          kind: 'all',
          q: 'A dairy plant collects wishes for a new planning system. Which lines are a solution disguised as a requirement? Select all that apply.',
          options: [
            'The system gets a button that lets the planner print the orders',
            'The planner sees whether the material is in stock for the order',
            'We want a dashboard with red and green boxes for the orders',
            'The shift leader knows before the morning shift which line must change over',
            'The system prepares a little mail for the planners on weekday mornings',
          ],
          answers: [
            'The system gets a button that lets the planner print the orders',
            'We want a dashboard with red and green boxes for the orders',
            'The system prepares a little mail for the planners on weekday mornings',
          ],
          why: 'A button, a dashboard and a little mail are ways of doing something, not a need. The need is what the planner or shift leader must know or decide, such as the material in stock or the changeover. Ask for a button and you get a button, and keep your problem.',
        },
        {
          kind: 'order',
          q: 'Put the steps of writing requirements in the right order.',
          items: [
            'Describe the to-be process, step by step',
            'Ask for each step what the system must do',
            'Write the requirement so that you can test it',
            'Give the testable requirement a number and a source',
          ],
          why: 'First it must be clear how the work runs, then comes what the system must do for each step. After that you make the requirement testable and give it a number and a source, so you can later trace where it came from.',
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
          q: 'In an ERP project, users have labelled 80% of the requirements “essential”. What does that usually mean when the project runs into a setback?',
          options: [
            'The project goes faster, because everyone already knows what matters most',
            'The vendor has to deliver what is essential at its own cost',
            'Testing can be shorter, because the requirements are equally important',
            'There is nothing left to drop, so the date or the budget gives way',
          ],
          answer: 'There is nothing left to drop, so the date or the budget gives way',
          why: 'If almost everything is essential, the scope has no room to absorb a setback. Then time or money absorbs it instead.',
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
          q: 'A project has 450 person-days of build capacity until go-live. Following DSDM’s rule of thumb, how many of those days may the Musts take at most?',
          options: [
            '90 person-days',
            '180 person-days',
            '270 person-days',
            '360 person-days',
          ],
          answer: '270 person-days',
          why: 'Musts typically take no more than 60% of the effort: 0.6 × 450 = 270 person-days.',
          hint: 'Recall how DSDM protects the end date when estimates turn out too low.',
        },
        {
          lintOk: 'What is already in the package feels like a safe Must; the lesson asks what a missing item does to the go-live.',
          q: 'You sort the wishes for a new system into Must, Should, Could and Won’t have. Which question tests whether a wish really is a Must have?',
          hint: 'Ask of each answer: could something that scores yes here still be left out?',
          options: [
            'If it is missing, do we postpone go-live?',
            'Did a senior manager ask for it in the workshop?',
            'Is it already in the vendor’s standard package?',
            'Would users like to have it on the very first day?',
          ],
          answer: 'If it is missing, do we postpone go-live?',
          why: 'If you would go live anyway with a workaround, it is a Should or Could, not a Must.',
        },
        {
          q: 'You sort wishes into Must, Should, Could and Won’t have. Why do you still put a wish on the list when it is not coming this time (Won’t have this time)?',
          hint: 'Think about what the list is for, besides telling the builders what to make.',
          options: [
            'Because the vendor bills per line on the requirements list',
            'So it gets built automatically in the first sprint after go-live',
            'Because DSDM prescribes that a written-down requirement is not deleted any more',
            'So everyone sees it was discussed and it does not creep back in',
          ],
          answer: 'So everyone sees it was discussed and it does not creep back in',
          why: 'Writing it down makes the agreement visible and keeps the discussion from starting again every week.',
        },
        {
          q: 'What does an MVP for an MES go-live look like?',
          hint: 'Test each option on both words behind the letters: minimum and viable.',
          options: [
            'The screens of the new system, but without the reports',
            'The whole process thin but complete, from order to shipment',
            'The full function set for one department, the other departments later',
            'The functions that the partner can build most cheaply and quickly',
          ],
          answer: 'The whole process thin but complete, from order to shipment',
          why: 'People can only work with it if every step of the process is covered, even in a simple form.',
        },
        {
          kind: 'match',
          q: 'A meat processor sorts its wishes for a new MES with MoSCoW. Match each wish to the bin where it belongs.',
          pairs: [
            [
              'Without this we postpone go-live',
              'Must have',
            ],
            [
              'Important, but a temporary workaround will do',
              'Should have',
            ],
            [
              'Nice to have, the first to drop',
              'Could have',
            ],
            [
              'Agreed that it will not come in now',
              'Won’t have',
            ],
          ],
          why: 'The Must test is whether go-live has to wait. A Should has a workaround, a Could is the first to drop, and a Won’t have is deliberately left out but still on the list.',
        },
        {
          q: 'An MES team ranks its requirements by importance and draws the MVP line in that list. What does that line say?',
          options: [
            'What is above it must be ready before you can go live',
            'What is below it is struck off the list for good',
            'What is above it is included in the price of the vendor',
            'What is above it gets built in the first sprint',
          ],
          answer: 'What is above it must be ready before you can go live',
          why: 'The MVP line is the line in the sorted list. Everything above it must be ready to go live; what is below it can come later and is not written off by that.',
        },
        {
          kind: 'all',
          q: 'A meat processor decides its Musts for the go-live of a new MES. Which wishes are a Must? Select all that apply.',
          options: [
            'Being able to trace the batches to the customer, as the law requires for food',
            'A weekly report that the planner can make by hand for the first weeks',
            'Blocking a batch that quality has not released for shipment',
            'Charts in the company style on the screens of the planner',
            'An extra colour theme for the screens on the night shift',
          ],
          answers: [
            'Being able to trace the batches to the customer, as the law requires for food',
            'Blocking a batch that quality has not released for shipment',
          ],
          why: 'A Must is something without which go-live is unsafe or illegal. Tracing batches and blocking unreleased batches belong there. A report by hand is a workaround, and charts or a colour theme are the first to drop.',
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
          q: 'A company has its new SaaS ERP adapted with its own code in 40 places. The vendor releases updates twice a year. What does that mean for the next few years?',
          options: [
            'Every update has to be checked and tested against those 40 adaptations',
            'Nothing changes, because the vendor keeps all custom code up to date for free',
            'The updates are skipped automatically for every part that has been adapted',
            'Testing stops, because the vendor has already tested its own standard',
          ],
          answer: 'Every update has to be checked and tested against those 40 adaptations',
          why: 'Own code sits on top of the standard. Each time the standard changes, someone has to check that the adaptations still work.',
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
          q: 'A company keeps 7 customisations in its SaaS system. The vendor updates 4 times a year, and retesting one customisation takes 2 days per update. How many person-days of retesting is that over 3 years?',
          options: [
            '42 person-days',
            '56 person-days',
            '168 person-days',
            '336 person-days',
          ],
          answer: '168 person-days',
          why: '7 customisations × 4 updates × 2 days × 3 years = 168 person-days, on top of the build cost.',
          hint: 'Customisation costs again at every update, for each piece of own code.',
        },
        {
          q: 'The planners want an extra approval step when closing a work order. The vendor says that can be done with a standard setting. What is that, and what does it mean at updates?',
          options: [
            'Customisation: you must have it tested again whenever the vendor updates',
            'Configuration: a setting you apply yourself, which you must redo after updates',
            'Customisation: a change to the vendor’s standard code, which falls outside the updates',
            'Configuration: a supported setting, which survives updates',
          ],
          answer: 'Configuration: a supported setting, which survives updates',
          why: 'Settings survive updates; own code has to be checked and tested again at every update.',
        },
        {
          q: 'What changes in a fit-to-standard workshop compared with a classic requirements workshop?',
          hint: 'Read the name of the workshop: what is meant to fit what?',
          options: [
            'Users see the standard working and say why it would not fit',
            'Users write down their wishes in more detail, per screen and per field',
            'The vendor decides on its own which requirements are in scope',
            'The workshop is about the technology of the package; users watch without taking part',
          ],
          answer: 'Users see the standard working and say why it would not fit',
          why: 'The question turns from “what do you want?” to “why couldn’t you work like this?”',
        },
        {
          q: 'A metal company holds a new software package against its work and finds 15 points where it does not fit. For which point is own code (customisation) most likely justified?',
          options: [
            'The planners make the weekly plan in their own Excel sheet',
            'The controller has calculated the cost price in his own way for years',
            'A major automotive customer requires its own label format',
            'The standard report has one column more than the planners want',
          ],
          answer: 'A major automotive customer requires its own label format',
          why: 'A demand from a major customer, a legal requirement or something that sets you apart in the market can justify customisation. Someone’s own way of working, however old, is habit.',
        },
        {
          kind: 'all',
          q: 'A plastics processor must later be able to show its customer digitally who approved each work order. Its new SaaS ERP approves differently from how it does now: a gap. Which fit-gap answers can close that gap? Select all that apply.',
          options: [
            'Leave the gap and give the users a paper workaround',
            'Adapt its own process to the standard of the package',
            'Solve it with a setting the vendor supports',
            'Have an extension built next to the system',
            'Have customisation built: own code in the system',
          ],
          answers: [
            'Adapt its own process to the standard of the package',
            'Solve it with a setting the vendor supports',
            'Have an extension built next to the system',
            'Have customisation built: own code in the system',
          ],
          why: 'There are four answers to a gap: adapt the process, configuration, an extension next to the system, or customisation. A paper workaround is none of the four and leaves nothing digital behind.',
        },
        {
          kind: 'match',
          q: 'A team is setting up a new software package for its company. Match each term to what it means.',
          pairs: [
            [
              'Configuration',
              'A supported setting that survives updates',
            ],
            [
              'Customisation',
              'Own code that must be retested at every update',
            ],
            [
              'Sandbox',
              'A practice system with sample data',
            ],
            [
              'Design authority',
              'A small group that decides where the package does not fit, with the lifetime cost in mind',
            ],
          ],
          why: 'Configuration is a setting the vendor supports and so it survives updates; customisation is your own code that has to be retested again and again. The sandbox is the practice system where users see the standard working, and the design authority weighs the cost over the whole lifetime.',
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
          q: 'A grid operator’s old ERP loses support on 31 December, so go-live must come before then. Halfway through, the vendor is four weeks behind. What is usually the best thing to do?',
          options: [
            'Moving go-live to March anyway and paying the old vendor for extra support',
            'Adding more consultants to the team so that it still fits in time',
            'Shortening the testing phase by four weeks to win the time back',
            'Dropping the lowest-priority part of the scope to a later release',
          ],
          answer: 'Dropping the lowest-priority part of the scope to a later release',
          why: 'With a hard date, the scope is the lever. Cutting testing shifts the risk to go-live; more people late in a project rarely helps quickly.',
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
          q: 'A project with a fixed date loses 3 weeks: a team of 9 people, 5 working days a week. Its Coulds add up to 110 person-days and are dropped first. How many person-days of Shoulds must go as well?',
          options: [
            '0 person-days',
            '25 person-days',
            '135 person-days',
            '245 person-days',
          ],
          answer: '25 person-days',
          why: 'The lost capacity is 9 × 3 × 5 = 135 person-days. The Coulds cover 110, so 135 − 110 = 25 person-days of Shoulds must go too.',
          hint: 'Work out the lost capacity first, then see what the reserve already covers.',
        },
        {
          q: 'A sponsor wants to understand the DSDM approach for a project with a hard go-live date. What does DSDM fix and what does it flex?',
          options: [
            'It fixes the scope, and lets time and cost move',
            'It fixes the cost, and lets time and scope move',
            'It fixes nothing and replans the scope per sprint',
            'It fixes time and cost, and flexes the scope',
          ],
          answer: 'It fixes time and cost, and flexes the scope',
          why: 'The reverse of the traditional approach. MoSCoW decides what goes when the scope has to flex.',
        },
        {
          q: 'The steering group wants to see quickly where the chain from requirement to test has gaps. What does a traceability matrix give them?',
          options: [
            'Which Musts have no test and which requirements serve no outcome',
            'Which consultant built which requirement, and how many hours it took',
            'How much a requirement adds to the yearly licence or subscription',
            'Which users have been trained on which screens before go-live',
          ],
          answer: 'Which Musts have no test and which requirements serve no outcome',
          why: 'It links requirement, process step, test and outcome, so gaps in that chain show up.',
        },
        {
          q: 'Three weeks before go-live, users promote Shoulds to Musts out of fear they will never get them otherwise. How do you counter that Must inflation?',
          options: [
            'Freeze the list and forbid any change until go-live',
            'Agree a follow-up release with a date, budget and team',
            'Accept any promotion to Must, to avoid conflict with the users',
            'Let the partner decide which of the Musts are real and which not',
          ],
          answer: 'Agree a follow-up release with a date, budget and team',
          why: 'Users promote Shoulds because they fear they will never get them. A credible next release takes away that fear.',
        },
        {
          kind: 'match',
          q: 'A grid operator is bringing in a new work-order system. Match each example from that project to the term that fits it.',
          pairs: [
            [
              'The go-live of the new system',
              'Output: what the project delivers',
            ],
            [
              'A shorter order lead time',
              'Outcome: the change in performance',
            ],
            [
              'The money that shorter lead time brings',
              'Benefits: the money the change brings',
            ],
            [
              'A planned part of the scope that may drop',
              'Scope contingency: usually the Coulds',
            ],
          ],
          why: 'Go-live is the output, what the project delivers. The outcome is the change in performance, such as a shorter lead time, and the benefits are the money that brings. The scope contingency is the part of the scope that may drop.',
        },
        {
          kind: 'all',
          q: 'A project has a fixed date and budget and is four weeks behind. The requirements are split into Must, Should and Could. Which measures fit the agile approach DSDM? Select all that apply.',
          options: [
            'Take the Coulds out of the plan',
            'Drop the Shoulds if the Coulds are not enough',
            'Move go-live back by a month',
            'Raise the budget to add more people',
            'Agree a follow-up release for what drops',
          ],
          answers: [
            'Take the Coulds out of the plan',
            'Drop the Shoulds if the Coulds are not enough',
            'Agree a follow-up release for what drops',
          ],
          why: 'DSDM fixes time and cost and lets the scope flex: first the Coulds drop, then the Shoulds. A follow-up release makes that credible. Moving the date or raising the budget turns the approach around.',
        },
        {
          q: 'By law a grid operator must send a report to the regulator every quarter. The new system has to produce it, but the project is four weeks behind. What place does the report get in the scope?',
          options: [
            'As a Must that stays, even when you drop other requirements',
            'As a Could, because those drop first when there is a setback',
            'As a Should: a workaround can do for the first months',
            'As Won’t have: the report can come in a follow-up release',
          ],
          answer: 'As a Must that stays, even when you drop other requirements',
          why: 'What the law or the regulator demands cannot flex and is therefore never a Could. The reserve consists of the Coulds, the part that can drop without consequences.',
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
          q: 'A bakery group chooses a SaaS ERP. The subscription is about €137,000 a year and the implementation partner quotes €350,000 to set it up. How does set-up usually compare with the subscription?',
          options: [
            'Setting it up costs about as much as several years of subscription',
            'Setting it up costs a small fraction of one year’s subscription',
            'With SaaS no set-up is needed, so the system works from the first day',
            'The software vendor pays the set-up, as part of the subscription',
          ],
          answer: 'Setting it up costs about as much as several years of subscription',
          why: 'Configuring, migrating data, building interfaces, testing and training take months of work. That bill is often in the same order as several years of licences.',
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
          q: 'A company picks a SaaS system for 40 users at €100 per user per month. The implementation partner quotes €130,000 to set it up, all billed in year one. What does the company pay in the first year?',
          options: [
            '€48,000',
            '€134,000',
            '€178,000',
            '€1,608,000',
          ],
          answer: '€178,000',
          why: 'The subscription is 40 × €100 × 12 = €48,000 a year. With the set-up of €130,000 the first year costs €178,000: much more than the subscription price suggests.',
          hint: 'The subscription price is only part of the bill. Watch what is paid monthly and what once.',
        },
        {
          q: 'What does the implementation partner do?',
          hint: 'The package comes from its maker. What still has to happen before your company can work with it?',
          options: [
            'Develops the software package and releases the updates for it',
            'Runs the servers and the data centre for the SaaS vendor',
            'Checks the vendor’s contract on behalf of the company',
            'Fits the package to you: configuration, data, interfaces',
          ],
          answer: 'Fits the package to you: configuration, data, interfaces',
          why: 'The vendor makes the package; the partner fits it to your company. Often two different companies with two contracts.',
        },
        {
          q: 'How does the cost shift when a company moves from an on-premises licence to SaaS?',
          options: [
            'From yearly operating costs to a one-off investment up front',
            'Nothing shifts: SaaS is just another name for a licence',
            'From a one-off investment to yearly operating costs',
            'From the budget of the plant to the budget of the vendor',
          ],
          answer: 'From a one-off investment to yearly operating costs',
          why: 'A licence is a large payment up front (capex); a subscription is paid each year (opex).',
        },
        {
          q: 'Why does an MES on the floor often keep a local part, even as SaaS?',
          options: [
            'Because SaaS software is not allowed to control machines in a factory',
            'So the line can carry on when the internet connection drops',
            'Because the vendor charges less for data that is stored locally',
            'Because operators find local screens easier than a browser',
          ],
          answer: 'So the line can carry on when the internet connection drops',
          why: 'A line cannot stop for an internet outage. The local part keeps working and sends the data on later.',
        },
        {
          kind: 'match',
          q: 'There are three ways to get a new system. Match each description to the way.',
          pairs: [
            [
              'Custom software that fits exactly and that you keep maintaining yourself',
              'Build it yourself',
            ],
            [
              'Buying a package and running it on your own servers',
              'On-premises',
            ],
            [
              'Using software through the browser while the vendor arranges everything',
              'Rent it as SaaS',
            ],
          ],
          why: 'Building fits exactly but costs you lasting maintenance. On-premises is a bought package on your own servers. With SaaS you rent the package and the vendor handles the rest.',
        },
        {
          kind: 'all',
          q: 'A factory chooses a SaaS MES for the floor. Which points of attention belong to SaaS for a factory? Select all that apply.',
          options: [
            'You pay a licence for the whole package up front',
            'Updates follow the vendor’s schedule, so you test them whenever one arrives',
            'A line cannot stop when the internet connection drops',
            'You manage the servers the system runs on yourself',
            'The data is held by the vendor: where, under what rules, and how do you get it back?',
          ],
          answers: [
            'Updates follow the vendor’s schedule, so you test them whenever one arrives',
            'A line cannot stop when the internet connection drops',
            'The data is held by the vendor: where, under what rules, and how do you get it back?',
          ],
          why: 'With SaaS the updates follow the vendor’s schedule, the system depends on the internet connection and the data is held by the vendor. A licence up front and your own servers belong to on-premises.',
        },
        {
          q: 'Two weeks after the start, the implementation partner of a bakery group says: “That is not in our scope.” What would have prevented it?',
          options: [
            'Putting the contract with the partner on time and materials instead of a fixed price',
            'Choosing on the best demo and the lowest price of the licence for the package',
            'Recording in advance, in one table, who does what, signed by all parties',
            'Taking out the subscription with the vendor for a longer term, at a discount',
          ],
          answer: 'Recording in advance, in one table, who does what, signed by all parties',
          why: 'Tasks without an owner fall between the parties. One table with a row per task, signed by all three, shows in advance who does what.',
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
          q: 'Two MES vendors score 3.55 and 3.65 out of 5 in a weighted comparison. What does that small gap usually mean?',
          options: [
            'The vendor with 3.65 is clearly better and should simply be chosen',
            'The comparison must have been done wrong and has to be repeated fully',
            'Both vendors are too weak and the search has to start again',
            'The gap is within the uncertainty of the scores, so look further',
          ],
          answer: 'The gap is within the uncertainty of the scores, so look further',
          why: 'Scores of 1 to 5 are judgements. A difference of 0.10 can flip with a small change in the weights, so you look at where they really differ.',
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
          q: 'A scoring matrix has these weights: fit 50%, cost 30%, partner 20%. A vendor scores 5 on fit, 2 on cost and 2 on partner. What is its weighted score?',
          options: [
            '2.6',
            '3.0',
            '3.5',
            '9.0',
          ],
          answer: '3.5',
          why: '0.50 × 5 + 0.30 × 2 + 0.20 × 2 = 2.5 + 0.6 + 0.4 = 3.5.',
          hint: 'Each score counts in proportion to its own weight.',
        },
        {
          q: 'What makes a scripted demo different from an ordinary vendor demo?',
          hint: 'Think about what makes it hard to compare two ordinary demos.',
          options: [
            'Each vendor shows your scenarios with your data, on one script',
            'The demo is shorter than usual and shows the highlights',
            'The demo is given in the vendor’s demo environment, with standard sample data',
            'The demo is given by the implementation partner instead of the vendor',
          ],
          answer: 'Each vendor shows your scenarios with your data, on one script',
          why: 'That makes vendors comparable and shows what is really in the standard, instead of a polished tour.',
        },
        {
          q: 'Why do you fix the weights of the scoring matrix before you open the proposals?',
          options: [
            'Because procurement law prescribes the same weights for any company',
            'So nobody can steer the outcome afterwards by changing them',
            'Because the vendors need to know the weights to set their price',
            'So the scoring takes less time once the proposals come in',
          ],
          answer: 'So nobody can steer the outcome afterwards by changing them',
          why: 'Weights chosen after seeing the scores tend to favour the option someone already wanted.',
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
          why: 'It brings out lessons and problems. “Are you satisfied?” usually gets a polite yes.',
        },
        {
          kind: 'order',
          q: 'Put the steps of a vendor selection in the right order.',
          items: [
            'Make a longlist from market research',
            'Send an RFI to see who fits',
            'Choose a shortlist of candidates',
            'Send an RFP with requirements and scenarios',
          ],
          why: 'You start wide with the longlist and weed out with the short questionnaire, the RFI, down to a shortlist. Only then do you ask the remaining vendors for a full proposal and a price with the RFP.',
        },
        {
          kind: 'all',
          q: 'A food company chooses an MES vendor with a scoring table of criteria and weights. In which situations is that table only for show? Select all that apply.',
          options: [
            'The criteria and weights are fixed before the proposals are opened',
            'The IT director already has a favourite before the scores are in',
            'The vendors show the same scenarios with the same data',
            'The weights are changed after the scores are known',
            'Key users score the scenarios during the demo',
          ],
          answers: [
            'The IT director already has a favourite before the scores are in',
            'The weights are changed after the scores are known',
          ],
          why: 'The matrix is only fair if the decision is not already made before the process and the weights do not change after the scores. Fixed criteria in advance, the same scenarios for each vendor and scoring during the demo belong to a good selection.',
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
          q: 'An ERP proposal compares vendors on licence price. Which cost is most often missing from such a comparison?',
          options: [
            'The VAT on the licences and on the partner’s monthly invoices',
            'The hours of your own key users and their replacements',
            'The vendor’s own marketing and sales costs for the deal',
            'The cost of printing and signing the contracts with both parties',
          ],
          answer: 'The hours of your own key users and their replacements',
          why: 'Key users spend months on design, testing and training. If someone has to do their normal job meanwhile, that costs real money, and it is in no vendor’s quote.',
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
          q: 'Four key users each spend 25% of their time on a project for 10 months. Backfill costs €5,000 per full-time month. What is the backfill cost over the project?',
          options: [
            '€12,500',
            '€50,000',
            '€60,000',
            '€200,000',
          ],
          answer: '€50,000',
          why: '4 × 0.25 × 10 = 10 full-time months; × €5,000 = €50,000.',
          hint: 'First turn the part-time hours of all key users into full-time months.',
        },
        {
          q: 'A director compares two ERP quotes and looks only at the price of the licence or subscription. What should the comparison be based on instead?',
          options: [
            'The licence price per user per month, multiplied by the users',
            'The cost of the implementation partner, including travel',
            'The yearly maintenance fee that the vendor charges for support',
            'The TCO: all costs over the lifetime, usually five years',
          ],
          answer: 'The TCO: all costs over the lifetime, usually five years',
          why: 'Including your own hours, interfaces, training, hosting, upgrades and the cost of leaving.',
        },
        {
          q: 'Two SaaS quotes have the same subscription price in year one. One names no cap on the yearly price increase. Why is that a risk?',
          options: [
            'Because every rise stacks on the previous one over five years',
            'Because without a cap the vendor may remove functions from the package',
            'Because indexation is not allowed in Dutch contracts',
            'Because without a cap the number of users is no longer fixed',
          ],
          answer: 'Because every rise stacks on the previous one over five years',
          why: 'At 4% a year, a €120,000 subscription costs about €50,000 more over five years. A cap limits that.',
        },
        {
          q: 'When do you count your own employees’ hours in the TCO?',
          options: [
            'No: they are on the payroll and paid anyway',
            'Once the implementation partner asks you to count them',
            'When they need backfill or push other work aside',
            'Yes for the IT staff, no for the key users from the business',
          ],
          answer: 'When they need backfill or push other work aside',
          why: 'Then the hours cost real money or real capacity, which is almost always so for key users.',
        },
        {
          kind: 'all',
          q: 'The partner quotes the implementation of a SaaS ERP for a metal fabricator. Which costs are often missing from such a quote? Select all that apply.',
          options: [
            'The partner’s hours for the design',
            'Travel costs of the consultants',
            'The configuration that the partner carries out itself',
            'Licences for the test environments',
            'The interfaces with your other systems',
          ],
          answers: [
            'Travel costs of the consultants',
            'Licences for the test environments',
            'The interfaces with your other systems',
          ],
          why: 'Always ask what is not in the quote. Travel costs, licences for test environments and interfaces with your other systems often end up with you. The design and the configuration are in the quote.',
        },
        {
          kind: 'match',
          q: 'A metal fabricator works out what a SaaS ERP will cost in total. Match each term from that calculation to what it is.',
          pairs: [
            [
              'Backfill',
              'Temporary replacement or overtime for key users',
            ],
            [
              'Price indexation',
              'The yearly price increase in the contract',
            ],
            [
              'Exit costs',
              'Getting the data out, migrating and buying out the contract',
            ],
            [
              'Range',
              'An estimate with a minimum and a maximum instead of a single figure',
            ],
          ],
          why: 'Backfill pays for key users’ normal work during the project. Indexation is the yearly rise, exit costs are what leaving costs, and a range shows how uncertain an estimate is.',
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
          q: 'An implementation partner proposes to be paid 40% at signing, 40% after the design and 20% at go-live. What is the main risk for the client?',
          options: [
            'The partner may not be able to start the project on the agreed date',
            'At signing the scope is not yet fixed, so the price can still rise',
            'The last 20% at go-live is too small to keep the partner involved to the end',
            'Most of the money is paid before anything has been proven to work',
          ],
          answer: 'Most of the money is paid before anything has been proven to work',
          why: '80% is paid before testing. If the system then fails in testing, the client has little leverage left.',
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
          q: 'A draft contract pays the partner 30% on 1 June, the day the design is due. What do you change?',
          options: [
            'Move the due date to 1 July, which gives the partner a month of slack',
            'Make it due when you have approved the design, whatever the date is',
            'Make it due when the partner has handed over the design documents',
            'Move this payment to go-live, when the approved system has proven itself',
          ],
          answer: 'Make it due when you have approved the design, whatever the date is',
          why: 'A payment follows an accepted result. A new date is still a date, handing over is not approval, and waiting for go-live leaves the design unpaid for no reason.',
        },
        {
          q: 'What is the main drawback of a fixed price for an implementation?',
          options: [
            'It needs a fixed scope, so every change becomes a negotiation',
            'The client carries all the risk if the work takes longer than planned',
            'The partner can stop working at any moment without notice',
            'It is not allowed for SaaS systems under Dutch contract law',
          ],
          answer: 'It needs a fixed scope, so every change becomes a negotiation',
          why: 'The partner carries the risk, so it defends the scope closely. Changes cost time and money to agree.',
        },
        {
          q: 'After two years a company wants to move from its SaaS ERP to another package, but the vendor delivers the data only in its own format and after months. Which clause should have covered that?',
          options: [
            'An SLA: availability and response times of support',
            'A data processing agreement: what the vendor may do with personal data',
            'An exit clause: format, term, cost and deletion of the data',
            'A milestone payment: paying after an accepted result',
          ],
          answer: 'An exit clause: format, term, cost and deletion of the data',
          why: 'Format, time, cost and when the vendor deletes it. Without it, leaving gets expensive: vendor lock-in.',
        },
        {
          q: 'A company buys a SaaS package. Under what condition does the GDPR require a data processing agreement with the vendor?',
          options: [
            'For any software package the company buys, even without personal data',
            'When the vendor processes personal data on behalf of the company',
            'Once the data is stored on servers outside the European Union',
            'For systems with more than 250 users or 1,000 records',
          ],
          answer: 'When the vendor processes personal data on behalf of the company',
          why: 'Then the vendor is a processor, and the GDPR requires a contract on what it may do with the data and how it protects it.',
        },
        {
          kind: 'all',
          q: 'A food company negotiates a SaaS subscription for its ERP. Which agreements do you want to record? Select all that apply.',
          options: [
            'A cap on the yearly price increase',
            'That the number of users cannot go down after the start',
            'That you can also reduce the number of users',
            'Which test environments are included in the price',
            'That the vendor may raise the price yearly without a limit',
          ],
          answers: [
            'A cap on the yearly price increase',
            'That you can also reduce the number of users',
            'Which test environments are included in the price',
          ],
          why: 'Look at the cap on price indexation, whether you can reduce the number of users and not only raise it, and what is included, such as test environments. Not being able to reduce and raising without a limit work against you.',
        },
        {
          kind: 'match',
          q: 'Match each contract term to what it arranges.',
          pairs: [
            [
              'Fixed price',
              'Price and scope in advance, the risk lies with the partner',
            ],
            [
              'Time and materials',
              'Paying per hour worked, steering hard yourself',
            ],
            [
              'Milestone payment',
              'Paying after an accepted result',
            ],
            [
              'Exit clause',
              'How you get the data back when the contract ends',
            ],
          ],
          why: 'With a fixed price the risk lies with the partner, with time and materials you pay the hours worked. A milestone payment hangs on an accepted result, and an exit clause arranges getting the data back.',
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
          q: 'A dairy group with three plants is introducing a new MES. What is the main advantage of starting at one plant first?',
          options: [
            'Less production is at risk at once, and you learn before the rest',
            'It is cheaper than switching the plants over simultaneously',
            'The vendor gives a large discount on the licences for a pilot plant',
            'The old system can be switched off sooner at the three plants',
          ],
          answer: 'Less production is at risk at once, and you learn before the rest',
          why: 'A phased start limits the damage of a bad go-live and lets you fix the plan before the bigger plants follow.',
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
          q: 'A wholesaler has one site, where sales, stock and purchasing handle each order within the hour. The project lead asks whether to switch these departments over together or one at a time. Which reasoning holds?',
          options: [
            'Big bang, because one training round and one weekend make it the safer way',
            'Phased, because stock and purchasing are untouched while sales goes first',
            'Phased, because a department can then iron out its own order errors in peace',
            'Big bang, because a split would send orders back and forth between systems',
          ],
          answer: 'Big bang, because a split would send orders back and forth between systems',
          why: 'With departments this tightly linked, going one at a time would need temporary links between old and new for almost every order. One switchover avoids them, at the price of more risk on that day.',
          hint: 'Think about how an order travels through this company.',
        },
        {
          q: 'What does go-live mean?',
          hint: 'Think of the word live, as in a live broadcast. What counts from that moment?',
          options: [
            'The day the vendor delivers the software and the first licences',
            'The day the first test starts in the new test environment',
            'The day the contracts with the vendor and partner are signed',
            'The day the new system becomes the official one for new work',
          ],
          answer: 'The day the new system becomes the official one for new work',
          why: 'From go-live, new orders and stock movements go only into the new system; the legacy system is no longer used for new work.',
        },
        {
          q: 'What is the main drawback of a phased rollout?',
          options: [
            'The whole company is at risk at once, on a single day',
            'Temporary interfaces and a longer project cost extra',
            'You cannot learn anything from the first site for the next',
            'The users at the later sites get no training',
          ],
          answer: 'Temporary interfaces and a longer project cost extra',
          why: 'Old and new systems must talk to each other for a while, and the project takes longer. That is the price of a smaller risk.',
        },
        {
          q: 'Chocolate maker Hershey went live with new systems in 1999 and then had serious trouble delivering. What lesson about planning a go-live does this teach?',
          options: [
            'Always use a big bang to keep the pain short',
            'Never use one system for orders and stock',
            'Never go live in your peak season',
            'Always go live on a Monday morning',
          ],
          answer: 'Never go live in your peak season',
          why: 'Hershey went live as the Halloween orders came in and could not deliver about 100 million dollars of orders that season.',
        },
        {
          kind: 'match',
          q: 'A dairy group is bringing in new software. Match the two systems and the two project phases to their descriptions.',
          pairs: [
            [
              'The business system for orders, purchasing, stock and costs',
              'ERP',
            ],
            [
              'The system on the floor that controls and records orders per line',
              'MES',
            ],
            [
              'Comparing the standard with your process',
              'Explore',
            ],
            [
              'Building and testing',
              'Realize',
            ],
          ],
          why: 'An ERP is the business system for orders, purchasing, stock and costs; an MES controls orders per line on the floor. In SAP Activate, explore is comparing the standard with your process and realize is building and testing.',
        },
        {
          kind: 'all',
          q: 'A dairy plant is thinking about a big bang. Which statements belong to a big bang? Select all that apply.',
          options: [
            'The sites and departments switch on the same day',
            'One site goes first and the rest learn from it',
            'There are no temporary links between old and new',
            'The project takes longer because of temporary links',
            'The whole company is at stake at the same time',
          ],
          answers: [
            'The sites and departments switch on the same day',
            'There are no temporary links between old and new',
            'The whole company is at stake at the same time',
          ],
          why: 'With a big bang everything switches on one day. That gives one changeover without temporary links, but everything is at stake at the same time. A pilot and a longer project with temporary links belong to phased.',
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
          q: 'In a trial run of an ERP data migration, 79 of 9,950 articles are rejected. What is the right reaction?',
          options: [
            'Accept it: more than 99% loaded is good enough to go live with',
            'Load the 79 articles by hand during the go-live weekend, one by one',
            'Leave them out of the new system for good, since nobody will miss them',
            'Find each cause and have the data owners fix it before the next trial',
          ],
          answer: 'Find each cause and have the data owners fix it before the next trial',
          why: 'Each rejected article may have stock or open orders. The cause is usually in the data, and the business has to fix it before the real migration.',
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
            'Before you move data, you clean it. Data cleansing means removing duplicates, articles nobody has used for years, wrong units and empty fields. Rubbish in the old system becomes rubbish in the new one.\n\nCleaning is work for the business, the people who own the data, such as purchasing for suppliers and engineering for bills of materials. IT can show what is wrong, but cannot know which of two near-identical articles is the real one.',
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
          q: 'After a trial load, the article count and the stock value match the old system. What do you still compare before anyone signs?',
          options: [
            'The totals after a second load, as one matching run may be a lucky one',
            'The quantities in each warehouse, as two errors can cancel out in a total',
            'The order history of past years, as the planners will want to look things up',
            'The loading time per warehouse, as a slow step can upset the weekend plan',
          ],
          answer: 'The quantities in each warehouse, as two errors can cancel out in a total',
          why: 'Reconciliation also compares quantities per warehouse: a total can match while the stock sits in the wrong place.',
        },
        {
          q: 'Master data is the basic information that stays the same for a long time and is used by many orders. Which of these belongs to it?',
          options: [
            'A bill of materials of an end product',
            'An open customer order for next week',
            'The stock on a pallet in the warehouse',
            'An unpaid invoice from a supplier',
          ],
          answer: 'A bill of materials of an end product',
          why: 'Master data is fixed information that many orders use. Open orders, stock and invoices are open items on the day of go-live.',
        },
        {
          lintOk: 'Clients often expect the partner to clean the data; the partner cannot know which items are right.',
          q: 'In the trial migration 2,500 items turn out to be duplicate or unused. Who should do most of the cleansing work?',
          options: [
            'The implementation partner, as part of its quote',
            'The IT department, because it manages the old system',
            'The business, the people who own the data',
            'The project manager, because it monitors progress',
          ],
          answer: 'The business, the people who own the data',
          why: 'IT can show what is wrong, but only purchasing, engineering and planning know which data is correct.',
        },
        {
          q: 'After you load data into a new system comes reconciliation. What do you do then?',
          hint: 'Think about what the business needs to see before it trusts the new data.',
          options: [
            'Load the data a second time to be sure that it all arrived',
            'Compare the numbers in old and new and explain every difference',
            'Delete the records that were rejected, so the counts match again',
            'Ask the vendor to check and sign off the migrated data for you',
          ],
          answer: 'Compare the numbers in old and new and explain every difference',
          why: 'Counts, quantities and values per warehouse, signed off by the business: that is your proof the data arrived correctly.',
        },
        {
          kind: 'order',
          q: 'Put the steps of a data migration in the right order.',
          items: [
            'Extract the data from the old system',
            'Transform the data to the new structure',
            'Load the data into the new system',
          ],
          why: 'First you extract the data from the old system, then you transform it to the new structure, and only then do you load it into the new system.',
        },
        {
          kind: 'all',
          q: 'A maker of metal parts moves data to a new ERP. Which data do you take along? Select all that apply.',
          options: [
            'The orders of years ago, for the history',
            'The items that are still in use',
            'The bills of materials and routings of the products',
            'Items that nobody has used for years',
            'The open customer orders on the day of go-live',
          ],
          answers: [
            'The items that are still in use',
            'The bills of materials and routings of the products',
            'The open customer orders on the day of go-live',
          ],
          why: 'You take master data along, such as items, bills of materials and routings, and the open items on go-live day. History stays in the old system or in an archive, and items that nobody has used for years belong in the archive.',
        },
        {
          q: 'The business starts cleansing the data only at the third trial migration, a few weeks before go-live. What usually happens?',
          options: [
            'The vendor cleanses the data automatically during loading',
            'There is no time left and dirty data goes live to be fixed later',
            'The trial migration succeeds anyway, because loading repairs the errors',
            'The business can calmly finish it in the week before go-live',
          ],
          answer: 'There is no time left and dirty data goes live to be fixed later',
          why: 'Cleansing takes weeks, and at the third trial that turns out too late. Then dirty data goes live “to be fixed later”, and that rarely happens. Loading does not repair errors.',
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
          q: 'You switch to another system over a weekend. Going back to the old one takes 10 hours, and the first shift starts on Monday at 06:00. Why do you agree in advance on a time after which you no longer go back?',
          options: [
            'After it, a restore would not finish in time and new work would be lost',
            'Because the vendor charges a large extra fee for the work after that moment',
            'Because Dutch law prescribes a cutover plan with such a moment',
            'Because the key users and the partner go home at that moment',
          ],
          answer: 'After it, a restore would not finish in time and new work would be lost',
          why: 'Going back takes time, and work done in the new system after that point would have to be redone. So you fix the last safe moment to decide in advance.',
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
          q: 'On Saturday it is decided that the new system will not go live. Some lines ran that morning and wrote their output on paper. The plan already says how to switch the old system back on. What is still missing?',
          options: [
            'Who enters the weekend’s paper records into the new system, and by when',
            'Who keeps the old system frozen until a new date is set, and how',
            'Who enters the weekend’s paper records into the old system, and by when',
            'Who repeats the final stock count for the new system, and by what time',
          ],
          answer: 'Who enters the weekend’s paper records into the old system, and by when',
          why: 'After a no the old system carries on, so what was noted on paper belongs there and the freeze ends.',
        },
        {
          q: 'On Friday at 18:00 the freeze from the cutover plan starts. What does that mean for the planners and the warehouse?',
          hint: 'Think about what has to hold still so that the data can be moved safely.',
          options: [
            'The new system goes down once more for a final test round',
            'The partner stops the configuration and test work until the go/no-go',
            'From that moment nothing new goes into the old system',
            'The old system goes down completely, so nobody can look into it any more',
          ],
          answer: 'From that moment nothing new goes into the old system',
          why: 'Then the last data can be counted and moved without it changing underneath you. Weekend production goes on paper.',
        },
        {
          q: 'The go/no-go is planned for Saturday at 12:00. The partner and the vendor both advise going ahead. Who decides?',
          options: [
            'The implementation partner, because it knows the system best',
            'A named person on the client side, such as the sponsor',
            'The software vendor, because it carries the product risk',
            'The key users together, by a majority vote in the war room',
          ],
          answer: 'A named person on the client side, such as the sponsor',
          why: 'Against criteria agreed in advance. The partner has an interest in going ahead, so it advises but does not decide.',
        },
        {
          q: 'The plan for the go-live weekend calls Sunday 08:00 the point of no return. What does that mean for a problem that appears after it?',
          options: [
            'You restore the old system, even if it costs the first shift on Monday',
            'You pause the new system until the vendor has found the cause',
            'You start a new go/no-go with the key users, who can then roll back',
            'You fix it forward in the new system; restoring would cost more',
          ],
          answer: 'You fix it forward in the new system; restoring would cost more',
          why: 'After it, problems are fixed forward in the new system, because going back would cost more than fixing.',
        },
        {
          kind: 'match',
          q: 'Match each term of the cutover weekend to what it means.',
          pairs: [
            [
              'Cutover',
              'The planned changeover from old to new',
            ],
            [
              'Cutover plan',
              'The script for the weekend, hour by hour',
            ],
            [
              'Freeze',
              'From then on nothing new goes into the old system',
            ],
            [
              'Dress rehearsal',
              'A complete, timed trial of the weekend',
            ],
          ],
          why: 'The cutover is the changeover, the plan is the script for it. The freeze keeps the old system still, and the dress rehearsal practises the whole weekend with a stopwatch.',
        },
        {
          kind: 'all',
          q: 'On Saturday a snack maker decides whether the new system really goes live (the go/no-go). Which of these are sound grounds for saying yes or no? Select all that apply.',
          options: [
            'The reconciliation of stock and open orders is within tolerance',
            'The weekend has begun, so we are too far in to stop now',
            'The key interfaces work',
            'There are no open blocking findings left',
            'The partner would like to carry on',
          ],
          answers: [
            'The reconciliation of stock and open orders is within tolerance',
            'The key interfaces work',
            'There are no open blocking findings left',
          ],
          why: 'A go/no-go tests criteria agreed in advance: reconciliation within tolerance, the key interfaces and no open blocking findings. “We are too far in” and the partner’s wish are not criteria.',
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
          q: 'Four weeks after an ERP go-live, the number of new tickets has fallen by 75%. Is that enough to end hypercare?',
          options: [
            'Yes, a drop of 75% in new tickets shows that the system is stable now',
            'Yes, as long as the implementation partner also agrees that it is stable',
            'Not on its own: check stuck messages and the first month-end close too',
            'No, hypercare has to last at least six months after go-live',
          ],
          answer: 'Not on its own: check stuck messages and the first month-end close too',
          why: 'Fewer tickets can also mean people have found workarounds. The business numbers show whether the work really runs.',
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
          q: 'A sauce maker goes live with a new ERP on Monday. Sales has planned a big promotion for that same week. What do you advise before go-live?',
          options: [
            'Keep the promotion, and build up a large extra stock beforehand as a buffer',
            'Keep the promotion, and count the warehouse stock twice a day during that week',
            'Move the promotion to a later week and end hypercare once week 1 is calm',
            'Move the promotion to a later week and build up some extra stock beforehand',
          ],
          answer: 'Move the promotion to a later week and build up some extra stock beforehand',
          why: 'Performance usually dips in the first weeks. Planning for it means fewer orders in week 1 and stock built up before go-live. Stock alone does not help if the warehouse cannot ship the extra orders during the dip.',
          hint: 'Think about how much the first weeks after go-live can carry.',
        },
        {
          q: 'After go-live a problem from the night shift goes through emails and waiting for the partner before it is fixed. What do you set up in hypercare to shorten that?',
          options: [
            'A war room: key users, partner and IT together in one room or channel',
            'An extra steering group that decides weekly on the extra budget',
            'A separate training room where users practise before their shift',
            'A service agreement with the partner with a fixed response time of two days',
          ],
          answer: 'A war room: key users, partner and IT together in one room or channel',
          why: 'So a problem goes from report to fix without emails and waiting.',
        },
        {
          q: 'The project team wants to end hypercare after four weeks and asks what the decision should rest on. Which is the best criterion?',
          options: [
            'The planned end date in the project plan and the contract has been reached',
            'The implementation partner declares in writing that the system is stable',
            'The number of new tickets is lower than in the week before',
            'No priority-1 tickets for two weeks, first month-end close done',
          ],
          answer: 'No priority-1 tickets for two weeks, first month-end close done',
          why: 'Exit criteria based on what really runs, not a date or a single trend.',
        },
        {
          q: 'Planners type a batch number by hand because the scanner cannot read it, and the work runs. Why do you still log that workaround as a ticket?',
          options: [
            'Because the partner sends a separate invoice per logged ticket',
            'Because workarounds otherwise quietly become permanent',
            'Because the law makes registering workarounds mandatory',
            'Because a higher ticket count looks good in the steering group',
          ],
          answer: 'Because workarounds otherwise quietly become permanent',
          why: 'A workaround is a problem that has not been fixed. Unlogged, nobody fixes it.',
        },
        {
          kind: 'match',
          q: 'Match each hypercare term to what it is.',
          pairs: [
            [
              'War room',
              'Key users, partner and IT together in one room or channel',
            ],
            [
              'Floor support',
              'People who know the system, at the lines and in the warehouse',
            ],
            [
              'Ticket',
              'A recorded report with a description, a priority and an owner',
            ],
            [
              'Priority 1',
              'A line has stopped or you cannot ship',
            ],
          ],
          why: 'The war room keeps the lines short, floor support stands at the lines themselves and a ticket records a problem with an owner. Priority 1 is the worst: a line that has stopped or cannot ship.',
        },
        {
          kind: 'all',
          q: 'A grid operator looks at its business numbers during hypercare. Which numbers tell whether the new system is stable? Select all that apply.',
          options: [
            'The number of tickets that came in during week 1',
            'Orders that were shipped on time',
            'Messages stuck between MES and ERP',
            'The number of the partner’s consultants on the floor',
            'Invoices that were sent',
          ],
          answers: [
            'Orders that were shipped on time',
            'Messages stuck between MES and ERP',
            'Invoices that were sent',
          ],
          why: 'Besides the tickets you look at the business numbers: orders shipped on time, production confirmed within the shift, messages stuck between MES and ERP and invoices sent.',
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
          q: 'In an MES project, who should carry out the user acceptance test?',
          options: [
            'The implementation partner, because it knows the system best',
            'An external test agency, so that the test stays fully independent',
            'The IT department, because it will maintain the system after go-live',
            'The future users, such as planners, shift leaders and quality staff',
          ],
          answer: 'The future users, such as planners, shift leaders and quality staff',
          why: 'Only the people who will do the work can judge whether the system supports it. The partner has already tested its own configuration.',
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
          q: 'A UAT round has 50 test scripts of 3 hours each. 5 key users are each freed for 10 hours a week. How many weeks does one round take?',
          options: [
            '3 weeks',
            '10 weeks',
            '15 weeks',
            '30 weeks',
          ],
          answer: '3 weeks',
          why: '50 × 3 = 150 hours of testing. 5 × 10 = 50 hours a week. 150 / 50 = 3 weeks.',
          hint: 'Compare the hours the round needs with the hours the team has each week.',
        },
        {
          q: 'What does the chain test check?',
          hint: 'Put the word chain next to each option and ask what it would be a chain of.',
          options: [
            'Whether a whole process runs across all systems',
            'Whether one screen works correctly on its own',
            'Whether the server is fast enough for all users at once',
            'Whether the users like working with the system',
          ],
          answer: 'Whether a whole process runs across all systems',
          why: 'For example order to MES to label to shipment to invoice. The UAT then checks whether it supports the users’ work.',
        },
        {
          q: 'Why do you test with data from the mock migration instead of invented data?',
          options: [
            'Because invented test data is not allowed under the GDPR',
            'Because migrated data is faster to load into the test system',
            'Because key users spot errors in data they recognise',
            'Because the partner asks for it in its standard test plan',
          ],
          answer: 'Because key users spot errors in data they recognise',
          why: 'A wrong unit or a missing routing step stands out in familiar articles. With invented data it stays hidden.',
        },
        {
          q: 'A key user says during the UAT: “It would be handy if this screen also showed the customer’s phone number.” What happens with that?',
          options: [
            'It is logged as a failed test script with severity 1',
            'It goes to the change process as a new wish',
            'The partner adds it straight away, since it is small',
            'The UAT is stopped until the partner has changed the screen',
          ],
          answer: 'It goes to the change process as a new wish',
          why: 'UAT checks the agreed requirements. New wishes are decided in the change process, with their impact.',
        },
        {
          kind: 'match',
          q: 'A food company prepares the UAT. Match each term to what it means.',
          pairs: [
            [
              'Key user',
              'Experienced employee of a department who helps test the system',
            ],
            [
              'Test script',
              'A scenario spelled out in steps, input and expected result',
            ],
            [
              'System test',
              'The partner tests its own configuration',
            ],
            [
              'Sign-off',
              'Formal acceptance by the process owners',
            ],
          ],
          why: 'Key users test with scenarios, a script spells a scenario out, the system test is the partner’s own work and sign-off is the formal acceptance by the process owners.',
        },
        {
          kind: 'all',
          q: 'A plastics processor needs testers for the user acceptance test (UAT) of a new system and asks the key users. What is true about key users? Select all that apply.',
          options: [
            'They are experienced employees of a department',
            'They come from the partner and know the configuration',
            'They later train their colleagues',
            'They are no longer involved in the project after the UAT',
            'They are employees of the software vendor',
          ],
          answers: [
            'They are experienced employees of a department',
            'They later train their colleagues',
          ],
          why: 'Key users are experienced employees of a department, help test the system and later train their colleagues. It is not the partner or the vendor who does the UAT. Let the builder test and everything works: they step over the loose paving slab without thinking.',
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
          q: 'During a UAT, a key user logs 23 problems. After the daily review, 6 turn out not to be faults in the system. What might those 6 be?',
          options: [
            'Wrong test data, a training gap or a new wish',
            'Faults that the partner is trying to hide from the client',
            'Problems that will solve themselves after go-live',
            'Faults in the vendor’s standard that nobody can fix',
          ],
          answer: 'Wrong test data, a training gap or a new wish',
          why: 'Not every deviation is a fault in the system. Sorting them quickly keeps the partner working on real faults.',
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
          q: 'In the last week of the UAT, the pass rate is just below the agreed 95%. The partner proposes to make the threshold 90%, so the phase can close on time. What is the best response?',
          options: [
            'Accept 90% and tell the steering group, since no severity 1 is open',
            'Hold the agreed level and let the steering group weigh a later closing date',
            'Drop the failed scripts from the set, so the pass rate reaches the agreed level',
            'Hold the agreed level and count the scripts with a workaround as passed',
          ],
          answer: 'Hold the agreed level and let the steering group weigh a later closing date',
          why: 'Exit criteria are agreed before the test so that they are not bent when the result disappoints. Missing them is a decision about time and risk, for the steering group.',
          hint: 'Think about why the criteria were fixed before testing started.',
        },
        {
          q: 'What is the difference between severity and priority?',
          options: [
            'Severity is set by the partner, priority by the software vendor',
            'They are the same: two words for one and the same scale',
            'Severity is the impact; priority is how fast it must be fixed',
            'Severity applies during the UAT, and priority is for after go-live',
          ],
          answer: 'Severity is the impact; priority is how fast it must be fixed',
          why: 'Priority usually follows severity, but a date, such as a customer launch, can raise it.',
        },
        {
          q: 'A defect found in testing has been fixed. Why do you then run a regression test as well?',
          hint: 'Compare it with the retest of the defect itself: why would a team need both?',
          options: [
            'To check that the fix itself really works for the defect that was logged',
            'To train the users on the changed screens after the fix',
            'Because the contract requires two separate test runs per defect',
            'To check that the fix has not broken something that passed earlier',
          ],
          answer: 'To check that the fix has not broken something that passed earlier',
          why: 'The retest checks the fix; the regression test checks the rest.',
        },
        {
          q: 'A key user finds a defect in the user acceptance test. Partner and client disagree on how severe it is. Who should have the last word on that?',
          options: [
            'The partner, because it has to build the fix',
            'The process owner on the client side',
            'The test coordinator, because it leads the triage',
            'The key users, because they run the scripts',
          ],
          answer: 'The process owner on the client side',
          why: 'The process owner knows the impact on the work. If the partner can lower severity alone, the exit criteria lose their force.',
        },
        {
          kind: 'order',
          q: 'A UAT defect follows a fixed route. Put the steps in the right order.',
          items: [
            'The tester logs the defect with steps and screenshot',
            'The triage decides whether it is a fault and how severe',
            'A fix is made',
            'The tester runs the script again: the retest',
            'The defect is closed',
          ],
          why: 'You log the defect first, then the triage sorts it. After the fix comes the retest, and only when it passes is the defect closed.',
        },
        {
          kind: 'match',
          q: 'A key user logs defects during the UAT. Match each situation to its severity.',
          pairs: [
            [
              'You cannot book stock',
              'Severity 1',
            ],
            [
              'A serious problem, but with a workaround',
              'Severity 2',
            ],
            [
              'A minor inconvenience on a screen',
              'Severity 3',
            ],
            [
              'A typo in a label',
              'Severity 4',
            ],
          ],
          why: 'Severity 1 blocks the process, severity 2 is serious but has a workaround, severity 3 is minor and severity 4 is cosmetic, such as a typo.',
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
          q: 'On the Monday of an MES go-live, ten operators cannot confirm their orders: “No authorisation.” What was most likely skipped?',
          options: [
            'The data migration of the operators’ open orders',
            'The training of the operators on the new screens',
            'Testing with the real user accounts and their roles',
            'The contract clause on user licences with the vendor',
          ],
          answer: 'Testing with the real user accounts and their roles',
          why: 'Testers often work with broad test accounts. Whether every real user has the right rights only shows when you test with their own accounts.',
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
          q: 'Key users have trained their colleagues for a new MES and will help at the line in the first weeks. They all work days, but the lines also run at night. What do you arrange?',
          options: [
            'Plan some of the key users into the night shifts during those first weeks',
            'Give the night shift the helpdesk number and a quick card for the tasks',
            'Have the key users go through the night’s problems with them in the morning',
            'Have a partner consultant repeat the training for the nights in week four',
          ],
          answer: 'Plan some of the key users into the night shifts during those first weeks',
          why: 'The first help on the floor is a colleague who knows the work and the system, and the night needs that as much as the day.',
        },
        {
          q: 'The night shift of a meat processor has to work with the new MES on Monday. How do you best train the operators?',
          options: [
            'Only their own role’s tasks and screens, in the training environment',
            'Every function of the system, in case they have to stand in',
            'First only the managers, who pass it on to their teams',
            'One demo session for the whole department in a classroom, with demo data',
          ],
          answer: 'Only their own role’s tasks and screens, in the training environment',
          why: 'Shorter, more relevant and easier to remember. Backups get extra training for the role they cover.',
        },
        {
          q: 'In the new ERP, an employee can both create a supplier and pay that supplier’s invoice. What is the problem here?',
          options: [
            'An authorisation problem: the role has too few rights to finish the work',
            'A training problem: people should be able to do the tasks of their own role',
            'A testing problem: training and testing were done by the same people',
            'Segregation of duties: one person may not do both steps',
          ],
          answer: 'Segregation of duties: one person may not do both steps',
          why: 'Such as creating a supplier and paying it. The roles in the system must keep those apart, and auditors check it.',
        },
        {
          q: 'Why train in a training environment and not on the real system?',
          hint: 'Picture a training after go-live, when the real system is running. Which reasons would still hold?',
          options: [
            'Because the real system is too slow when many people log in at once',
            'So practice orders stay apart and the data can be reset each session',
            'Because the vendor charges a fee per training session on the live system',
            'Because the real system is not switched on until the go-live weekend',
          ],
          answer: 'So practice orders stay apart and the data can be reset each session',
          why: 'A copy with your own data gives meaning without risk, and resetting gives every group the same start.',
        },
        {
          kind: 'match',
          q: 'A meat processor prepares the training for the new MES. Match each term to what it is.',
          pairs: [
            [
              'Role',
              'A set of tasks with the screens and rights that go with it',
            ],
            [
              'Authorisation',
              'What a role may see and do in the system',
            ],
            [
              'Train-the-trainer',
              'The partner trains the key users, who train their colleagues',
            ],
            [
              'Training readiness',
              'The share of users per role who are trained and can log in',
            ],
          ],
          why: 'A role is a set of tasks with screens and rights, an authorisation decides what that role may do, with train-the-trainer key users pass the training on, and readiness measures per role who is trained and can log in.',
        },
        {
          kind: 'all',
          q: 'A food company plans the training for a new MES. Which choices avoid the classic mistakes? Select all that apply.',
          options: [
            'A classroom with demo data for the whole department',
            'Training shortly before go-live',
            'Training the day shift and letting the rest follow',
            'Putting the night shift and the weekend crew on the schedule',
            'Creating and testing accounts well in advance',
          ],
          answers: [
            'Training shortly before go-live',
            'Putting the night shift and the weekend crew on the schedule',
            'Creating and testing accounts well in advance',
          ],
          why: 'Training shortly before go-live is not forgotten, the night and weekend crews belong on the schedule and you create and test accounts well in advance. A classroom with demo data and training the day shift only are the classic mistakes.',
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
          q: 'Eight weeks after an MES go-live, the planners still keep their own Excel planning next to the new system. What is the most useful first reaction?',
          options: [
            'Forbid the Excel file and have IT block it on the company network at once',
            'Wait: it will stop by itself once people get used to it',
            'Ask the vendor to build an export from the system to the planners’ Excel',
            'Ask the planners what the Excel file gives them that the system does not',
          ],
          answer: 'Ask the planners what the Excel file gives them that the system does not',
          why: 'A shadow file is usually a signal that something is missing or wrong in the system. Find that first, then remove the file.',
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
          q: 'A line confirms its orders in the MES in one batch the next morning. The weekly report shows that each order has been confirmed. Which conclusion is sound?',
          options: [
            'The report shows use: the orders are in, so the line has adopted the system',
            'The report leaves out accuracy: right quantities are what shows real use',
            'The report leaves out timing: during the shift the system was out of date',
            'The report shows a training gap: the shift should redo the confirming lesson',
          ],
          answer: 'The report leaves out timing: during the shift the system was out of date',
          why: 'Usage data also shows when something was recorded. Orders entered after the fact mean the system does not yet follow the work, even if each order ends up in it.',
          hint: 'Ask what the report measures, and what it leaves open.',
        },
        {
          q: 'Months after go-live the planners still run their own Excel list next to the new MES. What do you call that, and what does it tell you?',
          options: [
            'A shadow system: the system lacks something the list provides',
            'A test system: the planners are still practising and use the list as a copy',
            'A learning phase: the planners are getting used to it and the list will fade out',
            'The old system as an archive, kept for the history',
          ],
          answer: 'A shadow system: the system lacks something the list provides',
          why: 'A signal that something is missing in the system. Find out what it adds, then fix that.',
        },
        {
          q: 'Why do you give the old system read-only access for a fixed period?',
          options: [
            'Because the software vendor requires it in the licence terms',
            'So the old system keeps running as the backup if the new one fails',
            'People can look up history, but cannot go back to working in it',
            'Because old data cannot be archived in any other way',
          ],
          answer: 'People can look up history, but cannot go back to working in it',
          why: 'As long as the old system is writable, some people will go back to it. After the period, archive.',
        },
        {
          q: 'After go-live some users still do not work in the new system. What is the best approach?',
          options: [
            'Block the old system on the very first day, whatever their reasons may be',
            'Find them in the data, ask why, fix the top reasons, then set an end date',
            'Enforce use among the team leaders first and let the rest follow',
            'Make them take a mandatory e-learning and then close access to the old system',
          ],
          answer: 'Find them in the data, ask why, fix the top reasons, then set an end date',
          why: 'Listening first finds real problems; a date makes sure the old way does end.',
        },
        {
          kind: 'all',
          q: 'Eight weeks after go-live a cable factory wants to know whether people really use the new system. Which data show that? Select all that apply.',
          options: [
            'The share of production confirmed within the shift',
            'The satisfaction of the board with the system',
            'The number of manual stock corrections',
            'Orders entered after the fact',
            'The size of the quote for the system',
            'The number of users who log in per week',
          ],
          answers: [
            'The share of production confirmed within the shift',
            'The number of manual stock corrections',
            'Orders entered after the fact',
            'The number of users who log in per week',
          ],
          why: 'Usage data come from what the system logs: who uses it, for what and when. An opinion of the board or the size of a quote is not in the transactions.',
        },
        {
          kind: 'match',
          q: 'A cable factory looks at the results of the new system. Match each term to what it is.',
          pairs: [
            [
              'Workaround',
              'A way round a problem in the system',
            ],
            [
              'Output',
              'The go-live itself',
            ],
            [
              'Outcome',
              'A change in performance',
            ],
            [
              'Benefit',
              'The money that change brings',
            ],
          ],
          why: 'A workaround is a way round a problem. In the chain, go-live is the output, the change in performance the outcome and the money the benefit.',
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
