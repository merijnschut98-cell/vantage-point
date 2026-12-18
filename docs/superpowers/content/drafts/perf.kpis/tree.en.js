// perf.kpis (English), topic tree (K3), DRAFT: the Basis level only; Werkkennis, Gevorderd and Expert follow later.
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
  ],
};
