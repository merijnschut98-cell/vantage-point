// pm.scaled (English): Scaling: SAFe and beyond: SAFe basics, portfolio and Lean budgets, hardware and software together (stage-gate plus agile), and other ways to scale with the criticism.
export default {
  lessons: [
    {
      id: 'pm.scaled.why',
      gist: 'Eight good Scrum teams get stuck on dependencies; a train with fixed roles and a fixed rhythm lets them deliver as one whole.',
      title: 'Eight teams, one train',
      pre: [
        {
          q: 'Eight teams build one system together. Each team makes its own planning and does not look at that of the others. What goes wrong first?',
          options: [
            'The teams are too small to do their own work well',
            'There are so many meetings that the teams do not get to build',
            'One team waits for another, and nobody saw it coming',
            'The customer is too often shown something unfinished',
          ],
          answer: 'One team waits for another, and nobody saw it coming',
          why: 'Team A counts on something from team B, but B has planned it for next month. Nobody sees that until A stands still. So with more teams it is mostly about showing in time who waits for whom. That is called a dependency.',
        },
      ],
      parts: [
        {
          id: 'stuck',
          title: 'Why teams get stuck',
          teach: [
            'Maasveld Netbeheer, a regional grid operator for electricity and gas, is building the Digital Grid programme (Digitaal Net). A data platform brings the measurements of the substations together, and a portal lets customers apply for a connection and follow it.\n\nEight Scrum teams work on it. Each team does well, and still the whole gets stuck. The portal team can only continue when the Interfaces team has delivered a link. That is called a dependency: you cannot go on as long as another team has not finished something.',
          ],
          why: [
            'Each team plans at its own rhythm. So nobody sees that team A can only start once team B is done, and that shows only when it is already too late.',
          ],
          simpler: [
            'Think of house builders: the electrician can only run cables after the bricklayer has put up the walls. If the walls are not there yet, the electrician just stands idle. Teams wait on each other in the same way, without anybody seeing it.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'train',
          title: 'The train: a fixed group',
          teach: [
            'Scaling means: agreements that let many teams plan and deliver as one whole. A well-known approach is SAFe, the Scaled Agile Framework.\n\nIts heart is the Agile Release Train, the train for short: a fixed group of teams, usually 50 to 125 people, that builds one product together and stays together for a long time. The work comes to the train. You do not put a new team together for every new idea.',
          ],
          why: [
            'Teams that work together for a long time know each other and each other’s work. Dependencies are then known and easy to talk about, and nobody has to agree everything afresh for every new idea.',
          ],
          simpler: [
            'Think of rowers who go out on the water together every morning. They know each other’s stroke and need no new agreements. The train works like that: the same group of teams stays with the same product, instead of gathering new people every time.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'roles',
          title: 'Who does what in the train',
          teach: [
            'The Digitaal Net train has eight teams of eight people, each with a Product Owner and a Scrum Master. The Product Owner decides the order of the work of their own team.\n\nFor the whole train there is Product Management (Joost and Fatima): they decide which features the train builds. A feature is a piece of functionality that a user notices and that can be finished within one PI, such as the capacity check for an address. A PI is a fixed round of several weeks.',
            'The Release Train Engineer, RTE for short (Sanne), is the coach of the train. She guides the meetings that all teams hold together and removes obstacles; she does not hand out tasks. The System Architect (Pieter) makes sure everything fits together technically, for example the interfaces between the teams.\n\nThe Business Owners are the managers with business responsibility for what the train delivers. At Maasveld they are two directors, Marloes van Dijk (Grid Operations) and Kees Hoekstra (Customer and Market), and Anouk Verbeek, head of information security.',
          ],
          why: [
            'If each team decides for itself which features are needed, they contradict each other. So one group chooses for the whole train what gets built, and each team only decides the order of its own work.',
            'Teams build their own part and look little at the whole. That is why there are roles for the whole: someone who removes obstacles, someone who guards the technology and managers who decide the business value.',
          ],
          simpler: [
            'Think of a restaurant: the head chef decides what is on the menu for the whole house. The cook at the stove then picks the order in which their own orders go out. In the same way Product Management chooses the features and each Product Owner orders the work of their own team.',
            'Think of a film set: the assistant director makes sure nobody waits on anybody else, the set builder checks that the sets fit together, and the producers pay and decide what the film must deliver. None of them appears on screen.',
          ],
          pictures: [
            {
              id: 'pm.scaled.why.train',
              alt: 'Tree of the Digitaal Net train: eight teams with a Product Owner and Scrum Master, plus the Release Train Engineer, Product Management, System Architect and Business Owners.',
            },
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'rhythm',
          title: 'The rhythm: PI and iterations',
          teach: [
            'The train works in a fixed rhythm. One round is called a Planning Interval, PI for short, and usually lasts 8 to 12 weeks. At Digitaal Net a PI lasts ten weeks: five iterations of two weeks. An iteration is what a Scrum team calls a sprint.\n\nIn the first four iterations the teams build. At the end of every iteration all teams show one working whole together in a System Demo. The fifth is the IP iteration: in it the train looks back and plans the next PI.',
          ],
          why: [
            'A fixed rhythm makes planning and learning predictable. All teams know when the next shared demo and planning come, and match their work to it.',
          ],
          simpler: [
            'Think of a market gardener working by season: filling the greenhouses, harvesting again and again, and at the end cleaning the greenhouse and planning the next season. Nothing new is sown in that closing stretch; it exists for looking back and planning ahead.',
          ],
          example: {
            kind: 'worked',
            text: 'Digitaal Net has 8 teams of 8 people and 4 people with a train role: 8 × 8 + 4 = 68 people. That is within the 50 to 125 of one train.\n\nA PI of ten weeks with iterations of two weeks gives 10 / 2 = 5 iterations: iteration 1 (weeks 1-2), iteration 2 (weeks 3-4), iteration 3 (weeks 5-6), iteration 4 (weeks 7-8) and the IP iteration (weeks 9-10).\n\nIP stands for Innovation and Planning. In that last round the whole train looks back in Inspect and Adapt, and all teams plan the next PI together in PI Planning. Per year: 52 / 10 = 5.2, so about five PIs.',
          },
          pictures: [
            {
              id: 'pm.scaled.why.pi',
              alt: 'Timeline of one ten-week PI: four iterations of two weeks and then the IP iteration.',
            },
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
      ],
      said: 'What you hear in the corridor at Maasveld: “Now we are suddenly called a train. Am I not simply still in the grid systems department?”',
      recall: [
        {
          q: 'Teams always plan eight weeks ahead, in rounds of two weeks. The last round is not for building, but for looking back and planning again. How many rounds are left to build in?',
          options: [
            '4',
            '3',
            '6',
            '2',
          ],
          answer: '3',
          why: '8 / 2 = 4 rounds, and 4 − 1 = 3. If you forget that last round, you promise a third too much. In SAFe such a period of eight to twelve weeks is called a PI, and the last round the IP iteration.',
        },
        {
          q: 'A company works with SAFe. Three of the eight teams have been waiting for each other for days. A colleague brings them together and gets the work moving again. Which role fits that best?',
          options: [
            'Product Management, which chooses the features for the teams',
            'Business Owner, a manager who watches the result',
            'Scrum Master, the coach of a Scrum team',
            'Release Train Engineer, the coach of the train',
          ],
          answer: 'Release Train Engineer, the coach of the train',
          why: 'In SAFe the eight teams together are called a train. Problems between teams are easily left lying, because people think someone else will solve it. That is what this role is for. A Scrum Master removes obstacles too, but for his own team. The other two are about content and results.',
        },
        {
          q: 'Eight teams work in periods of ten weeks. No building work is planned in the last two weeks. A manager wants to use those weeks for work that was not finished. What are they mainly meant for?',
          options: [
            'For finishing work that was left over from the weeks before',
            'For letting people go on holiday at the same time',
            'For testing the software of the teams one more time',
            'For looking back, improving and planning together',
          ],
          answer: 'For looking back, improving and planning together',
          why: 'If you fill the weeks with overdue work, there is no time to look at why it was not finished. Next time it will overrun again. A little catching up is fine, but it must not be the plan. SAFe calls this the IP iteration.',
        },
        {
          q: 'In SAFe several teams work together in a train (Agile Release Train). How big is such a train usually?',
          options: [
            'Up to 10 people',
            '50 to 125 people',
            '20 to 40 people',
            '200 to 500 people',
          ],
          answer: '50 to 125 people',
          why: 'That many people can still plan together in one hall, and they can still know each other. With ten people you have one team, so there is nothing to align. With hundreds, planning together gets too messy, and you split the group.',
        },
        {
          kind: 'all',
          q: 'Several teams build one website together. Sometimes a team cannot go on before another team has finished something. That is called a dependency. In which situations is there one? Select all that apply.',
          options: [
            'Team A can test once team B has the link ready',
            'Team A and team B hold their demo in the same room',
            'Team A’s screen stays empty until team B supplies the data',
            'Team A has more work than it can finish in two weeks',
            'Team A wants to do its own work in a different order',
          ],
          answers: [
            'Team A can test once team B has the link ready',
            'Team A’s screen stays empty until team B supplies the data',
          ],
          why: 'In both cases one team can do its best and still not go on. So you solve that together, by agreeing who finishes what and when. Too much work of its own or a different order is something a team can solve itself.',
        },
        {
          kind: 'match',
          q: 'Eight teams build one product together and divide who decides what. In SAFe there are four roles for that. Who takes which decision?',
          pairs: [
            [
              'Which features the train builds',
              'Product Management',
            ],
            [
              'Whether the teams’ technology fits together',
              'System Architect',
            ],
            [
              'What the work is worth to the business',
              'Business Owners',
            ],
            [
              'In which order the team takes up its own work',
              'Product Owner',
            ],
          ],
          why: 'This way the person with the overview decides. Product Management looks across all the teams, the Product Owner only at their own team. The System Architect sees whether the technology fits, and the Business Owners know what it is worth to customers and the company.',
        },
      ],
      situation: {
        scene: 'You are doing a Lean assignment at Maasveld Netbeheer. The IT department of more than sixty people is going to work as a train. Marloes van Dijk, director of Grid Operations, asks you in the corridor: “You understand all that agile stuff. What is that train, and what will I notice of it in operations?”',
        ask: 'Explain it in two minutes, in her language.',
        model: '“The train is the fixed group of eight software teams that builds Digitaal Net together: the data platform for the substation data and the application portal. They plan together every ten weeks, and every two weeks they show one working whole together. For you that means a fixed moment to bring in your priorities, and something you can see and try every two weeks. Like takt time on a line: a fixed rhythm everyone can count on.”',
        rubric: [
          'Explains the train as a fixed group of teams on one product',
          'Names the ten-week and two-week rhythm in plain words',
          'Compares it with something from operations and says what it gives her',
        ],
        pushback: {
          lines: [
            '“Planning ten weeks ahead? Our grid priorities change every month.”',
            '“So if a fault problem comes up in the middle of such a period, I have to wait ten weeks?”',
          ],
          model: '“Good question. The ten weeks are the big plan, and it has room for unexpected work. You can adjust every two weeks. Something urgent simply goes in between, but then you also see what gives way for it. That is fairer than now, where everything is urgent at once.”',
          rubric: [
            'Acknowledges her concern about changing priorities',
            'Explains that the plan has room and that adjusting every two weeks is possible',
            'Makes the trade-off visible: something in means something out',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a director what the Digitaal Net train is, who is in it and how often the teams plan together.',
      terms: [
        {
          term: 'Dependency',
          def: 'A team can only continue when another team has delivered something. With many teams on one product the biggest planning risk.',
        },
        {
          term: 'Agile Release Train',
          def: 'The train: a fixed group of teams, usually 50 to 125 people, that builds one product together and stays together for a long time.',
        },
        {
          term: 'Product Management',
          def: 'The people who decide for the whole train which features get built.',
        },
        {
          term: 'Release Train Engineer',
          def: 'RTE: the coach of the train; guides the joint meetings and removes obstacles.',
        },
        {
          term: 'Planning Interval',
          def: 'PI: the fixed period of 8 to 12 weeks in which the train plans and delivers. Until SAFe 6.0 it was called Program Increment.',
        },
        {
          term: 'IP iteration',
          def: 'Innovation and Planning iteration: the last iteration of a PI, for looking back, improving and planning the next PI.',
        },
      ],
    },
    {
      id: 'pm.scaled.piplanning',
      gist: 'In PI Planning the whole train plans together for two days; a goal a team is not sure of becomes uncommitted: planned, but not promised.',
      title: 'PI Planning: two days of planning together',
      pre: [
        {
          q: 'Eight teams build one product together. For two days all sixty people plan the coming ten weeks together. That takes a lot of time. What is the most important thing they get in return?',
          options: [
            'A list per person with the tasks for the coming ten weeks',
            'A plan that is feasible, because teams see who waits for whom',
            'A contract with management about the money for the product',
            'A new division of the sixty people over the eight teams',
          ],
          answer: 'A plan that is feasible, because teams see who waits for whom',
          why: 'If each team plans separately, you notice only halfway that one team is waiting for another. If they sit together, that is settled in fifteen minutes. Teams divide tasks per person along the way. In SAFe this is called PI Planning.',
        },
      ],
      parts: [
        {
          id: 'room',
          title: 'Two days in one room',
          teach: [
            'PI Planning is the event in which the whole train plans the coming PI: usually two days, preferably in one room. At Digitaal Net there are 68 people and the three Business Owners. It falls in the IP iteration of the previous PI, so it costs no build time.\n\nThe goal is to solve dependencies in the room. The portal team then hears straight from the Interfaces team when the link can be ready, instead of emailing for weeks.',
          ],
          why: [
            'In one room a question gets an answer straight away. So a dependency is settled within hours, instead of after weeks of emailing back and forth.',
          ],
          simpler: [
            'Think of the stall holders of a weekly market who divide the pitches together on the square. Anybody who needs a spot asks the person standing there right away. That saves days of phone calls.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'days',
          title: 'How the two days run',
          teach: [
            'Day 1 starts with the business side. Marloes explains what the grid needs in the coming period, and Joost and Fatima present the most important features from the ART Backlog, the ordered list of features of the train. Then the teams make a first plan themselves, per iteration.\n\nAt the end of day 1 the managers look at the draft plans: where is capacity too low, where do priorities clash? On day 2 the teams adjust their plan and present it.',
          ],
          why: [
            'The business goal comes before the team plan, then the managers’ check and the adjusting: each step gives the next something to build on. So after day two the plan is both achievable and wanted.',
          ],
          simpler: [
            'Think of a carnival parade: the committee names the theme, the groups sketch their float, the committee looks at the sketches and the groups adjust their design. Only after that does the building begin.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'capacity',
          title: 'How much fits',
          teach: [
            'Each team first works out what it can take on. It takes its average number of points per iteration (story points, the relative measure of size), multiplies that by the number of build iterations and keeps about 20% free for faults and unexpected work. That percentage is a common choice, not a rule.\n\nThe IP iteration does not count: it is for looking back and planning.',
          ],
          why: [
            'Whoever promises the full capacity has nothing left when something goes wrong. The reserve stops a single fault from breaking the whole plan.',
          ],
          simpler: [
            'Think of the baggage trolleys at an airport, which the loaders do not fill to the brim. With space left, the late suitcase can still go on without everything toppling over.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'objectives',
          title: 'Objectives and value',
          teach: [
            'Each team writes PI objectives: short goals in business language, such as “applicant sees at their address whether there is capacity”. If it does not fit in the capacity, or a goal depends on another team, it becomes uncommitted: planned, but not promised.\n\nThe Business Owners give each objective a business value from 1 to 10. That way a team hears straight away what weighs more. An objective with value 9 goes before one with value 3 when it gets tight.',
          ],
          why: [
            'A promise that depends on another team cannot be kept by a team alone. That is why such a goal becomes uncommitted, and the value shows what goes first when it gets tight.',
          ],
          simpler: [
            'Think of parents promising a cake for a birthday party. If the bakery still has to confirm the order, they say: we will try. That is how an uncommitted goal separates a promise from a hope.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'board',
          title: 'Board, risks and confidence',
          teach: [
            'Dependencies go on the ART Planning Board: teams in rows, iterations in columns, and a red string from the work that waits to the work it waits for. The train discusses risks with ROAM: Resolved, Owned (someone takes it on), Accepted (we live with it) or Mitigated (we make it smaller).\n\nThe finale is the confidence vote: everyone holds up one to five fingers for how sure they are of the plan. An average of three or higher is a common lower limit. Whoever shows one or two speaks.',
          ],
          why: [
            'A dependency that is on the board can be seen and discussed by everyone. ROAM gives each risk a fixed outcome, and the confidence vote lets concerns surface that are still hidden in words.',
          ],
          simpler: [
            'Think of the departure board at a station: you see which train waits for which connection, so a delay is visible right away. At the end the station manager has the conductors show thumbs up or down: will this timetable work?',
          ],
          example: {
            kind: 'worked',
            text: 'The Connection Portal team averages 30 points per iteration. Capacity: 4 build iterations × 30 = 120 points. With 20% free: 120 × 0.8 = 96 to plan.\n\nObjectives: “Capacity check for an address” (40 points, value 9), “Link with work management” (30, value 7) and “Follow application status” (30, value 6). Together 100: that does not fit in 96.\n\nThe team promises the two with the highest value: 70 points. “Follow application status” does not fit in the 26 left and becomes uncommitted.\n\nThe capacity check of the Connection Portal team depends on a link from the Interfaces team. On the ART Planning Board the train sees the chain. In iteration 1 Substation Data does the load data intake, Interfaces builds the grid-model link and the portal team the capacity-check screen. In iterations 2 and 3 Interfaces builds the capacity API and Substation Data does the load data validation. The portal team does the work-management link (iteration 2) and, if there is room, follow application status (iteration 3). In iteration 4 comes the capacity check for an address (red string to the API); Substation Data delivers the report for the regulator and Interfaces the GIS link.',
            split: 'The capacity check of',
          },
          pictures: [
            {
              id: 'pm.scaled.piplanning.board',
              alt: 'The ART Planning Board of three teams over four iterations, with the chain from Interfaces to the portal team marked.',
            },
          ],
          ask: [
            'r0',
            'r3',
          ],
        },
      ],
      said: 'What you hear after the first PI Planning: “Two days in a room with seventy people. But in those two days I arranged more than in three months of emailing.”',
      recall: [
        {
          q: 'Sixty people made a plan for ten weeks together. At the end everyone holds up one to five fingers: how much confidence do you have in it? The average is 3.4, but one person holds up two. What happens now?',
          why: 'That one person may see something the others miss, such as a supplier who will be late. Now you can still adjust the plan. The average hides such a worry. In SAFe this show of fingers is called the confidence vote. If all sixty show five fingers at once, the room may mostly want to go home.',
          options: [
            'Management decides whether the plan can go ahead as it is',
            'That person tells the group what they are worried about',
            'The plan goes ahead, because the average is high enough',
            'The group starts again, because some people disagree',
          ],
          answer: 'That person tells the group what they are worried about',
        },
        {
          q: 'A team completes 25 points of work per two-week round. Four rounds are coming up. The team keeps 20% free for faults. How many points can it plan?',
          options: [
            '100',
            '120',
            '80',
            '125',
          ],
          answer: '80',
          why: '4 × 25 = 100 points, and 100 × 0.8 = 80. If you fill all 100, the first fault already knocks over something you promised. With 20 points of room you can handle a fault and still deliver.',
        },
        {
          q: 'A team can handle 96 points of work, but planned 110. Goal A costs 40 points and is worth 9, B costs 14 and is worth 8, C costs 20 and is worth 3. Which goal does the team not promise?',
          options: [
            'Goal A, because it costs the team the most work',
            'Goal B, because then the rest adds up to 96 points',
            'Goal C, because it is worth the least to the company',
            'No goal, because the team can work a little harder',
          ],
          answer: 'Goal C, because it is worth the least to the company',
          why: 'If something is not finished, you want the least important thing to drop out. Removing B adds up nicely, but B is almost the most important one. Working harder is not a plan. The team still tries C, but nobody counts on it. In SAFe this is called an uncommitted objective.',
        },
        {
          q: 'Eight teams are planning together. One team cannot deliver a part until week six. People find that annoying, but it is manageable and they will do nothing more about it. For each risk they write down what happens with it. What do they write here?',
          options: [
            'Resolved: the problem has been solved',
            'Owned: someone is still going to chase it',
            'Accepted: we knowingly live with the risk',
            'Mitigated: we made the risk smaller',
          ],
          answer: 'Accepted: we knowingly live with the risk',
          why: 'There is no measure and nobody will chase it, but everyone knows about it. That is a deliberate choice, and you write it down so that nobody is surprised later. This sorting is called ROAM, after the four words.',
        },
        {
          kind: 'all',
          q: 'Eight teams plan the coming ten weeks together. They do so with all sixty people in one hall, in a week in which nobody has to build anything. Why this way? Select all that apply.',
          options: [
            'Management can then divide the people among the teams again',
            'No time is lost that was meant for building',
            'The teams no longer have to work out how much they can handle',
            'Teams that need each other make agreements on the spot',
            'People go home with a list of tasks of their own',
          ],
          answers: [
            'No time is lost that was meant for building',
            'Teams that need each other make agreements on the spot',
          ],
          why: 'If team A needs something from team B, it walks across the hall and it is settled. By email that takes weeks. And because the week was kept free for it, no other work is left lying. A team works out for itself how much it can handle.',
        },
        {
          kind: 'order',
          q: 'Eight teams plan the coming ten weeks together in two days. Put the parts in the right order.',
          items: [
            'Management tells what the company needs in the coming period',
            'Product Management shows which work matters most for that',
            'The teams make a first plan and report where it pinches',
            'The managers decide about those bottlenecks',
            'The teams adjust their plan accordingly and present it',
          ],
          why: 'Teams can choose only when they know what the company needs and which work goes with that. Their first plan shows where it pinches: too much work, or waiting for each other. Managers solve that, and only then can an adjusted plan be right.',
        },
      ],
      situation: {
        scene: 'Tomorrow is the first PI Planning of Digitaal Net. Kees Hoekstra, director of Customer and Market and a Business Owner, says to you: “I will be there for two days. What exactly is expected of me?”',
        ask: 'What do you tell him, short and practical?',
        model: '“Three things. On day 1 you explain in ten minutes what matters most for customers in the coming period, and why. At the end of day 1 you are in the review of the draft plans: there you choose when something does not fit. On day 2 you give each objective a value from 1 to 10. That way the teams know what they drop first when it gets tight. Walk past the teams in between: that is where you hear the real problems.”',
        rubric: [
          'Names the business input on day 1, the review and the valuing of objectives',
          'Explains why his valuation matters: what is dropped when it gets tight',
          'Encourages him to walk past the teams',
        ],
        pushback: {
          lines: [
            '“Two days? I have a department to run. I will just drop in for the start and the end.”',
            '“I will simply give everything a 10. It is all important for the customer.”',
          ],
          model: '“If you only see the start and the end, others decide what gets dropped on the afternoon of day 1, without you. The review at the end of day 1 matters most. And a 10 for everything means to the teams that nothing weighs more. Then they choose later, under pressure. Which two things really must come?”',
          rubric: [
            'Points to the moment where he is really needed: the review',
            'Explains what giving everything a 10 means',
            'Forces a choice with a concrete question',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what happens in two days of PI Planning and what comes out of it.',
      terms: [
        {
          term: 'PI Planning',
          def: 'Event of usually two days for the whole train, in which all teams plan the coming PI together and solve dependencies.',
        },
        {
          term: 'PI objectives',
          def: 'Short goals in business language that a team sets for the PI; the Business Owners give them a value from 1 to 10.',
        },
        {
          term: 'Uncommitted',
          def: 'An objective that is planned but that the team does not promise, for example because it does not fit in the capacity.',
        },
        {
          term: 'ART Planning Board',
          def: 'Board with teams in rows and iterations in columns, showing the features and their dependencies. Formerly program board.',
        },
        {
          term: 'ROAM',
          def: 'Way to discuss risks: Resolved, Owned, Accepted or Mitigated.',
        },
        {
          term: 'Confidence vote',
          def: 'Vote at the end of PI Planning with one to five fingers on how achievable the plan is.',
        },
      ],
    },
    {
      id: 'pm.scaled.roles',
      gist: 'Product Management decides on features, the Product Owner on stories; the System Demo and Inspect and Adapt show whether it works.',
      title: 'During the PI: who decides, and how do you know it works',
      pre: [
        {
          q: 'Eight teams build one product together. Product Management chooses the work for all the teams, the Product Owner arranges the work of one team. They disagree: should part A or part B come first? Who normally decides?',
          options: [
            'The Product Owner, because it is work of their own team',
            'The Release Train Engineer, who guards the planning',
            'The team, by voting on it together',
            'Product Management, after hearing the Product Owner',
          ],
          answer: 'Product Management, after hearing the Product Owner',
          why: 'Whether A or B comes first also affects the other teams, so the decision is with whoever looks after all the teams. The Product Owner is the first to see that A needs B, and must say so. After that they arrange the work within their own team.',
        },
      ],
      parts: [
        {
          id: 'decides',
          title: 'Who decides what',
          teach: [
            'Who decides what? During the PI everyone decides something different. Order of features: Product Management, for the whole train. Order of stories: the Product Owner, for the team’s own backlog. How it is built: the team. Value of an objective: the Business Owners. Removing obstacles: the Release Train Engineer. The RTE does not decide on content, but makes sure nothing blocks the others.',
          ],
          why: [
            'When several people decide the same thing, they block each other. By giving each decision to one role, everyone knows whom a question belongs to and what that role does not decide.',
          ],
          simpler: [
            'Think of an orchestra: the composer decides what is played, the conductor how the tempo runs and the musician how their own part sounds. That way everybody knows who owns which decision.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'conflict',
          title: 'When they disagree',
          teach: [
            'What if they disagree? Fatima (Product Management) wants “Follow application status” first, but Ahmed, the Product Owner of the portal team, sees that the capacity check must come first. First make the consequence visible: what waits for what, and what drops out if you reverse the order?\n\nThen Product Management decides the order of features, with the Business Owners when it is about value. Ahmed decides how his team orders the stories within that.',
          ],
          why: [
            'Roles see different interests, so they often clash. Whoever makes the consequence visible gives the decider the facts to choose with, without the RTE choosing.',
          ],
          simpler: [
            'Think of travellers in the car arguing about the route. The satnav that shows the motorway is closed does not choose by itself, but it makes the choice almost automatic.',
          ],
          pictures: [
            {
              id: 'pm.scaled.roles.decides',
              alt: 'Table: who decides what during the PI, from the order of features to removing obstacles.',
            },
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'obstacles',
          title: 'The RTE removes obstacles',
          teach: [
            'Sanne, the RTE, does not make a task list per team. She keeps a list of obstacles: the control room’s test environment is not available, a team waits for a decision from a manager. She finds the owner, removes the obstacle or puts it with the right manager.\n\nIn the weekly meeting of the Scrum Masters, the Coach Sync, she sees where dependencies shift. That way she focuses on the flow of work, not on tasks.',
          ],
          why: [
            'A team usually cannot solve an obstacle outside the train by itself, because it has no say over other departments. The RTE knows the owners and can put it with the right manager.',
          ],
          simpler: [
            'Think of the sailing club where the boats cannot go out because the bridge keeper has not opened the bridge yet. The harbour master does not push the boats around, but finds the bridge keeper and sorts it out.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'demo',
          title: 'The System Demo',
          teach: [
            'Whether it works you see every iteration in the System Demo: all teams show one integrated whole together to the stakeholders, including the Business Owners. No separate team demos and no slides: what does not work together shows here.\n\nIt is the heartbeat of the train. You do not have to tell Marloes that a link is “almost done”: in iteration 3 she sees whether the capacity API really delivers data.',
          ],
          why: [
            'A part can work on its own and still not fit the whole. Only when all teams run their work together does a wrong link show up, and nobody can hide behind “almost done”.',
          ],
          simpler: [
            'Think of a choir that hears its singers well apart, but only sings together at the dress rehearsal. Then it shows whether the voices fit together, even if each singer knows their own part.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'cycle',
          title: 'The rhythm and the measure',
          teach: [
            'The rhythm runs in a circle: PI Planning, iterations with System Demo, Inspect and Adapt and PI Planning again. Inspect and Adapt falls in the IP iteration: a demo of the whole PI, a measurement and a workshop.\n\nThe measurement is the ART predictability measure: business value achieved divided by planned value. Planned counts only the committed objectives; an achieved uncommitted objective does count in achieved, so the score can go above 100%. SAFe calls 80 to 100% healthy. In the workshop the train tackles one or two big problems.',
          ],
          why: [
            'Each round ends with a measurement and a workshop, so the train learns from what happened. The score divides achieved by planned, so the number shows how well the teams judge their promises.',
          ],
          simpler: [
            'Think of the carpenter who at the end of the month counts how many of the ordered cupboards really left the door, divided by what was promised. The figure tells whether the promises were realistic.',
          ],
          example: {
            kind: 'faded',
            text: 'At the end of a PI at Digitaal Net the committed objectives together had 90 points of value from the Business Owners. 70 points were achieved. Sanne works out 70 / 90 = 78%.\n\nThe two missed objectives both depended on the capacity API from the Interfaces team, which already proved too slow in the System Demo of iteration 2. In Inspect and Adapt Kees asks: “This is below 80%. Should the teams take on a smaller plan next PI?”',
            ask: 'What do you say, and what do you have the train do in the workshop?',
            reveal: 'The number alone says little: 78% is just under the 80 to 100% counted as healthy, but two failed objectives with one cause is a signal. A smaller promise does not remove the cause. Use the workshop to find the root: why did the capacity API stay behind after the System Demo of iteration 2, and why did nobody escalate? Possible measures: plan the API earlier, give Interfaces more room, or discuss the dependency as a risk at PI Planning. Keep the train from chasing the number instead of doing the work.',
          },
          pictures: [
            {
              id: 'pm.scaled.roles.cycle',
              alt: 'Cycle of the PI rhythm: PI Planning, iterations with System Demo, Inspect and Adapt and PI Planning again.',
            },
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
      ],
      said: 'What you hear from a team member: “We have a PO, a PM, an RTE and an architect. But when I want to know something, I still call the old department head.”',
      recall: [
        {
          kind: 'best',
          q: 'You guard the planning of eight teams. Product Management chooses the order of the work and wants A first. A team says: “A cannot be done without B.” That is right, and people agree on it. What is your best first step?',
          options: [
            'Decide the order yourself, because you guard the planning',
            'Show what each order does to the planning',
            'Have a technician find out whether A really needs B',
            'Have the eight teams vote on the order',
          ],
          answer: 'Show what each order does to the planning',
          close: 'Have a technician find out whether A really needs B',
          why: 'You are in charge of the planning, not of the choice. Show what happens: with A first the team stands still until B is finished. Then Product Management can choose well. Having a technician find out whether it is true is better if there is still doubt.',
        },
        {
          q: 'Eight teams promise a number of goals every ten weeks. They may also write down extra goals, which they try but do not promise. Three times now they achieved exactly 100% of their promises and never anything extra. What do you suspect first?',
          options: [
            'The teams work so well that there is little to improve',
            'The business leaders do not find the teams’ goals important',
            'The teams promise what is certain and leave room unused',
            'The demos are too short to find mistakes in the goals',
          ],
          answer: 'The teams promise what is certain and leave room unused',
          why: 'People who now and then promise slightly too much sometimes reach 90%. Exactly 100%, three times, with nothing extra, suits promising what is certain. So ask what they would dare if missing were allowed. In SAFe this figure is called the predictability measure.',
        },
        {
          q: 'You guide eight teams that build one product together (in SAFe you are then the Release Train Engineer). One team is standing still: it is not allowed into another department’s test environment. What do you do?',
          options: [
            'Divide this team’s work among the seven other teams',
            'Ask the team to build a test environment of its own then',
            'Make a new plan in which this team does not have to test',
            'Find the owner and arrange access for the team there',
          ],
          answer: 'Find the owner and arrange access for the team there',
          why: 'The team cannot solve this itself, because someone else holds the key. You have the overview and the contacts. Moving work or planning around it hides the problem: next week another team will stand still.',
        },
        {
          q: 'Eight teams build one system together. Every two weeks they show the whole system together, up and running (the System Demo). A team asks: “Why not just have each team show its own part?” What is the main reason?',
          hint: 'After eight separate demos, what do visitors still not know?',
          options: [
            'The whole shows whether the parts also work together',
            'Visitors then have to come and look just once',
            'The teams then no longer have to give a demo themselves',
            'Management can then choose at once which part comes first',
          ],
          answer: 'The whole shows whether the parts also work together',
          why: 'Each part can do fine on its own, while things go wrong as soon as one part needs data from another. You notice that only in the whole. That it saves visitors time is a bonus, not the reason.',
        },
        {
          kind: 'match',
          q: 'A group of teams works towards shared goals for ten weeks. Along the way things have to be decided. Who decides what?',
          pairs: [
            [
              'Which of the team’s jobs comes first',
              'The Product Owner',
            ],
            [
              'How the team builds a job',
              'The team itself',
            ],
            [
              'How important a goal is to the company',
              'The Business Owners',
            ],
          ],
          why: 'The people who build it know best how. The Product Owner knows what has to come first for the team. And what a goal is worth to the organisation can only be said by those who account for the money. If someone else decides, that knowledge is missing and more goes wrong.',
        },
        {
          kind: 'order',
          q: 'Eight teams build one product together and work in periods of ten weeks. In SAFe, an approach for many teams, each period has a fixed course. Put the parts in the right order.',
          items: [
            'Plan the period together with the teams (PI Planning)',
            'Build in two-week rounds and keep showing the whole',
            'Look back on the whole period and choose improvements',
          ],
          why: 'Without a joint plan no team knows whom it has to wait for. By showing the whole every two weeks you notice in time that parts do not fit. And what you learn from that can only be discussed at the end and taken into the next plan.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen was IT programme manager at Maasveld and is now RTE of Digitaal Net. She asks you: “I used to do the planning and the checking. What do I have to do differently now?”',
        ask: 'What do you tell her?',
        model: '“You used to make the plan and check it. Now the teams make their own plan in PI Planning and you make sure that can go well: guiding the events, removing obstacles, keeping dependencies visible. Less ‘what are you doing today’, more ‘what is holding you back’. Your knowledge of Maasveld is worth gold, only now you use it to clear the way.”',
        rubric: [
          'Makes the difference clear: not planning yourself, but letting teams plan',
          'Names concrete tasks of the RTE',
          'Values her experience and gives it a new place',
        ],
        pushback: {
          lines: [
            '“So I become a kind of secretary who arranges meetings?”',
            '“And if a team does not meet its plan, who is responsible then? Me, surely?”',
          ],
          model: '“No, you become the one who sees where things get stuck and solves it, often with the management. That is harder than keeping a plan. And if a team does not meet its plan, that is information, not blame. You help find out why. The team stays owner of its own plan.”',
          rubric: [
            'Refutes the secretary image with what the role really asks',
            'Redefines responsibility: tracing problems, not carrying blame',
            'Keeps ownership of the plan with the team',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds who decides what during a PI and what the train does to see whether it works.',
      terms: [
        {
          term: 'Order of features',
          def: 'Product Management decides it for the whole train; the Product Owner orders the team’s stories within it.',
        },
        {
          term: 'Removing obstacles',
          def: 'The work of the RTE: finding the owner of a blockage and resolving or escalating it, instead of handing out tasks.',
        },
        {
          term: 'System Demo',
          def: 'Every iteration: all teams show one integrated, working whole together to the stakeholders.',
        },
        {
          term: 'Inspect and Adapt',
          def: 'The event at the end of the PI: a demo of the result, a measurement and a workshop to tackle big problems at the root.',
        },
        {
          term: 'ART predictability measure',
          def: 'Business value achieved divided by the planned value of the committed objectives; achieved uncommitted objectives count in achieved. 80 to 100% counts as healthy.',
        },
      ],
    },
    {
      id: 'pm.scaled.configs',
      gist: 'A train follows the teams that deliver something working together, not the org chart; every extra SAFe layer must solve a problem you really have.',
      title: 'How much SAFe do you need?',
      pre: [
        {
          q: 'Eight teams work on one product, but their parts often do not fit. There is enough money. An adviser wants the biggest form of SAFe, an approach with layers for joint planning, money and large systems. What do you say?',
          options: [
            '“Introduce the layers in one go, then the unrest is shorter.”',
            '“Start with the layer for money, as management decides there.”',
            '“Start with the layer for large systems, as eight is a lot.”',
            '“Start with planning together, then see what still goes wrong.”',
          ],
          answer: '“Start with planning together, then see what still goes wrong.”',
          why: 'The problem is that the parts do not fit, and planning together helps with that. The layer for money solves something that is not an issue here. The one for large systems is meant for several groups of teams, not for eight teams on one product. An extra layer costs people and meetings.',
        },
      ],
      parts: [
        {
          id: 'unit',
          title: 'Which teams in one train',
          teach: [
            'First the question which teams belong in one train. The best question: which teams must deliver together to give a user something working? At Digitaal Net those are the portal team, Interfaces and Substation Data, even though they sit in three departments.\n\nConway’s law says why: organisations build systems that copy their own communication structure. A train along department lines therefore gets the same bottlenecks as the org chart.',
          ],
          why: [
            'A train along departments leaves the dependencies in place, because each request still has to pass several trains. A train around the work that delivers together keeps the work together.',
          ],
          simpler: [
            'Think of a removal crew: the people who get the sofa up the stairs together work in the same crew, not sorted by who carries the boxes and who carries the lamps. Teams that deliver together belong together.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'layers',
          title: 'The layers and their cost',
          teach: [
            'SAFe has four configurations, each with a problem of its own. Essential SAFe solves: teams on one product do not move in step. It is the train with its roles, PI Planning and fixed events.\n\nLarge Solution SAFe solves: one system is too big for one train. Then comes the Solution Train: several trains and suppliers building one system together, with its own Solution Train Engineer, the RTE of the trains.',
            'Portfolio SAFe solves: money and strategy run per project and per year. It adds the portfolio layer, with funding per value stream, the series of steps through which a product or service reaches the customer. Full SAFe is all the layers together, for an organisation with a big system and a big portfolio.\n\nBigger is not better. A layer adds roles, meetings and costs. Whoever puts six trains in Full SAFe for one product mainly builds organisation.',
          ],
          why: [
            'A layer exists to solve a problem the lower layer cannot. The train solves teams out of step; only when the system is too big for that train does a Solution Train help.',
            'Each layer brings roles and meetings of its own, and that costs the time and money of the people in it. If the layer solves no problem, only the cost remains.',
          ],
          simpler: [
            'Think of a crossing: with little traffic a priority sign is enough, with more traffic comes a roundabout, and only for the traffic of whole districts an interchange with a flyover. Each facility fits the problem it solves.',
            'Think of the tools in the garage: whoever buys the most expensive machine for every possible job pays for and maintains them all, even if the job never comes. Buy the machine only when the job is there.',
          ],
          pictures: [
            {
              id: 'pm.scaled.configs.ladder',
              alt: 'Table with the four SAFe configurations, what each layer adds and which problem it solves.',
            },
          ],
          ask: [
            'r4',
            'r5',
          ],
        },
        {
          id: 'solution',
          title: 'When a Solution Train',
          teach: [
            'When is a Solution Train needed? Suppose Maasveld renews its grid control system: software and substation hardware, built by three trains and two suppliers, with one date on which everything has to work together. No single train can do that alone. That is cyber-physical work, and SAFe has a part for it, Enterprise Solution Delivery.\n\nDigitaal Net itself stays one train.',
          ],
          why: [
            'One train has a limited number of people and no say over suppliers. A system made of several trains and suppliers needs a layer of its own to make them work together on one date.',
          ],
          simpler: [
            'Think of a tunnel bored from the sides of the mountain. Each drilling crew does its own work, but somebody makes sure the bores meet exactly in the middle on the agreed day.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'names',
          title: 'Names, questions and costs',
          teach: [
            'Also watch the names. If you hear program board, program backlog or Program Increment, the organisation was set up on a SAFe from before version 6.0. That is no disaster, but a question worth asking: what has been learned since?\n\nThe questions of a senior are always the same. Which problem does each layer solve? Who is in it and how do you know? What does the layer cost, and what does the user notice of it? If nobody can say, it is organisation for the sake of organisation.',
          ],
          why: [
            'Names reveal the version an organisation was set up on. If you see the old names, the way of working and the meetings probably date from before the revision as well, and you can ask about that.',
          ],
          simpler: [
            'Think of the old city map in the drawer: the streets are still named as they used to be. Whoever wants to drive with it asks whether the roads still exist. In the same way you ask what has changed since when you hear old SAFe names.',
          ],
          example: {
            kind: 'faded',
            text: 'Joost de Haan tells you that Maasveld’s IT director wants to divide the trains by department: one train for infrastructure, one for applications, one for data. On top he wants a portfolio layer for all IT projects, “just to be safe”.\n\nThe current customer requests, such as a capacity check, touch all three departments.',
            ask: 'What is wrong with this proposal, and what do you ask the IT director?',
            reveal: 'The trains follow the org chart, not the value. Every customer request would then have to pass three trains, and the dependencies remain, only between trains instead of between teams. Ask: which teams must deliver together to give the applicant something working? Put those in one train, like Digitaal Net. For the portfolio layer: which problem does Maasveld have with money and strategy that the train does not solve? Without an answer you start with Essential SAFe and add a layer when the problem is there.',
          },
          ask: [
            'r3',
            'r2',
          ],
        },
      ],
      said: 'What you hear from a team leader: “We have the whole chart on the wall, all the layers. But I would not know who actually sits in the portfolio layer.”',
      recall: [
        {
          q: 'A company wants to divide its 25 teams into groups that plan together. The IT director suggests one per department. A customer’s wish passes through three departments. Which question gives a better division?',
          options: [
            'Which department has the most people and the biggest budget?',
            'Which teams have long used the same technology?',
            'Which teams are needed together to finish a wish?',
            'Which division looks most like the present departments?',
          ],
          answer: 'Which teams are needed together to finish a wish?',
          why: 'If you divide by department, each customer wish sits in three groups that have to wait for one another. If you put together the teams that finish a wish together, that waiting disappears. In SAFe such a group is called a train.',
        },
        {
          q: 'A grid operator is replacing a large system. Three groups of about eighty people each work on it, plus two suppliers. Each group plans well, but nobody makes sure that everything works together on one date. What solves that?',
          options: [
            'A second supervisor per group who watches the planning',
            'Dividing the money per customer goal instead of per group',
            'Merging the three groups into one group that plans together',
            'A layer above the groups that aligns their plans with one another',
          ],
          answer: 'A layer above the groups that aligns their plans with one another',
          why: 'Within the groups it goes well; the gap is in between. So someone has to look after that. One group of 240 people is too big to plan together, and dividing the money differently does not align anything. SAFe calls this a Solution Train.',
        },
        {
          kind: 'best',
          q: 'A client works with the four layers of SAFe. Of one layer nobody can say which problem it solves. That layer does approve the large delivery due in two weeks. Management asks your advice. What is the best next step?',
          options: [
            'Ask the people in that layer what fails without them',
            'Stop that layer for a quarter and see who misses it',
            'Let management choose which of the four layers stay',
            'Merge that layer with one of the other three layers',
          ],
          answer: 'Ask the people in that layer what fails without them',
          close: 'Stop that layer for a quarter and see who misses it',
          why: 'That shows you whether the layer does something nobody wrote down, such as that approval. If it does nothing, it can go. Stopping it is the fastest test, and fine if nothing depends on it; now it affects the delivery. Management can choose once it knows what a layer does.',
        },
        {
          q: 'In 2023 SAFe, an approach that has many teams plan together, got a new version with different names. A client still uses the old words. What do you conclude from that?',
          options: [
            'Their approach is wrong, so they must start again with the new version',
            'The client does not know SAFe well and needs training first',
            'They began with the old version; I ask what they learned since then',
            'They use a bigger form of SAFe, where those words still belong',
          ],
          answer: 'They began with the old version; I ask what they learned since then',
          why: 'They began with an older version, and that is not a mistake. It may mean that nobody has looked at the approach since. So ask what they have learned and changed since the start. That says more than the words.',
        },
        {
          kind: 'match',
          q: 'SAFe, an approach for companies with many teams, comes in three sizes. A bigger size costs extra roles and meetings. Which problem is each size meant for?',
          pairs: [
            [
              'Essential SAFe',
              'Teams building one product work at cross purposes',
            ],
            [
              'Large Solution SAFe',
              'One system is so big that several groups of teams work on it',
            ],
            [
              'Portfolio SAFe',
              'Ideas wait too long, because money is divided per project',
            ],
          ],
          why: 'Choose the smallest size that solves your problem. An extra layer above teams that simply need to work together better only adds meetings. A layer about money helps only if good ideas are left lying because the money is divided per project.',
        },
        {
          kind: 'all',
          q: 'Eight teams plan together and that goes well. Still, the company puts an extra SAFe layer above them, with its own jobs. What does that layer bring for certain? Select all that apply.',
          options: [
            'Extra jobs in the company',
            'Teams that have to wait less for other teams',
            'Extra meetings between those jobs',
            'Teams that finish their work faster',
            'Extra costs for the people in it',
          ],
          answers: [
            'Extra jobs in the company',
            'Extra meetings between those jobs',
            'Extra costs for the people in it',
          ],
          why: 'New roles mean people who are paid and who have to consult each other. That much is certain. Whether the teams get faster or wait less for each other depends on whether the layer solves a problem that really exists.',
        },
      ],
      situation: {
        scene: 'Maasveld has one train, Digitaal Net. The IT director says: “A colleague at another grid operator works with Full SAFe and four layers. Surely we have to get at least that far?”',
        ask: 'What do you say to him?',
        model: '“That depends on the problem you have. With one train of 68 people on one product, Essential SAFe is enough. You need a Solution Train when several trains and suppliers must build one system, and a portfolio layer when money and strategy get stuck per project and per year. Which of those problems do you have now? Then we add that layer, not sooner.”',
        rubric: [
          'Links each layer to the problem it solves',
          'Says that Essential SAFe is enough for one train',
          'Steers the conversation towards his own problem instead of his colleague’s example',
        ],
        pushback: {
          lines: [
            '“But if we grow later, should we not set everything up properly right away?”',
            '“The colleague says his management is happy with it. Surely that is evidence?”',
          ],
          model: '“A layer that solves nothing yet already costs people and time now, and growth comes in a different form than you expect. Better to start small and adjust. That management is happy says something, but also ask what it delivers: shorter lead time, less waiting? That is what shows it.”',
          rubric: [
            'Names what a layer without a problem already costs now',
            'Proposes adjusting instead of setting up in advance',
            'Asks for evidence in results, not in satisfaction',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you start with Essential SAFe for one train and when you add a Solution Train or a portfolio layer.',
      terms: [
        {
          term: 'Essential SAFe',
          def: 'The train with its roles, PI Planning and fixed events; the simplest starting point.',
        },
        {
          term: 'Solution Train',
          def: 'Several trains and suppliers building one big system together, with a Solution Train Engineer.',
        },
        {
          term: 'Portfolio SAFe',
          def: 'The portfolio layer with funding per value stream, above the trains.',
        },
        {
          term: 'Full SAFe',
          def: 'All layers together: train, Solution Train and portfolio. Fits when the system and the portfolio are both big.',
        },
      ],
    },
    {
      id: 'pm.scaled.backlog',
      gist: 'Work comes down from epic via feature to story, each with its own owner; the train has a fixed budget, a project does not.',
      title: 'From big idea to small work',
      pre: [
        {
          q: 'A list of wishes for a website says: “As a customer I want to see whether there is enough power at my address, so that I know whether I can order a heat pump.” How big is such a wish usually?',
          options: [
            'Big: a plan (epic) that several teams work on for a year',
            'Small: one team finishes it in a few days (story)',
            'Very small: a job (task) of a few hours for one person',
            'Medium: a part (feature) that takes months',
          ],
          answer: 'Small: one team finishes it in a few days (story)',
          why: 'Such a sentence describes one thing that one person wants to do, and why. It is called a user story. Small is useful: the team can finish it, show it and hear whether it is right. Several such wishes form a feature, and features form an epic.',
        },
      ],
      parts: [
        {
          id: 'ladder',
          title: 'The ladder from big to small',
          teach: [
            'The work comes to the train in steps, from big to small. This is what the ladder looks like at Digitaal Net.\n\nEpic (Epic Owner): Connecting in weeks, not months. An epic is a large initiative, often bigger than one PI.\nFeature (Product Management): Capacity check for an address. A feature is a piece of functionality that a user notices and that can be finished within one PI.\nStory (Product Owner): Applicant sees capacity at their address. A story is small enough for one team in one iteration.',
          ],
          why: [
            'Work starts as a vague big idea and gets smaller step by step, until a team can make it in one iteration. Each step has an owner, so it is always clear who decides how big the next step is.',
          ],
          simpler: [
            'Think of laying out a garden: the garden is the big job, the border is part of it, and the planting bed is what you finish today. That is how big work becomes small enough to start.',
          ],
          pictures: [
            {
              id: 'pm.scaled.backlog.ladder',
              alt: 'Tree from epic to features to stories at Digitaal Net, with the owner of each step.',
            },
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'owners',
          title: 'Who owns which step',
          teach: [
            'Each step has an owner. The Epic Owner pulls the large initiative from idea to result. Product Management (Fatima) cuts the epic into features and orders them in the ART Backlog, the ordered list of features for the whole train. A team’s Product Owner (Ahmed) cuts a feature into stories and orders the team backlog.\n\nWho decides on the epics is the portfolio leadership: the people who decide where the money of the portfolio goes. The portfolio is all of Maasveld’s development investments together.',
          ],
          why: [
            'Each step has an owner with enough overview to cut. Product Management sees the whole train, the Product Owner the team, and so each piece of work fits the level at which it is decided.',
          ],
          simpler: [
            'Think of a library: the board decides which section is added, the section heads which books are added, and the staff at the shelves where the books stand. That way each decision lies with whoever is in charge of it.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'money',
          title: 'How money sets the start',
          teach: [
            'How the money flows decides how fast an idea starts. With project funding every idea writes its own business case, gets budget in the annual round, a project team is put together and disbanded afterwards.\n\nWith a train the value stream is funded: the series of steps that brings value to a customer, here from application to connection. The train has a fixed budget and fixed teams. The work comes to the train, via the ART Backlog.',
          ],
          why: [
            'If each idea first has to get a budget and then a team, the work only starts when both are ready. A fixed budget and fixed teams remove those waiting moments.',
          ],
          simpler: [
            'Think of a taxi company: if you must recruit the driver and buy the car for the trip, you only drive weeks later. The taxi dispatch with fixed cars and drivers sends someone right away.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'wait',
          title: 'Waiting time made visible',
          teach: [
            'You see the difference in the waiting time. A worked example with made-up months: the idea comes in at month 0. With the train it sits in the ART Backlog and the work starts at the next PI Planning, in month 2. With project funding the annual round comes first, in month 10, and only when the team is put together does the work start, in month 13.\n\nIn Lean terms that time is waiting: nothing is done to the idea, it waits for a decision moment.',
          ],
          why: [
            'An idea that waits for an annual round and a new team is worked on by nobody. The waiting time is therefore lost time: the cost of delay keeps running while nothing happens.',
          ],
          simpler: [
            'Think of the postbox where the mail is only collected at the next pickup. Between posting and collecting nothing happens to the letter; it simply waits for the next moment.',
          ],
          example: {
            kind: 'worked',
            text: 'Joost wants to cut the epic “Connecting in weeks, not months” into features. He makes three: Capacity check for an address, Follow application status and Link with work management. Each feature fits in one PI.\n\nAhmed cuts the capacity check into stories. Two of them: Applicant sees capacity at their address and Applicant gets a notification on congestion. A story is finished within one iteration.\n\nWaiting time: the idea comes in at month 0. Via the train the work starts at the next PI Planning, in month 2. Via a project that is month 13: 13 − 2 = 11 months of waiting saved.',
          },
          pictures: [
            {
              id: 'pm.scaled.backlog.routes',
              alt: 'Timeline of two routes from idea to work: with the train after about two months, with a project after thirteen months.',
            },
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'consultant',
          title: 'What a consultant looks for',
          teach: [
            'What does this mean for you as a Lean consultant? You look at the value stream from idea to use and look for the waiting time. Often it is not in the teams, but in deciding and funding.\n\nA sharp question to a management: “How long does it take from a good idea to people working on it, and where is that time?” The answer is often in months, and that surprises them too.',
          ],
          why: [
            'The waiting time is usually not in the building, but in waiting for decisions and money. Whoever only looks at the teams looks in the wrong place.',
          ],
          simpler: [
            'Think of the waiting room of an emergency department: the treatment itself is short, but the patient waits long at the desk and for the referral. Whoever wants to shorten the time looks at the waiting room.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear from a department head: “I have a good idea, but I can only ask for budget in the autumn. So I just wait.”',
      recall: [
        {
          q: 'Eight teams build one product together and share one list of wishes. Someone has to choose what is at the top, for all the teams together. Who does that in SAFe?',
          options: [
            'The Epic Owner, who guides one big plan',
            'The Product Owners together, with their own teams',
            'Product Management, which looks across the teams',
            'The Business Owners, who account for the money',
          ],
          answer: 'Product Management, which looks across the teams',
          why: 'A Product Owner looks at their own team. If they each choose separately, one team builds something another is not ready for. Product Management looks across the teams. Within the team the Product Owner does choose the order.',
        },
        {
          q: 'A group of teams always plans ten weeks ahead. A feature is a piece of work that gives customers something new, too big for one two-week round, but finished within those ten. Which of these four is a feature?',
          options: [
            'Connecting customers in weeks instead of months: a year of work',
            'Testing the link with another system: two hours of work',
            'Customer sees whether there is room at their address: three days of work',
            'Customer can apply for a connection online: six weeks of work',
          ],
          answer: 'Customer can apply for a connection online: six weeks of work',
          why: 'Six weeks fits in the ten weeks, but not in one round. Work of a few days is called a story and a job of hours a task. Something that takes a year is called an epic. So the word tells you at which moment you plan it.',
        },
        {
          q: 'In a company a good idea now waits for the yearly division of money, and then for a team. Soon fixed teams will get a fixed budget and plan new work every ten weeks. What does an idea still wait for then?',
          options: [
            'For the next planning, where it has to win against other work',
            'For a team, because that still has to be put together',
            'For nothing, because fixed teams simply accept a new idea',
            'For the same as before, because the money has a new name',
          ],
          answer: 'For the next planning, where it has to win against other work',
          why: 'Money and people are already there, so those two waits disappear. Choosing is still necessary: teams cannot do everything at once. If an idea is chosen, it starts a few months later at most, and not next year.',
        },
        {
          q: 'An idea used to wait for the yearly division of money and for a new team: work began after 15 months. Now fixed teams choose new work every ten weeks and it begins after 3 months. How many months does that save?',
          options: [
            '15',
            '3',
            '5',
            '12',
          ],
          answer: '12',
          why: '15 − 3 = 12 months. In that year nobody worked on the idea; it lay waiting for money and people. So you gain that time without anybody working harder.',
        },
        {
          kind: 'all',
          q: 'One company pays for each new idea as a separate project. Another gives fixed teams a fixed budget and lets them keep taking on the next idea. What belongs to the first company? Select all that apply.',
          options: [
            'New ideas end up on one list of the same teams',
            'For an idea someone has to work out costs and benefits',
            'The money is divided among the ideas once a year',
            'The teams know in advance how much money they have this half year',
            'When the work is finished, the team is split up',
          ],
          answers: [
            'For an idea someone has to work out costs and benefits',
            'The money is divided among the ideas once a year',
            'When the work is finished, the team is split up',
          ],
          why: 'With separate projects each idea has to prove itself and wait until the money is divided. Then a team still has to be found, and it disappears afterwards along with its knowledge. Fixed teams with a fixed budget skip that waiting.',
        },
        {
          kind: 'order',
          q: 'In a company each new idea becomes a separate project, and the money for projects is divided once a year. Put the steps in the right order.',
          items: [
            'Someone submits an idea',
            'Management grants the idea money in the yearly round',
            'A team is brought together with that money',
            'That team starts the work',
          ],
          why: 'Without money nobody may free up people, and without people nothing happens. So an idea from January may lie there for a year before anyone spends an hour on it. If you want to shorten that, look at the money and the teams, not at the pace of work.',
        },
        {
          q: 'A board complains: “It takes far too long from a good idea until somebody works on it.” You have to find out why. Which question helps you most?',
          options: [
            'How many teams are there that work out ideas, and how big are they?',
            'How many jobs can a team handle in two weeks?',
            'Where did an idea stand still since it came in, and for how long?',
            'How many ideas come in per year, and how many of them are carried out?',
          ],
          answer: 'Where did an idea stand still since it came in, and for how long?',
          why: 'Most of the time often goes into waiting: for a decision, for money, for people. You see that only when you follow one idea and write down when it stood still. How many ideas or teams there are does not tell you where it gets stuck.',
        },
      ],
      situation: {
        scene: 'At Maasveld Ruud Janssen, financial director, says: “We have always worked in annual rounds. Why would I give money to a train instead of deciding per idea?”',
        ask: 'What do you tell him, briefly?',
        model: '“Deciding per idea costs time: an idea that comes in in January starts here only after the annual round and the forming of a team, some thirteen months later. A train has fixed teams and a fixed budget. You keep the choice of what comes first, via Product Management and the ART Backlog, and the waiting time between idea and work drops to a few months.”',
        rubric: [
          'Names the waiting time of the annual round in months',
          'Explains that a fixed team and fixed budget remove the waiting time',
          'Shows that he keeps the choice of what comes first',
        ],
        pushback: {
          lines: [
            '“So I give a blank cheque to a train? How do I know the money is well spent?”',
            '“And if an idea does not fit in the train?”',
          ],
          model: '“The money goes to a value stream with visible work: a demo every two weeks and a plan every ten weeks. You see that better than with a project that only shows something at the end. If an idea is too big for the train, the portfolio leadership assesses it separately as a large initiative, with a short business case.”',
          rubric: [
            'Shows how he keeps following the work: demo and plan',
            'Compares with a project that only shows something at the end',
            'Gives a route for ideas that do not fit',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a big idea ends up at the train: epic, feature, story, and who orders what.',
      terms: [
        {
          term: 'Epic',
          def: 'A large initiative, often bigger than one PI; the Epic Owner pulls it from idea to result.',
        },
        {
          term: 'Feature',
          def: 'A piece of functionality that a user notices and that can be finished within one PI; Product Management orders them.',
        },
        {
          term: 'Story',
          def: 'A small piece of work that one team finishes within one iteration; the Product Owner orders them.',
        },
        {
          term: 'ART Backlog',
          def: 'The ordered list of features for the whole train. Formerly program backlog.',
        },
        {
          term: 'Value stream',
          def: 'The series of steps that brings value to a customer, here from application to connection; the train is funded, not the project.',
        },
        {
          term: 'Portfolio',
          def: 'All development investments of an organisation together; the portfolio leadership decides on the epics and the money.',
        },
      ],
    },
    {
      id: 'pm.scaled.wsjf',
      gist: 'WSJF ranks work on cost of delay divided by size, so small work goes first at equal cost of delay; sunk costs do not count.',
      title: 'What first? Cost of delay and WSJF',
      pre: [
        {
          q: 'Two features each earn 10,000 euros a week once finished. One takes 2 weeks of work, the other 8 weeks. Which do you build first if you want to keep the lost income as small as possible?',
          options: [
            'The 8-week one, because it is bigger',
            'The 2-week one, because it starts earning sooner',
            'Both at the same time, so nobody waits long',
            'It makes no difference, the income is the same',
          ],
          answer: 'The 2-week one, because it starts earning sooner',
          why: 'The short one first: it earns after 2 weeks and the long one is only 2 weeks later. The other way round the short one waits 8 weeks: 20,000 euros missed against 80,000. That is the idea of Shortest Job First.',
        },
      ],
      parts: [
        {
          id: 'delay',
          title: 'Cost of delay',
          teach: [
            'The cost of delay is what it costs to have something later, per week. At Maasveld an applicant calls once extra on average when the status of the application cannot be seen. With 600 applicants a week and about 5 euros per call, every week without “Follow application status” costs 600 × 5 = 3,000 euros.\n\nEven without an exact amount you ask: what does it cost if this comes three months later, and who notices?',
          ],
          why: [
            'Waiting costs something every week, even if nobody works it out in euros. Seeing it per week makes visible that postponing is not a free choice.',
          ],
          simpler: [
            'Think of the ice cream on the terrace: every minute in the sun some melts away, even if nobody measures it. The longer it stays there, the more is lost.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'rank',
          title: 'WSJF: cost divided by size',
          teach: [
            'WSJF, Weighted Shortest Job First, sets the cost of delay against the duration of the work: cost of delay divided by size. With equal cost of delay the smallest work goes first. With equal size the work with the highest cost of delay goes first.\n\nThat gives a ranking of the features in the ART Backlog. Product Management uses it to support the order.',
          ],
          why: [
            'Small work is done quickly and makes the big work wait only briefly. With equal costs of delay, the total waiting cost stays lowest when the smallest work goes first.',
          ],
          simpler: [
            'Think of the launderette: the small load is clean quickly and can go in right away, so the big load only waits a little longer. That way the dirty washing lies about for the shortest time in total.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'score',
          title: 'The three scores',
          teach: [
            'You often do not have an amount per week. SAFe therefore estimates the cost of delay relatively, as the sum of three scores. Value: what it brings a user and the company. Time criticality: does it lose value if you wait, or is there a fixed date? Risk or opportunity: does it remove a risk, or make later work possible?\n\nThe divisor is the size of the work, also as a score.',
          ],
          why: [
            'Value, time criticality and risk are different reasons why waiting costs money. By adding them up no reason is missing from the sum and none counts twice.',
          ],
          simpler: [
            'Think of the roof repair: the leak itself, the damp damage that grows every week and the risk that the timber starts to rot. Together they make up the bill for postponing.',
          ],
          ask: [
            'r3',
            'r0',
          ],
        },
        {
          id: 'scale',
          title: 'Relative scoring, column by column',
          model: { id: 'pm.scaled.wsjf.scale', after: 0 },
          teach: [
            'SAFe often uses a series like 1, 2, 3, 5, 8, 13, 20 for the scores. You score one column at a time, together with Product Management, the Business Owners and the architect, and the smallest item in each column gets a 1. So compare first: which feature is the smallest, which the least critical?\n\nThen you add up and divide. That way nobody has a scale of their own and you only compare with each other.',
          ],
          why: [
            'An estimated score is only useful next to other scores. With the smallest item as the measure and one column at a time, everyone works on the same scale and nobody talks past each other.',
          ],
          simpler: [
            'Think of measuring the hills on a hiking map: you take the lowest hill as the measure and say of the others how much higher they are. That way everybody uses the same measure.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'sunk',
          title: 'Money spent does not count',
          teach: [
            'Money already spent does not count. At Substation Data 400,000 euros has already been spent on a platform extension. Those are sunk costs: it does not come back, whatever you choose. It must not steer the decision. Only the question of what the work earns per week from now counts.\n\nUse WSJF as a conversation tool, not as an oracle: it puts “what does waiting cost?” on the table.',
          ],
          why: [
            'Money already spent does not come back whatever you choose, so it cannot make the difference between two choices. What counts is what the work yields per week from now on.',
          ],
          simpler: [
            'Think of the concert you bought tickets for: the tickets are paid, but the band is bad. Staying does not bring the money back. Look at what the rest of the evening can give you.',
          ],
          example: {
            kind: 'worked',
            text: 'Joost scores four features, with scores from 1, 2, 3, 5, 8, 13, 20. The cost of delay is value + time criticality + risk or opportunity.\n\nReport for the regulator, mandatory from a fixed date: value 3, time criticality 13, risk or opportunity 5. Cost of delay 21, size 1. WSJF = 21 / 1 = 21.\n\nFollow application status: value 8, time criticality 2, risk or opportunity 1. Cost of delay 11, size 2. WSJF = 11 / 2 = 5.5.\n\nThen the two bigger features, again with WSJF = cost of delay / size.\n\nCapacity check for an address: value 13, time criticality 3, risk or opportunity 2. Cost of delay 18, size 8. WSJF = 18 / 8 = 2.3.\n\nSubstation data in the platform: value 1, time criticality 1, risk or opportunity 13. Cost of delay 15, size 13. WSJF = 15 / 13 = 1.2.\n\nOrder: Report for the regulator, Follow application status, Capacity check for an address, Substation data in the platform. The feature with the most value is third, because that one is big.',
            split: 'Then the two',
          },
          pictures: [
            {
              id: 'pm.scaled.wsjf.scores',
              alt: 'Table with four features, their cost of delay, size and WSJF, ranked from high to low.',
            },
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'What you hear from a Business Owner: “My feature earns the most, so surely it must come first?”',
      recall: [
        {
          q: 'For a wish you add up three figures: value 8, urgency 13 and less risk 3. You divide that total by the size of the work, here 3. The higher the result, the sooner the wish comes. What is the result?',
          options: [
            '8',
            '24',
            '22',
            '0.13',
          ],
          answer: '8',
          why: '8 + 13 + 3 = 24, and 24 / 3 = 8. On its own that 8 says little; you put it next to the result of other wishes. Dividing gives small, urgent work priority over big work. This score is called WSJF.',
        },
        {
          q: 'You are choosing which of two wishes comes first. You divide what waiting costs by how big the work is; the highest result goes first. Wish A: waiting 20, work 5. Wish B: waiting 18, work 3. Which comes first?',
          options: [
            'A, because the cost of delay is higher',
            'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
            'A, because size 5 means more work and so more value',
            'They are even, because the difference is small',
          ],
          answer: 'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
          why: 'A costs slightly more to wait for, but it also keeps you busy almost twice as long. With B you have something finished sooner and can then start on A. This way of choosing is called WSJF: the shortest work with the highest value first.',
        },
        {
          q: 'You are choosing which work comes first. A score shows how much each piece yields from now on per week of work. The platform extension scores 1.2 and another wish 3.0. The extension has already cost 400,000 euros. What do you do with that amount?',
          options: [
            'Count it, because otherwise that spending was for nothing',
            'Add it to the value, because that part is already paid',
            'Use it as a reason to treat the extension as more urgent',
            'Leave it out of the choice and do the wish scoring 3.0 first',
          ],
          answer: 'Leave it out of the choice and do the wish scoring 3.0 first',
          why: 'That money is gone, whatever you choose. The question is what your next week of work yields, and that is more with the other wish. Carrying on because so much has gone in already is called the sunk cost mistake. The score is called WSJF.',
        },
        {
          q: 'You give wishes points for how bad it is to wait (time criticality). If a wish is no longer worth anything in three months, or if there is a fixed date, it gets many points. Which wish gets the most?',
          options: [
            'A report that has to be with the regulator in twelve weeks',
            'A function that most customers would be happy with',
            'A function that takes the most people a long time to build',
            'A change that removes the biggest risk in the grid',
          ],
          answer: 'A report that has to be with the regulator in twelve weeks',
          why: 'After that date you are too late, so each week of waiting counts. High value or a big risk also matters, but would be just as good next month. You give separate points for that. And a lot of work is a reason to do something later.',
        },
        {
          kind: 'all',
          q: 'You want to know how bad it is to get a new function later. We call that the cost of delay. Which sentences about it are true? Select all that apply.',
          options: [
            'It is the money you have already spent on the function',
            'It is what you miss per week as long as the function is not there',
            'It is the time the team needs to build the function',
            'Without an amount you estimate it by asking who suffers from waiting',
            'It is what the function costs if you have someone else build it',
          ],
          answers: [
            'It is what you miss per week as long as the function is not there',
            'Without an amount you estimate it by asking who suffers from waiting',
          ],
          why: 'If the function brings in 5,000 euros a week, a month of waiting costs 20,000. If you do not know an amount, asking who suffers from it already tells you a lot. What you have already spent or how long building takes changes nothing about what waiting costs.',
        },
        {
          kind: 'order',
          q: 'Your team compares five wishes on value, urgency and risk. Nobody can put that in euros, so you give points relative to each other. Put the steps in the right order.',
          items: [
            'Per topic, find which wish comes out lowest',
            'Give that wish a 1 on that topic',
            'Give the other wishes points there in comparison with that 1',
            'Per wish, add up the points and divide by how much work it is',
          ],
          why: 'A point only means something if there is a yardstick, and that is the smallest wish with a 1. An 8 is then “about eight times as much”. You can add up only when each wish has a figure on all topics. Dividing puts small, valuable work first.',
        },
      ],
      situation: {
        scene: 'At a PI Planning Kees Hoekstra, Business Owner, says: “My feature, the capacity check for an address, earns the most for customers. Surely that one must come first?” Joost has just calculated the WSJF: the capacity check is third.',
        ask: 'What do you say to Kees, in two sentences?',
        model: '“The capacity check has the most value, but it is also eight times as big as the smallest feature. First the two smaller features with a date or quick result, then comes your feature with the most value. If you want it differently, we put the scores on the table together: which value or time criticality am I overlooking?”',
        rubric: [
          'Explains that size counts, not just value',
          'Gives him an open route: looking at the scores together',
          'Sticks to the numbers and does not make it a question of power',
        ],
        pushback: {
          lines: [
            '“Numbers? You make those up yourself. I know better what the customer needs.”',
            '“My feature has a fixed date. So give it a 20 for time criticality.”',
          ],
          model: '“The scores are estimates, so we do them together and one column at a time. You know the customer: show me which value I miss. A fixed date counts, but the date must be real: is it in a decision or agreement? Then it gets a high score in that column.”',
          rubric: [
            'Acknowledges that scores are estimates and therefore done together',
            'Asks for evidence for the date',
            'Keeps his knowledge of the customer involved',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what the cost of delay is and how WSJF uses it to order features.',
      terms: [
        {
          term: 'Cost of delay',
          def: 'What it costs to have something later, per unit of time. In SAFe estimated as value + time criticality + risk or opportunity.',
        },
        {
          term: 'WSJF',
          def: 'Weighted Shortest Job First: cost of delay divided by size; the highest score goes first.',
        },
        {
          term: 'Time criticality',
          def: 'Does a feature lose value if you wait, or is there a fixed date? One of the three scores of the cost of delay.',
        },
        {
          term: 'Sunk costs',
          def: 'Money that has already been spent and does not come back; it does not count in the question of what earns the most from now.',
        },
      ],
    },
    {
      id: 'pm.scaled.epics',
      gist: 'You test an epic small with an MVP and a measurable hypothesis; the result decides whether you continue, adjust or stop.',
      title: 'Testing a big idea small',
      pre: [
        {
          q: 'A grid operator wants to show customers online whether power is available at their address. For the whole country that costs 1.2 million euros. Nobody knows whether customers will use it. What is the wisest first step?',
          options: [
            'Build it for the whole country at once, that is cheaper per customer',
            'Wait until another grid operator has shown that it works',
            'Try it in one area and count how many customers use it',
            'Spend a year finding out whether customers would want to use this',
          ],
          answer: 'Try it in one area and count how many customers use it',
          why: 'For a small part of the money you know whether customers use it. If not, you have not lost 1.2 million. Studying for a year costs money too, and then you still do not know. Such a small first version is called a minimum viable product (MVP).',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Business and enabler epics',
          teach: [
            'An epic is a large initiative, bigger than a feature. There are two kinds. A business epic delivers value to the customer directly, such as “Connecting in weeks, not months”. An enabler epic lays the technical base on which later features can land, such as “One data layer for the grid”, the platform for the substation data.\n\nSAFe calls that base the architectural runway. Without that data layer the capacity check keeps guessing.',
          ],
          why: [
            'What the customer notices can only be built well once the technical base is there. An enabler epic lays that base first, so the business epic can land on it afterwards.',
          ],
          simpler: [
            'Think of building a tram line: the track and the overhead wire must be in place before the tram can carry passengers. Laying the rails gives the passenger nothing yet, but without rails nothing runs.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'case',
          title: 'Business case and hypothesis',
          teach: [
            'Each epic gets a Lean business case: short, often one A4. The problem, the hypothesis, what it costs and how you measure whether it works. A simple form for the hypothesis: “We believe that [this initiative] leads to [this result]. We know it holds when we see [this measurement].”\n\nAt Maasveld: “We believe that an automatic capacity check handles 60% of the applications of small consumers in grid area South without manual check. We know it holds when we see that after three months.”',
          ],
          why: [
            'A short business case forces you to write down the problem, the expectation and the measurement before the money is gone. That way everybody can see afterwards whether the expectation was right.',
          ],
          simpler: [
            'Think of the sketch on the back of the envelope before you build the shed: what goes in it, what does it cost, and how do you notice it works? Short enough to read, concrete enough to test.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'mvp',
          title: 'MVP and then deciding',
          teach: [
            'The MVP, minimum viable product, is the smallest version with which you test the hypothesis. Here: the capacity check for one grid area, three months. The idea comes from Lean Startup (Eric Ries, 2011).\n\nAfter the MVP the portfolio leadership decides on the number: persevere or pivot, or stop. Persevere: continue, the measurement supports the hypothesis. Pivot: adjust, for example a different approach or a different measure. Or stop. Unlike a classic project, stopping after an honest measurement is no failure, but money not spent further.',
          ],
          why: [
            'A small experiment shows faster whether the idea holds than a full build. The figure afterwards is a fact the portfolio leadership can decide on, instead of an opinion.',
          ],
          simpler: [
            'Think of testing the new wetsuit model in the pool before the whole collection is made. If it fits, you go on; if it pinches, you adjust the pattern; and if it does not work, you stop.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'kanban',
          title: 'The Portfolio Kanban and limits',
          teach: [
            'Epics run roughly like this through a Portfolio Kanban: Funnel (ideas), Reviewing (a first look), Analyzing (investigating and the business case), Ready (approved, waiting for room; some versions say Portfolio Backlog), Implementing and Done. Implementing consists of two steps: MVP and Persevere. Reviewing, Analyzing and Ready have a WIP limit, so the portfolio does not analyse more than it can carry out.\n\nAn epic that wants to get past the limit must wait until there is room. That forces choosing. An epic that fails the MVP also goes to Done.',
          ],
          why: [
            'Starting more than can be finished makes everything lie around longer. A limit on the number of epics analysed at the same time forces choices and keeps the flow going.',
          ],
          simpler: [
            'Think of the swimming lane: let too many swimmers in at the same time and they collide and nobody gets ahead. A maximum per lane keeps everybody moving.',
          ],
          pictures: [
            {
              id: 'pm.scaled.epics.kanban',
              alt: 'Flow of the Portfolio Kanban from Funnel via Reviewing, Analyzing and Ready to Implementing with MVP and Persevere, and Done.',
            },
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'scores',
          title: 'What a WSJF figure says',
          teach: [
            'You also rank epics with WSJF, but watch what the number says. The scores are ranks: whether an 8 is really four times as much as a 2, nobody knows, yet you add them up and divide. A difference of 0.5 between two epics is then no difference.\n\nAlternative: cost of delay in euros per week, divided by the duration. That is how you keep a session meaningful: use the number to open the conversation, not to close it.',
          ],
          why: [
            'A score from a ranking says what is above and below, not by how much. A small difference can therefore be noise, and euros per week make the choice truly comparable.',
          ],
          simpler: [
            'Think of the final results of a running race: runners in consecutive places can be almost level. The place says nothing about the difference in seconds.',
          ],
          example: {
            kind: 'faded',
            text: 'The MVP of the capacity check ran three months in grid area South. The hypothesis was 60% of the applications of small consumers without manual check. Measured: 45%.\n\nThe applications that still had to go to a planner were almost all in areas with grid congestion, where the answer is not “yes” or “no” but “queue”. Wouter, the Epic Owner, asks the portfolio leadership: “Roll out to all areas for 1.2 million, or stop?”',
            ask: 'What do you advise the portfolio leadership?',
            reveal: 'Neither roll out nor stop: pivot. 45% against 60% does not support the hypothesis, but the cause is known and small: the check cannot answer the congestion cases. Let the MVP in grid area South run another three months with an answer for the queue, and measure again against the same 60%. That costs a fraction of 1.2 million. If the measurement still falls short, you stop with a clear reason. Roll out only when the number holds.',
          },
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in a portfolio meeting: “It is called an epic now, but it is still our old project with a new label.”',
      recall: [
        {
          q: 'You first test a new website on a small scale. Beforehand you agreed: if at least 60% of customers want to follow their application online, we build on. It turns out to be 62%. The director finds that tight. What do you advise?',
          options: [
            'Test once more on a small scale, because 62% may be chance',
            'Stop, because almost four in ten customers do not want it',
            'Build on, because beforehand we found 60% enough',
            'Build on once 70% of the customers want it',
          ],
          answer: 'Build on, because beforehand we found 60% enough',
          why: 'You agreed beforehand what was enough, and that has been reached. Another trial takes time and does not change the decision. Moving the limit afterwards makes it worthless: then you can always get a figure that suits you.',
        },
        {
          q: 'A company is researching the costs and benefits of nine big plans. It can carry out three a year. People complain that the research takes forever. Which measure helps best?',
          options: [
            'Hire more people to research the nine plans faster',
            'Leave new plans until the yearly round about money',
            'Make a second board that holds the small plans',
            'Take on three plans at most, and let the rest wait',
          ],
          answer: 'Take on three plans at most, and let the rest wait',
          why: 'Six of the nine plans will be left lying anyway, and by then the figures are out of date. With fewer at once each plan is researched sooner and you waste less work. Putting more people on it just makes the pile of researched plans higher.',
        },
        {
          q: 'Customers of a grid operator want to see online whether power is free at an address, before they buy land there. The substation data is full of errors. Management wants a quick result. What do you take on first?',
          options: [
            'The screen, with a warning that it contains errors',
            'The data, even though the customer sees nothing of that yet',
            'The screen, repairing the errors when customers report them',
            'The screen and the data at once, so that no team waits',
          ],
          answer: 'The data, even though the customer sees nothing of that yet',
          why: 'A customer may buy land on such an answer, and with a warning he still does not know whether it is right. If it is wrong, he no longer believes the screen after that either. If you start with both, the screen team still waits for good data. Such work on the base is called an enabler.',
        },
        {
          q: 'A group gives two big plans points for what they yield and how much work they are. People estimate by feel. Plan X comes out at 5.5 and plan Y at 5.0. A director wants to choose X straight away. What is the wisest thing to do?',
          options: [
            'Call them equal and work out what a week of waiting costs',
            'Choose plan X, because a higher score means it has to come first',
            'Let the director choose, because they are paying for the plan too',
            'Give the points again, until the difference is big enough',
          ],
          answer: 'Call them equal and work out what a week of waiting costs',
          why: 'If someone had estimated one point differently, Y would have been on top. So such a small difference says nothing. If you work out what starting a week later costs, you compare real amounts. With a big difference, such as 9 against 3, you may follow the score.',
        },
        {
          kind: 'all',
          q: 'You have a big plan that will cost a few hundred thousand. You do not know yet whether it is any use to customers. In a short paper you ask management to pay for a first trial. What do you put in it? Select all that apply.',
          options: [
            'A detailed design of the plan, with screens and technology',
            'The problem you want to solve with it for customers',
            'The names of the people who are going to build the plan',
            'What you expect, and how you measure whether it comes true',
            'An estimate of what it is roughly going to cost',
          ],
          answers: [
            'The problem you want to solve with it for customers',
            'What you expect, and how you measure whether it comes true',
            'An estimate of what it is roughly going to cost',
          ],
          why: 'Management has to be able to choose: is this problem worth the money, and when do we stop? A detailed design is wasted work now, because after the trial it may change. SAFe calls this paper a Lean business case.',
        },
        {
          kind: 'order',
          q: 'A company puts big plans on a board. Finding out whether a plan will pay off takes weeks, so it does not do that for every idea. Put the columns of the board in the right order.',
          items: [
            'Received: the idea is on the board (Funnel)',
            'Quick look: is this idea worth researching? (Reviewing)',
            'Research: what does it cost and what does it bring? (Analyzing)',
            'Carrying out: teams build the plan (Implementing)',
          ],
          why: 'A quick look is cheap and takes out the weak ideas. So you spend the weeks of research only on plans that have a chance. Building is the most expensive, so that starts only when it is known what the plan will bring. SAFe calls this board the Portfolio Kanban.',
        },
      ],
      situation: {
        scene: 'Wouter Smit, Epic Owner at Maasveld, shows a 40-page business case for a new epic. The MVP is “phase 1 of 3”, with fixed phases 2 and 3. He asks: “What do you think?”',
        ask: 'What do you say to Wouter?',
        model: '“This is a project with a new label. An MVP is not a first phase: it is the smallest version with which you test a hypothesis. Write one A4: what do we believe, which measurement decides, after how many months? Phases 2 and 3 only exist if the number holds. Which number decides here?”',
        rubric: [
          'Makes the difference between MVP and first phase clear',
          'Asks for one measurable number and a moment',
          'Makes phases 2 and 3 depend on the result',
        ],
        pushback: {
          lines: [
            '“Without a fixed plan for phases 2 and 3 the management will not give budget.”',
            '“If we stop after an MVP, the money is thrown away.”',
          ],
          model: '“The budget for the MVP is small and afterwards the management knows more than now. A plan for phases 2 and 3 is then an estimate of today. Stopping after a measurement is not money thrown away: it prevents you from spending the rest on something that does not work.”',
          rubric: [
            'Makes the MVP budget small and the later choice better founded',
            'Calls the plan for phases 2 and 3 an estimate',
            'Redefines stopping as money not spent further',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you test a big idea as an epic small and at what moment you decide to continue, adjust or stop.',
      terms: [
        {
          term: 'Enabler epic',
          def: 'An epic that lays the technical base on which later features can land; SAFe calls that base the architectural runway.',
        },
        {
          term: 'Lean business case',
          def: 'A short justification, often one A4: problem, hypothesis, costs and measurement.',
        },
        {
          term: 'MVP',
          def: 'Minimum viable product: the smallest version with which you test the hypothesis of an epic.',
        },
        {
          term: 'Persevere or pivot',
          def: 'After the MVP: continue (persevere) or adjust (pivot); otherwise stop. The decision follows the number.',
        },
        {
          term: 'Portfolio Kanban',
          def: 'Board with the steps of an epic: Funnel, Reviewing, Analyzing, Ready, Implementing (MVP and Persevere) and Done, with WIP limits.',
        },
      ],
    },
    {
      id: 'pm.scaled.budgets',
      gist: 'A Lean budget funds a value stream, not projects; four rules limit it, and a too low threshold turns it into an annual round.',
      title: 'Money per value stream: Lean budgets and rules',
      pre: [
        {
          q: 'Eight teams together get a fixed budget for half a year and choose for themselves what to take on. A director asks: “What stops them spending that money on all sorts of things?” What is the best answer?',
          options: [
            '“Nothing, that risk simply comes with a fixed budget.”',
            '“We fix the tasks for the whole half year in advance.”',
            '“There are limits: a big plan has to go past you first.”',
            '“The finance department approves the spending weekly.”',
          ],
          answer: '“There are limits: a big plan has to go past you first.”',
          why: 'This way the teams choose the small work themselves, and management still sees the big choices. Fixed tasks or weekly approval take away the freedom the budget was meant to give. In SAFe such limits are called guardrails.',
        },
      ],
      parts: [
        {
          id: 'lpm',
          title: 'Money follows the value stream',
          teach: [
            'Lean Portfolio Management (LPM) is the set of agreements with which the top decides where the money goes, how the work is steered and how oversight works, without a project for every idea. SAFe distinguishes strategy and funding, the day-to-day steering of the work, and oversight (governance).\n\nThe money follows the value stream. The operational value stream is how Maasveld delivers to customers, from application to connection. The development value stream is the train that builds the software for it. SAFe funds the latter.',
          ],
          why: [
            'Without shared agreements each department decides on money and projects itself. LPM puts strategy, steering and oversight together, so the money follows the value stream instead of the department.',
          ],
          simpler: [
            'Think of a water board: the money follows the river that must be protected, not the department that has an office there. Strategy, maintenance and supervision belong to the same river.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'budget',
          title: 'The Lean budget itself',
          teach: [
            'A Lean budget gives the train a fixed amount per period. Digitaal Net: 68 people, about 110,000 euros per person per year, which is around 7.5 million per year and about 3.7 million per half year. It is adjusted at fixed moments.\n\nWith participatory budgeting stakeholders divide the total over the value streams together: the Business Owners, IT and finance in one conversation, instead of each department lobbying the financial director separately.',
          ],
          why: [
            'A fixed amount per period removes waiting for an annual round, and dividing it together stops departments from each pulling in money for themselves. Adjusting at fixed moments keeps the budget in line with reality.',
          ],
          simpler: [
            'Think of the camp fund of a scout group: the fund holds the agreed amount in advance, the patrols divide it together at the campfire, and after the camp the amount for next year is adjusted.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'rails12',
          title: 'Horizons and involvement',
          model: { id: 'pm.scaled.budgets.rails12', after: 0 },
          teach: [
            'In SAFe, four guardrails limit the free budget. Investment horizons: spreading the money over work in different phases, from exploring to retiring: new opportunities, emerging services such as the capacity check, the current connection process and old systems. That way not all the money goes to what already exists. Business Owner engagement: Marloes, Kees and Anouk are at PI Planning and the demos every PI.\n\nThe other two are the capacity allocation and the threshold for big initiatives.',
          ],
          why: [
            'Without spreading over time the money goes to what earns now, until that is overtaken. Without involved Business Owners nobody knows whether the build still fits what the company wants.',
          ],
          simpler: [
            'Think of the fisher who does not put all the nets in the same spot: some go to the known fishing ground, others to new water, and the shipowner comes regularly to see what it brings.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'rails34',
          title: 'Capacity and threshold',
          teach: [
            'Capacity allocation: which part of the capacity goes to which kind of work. At Digitaal Net that is 55% features, 25% enablers and 20% maintenance and faults; its own choice, not a SAFe figure. Adjusted per PI, so the data layer is not snowed under.\n\nThreshold for large initiatives: at Maasveld an epic above 500,000 euros or more than two PIs goes with a Lean business case to the portfolio leadership. Below it the train decides itself. The threshold determines whether the money really lies with the train.',
          ],
          why: [
            'Without an allocation the visible work pushes out the invisible, and the technical base gets buried. A threshold decides who decides, so the money only really lies with the train when the threshold sits above the ordinary work.',
          ],
          simpler: [
            'Think of a household budget with fixed amounts for groceries, savings and repairs, so a new bicycle does not push out the heating repair. For big purchases the whole family joins in, small purchases just happen.',
          ],
          pictures: [
            {
              id: 'pm.scaled.budgets.guardrails',
              alt: 'Table with the four guardrails, what each regulates and an example at Digitaal Net.',
            },
          ],
          ask: [
            'r3',
            'r1',
            'r6',
          ],
        },
        {
          id: 'controller',
          title: 'The controller and the trap',
          teach: [
            'The controller has questions of their own: which development costs may you capitalise on the balance sheet? For a grid operator with regulated tariffs that plays an extra part; discuss it early with finance. Investments in cables and substations run via asset management and fall outside this budget.\n\nThe trap: keeping the annual project round and giving the epics a new name. Teams notice at once: their PI plan is fixed on a budget that was decided in November.',
          ],
          why: [
            'The project round and the Lean budget differ in when the decision falls. Whoever renames the round to epics leaves the waiting time and the fixed plan intact, and the teams notice because their plan is fixed in November.',
          ],
          simpler: [
            'Think of the shop that hangs a sale sign without lowering the prices: customers see right away that nothing has changed. That is how teams notice that an annual round under a new name is still an annual round.',
          ],
          example: {
            kind: 'faded',
            text: 'Ruud Janssen, financial director, gives Digitaal Net a Lean budget of 7.5 million for 2027. He sets as a guardrail: every epic of more than 100,000 euros must go through the October annual round, “to be safe”. Digitaal Net’s epics usually cost between 300,000 and 900,000 euros.\n\nThe capacity is fixed at 90% new features and 10% maintenance.',
            ask: 'What is wrong with these rules, and what do you propose?',
            reveal: 'The threshold of 100,000 euros is below almost every epic, so almost everything goes through the annual round: project funding in disguise, with the same waiting time. Propose a threshold around 500,000 euros or more than two PIs, so the train decides ordinary work itself. The capacity allocation leaves no room for enablers, while the data layer is needed: choose a split with real room for enablers, such as the 55% features, 25% enablers and 20% maintenance Maasveld uses, and discuss it each PI. Horizons and the engagement of the Business Owners are still missing.',
          },
          ask: [
            'r0',
          ],
        },
      ],
      said: 'What you hear from a team leader: “We have a Lean budget now, but every new idea still has to go to the same committee as last year.”',
      recall: [
        {
          kind: 'best',
          q: 'Teams have worked with a fixed budget for five months. The controller wants separate projects back: “I do not know what I get for my money.” No overview has been sent. No plan was expensive. What is your best reaction?',
          options: [
            'Discuss plans above a million in the yearly round again',
            'Give the budget per month from now on, on request',
            'Have the teams make a yearly plan, with fixed end dates',
            'Show what is already finished and ask what is still missing',
          ],
          answer: 'Show what is already finished and ask what is still missing',
          close: 'Discuss plans above a million in the yearly round again',
          why: 'The controller says they do not know, so begin with what is there. Perhaps a monthly overview is enough. A limit for expensive plans is a good agreement, but there were none, so the worry stays. With a yearly plan or a monthly request the teams lose their freedom again.',
        },
        {
          q: 'Fixed teams may choose their own plans. A plan above 200,000 euros has to go to management. Their plans usually cost 300,000 to 700,000 euros. Management asks whether that limit is right. What do you advise?',
          options: [
            'Leave it, because such amounts belong with management',
            'Raise it, because now the teams choose almost nothing themselves',
            'Lower it, because then the teams watch their money better',
            'Leave it, and have the teams cut their plans into smaller ones',
          ],
          answer: 'Raise it, because now the teams choose almost nothing themselves',
          why: 'On paper the teams may choose, but almost every plan now waits for management. Set the limit so that the really big work still comes past. Cutting plans down to 200,000 euros gets around the rule: the money stays the same and nobody sees the whole.',
        },
        {
          q: 'Teams get a fixed budget per half year. There are plenty of new ideas, and management likes them. But when an idea comes, the money has already gone to today’s product. Which agreement helps against this?',
          options: [
            '“Of each half year, 15% goes to ideas for later.”',
            '“A well worked out idea goes before other work.”',
            '“Management looks at the new ideas each quarter.”',
            '“Money left over at the end goes to ideas.”',
          ],
          answer: '“Of each half year, 15% goes to ideas for later.”',
          why: 'That share is set aside before today’s product uses it up. Giving priority or looking more often helps when ideas are left lying, but not when the money is gone. And here nothing is left over. SAFe calls this investment horizons: money for what is new, what runs now and what stops.',
        },
        {
          q: 'For half a year eight teams have spent 85% of their time on new functions and just 5% on the technical base underneath. Measurement data comes in wrong more and more often. Which change tackles the cause best?',
          options: [
            'More time for the base, agreed with the business leaders',
            'An extra team that will repair the wrong measurement data',
            'Having the business leaders score work on the base higher',
            'Sending plans from 100,000 euros up to management first',
          ],
          answer: 'More time for the base, agreed with the business leaders',
          why: 'The base gets too little attention, so time has to go there. That comes at the expense of new functions, which is why the business leaders decide too. An extra team costs money and leaves the division as it is. SAFe calls work on the base enablers.',
        },
        {
          kind: 'match',
          q: 'A grid operator connects houses to the grid. Teams build the software that speeds this up. Three terms help management to talk about work and money. What belongs to each?',
          pairs: [
            [
              'Operational value stream',
              'The path from an application to a house with power',
            ],
            [
              'Development value stream',
              'The teams that build the software for that path',
            ],
            [
              'Lean Portfolio Management',
              'The agreements on who gets money and who keeps an eye on it',
            ],
          ],
          why: 'The customer notices just the first stream. The second exists to make the first better, so money for software should show up at the customer. The agreements about money make sure management watches that, and not separate projects.',
        },
        {
          q: 'Three departments separately ask for money for work that belongs to the same product. Together they ask for more than there is. Management wants them to choose together (participatory budgeting). How does that work?',
          options: [
            'Finance divides the money and then tells the departments how much they get',
            'The departments divide the whole amount in one conversation, with finance present',
            'The departments take turns going to the financial director with their plan',
            'The teams that do the work decide for themselves how much money they get',
          ],
          answer: 'The departments divide the whole amount in one conversation, with finance present',
          why: 'If they sit at one table, they see that there is not enough and where plans overlap. Then one can drop something for another. If they ask separately, the best lobbyist wins, and you may pay for things twice.',
        },
        {
          kind: 'all',
          q: 'Teams get a fixed budget and choose their own work. Management wants a few limits, but not to give permission for each decision. Which agreements fit? Select all that apply.',
          options: [
            'An idea may start after the yearly round about money',
            'Part of the money is for new ideas',
            'An extra group of managers joins in the decisions of teams',
            'Part of the time is for technical upkeep',
            'A plan above a certain amount goes to management first',
          ],
          answers: [
            'Part of the money is for new ideas',
            'Part of the time is for technical upkeep',
            'A plan above a certain amount goes to management first',
          ],
          why: 'These three say in advance where the limit is. Within it the teams can simply carry on. A yearly choice per idea or a meeting per decision brings back the waiting the fixed budget was meant to prevent. SAFe calls such limits guardrails.',
        },
      ],
      situation: {
        scene: 'Ruud Janssen, financial director of Maasveld, asks you: “I understand the Lean budget for Digitaal Net, but how do I know I will not lose oversight later?”',
        ask: 'What do you say to him?',
        model: '“You do not lose oversight, it shifts. You no longer decide per project, but about the guardrails: the split over horizons, the capacity allocation per PI and the threshold for large initiatives. And you see every PI what the train delivers: the demos and the predictability. What you miss, we ask in the PI review.”',
        rubric: [
          'Moves his influence to the guardrails',
          'Names what he gets to see every PI',
          'Offers a moment to discuss what the controller misses',
        ],
        pushback: {
          lines: [
            '“So I may no longer stop an epic that falls under that 500,000?”',
            '“And the annual budget? That still has to go to the supervisory board.”',
          ],
          model: '“You can choose and adjust the threshold yourself, and you see what happens below it. The annual budget remains: the total for Digitaal Net is the amount you put to the board. What changes is that the split below it is adjusted per PI.”',
          rubric: [
            'Lets him keep the threshold in his own hands',
            'Keeps the annual budget standing as a total',
            'Explains what does change per PI',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a financial director how a Lean budget with guardrails works and where he keeps his oversight.',
      terms: [
        {
          term: 'Lean Portfolio Management',
          def: 'LPM: the agreements with which the top arranges money, steering and oversight for value streams instead of projects.',
        },
        {
          term: 'Guardrails',
          def: 'Rules of a Lean budget: investment horizons, capacity allocation, threshold for large initiatives and Business Owner engagement.',
        },
        {
          term: 'Participatory budgeting',
          def: 'Stakeholders divide the total budget over the value streams together.',
        },
        {
          term: 'Capacity allocation',
          def: 'The part of the train’s capacity per type of work, adjusted per PI.',
        },
        {
          term: 'Investment horizons',
          def: 'Spreading the money over work in different phases, from exploring new opportunities to retiring old systems.',
        },
      ],
    },
    {
      id: 'pm.scaled.stagegate',
      gist: 'You cannot change a station two weeks after roll-out, so hardware decides at gates, and the software train runs inside them.',
      title: 'Gates for hardware, sprints for software',
      pre: [
        {
          q: 'You change software every two weeks. With an electricity substation, a cabinet full of equipment in the neighbourhood, you do not. What is the main reason?',
          options: [
            'The regulator has to approve changes to a station',
            'Builders of stations do not want to work in short rounds',
            'Changing a station gets ever more expensive once it is built',
            'A station has no users who can say what could be better',
          ],
          answer: 'Changing a station gets ever more expensive once it is built',
          why: 'Moving a line on a drawing takes a few hours. If thirty cabinets are already there, you have to order, drive and rebuild. That is why with equipment you decide at fixed moments, before it gets expensive. The regulator watches standards, but that is not the main reason.',
        },
      ],
      parts: [
        {
          id: 'hardware',
          title: 'Why hardware is different',
          teach: [
            'Maasveld Netbeheer has a supplier build a new type of smart medium-voltage substation, MV station for short: a station with switchgear, a transformer and a controller that passes measurements to the Digitaal Net platform. That is hardware. The supplier makes it, and afterwards it stands in dozens of neighbourhoods.\n\nA mistake in software is fixed in the next iteration. A mistake in such a station costs more the further the work has got.',
          ],
          why: [
            'Hardware is physical and is made and placed in series. A fault that only shows up after placing has to be repaired at every site, while software is done with a new version.',
          ],
          simpler: [
            'Think of printing a book run: a typo in the manuscript is fixed with a key, but if the error is in the printed run, the whole run must be redone. That is how software differs from the substation.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'cost',
          title: 'The cost of change rises',
          model: { id: 'pm.scaled.stagegate.cost', after: 0 },
          teach: [
            'This is called the cost of change: it rises with every step. Changing a drawing costs a few hours. If the design has been tested, part of the test has to be done again. If stations are already standing in the neighbourhood, a fitter has to visit every location.\n\nThat is why hardware decides at fixed moments, and more is planned up front than you are used to with software.',
          ],
          why: [
            'Each step builds on the previous one: tests, drawings and placing. If you change something later, everything that built on it must be redone too, and that work comes on top.',
          ],
          simpler: [
            'Think of painting a room: the wrong colour on the colour card costs nothing, on the wall it costs paint and hours, and after furnishing also the moving of the furniture. Each extra step makes it more expensive.',
          ],
          example: {
            kind: 'worked',
            text: 'The same change, a different place for a terminal of the controller, at three moments. The amounts are invented, for illustration.\n\nIn the design: 8 hours of engineering at 100 euros = 800 euros.\nAfter the type test: drawings and part of the test again, about 40,000 euros.\nAfter roll-out to 50 stations: a fitter at every location, 50 × 2,400 euros = 120,000 euros.\n\nThat is 120,000 / 800 = 150 times as expensive. The design stage takes 12 weeks: 12 / 2 = 6 iterations, six chances to find such a mistake while it still costs 800 euros.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'gates',
          title: 'Phases and gates',
          teach: [
            'That pattern is called stage-gate, worked out by Robert Cooper: stages, with a gate between two stages. There management chooses from four decisions: go on, stop, hold or redo the stage. Maasveld has four stages: design, type test, pilot and roll-out in waves, one wave per grid area.\n\nThe gates are called design approved, type test passed and pilot approved. Each wave gets a decision: wave released. In the type test one specimen of the design has to prove it meets the standard.',
          ],
          why: [
            'A gate puts the decision at a fixed moment, based on what is there. That way expensive hardware is only ordered or rolled out when the proof is there, not on hope.',
          ],
          simpler: [
            'Think of the inspection of the caravan before the holiday: before the family drives up the mountain, the inspector decides whether the caravan may come along, still needs adjusting or stays at home.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'train',
          title: 'Where the train meets the gates',
          teach: [
            'The software train runs inside those stages. Digitaal Net builds the link with the platform, the software for the type test and the software on the pilot station, and then delivers new versions per PI.\n\nThe supplier tests the controller with that software in the factory before a station leaves: the FAT, factory acceptance test. After installation Maasveld tests again on site: the SAT, site acceptance test. So train and gates meet at the type test, the FAT and the SAT.',
          ],
          why: [
            'The software train builds what the station needs, but can only really prove it once the station exists. That is why the type test, the FAT and the SAT are the moments where software and hardware meet.',
          ],
          simpler: [
            'Think of the ice rink: skaters practise their technique on a dry floor, but whether the style suits the real ice only shows at the rink during the competition.',
          ],
          pictures: [
            {
              id: 'pm.scaled.stagegate.tracks',
              alt: 'Table with the four stages of the station and, for each stage, the gate of the hardware and the work of the software train.',
            },
          ],
          ask: [
            'r2',
            'r6',
          ],
        },
        {
          id: 'done',
          title: 'What counts as done',
          teach: [
            'What is “done” after an iteration in a hardware stage? Usually not a product, but something to test or show: a drawing you walk through with the control-room operator, software on a test rig, a result of the type test. The question stays: what did we learn these two weeks?\n\nPitfall: a gate that turns into a paper check. At the gate ask: what has been proven, and which iteration delivered that proof?',
          ],
          why: [
            'In a hardware phase the product is not finished yet, so the team shows what it has learned. A result to test or discuss shows whether the direction is right before money is sunk into it.',
          ],
          simpler: [
            'Think of the cardboard model of the new chair: before the frame is welded, the maker shows the model to the customer. If nothing is finished yet, there is still something to judge.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear from Leon Bakker, project manager at asset management: “Agile is nice for software. I cannot redo a type test every two weeks.”',
      recall: [
        {
          q: 'The same change costs 500 euros in the design and, after roll-out in 30 stations, 90,000 euros. How many times as expensive is that?',
          options: [
            '6',
            '89,500',
            '5,400',
            '180',
          ],
          answer: '180',
          why: '90,000 / 500 = 180. That is how the cost of change rises: every step further makes a change more expensive.',
        },
        {
          q: 'A new station has been tested and meets the standard. The next step is an order worth millions. Between each two steps the project has a fixed decision moment, a gate. What happens there?',
          options: [
            'The software teams start a new period of ten weeks',
            'Management decides: go on, stop, wait or redo something',
            'The supplier immediately gets the order for the first stations',
            'The team celebrates with the supplier that this step is done',
          ],
          answer: 'Management decides: go on, stop, wait or redo something',
          why: 'A successful test does not yet mean that ordering is wise. Perhaps the price has gone up or fewer are needed. That is why management first checks whether the project still makes sense. The order goes out only after that decision.',
        },
        {
          q: 'A supplier builds a new electricity substation. Before it leaves the factory, the client tests there whether everything works. What is that test called?',
          options: [
            'SAT: test by the client where the station will stand',
            'Type test: test by the supplier whether the design is right',
            'FAT: test at the supplier’s, before transport',
            'Inspection: test of the station by the regulator',
          ],
          answer: 'FAT: test at the supplier’s, before transport',
          why: 'In the factory a fault is still easy to repair: tools and skilled people are there. That is why you test there first (FAT) and once more after installation (SAT). The type test is something else: it uses one unit to show whether the design meets the standard.',
        },
        {
          q: 'Your team is designing an electricity substation. It will take another year. Still, after two weeks you want to show users what you have and learn from them. What do you show?',
          options: [
            'A complete station that can go straight into a neighbourhood',
            'The software, working on an imitation of the station',
            'The folder with design documents for the next decision',
            'The proof that the final design meets the standard',
          ],
          answer: 'The software, working on an imitation of the station',
          why: 'With equipment you cannot have a whole product ready every two weeks. But you can have something people can try, such as software on a mock-up cabinet. You learn from their reaction. A folder of papers does not invite anyone to respond to how it works.',
        },
        {
          q: 'A grid operator has put a new website and thirty new electricity substations into use. Both contain a fault. Which fault costs the most to repair, and why?',
          options: [
            'The one in the website, because software is more complex than a station',
            'The one in the stations, because a fitter has to visit every site',
            'They cost the same, because a fault is a fault',
            'The one in the website, because it has to be tested again and again',
          ],
          answer: 'The one in the stations, because a fitter has to visit every site',
          why: 'You repair a website once, from behind a desk, and everyone has the new version. With a station somebody has to go there, thirty times. That is why you test a station longer before you put it in place.',
        },
        {
          kind: 'match',
          q: 'A grid operator has a new substation designed and then rolls it out. Match each term from that work to what it means.',
          pairs: [
            [
              'Type test',
              'The supplier proves with one specimen that the design meets the standard',
            ],
            [
              'Wave',
              'A part of the roll-out, per grid area',
            ],
            [
              'Cost of change',
              'It rises with every step further along',
            ],
          ],
          why: 'Testing one unit is cheaper than repairing a fault in a hundred stations. After that you roll out per area, so that you learn from the first area for the next. The later you change something, the more has already been built that has to change with it.',
        },
        {
          kind: 'all',
          q: 'A new electricity substation gets new software. The software can be tested in a computer model every two weeks, but you also want to see it work in a real station. At which moments is that possible? Select all that apply.',
          options: [
            'When one unit is checked against the standard (type test)',
            'When the team hands in the file of drawings',
            'When a station is inspected in the factory (FAT)',
            'When management decides that delivery may begin',
            'When a station is inspected on its site (SAT)',
          ],
          answers: [
            'When one unit is checked against the standard (type test)',
            'When a station is inspected in the factory (FAT)',
            'When a station is inspected on its site (SAT)',
          ],
          why: 'At these three moments there is a real station with the software in it. So plan the building so that the software is ready then, otherwise you test the cabinet without its controls. A file is paper, and a management decision does not test anything.',
        },
      ],
      situation: {
        scene: 'You walk along at Maasveld. Leon Bakker of asset management leads the project for the new station and hears that Digitaal Net will work on the controller “in sprints”. He says: “My gates stay. I am not redoing a type test every two weeks.”',
        ask: 'How do you respond?',
        model: '“Your gates stay, they are exactly right for decisions that cannot be undone, such as the order for the stations. The train works inside your stages: every two weeks something to test, for example the software on a test rig. Then there is proof at the gate instead of a file, and you find mistakes while they still cost 800 euros instead of 120,000.”',
        rubric: [
          'Leaves the gates in place for the big decisions',
          'Places the iterations inside the stages, with something testable per iteration',
          'Links it to the cost of change',
        ],
        pushback: {
          lines: [
            '“My people have no time for a meeting every day.”',
            '“What do you show after two weeks? Half a station?”',
          ],
          model: '“Fifteen minutes a day, standing, to see who is stuck. That often saves more time than it costs. And after two weeks you do not show half a station, but for example software running on a test rig, or a drawing the control-room operator walks through. A setback is a gain too then: you know it now.”',
          rubric: [
            'Makes the daily meeting small and concrete',
            'Gives examples of what an iteration delivers in hardware',
            'Shows that an early setback is valuable',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a project manager at asset management why the station decides at gates and what the software train does inside them.',
      terms: [
        {
          term: 'Gate',
          def: 'A gate in stage-gate: a decision moment between two stages where management chooses between going on, stopping, holding or redoing.',
        },
        {
          term: 'Cost of change',
          def: 'What a change costs; rises sharply the further a hardware design is, especially after testing and installation.',
        },
        {
          term: 'Type test',
          def: 'A test at the supplier in which one specimen of the design has to show that it meets the standard.',
        },
        {
          term: 'FAT',
          def: 'Factory acceptance test: the test of the delivered station in the factory, before it leaves.',
        },
        {
          term: 'SAT',
          def: 'Site acceptance test: the test of the installed station on location.',
        },
        {
          term: 'Wave',
          def: 'A part of the roll-out, at Maasveld one grid area; every wave gets its own decision.',
        },
      ],
    },
    {
      id: 'pm.scaled.longlead',
      gist: 'Plan backwards from the start of the roll-out to the design freeze; fix long lead times and interfaces early, keep the rest open.',
      title: 'Planning backwards from the roll-out',
      pre: [
        {
          q: 'You are designing a new electricity substation. An important part takes 16 weeks to deliver. The team wants to keep its design open for six more weeks, to learn more. What do you need to know before you say yes?',
          options: [
            'How much work the team finishes in two weeks on average',
            'What the part is going to look like on the outside',
            'On which date the station has to be ready at the latest',
            'Which department is going to pay for the part in the end',
          ],
          answer: 'On which date the station has to be ready at the latest',
          why: 'You count back from the end date: take off building and testing, take off 16 weeks of delivery. Then you see when you have to order at the latest. If that is more than six weeks away, it can stay open. The other three do not change that date.',
        },
      ],
      parts: [
        {
          id: 'leaditem',
          title: 'The long-lead item',
          teach: [
            'A long-lead item is a part with such a long lead time that it determines the planning. In the MV station these are the switchgear and the transformer. In the grid world lead times can run to months, sometimes more than a year; always ask the supplier, because they change with the market.\n\nMaasveld wants to start the first wave in week 40, a date promised to the municipalities in grid area South.',
          ],
          why: [
            'A part with a long lead time decides how late the whole can start, even when everything else is ready. Lead times move with the market, so an old figure can make the plan break.',
          ],
          simpler: [
            'Think of renting the party tent for the wedding: the hire company is booked up months ahead, even though you can arrange the rest late. The tent then decides when you must choose.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'backward',
          title: 'Counting back from the roll-out',
          teach: [
            'Backward planning works from that fixed date backwards: week 40 minus installation, minus the FAT, minus building the series, minus the lead time, minus ordering. What is left is the last moment to fix the design of that part: the design freeze. After that every change goes through a formal change procedure (engineering change).',
          ],
          why: [
            'You only meet a fixed end date if each step before it gets its duration, from back to front. The number that remains is the last moment at which the design may still change.',
          ],
          simpler: [
            'Think of the Christmas dinner that has to be on the table at the agreed time: you count back from sitting down, via the roasting, the marinating and the shopping. What remains is the latest moment to begin.',
          ],
          example: {
            kind: 'worked',
            text: 'Maasveld starts wave 1 in week 40. Counting back, with assumed durations:\n\nStart of wave 1 of the roll-out: week 40.\nTransport and installation: 3 weeks, so FAT passed in week 37.\nFAT of the first series: 2 weeks, so series ready in week 35.\nBuilding the series by the supplier: 12 weeks, so switchgear delivered in week 23.\nLead time of the switchgear: 16 weeks, so switchgear ordered in week 7.\nOrdering and approving: 1 week, so design freeze in week 6.\n\nCheck: 40 − 3 − 2 − 12 − 16 − 1 = 6. Until week 6 the design of the switchgear can still change. The controller’s software stays flexible longer.',
          },
          pictures: [
            {
              id: 'pm.scaled.longlead.backward',
              alt: 'Timeline from week 6 to week 40: design freeze, order, delivery, ready, FAT and start of the roll-out.',
            },
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'early',
          title: 'Fixed early, kept open',
          teach: [
            'Here agile collides with hardware. The train wants to learn and adjust, the part with the long lead time asks for an early choice. Make a distinction. Decide early about what takes long and about the interfaces: dimensions, connection points, the message format of the controller.\n\nThe inside, such as the controller’s software, can keep changing as long as the interfaces hold: you update it per PI.',
          ],
          why: [
            'What takes long and what ties parts together cannot be changed cheaply later. The inside can keep changing as long as the connection points are right.',
          ],
          simpler: [
            'Think of the socket and the plug: the shape and the pins are fixed, so every appliance fits. What is inside the appliance may keep changing as long as the plug fits.',
          ],
          ask: [
            'r3',
            'r6',
          ],
        },
        {
          id: 'setbased',
          title: 'Set-based design',
          teach: [
            'A second tool is set-based design, known from research into Toyota in the nineties and also mentioned in SAFe. You keep a few options open at the same time and let one drop out only when you know enough.\n\nMaasveld keeps two kinds of communication module open until the type test shows which gives the best connection. That costs a little extra, but you choose on evidence instead of on a guess.',
          ],
          why: [
            'Whoever chooses too early builds on a guess and must repair everything after a miss. Keeping options open costs something extra, but you choose later on proof.',
          ],
          simpler: [
            'Think of the mountain walker who tries on several pairs of shoes and tests them on the practice route. Only when it shows which ones fit well do the others drop out.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'purchasing',
          title: 'Purchasing at the table',
          model: { id: 'pm.scaled.longlead.purchasing', after: 0 },
          teach: [
            'Purchasing is part of the planning. Put long-lead items on the ART Planning Board as fixed milestones, next to the dependencies, and invite purchasing to PI Planning. Otherwise purchasing hears about an order only when the design is “nearly done”, and by then the lead time is already too long.\n\nA sharp question in every hardware project: which part has the longest lead time, and in which week at the latest must its design be fixed?',
          ],
          why: [
            'Purchasing knows the lead times and the suppliers, and only when they are at the table is there time to react. A milestone on the board shows everyone when the order must be placed.',
          ],
          simpler: [
            'Think of the school trip: the bus must be reserved months in advance, and the planning shows the reservation as a fixed point. If the planner hears about the bus only when it is nearly too late, it is long since fully booked.',
          ],
          ask: [
            'r1',
          ],
        },
      ],
      said: 'What you hear from a buyer: “They want to order the switchgear next month. But the supplier has no free slot in his schedule until well after the summer.”',
      recall: [
        {
          q: 'In week 46 the first station has to be running. You need, one after the other: 2 weeks to order, 22 weeks of delivery, 10 weeks to build, 3 weeks of factory testing and 4 weeks to install. By which week must the design be fixed?',
          options: [
            'Week 27',
            'Week 7',
            'Week 5',
            'Week 15',
          ],
          answer: 'Week 5',
          why: 'Together the steps take 41 weeks, and 46 − 41 = 5. You count back from the end date, because that is fixed. If you change the design after week 5, you have to order again and will miss week 46. That moment is called the design freeze.',
        },
        {
          q: 'Eight teams plan the coming ten weeks together for a new electricity substation. On the planning board they put the dates that must not move any more. Which part gets such a fixed date?',
          options: [
            'The software of the controls, which is updated until the end',
            'The planning of the fitters, which is made per neighbourhood',
            'The manual of the station, which the team starts after the tests',
            'The equipment in the cabinet, which is ordered months ahead',
          ],
          answer: 'The equipment in the cabinet, which is ordered months ahead',
          why: 'If you order the equipment too late, people wait, and working harder does not make up for it. You can change software and a manual until the end, and you make a schedule per neighbourhood. Such a part is called a long-lead item.',
        },
        {
          q: 'For a new station you can choose between two transmitter modules. In six weeks a test will show which works best. Both fit the design, and you do not have to order either yet. What do you do?',
          options: [
            'Choose the best guess now and fix the design on it',
            'Carry on with both and choose after the test result',
            'Let the supplier choose, because they know their modules',
            'First ask management for an extra decision about the test',
          ],
          answer: 'Carry on with both and choose after the test result',
          why: 'You do not have to choose yet, so waiting costs next to nothing. If you choose now and it turns out to be the wrong one, you have to change the design. Deliberately keeping options open until you know enough is called set-based design. If you had to order today, it would be different.',
        },
        {
          q: 'You are designing an electricity substation. The cabinet has been ordered, with the plugs the controls will fit into. The software of the controls works fairly well, but could be better. What do you do with that software?',
          options: [
            'Fix it now, like the cabinet, so that nothing changes any more',
            'Keep improving it, as long as plugs and messages stay the same',
            'Leave the software, and improve it once the stations are in place',
            'Keep improving it, and adapt the plugs if that is handier',
          ],
          answer: 'Keep improving it, as long as plugs and messages stay the same',
          why: 'The cabinet takes months to deliver, so it is fixed. Software can be changed until the end, and that way you still learn. If you change the plugs too, the ordered cabinet no longer fits. Such connections are called interfaces: you fix those early.',
        },
        {
          q: 'The supplier says: “The transformer now takes 18 weeks, but that may still change.” The roll-out starts in 24 weeks. What do you do with those 18 weeks?',
          options: [
            'Put them in the plan, and keep asking about them regularly',
            'Put them in the plan, because 24 weeks gives you enough room',
            'Keep them out of the plan until the supplier is certain',
            'Replace them with the lead time of your previous order',
          ],
          answer: 'Put them in the plan, and keep asking about them regularly',
          why: 'It is the best estimate there is, but lead times change with the market. Six weeks of room seems a lot, until it suddenly becomes 26. If you keep asking, you hear that in time. A figure from last year or an empty box in the plan helps nobody.',
        },
        {
          kind: 'match',
          q: 'A part for a new electricity substation arrives six months after you order it. So the team counts back from the end date to see when everything has to be ready. What do these three terms mean in that planning?',
          pairs: [
            [
              'Long-lead item',
              'A part with such a long lead time that it decides the plan',
            ],
            [
              'Design freeze',
              'The last moment to fix the design of such a part',
            ],
            [
              'Engineering change',
              'A change after that, which needs a request and a decision',
            ],
          ],
          why: 'If a part takes half a year to arrive, that part decides when your design has to be fixed. After that a change is expensive, because you have already ordered. That is why it then needs a request and a decision.',
        },
        {
          kind: 'all',
          q: 'Your team is designing a new electricity substation with a controller, the unit that runs everything. Much may still change for a long time, but you fix early what others need for their own work. What is that? Select all that apply.',
          options: [
            'The dimensions of the cabinet',
            'The software inside the controller',
            'The connection points',
            'The message format of the controller',
            'The software of the screens in the control room',
          ],
          answers: [
            'The dimensions of the cabinet',
            'The connection points',
            'The message format of the controller',
          ],
          why: 'The foundation, cables and other systems are built around these. If you change the size, the connection or the form of the messages, others have to redo their work. Nobody else notices the software inside the unit or the screens, so those may keep changing.',
        },
      ],
      situation: {
        scene: 'At PI Planning the Substation Data team says it wants to “keep open” the link with the controller for three more iterations “to learn”. The switchgear is a long-lead item and Leon Bakker of asset management has not yet spoken to purchasing.',
        ask: 'What do you say during the planning?',
        model: '“Learning is good, but may I ask something? The switchgear has a 16-week lead time and wave 1 starts in week 40. By my calculation the design freeze has to be in week 6 at the latest. Can we count back with purchasing and put that on the board as a milestone? The controller’s message format is an interface, so it has to be fixed then too. What can still change after that is the software behind it.”',
        rubric: [
          'Brings it as a question, not a reproach',
          'Counts back with the lead time and the start date',
          'Proposes a milestone on the board, with purchasing involved',
        ],
        pushback: {
          lines: [
            '“We are agile. We do not fix things early.”',
            '“The design is not good enough yet. If we fix it now, we get complaints.”',
          ],
          model: '“Agile also means deciding at the last responsible moment, and we can calculate that moment. If the design is not good enough yet, let us have two variants tested before we choose. That way you still learn, without missing the start of wave 1.”',
          rubric: [
            'Reframes agile as deciding at the last responsible moment',
            'Offers set-based design as an alternative',
            'Keeps the start date as a hard limit',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you count back from the start of wave 1 to the design freeze of the switchgear.',
      terms: [
        {
          term: 'Long-lead item',
          def: 'A part with such a long lead time that it determines the planning, such as the switchgear or the transformer.',
        },
        {
          term: 'Backward planning',
          def: 'Counting back from a fixed end date to find which steps must start when at the latest.',
        },
        {
          term: 'Design freeze',
          def: 'The moment after which the design of a part is fixed; changes then go through a formal change procedure.',
        },
        {
          term: 'Set-based design',
          def: 'Keeping a few design options open at the same time and letting them drop out only when enough is known.',
        },
      ],
    },
    {
      id: 'pm.scaled.integration',
      gist: 'Integrate as often as the money allows: between the physical rounds with a simulator, and let a PI end just after a physical round.',
      title: 'Bringing hardware and software together',
      pre: [
        {
          q: 'You build the controls of an electricity substation: a unit with software that changes every two weeks. The first station will not be there for five months. How do you test until then whether the controls really work?',
          options: [
            'Do not test yet, and do it later in one go on the real station',
            'Connect the unit to a computer that imitates the station',
            'Have a colleague read the code of the controls for mistakes',
            'Try the software on a station of another grid operator',
          ],
          answer: 'Connect the unit to a computer that imitates the station',
          why: 'The unit gets the same signals as in a real station. This way you find faults every two weeks, instead of all at once after five months. Trying new software on a station in service is dangerous and can leave customers without power. Reading the code helps, but then you do not see it run.',
        },
      ],
      parts: [
        {
          id: 'points',
          title: 'The integration point',
          teach: [
            'An integration point is a moment when hardware, electronics and software come together and are tested as one system. Software is best integrated daily. A physical station is expensive and is available only a few times, so you plan those moments deliberately.\n\nSAFe says roughly: integrate as often as is economically sensible. More often means finding out sooner that something does not fit, but every physical round costs money and time.',
          ],
          why: [
            'A physical station is expensive and rarely available, so each physical round has to be planned. Software you prefer to integrate often, because each integration can find a fault early.',
          ],
          simpler: [
            'Think of the organ builder: pipes and keyboard are tested separately in the workshop, but the whole organ in the church is costly to move and sounds only a few times in the real space. So you plan those moments deliberately.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'physical',
          title: 'What only shows physically',
          teach: [
            'In invented weeks, Maasveld has three physical rounds before wave 1 starts in week 40: the type test in week 14, the pilot station in week 22 and the FAT of the first series, passed in week 37. Each round is an integration point and usually also input for a gate.\n\nWhat becomes visible only there: heat in the cabinet, moisture and behaviour on the real grid. A simulation never imitates that completely.',
          ],
          why: [
            'A simulation contains only what you have put into it. Heat in the cabinet, damp and behaviour on the real grid are not in it, and so only show up at a real station.',
          ],
          simpler: [
            'Think of the fire brigade training in the practice hall with artificial smoke. It looks real, but how hot it really gets and how the wind drives the flames they only find out at the outdoor practice fire.',
          ],
          pictures: [
            {
              id: 'pm.scaled.integration.points',
              alt: 'Timeline up to wave 1: simulator from week 4, type test in week 14, pilot station in week 22, FAT of the first series in week 37.',
            },
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'virtual',
          title: 'Integrating virtually',
          teach: [
            'Between the rounds you use virtual integration: testing with models instead of real parts, such as a simulation or a digital twin, a model that behaves like the real station. With hardware-in-the-loop the real controller runs against a simulated station on a computer.\n\nThe System Team of Digitaal Net already has a test environment with a control-room simulator. Add a station simulator, and the controller can integrate every iteration before any station is in place.',
          ],
          why: [
            'A model runs on a computer and costs little, so you can repeat it often. That way you find faults between the expensive physical rounds, in the same iteration in which they arise.',
          ],
          simpler: [
            'Think of the driving simulator at the driving school: the learner practises braking and steering there daily. The real car on the road only gets a few turns.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'rhythm',
          title: 'PI rhythm on the rounds',
          teach: [
            'You see the whole in the System Demo of every iteration, in which all teams show one working whole together: in hardware partly simulated, physical at fixed moments. You can also tune the PI rhythm to the rounds. PIs last 8 to 12 weeks, so you can add or remove a few weeks. Let a PI end just after the pilot station: then Inspect and Adapt sees the real station, and the train plans the next PI with what the pilot taught.',
          ],
          why: [
            'A PI can stretch from eight to twelve weeks, so it can end when something new can be seen. Then Inspect and Adapt learns from the real station and the train plans on with that knowledge.',
          ],
          simpler: [
            'Think of the wine year: the winemaker puts the tasting evening just after the harvest, so the tasters can judge the real grapes and the plan for next year can respond to it.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'cost',
          title: 'What integrating costs',
          teach: [
            'This costs something: a station simulator takes weeks of work from the System Team, and an extra physical round costs an extra station. Weigh that against what a late mistake costs.\n\nThe biggest pitfall is integration at the end: every team builds separately and everything comes together only in the last months. The bigger the batch, the later you see mistakes. Ask: when did the controller last run together with the platform, and what did you learn from it?',
          ],
          why: [
            'Each extra integration costs something, but postponing makes the batch bigger and the fault visible later. So you weigh the price of the simulator against the price of a late fault.',
          ],
          simpler: [
            'Think of tasting the soup while cooking: each spoonful costs a little soup, but whoever only tastes when serving must throw away the whole pan.',
          ],
          example: {
            kind: 'faded',
            text: 'So far Maasveld tests the controller’s software only in the three physical rounds: type test, pilot station and first series. That is 3 integration points in 40 weeks, roughly one every three months.\n\nAt the type test in week 14 it turns out that the controller passes on the protection messages in a different order than the platform expects. The control-room screens therefore show a wrong alarm. Repair costs 5 weeks and the gate moves.',
            ask: 'How do you increase the number of integration points without extra stations, and what can only be seen physically?',
            reveal: 'With virtual integration between the rounds. A station simulator lets the real controller run against a simulated station every iteration. If it is ready in week 4, that leaves 18 iterations until week 40, so 18 integration points next to the 3 physical rounds. An order mistake like this then shows up in week 6 or 8, not in week 14. The physical rounds stay necessary for what a simulation does not show, such as heat, moisture and the real grid. The simulator costs the System Team some work; you weigh that against five weeks of repair plus a moved gate.',
          },
          ask: [
            'r1',
            'r6',
            'r0',
          ],
        },
      ],
      said: 'What you hear from a control engineer: “Everything works on my laptop. But I will see the real station only in week 22.”',
      recall: [
        {
          q: 'Two teams each build a part of the controls of a station. Testing together in a computer model costs a day each time. So they want to do it once, after eight weeks. What do you advise?',
          options: [
            'Test together every two weeks, even though it costs a day each time',
            'Test once after eight weeks, because that saves three days',
            'Show the parts separately, and test together when the station is there',
            'Build a real station after eight weeks, so that the test is real',
          ],
          answer: 'Test together every two weeks, even though it costs a day each time',
          why: 'If you find a fault after eight weeks, it can be anywhere and there is no time left to repair it. Testing every two weeks costs four days, but each time you know that the fault arose in the last two weeks.',
        },
        {
          kind: 'best',
          q: 'A station gets a unit that sends measurement data to a central system. Your biggest worry is whether the two understand each other. There is money for a real trial station or for a computer model of the station. What is the best choice?',
          options: [
            'The trial station, because the heat and the grid are real there',
            'The model, because there you test the messages every two weeks',
            'Neither, because the final test will show whether it works',
            'The trial station, because a computer model proves nothing',
          ],
          answer: 'The model, because there you test the messages every two weeks',
          close: 'The trial station, because the heat and the grid are real there',
          why: 'Whether two programs understand each other can be tried in the model every two weeks, so you find a fault quickly. If your biggest worry were heat or damp in the cabinet, the trial station would be better, because a model does not show that.',
        },
        {
          q: 'Eight teams always plan ten weeks ahead. Such a period may last 8 to 12 weeks. This one ends in week 20, but the first trial station arrives in week 22. The teams want to learn from it in their next plan. What is a sensible change?',
          options: [
            'Show the station in week 20 already, even if it is not finished',
            'Skip the look back on this period until the station is there',
            'Make this period two weeks longer, until the station is there',
            'Insert a separate period of two weeks for the station',
          ],
          answer: 'Make this period two weeks longer, until the station is there',
          why: 'Two extra weeks bring the period to twelve weeks, and that is still allowed. Then the teams see the real station before they plan again. A separate period of two weeks is too short to finish anything, and without a look back you learn nothing.',
        },
        {
          q: 'You test the controls of a new electricity substation in a computer model. You also build a few real stations for testing. A colleague wants to scrap one of the two. Which fault do you see only in a real station?',
          options: [
            'The controls send messages in the wrong form',
            'The controls send alerts in the wrong order',
            'The cabinet gets too hot when it runs at full power',
            'The screen in the control room shows a wrong number',
          ],
          answer: 'The cabinet gets too hot when it runs at full power',
          why: 'Messages and screens are software, and you can imitate those in the model every day. But in a model nothing really gets hot or damp. For that you need a real cabinet. So you need both: the model for often, the station for real.',
        },
        {
          q: 'Testing more often finds faults sooner. So a project manager wants to have a real electricity substation built every week to test the software on. What is the objection?',
          options: [
            'Software should not be tested on a real station',
            'Testing on a station more often makes the software slower',
            'A station costs more than such an extra weekly test yields',
            'The regulator allows at most one trial station per year',
          ],
          answer: 'A station costs more than such an extra weekly test yields',
          why: 'Building a station costs a lot, and in one week little changes that has to be tested on exactly that. So weigh it up: what does an extra test cost, and what does a fault cost that you find later? In a computer model you can test daily.',
        },
        {
          kind: 'match',
          q: 'A new electricity substation does not exist yet, but you already want to test the controls. Colleagues mention three ways. What do they mean?',
          pairs: [
            [
              'Virtual integration',
              'Testing with models instead of real parts',
            ],
            [
              'Digital twin',
              'A model that behaves like the real station',
            ],
            [
              'Hardware-in-the-loop',
              'The real controller runs against a simulated station',
            ],
          ],
          why: 'You start with a model of the station, the digital twin. If you connect the real control unit to it, you also find faults in that unit itself. That way you find them months before the first station is there.',
        },
        {
          kind: 'all',
          q: 'You are building an electricity substation with new software. You can test it in a computer model or in a real trial station. The board wants to save on tests. What do you tell them? Select all that apply.',
          options: [
            'Making a computer model takes weeks of work too',
            'With a good computer model a trial station is unnecessary',
            'The later you bring software and station together, the later you see faults',
            'Each test in a real trial station costs money again',
            'It is cheapest to bring the whole system together at the end',
          ],
          answers: [
            'Making a computer model takes weeks of work too',
            'The later you bring software and station together, the later you see faults',
            'Each test in a real trial station costs money again',
          ],
          why: 'A model takes time to make, but after that you can test as often as you like. A trial station costs money each time, but shows heat and wear. If you wait before merging, faults pile up and you no longer know where they come from.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen, the RTE, reports that the System Team needs three weeks to build a station simulator. Leon Bakker of asset management says: “A simulator is never the real station. Wait for the pilot station, that is more honest.”',
        ask: 'How do you weigh that, and what do you advise?',
        model: '“Both have a point. A simulator shows no heat or real grid, so the pilot stays necessary. But order and format mistakes the simulator finds every iteration, instead of only at the pilot in week 22. One mistake costs five weeks and a moved gate, so three weeks of building pays itself back quickly. My advice: build, start small, and keep the pilot for what can only be seen physically.”',
        rubric: [
          'Acknowledges what only a physical station shows',
          'Weighs the building cost against the cost of a late mistake',
          'Arrives at advice with a small first step',
        ],
        pushback: {
          lines: [
            '“Who pays for that? The System Team already has a full schedule.”',
            '“A simulator is never like the real station. Then we test the wrong thing.”',
          ],
          model: '“Then I start small: only the messages of the protection, not the whole station. Put the three weeks next to the five weeks of repair of an order mistake, and let the Business Owners choose. And the simulator does not have to be perfect: it has to find the mistakes we now see only at the type test in week 14.”',
          rubric: [
            'Proposes a small first version',
            'Compares with the cost of late mistakes',
            'Makes clear what the simulator should and should not be able to do',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how Maasveld integrates the controller more often than the three physical rounds allow.',
      terms: [
        {
          term: 'Integration point',
          def: 'A moment when hardware, electronics and software come together and are tested as one system.',
        },
        {
          term: 'Virtual integration',
          def: 'Testing the system with models and simulations instead of real parts.',
        },
        {
          term: 'Digital twin',
          def: 'A model that behaves like the real station or the real machine.',
        },
        {
          term: 'Hardware-in-the-loop',
          def: 'The real controller runs against a simulated station on a computer, so that you can test without a station.',
        },
      ],
    },
    {
      id: 'pm.scaled.hybridgov',
      gist: 'A hybrid works when the gate asks for evidence instead of documents; otherwise it becomes Water-Scrum-Fall: agile in the middle, waterfall around it.',
      title: 'Setting up and steering a hybrid approach',
      pre: [
        {
          q: 'A grid operator decides today whether to order 200 new stations. Management goes through a list of 36 documents. They are all there, with the right signatures. “Then we can order,” says the director. What do you ask first?',
          options: [
            'Whether there are documents that are not on the list',
            'Whether these are the latest versions of the documents',
            'Whether a station has been tested, and what went wrong',
            'Whether the supplier can deliver the 200 stations at once',
          ],
          answer: 'Whether a station has been tested, and what went wrong',
          why: 'The papers can be right while the station failed in a trial. After the order you have to repair such a fault two hundred times. That is why management must now hear what was tested. More paper, or a newer version, does not tell them that.',
        },
      ],
      parts: [
        {
          id: 'evidence',
          title: 'A gate on evidence',
          teach: [
            'In a good hybrid the gates stay for big, irreversible decisions, such as the order for 200 stations. Inside the stages the train works in PIs. What changes are the gate criteria: a gate on evidence instead of a gate on documents.\n\nWhat is on the table? With documents, 36 documents, measured by the share of documents finished. With evidence, the results of the type test and the SAT, measured by the risks that are gone. The source is not a file made for the gate, but the demos.',
          ],
          why: [
            'Documents show that work was done on a file, not whether the design works. Results of tests and demos are the proof that really supports a big, irreversible decision.',
          ],
          simpler: [
            'Think of buying the old farmhouse: the pile of papers says maintenance was done, but the surveyor who really looks at the roof shows what state it is in. For the big decision you want the inspection.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'conditional',
          title: 'The conditional go',
          teach: [
            'Besides go on, stop, hold and redo, Cooper describes for fast processes a conditional go: go on, on condition that something is still shown before an agreed moment. Maasveld can release wave 1 on condition that the new firmware passes the SAT before wave 2. That limits the risk and keeps the pace.',
          ],
          why: [
            'A yes or no forces you to take the risk fully or leave it fully. A conditional go keeps the pace and ties the decision to proof that has to arrive before a fixed moment.',
          ],
          simpler: [
            'Think of the pupil who may move up on condition that the missing subject is passed before summer. That way the pace goes on and the requirement stays.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'wsf',
          title: 'Water-Scrum-Fall and rolling planning',
          teach: [
            'The biggest pitfall is called Water-Scrum-Fall, a term from Dave West (Forrester, 2011): agile in the middle, but requirements and budget fixed up front and a long test and hand-over stage afterwards. The teams feel agile, but what they learn has no influence on the decisions.\n\nRolling wave planning helps: close by in detail, further away coarsely. PI Planning plans ten weeks in detail; wave 3 stands as a milestone with criteria on the board.',
          ],
          why: [
            'If what the teams learn has no influence on requirements and budget, only the middle is agile. The decisions at the start and the end then stay on a plan from before the learning.',
          ],
          simpler: [
            'Think of the sandwich with lettuce in the middle: the lettuce is fresh, but the bread around it is from last week. Whoever eats it mostly tastes the old bread.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'ownership',
          title: 'Say and what you measure',
          model: { id: 'pm.scaled.hybridgov.ownership', after: 0 },
          teach: [
            'Make the authority clear. The Product Owners and Product Management decide the order of the work in the train. The gate belongs to the Business Owners and asset management together. Measure what counts: risks that are gone, tests passed, reactions of the control room, not the percentage of documents finished. At every gate ask: which risks are still open, and which iteration tackles them?',
          ],
          why: [
            'Who decides and what you measure determine what teams work towards. Measure the percentage of documents and they strive for documents; measure removed risks and they work on risks.',
          ],
          simpler: [
            'Think of the gym membership that rewards you for the number of check-ins: people check in and walk out again without exercising. You get what you measure.',
          ],
          example: {
            kind: 'faded',
            text: 'Gate 3 of Maasveld, pilot approved, has a checklist of 36 documents, 3 weeks of work to complete them. The demos of the iterations are not used at the gate.\n\nDuring the SAT it turned out that the controller restarts at low temperature. A fitter had already reported that in the demo of iteration 3, but it was nowhere in the gate documents.',
            ask: 'What do you change about gate 3 and about the link between demos and gate, and what do you leave?',
            reveal: 'The gate measures completeness of documents instead of evidence. Proposal: criteria on results of the type test and the SAT, risks that are gone and reactions of the control room, and limit the documents to what the law or the decision needs. The demos become the source of evidence: a report like the fitter’s goes on a risk list that has to be discussed at the gate. The decision stays with the Business Owners and asset management. That way Water-Scrum-Fall becomes a real hybrid.',
          },
          pictures: [
            {
              id: 'pm.scaled.hybridgov.evidence',
              alt: 'Table that sets a gate on documents next to a gate on evidence: what is on the table, what counts and where it comes from.',
            },
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'when',
          title: 'When not to use a hybrid',
          teach: [
            'Not every piece of work needs a hybrid. The Connection Portal is pure software without decisions that cannot be undone: that fits in the train without gates. A known station in a new size fits in an ordinary plan. A hybrid fits where uncertainty and expensive irreversible decisions come together.\n\nOnly when several trains and suppliers have to deliver one system on one date, as with the grid control system, does the Solution Train come in, the layer above several trains.',
          ],
          why: [
            'Gates cost time and waiting moments, and that is only worth it when an expensive, irreversible decision stands against it. For work that can be repaired every iteration, a gate only delivers delay.',
          ],
          simpler: [
            'Think of the lock on the vault in the bank: sensible for the valuables. Put the same lock on the coat rack and it only costs effort. A gate belongs to expensive decisions, not to everything.',
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'What you hear from a project manager: “We do iterations, and after every iteration I fill in the gate file a bit more. Nobody reads the demos.”',
      recall: [
        {
          kind: 'best',
          q: 'The first station has been tested. One software fault takes two weeks to repair remotely. If you order the other stations today, they arrive in five months, just in time for the start. What is the best decision?',
          options: [
            'Order now, and start once the fault is shown to be gone',
            'Order in two weeks, when the test has been passed again',
            'Order half now, and the rest when the fault is gone',
            'Order now, and move the start date by two weeks already',
          ],
          answer: 'Order now, and start once the fault is shown to be gone',
          close: 'Order in two weeks, when the test has been passed again',
          why: 'You update the software while the stations are still being made. The condition makes sure nobody starts with the fault. Waiting is better if the fault is in the cabinet itself or if there is danger, because then you order the wrong thing. Moving the start is not needed: there are five months.',
        },
        {
          q: 'Beforehand users asked for two features. A demo shows that they do not need them. The report is in the file. A week later management counts whether the documents are there, and approves building both features. What do you change?',
          options: [
            'Hold the demo three weeks before the decision from now on',
            'At the decision, first discuss what the demo taught',
            'Have more users check the requirements beforehand',
            'Put a longer report of the demo in the file',
          ],
          answer: 'At the decision, first discuss what the demo taught',
          why: 'Everything was there, but nobody asked about it. So change the question at the decision: not “is the file complete?” but “what do we know now?” Asking better beforehand did not help, because users noticed it when they saw something. This pattern is called Water-Scrum-Fall.',
        },
        {
          q: 'When stations are built, management decides after each phase whether the project may go on. A manager wants the same for a website that is updated every two weeks, “to be safe”. What is your best reaction?',
          options: [
            '“Good idea, it costs little and management sees more.”',
            '“Fine, but with fewer documents than for the stations.”',
            '“Which decision would we take that we cannot undo later?”',
            '“Fine, then we line those moments up with our planning.”',
          ],
          answer: '“Which decision would we take that we cannot undo later?”',
          why: 'With a station you order for millions after the decision, and you cannot undo that. That is what such a moment (a gate) is for. A mistake on the website is fixed within two weeks. If there is no decision that is final, the gate only costs waiting time.',
        },
        {
          kind: 'best',
          q: 'New stations will arrive in thirty weeks. The supplier wants to know the date now. A test in week twelve may still change the order of the work. Management wants to plan everything now. What is the best approach?',
          options: [
            'Make a plan per day now and update it after the test',
            'Fix the date and requirements now, and the details later',
            'Begin with the schedule after the test in week twelve',
            'Have the supplier draw up the schedule, per day',
          ],
          answer: 'Fix the date and requirements now, and the details later',
          close: 'Make a plan per day now and update it after the test',
          why: 'The supplier has a date, and you work out nothing that may change again after the test. A plan per day now is good for work you have often done in the same way. Waiting until week twelve is too late for the supplier. This is called rolling wave planning.',
        },
        {
          kind: 'match',
          q: 'A grid operator is having a new electricity substation designed. After each phase management decides whether the project may go on; such a moment is called a gate. It can look at paper or at evidence. What goes with each?',
          pairs: [
            [
              'Gate on paper',
              'Management asks what percentage of the documents is ready',
            ],
            [
              'Gate on evidence',
              'Management asks which risks are gone by now',
            ],
            [
              'Where the evidence comes from',
              'The demos the teams give every two weeks',
            ],
          ],
          why: 'A document can be finished while nobody knows whether the design works. Evidence appears only when you get something running, and that happens every two weeks in a demo. If you take that result to the gate, management decides on what has really been learned.',
        },
        {
          kind: 'all',
          q: 'After each phase management decides whether building a new station may go on. They want to know whether the design will really work. What can tell them that? Select all that apply.',
          options: [
            'The share of the documents that is ready',
            'The risks that have been removed by now',
            'The hours the team worked on the file',
            'The tests the design has passed',
            'What the people in the control room thought of it',
          ],
          answers: [
            'The risks that have been removed by now',
            'The tests the design has passed',
            'What the people in the control room thought of it',
          ],
          why: 'A test that was passed, a user who worked with it and a risk that is gone: that is experience with the design itself. A full file shows that people worked hard. The station may still not do what it should.',
        },
      ],
      situation: {
        scene: 'You present your analysis to Marloes van Dijk and Leon Bakker. Marloes, a Business Owner, says: “You say our gate has become paperwork. But I must be able to decide before Maasveld orders 200 stations, surely?”',
        ask: 'How do you answer her?',
        model: '“Certainly, that decision stays with you and asset management. My proposal is that at that gate you do not get 36 documents, but an answer to three questions: what has been proven with tests and the control room, which risks are still open, and what does waiting cost? The evidence comes from the demos, which already exist. Then you decide on better information, and faster.”',
        rubric: [
          'Confirms that the decision stays with her',
          'Proposes evidence-based gate criteria',
          'Links the gate to the demos as the source of evidence',
        ],
        pushback: {
          lines: [
            '“Those documents are there for a reason. The regulator wants to see them.”',
            '“Three questions sounds too simple for 200 stations.”',
          ],
          model: '“What the law or the regulator requires stays. The rest is now mostly made for the gate and then not read again. And the three questions are simple, the answers are not: the real work of the teams is behind them, with test data. Better three good answers than 36 documents nobody reads.”',
          rubric: [
            'Keeps what is legally needed',
            'Shows that simple questions demand solid evidence',
            'Names the waste of documents nobody reads',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a Business Owner how you set up a gate on evidence without falling into Water-Scrum-Fall.',
      terms: [
        {
          term: 'Gate criteria',
          def: 'What has to be on the table at a gate to decide; in a good hybrid evidence, not only documents.',
        },
        {
          term: 'Conditional go',
          def: 'Going on at a gate, on condition that something is still shown before an agreed moment.',
        },
        {
          term: 'Water-Scrum-Fall',
          def: 'Agile in the middle, but requirements and budget fixed up front and a long test and hand-over stage afterwards (Dave West, Forrester, 2011).',
        },
        {
          term: 'Rolling wave planning',
          def: 'Planning the near term in detail, the far term coarsely, and refining at every planning round.',
        },
      ],
    },
    {
      id: 'pm.scaled.options',
      gist: 'Nexus, LeSS and SAFe each scale Scrum up in their own way; the “Spotify model” is a description, not a framework.',
      title: 'Three ways to scale up',
      pre: [
        {
          q: 'Three teams build one website together. What each team makes works. But when you put the parts together, something breaks every time. What is the smallest change that can solve that?',
          options: [
            'Appoint a manager who leads the three teams',
            'Merge the teams into one big team',
            'Have the teams build in turn, one after the other',
            'Have a few people watch over the whole',
          ],
          answer: 'Have a few people watch over the whole',
          why: 'Each team watches its own part and nobody the whole. You fill that gap with a few experienced people. A manager does not see why the code clashes, one big team talks a lot and builds less, and working one after the other takes three times as long. Such a small team comes from the approach Nexus.',
        },
      ],
      parts: [
        {
          id: 'problem',
          title: 'The problem, and Nexus',
          teach: [
            'Several Scrum teams on one product get stuck on dependencies and on merging their work. There are three well-known answers, and besides them a story that is often mistaken for a fourth. One of them is SAFe: teams in a train with a fixed rhythm.\n\nFor each approach you look at what it adds to Scrum and where it fits.',
            'Nexus is the lightest step from Scrum, from Ken Schwaber and Scrum.org. It is meant for roughly three to nine Scrum teams with one Product Owner and one backlog. New is an integration team, the Nexus Integration Team: the Product Owner, a Scrum Master and a few experienced people. They make sure the teams deliver one working whole every sprint.',
          ],
          why: [
            'Teams that build apart only notice when merging that the parts do not fit. The later that shows, the more work has already been built on the wrong part.',
            'A small team that merges all the parts every sprint shows early where they do not fit. It need not do the work itself, but makes sure a working whole exists.',
          ],
          simpler: [
            'Think of the bicycle shop where several mechanics adjust wheels, brakes and lights. Only when everything is on the bike does it show whether the brake cable still fits. You see that too late.',
            'Think of the photographer who puts all the classes on the school photo every week. Whoever is missing or does not fit in the row is noticed straight away. That keeps a complete picture, even when each class arranges its own spot.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'less',
          title: 'LeSS: leaving out',
          teach: [
            'LeSS, Large-Scale Scrum, comes from Craig Larman and Bas Vodde. It goes the other way: not adding, but leaving out. For up to about eight teams there is one Product Owner, one backlog, one sprint for all the teams. It does ask for a shift in the organisation: teams that build a customer wish from start to finish instead of one component.',
          ],
          why: [
            'Every extra layer of meetings or roles costs time and makes the whole heavier. LeSS removes them: with a single product and a single backlog there is no need to align separate Product Owners and backlogs.',
          ],
          simpler: [
            'Think of the village fair with a joint schedule for all the clubs, instead of separate schedules that have to be matched to each other. Whoever wants to know something looks in the same folder.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'safe',
          title: 'SAFe and the Spotify story',
          teach: [
            'SAFe has the most structure: the train and the layers above it, with a fixed rhythm, PI Planning and roles above the teams. The “Spotify model” is not part of this: a description, not a framework. It describes how Spotify worked in 2012, with squads (teams) and tribes (groups of squads). See it as inspiration, not a recipe: whoever copies only the names changes nothing.',
          ],
          why: [
            'What a description names is often the result of choices and circumstances of that moment. Whoever only rebuilds the result misses the why, so a description is not a framework with steps.',
          ],
          simpler: [
            'Think of the bouquet pressed between the pages of a book. You see how it looked when it was picked, but not how it grew or when it got water. Growing it again from the page rarely gives the same plant.',
          ],
          pictures: [
            {
              id: 'pm.scaled.options.map',
              alt: 'Table with Nexus, LeSS, SAFe and the Spotify model: what each adds and where it fits.',
            },
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'fits',
          title: 'Which fits where',
          teach: [
            'Which fits where? For the three teams of the application portal, one product, Nexus or LeSS fit: three teams, one Product Owner, no separate layers. For the whole train of eight teams SAFe fits: many teams, hardware and regulation, with Business Owners and a regulator involved, as Maasveld chose. There is no winner. It depends on the number of teams and on how much organisational change you want.',
          ],
          why: [
            'Each approach solves a different problem and asks a different price. That is why you choose on the problem and the number of teams, not on the best-known name.',
          ],
          simpler: [
            'Think of choosing a pan: the small pan is enough for the egg, for the pasta party you need the big pot. Which fits depends on who is eating and what is on the menu.',
          ],
          example: {
            kind: 'worked',
            text: 'Maasveld’s application portal has 3 teams of 8 people: 3 × 8 = 24 people. That falls within Nexus (3 to 9 teams) and within LeSS (up to about 8 teams).\n\nThe whole train has 8 teams: 8 × 8 + 4 = 68 people. That would still just fit in LeSS, but with four people in a train role, Business Owners and a regulator Maasveld chose SAFe.\n\nA Nexus Integration Team for the portal counts, for example, the Product Owner, a Scrum Master and 2 experienced developers: 4 people, next to the 24 in the teams.',
          },
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'What you hear in the coffee corner at Maasveld: “Do we now have to choose yet another method, or is SAFe simply the only one?”',
      recall: [
        {
          q: 'Four Scrum teams build one product together, but merging their work keeps going wrong. Apart from that they want to keep the teams and their way of working. Which approach fits best?',
          options: [
            'LeSS, because it adds almost no roles',
            'Nexus, because it adds an integration team',
            'SAFe, because it adds a layer above the teams',
            'The Spotify model, because teams choose how they work',
          ],
          answer: 'Nexus, because it adds an integration team',
          why: 'Nexus adds one small team that watches the whole; the rest stays as it is. LeSS sounds even lighter, but asks for a big change: teams that build a customer wish from start to finish. SAFe brings many roles they are not looking for. The Spotify model is not an approach with rules.',
        },
        {
          q: 'Three teams are going to build one product together. They choose LeSS, an approach that keeps things as much as possible the same as in ordinary Scrum. How do they work then?',
          hint: 'What changes as little as possible when one team is joined by two more?',
          options: [
            'With an extra team that makes the three parts work together',
            'With a supervisor and managers above the three teams',
            'With three Product Owners, so the teams have their own lists',
            'With one Product Owner, one list and the same work periods',
          ],
          answer: 'With one Product Owner, one list and the same work periods',
          why: 'One product needs one choice of what comes first. If each team chooses separately, they build at cross purposes. Apart from that LeSS adds almost nothing. An extra team for the merging belongs to Nexus and extra leadership above the teams to SAFe.',
        },
        {
          q: 'A director read a 2012 article about how teams work at Spotify. He wants to introduce that “Spotify model” at your company next month, with the same names for the teams. What is the best thing to say?',
          options: [
            '“Good ideas. Which problem do you want to solve?”',
            '“Good plan, but let us start with two teams first.”',
            '“That does not work here, because we do not make apps.”',
            '“Fine, but then buy the manual of that model first.”',
          ],
          answer: '“Good ideas. Which problem do you want to solve?”',
          why: 'The article tells how one company worked at that time. It is not a method with steps, and there is no manual. If you start small, you still mostly copy the names. Take an idea from it if it fits a problem you really have.',
        },
        {
          q: 'A grid operator has eight teams on one product. It wants fixed roles above the teams, joint planning with the business leaders every ten weeks, and software that is ready in time for new stations. Which approach already has all of that in it?',
          options: [
            'SAFe, with roles above the teams and fixed planning days',
            'Nexus, with a small team that merges the parts',
            'Nexus three times side by side, for three teams at a time',
            'The Spotify model, with small teams that choose for themselves',
          ],
          answer: 'SAFe, with roles above the teams and fixed planning days',
          why: 'SAFe consists of exactly those roles and that fixed rhythm of planning together. Nexus only adds a small team that merges the parts. Whether you need that much structure is another question: it also costs people and meetings.',
        },
        {
          kind: 'all',
          q: 'Four Scrum teams build one product together. They choose Nexus, an approach that adds as little as possible to Scrum. What do they get with it? Select all that apply.',
          options: [
            'A manager above the teams who represents the business leaders',
            'A small team that makes sure the parts form one working whole',
            'A two-day planning with the teams, once in ten weeks',
            'One list of work and one Product Owner for the four teams together',
            'A group of directors that divides the money among the teams',
          ],
          answers: [
            'A small team that makes sure the parts form one working whole',
            'One list of work and one Product Owner for the four teams together',
          ],
          why: 'With one list and one person who chooses, the teams do not each pull in a different direction. The small extra team watches the place where it goes wrong: the merging. The other three add roles and layers, and those belong to SAFe.',
        },
        {
          kind: 'match',
          q: 'A company is looking for a way to work on one product with more teams. Four names keep coming up. What do you get with each?',
          pairs: [
            [
              'Nexus',
              'A small extra team that makes sure all the parts work together',
            ],
            [
              'LeSS',
              'As few extras as possible: one list and one person over the product',
            ],
            [
              'SAFe',
              'Extra roles and layers, and a joint planning with a fixed rhythm',
            ],
            [
              'Spotify model',
              'A story about how one company worked in 2012, not a method',
            ],
          ],
          why: 'So look at your problem first. If only the merging goes wrong, a small extra team is enough. Roles and layers above it cost people and meetings, so you only take those when you need them. And a description is not something you can introduce.',
        },
      ],
      situation: {
        scene: 'The IT director of Maasveld asks you: “For the three teams of the application portal a whole SAFe train feels heavy to me. What are the alternatives?”',
        ask: 'What do you say?',
        model: '“Two lighter ones, both starting from Scrum. Nexus: one Product Owner and one backlog, with a small integration team that guards one working whole every sprint. LeSS: one Product Owner, one backlog and one sprint for the three, though with teams that build a customer wish from start to finish. Which fits depends on what bothers you most now: merging or dependencies.”',
        rubric: [
          'Names Nexus and LeSS with their core in plain words',
          'Applies them to three teams on one product',
          'Links the choice to the problem that bothers them most',
        ],
        pushback: {
          lines: [
            '“Why not simply the Spotify model? They do that everywhere.”',
            '“If we get more teams later, should we not choose SAFe now already?”',
          ],
          model: '“The Spotify model is a description from 2012, not a framework, so there is nothing to introduce. You can take ideas from it, no more. And growth comes in a different form than you expect. Begin lighter, and add structure when there is a problem you do not solve with the current approach.”',
          rubric: [
            'Explains that the Spotify model is not a framework',
            'Points to ideas that are usable without the label',
            'Chooses starting small over setting up everything in advance',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what Nexus, LeSS and SAFe each add to Scrum, and why the Spotify model does not belong with them.',
      terms: [
        {
          term: 'Nexus',
          def: 'Framework from Ken Schwaber and Scrum.org for roughly three to nine Scrum teams that deliver one product together.',
        },
        {
          term: 'Nexus Integration Team',
          def: 'Product Owner, Scrum Master and a few experienced members who make sure the Nexus delivers one working whole every sprint.',
        },
        {
          term: 'LeSS',
          def: 'Large-Scale Scrum from Craig Larman and Bas Vodde: Scrum for up to about eight teams, with one Product Owner, backlog and sprint.',
        },
        {
          term: 'Spotify model',
          def: 'A description from 2012 of how Spotify worked, with squads and tribes; not a framework. A squad is a team, a tribe a group of squads.',
        },
      ],
    },
    {
      id: 'pm.scaled.less',
      gist: 'In LeSS and Nexus the teams plan together and deliver one working whole; feature teams remove the handovers between teams.',
      title: 'One backlog, one sprint: LeSS and Nexus in practice',
      pre: [
        {
          q: 'Three teams work on one request together. Each team builds its own piece and then passes it on to the next. How many handovers between teams are there?',
          options: [
            '4',
            '2',
            '3',
            '6',
          ],
          answer: '2',
          why: 'Three teams in a row give two handovers: from the first to the second and from the second to the third. A team that builds the wish from start to finish has none.',
        },
      ],
      parts: [
        {
          id: 'sprint',
          title: 'One sprint for three teams',
          teach: [
            'One sprint for three teams works like this in LeSS. First Sprint Planning One: representatives of the three teams choose together with the Product Owner which backlog items each team takes, and look for shared work. Then each team, usually at the same time, holds Sprint Planning Two on how they will do it.\n\nAt the end there is one shared Definition of Done and one working whole.',
          ],
          why: [
            'Whoever chooses together what each team takes avoids teams picking up the same or conflicting work. How to do it each team then arranges itself, because the team knows most about that.',
          ],
          simpler: [
            'Think of the cleaning day at a sports club: the representatives decide together which group does the changing rooms, the canteen and the pitch. How a group tackles its job is up to the group itself.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'overall',
          title: 'The Overall Retrospective',
          teach: [
            'New compared with ordinary Scrum is the Overall Retrospective: the improvement session for the whole system. After the team retrospectives the Product Owner, the Scrum Masters, team representatives and any managers meet about the problems between the teams.\n\nAbove eight teams there is LeSS Huge: the product is divided into requirement areas, areas of the customer, each with an Area Product Owner.',
          ],
          why: [
            'A problem between teams belongs to nobody alone, so a team retrospective does not solve it. That is why people from all teams and roles who see the whole come together.',
          ],
          simpler: [
            'Think of the shared bike shed of the apartment block. Every resident can tidy their own rack, but the mess at the entrance belongs to nobody. Only the joint residents’ meeting can solve that.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'nexus',
          title: 'Nexus: events added',
          teach: [
            'Nexus keeps the teams more separate and adds events. In Cross-Team Refinement the teams refine the work together and look for dependencies before they turn up in the sprint. Nexus Sprint Planning aligns the work. In the Nexus Daily Scrum representatives look at the integrated result.\n\nOne Nexus Sprint Review shows the whole and replaces the teams’ own reviews. In the Nexus Sprint Retrospective they then discuss together what can be better.',
          ],
          why: [
            'Teams that stay apart discover dependencies late. Extra events let them look ahead together and look at the result together, so a bottleneck does not first appear during the sprint.',
          ],
          simpler: [
            'Think of the cooking club that reads through the menu together before cooking day. Are ingredients missing, or do dishes need the same oven? They notice that beforehand, not only when the pans are on the stove.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'integration',
          title: 'The integration team',
          teach: [
            'The Nexus Integration Team makes sure every sprint produces one Integrated Increment: the working whole of what all the teams made. It does not necessarily do the integration work itself, but makes sure it happens, with tooling, agreements and coaching.\n\nAt Maasveld it consists of the Product Owner, a Scrum Master and two experienced developers.',
          ],
          why: [
            'If each team only finishes its own part, nobody is responsible for the whole. The integration team has that job, even when it does not build everything itself.',
          ],
          simpler: [
            'Think of the final editors of the school newspaper: pupils write their own pages, the editors make sure everything together comes out as a newspaper. If an article does not fit, they sort it out with the writer.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'feature',
          title: 'Feature teams and handovers',
          teach: [
            'LeSS asks for feature teams: teams that build a customer wish from start to finish, through all layers. The opposite is a component team, which builds one component, such as only the links. At Maasveld Interfaces is such a team, and the message about congestion runs past Interfaces, Connection Process and Connection Portal.\n\nFeature teams reduce handovers but ask for a shift: specialists spread out and managers lose their role as planner. Nexus does not ask that as strongly.',
          ],
          why: [
            'Every handover is a wait and a place where information gets lost. A team that builds the wish from start to finish does not need those handovers.',
          ],
          simpler: [
            'Think of the tailor who alters the whole coat personally, instead of sending sleeve, hem and buttons past different hands. Every round of passing on leaves the coat lying idle.',
          ],
          example: {
            kind: 'worked',
            text: 'The application portal has 3 teams of 8 people, so 3 × 8 = 24 people: ordinary LeSS, not LeSS Huge.\n\nThe wish “Applicant gets a message about congestion” has three pieces: the link with the grid model, the application flow and the screen. With component teams 3 teams each build a piece, with 2 handovers and 3 backlogs. A feature team does it with one team: the same team builds the link, the application flow and the screen, so 0 handovers.\n\nThe Overall Retrospective is not for all 24 people: the Product Owner, the 3 Scrum Masters and 1 representative per team make 1 + 3 + 3 = 7.',
          },
          pictures: [
            {
              id: 'pm.scaled.less.teams',
              alt: 'Grid showing, for each piece of a customer wish, which team builds it with component teams and with a feature team.',
            },
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'What you hear from a developer of Interfaces: “I am a specialist in the link with the grid model. Do I now have to build screens too?”',
      recall: [
        {
          q: 'Three teams build one product together. A function was left lying because two teams each thought the other would finish it. Each team has already looked back on its own work. Where do you discuss this?',
          options: [
            'In a joint look back with people from the three teams',
            'In an extra look back by the team where the function was left',
            'In the planning, when the two teams divide their next work',
            'In the demo, when clients and users look at the result',
          ],
          answer: 'In a joint look back with people from the three teams',
          why: 'Each team sees only its own side: “we passed it on.” Only when both sides sit together can you agree who finishes what. LeSS, an approach for several teams, has a fixed meeting for this: the Overall Retrospective.',
        },
        {
          q: 'Three teams build one product together and have one list of wishes. They work with LeSS, which stays as close as possible to ordinary Scrum. The new round begins. How is it decided which team takes which wish?',
          options: [
            'The teams choose separately, without knowing what the others take',
            'The Product Owner divides the wishes and tells the teams the outcome',
            'People from the teams divide the wishes together with the Product Owner',
            'The teams look back together and the one that did best chooses first',
          ],
          answer: 'People from the teams divide the wishes together with the Product Owner',
          why: 'The Product Owner knows what matters, the teams know what they can handle and what belongs together. Together they soon work it out. How a team builds its wish is something it discusses itself afterwards. In LeSS these two steps are called Sprint Planning One and Two.',
        },
        {
          q: 'Three teams build one product together and follow Nexus, a light approach for several teams. Each team says its part is done, but together it does not work. Who is responsible for a working whole?',
          options: [
            'A small fixed team that gets the three parts to work together',
            'The Product Owner, who chooses which work comes first',
            'The teams separately, for their own part of the product',
            'The manager of the team whose part does not work',
          ],
          answer: 'A small fixed team that gets the three parts to work together',
          why: 'If people guard just their own part, nobody is responsible for the seam in between. That is why Nexus gives this task to a fixed team, the Nexus Integration Team. The Product Owner chooses what comes, but does not join it together.',
        },
        {
          q: 'Customers want to see online how far along their application is. Three teams each build a part. When one team is done, the work stands still for a week before the next one starts. What solves that most directly?',
          options: [
            'A weekly meeting in which the teams align their work',
            'Taking someone from each team, and letting them build it all',
            'A coordinator who warns the next team in good time',
            'A longer schedule for the teams, so that the waiting fits in',
          ],
          answer: 'Taking someone from each team, and letting them build it all',
          why: 'The work stands still at the moment it changes teams. If one team builds the whole, there is no change of hands any more. Aligning or warning makes the wait shorter, but it stays. Such a team is called a feature team. It does cost something: specialists get spread out.',
        },
        {
          kind: 'match',
          q: 'Three Scrum teams build one product together. They use Nexus, an approach for three to nine teams. It includes these three meetings, among others. What do the teams do in each?',
          pairs: [
            [
              'Cross-Team Refinement',
              'Find out beforehand which team has to wait for which',
            ],
            [
              'Nexus Sprint Planning',
              'Align the work with each other at the start of the round',
            ],
            [
              'Nexus Daily Scrum',
              'Check whether the teams’ pieces still work together',
            ],
          ],
          why: 'If you know beforehand who waits for whom, you can divide the work so that nobody stands still. During the round things may still go wrong where parts come together. That is why the teams look at it daily, and not just at the end.',
        },
        {
          kind: 'all',
          q: 'Now one team builds all the screens, one team all the rules and one team all the links. A customer’s wish passes through all three. The company forms three new teams that can each build a whole wish. What changes? Select all that apply.',
          options: [
            'An extra layer of managers appears above the three teams',
            'A wish has to go from team to team less often',
            'People with the same skill are spread over the teams',
            'One team follows a wish from start to finish',
            'There will be three separate products, with their own lists',
          ],
          answers: [
            'A wish has to go from team to team less often',
            'People with the same skill are spread over the teams',
            'One team follows a wish from start to finish',
          ],
          why: 'The gain is that a wish no longer lies waiting for the next team. The price is that screen builders no longer sit together, so they have to keep in touch about their craft themselves. Such teams are called feature teams, the old ones component teams.',
        },
      ],
      situation: {
        scene: 'You are shadowing the application portal at Maasveld. The team leader of Interfaces hears that you are discussing LeSS and says: “Feature teams? Then my specialism gets scattered over three teams.”',
        ask: 'How do you respond to his worry?',
        model: '“Fair point: specialism must not disappear. In feature teams your knowledge is spread out, but you can keep a community where the link specialists discuss standards and difficult problems together. What changes is that a wish no longer waits for two handovers. Shall we look at how much of your work now waits for the other two teams?”',
        rubric: [
          'Takes the worry about specialism seriously',
          'Offers a concrete way to bundle knowledge',
          'Shows with data from practice what it yields',
        ],
        pushback: {
          lines: [
            '“A screen builder who does links? That is loss of quality.”',
            '“My people want to sit together. That is why they work here.”',
          ],
          model: '“Not everyone has to be able to do everything. Each team has one or two link specialists, who teach the rest enough to help. And sitting together is valuable, I will not brush that aside. Let us try it with one team and look together at what it does to quality and lead time.”',
          rubric: [
            'Corrects the misunderstanding that everyone must do everything',
            'Acknowledges the social side of his worry',
            'Proposes a small, reversible trial',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a sprint with three teams goes in LeSS and in Nexus.',
      terms: [
        {
          term: 'Sprint Planning One',
          def: 'First part of the sprint planning in LeSS: representatives of all teams divide the backlog items with the Product Owner.',
        },
        {
          term: 'Overall Retrospective',
          def: 'Improvement session in LeSS after the team retrospectives, for the problems between the teams and in the whole system.',
        },
        {
          term: 'Cross-Team Refinement',
          def: 'Event in Nexus in which teams refine the work together and look for dependencies before they turn up in the sprint.',
        },
        {
          term: 'Integrated Increment',
          def: 'The working whole of what all the teams of a Nexus made in the sprint.',
        },
        {
          term: 'Feature team',
          def: 'A team that builds a customer wish from start to finish, through all technical layers.',
        },
        {
          term: 'Component team',
          def: 'A team that builds one technical component; every customer wish then runs past several teams.',
        },
      ],
    },
    {
      id: 'pm.scaled.descale',
      gist: 'Reduce the dependencies first before you add coordination; whoever only copies names changes nothing about who decides.',
      title: 'Fewer dependencies first, then coordinate',
      pre: [
        {
          q: 'Eight teams build one product together. One team makes all the links with other systems. Almost every customer wish has to go through it and waits there. What tackles the cause?',
          options: [
            'An extra weekly meeting between the teams and that one team',
            'Put more people in that one team, so it goes faster',
            'Teach the other teams to make the links they need',
            'A bigger board on which the waiting wishes can be seen',
          ],
          answer: 'Teach the other teams to make the links they need',
          why: 'Teams wait because there is something they may not or cannot make themselves. If you take that away, there is nothing left to wait for. A bigger team shortens the queue, but the queue stays. Learning does take time.',
        },
      ],
      parts: [
        {
          id: 'less',
          title: 'Fewer, not better coordinated',
          teach: [
            'Scaling has two ways to deal with dependencies: coordinate better, with boards, consultation and an RTE, the coordinator of the SAFe train, or have fewer of them. The latter is called descaling, the idea behind LeSS. Having fewer things to coordinate is better than better coordination.\n\nThe steps: find the dependencies, reduce them, coordinate what is left and adjust. Reducing works with feature teams and a simpler architecture.',
          ],
          why: [
            'Every dependency that is gone no longer needs anyone to guard or discuss it. Coordinating makes the waiting easier to manage, but it stays waiting.',
          ],
          simpler: [
            'Think of the queue at the checkout. Adding cashiers and watching the lines more closely helps, but with self-scan tills the queue need not even form.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'conway',
          title: 'Conway’s law',
          teach: [
            'Conway’s law, from Melvin Conway in 1968, says why: organisations design systems that copy the communication structure of the organisation. A system built by three departments gets three seams. So team layout is design too. If you want a system with fewer seams, put the people who deliver something working together in one team.',
          ],
          why: [
            'Who talks to whom decides where parts fit together well. Where teams consult little, a seam appears in the system.',
          ],
          simpler: [
            'Think of the quilt where the members of a sewing club each stitch squares. Where the squares meet you see the seams and the different stitches. The quilt shows how the club works together.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'links',
          title: 'Building your own links',
          model: { id: 'pm.scaled.descale.links', after: 0 },
          teach: [
            'At Maasveld Interfaces builds the links with GIS, the grid model and work management for all teams. That is efficient for the specialists but every wish runs past it. Descaling is possible: let every team build its own link, with a small community of specialists that guards the standards. That costs something, because specialism scatters and double work lurks.',
          ],
          why: [
            'If all teams pass one team, the queue at that team sets the speed. If each team builds its own link, the queue disappears, but specialists get scattered.',
          ],
          simpler: [
            'Think of the car wash where all cars have to pass the same brushes. Put buckets and sponges at the houses and each family washes its own car. A shared card with tips keeps the quality the same.',
          ],
          pictures: [
            {
              id: 'pm.scaled.descale.order',
              alt: 'Flow of four steps: find the dependencies, reduce them, coordinate what is left and adjust.',
            },
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'spotify',
          title: 'What the Spotify story teaches',
          teach: [
            'The Spotify example is mostly a warning. The article by Henrik Kniberg and Anders Ivarsson (2012) itself described a snapshot, not a model to copy. Chapters are groups of people with the same craft within a tribe, guilds are voluntary communities; someone who works in a squad has a line manager in the chapter, so it is a matrix organisation. Former employee Jeremiah Lee argued in 2020 that the model was more ideal than daily practice at Spotify itself, and that a matrix quickly blurs who decides what.',
          ],
          why: [
            'A description of a moment says little about what happened afterwards. A matrix gives people more than one line, and without clear agreements nobody knows who decides on priorities.',
          ],
          simpler: [
            'Think of the footballer who plays for different clubs. If they plan a match on the same Saturday, nobody knows which club gets to decide.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'copy',
          title: 'Copying names does not help',
          teach: [
            'That is also the pitfall of copying: the names change, the deciding does not. A holding company that calls its four IT departments “tribes”, with the same managers and the same way of handing out tasks, has not descaled anything.\n\nWhat stays usable: small teams with a clear mission and communities of knowledge across teams. A sharp question: which problem do you want to solve?',
          ],
          why: [
            'Names change nothing about who decides or who talks to whom. Without that the system does not change, so a new label does not change the contents.',
          ],
          simpler: [
            'Think of the pantry where new labels have been stuck on the jars. The jars still hold the same things. A new label does not change what is inside.',
          ],
          example: {
            kind: 'faded',
            text: 'The holding company Maasveld belongs to introduces “the Spotify model” for its IT. After half a year you see this.\n\nThe four old departments are now called tribes, with the same managers. Teams are called squads but still get their tasks from the department manager.\n\nChapter leads have been appointed, but nobody knows whether they or the tribe lead decide on priorities. The guilds met twice and then stopped.',
            ask: 'What went wrong, and what do you tackle first?',
            reveal: 'Only the names have changed: the same managers and the same way of handing out tasks, so nothing has been descaled. The matrix is unclear, the well-known pitfall of a matrix without clear authority. First: a clear mission per squad and one person who decides on priorities, and record what the chapter lead does and does not do. Then look at which dependencies remain and coordinate them. Guilds are voluntary; that they stopped is not bad as long as there is a place to share craft knowledge.',
          },
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear at the coffee machine of the holding company: “I am now in squad Delta of tribe North. But my boss is still Henk.”',
      recall: [
        {
          kind: 'best',
          q: 'One team of specialists builds all the links with other systems. Everyone can see that the other teams keep waiting for it. The leaders want to keep the specialists together, for quality. What is the best first step?',
          options: [
            'Let one of the other teams build its next link itself',
            'Show on a board which team is waiting for which link',
            'Spread the specialists over the other teams already now',
            'Find two more specialists, so that the waiting gets shorter',
          ],
          answer: 'Let one of the other teams build its next link itself',
          close: 'Spread the specialists over the other teams already now',
          why: 'That way you see for little money whether an ordinary team can do this and whether the quality stays good. Spreading the specialists at once is better if you already know that it works. With extra specialists everything still passes through one team, and a board shows what everyone already knows.',
        },
        {
          q: 'Three departments each build a part of one system and rarely talk to each other. Conway’s law says: a system comes to resemble how its makers consult each other. Where do you expect the most faults?',
          options: [
            'In the part of the department that finishes last',
            'Within the parts themselves, because most people work there',
            'Where the part of one department connects to that of another',
            'Nowhere in particular, because the faults are in the code',
          ],
          answer: 'Where the part of one department connects to that of another',
          why: 'Within a department people consult each other, so there the pieces fit. Between departments people make assumptions about the other, and those are often wrong. If you want a system in one piece, put the people together who have to make it together.',
        },
        {
          q: 'A client wants to organise its teams as in a 2012 article about Spotify, with the same names and groups. In 2020 former employee Jeremiah Lee wrote how it really went there. Which lesson do you draw from that for the client?',
          options: [
            'It worked well there, but it has been outdated since 2012',
            'It worked well there, as the whole company started at once',
            'There too it was more a wish than the daily practice',
            'The groups worked well there, but the names were confusing',
          ],
          answer: 'There too it was more a wish than the daily practice',
          why: 'According to Lee, Spotify itself never quite worked that way, and the authors called their piece a snapshot. So it is not a good example that later went out of date. Better ask the client which problem they have, and look for something that fits.',
        },
        {
          q: 'When planning, ten teams put up a board showing who has to wait for whom. A colleague says: “Now that we can see it, we need not do anything about it.” What is the strongest answer?',
          options: [
            '“The waiting is on the board, but that does not make it go away.”',
            '“SAFe forbids teams to change anything about who waits for whom.”',
            '“Less waiting is cheaper, so we do not need a board like that.”',
            '“Keeping such a board up to date takes us far too much time.”',
          ],
          answer: '“The waiting is on the board, but that does not make it go away.”',
          why: 'A board helps to manage the waiting, but the team that waits still waits just as long. If a team can build the piece itself, the waiting is gone. This is called descaling. It does cost something: specialists get spread out.',
        },
        {
          kind: 'order',
          q: 'Eight teams build one product together and often stand still because they wait for each other. You want to reduce that waiting. Put the steps in the right order.',
          items: [
            'Find out which team waits for which, and for what',
            'Remove what you can, for example by letting a team do it itself',
            'Make agreements about the waiting that remains',
            'After a while, check whether the teams stand still less',
          ],
          why: 'What you do not see, you cannot remove. If you remove it, you no longer need meetings about it; if you start with meetings, you are managing waits that need not exist. After that you check whether it helps, because new work brings new waits.',
        },
        {
          kind: 'all',
          q: 'In 2012 a well-known article appeared about the teams at Spotify: small teams, craft groups (chapters) and interest groups (guilds). A colleague sums it up. Which sentences are true? Select all that apply.',
          options: [
            'A team must consist of eight people',
            'The article shows how Spotify worked at that moment',
            'A craft group brings together people with the same skill',
            'An employee’s boss does not belong to their craft group',
            'You take part in an interest group voluntarily',
          ],
          answers: [
            'The article shows how Spotify worked at that moment',
            'A craft group brings together people with the same skill',
            'You take part in an interest group voluntarily',
          ],
          why: 'In a craft group people with the same skill learn from each other, while they work in different teams. Their boss is in it too. An interest group is open to anyone. And because the article was about that one moment, it is not a rule book.',
        },
        {
          q: 'A company wants to take elements from the Spotify model. Which question do you ask first?',
          options: [
            'Which names does the model use for the teams?',
            'Which problem do we want to solve with it?',
            'How many people worked at Spotify in 2012?',
            'Which company still applies the model today?',
          ],
          answer: 'Which problem do we want to solve with it?',
          why: 'The question about the problem tests whether an element solves something you have. Names, numbers or who still uses it say nothing about that.',
        },
      ],
      situation: {
        scene: 'The IT director of the holding company wants to call all departments tribes and asks you to roll out the plan. He says: “Everyone knows the Spotify model, so people will get it at once.”',
        ask: 'What do you say, without dampening his enthusiasm?',
        model: '“Good that you want to change something. Before we choose names: which problem are you solving? If teams wait for each other, reducing dependencies helps. The article itself described a snapshot, and a former employee argued later that the model was more ideal than practice at Spotify too. Let us use the ideas, not the label.”',
        rubric: [
          'Starts from the problem instead of the solution',
          'Links usable ideas to concrete problems',
          'Names the known pitfalls without preaching',
        ],
        pushback: {
          lines: [
            '“But it works at Spotify, doesn’t it? They have grown enormously.”',
            '“My people like those names. It gives energy.”',
          ],
          model: '“Spotify grew, but the article called itself a snapshot, and growth does not prove that this model was the cause. Names are fine if they give energy. My worry is only that the names change and the deciding does not. Let us record per team who decides on priorities.”',
          rubric: [
            'Qualifies the success story with what is known',
            'Allows the names, but focuses on the substance',
            'Proposes a concrete first step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you first reduce dependencies and only then coordinate, with an example from Maasveld.',
      terms: [
        {
          term: 'Descaling',
          def: 'First reducing dependencies, with feature teams and simpler architecture, before you add coordination.',
        },
        {
          term: 'Conway’s law',
          def: 'Organisations design systems that copy the communication structure of the organisation (Melvin Conway, 1968).',
        },
        {
          term: 'Chapter',
          def: 'Group of people with the same craft within a tribe; the chapter lead is their line manager.',
        },
        {
          term: 'Guild',
          def: 'Voluntary community across the whole organisation around a subject, such as test automation.',
        },
        {
          term: 'Matrix organisation',
          def: 'An organisation in which you work daily for one team and have a boss in another line.',
        },
      ],
    },
    {
      id: 'pm.scaled.critique',
      gist: 'The evidence for SAFe is thin and any framework can become a cargo cult; judge by what you see, not by the forms.',
      title: 'Criticism of SAFe, weighed fairly',
      pre: [
        {
          q: 'You start as adviser at a company that uses SAFe, an approach that has many teams plan together. A coach says: “Here that is just old-fashioned planning ahead.” You have not seen the teams yet. What do you answer?',
          options: [
            '“I hear that often. There are companies it does not suit.”',
            '“Where do you see that? Then I will go and look too.”',
            '“You have to plan ahead, with teams that wait on others.”',
            '“At other companies it works, if you carry it out properly.”',
          ],
          answer: '“Where do you see that? Then I will go and look too.”',
          why: 'This criticism is heard more often, but you do not know yet whether it is true here. If the plan is fixed whatever teams learn, the coach is right. If it changes along, not. The other answers may be true, but with those you take sides before you have seen anything.',
        },
      ],
      parts: [
        {
          id: 'points',
          title: 'Criticism and the common points',
          teach: [
            'Criticism of SAFe is as old as SAFe. In 2013 Ken Schwaber, co-creator of Scrum, wrote a sharp blog titled “unSAFe at any speed”. In 2018 Martin Fowler, one of the authors of the Agile Manifesto, spoke about the Agile Industrial Complex: an industry that imposes methods on people instead of letting teams choose themselves.',
            'The most common points: SAFe is big and adds many roles above the teams. It is often introduced from above, which clashes with the agile idea of self-management. PI Planning, the joint planning of the train, can become a mini waterfall if the plan for ten weeks is treated as a promise. And a large certification company stands behind it, which critics see as a conflict of interest: whoever sells the framework also judges whether it works.',
          ],
          why: [
            'Criticism from the people who shaped agile shows where the framework can clash with the agile idea. It points to where to look, not a verdict on every introduction.',
            'A plan for ten weeks that is treated as a promise leaves no room to adjust. Then the plan decides instead of what the teams learn, and that is a mini waterfall.',
          ],
          simpler: [
            'Think of the weather forecast for the outing: whoever reads the prediction as a promise and adjusts nothing ends up in the rain with the picnic basket.',
            'Think of the house rules that the landlord hands down to the residents without consultation. There are many, they come from above, and whoever makes them up also judges whether they work.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'fair',
          title: 'The fair other side',
          teach: [
            'The fair other side: in large organisations with many dependencies, often with hardware, regulation and suppliers, a fixed rhythm and joint planning help. SAFe gives managers a clear role, which makes it easier to introduce than approaches that mostly leave managers out of the picture.\n\nThe evidence is thin, though. A literature review from 2018 by Putta, Paasivaara and Lassenius found mostly positive experiences, but many sources were experience reports outside science, and part of them came from SAFe parties themselves.',
          ],
          why: [
            'The more teams depend on each other, the more a fixed rhythm and joint planning deliver. The evidence that this works is limited: many sources are experience reports, partly from SAFe parties themselves.',
          ],
          simpler: [
            'Think of the refuse collection: in a big city fixed routes and days help, because many districts depend on the same lorries. In a small village that is far too much paperwork.',
          ],
          ask: [
            'r1',
            'r4',
            'r5',
          ],
        },
        {
          id: 'maasveld',
          title: 'What this means for Maasveld',
          teach: [
            'At Maasveld this comes together. The dependencies are real: eight teams, a supplier, a regulator. That speaks for SAFe. But whoever mostly coordinates without reducing dependencies is building organisation for its own sake. So the question is not SAFe or not, but which part of the framework solves a problem you have, and which part is only form.',
          ],
          why: [
            'A framework is a package of parts. One part solves a real dependency, another is only form, so you judge them part by part.',
          ],
          simpler: [
            'Think of packing for the beach: you take the towel and the sunscreen, you leave the ski boots at home. You look at each item to see whether it solves anything.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'cargo',
          title: 'Cargo cult and your own judgement',
          teach: [
            'The biggest pitfall is a cargo cult: copying the forms, such as boards, events and titles, without the mechanism behind them. That can happen with any framework.\n\nJudge by what you see. Do teams come to their plan themselves? Is something working integrated and shown every iteration? Does the plan change when something is learned? A sharp question: what did you learn in the last PI that changed the plan?',
          ],
          why: [
            'Boards, events and titles are visible, but do not say whether they work. That is why you look at what changes through what teams learn, because that is the mechanism behind the form.',
          ],
          simpler: [
            'Think of the referee shirt and whistle on someone who does not know the rules. It looks right, but the match still gets out of hand.',
          ],
          example: {
            kind: 'faded',
            text: 'After a year you assess the SAFe introduction at Maasveld. You see three things.\n\nPI Planning is held, but the features and dates are fixed beforehand in an annual plan of the board.\n\nThe confidence vote is always 4 or higher; whoever shows a 2 is spoken to by his manager afterwards.\n\nEvery iteration a working, integrated system is shown in the System Demo, and twice that led to a different order of features.',
            ask: 'Which points of criticism of SAFe apply here, and what does work?',
            reveal: 'The board’s annual plan turns PI Planning into a formality: the mini waterfall critics mention. The confidence vote is no real vote any more if a low vote has consequences; the plan is then imposed from above. What does work: showing an integrated system every iteration and adjusting the plan twice on what was learned. Advice: keep that integration and demo, and give the teams real room in the plan, with safety to voice doubt.',
          },
          ask: [
            'r3',
            'r6',
          ],
        },
      ],
      said: 'What you hear from a senior developer: “We have SAFe, so we are agile. It says so in the annual report.”',
      recall: [
        {
          q: 'A client doubts whether SAFe, an approach that has many teams plan together, fits there. He asks the firm that would give his people the SAFe courses. It says: yes. What is the best objection to that advice?',
          options: [
            'SAFe is heavy, with many extra jobs above the teams',
            'The firm itself earns money from it by saying yes',
            'A plan for ten weeks soon becomes a fixed promise',
            'Management imposes SAFe, while teams should choose',
          ],
          answer: 'The firm itself earns money from it by saying yes',
          why: 'If the firm says “it does not work”, it sells no more courses. It may still be right, but have someone else look too. The other three are also well-known criticism of SAFe, but are not about who is judging.',
        },
        {
          q: 'A coach shows twelve stories from companies happy with SAFe, an approach that has many teams plan together. Nine are on the sites of firms that sell training in it. “Strong evidence,” says the coach. What is your best objection?',
          options: [
            '“Twelve is too few, with fifty I would be convinced.”',
            '“They are stories, so there are no figures in them.”',
            '“Such a firm does not put the failures on its site.”',
            '“Another company says nothing about how it goes here.”',
          ],
          answer: '“Such a firm does not put the failures on its site.”',
          why: 'The stories may be true, but you miss the bad ones. With fifty stories from the same sites that is still so. You can learn from them, even without figures, certainly from companies that resemble yours. A review of studies from 2018 also found that some of the sources came from such parties.',
        },
        {
          kind: 'best',
          q: 'For a year a company has had many teams plan together with SAFe. Teams wait less for each other, but meet twice as long. Some want to stop, others to go on. What is the best next step?',
          options: [
            'Check per part what it solves here and what it costs',
            'Have management choose: stop or go on',
            'Go on for another half year and then measure again',
            'Stop, and let the teams plan separately again',
          ],
          answer: 'Check per part what it solves here and what it costs',
          close: 'Go on for another half year and then measure again',
          why: 'One part helps and another costs time, so “go on or stop” is the wrong question. If you look per part, you keep the joint planning and drop meetings that yield nothing. Measuring for another half year is best when you see no effect yet. Here you know it already.',
        },
        {
          q: 'A company has introduced boards, meetings and job titles in order to work agile: learning, and adapting your plan to it. Management is proud. You want to know whether people really work differently. Which question do you ask a team?',
          options: [
            '“What did you learn lately that changed the plan?”',
            '“How often do you meet to plan together?”',
            '“How many of you have taken the training?”',
            '“Is work more pleasant than before the change?”',
          ],
          answer: '“What did you learn lately that changed the plan?”',
          why: 'If a team cannot give an example, it has mainly copied the outside. That is called a cargo cult. How often they plan and who took the training are about the outside too. More pleasant work is nice and worth asking about, but it can happen without anyone learning anything.',
        },
        {
          q: 'With SAFe many teams plan together at fixed moments. That costs time and money. In which situation do you get the most in return?',
          options: [
            'One small team builds an app, without other parties',
            'Five teams work on products of their own, separately',
            'Three teams choose for themselves when to plan together',
            'Twelve teams and two suppliers build one station together',
          ],
          answer: 'Twelve teams and two suppliers build one station together',
          why: 'The more parties have to wait for each other, the more a joint moment yields. Certainly when things have to be ordered that you cannot change any more. A small team can simply have a quick talk and does not need such a fixed rhythm.',
        },
        {
          kind: 'match',
          q: 'Your client works with SAFe, an approach that has many teams plan together, and asks what critics and researchers say about it. What did you find in each source?',
          pairs: [
            [
              'Ken Schwaber, one of the creators of Scrum',
              'A blog: SAFe does not fit the ideas behind Scrum (2013)',
            ],
            [
              'Martin Fowler, one of the authors of the Agile Manifesto',
              'A warning: sellers impose a way of working on teams (2018)',
            ],
            [
              'Three researchers: Putta, Paasivaara and Lassenius',
              'An overview of studies: there is little hard evidence yet (2018)',
            ],
          ],
          why: 'The creator of another method has an interest of his own, so weigh his criticism with that in mind. The research found mostly stories from companies, some of them from people who sell SAFe. So it does not prove that it works, nor that it fails.',
        },
        {
          kind: 'all',
          q: 'A company has introduced agile. You want to know whether people really work differently, or whether only the outside was copied. Which questions help you? Select all that apply.',
          options: [
            'How many boards hang in the team room?',
            'Do the teams make their own plan?',
            'Do the teams show something that works every few weeks?',
            'How many people have obtained a certificate?',
            'Does the plan change when people learn something?',
            'Which titles are on the business cards?',
          ],
          answers: [
            'Do the teams make their own plan?',
            'Do the teams show something that works every few weeks?',
            'Does the plan change when people learn something?',
          ],
          why: 'Boards, titles and certificates can be bought. Whether it works shows in behaviour: teams make their own plan, show something that works and change the plan because of what they learn. Copying only the outside is called a cargo cult.',
        },
      ],
      situation: {
        scene: 'In the steering group of Maasveld an external agile coach says: “SAFe is waterfall in an agile coat, we must stop.” Sanne Willemsen, the RTE, looks at you and says: “You have been here for half a year. What do you think?”',
        ask: 'How do you give an honest, substantiated answer?',
        model: '“Both have a point. I see that the features are fixed beforehand in the annual plan, and then PI Planning is mostly filling in: that is the mini waterfall the coach is talking about. But I also see that we get a working system every two weeks, and we did not have that before. My proposal: do not stop, but loosen the annual plan so that teams can really plan. In two PIs we look at whether the plan then changes more often on what we learn.”',
        rubric: [
          'Gives both sides an honest point, with observations',
          'Makes a concrete proposal instead of a verdict',
          'Agrees a measurable moment to evaluate',
        ],
        pushback: {
          lines: [
            '“You are of two minds. Just choose.”',
            '“You are junior. The coach has twenty years of experience.”',
          ],
          model: '“I choose: continue, but adjust the annual plan. That is not doubt, that is what I see. And the coach has a lot of experience, I learn from that. My point is based on what happened here in the last six months, and anyone can check that in the PI plans and the demos.”',
          rubric: [
            'Makes a clear choice when asked for one',
            'Acknowledges the other’s experience without backing down',
            'Refers to verifiable evidence',
          ],
        },
      },
      sayIt: 'Give in 60 seconds the two strongest points of criticism of SAFe and the two strongest arguments for it, with an example from Maasveld.',
      terms: [
        {
          term: 'Agile Industrial Complex',
          def: 'Term from Martin Fowler (2018) for an industry that imposes agile methods on people instead of letting teams choose themselves.',
        },
        {
          term: 'Cargo cult',
          def: 'Copying the forms of a way of working, such as boards and titles, without the mechanism behind them.',
        },
        {
          term: 'Mini waterfall',
          def: 'A plan for ten weeks that is treated as a promise, so that learning no longer changes the plan.',
        },
      ],
    },
  ],
};
