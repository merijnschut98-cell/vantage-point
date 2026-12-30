// pm.agile (English): Agile and Scrum: the agile mindset and manifesto, Scrum roles, events and artefacts, backlog and estimating, Kanban and flow.
export default {
  lessons: [
    {
      id: 'pm.agile.whyagile',
      gist: 'Agile works in short rounds that each deliver something that works, so users react early and the plan is adjusted, not only at the end.',
      title: 'What agile is, and why it exists',
      pre: [
        {
          q: 'A department has an app built that lets technicians report breakdowns. With which approach does the department first find out whether the app fits their work?',
          options: [
            'Collecting the wishes of all technicians first, then building the app in one go',
            'Reading a monthly progress report from IT and adjusting on that',
            'Having the app finished, then testing it thoroughly just before go-live',
            'A small working piece every few weeks, adjusted to what the users say',
          ],
          answer: 'A small working piece every few weeks, adjusted to what the users say',
          why: 'That is the core idea of agile: short cycles, each ending with something users can actually try. A wish list or a report does not show how the app does in the work, and a test at the end comes late.',
        },
      ],
      parts: [
        {
          id: 'waterfall',
          title: 'Waterfall: everything up front',
          teach: [
            'The classic way to build software is called the waterfall approach: phases one after another, like water falling from step to step. First all the requirements on paper, then design, build, test and deliver.\n\nThat works when you know exactly what you want up front. With software, users often only know when they see something. Then you find out after months that you built the wrong thing, and changing it is expensive.',
          ],
          why: [
            'A plan made up front is only right if the requirements are right. Users only know what they want when they see something, so mistakes surface late. Then changing is expensive.',
          ],
          simpler: [
            'Think of knitting a sweater from the pattern without ever trying it on. Only when the sweater is finished do you put it on and find the sleeves far too long. Now almost everything has to be unravelled.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'rounds',
          title: 'Short rounds and feedback',
          model: { id: 'pm.agile.whyagile.rounds', after: 0 },
          teach: [
            'Agile is an umbrella term for ways of working that do this differently. You work in short rounds of one to four weeks, called iterations. Each iteration delivers a small piece that really works.\n\nUsers try it, react, and the team adjusts the plan. That cycle of making, showing and adjusting is a feedback loop. The shorter the loop, the less work you throw away when you misunderstood something.',
          ],
          why: [
            'Each round ends with something users can really try. So a misunderstanding shows up after weeks instead of months, and you throw away little work.',
          ],
          simpler: [
            'Think of a cook tasting the soup while it simmers. Too salty? Add water and carry on. Tasting only after serving means the whole pot goes down the sink.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'manifesto',
          title: 'The Agile Manifesto',
          teach: [
            'The word comes from the Agile Manifesto: a short text that seventeen software developers wrote in February 2001 at Snowbird, Utah. It holds four values:\n\nindividuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.\n\nThe closing line is often forgotten: there is value in the items on the right, but they value the items on the left more.',
          ],
          why: [
            'When two good things collide, the team still has to choose. The manifesto says in advance what to pick: what stands on the left, without throwing away the right. So not every choice has to be fought over again.',
          ],
          simpler: [
            'Think of a house rule that eating together comes before watching television. Television is not banned. But when the evening gets tight, everyone knows at once what takes priority and nobody has to argue.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'lean',
          title: 'The link with Lean',
          model: { id: 'pm.agile.whyagile.lean', after: 0 },
          teach: [
            'As a Lean consultant, this will feel familiar. An iteration resembles Deming’s PDCA cycle (Plan-Do-Check-Act): try something small, see what it does, adjust. And showing working software resembles going to the gemba, the place where the work happens, instead of talking about the work.\n\nOne difference: in a factory you make the same product a thousand times. A software team makes something new each time. That is why agile relies less on standard work and more on learning fast.',
          ],
          why: [
            'An iteration and the PDCA cycle run the same way: try small, see what it does, adjust. The difference is in the work. A factory keeps making the same product, a software team makes something new each time.',
          ],
          simpler: [
            'Think of the navigation system in a car. It keeps checking where you are driving and adjusts the route. A paper route you follow blindly to the end. On unfamiliar roads, adjusting along the way is the normal way to drive.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'plan',
          title: 'Agile is not planless',
          teach: [
            'What you hear in practice: “We do agile, so we don’t need to plan.” That is not what it says. Agile teams plan often, just in small pieces, and they change the plan when they learn something.\n\nA sharp question in a project: “When does the first user see something working, and what do we do with their reaction?” If the answer is “in six months”, the team is in practice working as a waterfall, whatever it says.',
          ],
          why: [
            'A plan in small pieces keeps looking at what the team has just learned. A big plan made up front leaves that knowledge unused, because nobody adjusts it any more.',
          ],
          simpler: [
            'Think of the weather forecast. Nobody says: the weather is unpredictable, so we make no forecast. The forecast is updated again and again with new measurements. That is how agile planning should work too.',
          ],
          example: {
            kind: 'worked',
            text: 'A metalworking company wants a screen where operators pick a cause for every stop on line 3. Two ways.\n\nWaterfall: 3 months gathering requirements, 4 months building, 1 month testing. After 8 months, about 34 weeks, the operators see it for the first time. They find the list of 40 causes too long; changing it takes another 2 months.\n\nAgile, with 2-week iterations: after week 2 a simple screen with 8 causes on one line. Operators immediately say they want to use it with gloves on, so bigger buttons in iteration 2. In 34 weeks there are 34 / 2 = 17 iterations, so 17 chances to adjust instead of one.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear on the floor: “IT is doing it agile, so in a year nothing will be finished, but it will keep changing.”',
      recall: [
        {
          q: 'A project runs 33 weeks. The first 6 weeks go to setting up, with nothing for users to try. Then the team works in iterations of 3 weeks, each ending in a working piece. How many working pieces do users get to try?',
          options: [
            '27',
            '8',
            '9',
            '11',
          ],
          answer: '9',
          why: '33 − 6 = 27 weeks of iterations, and 27 / 3 = 9. Each of those 9, the first one included, is a chance to adjust to what users say.',
        },
        {
          q: 'The Agile Manifesto from 2001 says what agile teams value more: “this over that”. Which of these sentences is really in it?',
          options: [
            'Following a plan over responding to change',
            'Comprehensive documentation over working software',
            'Working software over comprehensive documentation',
            'Processes and tools over individuals and interactions',
          ],
          answer: 'Working software over comprehensive documentation',
          why: 'A thick document can be correct while the software does not do what users need. With something that works you see that straight away. Documentation is still allowed, but does not come first. The other options turn the values of the Manifesto around.',
        },
        {
          lintOk: 'Clashing with a fixed budget is a common mix-up between waterfall and agile; the lesson names learning too late.',
          q: 'A company has software made by the waterfall approach: fixed phases one after the other, from all requirements on paper to delivery. What is the biggest risk of that approach?',
          options: [
            'You learn late that it is the wrong thing, when change is costly',
            'Users see working pieces too early and their comments slow the team down',
            'It needs far more testing than other approaches, so it costs more',
            'It cannot be combined with a fixed budget or a fixed end date',
          ],
          answer: 'You learn late that it is the wrong thing, when change is costly',
          why: 'Users often only know what they want when they see something. In a waterfall they see it at the end. By then everything has been built, and a different choice costs a lot of work.',
        },
        {
          lintOk: '5S is a real Lean idea every Lean consultant knows, also repeated on a schedule; it is not a short learning loop.',
          q: 'An agile team builds software in short rounds, iterations. After each round it shows users something that works. Which idea from Lean does such a round resemble most?',
          options: [
            'A 5S audit: sorting and tidying the workplace',
            'Takt time: producing at the pace of demand',
            'The PDCA cycle: try small, check, adjust',
            'An annual budget with quarterly reviews',
          ],
          answer: 'The PDCA cycle: try small, check, adjust',
          why: 'Both are short learning loops: you test an idea for real and adjust to what you see. Takt time also gives a fixed rhythm, but there is no test in it.',
        },
        {
          kind: 'all',
          q: 'A software team says: “We work agile, so we have no plan. In six months you will see what we made.” What do you answer? Select all that apply.',
          options: [
            '“Then make one plan for the full six months and stick to it”',
            '“Agile teams plan often, in fact, but in small pieces”',
            '“Showing nothing for six months does not fit agile”',
            '“Change your plan when you learn something from the users”',
            '“When can the first user try something out?”',
          ],
          answers: [
            '“Agile teams plan often, in fact, but in small pieces”',
            '“Showing nothing for six months does not fit agile”',
            '“Change your plan when you learn something from the users”',
            '“When can the first user try something out?”',
          ],
          why: 'Agile teams do plan, but the plan moves with what they learn. For that a user has to get hold of something early. If that takes six months, the team works as a waterfall: everything in one go, and hearing only at the end whether it is right.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A plant has planning software made the waterfall way: a phase starts only when the previous one is finished. In what order does this happen?',
          items: [
            'The planners write down what the program has to do',
            'A designer draws the screens that go with it',
            'Programmers build the screens that were drawn',
            'Testers look for faults in what was built',
            'The planners start working with the tested program',
          ],
          why: 'Each phase works with what the previous one delivers: no design without requirements, nothing to build without a design, nothing to test without built screens. So the planners only work with it at the end. A mistake in the first step is expensive by then.',
        },
      ],
      situation: {
        scene: 'You are working at a food manufacturer. A new MES (Manufacturing Execution System, the system that tracks orders, production and quality on the floor) is coming. The IT supplier wants to work “agile”. The plant manager says to you: “I just want a fixed date and a fixed package. What is all this agile stuff?”',
        ask: 'How do you explain it in two minutes, without jargon?',
        model: '“Agile means they work in rounds of two or three weeks and after each round show something that really works. Your shift leaders can then say after a month: this screen doesn’t match how we work. With one big delivery you only hear that after a year. You keep an end date and a budget; exactly what goes in, we steer round by round, with your people involved.”',
        rubric: [
          'Explains short rounds with something working in plain words',
          'Links it to his interest: hearing early what is wrong',
          'Shows that date and budget can stay',
        ],
        pushback: {
          lines: [
            '“So they don’t know yet what they are going to build? Sounds like an excuse not to commit to anything.”',
            '“Last time IT also had rounds, and after a year half of it still didn’t work.”',
          ],
          model: '“Fair concern. They know the goal, just not every detail, and they admit that honestly. So agree that every round you see for yourself what works on the floor, not on a slide. If after two rounds nothing works that your people can use, that is your signal to step in.”',
          rubric: [
            'Acknowledges his distrust without defending agile as a belief',
            'Makes it checkable: something working every round',
            'Gives him a concrete moment to step in',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain to a production manager what agile is, with one example from his factory.',
      terms: [
        {
          term: 'Agile',
          def: 'Umbrella term for ways of working in short rounds that each deliver something working and adjust the plan to what is learned.',
        },
        {
          term: 'Waterfall',
          def: 'Phases in sequence: first all requirements, then design, build, test and deliver. Users only see something at the end.',
        },
        {
          term: 'Iteration',
          def: 'A short round of one to four weeks that ends with a small piece that really works.',
        },
        {
          term: 'Agile Manifesto',
          def: 'A 2001 text by seventeen software developers, with four values and twelve principles for agile work.',
        },
        {
          term: 'Feedback loop',
          def: 'The cycle of making, showing users and adjusting. The shorter, the less work you throw away.',
        },
      ],
    },
    {
      id: 'pm.agile.principles',
      gist: 'Recognise the twelve principles in a project: working software is the measure of progress, the pace is sustainable, and simplicity comes first.',
      title: 'The twelve principles in practice',
      pre: [
        {
          q: 'A software team has worked every weekend for three months to hit a date. What does one of the agile principles say about that?',
          options: [
            'A date the team promises is a date the team has to meet',
            'Overtime is fine, as long as the team itself chooses it',
            'After a busy time the team should get extra time off',
            'The team should be able to keep up its pace indefinitely',
          ],
          answer: 'The team should be able to keep up its pace indefinitely',
          why: 'After three months without a weekend people make mistakes, and those cost time again later. Some leave. Working on once is possible, but not as a habit, even if the team wants to. A sustainable pace is the eighth of the twelve principles.',
        },
      ],
      parts: [
        {
          id: 'deliver',
          title: 'Delivering and measuring progress',
          teach: [
            'Under the four values sit twelve principles. You don’t need to know them by heart; you do need to recognise them in a project.\n\nThe first three are about delivery. The highest priority is to satisfy the customer through early and continuous delivery of something valuable. Changing requirements are welcome, even late. And deliver often: every couple of weeks to every couple of months, preferably as short as possible.',
            'Principle 7: working software is the primary measure of progress. Working software means something a user can use now, not “the code is done, just testing left”.\n\nFor you this is the same as in the factory: a half-made product on a rack is not output. A status report saying “80% done” says little. Ask instead: “What can the user do today that they couldn’t do last month?”',
          ],
          why: [
            'Value only appears when the customer can use something. Delivering often therefore brings early feedback, and welcoming late changes stops the team building on something that no longer fits.',
            'A percentage “done” measures effort, not result: it can be high while nobody can use anything. What a user can do today can be checked.',
          ],
          simpler: [
            'Think of a pizzeria that delivers each order hot as soon as it is ready, not everything at the end of the evening. Customers eat straight away and say the cheese is missing. The next pizza is already better.',
            'Think of a house where all the walls stand but the roof is missing. On paper it is almost finished, but nobody can live in it. Only when people can move in is there real progress.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'pace',
          title: 'Pace and simplicity',
          teach: [
            'Principle 8 asks for a sustainable pace: sponsors, developers and users should be able to keep the working rhythm up indefinitely. Overtime to rescue a sprint is a sign that too much work was planned.\n\nPrinciple 10 is about simplicity: the art of maximising the amount of work not done. A report with 40 fields of which 12 are used costs build time, test time and maintenance. Lean calls that over-processing.',
          ],
          why: [
            'Overtime gives extra speed for a short time and then costs mistakes and absence, so only a pace you can keep up keeps working. Work you do not do never has to be tested or maintained: that is a gain.',
          ],
          simpler: [
            'Think of a long hike. Whoever starts too fast stumbles halfway and never reaches the top. And whoever carries only what is needed walks lighter than whoever packs the whole wardrobe.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'team',
          title: 'Team and quality',
          teach: [
            'Principle 11 says the best designs emerge from a self-organising team: a team that decides for itself how to split and do the work. Principle 6 sees face-to-face conversation as the best way to convey information.\n\nPrinciple 9 asks for continuous attention to technical quality. Skip it and you build up technical debt: quick, messy solutions that cost extra work later, like interest on a loan.',
          ],
          why: [
            'The people who do the work know the details and can decide fastest how it should be done. A quick messy fix borrows time from later: every next change becomes more expensive because of it, the way interest builds up.',
          ],
          simpler: [
            'Think of putting off the maintenance of your bike. The chain dries out, the brakes start to drag, and later the repair costs far more than a bit of oil in time.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'reflect',
          title: 'Looking back and applying',
          teach: [
            'Principle 12: at regular intervals the team reflects on how to work better and adjusts. That is the same thought as kaizen, continuous improvement in small steps.\n\nWhat experts argue about: the principles were written for software in 2001. Outside software, for example in an improvement project on the floor, you translate “working software” into “something that works on the floor”. A strong question: “Which principle are we skipping now, and what does it cost us?”',
          ],
          why: [
            'A team that looks back at fixed moments sees what does not work before it becomes a habit. Outside software it is the same idea: translate “working software” into something that really works on the floor.',
          ],
          simpler: [
            'Think of the break in a football match. The team walks to the dressing room, talks about what is not working and changes the line-up for the rest of the match. That way a problem comes to light while there is still something to do about it.',
          ],
          example: {
            kind: 'worked',
            text: 'An IT team at a plastics processor is building a report for the quality department. The first request: 40 fields per batch, everything the system knows.\n\nPrinciple 10, simplicity: the team asks the quality engineers which fields they actually used last month. That is 12. The team builds those 12 first, in one 2-week iteration instead of the estimated 6 weeks for all 40.\n\nPrinciple 7, working software: after 2 weeks the engineers use the report in their morning meeting. They ask for 3 more fields. Nobody asks for the other 25. Result: 15 fields, 3 weeks of work, and the rest is work that never needed doing.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What engineers say: “We can always add those fields later. Let’s first see what they actually use.”',
      recall: [
        {
          q: '“We’re at 80%,” a team of programmers has been saying for two months. You want to know how far it really is. What do you look at above all, according to the Agile Manifesto?',
          options: [
            'The hours the team works',
            'The percentage complete in the status report',
            'Software that you can already use and that works',
            'The number of lines of code written',
          ],
          answer: 'Software that you can already use and that works',
          why: 'You can keep saying “80% done” for months. If you show a screen that works, everyone sees how far you are, and you hear at once what isn’t right yet. This is the seventh of the twelve principles.',
        },
        {
          q: 'A software team wants to build an extra feature just to be safe, though nobody asked for it. A colleague points to the principles behind agile working. Which principle argues against that extra feature?',
          options: [
            'Simplicity: maximising the work not done',
            'Sustainable pace: no structural overtime',
            'Self-organising teams decide what to build',
            'Welcome changing requirements, even late',
          ],
          answer: 'Simplicity: maximising the work not done',
          why: 'A feature nobody asked for takes time to build, to test and to maintain for years. That time is taken from what users do need. In Lean this is called overprocessing: doing more than the customer asks for.',
        },
        {
          lintOk: 'Reading debt literally, as money carried over, is the mistake this term question tests.',
          q: 'A programmer says: “This screen works, but there’s a lot of technical debt in it.” What does he mean?',
          hint: 'In this comparison, what would be the loan and what the interest?',
          options: [
            'There is still an open bill with the software supplier',
            'The team worked overtime that it still has to take off',
            'The screen cost more, and that is carried over to next year',
            'It was built fast and messily, and that costs extra work later',
          ],
          answer: 'It was built fast and messily, and that costs extra work later',
          why: 'You finish fast now, but with every next change someone first has to work around the mess. That is like interest: the longer you wait to clean up, the more you pay. It has nothing to do with real money owed to a supplier.',
        },
        {
          q: 'A software team plans its work in two-week rounds, sprints. It only gets that work done with overtime on Friday evenings. What is the most sensible measure?',
          options: [
            'Plan less work per sprint, so the pace can be kept up',
            'Make the rounds a week longer, so that more fits in',
            'Bring someone in for the work that is left on Friday',
            'Discuss halfway through the sprint who is running behind',
          ],
          answer: 'Plan less work per sprint, so the pace can be kept up',
          why: 'If it only works with overtime, there is too much work in the round. A longer round also gets more work, so that does not help. An extra colleague first has to learn the work, and right now that costs the team time. Agile working asks for a sustainable pace (principle 8).',
        },
        {
          kind: 'all',
          q: 'An IT team wants to work in an agile way: deliver something usable often, keep a pace that can be sustained and learn from what happens. Which measures fit? Select all that apply.',
          options: [
            'Work overtime on Friday evenings to meet the plan',
            'Deliver a piece people can already use, once in a few weeks',
            'Report progress as a percentage “done” in the status report',
            'Measure progress by what users can do now',
            'Look back at fixed moments and adjust the way of working',
            'Build the full wish list up front to be safe',
          ],
          answers: [
            'Deliver a piece people can already use, once in a few weeks',
            'Measure progress by what users can do now',
            'Look back at fixed moments and adjust the way of working',
          ],
          why: 'If users soon have something in their hands, you hear in time what is wrong, and at a fixed look back you do something about it. “80% done” does not say whether anyone can work with it. Nobody can keep up constant overtime, and building everything first leaves no room to learn.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'An IT team explains four terms it often uses to new colleagues. What do they mean by each?',
          pairs: [
            [
              'Sustainable pace',
              'A working rhythm everyone can keep up indefinitely',
            ],
            [
              'Simplicity',
              'Maximising the work not done',
            ],
            [
              'Technical debt',
              'Quick, messy fixes that cost extra work later',
            ],
            [
              'Self-organising team',
              'The team decides for itself how the work is split and done',
            ],
          ],
          why: 'They hang together. A team that divides its own work can choose a pace it can keep up. If it builds less that nobody needs, there is time left to do things well. If that time is missing, technical debt grows.',
        },
      ],
      situation: {
        scene: 'You are in a progress meeting at a machine builder. The machine-control software team has reported “85% done” for six weeks on a new operator-panel module. The project lead is happy. You notice the operators on the test floor have not been able to try anything yet.',
        ask: 'What do you ask, with the principles in mind?',
        model: '“What can an operator do with that module today? Can we see what is really running now, even if it is small?” And: “Which pieces are completely done, tested and all, and which are half done?” If after six weeks nobody has tried anything, I would suggest putting the smallest piece that does work on the test machine this week, so we get real feedback.',
        rubric: [
          'Asks what works instead of asking for a percentage',
          'Separates fully done from half done',
          'Proposes a small, concrete piece to show now',
        ],
        pushback: {
          lines: [
            '“It’s almost done. If we show half pieces now, we only get comments and slip even further.”',
            '“Operators don’t understand it isn’t finished. They’ll shoot it down straight away.”',
          ],
          model: '“Those comments will come anyway, now or at delivery. Now they cost a day, later a month. Let’s frame it well: two operators try one screen and we only ask whether the sequence is right. Then we know before the last 15% goes on.”',
          rubric: [
            'Shows that early feedback is cheaper than late feedback',
            'Limits the demo to something small and clearly bounded',
            'Takes the fear of being shot down seriously with a clear question',
          ],
        },
      },
      sayIt: 'Pick three of the twelve principles and explain in 60 seconds what they mean for an IT project in a factory.',
      terms: [
        {
          term: 'Working software',
          def: 'Software a user can really use now, tested and all. By the manifesto the primary measure of progress.',
        },
        {
          term: 'Sustainable pace',
          def: 'A working rhythm the team can keep up indefinitely, without structural overtime.',
        },
        {
          term: 'Simplicity',
          def: 'The art of maximising the work not done: only building what is really used.',
        },
        {
          term: 'Self-organising team',
          def: 'A team that decides for itself how to split and do the work, within a goal others set.',
        },
        {
          term: 'Technical debt',
          def: 'Quick, messy solutions in software that cost extra work later, like interest on a loan.',
        },
      ],
    },
    {
      id: 'pm.agile.leanroots',
      gist: 'Agile and Lean share flow, pull and continuous improvement, but Lean wants less variation, while product development is looking for something new.',
      title: 'Agile and Lean: family, not twins',
      pre: [
        {
          q: 'Scrum, the best-known agile method, takes its name from a 1986 article. What did the authors study?',
          options: [
            'American software companies, such as the ones in Silicon Valley',
            'Rugby teams and how they train for matches',
            'Software development in government projects in the 1980s',
            'Product development at Honda, Canon, Fuji-Xerox and others',
          ],
          answer: 'Product development at Honda, Canon, Fuji-Xerox and others',
          why: 'Takeuchi and Nonaka described in Harvard Business Review how Japanese manufacturers developed new products with small teams that ran the whole course together. Rugby was their image for it, not their subject.',
        },
      ],
      parts: [
        {
          id: 'roots',
          title: 'Roots in the factory',
          teach: [
            'Agile has roots in manufacturing. In 1986 Takeuchi and Nonaka wrote in Harvard Business Review about how companies including Honda, Canon and Fuji-Xerox developed products: not as a relay race in which each department passes the baton, but as a rugby team moving forward together. Jeff Sutherland took the name Scrum from it in the early nineties.\n\nThe 2020 Scrum Guide says it literally: Scrum is founded on empiricism and lean thinking. Empiricism means deciding on what you observe and measure, not on assumptions.',
          ],
          why: [
            'A relay passes on the baton, but nobody feels they own the whole result. A team that moves together keeps aligning and learns from what it sees. That is the idea under Scrum.',
          ],
          simpler: [
            'Think of a rowing crew in a boat. Everyone pulls at the same time and adapts to the stroke of the others. If someone rows out of rhythm, the whole boat feels it at once and corrects.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'flow',
          title: 'Flow and pull',
          teach: [
            'Lean is the thinking behind the Toyota Production System: seeing value from the customer’s side and removing waste. Two ideas were taken over directly.\n\nFlow: letting work move smoothly, without piles in between. And pull: only starting new work when there is room, instead of pushing work into the chain. Kanban, a board system that makes work visible and keeps it flowing, comes straight from Toyota’s pull system.',
          ],
          why: [
            'Piles of work behind a slow step make everything in them old and invisible. Starting only when there is room keeps the stream short and visible, and shows problems at the source.',
          ],
          simpler: [
            'Think of an escalator at a station. People step on only when there is space and are carried up evenly. If everyone is pushed forward at once, a jam forms at the top and nobody gets ahead.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'waste',
          title: 'Waste in software',
          teach: [
            'In their books (the first from 2003), Mary and Tom Poppendieck translated the seven wastes to software. Inventory becomes partially done work: code that is written but not yet tested or in use. It loses value, just like inventory that ages.\n\nOverproduction becomes extra features nobody asked for. Waiting stays waiting. Transport becomes handoffs between people, where knowledge leaks away. Then there is task switching, relearning what someone already knew, and defects.',
          ],
          why: [
            'What has been made but not yet used earns nothing and ages. That holds for parts in a warehouse and just as much for code waiting to be tested while the requirements change.',
          ],
          simpler: [
            'Think of a fridge full of groceries bought too early. The vegetables wilt before you cook them. The money is spent, but the meal is not there yet.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'kaizen',
          title: 'Kaizen and the retrospective',
          teach: [
            'Kaizen and the retrospective, a team’s regular look back at how it works, are alike: both are small, continuous improvements by the people doing the work.\n\nThe difference is worth naming honestly. Kaizen in the factory relies on standard work: first a fixed best way, then improve it. A software team does different work each time and has less standard to build on. So the retrospective mostly improves collaboration and agreements, less a fixed work method.',
          ],
          why: [
            'Improving works best when the people doing the work turn the dials themselves. A factory has a fixed way of working to improve; in software the work changes each time, so it is more about collaboration.',
          ],
          simpler: [
            'Think of a choir that discusses after each rehearsal what could be better. A choir with a fixed score mostly improves the performance. A choir that sings new songs every week mostly improves how it starts together and agrees.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'variation',
          title: 'Variation: where Lean differs',
          teach: [
            'Another difference: Lean in the factory wants less variation, because every product must be the same. In product development variation is partly the point: you are looking for something new. Standardising too much kills the discovery.\n\nWhat experts argue about: some call agile “Lean for IT”, others say that undersells the learning part. An honest line for a Lean manager: “Flow, pull and continuous improvement we take along; standard work and reducing variation work differently here.”',
          ],
          why: [
            'A factory only delivers good products if every item is the same, so variation is the enemy there. Whoever develops something new looks for difference and learns from what deviates. Too much standard kills that.',
          ],
          simpler: [
            'Think of a mint: every coin must be the same, so a deviating coin is a mistake. An artist designing a statue deliberately tries different shapes and learns from what turns out different.',
          ],
          example: {
            kind: 'faded',
            text: 'An IT team at a packaging manufacturer has 14 features “almost done”: written, but not tested or in use. You walk through a value stream with the team lead (all the steps from request to use).\n\nStep 1, inventory: those 14 features are partially done work. They deliver nothing and age, because requirements change while they wait.\n\nStep 2, waiting: each feature sits on average 3 weeks in the queue for the only tester. That is waiting, and the tester is the bottleneck: the step that sets the pace of the whole chain.',
            ask: 'Which Lean measure do you propose first, and how would you translate it here?',
            reveal: 'Pull and a limit on work in progress: no new features started while too many wait for the tester. Meanwhile developers help with testing, or automate tests, so the bottleneck is relieved. That is the same as in the factory: don’t build more stock for a machine that can’t keep up, help the bottleneck instead. A common slogan in Kanban circles sums it up: “stop starting, start finishing”.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What you hear from a Lean manager: “Agile is just Lean in other words, isn’t it? Why do we need to learn new terms?”',
      recall: [
        {
          q: 'Scrum has a team work for a short time, see what comes out and then adjust. Which two ideas are behind that, according to the Scrum Guide?',
          options: [
            'Making a complete plan first and having it approved per phase',
            'Deciding on what you see happening and leaving out waste',
            'Passing work from department to department like a relay',
            'Using statistics to bring mistakes in the work down to a few per million',
          ],
          answer: 'Deciding on what you see happening and leaving out waste',
          why: 'With work that is new you do not know beforehand what is right. So you look at what really happens and decide on that; this is called empiricism. And you leave out what adds nothing; that comes from Lean. A complete plan up front does not fit with that.',
        },
        {
          q: 'Mary and Tom Poppendieck translated the Lean wastes into software. Which software waste is like inventory in the factory?',
          options: [
            'Defects: work that has to be redone',
            'Handoffs: work passed from one person to the next',
            'Task switching: jumping between several jobs',
            'Partially done work: written but not yet in use',
          ],
          answer: 'Partially done work: written but not yet in use',
          why: 'Like inventory it delivers nothing and ages, while it ties up money and attention.',
        },
        {
          q: 'A software team discusses every two weeks what could be better. A production manager says: “That is simply our kaizen, improving something every day.” What is the main difference?',
          options: [
            'Kaizen is for managers, the discussion is for the team itself',
            'The difference is in the name: apart from that it is the same method',
            'The factory has a fixed way of working to improve, here less so',
            'The discussion is mostly about technology, kaizen about people',
          ],
          answer: 'The factory has a fixed way of working to improve, here less so',
          why: 'In kaizen you set down the best way of working and improve it. A software team makes something different each time, so there is less to set down. That is why its look back (retrospective) is more often about working together and agreements. The idea is the same: a little better each time.',
        },
        {
          q: 'A software team only takes a new job once another one is finished, even though a pile of wishes is waiting. Which idea from Lean is that?',
          options: [
            'Pull: the next step pulls work when there is room',
            'Push: pushing work into the chain as soon as it arrives',
            'Kaizen: continuous small improvements',
            'Inventory: keeping a buffer of partially done work',
          ],
          answer: 'Pull: the next step pulls work when there is room',
          why: 'The team first checks whether there is room and only then takes in work. So there is little half-finished work and what has been started gets done sooner. With push, work begins as soon as it arrives, even if it is already stuck further along.',
        },
        {
          kind: 'all',
          q: 'A production manager visits a software team and compares it with the factory. Which comparisons are true? Select all that apply.',
          options: [
            'A software team deliberately makes something different from last time',
            'A software team must remove differences, so that products become the same',
            'In both places it helps to start only when there is room',
            'In both places you improve one way of working that is fixed for everyone',
            'A fixed instruction decides the work equally strongly in both places',
          ],
          answers: [
            'A software team deliberately makes something different from last time',
            'In both places it helps to start only when there is room',
          ],
          why: 'In the factory each product has to be the same, so a deviation is a mistake. A software team is looking for something that does not exist yet. So there you can set down less about how the work goes. Working smoothly and starting only when there is room helps in both places.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A software team is busy, but little gets finished. You watch for a week and see four things. Which kind of waste is it?',
          pairs: [
            [
              'Waiting',
              'A job lies ready for three days before the tester starts',
            ],
            [
              'Task switching',
              'A programmer works on five jobs and keeps having to get back in',
            ],
            [
              'Relearning',
              'Two people work out the same thing, because nobody wrote it down',
            ],
            [
              'Defects',
              'A screen comes back, because the button did the wrong thing',
            ],
          ],
          why: 'With all four you pay for time in which the product does not get better. You see waiting on the board, you feel switching in your head, you prevent relearning with a note, and defects are cheaper to find if you test early.',
        },
      ],
      situation: {
        scene: 'You work at a farm-machinery manufacturer with a strong Lean culture. The IT department is starting with Scrum. The Lean manager says in the coffee room: “That’s just Lean with new words. Let them use our kaizen board and be done with it.”',
        ask: 'How do you respond, so you don’t undermine him but stay honest?',
        model: '“You’re partly right: Scrum itself says it is founded on lean thinking, and the name comes from a study of Japanese manufacturers. They take along flow, pull and continuous improvement, and your kaizen experience is gold in their retrospectives. One thing works differently: they make something new every sprint, so there is less standard work. Their board has to show what is in progress, not only improvement actions.”',
        rubric: [
          'Acknowledges the real Lean roots of agile',
          'Names one essential difference honestly',
          'Turns the Lean manager into an ally rather than an opponent',
        ],
        pushback: {
          lines: [
            '“All work has a standard. If they don’t have one, that is exactly the problem.”',
            '“I’ve done Lean for twenty years. I don’t need IT telling me how improvement works.”',
          ],
          model: '“True, and the repeatable part can certainly get a standard: testing, delivering, the Definition of Done. Your experience can help there. The design work itself stays different every time. Shall we sit in on their first retrospective together? Then you see for yourself where it is alike and where it isn’t.”',
          rubric: [
            'Agrees where he is right: the repeatable work',
            'Holds to the difference for design work',
            'Invites him to look together instead of arguing',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain to a Lean manager what agile took from Lean, and where it really differs.',
      terms: [
        {
          term: 'Lean',
          def: 'The thinking behind the Toyota Production System: seeing value from the customer’s side, removing waste and letting work flow.',
        },
        {
          term: 'Empiricism',
          def: 'Deciding on what you observe and measure, not on assumptions. The basis of Scrum.',
        },
        {
          term: 'Pull',
          def: 'Only starting new work when the next step has room for it, instead of pushing work into the chain.',
        },
        {
          term: 'Kaizen',
          def: 'Continuous improvement in small steps by the people doing the work.',
        },
        {
          term: 'Partially done work',
          def: 'Work that is started but not finished, such as code not yet tested or in use. The software version of inventory.',
        },
      ],
    },
    {
      id: 'pm.agile.fit',
      gist: 'Agile pays off most when much is uncertain about what or how you build; without real feedback it is agile theatre.',
      title: 'When agile fits, and when it doesn’t',
      pre: [
        {
          q: 'A factory replaces the same label printer on 20 lines with a known new model. Which approach fits best?',
          options: [
            'A sequential plan with a fixed roll-out schedule',
            'Scrum with two-week sprints and a review after the round',
            'No plan: replace a printer when it breaks down',
            'First a year of research into printer types',
          ],
          answer: 'A sequential plan with a fixed roll-out schedule',
          why: 'You know which printer is coming and how to connect it. After line 1, line 2 is almost the same. Reviewing every two weeks what you are going to do then mainly costs meetings. A list with a date per line is enough.',
        },
      ],
      parts: [
        {
          id: 'when',
          title: 'When agile pays off',
          teach: [
            'Agile helps most when a lot is uncertain: about what to make, because users only know when they see something, or about how, because the technology is new. Then short feedback loops pay for themselves.\n\nIf both are known, like replacing the same printer 20 times, a sequential plan is faster and clearer. Agile is then mostly extra meetings.',
          ],
          why: [
            'Short feedback loops cost meetings. That only pays off when there is something to learn. If both the what and the how are known, every extra round only adds delay.',
          ],
          simpler: [
            'Think of the cycle route to your work. On the familiar route you do not need to check the map at every crossing. In an unfamiliar city you do check it all the time, and that costs time that pays itself back.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'hybrid',
          title: 'Hardware, hybrid and stage-gate',
          teach: [
            'In manufacturing, software is often tied to hardware: a machine, a line, a building. You can’t remake hardware every two weeks; you order steel with months of lead time.\n\nSo many manufacturers work hybrid: a hybrid approach combines a plan with fixed milestones for the physical part with short iterations for the software. Often it hangs on a stage-gate process, in which the project goes through phases with a go/no-go decision at each gate.',
          ],
          why: [
            'Steel with months of lead time cannot be reordered each round, so the physical part has a fixed plan. Software can change quickly. A hybrid approach gives each part the rhythm that fits its material.',
          ],
          simpler: [
            'Think of a sailing boat. The hull is designed and built in advance, because it cannot be changed at sea. The sails you set again and again during the trip, to the wind of that moment.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'contract',
          title: 'The contract',
          teach: [
            'A second limit is the contract. With a fixed price you agree a fixed scope and a fixed price up front. That clashes with the idea that scope moves.\n\nCommon solutions: a fixed price per iteration, or a fixed budget and fixed date with a flexible scope, with an agreed minimum that must be in. Ask every supplier who says agile: “What does the contract say when the scope changes?”',
          ],
          why: [
            'A fixed price for a fixed scope promises certainty up front. Agile works because the scope moves with what the team learns. The two clash, so the contract must say what happens when the scope changes.',
          ],
          simpler: [
            'Think of a taxi ride at a fixed price to an address that changes along the way. The driver wants a price up front, the passenger discovers a new address halfway. Without an agreement on what happens then, an argument follows.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'theatre',
          title: 'Agile theatre',
          teach: [
            'The best-known trap is agile theatre: the form without the substance. There are sprints, boards and daily stand-ups, but users see something only after a year, and the plan never changes because of what the team learns.\n\nSigns: the review is a slide presentation instead of working software; the “product owner” has no mandate; retrospectives produce the same points every time. Then you pay the cost of agile without the return.',
          ],
          why: [
            'The rituals of agile exist to learn from users. If users see nothing and the plan never changes, the rituals earn nothing and only cost time.',
          ],
          simpler: [
            'Think of a stage play with beautiful scenery and costumes, but no audience in the hall. From the outside it looks like a performance, but nobody reacts, so there is nothing to learn from it.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'questions',
          title: 'Questions and applying',
          teach: [
            'What experts argue about: agile advocates say almost all knowledge work benefits from short loops; critics point out that in large organisations agile often turns into bureaucracy.\n\nQuestions that make you credible: “What don’t we know yet, the what or the how?” “Which part of this project can really be delivered in small pieces?” “When did our plan last change because of something a user said?”',
          ],
          why: [
            'Good questions expose where the uncertainty sits: in the what, in the how, or nowhere. With them you choose the approach per part of a project, instead of treating everything the same.',
          ],
          simpler: [
            'Think of a toolbox with a hammer and a screwdriver. Whoever grabs only the hammer hammers in the screws too. Looking at the problem you have decides which tool fits.',
          ],
          example: {
            kind: 'faded',
            text: 'A maker of packaging machines has three projects and the managing director wants “everything agile”.\n\nProject A: moving the ERP interface (ERP: the business system for orders, purchasing and finance) to a new version, with a fixed supplier and fixed interfaces. What and how are known: a sequential plan, with a clear cut-over date.\n\nProject B: an app for service engineers at customer sites that nobody has seen yet. The what is uncertain: agile, with two-week iterations and real service engineers in every review.',
            ask: 'Project C is a new machine for a customer: frame and mechanics with a 16-week lead time, plus new control software. Which approach do you propose, and why?',
            reveal: 'Hybrid. The physical part follows a stage-gate plan: design frozen before purchasing, gates at design, assembly and FAT (Factory Acceptance Test: the customer accepts the machine at your plant). The software works in iterations and tests as early as possible on a simulation of the machine, then on the real frame. The gates give the customer certainty; the iterations absorb the uncertainty in the software.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What you hear from directors: “From now on we do everything agile, the new hall included.”',
      recall: [
        {
          lintOk: 'Een project waarvan alles vaststaat, met opzet anders dan het onzekere project.',
          q: 'A company wants to work agile on one project: short rounds, with something for the users to try after each round. On which project does that deliver the most?',
          options: [
            'The same new scanner in thirty shops, with a tight date',
            'A digital planning board for shifts that still plan on paper',
            'A report for the government, with fields laid down by law',
            'A new hall, for which the steel was ordered months ahead',
          ],
          answer: 'A digital planning board for shifts that still plan on paper',
          why: 'People who still plan on paper only know what they want from a planning board once they see one. Then each round pays for itself. With the scanner the tight date is tempting, but everything is known there and a fixed plan is faster. You cannot redo the hall every two weeks.',
        },
        {
          q: 'A team works in rounds of two weeks, with a board and a short meeting every morning. After each round management sees slides. In December they are proud: the plan of January is still just the same. What does that tell you?',
          options: [
            'The team learns nothing new, or does nothing with it',
            'The team worked out the wishes thoroughly in January',
            'The rounds are too long to change anything in time',
            'The team is experienced and so needs little adjusting',
          ],
          answer: 'The team learns nothing new, or does nothing with it',
          why: 'You work in short rounds in order to learn and then change the plan. Good preparation and experience help, but in a year you almost certainly hear something new. That does not happen here: management sees slides, not a working product. This is called agile theatre.',
        },
        {
          q: 'A manufacturer develops machines in phases, with a gate after each phase. The software is now built in short rounds, and users try out each round. So the team wants to drop the gates. What does management lose then?',
          hint: 'What already happens after each short round, and what does not?',
          options: [
            'The moment that shows whether users can work with it',
            'The moment when the team improves its own way of working',
            'The moment when it decides if more money goes in',
            'The moment when testers take the faults out of the software',
          ],
          answer: 'The moment when it decides if more money goes in',
          why: 'At a gate management decides: go on or stop, before expensive moulds and steel are ordered. The short rounds already show whether users can work with it, but nobody decides about the money there. So the two fit together: rounds within a phase, a gate in between. This is called a stage-gate process.',
        },
        {
          lintOk: 'Asking about Scrum or Kanban and the tool is what many ask first; the lesson says to ask about the contract.',
          q: 'A supplier wants to make software the agile way: in short rounds, with wishes changing along the way. Yet it offers a fixed price for a fixed scope, so a fixed list of what you get. What is the best question to ask?',
          options: [
            '“Can you do it cheaper if we drop the documentation from the scope?”',
            '“How many developers will you put on this scope, and how senior?”',
            '“Do you use Scrum or Kanban, and which tool?”',
            '“What does the contract say when the scope changes?”',
          ],
          answer: '“What does the contract say when the scope changes?”',
          why: 'A fixed list and changing wishes will clash sooner or later. The contract then settles who decides and who pays for the extra work, so you want to know that beforehand. Asking about people or tools is useful, but does not solve that clash.',
        },
        {
          kind: 'order',
          q: 'For one part of your project you are choosing between a fixed plan and agile working, which means short rounds that each deliver something that works. Put the steps in the right order.',
          items: [
            'Write down what you do not know yet about this part',
            'See whether a small working piece could teach you about that',
            'Choose on that basis: a fixed plan, agile or a mix',
          ],
          why: 'Short rounds only help if there is something to learn, so first you find what is uncertain. Then you see whether a small piece would let you try it out. If not, rounds bring you little. Only then can you choose.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'A plant looks at five jobs. Which of them point to a sequential plan rather than agile? Select all that apply.',
          options: [
            'The same controller model is replaced in 12 cabinets, one after the other',
            'Nobody knows yet what the shift leaders want to see on the new screen',
            'The camera technology for the inspection is new to the team',
            'Both what is needed and how to build it are known',
            'Users find out what they want when they see something',
          ],
          answers: [
            'The same controller model is replaced in 12 cabinets, one after the other',
            'Both what is needed and how to build it are known',
          ],
          why: 'After the first cabinet you know how the other eleven will go, so you can plan everything beforehand. If the technology is new or nobody knows what should be on the screen, such a plan is wrong after a month.',
        },
      ],
      situation: {
        scene: 'At a maker of industrial ovens the managing director has been on an agile course. In the management team he says: “From now on every project works in sprints, including building the new assembly hall and the new oven control software.” The hall’s project lead looks at you in despair.',
        ask: 'What do you propose?',
        model: '“Good that we want to learn faster. Let’s look per project at where the uncertainty is. The hall is known work with permits and contractors: a plan with milestones, and we can still align briefly every week. The oven control has a lot unknown for the user: sprints fit there, with operators at every review. That way we get the return of agile where it helps, without adding meetings where it brings nothing.”',
        rubric: [
          'Supports the director’s goal instead of rejecting it',
          'Chooses per project based on uncertainty',
          'Proposes a concrete way of working for both projects',
        ],
        pushback: {
          lines: [
            '“If we make exceptions, nothing will ever change. Everyone will say their project is different.”',
            '“The trainer said agile works everywhere. Why would the hall be different?”',
          ],
          model: '“Fair point: without a criterion everything becomes an exception. So we make the criterion public: if the what or the how is uncertain, sprints; if not, a plan with a short weekly check-in. In three months we look at which projects went faster. Then the result decides, not opinion.”',
          rubric: [
            'Takes the concern about exceptions seriously',
            'Sets a clear, public criterion',
            'Proposes testing against results',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain why a machine builder often works hybrid, with an example of a gate and an iteration.',
      terms: [
        {
          term: 'Hybrid approach',
          def: 'A plan with fixed milestones for the predictable part, combined with short iterations for the uncertain part.',
        },
        {
          term: 'Stage-gate',
          def: 'A process with phases and a go/no-go decision at each gate. Common in product development.',
        },
        {
          term: 'Fixed price',
          def: 'A contract with scope and price agreed up front. Clashes with a scope that moves.',
        },
        {
          term: 'Agile theatre',
          def: 'The form of agile without the substance: sprints and boards, but no early feedback and no plan that changes.',
        },
      ],
    },
    {
      id: 'pm.agile.scrumbasics',
      gist: 'Scrum is a framework for a small team working in sprints of at most a month, with a Product Owner, a Scrum Master and Developers.',
      title: 'Scrum: the team and the sprint',
      pre: [
        {
          q: 'How long is a sprint, the fixed work period in Scrum, according to the Scrum Guide?',
          hint: 'Think about how long you could build before a user’s reaction comes too late to adjust.',
          options: [
            'One week, no longer',
            'One month or less',
            'Three to six months',
            'As long as the work takes',
          ],
          answer: 'One month or less',
          why: 'The longer a round lasts, the later you notice that you are heading the wrong way. That is why there is a maximum of one month. Many teams choose two weeks, so they get reactions even more often.',
        },
      ],
      parts: [
        {
          id: 'sprint',
          title: 'Scrum and the sprint',
          model: { id: 'pm.agile.scrumbasics.sprint', after: 1 },
          teach: [
            'Scrum is a framework for a small team to build complex products. It is the best-known agile way of working. The official description is the Scrum Guide by Ken Schwaber and Jeff Sutherland; the current version is from November 2020 and runs to about thirteen pages.\n\nScrum deliberately says little about how you do the work. It gives a few fixed accountabilities, events and lists, and leaves the rest to the team.',
            'The work happens in sprints: fixed periods of one month or less, often two weeks. A new sprint starts right after the previous one ends.\n\nIn each sprint the team finishes something usable. A fixed length gives rhythm: every two weeks everyone knows when there is planning, showing and looking back. Too long is risky: the goal can go stale and problems stay hidden longer.',
          ],
          why: [
            'The more rules, the less the team can adapt itself. So Scrum only prescribes what collaboration needs and leaves the rest open.',
            'A fixed length makes it predictable when planning, showing and looking back happen. A short sprint keeps the goal current and shows problems quickly.',
          ],
          simpler: [
            'Think of the traffic rules. They say who has right of way and what a red light means, but not which route you drive. In the same way Scrum gives the rules for working together and lets the team decide how the work gets done.',
            'Think of a ferry that sails at fixed times. Travellers know when they can board and when the next boat leaves. A boat that leaves whenever the captain feels like it could not be trusted.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'team',
          title: 'The Scrum Team',
          teach: [
            'The Scrum Team is small, by the Guide typically ten people or fewer. There is no hierarchy and there are no sub-teams. The team holds three accountabilities.\n\nThe Product Owner is one person, not a committee, who looks after the value of the product: what the team does first and why. The Scrum Master helps the team and the organisation use Scrum well and removes impediments. The Developers are the people who do the work: programmers, testers, analysts, anyone who builds.',
          ],
          why: [
            'In a small team agreements pass straight from mouth to ear and everyone knows the whole work. Three fixed accountabilities make sure value, way of working and building each have an owner.',
          ],
          simpler: [
            'Think of a small crew laying a roof. A person decides what is needed next, another clears obstacles and the rest lay the tiles. If the crew is too large, people get in each other’s way.',
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
        {
          id: 'accountabilities',
          title: 'Accountabilities, not job titles',
          teach: [
            'Note the word: since 2020 the Guide speaks of accountabilities, not job titles. A Developer doesn’t have to be a programmer, and the Scrum Master is not the team’s boss.\n\nFor you as a Lean consultant: the Product Owner resembles the voice of the customer in a value stream, and the Scrum Master a coach who improves the system rather than handing out tasks.',
          ],
          why: [
            'A job title says who may do what; an accountability says what you take care of. So people with different skills can be Developers together, and nobody is boss over the rest.',
          ],
          simpler: [
            'Think of a family on a car holiday. Someone holds the map, someone watches the time, someone arranges the breaks. These are tasks you take care of, not ranks. The person with the map is not the boss of the car either.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'factory',
          title: 'In the factory, and an example',
          model: { id: 'pm.agile.scrumbasics.factory', after: 0 },
          teach: [
            'In factories you mostly see Scrum in IT teams for MES (the system for orders and production on the floor), ERP changes, data and machine software.\n\nA common mistake: the IT manager becomes Product Owner and Scrum Master at once. Then one person decides what gets built and also watches over whether the process is healthy; nobody holds up a mirror to that person. Ask: “Who decides here what comes first, and who looks after how we work?”',
          ],
          why: [
            'Whoever both chooses what gets built and guards how the team works is checking themselves. Value and speed pull against a healthy process, so they belong to different people.',
          ],
          simpler: [
            'Think of a shop where the same person runs the till and also checks the till. Mistakes catch nobody’s eye, because nobody looks along. When different people do those tasks, they catch mistakes sooner.',
          ],
          example: {
            kind: 'worked',
            text: 'A maker of plastic pipes has an MES team of 7. Product Owner: the production manager, freed up for 2 days a week, because he knows what the floor needs. Scrum Master: a process improver from the Lean team. Developers: 3 programmers, 1 tester, 1 data analyst.\n\nTwo-week sprints, starting on Monday. In sprint 5 the goal is: “Operators on extrusion line 2 report scrap (rejected product) by cause on the screen instead of on paper.”\n\nAfter 2 weeks the screen is on line 2 and operators use it on all 3 shifts. Sprint 6 starts the following Monday.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in teams: “Who is actually the Product Owner here? The IT manager, the production manager or the supplier?”',
      recall: [
        {
          q: 'A factory’s purchasing department is not part of the Scrum Team. It still plans as if the new software will arrive in one delivery next year, and so misses the chances to try working parts. What should the Scrum Master do about it?',
          options: [
            'Leave it to the Product Owner, since a Scrum Master helps the team, not departments',
            'Work with purchasing on planning per sprint, since the job takes in other departments',
            'Have the team promise one date for the whole package, since that removes an impediment',
            'Send purchasing a report after the sprint, since the job is to keep outsiders informed',
          ],
          answer: 'Work with purchasing on planning per sprint, since the job takes in other departments',
          why: 'The Scrum Master also helps the organisation around the team to use Scrum well, so a department that still plans on one delivery is part of the job. A report informs but does not change how purchasing plans, and one date for the whole package brings the waterfall back.',
        },
        {
          q: 'You are putting together a Scrum Team. The 2020 Scrum Guide needs three roles: someone chooses what comes first, someone helps the team work well and a group builds the product. Which roles are those?',
          options: [
            'Product Owner, project manager and Developers',
            'Product Owner, Scrum Master and project manager',
            'Sponsor, Scrum Master and project manager',
            'Product Owner, Scrum Master and Developers',
          ],
          answer: 'Product Owner, Scrum Master and Developers',
          why: 'The Product Owner chooses what comes first, the Scrum Master helps the team and the Developers build, even if they test or design. There is no project manager who divides tasks: the team does that itself. The Scrum Guide calls the three accountabilities.',
        },
        {
          q: 'A factory has software made by a Scrum Team. Operators, planners and sales all want their wish to come first. What does the Product Owner of that team do?',
          hint: 'Think of the one question this role keeps answering while the team builds.',
          options: [
            'Choose which wish brings the most and explain why',
            'Help the team with programming, so the wishes are ready sooner',
            'Divide the tasks among the programmers in the morning',
            'Watch over how people work together and solve problems',
          ],
          answer: 'Choose which wish brings the most and explain why',
          why: 'The team cannot make everything at once. If nobody chooses, whoever shouts loudest wins. The Product Owner is one person who chooses what brings the most and explains it to those who have to wait. How the work is done is up to the team.',
        },
        {
          q: 'In a Scrum Team the Product Owner chooses what gets built first. The Scrum Master watches whether the team can work well. A company wants one person to do both. What is the biggest risk?',
          options: [
            'The team no longer knows whom to go to with a question',
            'The Scrum Guide does not allow one person to do that',
            'Nobody objects any more when that person asks too much',
            'The person has to go to more meetings than there is time for',
          ],
          answer: 'Nobody objects any more when that person asks too much',
          why: 'Someone who wants a lot built soon puts the team under pressure. The Scrum Master is there to say when it is too much. With one person that challenge disappears, and building usually wins. The Scrum Guide does not forbid it.',
        },
        {
          kind: 'all',
          q: 'A new team wants to work with Scrum, in sprints: rounds of a fixed length. Five people say how they picture that. Which ideas fit Scrum? Select all that apply.',
          options: [
            '“As soon as one sprint ends, the next one starts”',
            '“Our sprints last three weeks”',
            '“Between two sprints we take a week to prepare”',
            '“If the work isn’t done, we add two days”',
            '“At the end we show something that already works”',
          ],
          answers: [
            '“As soon as one sprint ends, the next one starts”',
            '“Our sprints last three weeks”',
            '“At the end we show something that already works”',
          ],
          why: 'A sprint lasts one month at most, so three weeks is fine. Because the length is fixed, the team soon notices that it took on too much. If you add days, that signal disappears. Preparation happens along the way, so no week in between is needed.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'You explain to a new team how Scrum divides the work. Match each term to what goes with it.',
          pairs: [
            [
              'Product Owner',
              'One person, not a committee',
            ],
            [
              'Scrum Master',
              'Helps team and organisation, and is not the team’s boss',
            ],
            [
              'Developers',
              'Not only programmers: testers and analysts count too',
            ],
            [
              'Accountability',
              'What you take care of, not a rank or job title',
            ],
          ],
          why: 'With one Product Owner the team gets one answer, while a committee turns it into compromises. The Scrum Master helps, because a team that gets orders stops thinking along. And testers are among the Developers, because work without a test is not done.',
        },
      ],
      situation: {
        scene: 'A maker of hydraulic cylinders is starting a Scrum team for a new planning system. The IT manager says at the kick-off: “I’ll be Product Owner and Scrum Master, that’s efficient. The planners don’t need to be at the sprints, I know what they want.”',
        ask: 'What do you propose?',
        model: '“I get it, you want speed. Two risks: who holds up a mirror to you when the process starts to chafe, and how do we know for sure what the planners need? My suggestion: make the lead planner Product Owner, or have him try the work at every sprint review. And appoint someone else as Scrum Master, for example from the Lean team. You keep control of budget and priorities with the board.”',
        rubric: [
          'Acknowledges his wish for speed',
          'Names why the roles clash and why the planners must be involved',
          'Proposes a concrete split in which he keeps a role',
        ],
        pushback: {
          lines: [
            '“The planners have no time for IT stuff. They have to plan.”',
            '“A Scrum Master is just someone who arranges the meetings, isn’t it? I can easily do that on the side.”',
          ],
          model: '“True, their time is scarce. So I’m not asking for days, just one hour every two weeks at the review, to try what has been built. That prevents months of wrong work. And a Scrum Master is more than meetings: he makes sure impediments go away, even when you yourself are the impediment.”',
          rubric: [
            'Makes the request to the planners small and concrete',
            'Explains what a Scrum Master really does',
            'Dares to say the manager himself can be an impediment',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain what a sprint is and which three accountabilities a Scrum Team has.',
      terms: [
        {
          term: 'Scrum',
          def: 'A framework for a small team to build complex products, in sprints of one month or less. Described in the Scrum Guide.',
        },
        {
          term: 'Sprint',
          def: 'A fixed work period of one month or less, often two weeks, in which the team finishes something usable.',
        },
        {
          term: 'Scrum Team',
          def: 'A small team, typically ten people or fewer: one Product Owner, one Scrum Master and Developers.',
        },
        {
          term: 'Product Owner',
          def: 'One person who looks after the value of the product: what the team does first and why.',
        },
        {
          term: 'Scrum Master',
          def: 'Helps the team and the organisation use Scrum well and removes impediments. Not the team’s boss.',
        },
        {
          term: 'Developers',
          def: 'People who build a product, such as programmers, testers and analysts. In Scrum: those in the Scrum Team who do the work.',
        },
      ],
    },
    {
      id: 'pm.agile.events',
      gist: 'Scrum has five events with a fixed timebox: the sprint, which holds Sprint Planning, the Daily Scrum, the Sprint Review and the Sprint Retrospective.',
      title: 'The five Scrum events',
      pre: [
        {
          q: 'How long is the Daily Scrum, the Developers’ daily meeting, according to the Scrum Guide?',
          options: [
            '5 minutes',
            '15 minutes',
            '45 minutes',
            'An hour',
          ],
          answer: '15 minutes',
          why: 'The meeting is only meant to line up today’s plan. A quarter of an hour is enough for that. If a problem needs longer, the people involved carry on afterwards, so the rest can get to work.',
        },
      ],
      parts: [
        {
          id: 'timeboxes',
          title: 'Five events and timeboxes',
          teach: [
            'Scrum has five events: fixed moments to plan, inspect and adapt. The sprint itself is the first; it contains the other four.\n\nEach event has a timebox: a fixed maximum duration. For a one-month sprint the Guide gives: Sprint Planning at most 8 hours, Daily Scrum 15 minutes, Sprint Review at most 4 hours, Sprint Retrospective at most 3 hours. For shorter sprints they are “usually shorter”.',
          ],
          why: [
            'A fixed maximum duration forces an event to stay with the core. Without a timebox meetings overrun and there is less time left to finish the work.',
          ],
          simpler: [
            'Think of a board game with a sand timer for every turn. Players know they must make their move before the sand runs out. So no turn can last forever and the game keeps moving.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'planning',
          title: 'Sprint Planning',
          model: { id: 'pm.agile.events.planning', after: 0 },
          teach: [
            'Sprint Planning opens the sprint. The whole Scrum Team answers three questions. Why is this sprint valuable? From that comes the sprint goal. What can be done this sprint? The Developers pick work from the list. How will the chosen work get done? They break it into pieces of usually a day or less.\n\nThe Developers decide how much they take on. The Product Owner says what matters most, not how much must go in.',
          ],
          why: [
            'The three questions build on each other: the goal, then the choice, then the approach. The Developers do the work, so they know how much fits; the Product Owner knows the value and says what matters most.',
          ],
          simpler: [
            'Think of packing a suitcase for a weekend. You work out the purpose of the trip, choose what has to go in and see how it fits. Only the person packing knows the space, so someone else cannot decide how much goes in.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'daily',
          title: 'The Daily Scrum',
          teach: [
            'The Daily Scrum is a 15-minute meeting for the Developers, every working day at the same time and place. They check progress toward the sprint goal and adjust their plan for the coming day.\n\nIt is not a status meeting for a manager. The three fixed questions “what did I do yesterday, what will I do today, what is in my way” were in older versions; since 2020 the team chooses the format.',
          ],
          why: [
            'A short meeting every day keeps the plan close to reality: a deviation shows up within a day. It is for the Developers themselves, so it is not an account to a manager.',
          ],
          simpler: [
            'Think of the short handover on a hospital ward at the start of a shift. Nurses say briefly what is going on and what needs doing today. It is for the team itself to organise the day, not to report to the director.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'review',
          title: 'The Sprint Review',
          teach: [
            'The Sprint Review closes the work of the sprint. The team shows stakeholders what is done, and together they discuss what is now most valuable. It is a working session, not a slide presentation.\n\nThe Guide adds something important: the review is never a gate to releasing value. What is done may go into use earlier.',
          ],
          why: [
            'People react to something they can see and touch, not to a story. So the team shows working results, and stakeholders join in on what is worth most now.',
          ],
          simpler: [
            'Think of the fitting at the tailor. You see the suit, feel where it pinches and say what has to change. A photo of the suit never gets the same reaction.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'retro',
          title: 'The Retrospective, and an example',
          teach: [
            'The Sprint Retrospective is the last event: the team looks at how it worked, what went well and what could be better, and picks the most important improvements. They may go straight onto the list for the next sprint.\n\nFor you: this is Scrum’s kaizen engine. A retrospective without one concrete action is like a kaizen board without an owner. Refinement, refining the list of work, is not an event, by the way; it happens continuously.',
          ],
          why: [
            'A team only improves when it pauses at how it works and picks a concrete change. An improvement that goes on the list for the next sprint is really done.',
          ],
          simpler: [
            'Think of a baker who writes down at the end of the week what was wrong with the bread and adjusts the recipe. Only what is written down really goes into the oven next week. Good intentions without a note disappear.',
          ],
          example: {
            kind: 'worked',
            text: 'An MES team at a beverage producer works in 2-week sprints, 10 working days. The Guide gives timeboxes for a month and says they are usually shorter for shorter sprints. The team halves them, a common rule of thumb:\n\nMonday week 1: Sprint Planning, at most 4 hours instead of 8. Every working day at 9:00: Daily Scrum, 15 minutes at the board. Friday week 2: Sprint Review, at most 2 hours, with the shift leaders of the filling lines. Then the Sprint Retrospective, at most 1.5 hours.\n\nTime in Daily Scrums per sprint: 10 days × 15 minutes = 150 minutes, 2.5 hours per person.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What you hear in teams: “That stand-up always runs to forty-five minutes, because the manager wants an update from everyone.”',
      recall: [
        {
          q: 'Six Developers work a three-week sprint. One day is a public holiday, so it has 14 working days. Each Daily Scrum takes the full 15 minutes. How many hours do the six spend on it together this sprint?',
          options: [
            '3.5 hours',
            '31.5 hours',
            '21 hours',
            '1.5 hours',
          ],
          answer: '21 hours',
          why: '14 working days × 15 minutes = 210 minutes, or 3.5 hours per person. For six Developers that is 21 hours. The Daily Scrum is held on working days, so the holiday does not count.',
        },
        {
          q: 'A Scrum Team works in one-month rounds and plans the work together at the start of each round. Last time that planning ran well over. How long may it take at most, according to the Scrum Guide?',
          options: [
            '1 hour',
            '4 hours',
            '8 hours',
            '2 days',
          ],
          answer: '8 hours',
          why: 'The Scrum Guide sets the limit at eight hours for a one-month round. If the round is shorter, the planning is usually shorter too. It is a limit, not a target. Without one a team keeps talking about details it can only find out while doing the work.',
        },
        {
          q: 'A Scrum Team builds software in short rounds. At the end of each round it holds a Sprint Review. What happens there?',
          hint: 'Ask what is being looked at, and who can learn something from it.',
          options: [
            'An appraisal in which the manager reviews the Developers’ output for the sprint',
            'A working session with stakeholders on what is done and what comes next',
            'The approval gate that changes must pass before they may go live',
            'A slide presentation on progress, percentages and budget',
          ],
          answer: 'A working session with stakeholders on what is done and what comes next',
          why: 'Users and the client see what works and join in deciding what brings the most now. That way the team adjusts in time. A slide show does not get you such reactions. It is not a gate either: by the Scrum Guide, something that is done may go live earlier.',
        },
        {
          q: 'A Scrum Team is planning the next two weeks. The Product Owner has said which wishes matter most. Who decides how many of them the team takes on this round?',
          options: [
            'The Product Owner, because they know the wishes',
            'The manager, because they know the budget',
            'The Scrum Master, because they lead the meeting',
            'The Developers, because they have to build it',
          ],
          answer: 'The Developers, because they have to build it',
          why: 'The people doing the work know best how much will fit. If someone else decides, they promise something the team may not be able to deliver. The Product Owner chooses what matters, the Developers choose how much.',
        },
        {
          kind: 'all',
          q: 'A Scrum Team works in short rounds (sprints). Each round has a look back, the Sprint Retrospective. Which statements about it are true? Select all that apply.',
          options: [
            'The team uses it to show users what it has built',
            'It is the last meeting of the round',
            'Talking is enough: no improvement has to come out of it',
            'The team picks which improvements matter most',
            'An improvement may go straight onto the list for the next round',
            'It is about how the team worked: what went well and what could be better',
          ],
          answers: [
            'It is the last meeting of the round',
            'The team picks which improvements matter most',
            'An improvement may go straight onto the list for the next round',
            'It is about how the team worked: what went well and what could be better',
          ],
          why: 'The team looks back when the round is almost over, because then it knows how it went. An improvement that is not on the list is forgotten once new work begins. So it may go on straight away. Whether the product is good is for the Sprint Review.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A Scrum Team works in two-week rounds, sprints. Each sprint has four kinds of meeting. What happens in each?',
          pairs: [
            [
              'Sprint Planning',
              'The team picks work for the sprint and works out how to do it',
            ],
            [
              'Daily Scrum',
              'The Developers adjust their plan for the coming day',
            ],
            [
              'Sprint Review',
              'Stakeholders and team discuss what is done and what is worth most now',
            ],
            [
              'Sprint Retrospective',
              'The team picks improvements to its own way of working',
            ],
          ],
          why: 'First you choose work, adjust it daily, then show what is done and after that look at yourselves. The last two look alike: the Sprint Review is about the product and includes clients, the Retrospective is about working together and belongs to the team.',
        },
      ],
      situation: {
        scene: 'At a maker of electric motors you sit in with the ERP team. The Daily Scrum lasts 45 minutes every day. The department manager stands in and asks every Developer for a detailed update. The Scrum Master says nothing.',
        ask: 'What do you say, and to whom?',
        model: 'Afterwards, to the Scrum Master: “What do you see as the purpose of the Daily Scrum?” Then together to the manager: “You want to know how it’s going, and that’s fair. Can the team keep the 15 minutes for itself, focused on the sprint goal? You get the real picture at the Sprint Review, and if you want to know something in between, look at the board or ask the Product Owner. That saves the team half an hour every day.”',
        rubric: [
          'Speaks to the Scrum Master about his role first',
          'Acknowledges the manager’s need for information',
          'Offers the manager another channel and names the time saved',
        ],
        pushback: {
          lines: [
            '“If I’m not there, I don’t know what they’re doing. I’m accountable for this project.”',
            '“Fifteen minutes is too short for seven people. Problems won’t come up.”',
          ],
          model: '“You stay accountable, and your information gets better: at the review you see working software, not stories. Big problems they discuss straight after the Daily Scrum, with whoever is needed. The 15 minutes are for aligning, not solving. Try it for three weeks; if you see less, we look again.”',
          rubric: [
            'Shows the manager gets better informed, not worse',
            'Explains the difference between aligning and solving',
            'Proposes a time-boxed trial',
          ],
        },
      },
      sayIt: 'In 60 seconds, name the five Scrum events and the purpose of each, with the maximum for a one-month sprint and what is usual for two weeks.',
      terms: [
        {
          term: 'Timebox',
          def: 'A fixed maximum duration for an event. When the time is up, the event stops.',
        },
        {
          term: 'Sprint Planning',
          def: 'Opens the sprint: why is this sprint valuable, what can be done, and how will it get done. At most 8 hours for a one-month sprint.',
        },
        {
          term: 'Daily Scrum',
          def: 'A daily 15-minute meeting in which the Developers adjust their plan toward the sprint goal.',
        },
        {
          term: 'Sprint Review',
          def: 'Working session at the end of the sprint: the team shows what is done and decides with stakeholders what is now most valuable.',
        },
        {
          term: 'Sprint Retrospective',
          def: 'The last event of the sprint: the team looks at how it worked and picks improvements. At most 3 hours for a one-month sprint.',
        },
      ],
    },
    {
      id: 'pm.agile.artefacts',
      gist: 'Each of the three artefacts has a commitment: Product Backlog with Product Goal, Sprint Backlog with Sprint Goal, Increment with Definition of Done.',
      title: 'The three artefacts and their commitments',
      pre: [
        {
          q: 'A programmer says a feature is finished: the code is written. A colleague asks whether it has been tested. In Scrum, a way of working in short rounds, the team agrees this beforehand. When is the feature done?',
          options: [
            'When the code is there and the programmer is happy with it',
            'When the client has personally approved the feature',
            'When it meets the requirements for “done” the team agreed',
            'When the round is over, in whatever state it is by then',
          ],
          answer: 'When it meets the requirements for “done” the team agreed',
          why: 'Without an agreement one person means “written” and the other “tested”, and users get half-finished work. One list for everyone prevents that. In Scrum that list is the Definition of Done. Approval by one person or a date that has passed says nothing about quality.',
        },
      ],
      parts: [
        {
          id: 'productbacklog',
          title: 'Product Backlog and Product Goal',
          teach: [
            'Scrum has three artefacts: lists or results that make the work visible. Since 2020 each artefact has a commitment: a goal or agreement that says what you measure it against.\n\nThe Product Backlog is the ordered list of everything that could improve the product; the Product Owner decides the order. Its commitment is the Product Goal: the longer-term objective the team works toward, sprint after sprint.',
          ],
          why: [
            'A list alone says nothing about where you want to go. The Product Goal gives the list a direction, and the order shows what moves the product forward most right now.',
          ],
          simpler: [
            'Think of a shopping list with a purpose attached: the meal for the weekend. Without a purpose you buy everything. With a purpose you can order the list and cross out what does not contribute.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'sprintbacklog',
          title: 'Sprint Backlog and Sprint Goal',
          teach: [
            'The Sprint Backlog is the Developers’ plan for this sprint: the chosen work, plus how they will do it. It belongs to the Developers and changes during the sprint as they learn.\n\nIts commitment is the Sprint Goal: the single objective of this sprint. It gives focus and room. If a chosen item turns out too big, the scope can be renegotiated with the Product Owner, as long as the sprint goal stands.',
          ],
          why: [
            'A goal gives direction and a plan gives the tasks. If a task does not fit, the plan changes while the goal stays; so the team keeps room without losing focus.',
          ],
          simpler: [
            'Think of a flight to the south. The destination is fixed, but the pilot picks a different route along the way if there is a storm. The goal stays, the plan adapts.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'increment',
          title: 'Increment and Definition of Done',
          model: { id: 'pm.agile.artefacts.increment', after: 0 },
          teach: [
            'The Increment is a concrete piece of working product that is done and adds to the Product Goal. Several increments can be created in one sprint, and they may go into use earlier.\n\nIts commitment is the Definition of Done: the shared agreement on when work is really done, for example tested, documented and installed on the test environment. Work that does not meet it cannot be released or shown at the review. It goes back to the Product Backlog.',
          ],
          why: [
            'Without a shared agreement on done, everyone says something different. If only work that meets it is shown and delivered, what is visible is really usable.',
          ],
          simpler: [
            'Think of the baggage check at an airport. Only suitcases that pass go into the plane. A suitcase that has not been checked is not called “almost through”.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'cancel',
          title: 'Quality gate and cancelling',
          teach: [
            'For you as a Lean consultant: the Definition of Done is like a quality gate at the end of a line. What doesn’t pass the gate doesn’t count as output. Hiding half-done work is no longer possible.\n\nIf the Sprint Goal becomes obsolete, for example because the plant stops a project, only the Product Owner may cancel the sprint. That rarely happens.',
          ],
          why: [
            'The Sprint Goal is the reason for the sprint. If that reason becomes pointless, carrying on is waste, and only whoever guards the value can judge that: the Product Owner.',
          ],
          simpler: [
            'Think of a fair to raise money for the school playground. If the playground is suddenly closed, the fair no longer makes sense. Only the organiser decides to call it off.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Mistakes, questions and an example',
          teach: [
            'Typical mistakes: a Product Backlog of 400 items nobody can oversee; a Sprint Backlog that is really the manager’s task list; a Definition of Done that only says “code written”, so testing slides to later.\n\nSharp questions: “What is the Product Goal, in one sentence?” “What is the goal of this sprint?” “May I see your Definition of Done, and is it actually used?”',
          ],
          why: [
            'A list nobody can oversee and a manager’s task list steer nothing. A goal in a sentence and a shared agreement on done quickly show whether the artefacts are really used.',
          ],
          simpler: [
            'Think of a garage so full that you cannot find anything. If you ask what you need today, you know what belongs at the front. A heap nobody can get through is not stock but a problem.',
          ],
          example: {
            kind: 'faded',
            text: 'A team is building an interface between the scales in a meat-processing plant and the MES. Product Goal: “Every batch gets the right weight in the MES automatically, without manual work.” Sprint Goal of sprint 4: “The scale on line 1 sends weights to the MES.”\n\nDefinition of Done: tested with real weighing data, checked by quality, installed on the acceptance environment (a copy of the real system for testing).\n\nEnd of sprint: 5 items chosen. 3 meet the Definition of Done. Item 4 is written but not checked by quality. Item 5 has not started.',
            ask: 'What does the team show at the Sprint Review, what happens to items 4 and 5, and was the Sprint Goal met?',
            reveal: 'Only the 3 items that meet the Definition of Done go into the review. Items 4 and 5 go back to the Product Backlog; the Product Owner decides where they come in the order. Whether the Sprint Goal was met depends on what the 3 items do: if the weights from line 1 already reach the MES, the goal is met, even though not all the chosen work made it. That is why a sprint goal is stronger than a list of tasks.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What you hear at reviews: “This one is basically done too, just needs a quick test. Shall we show it anyway?”',
      recall: [
        {
          q: 'In Scrum the team has a list of everything that could still be done to the product, the Product Backlog. Without a direction all sorts of things end up on it. Which agreement helps to choose what belongs on that list?',
          options: [
            'The Sprint Goal: what this one round has to deliver',
            'The Definition of Done: when a piece of work is finished',
            'The Product Goal: where the product needs to go',
            'The Increment: the piece of product that already works',
          ],
          answer: 'The Product Goal: where the product needs to go',
          why: 'The list covers many rounds, so you need a goal that looks as far ahead: the Product Goal. If a wish does not contribute to it, it can go. The Sprint Goal belongs to one round and the Definition of Done to work that is finished.',
        },
        {
          q: 'A Scrum Team plans a two-week round. It writes down what it will make and how (the Sprint Backlog). Halfway through one job turns out to need a different approach. Who changes that plan?',
          options: [
            'The Developers, because they do the work themselves',
            'The Product Owner, because they chose the wishes',
            'The Scrum Master, because they know the rules',
            'The manager, because they lead the department',
          ],
          answer: 'The Developers, because they do the work themselves',
          why: 'They are the first to notice that something is going differently and they know what still fits. If they have to wait for someone else, the work stands still. If the whole goal of the round is out of reach, they do talk to the Product Owner.',
        },
        {
          q: 'A software team works in rounds of two weeks and shows at the end what is done. “Done” means built and tested. One feature has been built but not tested. What does the team do with it?',
          options: [
            'Show it anyway, and mention that testing is still under way',
            'Count half of it towards the progress of this round',
            'Pick it up first in the next round, without discussion',
            'Leave it out and put it back on the list of work to do',
          ],
          answer: 'Leave it out and put it back on the list of work to do',
          why: 'If you show an untested feature, you suggest that users can start using it. If you leave it out, everyone knows there is still work to do. In Scrum the agreement on what “done” means is the Definition of Done, and the list is the Product Backlog.',
        },
        {
          q: 'A Scrum Team is spending two weeks building a link with a supplier. Halfway through the supplier goes out of business, so the goal of this round is gone. Who decides under Scrum whether the round is cancelled?',
          options: [
            'The Scrum Master, who watches how the team works',
            'The Product Owner, who watches what the work is worth',
            'The Developers together, who build the product',
            'The IT manager, who is in charge of the people',
          ],
          answer: 'The Product Owner, who watches what the work is worth',
          why: 'The question is whether carrying on still delivers anything, and that value is the Product Owner’s concern. The team can advise it, but does not decide. The Scrum Guide allows stopping only if the goal of the round no longer makes sense.',
        },
        {
          kind: 'order',
          q: 'A Scrum Team builds an app in short rounds, sprints. A user’s wish ends up in three places one after the other, in Scrum the artefacts. Put them in the order in which the work moves through them.',
          items: [
            'Product Backlog: the ordered list of everything that could improve the product',
            'Sprint Backlog: the work chosen for this sprint',
            'Increment: a concrete piece of working product that is done',
          ],
          why: 'The big list holds more than you can make in one round, so the team chooses part of it. Only from that chosen part can something get finished. What is done is added to the product: that is called an Increment.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'A Scrum Team keeps a list of all wishes, a plan for the current round and an agreement on when work is done. What tells you that something is wrong? Select all that apply.',
          options: [
            'The goal of the round is one clear sentence',
            'The list has hundreds of wishes and nobody can oversee it',
            'The Product Owner decides which wish is at the top',
            'The manager writes the plan for the round as a task list',
            'The agreement on “done” says nothing about testing',
          ],
          answers: [
            'The list has hundreds of wishes and nobody can oversee it',
            'The manager writes the plan for the round as a task list',
            'The agreement on “done” says nothing about testing',
          ],
          why: 'Nobody can put hundreds of wishes in order, so you do not know what comes first. If the manager writes the plan, it is no longer the team’s and nobody says when it does not fit. And untested work may still break when users get it.',
        },
      ],
      situation: {
        scene: 'Sprint Review at a maker of lift components. The team shows eight screens for a new quality system. For five of them the team lead says: “These are functionally done, testing is still running.” The quality manager nods, pleased. You have seen the Definition of Done on the wall: “tested by quality”.',
        ask: 'What do you do, now or afterwards?',
        model: 'Afterwards, with the Scrum Master and the Product Owner: “By your Definition of Done three screens are done, not eight. If we show eight, the quality manager thinks we are further along than we are. Can we start less and finish more next sprint, and put testing earlier in the sprint? Then what we show matches what really works.”',
        rubric: [
          'Picks a moment and audience where nobody loses face',
          'Refers to the team’s own Definition of Done',
          'Proposes a concrete change in how the work flows',
        ],
        pushback: {
          lines: [
            '“If we only show three screens, it looks as if we did nothing.”',
            '“Testing is just a formality, isn’t it? The code is good.”',
          ],
          model: '“I understand it feels bitter. But five screens that can still fail are a risk, not a result. Better three that work and an honest picture than eight and a surprise at go-live. And if testing really is a formality, it will be quick; then there is no reason to postpone it.”',
          rubric: [
            'Acknowledges the team’s feeling',
            'Names half-done work as a risk rather than a result',
            'Tackles “testing is a formality” at its core',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain the three Scrum artefacts, each with its commitment.',
      terms: [
        {
          term: 'Product Backlog',
          def: 'The ordered list of everything that could improve the product. The Product Owner decides the order.',
        },
        {
          term: 'Product Goal',
          def: 'The longer-term objective for the product; the commitment of the Product Backlog.',
        },
        {
          term: 'Sprint Backlog',
          def: 'The Developers’ plan for the sprint: the chosen work and how they will do it.',
        },
        {
          term: 'Sprint Goal',
          def: 'The single objective of the sprint; the commitment of the Sprint Backlog. Gives focus and room.',
        },
        {
          term: 'Increment',
          def: 'A concrete piece of working product that is done and adds to the Product Goal.',
        },
        {
          term: 'Definition of Done',
          def: 'The shared agreement on when work is really done; the commitment of the Increment.',
        },
      ],
    },
    {
      id: 'pm.agile.scrumfail',
      gist: 'Scrum often goes wrong through a proxy Product Owner, a mini-waterfall or ScrumBut; the Guide says Scrum only works as a whole.',
      title: 'Scrum for real: what goes wrong and what you ask',
      pre: [
        {
          q: 'A coach tells your team: “Without user stories and points you are not doing Scrum.” User stories are wishes in one sentence, points an estimate of size. Is that true according to the Scrum Guide, the official booklet?',
          options: [
            'Yes, stories and points are both mandatory',
            'Half true: points are required, stories are not',
            'No, you may use them, but they are not in it',
            'Half true: stories are required, points are not',
          ],
          answer: 'No, you may use them, but they are not in it',
          why: 'The Scrum Guide only mentions an ordered list of work. How you write that work down or estimate it is up to the team. Many teams use stories and points and that can be fine, but a team that uses something else is still doing Scrum.',
        },
      ],
      parts: [
        {
          id: 'changes',
          title: 'What changed in 2020',
          teach: [
            'The 2020 Scrum Guide changed a few things you still meet in older teams. The separate “Development Team” went: there is one Scrum Team, to stop us-and-them thinking between the Product Owner and the builders.\n\nSelf-organising became self-managing: the team decides who does what, when and how. The Product Goal and the three commitments were added. And the Guide became less prescriptive: the three fixed Daily Scrum questions and the rule of thumb of 10% of capacity for refinement were dropped.',
            'Many popular practices are not in the Guide: user stories, story points, velocity, burn-down charts. They can help, but anyone who says “Scrum requires it” is wrong.\n\nThe Guide calls burn-downs and similar charts useful, but says they do not replace empiricism: looking at what is actually done.',
          ],
          why: [
            'A framework that prescribes less lets teams choose how they work. What is not in the Guide is therefore a choice of the team and not a rule of Scrum.',
            'Stories, points and velocity are aids that teams pick up themselves. Whoever calls them a rule confuses an aid with the framework.',
          ],
          simpler: [
            'Think of the house rules of a sports club that are updated again and again. Old, detailed rules nobody followed disappear. The club steers by goals and lets the members decide how they train.',
            'Think of a restaurant where a tie is not compulsory. Many guests wear a tie anyway because it looks smart. Whoever then says the restaurant demands it is wrong.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'faults',
          title: 'Well-known mistakes',
          teach: [
            'Known mistakes. The proxy Product Owner: someone without a mandate who has to check every decision with the real boss. That slows everything. The Scrum Master as secretary: takes minutes, books meetings, but does not tackle impediments.\n\nAnd the mini-waterfall: week 1 analysis, week 2 building, and testing slides into the next sprint. Then you have a waterfall in two-week boxes, with all its drawbacks.',
          ],
          why: [
            'Each deviation puts the work or the power in the wrong place: without a mandate every decision waits, a secretary solves nothing, and phases one after another put the risk at the end of the sprint again.',
          ],
          simpler: [
            'Think of a counter where the clerk must walk to the boss for every question. The queue grows, because each decision takes as long as a walk. The customer gets nothing from a counter without authority.',
          ],
          ask: [
            'r1',
            'r2',
          ],
        },
        {
          id: 'scrumbut',
          title: 'ScrumBut',
          teach: [
            'ScrumBut is the name for “we do Scrum, but…”: but without a retrospective, but with three-month sprints, but without a Product Owner. The Guide says it itself: the framework is immutable as a whole; using only parts is possible, but the result is not Scrum.\n\nThat is not dogma for dogma’s sake. Each part you drop removes a piece of the feedback loop: no review, no customer reaction; no retrospective, no improvement.',
          ],
          why: [
            'Each part of Scrum closes a piece of the feedback loop: planning, building, showing, looking back. Remove a part and exactly that form of learning is missing, even if you still call it Scrum.',
          ],
          simpler: [
            'Think of a bridge with a gap in the road deck. Nearly the whole bridge is still there, but you cannot cross it. In the same way Scrum without parts is no longer Scrum, because the part that learns is missing.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'scan',
          title: 'Scanning a team',
          teach: [
            'What experts argue about: some experienced coaches think teams should outgrow the Guide after a few years; others see that “outgrowing” often means sliding back. There is little hard research on what Scrum delivers compared with other approaches; much of what you hear is experience, not proof.\n\nQuestions that work: “When did a retrospective last change anything?” “Can the Product Owner decide on their own?” “How much of last sprint’s work was really done?”',
          ],
          why: [
            'Whoever scans a team wants to know whether the feedback loop really turns. Questions about what the retrospective changed, who decides and what was really done expose that quickly.',
          ],
          simpler: [
            'Think of the periodic inspection of a car. The inspector does not look at the paint but at brakes and lights, because that is where the danger is. In the same way you look at what really works in a team, not at how tidy it looks.',
          ],
          example: {
            kind: 'faded',
            text: 'You do a short scan of the ERP team at a building-materials manufacturer. They have “done Scrum” for 6 months, but the board sees little progress. What you see:\n\n1. The Product Owner is a business analyst who takes every choice to the finance director; that takes 8 working days on average.\n2. Every sprint: week 1 analysis, week 2 building, testing in the next sprint.\n3. The retrospectives have produced the same points for 5 sprints: “test environment slow”, “requirements unclear”.\n4. The Scrum Master mostly books meetings.',
            ask: 'Which two points do you tackle first, and why those?',
            reveal: 'First point 1, the proxy Product Owner: waiting 8 working days for a decision, in a sprint of 10 working days, means almost every decision lands in the next sprint. Give the Product Owner a mandate within agreed limits, or make the finance director Product Owner for a few hours a week. Then point 3: a retrospective without action is a broken improvement loop. Have the Scrum Master escalate the slow test environment as an impediment above the team, with an owner and a date. Point 2 partly resolves once the test environment is faster.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in teams: “We do Scrum, but without the retrospective. We don’t have time for that.”',
      recall: [
        {
          q: 'According to the 2020 Scrum Guide a Scrum Team is self-managing. In one week four people get involved with your team. Who does something the team should decide for itself?',
          options: [
            'The department head, who hands out the tasks on Monday',
            'The Product Owner, who puts a new wish at the top of the list',
            'The Scrum Master, who asks why a job has been stuck for days',
            'The customer, who asks for another order at the review',
          ],
          answer: 'The department head, who hands out the tasks on Monday',
          why: 'Self-managing means the team decides who does what, when and how. What matters most is up to the Product Owner: putting that wish at the top is his job. In older versions of the Guide the team was called self-organising; you will still come across that word.',
        },
        {
          q: 'In a Scrum Team the Product Owner decides what gets built first. A team calls theirs a “proxy Product Owner”, and they do not mean it as a compliment. What is probably going on?',
          hint: 'Look at the word proxy: on whose behalf does such a person act, and how far does that go?',
          options: [
            'They stand in when the regular Product Owner is off',
            'They may not decide anything and have to ask first',
            'They work for the supplier that built it, not for the client',
            'They track what the team builds, but do not talk to users',
          ],
          answer: 'They may not decide anything and have to ask first',
          why: 'A proxy is a go-between. The team asks something, the proxy asks someone else, and meanwhile the work stands still or the team guesses. So give this person the power to choose, or put the person who really decides in that seat.',
        },
        {
          lintOk: 'Hybrid is a real term from the earlier lesson that one could wrongly stick on phases inside sprints.',
          q: 'A team works in two-week rounds. It works everything out in week 1, builds in week 2 and only tests in the next round. So at the end of a round nothing is done. What do you call this?',
          options: [
            'Kanban: starting work when a place is free',
            'A hybrid approach: fixed plan and agile mixed',
            'Refinement: clarifying and cutting wishes in advance',
            'A mini-waterfall: fixed phases in sequence, but shorter',
          ],
          answer: 'A mini-waterfall: fixed phases in sequence, but shorter',
          why: 'The old order of working out, building and testing is still there, only in smaller pieces. A mistake surfaces a round later, and users have nothing to try after two weeks. It is better for the team to take on less at once and finish it within the round.',
        },
        {
          q: 'A team took on 20 items for its sprint, and its Definition of Done includes testing. At the end, 13 are built and tested, 4 are built but still untested and 3 have not been started. What share of the items is really done?',
          options: [
            '65%',
            '85%',
            '76%',
            '35%',
          ],
          answer: '65%',
          why: 'Only the 13 built and tested items are done: 13 / 20 = 65%. Untested work is not done yet, and the items never started stay in the total of 20.',
        },
        {
          kind: 'match',
          q: 'A team works with Scrum, so in short rounds with fixed meetings, but it leaves things out to save time. What does the team lose?',
          pairs: [
            [
              'It shows the client nothing at the end (no Sprint Review)',
              'The reaction of clients to what is done',
            ],
            [
              'It does not look back on its own work (no retrospective)',
              'Improvement of its own way of working',
            ],
            [
              'It makes a round three months long',
              'The chance to notice a wrong goal quickly',
            ],
          ],
          why: 'In the Sprint Review clients see the result, so without it you keep building on an assumption. In the retrospective the team looks at itself, so without it the same irritations return. And after three months you only notice a mistake once a lot has been built on it.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'A team says it works with Scrum: short rounds, a look back after each round and one person who chooses what comes first. You want to know whether it really works that way. Which questions help? Select all that apply.',
          options: [
            'What has really changed after the last few look-backs?',
            'How many points does the team make per round on average?',
            'Can the person who chooses what comes first really decide?',
            'How much of the work from the last round was really done?',
            'Which software do you use to keep the board?',
          ],
          answers: [
            'What has really changed after the last few look-backs?',
            'Can the person who chooses what comes first really decide?',
            'How much of the work from the last round was really done?',
          ],
          why: 'Scrum works if something gets finished each round, the look back changes something and someone can really choose. These three ask about that. Which software the team uses or how many points it gives itself says nothing about what users get.',
        },
      ],
      situation: {
        scene: 'The operations director of a kitchen manufacturer asks you: “Our IT team has done Scrum for a year. They’re cheerful, but I see nothing change in the factory. Should we stop?” He has twenty minutes.',
        ask: 'Which questions do you ask to get a picture in twenty minutes?',
        model: '“What has actually gone into use in the factory in the last quarter? Who is the Product Owner, and can they decide on their own? Do people from the floor come to the Sprint Review? And what has changed because of a retrospective?” Often the team works fine, but the factory is not at the table. Then the answer is not to stop, but to bring the floor in and steer by what is in use.',
        rubric: [
          'Asks about results in use, not activity',
          'Tests the Product Owner’s mandate and the floor’s involvement',
          'Gives a direction rather than a yes or no on stopping',
        ],
        pushback: {
          lines: [
            '“I don’t have time to sit in reviews. That’s what I have an IT manager for.”',
            '“To me Scrum is just a way for IT to avoid deadlines.”',
          ],
          model: '“You don’t have to be there, but someone who knows your factory should, like a production manager, one hour every two weeks. And deadlines are fine: agree a date for what must be live at minimum. Then you see every two weeks whether the team is moving toward it, instead of after a year.”',
          rubric: [
            'Asks for a representative’s time, not the director’s own',
            'Shows that deadlines and Scrum go together',
            'Makes progress visible and checkable for him',
          ],
        },
      },
      sayIt: 'In 60 seconds, name three signs that a team does Scrum without the return, and what you would ask for each.',
      terms: [
        {
          term: 'Self-managing',
          def: 'The team decides who does what, when and how. Replaced “self-organising” in the 2020 Scrum Guide.',
        },
        {
          term: 'Proxy Product Owner',
          def: 'Someone called Product Owner who has no mandate and must check every decision with someone else.',
        },
        {
          term: 'Mini-waterfall',
          def: 'Analysis, building and testing in sequence within or across sprints, so work is not done at the end of a sprint.',
        },
        {
          term: 'ScrumBut',
          def: '“We do Scrum, but…”: Scrum with parts left out, so pieces of the feedback loop disappear.',
        },
      ],
    },
    {
      id: 'pm.agile.stories',
      gist: 'A user story is “As a [role] I want [something], so that [value]”: a card for a conversation, with acceptance criteria that make it testable.',
      title: 'User stories: describing work from the user’s side',
      pre: [
        {
          q: 'You are having a downtime overview built. The builder has to make small choices along the way, when you are not there. Which assignment helps him most with that?',
          options: [
            '“Make a table with code and line, so that we can store stops”',
            '“As a shift leader I want the top 3 stop causes, so that handovers stay short”',
            '“Build screen 4 from the requirements document, because management wants it in May”',
            '“Improve the downtime report, so that it is faster and clearer than now”',
          ],
          answer: '“As a shift leader I want the top 3 stop causes, so that handovers stay short”',
          why: 'If the builder knows who uses it and that the handover has to stay short, he makes three lines and not a ten-page report. “Faster and clearer” sounds like a reason, but does not say for whom or for what. And a date in May does not help him choose.',
        },
      ],
      parts: [
        {
          id: 'template',
          title: 'The template',
          teach: [
            'A user story is a short description of something a user wants, in their own words. The common template is usually credited to the British company Connextra, around 2001: “As a [role] I want [something], so that [value].”\n\nFor example: “As an operator on line 3 I want to pick a cause in two taps when the line stops, so that the shift leader knows where the time went.” The “so that” is the most important part: it says why.',
          ],
          why: [
            'A description from the user’s side says who needs something and why. Then the team can choose the solution itself, instead of building a prescribed technique.',
          ],
          simpler: [
            'Think of a guest phoning reception: “I need a quiet room, because I have to present early tomorrow.” Reception now knows why and can find the best room. “Give me that room” says nothing about the purpose.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'threecs',
          title: 'The three Cs',
          teach: [
            'A story is not a specification. Ron Jeffries, one of the creators of Extreme Programming (an early agile method), described the three Cs in 2001.\n\nCard: the story fits on a card, as a reminder. Conversation: the details come from a conversation between users and builders. Confirmation: agreements on how you check that it works. So the card is a promise of a conversation, not a contract.',
          ],
          why: [
            'A card is too small for all the details, and that is the point: the details come from the conversation, where questions and misunderstandings are settled on the spot. The agreement on checking shows later whether it is right.',
          ],
          simpler: [
            'Think of the label on a moving box: “kitchen”. It says where the box belongs, not what is inside. What exactly is inside you ask the person who packed it, at the moment you unpack it.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'criteria',
          title: 'Acceptance criteria',
          model: { id: 'pm.agile.stories.criteria', after: 0 },
          teach: [
            'Those checking agreements are called acceptance criteria: concrete, testable conditions the story must meet to be accepted.\n\nFor the downtime story: “The pick list shows at most 8 causes.” “Picking works with work gloves on.” “The choice appears in the shift leader’s overview within 1 minute.” Without such criteria nobody knows when the story is done, and the argument only starts at delivery.',
          ],
          why: [
            'Without a check agreed up front nobody knows when a story is done, and the discussion only starts at delivery. A testable condition turns an opinion into a check.',
          ],
          simpler: [
            'Think of a driving test. The examiner checks things that are known in advance, such as stopping at a red light and using the mirrors. You know beforehand what passing means, so there is no quarrel afterwards.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'epic',
          title: 'Epics and backlog items',
          teach: [
            'An epic is a big story that is too large for one sprint, such as “As a plant manager I want to see OEE (Overall Equipment Effectiveness: availability × performance × quality) per line.” You later cut an epic into smaller stories.\n\nStories and epics are kinds of Product Backlog items: the items on the ordered list of work. The Scrum Guide prescribes no format; user stories are a popular choice, not an obligation.',
          ],
          why: [
            'A big idea does not fit in one sprint and cannot be estimated or delivered. Cutting it creates pieces the team can pick up, while the big idea keeps the overview.',
          ],
          simpler: [
            'Think of writing a book. The book is the big idea and cannot just be written in a rush. You write chapter by chapter, and each chapter you can plan and finish.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Mistakes and an example',
          teach: [
            'Typical mistakes: technical tasks dressed up as stories (“As a developer I want a database”); stories without a “so that”; and roles like “the user”, when an operator wants something very different from a planner.\n\nWhat experts argue about: some find the template schoolmasterly and just write a clear sentence with criteria. Fine, as long as who, what and why are in it. Ask of every story: “Who notices when this is done, and how?”',
          ],
          why: [
            'A task like “build a database” says nothing about who needs it. A role like “the user” hides that an operator and a planner want something quite different, so the story really touches nobody.',
          ],
          simpler: [
            'Think of buying a present for the whole family without asking what they want. “For the family members” sounds sensible, but nobody is happy with it. You have to know who gets it and why.',
          ],
          example: {
            kind: 'worked',
            text: 'A planner at a steel-door manufacturer delivers a 30-page requirements document for a new planning screen. You help the Product Owner turn it into stories.\n\nFrom page 4: “The system must show the load on all machines.” Who needs that, and what for? After a 10-minute conversation with the planner it becomes: “As a planner I want to see the load on each welding robot for the next 5 working days, so that I can put rush orders on a robot with room.”\n\nAcceptance criteria: load in hours per day; red above 90% of available time; refreshes every 15 minutes. From the 30 pages come about 25 stories, and 6 pages turn out to deliver nothing to anyone.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear in teams: “That story is too vague. What exactly does the planner mean by ‘overview’?”',
      recall: [
        {
          q: 'A user story often has the form “As a [role] I want [something], so that [value]”. What is the most important part of it?',
          options: [
            'The role: who wants it',
            'The “I want”: what gets built',
            'The estimate: how many points the story is worth',
            'The “so that”: why it is needed',
          ],
          answer: 'The “so that”: why it is needed',
          why: 'If you know why someone wants it, you may find something simpler that helps too. If it only says what to build, the team builds exactly that, even if it helps nobody.',
        },
        {
          q: 'A colleague writes a wish on a card and hands it to the programmers: “That is all you need.” According to Ron Jeffries a wish needs three things, with three Cs. Which are they?',
          options: [
            'Card, Conversation, Confirmation: a note, a talk and a check',
            'Card, Conversation, Contract: a note, a talk and a signed deal',
            'Customer, Conversation, Commitment: a client, a talk and a promise',
            'Card, Code, Check: a note, the programming and an inspection',
          ],
          answer: 'Card, Conversation, Confirmation: a note, a talk and a check',
          why: 'A card does not hold what someone really means. It reminds you to talk about it. In that conversation you hear the details, and you agree how you will be able to tell that it works. Here the colleague skips the last two.',
        },
        {
          q: 'A team writes a user’s wish on a card: a user story. Before it starts building, it also agrees acceptance criteria. What are those?',
          options: [
            'The customer’s signature under the contract for the story',
            'The hours budget the team agreed for the story',
            'Concrete, testable conditions a story must meet',
            'The place of the story in the backlog order',
          ],
          answer: 'Concrete, testable conditions a story must meet',
          why: 'They make clear when the story is done, before the team starts. Without those conditions the builder thinks the job is finished while the user still misses something. How many hours it takes or what comes first is not in them.',
        },
        {
          q: 'A Scrum Team writes down users’ wishes as stories. About one story they say: “That is an epic.” What do they mean?',
          hint: 'Compare it with a story: why would a team give something a different name?',
          options: [
            'A story that is done and has been shown in the review',
            'A story too big for one sprint, cut up later',
            'A bug with the highest priority on the backlog',
            'The stories that get finished in one sprint',
          ],
          answer: 'A story too big for one sprint, cut up later',
          why: 'For example: “Team leaders can keep track of downtime.” That is too much for a few weeks, so the team later cuts smaller stories from it, such as only showing the top 3 causes. For what comes months from now, the rough idea is enough.',
        },
        {
          kind: 'all',
          q: 'Your team writes wishes as: “As [who] I want [what], so that [why].” That tells programmers for whom and why they are making something. What goes wrong here? Select all that apply.',
          options: [
            '“As a developer I want a database”',
            'Saying in one sentence who wants it, what they want and why',
            'Leaving out the “so that” part because it seems obvious',
            'Agreeing beforehand how the team will see that a wish is met',
            'Writing “as a user” for operators and planners together',
          ],
          answers: [
            '“As a developer I want a database”',
            'Leaving out the “so that” part because it seems obvious',
            'Writing “as a user” for operators and planners together',
          ],
          why: 'A developer who wants a database does not say what a user gains from it. Without “so that” nobody knows whether there is a better solution. And an operator is looking for something different from a planner, so “the user” does not help you choose.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A planner tells you what he wants from a new program. You write it down as a user story: “As …, I want …, so that …”. In what order do you fill in these three pieces?',
          items: [
            'The planner',
            'Seeing which machine is free',
            'Fitting in a rush order quickly',
          ],
          why: 'The planner needs it. He wants something from the program: to see which machine is free. Fitting in a rush order quickly is why he wants that. If you swap the wish and the reason, the team may build a button for rush orders, while a list of free machines was enough.',
        },
      ],
      situation: {
        scene: 'A quality manager at a medical-device manufacturer emails the IT team: “We need better deviation registration. Please by the end of the quarter.” The Product Owner asks you to help work out how to put this on the backlog.',
        ask: 'How do you help him turn it into useful stories?',
        model: '“Let’s first talk to the quality manager and two people who report deviations. Who reports, who assesses, what goes wrong now? From that we write stories with a so that, for example: as an operator I want to report a deviation with a photo from the line, so that quality can decide within an hour. For each story we agree acceptance criteria. The whole request goes on top as an epic, so the big goal stays visible.”',
        rubric: [
          'Talks to the real users before anything is written down',
          'Gives an example story with role, want and why',
          'Mentions acceptance criteria and the epic as an umbrella',
        ],
        pushback: {
          lines: [
            '“I don’t have time for conversations. I said it clearly, didn’t I: better registration?”',
            '“Can’t you just copy the system from our other site?”',
          ],
          model: '“I understand. Half an hour with you and one reporter saves us weeks of building something that doesn’t quite fit. And that other site is a good starting point: let’s bring their screen to that conversation and see what is different for you.”',
          rubric: [
            'Keeps the time request small and shows the gain',
            'Uses the copy suggestion as a starting point',
            'Holds to the conversation with a real user',
          ],
        },
      },
      sayIt: 'Say out loud a user story with three acceptance criteria for an operator on a production line, and explain why the so-that part matters.',
      terms: [
        {
          term: 'User story',
          def: 'A short description of what a user wants and why, often as: “As a [role] I want [something], so that [value].”',
        },
        {
          term: 'Three Cs',
          def: 'Card, Conversation, Confirmation: a story is a reminder, details come from a conversation, and there are agreements on how you check.',
        },
        {
          term: 'Acceptance criteria',
          def: 'Concrete, testable conditions a story must meet to be accepted.',
        },
        {
          term: 'Epic',
          def: 'A story too big for one sprint that is later cut into smaller stories.',
        },
      ],
    },
    {
      id: 'pm.agile.refine',
      gist: 'Refinement slices backlog items vertically into small, estimable pieces that each deliver something that works; INVEST is the checklist for a good story.',
      title: 'Refinement: getting the backlog ready',
      pre: [
        {
          q: 'A factory wants to report breakdowns, divide them over technicians and see a report of them. A software team will build that in eight weeks, in rounds of two weeks. What does the team best start with?',
          options: [
            'With a complete design, so that it fits together later',
            'With the database, because the rest builds on that',
            'With the screens, so that the factory sees what it will be',
            'With reporting a breakdown, so that it fully works',
          ],
          answer: 'With reporting a breakdown, so that it fully works',
          why: 'After two weeks the factory can then already report breakdowns, and the team hears in time what has to change. With a database or a screen that does nothing, the factory cannot do anything. A piece that works from screen to database is a slice of the cake instead of a layer.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What refinement is',
          teach: [
            'Refinement is the ongoing work of refining the Product Backlog: cutting items into smaller, more precise pieces, adding details and acceptance criteria, and sizing them. It is not a separate Scrum event; most teams plan a fixed slot for it, often an hour or two a week.\n\nThe Developers who will do the work do the sizing. The Product Owner explains what is needed and why.',
          ],
          why: [
            'An item that is too vague or too big holds up Sprint Planning. By refining the list continuously there is always ready work to choose from. The Developers size it, because they know what the work involves.',
          ],
          simpler: [
            'Think of a hair salon where the appointment book is arranged in advance: who comes when and for which treatment. Without a clear book the staff stand finding out on the spot what everyone wants, and customers wait.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'invest',
          title: 'INVEST',
          teach: [
            'A well-known checklist for a good story is INVEST, from Bill Wake in 2003. Independent: as separate as possible from other stories. Negotiable: details are open to discussion. Valuable: gives the user something. Estimable: the team can size it. Small: fits easily in a sprint. Testable: you can check that it works.\n\nIf a story fails on a letter, you know what to do in refinement.',
          ],
          why: [
            'Each letter names a property that lets a story move smoothly through a sprint. If a story scores badly on a letter, that letter points straight to the repair.',
          ],
          simpler: [
            'Think of the checklist for a guest room: clean bedding, a towel, a lamp by the bed. If something is missing, you know at once what still has to happen before the guest arrives.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'splitting',
          title: 'Story splitting',
          teach: [
            'The hardest part is story splitting: cutting a big story into smaller ones that each still deliver something working. Don’t cut horizontally into layers (database, logic, screen), because then no piece gives the user anything.\n\nCut vertically, like slices of cake: by step in the work process, by rule, by line or by product type. The simplest variant first, then the exceptions.',
          ],
          why: [
            'Cutting a story into layers only delivers something to the user at the end, so feedback stays away. A slice through all the layers already works and shows whether the approach is right, even if it is small.',
          ],
          simpler: [
            'Think of a lasagne. Eating only the top layer is not a meal, but a corner through all the layers already tastes of the whole thing. In the same way each piece of a story must work through all the layers.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'ready',
          title: 'Definition of Ready and ordering',
          teach: [
            'Many teams use a Definition of Ready: a checklist for when a story is ready to enter a sprint, such as “acceptance criteria known, dependencies sorted”. It is not in the Scrum Guide. Beware of it becoming a new gate where everything waits.\n\nOrdering is deciding the sequence of the backlog. The Product Owner does it on value, risk and dependencies: often first what delivers a lot or removes a lot of uncertainty.',
          ],
          why: [
            'A checklist up front stops a story getting stuck halfway, but a strict checklist becomes an obstacle itself. What delivers a lot or removes a lot of uncertainty goes to the front, because that is where most can be learned.',
          ],
          simpler: [
            'Think of the entrance to a theme park: a ticket is enough to get in. If the entrance also demands all sorts of extra proof, a queue forms that can no longer be cleared.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'mistakes',
          title: 'Pitfalls and an example',
          model: { id: 'pm.agile.refine.mistakes', after: 0 },
          teach: [
            'For you as a Lean consultant: refinement resembles work preparation in maintenance. A job that goes to the floor without parts and drawings gets stuck; so does a story without criteria.\n\nTypical mistakes: refinement as a long meeting with the whole team about items for six months from now; or no refinement at all, so Sprint Planning takes hours. Ask: “Are the top items on the backlog ready for the next two sprints?”',
          ],
          why: [
            'A job without parts and drawing gets stuck on the floor, and so does a story without criteria. Meeting too long about distant items wastes time, because what will be built in half a year changes in the meantime.',
          ],
          simpler: [
            'Think of planning holidays. The booking for next week needs details, the trip later this year does not yet. Whoever sorts out everything for later now wastes effort, because prices and plans will still change.',
          ],
          example: {
            kind: 'worked',
            text: 'At a window-frame manufacturer the backlog says: “As a planner I want the system to spread all orders over the saws automatically, so that I don’t spend an hour a day puzzling.” The team estimates 3 sprints.\n\nIn refinement you cut vertically. Story 1: spread over 1 saw, standard profiles only. Story 2: over all 3 saws. Story 3: rush orders go first. Story 4: account for changeover time (the time to set a machine up for another profile).\n\nStory 1 fits in one sprint, and after 2 weeks the planner can already use it on one machine. The team learns straight away whether the spreading rules are right.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What engineers say: “Cut it to one machine and standard profiles first. The exceptions come after.”',
      recall: [
        {
          lintOk: 'Specific comes from SMART, a memory aid almost everyone knows, which makes the mix-up believable.',
          q: 'A wish is ready to build if it meets six points, with the initials INVEST. One point is about size. The team works in two-week rounds. What does the S ask for?',
          options: [
            'Small: the team can easily finish it within one round',
            'Specific: the text says in detail what has to be made',
            'Simple: there is no technical risk in the work',
            'Sprint-ready: the team has already sized and discussed it',
          ],
          answer: 'Small: the team can easily finish it within one round',
          why: 'If a wish does not fit in one round, nothing is done after two weeks and nobody can try anything. So the S stands for Small. The other letters: Independent (can be built on its own), Negotiable, Valuable, Estimable and Testable.',
        },
        {
          q: 'An app for faults is too big to build in two weeks, so the team cuts it into pieces. After each piece mechanics must be able to try something. How does the team cut?',
          options: [
            'First the whole database, then the rules, then the screen',
            'Per type of fault, with everything needed for it',
            'Per programmer, so that people have their own piece',
            'Per week, so that the pieces fit well into the diary',
          ],
          answer: 'Per type of fault, with everything needed for it',
          why: 'One type of fault with database, rules and screen is small, but it really works. If you build the whole database first, a mechanic has no use for it until the screen is ready too. This is called vertical slicing: through all the layers of the software.',
        },
        {
          lintOk: 'The Guide has artefacts and commitments; someone unsure that there are three could believe in a fourth.',
          q: 'Your team wants a checklist that a wish must meet before you start building it (a Definition of Ready). A colleague says Scrum requires one. Is that true according to the Scrum Guide?',
          options: [
            'No, many teams use one, but it is their own choice',
            'No, the Scrum Guide in fact advises a team against such a list',
            'Yes, without that list a team may not plan a round',
            'Yes, the team goes through it in the daily meeting',
          ],
          answer: 'No, many teams use one, but it is their own choice',
          why: 'The Scrum Guide does not mention such a checklist: it neither requires nor forbids one. It only says that a wish must be small enough for one round. A checklist can help to stop vague wishes. You make it up yourselves, so you may also change it or throw it away.',
        },
        {
          lintOk: 'Letting the budget holder size work is common in firms; the Guide puts it with the Developers.',
          q: 'A Scrum Team has a list of wishes for its product. Each wish needs a note of how big the work is. Who estimates that according to the Scrum Guide?',
          options: [
            'The Product Owner, who knows the value',
            'The Scrum Master, who guards the process',
            'The Developers who will do the work',
            'The manager, who carries the budget',
          ],
          answer: 'The Developers who will do the work',
          why: 'An estimate by someone who does not do the work often misses the tricky parts. Besides, a team does not feel bound by someone else’s number. The Product Owner helps by explaining what they want and what may be simpler.',
        },
        {
          kind: 'all',
          q: 'A Scrum Team looks at new wishes only on the day it plans the next round. That takes four hours, because many wishes are unclear or too big. What do you advise? Select all that apply.',
          options: [
            'Set up a fixed meeting for it, because the Scrum Guide demands one',
            'Clear up wishes along the way and split the big ones',
            'Let the people who will build it estimate how big a wish is',
            'Work out the wishes for the whole year now',
            'Start with the wishes that are up soon',
          ],
          answers: [
            'Clear up wishes along the way and split the big ones',
            'Let the people who will build it estimate how big a wish is',
            'Start with the wishes that are up soon',
          ],
          why: 'This preparation is called refinement. It happens along the way, as often as the team needs it; the Scrum Guide does not prescribe a fixed meeting. The builders estimate, because they know what the work involves. Wishes for six months from now may still change, so you leave those.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A shift leader wants all faults from all lines in one app. That is too big to build in two weeks. Put the steps in the order in which you cut up the wish.',
          items: [
            'Divide the wish into pieces that are each usable, such as per line',
            'Choose the simplest of those pieces and build it first',
            'Add the exceptions to it, each as a piece of its own',
          ],
          why: 'Only when you see the pieces side by side do you know which is the simplest. You build that first: shift leaders try it, and their reaction may change the rest. If you start with the exceptions, you are adding details to something that does not exist yet.',
        },
      ],
      situation: {
        scene: 'Refinement at the MES team of a car-seat manufacturer. Top of the backlog: “Full traceability of every component in every seat.” The team has stared at it for half an hour and says: “That’s at least three months.” The Product Owner wants it in the next sprint anyway.',
        ask: 'How do you move the conversation forward?',
        model: '“What is the smallest piece of traceability the plant already benefits from now?” For example: for one safety-critical part, the seat-belt pretensioner, on one line, link the serial number to the seat. That fits in one sprint and gives quality an immediate answer in a recall. Then expand step by step: more parts, more lines, supplier data. The Product Owner picks the order by risk.',
        rubric: [
          'Looks for the smallest vertical slice with real value',
          'Picks an example based on risk',
          'Shows how it then expands step by step',
        ],
        pushback: {
          lines: [
            '“Half traceability is worthless. The customer demands all of it.”',
            '“If we start that small, we’ll have to rebuild everything later.”',
          ],
          model: '“The customer demands all of it in the end, agreed. But with the most critical part first you already shrink the biggest risk, and learn how the link works on the floor. You avoid rebuilding by building the first slice right for expansion. Everything at once in three months is the biggest risk.”',
          rubric: [
            'Acknowledges the customer’s end goal',
            'Explains that the first slice cuts risk and yields learning',
            'Addresses the rebuild concern concretely',
          ],
        },
      },
      sayIt: 'Take a big request from a factory and cut it out loud into four vertical stories, simplest first.',
      terms: [
        {
          term: 'Refinement',
          def: 'Ongoing refining of the Product Backlog: cutting, adding details and criteria, sizing.',
        },
        {
          term: 'INVEST',
          def: 'Checklist for a good story: Independent, Negotiable, Valuable, Estimable, Small, Testable.',
        },
        {
          term: 'Story splitting',
          def: 'Cutting a big story vertically into smaller ones that each deliver something working.',
        },
        {
          term: 'Definition of Ready',
          def: 'A team agreement on when a story is ready to enter a sprint. Not in the Scrum Guide.',
        },
        {
          term: 'Ordering',
          def: 'Deciding the sequence of the backlog on value, risk and dependencies. The Product Owner’s job.',
        },
      ],
    },
    {
      id: 'pm.agile.points',
      gist: 'Estimate relatively in story points and discuss big differences in planning poker; use the spread of velocity, not a single average.',
      title: 'Story points, planning poker and velocity',
      pre: [
        {
          q: 'A software team gives the wishes on its list (stories) a number of story points: 1, 2, 3, 5, 8 and so on. What do those points measure?',
          hint: 'A team gives points before it knows the hours. What can it already judge then?',
          options: [
            'Hours of work per person, rounded up to whole days',
            'The value of the story to the customer, in euros or points',
            'Size relative to other stories, uncertainty included',
            'The number of lines of code the story will roughly need',
          ],
          answer: 'Size relative to other stories, uncertainty included',
          why: 'Story points are relative: work, complexity and uncertainty together, compared with other stories. A 5 is roughly twice as big as a 2 or 3. They are deliberately not hours.',
        },
      ],
      parts: [
        {
          id: 'relative',
          title: 'Relative estimating',
          teach: [
            'People are bad at absolute estimates (“how many hours?”) but reasonable at comparing (“is this bigger or smaller than that?”). Relative estimation uses that: you compare new work with work you know.\n\nStory points are a number for the relative size of a story: how much work, how complex and how uncertain together. A story of 8 is about four times as big as one of 2. Points are per team; team A’s 5 is not team B’s 5.',
          ],
          why: [
            'Comparing comes more naturally to us than absolute estimating, because you have an anchor. So points belong to the team that made them: a 5 only means something compared with that team’s other stories.',
          ],
          simpler: [
            'Think of buying coats. You do not measure every coat, you say this coat is bigger than that coat. Comparing is quick and mostly right. But size M at a brand is not size M at another brand.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'fibonacci',
          title: 'The Fibonacci sequence',
          teach: [
            'Teams usually pick from a modified Fibonacci sequence: 1, 2, 3, 5, 8, 13, 20, 40, 100. The gaps grow with the numbers, because with big work you can be less precise too. Hesitating between 8 and 13 means: it is big and uncertain, maybe cut it.\n\nPoints come from Extreme Programming: “ideal days” were renamed, because stakeholders didn’t understand why an ideal day took about three real days. Ron Jeffries wrote in 2019, half joking, that he may have invented them and is sorry now.',
          ],
          why: [
            'A sequence with growing gaps prevents false precision: for big work the difference between 14 and 15 cannot be estimated. Doubt between two numbers points to work that is big and uncertain.',
          ],
          simpler: [
            'Think of how you name a distance: “a short walk”, “a good bike ride”, “a long drive”. The further away, the coarser the steps. Being more exact would only give false certainty.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'poker',
          title: 'Planning poker',
          teach: [
            'Planning poker is a way of estimating together, described by James Grenning in 2002. Everyone has cards with the sequence. The Product Owner reads out a story, everyone picks a card silently, and all turn them over at once.\n\nIf they are far apart, say 3 and 13, the highest and lowest explain why. That conversation is the value: one person sees a risk the other misses. Then another round.',
          ],
          why: [
            'If everyone picks silently and reveals at once, nobody copies the others. A big difference shows that one person knows or sees something the other misses, and that conversation is what makes estimating worthwhile.',
          ],
          simpler: [
            'Think of a jury at a talent show holding up scores at the same moment. Nobody can echo another. If a score is far off, those jury members explain what they heard.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'velocity',
          title: 'Velocity as a range',
          model: { id: 'pm.agile.points.velocity', after: 0 },
          teach: [
            'Velocity is the number of points a team finishes per sprint, by the Definition of Done. Over several sprints it gives a range for how much work fits in the coming sprints.\n\nUse the spread, not one average. A team that does 18 to 30 points should not be planned at 30. Velocity only works when the points come from the same team and the way of estimating stays stable.',
          ],
          why: [
            'Velocity is a measurement from this team’s past. As long as the work and the way of estimating stay the same, it says what fits in the coming sprints. An average hides the spread.',
          ],
          simpler: [
            'Think of a courier who delivers parcels every day: plenty on a busy day, few on a quiet day. Whoever promises everything will be delivered tomorrow, based on the best day, often falls short.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'target',
          title: 'Not a productivity measure',
          teach: [
            'For you as a Lean consultant: velocity looks like output per shift, but it is not a productivity measure. As soon as a manager makes it a target, teams estimate more generously and velocity rises without more being done.\n\nWhat experts argue about: some prefer simply counting items, because that forecasts as well as points when items are small and roughly similar in size. Ask: “What do we use these points for, and who looks at them?”',
          ],
          why: [
            'As soon as velocity becomes a target, the measure beats the work: estimating gets looser and the number rises without more being done. Counting items works just as well if they are small and about the same size.',
          ],
          simpler: [
            'Think of a step counter. Whoever is given a target number of steps starts shaking the counter instead of walking. The counter rises, the health does not.',
          ],
          example: {
            kind: 'faded',
            text: 'A team at a tow-bar manufacturer is building a customer portal. Velocity over the last 6 two-week sprints: 21, 25, 18, 30, 24, 22 points. Total 140, average 140 / 6 = 23.3 points per sprint.\n\nFor the first version 120 points remain on the backlog. The sales director asks: “When will it be done?”\n\nA single number (120 / 23.3 = 5.1, so 6 sprints because you need whole sprints) suggests a certainty that isn’t there.',
            ask: 'Work out a range using the fastest and slowest sprint. How many sprints, and how many weeks, will it be?',
            reveal: 'Fastest sprint, 30 points: 120 / 30 = 4 sprints. Slowest, 18 points: 120 / 18 = 6.7, so 7 sprints. Range: 4 to 7 sprints, or 8 to 14 weeks. Most likely 6 sprints, 12 weeks. Add: this only holds if the backlog doesn’t grow, and backlogs almost always grow. Agree to update the range after every sprint.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear from managers: “Team B does 40 points a sprint and team A only 25. What is team A doing wrong?”',
      recall: [
        {
          q: 'A team finishes 35, 43, 19 and 39 points in four sprints (rounds). In the third sprint it also started a job of 8 points that was not finished. What is its average pace (velocity), in points per sprint?',
          options: [
            '36',
            '34',
            '39',
            '31',
          ],
          answer: '34',
          why: 'Only finished points count: 35 + 43 + 19 + 39 = 136, and 136 / 4 = 34. The unfinished 8 points are not added, and the slow sprint stays in the average.',
        },
        {
          q: 'Your team estimates how big jobs are with cards: 1, 2, 3, 5, 8 and so on. Each step is roughly the sum of the two before it, so that you do not pretend to be precise about big work. Which card comes after 8?',
          options: [
            '13',
            '16',
            '20',
            '21',
          ],
          answer: '13',
          why: '5 plus 8 is 13. The bigger the job, the less you know about it exactly, so choosing between 13 and 14 makes no sense. The series follows that of the mathematician Fibonacci. After 13 the cards round to 20 instead of 21.',
        },
        {
          q: 'Your team is estimating how big a job is. Everyone silently picks a card and turns it over at the same time (planning poker). One colleague has 3, another 13. What do you do?',
          hint: 'Ask yourself what a gap that large says about how each of the two sees the work.',
          options: [
            'You take the average of the numbers, so 8, and move on',
            'The team votes between 3 and 13, and the majority decides',
            'The highest estimate wins, because that keeps you safe',
            'Those two explain why, and then you estimate again',
          ],
          answer: 'Those two explain why, and then you estimate again',
          why: 'A gap that big means one of the two knows something or has forgotten something. One may know of a tricky link, the other of an existing solution. If you take the average or hold a vote, you never hear it. After the explanation everyone estimates with the same knowledge.',
        },
        {
          q: 'Teams give their jobs points for how big they are (story points). Team A makes 30 points a round, team B 50. So a manager wants to know why A is lagging behind. What do you say?',
          hint: 'Compare it with hours or metres: what fixes how big one point is?',
          options: [
            '“You cannot tell from this: a 5 in A need not be a 5 in B.”',
            '“Those points are confidential: they are meant for the team itself.”',
            '“Team B works longer hours, so this comparison is unfair.”',
            '“That is right, as long as both teams have rounds of equal length.”',
          ],
          answer: '“You cannot tell from this: a 5 in A need not be a 5 in B.”',
          why: 'Each team decides for itself how big a point is, based on its own work. So with 50 points B may do as much as A, or less. If you compare teams this way, they mostly start estimating more generously. It is like measuring in paces: a tall colleague needs fewer of them.',
        },
        {
          kind: 'match',
          q: 'A team estimates each job in points. Velocity is the number of points it finishes per sprint. What do you say in each situation?',
          pairs: [
            [
              'The points per sprint go up, but no more work gets done',
              '“We have started to estimate the same jobs higher”',
            ],
            [
              'The sprints gave 18 to 30 points, and the team now plans 30',
              '“Use that whole spread, not the best sprint”',
            ],
            [
              'The jobs are small and about the same size',
              '“Then you might as well simply count the jobs”',
            ],
          ],
          why: 'If you judge a team on points, it simply gives the same job a higher number. If you plan on the best round ever, you almost always fall short. And if the jobs are the same size, you may as well count them.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A team estimates together how big a job is, using cards with a number on them (planning poker). Put the steps in the right order.',
          items: [
            'The Product Owner reads out a wish',
            'Everyone picks a card silently',
            'Everyone turns their card over at once',
            'The highest and the lowest explain why',
            'Everyone estimates again, now with that explanation',
          ],
          why: 'If someone said their number aloud, others would follow. So you choose silently and reveal at the same time. Only then do you see who is furthest apart. Their explanation gives everyone new knowledge, which is why estimating again makes sense.',
        },
      ],
      situation: {
        scene: 'You are with the IT manager of a group with three plants. He shows a dashboard: velocity per team. “Team Weert does 40 points, team Venlo 25. I want Venlo at 40. Can you turn that into an improvement programme?”',
        ask: 'How do you respond?',
        model: '“Happy to help, but with velocity as a target it goes wrong: points are calibrated per team, so Venlo can hit 40 tomorrow by estimating everything more generously, without anything more being done. What do you really want to know: whether Venlo delivers enough for the plant? Let’s look at what goes into use per month, how long a request takes from ask to use, and what holds the team up. That is where the improvement programme is.”',
        rubric: [
          'Explains why points cannot be compared',
          'Asks about the real concern behind the request',
          'Proposes better measures, such as delivered work and lead time',
        ],
        pushback: {
          lines: [
            '“I have to be able to compare the teams on something, don’t I? Otherwise I don’t know where to step in.”',
            '“If they all use the same scale, surely it works?”',
          ],
          model: '“You can compare on what goes into use and how long it takes, not on points. A shared scale sounds logical, but in practice teams then estimate to look good. If you want to know where to step in, look at which teams are waiting on decisions or on other teams.”',
          rubric: [
            'Gives him an alternative way to compare',
            'Explains why a shared scale still skews',
            'Points to waiting and dependencies as real steering information',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain to a manager what story points are and why velocity is not a productivity measure.',
      terms: [
        {
          term: 'Relative estimation',
          def: 'Estimating new work by comparing it with work you know, instead of in hours.',
        },
        {
          term: 'Story points',
          def: 'A number for the relative size of a story: work, complexity and uncertainty together. Calibrated per team.',
        },
        {
          term: 'Fibonacci sequence',
          def: 'For estimating usually 1, 2, 3, 5, 8, 13, 20, 40, 100: the gaps grow with the uncertainty.',
        },
        {
          term: 'Planning poker',
          def: 'Estimating together with cards: everyone picks silently, all turn over at once, and on a gap explain and go again.',
        },
        {
          term: 'Velocity',
          def: 'The number of points a team really finishes per sprint. Gives a range for planning, not a productivity measure.',
        },
      ],
    },
    {
      id: 'pm.agile.forecast',
      gist: 'Forecast with a probability instead of a single date, based on the team\'s own history, for example with a Monte Carlo simulation.',
      film: 'pm.agile.forecast',
      title: 'Forecasting without false certainty',
      pre: [
        {
          q: 'A team estimated a project at six months, but added that it could also take much less or much longer. You are now three months on. What shows most strongly that the estimate has become more certain?',
          options: [
            'Half of the planned time has passed, without a big setback',
            'The plan has been worked out into tasks of half a day',
            'Users are already working with the first part of the system',
            'The steering group has approved the end date and fixed it',
          ],
          answer: 'Users are already working with the first part of the system',
          why: 'A part that really works takes questions away: about what users want and how long building takes. A finer plan looks more certain, but rests on the same assumptions. Time passing does not remove uncertainty either. That an estimate narrows like this is called the cone of uncertainty.',
        },
      ],
      parts: [
        {
          id: 'cone',
          title: 'The cone of uncertainty',
          teach: [
            'The cone of uncertainty is a model from Barry Boehm in 1981, later worked out by Steve McConnell: the earlier in a project, the wider the range of an estimate. At the initial idea the work can come in anywhere between 0.25 and 4 times the estimate; those numbers are largely expert judgement, not hard measurement.\n\nThe cone only narrows if you really remove uncertainty, for example by delivering working pieces. Letting time pass on its own doesn’t help.',
          ],
          why: [
            'At the start you know the least: many choices and risks are still open. Every choice and every working piece removes uncertainty, and only then does the estimate become more accurate.',
          ],
          simpler: [
            'Think of a photo that gets sharper as you turn the lens. At the start everything is vague, later you see the details. Waiting does not help: only turning the lens makes the picture sharper.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'probability',
          title: 'A probability instead of a date',
          teach: [
            'A probabilistic forecast gives not a date but a probability: “85% chance it is done before 1 March.” That is more honest than one date, and the sponsor can choose how much certainty he wants.\n\nThe basis is historical data, often the throughput: the number of items the team finishes per week. If the team does 4 to 8 items a week and 60 are open, that is 60 / 8 = 7.5 to 60 / 4 = 15 weeks.',
          ],
          why: [
            'One date pretends the future is fixed. A probability next to it lets the sponsor choose the risk that fits, and it rests on what the team really did: the throughput of earlier weeks.',
          ],
          simpler: [
            'Think of a railway company that says: most trips are on time, some trips are delayed. Whoever must catch a plane takes an earlier train than whoever goes to a birthday party.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'montecarlo',
          title: 'Monte Carlo',
          teach: [
            'A Monte Carlo simulation makes that more precise. The computer draws weeks at random from the real history thousands of times, for example 5, 7, 4, 6, and adds up until the 60 items are done. That produces thousands of possible end dates.\n\nFrom them you read: done after so many weeks in 50% of runs, after so many in 85%. Daniel Vacanti and Troy Magennis made this popular in agile teams. It only works if the way of working stays roughly the same.',
          ],
          why: [
            'A single average hides that weeks differ. By drawing weeks from the real history thousands of times you see all combinations of good and bad weeks, and can read how often the work is done after a given time.',
          ],
          simpler: [
            'Think of throwing dice. If you want to know how often you reach a certain total, you throw very often and count. The results together form a picture of what is likely.',
          ],
          film: true,
          ask: [
            'r3',
          ],
        },
        {
          id: 'goodhart',
          title: 'NoEstimates and Goodhart',
          teach: [
            'NoEstimates is a movement that took off around 2012: stop spending time estimating each item, cut work small and forecast with the count of items. Critics say that for investment decisions you do need to know a size.\n\nA recurring problem is Goodhart’s law: when a measure becomes a target, it ceases to be a good measure. Make velocity or the number of points a target, and people serve the measure instead of the work.',
          ],
          why: [
            'Estimating costs time and is often rougher than counting finished items. But a measure that becomes a target changes behaviour: people aim at the number instead of at the work.',
          ],
          simpler: [
            'Think of pupils who only study for the grade. If the grade is the goal, they memorise the test instead of understanding the subject. The grade rises, the understanding does not.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'steering',
          title: 'Forecasting credibly',
          teach: [
            'For you: this ties in with what you know about estimating with ranges. The difference is that here you use the team’s own data instead of a feeling.\n\nQuestions that make you credible in a steering committee: “What data is this date based on?” “With what percentage of certainty?” “What happens to the date if the backlog grows by 20%?” “When do we update the forecast?”',
          ],
          why: [
            'A date without a source raises questions you cannot answer. With the team’s own data and a percentage of certainty, the steering committee knows how firm the date is and can see what happens if the list grows.',
          ],
          simpler: [
            'Think of the dentist, where the assistant says: usually you will be seen soon, but with an emergency it takes longer. That is more honest than naming a time without any reservation.',
          ],
          example: {
            kind: 'faded',
            text: 'A team at a packaging-film manufacturer is replacing the old labelling system. The steering committee wants a go-live date. Still open: 48 items, all small, a few days of work each on average.\n\nThroughput over the last 10 weeks, in items finished per week: 3, 6, 5, 4, 7, 5, 6, 4, 5, 5. Total 50, average 5 per week.\n\nA Monte Carlo simulation with 10,000 runs gives: about 3 in 4 runs done within 10 weeks, 98% within 11 weeks, practically all within 12 weeks.',
            ask: 'Which date do you advise the steering committee, and what do you say with it? First check whether the simulation result matches a quick sum of your own.',
            reveal: 'Quick sum: 48 / 5 = 9.6, so about 10 weeks at an average week; that matches the simulation, where most runs finish in week 10. With the slowest week, 3 items: 48 / 3 = 16 weeks, but every week that slow is unlikely. Within 10 weeks is only about 75%, so for 85% certainty advise 11 weeks as the commitment. Ten weeks of history is little, so the real spread is probably wider. Add: this holds for 48 items; if the list grows, the date moves. We update the forecast every week, so you see a shift early.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What you hear in steering committees: “I don’t want probabilities, I want a date.”',
      recall: [
        {
          q: 'A team estimates 9 months for a project that is still just a first idea. A rule of thumb says such an early estimate can be off by a factor of four, up or down. How long might the project take at most?',
          options: [
            '13 months',
            '45 months',
            '2.25 months',
            '36 months',
          ],
          answer: '36 months',
          why: '4 × 9 = 36 months. Downwards you divide by four: 2.25 months. The margin is that wide when you know next to nothing. The more you have worked out and built, the narrower it gets. That is why it is called the cone of uncertainty.',
        },
        {
          q: 'The steering group can promise the customer an early or a late delivery date. It wants to choose for itself how much risk it takes. Which answer from your team makes that possible?',
          hint: 'What do you need to know about a date to see how risky it is?',
          options: [
            '“The chance of 1 February is 50 percent, of 1 March 85 percent.”',
            '“At our average pace of this year it is done on 8 February.”',
            '“We aim for 1 February, with four weeks in reserve for setbacks.”',
            '“The earliest it can be done is 20 January, the latest 15 March.”',
          ],
          answer: '“The chance of 1 February is 50 percent, of 1 March 85 percent.”',
          why: 'With a chance per date the steering group sees what an early promise costs in risk. Earliest and latest comes close, but does not say how likely a date in between is. That answer fits when there are too few figures yet. A date with a chance is called a probabilistic forecast.',
        },
        {
          q: 'Teams give their jobs points for size. The manager rewards teams that make more points per round. The points go up, but users do not get more than before. What has probably happened?',
          options: [
            'Teams now work faster and make more mistakes as a result',
            'Teams make more points, but the manager lacks a second figure',
            'Teams find the reward too low to really work harder for it',
            'Teams give the same jobs more points, because the figure counts',
          ],
          answer: 'Teams give the same jobs more points, because the figure counts',
          why: 'The same work earns more points if you estimate it bigger, and that is easier than working harder. So the figure no longer tells you anything. This is Goodhart’s law: when a measure becomes a target, it stops being a good measure.',
        },
        {
          lintOk: 'Budget divided by weekly cost is the usual finance sum; the simulation uses the team\'s own throughput.',
          q: 'You want to know when a list of 60 jobs will be done. The computer plays out the rest of the project thousands of times and counts how often it finishes before a date (a Monte Carlo simulation). Which figures do you put in?',
          options: [
            'The project’s budget, divided by the cost per week',
            'How many jobs your team finished in each past week',
            'The manager’s estimate, with a margin on top of it',
            'A national average of projects that are similar to it',
          ],
          answer: 'How many jobs your team finished in each past week',
          why: 'Your own team has had good weeks and bad weeks, and such weeks will come again. The computer keeps drawing some at random until the 60 jobs are used up. An average from others or an estimate with a margin does not know your bad weeks.',
        },
        {
          kind: 'all',
          q: 'A steering committee wants to hear from your team when the project will be done. Your team names a date. Which questions do you answer along with it, so that the date is credible? Select all that apply.',
          options: [
            'What data is this date based on?',
            'With what percentage of certainty is this date given?',
            'How many points should a developer deliver per sprint?',
            'When do we update the forecast?',
            'Which date is the committee hoping to hear?',
          ],
          answers: [
            'What data is this date based on?',
            'With what percentage of certainty is this date given?',
            'When do we update the forecast?',
          ],
          why: 'This way the committee sees where the date comes from, how certain it is and when it will get a better one. Points per person say nothing about when it is done. Naming what others hope to hear gives false certainty.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A client asks when your project will be done. There are four ideas for talking about that honestly. What does each idea involve?',
          pairs: [
            [
              'Cone of uncertainty',
              'The earlier in a project, the wider the range of an estimate',
            ],
            [
              'Probabilistic forecast',
              'A probability instead of one date',
            ],
            [
              'Monte Carlo simulation',
              'Random weeks from the team’s own history, added up until the work is done',
            ],
            [
              'NoEstimates',
              'Cut work small and forecast with the count of items',
            ],
          ],
          why: 'At the start you know little, so a single date is a guess. With a probability the client sees how sure you are. You get that probability from your own past weeks. If the jobs are small and roughly equal, you can simply count them.',
        },
      ],
      situation: {
        scene: 'Steering committee at a farm-machinery manufacturer. The new dealer portal must be live for the trade fair in February. The managing director asks the Product Owner: “Will we make February, yes or no?” The Product Owner looks at you; you have seen the team’s throughput data.',
        ask: 'What do you say?',
        model: '“Based on the last ten weeks: with what is on the list now, there is about an 85% chance we are done by mid-January, and near certainty by the end of January. That leaves margin for the fair. The big condition is the list itself: every item added moves the date. My suggestion: we agree now what must be in at minimum for the fair, and I show you the updated probability every two weeks.”',
        rubric: [
          'Gives an answer with a probability, based on data',
          'Names the main condition: the scope',
          'Proposes an agreement and a rhythm to steer',
        ],
        pushback: {
          lines: [
            '“I don’t want probabilities, I want a yes or a no. That fair costs us two hundred thousand euros.”',
            '“Can’t they just work harder if it gets tight?”',
          ],
          model: '“Then the answer is yes, for what is on the list now, and every two weeks I tell you honestly whether that still holds. Working harder helps for a week or two, then errors go up. What really helps when it gets tight is cutting. Let’s choose now what goes first if it gets tight.”',
          rubric: [
            'Gives a clear answer with the condition attached',
            'Explains why overtime is not the solution',
            'Makes cutting discussable in advance',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain to a steering committee why you give a date with a probability, and how you calculate it.',
      terms: [
        {
          term: 'Cone of uncertainty',
          def: 'Model by Boehm and McConnell: the earlier in a project, the wider the range of an estimate, at the initial idea 0.25 to 4 times.',
        },
        {
          term: 'Probabilistic forecast',
          def: 'A forecast with a probability attached, such as an 85% chance of being done by a date, based on historical data.',
        },
        {
          term: 'Monte Carlo simulation',
          def: 'The computer draws random weeks from the history thousands of times and adds up until the work is done, giving a distribution of end dates.',
        },
        {
          term: 'NoEstimates',
          def: 'A movement that stops estimating per item: cut work small and forecast with the count of finished items.',
        },
        {
          term: 'Goodhart’s law',
          def: 'When a measure becomes a target, it ceases to be a good measure.',
        },
      ],
    },
    {
      id: 'pm.agile.board',
      gist: 'A kanban board shows the work as it really runs, based on pull; blocked cards show where the system stalls.',
      film: 'pm.agile.board',
      title: 'Kanban: making the work visible',
      pre: [
        {
          q: 'A factory makes a part only when the next step asks for it, not on a forecast. What is that principle called?',
          options: [
            'Push: work moves on as soon as it is done',
            'Pull: consumption drives the production',
            'Takt: working at the pace of the customer',
            'Flow: work runs on without waiting',
          ],
          answer: 'Pull: consumption drives the production',
          why: 'The next step pulls the part towards itself, hence the name pull. So nobody makes stock there is no demand for yet. With push you keep producing on the basis of a forecast, and that is often wrong.',
        },
      ],
      parts: [
        {
          id: 'toyota',
          title: 'From Toyota to knowledge work',
          teach: [
            'Kanban comes from Taiichi Ohno’s Toyota Production System: a card with a bin of parts. When the bin is empty, the card goes back and that is the signal to make more. So consumption pulls production, and there is no overproduction.\n\nIn knowledge work, such as IT and engineering, Kanban is a way of making the flow of work visible and steering it. David Anderson made it known from 2004; his book came out in 2010.',
          ],
          why: [
            'An empty bin is a reliable signal that there is demand. That way only what was used gets replaced, and no stock piles up that nobody needs.',
          ],
          simpler: [
            'Think of a spice jar in the kitchen with a note inside. When the jar is empty, the note goes to the shop with you and you buy more. You buy nothing on spec: only what has really run out gets replaced.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'board',
          title: 'The kanban board',
          teach: [
            'The 2020 Kanban Guide defines Kanban as a strategy for optimising the flow of value through a process using a visual, pull-based system.\n\nAt its heart is the Kanban board: a board with columns for the steps in the work, for example “to do”, “analysis”, “build”, “test”, “done”. Each work item, a piece of work such as a request or a fault, is a card that moves from left to right.',
          ],
          why: [
            'A card that slides from left to right shows at a glance where the work stands. That way the team talks about the flow of work instead of separate tasks.',
          ],
          simpler: [
            'Think of the kitchen whiteboard with the weekly menu, with columns for shopping, cooking and clearing up. Whoever walks past sees straight away what still has to happen and what is done, without asking.',
          ],
          film: true,
          ask: [
            'r1',
          ],
        },
        {
          id: 'workflow',
          title: 'Start where you are',
          teach: [
            'Kanban starts where you are. You draw the work as it really flows, not as it should on paper. There are no fixed roles or sprints; you can also use Kanban alongside Scrum.\n\nThe Definition of Workflow is the shared agreement about the board: what a work item is, when work starts and finishes, which steps there are, how you limit work in progress, which rules apply, and how long an item should usually take.',
          ],
          why: [
            'Without shared rules everyone reads the board differently: one person calls a card done at the drawing, another only at delivery. The agreements make the cards comparable.',
          ],
          simpler: [
            'Think of a hiking map that shows how the path really runs, with a legend for what each sign means. Whoever reads the map knows where the path starts, where you can rest and where it ends.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'blocked',
          title: 'Blocked cards',
          teach: [
            'A card that can’t move on, because it waits for a supplier, a decision or a test environment, you mark as blocked, often with a red sticker. Blocked cards are the gold mine of the board: they show where the system stutters.\n\nFor you as a Lean consultant: this is a visual management board, and a blocked card is like an andon, the signal that a line has stopped.',
          ],
          why: [
            'A card that stands still is a symptom of a bottleneck in the system, not of a lazy colleague. Marking it red lets the team tackle the cause, such as a late supplier.',
          ],
          simpler: [
            'Think of a traffic jam on the motorway that starts at a closed lane. Cars stand still, not because of the drivers, but because of the place where it jams. Follow the queue to its front and you see where the lane is closed.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'A pitfall and an example',
          teach: [
            'An honest difference from Toyota: there a kanban card signals a standard part that is always the same. In knowledge work each item is different, and the work per item varies hugely. The card describes work, not stock.\n\nTypical mistake: a board full of cards with no limit on how much work runs at once. Then it is a to-do list on the wall, not yet a pull system. Ask: “When does work count as started here, and when as done?”',
          ],
          why: [
            'Without a limit on running work nothing pulls production and it piles up. The board is then only an overview, not a system that lets work flow.',
          ],
          simpler: [
            'Think of a laundry basket that only gets fuller. A photo of the pile shows how much there is, but not when you wash. Only with an agreement, such as a full basket means washing, does the pile start moving.',
          ],
          example: {
            kind: 'worked',
            text: 'At a machine builder the engineering department has a whiteboard with 40 loose sticky notes. Nobody knows what is really in progress. You help the team build a Kanban board.\n\nColumns, as the work really flows: “requested”, “design”, “check” (a second engineer reviews), “waiting for customer”, “released” (the drawing goes to production).\n\nAfter an hour all 40 cards are up. 12 are in “design”, 9 in “waiting for customer”, 6 of them for more than 3 weeks. 4 cards are blocked by a missing customer specification. Agreement: started is when an engineer takes the card; done is when the drawing is released.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What engineers say: “We already have that board, but nobody updates it. It’s there for the audit.”',
      recall: [
        {
          q: 'At Toyota a card, a kanban, goes with a bin of parts. When the bin is empty, the card goes back to the department that makes the parts. What does that department do then?',
          options: [
            'Make two bins, so there is one in reserve',
            'Keep the card and make what the weekly plan says',
            'Make one bin to replace the empty one',
            'Ask the sales department what it expects next month',
          ],
          answer: 'Make one bin to replace the empty one',
          why: 'The card says: this bin has been used, refill it. If you make more or follow a forecast, you end up with stock nobody needs. Software teams borrowed the idea: only start something new when there is room.',
        },
        {
          lintOk: 'Mistaking Kanban for a software package or Gantt planning really happens; the question tests that mix-up.',
          q: 'A colleague says: “With Kanban we first have to change everything: new roles, new meetings.” What does Kanban really ask of a team?',
          hint: 'Picture a team that starts using Kanban next Monday. What changes, and what may stay as it is?',
          options: [
            'Fixed roles, rounds of two weeks and a planning meeting',
            'Buying software for managing tasks on a screen',
            'Making a schedule with a bar chart and milestones',
            'Making work visible and starting only when there is room',
          ],
          answer: 'Making work visible and starting only when there is room',
          why: 'Kanban imposes no roles or rounds. You start with how you work now and make that visible. Then you see where work gets stuck, and you deal with that. Software or a schedule with milestones can be added, but that is not the point.',
        },
        {
          q: 'Your team is going to use a board on which cards move from start to finished. Everyone must read the board the same way. Which agreements do you write down for that?',
          hint: 'A new colleague starts today. What must they know to work the same way as the others?',
          options: [
            'What the columns on the board are called and who works on which card',
            'What a card is, when it starts and is finished, and how many may run',
            'What a card may cost and on which date it has to be finished',
            'What the team members are called, their roles and their working days',
          ],
          answer: 'What a card is, when it starts and is finished, and how many may run',
          why: 'If one person says “finished” after building and another after testing, the same place on the board means two things. Who works on a card changes daily, so it does not belong in a fixed agreement. In Kanban these agreements together are the Definition of Workflow.',
        },
        {
          q: 'A team puts a red sticker on cards that cannot move on, for example because a supplier does not reply. A colleague thinks it makes the board look bad. Why do you do it anyway?',
          options: [
            'They then count as finished work for that week',
            'The team then gets a short rest between two jobs',
            'You see where something is stuck, so someone can fix it',
            'You can then read the board more easily at a glance',
          ],
          answer: 'You see where something is stuck, so someone can fix it',
          why: 'Without a sticker the card seems to be in progress and lies still for weeks unnoticed. With a sticker everyone sees it and someone can pick up the phone. If you often see the same reason, you also know what needs a lasting fix.',
        },
        {
          kind: 'all',
          q: 'A team puts its work on a board with columns. The idea is that people only take something new when there is room, so that work does not pile up. What tells you that this is not working yet? Select all that apply.',
          options: [
            'There is no limit on the work running at the same time',
            'The cards slide from left to right',
            'Nobody knows when work counts as started or finished',
            'Blocked cards get a red sticker',
          ],
          answers: [
            'There is no limit on the work running at the same time',
            'Nobody knows when work counts as started or finished',
          ],
          why: 'Without a limit there is always room, so work piles up. And if “started” means something different to everyone, you cannot count how much is running. Taking work only when there is room is called a pull system. Without those rules the board is just a task list.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A team is starting with Kanban and explains to new colleagues what they see on and around the board. What does each term mean?',
          pairs: [
            [
              'Kanban board',
              'Columns with steps where cards slide from left to right',
            ],
            [
              'Work item',
              'A piece of work, such as a request or a fault',
            ],
            [
              'Definition of Workflow',
              'The shared agreement on how the board works',
            ],
            [
              'Blocked',
              'A card that cannot move on',
            ],
          ],
          why: 'The board shows where the work is, but only if everyone reads the cards and columns the same way. That is what the shared agreement is for. You mark a card that cannot move on, because otherwise it looks as if someone is still working on it.',
        },
      ],
      situation: {
        scene: 'At a maker of industrial pumps the maintenance-engineering department has a Kanban board “for the audit”. It hasn’t been updated for three weeks. The team lead says: “Everyone knows what they have to do. That board is for show.”',
        ask: 'How do you make the board useful rather than mandatory?',
        model: '“May I suggest we try it for a week as a real tool? Ten minutes at the board every morning, with only the question: what is stuck, and who can help?” I would first redraw the board with the team as the work really flows, with a place for blocked work. If after a week the stuck jobs come loose faster, the team will keep it up themselves.',
        rubric: [
          'Proposes a short trial rather than an obligation',
          'Has the team redraw the board as the work really flows',
          'Focuses use on blocked work and help',
        ],
        pushback: {
          lines: [
            '“My people don’t have time to shuffle cards all day.”',
            '“We already have a ticket system. Why a board as well?”',
          ],
          model: '“They don’t need to: ten minutes once a day. And we keep the ticket system; the board shows at a glance what hides in that system, like what has waited for weeks. If the system can show that itself, fine, then we use that screen as the board.”',
          rubric: [
            'Makes the time investment small and concrete',
            'Acknowledges the existing system instead of replacing it',
            'Focuses on the goal, visibility, not the form',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain where Kanban comes from and how a Kanban board works in an engineering department.',
      terms: [
        {
          term: 'Kanban',
          def: 'A strategy for optimising the flow of value through a process using a visual, pull-based system. Originally the card at Toyota.',
        },
        {
          term: 'Kanban board',
          def: 'A board with columns for the steps in the work, on which cards move from left to right.',
        },
        {
          term: 'Work item',
          def: 'A piece of work on the board, such as a request, a drawing or a fault, usually one card.',
        },
        {
          term: 'Definition of Workflow',
          def: 'The shared agreement about the board: work items, start and finish, steps, limits on work in progress, rules and the expected time per item.',
        },
        {
          term: 'Blocked',
          def: 'A work item that can’t move on because of an outside cause, such as waiting on a decision or a supplier.',
        },
      ],
    },
    {
      id: 'pm.agile.wip',
      gist: 'A WIP limit caps what is in progress at once: when a column is full, finish something first, so the bottleneck becomes visible.',
      film: 'pm.agile.wip',
      title: 'WIP limits: start less, finish more',
      pre: [
        {
          q: 'A team of 6 people has 20 things in progress at once. What usually happens if the team agrees to do at most 8 things at once?',
          options: [
            'Less gets done, because people sit waiting for free columns',
            'Nothing changes, because the total amount of work stays the same',
            'Work gets done faster: less switching, more helping',
            'The team gets bored and starts on side projects',
          ],
          answer: 'Work gets done faster: less switching, more helping',
          why: 'Less at once means less waiting and switching. Each item goes through the system faster.',
        },
      ],
      parts: [
        {
          id: 'limit',
          title: 'What a WIP limit is',
          teach: [
            'WIP stands for work in progress: work that has started but is not yet done. In the factory it is the same term. It costs money, hides problems and makes everything slower.\n\nA WIP limit is an agreed maximum number of work items at once in a column or in the whole system, for example “test: at most 2”. When the column is full, you may not start anything new. That is what makes the board a pull system.',
          ],
          why: [
            'Work in progress is attention and money tied up without anyone getting anything from it. A maximum forces something to get done before something new begins.',
          ],
          simpler: [
            'Think of your browser with very many tabs open. Each tab is partly read and demands attention, and you finish none of them properly. Close everything except what you are reading now, and you read those tabs through.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'switching',
          title: 'Why it works',
          teach: [
            'Why it works: a person doing five things at once keeps switching between tasks. That context switching costs time to get back in. Gerald Weinberg gave in 1992 as a rule of thumb, in a table, that 2, 3, 4 and 5 projects lose about 20, 40, 60 and 75% of the time to switching; that is an estimate from experience, not a measurement.\n\nMore important still: each item lies idle longer, because everyone is working on something else. Customers wait longer, even though everyone is busy.',
          ],
          why: [
            'Every time you return to a task you have to restart: where was I, what was the plan. That restarting yields nothing, and meanwhile each item keeps lying still.',
          ],
          simpler: [
            'Whoever reads several books at once has to page back in each book to know where the story was. Reading time is lost on that, and no book gets finished quickly.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'swarming',
          title: 'Finishing together',
          teach: [
            'What do you do when a column is full? Not pick something new, but look at what you can help finish further right on the board. That is called swarming: several people finishing one item together.\n\nA developer helps test; an engineer does the check for a colleague. It feels strange at first, because you are not doing “your own work”. But the team delivers more.',
          ],
          why: [
            'An item that is nearly done delivers value; a new item is still far from that. Finishing together clears the work from the step that is full.',
          ],
          simpler: [
            'Think of a pit crew at a car race. If a tyre has to be changed, everyone stands around the car: someone lifts, another turns the nuts, and the car is soon off again. Nobody starts on something else.',
          ],
          film: true,
          ask: [
            'r2',
          ],
        },
        {
          id: 'start',
          title: 'The starting number and the bottleneck',
          teach: [
            'The starting number doesn’t have to be perfect. A common start is about the number of people in the step, or slightly fewer, and then adjust. Too loose and nothing changes; too tight and people wait.\n\nFor you as a Lean consultant: this is the same as a supermarket stock or a fixed buffer between two machines. The limit makes the bottleneck visible, because work piles up there.',
          ],
          why: [
            'A limit that is too loose does not intervene, one that is too tight makes people wait. So you adjust to what you see: where work piles up, the bottleneck is.',
          ],
          simpler: [
            'Think of a tray with cups. Put too many on and everything wobbles and spills. Too few and you walk back and forth more often. You adjust until the tray is stable and carries easily.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Mistakes and an example',
          teach: [
            'Typical mistakes: limits that are stretched whenever it gets busy; limits per person instead of per step; and no agreement on what you do when a column is full.\n\nWhat experts argue about: some start with one limit on the whole system instead of per column, because that is simpler. Ask a team: “What do you do when you are finished and the next column is full?”',
          ],
          why: [
            'A limit that bends at every busy moment restricts nothing any more. And a limit per person still lets work pile up between the steps.',
          ],
          simpler: [
            'Think of a diet where you raise the allowed number of calories as soon as you feel hungry. Then the diet holds nothing back any more. Only when the limit stays put do you notice what you really need.',
          ],
          example: {
            kind: 'worked',
            text: 'An IT team of 5 at a dairy plant has 15 work items in progress: 3 per person. A request takes 6 weeks on average from start to done. The team agrees WIP limits: build at most 4, test at most 2.\n\nWeek 1: test is full with 2 items. A developer finishes building and wants to pick a new item, but that would put a fifth in build. Instead he helps with testing. One item goes to done the same day.\n\nAfter 6 weeks 6 items are in progress at once instead of 15, and a request takes about 2.5 weeks on average.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What you hear in teams: “If I’m not allowed to start anything new, I’ll just be sitting around waiting, won’t I?”',
      recall: [
        {
          q: 'An engineer works 30 hours a week on 4 projects. By Weinberg’s rule of thumb, about 60% of the time is then lost to switching. If the rest is split evenly, how many hours does each project get a week?',
          options: [
            '3 hours',
            '7.5 hours',
            '18 hours',
            '12 hours',
          ],
          answer: '3 hours',
          why: '60% of 30 hours is lost, so 40% is left: 0.4 × 30 = 12 hours. Split over 4 projects that is 3 hours each.',
        },
        {
          q: 'Above the Testing column on a task board there is a 3: the WIP limit. Three cards are in it now. What does that mean for the team?',
          hint: 'Look at what each option counts, and which of those the abbreviation is about.',
          options: [
            'A new card may only come in when one is done',
            'A card may be worked on for three hours',
            'A card has to be done within three days',
            'Three people may be testing at the same time',
          ],
          answer: 'A new card may only come in when one is done',
          why: 'WIP is work in progress. The 3 counts cards, not hours, days or people. If the step is full, you first help finish something, and less half-done work stays behind. A limit can also be set on the whole board instead of per step.',
        },
        {
          q: 'A team agrees how many cards may sit in each column of its board at once (a WIP limit). The “review” column is full. You have just finished a design. What do you do?',
          options: [
            'Take a new job from the list to keep busy',
            'Raise the WIP limit for design by one',
            'Go over your design again until there is room in review',
            'Help with review, so a job gets finished there',
          ],
          answer: 'Help with review, so a job gets finished there',
          why: 'If you start something new, the pile before review only grows. If you help, something gets done and there is room again. Finishing one job together is called swarming. Kanban teams say: stop starting, start finishing.',
        },
        {
          q: 'Work in a team goes through three steps: design, build, test. At most three jobs may sit in each step at once. How does that limit help you see which step is too slow?',
          options: [
            'The limit makes the manager pay attention to the slow step',
            'Before the slow step it fills up and nothing can get through',
            'The slow step disappears as soon as the limit is agreed',
            'The limit makes the three steps work at about the same speed',
          ],
          answer: 'Before the slow step it fills up and nothing can get through',
          why: 'If testing is too slow, nothing more can go in once it is full. Building cannot pass on its jobs and fills up too. Without a limit everyone would just start something new and nobody would notice. The slowest step is called the bottleneck.',
        },
        {
          kind: 'all',
          q: 'A team agrees how many cards may be in each column of its board at once (a WIP limit). What makes such a limit stop working? Select all that apply.',
          options: [
            'Raising the limit as soon as it gets busy',
            'Letting the team choose the limit per column itself',
            'Setting a limit per person instead of per column',
            'Finishing work first and then taking something new',
            'Not agreeing what to do when a column is full',
          ],
          answers: [
            'Raising the limit as soon as it gets busy',
            'Setting a limit per person instead of per column',
            'Not agreeing what to do when a column is full',
          ],
          why: 'The limit has to show where work gets stuck. If you stretch it, you no longer see that. A limit per person says nothing about the step. And without an agreement, people faced with a full column simply start something new instead of helping.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A team has too many jobs running at once. Four terms help to talk about it. What does each term mean?',
          pairs: [
            [
              'WIP',
              'Work that has started but is not finished',
            ],
            [
              'WIP limit',
              'An agreed maximum of items at once',
            ],
            [
              'Context switching',
              'The time it takes to get back into a task',
            ],
            [
              'Swarming',
              'Finishing an item with several people',
            ],
          ],
          why: 'The more is running (WIP), the more often you switch jobs, and each switch costs time to get back into it. A limit slows that down. When the limit is reached, you do not start anything new but help to finish something together.',
        },
      ],
      situation: {
        scene: 'At a maker of awnings the process-automation team has 22 jobs running at once: PLC changes (PLC: the computer that controls a machine), new sensors, breakdowns. Everyone is busy, but production complains that nothing gets finished. The team lead asks you: “Do we need more people?”',
        ask: 'What do you propose?',
        model: '“Maybe, but let’s first see whether we finish faster with what we have. You are 6 people with 22 jobs open, almost 4 per person. My suggestion: for two weeks, a limit of 8 jobs at once. When it is full, you help finish first. Breakdowns get their own fast lane. If jobs then get finished faster, you know it wasn’t a capacity problem but a flow problem.”',
        rubric: [
          'Calculates the work in progress per person',
          'Proposes a concrete, temporary WIP limit',
          'Arranges an exception for urgent work such as breakdowns',
        ],
        pushback: {
          lines: [
            '“If we leave jobs lying, production will call me every day.”',
            '“Some jobs are waiting for parts. Then my people sit idle.”',
          ],
          model: '“Production calls now too, because nothing gets finished. With less at once, jobs finish faster, and you can give an honest date. Jobs waiting for parts we count separately as blocked, so they don’t fill the limit. And whoever is waiting helps a colleague finish.”',
          rubric: [
            'Shows that the complaints already exist',
            'Handles blocked work separately',
            'Gives those waiting a useful task',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain to a team lead why doing less at once delivers more, with an example from his department.',
      terms: [
        {
          term: 'WIP',
          def: 'Work in progress: work that has started but is not yet done.',
        },
        {
          term: 'WIP limit',
          def: 'An agreed maximum number of work items at once in a step or in the whole system.',
        },
        {
          term: 'Context switching',
          def: 'Constantly switching between tasks; each switch costs time to get back in.',
        },
        {
          term: 'Swarming',
          def: 'Several people finishing one work item together, instead of starting new work.',
        },
      ],
    },
    {
      id: 'pm.agile.flowmetrics',
      gist: 'Little\'s law: average cycle time is average WIP divided by average throughput, so less work in progress gives shorter lead times.',
      film: 'pm.agile.flowmetrics',
      title: 'Cycle time, throughput and Little’s law',
      pre: [
        {
          q: 'A team has many items in progress at once and finishes few a week. What do you expect for the time an item takes from start to done?',
          options: [
            'Long, because items wait in line behind each other',
            'Short, because so many things are being worked on at once',
            'The same as for a team with little in progress',
            'There is no link between work in progress and time',
          ],
          answer: 'Long, because items wait in line behind each other',
          why: 'The more work is in progress compared with what leaves per week, the longer each item stays in the system. That is Little’s law.',
        },
      ],
      parts: [
        {
          id: 'measures',
          title: 'The flow measures',
          teach: [
            'The Kanban Guide names four flow measures every Kanban system tracks at a minimum. WIP: the number of items started but not finished. Throughput: the number of items finished per unit of time, for example per week. Work item age: how long an unfinished item has been under way. Cycle time: the time from start to finish of a completed item.\n\nStart and finish are the points you agreed in the Definition of Workflow.',
          ],
          why: [
            'WIP and throughput count items, work item age and cycle time measure time. Start and finish are the limits the team sets in the Definition of Workflow, the shared agreement about the board.',
          ],
          simpler: [
            'Think of a swimming pool. How many people are in the water now, how many leave per hour, how long someone has been swimming and how long a visit lasted: those are separate things, and you can measure them all.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'words',
          title: 'A pitfall in words',
          teach: [
            'Watch out for a trap in the words. In Lean in the factory, cycle time usually means the time per unit at one station, for example 45 seconds per product on a machine.\n\nIn Kanban, cycle time means the whole time from start to finish of one item, which in the factory would rather be called throughput time. Many teams use lead time for the time from the customer’s request, including waiting before work starts. Agree in every conversation which definition you mean.',
          ],
          why: [
            'The same word can mean a short step or the whole journey. Whoever does not agree where the clock starts and stops compares figures that cannot be compared.',
          ],
          simpler: [
            'Think of a relay race. The time of each separate runner is something different from the time of the whole team over the finish line. So always ask which time someone means.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'little',
          title: 'Little’s law',
          teach: [
            'Little’s law, proved by John Little in 1961, connects the three measures: average cycle time = average WIP / average throughput.\n\nExample: 12 items in progress, 3 items a week done, so an item takes on average 12 / 3 = 4 weeks. You know the same law from the factory: work in progress divided by output gives the throughput time. It holds for averages over a period, not for a single item.',
          ],
          why: [
            'How much stays inside, divided by what leaves per period, is the time it takes. It is a relation between averages and so says nothing about a single item.',
          ],
          simpler: [
            'Think of a bathtub with an open drain. If there is a lot of water and it flows away slowly, emptying takes long. If there is little water or it drains quickly, it is fast. Water divided by drain decides the time.',
          ],
          film: true,
          ask: [
            'r0',
          ],
        },
        {
          id: 'conditions',
          title: 'Conditions of the law',
          teach: [
            'What the law shows: at equal throughput, halving the WIP halves the average cycle time. That is why WIP limits work.\n\nBut it has conditions. The system must be stable: what comes in also goes out on average, and the WIP is roughly the same at the start and end of the period. If the pile of work in progress grows, the sum no longer holds. Vacanti stresses: it is a relationship between averages after the fact, not a forecasting machine.',
          ],
          why: [
            'The relation only holds if what comes in also goes out again. If the pile of work in progress grows, more goes in than out and the sum gives too rosy a picture.',
          ],
          simpler: [
            'Think of a tunnel that cars drive through. If more cars keep driving in than come out, it fills up and the sum goes out of step. Only when as many go in as out can you estimate the time in the tunnel.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'mistakes',
          title: 'Spread and an example',
          teach: [
            'For you: this is where Lean and Kanban are most alike. Whether it is orders in a factory or requests in an IT team, less work in progress gives shorter throughput times.\n\nTypical mistake: reporting only the average cycle time. A few items that take months hide inside a tidy average. Look at the spread. Ask: “Where does the clock start and stop for you?”',
          ],
          why: [
            'An average says nothing about the outliers, and those are exactly what hurts customers. Lower the WIP and the cycle time drops, provided inflow and outflow keep matching.',
          ],
          simpler: [
            'Whoever only says that seeds in the vegetable garden come up quickly on average does not see the spots that stay empty for long. So look at the seeds that take longest, not only at the average.',
          ],
          example: {
            kind: 'faded',
            text: 'The IT team of an office-furniture manufacturer measures over the last 8 weeks. On average 12 items in progress, about as many at the start as at the end. Throughput: on average 3 items a week. On average 3 a week also come in, so the system is stable.\n\nLittle’s law: average cycle time = 12 / 3 = 4 weeks. The measured cycle time of the completed items is 4.2 weeks: a reasonable match.\n\nThe plant manager finds 4 weeks too long for small requests.',
            ask: 'The team lowers the WIP limit to 6 items and keeps finishing 3 a week. What does the average cycle time become, and which condition must you watch?',
            reveal: 'Average cycle time = 6 / 3 = 2 weeks, half. Condition: throughput must really stay at 3 a week, and no work may run off the board on the quiet. Arrivals must fit too: if more than 3 a week come in, the queue in front of the board grows. That waiting time doesn’t show in the cycle time, but it does in the lead time the customer experiences. Measure again after 4 weeks.',
          },
          ask: [
            'r4',
            'c0',
          ],
        },
      ],
      said: 'What you hear in teams: “Our average throughput time is fine, but that one customer has been waiting four months.”',
      recall: [
        {
          q: 'A team has 36 jobs running on average and finishes 16 every two weeks. As much work comes in as goes out. How many weeks does a job take on average, from start to finish?',
          options: [
            '2.25 weeks',
            '0.44 weeks',
            '4.5 weeks',
            '0.22 weeks',
          ],
          answer: '4.5 weeks',
          why: '16 jobs every two weeks is 8 a week. With 36 jobs in the system it takes 36 / 8 = 4.5 weeks before everything there now is gone, and that is how long a new job is under way on average. This is Little’s law. Dividing by 16 forgets that this covers two weeks.',
        },
        {
          q: 'A Kanban team reports its cycle time per item. What exactly is being measured?',
          options: [
            'The time per unit at one station on the line',
            'The number of items finished per week',
            'The time from the customer’s request to delivery',
            'The time from start to finish of one item',
          ],
          answer: 'The time from start to finish of one item',
          why: 'The clock runs from the moment the team starts until the item is done. In a factory cycle time often means the time at one station, and the client also counts the wait beforehand (lead time). So always ask where the clock starts.',
        },
        {
          q: 'Each open card on a team’s board shows “work item age” followed by a number of days. What do you read there?',
          hint: 'Check for each option which moment starts the clock and at which moment you read it.',
          options: [
            'How long the job took in total once it was done',
            'How long the result has been in use',
            'How many days the team has been working on it so far',
            'How long the request waited before the team began',
          ],
          answer: 'How many days the team has been working on it so far',
          why: 'The clock starts when the team begins the job and runs until today. So you can already see which job is going to take too long. How long a job took in total is called cycle time, and you only know that when it is done.',
        },
        {
          q: 'Your team has 30 jobs running and finishes 10 a week. You calculate: 30 divided by 10, so a job takes three weeks on average (Little’s law). When is that sum wrong?',
          options: [
            'When more jobs come in each week than get finished',
            'When fewer than five people work in the team',
            'When the team works in rounds of under two weeks',
            'When some jobs are much bigger than others',
          ],
          answer: 'When more jobs come in each week than get finished',
          why: 'The sum assumes balance: as many jobs come in per week as go out. If more come in, the queue grows and new jobs wait longer than three weeks. A mix of big and small jobs is no problem, because you are working with averages.',
        },
        {
          kind: 'all',
          q: 'A team reports how long jobs take. A job first waits two weeks in the pile and is then worked on for one week. What gives readers a wrong picture? Select all that apply.',
          options: [
            'Giving the average time and nothing else',
            'Writing down at which moment the clock starts and stops',
            'Giving the time of one step in one report and that of the whole job in another',
            'Also showing how far apart the times are',
            'Mixing up the time with and without the wait in the pile',
          ],
          answers: [
            'Giving the average time and nothing else',
            'Giving the time of one step in one report and that of the whole job in another',
            'Mixing up the time with and without the wait in the pile',
          ],
          why: 'For the client it took three weeks, for the team one. Both are fine if you say which you mean. An average hides the few jobs that took months. Factory and IT mean different things by cycle time, so agree where the clock starts and stops.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A team keeps four figures to see whether its work is flowing. What does each figure tell you?',
          pairs: [
            [
              'WIP',
              'Items that have started but are not finished',
            ],
            [
              'Throughput',
              'Items finished per week',
            ],
            [
              'Work item age',
              'How long an unfinished item has been under way',
            ],
            [
              'Cycle time',
              'Time from start to finish of a finished item',
            ],
          ],
          why: 'If more and more is in progress and no more gets finished, each item will take longer. Cycle time shows that only afterwards, when something is done. The age is visible today, so with that you can still step in.',
        },
      ],
      situation: {
        scene: 'At a boiler manufacturer the internal IT service desk has 60 open requests from the plant. On average 15 come in per week, and on average 15 go out per week. The IT manager says: “In and out are equal, so we have it under control.”',
        ask: 'What do you say about the waiting time, and what do you propose?',
        model: '“True, the system is stable. But with 60 open and 15 a week done, a request waits on average 60 / 15 = 4 weeks. For an operator with a broken scanner that is long. If we bring the pile down once to 15, with a few weeks of extra effort or by closing stale requests, that is 1 week on average at the same output. Then we keep it there with a limit.”',
        rubric: [
          'Calculates the average waiting time with Little’s law',
          'Translates the number into what it means for the user',
          'Proposes bringing the pile down and then capping it',
        ],
        pushback: {
          lines: [
            '“Those 4 weeks are an average. We do urgent stuff straight away anyway.”',
            '“Bringing it down takes extra people, and I don’t have them.”',
          ],
          model: '“Good that urgent work goes straight away; then the ordinary requests wait even longer than 4 weeks. Bringing it down can be done without extra people: many of those 60 are often stale. Let’s go through the oldest 20 with the plant together; what is no longer needed, we close.”',
          rubric: [
            'Shows that priority for urgent work makes the rest wait longer',
            'Looks for a reduction without extra capacity',
            'Proposes a concrete first step',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain Little’s law to an IT manager, with his own numbers, and the difference between Lean and Kanban cycle time.',
      terms: [
        {
          term: 'Throughput',
          def: 'The number of work items finished per unit of time, for example per week. Not the same as throughput time, which is how long an item takes to get through.',
        },
        {
          term: 'Cycle time',
          def: 'In Kanban: the time from start to finish of one completed item. In Lean in the factory often the time per unit at a station.',
        },
        {
          term: 'Lead time',
          def: 'In many teams the time from the customer’s request to delivery, including waiting before work starts.',
        },
        {
          term: 'Work item age',
          def: 'How long an unfinished item has been under way.',
        },
        {
          term: 'Little’s law',
          def: 'Average cycle time = average WIP / average throughput, for a stable system over a period.',
        },
      ],
    },
    {
      id: 'pm.agile.flowsteer',
      gist: 'Steer by an expectation with a probability (SLE) and by work item age, and do not plan for full utilisation, because waiting time then climbs.',
      film: 'pm.agile.flowsteer',
      title: 'Managing flow: expectations, ageing and utilisation',
      pre: [
        {
          q: 'Programmers are booked for 80 percent, and new work waits four days on average. Work comes in irregularly and jobs differ in length. From now on their manager books them for 90 percent. What probably happens to the waiting time?',
          options: [
            'It drops a little, to about three days',
            'It more than doubles, to about nine days',
            'It stays the same, at about four days',
            'It rises a little, to about five days',
          ],
          answer: 'It more than doubles, to about nine days',
          why: 'The free time halves from 20 to 10 percent, and that is the time that absorbs overruns and busy days. In the simplest queueing model the wait then becomes more than twice as long. A little longer sounds logical, but that is only true while plenty of room is left.',
        },
      ],
      parts: [
        {
          id: 'sle',
          title: 'The service level expectation',
          teach: [
            'A service level expectation (SLE) is, by the Kanban Guide, an expectation of how long an item takes, with a probability attached: for example “85% of items are done within 8 days”.\n\nYou take it from your own data with a percentile: the value below which a given share of the measurements falls. The 85th percentile of cycle times is the time within which 85% of items were done. That tells a customer more than an average.',
          ],
          why: [
            'A time with a probability is more honest than a promise without reservation, because your data shows that outliers exist. The customer can choose how much risk fits.',
          ],
          simpler: [
            'Think of a library that says: usually your reserved book is ready soon, and in nearly all cases within the time posted at the desk. You know what to expect and how sure that is.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'age',
          title: 'Steering by work item age',
          teach: [
            'With the SLE you steer daily by work item age, the age of items still under way. When an item nears the limit, say 7 of the 8 days, you discuss it now, not when it is already late.\n\nThat is an early signal, similar to a control chart: you step in before the product falls outside specification.',
          ],
          why: [
            'Only when an item is done do you know its cycle time, and then it is too late to steer. The age of unfinished work already shows what is entering the danger zone.',
          ],
          simpler: [
            'Think of a fruit bowl where you look every day at the fruit that has been lying longest. If you see a pear is nearly too ripe, you eat it today and throw nothing away. Waiting until it is spoiled helps nobody.',
          ],
          film: true,
          ask: [
            'r3',
            'c0',
          ],
        },
        {
          id: 'cfd',
          title: 'The cumulative flow diagram',
          teach: [
            'A cumulative flow diagram shows per day how many items are in each step, stacked as coloured bands. If a band gets thicker, work is piling up there: that is your bottleneck. If the lines for arrivals and done drift apart, work in progress is growing.\n\nThat touches on conservation of flow: what starts must on average also finish. It is a condition for using Little’s law.',
          ],
          why: [
            'Each band is a step, and its thickness is the number of items there. Getting thicker means more goes in than out, so that is where the flow stalls.',
          ],
          simpler: [
            'Think of a lock in a canal where boats wait their turn. If you take a photo of the queue every day, you see the queue in front of the lock grow. That growing queue shows where it stalls.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'util',
          title: 'Utilisation and waiting time',
          teach: [
            'Utilisation is the share of available time that people or machines are busy. In the simplest queueing model, waiting time grows with utilisation / (1 − utilisation): at 80% that is 4, at 90% 9, at 95% 19.\n\nThe exact numbers only hold for that model, but the shape holds widely: Donald Reinertsen showed that product development at high utilisation gets stuck in queues. A team at 100% has no room for the unexpected.',
          ],
          why: [
            'With little room nothing absorbs the swings: a queue that grows for a moment does not shrink again. So the waiting time does not rise in a straight line but faster and faster.',
          ],
          simpler: [
            'Think of a helpline where every agent is almost always on a call. A long call is enough for the waiting line to grow, and with so little spare time it takes long to shrink again. With some quiet minutes in between, the line is gone quickly.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'mistakes',
          title: 'Steering credibly',
          teach: [
            'For you as a Lean consultant: you know this as the reason for buffers and heijunka, level scheduling. The difference is that variation in knowledge work is much bigger than on a line.\n\nWhat experts argue about: some say you must plan well below 100%, others that you should rather reduce variation by making work smaller. Questions that make you credible: “What is our SLE, and how many items are now past half of it?” “Which band on the diagram is growing?”',
          ],
          why: [
            'Buffers and even planning (heijunka) absorb swings, but knowledge work swings more. So you ask about the SLE and the growing band, instead of about utilisation.',
          ],
          simpler: [
            'Think of a fire station. The engines often stand idle, and that is the point: on a call they must leave at once. A station that is always fully occupied arrives late at the next alarm.',
          ],
          example: {
            kind: 'faded',
            text: 'A machine-software team at a maker of sorting machines looks at the cycle times of the last 20 completed items, in working days, from short to long: 2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 14, 18, 25.\n\nThe average is 160 / 20 = 8 days. But the customer wants to know what he can count on.\n\nOne item has now been in “testing on the machine” for 9 working days.',
            ask: 'What is the 85th percentile of these 20 cycle times, which SLE do you agree, and what do you do with the 9-day item?',
            reveal: '85% of 20 is 17: the 17th item in the sorted row is 11 days. SLE: “85% of items are done within 11 working days.” The 9-day item is nearing that limit; discuss it today at the team meeting: what is holding it up, can someone help? Look at the tail too: 14, 18 and 25 days. See what those items had in common, for example waiting for a machine to test on. That is often the real improvement.',
          },
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear from managers: “I don’t pay those programmers to sit around. I want them planned at 100%.”',
      recall: [
        {
          q: 'A programmer has 40 hours a week and is booked for 35 of them. In the simplest queueing model, waiting time grows with utilisation / (1 − utilisation). What is that factor here?',
          hint: 'First work out which share of the week is booked, and which share is still free.',
          options: [
            '5',
            '4',
            '8',
            '7',
          ],
          answer: '7',
          why: 'Utilisation is 35 / 40 = 0.875. The factor is 0.875 / (1 − 0.875) = 0.875 / 0.125 = 7.',
        },
        {
          q: 'The steering group asks how long a job takes in your team, and how certain that is. Of the last twenty jobs seventeen were done within eight days. The average was five days. Which sentence do you give it?',
          hint: 'What share is seventeen out of twenty, and which number of days goes with it?',
          options: [
            '“On average a job is done after five days.”',
            '“After eight days 100 percent of the jobs are done.”',
            '“After five days 85 percent of the jobs are done.”',
            '“After eight days 85 percent of the jobs are done.”',
          ],
          answer: '“After eight days 85 percent of the jobs are done.”',
          why: 'Seventeen out of twenty is 85 percent, and that goes with eight days. So the steering group also knows that about one in seven takes longer. The average is correct, but says nothing about how certain it is. Such a time with a chance is called a service level expectation (SLE).',
        },
        {
          lintOk: 'De stap testen moet in de vraag en in het antwoord staan; de vier opties noemen elk een stap.',
          q: 'A chart shows per day how many jobs are in each step, as coloured bands. The “testing” band has been getting thicker for weeks, the others stay the same. You have two people to spare. What helps the customers most?',
          options: [
            'Put them on building, so that more jobs get finished',
            'Put them on testing, so that fewer jobs are left lying',
            'Put them on requests, so that new jobs start sooner',
            'Put them on delivery, so that jobs leave sooner',
          ],
          answer: 'Put them on testing, so that fewer jobs are left lying',
          why: 'A band that gets thicker means that more comes into that step than goes out. So testing cannot keep up. Extra builders sounds productive, but makes the pile in front of testing higher. That only helps when building is the step where work piles up. The chart is called a cumulative flow diagram.',
        },
        {
          q: 'You have agreed with the customer that 85 percent of the jobs are done within eight days. This morning there is time to discuss one job. For which job does that help the agreement most?',
          options: [
            'The job that was finished yesterday, after twelve days',
            'The job that has run for seven days and is waiting for a test',
            'The job that has run for three days and is this week’s biggest',
            'The job that starts tomorrow, with someone who is new',
          ],
          answer: 'The job that has run for seven days and is waiting for a test',
          why: 'At seven of the eight days you can still just do something: who can run that test today? You can learn from the job of twelve days, but it is already too late. That belongs in the retrospective. The number of days an open job has been running is called the work item age.',
        },
        {
          kind: 'all',
          lintOk: 'Full scheduling and ranking people are the utilisation habits the lesson sets against managing flow.',
          q: 'A team wants requests to move through all the steps faster. The agreement is that 85% are done within eight days. Which questions help the team with that each week? Select all that apply.',
          options: [
            'How do we make sure everyone is fully booked this week?',
            'Which requests have been under way for over four days?',
            'Which of us has finished the most requests?',
            'At which step is more and more work waiting?',
          ],
          answers: [
            'Which requests have been under way for over four days?',
            'At which step is more and more work waiting?',
          ],
          why: 'A request that has been lying there for four days can still be saved in time. And where work builds up, it gets stuck. Full diaries make the wait longer, and who finishes the most cards says nothing about the request that is standing still.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Your team wants to be able to tell people: “85% of requests are done within so many days.” You get that number of days from your own figures. Put the steps in the right order.',
          items: [
            'Write down how many days finished requests took',
            'See within how many days 85% of those were done',
            'Agree that number of days with the requesters as the expectation',
            'Discuss requests that are close to that number daily',
          ],
          why: 'The number of days comes from what really happened, so without measurements it is a guess. Only when you have the number can you agree on it. And only with an agreement do you know which request is getting close. This is called a service level expectation (SLE).',
        },
      ],
      situation: {
        scene: 'The technical director of a maker of packaging lines wants to plan the four PLC programmers “at 100%”, because customers wait too long for changes. He asks you for a schedule that fills every hour.',
        ask: 'How do you respond?',
        model: '“I understand the goal: shorter waiting for customers. But 100% busy works against it. Every breakdown or urgent job then has to wait, and the queue grows. In the simplest queueing model the waiting time at 90% utilisation is already more than twice that at 80%. My suggestion: plan them at about 80%, keep the rest free for urgent work and breakdowns, and limit the number of jobs at once. We measure the throughput time for customers, and that must go down.”',
        rubric: [
          'Acknowledges the director’s goal',
          'Explains the link between high utilisation and waiting time',
          'Proposes a concrete plan and a measurable result',
        ],
        pushback: {
          lines: [
            '“So I pay 20% for doing nothing?”',
            '“On the line we plan the machines as full as possible too, don’t we?”',
          ],
          model: '“You pay 20% for speed: that time absorbs breakdowns and urgent work that now disrupt everything. And on the line you plan the bottleneck full, but with buffers in front, because you know variation costs downtime. With programmers the variation is even bigger. Try it for a quarter and look at the throughput time.”',
          rubric: [
            'Translates free time into speed and absorbing capacity',
            'Uses Lean knowledge of the line honestly, difference included',
            'Proposes a trial with a measurable result',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain to a director why 100% utilisation lengthens the waiting time for customers.',
      terms: [
        {
          term: 'Service level expectation',
          def: 'An expectation of how long an item takes, with a probability attached, such as 85% within 8 days. From your own data.',
        },
        {
          term: 'Percentile',
          def: 'The value below which a given share of the measurements falls; the 85th percentile has 85% of the measurements below it.',
        },
        {
          term: 'Cumulative flow diagram',
          def: 'Chart showing per day the number of items per step as stacked bands; a thickening band points to a pile-up.',
        },
        {
          term: 'Conservation of flow',
          def: 'What starts must on average also finish. A condition for Little’s law.',
        },
        {
          term: 'Utilisation',
          def: 'The share of available time that people or machines are busy. Close to 100%, waiting times rise fast.',
        },
      ],
    },
  ],
};
