// eng.improve (EN): Engineering problem solving, 4 topics × 4 levels: finding the root cause (5 whys, Ishikawa, is/is-not, verifying), facts, data and experiments (gemba, breakdown, measuring, DOE), PDCA and the A3 (PDCA, A3, 8D, A3 review), kaizen and the value stream (kaizen, VSM, facilitating, the improvement system).
export default {
  lessons: [
    {
      id: "eng.improve.whys",
      gist: "5 whys keeps asking until it reaches a root cause that stops the problem when removed; the therefore test, read backwards, checks the chain.",
      title: "5 whys: asking past the symptom",
      pre: [
        {
          q: "A machine stops because a fuse blew. The technician fits a new fuse and the machine runs again. What has the technician fixed?",
          options: [
            "The symptom; whatever blew the fuse is still there",
            "The root cause, because the machine runs again",
            "Nothing, because the fuse was not the problem",
            "The overload, since a new fuse can take more current",
          ],
          answer: "The symptom; whatever blew the fuse is still there",
          why: "The fuse did its job. Something made the machine draw too much current, and that is still there, so the fuse will blow again.",
        },
      ],
      parts: [
        {
          id: "chain",
          title: "5 whys and Ohno’s chain",
          teach: [
            "The 5 whys is the simplest root-cause tool in Lean (the improvement approach that grew out of Toyota’s production system). You start from the problem and ask “why?” again at every answer, until you reach a cause you can act on.\n\nTaiichi Ohno, the architect of the Toyota Production System, describes it in his book Toyota Production System (English 1988). Five is a rule of thumb, not a law: sometimes three whys are enough, sometimes it takes seven.",
            "Ohno’s own example. Why did the machine stop? A fuse blew because of an overload. Why the overload? The bearing (the ring of balls that lets the shaft turn) was not lubricated enough. Why? The lubrication pump was not pumping enough. Why? Its shaft was worn and rattling. Why? There was no strainer, a sieve, so metal scrap got into the pump.\n\nThe countermeasure is a strainer. A new fuse, or even a new pump, would only have treated a symptom: what you see, not what causes it.",
          ],
          why: [
            "A first answer usually names only what you can see. Asking why again at each answer peels away the visible layers until you reach something you can change.",
            "Each answer in Ohno’s chain names the cause of the answer before it. The chain stops at the strainer because that is where something can be changed for good.",
          ],
          simpler: [
            "Think of a small child who keeps asking why. Every answer brings a new question, until no answers are left and you know the real reason behind it all. That is all this tool is.",
            "Think of a blocked kitchen sink. Scooping out the water makes it look fine for the moment, but the sink fills up again until you clear the drain trap underneath.",
          ],
          model: { id: "eng.improve.whys.chain", after: 1 },
          ask: ["r0"],
        },
        {
          id: "rootcause",
          title: "Root cause and countermeasure",
          teach: [
            "A root cause is the cause that, once removed, stops the problem coming back. Toyota calls the action a countermeasure rather than a solution: it is a step you test, and you change it if the problem returns.\n\nCheck a chain with the therefore test: read it backwards from the last answer and say “therefore” between each step. “No strainer, therefore scrap in the pump, therefore a worn shaft...” If one step doesn’t follow, the chain has a hole in it.",
          ],
          why: [
            "Only a cause that makes the problem vanish when you remove it can explain the problem. Calling the action a test keeps the team watching whether the problem really stays away.",
          ],
          simpler: [
            "Picture a long row of dominoes. Pull out the right tile near the start and nothing after it can fall. To check the row, walk it from the end back and see that every tile really touches the next.",
          ],
          ask: ["r1", "r2", "r3"],
        },
        {
          id: "rules",
          title: "Three rules for honest whys",
          teach: [
            "Three rules keep a 5 whys honest. Start from a sharp problem statement: what, where, how many, since when (for example: “40 stops per shift on machine 3, since Monday”). Answer every why with something you checked on the floor, not with a guess.\n\nAnd stay with the process, not the person. “The operator forgot” moves the question on: why did the process let it happen, and why did nothing catch it?",
          ],
          why: [
            "A vague problem or a guessed answer sends the chain off in any direction. Blaming a person ends the chain too soon, while asking what the process allowed keeps it going.",
          ],
          simpler: [
            "Think of a garage mechanic. They ask when the rattle started and at what speed, drive the car themselves to hear it, and look at what happened to the car instead of blaming the driver.",
          ],
          ask: ["r5"],
        },
        {
          id: "practice",
          title: "In practice: dead ends",
          teach: [
            "What you see in practice: a 5 whys done in ten minutes at the team board, ending in “operator not careful” or “no budget”. Both are dead ends: you can’t act on them.\n\nThe tool also has real limits: it follows one chain, and it finds what the group already believes. Use it for everyday problems at the place where they happen. A sharp question: “If we fix this last why, does the first problem stop, and how will we know?”",
          ],
          example: {
            kind: "worked",
            text: "At a plant moulding bottle caps, a robot gripper drops caps onto the floor: about 40 stops per shift. You do a 5 whys with the team leader at the machine.\n\nStep 1, why does the gripper drop caps? It grips them off-centre (checked: marks on the dropped caps). Step 2, why off-centre? The caps arrive at a varying position on the conveyor. Step 3, why? The side guide on the conveyor is loose. Step 4, why loose? Its bolts vibrate out. Step 5, why? They have no thread-lock and the weekly check doesn’t include them.\n\nTherefore test for the dropped caps, backwards: no thread-lock and no check, therefore loose bolts, therefore a loose guide, therefore caps off-centre, therefore drops. It holds. Countermeasure: thread-lock on the bolts and the guide in the weekly check. Prediction: under 5 stops per shift within a week.",
            split: "Therefore test for the dropped caps, backwards:",
          },
          why: [
            "Answers like “operator not careful” name no condition that anyone can change. Only a chain that ends in something you can test and check afterwards leads to action.",
          ],
          simpler: [
            "Think of a dead-end street. You drive in with confidence, but at the end there is nowhere to go. A good final answer is a street with a junction: you can still turn and do something.",
          ],
          ask: ["r4"],
        },
      ],
      said: "What engineers say: “Don’t give me ‘the sensor was dirty’. Why was it dirty, and why didn’t anyone notice?”",
      recall: [
        {
          q: "A line stops four times a shift on a blown fuse, and each stop costs 15 minutes. A manager says: “Swapping a fuse is quick, we cope.” What is the best reply?",
          options: [
            "Agree: 15 minutes per stop is short, so the problem is small",
            "Fit a thicker fuse, so that it blows far less often",
            "Train the operators to restart the line faster after a stop",
            "Those stops add up to hours a week; ask why the fuse blows",
          ],
          answer: "Those stops add up to hours a week; ask why the fuse blows",
          why: "Four stops of 15 minutes each add up to hours every week, and the cause behind the blown fuse is still there.",
        },
        {
          q: "A machine keeps stopping. Three people each point to a different cause. How do you recognise the real cause?",
          hint: 'You can look at who says it, but you can also try something out. What?',
          options: [
            "The most experienced engineer names it",
            "The breakdown stays away once you deal with it",
            "It was the first thing to go wrong in time",
            "It is the answer after asking “why?” five times",
          ],
          answer: "The breakdown stays away once you deal with it",
          why: "You know a cause by what happens when you take it away. If the problem still comes back, something else was behind it. Experience and asking on help you search, but prove nothing. Such a real cause is called a root cause.",
        },
        {
          q: "A team asked “why?” five times and now has a row of answers, from breakdown to cause. How do you check whether those answers follow logically from one another?",
          options: [
            "Count whether the row really has five steps",
            "Have the operator read the row and sign it",
            "Read the row back, putting “therefore” in between",
            "Put the row next to a report from last year",
          ],
          answer: "Read the row back, putting “therefore” in between",
          why: "For instance: the filter was blocked, therefore the pump got no oil, therefore it seized. If a step sounds odd, something is missing or an answer is wrong. Whether it really happened that way is something you check on the floor afterwards.",
        },
        {
          q: "A team has an idea to remove a defect on the line. The team leader does not want to call it a “solution” yet, and nor would Toyota. Why is that sensible?",
          hint: 'A solution sounds finished. What do you not know yet on the day you put it in?',
          options: [
            "The idea may still disappoint and has to be tested",
            "It solves the problem for a short while and no more",
            "It makes the idea look cheaper than it is",
            "A solution has to go past management first",
          ],
          answer: "The idea may still disappoint and has to be tested",
          why: "Call something a solution and people stop looking. Toyota says “countermeasure”: something you try against the cause. Only when the problem stays away do you know it was right. Until then you can adjust it.",
        },
        {
          q: "A team keeps asking “why?” and ends at: “The operator forgot.” Which follow-up questions help you find something you can change? Select all that apply.",
          kind: "all",
          options: [
            "Which operator was it, so we can talk to them?",
            "Why did the process let them forget?",
            "Can we remind everyone to be more careful?",
            "Why did nothing catch the slip?",
            "Can we stop here, since people make mistakes?",
          ],
          answers: ["Why did the process let them forget?", "Why did nothing catch the slip?"],
          why: "People forget things now and then, tomorrow too. But you can make sure it gets noticed, or that forgetting is not possible: a jig, a light, a fixed order. A name or “pay more attention” changes nothing about the work itself.",
        },
        {
          q: "A machine often stops. A team looks for the cause by asking “why?” again and again. Put the steps in order.",
          kind: "order",
          items: [
            "Write down what goes wrong, where and how often",
            "Ask “why?” for the first time and check the answer",
            "Keep asking until you reach a cause you can remove",
            "Read the row of answers back with “therefore” in between",
            "Test a measure and see whether the breakdown stays away",
          ],
          why: "Without a sharp problem, “why?” gives vague answers. An answer you do not check sends the next question the wrong way. Reading back shows whether a step is wrong, and you want to know that before you spend money on a measure.",
        },
      ],
      situation: {
        scene: "You’re on a gemba walk, a walk on the shop floor to see the work, at a metal stamping plant, where presses shape sheet steel with dies, hard steel tools. On the team board: “Press 2 stopped. Why? Part sensor fault. Why? Sensor dirty. Why? Not cleaned. Why? Operator forgot. Action: remind operators.”",
        ask: "What do you ask the team leader?",
        model: "Nice that it’s on the board. Can we look at the sensor together? What makes it dirty: oil mist, or slugs, the bits of scrap the die punches out? And why is cleaning something people have to remember: is it in the start-up check, and is it easy to reach? If we only remind people, will press 2 stop again next week? Let’s run the last whys again at the press.",
        rubric: [
          "Goes to see the actual sensor rather than discussing the board",
          "Asks why the sensor gets dirty, not only why it wasn’t cleaned",
          "Turns “operator forgot” into a question about the process",
        ],
      },
      sayIt: "Explain to a team leader in 60 seconds the difference between a symptom and a root cause, using Ohno’s fuse example.",
      terms: [
        {
          term: "Root cause",
          def: "The cause that, once removed, stops the problem coming back; proven with evidence, not agreed by vote.",
        },
        {
          term: "5 whys",
          def: "Asking “why?” again at every answer, from the problem down to a cause you can act on.",
        },
        {
          term: "Symptom",
          def: "What you see of a problem, such as a blown fuse, as opposed to what causes it.",
        },
        {
          term: "Countermeasure",
          def: "The action against a cause, treated as a test that you change if the problem returns.",
        },
        {
          term: "Therefore test",
          def: "Reading a 5-whys chain backwards with “therefore” between the steps to find gaps.",
        },
      ],
    },
    {
      id: "eng.improve.fishbone",
      gist: "Combine them: the fishbone widens with candidate causes, the facts narrow them, and 5 whys goes deep on what remains.",
      title: "Ishikawa and the limits of 5 whys",
      pre: [
        {
          q: "Two teams find out separately why a machine makes bad parts. They ask “why?” five times and each time carry on from the answer. What often happens?",
          options: [
            "They find the same cause, since the method is fixed",
            "The team with the most engineers finds the true cause",
            "They stop at five and choose the same measure",
            "They end up at two different causes",
          ],
          answer: "They end up at two different causes",
          why: "Several answers often fit one “why?”. The team picks one and carries on from there, and that choice depends on who is in the room. A technician thinks of wear, a buyer of material. So collect more possible causes first.",
        },
      ],
      parts: [
        {
          id: "bones",
          title: "The bones of the fish",
          teach: [
            "An Ishikawa diagram, also called a fishbone or cause-and-effect diagram, puts the problem in the head of a fish and the possible causes on the bones. Kaoru Ishikawa, a Japanese quality pioneer, used it from the 1940s and spread it in his Guide to Quality Control.\n\nThe bones are groups, often the 6M: man (people and skills), machine, method, material, measurement and mother nature (the environment: temperature, humidity, dust).",
            "Build it on the floor with the people who do the work, often in 30 to 45 minutes. Write the problem statement in the head, with numbers: “Dust inclusions on 4.2% of panels from paint booth 2 since week 10.” Then everyone adds sticky notes.\n\nEvery note is a candidate cause: a cause that might be true, not one that is proven. The diagram widens your view; it does not tell you which candidate is right. Don’t force notes onto every bone just to fill it.",
          ],
          why: [
            "A cause nobody thought to list can never be tested. Six groups make the team look in places it would otherwise skip.",
            "People at the machine know things nobody writes down. Putting every note on the diagram as a candidate stops guesses from being treated as facts too early.",
          ],
          simpler: [
            "Think of a toolbox with labelled drawers. Before you start rummaging you open every drawer in turn, so you do not overlook a drawer you rarely use. The groups on the bones work the same way.",
            "Think of a detective’s wall with photos of suspects. Everybody with a motive gets a photo, but a photo is not a verdict. Only evidence decides who stays on the wall.",
          ],
          model: { id: "eng.improve.fishbone.bones", after: 1 },
          ask: ["r2", "r4"],
        },
        {
          id: "limits",
          title: "The limits of 5 whys",
          teach: [
            "The limits of the 5 whys. Alan Card, in BMJ Quality & Safety (2017), argues it is too weak for serious root-cause work. It follows one chain, while real problems often have several contributing causes, each adding to the result. Its outcome depends on who asks. And it can only reach causes that the people asking already know about.\n\nCard wrote about hospitals, but every plant has seen the same: one tidy chain, and the problem back a month later.",
          ],
          why: [
            "A single chain shows only the path the group already believes in. Real problems often have several causes working together, and a chain cannot show that.",
          ],
          simpler: [
            "Think of a torch in a dark room. The beam lights only what you point it at, and you point it where you already expect something. What stands in the corner stays dark.",
          ],
          ask: ["r1"],
        },
        {
          id: "combine",
          title: "Combining the tools",
          teach: [
            "So combine the tools. The fishbone widens: all candidates on the table. The facts narrow: which candidates fit where and when the problem does and does not occur? Then 5 whys deepen each candidate that survives.\n\nWhen one answer has two parts, split the chain into a why tree, a 5 whys with branches. And run a second chain for the escape: why did our checks not catch it?",
          ],
          why: [
            "Each tool covers the weakness of the other. Collecting candidates gives breadth, facts remove the ones that do not fit, and the chain then digs deep into only those that remain.",
          ],
          simpler: [
            "Think of panning for gold. You scoop up plenty of gravel, wash away what is clearly not gold, and only then look carefully at the grains that glitter.",
          ],
          ask: ["r0", "r5"],
        },
        {
          id: "practice",
          title: "In practice: the fishbone wall",
          teach: [
            "What you see in practice: a fishbone wall with 60 notes and no next step, or a “man” bone that turns into a list of names. Rewrite those notes as conditions: “no training on the new paint” instead of “Piet”.\n\nExperts argue: many Lean coaches say a 5 whys done at the gemba, the place where the work happens, with facts at every step, is enough for daily problems; critics want structured methods for anything serious or safety-related. A sharp question: “Which of these causes have we actually seen?”",
          ],
          example: {
            kind: "worked",
            text: "Paint booth 2 at a plant painting steel cabinet panels: dust inclusions, specks of dirt in the paint, on 4.2% of panels since week 10.\n\nStep 1, the head: that problem statement. Step 2, the bones: the team adds 22 notes, among them “filters overdue” (machine), “new primer supplier” (material), “doors open in summer” (mother nature), “wiping cloths reused” (method).\n\nStep 3, the facts narrow it: booth 1 uses the same primer and has no rise, which rules out the supplier; the defects peak on Monday mornings. Only three candidates fit: filters, the booth start-up after the weekend, and the doors.\n\nStep 4 for the dust inclusions in paint booth 2 is a why tree on start-up: dust settles in the air ducts over the weekend and blows in at the first panels, because the booth starts painting at once instead of running empty first. Countermeasure to test: 20 minutes of empty running on Monday mornings.",
            split: "Step 4 for the dust inclusions in paint booth 2 is a why tree on start-up:",
          },
          why: [
            "Notes that name people give the team nobody to fix, while a condition can be changed. A wall full of notes without a test only feels like progress.",
          ],
          simpler: [
            "Think of a shopping list on the fridge door that fills up all week but never goes to the shop. Writing items down fixes nothing; the list is only worth something when someone takes it and acts.",
          ],
          ask: ["r3"],
        },
      ],
      said: "What engineers say: “Sixty notes on the fishbone, fine. Now, which three fit the data?”",
      recall: [
        {
          q: "A team has thirty possible causes of bad parts on a board, and little time. What is the best next step?",
          hint: 'Time is short and not everything can be tested. How do you shorten the list before testing anything, without guessing?',
          options: [
            "Test them one by one, in the order on the board",
            "Vote on the three most likely ones and test those",
            "See which ones fit where and when it goes wrong",
            "Let the most experienced engineer pick what to test",
          ],
          answer: "See which ones fit where and when it goes wrong",
          why: "If it mostly goes wrong on Mondays, the causes that are there every day drop out. That takes an hour, and no trial at all. Voting can help if too many are left after that, but now you would be voting on opinions.",
        },
        {
          q: "A machine makes defective parts. A team keeps asking “why?” and each time carries on from the first answer. That way it ends up at one cause. What is the biggest risk?",
          options: [
            "It takes too much time on a normal shift",
            "The team does not know how much scrap it leads to",
            "The method suits people, but not machines",
            "Something else plays a part too, and the team misses it",
          ],
          answer: "Something else plays a part too, and the team misses it",
          why: "A problem often has several causes at once. With one answer per question you follow a single trail, and which trail that is depends on who answers. Researcher Alan Card sees this as the main objection to the “5 whys”.",
        },
        {
          q: "A team is finding out why glued parts come loose. It puts notes on a board, grouped by subject. One note says “wrong glue”. What do you know now?",
          options: [
            "This may be the cause, but that has yet to be shown",
            "This is the cause, because the team agrees on it",
            "The next shift has to use a different glue",
            "This is the problem that the team is going to solve",
          ],
          answer: "This may be the cause, but that has yet to be shown",
          why: "A note is an idea, not proof. First check whether it is right: do the parts also come loose with another glue? Such a board is often shaped like a fish and is then called a fishbone.",
        },
        {
          q: "A team is collecting possible causes of bad parts. Under the heading “people” there are mostly notes with names of operators. What do you do?",
          options: [
            "Remove the heading and carry on with the machine",
            "Write on each note what was missing in the work",
            "Have the team leader talk to these operators",
            "Vote on which operator makes the most mistakes",
          ],
          answer: "Write on each note what was missing in the work",
          why: "A name is not something you can fix. “Jan” then becomes, for instance: “nobody explained how the new clamp works”. That you can change, and it helps the next operator too. Remove the heading and you lose causes like these.",
        },
        {
          q: "In a paint shop the paint comes off. A team divides the possible causes over four headings. Under which heading does each note belong?",
          kind: "match",
          pairs: [
            ["The filters of the extraction system are clogged", "Machine"],
            ["The air in the hall is damp", "Environment"],
            ["Nobody was given any explanation about the new paint", "People"],
            ["Wiping cloths are used again and again", "Method"],
          ],
          why: "A filter is part of the equipment; damp air comes from the hall. With the new paint, knowledge is missing, and reusing cloths is a habit in the work. Headings make you search wider than your first idea. In a fishbone they are called the bones.",
        },
        {
          q: "A machine makes defective parts and nobody knows why. You are going to find out with a team. Put the steps in order.",
          kind: "order",
          items: [
            "Collect possible causes with the whole team",
            "Use facts to cross off the causes that do not fit",
            "Dig into what is left: what is behind that?",
          ],
          why: "You can only cross things off once there is a list. And digging deeper takes time, so you save it for what is left after that. Start with it straight away and you miss causes nobody thought of. The list is often drawn in the shape of a fish: a fishbone.",
        },
      ],
      situation: {
        scene: "You’re at a die-casting plant, where molten aluminium is pressed into steel moulds. The team has a fishbone on porosity, small gas holes in the castings, with 50 notes. The production manager says: “Let’s each vote for three and work on the top three.”",
        ask: "What do you suggest instead?",
        model: "Voting picks what most people believe, not what the data shows. Can we first check each candidate against the facts: which machine, which shift, which mould, since when? Candidates that don’t fit where and when the porosity occurs drop off. For the few that remain, we run a 5 whys or a why tree, and give each a test, an owner and a date.",
        rubric: [
          "Explains that voting reflects belief, not evidence",
          "Proposes narrowing the candidates with facts about where and when",
          "Ends with deeper analysis and tests for the remaining candidates",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds when a 5 whys is enough and when you also need a fishbone.",
      terms: [
        {
          term: "Ishikawa diagram",
          def: "A fishbone-shaped chart with the problem in the head and possible causes in groups on the bones.",
        },
        {
          term: "6M",
          def: "The usual cause groups: man, machine, method, material, measurement and mother nature (environment).",
        },
        {
          term: "Candidate cause",
          def: "A cause that might be true and still needs facts or a test.",
        },
        {
          term: "Contributing cause",
          def: "One of several causes that together produce a problem; none is enough on its own.",
        },
        {
          term: "Why tree",
          def: "A 5 whys with branches, for when one answer has more than one cause.",
        },
      ],
    },
    {
      id: "eng.improve.isisnot",
      gist: "An is/is-not table describes what, where, when and how much; a real cause explains every \"is\" and every \"is not\".",
      title: "Is/is-not and stratification",
      pre: [
        {
          q: "Parts from milling machine 2 leak, those from milling machine 1 do not. Both machines work on castings from the same lots. Which explanation does this difference make least likely?",
          options: [
            "A worn drill or tap on machine 2",
            "Porous castings from the supplier",
            "A program change made on machine 2 last month",
            "A different coolant mix used on machine 2",
          ],
          answer: "Porous castings from the supplier",
          why: "Machine 1 gets the same castings and nothing leaks there. If the castings were to blame, both machines would give leaking parts. So the cause is more likely something that differs at machine 2, such as the drill, the program or the coolant.",
        },
      ],
      parts: [
        {
          id: "lines",
          title: "The four lines of the problem",
          teach: [
            "Is/is-not analysis, from Kepner and Tregoe’s 1965 method, describes a problem along four lines: what (which part, which defect), where (which machine, which place on the part), when (since when, which shift, which point in the cycle) and how much (how many, trend).\n\nFor each line you write what it is, and what it could be but is not. The “is not” column is where the learning is.",
          ],
          why: [
            "A problem described only by what it is leaves out half the clues. The places where it could appear but does not are what point to the cause.",
          ],
          simpler: [
            "Think of a poster for a lost cat. It says what the cat looks like, where it was seen and when it vanished. It also names the streets already searched, because they steer the search the right way.",
          ],
          ask: ["r4"],
        },
        {
          id: "distinction",
          title: "Distinction and what changed",
          teach: [
            "Then ask two questions of every pair. What is distinct about the “is” side? That is a distinction: true only where the problem is. And what changed around the time it started?\n\nA problem that starts on a date almost always has a trigger: a new tool, a program edit, a supplier change, a new operator, a maintenance job.",
          ],
          why: [
            "Something that is true only where the problem is, is a lead. A problem that starts on a date almost always follows a change, so the change is a good place to look.",
          ],
          simpler: [
            "Think of the spot-the-difference puzzle. You do not study each picture on its own; you hold the pictures side by side and see what differs. That difference, and the moment it appeared, is your trail.",
          ],
          model: { id: "eng.improve.isisnot.distinction", after: 0 },
          ask: ["r3"],
        },
        {
          id: "strat",
          title: "Stratification: splitting the data",
          teach: [
            "Stratification is is/is-not with data. Split defects by machine, cavity (one of the part-shaped hollows in a mould; a mould often has 4 or 8), shift, material lot (one delivered batch), operator and week. A flat 5% scrap rate can turn out to be 28% on one cavity and under 2% everywhere else.\n\nConcentrated defects point to a specific cause. Defects spread evenly point to something common: the material, the design or the method.",
          ],
          why: [
            "Splitting the data shows where the problem lives. A cause that sits in one place makes defects bunch up there, while a cause shared by everything spreads them evenly.",
          ],
          simpler: [
            "Think of stains on a tablecloth. A dark patch right where the glass stood means something spilled there. Fine spots all over mean the whole cloth got splashed, for instance by rain through an open window.",
          ],
          ask: ["r2", "r0"],
        },
        {
          id: "test",
          title: "Testing every theory on the table",
          teach: [
            "A true cause must explain every “is” and every “is not”.\n\nTest each theory against the table: “If it is the material, why is line 1 fine?” That one question exposes most weak analyses, because a favourite theory usually explains the defect but not where it is absent.\n\nThis is the step that turns the many candidates on a fishbone into the few worth testing.",
          ],
          why: [
            "A cause that fits the defects but not where they are absent explains only half of what you see. Checking each theory against the missing cases removes the favourite that does not hold.",
          ],
          simpler: [
            "Think of the key for a padlock. The right key opens the padlock it belongs to and fails on the other locks in the drawer. If a key opens everything, it cannot tell you which lock is yours.",
          ],
          ask: ["r1"],
        },
        {
          id: "practice",
          title: "In practice: the table afterwards",
          teach: [
            "What you see in practice: a table filled in after the team has already picked its cause, with the “is not” column left half empty. Or data that can’t be split, because nobody logged which cavity or lot a part came from.\n\nExperts argue about how much structure to impose: some find the table slow, others say skipping it is why problems come back.\n\nA sharp question: “Where could this defect appear, but doesn’t?”",
          ],
          example: {
            kind: "faded",
            text: "Valve bodies fail the leak test at 3%. The engineer is sure it is porosity, tiny gas holes in the metal, from the casting supplier.\n\nThe data: leaks started in week 14; all leaking parts came from machining centre 2, none from centre 1; both centres run the same casting lots; every leak is at the same port, one of the threaded openings.",
            ask: "What would you do next?",
            reveal: "Test the supplier theory against the is-not: the same lots are fine on centre 1, so porosity alone cannot explain it. Look at what is distinct about centre 2 and what changed there around week 14: a new drill or tap (the tool that cuts the thread), a program edit, a fixture repair (the clamp that holds the part), a coolant change.\n\nOne port only suggests a single operation. Check that operation on centre 2: tool wear, depth, and whether the drill now breaks into a porous zone the old program missed. Then confirm by running the same casting lot on both centres.",
          },
          why: [
            "A table filled in after the cause is chosen only confirms the choice. Without a log of cavity or lot, the data cannot be split and the pattern stays hidden.",
          ],
          simpler: [
            "Think of a hotel guest book where nobody wrote down the room. Afterwards you cannot tell which corridor the noise complaints came from. You can only split the pattern if the details were written down at the time.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Stratify it per cavity first. If it’s all cavity 5, stop talking about the material.”",
      recall: [
        {
          q: "A metal mould has eight cavities, so it makes eight plastic parts at a time. Of 8,000 parts, 400 are defective, and 280 of those come from cavity 5. What does that tell you?",
          options: [
            "It is the material, because the defect is everywhere",
            "Something is different at cavity 5, so look there first",
            "The whole mould is worn, as the cavities fail alike",
            "Cavity 5 is the best one, as it is checked most strictly",
          ],
          answer: "Something is different at cavity 5, so look there first",
          why: "Each cavity made 1,000 parts. With a shared cause, such as poor material, you would expect about 50 defective parts per cavity. Cavity 5 has 280, so something different is going on there.",
        },
        {
          q: "Machine 2 has been making bad parts since March, machine 1 has not. A team has three ideas about the cause. What must the real cause be able to explain?",
          options: [
            "What produces most of the bad parts",
            "What the most experienced engineer saw before",
            "Why the problem costs so much money",
            "Why it goes wrong here and not there",
          ],
          answer: "Why it goes wrong here and not there",
          why: "Poor material can explain the defects on machine 2. But if machine 1 runs on the same material without defects, that idea drops out. It is the place where things go well that helps you choose. An overview of where and where not is called an is/is-not table.",
        },
        {
          q: "Bad parts turn up equally often on all machines, in all shifts and with all operators. Where do you look first?",
          options: [
            "At something that is the same everywhere, such as the material",
            "At the newest operator and how that person was trained",
            "At the machine with the most running hours",
            "At the night shift, because it has the least supervision",
          ],
          answer: "At something that is the same everywhere, such as the material",
          why: "If it were down to one machine or one shift, you would see more defects there than elsewhere. You do not. So you look for something that is the same everywhere: the material, the design or the way of working.",
        },
        {
          q: "A line has suddenly had more scrap since mid-March. Why do you ask what changed around that date?",
          options: [
            "Because auditors want to see a complete timeline of events",
            "Because recent changes are usually the cheapest ones to undo",
            "Because a problem that starts on a date usually has a trigger",
            "Because operators remember changes from that date better than older ones",
          ],
          answer: "Because a problem that starts on a date usually has a trigger",
          why: "Think of other tools, a new program, another supplier or a maintenance job. Same at home: “nobody touched it” usually means somebody did. Ask what changed, not who did it.",
        },
        {
          q: "A tile press has a defect. You describe it in four lines: what, where, when and how much, each with what is and what is not so. On which line does each note belong?",
          kind: "match",
          pairs: [
            ["Hairline cracks in the glaze", "What"],
            ["Only tiles from the left side of the kiln", "Where"],
            ["Since the night shift of the third of June", "When"],
            ["About 40 tiles a day, rising", "How much"],
          ],
          why: "“What” is the defect itself. “Where” is the left side of the kiln, and that is a strong clue: something there differs from the right. “When” points to what changed around 3 June. And “how much” shows whether it is getting worse.",
        },
        {
          q: "A plant makes bad parts. A team puts in a table where the defect is and where it is not, to cross off causes. What makes that table weak? Select all that apply.",
          kind: "all",
          options: [
            "The team had picked the cause before it started",
            "The team holds its ideas against the places without the defect",
            "The “where not” column is left half empty",
            "It also says when the defect began and how often it occurs",
            "You cannot see which machine a part came from",
          ],
          answers: [
            "The team had picked the cause before it started",
            "The “where not” column is left half empty",
            "You cannot see which machine a part came from",
          ],
          why: "The places without the defect are the most useful: if something is the same there, it is probably not the cause. For that you do need to know where each part came from. And anyone who has already picked the cause mainly sees what fits it. This is called an is/is-not analysis.",
        },
      ],
      situation: {
        scene: "You’re at a food-packaging client. Seal failures, packs whose heat-sealed edge leaks, on one packing line have doubled. The maintenance lead says the new film supplier is the cause and wants to switch back.",
        ask: "What do you ask before they switch?",
        model: "Is the new film running on the other lines too, and are they also seeing more seal failures? If not, the film alone cannot explain it. Can we split the failures by sealing jaw (the heated bar that presses the seal), shift and film roll, and list what changed on this line around the same date? If the failures sit on one jaw, we look at that jaw before we change supplier.",
        rubric: [
          "Tests the theory against the is-not (other lines with the same film)",
          "Asks to stratify the failures by jaw, shift or roll",
          "Asks what changed on this line around the start date",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds how an is/is-not table can kill a favourite theory.",
      terms: [
        {
          term: "Is/is-not",
          def: "A table that sets what, where, when and how much a problem occurs against where it could occur but does not.",
        },
        {
          term: "Distinction",
          def: "Something true of the “is” side and not of the “is not” side; a pointer to the cause.",
        },
        {
          term: "Stratification",
          def: "Splitting defect data by machine, cavity, shift, lot or time to see where it concentrates.",
        },
        {
          term: "Cavity",
          def: "One part-shaped hollow in a mould; a multi-cavity mould makes several parts per shot.",
        },
        {
          term: "Lot",
          def: "One batch of material or parts made or delivered together, traceable by a number.",
        },
      ],
    },
    {
      id: "eng.improve.verify",
      gist: "The strongest proof of a root cause is switching the defect on and off; then verify in production against the number of defects you expected.",
      title: "Verifying the fix",
      pre: [
        {
          q: "A defect used to appear about once a month. After a fix, it has not appeared for 3 weeks. What does that prove?",
          options: [
            "That the fix works, because the defect has stayed away since",
            "Almost nothing; 3 weeks is shorter than the normal gap",
            "That the fix works partly, since the defect now appears less often",
            "That the defect has moved on to another product family",
          ],
          answer: "Almost nothing; 3 weeks is shorter than the normal gap",
          why: "If something happens once a month, three quiet weeks are quite normal, even without a change. Wait a few times the normal gap, or try whether you can bring the defect back by restoring the old situation.",
        },
      ],
      parts: [
        {
          id: "onoff",
          title: "Switching the defect on and off",
          teach: [
            "The strongest proof of a root cause is on/off verification: switching the problem on and off. Put the old condition back, where it is safe and cheap, and the defect returns. Remove it, and the defect disappears.\n\nIf you cannot do that, show that the defect rate follows the cause, for example cracks rising with tool wear. “It stopped after the fix” is weaker, because many things change at once.",
          ],
          why: [
            "Switching the cause on and off shows that the defect follows it, and not something else that changed at the same time. A defect that merely stops after a fix could have stopped for any reason.",
          ],
          simpler: [
            "Think of a light switch. If you flip the switch and the lamp follows every time, you know the switch controls the lamp. If the lamp goes out while you did nothing, you cannot tell why.",
          ],
          ask: ["r1"],
        },
        {
          id: "volume",
          title: "Enough volume in production",
          teach: [
            "Validate in production over enough volume. Compare what you see with what you would expect without the fix.\n\nOld rate 1%, 1,500 parts since: expect about 15 defects, so zero is strong evidence; by chance it would happen only about 3 times in 10 million. After 100 parts you would expect only 1, and zero happens by chance about 37% of the time, so it means little. Rare problems need patience.",
          ],
          why: [
            "Chance can make a rare defect disappear for a while. Comparing what you saw with what you would expect without the fix shows whether the quiet period is more than luck.",
          ],
          simpler: [
            "Think of rolling dice for the top score. Missing it in a short run of throws means nothing, because that happens all the time. Missing it in a very long run is suspicious. The longer the quiet lasts, the less luck explains it.",
          ],
          ask: ["r0"],
        },
        {
          id: "escape",
          title: "The escape point",
          teach: [
            "The escape point is the place in the process, closest to the root cause, where the defect should have been caught and was not.\n\nFix that too: why did the check miss it? Was the gauge not precise enough, the check too infrequent, the sample too small? A good 8D, the standard problem-solving report in automotive, closes both the cause and the escape.",
          ],
          why: [
            "A defect that reached the customer means a check failed. The check closest to the cause should have caught it, so repairing that check stops the next unknown problem travelling as far.",
          ],
          simpler: [
            "Think of a smoke alarm. It belongs right next to the stove, where fires start. If it only hangs in the attic, the house is full of smoke before it sounds. Checks work the same way.",
          ],
          ask: ["r3"],
        },
        {
          id: "readacross",
          title: "Preventing repeats elsewhere",
          teach: [
            "Prevent recurrence elsewhere. Update the PFMEA (the process FMEA: the table of what can go wrong in each process step, and how it is prevented and detected), the control plan (which checks run where, how often, with which gauge), the work instructions and the maintenance plan.\n\nThen do the read-across: the same machine type, the same design feature, the same supplier, other plants. The question that exposes a narrow fix: “Where else do we have this, and have we checked it?”",
          ],
          why: [
            "The same weakness often hides wherever the same machine, design or supplier is used. Updating the documents makes the fix part of how everybody works, instead of knowledge in a single team.",
          ],
          simpler: [
            "Think of a water pipe that bursts at the neighbours’ in an apartment block. The building manager repairs it, then checks the same type of pipe in all the other flats, because they were laid the same way.",
          ],
          ask: ["r2", "r4"],
        },
        {
          id: "practice",
          title: "In practice: closing too early",
          teach: [
            "What you see in practice: an 8D closed after two quiet weeks, a PFMEA nobody opened, and the same defect a year later on the sister machine.\n\nExperts argue about turning a defect back on: it is the cleanest proof, but some managers refuse to make bad parts on purpose. A small, quarantined test batch usually settles that.\n\nA sharp question: “How many defects would we have expected since the fix, and how many did we see?”",
          ],
          example: {
            kind: "faded",
            text: "Spot-welded brackets (joined by pressing two sheets between copper electrodes and passing a current) cracked at a customer. Root cause: a worn electrode tip on welder 4 after tip dressing, the regular re-shaping of the tip, was skipped. The fix: automatic tip dressing every 200 welds.\n\nBefore, cracks were found at about 0.5%. Two weeks and 1,200 brackets since the fix, no cracks.\n\nThe team wants to close the 8D. The plant has 12 welders with the same controller, and a sister plant has 8.",
            ask: "What would you do next?",
            reveal: "The volume is promising: at 0.5%, 1,200 parts would show about 6 cracks, so zero is real evidence. Strengthen it with on/off proof: weld a small test batch with a deliberately worn tip and confirm the cracks return, then show they disappear with a dressed tip.\n\nClose the escape: why did the end-of-line chisel test (forcing a chisel between the sheets to check the weld holds) miss the cracks? Check its frequency and sample size.\n\nThen read across: are the other 11 welders and the 8 at the sister plant set to dress automatically? Update the PFMEA, the control plan and the maintenance plan before closing.",
          },
          why: [
            "Two quiet weeks say little about a rare defect. A small test batch on purpose shows the cause quickly, and the sister machines show where else the same cause is waiting.",
          ],
          simpler: [
            "Think of testing a new roof with the garden hose. You do not wait for a stormy night; you spray the spot on purpose and check inside whether any water comes through.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Can you turn it on and off? If not, you’ve got a correlation, not a root cause.”",
      recall: [
        {
          q: "Two lines with equal output each got a fix on the same day. Defect A used to turn up many times a shift, defect B a few times a month. Neither has been seen for a week. How strongly does that week prove that each fix works?",
          options: [
            "As strong for B as for A: both lines have seen about as many parts",
            "Stronger for A than for B: by now you would have seen many more of A",
            "Stronger for B than for A: a rare defect staying away is more striking",
            "Stronger for A than for B: a common defect has a cause that is easier to fix",
          ],
          answer: "Stronger for A than for B: by now you would have seen many more of A",
          hint: "Picture the same week on both lines with no fix at all.",
          why: "Zero tells you something when you would otherwise have seen plenty. A rare defect can stay away for a week by chance, so it needs a longer wait.",
        },
        {
          q: "A team says that wrong parts are caused by a worn clamp. In the same week as the new clamp, new material came in as well. Which evidence convinces you most that it was the clamp?",
          hint: 'More than one thing changed that week. How do you tell them apart?',
          options: [
            "With the old clamp the error returns, with the new one it goes away",
            "Since the new clamp the error has not been seen for three weeks",
            "The wrong parts came from the machine with that clamp",
            "The old clamp turns out to be far off its size when measured",
          ],
          answer: "With the old clamp the error returns, with the new one it goes away",
          why: "Three weeks without the error can also be due to the new material. That the clamp is worn and sat on the right machine makes it a suspect, but proves nothing yet. If you can make the error return and go away again, it is almost certainly the clamp. Do keep the test parts apart.",
        },
        {
          q: "On machine 4 the cause of a defect has been removed: a wrongly set sensor. That has been proven. Machines 5 and 6 are of the same type, but make other parts. What do you do there?",
          hint: 'Machines 5 and 6 resemble machine 4, but are not the same. What do you not know yet about those two?',
          options: [
            "Set the sensor of 5 and 6 the same as on 4",
            "Make the inspection of parts from 5 and 6 stricter",
            "Check the sensor of 5 and 6, and adjust it if needed",
            "Start a new investigation into causes on 5 and 6",
          ],
          answer: "Check the sensor of 5 and 6, and adjust it if needed",
          why: "The same type often has the same weak spot, so you do not start from zero. But 5 and 6 make other parts, and a different setting may be right there. If they made exactly the same as machine 4, copying it would be more obvious. A stricter inspection catches the defect once it is already there.",
        },
        {
          q: "A welding error reached the customer. After welding there are three inspections that could all have seen it. The cause at the welding has already been removed. Which inspection do you improve, so that a next error does as little damage as possible?",
          options: [
            "The last one, because it is the last chance before the customer",
            "The middle one, because the part is nearly finished there",
            "The three together, because they missed it together",
            "The first one, because little has been done to it by then",
          ],
          answer: "The first one, because little has been done to it by then",
          why: "The sooner you find an error, the less work goes into a bad part and the fewer wrong parts there are already. That place is called the escape point. The last inspection protects the customer too, but by then the part is completely finished and the stock in between is full of the same error.",
        },
        {
          q: "A team has solved a defect on one machine and proven that it works. How do you prevent the same defect on other machines? Select all that apply.",
          kind: "all",
          options: [
            "Close the investigation as soon as the defect is gone",
            "Update the risk list and the control plan",
            "Find out where else there is a machine of the same type",
            "Tell the operators of this machine and leave it at that",
            "Update the work instruction and the maintenance plan",
          ],
          answers: [
            "Update the risk list and the control plan",
            "Find out where else there is a machine of the same type",
            "Update the work instruction and the maintenance plan",
          ],
          why: "Machines of the same type can get the same defect, so you check those. What is in the plans and instructions also holds for new colleagues and new machines; what you tell people is forgotten in a year. In plants, such a risk list is often called a PFMEA.",
        },
        {
          q: "You have tackled a defect and check whether it is really gone. Which term fits each situation?",
          kind: "match",
          pairs: [
            ["You put the old setting back and the defect returns", "On/off verification"],
            ["After the change ten parts were made, all good", "Too few parts to judge"],
            ["The check right after the machine should have seen the defect, but let it through", "Escape point"],
            ["The machine next to it may have the same cause, so you look there too", "Read-across"],
          ],
          why: "If you can make the defect come back, you almost certainly have the cause. A small run without defects can be chance. The escape point is the check that should have seen the defect. And read-across means: finding out whether other machines carry the same risk.",
        },
      ],
      situation: {
        scene: "You’re at a client’s 8D closure meeting. The fix for a leaking hose connection, a new crimp height setting (how far the metal sleeve is squeezed onto the hose), has been in place for one week. The quality manager wants to close the 8D and move on.",
        ask: "What do you ask before closing?",
        model: "How many connections have we made since the fix, and how many leaks would we have expected at the old rate? Have we shown that the wrong crimp height brings the leak back? Why did the leak test miss these parts? And do the other crimping machines and the hose variants use the same setting, so we can read across?",
        rubric: [
          "Compares the volume since the fix with the expected number of defects",
          "Asks for on/off evidence and for the escape point",
          "Asks for read-across to other machines or variants",
        ],
      },
      sayIt: "Explain to a quality manager in 60 seconds why “it hasn’t come back” is not yet proof.",
      terms: [
        {
          term: "On/off verification",
          def: "Proving a cause by making the defect return and disappear on purpose.",
        },
        {
          term: "Escape point",
          def: "The point closest to the root cause where the defect should have been detected.",
        },
        {
          term: "Read-across",
          def: "Applying a fix and its checks to similar machines, products and sites.",
        },
        {
          term: "PFMEA",
          def: "Process FMEA: a table of what can go wrong in each process step, how bad it is, and how it is prevented and detected.",
        },
        {
          term: "Control plan",
          def: "The document that lists which characteristics are checked where, how often, with which gauge and what to do if one fails.",
        },
      ],
    },
    {
      id: "eng.improve.gemba",
      gist: "Go and see for yourself at the real place: the real part and the real facts show where the problem first occurs.",
      title: "Go and see: the gemba",
      pre: [
        {
          q: "The monthly report says scratches on profiles are “handling damage”. What is the best first step?",
          options: [
            "Order softer gloves for the operators in the plant",
            "Go to the line and look at the scratched profiles",
            "Ask the shift leaders to write a fuller report next month",
            "Add a visual check at packing to stop scratched profiles",
          ],
          answer: "Go to the line and look at the scratched profiles",
          why: "A report shows what someone chose to write down. The parts and the place show what actually happens.",
        },
      ],
      parts: [
        {
          id: "see",
          title: "Going to see for yourself",
          teach: [
            "Gemba is Japanese for “the actual place”: in a plant, the shop floor where the parts are made. Genchi genbutsu, literally “actual place, actual thing”, means going to see for yourself. Jeffrey Liker names it as one of the fourteen principles in The Toyota Way (2004): you understand a problem by seeing it, not from a report or a screen.\n\nA report shows what someone chose to record, often days later, in categories like “handling damage” that already contain a guess.",
            "Lean people often speak of the three actuals, san gen in Japanese: the actual place, gemba (go to the machine); the actual part, gembutsu (hold the bad part next to a good one, under good light); and the actual facts, genjitsu (count and time what you see).\n\nA scratched part tells you a great deal: which face, how far from the end, in which direction. Ten scratched parts with the scratch in the same spot point to one place in the process.",
          ],
          why: [
            "A report shows only what someone chose to record, and its categories already contain a guess. The actual place and part show what really happens before anyone has interpreted it.",
            "The part, the place and the numbers each give a different kind of evidence. Together they stop a single impression from being taken for the whole story.",
          ],
          simpler: [
            "Think of a restaurant review. Reading it tells you what the reviewer chose to write down. To know how the soup tastes, you have to sit down and taste it yourself.",
            "Think of buying a house. The photos in the advert are not enough: you walk through the rooms, look at the damp patch up close and measure the room yourself.",
          ],
          ask: ["r1", "r0"],
        },
        {
          id: "observe",
          title: "Observing and bringing back facts",
          teach: [
            "How to observe. Stand still at one spot and watch at least ten cycles: patterns only show when you see many in a row. The story goes that Ohno made new engineers stand in a chalk circle on the floor for hours, the Ohno circle, until they saw the waste.\n\nAsk open questions: “Can you show me where you first notice it?” or “What happens when the material is late?” Avoid “why didn’t you...”: it sounds like blame and closes people down.",
            "Bring back facts, not impressions: a sketch of the line, counts, cycle times, photos of the part, and what the operator said, in their words. Keep apart what you saw and what you were told.\n\nThe goal is to find where in the process the problem first appears. That place is called the point of cause, and it is where every root-cause analysis should start.",
          ],
          why: [
            "A single cycle shows what happened once. Watching many in a row reveals what repeats and what varies, which is where the cause shows. Open questions let people share what they know instead of defending themselves.",
            "Facts can be checked by someone else, and impressions cannot. Keeping what you saw apart from what you were told shows later which parts of the story still need proof.",
          ],
          simpler: [
            "Think of birdwatching. You sit still at the same spot for a long time, because a bird rarely appears on cue. Patterns show only after many visits, and loud questions scare the birds away.",
            "Think of a ship’s logbook. Wind and position are measured and noted. What a dock worker says about the weather ahead is written down too, but marked as hearsay.",
          ],
          ask: ["r3", "r2", "r4"],
        },
        {
          id: "practice",
          title: "In practice: the inspection tour",
          teach: [
            "What you see in practice: a gemba walk that is really an inspection tour, with a manager talking all the way and operators who go quiet. Tell people up front that you are looking at the process, not at them.\n\nTypical failure: going once, seeing nothing, and going back to the screen. A sharp question: “Where in the process does this defect first appear?”",
          ],
          example: {
            kind: "worked",
            text: "An aluminium extrusion plant, where hot aluminium is pressed through a die into long profiles. The report says 2% of profiles are scratched, “handling damage”, and asks for softer gloves.\n\nStep 1, the actual part: you collect twelve scratched profiles. Every scratch is on the bottom face, 30 to 40 cm from one end, along the length.\n\nStep 2, the actual place: you follow the route from the press. Gloves touch the top and sides, never the bottom. On the cooling table, the profiles roll over steel rollers.\n\nStep 3, the actual facts: at the cooling table you watch twenty profiles pass. One roller doesn’t turn; the profiles slide over it. Its bearing has seized.\n\nThe cause of the scratches was never the gloves. Maintenance replaces the roller and adds the cooling-table rollers to the weekly check.",
            split: "Step 3, the actual facts:",
          },
          why: [
            "A walk that feels like an inspection puts people on guard, and they show only what is safe. Telling them you look at the process opens them up, and returning turns a single glance into a pattern.",
          ],
          simpler: [
            "Think of fishing from the bank. Stamp around loudly and the fish hide. Stay calm and come back day after day, and you learn where they gather.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Don’t show me the chart, show me the part.”",
      recall: [
        {
          q: "Final inspection has set aside fifteen cabinet doors, each with a small dent in the same spot above the lower hinge hole. A colleague says: “The hinge drill works there, so it makes the dent.” What do you say?",
          options: [
            "Not yet: one source is likely, but follow the steps to see which it is",
            "Agreed: the drill works closest to that spot, so it must be what hits the door",
            "Not yet: fifteen doors are too few to say that the dents share one source",
            "Agreed: a dent in the same spot comes from a machine, so handling is ruled out",
          ],
          answer: "Not yet: one source is likely, but follow the steps to see which it is",
          hint: "Compare what has been observed so far with what the colleague concludes.",
          why: "The same spot points to one source, but it does not say which. A fixture, a rack or a way of holding the door can mark it too, so follow the route and look.",
        },
        {
          q: "A manager at Toyota hears about a problem with a part. There is a report, but first he does something called genchi genbutsu in Japanese. What does he do?",
          hint: 'The report was made by someone else. How does he get a picture of his own?',
          options: [
            "Write down the problem in his own words",
            "Ask experts whether the report is right",
            "Go to the floor and look at the part himself",
            "Have the rest of the parts measured",
          ],
          answer: "Go to the floor and look at the part himself",
          why: "A report leaves out what the writer did not notice. On the floor you see how the part lies there, what is loose or wet and what people really do. Genchi means the actual place, genbutsu the actual thing.",
        },
        {
          q: "You want to hear from an operator what goes wrong at his machine. Which question is likely to get the most out of him?",
          options: [
            "“Can you show me where you first notice it?”",
            "“Why didn’t you report this problem sooner?”",
            "“Has this problem happened here before?”",
            "“Who was working on this machine last night?”",
          ],
          answer: "“Can you show me where you first notice it?”",
          why: "Someone who shows you something tells you what he knows along the way. “Why not sooner?” and “who was here?” put him on the defensive. And “has it happened before?” gets you a yes or a no.",
        },
        {
          q: "You want to know where time is lost in the work. You stay in one spot and watch the same task twenty times. What does that bring you?",
          options: [
            "The operator notices that his work is being checked",
            "You keep to the safety rules for visitors",
            "You finish sooner than with a round along the line",
            "You see when it runs smoothly and when it falters",
          ],
          answer: "You see when it runs smoothly and when it falters",
          why: "A single look can be chance. After twenty you see that the operator sometimes has to search, sometimes has to wait and sometimes works straight on. That difference holds the time you can win back. Do say beforehand that you are watching the work, not him.",
        },
        {
          q: "You come back from the floor with notes. Which of these are facts worth bringing back? Select all that apply.",
          kind: "all",
          options: [
            "Your impressions of how motivated the operators are",
            "A sketch of the line with the defect places marked",
            "A guess about the root cause, written as if it were settled",
            "Counts and cycle times that you measured yourself",
            "A photo of the bad part next to a good one",
          ],
          answers: [
            "A sketch of the line with the defect places marked",
            "Counts and cycle times that you measured yourself",
            "A photo of the bad part next to a good one",
          ],
          why: "A sketch, your own counts and cycle times, and photos can be checked by others. An impression or a guess is not a fact until you have seen it.",
        },
        {
          q: "You go to the floor to see how the work goes, but it yields little. What could you have done better in each situation?",
          kind: "match",
          pairs: [
            [
              "You talk all the time and the operators go quiet",
              "Say beforehand that you are looking at the work, not at them",
            ],
            [
              "You look once, see nothing and go to the office",
              "Come back and watch the same task many times",
            ],
            [
              "You note an impression as if it were certain",
              "Write down separately what you saw and what you heard",
            ],
          ],
          why: "People who think they are being judged show little. A single look can be chance; only after a while do you see what keeps coming back. And if you write it all down mixed up, you no longer know later what was a fact. Such a round is called a gemba walk.",
        },
      ],
      situation: {
        scene: "You’re in a client’s monthly meeting. On screen: a scrap chart for the CNC cell (computer-controlled machining). The production manager says: “Scrap is up, we need a vision system to check the parts.” Nobody in the room has been to the cell this week.",
        ask: "What do you propose?",
        model: "Before we decide on a vision system: could we go to the cell after this meeting and look at the scrapped parts? Which defect, on which feature, from which machine? If we can see where it first appears, we know whether we need to catch it or can stop it being made. Half an hour at the cell, then we decide.",
        rubric: [
          "Proposes going to the cell before deciding",
          "Asks to see the actual scrapped parts and where the defect appears",
          "Separates stopping the defect from detecting it",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds why you want to go to the floor before discussing a scrap chart.",
      terms: [
        {
          term: "Gemba",
          def: "The actual place where the work is done; in a plant, the shop floor.",
        },
        {
          term: "Genchi genbutsu",
          def: "Go and see for yourself: understanding a problem at the place where it happens.",
        },
        {
          term: "Three actuals",
          def: "San gen: the actual place (gemba), the actual part (gembutsu) and the actual facts (genjitsu).",
        },
        {
          term: "Ohno circle",
          def: "Standing still at one spot on the floor to watch the work until you see the waste.",
        },
      ],
    },
    {
      id: "eng.improve.breakdown",
      gist: "Break a big problem down with data to one concrete problem in one place, the point of cause, and start the root-cause work there.",
      title: "Breaking down a big problem",
      pre: [
        {
          q: "Plant scrap is 4.8% and the plant manager wants a root-cause session on “scrap”. What is the problem with that?",
          options: [
            "Scrap is a quality topic, so production people can’t really join in",
            "A proper root-cause session needs at least one full day",
            "“Scrap” covers many problems, each with its own causes",
            "At 4.8%, scrap is too low to be worth a session",
          ],
          answer: "“Scrap” covers many problems, each with its own causes",
          why: "A plant-wide number mixes dozens of defects on different machines. You first have to cut it into specific problems.",
        },
      ],
      parts: [
        {
          id: "tbp",
          title: "Toyota Business Practices",
          teach: [
            "Big problems like “scrap is too high” are too vague to find a cause. Toyota’s own eight-step method, Toyota Business Practices (TBP), spends three steps before any root cause: clarify the problem, break it down, set a target.\n\nThe last five: analyse the root cause, develop countermeasures, see them through, evaluate the results and the process, and standardise what worked.",
          ],
          why: [
            "Without a specific problem, every team member holds a different picture of it. The first three steps make the problem small and clear enough that a cause can be found.",
          ],
          simpler: [
            "Think of moving house. “Move everything” is too vague to start. So you decide what exactly has to happen, split it room by room, and agree a day for each room.",
          ],
          ask: ["r2"],
        },
        {
          id: "gap",
          title: "Gap and point of cause",
          teach: [
            "Clarify means stating the gap: the difference between the standard, what should happen, and what actually happens. Scrap target 2%, actual 4.8%: a gap of 2.8 points. No standard, no gap: then setting a standard comes first.\n\nBreak down means cutting the gap with data, step by step. A Pareto chart, bars sorted from largest to smallest, shows which piece is biggest (longest bar first, so the biggest piece stands out). Split by department, then by machine, then by defect type.",
            "Keep splitting until you reach one specific problem at one place: the point of cause, where the problem first occurs. Then go and see it for yourself at that place. That is where root-cause analysis starts, not at the plant number.\n\nOne worked number: 4.8% scrap of 80,000 parts a month is 3,840 parts. If 1,000 of them are short shots (parts the plastic did not fill completely) on one machine, solving that alone takes away 26% of all scrap.",
          ],
          why: [
            "A gap against a standard turns a feeling into a size. Cutting that gap by department, machine and defect shows where most of it sits, so effort goes where it pays.",
            "A plant-wide number mixes many causes, and every theory fits part of the data. A specific problem at a specific place has few causes, so the search is short.",
          ],
          simpler: [
            "Think of a household budget that ends the month in the red. “We spend too much” helps nobody. Split the shortfall by category and you see that most of it sits in the energy bill.",
            "Think of finding your seat in a big stadium. “Somewhere in the stadium” is useless. You go from stand to row to seat, and only there do you start looking around.",
          ],
          model: { id: "eng.improve.breakdown.gap", after: 1 },
          ask: ["r1", "r0", "r4"],
        },
        {
          id: "target",
          title: "A target for that piece",
          teach: [
            "Then set a target for that piece: what, how much, by when. “Short shots on machine 7 from 1,000 to under 300 a month by 30 June.”\n\nWhy not attack everything at once? Each small, specific problem has few causes, so you can find and test them in days. A plant-wide problem mixes dozens of causes, and every theory fits some of the data. The pieces you don’t work on stay visible in the breakdown, for the next round.",
          ],
          why: [
            "A target for the small piece tells the team when it is done. Small problems have few causes, so they can be solved in days, while the rest stays visible for the next round.",
          ],
          simpler: [
            "Think of tidying a messy shed. “Clear it all” leads nowhere. Pick the shelf with the paint tins, say what done looks like and by when, and it is finished before the weekend.",
          ],
          ask: ["r3"],
        },
        {
          id: "practice",
          title: "Straight to the fishbone",
          teach: [
            "What you see in practice: a team that jumps from “scrap 4.8%” straight to a fishbone, a diagram of possible causes, and ends with sixty notes. Or data that can’t be split, because scrap is booked per shift, not per machine or defect.\n\nExperts argue about splitting by count or by cost: a cheap defect may be frequent, an expensive one rare. Most start with count and check the cost before choosing. A sharp question: “Which piece of the 4.8% are we working on, and where exactly does it happen?”",
          ],
          example: {
            kind: "worked",
            text: "A plastics plant makes 80,000 parts a month, with 4.8% scrap: 3,840 parts. The scrap target is 2%.\n\nStep 1, by department: moulding 2,500, assembly 900, packing 440. Moulding is the biggest piece.\nStep 2, moulding by machine: machine 7 has 1,400 of the 2,500.\nStep 3, machine 7 by defect: 1,000 short shots (parts where the plastic didn’t fill the mould completely), 250 burn marks, 150 other.\nStep 4, the point of cause of the short shots on machine 7: at the machine, every short shot is on cavity 3 (one of the part-shaped hollows in the mould), at the far end of the fill.\n\nTarget: short shots on machine 7 under 300 a month by 30 June. That alone removes 700 of the 3,840 scrapped parts, 18% of all scrap. Root-cause analysis now starts at cavity 3, not at “scrap”.",
            split: "Step 4, the point of cause of the short shots on machine 7:",
          },
          why: [
            "Jumping from a big number straight to brainstorming gives far too many causes to test. If the data cannot be split, the breakdown stops, so the booking has to be fixed first.",
          ],
          simpler: [
            "Think of a library where books are only counted per day and not shelved by topic. You know how many came in, but never where to find the book about boats. The booking has to carry the details.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Scrap in general we can’t fix. Short shots on cavity 3 of machine 7, that we can fix this week.”",
      recall: [
        {
          q: "A plant splits its scrap first by line and then by type of defect. Line B has the most scrap, mostly moulded parts that did not fill completely (short shots). What do you conclude?",
          options: [
            "The lines share the same cause, namely short shots",
            "Line B should stop until its scrap has gone away",
            "Short shots on the other lines are no problem and can be ignored",
            "Short shots on line B are the piece to work on first",
          ],
          answer: "Short shots on line B are the piece to work on first",
          why: "Each cut shows where most of the scrap sits. Short shots on line B is the biggest specific piece, so it is where to start.",
        },
        {
          q: "At the final check someone finds a scratch on a door. The door went past four machines first. The team wants to know what causes it. Which place is it looking for?",
          hint: 'A defect can be found late and made early. Which place do you go to if you walk the route back?',
          options: [
            "The department where the scrap costs the most money",
            "The machine where the scratch first appears",
            "The machine that most people suspect",
            "The check where you can hold back bad doors",
          ],
          answer: "The machine where the scratch first appears",
          why: "That is where it happens, so that is where you can see why. At the final check you see the result. So walk back: was the scratch already there after machine 3? And after machine 2? That place is called the point of cause.",
        },
        {
          q: "The director says: “We have too much scrap. Find the cause.” That is all the team knows so far. What does it do first?",
          hint: 'Suppose you have to start searching tomorrow. Which machine would you walk to?',
          options: [
            "Choose measures and arrange a budget for them",
            "Make sure the lines work in the same way",
            "Follow a training course in problem solving",
            "Find out what goes wrong where, and choose a target",
          ],
          answer: "Find out what goes wrong where, and choose a target",
          why: "“Too much scrap” is probably ten problems mixed together. Only when you know which defect is on which machine can you look for what causes it. The target says when you are done. At Toyota these are the first three of eight steps: clarify, break down, set a target.",
        },
        {
          q: "A factory wants less scrap. The team wants to write causes on a board at once. You first want to find out which machine and which product has the most scrap. What is your best argument?",
          options: [
            "A small problem has few causes, and those you can test",
            "Management wants to see a separate chart per department",
            "Scrap in a factory usually comes from one machine",
            "That way you can spread the work evenly over the teams",
          ],
          answer: "A small problem has few causes, and those you can test",
          why: "Ask “why do we have scrap?” and you get dozens of answers. Ask “why have parts from machine 3 had a scratch since Monday?” and a few are left. Those you can still check this week.",
        },
        {
          q: "You only know how much scrap the whole plant has and want to end up at the place where you should go and look. Put the steps in the right order.",
          kind: "order",
          items: [
            "Split the scrap by department",
            "Split the biggest department by machine",
            "Split the biggest machine by defect type",
            "Go to that machine and see where the defect first arises",
          ],
          why: "Each cut zooms in: department, then machine, then defect type, until you reach the place where the problem first occurs (the point of cause).",
        },
        {
          q: "A plant has too much scrap. A team wants to know in which place it arises, so that it can go and look there. What keeps the team from finding out? Select all that apply.",
          kind: "all",
          options: [
            "The target names a number and a date",
            "The team starts thinking up causes for “4.8% scrap”",
            "The team also works out what the scrap costs",
            "The scrap is counted per shift, not per machine",
            "The team keeps talking about “scrap in general”",
          ],
          answers: [
            "The team starts thinking up causes for “4.8% scrap”",
            "The scrap is counted per shift, not per machine",
            "The team keeps talking about “scrap in general”",
          ],
          why: "First you split the scrap: which department, which machine, which defect? If it was only counted per shift, you cannot. And anyone who starts thinking up causes for the whole figure lumps ten problems together. A clear target or a cost figure does not get in the way.",
        },
      ],
      situation: {
        scene: "You’re at a plant making kitchen appliances. The plant manager opens the improvement meeting: “Customer complaints are up 40% this year. I want a root-cause analysis by Friday.” The complaints sit in a spreadsheet, one line each, with product, defect and date.",
        ask: "How do you respond?",
        model: "Happy to. Forty percent across all products is too broad to find one cause, so let’s break it down first. Can we split the complaints by product, then by defect type, and see which piece is biggest? Then we go and see where that defect first appears, set a target for that piece, and do the root-cause analysis there. By Friday I can show you the breakdown and the first point of cause.",
        rubric: [
          "Explains that the overall number is too broad to analyse",
          "Proposes splitting the data step by step to the biggest piece",
          "Plans to go and see the point of cause and set a target before analysing",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds why you break a scrap problem down before looking for causes.",
      terms: [
        {
          term: "Toyota Business Practices",
          def: "Toyota’s eight-step problem-solving method, from clarifying the problem to standardising what worked.",
        },
        {
          term: "Gap",
          def: "The difference between the standard, what should happen, and what actually happens.",
        },
        {
          term: "Pareto chart",
          def: "Bars sorted from largest to smallest, showing which few categories make up most of a problem.",
        },
        {
          term: "Point of cause",
          def: "The place in the process where a problem first occurs; root-cause analysis starts there.",
        },
      ],
    },
    {
      id: "eng.improve.data",
      gist: "Know the normal variation before you judge a change: one good day proves nothing, and rare defects need large samples.",
      title: "Measuring before concluding",
      pre: [
        {
          q: "Scrap normally runs between 3% and 7% of a day’s parts. After a process change, the first day shows 3.5%. What can you conclude?",
          options: [
            "The change works, because scrap is at the low end now",
            "The change made scrap worse than it was before",
            "Nothing yet; 3.5% is inside the normal spread",
            "The way scrap is measured must be wrong",
          ],
          answer: "Nothing yet; 3.5% is inside the normal spread",
          why: "A day inside the usual range is what you would see without any change.",
        },
      ],
      parts: [
        {
          id: "variation",
          title: "Normal variation and real shifts",
          teach: [
            "Every process varies. Scrap, cycle time and dimensions move from day to day without anyone touching anything: that is normal variation.\n\nBefore judging a change, know the normal spread: plot the last 20 to 30 days on a run chart, a plot of the daily value in time order with a centre line (the median or average), or on a control chart, which adds statistical limits. A result inside the usual band tells you nothing, however good it looks.",
            "One good day proves nothing. What you need is a sustained shift.\n\nA common run-chart rule of thumb: about 8 points in a row on one side of the centre line signals a real change (books use 6 to 9). By chance alone, 8 in a row on one given side happens about 4 times in 1,000. Also check that nothing else changed at the same time, such as the product mix, the material lot or the shift pattern.",
          ],
          why: [
            "Without the normal spread, any day looks like news. A run chart shows how far results wander on their own, so you can tell a real change from ordinary wobble.",
            "Chance rarely puts many points in a row on the same side. A sustained shift is therefore a signal, while a single good point is what luck produces all the time.",
          ],
          simpler: [
            "Think of stepping on the bathroom scale every morning. The number wobbles from day to day for no reason. Only when you know how far it wobbles can you say whether a new diet made a difference.",
            "Think of tossing a coin. Heads is nothing special; heads toss after toss without a break makes you suspect the coin. A run of results tells more than a loose result.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "rare",
          title: "Rare defects and big samples",
          teach: [
            "Rare defects need big samples. The rule of three: if you see zero defects in n parts, you can say with 95% confidence that the rate is below about 3 / n. Confidence here means: if the true rate were that high, seeing zero would happen less than 5% of the time.\n\nSo 50 good parts only shows the rate is under 6%. To claim under 1% you need about 300 good parts in a row.",
          ],
          why: [
            "With few parts, even a quite high defect rate can show zero defects by luck. Only a long run of good parts makes a high rate unlikely, and the lower the rate to rule out, the longer the run.",
          ],
          simpler: [
            "Think of checking the pantry for moths. An evening without seeing any proves little, because moths are shy. Only after many quiet nights can you say the pantry is probably clear.",
          ],
          ask: ["r0"],
        },
        {
          id: "gauge",
          title: "Trust the measurement first",
          teach: [
            "Trust the measurement first. A gauge R&R study (repeatability and reproducibility) has several people measure the same parts several times, and shows how much of the tolerance (the allowed range) the measurement error eats up. Common guidance (AIAG, the automotive industry group): under 10% is good, 10–30% may be acceptable, over 30% is not.\n\nThe question that exposes a weak analysis: “What was the normal variation before, and how good is the gauge?”",
          ],
          why: [
            "If the gauge itself scatters a lot, its readings blur the difference between good and bad parts. Every conclusion built on those readings then rests on blur.",
          ],
          simpler: [
            "Think of a ruler made of rubber. Measure the same table over and over and you get a different length every time. Then no clever conclusion about the table is possible.",
          ],
          ask: ["r3", "r4"],
        },
        {
          id: "practice",
          title: "In practice: bars without spread",
          teach: [
            "What you see in practice: a before-and-after bar chart with one bar each, a target line, and a celebration. The spread behind the bars is missing.\n\nExperts argue about formal statistics: some want a significance test (a calculation of how likely the result is by chance) for every change; others say a run chart with enough points convinces engineers and managers faster, and is harder to misuse.\n\nTypical failure: changing two things in the same week, so nobody can say which one worked.",
          ],
          example: {
            kind: "faded",
            text: "A moulding team raised the nozzle temperature (the heated tip where plastic enters the mould) on Tuesday. Wednesday’s scrap was 1.8% of the day’s parts, against a “normal 4%”. Over the last four weeks, daily scrap ranged from 2.1% to 6.3%.\n\nThe plant manager wants to roll the setting out to all six machines tomorrow.",
            ask: "What would you do next?",
            reveal: "Wednesday is just below the lowest day of the last month, which is interesting, not proof.\n\nKeep the new setting on this machine for about two weeks and plot daily scrap on the same chart as the four weeks before. Look for a sustained run below the old average, not one point. Check what else changed: the product mix, the material lot, who was on shift.\n\nIf you want it faster, switch the setting back for a few days and see whether scrap returns. Then roll out.",
          },
          why: [
            "A bar chart with a single bar each hides the spread that tells you whether a difference is real. Changing two things at once makes it impossible to tell which of them worked.",
          ],
          simpler: [
            "Think of a school report that shows only the average grade. It hides whether the pupil is steady or swings between very good and very poor, and without that you cannot judge a change.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “One good shift is noise. Show me two weeks on the chart and then we’ll talk.”",
      recall: [
        {
          q: "Team A wants to show that less than 0.5% of its parts are defective. Team B wants to show that theirs is below 5%. Both check parts and find no defect. Who has to check more?",
          options: [
            "Team B, since a higher percentage needs more proof",
            "Team A, since you come across a rare defect less soon",
            "Both the same, since they check in the same way",
            "That depends on the operator who checks the parts",
          ],
          answer: "Team A, since you come across a rare defect less soon",
          why: "If 5% are defective, you usually come across one after a few dozen parts. At 0.5%, a hundred good parts in a row can still be chance. Showing a rate ten times as small takes about ten times as many good parts. The rule of thumb for this is called the rule of three.",
        },
        {
          q: "A team sees weekly scrap fall from 5% to 4% the week after a change. Normal weekly scrap ranges from 3.5% to 6%. What is the honest summary?",
          options: [
            "Scrap fell by 20%, so the change clearly works and can be rolled out",
            "The result is inside normal variation; keep measuring",
            "The change made no difference whatsoever to weekly scrap",
            "The measurement system must be wrong, since scrap does not change by itself",
          ],
          answer: "The result is inside normal variation; keep measuring",
          why: "A week inside the usual range is not evidence for or against the change.",
        },
        {
          q: "Each week a team puts the scrap in a chart, with a line through the middle. The points keep jumping up and down a little. When has the level probably really shifted?",
          options: [
            "Eight weeks in a row above the line",
            "One week lies far away from the other weeks",
            "The last week is the lowest on the chart",
            "For two weeks in a row the scrap goes down",
          ],
          answer: "Eight weeks in a row above the line",
          why: "By chance, points fall now above and now below the line. Eight in a row on the same side is then very unlikely. One outlier can be a single event: look into it, but the level need not have changed. The chart is called a run chart.",
        },
        {
          q: "You test how well a gauge measures (gauge R&R). The measurement error turns out to be 35% of the tolerance on the part. What does that mean?",
          options: [
            "The process is running 35% outside its tolerance",
            "35% of the parts produced are scrap",
            "The measuring method is very good and can stay as it is",
            "The gauge is not fit to judge the parts",
          ],
          answer: "The gauge is not fit to judge the parts",
          why: "Over 30% of the tolerance is taken up by measurement error, so readings cannot separate good from bad reliably.",
        },
        {
          q: "A change shows a good result. Which checks belong before you believe it? Select all that apply.",
          kind: "all",
          options: [
            "Wait until a manager has approved the chart",
            "Compare the result with the normal variation on a run chart",
            "Look at the best day since the change and stop there",
            "Check that nothing else changed, such as product mix, lot or shift pattern",
            "Check how good the gauge is",
          ],
          answers: [
            "Compare the result with the normal variation on a run chart",
            "Check that nothing else changed, such as product mix, lot or shift pattern",
            "Check how good the gauge is",
          ],
          why: "A good day can be chance: numbers always vary. Or something else changed at the same time, such as the material. Or the gauge is off. Only when those three are ruled out is it probably your change. The boss’s signature does not make it true.",
        },
        {
          q: "A team wants to know whether a change has really lowered scrap. What does each term it uses mean?",
          kind: "match",
          pairs: [
            ["Normal variation", "The day-to-day movement when nobody touches the process"],
            ["Run chart", "The daily values in time order with a centre line"],
            ["Rule of three", "No defect in 300 parts: probably fewer than 1% are defective"],
            ["Gauge R&R", "How much of the tolerance the measurement error eats up"],
          ],
          why: "First you want to know how much the scrap varies by itself; you see that in the chart. With a rare defect, zero says little if you only looked at a few parts; that is what the rule of three is for. And if the measurement itself is off, the other figures say nothing either.",
        },
      ],
      situation: {
        scene: "You’re at a client’s monthly results meeting. An engineer shows that a new fixture, the clamp that holds the part during machining, cut dimensional rejects (parts outside the size limits) from 2.4% to 0.9%, based on one week before and one week after.",
        ask: "What do you ask?",
        model: "How much do rejects normally vary week to week, and is 0.9% outside that range? Can we see more weeks before and after on one chart? And has the gauge been checked: what does the gauge R&R look like on this dimension? If the drop holds for several weeks and the gauge is sound, I am happy to call it.",
        rubric: [
          "Asks for the normal week-to-week variation",
          "Asks for more data before and after on a chart",
          "Asks whether the measurement system is capable",
        ],
      },
      sayIt: "Explain to a sponsor in 60 seconds why one good day after a change proves nothing.",
      terms: [
        {
          term: "Normal variation",
          def: "The spread a process shows by itself, without any change; a result inside it proves nothing.",
        },
        {
          term: "Run chart",
          def: "A plot of a measure in time order with a centre line, used to spot real shifts.",
        },
        {
          term: "Rule of three",
          def: "Zero defects in n parts means the rate is below about 3 / n with 95% confidence.",
        },
        {
          term: "Confidence",
          def: "How sure a statistical claim is: at 95%, a claim like this is wrong in about 1 case in 20.",
        },
        {
          term: "Gauge R&R",
          def: "A study of how much measurement variation comes from the gauge and the people using it, as a share of the tolerance.",
        },
      ],
    },
    {
      id: "eng.improve.doe",
      gist: "A designed experiment changes several factors at once on a fixed plan, so you see main effects and interactions that one-factor-at-a-time misses.",
      figure: "eng.improve.doe",
      title: "Design of experiments in plain words",
      pre: [
        {
          q: "An engineer is looking for the best setting of a press. First he tests a few temperatures at one pressure. Then he tests a few pressures at one temperature. What can he miss?",
          options: [
            "Nothing, as long as he measures the press carefully",
            "What the temperature does at that one pressure",
            "What the pressure does at that one temperature",
            "That hotter and more pressure together work best",
          ],
          answer: "That hotter and more pressure together work best",
          why: "He never changes them together, so he has not tried that combination. Sometimes hotter only helps when the pressure goes up too. When one setting influences the other, that is called an interaction.",
        },
      ],
      parts: [
        {
          id: "words",
          title: "Factors, levels and main effects",
          teach: [
            "Design of experiments (DOE) changes several settings at once in a planned pattern.\n\nThe words: a factor is a setting you change (temperature, pressure); a level is a value you test (low and high); the response is what you measure (defect rate, strength); a run is one combination. A full factorial, every combination of every level, at two levels needs 2 to the power k runs for k factors: 4 runs for 2 factors, 8 for 3, 16 for 4.",
            "The main effect of a factor is the average response at its high level minus the average at its low level.\n\nBecause every run is used for every factor, a factorial gets more information from the same number of runs than OFAT: changing one factor at a time while holding the rest. In a 2×2, each main effect is the average of two comparisons instead of one.",
          ],
          why: [
            "Changing settings in a planned pattern lets every run tell you something about every factor. The count doubles with each factor because each new factor is combined with every earlier combination.",
            "Every run in a factorial counts towards every factor, so each effect is an average of several comparisons. One factor at a time uses each run for only a single comparison.",
          ],
          simpler: [
            "Think of a menu where you pick soup or salad, and fish or pasta. Every pairing is a different dinner, so each extra choice makes the number of dinners to try grow fast.",
            "Think of a garden trial: beds with and without fertiliser, in sun and in shade. Every bed tells you about the fertiliser and about the sunlight, not only about the fertiliser.",
          ],
          ask: ["r0", "r1"],
        },
        {
          id: "interaction",
          title: "Interaction: when a factor depends",
          teach: [
            "An interaction means the effect of one factor depends on the level of another. In gluing, a higher cure temperature (the heat that hardens the glue) may help only when the clamp pressure is also high.\n\nOne-factor-at-a-time never tests that corner, so it can conclude that temperature “does not help”, and miss the best setting. On a plot, an interaction shows as lines that are not parallel.",
          ],
          why: [
            "A factor can work only in the right company: heat helps when the pressure is also high, and not otherwise. Changing one factor at a time never visits that combination, so the effect stays hidden.",
          ],
          simpler: [
            "Think of a sun hat on the beach. In strong sun it helps a great deal, under cloud hardly at all. How much the hat helps depends on the weather.",
          ],
          ask: ["r2"],
        },
        {
          id: "goodpractice",
          title: "Good practice in experiments",
          teach: [
            "Good practice: randomise the run order, so drift such as machine warm-up or a new material lot does not look like a factor effect. Repeat runs to see the noise. Pick levels wide enough to show an effect but safe to run. With many factors, a fractional factorial, a planned subset of the combinations, screens them (finds the few that matter) in fewer runs: 7 factors in 8 runs instead of 128.\n\nThe question: “How big is the effect compared with the spread between repeats?”",
          ],
          why: [
            "Machines drift as they warm up and materials change from lot to lot. Random order spreads that drift over all factors so it cannot pass for an effect, and repeats show how much noise there is.",
          ],
          simpler: [
            "Think of a wine tasting. If the best wine is always poured at the end of the row, you cannot tell whether it was the wine or your warmed-up palate. Shuffle the order and that bias spreads out.",
          ],
          ask: ["r3", "r4"],
        },
        {
          id: "practice",
          title: "Practice: the expert with one knob",
          teach: [
            "What you see in practice: an engineer who “knows the machine” turning one knob at a time for weeks, and a factorial that settles it in two days.\n\nExperts argue about how far to go: classical statisticians want repeats and a significance test; Taguchi-style engineers aim at settings that are robust to noise; many practitioners start with a small screening run and add points later.\n\nTypical failures: levels too close together to see anything, and runs done in a convenient order instead of a random one.",
          ],
          example: {
            kind: "faded",
            text: "A 2×2 experiment on a moulding machine, defect rate per run of 500 parts.\n\nLow temperature, low pressure: 8%. High temperature, low pressure: 9%. Low temperature, high pressure: 7%. High temperature, high pressure: 2%.\n\nLast month the engineer tried one factor at a time, starting from low/low, and concluded: “higher temperature makes it worse, higher pressure helps a little, so best is 7%.”",
            ask: "What do you conclude from the 2×2?",
            reveal: "Main effect of temperature: average at high (9 and 2) is 5.5%, at low (8 and 7) is 7.5%, so −2 points. Main effect of pressure: high (7 and 2) is 4.5%, low (8 and 9) is 8.5%, so −4 points.\n\nBut temperature behaves differently per pressure level: at low pressure it adds 1 point, at high pressure it removes 5. That is a strong interaction.\n\nOne-factor-at-a-time never tested high/high and missed the 2% corner. Next: repeat high/high and the neighbouring runs, in random order, to confirm 2% is real and not one lucky run.",
          },
          why: [
            "Someone who knows the machine tries what they expect, one knob at a time, and so never sees the combinations nobody expected. A small planned run finds them quickly.",
          ],
          simpler: [
            "Think of a suitcase lock with several dials. Turning a dial at a time while the others stay put only works if every dial counts on its own. A code needs all the dials in the right place together.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Don’t tweak one knob at a time, run a small factorial. And randomise it, the machine drifts in the first hour.”",
      recall: [
        {
          q: "An engineer tests two settings of a machine, each at low and high, in all combinations. That makes four trials. Now he wants to add a third setting. How many trials will there be?",
          options: [
            "Five: there is one more trial for the new setting",
            "Four: the new setting can go along in the same trials",
            "Six: you do half of the trials one more time",
            "Eight: you do the old trials at low and at high",
          ],
          answer: "Eight: you do the old trials at low and at high",
          why: "He has to do the four combinations with the new setting at low, and once more with it at high. So with each added setting the number doubles: four, eight, sixteen. That is why you choose beforehand which settings matter. This set-up is called full factorial.",
        },
        {
          q: "A trial measures how strong a glued joint is. Temperature and pressure are each set to low or high, so there are four combinations. How do you work out what the temperature does on average?",
          hint: 'You want to know what temperature does, apart from pressure. Which measurements do you compare, and how many do you use?',
          options: [
            "Average of the two hot joints minus that of the two cold ones",
            "The strongest of the four joints minus the weakest of the four",
            "Average of the four joints minus the strength that you want",
            "Compare the two joints at low pressure and leave out the rest",
          ],
          answer: "Average of the two hot joints minus that of the two cold ones",
          why: "Hot has low pressure once and high pressure once, and so does cold. So pressure counts equally on both sides; what is left comes from the temperature. That way you use all four measurements. This is called the main effect.",
        },
        {
          q: "At low pressure a press makes fewer errors if you set it hotter. At high pressure it makes more errors if you set it hotter. What can you conclude from that?",
          options: [
            "That you may add the two effects together",
            "That low pressure with a lot of heat is the best setting",
            "That the effect of heat depends on the pressure",
            "That the pressure has more influence than the heat",
          ],
          answer: "That the effect of heat depends on the pressure",
          why: "There is no single best temperature: you first have to know how high the pressure is. This is called an interaction, and you find it when you vary both settings together. Low pressure with a lot of heat may be the best setting, but perhaps high pressure with little heat does even better. That is not stated here.",
        },
        {
          q: "An engineer tests three settings of a machine, each a few times. He wants to do all the low runs first, then middle, then high. A colleague says: mix them up. Why?",
          options: [
            "Then you have to change the machine over less often",
            "Otherwise the warming up of the machine sneaks in",
            "The software cannot cope with a fixed order",
            "Then you need fewer runs on the machine",
          ],
          answer: "Otherwise the warming up of the machine sneaks in",
          why: "The machine gets warmer during the day and the tools wear. If you do “high” last, you do not know whether the difference comes from the setting or from the time. Mixing the runs spreads that influence over the settings. That is called randomising.",
        },
        {
          q: "A machine has six settings. An engineer wants to know which one causes the scrap, and changes a few at once in each trial. What is sensible? Select all that apply.",
          kind: "all",
          options: [
            "Pick settings that are nearly the same, so it is safe",
            "Repeat a trial: how much does the result vary by itself?",
            "Do the trials in the order that takes the least work",
            "Pick settings that are far apart, but safe",
            "Start with a well-chosen part of the combinations",
          ],
          answers: [
            "Repeat a trial: how much does the result vary by itself?",
            "Pick settings that are far apart, but safe",
            "Start with a well-chosen part of the combinations",
          ],
          why: "If the settings are close together, normal variation hides the difference. You learn how large that variation is by repeating. A well-chosen part of the combinations is often enough. The easiest order is risky: the warming up of the machine then counts too.",
        },
        {
          q: "An engineer is looking for the best setting of an oven. He explains his trial with four technical terms. What does he mean by each term?",
          kind: "match",
          pairs: [
            ["Level", "A setting you test, such as 180 or 200 degrees"],
            ["Response", "What you measure afterwards, such as the number of bad parts"],
            ["One factor at a time", "You change one setting and leave the rest as they are"],
            ["Fractional design", "You test a part of the possible combinations"],
          ],
          why: "“Fractional” means: a part of the whole. Seven settings at low and high give 128 combinations, but eight well-chosen runs often show which ones matter. Changing one at a time is simple, but you miss what settings do together.",
        },
      ],
      situation: {
        scene: "You’re at an adhesive bonding line, where parts are glued together. The process engineer has spent three weeks testing glue amount, cure time and cure temperature one at a time, and bond strength is still unstable.",
        ask: "What do you suggest?",
        model: "Could we run a 2-level factorial on the three factors instead: 8 runs, repeated once, in random order? That shows each main effect and any interaction, for example cure temperature only helping with longer cure time. Before we start: how much does bond strength vary between repeats at the same settings? Otherwise we can’t tell an effect from noise.",
        rubric: [
          "Proposes a small factorial with the right number of runs",
          "Mentions randomising and repeating runs",
          "Asks about the noise between repeats before judging effects",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds what an interaction is, using a 2×2 example.",
      terms: [
        {
          term: "Factor",
          def: "A setting you change in an experiment, such as temperature or pressure.",
        },
        {
          term: "Level",
          def: "A value at which you test a factor, such as low and high. Elsewhere also a layer in the organisation.",
        },
        {
          term: "Response",
          def: "What you measure in each run, such as defect rate or strength. Elsewhere also an answer or a reaction.",
        },
        {
          term: "Main effect",
          def: "Average response at a factor’s high level minus the average at its low level.",
        },
        {
          term: "Interaction",
          def: "When the effect of one factor depends on the level of another.",
        },
        {
          term: "OFAT",
          def: "One factor at a time: changing settings one by one, which misses interactions.",
        },
      ],
    },
    {
      id: "eng.improve.pdca",
      gist: "PDCA is improving as an experiment: plan a countermeasure with a prediction, do it small, check against the prediction, then standardise or adjust.",
      title: "PDCA: improving as an experiment",
      pre: [
        {
          q: "A team changes a setting and writes in its plan: “Expected result: better.” What is missing?",
          options: [
            "A prediction you can check: how much better, by when",
            "The signature of the plant manager at the bottom of the plan",
            "A budget line for the cost of the change",
            "A second countermeasure in case the first one fails",
          ],
          answer: "A prediction you can check: how much better, by when",
          why: "Without a concrete prediction you can’t compare the result with anything, so you learn nothing from it.",
        },
      ],
      parts: [
        {
          id: "cycle",
          title: "The cycle and the prediction",
          teach: [
            "PDCA stands for Plan, Do, Check, Act: the cycle behind every improvement in Lean. Plan: understand the problem and its cause, choose a countermeasure and predict the result. Do: try it, on a small scale. Check: compare the result with the prediction. Act: standardise what worked, or adjust and go round again.\n\nIt goes back to Walter Shewhart’s cycle (1939). W. Edwards Deming taught it in Japan from 1950, and Japanese managers turned it into PDCA.",
            "Deming later preferred PDSA: Plan, Do, Study, Act. “Check” sounds like inspecting; “study” means learning from the gap between what you expected and what happened.\n\nThat is why the prediction is the heart of the cycle. Write it as a hypothesis, a testable “if... then... because...”: “If we check coolant concentration daily, rust spots drop below 1% within two weeks, because the concentration no longer falls below 5%.” Many practitioners say Plan deserves the most time of the four.",
          ],
          why: [
            "Improvement that is never tried and checked is a guess dressed up as a plan. The four steps turn every change into an experiment with a result you can compare.",
            "Without a prediction, any result can be explained afterwards. A written if-then-because makes the gap between expectation and outcome visible, and that gap is what teaches.",
          ],
          simpler: [
            "Think of tuning a guitar. You decide how far to turn the peg, turn it a little, listen to the result, compare it with the note you wanted, and then keep it or adjust.",
            "Think of writing down your score guess before the match kicks off. Afterwards the gap between your guess and the result shows what you misjudged. Without the written guess you would say you knew it all along.",
          ],
          model: { id: "eng.improve.pdca.cycle", after: 1 },
          ask: ["r1", "r3"],
        },
        {
          id: "trial",
          title: "Doing it small, checking honestly",
          teach: [
            "Do it small: one machine, one shift, a few days. A trial, a small-scale test of a change, is cheap to undo and quick to read.\n\nCheck honestly. If the result matches the prediction, your understanding of the cause was probably right. If not, something in your picture was wrong, and that is information, not failure. Before you judge, know the normal variation: how far the result wanders from day to day without any change.",
          ],
          why: [
            "A small trial limits the damage if the idea is wrong and gives a quick answer, so more cycles fit in the same time. Honest checking turns a surprise into the next hypothesis.",
          ],
          simpler: [
            "Think of testing the water with your toe before you dive in. Little is lost if it is cold, the answer comes immediately, and you can try a different spot straight away.",
          ],
          ask: ["r2", "r0"],
        },
        {
          id: "act",
          title: "Act: deciding what comes next",
          teach: [
            "Act is not “take action”. It means: decide what to do with what you learned. If it worked, standardise it, so it becomes the new way of working, and share it with similar lines (Toyota people call spreading a standard to other lines yokoten). If it didn’t, go back to Plan with what you now know.\n\nThen the next cycle starts. Improvement is many turns of the wheel, not one big project.",
          ],
          why: [
            "What is learned but not turned into a new standard fades again. Acting on the result, by standardising or by going back to Plan, makes the next turn start higher.",
          ],
          simpler: [
            "Think of a path that walkers have worn across the grass. When enough people use it, the park lays paving on it so it stays. The paving is the standard, and the next improvement starts from the paved path.",
          ],
          ask: ["r4"],
        },
        {
          id: "practice",
          title: "Practice: Plan, Do, Do, Do",
          teach: [
            "What you see in practice: Plan, Do, Do, Do. A change is made, the next fire comes, and nobody checks. Or Check happens, but against no prediction, so every result looks like success.\n\nExperts argue about cycle size: a large A3 cycle over months, or many small experiments a week, as in Toyota Kata (Mike Rother, 2009), a routine built on small experiments. Most plants need both. A sharp question: “What did you expect to happen, and what actually happened?”",
          ],
          example: {
            kind: "worked",
            text: "A CNC machining shop sees rust spots on 3% of steel parts. The coolant, the oil-water mix that cools the cutting, is topped up by eye.\n\nPlan: the operators measure for a week and find the concentration falls from 7% to under 5% by Friday; below 5% it no longer protects. Countermeasure: a daily check with a refractometer, a small instrument that reads the concentration, and a top-up table. Prediction: rust spots below 1% within two weeks.\n\nDo: one machine, two weeks.\n\nCheck: concentration stays between 6% and 8%; rust spots 0.8%. The prediction held.\n\nAct: the check joins the daily start-up list on all six machines, and the team writes down what it learned for the other shop.",
          },
          why: [
            "A change that nobody checks teaches nothing, and a check against no prediction makes every result look like success. Both leave the team no wiser than before.",
          ],
          simpler: [
            "Think of a thermostat that is turned without anyone reading the room temperature. The knob moved and the house feels different, but nobody knows whether the new setting is what made the difference.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “We tried it and it seemed better. What did you expect, and how much better?”",
      recall: [
        {
          q: "In two weeks a team can run one big trial, or a few small trials of a day each. What is the main benefit of the small trials?",
          hint: 'Compare what you have learned after two weeks in both cases, above all if your first idea is wrong.',
          options: [
            "You need not write down what you expect",
            "You learn more often, and a miss is easy to undo",
            "You get a more precise answer than from a big trial",
            "You need not check afterwards whether it worked",
          ],
          answer: "You learn more often, and a miss is easy to undo",
          why: "If your first idea is wrong, you know after a day instead of after two weeks. So in the same time you can try something better a few more times. With a small trial too, you write down beforehand what you expect and check whether it came true.",
        },
        {
          q: "A team wants to run a machine hotter to get less scrap, and does a trial first. What must it write down beforehand to learn something from it?",
          options: [
            "Who will be thanked after the trial",
            "The final work instruction for the machine",
            "The date of the next check by the auditor",
            "What result it expects, with a number",
          ],
          answer: "What result it expects, with a number",
          why: "Without an expectation, any result looks good enough. If you write “from 6% to 3%” and it turns out to be 5%, you know that something else plays a part. A final instruction only comes once it proves to work.",
        },
        {
          q: "The result of a trial doesn’t match the prediction. What does that tell you?",
          options: [
            "The trial failed and should not be repeated",
            "Your picture of the cause was incomplete",
            "The measurement must be wrong, so run it again",
            "The prediction was too ambitious for this team",
          ],
          answer: "Your picture of the cause was incomplete",
          why: "A surprise shows where your understanding was wrong. That is what the next cycle builds on.",
        },
        {
          q: "A team improves in four steps: plan, do, check, act. The quality thinker Deming preferred to call the third step “study”. Why?",
          hint: 'Compare the two words. What do you ask yourself when you study something?',
          options: [
            "That is what the step is called in Toyota’s plants",
            "It adds an extra step for training people",
            "It is about learning something, not ticking it off",
            "The word “check” was protected in America",
          ],
          answer: "It is about learning something, not ticking it off",
          why: "With a check you ask: did it work or not? When you study, you also ask why it went differently from what you expected, and that gives you the next improvement. So with him PDCA becomes PDSA, with the S of study.",
        },
        {
          q: "A team expected a new setting to halve the scrap. After a trial it has hardly fallen. What are good next steps? Select all that apply.",
          kind: "all",
          options: [
            "Bring in the setting anyway, as it was a lot of work",
            "Make a new plan with what you know now",
            "Call the trial a failure and let the problem rest",
            "Adjust the setting and try it once more",
            "Find out what was wrong in your idea of the cause",
          ],
          answers: [
            "Make a new plan with what you know now",
            "Adjust the setting and try it once more",
            "Find out what was wrong in your idea of the cause",
          ],
          why: "A trial that turns out differently teaches you something: the cause is not quite what you thought. With that knowledge you make a better plan and try again. Bring it in anyway and you are stuck with something that does not work. In the PDCA cycle this is Act, adjusting.",
        },
        {
          q: "PDCA stands for plan, do, check and act. Three teams use it to try out an improvement and each makes a different mistake. Which mistake goes with what they do?",
          kind: "match",
          pairs: [
            ["Change after change goes in and nobody looks at the result", "Skipping Check"],
            [
              "The plan says only “expect better”, so every result looks like success",
              "A prediction that always comes true",
            ],
            ["The trial runs on all lines for a month", "Not small enough to read or undo"],
          ],
          why: "If you do not look at the result, you do not know what helped. “Better” cannot be checked: name a number. And a trial on all the lines is costly if the idea disappoints; one line and a few days is often enough.",
        },
      ],
      situation: {
        scene: "You’re at a plant making hydraulic hoses. A process engineer tells you proudly: “We changed the crimp tooling, the tool that squeezes the metal sleeve onto the hose, last month and leaks went down.” There was no plan written beforehand; the leak data is on a chart, and two other changes were made that month.",
        ask: "What do you ask?",
        model: "Nice result. What did you expect the new tooling to do, and by how much? What else changed in the same month, and can we see the leak data per week, before and after, on one chart? If the drop is real and we can link it to the tooling, let’s write it down as the new standard and check the other crimping machines. Next time, shall we write the prediction down before the trial?",
        rubric: [
          "Asks what was predicted before the change",
          "Raises the other changes and asks for data before and after",
          "Closes with standardising and with predicting next time",
        ],
      },
      sayIt: "Explain to a team leader in 60 seconds what PDCA is and why the prediction matters most.",
      terms: [
        {
          term: "PDCA",
          def: "Plan, Do, Check, Act: the cycle of planning a change with a prediction, trying it, comparing and deciding.",
        },
        {
          term: "PDSA",
          def: "Plan, Do, Study, Act: Deming’s name for the cycle, stressing learning from the result.",
        },
        {
          term: "Hypothesis",
          def: "A testable “if... then... because...” statement about what a change will do.",
        },
        {
          term: "Trial",
          def: "A small-scale test of a change, on one machine or shift, that is cheap to undo.",
        },
      ],
    },
    {
      id: "eng.improve.a3",
      gist: "An A3 tells the problem-solving story on one sheet: understanding on the left, countermeasures and follow-up on the right, each box following from the last.",
      title: "The A3 report",
      pre: [
        {
          q: "A team is working out a problem on one sheet. On the right is a plan with names and dates. On the left, under “how are things now?”, it says: “Performance is poor.” What is the main objection?",
          options: [
            "The team is too negative, and that does not motivate",
            "The plan is too big for one sheet about a problem",
            "The situation on the left does not say who wrote it",
            "Nobody can see whether the plan fits the problem",
          ],
          answer: "Nobody can see whether the plan fits the problem",
          why: "What is poor, by how much and where? As long as that is missing, the plan rests on an opinion. The team may be working hard on something that does not touch the problem. The tone or a name does not change that. On such a sheet, an A3, each box follows from the one before.",
        },
      ],
      parts: [
        {
          id: "sheet",
          title: "The sheet and the left side",
          teach: [
            "An A3 report is Toyota’s way of telling a problem-solving story on one sheet of A3 paper (297 by 420 mm). John Shook describes it in Managing to Learn (Lean Enterprise Institute, 2008).\n\nThe left side holds background, current condition, target and analysis: understanding the problem, the heart of Plan in PDCA. The right side holds countermeasures and the plan (the rest of Plan), and the follow-up, where Check and Act happen. There is no official layout; the logic matters, not the template.",
            "The left side. Background: why this problem matters to the business. Current condition: how the process works now, as a sketch or chart from the floor, with numbers and the point of cause, where the problem first occurs. The target: what, how much, by when, written as a result, not as an action.\n\nAnalysis: the root cause, shown with the simplest tool that makes cause and effect clear, often a 5 whys or a fishbone.",
          ],
          why: [
            "Putting the whole story on one sheet forces the writer to see how the parts connect. Understanding on the left and action on the right follows the Plan-Do-Check-Act cycle.",
            "Each box on the left answers the question the next box needs: why it matters, how it is now, what you want and what causes the gap. Without them the countermeasure rests on opinion.",
          ],
          simpler: [
            "Think of a boarding pass. On the left is where you depart and when, on the right where you are going and which seat you get. Everything you need sits on that card.",
            "Think of the plan for a mountain hike: why you go, where you stand now, which summit you want to reach by sunset and what blocks the path. Only then do you choose a route.",
          ],
          model: { id: "eng.improve.a3.sheet", after: 1 },
          ask: ["r1", "r4"],
        },
        {
          id: "right",
          title: "Right side and reading order",
          teach: [
            "The right side. Countermeasures: each one linked to a root cause on the left. Plan: who does what, by when. Follow-up: how you will check the result against the prediction, and what comes next, such as standardising and sharing.\n\nRead an A3 from top left to bottom right: each box should follow from the one before. If a countermeasure fixes something the analysis never found, the story breaks.",
          ],
          why: [
            "Linking each countermeasure to a root cause shows whether it addresses what was found. Reading from top left to bottom right exposes any step that does not follow from the one before.",
          ],
          simpler: [
            "Think of a bridge built out from the banks of a river. The parts must meet in the middle. If the part from the right bank points to a different spot than the part from the left bank, the bridge never connects.",
          ],
          ask: ["r0"],
        },
        {
          id: "owner",
          title: "The owner and nemawashi",
          teach: [
            "One page forces choices: a chart instead of a paragraph, the three facts that matter instead of all twenty. Each box should be readable in seconds.\n\nThe A3 owner, the one person responsible for the problem, writes it, often in pencil, because it changes as they learn. They talk it through with everyone affected before any decision: nemawashi, Japanese for preparing the ground.",
          ],
          why: [
            "One page leaves no room for padding, so the writer has to decide which facts matter. Talking it through before deciding means those affected helped shape it and will back it.",
          ],
          simpler: [
            "Think of a gardener who digs around a young tree and cuts the roots in good time before moving it. Prepared in advance, the tree takes hold in the new soil. A decision prepared with those affected takes hold the same way.",
          ],
          ask: ["r2", "r3"],
        },
        {
          id: "practice",
          title: "In practice: the A3 afterwards",
          teach: [
            "What you see in practice: an A3 written after the work, as a report for the wall. Or a software template with twelve boxes, filled in to complete the form.\n\nExperts argue about templates: they help beginners, but they tempt people to fill boxes instead of thinking. Shook’s point is that the A3 is a way to think and to talk, not a form. A sharp question: “Which root cause does this countermeasure address?”",
          ],
          example: {
            kind: "worked",
            text: "A sheet-metal plant. Press line 3 stops on misfeeds: the strip of steel doesn’t move into the die correctly. The team leader writes her first A3.\n\nBackground: press 3 is the bottleneck for the biggest customer. Current condition: 14 misfeed stops per shift, 9 minutes each, so 126 minutes per shift; all on coils (rolls of steel strip) from one supplier, worst at the end of each coil. Target: under 4 stops per shift by 30 June.\n\nHer analysis of the misfeeds on press 3, 5 whys: the strip slips in the feeder, because its oil film varies; the oil varies because the coil end is drier; the feeder rollers were set for an oiled strip.\n\nCountermeasure: a feeder roller pressure for dry strip, plus a check of the oil film at coil change. Plan: maintenance by 10 June. Follow-up: count stops for two weeks; predicted under 4 per shift.",
            split: "Her analysis of the misfeeds on press 3, 5 whys:",
          },
          why: [
            "An A3 written after the work records a story that is already decided, so nobody thinks while writing it. A template invites filling in boxes, while the thinking is the point.",
          ],
          simpler: [
            "Think of a travel diary. Notes made during the trip show what you doubted and decided as you went. A diary written at home afterwards is tidy, but the thinking behind the choices is gone.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Your countermeasure is fine, but I can’t find its cause on the left side.”",
      recall: [
        {
          q: "On one sheet a team wrote what it is going to change and what that should bring. The last box is called “follow-up”. What belongs in it?",
          options: [
            "Which measures the team tried on the line earlier",
            "How you check whether it works, and what you do next",
            "Who has read and approved the sheet",
            "What the search for the cause has cost the team so far",
          ],
          answer: "How you check whether it works, and what you do next",
          why: "Without this box nobody checks whether the result matches the expectation. If it worked, you make the new way of working the standard and share it with other teams. If not, you keep looking. Such a sheet is called an A3.",
        },
        {
          q: "Improving goes in four steps: plan, do, check, adjust. On the left of a sheet it says why the problem matters, how things are now, what you want and what the cause is. Which step does that belong to?",
          options: [
            "Plan: understand first, and only then change something",
            "Do: try out the change on the floor",
            "Check: see whether the change helped",
            "Adjust: make the new way of working the standard",
          ],
          answer: "Plan: understand first, and only then change something",
          why: "On the left you understand the problem; nothing has changed on the floor yet. On the right comes what you are going to do and how you check whether it helped. The four steps are called PDCA: Plan, Do, Check, Act. The sheet is called an A3.",
        },
        {
          q: "A team leader has a problem on her line. There will be one sheet with the facts, the cause and the plan. Who do you ask to write it?",
          options: [
            "A consultant, who does it quickly and well",
            "The quality department, so that the problem sheets look alike",
            "Plant management, once the cause has been found",
            "She herself, with help from those affected by it",
          ],
          answer: "She herself, with help from those affected by it",
          why: "By writing it herself she notices where her reasoning still has a gap, and it stays her plan. A consultant may be done sooner, but then she learns little from it. That person had better ask questions. Such a sheet is called an A3.",
        },
        {
          q: "A plan affects three departments. Before the meeting you visit each department, hear their objections and adjust the plan. What do you gain by that?",
          hint: 'When do you hear the objections now, and when would you have heard them otherwise?',
          options: [
            "The departments then agree with the whole of the plan",
            "The plan is then so good that a trial is not needed",
            "The decision comes faster, as nobody gets a surprise",
            "The meeting can be dropped, as people know the plan",
          ],
          answer: "The decision comes faster, as nobody gets a surprise",
          why: "Objections come up while you can still change the plan. The departments do not have to agree with everything, and the decision is still made in the meeting. But you will hear no new objections there. The Japanese name is nemawashi: loosening the soil around the roots of a tree before you move it.",
        },
        {
          q: "Too many parts from a plant are defective. A team works this out on one sheet. Which sentence belongs in which box?",
          kind: "match",
          pairs: [
            ["Background", "“Customers complain and threaten to leave.”"],
            ["Current condition", "“Now 6% of the parts are defective, mostly on line 2.”"],
            ["Target", "“In June at most 3% of the parts are defective.”"],
            ["Analysis", "“The parts shift because a clamp has worn out.”"],
          ],
          why: "You read from top to bottom: why this matters, how things stand now, where you want to go and what is keeping you from it. The target is a result with a date, not an action. Such a sheet is called an A3; these boxes are on the left.",
        },
        {
          q: "A sheet with facts, cause and plan is meant to help a team think about a problem. How do you notice that it has become a compulsory form? Select all that apply.",
          kind: "all",
          options: [
            "You see how one box follows from another",
            "It was written when the work was already finished",
            "The writer first talked to those affected by it",
            "Twelve boxes are filled because the template asks for it",
            "The plan tackles something that is not among the causes",
          ],
          answers: [
            "It was written when the work was already finished",
            "Twelve boxes are filled because the template asks for it",
            "The plan tackles something that is not among the causes",
          ],
          why: "The sheet is meant for thinking along the way. Write it afterwards, or fill a box because it is there, and it no longer changes your choices. And if the plan does not fit the cause, nobody has thought it through. Such a sheet is called an A3.",
        },
      ],
      situation: {
        scene: "You’re at a plant making electric motors. A process engineer shows you their A3 on winding faults. The current condition is a paragraph of text, the analysis box says “see fishbone (attached)”, and there are seven countermeasures, none linked to a cause.",
        ask: "What feedback do you give?",
        model: "Good that it’s on one page. Can you show the current condition as a chart or sketch from the floor, with numbers: how many faults, where, since when? Which candidate on the fishbone did the facts confirm? Put that root cause in the analysis box. Then link each countermeasure to it; the ones that don’t address a confirmed cause can wait. Which one would you try first, and what do you expect?",
        rubric: [
          "Asks for facts and a picture in the current condition",
          "Asks which cause the analysis actually confirmed",
          "Asks for each countermeasure to be linked to a cause, and a prediction",
        ],
      },
      sayIt: "Explain to a team leader in 60 seconds how an A3 tells a story from left to right.",
      terms: [
        {
          term: "A3 report",
          def: "A problem-solving story on one A3 sheet: background, current condition, target and analysis on the left; countermeasures, plan and follow-up on the right.",
        },
        {
          term: "Current condition",
          def: "How the process works now, shown with facts and numbers from the floor.",
        },
        {
          term: "Target",
          def: "The result to reach: what, how much and by when, written as a result rather than an action.",
        },
        {
          term: "A3 owner",
          def: "The one person responsible for the problem, who writes and revises the A3.",
        },
        {
          term: "Nemawashi",
          def: "Talking a proposal through with everyone affected before the decision is made.",
        },
      ],
    },
    {
      id: "eng.improve.8d",
      gist: "In an 8D, containment only buys time; the root cause has an occurrence cause and an escape cause, and the fix must be lasting.",
      title: "8D: contain, find the cause, fix it for good",
      pre: [
        {
          q: "A customer finds cracked brackets. The supplier sorts all stock at 100% (checks every single part) and ships only good parts. Is the problem solved?",
          options: [
            "Yes, the customer now gets good parts, so the job is done",
            "Yes, as long as the sorting is documented and signed off",
            "No, the customer is protected but the cause remains",
            "No, because sorting is not allowed under automotive rules",
          ],
          answer: "No, the customer is protected but the cause remains",
          why: "Sorting is containment: it stops bad parts reaching the customer, but the process keeps making them.",
        },
      ],
      parts: [
        {
          id: "steps",
          title: "The eight disciplines and containment",
          teach: [
            "The 8D, for eight disciplines, is the standard problem-solving report in automotive (car makers and their suppliers) and much of industry. Ford made it standard in the late 1980s.\n\nD1 build the team. D2 describe the problem in numbers. D3 contain it. D4 find the root cause. D5 choose and prove the permanent action. D6 implement and validate it. D7 prevent recurrence. D8 close and thank the team.\n\nMany versions add D0: decide whether an 8D is needed and take emergency action.",
            "Containment (D3) protects the customer while you search. Quarantine stock (block it so nobody uses or ships it) at your plant, in transit and at the customer, sort it, and mark the first clean shipment. Customers often expect it within 24 hours (a common rule, not a law).\n\nIt is expensive and leaky: people sorting by eye miss some defects, often 10–20% as a rule of thumb. Containment buys time. It is never the fix, and a team that stops after D3 will see the problem again.",
          ],
          why: [
            "A fixed sequence stops a team from jumping to a fix before the problem is described and the cause is proven. Each step leaves a result the customer can check.",
            "While the cause is unknown, bad parts keep flowing. Containment protects the customer in the meantime, but because people miss defects and the cause stays, it only buys time.",
          ],
          simpler: [
            "Think of a hospital emergency room. The patient is stabilised, the problem is described, the cause is diagnosed, the treatment is chosen, and only after that does the patient go home. Skipping a step puts the patient at risk.",
            "Think of a lifeguard. The swimmer is pulled out of the water straight away, which protects them. It does not explain why they got into trouble, and without that the same thing happens on the next swim.",
          ],
          model: { id: "eng.improve.8d.steps", after: 1 },
          ask: ["r4", "r3", "r0"],
        },
        {
          id: "rootcause",
          title: "Two legs of the root cause",
          teach: [
            "A real root cause (D4), the cause that, once removed, stops the problem, has two legs. The occurrence cause: why the process made the bad part. The escape cause: why your checks let it through. Both need evidence, not opinion.\n\n“Operator error” is not a root cause; it only moves the question to why the process allowed the error, and why nothing caught it.\n\nThe A3 tells the same story for problems inside the plant.",
          ],
          why: [
            "Two things must go wrong for a defect to reach a customer: the process makes it and the checks miss it. Fixing only one leaves the other open, so both need proof.",
          ],
          simpler: [
            "Think of a break-in. The questions are how the burglar got in through the window and why the alarm stayed silent. Fixing the window and ignoring the alarm leaves the next break-in unnoticed.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "permanent",
          title: "The permanent action and D7",
          teach: [
            "The permanent action (D5–D6) removes or blocks the cause. D7 updates the FMEA (the table of what can go wrong and how it is prevented), the control plan (the list of which checks run where, how often) and the work instructions, and checks sister processes.\n\nThe question that exposes a weak 8D: “If we did nothing else, what would stop this happening again tomorrow?” If the answer is “people will be more careful”, the 8D is not done.",
          ],
          why: [
            "A cause removed in one place but left in the documents returns with the next shift change or new machine. Updating the FMEA and control plan makes the fix stick.",
          ],
          simpler: [
            "Think of a bicycle tyre that keeps going flat. Patching the hole holds for a while. It only stays fixed when you find the thorn still stuck in the tyre, pull it out and write down where it came from.",
          ],
          ask: ["r5"],
        },
        {
          id: "practice",
          title: "In practice: fast or true",
          teach: [
            "What you see in practice: a D3 within a day, then weeks of silence, and a D4 that says “operator error” or “training”. Customers often set a deadline for D4 and D5, such as ten working days; a quick report gets accepted more easily than a true one.\n\nExperts argue about who writes the 8D: the quality department alone writes fast and learns little; a team with the operator and the setter (who sets up the machine) takes longer but finds the cause.",
          ],
          example: {
            kind: "faded",
            text: "A tier-2 supplier (a supplier to a supplier of the car maker) ships plastic housings with short shots (parts where the plastic did not fill the mould completely) to a car-parts customer.\n\nD3: 100% visual sort of 9,000 parts, 140 rejects found. D4 in the draft 8D reads “operator did not check the parts”. D5 reads “operator retrained, extra visual check added”. The quality manager wants to send it to the customer today.",
            ask: "What would you do next?",
            reveal: "Push back before it goes out. “Operator did not check” is the escape side, and only half: why was a visual check the only barrier?\n\nThe occurrence cause is missing: why did the mould make short shots? Ask for data per cavity (each mould hollow) and over time: shot size (plastic injected per cycle), injection pressure, melt temperature, material drying and blocked vents (tiny air outlets).\n\nThe permanent action should prevent short shots (for example a process window: fixed limits with alarms) and detect them automatically (a mould pressure sensor or part-weight check), not rely on more watching. Then update the PFMEA (FMEA of the process steps) and control plan, and check other moulds running the same material.",
          },
          why: [
            "A fast but shallow report gets accepted, so the team feels no push to dig deeper. The people closest to the process, such as the operator and the setter, know where the cause can hide.",
          ],
          simpler: [
            "Think of an investigation into the mess at a school. The head can write a neat report from the office, but the cleaners and pupils who were there know where it went wrong.",
          ],
          ask: ["r6"],
        },
      ],
      said: "What engineers say: “D3 is in place, the customer is clean. But we haven’t got a D4 yet, we’ve only got a theory.”",
      recall: [
        {
          q: "A customer received defective parts. The supplier now has someone look over a whole batch by eye and take out the bad parts. How many bad parts will probably still slip through?",
          options: [
            "A small share, often some 10 to 20%",
            "Nothing, since the whole batch was looked at",
            "Most of them, since you cannot see defects by eye",
            "Half of them, since spotting a bad part is a guess",
          ],
          answer: "A small share, often some 10 to 20%",
          why: "Anyone who looks at the same parts for a long time gets tired and overlooks a few. Often that is 10 to 20% of the bad parts, as a rule of thumb. That is why sorting is a temporary protection for the customer: the cause still has to go.",
        },
        {
          q: "A bad part ended up at the customer. A team is looking for the root cause. When is it really finished with that?",
          options: [
            "When the team agrees on the most likely cause",
            "When the operator has signed for the new training",
            "When it is proven why it failed and slipped through",
            "When the customer sends no more complaints about it",
          ],
          answer: "When it is proven why it failed and slipped through",
          why: "Two things went wrong: the part was made badly, and the check let it through. Solve only one and it can happen again. And proof counts for more than agreeing with each other. In an 8D, a way to handle complaints in eight steps, this is step D4.",
        },
        {
          q: "In an 8D report a team shows how it solves a customer complaint. A draft names “operator error” as the root cause. What is the strongest follow-up question?",
          options: [
            "Which operator was it, and how long have they worked here?",
            "Has the operator been retrained and signed the instruction?",
            "Has the operator received a warning before for the same mistake?",
            "Why did the process allow it, and why was it not caught?",
          ],
          answer: "Why did the process allow it, and why was it not caught?",
          why: "Everyone makes a mistake sometimes. Retrain or replace the operator and the next one can make the same mistake. So look for what in the process made the error possible, and why no check found it. That is something you can change.",
        },
        {
          q: "A customer received bad parts. Since then you check every part by hand and take out the bad ones. The customer wants you to keep doing that. Why does that not solve the problem?",
          options: [
            "The customer then has to check the parts as well",
            "You always miss a few, and the cause is still there",
            "It is not solved until the customer is happy again",
            "There must first be a report the customer approves",
          ],
          answer: "You always miss a few, and the cause is still there",
          why: "You take out bad parts, but the process keeps making them. And people who check by eye never see everything. So now and then one slips through to the customer, however happy he is now. Checking is a good first step, until the cause is gone.",
        },
        {
          q: "A customer reports that lids sit crooked on your jars. You handle it with an 8D, a fixed series of steps. Put what happens in the right order.",
          kind: "order",
          items: [
            "Establish that it is 60 jars, all of them from line 2",
            "Block all jars from line 2, at the customer too",
            "Discover that a worn gripper puts the lid on crooked",
            "Choose a new type of gripper and prove that it works",
            "Have that type fitted on the other lines as well",
          ],
          why: "First you want to know how big it is and which jars it concerns. Then you protect the customer, because finding the cause takes time. You only choose another gripper once you know the old one did it. The other lines follow when the solution is proven.",
        },
        {
          q: "A customer received bad parts. The cause in the process has been found and removed. How do you make sure such a thing does not happen again? Select all that apply.",
          kind: "all",
          options: [
            "Retrain the operator who made the error",
            "Update the risk list of the process",
            "Update the control plan",
            "Sort the parts by eye once more from now on",
            "Update the work instructions",
            "See whether similar processes carry the same risk",
          ],
          answers: [
            "Update the risk list of the process",
            "Update the control plan",
            "Update the work instructions",
            "See whether similar processes carry the same risk",
          ],
          why: "You record what you learned, so that it also holds for whoever works here later, and you look at where else it can go wrong. Sorting catches defects, but does not prevent them. Training the operator helps little if the process allowed the error. In an 8D this is step D7.",
        },
        {
          q: "After a complaint an 8D is needed, a report on cause and actions in eight steps. The plant really wants to find the cause. Who writes it?",
          options: [
            "The quality department alone, because it is fastest",
            "A team with the operator and the setter, even if it takes longer",
            "The sales contact of the customer, who knows the complaint best",
            "The plant manager, because they sign it in the end",
          ],
          answer: "A team with the operator and the setter, even if it takes longer",
          why: "The people who run and set up the machine know where the cause can hide, so a team with them takes longer but finds it.",
        },
      ],
      situation: {
        scene: "You’re at a metal stamping client (a plant that presses sheet metal into shape with dies, hard steel tools) for the weekly 8D review. A customer complaint about burrs, sharp raised edges, on a bracket shows D4 “die wear” and D5 “extra visual check at packing”. The quality engineer wants to close it.",
        ask: "What do you ask?",
        model: "What evidence do we have that die wear causes these burrs: do burr height and the number of press strokes since the last sharpening line up? And why did die wear go unnoticed: is there a sharpening interval or a burr check at the press? A check at packing is containment; the permanent action should be a sharpening interval based on stroke count, and a burr check at the press. Do the other dies on that press have the same risk?",
        rubric: [
          "Asks for evidence linking the stated cause to the defect",
          "Separates the occurrence cause from the escape cause",
          "Calls the packing check containment and asks for an action that removes the cause",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds why containment is not the fix, and what a finished D4 looks like.",
      terms: [
        {
          term: "8D",
          def: "Eight-step problem-solving report: team, description, containment, root cause, action, implementation and validation, prevention, closure.",
        },
        {
          term: "Containment",
          def: "Temporary action that protects the customer, such as quarantine and sorting, while the cause is found.",
        },
        {
          term: "Occurrence cause",
          def: "Why the process made the defect.",
        },
        {
          term: "Escape cause",
          def: "Why the checks did not catch the defect before it left.",
        },
        {
          term: "Permanent action",
          def: "The change that removes or blocks the root cause for good, unlike containment.",
        },
      ],
    },
    {
      id: "eng.improve.a3review",
      gist: "A mentor reviews an A3 box by box with questions and rewrites nothing; the owner learns to see the gaps themselves.",
      title: "Reviewing an A3: mentoring with questions",
      pre: [
        {
          q: "A team leader puts her problem, cause and plan on one sheet (an A3). She writes down a cause without evidence. You suspect a different one. There are still two weeks, and you want her to be able to do this herself later. What do you do?",
          options: [
            "Tell her which cause you suspect yourself",
            "Ask her how she can tell that this is it",
            "Give her a strong sheet by another team",
            "Help her rewrite the analysis together",
          ],
          answer: "Ask her how she can tell that this is it",
          why: "Your question makes her notice that the evidence is missing, and she goes to look on the floor. If you say which cause you suspect, she looks for evidence for your idea, and that can be wrong too. An example or rewriting together improves the sheet, but not her thinking. In a great hurry that is different.",
        },
      ],
      parts: [
        {
          id: "mentor",
          title: "The mentor and the boxes",
          teach: [
            "In Managing to Learn, Shook tells the story of a manager, Ken, coaching a young manager, Desi, through his A3. The A3 goes back and forth several times. Ken doesn’t rewrite it; he asks questions until Desi sees for himself what is missing.\n\nThat is the role of a mentor: someone more experienced who develops the A3 owner’s thinking through questions, without taking the problem over. At Toyota, solving the problem and developing the person count equally.",
            "Review it box by box. Is the background linked to a business goal? Does the current condition show facts from the floor and a point of cause, or opinions? Is the target a result, with a number and a date?\n\nDoes the analysis reach a cause that explains where the problem does and doesn’t occur (the is/is-not test)? Does each countermeasure address a confirmed cause? Does the follow-up say how the result will be checked against a prediction?",
          ],
          why: [
            "A reviewer who rewrites the A3 fixes this sheet and teaches nothing. Questions make the owner find the gap, and what you find yourself you remember and repeat.",
            "Each box has its own job, so each box has its own question. Reviewing box by box finds the place where the story first breaks, instead of arguing about the whole page.",
          ],
          simpler: [
            "Think of learning to cook with a grandparent. They could stir the pot for you, but you would learn nothing. By asking what you taste and what the sauce needs, they let you find it yourself.",
            "Think of a pilot’s checklist before take-off. Each item is checked on its own: fuel, flaps, instruments. A fault is found at the item where it sits, not by looking at the aircraft in general.",
          ],
          ask: ["r0"],
        },
        {
          id: "defects",
          title: "Typical defects in an A3",
          teach: [
            "Typical defects. A disguised solution: a countermeasure written as the problem, such as “we have no vision system”, which decides the cause before any analysis. A jump from current condition straight to countermeasures, with an empty analysis.\n\nA target that is an action (“install a new dryer”) instead of a result. And shotgun countermeasures: many changes started at once, so nobody can tell which one worked.",
          ],
          why: [
            "A disguised solution settles the cause in advance, and a shotgun of changes hides which one worked. Both stop the A3 from showing how cause and effect are linked.",
          ],
          simpler: [
            "Think of taking all sorts of remedies at the same moment when you feel ill. You get better, but you never learn which remedy helped, and most of them you perhaps did not need.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "authority",
          title: "Responsibility without authority",
          teach: [
            "Shook also stresses that the owner often has responsibility without authority: she must solve a problem that crosses departments she doesn’t manage. The A3 is how she earns agreement: by showing her facts and logic to each department in turn.\n\nThe same back-and-forth runs between levels as catchball: a proposal is passed up and down, each level adding what it knows, until both agree.",
          ],
          why: [
            "A problem that crosses departments cannot be fixed by the orders of a single person. Showing facts and logic to each department in turn is how the owner earns agreement, and catchball does the same between levels.",
          ],
          simpler: [
            "Think of organising the school fair. The organiser has no power over the sports club, the choir and the chip stand, but can show each of them the plan and ask what they need. Going round gets everyone behind it.",
          ],
          ask: ["r3"],
        },
        {
          id: "practice",
          title: "Practice: leave the pen",
          teach: [
            "Experts argue about A3s at companies that copied the format: boxes filled in for the file, reviewed for neatness, not logic. Shook’s answer is that the A3 is not the point; the thinking and the conversation are.\n\nAs a consultant you will often be the mentor for a team leader’s A3. Keep the pen in her hand. Two questions do most of the work: “How do you know that is the cause?” and “What do you expect to see when this works?”",
          ],
          example: {
            kind: "faded",
            text: "A plastics plant. A team leader brings you their first A3, on splay marks, silver streaks on moulded parts caused by moisture in the plastic.\n\nProblem: “We need a new dryer.” Current condition: “Material is often wet.” Target: “New dryer installed by Q3.” Analysis: empty. Countermeasure: buy a dryer for 40,000 euros, retrain the operators, change the material supplier, add a moisture check at goods-in. They want your support for the investment request tomorrow.",
            ask: "How do you review it?",
            reveal: "Start with what’s good: a real problem, on one page, brought to you before the meeting. Then ask, box by box.\n\nThe problem names a solution: what do we actually see? Splay on how many parts, which machines, since when? “Often wet”: measured how, how wet, against what limit? The target is an action: what result, by when, say splay under 0.5%?\n\nThe analysis is missing: ask them to go and see. Is the existing dryer reaching its temperature and dew point (how dry its air is)? Is drying long enough at high output? Four countermeasures at once would hide which one worked.\n\nAdvise delaying the investment request two weeks to gather facts. Don’t fill in any box for them.",
          },
          why: [
            "A neat A3 can hide thin thinking, and a neat review can hide the same. Keeping the pen in the owner’s hand and asking two questions keeps the learning with the person who has to act.",
          ],
          simpler: [
            "Think of a climbing wall. The person holding the rope on the ground asks which hold you will take next, but never climbs for you.",
          ],
          ask: ["r4", "r5"],
        },
      ],
      said: "What engineers say: “I sent the A3 back three times. The fourth version was better than anything I could have written.”",
      recall: [
        {
          q: "A colleague is working out a problem on one sheet. You read the box “how are things now?”. Which question do you ask about it?",
          hint: 'This box describes what is there now, not yet why or what you will do. What do you want to be able to check there?',
          options: [
            "Is this a result, with a number and a date?",
            "Does this plan tackle the cause that you found?",
            "Are these facts from the floor, or what people think?",
            "Why does this problem matter to the plant?",
          ],
          answer: "Are these facts from the floor, or what people think?",
          why: "This box says how the work really runs now and where it goes wrong. If it holds an opinion, the rest of the sheet rests on a guess. The other questions suit the target, the plan and the background. Such a sheet is called an A3.",
        },
        {
          q: "A team is working out a problem on one sheet. Under “problem” it says: “We need a new dryer.” What is wrong with that?",
          options: [
            "The price and the supplier of the dryer are missing",
            "It already gives a solution, but not what goes wrong",
            "The sentence is too short: it should be three lines",
            "The maintenance department should have written this",
          ],
          answer: "It already gives a solution, but not what goes wrong",
          why: "Perhaps the dryer has nothing to do with it. First write down what you see, with a number: for instance that 8% of the parts are too damp. Then you look for the cause, and only then choose what to do about it. Such a sheet is called an A3.",
        },
        {
          q: "A team introduced nine measures against scrap in one week. After that, scrap was halved for a month. The director wants the three best ones on a line with the same machines and products too. Why can the team not point them out?",
          options: [
            "A month is too short to see scrap being halved",
            "The second line may have other causes of scrap",
            "The scrap has probably gone down by itself",
            "The nine measures were all started at once",
          ],
          answer: "The nine measures were all started at once",
          why: "The halving may be due to all nine, or to one. Perhaps you keep up eight measures that do nothing. Better introduce them one after another and see at each step what changes. Whether the second line has the same causes needs checking too, but that does not tell you which three helped.",
        },
        {
          q: "A department head wants 20 percent less scrap. The team shows with figures that 12 percent is feasible, but does not know that a customer demands at least 15 percent. They work with catchball: a proposal goes back and forth. What does the head do now?",
          options: [
            "Add the customer's demand and send back a new proposal",
            "Adopt the target of 12 percent, because the team knows the floor",
            "Keep the target of 20 percent and ask the team for a plan",
            "Brief the team members one by one on the target of 20 percent",
          ],
          answer: "Add the customer's demand and send back a new proposal",
          why: "In catchball each adds what the other does not know, until both can say yes. The team knows the floor, the head knows the customer. If the head simply adopts the 12, the team finds out about the demand too late. Briefing people one by one beforehand is called nemawashi and fits when the proposal is ready.",
        },
        {
          q: "A colleague shows you how she has worked out a problem: facts, cause and plan. You want to help her think more sharply herself. Which questions suit that? Select all that apply.",
          kind: "all",
          options: [
            "Can you describe this problem a bit more nicely?",
            "How do you know that is the cause?",
            "Shall I draft the analysis for you?",
            "What do you expect to see when this works?",
            "Where does the problem occur, and where does it not?",
          ],
          answers: [
            "How do you know that is the cause?",
            "What do you expect to see when this works?",
            "Where does the problem occur, and where does it not?",
          ],
          why: "These questions send her back to the facts, so that she finds out for herself where there is still a gap. Do the analysis for her and she has a better paper but has learned nothing. And more nicely written is not yet better thought through.",
        },
        {
          q: "A team leader is working out a problem on one sheet, an A3. An experienced colleague says three things. What does he mean by them?",
          kind: "match",
          pairs: [
            [
              "“Three of these departments do not report to you.”",
              "You have to convince people, you cannot give orders",
            ],
            ["“It looks very neat, but the plan does not fit the cause.”", "You looked at the form, not at the content"],
            ["“Put that sheet away and tell me how you got there.”", "It is about the thinking and the conversation"],
          ],
          why: "Without power you need facts that convince others; the sheet helps with that. Neatly filled in is no proof that it is right. And the sheet is a means: talking about it makes your reasoning better.",
        },
      ],
      situation: {
        scene: "You’re at a plant making car seats, coaching the production manager, who is mentoring the team leaders’ A3s. In the review, the manager takes the pen and rewrites the team leader’s analysis box: “No, the cause is the foam supplier, write that.”",
        ask: "What do you say to the production manager afterwards, in private?",
        model: "You may well be right about the foam. But when you wrote it, she stopped thinking: it’s your cause now, not hers, and she can’t defend it to purchasing. What if next time you ask “how would you check whether it’s the supplier?” and let her go and look? It takes a few days longer, and next time she’ll find it herself. Shall we agree on two questions you’ll ask in the next review?",
        rubric: [
          "Gives the feedback in private and acknowledges the manager may be right",
          "Explains that taking the pen moves ownership away from the A3 owner",
          "Suggests concrete questions to ask instead",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds how to review a team leader’s A3 without taking it over.",
      terms: [
        {
          term: "Mentor",
          def: "An experienced person who develops the A3 owner’s thinking through questions, without taking the problem over.",
        },
        {
          term: "Disguised solution",
          def: "A countermeasure written as the problem, such as “we need a new dryer”, which skips the analysis.",
        },
        {
          term: "Shotgun countermeasures",
          def: "Many changes started at once, so nobody can tell which one worked.",
        },
        {
          term: "Catchball",
          def: "Passing a proposal up and down between levels, each adding what it knows, until both agree.",
        },
      ],
    },
    {
      id: "eng.improve.kaizen",
      gist: "Kaizen is small daily improvement by the team or an event of a few days; events need follow-up to hold their gains.",
      title: "Kaizen: every day and in events",
      pre: [
        {
          q: "A plant held a five-day kaizen event in its assembly cell. Six months later, most of the gains have gone. What is the most common reason?",
          options: [
            "The team was too small for the size of the assembly cell",
            "Five days is simply too short for any real, lasting change",
            "Nobody owned and checked the follow-up after the event",
            "The cell was the wrong place to start",
          ],
          answer: "Nobody owned and checked the follow-up after the event",
          why: "During the event everyone pays attention. Afterwards people go back to their normal work and the old way creeps back in. Research on such events shows that results last when someone keeps checking and adjusting in the work area.",
        },
      ],
      parts: [
        {
          id: "forms",
          title: "Two forms of kaizen",
          teach: [
            "Kaizen is Japanese for “change for the better”: in Lean, improving step by step, by the people who do the work. Masaaki Imai’s book Kaizen (1986) made the word known in the West.\n\nPlants use it in two forms. Daily kaizen: many small improvements, every day, by the team in its own area. A kaizen event: a team working full-time for a few days on one area, also called a kaizen blitz or rapid improvement workshop.",
          ],
          why: [
            "Small steps by the people at the work keep improvement going every day, while a short, focused push gets a whole area moving quickly. The two forms differ in size and rhythm, so they suit different jobs.",
          ],
          simpler: [
            "Think of caring for your teeth. Brushing a little every day keeps them healthy, while the occasional deep clean at the dental hygienist fixes what built up. Each suits a different job.",
          ],
          ask: ["r1"],
        },
        {
          id: "shape",
          title: "The shape of an event",
          teach: [
            "A kaizen event has a fixed shape. Weeks before: choose the area, collect data, set the target, free up the team, often 6 to 10 people, operators included. Then most often three to five days, as Jennifer Farris, Eileen Van Aken and colleagues found in their studies of events.\n\nDay 1: training and going to see. Day 2: analysis. Days 3 and 4: trying changes on the floor. Day 5: standardising and presenting. What can’t be finished goes on a 30-day action list, with owners and dates.",
          ],
          why: [
            "Preparation before the days gives the team data and a target, so the days go into trying changes rather than guessing. The 30-day list catches what could not be finished, but only if someone owns it.",
          ],
          simpler: [
            "Think of a theatre rehearsal week. Before it starts the play is chosen and the cast is free. During the week there is reading, trying scenes and polishing, and loose ends go on a note for the director.",
          ],
          model: { id: "eng.improve.kaizen.shape", after: 0 },
          ask: ["r0", "r4"],
        },
        {
          id: "daily",
          title: "Daily kaizen and the andon",
          teach: [
            "Daily kaizen looks smaller. An idea board at the team area; an operator notices a problem, the team leader helps, and the change is made within days.\n\nIn Toyota-style plants, problems surface through the andon: a cord or button an operator uses to signal a problem straight away, so the team leader comes to help. Each pull is a small problem to solve, and many small ones solved every day add up to more than one big event a year.",
          ],
          why: [
            "Operators see problems first, so a short route from noticing to fixing keeps them small. The andon makes each problem visible at once, and many small fixes add up.",
          ],
          simpler: [
            "Think of the bell on a shop counter. A customer rings and the shop assistant comes straight over, so a small question is answered before it turns into an angry queue.",
          ],
          ask: ["r5"],
        },
        {
          id: "choose",
          title: "When to use which, and research",
          teach: [
            "When to use which? An event suits a change that needs many hands in one area at once: a new cell layout, or a first changeover workshop (cutting the time to switch a machine to the next product). Daily kaizen suits the many small problems, and keeps the gains of an event.\n\nThe research is a warning: Glover, Farris and Van Aken studied 65 events at eight manufacturers to see whether the gains last. That depends on follow-up in the work area afterwards.",
          ],
          why: [
            "A change that needs many hands cannot be made alone, while small daily problems do not justify gathering a whole team. In the research, follow-up and acceptance in the work area decided whether a change held.",
          ],
          simpler: [
            "Think of painting. A whole room needs rollers and helpers on the same afternoon, while a scuff on the skirting needs a dab of paint and a minute.",
          ],
          ask: ["r3", "r2"],
        },
        {
          id: "practice",
          title: "Practice: the day after Friday",
          teach: [
            "What you see in practice: plants that only run events, with a wall of photos and results that slip back. The 30-day list is half done after three months.\n\nExperts argue: events give fast, visible results and energy; critics, many of them Toyota alumni, say real kaizen is daily, and events without daily kaizen are a one-off push that fades. A sharp question at the end of any event: “Who owns the open actions after Friday, and when do we check them?”",
          ],
          example: {
            kind: "worked",
            text: "A five-day kaizen event in a valve assembly cell with four operators.\n\nPreparation: output is 18 valves per operator per hour; target 22. The team: two operators, the team leader, a maintenance technician, a process engineer, and you as facilitator.\n\nDay 1 in the assembly cell: the team watches and times 20 cycles and draws the walking path. Day 2: it finds 40% of each cycle is walking and searching for parts. Days 3 and 4: parts move to the point of use, two benches are turned, and the operators try the new layout, adjusting it three times. Day 5: output in the trial is 23 valves per operator per hour, above the target of 22; the team writes the new standardised work, the recorded best way to do each job.\n\nThe 30-day list holds 14 actions, such as a new parts rack. The team leader owns it, and checks it weekly at the board with the production manager.",
            split: "Day 1",
          },
          why: [
            "Events bring energy and quick results but fade without a daily habit behind them. That is why the question of who owns the open actions after the last day matters.",
          ],
          simpler: [
            "Think of a fitness boot camp. People leave fit after the intensive days, but without daily exercise afterwards the fitness fades.",
          ],
          ask: ["r6"],
        },
      ],
      said: "What operators say: “Another kaizen week? Last time they moved everything and three months later it was all back.”",
      recall: [
        {
          q: "A team is going to improve the packing department in three days. The manager says: “They just work their shifts and join in when it is quiet.” What is the best reply?",
          options: [
            "“Then we will improve for a week, in between the orders.”",
            "“Then we will leave improving it to a few engineers.”",
            "“Put others in their place on the line for three days.”",
            "“Then we will split the three days into six half days.”",
          ],
          answer: "“Put others in their place on the line for three days.”",
          hint: "Think about what the team has to do on each of those days.",
          why: "Looking, trying and adjusting have to follow one another. In loose hours or half days you keep starting again, and it stays half finished. Without the operators you miss the people who know the work. So you free the team completely. Such days are called a kaizen event.",
        },
        {
          q: "A plant improves in two ways: simply every day, and now and then with a special event. What is the difference?",
          hint: 'Look at who does it, for how long, and how big the step is. Compare those three for both.',
          options: [
            "Daily: small steps. Event: a few days on one department",
            "Daily: the managers do it. Event: the operators do it",
            "Daily: it has to be cheaper. Event: the work has to be safer",
            "Daily: with a consultant. Event: the team does it alone",
          ],
          answer: "Daily: small steps. Event: a few days on one department",
          why: "The team can put up a hook in between other work. For a new layout of a department, people need a few days free in a row. Both are called kaizen, Japanese for improvement, and in both the people on the floor take part themselves.",
        },
        {
          q: "After a few improvement days a department runs much better. Researchers checked in such plants whether it stays that way. What did that mainly depend on?",
          options: [
            "Whether the costs were earned back within a month",
            "Whether people in the work area carried on with it",
            "Whether the plant had fewer than 100 people",
            "Whether the team took big steps in those days",
          ],
          answer: "Whether people in the work area carried on with it",
          why: "Unless someone follows up what is still open, a department slides back into its old habits. Glover, Farris and Van Aken found in 2015 that lasting results go together with follow-up and with continued improvement in the work area. Such improvement days are called kaizen events.",
        },
        {
          q: "A team can get a few days off its normal work to improve something together. For which change does that make the most sense?",
          options: [
            "A loose bolt on one conveyor guide that often vibrates out",
            "A label printer at packing that often jams",
            "A hook for tools that still has to go on the wall",
            "A new layout for a work area with five machines",
          ],
          answer: "A new layout for a work area with five machines",
          why: "You do not move machines in between other work: many people have to join in at once and the line stops for a while. A bolt, a printer or a hook can be dealt with in a normal week. A few days together like this is called a kaizen event.",
        },
        {
          q: "In a warehouse the packing takes too long. A team is going to improve it together in one week, with a kaizen event. Put what happens in order.",
          kind: "order",
          items: [
            "Time how long the packing of 80 parcels takes",
            "Go and look at the packing table together, with those times",
            "Work out why packers walk to the boxes so often",
            "Put the boxes beside the table and see if that helps",
            "Record the new place of the boxes as the standard",
          ],
          why: "The timing is done in the weeks before, so that the team can go and look on day 1 with those times. What it sees you must understand first, or you move the wrong thing. And you only record something when the trial really made it faster.",
        },
        {
          q: "A plant is about to start kaizen events, a few days of intensive improvement in one area. What does each term that comes up mean?",
          kind: "match",
          pairs: [
            ["Kaizen", "Improving step by step, by the people who do the work"],
            ["Andon", "A cord or button an operator uses to signal a problem straight away"],
            ["30-day action list", "What could not be finished in the event, with owners and dates"],
            ["Idea board", "Where the team collects the improvements operators notice"],
          ],
          why: "Kaizen is a habit: a little better all the time. After an event there is nearly always work left, which is why there is a list with names and dates. The cord is for what goes wrong right now. The board is for ideas that can wait a few days.",
        },
        {
          q: "A plant often holds improvement days, when a team tackles one department together. But a few months later the gains are gone again. What will you probably see there? Select all that apply.",
          kind: "all",
          options: [
            "A wall full of photos from then, with nothing added since",
            "Open actions with a name on them, which someone follows up",
            "A 30-day action list that is half done after three months",
            "A team that also improves small things in between",
            "A team leader who keeps asking how things stand",
          ],
          answers: [
            "A wall full of photos from then, with nothing added since",
            "A 30-day action list that is half done after three months",
          ],
          why: "After the improvement days there is usually work left. If nobody looks at it any more, the old habits come back. A name on each action, a team leader who asks about it and small steps in between are what hold the gains. Such days are called kaizen events.",
        },
      ],
      situation: {
        scene: "You’re at a plant making garden tools. The plant manager says: “We did eight kaizen events last year, and I can’t see much of them now. This year I want twelve.”",
        ask: "What do you ask the plant manager?",
        model: "What happened to the 30-day lists of last year’s events: who owned them, and who checked? Which gains held, and which slipped back? Before adding events, I’d look at what happens between them: do teams have a daily way to solve small problems, and does someone respond when an operator signals one? Maybe fewer events with real follow-up, plus daily kaizen in the areas you already improved.",
        rubric: [
          "Asks what happened to the follow-up of past events",
          "Separates events from daily kaizen and asks about the daily routine",
          "Suggests fewer events with follow-up rather than more events",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds the difference between daily kaizen and a kaizen event, and when each fits.",
      terms: [
        {
          term: "Kaizen",
          def: "Improving step by step, by the people who do the work; Japanese for “change for the better”.",
        },
        {
          term: "Daily kaizen",
          def: "Many small improvements every day, made by the team in its own area.",
        },
        {
          term: "Kaizen event",
          def: "A team working full-time for a few days, often three to five, on one area; also called a kaizen blitz.",
        },
        {
          term: "30-day action list",
          def: "The actions left open at the end of a kaizen event, each with an owner and a date.",
        },
        {
          term: "Andon",
          def: "A cord, button or light an operator uses to signal a problem at once, so help comes.",
        },
      ],
    },
    {
      id: "eng.improve.vsm",
      gist: "A value stream map shows lead time next to processing time, so you choose which improvements come first.",
      title: "Value stream mapping",
      pre: [
        {
          q: "In a plant that works in batches, a bracket takes about 25 days from steel coil to shipping. For roughly how much of that time is it actually being worked on?",
          options: [
            "A few minutes at most",
            "About half of the time",
            "About a quarter of the time",
            "Most of the time, apart from weekends",
          ],
          answer: "A few minutes at most",
          why: "In a typical batch plant the part waits in stock almost all the time; the processing adds up to minutes or seconds.",
        },
      ],
      parts: [
        {
          id: "stream",
          title: "Walking a value stream",
          teach: [
            "A value stream is every step, adding value or not, that takes one product from raw material to the customer. A value stream map draws it on one sheet: the material flow, the information flow, and a timeline.\n\nMike Rother and John Shook made the method known in Learning to See (Lean Enterprise Institute). You map one product family, parts that go through roughly the same steps, in pencil, walking the floor yourself, starting at shipping and working back upstream.",
          ],
          why: [
            "Mapping a single product family keeps the picture small enough to draw in pencil on one sheet. Walking the floor yourself, from the customer end, ties the map to what is really there and to what the customer takes.",
          ],
          simpler: [
            "Think of working out how a cup of coffee reached your table. You begin at your table and trace it back through barista, roaster, trader and farm, writing down every handover you actually see.",
          ],
          ask: ["r1"],
        },
        {
          id: "symbols",
          title: "The symbols on the map",
          teach: [
            "The symbols. A process box for each step, with a data box beneath it: cycle time (seconds per part), changeover time, uptime and the number of operators. A triangle with an I for stock waiting between steps, with the count. Striped arrows for push: parts made to a schedule and pushed on, whether the next step needs them or not.\n\nAt the top: the customer, the supplier and production control, with the information flow, such as orders and schedules. At the bottom: the timeline.",
          ],
          why: [
            "Standard symbols let anyone read any map the same way. Data under each step and stock between steps show where parts wait, which a plain list of steps would hide.",
          ],
          simpler: [
            "Think of a metro map. Dots are stations, coloured lines are routes, and the same signs work in every city, so a traveller reads them without asking.",
          ],
          model: { id: "eng.improve.vsm.symbols", after: 0 },
          ask: ["r4"],
        },
        {
          id: "timeline",
          title: "The timeline is the calculation",
          teach: [
            "The timeline is the calculation. Stock in days is pieces in stock divided by daily customer demand: 2,400 brackets before welding at 400 a day is 6 days. Add all the stock days and you get the production lead time, how long one part takes through the plant. Add the cycle times and you get the processing time.\n\nIn Learning to See’s example plant, Acme Stamping, the production lead time is 23.6 days against a processing time of 188 seconds.",
          ],
          why: [
            "Dividing stock by daily demand turns a pile of parts into days of waiting. Adding those days gives the time a part spends in the plant, which can then be compared with the time spent working on it.",
          ],
          simpler: [
            "Think of the queue at a ticket desk. Counting the people ahead of you and knowing how many are served each hour tells you how long you will wait, long before you reach the window.",
          ],
          ask: ["r0", "r2"],
        },
        {
          id: "future",
          title: "The future state and the plan",
          teach: [
            "Then you draw the future state: how the stream should run in, say, six months. Produce to takt (the pace of customer demand: the available time divided by the parts the customer wants), make flow continuous where you can, and where you can’t, use pull from a small, controlled store instead of push.\n\nThe map is not the goal. Its output is a plan: which kaizen events and projects, in which order, to move from current to future state.",
          ],
          why: [
            "A future state gives the team a shared picture of where to go, and the plan says in which order the kaizen events and projects get there. A map with no plan changes nothing on the floor.",
          ],
          simpler: [
            "Think of planning a journey with a satnav. It shows the route you want to drive and lists the turns in order. A map of where you stand, with no route, does not move you.",
          ],
          ask: ["r3", "r5"],
        },
        {
          id: "practice",
          title: "Practice: a map without plan",
          teach: [
            "What you see in practice: a map drawn in a meeting room from ERP data (the plant’s planning system), with stock counts that don’t match the floor. Or a beautiful map of everything, and no plan.\n\nExperts argue about high-mix plants, where hundreds of products take different routes: some say map the main families anyway, others use other tools. A sharp question while walking the stream: “Where does the material wait longest, and why?”",
          ],
          example: {
            kind: "worked",
            text: "A plant makes steel brackets; the customer takes 400 a day. You walk the stream from shipping back to the coil store and count the stock.\n\nStep 1, stock in days: coils for 4,000 brackets = 10 days; 2,400 after stamping = 6 days; 1,200 after welding = 3 days; 800 after painting = 2 days; 1,600 finished = 4 days. Production lead time: 10 + 6 + 3 + 2 + 4 = 25 days.\n\nStep 2, processing time, from the data boxes: stamping 2 s, welding 45 s, painting 60 s, assembly 50 s, total 157 seconds.\n\nStep 3, what stock and processing time show: a bracket spends 25 days in the plant and is worked on for under three minutes. The biggest wait is the coil store, ordered monthly, then the stock after stamping, which runs big batches between long changeovers.\n\nStep 4, the plan: weekly coil deliveries and a changeover workshop on the press come first.",
            split: "Step 3",
          },
          why: [
            "A map drawn from ERP data misses what is on the floor, and a map of everything buries the few steps that matter. Both look like progress while no improvement follows.",
          ],
          simpler: [
            "Think of a street plan of a town drawn at a desk instead of by walking around. It looks neat, but the shop that closed and the road that is dug up appear nowhere on it.",
          ],
          ask: ["r6"],
        },
      ],
      said: "What engineers say: “Twenty-five days of lead time and three minutes of work. The rest is waiting.”",
      recall: [
        {
          q: "On a value stream map every stock is shown as a number of days. Orders for a bracket drop, but the pile before welding is as big as last month. What happens to the number of days?",
          options: [
            "It becomes fewer days, as the customer now takes fewer of these parts",
            "It stays the same days, as the pile still holds as many parts as before",
            "It becomes more days, as welding now spends longer on these parts",
            "It becomes more days, as the customer now takes longer to use this pile",
          ],
          answer: "It becomes more days, as the customer now takes longer to use this pile",
          hint: "Look at how a pile of parts is turned into time on the map.",
          why: "Stock days are the pile set against what the customer takes each day. With the same pile and lower demand, the days and the production lead time go up.",
        },
        {
          q: "You are drawing how a product moves through the plant. You want to see where more is lying than the customer takes, and you walk the route yourself. Where is the best place to start?",
          options: [
            "At shipping, and then back to the raw material",
            "At the raw material, and then along with the parts",
            "At the longest step, and then in both directions",
            "In the office, with the figures from planning",
          ],
          answer: "At shipping, and then back to the raw material",
          why: "At the end you see what the customer really takes. Walking back from there, you ask at each step: why is there more here than the next step needs? Following the parts works too, if you just want to learn the route. You then mainly see what the schedule wants.",
        },
        {
          q: "Along the bottom of a value stream map, the drawing of all steps from raw material to shipping, runs a timeline. Which two times does it set side by side?",
          options: [
            "Planned and actual processing time per shift",
            "The cost per step and the selling price",
            "Production lead time and processing time",
            "Uptime and changeover time per machine",
          ],
          answer: "Production lead time and processing time",
          why: "Lead time is how long a part is in the plant, processing time how long it is really worked on. Often that is days against minutes. The difference is waiting, and that is usually where most can be gained.",
        },
        {
          q: "A team draws the whole route of a product through the plant, with at each step how long it lies there. What do you mainly use that map for?",
          options: [
            "To show the auditor how the plant works",
            "To choose what you are going to improve first",
            "To work out what a product costs",
            "To show new colleagues the way in the plant",
          ],
          answer: "To choose what you are going to improve first",
          why: "You see at a glance where the product lies longest. That is where the most time can be won, so that is where you start. Without that overview each department improves its own bit, and the customer may notice nothing. This is called a value stream map.",
        },
        {
          q: "A team draws on one sheet how a product moves through the plant. There are fixed symbols and places for that. What do they show?",
          kind: "match",
          pairs: [
            [
              "A box with a list of figures below it",
              "A process step, with how long it takes",
            ],
            ["A triangle with the I of inventory", "Stock that lies waiting"],
            ["A striped arrow between two steps", "Parts pushed on according to the schedule"],
            ["The top of the sheet", "The customer, with the orders that come in"],
          ],
          why: "The triangles stand out most: that is where work lies waiting. The striped arrow says why: people made what was on the schedule, even though the next step did not ask for it. Such a sheet is called a value stream map.",
        },
        {
          q: "A plant takes weeks to make a product and wants to know where the time goes. A team makes drawings of it. Put the steps in order.",
          kind: "order",
          items: [
            "Walk the route and draw how it goes now",
            "Add up in that drawing how many days the product waits",
            "Draw how it should go, with less waiting",
            "Agree who changes what to get there",
          ],
          why: "You can only add things up once you have seen on the floor what is lying there. The total shows where the product waits longest, and that is what you want different in the new drawing. Only when you know where you are heading can you divide the work. This is called value stream mapping.",
        },
        {
          q: "A team drew the whole route of a product through the plant, to see what could be better. When is that map of little use? Select all that apply.",
          kind: "all",
          options: [
            "It was drawn in pencil, while walking the floor",
            "It was drawn in a meeting room, from the computer",
            "It comes with a list of what to improve first",
            "It is beautiful and complete, but there is no plan",
            "The stock on the map does not match the floor",
          ],
          answers: [
            "It was drawn in a meeting room, from the computer",
            "It is beautiful and complete, but there is no plan",
            "The stock on the map does not match the floor",
          ],
          why: "The computer says how it should go; on the floor you see where things get stuck. If the counts are wrong, you end up improving the wrong thing. And without a plan nothing changes. Pencil is actually handy, because you correct the map as you go.",
        },
      ],
      situation: {
        scene: "You’re at a plant making industrial pumps. The operations manager hands you a value stream map the planning department made in two days, from ERP data, covering all 300 products. It shows a lead time of 6 days. The production manager mutters that orders take four weeks.",
        ask: "What do you propose?",
        model: "Thanks, it’s a useful start. The gap between 6 days and four weeks tells us the system and the floor don’t match. Could we pick one product family, say the standard pumps, and walk that stream from shipping back, counting the stock ourselves? Half a day with a few people from the floor. Then we draw the future state together and decide what to improve first.",
        rubric: [
          "Points out the gap between the ERP map and reality",
          "Narrows the map to one product family",
          "Proposes walking the stream and counting stock on the floor",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds what a value stream map shows and how you make one.",
      terms: [
        {
          term: "Value stream",
          def: "Every step, adding value or not, that takes one product from raw material to the customer.",
        },
        {
          term: "Value stream map",
          def: "A one-page drawing of a product family’s material flow, information flow and timeline.",
        },
        {
          term: "Production lead time",
          def: "How long one part takes through the plant, mostly time waiting in stock.",
        },
        {
          term: "Processing time",
          def: "The time a part is actually being worked on, the sum of the cycle times.",
        },
        {
          term: "Future state",
          def: "A map of how the value stream should run in some months, the basis for the improvement plan.",
        },
      ],
    },
    {
      id: "eng.improve.facilitate",
      gist: "A facilitator keeps the session factual: facts, theories and open questions kept apart, and every theory ends with a test, an owner and a date.",
      title: "Facilitating a root-cause session",
      pre: [
        {
          q: "In a root-cause session, the most senior engineer names the cause in the first five minutes. What usually happens next?",
          options: [
            "The team tests it quickly and moves on",
            "The others challenge it openly",
            "The others stop offering alternatives",
            "The session ends early with the right answer",
          ],
          answer: "The others stop offering alternatives",
          why: "Once the most important person has said it, others do not dare or care to disagree. The operator who saw something odd then keeps it to himself. So first let everyone write down their idea, and have the senior speak last.",
        },
      ],
      parts: [
        {
          id: "prepare",
          title: "Preparing: numbers and people",
          teach: [
            "As a non-engineer you are the facilitator: you own the process, not the answer.\n\nPrepare: a problem statement with numbers (what, where, since when, how many), the data split by machine and time, and the actual bad parts on the table. Invite the people who touch the problem: the operator, the setter (who sets up the machine), maintenance, quality and the process engineer. Keep the session to about 60 to 90 minutes (a rule of thumb).",
          ],
          why: [
            "A session that starts with vague talk drifts into opinions. Numbers, split data and the real parts give everyone the same facts to look at, and inviting those who touch the problem brings in what they know.",
          ],
          simpler: [
            "Think of a court case. Before the arguments begin, the documents, the photographs and the witnesses are gathered, so the judge hears claims that rest on something.",
          ],
          ask: ["r4"],
        },
        {
          id: "factual",
          title: "Staying factual with three columns",
          teach: [
            "Keep it factual. Split the board into three columns: facts, theories, and questions still open.\n\nWhen someone states a cause, ask “how do we know?” and “what would we see if that were true?” A fact needs data or a part you can hold. Everything else is a theory until tested.\n\nThe fishbone and the 5 whys give the session its structure; is/is-not keeps it honest.",
          ],
          why: [
            "Opinions feel like facts when they sit on the same board. Three columns make the difference visible, and the question how do we know pushes each claim to either data or the theory column.",
          ],
          simpler: [
            "Think of a weather report. What fell yesterday is measured, what comes tomorrow is predicted, and the presenter keeps those apart so nobody plans a picnic on a guess.",
          ],
          ask: ["r0"],
        },
        {
          id: "expert",
          title: "The expert who already knows",
          teach: [
            "The expert who “already knows” is often right, and you need them on board. But an early answer from a senior person causes anchoring: the group stops looking beyond it.\n\nWrite their idea up as the first theory, thank them, then ask: “What would rule this out?” and “Does it explain why line 1 is fine?” You don’t fight on technical ground; you hold everyone to the same standard of evidence.",
          ],
          why: [
            "A senior voice anchors the group, so alternatives stop coming. Writing the idea down as a first theory honours the expert, while a test question applies the same standard of evidence to everyone.",
          ],
          simpler: [
            "Think of a group choosing a film. When the loudest voice names a favourite straight away, the others stop suggesting. Putting it on the list with the rest keeps the choice open.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "listen",
          title: "Not understanding and closing",
          teach: [
            "When you don’t understand, say so and use it: “Explain it as you would to a new operator,” or “Draw it for me.” Then repeat it back.\n\nEnd every session with each theory linked to a test, an owner and a date. A session that ends with only opinions has not done its job.\n\nThe same skills carry a kaizen event: you run the days, the team owns the answers.",
          ],
          why: [
            "Admitting you do not understand lets the real explanation come out and shows others it is safe to ask. Ending with a test, an owner and a date turns talk into work that someone will do.",
          ],
          simpler: [
            "Think of planning a street party. The evening ends with it agreed out loud and written on the door who brings the tables and who brings the drinks, and on which day. Without that, everyone nods, goes home and nothing arrives.",
          ],
          ask: ["r3", "r6"],
        },
        {
          id: "practice",
          title: "In practice: blame or facts",
          teach: [
            "What you hear in a stuck session: “we’ve always had this”, “it’s the supplier”, and long silences from the operators.\n\nExperts argue about whether to let the expert speak first: some facilitators collect everyone’s ideas on sticky notes in silence before anyone talks, so rank doesn’t steer; others find that slow.\n\nTypical failure: the session turns into a hunt for who is to blame, and the people with the facts stop talking. A sharp question: “What have we seen with our own eyes?”",
          ],
          example: {
            kind: "faded",
            text: "You facilitate a session on repeated bearing failures on a cooling-water pump, six failures in four months. A bearing is the ring of steel balls or rollers that lets the shaft turn. Present: maintenance lead, two technicians, process engineer, purchasing and an operator.\n\nTen minutes in, the maintenance lead says: “It’s the cheap bearings purchasing switched to. I’ve seen this a hundred times.” Purchasing goes red, the technicians fall silent.",
            ask: "What would you do next?",
            reveal: "Write “bearing brand changed” on the theories column and thank them: it is a serious candidate. Then turn it into a test: when did the brand change, and do the failure dates follow it? Are the same bearings running on other pumps without problems?\n\nAsk the technicians what they saw on the failed bearings: wear pattern, discolouration, lubrication. Ask the operator what changed in how the pump runs.\n\nCollect other theories, such as alignment (whether pump and motor shafts line up), lubrication interval and running off its design point (the flow it was built for), and give each a test, an owner and a date, including a failure analysis of the next bearing.",
          },
          why: [
            "Blame makes the people with the facts go quiet, and a stuck room needs those facts most. Questions that ask what was seen turn attention from who to what.",
          ],
          simpler: [
            "Think of a family dinner after the vase breaks. Asking who did it makes everyone fall silent, while asking what happened lets people tell what they saw.",
          ],
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “I know what it is, we don’t need a whole session.” Your reply: “Great, then let’s write down what would prove it.”",
      recall: [
        {
          q: "A team is finding out why a machine makes defective parts. Everyone calls something out, and soon a guess is on the board as if it were certain. Which three columns prevent that?",
          options: [
            "Problem, cause, action",
            "Machines, people, materials",
            "Facts, theories, open questions",
            "First, second, third cause",
          ],
          answer: "Facts, theories, open questions",
          why: "A guess gets a place of its own that way, and stays there until someone has tested it. The open questions show what you still have to find out. Columns such as machines and people sort by subject, but do not show what has been proven.",
        },
        {
          q: "A team is looking for the cause of a defect. A senior engineer says: “I already know the cause.” What is the best response?",
          hint: 'The engineer may well be right. How do you take the idea seriously without ending the search?',
          options: [
            "Ask them to leave the room so the others can speak freely",
            "Record it as a theory and ask what would show that it is wrong",
            "Accept their theory as the cause and plan the actions straight away",
            "Challenge their technical reasoning directly, point by point",
          ],
          answer: "Record it as a theory and ask what would show that it is wrong",
          why: "You keep the expert engaged, and the idea gets the same test as the others. Accept it at once and the search stops while there is no proof yet. Attack it and the talk is about who is right instead of about the defect.",
        },
        {
          q: "An engineer names a cause without evidence. Why do you then ask: “what would we see if that were true?”",
          options: [
            "To slow the meeting down so that everyone can keep up",
            "To show the engineers that you know the technology too",
            "To find out who is responsible for the problem",
            "To turn an opinion into something you can check",
          ],
          answer: "To turn an opinion into something you can check",
          why: "If the cause is right, there must be something to see: a mark on the part, or a pattern in the figures. You can go and look for that. So the talk is about what you find, not about who speaks loudest.",
        },
        {
          q: "The team has brainstormed for two hours on a leak problem. What should the root-cause session end with?",
          options: [
            "Each theory linked to a test, an owner and a date",
            "Agreement by the whole group on the root cause",
            "A complete list of everyone’s opinions on the cause",
            "A date for the next session to continue the discussion",
          ],
          answer: "Each theory linked to a test, an owner and a date",
          why: "In a room you can think of a cause, but you cannot prove it. That takes a test on the machine or the part. Without a name and a date, that test is left undone. Agreement proves nothing: a whole group can be wrong.",
        },
        {
          q: "You are preparing a root-cause session on a repeat defect. Which of these belong in the preparation? Select all that apply.",
          kind: "all",
          options: [
            "A list of theories from the plant manager to start the session",
            "A problem statement with numbers: what, where, since when, how many",
            "The data split by machine and time",
            "A session booked for three hours so the whole agenda fits",
            "The actual bad parts on the table",
            "The operator, setter, maintenance, quality and process engineer invited",
          ],
          answers: [
            "A problem statement with numbers: what, where, since when, how many",
            "The data split by machine and time",
            "The actual bad parts on the table",
            "The operator, setter, maintenance, quality and process engineer invited",
          ],
          why: "With numbers and a bad part on the table you talk about what is there, not about what someone thinks. The people who work with it know things that are in no report. If you start with the boss’s list, nobody looks further. And after 60 to 90 minutes attention is gone.",
        },
        {
          q: "You are leading a talk about why parts break. You have four questions up your sleeve. What do you achieve with each question?",
          kind: "match",
          pairs: [
            ["How do we know that?", "Figures come on the table, or a part to look at"],
            ["How would we see that this is not right?", "There will be a test that can rule an idea out"],
            ["Could you draw it for us?", "A difficult explanation becomes clear"],
            ["What have we seen with our own eyes?", "The group stops blaming someone"],
          ],
          why: "An opinion becomes useful once there is evidence. You can only test an idea when you know how you would see that it is wrong. A drawing shows where an explanation falters. And what you saw with your own eyes is about the work, not about who did it.",
        },
        {
          q: "You lead a session to find the cause of a recurring defect, and a senior engineer thinks he already knows it. Put your steps in the right order.",
          kind: "order",
          items: [
            "Write down the problem with numbers beforehand",
            "In the room, set up columns for facts, theories and open questions",
            "Put what the engineer names in the theories column",
            "Ask about that theory what would show it is wrong",
            "Agree on an owner and a date for that test",
          ],
          why: "With figures beforehand, everyone talks about the same problem. If the columns are ready, the engineer’s idea can go straight under theories, without a fight. Once you know what would show it is wrong, you have a test. And a test without a name and a date usually does not happen.",
        },
      ],
      situation: {
        scene: "You’re at a client’s plant, leading a root-cause session on surface scratches on painted panels. The paint-shop engineer keeps using terms you don’t know and says the cause is “obviously the conveyor hooks”, the hooks the panels hang from on their way through the paint line. The operators say nothing.",
        ask: "What do you do?",
        model: "I ask the engineer to explain the hook theory as they would to a new operator, and I repeat it back. Then I put it up as the first theory and ask what we would see if it were true: scratches in the same place on every panel, on all colours? I ask the operators directly where they first see the scratches. Before we close, each theory gets a check, an owner and a date.",
        rubric: [
          "Asks the expert to explain in plain words and repeats it back",
          "Turns the expert’s claim into a testable theory",
          "Draws in the quiet operators and ends with tests, owners and dates",
        ],
      },
      sayIt: "Explain to a new colleague in 60 seconds how you lead a root-cause session when you know less about the technology than anyone in the room.",
      terms: [
        {
          term: "Facilitator",
          def: "The person who runs the session: owns the process and the standard of evidence, not the answer.",
        },
        {
          term: "Problem statement",
          def: "A short description of the problem in numbers: what, where, since when, how many.",
        },
        {
          term: "Fact",
          def: "Something backed by data or a part you can hold.",
        },
        {
          term: "Theory",
          def: "A possible cause that still needs a test before anyone acts on it.",
        },
        {
          term: "Anchoring",
          def: "When an early answer, often from a senior person, narrows what the group considers.",
        },
      ],
    },
    {
      id: "eng.improve.system",
      gist: "Daily improvement needs routines, not heroes; measure how many problems surface and get solved per week, not only the savings.",
      title: "From events to a system of daily improvement",
      pre: [
        {
          q: "In a plant, operators pull a cord about 40 times a week to report a problem. It takes 25 minutes on average before someone comes. What will probably happen?",
          options: [
            "They pull it more and more, as they get used to it",
            "The team leaders start to come faster by themselves",
            "The breakdowns solve themselves after a while",
            "They pull it less often and muddle through on their own",
          ],
          answer: "They pull it less often and muddle through on their own",
          why: "If reporting gets you nothing, people stop doing it. The problems are still there, but you no longer hear about them. Such a cord is called an andon, and it only works when someone comes quickly.",
        },
      ],
      parts: [
        {
          id: "rules",
          title: "Spear and Bowen’s four rules",
          teach: [
            "Steven Spear and Kent Bowen, in “Decoding the DNA of the Toyota Production System” (Harvard Business Review, 1999), argue that Toyota’s strength is not its tools but four rules. One: all work is highly specified in content, sequence, timing and outcome. Two: every handover between people is direct, with a clear yes-or-no request and response. Three: every product’s path is simple and direct. Four: improvement follows the scientific method, under a teacher’s guidance, at the lowest possible level.",
          ],
          why: [
            "Tools can be copied and still not work. The four rules describe how the work is specified, handed over, routed and improved, and that is what makes the tools do their job.",
          ],
          simpler: [
            "Think of the rules of a board game. The pieces and the board can be copied anywhere, but the game only works when everybody plays by the same rules.",
          ],
          model: { id: "eng.improve.system.rules", after: 0 },
          ask: ["r1"],
        },
        {
          id: "builtin",
          title: "Built-in tests and responding",
          teach: [
            "The key is that each rule has a built-in test: a check inside the work that shows at once when something deviates. If work is specified, deviations show. If a request goes unanswered, that is a signal.\n\nBut a signal only helps if someone responds. A working rule for the andon: the team leader comes within a minute or two; a slow response teaches operators not to pull. Escalation, team leader to supervisor to manager, catches what the team can’t solve (often with a short meeting at each level).",
          ],
          why: [
            "A check inside the work shows a deviation at once, instead of days later in an audit. It only helps when someone answers, because an unanswered signal teaches people to stop signalling.",
          ],
          simpler: [
            "Think of the sound from a baby monitor. When the parent responds, it works. When it is ignored, everybody learns to ignore it, and a real cry goes unnoticed.",
          ],
          ask: ["r0", "r4"],
        },
        {
          id: "routines",
          title: "Routines instead of heroes",
          teach: [
            "Daily improvement then needs routines, not heroes. Each signal gets a quick fix first, then someone owns the root cause. Bigger problems get a small A3. Team leaders practise improving with a fixed routine such as the Toyota Kata improvement and coaching routines.\n\nAnd the lowest possible level means the people closest to the problem solve it, with a teacher, rather than an engineer from the office solving it for them.",
          ],
          why: [
            "A quick fix keeps the line running, and an owner for the cause stops the same signal returning. Letting the people closest to the problem improve it builds their skill, which an outside engineer cannot do for them.",
          ],
          simpler: [
            "Think of a loose button on a coat. Sewing it back is the quick fix, and someone owns finding why the thread keeps giving way. Those who sew their own buttons get better at it each time.",
          ],
          ask: ["r5"],
        },
        {
          id: "measure",
          title: "Measuring the system",
          teach: [
            "Events still have a place in such a system. The value stream map decides where; a kaizen event makes the big step; daily kaizen and keeping the standard hold the gain and keep improving.\n\nMeasure the system, not only the savings: how many problems are surfaced and solved each week, how fast someone responds to the andon, how many A3s team leaders complete. A savings report full of events can sit next to flat performance on the floor.",
          ],
          why: [
            "Savings from events can look good while the floor stays the same. Counting how many problems surface and get solved, and how fast the response comes, shows whether daily improvement is alive.",
          ],
          simpler: [
            "Think of a runner’s training log. The number of new shoes bought says nothing about fitness, while the distance run each week and the pace over time do.",
          ],
          ask: ["r3"],
        },
        {
          id: "practice",
          title: "In practice: the promotion office",
          teach: [
            "Experts argue about the kaizen promotion office, a central team of improvement specialists. It gets things moving, but if it does the improving for the line, the line never learns, and gains vanish when the team moves on. Rother’s Toyota Kata (2009) makes the same point: copy the routines that build capability, not the visible tools.\n\nA sharp question for a plant manager: “When an operator finds a problem at 10:00, what happens by 10:05?”",
          ],
          example: {
            kind: "faded",
            text: "A plant making car mirrors. Last year: 12 kaizen events, a savings report of 600,000 euros, and a kaizen promotion office of four specialists. But OEE (the share of planned time spent making good parts) has stayed flat at 64%.\n\nOn the floor: the andon is pulled about 40 times a week, with an average wait of 25 minutes. Team leaders spend most of their day filling in for absent operators. Nobody keeps a list of the problems raised. The plant manager asks what to do this year.",
            ask: "What would you advise?",
            reveal: "The events change things, but nothing holds or builds on them day to day. Start with the response: free the team leaders to answer the andon within a few minutes, which may mean a relief operator per line. At 40 pulls a week, cutting the wait from 25 to 5 minutes saves over ten hours of stopped line.\n\nLog every pull and give each a quick fix and an owner for the cause. Let the promotion office teach: each specialist coaches a few team leaders through small A3s or kata routines instead of running events.\n\nKeep a few events where the value stream map shows the big steps. Measure problems solved per week and andon response time next to OEE.",
          },
          why: [
            "When a central team does the improving, the line stays dependent and the gains leave with the team. Teaching the line to improve builds a capability that stays.",
          ],
          simpler: [
            "Think of a tutor who does the homework for the pupil. The page is finished, but the pupil learns nothing, and the next test goes badly.",
          ],
          ask: ["r2"],
        },
      ],
      said: "What engineers say: “We don’t need another workshop. We need someone to come when the light goes on.”",
      recall: [
        {
          q: "An operator sees something going wrong and pulls a cord to ask for help. The line makes one part a minute. How soon should the team leader be there?",
          options: [
            "As soon as another bad part comes off the line",
            "As soon as the operator cannot solve it alone",
            "Within a minute or two of the pull",
            "Within a quarter of an hour of the pull",
          ],
          answer: "Within a minute or two of the pull",
          why: "With each minute there may be another bad part. So waiting until you see one more is too late, and after a quarter of an hour there are fifteen. Anyone who waits long for help will not pull next time. So a rule of thumb is a minute or two. Such a cord is called an andon.",
        },
        {
          q: "On a line the same task keeps running over time. You want to tackle it the way Toyota would. Who gets to work on it, and how?",
          hint: 'Think of the next time something falters as well. Who should be able to deal with it then?',
          options: [
            "The operators, by sticking more tightly to the sequence",
            "The operators, by trying something with help from a teacher",
            "The staff, by thinking up something better and bringing it in",
            "The operators, by asking a colleague for a clear yes or no",
          ],
          answer: "The operators, by trying something with help from a teacher",
          why: "The people who do the work see where it falters. By trying something and checking whether it helps, the team learns to improve. The researchers Spear and Bowen found this at Toyota as the fourth rule. The other three are about how the work runs, not about how you change it.",
        },
        {
          q: "A plant starts a separate office that thinks up improvements and brings them in on the lines. What is the biggest risk?",
          hint: 'Picture the line a year later, when the office is away for a week. What can the people there do themselves?',
          options: [
            "The people on the line do not learn it themselves",
            "The office costs more than it brings the line",
            "The office comes under quality, not under production",
            "The office holds too few improvement days a year",
          ],
          answer: "The people on the line do not learn it themselves",
          why: "As long as the office is there, things go well. If it goes, the line stops developing, although the people there are the first to see what falters. An office is useful if it teaches them to improve for themselves.",
        },
        {
          q: "In a plant, people on the floor are supposed to improve things themselves. You want to know whether that happens in practice. Which figure says the most?",
          options: [
            "How much money last year’s improvement days saved",
            "How many improvement days the plant holds per year",
            "How many people have followed a training course",
            "How many problems a week are reported and solved",
          ],
          answer: "How many problems a week are reported and solved",
          why: "This figure shows that people dare to raise a problem and that something is done about it, week after week. Training and improvement days count what you organise. And a saving can come from one big project that the floor had no part in.",
        },
        {
          q: "In a good plant a problem stands out at once and help comes at once. What does each situation say about that?",
          kind: "match",
          pairs: [
            ["A bad part does not fit in the fixture", "The work checks itself"],
            ["Someone asks for screws and hears nothing", "Something is wrong in how you supply each other"],
            ["After a call it takes half an hour before anyone comes", "Soon nobody will report anything"],
            ["The team is stuck and rings the manager", "The problem goes up a level"],
          ],
          why: "A fixture finds a defect directly, not only at the inspection. If a request gets no answer, that is a problem too. If help stays away too long, nobody asks for it any more. And what the team cannot solve must not be left lying.",
        },
        {
          q: "An operator sees a defect and pulls a cord to report it. What fits a plant that learns from such calls? Select all that apply.",
          kind: "all",
          options: [
            "A quick fix first, so that the line can carry on",
            "One person finds out what is really behind it",
            "An engineer from the office solves it for the operators",
            "A bigger problem is worked out on one sheet",
            "The signal waits until the weekly meeting",
          ],
          answers: [
            "A quick fix first, so that the line can carry on",
            "One person finds out what is really behind it",
            "A bigger problem is worked out on one sheet",
          ],
          why: "The quick fix keeps the line going, but unless someone looks further, the defect comes back. A bigger problem deserves a sheet with facts and a plan, an A3. If you wait a week or the office takes over, the operators learn nothing from it.",
        },
      ],
      situation: {
        scene: "You’re at a plant making plastic car interior parts. The plant manager proudly shows you the Lean office: a wall of 30 completed A3s, all written by the three Lean engineers. On the floor, a team leader tells you: “Problems? We write them in the shift book. Sometimes the Lean guys pick one up.”",
        ask: "What do you say to the plant manager?",
        model: "Those A3s show your Lean engineers can solve problems. The question is whether your team leaders can. Problems in the shift book wait until a specialist picks one up. What if each Lean engineer coached three team leaders through their own small A3s, from the problems in that book, with a short weekly review at the board? In half a year you’d have nine more people who can do this, and the problems would be solved where they happen.",
        rubric: [
          "Acknowledges the work but asks who is building the capability",
          "Points to the gap between the office and the floor",
          "Proposes specialists coaching team leaders rather than solving for them",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds why more kaizen events alone will not build a culture of daily improvement.",
      terms: [
        {
          term: "Four rules",
          def: "Spear and Bowen’s summary of Toyota: specified work, direct handovers, simple paths, and improvement by experiment at the lowest level.",
        },
        {
          term: "Built-in test",
          def: "A check inside the work that shows at once when something deviates from the standard.",
        },
        {
          term: "Lowest possible level",
          def: "Problems are solved by the people closest to them, with a teacher, not by specialists for them.",
        },
        {
          term: "Kaizen promotion office",
          def: "A central team of improvement specialists; useful to start, harmful if it improves for the line.",
        },
      ],
    },
  ],
};
