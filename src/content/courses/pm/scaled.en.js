// pm.scaled (English): Scaling: SAFe and beyond: SAFe basics, portfolio and Lean budgets, hardware and software together (stage-gate plus agile), and other ways to scale with the criticism.
export default {
  lessons: [
    {
      id: 'pm.scaled.why',
      gist: 'Eight good Scrum teams get stuck on dependencies; a train with fixed roles and a fixed rhythm lets them deliver as one whole.',
      title: 'Eight teams, one train',
      pre: [
        {
          q: 'Eight Scrum teams at a grid operator build a data platform and a customer portal together. Each team plans its own sprints. What goes wrong first?',
          options: [
            'The teams become too small to do the work well',
            'There are so many meetings that nobody gets round to building',
            'One team waits for another team’s work, and nobody sees it',
            'The customer is shown a half-finished result too often',
          ],
          answer: 'One team waits for another team’s work, and nobody sees it',
          why: 'With many teams on one product, the dependencies between the teams are the biggest risk. Scaling is mostly about making those dependencies visible and plannable.',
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
          q: 'A PI lasts 8 weeks and consists of iterations of 2 weeks. The last one is the IP iteration. How many iterations are left to build in?',
          options: [
            '4',
            '3',
            '6',
            '2',
          ],
          answer: '3',
          why: '8 / 2 = 4 iterations in total. The last one is the IP iteration, so 4 − 1 = 3 to build in.',
        },
        {
          q: 'Sanne guides the meetings of all Digitaal Net teams, removes obstacles and does not hand out tasks. Which role does she have in the train?',
          options: [
            'Product Management',
            'Business Owner',
            'Scrum Master of one team',
            'Release Train Engineer',
          ],
          answer: 'Release Train Engineer',
          why: 'The Release Train Engineer is the coach of the whole train. A Scrum Master does such work for one team, not for the meetings of all the teams. Product Management chooses the features and the Business Owners are responsible for the business side.',
        },
        {
          q: 'What is the IP iteration at the end of a PI meant for in the first place?',
          options: [
            'Absorbing overrun of work that was not finished in the PI',
            'Planning leave and holidays for the teams at the same time',
            'An extra round of testing for the software of the whole train',
            'Looking back, improving and planning the next PI',
          ],
          answer: 'Looking back, improving and planning the next PI',
          why: 'IP stands for Innovation and Planning: looking back in Inspect and Adapt, improving and planning the next PI together. The round also gives a little slack, but whoever plans it in as overrun loses the room to improve and to plan.',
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
          why: 'SAFe gives 50 to 125 people: big enough for a product with several teams, small enough to still know each other. Ten or fewer is the size of one Scrum team.',
        },
        {
          kind: 'all',
          q: 'Maasveld builds Digitaal Net with several teams. Which situations are a dependency between teams? Select all that apply.',
          options: [
            'The portal team can test after the Interfaces team has delivered the link',
            'Two teams hold their sprint review in the same room',
            'The portal team’s screen can show data when the data platform supplies it',
            'A team has more work than it can finish in the sprint',
            'A team’s Product Owner wants to change the order of the team’s own stories',
          ],
          answers: [
            'The portal team can test after the Interfaces team has delivered the link',
            'The portal team’s screen can show data when the data platform supplies it',
          ],
          why: 'A dependency means you cannot go on while another team has not finished something. A full sprint, a shared room or the order of your own work has nothing to do with another team.',
        },
        {
          kind: 'match',
          q: 'Who in the train takes which decision? Match decision and role.',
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
          why: 'The train divides the decisions: features for the whole train with Product Management, technology with the System Architect, business value with the Business Owners and the order of a team’s own work with the Product Owner.',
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
          q: 'More than sixty people from eight teams plan the next ten weeks of Digitaal Net together. What is the most important thing this delivers?',
          options: [
            'A task list per person for the next ten weeks',
            'Insight into dependencies and an achievable plan for the teams',
            'A signed contract with the Business Owners about the budget',
            'A new division of the teams by the Business Owners',
          ],
          answer: 'Insight into dependencies and an achievable plan for the teams',
          why: 'The goal of PI Planning is alignment: everyone hears the same goal, and dependencies are solved in the room instead of in weeks of email.',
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
          q: 'The train’s confidence vote averages 3.4, but one team member shows two fingers. What does the train do?',
          why: 'Whoever shows one or two speaks: the concern may be a risk the train has not seen yet. An average above three hides that voice.',
          options: [
            'The Business Owners decide whether the plan goes ahead',
            'That team member gets the floor to voice the concern',
            'That vote does not count, because the average is above the lower limit',
            'The train starts planning again',
          ],
          answer: 'That team member gets the floor to voice the concern',
        },
        {
          q: 'The Faults team averages 25 points per iteration, has 4 build iterations and keeps 20% free. How many points can it plan?',
          options: [
            '100',
            '120',
            '80',
            '125',
          ],
          answer: '80',
          why: '4 × 25 = 100 points, and 100 × 0.8 = 80. The 20 points that stay free are for faults and unexpected work.',
        },
        {
          q: 'A team has objectives of 110 points together against 96 points of capacity. Which objective does it set as uncommitted?',
          options: [
            'The biggest objective, because that costs the most work',
            'The smallest objective, so that the rest surely fits',
            'The objective with the lowest value that no longer fits',
            'The objective planned latest in the PI',
          ],
          answer: 'The objective with the lowest value that no longer fits',
          why: 'The Business Owners show with their value what weighs more. What fits and has the most value, the team promises; what no longer fits afterwards becomes uncommitted. Size or place in the PI says nothing about what the Business Owners find most important.',
        },
        {
          q: 'At PI Planning it turns out that a team can only deliver an interface in iteration 3. The train decides to live with that risk. Which letter of ROAM, the way to sort risks, fits?',
          options: [
            'R: Resolved',
            'O: Owned',
            'A: Accepted',
            'M: Mitigated',
          ],
          answer: 'A: Accepted',
          why: 'Accepted: the train knowingly takes the risk on board. With Owned one person takes it on, with Mitigated the risk is made smaller.',
        },
        {
          kind: 'all',
          q: 'Why does the train hold PI Planning in the IP iteration and with all teams in one room? Select all that apply.',
          options: [
            'The Business Owners can then divide the teams anew',
            'It costs the teams no build time',
            'Teams no longer need to work out their capacity',
            'Dependencies get solved in the room instead of in weeks of emailing',
            'That way everybody gets a personal task list for the PI',
          ],
          answers: [
            'It costs the teams no build time',
            'Dependencies get solved in the room instead of in weeks of emailing',
          ],
          why: 'The IP iteration is meant for planning, so it costs no build time, and in the room dependencies come straight to the table. Teams still work out their own capacity and a task list per person is not the goal.',
        },
        {
          kind: 'order',
          q: 'Put the parts of PI Planning in the right order.',
          items: [
            'The business explains what the grid needs in the coming period',
            'Product Management presents the most important features',
            'The teams make a first plan per iteration',
            'The managers look at the draft plans',
            'The teams adjust their plan and present it',
          ],
          why: 'First it must be clear what the grid needs and which features exist, then the teams can plan. The managers check those drafts, and only then can the teams adjust and present them.',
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
          q: 'In a SAFe train Product Management wants a team to do feature A first. The team’s Product Owner sees that a dependency means feature B must come first. Who normally decides the order of those two features?',
          options: [
            'The Product Owner, because it is the team’s own backlog',
            'The Release Train Engineer, because that role guards the planning',
            'The team itself, with a vote in the Daily Scrum',
            'Product Management, once the consequence is visible',
          ],
          answer: 'Product Management, once the consequence is visible',
          why: 'Product Management orders the features for the whole train; the Product Owner orders the team’s stories within those features. With a visible dependency Product Management can take a good decision.',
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
          q: 'In a SAFe train Product Management and a Product Owner want the features in a different order. The Product Owner points to a dependency, and Product Management does not dispute it. You are the Release Train Engineer and guard the planning. What is your best first step?',
          options: [
            'Decide the order yourself, because you guard the planning',
            'Make the consequence of both orders visible for Product Management',
            'Have those two check with the System Architect whether the dependency is real',
            'Have the Business Owners hold a vote on the order',
          ],
          answer: 'Make the consequence of both orders visible for Product Management',
          close: 'Have those two check with the System Architect whether the dependency is real',
          why: 'The RTE does not decide on content, but makes sure Product Management can choose with the consequence in view. Bringing in the System Architect is good when nobody knows whether the dependency really exists technically; if that is already clear, it only delays the decision.',
        },
        {
          q: 'For three PIs in a row a SAFe train scores exactly 100% on its predictability measure and never achieves an extra goal it did not commit to (uncommitted objective). You are the Release Train Engineer. What do you suspect first?',
          options: [
            'The train works well enough and has little to improve',
            'The Business Owners give too low values to the objectives',
            'The teams only promise what surely works and leave room unused',
            'The System Demos are too short to find errors',
          ],
          answer: 'The teams only promise what surely works and leave room unused',
          why: 'Achieved uncommitted objectives would lift the score above 100%; exactly 100% without ever anything extra suggests the teams promise tightly. Low values do not explain it: the measure is a ratio, so the scale drops out.',
        },
        {
          q: 'The Interfaces team reports that it waits for access to the control room’s test environment, which belongs to another department. What does Sanne do as RTE?',
          options: [
            'Redistribute the team’s work over the other teams',
            'Ask the team to build its own test environment',
            'Make a new plan for the team without the test environment',
            'Find the owner and arrange the access or escalate',
          ],
          answer: 'Find the owner and arrange the access or escalate',
          why: 'Removing obstacles is her work: find the owner and arrange or escalate. Building your own test environment or redistributing the work moves the problem and costs build time.',
        },
        {
          q: 'Why does the train hold one shared System Demo every iteration instead of each team showing its own part?',
          hint: 'Compare what stakeholders can decide after separate demos and after a shared one.',
          options: [
            'Only the integrated whole shows whether the parts work together',
            'It saves the stakeholders time, because they come once',
            'Then the teams no longer need their own sprint review',
            'The Business Owners can then choose the order of features themselves',
          ],
          answer: 'Only the integrated whole shows whether the parts work together',
          why: 'Partial results can each be good while the link between them does not work. The time saved is a side benefit, not the reason, and the teams simply keep their own review.',
        },
        {
          kind: 'match',
          q: 'Who takes which decision during the PI? Match decision and role.',
          pairs: [
            [
              'In which order the team’s stories come',
              'The Product Owner',
            ],
            [
              'How the team builds something',
              'The team itself',
            ],
            [
              'What an objective is worth to the business',
              'The Business Owners',
            ],
          ],
          why: 'The stories belong to the Product Owner, the way of building to the team, and the business value to the Business Owners. Each decision is taken where the knowledge is.',
        },
        {
          kind: 'order',
          q: 'Put the train’s rhythm in the right order.',
          items: [
            'PI Planning',
            'Iterations with a System Demo',
            'Inspect and Adapt',
          ],
          why: 'The train plans, builds and shows the whole every iteration, and looks back at the end in Inspect and Adapt. Then PI Planning starts again.',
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
          q: 'An adviser proposes to introduce Full SAFe at Maasveld straight away: the 68-person Digitaal Net train, a portfolio layer and solution trains. There is one train and one product. What is your first reaction?',
          options: [
            'Good idea, then SAFe is introduced completely in one go',
            'The portfolio layer first, so the money is divided well',
            'SAFe does not suit an organisation with just one product',
            'One train first; add a layer when there is a problem',
          ],
          answer: 'One train first; add a layer when there is a problem',
          why: 'Each layer solves a problem of its own. A layer that solves no problem is over-processing in Lean terms and costs people and time.',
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
          q: 'The IT director wants to divide trains by department: infrastructure, applications and data. Which question gives a better division?',
          options: [
            'Which department has the most employees and the biggest budget?',
            'Which teams have worked with the same technology the longest?',
            'Which teams must deliver together for something working?',
            'Which division fits the existing org chart best?',
          ],
          answer: 'Which teams must deliver together for something working?',
          why: 'A train follows the value stream, not the departments. A division by org chart, technology or size leaves the dependencies in place.',
        },
        {
          q: 'Maasveld renews its grid control system with three trains and two suppliers, and everything must work together on one date. Which layer solves that?',
          options: [
            'Essential SAFe with an extra RTE added',
            'The portfolio layer, so the budget is divided per value stream',
            'One big train of 200 people, so they can see one another',
            'A Solution Train with a Solution Train Engineer',
          ],
          answer: 'A Solution Train with a Solution Train Engineer',
          why: 'A Solution Train coordinates several trains and suppliers building one system. A train of 200 people is above the 125 where people still know each other; the portfolio layer solves a money problem, not an integration problem.',
        },
        {
          kind: 'best',
          q: 'A client shows a picture with all four layers of SAFe, but nobody can say which problem the portfolio layer solves. What is the best next step?',
          options: [
            'Name each layer’s problem together; drop a layer without one',
            'Stop the layer until the problem is clear',
            'Let an external consultancy give the verdict',
            'Keep the portfolio layer and set up the other layers first',
          ],
          answer: 'Name each layer’s problem together; drop a layer without one',
          close: 'Stop the layer until the problem is clear',
          why: 'Naming it together makes it visible, and only then do you choose. Stopping can be right if the layer does harm, but without the conversation people learn nothing from it.',
        },
        {
          q: 'A manager keeps talking about the “program board” and “program backlog”. What does that say about the train, and what do you ask?',
          options: [
            'The train is set up wrongly and must start again with 6.0',
            'The manager does not know the framework and must take a training',
            'Set up on pre-6.0 SAFe; ask what has been learned since',
            'They use Large Solution SAFe, where those names still apply',
          ],
          answer: 'Set up on pre-6.0 SAFe; ask what has been learned since',
          why: 'The names changed in 6.0 (ART Planning Board, ART Backlog, Planning Interval), in every configuration. Old names are no mistake, but a reason to ask what has been learned.',
        },
        {
          kind: 'match',
          q: 'Which problem does each SAFe configuration solve? Match them.',
          pairs: [
            [
              'Essential SAFe',
              'Teams on one product do not move in step',
            ],
            [
              'Large Solution SAFe',
              'One system is too big for one train',
            ],
            [
              'Portfolio SAFe',
              'Money and strategy run per project and per year',
            ],
          ],
          why: 'Each configuration adds a layer for a problem of its own: the train for teams out of step, the Solution Train for a system that is too big, and the portfolio layer for money and strategy.',
        },
        {
          kind: 'all',
          q: 'An organisation adds a SAFe layer to a working train. What does that layer bring for certain? Select all that apply.',
          options: [
            'Extra roles in the organisation',
            'Fewer dependencies between teams',
            'Extra meetings between those roles',
            'A faster train at the start',
            'Extra costs for the people in it',
          ],
          answers: [
            'Extra roles in the organisation',
            'Extra meetings between those roles',
            'Extra costs for the people in it',
          ],
          why: 'A layer adds roles, meetings and costs. Whether the train becomes faster or has fewer dependencies depends on whether the layer solves a real problem.',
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
          q: 'A list for the application portal says: “As an applicant I see at my address whether there is power capacity, so that I know whether I can order a heat pump.” What is this?',
          options: [
            'An epic: a large initiative over several PIs',
            'A story: small enough for one team in one iteration',
            'A PI objective: a goal that the Business Owners value',
            'A feature: functionality that can be done within one PI',
          ],
          answer: 'A story: small enough for one team in one iteration',
          why: 'A sentence of the form “As … I want … so that …” is a user story: one team finishes it within one iteration. The feature above it is the capacity check for an address, which bundles several stories; an epic in turn bundles several features.',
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
          q: 'In a SAFe train, who orders the ART Backlog, the list of features for the whole train?',
          options: [
            'The Epic Owner',
            'The Product Owners together',
            'Product Management',
            'The Business Owners',
          ],
          answer: 'Product Management',
          why: 'Product Management manages and orders the ART Backlog. The Product Owners order the stories in the backlog of their own team.',
        },
        {
          q: 'A grid operator splits the work on its application portal into epics, features, stories and tasks. Which of these four is a feature?',
          options: [
            'Connecting in weeks, not months (a year of work)',
            'Testing the link with the grid model (two hours of work)',
            'Applicant sees capacity at their address (three days of work)',
            'Capacity check on the applicant’s address (six weeks of work)',
          ],
          answer: 'Capacity check on the applicant’s address (six weeks of work)',
          why: 'A story is work for one team within a two-week iteration. A feature is bigger, but can be finished within one PI (8 to 12 weeks). An epic runs over several PIs and a task takes hours.',
        },
        {
          q: 'What changes in the waiting time of an idea when it goes to a train with a fixed budget instead of to a project of its own?',
          options: [
            'No annual round and no new team; it waits for the next PI Planning',
            'The idea is approved faster, but the team still has to be put together',
            'The idea no longer needs assessing, because the train accepts ideas anyway',
            'The idea waits just as long, because the budget simply has a new name',
          ],
          answer: 'No annual round and no new team; it waits for the next PI Planning',
          why: 'The train has fixed teams and a fixed budget, so waiting for the annual round and for a new team falls away. The choice of which work comes first remains: Product Management orders the ART Backlog.',
        },
        {
          q: 'An idea comes in at month 0. With project funding the work starts in month 15, via the train in month 3. How many months does that differ?',
          options: [
            '15',
            '3',
            '5',
            '12',
          ],
          answer: '12',
          why: '15 − 3 = 12 months. That time is waiting for the annual round and for a new team, and not work on the idea.',
        },
        {
          kind: 'all',
          q: 'A company pays for every new idea as a separate project (project funding). What goes with that? Select all that apply.',
          options: [
            'The work comes to fixed teams via the ART Backlog',
            'Each idea gets a business case of its own',
            'The budget is granted in the annual round',
            'The train has a fixed budget and fixed teams',
            'The project team is disbanded afterwards',
          ],
          answers: [
            'Each idea gets a business case of its own',
            'The budget is granted in the annual round',
            'The project team is disbanded afterwards',
          ],
          why: 'With a project each idea gets its own business case, the budget comes from the annual round and the team is disbanded afterwards. Fixed teams and a fixed budget belong to the train.',
        },
        {
          kind: 'order',
          q: 'An idea is picked up via project funding. Put the steps in the right order.',
          items: [
            'The idea comes in',
            'The annual round grants budget',
            'The project team is put together',
            'The work starts',
          ],
          why: 'Only after the annual round is there budget, and only with budget can the team be put together. Then the work starts, and until that moment the idea waits.',
        },
        {
          q: 'A board complains that ideas turn into work slowly. Which question helps you most as a Lean consultant?',
          options: [
            'How many teams are there in the organisation, and how big are those teams?',
            'How many stories fit in an iteration of the team?',
            'How long does it take from a good idea until people work on it, and where does that time go?',
            'How many ideas come in per year, and how many of them are carried out?',
          ],
          answer: 'How long does it take from a good idea until people work on it, and where does that time go?',
          why: 'The waiting time from idea to work often sits in deciding and funding, and you do not see that in team size or the number of stories. That question points straight at the waiting.',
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
          q: 'A feature has value 8, time criticality 13 and risk or opportunity 3, and size 3. What is the WSJF?',
          options: [
            '8',
            '24',
            '22',
            '0.13',
          ],
          answer: '8',
          why: 'Cost of delay: 8 + 13 + 3 = 24. WSJF = 24 / 3 = 8.',
        },
        {
          q: 'Feature A has cost of delay 20 and size 5. Feature B has cost of delay 18 and size 3. Which goes first according to WSJF?',
          options: [
            'A, because the cost of delay is higher',
            'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
            'A, because size 5 means more work and thus more value',
            'They are even, because the difference is small',
          ],
          answer: 'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
          why: 'WSJF divides the cost of delay by the size: 18 / 3 = 6 against 20 / 5 = 4. Looking only at the cost of delay gives A, but B earns more per week of work.',
        },
        {
          q: '400,000 euros has already been spent on an extension of the platform. That feature has WSJF 1.2, another feature has 3.0. When choosing, what do you do with the amount spent?',
          options: [
            'It counts, so the investment is not lost',
            'It weighs in as extra value, because it is already paid',
            'It gives the extension extra time criticality in the score',
            'It does not count; you choose the feature with the higher WSJF',
          ],
          answer: 'It does not count; you choose the feature with the higher WSJF',
          why: 'Sunk costs do not come back, whatever you choose. Only what the work earns per week from now counts. Trying to rescue money already spent is also called the Concorde fallacy: that plane kept being paid for because so much had gone into it.',
        },
        {
          q: 'Which feature gets the highest score for time criticality?',
          options: [
            'The one with a report that is mandatory in twelve weeks',
            'The one with the most value for the applicant',
            'The one that needs the most development capacity',
            'The one that removes the biggest risk in the grid',
          ],
          answer: 'The one with a report that is mandatory in twelve weeks',
          why: 'Time criticality is about waiting: does it lose value or is there a fixed date? Value, size and risk are the other columns of the score.',
        },
        {
          kind: 'all',
          q: 'Which statements about the cost of delay are correct? Select all that apply.',
          options: [
            'It is the amount already spent on the feature',
            'It is what it costs per week to have something later',
            'It is the time the team needs to build the feature',
            'You can estimate it by asking what waiting costs and who notices',
            'It is the value of the feature divided by its size',
          ],
          answers: [
            'It is what it costs per week to have something later',
            'You can estimate it by asking what waiting costs and who notices',
          ],
          why: 'The cost of delay is what waiting costs per week, and even without an exact amount you estimate it by asking what waiting costs and who notices. Money spent, build time and value divided by size are other things.',
        },
        {
          kind: 'order',
          q: 'With WSJF a team gives features relative scores, one column at a time, for example the value column. Put the steps for one such column in the right order.',
          items: [
            'Decide which item in the column is the smallest',
            'Give that smallest item a 1',
            'Score the other items in the column against it',
            'Add up the cost of delay and divide by the size',
          ],
          why: 'You need a measure first, the smallest item with a 1. Only then can you score the rest against it, and only when all columns are there do you add up and divide.',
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
          q: 'Maasveld wants to roll out a capacity check across the whole grid, estimated cost 1.2 million euros. Nobody knows whether applicants will use it. What is the wisest first step?',
          options: [
            'Build the whole thing in one go, then you get the best price',
            'Wait until the capacity check is cheaper and proven',
            'First one grid area, with a measurement that decides',
            'A one-year feasibility study for the whole portfolio',
          ],
          answer: 'First one grid area, with a measurement that decides',
          why: 'That is a minimum viable product: the smallest version with which you learn whether the idea holds, before you spend the whole amount.',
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
          q: 'For an epic the hypothesis was that 60% of applicants would check the status of their application online themselves. The first, smallest version (MVP) reaches 62%. What is the Epic Owner’s best advice to portfolio leadership?',
          options: [
            'Run another MVP until the figure is far above the hypothesis',
            'Stop, because the figure is close to the hypothesis',
            'Go on (persevere): the measurement supports the hypothesis',
            'Raise the hypothesis to 62%, so the MVP succeeds',
          ],
          answer: 'Go on (persevere): the measurement supports the hypothesis',
          why: 'The figure meets the hypothesis, so persevere. Another MVP costs time without changing the decision. Raising the hypothesis afterwards puts the figure ahead of the work.',
        },
        {
          q: 'There are nine epics in Analyzing, while the portfolio can carry out only three a year. Which measure helps best?',
          options: [
            'Hire more analysts so the nine are finished faster',
            'Leave the epics in Funnel until the annual round',
            'Set up a second Portfolio Kanban for the small epics',
            'A WIP limit on Analyzing; a new one once there is room',
          ],
          answer: 'A WIP limit on Analyzing; a new one once there is room',
          why: 'The limit prevents the portfolio from analysing more than it can carry out. More analysts moves the problem, and waiting for an annual round brings back the old waiting time.',
        },
        {
          q: 'A grid operator wants a capacity check on its application portal. It uses data from the substations, but that data arrives unreliably. Which epic must then go through the Portfolio Kanban first?',
          options: [
            'The business epic “Connecting in weeks”, to show the customer something quickly',
            'The enabler epic “One data layer for the grid”, which lays the base',
            'The business epic, with the data layer as a feature inside it',
            'Both at the same time, so the teams do not wait on one another',
          ],
          answer: 'The enabler epic “One data layer for the grid”, which lays the base',
          why: 'Without reliable data the capacity check keeps guessing. The enabler lays the technical base on which the business epic can land. Starting in parallel brings the waiting back.',
        },
        {
          q: 'After a WSJF session epic X scores 5.5 and epic Y 5.0. A Business Owner wants to choose X straight away. What is the wisest thing?',
          options: [
            'Treat it as a tie and work it out in euros per week',
            'Choose X, because a higher score is a higher priority',
            'Let the Business Owner choose, because it is the Business Owner’s epic',
            'Fill in the scores again until the difference grows',
          ],
          answer: 'Treat it as a tie and work it out in euros per week',
          why: 'The scores are ranks, not real numbers: 0.5 difference is noise. Cost of delay in euros per week makes the choice really comparable. Letting the Business Owner choose removes the justification the session was meant to give.',
        },
        {
          kind: 'all',
          q: 'What belongs in the Lean business case of an epic? Select all that apply.',
          options: [
            'A detailed design of the epic',
            'The problem the epic solves',
            'The names of the team members who will work on the epic',
            'The hypothesis and how you measure whether it holds',
            'What the initiative roughly costs',
          ],
          answers: [
            'The problem the epic solves',
            'The hypothesis and how you measure whether it holds',
            'What the initiative roughly costs',
          ],
          why: 'The business case is short: the problem, the hypothesis with the measurement and what it costs. A detailed design or the names of the team members do not belong in it.',
        },
        {
          kind: 'order',
          q: 'In SAFe, large initiatives (epics) move across a board of their own, the Portfolio Kanban. Put these columns of that board in the right order.',
          items: [
            'Funnel',
            'Reviewing',
            'Analyzing',
            'Implementing',
          ],
          why: 'Ideas come in at the Funnel, get a first look in Reviewing and are worked out in Analyzing. Only after that can the epic be carried out in Implementing.',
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
          q: 'A SAFe train gets a fixed budget for half a year. A director asks what stops this money being spent on all sorts of things. What is the best answer from a portfolio consultant?',
          options: [
            'Nothing: you knowingly take that risk with a fixed budget',
            'Fix the tasks for the whole half year in advance',
            'Rules, such as a threshold for large initiatives',
            'Have the finance department approve the budget week by week',
          ],
          answer: 'Rules, such as a threshold for large initiatives',
          why: 'SAFe calls those rules guardrails: they give teams room within limits, without a steering group for every decision.',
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
          q: 'The controller wants to go back to an annual project round, because then it is fixed in advance what Maasveld gets. The train Digitaal Net has now run two PIs on a Lean budget. What is the best response from a portfolio adviser?',
          options: [
            'Propose an annual round for epics above a million, free below it',
            'Go back to the project round, because certainty in advance weighs more',
            'Keep the controller out of the conversation until the results are in',
            'Show what the train delivers per PI and ask what the controller misses',
          ],
          answer: 'Show what the train delivers per PI and ask what the controller misses',
          close: 'Propose an annual round for epics above a million, free below it',
          why: 'First the question behind the wish: what certainty does the controller miss? The compromise can be good if the threshold is high enough, but it starts with the conversation, not with a rule.',
        },
        {
          q: 'In an organisation with SAFe every large initiative (epic) above 200,000 euros goes to portfolio leadership. A train’s epics usually cost 300,000 to 700,000 euros. What is the effect of that threshold?',
          options: [
            'The train itself decides on nearly all epics, so the guardrail does nothing',
            'Nearly every epic goes back to the portfolio leadership, as before',
            'The Business Owners get more influence on the order of features',
            'The train gets more budget because the oversight is stricter',
          ],
          answer: 'Nearly every epic goes back to the portfolio leadership, as before',
          why: 'A threshold below nearly every epic puts the decision back with the portfolio leadership, with the same waiting time as project funding. Too high would be the reverse: then the train gets a free hand.',
        },
        {
          q: 'A board member wants to spend the full 3.7 million of the half year on the current connection process, and look at new opportunities only “if we have time left”. Which guardrail is missing?',
          options: [
            'Investment horizons: money from exploring to retiring',
            'Capacity allocation: which share goes to which work',
            'Threshold: large initiatives go to the portfolio leadership',
            'Engagement: Business Owners at planning and demos',
          ],
          answer: 'Investment horizons: money from exploring to retiring',
          why: 'The horizons make sure money also goes to new opportunities, not only to what already runs. Whoever only makes the most of what exists gets overtaken. Capacity allocation is about types of work in the train, not about the choice between earning now and earning later.',
        },
        {
          q: 'For three PIs, 85% of a SAFe train’s capacity goes to new features and 5% to enablers, the work on the technical base. The data from the substations gets less and less reliable. Which change fixes the cause best?',
          options: [
            'More capacity to enablers, agreed with the Business Owners',
            'Add an extra team that focuses on the substation data',
            'Have the Business Owners give higher values to enablers',
            'Lower the threshold for large initiatives to 100,000 euros',
          ],
          answer: 'More capacity to enablers, agreed with the Business Owners',
          why: 'The problem is the allocation: too little capacity for the technical base. You solve that in the allocation. An extra team costs money and does not solve why the allocation is skewed.',
        },
        {
          kind: 'match',
          q: 'Match each term from Lean Portfolio Management with what it means.',
          pairs: [
            [
              'Operational value stream',
              'How Maasveld delivers to customers, from application to connection',
            ],
            [
              'Development value stream',
              'The train that builds the software for it',
            ],
            [
              'Lean Portfolio Management',
              'Agreements on where the money goes, how the work is steered and how oversight works',
            ],
          ],
          why: 'The operational value stream is how Maasveld delivers, the development value stream is the train that builds the software, and LPM is the whole of agreements on money, steering and oversight.',
        },
        {
          q: 'Three departments submit separate requests for money for the same value stream. Which way of working fits participatory budgeting?',
          options: [
            'Finance divides the money and then tells the departments',
            'The Business Owners, IT and finance divide the total over the value streams together',
            'The departments lobby the financial director separately for their own part',
            'The train itself decides how much budget it gets',
          ],
          answer: 'The Business Owners, IT and finance divide the total over the value streams together',
          why: 'In participatory budgeting the stakeholders sit in one conversation and divide the total together. Lobbying separately, finance alone or letting the train choose is the opposite.',
        },
        {
          kind: 'all',
          q: 'A Lean budget gives a train freedom within ground rules (guardrails). Which of these measures are such rules? Select all that apply.',
          options: [
            'An annual project round per idea',
            'Investment horizons',
            'An extra steering group per decision',
            'Capacity allocation',
            'A threshold for big initiatives',
          ],
          answers: [
            'Investment horizons',
            'Capacity allocation',
            'A threshold for big initiatives',
          ],
          why: 'The guardrails are investment horizons, capacity allocation, a threshold and involvement of the Business Owners. A project round or extra steering groups bring back the old procedure.',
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
          q: 'Maasveld has a supplier design a new type of smart medium-voltage station. Why can you not adjust that design every two weeks as easily as a piece of software?',
          options: [
            'Because the regulator has to approve every change',
            'Because suppliers do not want to work agile',
            'A change costs more the further the design has got',
            'Because a station has no users to give feedback',
          ],
          answer: 'A change costs more the further the design has got',
          why: 'Changing a drawing costs a few hours; changing a design that has been tested or installed costs much more. That is why hardware decides at fixed moments. The regulator plays a part in standards, but is not the reason changing gets more expensive.',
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
          q: 'The type test of the new station has passed. What happens at the gate that follows?',
          options: [
            'The software train starts a new PI of ten weeks',
            'Management chooses: go on, stop, hold or redo',
            'The supplier receives the order for the first series',
            'The team celebrates finishing the stage with the supplier',
          ],
          answer: 'Management chooses: go on, stop, hold or redo',
          why: 'A gate is a decision moment based on what exists. The order follows only after that decision, and a PI runs separately from the gates of the hardware.',
        },
        {
          q: 'A new substation with its controller is tested on the supplier’s own premises before it goes to the site. What is that test called?',
          options: [
            'SAT, the site acceptance test',
            'The type test on one specimen of the design',
            'FAT, the factory acceptance test',
            'The inspection of the station by the regulator',
          ],
          answer: 'FAT, the factory acceptance test',
          why: 'The FAT tests the delivered station in the factory, the SAT tests it on site. The type test is about the design, with one specimen, and an inspection by the regulator is a different track.',
        },
        {
          q: 'After two weeks in the design stage the Substation Data team wants to show something. What fits?',
          options: [
            'A fully deliverable station that can go straight into a neighbourhood',
            'Software on a test rig that imitates the controller',
            'The design file for the next gate',
            'An approved type test of the final design',
          ],
          answer: 'Software on a test rig that imitates the controller',
          why: 'In a hardware stage “done” is something to test or show. A deliverable station or a type test comes later, and a file does not show what the team learned.',
        },
        {
          q: 'After roll-out a fault turns up in the portal software and a fault in the design of the stations. Which is more expensive to repair, and why?',
          options: [
            'The software fault, because software is more complex than hardware',
            'The station fault, because a fitter has to go to the sites',
            'They cost the same, because the fault was the same',
            'The software fault, because iterations cost money',
          ],
          answer: 'The station fault, because a fitter has to go to the sites',
          why: 'Software is repaired with a new version in the next iteration. A fault in a station that already stands in the district needs a fitter at the sites.',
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
          why: 'The type test proves the design with one specimen, a wave is a part of the roll-out per grid area, and the cost of change rises with every step.',
        },
        {
          kind: 'all',
          q: 'The software for a new substation is built in PIs, while the substation itself goes through fixed gates. At which moments is the software tested together with the substation itself? Select all that apply.',
          options: [
            'The type test',
            'The design file for the next gate',
            'The FAT in the factory',
            'The wave released gate',
            'The SAT on site',
          ],
          answers: [
            'The type test',
            'The FAT in the factory',
            'The SAT on site',
          ],
          why: 'The train and the gates meet at the type test, the FAT and the SAT: the software then runs on the real station. A design file is paper and releasing a wave is a decision, nothing is tested there.',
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
          q: 'The switchgear for a new medium-voltage substation has a 16-week lead time. The team wants to keep its design open for three more iterations. What do you need to know first?',
          options: [
            'How many story points the team averages per iteration',
            'Which finish the supplier gives the switchgear',
            'On what date the first wave of the roll-out must start',
            'Who finally pays for the switchgear, asset management or IT',
          ],
          answer: 'On what date the first wave of the roll-out must start',
          why: 'With a long lead time you plan backwards from the fixed date. Then you know how much room is left to learn before the design has to be fixed.',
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
          q: 'The first wave of a rollout starts in week 46. Transport and installation take 4 weeks, the FAT 3 weeks, building the series 10 weeks, the transformer lead time 22 weeks and ordering 2 weeks. By which week must the design freeze be?',
          options: [
            'Week 27',
            'Week 7',
            'Week 5',
            'Week 15',
          ],
          answer: 'Week 5',
          why: '46 − 4 − 3 − 10 − 22 − 2 = 5. After week 5 the design of the transformer is fixed.',
        },
        {
          q: 'A train is working on a new medium-voltage substation. Which part do you put on the ART Planning Board, the whole train’s planning board, as a fixed milestone?',
          options: [
            'The controller’s software, which you update per PI',
            'The fitters’ schedule per neighbourhood, which follows per wave',
            'The manual for the fitters, which comes after the type test',
            'The switchgear, with a lead time of months',
          ],
          answer: 'The switchgear, with a lead time of months',
          why: 'A long-lead item determines the planning, so it belongs on the board as a milestone. Software, screens and manuals can keep changing or follow later.',
        },
        {
          q: 'Two communication modules both look suitable and the type test will show only in six weeks which is better. What do you do according to set-based design?',
          options: [
            'Choose one communication module now and fix the design on it',
            'Keep both open until the type test gives evidence',
            'Leave the choice to the supplier, who knows better',
            'Add an extra gate before you may test',
          ],
          answer: 'Keep both open until the type test gives evidence',
          why: 'Set-based design keeps options open until there is enough knowledge. An early guess has to be repaired afterwards, and an extra gate gives no knowledge.',
        },
        {
          q: 'The design of the switchgear in a new substation is fixed (design freeze). What happens to the software of the controller in that substation?',
          options: [
            'It is fixed too, so that nothing changes any more',
            'It keeps changing, as long as the interfaces hold',
            'It waits with development until after the roll-out',
            'It goes to the supplier, with no agreements about versions',
          ],
          answer: 'It keeps changing, as long as the interfaces hold',
          why: 'Only what takes long and the interfaces are fixed early. The inside of the software can change per PI as long as the interfaces hold.',
        },
        {
          q: 'The supplier says the transformer has a lead time of 18 weeks, “but that may still change”. What do you do with that lead time?',
          options: [
            'Ask for a confirmation, as lead times move with the market',
            'Keep last year’s lead time in the plan',
            'Leave the lead time out of the plan until the design is done',
            'Have the part made yourself to avoid the lead time',
          ],
          answer: 'Ask for a confirmation, as lead times move with the market',
          why: 'Lead times change with the market, so you always ask the supplier. An old figure or a lead time left out of the plan puts the roll-out date at risk.',
        },
        {
          kind: 'match',
          q: 'Match each term from backward planning with what it means.',
          pairs: [
            [
              'Long-lead item',
              'A part with such a long lead time that it decides the plan',
            ],
            [
              'Design freeze',
              'The last moment to fix the design of that part',
            ],
            [
              'Engineering change',
              'The formal change procedure after the design freeze',
            ],
          ],
          why: 'A long-lead item decides the plan, the design freeze is the last moment to fix the design, and after that every change goes through a formal engineering change.',
        },
        {
          kind: 'all',
          q: 'When designing a new medium-voltage substation you fix some things early, even though much stays open. Which things? Select all that apply.',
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
          why: 'Dimensions, connection points and the message format are interfaces and are fixed early. The software inside the controller and the screen layout can keep changing per PI.',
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
          q: 'The controller’s software is renewed every two weeks, but the first pilot station will stand only in week 22. How do you test the software as a system until then?',
          options: [
            'Wait until the pilot station stands, then test',
            'Run the real controller against a simulated station',
            'With a review of the code, without running the controller',
            'At another grid operator, on an existing station',
          ],
          answer: 'Run the real controller against a simulated station',
          why: 'With a simulator, such as hardware-in-the-loop, you can test every iteration as a system, even when there is no station yet.',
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
          q: 'You are the Release Train Engineer. Two teams want to merge their parts only in iteration 4, because each interim connection on the simulator costs a day. What do you advise?',
          options: [
            'Merge every iteration on the simulator, with the System Demo',
            'Merge in iteration 4, so you test the whole only once',
            'Each team shows its own part; merging follows at the pilot',
            'An extra physical round in iteration 4, so it is really tested',
          ],
          answer: 'Merge every iteration on the simulator, with the System Demo',
          why: 'A day per iteration is little next to a mistake that turns up only in iteration 4, when there is no time left to repair it: the bigger the batch, the later you see mistakes. Testing once looks cheaper, but pushes the risk to the end of the PI, and a physical round costs a station.',
        },
        {
          kind: 'best',
          q: 'Maasveld can have one extra pilot station built or a station simulator for the System Team. The biggest worry is that the link between controller and platform is only tried at the type test. What is the best choice?',
          options: [
            'The pilot station, because it shows the real heat and the real grid',
            'The simulator, because it finds faults in the link every iteration',
            'Let both wait until the type test gives more clarity',
            'The pilot station, because a simulator proves nothing anyway',
          ],
          answer: 'The simulator, because it finds faults in the link every iteration',
          close: 'The pilot station, because it shows the real heat and the real grid',
          why: 'The link is software against software: the simulator finds faults in it every iteration. If the biggest worry were heat or behaviour on the grid, the pilot station would win, because only a physical station shows that.',
        },
        {
          q: 'You are the Release Train Engineer. PI 2 lasts ten weeks, but the pilot substation is only there in week 22, two weeks after it ends. So the train plans PI 3 without the pilot’s result. What is a sensible change?',
          options: [
            'Move the pilot forward, even if the station is not ready then',
            'Skip Inspect and Adapt of PI 2 until the pilot is there',
            'Extend PI 2 by two weeks, so that it ends with the pilot station',
            'Insert an extra PI of two weeks for the pilot',
          ],
          answer: 'Extend PI 2 by two weeks, so that it ends with the pilot station',
          why: 'A PI lasts 8 to 12 weeks, so extending PI 2 from 10 to 12 weeks is possible: then Inspect and Adapt sees the real station and the train plans PI 3 with what the pilot taught. A PI of two weeks does not fit in that range, and skipping Inspect and Adapt removes the learning.',
        },
        {
          q: 'A colleague wants to scrap the simulator because the physical rounds show everything anyway. Which mistake does only a physical round find, and no simulator?',
          options: [
            'A deviating message format between controller and platform',
            'A wrong order of the messages to the platform',
            'Too much heat in the cabinet at full load',
            'A mistake in the control-room screens',
          ],
          answer: 'Too much heat in the cabinet at full load',
          why: 'Heat, moisture and behaviour on the real grid need a physical station. Message formats, order of messages and screens are software against software, and a simulator finds those every iteration.',
        },
        {
          q: 'A project manager wants to have a physical station built every week to integrate as often as possible. What is the objection?',
          options: [
            'You prefer to integrate software daily, so the station is superfluous',
            'A station makes the software slower in the test',
            'Each round costs money and time; integrate as often as is sensible',
            'The regulator allows at most one pilot station per year',
          ],
          answer: 'Each round costs money and time; integrate as often as is sensible',
          why: 'Integrating more often finds faults sooner, but each physical round costs a station and time. It is about the economic trade-off, not about as often as possible.',
        },
        {
          kind: 'match',
          q: 'Match each term from virtual integration with what it means.',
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
          why: 'Virtual integration is testing with models, a digital twin is such a model of the station, and with hardware-in-the-loop the real controller runs against that model.',
        },
        {
          kind: 'all',
          q: 'Which statements about integrating hardware and software are correct? Select all that apply.',
          options: [
            'A station simulator takes weeks of work from the System Team',
            'A simulator makes the physical rounds superfluous',
            'The bigger the batch, the later you see faults',
            'An extra physical round costs an extra station',
            'Integrating at the end of the project is cheapest',
          ],
          answers: [
            'A station simulator takes weeks of work from the System Team',
            'The bigger the batch, the later you see faults',
            'An extra physical round costs an extra station',
          ],
          why: 'A simulator costs work, an extra round costs a station and a bigger batch shows faults later. A simulator does not replace the physical rounds, and integration at the end is exactly the big pitfall.',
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
          q: 'Maasveld decides at gate 3 on the order for 200 stations. The checklist counts 36 documents; the demos of the iterations are not discussed. What is missing first at this gate?',
          options: [
            'A second gate, so that decisions are taken more often',
            'Even more documents, so that the deciders do not miss anything',
            'Evidence from tests and demos, such as which risks are still open',
            'An extra signature of the supplier',
          ],
          answer: 'Evidence from tests and demos, such as which risks are still open',
          why: 'A gate has to show what has been proven. Documents mainly show that work was done on a file, and a second gate or a signature does not change that.',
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
          q: 'At the on-site test of the first pilot station (SAT) everything passes except for one firmware defect. Fixing it takes two weeks, but the series must be ordered now to make the first rollout wave in week 40. What is the best decision at this gate?',
          options: [
            'A conditional go: order the series, with the fix shown before wave 1',
            'Hold the gate until the firmware mistake is repaired and the SAT is redone',
            'Scrap wave 1 and redesign the roll-out',
            'Go ahead and fix the defect later in a PI',
          ],
          answer: 'A conditional go: order the series, with the fix shown before wave 1',
          close: 'Hold the gate until the firmware mistake is repaired and the SAT is redone',
          why: 'Firmware can still be loaded after the order, so the conditional go keeps the series on schedule and still asks for evidence before wave 1. If the mistake were in the hardware or touched safety, holding would win: that cannot be repaired after the order.',
        },
        {
          q: 'A steering group asks at every gate only whether the design file is complete, while the teams have been working in PIs for a year. What does that say about the approach?',
          options: [
            'A pure hybrid: the gates stay and the teams work agile',
            'Water-Scrum-Fall: what the teams learn does not reach the decision',
            'Pure agile, because the teams do work in PIs',
            'A Solution Train, because a steering group sits above the whole train',
          ],
          answer: 'Water-Scrum-Fall: what the teams learn does not reach the decision',
          why: 'Agile in the middle and a gate on documents is exactly Water-Scrum-Fall. In a real hybrid the gate decides on evidence from the iterations.',
        },
        {
          q: 'A manager also wants to introduce gates for the Connection Portal, “to be safe”. The portal is pure software that can be adjusted every iteration. What is your reaction?',
          options: [
            'Agreed, gates cost little and give the board something to hold on to',
            'Introduce gates, but with fewer documents than for the station',
            'Ask which irreversible decision a gate there would take',
            'Introduce a gate per PI, so that they coincide with the rhythm',
          ],
          answer: 'Ask which irreversible decision a gate there would take',
          why: 'A gate is for expensive, irreversible decisions. If it takes none, it is superfluous and costs time. Fewer documents or a gate per PI leaves that problem in place.',
        },
        {
          kind: 'best',
          q: 'New substations are rolled out in waves. The Business Owners want to plan wave 3, thirty weeks ahead, in detail now to be sure. The train plans ten weeks at a time. What is the best response?',
          options: [
            'Plan wave 3 in detail to the day now and update per PI',
            'Fix wave 3 as a milestone with criteria, detail follows per PI',
            'Plan it when wave 2 is finished, otherwise it is mostly guesswork',
            'Outsource wave 3 to the supplier with a fixed date',
          ],
          answer: 'Fix wave 3 as a milestone with criteria, detail follows per PI',
          close: 'Plan wave 3 in detail to the day now and update per PI',
          why: 'Rolling wave planning gives certainty about what is fixed, the milestone and the criteria, and lets the detail follow. Planning in detail now can work if the roll-out is predictable, but thirty weeks ahead it stays false certainty.',
        },
        {
          kind: 'match',
          q: 'At a gate, management decides whether a project may go on. Match each term about such a gate to what goes with it.',
          pairs: [
            [
              'Gate on documents',
              'The measure is the percentage of documents that is ready',
            ],
            [
              'Gate on evidence',
              'The measure is the number of removed risks',
            ],
            [
              'Source of the evidence',
              'The demos of the iterations',
            ],
          ],
          why: 'A gate on documents measures how much is ready, a gate on evidence measures the removed risks, and that evidence comes from the demos of the iterations.',
        },
        {
          kind: 'all',
          q: 'In a hybrid project the teams work agile and the gates stay. A good gate measures evidence. Which measures belong to that? Select all that apply.',
          options: [
            'The percentage of completed documents',
            'Removed risks',
            'The number of hours spent on the file',
            'Passed tests',
            'Reactions of the control room',
          ],
          answers: [
            'Removed risks',
            'Passed tests',
            'Reactions of the control room',
          ],
          why: 'A good gate measures evidence: removed risks, passed tests and reactions of the control room. The percentage of documents or the hours spent on the file say nothing about the design.',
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
          q: 'Three Scrum teams at Maasveld build the application portal together: Connection Portal, Connection Process and Interfaces. Merging their work goes wrong every time. What is the lightest change that does something about it?',
          options: [
            'A train with an RTE, Business Owners and a portfolio layer above the teams',
            'Dissolve the three teams and form one big team',
            'Let every team choose its own sprint length',
            'A small team that makes sure every sprint produces one working whole',
          ],
          answer: 'A small team that makes sure every sprint produces one working whole',
          why: 'The problem is merging, and a small integration team is meant for that, as in Nexus. A whole train is too heavy for three teams, and separate sprint lengths make merging even harder.',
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
          q: 'Several Scrum teams build one product together. Which approach adds a small integration team that guards one working whole every sprint?',
          options: [
            'LeSS',
            'Nexus',
            'SAFe',
            'The Spotify model',
          ],
          answer: 'Nexus',
          why: 'The Nexus Integration Team is the core of Nexus. LeSS adds nothing but leaves out, SAFe adds a train and layers, and the Spotify model is a description.',
        },
        {
          q: 'What belongs to LeSS for three teams that build one product together?',
          hint: 'LeSS starts from ordinary Scrum for one team. Ask what should change when three teams join.',
          options: [
            'An integration team that guards one working whole per sprint',
            'A train with an RTE who coaches the teams',
            'Three Product Owners with a sprint of their own per team',
            'One Product Owner, one backlog and one sprint for the three',
          ],
          answer: 'One Product Owner, one backlog and one sprint for the three',
          why: 'LeSS scales up by leaving out: one of everything. An integration team is the mark of Nexus, and an RTE with a train belongs to SAFe.',
        },
        {
          q: 'A director calls the “Spotify model” a framework Maasveld can introduce. What is wrong with that?',
          options: [
            'It is a description of Spotify from 2012, not a framework',
            'It is meant for companies that build apps, not for grid operators',
            'It is a Nexus variant with other names',
            'It may not be used without a licence from Spotify',
          ],
          answer: 'It is a description of Spotify from 2012, not a framework',
          why: 'The article described how Spotify worked at that moment and was not meant as a framework to copy. So the problem is not the industry, and there is no Nexus variant or licence.',
        },
        {
          q: 'For eight teams Maasveld wants fixed roles above the teams, a joint planning with the Business Owners every ten weeks, and software that keeps pace with the gates of the hardware. Which approach supplies that structure?',
          options: [
            'SAFe, with the train and the layers above it',
            'Nexus, because that is the lightest approach',
            'One Nexus per three teams, side by side',
            'The Spotify model, because it suits many teams',
          ],
          answer: 'SAFe, with the train and the layers above it',
          why: 'SAFe supplies the train, the roles above the teams and the fixed rhythm with the Business Owners. Nexus fits the number of teams, but adds only an integration team; one Nexus per three teams leaves the dependencies between the groups in place, and the Spotify model is not a framework.',
        },
        {
          kind: 'all',
          q: 'Which things belong to Nexus? Select all that apply.',
          options: [
            'An RTE with Business Owners above the teams',
            'The Nexus Integration Team',
            'A train with a fixed rhythm of PI Planning',
            'One Product Owner and one backlog for the teams',
            'A portfolio layer above the teams',
          ],
          answers: [
            'The Nexus Integration Team',
            'One Product Owner and one backlog for the teams',
          ],
          why: 'Nexus adds the Nexus Integration Team and keeps one Product Owner and one backlog. The RTE with Business Owners, PI Planning and the portfolio layer belong to SAFe.',
        },
        {
          kind: 'match',
          q: 'Match each approach with what marks it.',
          pairs: [
            [
              'Nexus',
              'A team that guards the merging of the work',
            ],
            [
              'LeSS',
              'Adding nothing but leaving out: one of everything',
            ],
            [
              'SAFe',
              'A train with roles and layers above the teams',
            ],
            [
              'Spotify model',
              'A description from 2012, not a framework',
            ],
          ],
          why: 'Nexus adds a team for the merging, LeSS leaves out, SAFe gives the train with layers, and the Spotify model is a description.',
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
            'Nexus keeps the teams more separate and adds events. In Cross-Team Refinement the teams refine the work together and look for dependencies before they turn up in the sprint. Nexus Sprint Planning aligns the work. In the Nexus Daily Scrum representatives look at the integrated result.\n\nOne Nexus Sprint Review shows the whole instead of three separate pieces.',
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
          q: 'Three teams build one product together with LeSS. After the sprint a function turns out to be stuck in the handover between two teams. Each team has already held its own retrospective. Where do you discuss this?',
          options: [
            'In the Overall Retrospective, after the team retrospectives',
            'In the retrospective of the team where it went wrong',
            'In Sprint Planning Two of the two teams together',
            'In the Sprint Review, with the stakeholders present',
          ],
          answer: 'In the Overall Retrospective, after the team retrospectives',
          why: 'The Overall Retrospective follows the team retrospectives and is meant for problems between the teams. A team retrospective sees only one side of the handover, and Sprint Planning Two is about how one team does its work.',
        },
        {
          q: 'In LeSS the three teams begin the sprint. What happens in Sprint Planning One?',
          options: [
            'Each team plans its own work without the other teams',
            'The Product Owner divides the work without consulting teams',
            'Representatives choose with the Product Owner what each team does',
            'The three teams hold a retrospective on the previous sprint together',
          ],
          answer: 'Representatives choose with the Product Owner what each team does',
          why: 'In Sprint Planning One representatives of the teams choose together with the Product Owner which items each team takes. The how follows in Sprint Planning Two, per team.',
        },
        {
          q: 'All three teams say their part is done, but the whole does not work. Who in Nexus makes sure there is a working whole every sprint?',
          options: [
            'The Nexus Integration Team, with the Integrated Increment as its goal',
            'The Product Owner, who decides the order of the backlog',
            'The teams separately, with a Scrum Master and a backlog of their own too',
            'The Area Product Owner of the part that does not work',
          ],
          answer: 'The Nexus Integration Team, with the Integrated Increment as its goal',
          why: 'The Nexus Integration Team is responsible for one working whole per sprint. The Product Owner orders the work but does not guard the integration alone, teams that each finish their own part are the very problem, and an Area Product Owner belongs to LeSS Huge.',
        },
        {
          q: 'The wish “Applicant sees the build status of the connection” runs past Interfaces, Connection Process and Connection Portal and gets stuck in the handover. What solves that most directly?',
          options: [
            'More consultation between the three teams in a weekly session',
            'A feature team that builds the wish from start to finish',
            'A third Scrum Master who guards the handovers',
            'A longer sprint, so that there is more time for the handover',
          ],
          answer: 'A feature team that builds the wish from start to finish',
          why: 'A feature team removes the handovers instead of managing them better. More consultation and an extra Scrum Master leave the dependency in place.',
        },
        {
          kind: 'match',
          q: 'Match each Nexus event with what it does.',
          pairs: [
            [
              'Cross-Team Refinement',
              'The teams refine the work together and look for dependencies',
            ],
            [
              'Nexus Sprint Planning',
              'The work of the teams is aligned',
            ],
            [
              'Nexus Daily Scrum',
              'Representatives look at the integrated result',
            ],
          ],
          why: 'Cross-Team Refinement looks for dependencies beforehand, Nexus Sprint Planning aligns the work and in the Nexus Daily Scrum representatives look at the integrated result.',
        },
        {
          kind: 'all',
          q: 'What changes when you replace component teams with feature teams? Select all that apply.',
          options: [
            'An extra layer of managers appears above the teams',
            'There are fewer handovers between the teams',
            'Specialists spread out over the teams',
            'A team builds a customer wish from start to finish',
            'The teams get their own Product Owners and backlogs',
          ],
          answers: [
            'There are fewer handovers between the teams',
            'Specialists spread out over the teams',
            'A team builds a customer wish from start to finish',
          ],
          why: 'A feature team builds the wish through all layers, so there are fewer handovers. The price is that specialists spread out. Own Product Owners or a layer of managers are not part of it.',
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
          q: 'In a SAFe train almost every request goes through the one team that builds the interfaces, so a lot of consultation is needed. What tackles the cause rather than the effect?',
          options: [
            'An extra weekly meeting between the teams and that one team',
            'A second RTE who guards the dependencies',
            'Let the teams that need the links build them',
            'A bigger board to stick the dependencies on',
          ],
          answer: 'Let the teams that need the links build them',
          why: 'Fewer dependencies tackles the cause. Consultation, an RTE and a board make the dependency more visible or manageable, but the waiting stays.',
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
          q: 'The team that builds all the interfaces is a bottleneck for the other teams. The Product Owners want to keep those specialists together for quality. What is the best first step against the bottleneck?',
          options: [
            'A trial: one team builds its own interface itself',
            'An extra planning board with the interfaces on it',
            'Spread the specialists over the teams and disband their team',
            'Add a SAFe layer that coordinates the interfaces',
          ],
          answer: 'A trial: one team builds its own interface itself',
          close: 'Spread the specialists over the teams and disband their team',
          why: 'A trial lowers the dependency and shows what the specialism costs. Dissolving at once can work if the proof is already there, but it scatters the specialists before you know whether it works.',
        },
        {
          q: 'Three departments of a grid operator each build a part of a system and rarely talk to each other. What does Conway’s law predict for that system?',
          options: [
            'A seamless whole, because the departments deliver on the same date',
            'Fewer seams, because departments with their own work do not block one another',
            'Seams at the borders between the departments, because there is little consultation there',
            'Nothing to predict, because the law is about code',
          ],
          answer: 'Seams at the borders between the departments, because there is little consultation there',
          why: 'Conway ties the system to the communication structure: where departments talk little, a seam appears. The law is about organisations, not only about code.',
        },
        {
          q: 'A client wants to introduce squads and chapters and points to the Spotify article. Which lesson from the article and the criticism of Jeremiah Lee (2020) do you take along as an adviser?',
          options: [
            'Squads of eight people are too small to deliver anything',
            'Chapters work better without a line manager and without a chapter lead',
            'It was a snapshot, and at Spotify itself more ideal than daily practice',
            'Guilds must be compulsory and have a fixed agenda to succeed',
          ],
          answer: 'It was a snapshot, and at Spotify itself more ideal than daily practice',
          why: 'The article called itself a snapshot, and according to Lee the model was more ideal than practice at Spotify itself too. They say nothing about the size of squads or compulsory guilds.',
        },
        {
          q: 'In SAFe the planning shows which team is waiting for which team. A colleague says that is why you no longer need to reduce those dependencies (descaling). What is the strongest counter-argument?',
          options: [
            'Making visible does not remove the waiting, reducing does',
            'SAFe does not allow descaling, so it fits nowhere in it',
            'Descaling is cheaper, so better than coordinating',
            'Making visible takes too much time in PI Planning',
          ],
          answer: 'Making visible does not remove the waiting, reducing does',
          why: 'Coordinating makes dependencies manageable, but the team still waits. Descaling is not always better: it costs specialism, and SAFe does not rule it out.',
        },
        {
          kind: 'order',
          q: 'A train wants its teams to have to wait for each other less (descaling). Put the steps in the right order.',
          items: [
            'Find the dependencies',
            'Reduce them',
            'Coordinate what remains',
            'Adjust',
          ],
          why: 'You must see what is dependent, then you remove what you can, then you arrange what stays, and finally you adjust.',
        },
        {
          kind: 'all',
          q: 'Which statements about the Spotify article of 2012 hold up? Select all that apply.',
          options: [
            'Squads must consist of eight people',
            'The 2012 article described a snapshot',
            'Chapters are craft groups within a tribe',
            'The line manager of a squad sits outside the chapter',
            'Guilds are voluntary communities',
          ],
          answers: [
            'The 2012 article described a snapshot',
            'Chapters are craft groups within a tribe',
            'Guilds are voluntary communities',
          ],
          why: 'The article described the way of working of that moment, with chapters as craft groups and guilds as voluntary communities. A fixed squad size or a line manager outside the chapter is not part of it.',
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
          q: 'An agile coach says in the steering group of Maasveld: “SAFe is just waterfall in an agile coat.” What is the best reaction of an adviser?',
          options: [
            'Agree with him: SAFe is not a good idea',
            'Ask where he sees that, and check it yourself',
            'Contradict him: SAFe works if you do it right',
            'Leave the subject until the next steering group',
          ],
          answer: 'Ask where he sees that, and check it yourself',
          why: 'The criticism has real points, but whether they apply depends on how SAFe was introduced. Look for the evidence in the organisation itself.',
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
          q: 'The training firm Maasveld hired also advises on whether SAFe works. Which criticism of SAFe fits best here?',
          options: [
            'It is a heavy framework with many extra roles above the teams',
            'The seller of the framework is also the judge of its results',
            'PI Planning becomes a mini waterfall when the plan is treated as a promise',
            'It is introduced from above, against self-management',
          ],
          answer: 'The seller of the framework is also the judge of its results',
          why: 'Whoever sells the framework and also judges whether it works has a stake: that is the conflict of interest critics name. The other points are about size, planning and introduction from above.',
        },
        {
          q: 'The agile coach says the evidence for SAFe convinces, because most published experiences are positive. What is missing in that argument?',
          options: [
            'That most published experiences are about software, not about hardware',
            'That a literature review cannot support anything',
            'That part of the positive sources comes from SAFe parties themselves',
            'That the experiences are too old to still apply',
          ],
          answer: 'That part of the positive sources comes from SAFe parties themselves',
          why: 'In the 2018 review part of the sources came from SAFe parties themselves, and whoever sells it is not an independent source. That makes the evidence thin, not worthless.',
        },
        {
          kind: 'best',
          q: 'After a year the steering group of Maasveld sees little improvement. The agile coach wants to stop SAFe, the RTE wants to continue. What is the best next step for an adviser?',
          options: [
            'Check which part solves a real problem and which part is only form',
            'Ask for a decision now, otherwise the organisation keeps drifting for months',
            'Let the coach prove that SAFe does not work in his practice',
            'Let the RTE explain why it works in his eyes',
          ],
          answer: 'Check which part solves a real problem and which part is only form',
          close: 'Ask for a decision now, otherwise the organisation keeps drifting for months',
          why: 'Both sides have a point, and observation shows where. A decision now can be necessary if the costs rise, but without that observation you choose on opinions.',
        },
        {
          q: 'At Maasveld the boards, events and titles are there, but the plan never changes through what teams learn. What do you call that, and what do you ask first?',
          options: [
            'Cargo cult; what in the last PI changed the plan',
            'Water-Scrum-Fall; what the gate criteria are',
            'Descaling; how many dependencies are left',
            'Agile Industrial Complex; who sold the training',
          ],
          answer: 'Cargo cult; what in the last PI changed the plan',
          why: 'The forms were copied without the mechanism: a cargo cult. Asking whether the plan changes on what was learned tests the mechanism. The other terms are about gates, dependencies and authority.',
        },
        {
          q: 'Even someone critical of SAFe can see when a fixed rhythm and joint planning help. When do they help most?',
          options: [
            'With a small team that builds software without suppliers',
            'With an organisation that wants to keep managers out of the work',
            'With teams that choose for themselves when to plan together',
            'With many teams with hardware, regulation and suppliers',
          ],
          answer: 'With many teams with hardware, regulation and suppliers',
          why: 'In large organisations with many dependencies a fixed rhythm with joint planning helps. A small software team does not need that structure, and SAFe keeps managers in the picture.',
        },
        {
          kind: 'match',
          q: 'SAFe has been criticised and it has been studied. Match each source to what it showed.',
          pairs: [
            [
              'Ken Schwaber',
              'A blog from 2013: “unSAFe at any speed”',
            ],
            [
              'Martin Fowler',
              'A warning about the Agile Industrial Complex (2018)',
            ],
            [
              'Putta, Paasivaara and Lassenius',
              'A literature review from 2018 with thin evidence',
            ],
          ],
          why: 'Schwaber wrote the blog “unSAFe at any speed”, Fowler warned in 2018 about the Agile Industrial Complex, and Putta and colleagues found mostly experience reports in 2018, partly from SAFe parties.',
        },
        {
          kind: 'all',
          q: 'You want to know whether an organisation has copied only the forms of agile, without making them work (cargo cult). Which questions help with that? Select all that apply.',
          options: [
            'How many boards hang in the team room?',
            'Do the teams come to their plan themselves?',
            'Is something working integrated and shown per iteration?',
            'How many people hold a certificate?',
            'Does the plan change when something is learned?',
            'Which titles are on the business cards?',
          ],
          answers: [
            'Do the teams come to their plan themselves?',
            'Is something working integrated and shown per iteration?',
            'Does the plan change when something is learned?',
          ],
          why: 'A cargo cult copies the form, so counting boards, certificates or titles tests nothing. The mechanism shows in own plans, integrated work and a plan that changes through what is learned.',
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
