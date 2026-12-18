// perf.kpis (English), topic tree (K3), DRAFT: Basis and Gevorderd; Werkkennis and Expert follow later. Gevorderd (perf.kpis.scorecard) is written under the recommended answer to open point 2 (option a: its own lesson); Merijn has not answered yet.
export default {
  lessons: [
    {
      id: 'perf.kpis.drivers',
      gist: 'A driver tree puts a result at the top and asks step by step what it depends on, showing the causes in one picture.',
      title: 'A driver tree in one picture',
      pre: [
        {
          q: 'A grid operator wants to shorten the lead time of a new connection: the time from the customer’s request to a working connection. Where do you start to see where the time goes?',
          options: ['With a target per crew, so everyone works faster', 'With the fastest project as the norm for the rest', 'With the question of what the lead time depends on', 'With a list of customer complaints about the waiting time'],
          answer: 'With the question of what the lead time depends on',
          why: 'First you need to see what the lead time consists of. A target per crew or the fastest project as a norm does not say where the time goes, and complaints only show that it takes long.',
        },
      ],
      parts: [
        {
          id: 'top',
          title: 'A result at the top',
          teach: [
            'A result is what you ultimately want to see move, such as the lead time of a new connection: the time from the customer’s request to a working connection. Such a result is big and you cannot act on it directly. “Work faster” tells the crew nothing.\n\nA driver tree makes the result smaller. You put it at the top and ask what sits underneath.',
          ],
          why: [
            'A big result has many causes mixed together. By putting it at the top and pulling it apart step by step, you see which cause you can act on.',
          ],
          simpler: [
            'Think of a shopping basket with a surprisingly high bill. “It is too expensive” does not help. Only when you empty the basket and look at each product do you see where the money goes.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'depends',
          title: 'What does this depend on?',
          teach: [
            'The question that builds the tree is always the same: “what does this depend on?” For the lead time of a connection there are three answers: the preparation, waiting for a crew and the execution. Each answer is a driver: something the result above it depends on. Each driver is a branch of the tree.\n\nThen you ask the same question for each branch, until you reach something someone can act on.',
            'A good branch meets two requirements. The branches under one point do not overlap, so nobody counts the same time twice. And together they tell the whole story: if a piece is missing, there is a gap in the tree. When in doubt, write the branches on separate notes and shuffle them.',
          ],
          why: [
            'Asking the same question again and again is enough to build a tree. Each answer becomes a branch, and you do not need to be able to calculate anything.',
            'Overlap makes two teams claim the same time, and a gap means you miss a cause. A tree that is wrong points in the wrong direction.',
          ],
          simpler: [
            'Think of a child who keeps asking “why?”. Each answer leads to a new question. The tree does the same, but with “what does this depend on?”, until you reach something someone can act on.',
            'Think of cutting a cake. Two pieces may not lie on top of each other and together they must be the whole cake. Otherwise there is a fight over a piece, or a piece is missing.',
          ],
          ask: ['r1', 'c1', 'c2'],
        },
        {
          id: 'read',
          title: 'Reading a tree',
          teach: [
            'Read a tree from top to bottom with the question “what does this depend on?”, and from bottom to top with “what changes at the top if this gets better?”. The lowest branches are the places where a team can do something. At the next level, Werkkennis, you give such a branch an owner and a number per week. Here the point is the shape.',
          ],
          why: [
            'Top to bottom finds the cause, bottom to top shows what an improvement yields. Together they point at where you can start.',
          ],
          simpler: [
            'Think of a route map with the destination at the top. From top to bottom you see which roads lead there, from bottom to top you see which destination a road reaches.',
          ],
          pictures: [
            {
              id: 'perf.kpis.drivers.tree',
              alt: 'Driver tree with the lead time of a new connection at the top, below it preparation, waiting for a crew and execution, each with two branches underneath.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'A grid operator sees that new connections take too long. At the top is the lead time of a new connection. Below it are three branches: preparation, waiting for a crew and execution.\n\nPreparation splits into intake and design and permits. Waiting for a crew splits into too few crews and jobs that are not ready to start. Execution splits into the job itself and fitting the meter.\n\nRead the tree from the bottom up: if more jobs are ready to start, they need to be rescheduled less often. Then waiting for a crew drops and with it the lead time. Whether this is the biggest branch only data can show. That comes at the next level.',
          },
          ask: ['r2', 'r3'],
        },
      ],
      said: 'What you hear in projects: “What does this actually depend on? Let us write it down.”',
      recall: [
        {
          q: 'You make a driver tree for customers waiting for a connection. What do you put at the top?',
          options: ['The crew that can do the most about the waiting', 'The result you want to move, such as lead time', 'The cause you want to tackle first in the field', 'The target for next year, as one number'],
          answer: 'The result you want to move, such as lead time',
          why: 'The tree starts with what you ultimately want to see move. A crew and a cause belong lower down, and the target is a number for the result, not the result itself.',
        },
        {
          q: 'In a tree for the lead time, under “waiting for a crew” sit the branches “too few crews” and “jobs that are not ready to start”. Which question led to these branches?',
          options: ['Who owns waiting for a crew?', 'How big is waiting for a crew in weeks?', 'What does waiting for a crew depend on?', 'What does waiting for a crew cost per year?'],
          answer: 'What does waiting for a crew depend on?',
          why: 'Each branch is an answer to “what does this depend on?”. Owner, size and cost are good follow-up questions, but they do not produce new branches.',
        },
        {
          q: 'In the connection tree, “intake” and “design and permits” together are the branch “preparation”. A colleague adds “apply for permits” as a separate branch next to “design and permits”. What is wrong?',
          options: ['The tree gets too deep to fit on a single page any more', 'There is no number on the branch, so you cannot test it with data', 'The branches overlap, so the same time is counted twice', 'An owner is missing, so nobody can steer the branch'],
          answer: 'The branches overlap, so the same time is counted twice',
          why: 'Permits are already part of “design and permits”, so the time counts twice. Number and owner come later, and depth is not the problem here.',
        },
        {
          kind: 'best',
          q: 'A team leader asks why you draw a tree: “We just want to work faster.” What is your best answer?',
          options: ['It shows which branch takes the most time and where speed pays off', 'It shows that the teams together carry a part of the result', 'It lets me set a target per crew that fits their work', 'It saves calculating, because the picture says enough'],
          answer: 'It shows which branch takes the most time and where speed pays off',
          close: 'It lets me set a target per crew that fits their work',
          why: 'The tree shows where working faster has an effect, and that speaks to the team leader. Targets per crew are a good follow-up, but come after the tree. That teams carry the result together is true but does not say where to start, and a picture does not replace calculating.',
        },
      ],
      practice: [
        {
          q: 'Match each result to a driver that hangs below it.',
          kind: 'match',
          pairs: [
            ['Lead time of a connection', 'Time for design and permits'],
            ['Cost per good part', 'Material cost per part'],
            ['Duration of a power outage', 'Travel time of the outage engineer'],
            ['Delivery reliability', 'Material in stock when the order starts'],
          ],
          why: 'Each driver is a part the result above it depends on: design and permits help set the lead time, material cost the cost per good part, travel time the outage duration and stock the delivery.',
        },
        {
          q: 'You build a driver tree. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Choose the result and put it at the top',
            'Ask what it depends on',
            'Write the answers as branches below it',
            'Ask the same question for each branch',
          ],
          why: 'You start with the result and then keep asking the same question, branch by branch. Whoever invents branches first builds a tree without a top.',
        },
        {
          q: 'Which of these are requirements for the branches under one point in the tree? Choose all correct answers.',
          kind: 'all',
          options: [
            'The branches are about the same size',
            'They do not overlap',
            'There are at most three branches under a point',
            'Together they tell the whole story',
          ],
          answers: [
            'They do not overlap',
            'Together they tell the whole story',
          ],
          why: 'Without overlap nobody counts the same time twice, and without a gap no cause is missing. Branches may differ a lot in size, and how many sit under a point depends on what the result depends on.',
        },
      ],
      situation: {
        scene: 'You are at a grid operator. The director says: “Connections take too long, make it faster.” A crew leader replies: “We already work as hard as we can.”',
        ask: 'How do you help both to see where the time goes?',
        model: 'I draw a tree with them on the whiteboard. At the top the lead time of a new connection. Then I ask: what does this depend on? That gives three branches: preparation, waiting for a crew and execution. We ask it again for each branch. Then we look together at where most of the time sits, and that is not automatically with the crew.',
        rubric: [
          'Puts the result at the top and asks what it depends on',
          'Builds branches that do not overlap and cover the whole',
          'Shows that it does not automatically lie with the crew',
        ],
        pushback: {
          lines: [
            '“Nice picture, but we knew that already. What do we gain from this?”',
            '“Soon someone will say my branch takes too long, when I can do nothing about it.”',
          ],
          model: '“The tree does not yet show what the biggest piece is, we do that next with numbers. For now it makes sure we talk about the same pieces. And the tree does not point at someone to blame: it shows where time sits, so we can look together at what you need.”',
          rubric: [
            'Acknowledges the picture is not yet a solution',
            'Explains that the tree first gives a shared picture',
            'Makes clear this is not about blame',
          ],
        },
      },
      sayIt: 'Explain to a team leader in 60 seconds what a driver tree is and why you start at the top with a result.',
      terms: [
        { term: 'Driver tree', def: 'A picture with a result at the top and below it, step by step, what it depends on.' },
        { term: 'Driver', def: 'Something the result above it depends on; each driver is a branch of the tree.' },
        { term: 'Branch', def: 'A part of the tree below a point; branches under one point do not overlap and together tell the whole story.' },
      ],
    },
    {
      id: 'perf.kpis.scorecard',
      gist: 'The balanced scorecard checks from four perspectives whether a set of numbers is balanced, and fills in what a driver tree says nothing about.',
      title: 'The balanced scorecard',
      pre: [
        {
          q: 'The management of a parts manufacturer gets eight numbers every month: cost per part, margin, stock, scrap, lead time, overtime, output and changeover loss. What do you check first to see whether this board is complete?',
          options: ['Whether it holds enough financial numbers, such as margin and the cost per part made', 'Whether the numbers are stated in the same unit, such as euros', 'Whether it also holds numbers about customers and about the skills of people', 'Whether the numbers are updated daily instead of once a month'],
          answer: 'Whether it also holds numbers about customers and about the skills of people',
          why: 'All eight numbers are about money, speed and quality of the work. What a customer notices, and whether people can still do what is needed in a year, is missing. Unit and update frequency say nothing about completeness.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Four perspectives',
          teach: [
            'A company can score well on one point and fall behind on another. So in 1992 Robert Kaplan and David Norton published the balanced scorecard: a small set of numbers that views a business unit from four perspectives, as a pilot needs several dials.\n\nEach perspective is a question. Customer: how do customers see us? Internal processes: what must we excel at? Learning and growth: can we keep improving and create value? Financial: how do shareholders see us? In 1992 learning and growth was still called innovation and learning.',
            'An example for a parts manufacturer with the goal of delivering reliably. Financial: margin per order. Customer: delivery reliability against the requested date. Internal processes: scrap on the press line. Learning and growth: the share of operators who can change over on their own.\n\nThe numbers are not new. The new thing is the question: is there something under every perspective? A perspective is a way of looking, not a department: internal processes is not “production”.',
          ],
          why: [
            'One kind of number shows one side. Four questions force you to look at the side that moves slowly, such as skills.',
            'Kaplan and Norton wrote that the scorecard helps you see whether an improvement in one place was bought at the cost of another. You only see that when the places sit side by side.',
          ],
          simpler: [
            'Think of a visit to the family doctor. Measuring only your weight says little. With blood pressure, blood values and fitness added, you see how you are doing.',
            'Think of a school report with a grade for maths only. You would not know how language, sport or teamwork are going. The four perspectives are the subjects on the report.',
          ],
          pictures: [
            {
              id: 'perf.kpis.scorecard.four',
              alt: 'A goal, delivering reliably, with under it the four perspectives of the scorecard, each with one example number.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'miss',
          title: 'What the tree misses',
          teach: [
            'A driver tree is sharp on one question: what does this result depend on? That is its strength and its limit. What does not hang on the result at the top does not get in. A tree for the cost per good part shows material, scrap and changeover time, but not what customers think of the delivery and not whether the crews can still change over in a year.\n\nThe gap is usually on the slow side, which only shows its effect after months.',
            'The scorecard adds a check, not a calculation. Put your numbers under the four perspectives and look at where it is empty. An empty perspective is not a mistake but a question: do we not know that, or are we not looking? The reverse counts too. If six of eight numbers sit under one perspective, the board mostly steers that side.',
          ],
          why: [
            'A tree answers the question you ask it. A question you did not ask gets no branch.',
            'An empty or overfull perspective shows where a board is lopsided, even when every single number is right.',
          ],
          simpler: [
            'Think of a torch in a dark room. You see exactly what falls in the beam and nothing outside it. The scorecard is the light on in the whole room.',
            'Think of packing for a trip with a list. The list can be full of clothes and still not mention a passport. Looking category by category shows what you forgot.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'choose',
          title: 'Tree, scorecard or both',
          teach: [
            'What you pick depends on the client’s question. Must one result move, and does a team need to know where to start? Then a driver tree is the tool. Does a management team want to see whether the business unit as a whole is in balance? Then it is a scorecard. The scorecard says something is off, the tree says where to look.',
            'Often the answer is both. The scorecard gives the overview, with a few numbers under each perspective. When a number turns red, you draw a driver tree under it, and the bottom branches become the numbers of a team. So the board keeps a short view and the team gets the detail.\n\nThe trap is a scorecard that holds the numbers of all the trees together. Then it is no longer an overview.',
          ],
          why: [
            'Overview and cause are two different questions. A tool that answers one well is usually poor at the other.',
            'A scorecard with too much detail loses its use: nobody can discuss it in one meeting.',
          ],
          simpler: [
            'Think of a car. The dashboard shows that a light is on. The mechanic then looks under the bonnet for the cause. You need both, but not on one screen at the same time.',
            'Think of a route planner. The map of the whole country shows where you are going. You only use the street map of one town when you get there.',
          ],
          ask: ['r2'],
        },
        {
          id: 'howmany',
          title: 'How many measures at which level',
          teach: [
            'The scorecard makes the stream of numbers smaller. Kaplan and Norton wrote in 1992 that companies rarely have too few measures and more often keep adding new ones. The scorecard was meant to force management to pick the handful of measures that matter most.\n\nIn later articles and books they mention roughly fifteen to twenty-five measures for a business unit, over the four perspectives. Take that as a rough guide, not a rule. The test: can the management team discuss them in one meeting?',
            'Lower in the organisation the number gets smaller. A team steers on only a few numbers at a time, as the first topic of this module showed. A scorecard for a plant can hold twenty numbers, while a crew needs three to seven. The team’s numbers belong with the plant’s scorecard, but they are not the same list.\n\nThe weight differs per perspective. A plant with a satisfied customer base may get little from four customer numbers, and more from a second number about skills.',
          ],
          why: [
            'A long list is easy to make and hard to use. A rough number helps you cut before the board is full.',
            'A team can only steer on what it can move this week. The plant’s scorecard is for management and does not fit on a crew board.',
          ],
          simpler: [
            'Think of a shopping list. Twenty things on a list is fine, but at sixty you walk around without knowing what matters.',
            'Think of a school report for a whole class and a report for one pupil. Both show grades, but the report for one pupil is much shorter and is about what that pupil can do.',
          ],
          example: {
            kind: 'faded',
            text: 'A parts manufacturer has a board with 38 measures: 17 about cost and finance, 14 about processes in the plant, 6 about customers and 1 about people (the number of training hours). The management team discusses the board every month and never gets through it. The director wants “a real scorecard” and asks you to add a few more, for all the departments that feel left out.',
            ask: 'What do you say, and what do you propose?',
            reveal: 'Say that the problem is not too little but too much, and lopsided. Put the 38 under the four perspectives: the split shows that people and customers are thinly covered.\n\nPropose cutting instead of adding. Keep a few numbers per perspective that steer a decision, aiming at fifteen to twenty, and move the rest to a report. Add one number about people that says more than training hours, such as the share of operators who can change over on their own. Only after that do you draw a driver tree under a red number, and a team takes its own three to seven numbers from it.',
          },
          ask: ['r3', 'r4', 'c2'],
        },
      ],
      said: 'What you hear in projects: “We measure plenty already, but I think we only look at one side.”',
      recall: [
        {
          q: 'Which perspective of the balanced scorecard goes with the question: can we continue to improve and create value?',
          options: ['The customer perspective', 'The financial perspective', 'The perspective of internal processes', 'The learning and growth perspective'],
          answer: 'The learning and growth perspective',
          why: 'It is about the ability to keep improving, for example through skills and systems. Customer, financial and internal processes each have a question of their own.',
        },
        {
          q: 'A driver tree for cost per good part is neat: the branches do not overlap and no cause is missing. Why can a board made of that one tree still be lopsided?',
          options: ['A tree set up like that counts the time of a branch twice once it has more than three branches', 'It follows one result, so what does not hang on it, such as customers and skills, is left out', 'A driver tree is meant for teams, so managers cannot take numbers for the whole from it', 'A tree is supposed to have financial branches, so what customers notice falls outside it'],
          answer: 'It follows one result, so what does not hang on it, such as customers and skills, is left out',
          why: 'A tree answers the question you ask it. Overlap and the number of branches do not matter here, and a tree can also have non-financial branches.',
        },
        {
          kind: 'best',
          q: 'The management team of a grid operator wants to see every quarter whether the company as a whole is in balance, and then look for where it hurts. What is your best advice?',
          options: ['A scorecard for the overview, and under a red number a driver tree to find the cause', 'One big driver tree with the numbers of the whole company under it', 'A scorecard, and let the teams decide which numbers they follow', 'A driver tree per director, without a shared overview'],
          answer: 'A scorecard for the overview, and under a red number a driver tree to find the cause',
          close: 'A scorecard, and let the teams decide which numbers they follow',
          why: 'The scorecard gives the overview and the tree finds the cause under a red number. A scorecard with free choice for teams is a good start but lacks the step to the cause. One big tree has no overview, and trees per director give no shared picture.',
        },
        {
          q: 'A scorecard for one business unit holds 41 measures. What is your first reaction?',
          options: ['That is normal: a perspective calls for about ten measures', 'That is a lot: ask which decision hangs on each measure, and cut', 'Fine, as long as each measure sits under one of the four perspectives', 'Keep the list as it is and give the teams the full list to steer on'],
          answer: 'That is a lot: ask which decision hangs on each measure, and cut',
          why: 'Kaplan and Norton mention roughly fifteen to twenty-five measures for a business unit and wanted to limit the number. The question about the decision helps you cut. Sorting under the perspectives shows balance but does not make the list shorter.',
        },
        {
          q: 'Why does a crew board get a smaller set than the plant’s scorecard?',
          options: ['A crew has no customers and so lacks perspectives that belong to the plant', 'Crews understand numbers less well than managers and prefer it simple', 'A crew steers on a few numbers it can move and track itself this week', 'A scorecard is meant for the top layer, so lower layers need no numbers'],
          answer: 'A crew steers on a few numbers it can move and track itself this week',
          why: 'The crew board is for steering. A crew has customers too, and it is not about understanding numbers: it is about what the crew can move itself.',
        },
      ],
      practice: [
        {
          q: 'Match each number of a parts manufacturer to the perspective of the scorecard.',
          kind: 'match',
          pairs: [
            ['Margin per order', 'Financial'],
            ['Delivery reliability against the requested date', 'Customer'],
            ['Scrap on the press line', 'Internal processes'],
            ['Share of operators who can change over on their own', 'Learning and growth'],
          ],
          why: 'Margin is what the shareholders see, delivery reliability what the customer notices, scrap belongs to how the work runs, and changing over alone to the ability to keep improving.',
        },
        {
          q: 'Which of these are signs that a set of numbers is lopsided? Pick all that apply.',
          kind: 'all',
          options: [
            'One perspective is empty',
            'Six of the eight numbers come from the same perspective',
            'The perspectives hold different counts of numbers',
            'A number under the customer perspective steers a decision',
          ],
          answers: [
            'One perspective is empty',
            'Six of the eight numbers come from the same perspective',
          ],
          why: 'An empty or overfull perspective shows the board lights one side only. A different count per perspective is normal, and a customer number that steers a decision is just what you want.',
        },
        {
          q: 'You get a board with 38 numbers and want to bring it into balance. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Put each number under one of the four perspectives',
            'Count how many numbers sit under each perspective',
            'Mark a perspective that is empty or overfull',
            'Keep the numbers per perspective that steer a decision',
          ],
          why: 'First you sort, then you count, then you see where it is lopsided, and only then do you choose what stays. Whoever cuts first cuts without knowing what is missing.',
        },
      ],
      situation: {
        scene: 'You are at a parts manufacturer. The director says: “Our neighbours have a balanced scorecard, we want one too. Just put the numbers we already have into four boxes.”',
        ask: 'What do you say?',
        model: 'I first put the existing numbers under the four perspectives, and then we look together at what is empty or overfull. After that I ask for each number which decision hangs on it, and keep a set of about fifteen to twenty. For whatever turns red, I draw a driver tree later.',
        rubric: [
          'Sorts the existing numbers under the four perspectives and names the empty or overfull ones',
          'Asks per number for the decision and limits the count',
          'Names the driver tree as the follow-up under a red number',
        ],
        pushback: {
          lines: [
            '“Four boxes with five numbers each is a form, not steering.”',
            '“Learning and growth is an HR matter, it does not belong on our board.”',
          ],
          model: '“That is why I do not stop at filling in the boxes. The board is only good when each number comes with a decision, and that is what makes it steering. And learning and growth is not an HR matter here: if hardly anyone can change over, the customer notices it a year later in the lead time. One number about it is enough to begin.”',
          rubric: [
            'Links each number to a decision',
            'Explains why the learning and growth perspective is not left out',
            'Keeps it small with one number to begin with',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds what the balanced scorecard adds to a driver tree.',
      terms: [
        { term: 'Balanced scorecard', def: 'A small set of numbers by Kaplan and Norton that looks at a business unit from four perspectives: financial, customer, internal processes, and learning and growth.' },
        { term: 'Perspective', def: 'One of the four questions with which the scorecard looks at a company; a way of looking, not a department.' },
        { term: 'Empty perspective', def: 'A perspective with no number under it; a question to find out whether you do not know or are not looking.' },
      ],
    },
  ],
};
