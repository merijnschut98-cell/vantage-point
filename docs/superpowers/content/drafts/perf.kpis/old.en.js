// perf.kpis (English, draft): the four reworked old lessons (pm.perform.kpis, tree, kpicard, strategymap) as micro lessons. Not registered anywhere yet; the recall slots stay at their old index.
export default {
  lessons: [
    {
      id: 'perf.kpis.steer',
      gist: 'A KPI is a number someone acts on; leading indicators show what to do, lagging indicators measure the result afterwards.',
      title: 'A few indicators that steer',
      pre: [
        {
          q: 'A plant director has 46 KPIs (key performance indicators, the numbers a company steers on) on one dashboard and reviews it every month. What is the most likely effect?',
          options: ['Better control, because no important number gets missed', 'Nobody knows which numbers to act on, so little gets done', 'Faster decisions, because the numbers sit on one dashboard', 'Higher results, because departments feel watched'],
          answer: 'Nobody knows which numbers to act on, so little gets done',
          why: 'People can steer on a handful of numbers. With 46, attention spreads so thin that most figures are only read, never acted on.',
        },
      ],
      parts: [
        {
          id: 'steer',
          title: 'Steering or reporting',
          teach: [
            'A KPI, short for key performance indicator, is a number someone acts on. If nobody would do anything different when it moves, it is a reporting number for that team, not a KPI.\n\nBeing measured daily, or coming out of a big system, does not change that.',
            'A rule of thumb from practice, not a law: a team can steer on about three to seven numbers. A wall of forty is mostly read, and little is done with it.\n\nHow to pick those few from a long list comes at the next level.',
          ],
          why: ['Steering means something happens differently after you look. If the work stays as it was, the number is only news.', 'Attention is limited. With a handful of numbers everyone knows what is going on; with dozens, attention gets spread too thin.'],
          simpler: ['Think of a weather app. You see rain and grab a coat: you act on what you read. You only look and your day stays the same: it was just news.', 'Think of cooking with many pans on the stove. You can watch a few and adjust them. Fill the whole cooker and something burns while you are looking elsewhere.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'leadlag',
          title: 'Leading and lagging, briefly',
          teach: [
            'A lagging indicator measures the result after the fact, such as last month’s on-time delivery. A leading indicator moves before that result and shows what you can do now, such as materials ready two days before the start.\n\nLagging tells you whether you won. Leading shows whether you are on course.',
            'At a grid operator, customer minutes lost (minutes without power, added up over all customers) lag behind. Preventive maintenance (servicing before something breaks) done on time leads.\n\nA weekly number you often see is schedule completion: the share of the planned jobs that was finished in that week.',
          ],
          why: ['Measuring only afterwards tells you too late how it went. A number that moves earlier still leaves time to do something.', 'Examples from the work help you see which of the two you are looking at. Being a weekly number does not settle it.'],
          simpler: [
            'Think of losing weight. The scales at the end of the month show what has already happened. How often you exercise this week you can still change today.',
            'Think of a baker. He hears about stale bread only after he has sold it. Whether the oven went on in time he knows early in the morning, while he can still fix it.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'pair',
          title: 'One number guards another',
          teach: ['One number on its own gets pushed at the cost of what you do not measure. So use paired indicators: two numbers that guard each other, such as output with quality, speed with safety, cost with service.\n\nThat way you see when a gain on one means a loss on the other.'],
          why: ['People aim at what gets counted. The second number makes the side effect visible, so it cannot grow unnoticed.'],
          simpler: ['Think of a courier judged on speed alone. Parcels land at the wrong door. Count the wrong deliveries as well, and rushing no longer pays.'],
          example: {
            kind: 'worked',
            text: 'A parts manufacturer gets customer complaints about late deliveries. The plant manager wants one KPI on the board: on-time delivery, in % of order lines (one product on one customer order), reported at the monthly meeting.\n\nStep 1: keep on-time delivery as the lagging result and write down when a line counts as late. One owner: the planning lead.\n\nStep 2: next to on-time delivery, put one or two leading numbers the teams can move every week: schedule adherence at the bottleneck (the share of the planned work the slowest machine actually did that day) and the share of orders released with all materials in stock.\n\nStep 3: pair it with first-pass yield (on the floor often called first time right), the share of parts right the first time without rework, so on-time delivery isn’t bought by rushing parts out.',
            split: 'Step 2: next to',
          },
          ask: ['r2', 'c2'],
        },
        {
          id: 'views',
          title: 'Four views',
          teach: [
            'A company can score well on one point and fall behind on another. So in 1992 Robert Kaplan and David Norton published the balanced scorecard: a small set of numbers that views a business unit from four views, as a pilot needs several dials.\n\nEach view is a question. Customer: how do customers see us? Internal processes: what must we excel at? Learning and growth: can we keep improving and create value? Financial: how do shareholders see us? In 1992 learning and growth was still called innovation and learning.',
            'An example for a parts manufacturer with the goal of delivering reliably. Financial: margin per order. Customer: delivery reliability against the requested date. Internal processes: scrap on the press line, so parts that are thrown away. Learning and growth: the share of operators who can change over on their own, so make the press ready for another product.\n\nThe numbers are not new. The new thing is the question: is there something under every view? A view is a way of looking, not a department: internal processes is not “production”.',
          ],
          why: ['One kind of number shows one side. Four questions force you to look at the side that moves slowly, such as skills.', 'Kaplan and Norton wrote that the scorecard helps you see whether an improvement in one place was bought at the cost of another. You only see that when the places sit side by side.'],
          simpler: [
            'Think of a visit to the family doctor. Measuring only your weight says little. With blood pressure, blood values and fitness added, you see how you are doing.',
            'Think of a school report with a grade for maths only. You would not know how language, sport or teamwork are going. The four views are the subjects on the report.',
          ],
          pictures: [
            {
              id: 'perf.kpis.steer.four',
              alt: 'A goal, delivering reliably, with under it the four views of the scorecard, each with one example number.',
            },
          ],
          ask: ['r4', 'c3'],
        },
      ],
      said: 'What you hear in projects: “That’s a lagging number. What can the team move this week that tells us where it’s heading?”',
      recall: [
        {
          q: 'A plant wants to know whether next month’s orders will be delivered on time. Which number shows you a problem coming, before any order is late?',
          hint: 'Look for the number that moves before anything is late.',
          options: ['On-time delivery in % of order lines, last month', 'Number of customer complaints about lateness, last quarter', 'Share of orders that start with all materials in stock', 'Revenue per month from the orders that were delivered'],
          answer: 'Share of orders that start with all materials in stock',
          why: 'If material is missing at the start, the order will probably be late. So you see it while you can still do something. Such a number is called a leading indicator. The others tell you only afterwards what went wrong.',
        },
        {
          q: 'A dashboard shows twenty figures. The manager wants to know which of them are really KPIs. How do you recognise a KPI?',
          hint: 'Think of the difference between a number in a list and a number that steers.',
          options: ['It has been on the management’s dashboard for years', 'Someone does something when the figure changes', 'The figure is measured and recorded daily', 'It comes straight from the system for orders'],
          answer: 'Someone does something when the figure changes',
          why: 'Suppose a figure appears neatly on the dashboard each day, but nobody does anything when it drops. Then it only makes work for you. So ask with each figure: who does what if this changes? If there is no answer, it is information and not a KPI.',
        },
        {
          q: 'A production line gets a target for the number of parts per shift. Why do you put the number of rejected parts next to it straight away?',
          options: ['Then there are more figures on the board for the overview', 'Then you see it when people work faster but less carefully', 'Then you meet the auditors’ demand: two figures per team', 'Then the board looks more balanced and calmer'],
          answer: 'Then you see it when people work faster but less carefully',
          why: 'People pay attention to the number you ask about. If only the quantity counts, rushing is smart, even if more goes wrong. With the second number next to it, that shows. So next to a number for how much, always put one for how good.',
        },
        {
          q: 'A grid team planned 240 jobs for one week, all fixed on the Monday of that week. By Friday it had completed 180 of those 240 jobs. What was its schedule completion for that week (the share of planned jobs completed in that week), in %?',
          number: 75,
          tolerance: 0.5,
          unit: '%',
          hint: 'Divide the jobs completed by the jobs planned for that week.',
          why: '180 / 240 = 0.75, so 75% of the jobs planned for that week were completed in that week.',
        },
        {
          q: 'A parts manufacturer tracks profit per quarter, complaints about deliveries and changeover time on the press. Which view of the scorecard still has nothing under it?',
          options: ['The customer view', 'The financial view', 'The view of internal processes', 'The learning and growth view'],
          answer: 'The learning and growth view',
          why: 'Profit is financial, complaints belong to the customer and changeover time to the internal processes. For learning and growth, such as what people can do, there is no number yet.',
        },
      ],
      practice: [
        {
          q: 'A maintenance crew at a grid operator follows these numbers. Which ones measure a result after the fact? Choose all that apply.',
          kind: 'all',
          options: ['Maintenance visits planned for this week', 'Outages in the past month', 'Share of jobs with parts ready before leaving', 'Customer minutes lost in the last quarter', 'Safety actions due to be closed this week'],
          answers: ['Outages in the past month', 'Customer minutes lost in the last quarter'],
          why: 'Outages and customer minutes lost count what has already happened. The other three move earlier and show where the crew can do something this week.',
        },
        {
          q: 'A service desk team lead wants a nineteenth number on the team board because a customer asked about it. Nobody in the team knows what they would do differently if it fell. What do you advise?',
          options: ['Put it on the board with a target, so the team sees when it is red', 'Stop measuring it, since the team will not act on it anyway', 'Report it to the customer and leave it off the team board', 'Put it on the board for a month and see who asks about it'],
          answer: 'Report it to the customer and leave it off the team board',
          why: 'The customer wants to know, so report it. But nobody acts on it, so it is not a KPI for the team. A target does not turn a number into something people steer on.',
        },
        {
          q: 'A team wants to improve a number. You put a second number beside it, to see whether the gain comes at the cost of something else. Which second number goes with which number?',
          kind: 'match',
          pairs: [
            ['Customer calls handled per hour', 'Customers who call again within a week'],
            ['Jobs finished per technician per day', 'Unsafe situations reported on those jobs'],
            ['Purchase price per part', 'Deliveries that arrive late or wrong'],
          ],
          why: 'In each pair the second number shows the damage the first can do: customers half helped, unsafe rushing, or cheap parts badly delivered.',
        },
        {
          q: 'Match each number of a parts manufacturer to the view of the scorecard.',
          kind: 'match',
          pairs: [
            ['Cost per pressed part', 'Financial'],
            ['Complaints about damaged parts', 'Customer'],
            ['Press stoppages caused by breakdowns', 'Internal processes'],
            ['Improvement ideas from operators put into use', 'Learning and growth'],
          ],
          why: 'Costs affect what the shareholders see, damaged parts are what the customer notices, breakdowns belong to how the work runs, and operators’ ideas to the ability to keep improving.',
        },
      ],
      situation: {
        scene: 'The regional director of a grid operator asks you to build “one dashboard with all our KPIs”. You count 32 indicators across the monthly reports. His team leads say the monthly meeting is three hours of reading out numbers.',
        ask: 'What do you propose to him?',
        model: 'I’d keep the 32 in the monthly report, since some are required, but propose a separate weekly team board with five numbers: two results, like customer minutes lost, and three leading numbers the teams can move, like jobs started on the planned day. Each with a written definition and one owner. Let’s test it in one team for six weeks and see if meetings get shorter and actions clearer.',
        rubric: ['Separates numbers to report from numbers to steer on', 'Proposes a small set with leading and lagging indicators, defined and owned', 'Suggests a short test in one team before rolling out'],
        pushback: {
          lines: ['All 32 are in our agreements with senior management and the regulator. I can’t just drop numbers.', 'And my team leads like to see everything. Why would less information be better?'],
          model: 'You’re right, nothing gets dropped: the reported numbers stay in the monthly report. What I’m proposing is a separate weekly board with five numbers the team can act on, so the meeting is about actions, not reading. The full report stays one click away. Can we try it in one team for six weeks and compare meeting length and actions closed?',
          rubric: ['Acknowledges that the reported numbers must stay', 'Restates the difference between reporting and steering', 'Proposes a six-week test in one team with a way to judge it'],
        },
      },
      sayIt: 'Explain to a team lead in 60 seconds the difference between a leading and a lagging indicator, with one example from his work.',
      terms: [
        { term: 'KPI', def: 'Key performance indicator: a number someone acts on when it moves.' },
        { term: 'Lagging indicator', def: 'Measures the result after the fact, like on-time delivery last month.' },
        {
          term: 'Leading indicator',
          def: 'Moves before the result and points to what to do, like materials ready before the start.',
        },
        {
          term: 'Paired indicators',
          def: 'Two numbers that guard each other, such as output and quality, so one can’t be pushed at the cost of the other.',
        },
        {
          term: 'Balanced scorecard',
          def: 'Kaplan and Norton’s set of measures in four views: financial, customer, internal process, and learning and growth.',
        },
      ],
    },
    {
      id: 'perf.kpis.tree',
      gist: 'A KPI tree splits a goal into drivers, until you reach numbers a team can steer on every week.',
      title: 'From strategy to a team’s numbers',
      pre: [
        {
          q: 'A grid operator’s board goal is “shorter lead times for new connections” (lead time: the calendar time from the customer’s request to a working connection). A field crew asks what that means for them. What is the most useful answer?',
          options: ['Do the jobs faster, so the whole chain speeds up', 'The board goal, repeated clearly at team meetings', 'The numbers in their own work that drive lead time', 'A link to the annual report, where the goal is explained'],
          answer: 'The numbers in their own work that drive lead time',
          why: 'A team can only move what is in its own work. A board goal repeated louder doesn’t tell anyone what to do on Monday.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Math tree or logic tree',
          teach: [
            'A driver tree is also called a KPI tree. Now you build it down to numbers a team can move every week.\n\nThere are two kinds. A math tree adds or multiplies exactly, so the branches recompute the top. A logic tree only lists the main drivers, without a formula, like “customer satisfaction depends on speed, quality and contact”.',
            'Use a formula where it is how the result is made. If the steps of a new connection run one after another, lead time is their sum.\n\nFor customer satisfaction you know no such formula. A logic tree is then the more honest one.',
          ],
          why: ['The kind of tree decides what you may read from it. With a formula you know how far the top number moves along.', 'A formula that does not match how the work runs looks precise and still sends you the wrong way.'],
          simpler: ['Think of a till receipt and a good party. You can add up the receipt line by line. Why the party was fun you can list, but you cannot calculate it.', 'Think of your trip to work: cycling, train and walking, one after another. Add up the three times and you know how long you are on the road.'],
          ask: ['r1', 'c3'],
        },
        {
          id: 'factors',
          title: 'Branches that multiply',
          teach: [
            'At a parts manufacturer, the weekly good output of a press line = available hours × share of those hours running × parts per running hour × share of good parts.\n\nThe whole tree fits on one page: good output at the top, the four factors below. The last three resemble the three parts of OEE, a measure of how well a machine uses its planned time. More on that in Capacity and flow (OEE and the six big losses).',
            'The result of a multiplication is called a product. In it, what counts is the relative change of a factor: how big the step is compared with where it stands now.\n\nGains build on each other. Set the top at 100 and let the four branches rise 10% one by one: 100 becomes 110, then 121, then just over 133, then just over 146. Together about 46%, not 40%.\n\nThe question to ask: “If this branch improves 10%, what happens at the top?”',
          ],
          why: ['With the four factors listed you see that a bad week can come from different corners, each needing its own fix.', 'Each factor works on the product of the others. So the same step weighs more on a factor that stands low.'],
          simpler: ['Think of a shop: takings depend on how many people walk in, how many buy something and what they spend. If one of these drops, the takings drop with it.', 'Think of piggy banks. A coin added to a nearly empty one is a big jump. The same coin in a full one you hardly notice.'],
          ask: ['r0'],
        },
        {
          id: 'owner',
          title: 'An owner for each branch',
          teach: [
            'In the press-line tree each branch has a natural owner. Available hours, owner: planning. Running share, owner: maintenance. Rate, owner: engineering. Good share, owner: quality.\n\nA branch without an owner is on paper, but nobody works on it.',
            'A team gets a number from its own branch, not a slice of the number at the top. “Cut lead time by 20%” given to every team is a slogan. “Raise jobs started on the planned day from 70% to 85%” is a team number.\n\nTranslating goals from level to level is called cascading; that belongs to Goals and targets.',
          ],
          why: ['A name on the branch says who looks at it this week. Without that name the tree stays a picture for a slide.', 'A crew influences only a piece of the big result. On its own piece it can see whether its work helps.'],
          simpler: ['Think of a chore list on the fridge. With no name next to the bin, everyone assumes someone else will put it out, and it stays where it is.', 'Think of a football team. “Win the league” tells the goalkeeper little about his training. “Let in fewer balls” is something of his own.'],
          pictures: [
            {
              id: 'perf.kpis.tree.press',
              alt: 'A math tree: weekly good output of a press line, with four factors below and under each factor its owner.',
            },
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'stop',
          title: 'Test it, then stop',
          teach: [
            'Check the tree with data before you trust it. Ask two questions.\n\nWhat makes the top swing? Look for the branch that moves along; a branch that hardly varies does not explain the swings.\n\nWhere is most to gain? Look for the branch that is furthest from a realistic level. That can also be a branch that has been equally low for months. Split that one further.\n\nA tree drawn once for a slide and never checked steers nothing.',
            'Stop splitting where a team can act on the number every week. Going deeper adds boxes that nobody uses.\n\nPractitioners disagree about the exact depth; the practical test is whether someone can do something with it this week.',
          ],
          why: ['A drawn tree is a guess. With numbers for each branch you see what the result really depends on.', 'The tree connects the result to the work. Once that link is there, drawing further costs time and adds nothing.'],
          simpler: ['Think of a high electricity bill. You do not only look at what uses more one month than another. An old fridge that gulps the same amount every month can also be where there is most to gain.', 'Think of directions. Street and house number help. Adding which paving stone to step on gets nobody there any sooner.'],
          example: {
            kind: 'worked',
            text: 'A grid operator wants to shorten the time from a customer’s request to a working connection for small users, such as homes and small shops. The average is 26 weeks. The steps run one after another, and the data shows how long each step takes on average: intake 3 weeks, design and permits 9 weeks, waiting for a crew 10 weeks, execution 1 week, meter placement 3 weeks.\n\nStep 1: because the steps run one after another, lead time is their sum: 3 + 9 + 10 + 1 + 3 = 26 weeks. That is a math tree.\n\nStep 2: find the big branches in those 26 weeks: waiting for a crew (10) and design and permits (9). Execution (1) has little to win.\n\nStep 3: break “waiting for a crew” down further: is it crew capacity, or jobs bounced back because they weren’t ready? Give each step one owner and one weekly team number, such as the share of jobs that pass the readiness check, a check that design, permit and materials are in place before a crew is booked.',
            split: 'Step 2: find the big',
          },
          ask: ['r2', 'c1', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Which branch of the tree are we actually moving with this?”',
      recall: [
        {
          q: 'Weekly good output of a line = available hours × share of those hours running × parts per running hour × share of good parts. Today the line has 80 available hours, runs 75% of them, makes 200 parts per running hour, and 95% of parts are good. A colleague says: “Raising the good share from 95% to 99% and raising the running share from 75% to 79% are both 4 points, so they are worth the same.” What do you say?',
          options: ['Right: in a product every extra point adds the same, whichever factor it is', 'No: the good share gains more, as a good part is worth more than an hour', 'No: the factor that comes first in the formula always counts the most', 'No: running share gains more, since 4 on 75 is a bigger step than 4 on 95'],
          answer: 'No: running share gains more, since 4 on 75 is a bigger step than 4 on 95',
          lintOk: 'pinned text of old-calc-rewrites.md: the absolute words are the misconceptions themselves',
          why: 'In a product, what counts is the relative change of a factor. Four points on a base of 75 is a bigger step than four points on a base of 95, so the running share gains more. The order of the factors in the formula does not matter.',
        },
        {
          q: 'A connection’s lead time is the sum of five steps that run one after another: intake 3, design and permits 9, waiting for a crew 10, execution 1 and meter placement 3 weeks. Waiting for a crew is cut in half and nothing else changes. What happens to the lead time?',
          options: ['It falls by exactly what waiting for a crew loses: half of that step', 'It halves, because waiting for a crew is the biggest step', 'It falls by half of the total lead time, so it ends at 13 weeks', 'It does not change until the other four steps have improved as well'],
          answer: 'It falls by exactly what waiting for a crew loses: half of that step',
          why: 'In a sum tree the top moves by exactly what one branch gains or loses. Half of ten weeks comes off the total, no more and no less. It does not halve, because the other four steps stay as they are.',
        },
        {
          q: 'You break a big goal down into ever smaller figures, which together form a KPI tree. When have you gone deep enough?',
          options: ['After exactly three levels, whatever the goal is', 'When you reach a number a team can act on every week', 'When the whole tree still fits on one slide', 'When every department has a branch of its own'],
          answer: 'When you reach a number a team can act on every week',
          why: 'A goal like “lower costs” is too big for a team. You split it until you reach something the team can act on this week, such as wasted material per shift. If you go further, you get numbers nobody does anything with.',
        },
        {
          q: 'Management wants a connection to be ready 20% faster, from request to delivery. One field crew gets exactly that as its target. Why does that not work well?',
          options: ['20% is too low to make a field crew change the way it works', 'The crew has influence on just a small part of that time', 'Lead time can’t be measured reliably for a single field crew', 'Field crews should not get targets of their own; the region does'],
          answer: 'The crew has influence on just a small part of that time',
          why: 'The crew digs and connects, but has no say over the request or the permit. If things go wrong there, it misses its target however well it works. Better give it a number from its own work, such as jobs started on the planned day.',
        },
      ],
      practice: [
        {
          q: 'A team wants numbers about its own work, not just a piece of the company goal. Which numbers are those? Choose all that apply.',
          kind: 'all',
          options: ['Plant costs down 5%, on the team board', 'Minutes of unplanned stops per shift on the team’s own line', 'Lead time down 20%, for work preparation', 'Share of jobs with permit and materials ready before planning', 'Company profit growth as the number for the crews'],
          answers: ['Minutes of unplanned stops per shift on the team’s own line', 'Share of jobs with permit and materials ready before planning'],
          why: 'Stops on its own line and getting its own jobs ready are things a team can move. The plant’s costs, lead time and profit are just the company goal cut into pieces.',
        },
        {
          q: 'Good output = hours × running share × rate × good share. For eight weeks there were 80 hours. The line ran 58 to 76% of them, at 200 parts per running hour, and 97 or 98% were good. Where do you look for the bad weeks?',
          options: ['At the hours, since nothing comes off the line without them', 'At the running share, since the weeks differ on that one', 'At the rate, since running faster makes up for a bad week', 'At the good share, since bad parts are wasted time'],
          answer: 'At the running share, since the weeks differ on that one',
          why: 'The other three hardly move, so they do not make a week good or bad. They still matter: a steady branch that stands low can be a good place to look for gains. That is a different question.',
        },
        {
          q: 'You have drawn a tree with a result at the top and the first branches below. Put the next steps in the right order.',
          kind: 'order',
          items: ['Collect the figures of the past weeks for each branch', 'Find the branch furthest behind what is achievable', 'Split that branch further', 'Give the lowest branch an owner and a weekly number'],
          why: 'Without figures you do not know which branch is behind, and only after splitting do you know which lowest branch gets an owner.',
        },
        {
          q: 'A warehouse draws two trees: one on monthly costs (wages, rent, transport) and one on why experienced people leave. In a math tree you add or multiply the branches into the number above; in a logic tree the branches are reasons. Which fits where?',
          options: ['A math tree for both, so you know how much the branches weigh', 'A logic tree for both, since a formula can turn out to be wrong', 'Costs: a math tree, as the items add up. Leaving: a logic tree', 'Costs: a logic tree, as the items differ. Leaving: a math tree'],
          answer: 'Costs: a math tree, as the items add up. Leaving: a logic tree',
          why: 'Wages, rent and transport together really are the costs. For leaving you can name reasons, but no sum turns those reasons into a number. A math tree would look more precise there than it is.',
        },
      ],
      situation: {
        scene: 'At a parts manufacturer the strategy slide says “profitable growth”. In your first week, a production team leader tells you: “I have no idea what we contribute to that. We just make parts.”',
        ask: 'How do you help him see his team’s numbers?',
        model: 'I’d draw a simple tree with him on a whiteboard. Profit depends on, among other things, cost per good part. That depends on output per hour and scrap, the parts thrown away because they are out of spec. On his cell, scrap and unplanned stops are what his team moves. So his team’s numbers could be scrap in % per week and minutes of unplanned stop per shift. Then I’d check with last month’s data which of the two has the bigger gap.',
        rubric: ['Builds the link from the strategy to his team step by step', 'Ends with one or two numbers his team can move', 'Checks with data which branch matters most'],
        pushback: {
          lines: ['Nice drawing, but cost per part is set by purchasing and overhead. My scrap is peanuts in that picture.', 'And if I put scrap on the board, management will just use it to blame my team.'],
          model: 'Fair: purchasing and overhead, the shared costs like offices and management, are big branches, and they’re not yours. Scrap may be small in the total, but it’s the branch you control. Let’s check with last month’s data what scrap actually cost. If it’s too small to matter, we pick unplanned stops instead. And the board is for your team’s own review first; we agree that with your manager.',
          rubric: ['Acknowledges that other branches are bigger and not his', 'Restates why his team should steer on what it controls', 'Proposes checking the cost with data and agreeing how the board is used'],
        },
      },
      sayIt: 'Explain in 60 seconds how a KPI tree links a company goal to the numbers of one team.',
      terms: [
        { term: 'Math tree', def: 'A KPI tree whose branches add up or multiply exactly to the top number.' },
        { term: 'Logic tree', def: 'A KPI tree that lists the main drivers without an exact formula.' },
        { term: 'Team number', def: 'A number from a team’s own branch that it can act on every week.' },
      ],
    },
    {
      id: 'perf.kpis.kpicard',
      gist: 'Record every KPI on a KPI card with an operational definition, so two people measuring the same week get the same number.',
      title: 'Defining a KPI so nobody argues',
      pre: [
        {
          q: 'Two managers report scrap (parts thrown away because they are out of spec) for the same line and the same week: one says 2.1%, the other 3.4%. What is the most likely cause?',
          options: ['One of them made a mistake when adding up the week’s figures', 'The line had an unusual week, so both figures are uncertain', 'The data system lost part of the week’s production records', 'They count different things under one name, such as rework'],
          answer: 'They count different things under one name, such as rework',
          why: 'Most KPI disputes are definition disputes: one counts parts reworked (repaired and passed) as scrap, the other only parts thrown away.',
        },
      ],
      parts: [
        {
          id: 'card',
          title: 'The card, field by field',
          teach: [
            'An operational definition fixes what counts, how, when and from which source, so that two people get the same number. You put it on a KPI card: one page per KPI.\n\nThe fields: name and decision (what you decide with the number), formula, what is included and excluded, source, frequency, owner, target and trigger, and direction: is higher or lower better?',
            'A rule of thumb from practice: if you can’t fill in the card, the number isn’t ready for the board. The target is where you want to get to. The trigger is the level at which you stop and look for a cause.\n\nThe test: “If I give this card to two people, do they get the same number from the same week?”',
          ],
          why: ['One page forces you to write down every choice that would otherwise stay in someone’s head or in a query.', 'An empty field is a question that comes back later as an argument in the meeting. Better to settle it now.'],
          simpler: ['Think of a recipe. Besides the name it gives the ingredients, the amounts and the oven temperature. Leave something out and everyone bakes a different cake.', 'Think of a note for a babysitter. If it does not say when to phone you, it is not finished, however neat the rest of it is.'],
          example: {
            kind: 'worked',
            text: 'A parts manufacturer reports 96% on-time delivery, but customers complain about late orders. You read the query behind the number, the instruction the system uses to work it out. Order lines are measured against the last re-promised date, so the date after the delay. And they count as on time as soon as the first part has shipped. With sales and planning you fill in the KPI card for on-time delivery. Each field shows what was filled in.\n\nName and decision: on-time delivery: must planning step in?\nFormula: order lines complete and on time, divided by all order lines that were due\nIncluded: customer order lines, against the first confirmed date\nExcluded: internal orders\nSource: the ERP system\nFrequency: every week\nOwner: the planning lead\nTarget and trigger: target 92%; below 85% we look for the cause\nDirection: higher is better\n\nRecompute last quarter this way and the number will probably come out much lower. That is the honest starting point.',
            split: 'With sales and planning you',
          },
          pictures: [
            {
              id: 'perf.kpis.kpicard.card',
              alt: 'A filled-in KPI card for on-time delivery, as a table with each field and what was filled in.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'ratio',
          title: 'Numerator and denominator',
          teach: [
            'Most KPIs are ratios: a numerator, the count on top, divided by a denominator, the base underneath. What goes into each of the two is written on the card.\n\nTake on-time delivery against the first confirmed date. The numerator holds only the order lines that were on time against that date. A re-promised order line stays late.\n\nThe denominator is a choice too: only what was shipped, or everything that was due? An order line still on the shelf counts only in the second case.',
            'Change the denominator and the number moves while the work stays the same. Say 100 parts are started, 10 thrown away, 90 good. Scrap per part started is 10 out of 100, so 10%. Scrap per good part is 10 against 90, just over 11%.\n\nOEE (overall equipment effectiveness, the share of planned time that became good parts at full speed) is the classic case. Whether changeovers sit inside planned time can move the number by many points. Capacity and flow (Defining OEE honestly, and TEEP) works through those choices.',
          ],
          why: ['A ratio packs two counts into one number. Someone who sees only the result does not notice that one of them was counted differently.', 'A smaller or larger base changes the result without anyone on the line having done anything differently.'],
          simpler: ['Think of a school test. Your mark depends on your right answers and on which questions count. Take out a hard question and your mark goes up.', 'Think of a cake shared among more or fewer guests. The cake stays the same, yet everyone gets a different slice.'],
          ask: ['r0', 'c1'],
        },
        {
          id: 'tail',
          title: 'The average and the tail',
          teach: ['Averages hide spread. An average lead time of 10 days can hide orders that wait 40.\n\nSo put a percentile next to it: a line that a fixed share of the cases stays within. If the 90th percentile is 25 days, then 90% of orders are done within 25 days.'],
          why: ['A customer who waits a long time gets nothing from a nice average. The percentile shows how the slow orders are doing.'],
          simpler: ['Think of a queue at a counter. On average it is not bad, because most people are served quickly. Whoever stood for an hour does not recognise that average.'],
          ask: ['r2', 'c2'],
        },
        {
          id: 'break',
          title: 'A break in the series',
          teach: [
            'When a definition changes, write the new rule and the date on the card and mark a break in the series on the chart: a note at the point where the rule changed. Then nobody reads the jump as better or worse work. Show both versions for a while.',
            'Something else goes wrong too: nobody can find out who decided what counts. So write on the card who made a choice and when.\n\nWhether to change a definition at all, and how to keep the old series readable, comes at the next level.',
          ],
          why: ['Without a note the reader sees only a jump and looks for the explanation in the people doing the work.', 'When a question about the rule comes up later, you know whom to ask and why it was chosen that way.'],
          simpler: ['Think of bathroom scales. If you buy new ones that read differently, you note it in your diary. Otherwise you think you have suddenly put on weight.', 'Think of an unlabelled jar in the kitchen cupboard. Nobody knows who filled it or when, so nobody dares to say whether it is still good.'],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “Which date are we measuring against: the one the customer asked for, or the one we promised?”',
      recall: [
        {
          q: 'A plant shipped 400 order lines last month. 340 shipped complete on or before the first confirmed date. Another 44 were late against that date but on time against a re-promised date. What was on-time delivery against the first confirmed date, in %?',
          number: 85,
          tolerance: 0.5,
          unit: '%',
          hint: 'Count only the lines on time against the first confirmed date; the re-promised ones don’t count.',
          why: '340 / 400 = 0.85. The 44 re-promised lines stay late against the first confirmed date.',
        },
        {
          q: 'A KPI figure is disputed in every review. So you write down exactly what counts and how you measure it. How can you tell that this description works?',
          options: ['The target can be set before the baseline is measured', 'The KPI can be calculated automatically in the ERP system', 'Two people measuring the same week get the same number', 'Departments can use the version that suits their work'],
          answer: 'Two people measuring the same week get the same number',
          why: 'Such an operational definition fixes what counts, how and from where, so the number no longer depends on who calculates it.',
        },
        {
          q: 'An order takes 10 days on average, but some customers wait more than 30. The board now shows only the average. What do you add, so that you see those long waits?',
          options: ['The same average, recalculated daily instead of weekly', 'Within how many days nine out of ten orders are finished', 'A second average, worked out per customer instead of per order', 'The lead time of the fastest order shipped in the week'],
          answer: 'Within how many days nine out of ten orders are finished',
          why: 'Say it shows 28 days: then one in ten orders takes even longer than 28 days. An average does not show you that, however often you work it out. This number is called the 90th percentile.',
        },
        {
          q: 'A chart shows OEE each month, the share of planned time in which a machine makes good parts. From March, planned changeover time counts as a loss. What do you do on the chart?',
          options: ['Mark a break in the series and show both versions for a while', 'Nothing; the trend will settle by itself within a few months', 'Start a new chart and remove the old history from the board', 'Leave the old series as it is and explain the new rule at the end of the year'],
          answer: 'Mark a break in the series and show both versions for a while',
          why: 'The drop comes from the definition, not the work. The note keeps people from reading it as worse performance.',
        },
      ],
      practice: [
        {
          q: 'A KPI card records how a number works. The card for “maintenance on time” gives name, formula, what counts, source, frequency, owner and target. What is still missing? Choose all that apply.',
          kind: 'all',
          options: ['The decision the number serves', 'The chart of the past year', 'The trigger: the level at which you step in', 'The list of people who read the number', 'Whether higher or lower is better'],
          answers: ['The decision the number serves', 'The trigger: the level at which you step in', 'Whether higher or lower is better'],
          why: 'Without decision, trigger and direction nobody knows what the number is for, when to step in and which way is good. A chart and a list of readers are not fields of the card.',
        },
        {
          q: 'A maintenance crew measures the share of work orders finished on time. Which choices change the denominator of that number? Choose all that apply.',
          kind: 'all',
          options: ['Whether cancelled work orders are counted', 'On which day the crew discusses the number', 'Whether unplanned urgent jobs are counted', 'Whether the chart shows lines or bars', 'Who pulls the number from the system'],
          answers: ['Whether cancelled work orders are counted', 'Whether unplanned urgent jobs are counted'],
          why: 'The denominator is the group of work orders over which you work out the share. Cancelled and unplanned jobs are either in it or not. The day, the chart and who pulls it leave the count as it is.',
        },
        {
          q: 'Two lines both deliver in 8 days on average. Line A has a 90th percentile of 9 days, line B of 20 days. What does that tell you?',
          options: ['Line B is slower than line A on average, so there is most time to gain there', 'On line B 90% of orders are not ready until day 20, and on A day 9', 'Lines A and B do equally well for customers, as the average is the same', 'On line B some customers have to wait far longer than on line A'],
          answer: 'On line B some customers have to wait far longer than on line A',
          why: 'The percentile is a line that 90% stay within, not the time after which they are ready. On B that line lies much further out, while the average is the same.',
        },
      ],
      situation: {
        scene: 'The team lead of a service desk wants a new number on the board tomorrow: “tickets solved on time, target 90%”. You look at the system with him. “On time” is not described anywhere. A ticket that comes back gets a new number and then counts as a new ticket. And although a ticket is solved in two days on average, some customers wait three weeks.',
        ask: 'What do you propose to him before the number goes on the board?',
        model: 'I’d say it is a useful number and that we first fill in the KPI card together. What do you use it for? What is on time, for example within two working days? Does a ticket that comes back count as not yet solved? Who owns it, and below which level do we look for a cause? Next to the average I’d put the 90th percentile, so you see the long waits. As a test, two colleagues work out last week separately. If they get the same number, it can go on the board.',
        rubric: ['Fills in the open fields of the card, such as decision, on time, owner and trigger', 'Asks for a choice about tickets that come back', 'Tests the definition with two people and the same week'],
        pushback: {
          lines: ['Here we go, another form. Everyone here knows what on time means, right?', 'And if I count the tickets that come back, I’m in the red straight away.'],
          model: 'It takes us half an hour, and it saves arguments in every meeting after that. Ask two people on your team to write down what on time means; if they say the same, you’re nearly done. The number may well come out lower. Then you start from an honest figure, and you pick the target once you know it. Shall we work out last week this afternoon?',
          rubric: ['Acknowledges that it takes time and that red is unpleasant', 'Holds on to a written definition before the number goes on the board', 'Proposes a small step with a moment to do it'],
        },
      },
      sayIt: 'Explain in 60 seconds why two people can measure the same KPI and get different numbers, and how a KPI card prevents it.',
      terms: [
        {
          term: 'KPI card',
          def: 'One page that says why you measure a number, how you calculate it, what counts, where it comes from, who owns it and at which value you act.',
        },
        {
          term: 'Denominator',
          def: 'The base underneath a ratio, such as parts started or good parts; changing it moves the number without changing the work.',
        },
        {
          term: 'Percentile',
          def: 'A line that a fixed share of cases stays within; with the 90th percentile of lead time, 90% of orders are done within that time.',
        },
        {
          term: 'Break in the series',
          def: 'A note on a trend chart where a definition changed, so the jump is not read as a change in performance.',
        },
      ],
    },
    {
      id: 'perf.kpis.strategymap',
      gist: 'A strategy map turns the four perspectives into a chain of cause-and-effect hypotheses; test the arrows, because an arrow is a guess.',
      title: 'Strategy maps and testing the links',
      pre: [
        {
          q: 'A board draws its strategy as a map with four layers: learning, processes, customers and money, with arrows between them. The financial director wants to drop a training: “It brings in nothing.” What does the map show him?',
          hint: 'Ask yourself: if one objective succeeds, what does that do for the others?',
          options: ['How much the training costs next to what it brings in', 'Which processes must improve before the training', 'Which employees need the training the most', 'Through which steps the training should earn money'],
          answer: 'Through which steps the training should earn money',
          why: 'The arrows run from learning to money: better trained people make fewer mistakes, the customer gets his order on time and buys more often. Whether that really happens here you still have to measure. What the training costs is in the budget. Kaplan and Norton call this a strategy map.',
        },
      ],
      parts: [
        {
          id: 'arrow',
          title: 'An arrow is a bet',
          teach: [
            'In the lesson A few indicators that steer you saw the four views of the balanced scorecard. Kaplan and Norton linked them into a strategy map (a 2000 Harvard Business Review article; their book Strategy Maps, 2004): learning and growth enables better internal processes, which give customers what they value, which drives the financial results.\n\nEach arrow is a cause-and-effect hypothesis: a bet that if the box at the start improves, the box at the end follows.',
            'In 2000 Hanne Nørreklit criticised the balanced scorecard, which the map builds on. In her view many links are logical rather than proven causes, and the time lag is ignored. Our own example: “lower costs give more margin” is true because of the sum, not because of what happens on the floor. And this quarter’s training may show only a year later.\n\nKaplan and Norton themselves wrote in 1996 that a strategy consists of hypotheses about cause and effect, and that you should be able to test them.',
          ],
          why: ['Once you call an arrow a bet, you naturally ask when and how you will see whether it pays off.', 'A picture with arrows persuades quickly. The critique reminds you that drawing something is not the same as showing it.'],
          simpler: [
            'Think of a good resolution: if I get up earlier, I will exercise, and then I will feel fitter. It sounds logical, but whether each step really follows remains to be seen.',
            'Think of the line: spend less and you keep more. On paper that is true. Whether your machines stay in one piece when you spend less on upkeep is another question.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'test',
          title: 'Testing an arrow',
          teach: [
            'A plant example, as a chain from cause to effect. Learning and growth: operators learn quick changeovers. Internal processes: changeovers get shorter. Customer: smaller batches and shorter lead time. Financial: more special orders with less stock. Quick changeovers let you switch more often and run smaller batches. A small batch keeps the machine busy for less time, so the next order waits less.\n\nEach box gets a measure and an owner. The Customer box says “arrow into this box: not yet tested”. The other arrows have been checked.',
            'How to put two lines side by side, with a lag you state up front, is in the lesson Does it really predict? A map has more arrows than you can test, so you choose. Start with an arrow that carries a lot of money and has little evidence.\n\nIf the effect does not move along, the arrow is wrong, or something blocks it. Agree beforehand who then decides.\n\nThe question to ask: “Which arrow on this map have we ever checked with data?”',
          ],
          why: ['With the boxes in a row you see which steps you are assuming. A mark shows which of them nobody has checked yet.', 'A lag you pick afterwards will almost always fit somewhere. By stating it up front, you let the test be able to fail.'],
          simpler: ['Think of a row of dominoes. You expect each one to knock over the next. If one stands too far off, the run stops there, however neat the row looks.', 'Think of a new garden plant you give extra water. You agree with yourself when you expect growth, and then you look whether it is there.'],
          pictures: [
            {
              id: 'perf.kpis.strategymap.map',
              alt: 'A strategy map in four boxes, from learning and growth to financial, with a note on the customer box that this arrow is not yet tested.',
            },
          ],
          ask: ['r2', 'c1', 'c3'],
        },
        {
          id: 'clean',
          title: 'Cleaning up with the map',
          teach: [
            'The map is also a cleaning tool. Put the current numbers on it. An orphan measure has no arrow to any strategic objective: move it to the report, or drop it. A duplicate shows up as two measures in one box measuring the same thing.',
            'For a business unit’s scorecard you often hear roughly fifteen to twenty-five measures, usually with a reference to Kaplan and Norton: a rough guide. That is for a management team. A team board needs far fewer, the few that team can move this week.',
          ],
          why: ['A number without an arrow says nothing about the strategy, however neatly it is tracked every month.', 'A management team oversees the whole chain, a team mostly its own piece. That is why the numbers differ.'],
          simpler: ['Think of packing for a trip. You hold each thing against what the trip is for. What serves nothing stays at home, and doubles come out.', 'Think of a map of the whole country and a stroll round the block. The big map shows a lot; the walker needs only a small corner of it.'],
          ask: ['r3'],
        },
        {
          id: 'gaps',
          title: 'Gaps and boxes of their own',
          teach: [
            'Go through the map the other way round too: start from the objectives instead of the measures. An objective with no measure at all is called a gap.\n\nA gap is harder to notice than an orphan. An orphan comes up in the meeting every month. What is not measured is on no list at all.',
            'What goes wrong: a map made for the annual kick-off and never tested, and every director demanding a box of their own. Build the map from the strategy with the management team, not from the departments. A department can own a box; its other numbers stay in the report.',
          ],
          why: ['An objective with no number under it can sit on the map for years without anyone noticing that nothing happens.', 'Boxes per department give you an organisation chart with arrows. Boxes per objective show what the strategy asks of whom.'],
          simpler: ['Think of a shopping list for a recipe. If the main ingredient is missing from it, you only find out when you want to eat.', 'Think of a wedding where every aunt wants her own course on the menu. Everyone is pleased, and the meal no longer makes sense.'],
          example: {
            kind: 'faded',
            text: 'A cable plant’s management team reviews 31 measures every month. Its strategy: win short-lead-time special orders. You put the measures on a strategy map: 12 financial, 4 customer, 13 process and 2 learning. Nine have no arrow to any strategic objective, and lead time for special orders isn’t measured at all.',
            ask: 'What do you propose to the management team?',
            reveal: 'Move the nine orphans to the monthly report rather than deleting them; some are needed by finance or the law. Fill the gap: lead time for special orders, with its 90th percentile, owned by the planning manager.\n\nAdd one driver per arrow you rely on, such as changeover time on the extruder (the machine that puts the jacket on the cable) and the number of operators trained for quick changeovers. Agree to test the arrow from changeover to lead time after two quarters, with the lag stated up front.',
          },
          ask: ['r0', 'c2'],
        },
      ],
      said: 'What you hear in projects: “That arrow looks logical. Has anyone ever checked whether it’s true here?”',
      recall: [
        {
          q: 'A strategy map draws a company’s objectives; the scorecard gives each objective a measure, a number. One objective on the map has no measure. What does that tell you?',
          options: ['The objective does not count: move it to the monthly report', 'Nothing yet: an objective needs a measure once it goes red', 'A gap: add a measure for it and decide who owns it', 'A map error: take the objective off until it has a measure'],
          answer: 'A gap: add a measure for it and decide who owns it',
          why: 'An objective without a measure is a gap in the story: nobody sees whether it moves. Orphans are the reverse, measures without an objective.',
        },
        {
          q: 'A company drew its strategy with an arrow from “more training” to “more profit”. This year both went up. “You see, the arrow is right,” says the director. What is the strongest objection?',
          options: ['“Training belongs under processes on a map like that.”', '“Profit is not a good figure to follow a strategy.”', '“A map like that needs more arrows between the goals.”', '“The profit may have risen because of something else.”'],
          answer: '“The profit may have risen because of something else.”',
          why: 'An arrow is an expectation, not proof, and rising together can be chance or the market. Researcher Hanne Nørreklit raised this criticism of such maps. Look at what happens in between: did the trained people really make fewer mistakes?',
        },
        {
          q: 'You expected orders to be finished sooner if you changed over the busiest machine faster. After six months changeovers are a third shorter, but orders still take as long. What do you do first?',
          options: ['Stop measuring the lead time of orders, because it reacts too slowly', 'Check whether your expectation holds: batches may still be too large', 'Measure changeover time again, because that data must be wrong', 'Wait another year, because six months is too short for this'],
          answer: 'Check whether your expectation holds: batches may still be too large',
          why: 'Faster changeovers help an order only if you also run smaller batches because of them. If batches stay large, an order waits just as long for its turn. Your expectation was an assumption. Waiting or measuring differently does not change that.',
        },
        {
          q: 'Your client has a scorecard: one sheet with the figures that show whether his strategy is working. One figure on it fits none of the objectives in that strategy. What do you advise him?',
          options: ['Put it with the figures about money, because it belongs there', 'Follow it in an ordinary report and take it off this sheet', 'First appoint someone who will keep an eye on this figure', 'Leave it, because the link will show by itself after a year'],
          answer: 'Follow it in an ordinary report and take it off this sheet',
          why: 'On this sheet you want to see quickly whether the strategy is working, and a loose figure distracts from that. It may be useful for the daily work, so don’t throw it away. If you appoint someone for it, it still belongs to nothing. Such a figure is called an orphan measure.',
        },
      ],
      practice: [
        {
          q: 'Which of these links are true because of the sum itself, so that you need not test them on the floor as causes? Choose all that apply.',
          kind: 'all',
          options: ['More trained operators give less scrap', 'More hours at the same hourly wage give higher wage costs', 'A shorter lead time brings more special orders', 'More units sold at the same price give more revenue', 'Faster response to outages gives happier customers'],
          answers: ['More hours at the same hourly wage give higher wage costs', 'More units sold at the same price give more revenue'],
          why: 'Wage costs and revenue follow from how they are calculated. Whether training, speed or response time have the hoped-for effect depends on people and circumstances, and has to be tested.',
        },
        {
          q: 'A strategy map has an arrow: shorter changeovers lead to shorter lead time, after about two months. You check in the numbers whether that holds. Which conclusion goes with each picture?',
          kind: 'match',
          pairs: [
            ['Changeover time falls, lead time follows after two months', 'The arrow gains support'],
            ['Changeover time falls, lead time stays put for a long time', 'Look for what blocks the effect'],
            ['Changeover time stays as it was', 'The arrow has not been put to the test'],
            ['Lead time was already falling before changeover time', 'Something else explains that fall'],
          ],
          why: 'A test needs a change at the start of the arrow first, and then an effect in the expected order. If lead time was already falling, the changeover time cannot have caused that fall.',
        },
        {
          q: 'A strategy map draws objectives as boxes, with arrows from cause to effect. The HR director demands a box of their own with “number of appraisal talks held”. No other objective depends on it. What is your best reply?',
          kind: 'best',
          options: ['Add the box, so that HR too recognises itself in the strategy and stays involved', 'Explain that HR is not a view and send the number to the report', 'Ask which strategic objective HR supports and choose a measure for that', 'Put the box under learning and growth, without arrows, until a link shows'],
          answer: 'Ask which strategic objective HR supports and choose a measure for that',
          close: 'Explain that HR is not a view and send the number to the report',
          why: 'Asking about the objective gives HR a place if there is one, with a number that says something. Only pointing to the report is right for this number, but leaves aside what HR does contribute, and is best only if no objective turns up.',
        },
        {
          q: 'On a strategy map each arrow is an expected link between two objectives. The management team of a metal company can check one arrow with numbers in the next six months. Which one do you propose?',
          options: ['Lower purchase price to more margin: the figures are ready to use', 'Shorter delivery time to more orders: confirmed twice last year', 'Training to less scrap: a large budget, and nobody has checked it', 'New canteen to lower staff turnover: a small sum, not checked yet'],
          answer: 'Training to less scrap: a large budget, and nobody has checked it',
          why: 'A lot of money hangs on this arrow and there is no evidence for it. The margin follows from the sum, the delivery time is already confirmed, and little is at stake with the canteen.',
        },
      ],
      situation: {
        scene: 'The new managing director of a metal parts group wants a strategy map for the board within two weeks, “with every department on it”. The management team now reviews 38 measures, and nobody can say which ones the new strategy depends on.',
        ask: 'How do you approach the two weeks?',
        model: 'I’d propose two short workshops with the management team. In the first we agree the three or four strategic objectives and draw the arrows between them. In the second we put the 38 measures on the map, mark orphans and gaps, and aim for about twenty. On the board slide we mark which arrows are tested and which are still bets, and we plan to check the two main arrows every quarter.',
        rubric: ['Builds the map from the strategy with the management team, not from the departments', 'Uses the map to find orphans and gaps in the current measures', 'Marks arrows as hypotheses and plans to test them'],
        pushback: {
          lines: ['Every director needs to see his department on the map, or I’ll have a revolt on my hands.', 'Testing arrows sounds academic. The board just wants a clear picture.'],
          model: 'Each director will own boxes on the map; his department’s other numbers stay in the monthly report, so nothing disappears. And the board gets a clear picture, with two arrows marked as the ones we test each quarter. That’s what makes it a strategy and not a poster. Shall I prepare the first workshop for Tuesday?',
          rubric: ['Acknowledges the directors’ need to be visible', 'Restates why marking and testing the arrows matters', 'Proposes a concrete next step with a date'],
        },
      },
      sayIt: 'Explain in 60 seconds what a strategy map is and why each arrow on it is a hypothesis.',
      terms: [
        {
          term: 'Strategy map',
          def: 'Kaplan and Norton’s one-page chain of objectives across the four perspectives, from learning and growth to financial results.',
        },
        {
          term: 'Cause-and-effect hypothesis',
          def: 'The bet behind an arrow on a strategy map: if the first objective improves, the next one follows.',
        },
        {
          term: 'Orphan measure',
          def: 'A measure with no arrow to any strategic objective; it belongs in a report, not on the scorecard.',
        },
        { term: 'Gap', def: 'An objective on the strategy map with no measure at all.' },
      ],
    },
  ],
};
