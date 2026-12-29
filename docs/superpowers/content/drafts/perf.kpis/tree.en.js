// perf.kpis (English), topic tree (K3), DRAFT: Basis and Gevorderd; Werkkennis and Expert follow later. Gevorderd (perf.kpis.shape: choosing the type and depth of a tree) is written under answer 2b of open point 2 (Merijn, 21 Dec): the balanced scorecard stays in the Basis lesson pm.perform.kpis, so there is no separate scorecard lesson.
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
            'A good branch meets two requirements. The branches under one point do not overlap, so nobody counts the same time twice. And together they tell the whole story: if a piece is missing, the tree is not complete. When in doubt, write the branches on separate notes and shuffle them.',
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
            'Read a tree from top to bottom with the question “what does this depend on?”, and from bottom to top with “what changes at the top if this gets better?”. The lowest branches are the places where a team can do something. Next you give such a branch an owner and a number per week. Here the point is the shape.',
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
          q: 'Customers wait a long time for a connection. You make a driver tree: one box at the top and below it, branch by branch, what it depends on. What do you put at the top?',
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
          q: 'A tree splits the time for a connection into parts. Under “preparation” are the branches “intake” and “design and permits”. A colleague adds “apply for permits” as a third branch next to them. What is wrong?', hint: 'Check under which branch a permit application already falls.',
          options: ['The tree gets too deep to fit on a single page any more', 'There is no number on the branch, so you cannot test it with data', 'The branches overlap, so the same time is counted twice', 'An owner is missing, so nobody can steer the branch'],
          answer: 'The branches overlap, so the same time is counted twice',
          why: 'Permits are already part of “design and permits”, so the time counts twice. Number and owner come later, and depth is not the problem here.',
        },
        {
          kind: 'best',
          q: 'You draw a tree: lead time at the top, below it the things it depends on. A team leader asks why: “We just want to work faster.” What is your best answer?',
          options: ['It shows which branch takes the most time and where speed pays off', 'It shows that the teams together carry a part of the result', 'It lets me set a target per crew that fits their work', 'It saves calculating, because the picture says enough'],
          answer: 'It shows which branch takes the most time and where speed pays off',
          close: 'It lets me set a target per crew that fits their work',
          why: 'The tree shows where working faster has an effect, and that speaks to the team leader. Targets per crew are a good follow-up, but come after the tree. That teams carry the result together is true but does not say where to start, and a picture does not replace calculating.',
        },
      ],
      practice: [
        {
          q: 'Each result depends on other things: its drivers. Which driver goes with which result?',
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
          q: 'You want to split a result into a tree of things it depends on, a driver tree. Put the steps in the right order.',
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
          q: 'In a tree you split a result into branches: the things it depends on. What must the branches under the same box meet? Choose all correct answers.',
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
      id: 'perf.kpis.shape',
      gist: 'Decide per branch on formula and depth: deep where the gap is big and unclear, shallow where nobody can measure or act.',
      title: 'Choosing the type and depth of a tree',
      pre: [
        {
          q: 'A parts manufacturer wants to split “customer satisfaction with deliveries” into a tree. A colleague proposes a formula: satisfaction = on-time share × quality share × price rating. What is the best reaction?',
          options: ['Fine: a formula makes the tree exact, and management can redo the sum', 'Add more factors to the formula until it matches the monthly survey scores', 'Check whether satisfaction arises that way; if not, list possible causes', 'Drop the tree: satisfaction is a feeling and cannot be split into drivers'],
          answer: 'Check whether satisfaction arises that way; if not, list possible causes',
          why: 'A formula is only honest when the result really is made that way. Nobody knows that satisfaction multiplies, so a logic tree with the main drivers says what you know and no more.',
        },
      ],
      parts: [
        {
          id: 'fit',
          title: 'When a formula fits',
          teach: [
            'A math tree adds or multiplies exactly to the top; a logic tree lists the main drivers without a formula. A math tree is only honest when three things hold: the units fit (like is added to like, factors multiply to the unit at the top), the branches do not overlap, and the result really is made that way. The lead time of a connection is the sum of steps one after another. The good output of a line is hours times running share times rate times good share.',
            'When one of the three fails, a formula gives false precision. “Customer satisfaction = on-time share × quality share × price rating” looks exact, but nobody knows that satisfaction works like a product. Steps that run in parallel do not add up to the lead time either: only the longest one counts. A logic tree says “satisfaction depends on speed, quality and contact” and stays honest. Mixing is fine: a formula for the part that a process makes, labels for the part that depends on people.',
          ],
          why: [
            'A formula suggests that a change in a branch moves the top by exactly that much. If that is not true, the board plans on an effect that never comes.',
            'A logic tree is less precise, but it cannot mislead you about how much a branch is worth.',
          ],
          simpler: [
            'Think of a recipe and a dinner party. In a recipe the amounts add up exactly, and you can calculate the cost. Whether the evening is a success depends on the food, the mood and the company, but not by a formula.',
            'Think of cooking with potatoes and sauce on the stove at the same time. You eat when the slowest pan is done. Add the two cooking times together and you get a figure that looks exact and is still wrong.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'push',
          title: 'Branches that push each other',
          teach: [
            'In a math tree the branches look independent: raise each of four factors by 10 percent and the top rises by about 46 percent, (1.1 × 1.1 × 1.1 × 1.1 is about 1.46). In practice branches often push each other. Running a press faster raises the rate per running hour, but may lower the share of good parts. Planning more jobs for each crew raises its use, but also the share of jobs that are not ready to start.',
            'When you see this interaction between branches, do three things. Mark the pair on the tree. Put a guard next to the push number, as with paired indicators, two numbers that guard each other, such as output with quality. And test with data: compare the weeks with a higher rate with their good share. Do not promise senior management the multiplied gain. Say “at most this, and probably less”.',
          ],
          why: [
            'The multiplication only holds when the other factors stay where they are. When they move along, the gain at the top is smaller, or it is gone.',
            'A guard next to the push number shows the side effect in the same meeting, not a quarter later.',
          ],
          simpler: [
            'Think of mopping a floor. Going faster gets the floor wet sooner, but streaks stay behind. A tree that counts only the speed forgets the streaks.',
            'Think of turning up the oven so you can eat sooner. You also look through the little window to see that the crust is not burning. That way you see at once what the hurry costs, not only at the table.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'depth',
          title: 'How deep, per branch',
          teach: [
            'A common rule: stop where a team can act every week. The depth of a tree is then rarely the same everywhere. Go deeper where a branch is big and its cause unclear. Stay shallow where it is small, or where you already know what to do. Take the duration of a power outage: detecting the fault, travel, finding the cause, repair and switching back. If data show that finding the cause is biggest, split only that branch: information from the control room, remote diagnosis and the crew on site.',
            'Every level costs something: a number that someone must measure every week, and an owner. A level with no data and no owner is a guess drawn as a box. Too shallow gives a slogan nobody can act on, too deep gives forty numbers nobody reads. A check per branch: if I split this, would anyone do something different? If not, stop.',
          ],
          why: [
            'Depth is where the effort goes. Putting it under the biggest branch with the least clarity gives the most for the same work.',
            'A tree that is the same depth everywhere has deep levels where nothing is to be won and a shallow level where the money is.',
          ],
          simpler: [
            'Think of a map. For the stretch you do not know you zoom in on the street plan, and for the motorway you look at the whole country. A map zoomed in everywhere would be too big to read.',
            'Think of plants in your home. Every extra plant needs water and someone who remembers it. Put in too many and you forget half of them. So only add one when somebody is really going to look after it.',
          ],
          pictures: [
            {
              id: 'perf.kpis.shape.depth',
              alt: 'Driver tree for the duration of a power outage: five branches, only finding the cause split further, into control room information, remote diagnosis and the crew on site.',
            },
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'audience',
          title: 'One tree, several depths',
          teach: [
            'One tree is read at different depths. The director sees the top two levels and the red branches, the plant manager three levels. A crew sees only its own branches, with three to seven numbers, because a team steers on only a few at a time. Show each reader the part that fits his decision. A shared branch, such as waiting for a crew, depends on both planning and the field crews. Give one of them the owner role and the other a supporting number, or nobody owns the branch.',
            'The balanced scorecard looks at a business unit from four views (financial, customer, internal processes, learning and growth) and does a different job: it checks whether the board as a whole is in balance. The scorecard says something is off, the tree says where to look. So use the scorecard for the overview and draw a tree under a number that turns red. The trap is a scorecard that holds the numbers of every tree: it is then no longer an overview.',
          ],
          why: [
            'A reader who gets more depth than his decision needs stops reading. A reader who gets less cannot act.',
            'A branch with two half owners has no owner. One owner and one supporting number keeps the question clear.',
          ],
          simpler: [
            'Think of the flight information at an airport. The big board shows all departures, the gate shows only your flight. It is the same information at a different depth for each reader.',
            'Think of a car and a garage. A light on the dashboard says something is wrong. What is wrong, the mechanic looks for under the bonnet. Put every part on the dashboard and nobody can read it any more.',
          ],
          example: {
            kind: 'faded',
            text: 'The management team of a grid operator wants shorter outages. You draw a tree: duration = detecting the fault + travel + finding the cause + repair + switching back, a sum because the steps follow each other. Last year’s average is 96 minutes: 6, 24, 41, 19 and 6. The director wants every box measured weekly, down to five levels. The planning manager says travel is “just traffic”.',
            ask: 'What do you propose about the type of tree and the depth?',
            reveal: 'Keep the math tree at the top, because the steps really follow each other. Check that finding the cause and repair do not overlap.\n\nGo deeper only under finding the cause, the biggest step at 41 minutes. There no formula is known, so make it a logic tree: information from the control room, remote diagnosis and the crew on site. Travel gets one more level at most, such as dispatch time, which a team can move. Detecting and switching back stay as they are.\n\nShow the director the top two levels and the red branch, and the crews their own branches. Put a guard next to a faster diagnosis, such as the share of repairs done right the first time.',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'What you hear in projects: “Can we not put a formula on every box? Then it is exact.”',
      recall: [
        {
          q: 'A math tree works out the number at the top with a formula. A logic tree only lists possible causes under each other. What is a good reason to choose a logic tree?', hint: 'Think of what a math tree needs before you can draw it.',
          options: ['The result depends on several things, and nobody knows how they combine', 'The branches are about the same size, so a formula would be too simple', 'The tree has more than three levels and would be hard to read on one page', 'The top number is a percentage, and formulas do not work on percentages'],
          answer: 'The result depends on several things, and nobody knows how they combine',
          why: 'A math tree needs a formula that is really how the result is made. Without it a logic tree is more honest. Size, depth and the kind of top number do not decide it.',
        },
        {
          q: 'Good output = running hours × parts per running hour × good share. A press line starts running 10 percent faster and the share of good parts drops. A colleague says: “So good output goes up 10 percent.” What do you say?',
          options: ['Yes: in such a formula a gain in one factor carries through to the result', 'It is exact, as long as the rate is measured weekly on the line', 'The rate does not belong in the formula, because it hurts the good share', 'No: one gain costs the other, so check the good share in the data'],
          answer: 'No: one gain costs the other, so check the good share in the data',
          why: 'The multiplication only holds when the other factors stay where they are. When one drops along with the rate, the gain is smaller. Data show how much.',
        },
        {
          q: 'You split a result into a tree. One branch is small and has no data and no owner. A colleague wants to split it further. What do you do with it?',
          options: ['Split it up, so the tree is complete and no branch is left unexplained', 'Leave it at this level: going deeper makes boxes nobody can measure or own', 'Give it to the director, because he sees the whole and can decide on it', 'Remove the branch, because a small branch does not matter for the result'],
          answer: 'Leave it at this level: going deeper makes boxes nobody can measure or own',
          why: 'Every level costs a number and an owner. A level without them is a guess. Removing the branch makes the tree incomplete, because it still belongs to the result.',
        },
        {
          kind: 'best',
          q: 'A tree splits power outages into causes, and those into smaller parts. The director wants every box measured every week, down to five levels. What is your best advice?',
          options: ['Do as he says: a full tree gives the best picture of where time goes', 'Stop at three levels everywhere, so the tree stays readable for everyone', 'Go deeper only under the biggest branch, and show him the top levels', 'Let each team decide how deep it goes, since they know their own work'],
          answer: 'Go deeper only under the biggest branch, and show him the top levels',
          close: 'Stop at three levels everywhere, so the tree stays readable for everyone',
          why: 'Depth belongs where the gap is big and the cause unclear, and each reader needs the depth that fits his decision. The same depth everywhere is too deep for some branches and too shallow for others. A full tree gives forty numbers and teams choosing alone give no shared picture.',
        },
        {
          q: 'In a tree “waiting for a crew” is a branch with a number of its own. Both planning and the field crews influence it. Whom do you make the owner of the number?',
          options: ['One team as owner, with the other team following a supporting number', 'Both teams equally, so both feel responsible', 'The director, because the branch spans two teams', 'Nobody, because a shared branch cannot get a number that one team owns'],
          answer: 'One team as owner, with the other team following a supporting number',
          why: 'A number with two half owners has no owner. One owner and a supporting number for the other team keep it clear who acts. The director cannot act weekly, and without a number nobody can steer.',
        },
      ],
      practice: [
        {
          q: 'A math tree works out the top number with a formula; a logic tree names possible causes. Which tree fits which result?',
          kind: 'match',
          pairs: [
            ['Duration of an outage, as steps one after another', 'Math tree: a sum'],
            ['Good output of a line from hours, running share, rate and good share', 'Math tree: a product'],
            ['Customer satisfaction with deliveries', 'Logic tree: speed, quality and contact'],
            ['Willingness of crews to report near misses', 'Logic tree: trust, ease and feedback'],
          ],
          why: 'The first two are made by a process with a formula that holds. For satisfaction and willingness to report no formula is known, so you list the main drivers and say no more than you know.',
        },
        {
          q: 'A tree works out the number at the top with a formula. Sometimes that looks exact, but the sum does not match the work. How can you tell? Pick all that apply.',
          kind: 'all',
          options: [
            'The units of the branches do not fit the formula',
            'Steps that run in parallel are added up as if in a row',
            'The top number is a percentage, such as an on-time share',
            'Two branches both count the same hours',
          ],
          answers: [
            'The units of the branches do not fit the formula',
            'Steps that run in parallel are added up as if in a row',
            'Two branches both count the same hours',
          ],
          why: 'Units that do not fit, parallel steps that are added up and double counting each make the formula say something the process does not do. A percentage at the top is no problem.',
        },
        {
          q: 'You split a result into a tree and do not want to go equally deep everywhere. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Draw the first level and put the data on it',
            'Find in that data the branch that lags most and is least clear',
            'Split that branch until a team can act on it',
            'Leave the small branches as they are and check that the new, deeper boxes also have data and an owner',
          ],
          why: 'The data decide where to go deeper, so they come first. Only then do you split, and only under the branch that needs it. Last you check that every level can be measured and owned.',
        },
      ],
      situation: {
        scene: 'You are at a parts manufacturer. The plant manager shows a tree of five levels with a formula on every box, for “engagement of the operators and cost per part together”. He is proud: “Every box has a formula and a weekly number.”',
        ask: 'What do you say?',
        model: 'I ask where the formula is true. Cost per good part can be a math tree, because material, scrap and time really add up. Engagement is not a formula: I would make that a logic tree with a few drivers, such as skills, tools and trust, and not make up numbers for it. Then I ask for each branch which decision hangs on it, and keep the depth where the gap is big. The rest I leave shallow.',
        rubric: [
          'Separates the part where a formula holds from the part where it does not',
          'Proposes a logic tree for the people side without made-up numbers',
          'Links depth to the size of the gap and the decision, not to completeness',
        ],
        pushback: {
          lines: [
            '“Without formulas it is just opinion. My board wants numbers.”',
            '“If I leave branches shallow, someone will ask why we do not measure them.”',
          ],
          model: '“The board gets numbers too: the math tree keeps its numbers, and for the logic tree we pick the one or two measures that tell us whether the driver moves. A made-up formula looks exact but would fall apart at the first question. And a shallow branch is a choice we can explain: it is small, or we cannot measure it yet. If it grows, we go deeper.”',
          rubric: [
            'Acknowledges that the board wants numbers and keeps them in the math tree',
            'Explains why a made-up formula is worse than a logic tree',
            'Treats shallow as an explained choice that can change',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds when you draw a math tree and when a logic tree, and how you decide how deep to go.',
      terms: [
        { term: 'False precision', def: 'A formula or number that looks exact but says more than the process behind it supports.' },
        { term: 'Interaction between branches', def: 'Branches that push each other, so a gain in one lowers another; the multiplied gain at the top then does not come.' },
        { term: 'Depth of a tree', def: 'How many levels a branch is split; it differs per branch and per reader, and goes deeper only where the gap is big and a team can act.' },
        { term: 'Shared branch', def: 'A branch that two teams influence; it gets one owner and one supporting number for the other team.' },
      ],
    },
  ],
};
