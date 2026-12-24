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
          q: "What is a root cause?",
          hint: 'Suppose three people each name a different cause. What test would tell you who has got hold of the deepest one?',
          options: [
            "The cause the most experienced engineer in the room names",
            "The cause that, once removed, stops the problem returning",
            "The first thing that went wrong in the whole chain of events",
            "The final answer you reach after asking five whys",
          ],
          answer: "The cause that, once removed, stops the problem returning",
          why: "A root cause is defined by what removing it does, not by who names it or how many whys it took.",
        },
        {
          q: "How do you check a 5-whys chain?",
          options: [
            "Count that the chain has five steps, as the method says",
            "Ask the operator to sign the chain off as correct",
            "Read it backwards with “therefore” between the steps",
            "Compare it with the 8D reports from last year",
          ],
          answer: "Read it backwards with “therefore” between the steps",
          why: "The therefore test shows any step that doesn’t follow from the one before.",
        },
        {
          q: "A team puts something in place to remove a problem on the line. At Toyota such an action is called a countermeasure, not a solution. Why?",
          hint: 'A solution sounds finished. What do you not know yet on the day you put it in?',
          options: [
            "It is a step that you test and may still change",
            "A countermeasure is a temporary stopgap, a solution stays",
            "A countermeasure is cheaper than a solution",
            "A solution has to be approved by management, a countermeasure does not",
          ],
          answer: "It is a step that you test and may still change",
          why: "The word keeps the team honest: the action is a hypothesis until the problem stays away.",
        },
        {
          q: "A team’s 5 whys ends in “the operator forgot”. Which follow-up questions turn that into something you can act on? Select all that apply.",
          kind: "all",
          options: [
            "Which operator was it, so we can talk to them?",
            "Why did the process let them forget?",
            "Can we remind everyone to be more careful?",
            "Why did nothing catch the slip?",
            "Can we stop here, since people make mistakes?",
          ],
          answers: ["Why did the process let them forget?", "Why did nothing catch the slip?"],
          why: "Asking what the process allowed and why nothing caught the slip leads to conditions you can change; a name or a reminder does not.",
        },
        {
          q: "Put the steps of a 5 whys in the order you do them.",
          kind: "order",
          items: [
            "Write a sharp problem statement",
            "Ask why and answer with something you checked",
            "Keep asking until you reach a cause you can act on",
            "Read the chain backwards with “therefore”",
            "Test the countermeasure and watch whether the problem stays away",
          ],
          why: "A sharp statement first, checked answers next, the therefore test before the action, and the test of the countermeasure last.",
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
          q: "Two teams do a 5 whys on the same scrap problem, separately. What usually happens?",
          options: [
            "They reach the same root cause, since the method is fixed",
            "The team with more engineers finds the true cause",
            "Both stop at five whys and agree on the action",
            "They end with different chains and different causes",
          ],
          answer: "They end with different chains and different causes",
          why: "The chain depends on which answer the group picks at each why, and that depends on who is in the room.",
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
          q: "A team finishes a fishbone with a long list of candidate causes and little time. What is the best next step?",
          hint: 'Time is short and not everything can be tested. How do you shorten the list before testing anything, without guessing?',
          options: [
            "Test the candidates one by one in the order they were written down",
            "Vote on the three most likely candidates and test those first",
            "Use facts on where and when the problem occurs to see which candidates fit",
            "Let the most senior engineer pick which candidates to test",
          ],
          answer: "Use facts on where and when the problem occurs to see which candidates fit",
          why: "The diagram only lists possibilities. Facts about where and when the problem occurs remove the candidates that do not fit, so you do not test them all.",
        },
        {
          q: "The 5 whys means asking why again and again about a problem until you reach the cause. What is researcher Alan Card’s main criticism of that method?",
          options: [
            "It takes a lot of time for a busy production team on a normal shift",
            "It gives no figures on how much scrap arises per cause",
            "It works for problems with people, but not for technical breakdowns",
            "It follows one chain, while problems often have several causes",
          ],
          answer: "It follows one chain, while problems often have several causes",
          why: "One chain can’t show several contributing causes, and which chain you get depends on who asks.",
        },
        {
          q: "What is a note on the fishbone?",
          options: [
            "A candidate cause that still needs facts",
            "A proven cause the team agreed on",
            "An action for the next shift to carry out",
            "The problem itself, which sits in the head of the fish",
          ],
          answer: "A candidate cause that still needs facts",
          why: "The diagram collects possibilities; facts and tests decide which are true.",
        },
        {
          q: "The “man” bone fills up with names of operators. What do you do?",
          options: [
            "Remove the bone and focus on the machine and method bones",
            "Rewrite each note as a condition, such as training or method",
            "Let the team leader speak to each operator after the session",
            "Vote on which operator is the most likely cause",
          ],
          answer: "Rewrite each note as a condition, such as training or method",
          why: "People work inside a process; the cause to fix is the condition that let the error happen.",
        },
        {
          q: "Match each note from a paint-shop fishbone to the bone it belongs on.",
          kind: "match",
          pairs: [
            ["The extraction filters have not been changed in time", "Machine"],
            ["The hall humidity is high", "Mother nature"],
            ["Nobody was trained on the new paint", "Man"],
            ["Wiping cloths are reused", "Method"],
          ],
          why: "A filter is equipment, humidity is the environment, training is about people and skills, and reusing cloths is a way of working.",
        },
        {
          q: "Put the three moves of a root-cause search in the order you make them.",
          kind: "order",
          items: [
            "Widen with a fishbone: all candidates on the table",
            "Narrow with facts: which candidates fit where and when",
            "Deepen with 5 whys on each candidate that survives",
          ],
          why: "First widen, then narrow with facts, and only then dig deep into what is left.",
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
          q: "Leaks appear on parts from machining centre 2 (a computer-controlled milling and drilling machine) but not from machining centre 1. Both use the same casting lots. Which theory does this data weaken most?",
          options: [
            "A worn drill or tap on centre 2",
            "Porous castings from the supplier",
            "A program change made on centre 2 last month",
            "A different coolant mix used on centre 2",
          ],
          answer: "Porous castings from the supplier",
          why: "The same castings are fine on centre 1, so a supplier cause must also explain why centre 1 has no leaks.",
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
          q: "A mould with eight cavities has made 8,000 parts, with 400 rejects. Cavity 5 accounts for 280 of them. What does that tell you?",
          options: [
            "The defect is spread evenly, so look at the material first",
            "The defect is concentrated: look at what sets cavity 5 apart",
            "The eight cavities are failing alike, so the whole mould is worn",
            "Cavity 5 is the best cavity, because it is checked most closely",
          ],
          answer: "The defect is concentrated: look at what sets cavity 5 apart",
          why: "With most rejects on one cavity, the defect is local. A cause shared by every cavity would spread them evenly.",
        },
        {
          q: "The team has three theories on the board. What must the true cause explain according to the is/is-not table?",
          options: [
            "The biggest share of the defects",
            "What the most experienced engineer has seen before",
            "The cost of the problem",
            "Every “is” and every “is not” in the table",
          ],
          answer: "Every “is” and every “is not” in the table",
          why: "A cause that fits the defects but not where they are absent is not the cause.",
        },
        {
          q: "Defects are spread evenly over all machines, shifts and cavities. Where do you look first?",
          options: [
            "Something common to all: material, design or method",
            "The newest operator on the line and how they were trained",
            "The machine with the most running hours since its overhaul",
            "The night shift, because it has the least supervision",
          ],
          answer: "Something common to all: material, design or method",
          why: "An even spread means no local cause; look at what every part shares.",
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
          why: "Tools, programs, suppliers, people and maintenance jobs are the usual triggers. Same at home: “nobody touched it” usually means somebody did. Ask what changed, not who did it.",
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
          why: "The defect is the what, the left side of the kiln the where, the start date the when, and the count and trend the how much.",
        },
        {
          q: "Which of these are warning signs of a weak is/is-not analysis? Select all that apply.",
          kind: "all",
          options: [
            "The table was filled in after the team had picked its cause",
            "Theories are tested against the “is not” column",
            "The “is not” column is left half empty",
            "The table covers what, where, when and how much",
            "Nobody logged which cavity or lot a part came from",
          ],
          answers: [
            "The table was filled in after the team had picked its cause",
            "The “is not” column is left half empty",
            "Nobody logged which cavity or lot a part came from",
          ],
          why: "Filling the table in afterwards, leaving the “is not” column empty and not logging cavity or lot all stop the table from doing its job.",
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
          why: "With a monthly defect, 3 quiet weeks is what you would often see without any fix.",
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
          q: "Two fixes went in on the same day, on two lines with about the same output. Defect A used to turn up many times a shift, defect B a few times a month. Neither has been seen for a week. How strong is that week as proof that each fix works?",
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
          q: "A team claims to have found the root cause. Which evidence convinces you most?",
          hint: 'Good stories and a majority vote can both be wrong. What could you do yourself and then watch happen?',
          options: [
            "You can turn the defect on and off with the cause",
            "The defect has stopped since the day the fix went in",
            "The most senior engineer in the plant agrees with it",
            "The customer has accepted the 8D report without comments",
          ],
          answer: "You can turn the defect on and off with the cause",
          why: "On/off control rules out coincidence and other changes made at the same time.",
        },
        {
          q: "On machine 4 the cause of a defect has been removed and proven. Machines 5 and 6 are of the same type. What do you do there?",
          hint: 'Machines 5 and 6 resemble machine 4 but are not the same one. What do you not know yet about those two?',
          options: [
            "Read the machine 4 8D report aloud at the board to the operators",
            "Check the customer’s complaint data for machines 5 and 6",
            "See if the same cause is there and apply the fix there too",
            "Compare the results of the operators on the three machines",
          ],
          answer: "See if the same cause is there and apply the fix there too",
          why: "The same cause often lives on sister equipment and similar designs.",
        },
        {
          q: "A defective part reached the customer. In the 8D you speak of the escape point: which point is that?",
          options: [
            "The process step where the defective part is actually made",
            "The last inspection before the parts are shipped to the customer",
            "The incoming inspection at the customer’s own plant",
            "The point nearest the cause where it should have been caught",
          ],
          answer: "The point nearest the cause where it should have been caught",
          why: "Fixing detection there stops the next unknown problem going as far.",
        },
        {
          q: "A fix has proven itself on one machine. Which steps belong to preventing the defect elsewhere? Select all that apply.",
          kind: "all",
          options: [
            "Close the 8D as soon as the defects stop",
            "Update the PFMEA and the control plan",
            "Ask where else the same machine type or supplier is used",
            "Tell the operators of the fixed machine and leave it there",
            "Update the work instructions and the maintenance plan",
          ],
          answers: [
            "Update the PFMEA and the control plan",
            "Ask where else the same machine type or supplier is used",
            "Update the work instructions and the maintenance plan",
          ],
          why: "The fix has to enter the documents (PFMEA, control plan, work instructions, maintenance plan) and be read across to similar machines and suppliers.",
        },
        {
          q: "You check whether a defect has really been solved. Which term fits each situation?",
          kind: "match",
          pairs: [
            ["Putting the old condition back makes the defect return", "On/off verification"],
            ["No defects after only a very small batch", "Too little volume to judge"],
            ["The check nearest the cause did not catch it", "Escape point"],
            ["The same cause may sit on sister machines", "Read-across"],
          ],
          why: "Each situation names one idea: on/off proof, enough volume, the escape point and read-across.",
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
          q: "What does genchi genbutsu mean?",
          hint: 'Genchi is close to gemba and genbutsu to gembutsu. What do those two words stand for in the three actuals?',
          options: [
            "Write the problem down in full before you start work on it",
            "Have the experts review the reports before you decide anything",
            "Go and see the actual place and part yourself",
            "Measure the parts before they are shipped",
          ],
          answer: "Go and see the actual place and part yourself",
          why: "You understand a problem by seeing it where it happens, not from a report.",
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
          why: "An open question about the process invites people to show what they know; the others sound like blame.",
        },
        {
          q: "Why stand still at one spot and watch many cycles?",
          options: [
            "It lets the operator see you watch the cycles to check their work",
            "It is a fixed rule in most plant safety procedures for visitors",
            "It saves time compared with walking up and down the line",
            "Patterns between cycles only show when you watch many in a row",
          ],
          answer: "Patterns between cycles only show when you watch many in a row",
          why: "One cycle shows what happens once; ten show what varies, and where the waste is.",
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
          q: "Match each way a gemba walk goes wrong to what to do instead.",
          kind: "match",
          pairs: [
            [
              "A manager talks all the way and operators go quiet",
              "Say up front you are looking at the process, not at them",
            ],
            [
              "Going once, seeing nothing and going back to the screen",
              "Return and watch many cycles at one spot",
            ],
            [
              "Writing down an impression as if it were a fact",
              "Keep what you saw apart from what you were told",
            ],
          ],
          why: "Each failure has its own remedy: say what the walk is for, watch long enough to see patterns, and keep seeing and hearing apart.",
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
          q: "What is the point of cause?",
          hint: 'A defect can be found late and made early. Going back up the flow, which spot are you looking for?',
          options: [
            "The department with the highest scrap cost",
            "The place where the problem first occurs",
            "The root cause, once the team has agreed on it",
            "The step in the 8D where containment starts",
          ],
          answer: "The place where the problem first occurs",
          why: "Breaking down narrows the problem to one place; root-cause analysis starts there.",
        },
        {
          q: "In Toyota Business Practices, what comes before analysing the root cause?",
          hint: 'Suppose you have to start on the root cause of “too much scrap” tomorrow. What are you still missing before you can begin?',
          options: [
            "Choosing the countermeasures and agreeing a budget per measure",
            "Standardising the current way of working on the lines",
            "Training the team in the problem-solving tools first",
            "Clarifying the problem, breaking it down and setting a target",
          ],
          answer: "Clarifying the problem, breaking it down and setting a target",
          why: "Steps 1 to 3 make the problem specific enough to analyse.",
        },
        {
          q: "Why break a big problem down before looking for causes?",
          options: [
            "Each small problem has few causes you can test",
            "Management wants a separate chart per department",
            "A big problem is usually caused by one single machine",
            "It spreads the work evenly over the improvement teams",
          ],
          answer: "Each small problem has few causes you can test",
          why: "A specific problem at one place has few causes; a plant-wide one mixes dozens.",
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
          q: "A team wants to get from “too much scrap in the plant” to one place to work on. Which things show that this is going badly? Select all that apply.",
          kind: "all",
          options: [
            "The target names what, how much and by when",
            "The team goes from “scrap 4.8%” straight to a fishbone",
            "The count of rejected pieces is checked against their cost",
            "Scrap is booked per shift, so it cannot be split by machine or defect",
            "The problem being worked on is still “scrap in general”",
          ],
          answers: [
            "The team goes from “scrap 4.8%” straight to a fishbone",
            "Scrap is booked per shift, so it cannot be split by machine or defect",
            "The problem being worked on is still “scrap in general”",
          ],
          why: "Skipping the breakdown, data that cannot be split and a problem that stays plant-wide all keep the team from one specific place.",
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
          q: "A team wants to show with confidence that a defect rate is below 0.5%. Another team only wants to show it is below 5%. How do their needs compare?",
          options: [
            "The first team needs fewer good parts, because a lower rate leaves less to prove",
            "The first team needs many more good parts in a row without a defect",
            "Both need the same number, since the confidence level is the same",
            "The number depends on the operator, not on the rate",
          ],
          answer: "The first team needs many more good parts in a row without a defect",
          why: "By the rule of three, the number of good parts grows as the rate you want to claim shrinks, so below 0.5% needs far more parts than below 5%.",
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
          q: "A team follows weekly scrap on a run chart. Which pattern points to a real shift?",
          options: [
            "A long run of points on one side of the centre line",
            "One point lying far away from the other points",
            "The last point being the lowest on the chart",
            "Two points in a row that both move in the same direction",
          ],
          answer: "A long run of points on one side of the centre line",
          why: "A sustained run, about 8 points as a rule of thumb, is unlikely by chance.",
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
          why: "You compare with normal variation, rule out other changes and trust the measurement. A manager’s approval or the best day proves nothing.",
        },
        {
          q: "A team wants to know whether a change has really lowered scrap. What does each term it uses mean?",
          kind: "match",
          pairs: [
            ["Normal variation", "The day-to-day movement when nobody touches the process"],
            ["Run chart", "The daily values in time order with a centre line"],
            ["Rule of three", "With zero defects in n parts, the rate is below about 3 / n"],
            ["Gauge R&R", "How much of the tolerance the measurement error eats up"],
          ],
          why: "Each term names one tool: the spread to expect, the chart to see it on, the sample size for rare defects and the check of the gauge.",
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
          q: "An engineer tests temperature with pressure held fixed, then pressure with temperature held fixed. What can this approach miss?",
          options: [
            "Nothing, as long as you test the factors one by one and carefully",
            "The effect of temperature on its own",
            "The effect of pressure on its own",
            "The best combination, when the two factors interact",
          ],
          answer: "The best combination, when the two factors interact",
          why: "One-factor-at-a-time never tests the corners where both are changed, so it misses interactions: cases where one setting only helps at a certain value of the other.",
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
          q: "A team plans a full factorial at two levels and then wants to add one more factor. What happens to the number of runs?",
          options: [
            "It goes up by one run, for the new factor in the plan",
            "It stays the same, because the existing runs are shared",
            "It grows by half, since half the runs are repeated",
            "It doubles, as the new factor meets every combination",
          ],
          answer: "It doubles, as the new factor meets every combination",
          why: "Each new factor is combined with every earlier combination at both its levels, so the number of runs doubles.",
        },
        {
          q: "In a 2×2 test the pull strength is measured for every combination of A and B. How do you find the main effect of A?",
          hint: 'You want to know what A does, apart from B. Which runs do you set against each other, and how many do you use?',
          options: [
            "Average the runs at high A, then subtract the average of the runs at low A",
            "Take the best run and subtract the worst run of the test",
            "Average the four runs and compare that average with the target",
            "Compare the two runs at low B with one another and set aside the two at high B",
          ],
          answer: "Average the runs at high A, then subtract the average of the runs at low A",
          why: "The main effect is the average response at the high level minus the average at the low level, using all runs.",
        },
        {
          q: "A higher temperature helps at low pressure but hurts at high pressure. What kind of effect between the two factors is this?",
          options: [
            "Two large main effects that you can simply add up for any setting",
            "Confounding: the two factors were changed together in the same runs by mistake",
            "An interaction: the effect of one factor depends on the level of the other",
            "Noise: the factors cancel one another out in the repeated runs",
          ],
          answer: "An interaction: the effect of one factor depends on the level of the other",
          why: "On an interaction plot, the lines for the two levels of the other factor are not parallel.",
        },
        {
          q: "An engineer wants to run the trial from low to high setting in order. Why do you randomise the run order?",
          options: [
            "To save time on the changeovers between the runs",
            "So that drift over time does not look like a factor effect",
            "Because the statistics software needs a random order to run",
            "To cut the number of runs without losing information",
          ],
          answer: "So that drift over time does not look like a factor effect",
          why: "Warm-up, tool wear and material lots change over time; random order spreads them over all factors.",
        },
        {
          q: "An engineer is going to vary several machine settings at once in a trial. What belongs to a good set-up of that trial? Select all that apply.",
          kind: "all",
          options: [
            "Pick levels so close together that the machine hardly changes",
            "Repeat runs to see how much noise there is",
            "Run the combinations in the most convenient order",
            "Pick levels wide enough to show an effect but safe to run",
            "Screen many settings with a fraction of all the combinations",
          ],
          answers: [
            "Repeat runs to see how much noise there is",
            "Pick levels wide enough to show an effect but safe to run",
            "Screen many settings with a fraction of all the combinations",
          ],
          why: "Repeats show the noise, wide but safe levels show an effect, and a fraction of all combinations (fractional factorial) screens many settings in fewer runs.",
        },
        {
          q: "An engineer explains to you how he sets up a trial with machine settings. Which description goes with each term he uses?",
          kind: "match",
          pairs: [
            ["Level", "A value you test, such as low or high"],
            ["Response", "What you measure, such as the defect rate"],
            ["OFAT", "Changing one setting at a time from the old setting"],
            ["Fractional factorial", "Seven factors screened in eight runs"],
          ],
          why: "Each term names a part of the plan: a tested value, the measured result, the one-at-a-time habit and the screening shortcut.",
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
          q: "A team can run one big trial every two weeks, or small trials of a day each, several a week. What is the main benefit of the small trials?",
          hint: 'Compare what you have learned after two weeks in both cases, above all if your first idea is wrong.',
          options: [
            "They need no written prediction, since they are so small",
            "More turns of the cycle in the same weeks, each cheap to undo",
            "They give more precise answers than one big trial would",
            "They need no check afterwards, since the effect is obvious",
          ],
          answer: "More turns of the cycle in the same weeks, each cheap to undo",
          why: "Small trials are cheap to undo and quick to read, so the team learns from many more cycles in the same time.",
        },
        {
          q: "Besides the countermeasure, what belongs in the Plan step?",
          options: [
            "The list of people to thank when it is done",
            "The final work instruction for the lines",
            "The audit date for the new standard",
            "A prediction of the result you expect",
          ],
          answer: "A prediction of the result you expect",
          why: "The prediction is what you check against; without it there is nothing to learn.",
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
          q: "Why did Deming prefer PDSA to PDCA?",
          hint: 'Compare the two words: Check and Study. What do you do when studying that you skip when ticking off?',
          options: [
            "PDSA is the official name for the cycle at Toyota plants",
            "Study adds an extra step for training the whole team on it",
            "“Study” stresses learning, not inspecting",
            "PDCA had been patented by Shewhart in the United States",
          ],
          answer: "“Study” stresses learning, not inspecting",
          why: "Deming felt “check” suggests inspection; the point is to learn from the gap between prediction and result.",
        },
        {
          q: "A trial missed its prediction. Which of these belong in the Act step? Select all that apply.",
          kind: "all",
          options: [
            "Standardise the change anyway, so the effort is not wasted",
            "Go back to Plan with what you now know",
            "File it as a failure and drop the problem",
            "Adjust the countermeasure and go round again",
            "Treat the miss as information about your picture of the cause",
          ],
          answers: [
            "Go back to Plan with what you now know",
            "Adjust the countermeasure and go round again",
            "Treat the miss as information about your picture of the cause",
          ],
          why: "When the prediction missed, Act is: go back to Plan with an adjusted countermeasure and learn from the gap. Standardising a change that did not work, or dropping the problem, ends the learning.",
        },
        {
          q: "Match each situation to the PDCA mistake it shows.",
          kind: "match",
          pairs: [
            ["Change after change goes in and nobody looks at the result", "Skipping Check"],
            [
              "The plan says only “expect better”, so every result looks like success",
              "A prediction nobody can fail",
            ],
            ["The trial runs on all lines for a month", "Not small enough to read or undo"],
          ],
          why: "Each situation breaks one rule of the cycle: check every change, predict something checkable and do it small.",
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
          q: "An A3 has a strong countermeasure on the right, but the current-condition box on the left says only “performance is poor”. What is wrong?",
          options: [
            "The countermeasure should be on the left side of the sheet",
            "Nothing is wrong, as long as the countermeasure works in the end",
            "The countermeasure is too big for an A3 and belongs in a separate project plan",
            "Nothing on the left shows the countermeasure fits",
          ],
          answer: "Nothing on the left shows the countermeasure fits",
          why: "Every box has to follow from the one before. A vague current condition means the countermeasure rests on an opinion.",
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
          q: "A team has filled in the right side of its A3. What does the follow-up box hold?",
          options: [
            "The list of earlier countermeasures this team has tried on the line",
            "How the result will be checked against the prediction, and what comes next",
            "The names of the people who reviewed and signed the A3 sheet",
            "The costs spent on the analysis and the data collection so far",
          ],
          answer: "How the result will be checked against the prediction, and what comes next",
          why: "Follow-up says how the result will be checked against the prediction and what happens next, such as standardising and sharing.",
        },
        {
          q: "What does the left side of an A3 correspond to?",
          options: [
            "The Plan step: background, current condition, target and analysis",
            "The Do step: what the team did on the floor, in the order they did it",
            "The Check step: the charts made after the change",
            "The Act step: building the countermeasure into the standard",
          ],
          answer: "The Plan step: background, current condition, target and analysis",
          why: "The left side understands the problem; the right side proposes countermeasures, plans them and checks the result.",
        },
        {
          q: "Who writes the A3?",
          options: [
            "The consultant, to save the team time and get it right first time",
            "The quality department, so the analysis is written in one style",
            "The plant manager, once the whole project is finished and closed",
            "The owner of the problem, with feedback from those affected",
          ],
          answer: "The owner of the problem, with feedback from those affected",
          why: "Writing it is how the owner learns; nemawashi brings in everyone affected.",
        },
        {
          q: "What is nemawashi?",
          hint: 'Think of a meeting where nobody is surprised. What happened before it?',
          options: [
            "The final sign-off of the A3 by the responsible manager",
            "The follow-up box at the bottom right of the A3 sheet",
            "Talking a proposal through with those affected first",
            "A Japanese name for asking why five times",
          ],
          answer: "Talking a proposal through with those affected first",
          why: "Nemawashi prepares the ground, so the decision itself goes quickly and holds.",
        },
        {
          q: "Match each box on the left side of an A3 to what it holds.",
          kind: "match",
          pairs: [
            ["Background", "Why the problem matters to the business"],
            ["Current condition", "How the process works now, with numbers and the point of cause"],
            ["Target", "What, how much and by when, written as a result"],
            ["Analysis", "The root cause, shown with the simplest tool that makes it clear"],
          ],
          why: "Each box answers one question: why it matters, how it is now, what you want and what causes the gap.",
        },
        {
          q: "Which of these are signs of an A3 that has become a form? Select all that apply.",
          kind: "all",
          options: [
            "The boxes follow from one another",
            "The A3 was written after the work, as a report for the wall",
            "The owner talked it through with those affected before deciding",
            "A software template with twelve boxes, filled in to complete the form",
            "A countermeasure fixes something the analysis did not find",
          ],
          answers: [
            "The A3 was written after the work, as a report for the wall",
            "A software template with twelve boxes, filled in to complete the form",
            "A countermeasure fixes something the analysis did not find",
          ],
          why: "A report written afterwards, boxes filled in to complete a template and a countermeasure without a cause on the left all show an A3 that is not used for thinking.",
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
          q: "A supplier sorts a batch by eye and ships the parts it passes. How many of the bad parts should it expect to slip through?",
          options: [
            "A small share, often 10–20%",
            "Nothing slips through, since the whole batch was checked",
            "Most of them, since eyes cannot find defects",
            "Half of them, since sorting by eye is a coin toss",
          ],
          answer: "A small share, often 10–20%",
          why: "People sorting by eye miss some defects, often 10–20% as a rule of thumb, so containment is leaky.",
        },
        {
          q: "The team wants to close D4, the root-cause step. When is that step really complete?",
          options: [
            "When the whole team agrees on the most likely cause",
            "When the operator has signed the new training record",
            "When occurrence and escape causes are both proven",
            "When the customer stops sending complaints about it",
          ],
          answer: "When occurrence and escape causes are both proven",
          why: "A root cause explains why the part was made bad and why it got through, and is proven, not voted on.",
        },
        {
          q: "A draft 8D names “operator error” as the root cause. What is the strongest follow-up question?",
          options: [
            "Which operator was it, and how long have they worked here?",
            "Has the operator been retrained and signed the instruction?",
            "Has the operator received a warning before for the same mistake?",
            "Why did the process allow it, and why was it not caught?",
          ],
          answer: "Why did the process allow it, and why was it not caught?",
          why: "Human error is a symptom; the cause is the process design that made the error possible and invisible.",
        },
        {
          q: "After the complaint the customer demands that you keep sorting. Why is a 100% sort not a permanent corrective action?",
          options: [
            "Customers in automotive do not accept sorting as a measure",
            "It misses some defects and leaves the cause in place",
            "Sorting is too expensive to keep up for long",
            "It needs its own separate 8D report to be approved",
          ],
          answer: "It misses some defects and leaves the cause in place",
          why: "Sorting is containment; the process still makes the defect.",
        },
        {
          q: "A customer has received bad parts and you handle it with an 8D, a fixed series of steps. Put these steps in the right order.",
          kind: "order",
          items: [
            "Describe the problem in numbers",
            "Keep the described bad parts away from the customer",
            "With the customer protected, find the cause",
            "Choose and prove an action against that cause",
            "Update documents and similar processes to match it",
          ],
          why: "The problem is described first, then contained, then the cause is found, the permanent action chosen and proven, and finally recurrence is prevented.",
        },
        {
          q: "Which of these belong to D7, preventing recurrence? Select all that apply.",
          kind: "all",
          options: [
            "Retrain the operator who made the error",
            "Update the FMEA",
            "Update the control plan",
            "Add a visual sort to the batches",
            "Update the work instructions",
            "Check sister processes",
          ],
          answers: [
            "Update the FMEA",
            "Update the control plan",
            "Update the work instructions",
            "Check sister processes",
          ],
          why: "D7 updates the FMEA, the control plan and the work instructions and checks sister processes. Retraining and more sorting do not remove the cause.",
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
          q: "A team leader puts her problem, cause and plan on one sheet (an A3). You review it and her analysis of the cause is weak. What helps her most?",
          options: [
            "Rewriting the analysis for her so the A3 becomes stronger",
            "Asking how she knows the cause, and sending her to check",
            "Approving the sheet, because the countermeasure looks sensible",
            "Asking the engineering department to take the A3 over",
          ],
          answer: "Asking how she knows the cause, and sending her to check",
          why: "The A3 develops the person who writes it. Rewriting it for her solves this problem and teaches nothing.",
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
          q: "A reviewer goes through an A3 box by box. Which question belongs to the current-condition box?",
          hint: 'This box describes what is there now, not yet why or what you will do. What do you want to be able to check there?',
          options: [
            "Is the target a result, with a number and a date, not an action?",
            "Does the countermeasure address a confirmed cause from the analysis?",
            "Does it show facts from the floor and a point of cause, not opinions?",
            "Is the background linked to a business goal of the plant?",
          ],
          answer: "Does it show facts from the floor and a point of cause, not opinions?",
          why: "The current condition shows how the process works now, with facts from the floor and the point of cause rather than opinions. The other questions belong to other boxes.",
        },
        {
          q: "An A3’s problem statement reads: “We need a new dryer.” What is wrong with it?",
          options: [
            "It should name the dryer supplier and price",
            "It names a solution before any analysis",
            "It is too short for the background box",
            "It should be written by the department that maintains the dryer",
          ],
          answer: "It names a solution before any analysis",
          why: "A disguised solution skips the analysis; the problem should describe what is seen, with numbers.",
        },
        {
          q: "An A3 lists nine countermeasures, all started in the same week. What is the main risk?",
          options: [
            "The A3 sheet will be far too full to read at a glance",
            "The countermeasures together cost too much for the department’s budget",
            "The team will run out of time for training",
            "Nobody can tell which change caused the result",
          ],
          answer: "Nobody can tell which change caused the result",
          why: "Shotgun countermeasures mix their effects; you can’t learn which one worked or keep only that one.",
        },
        {
          q: "A department head and the team pass an A3 target back and forth, each adding what they know, until it fits both. What is that way of working called?",
          options: [
            "Catchball: passing a proposal between levels until both agree",
            "Nemawashi: informing everyone one by one beforehand, before the A3 goes to the meeting",
            "Top-down deployment: the department head sets the target and the team carries it out",
            "Management sign-off: the A3 is approved before it is carried out",
          ],
          answer: "Catchball: passing a proposal between levels until both agree",
          why: "Each level adds what it knows; the agreement that comes out of it holds.",
        },
        {
          q: "Which of these are good review questions for an A3 owner? Select all that apply.",
          kind: "all",
          options: [
            "Can you rewrite this box so it reads better?",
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
          why: "A good review question sends the owner back to the facts and the prediction. Offering to rewrite or draft a box takes the pen out of their hand.",
        },
        {
          q: "A mentor reviews an A3, a plan on one sheet, and makes these remarks. What idea is behind each remark?",
          kind: "match",
          pairs: [
            [
              "The owner has to solve a problem across departments they do not manage",
              "Responsibility without authority",
            ],
            ["An A3 filled in neatly for the file", "Reviewed for neatness, not logic"],
            ["What matters more on an A3 than its fixed boxes", "The thinking and the conversation"],
          ],
          why: "Each remark belongs to one idea: being responsible without being the boss, judging an A3 on its looks, and what Shook says it is about: the thinking and the conversation.",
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
          why: "Research on kaizen events ties lasting results to follow-up in the work area.",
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
          q: "A manager approves a kaizen event in the packing area. He adds: “The team can stay on their normal shifts and join when the line allows it.” What is the best reply?",
          options: [
            "Add a week, so that the team can fit the event in around the orders",
            "Let engineers run the days, so that the operators can stay on the line",
            "Arrange cover now, so that the team is off the line during the event",
            "Free the team on day one, so that they learn the method and then do shifts",
          ],
          answer: "Arrange cover now, so that the team is off the line during the event",
          hint: "Think about what the people in the team have to do on each day of the event.",
          why: "An event is a team working on one area for a few days in a row. They have to be released from their normal work beforehand, or the days turn into interrupted meetings.",
        },
        {
          q: "What is the difference between daily kaizen and a kaizen event?",
          hint: 'Look at who does it, for how long, and how big the step is. Compare those three for both.',
          options: [
            "Daily kaizen is small steps by the team; an event is a few days on one area",
            "Daily kaizen is done by managers; an event is done by operators on the floor",
            "Daily kaizen saves money; an event mainly improves safety in the work area",
            "Daily kaizen needs a consultant; an event can be run by the team alone",
          ],
          answer: "Daily kaizen is small steps by the team; an event is a few days on one area",
          why: "Both are kaizen; they differ in size, rhythm and who does the work.",
        },
        {
          q: "What does research on kaizen events find about their results?",
          options: [
            "They pay back within the first month",
            "Lasting results depend on follow-up in the work area",
            "They work better in plants with fewer than 100 people than in big ones",
            "Their results last longer than those of daily kaizen",
          ],
          answer: "Lasting results depend on follow-up in the work area",
          why: "Glover, Farris and Van Aken (2015) studied whether event results hold, and tie it to follow-up and continuous improvement in the work area.",
        },
        {
          q: "For which change is a kaizen event the best fit?",
          options: [
            "A loose bolt on one conveyor guide that often vibrates out",
            "A label printer at packing that keeps jamming for the operators",
            "A missing tool hook that the team can put up in its own area",
            "A new layout for one cell that needs many people at once",
          ],
          answer: "A new layout for one cell that needs many people at once",
          why: "Small problems belong to daily kaizen; an event pays when many hands must work on one area together.",
        },
        {
          q: "A plant is going to improve one area intensively over a few days (a kaizen event). Put what happens in order.",
          kind: "order",
          items: [
            "Choose the area and set a target from data",
            "Teach the team the method and go and look together",
            "Work out why things run the way the team saw",
            "Try changes against those causes on the floor",
            "Write down what worked and present it",
          ],
          why: "The preparation weeks come first. Then the days run from training and going to see, through analysis and trying changes, to standardising and presenting.",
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
          why: "Each term has its own job: kaizen is the habit, the andon surfaces a problem, the list carries the event on and the board collects daily ideas.",
        },
        {
          q: "A plant has run kaizen events for a year and the gains keep slipping back. Which of these fit that picture? Select all that apply.",
          kind: "all",
          options: [
            "A wall of photos next to results that slipped back",
            "Open actions with an owner who checks them at the board",
            "A 30-day list that is half done after three months",
            "Daily kaizen on the idea board next to the events",
            "Gains that hold because the team leader follows up",
          ],
          answers: [
            "A wall of photos next to results that slipped back",
            "A 30-day list that is half done after three months",
          ],
          why: "Photos with results that slipped back and a list left half done are the usual signs of events without follow-up. An owner who checks, daily kaizen and follow-up are what make the gains hold.",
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
          q: "Where do you start walking the value stream?",
          options: [
            "At shipping, then upstream to the raw material",
            "At the raw material store, following the parts",
            "At the step with the longest lead time, working both ways",
            "In the planning office, with the ERP data",
          ],
          answer: "At shipping, then upstream to the raw material",
          why: "Starting at the customer end keeps the map tied to what the customer actually takes.",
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
          why: "It shows how long a part is in the plant against how long it is actually worked on.",
        },
        {
          q: "What is a value stream map mainly for?",
          options: [
            "Documenting the processes in the plant for the auditor",
            "Deciding which improvements to make first",
            "Calculating the cost price per product",
            "Showing the plant layout to new employees on their first day",
          ],
          answer: "Deciding which improvements to make first",
          why: "The current and future state lead to a plan of kaizen events and projects.",
        },
        {
          q: "Match each symbol or place on a value stream map to what it shows.",
          kind: "match",
          pairs: [
            [
              "Process box with a data box",
              "A step, with its cycle time, changeover time, uptime and operators",
            ],
            ["Triangle with an I", "Stock waiting between steps, with the count"],
            ["Striped arrow", "Push: parts made to a schedule and pushed on"],
            ["Top of the map", "Customer, supplier and production control, with the information flow"],
          ],
          why: "Each symbol or place on the map has its own meaning: the step and its data, the stock that waits, the push and the information flow.",
        },
        {
          q: "Put the steps of a value stream mapping effort in order.",
          kind: "order",
          items: [
            "Walk the stream from shipping and draw the current state",
            "Add up the stock days and the cycle times on the timeline",
            "Draw the future state",
            "Plan the kaizen events and projects to get there",
          ],
          why: "You draw the current state first, add up the timeline, draw the future state and finish with the plan of kaizen events and projects.",
        },
        {
          q: "Which of these are warning signs for a value stream map? Select all that apply.",
          kind: "all",
          options: [
            "Drawn in pencil while walking the floor from shipping",
            "Drawn in a meeting room from ERP data",
            "Ends with a ranked list of kaizen events and projects",
            "A beautiful map of the whole plant, and no plan",
            "Stock counts that do not match the floor",
          ],
          answers: [
            "Drawn in a meeting room from ERP data",
            "A beautiful map of the whole plant, and no plan",
            "Stock counts that do not match the floor",
          ],
          why: "A map from a meeting room, a map without a plan and stock counts that do not match the floor are warning signs. Walking and ending in a plan are the good habits.",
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
          why: "An early answer from authority anchors the group; quieter people with useful facts stay silent.",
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
          q: "During a session you want a root-cause board to stay factual. Which three columns do you use?",
          options: [
            "Problem, root cause, countermeasure",
            "Machines, people, materials",
            "Facts, theories, open questions",
            "Good, bad and still unknown",
          ],
          answer: "Facts, theories, open questions",
          why: "Separating facts from theories stops opinions being treated as evidence.",
        },
        {
          q: "A senior engineer says they already know the cause. What is the best response?",
          hint: 'The engineer may well be right. How do you take the idea seriously without ending the search?',
          options: [
            "Ask them to leave the room so the others can speak freely",
            "Record it as a theory and ask what would rule it out",
            "Accept their theory as the cause and plan the actions straight away",
            "Challenge their technical reasoning directly, point by point",
          ],
          answer: "Record it as a theory and ask what would rule it out",
          why: "You keep the expert engaged and hold their idea to the same standard as the rest.",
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
          why: "A theory with a predicted observation can be tested with data or a part.",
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
          why: "The session narrows the theories; the tests prove the cause.",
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
          why: "Preparation is a problem statement with numbers, data split by machine and time, the real bad parts and the people who touch the problem. A ready list of causes would start the session on opinions, and the session should stay near 60 to 90 minutes.",
        },
        {
          q: "Match each facilitator question to what it does.",
          kind: "match",
          pairs: [
            ["How do we know?", "Asks for data or a part you can hold"],
            ["What would rule this out?", "Holds an expert’s idea to the same standard of evidence"],
            ["Draw it for me", "Admits you do not follow and makes the idea visible"],
            ["What have we seen with our own eyes?", "Pulls the group back from blame to facts"],
          ],
          why: "Each question does its own job: it asks for evidence, tests an idea fairly, makes an explanation visible or moves the group from blame to facts.",
        },
        {
          q: "You lead a session to find the cause of a recurring defect, and a senior engineer thinks he already knows it. Put your steps in the right order.",
          kind: "order",
          items: [
            "Write down the problem with numbers beforehand",
            "In the room, set up columns for facts, theories and open questions",
            "Put what the engineer names in the theories column",
            "Ask about that theory what would rule it out",
            "Agree on an owner and a date for that test",
          ],
          why: "You prepare first, set up the board, then write the expert’s idea up as a theory, ask how it could be ruled out and agree who tests that and when.",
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
          q: "Operators at a plant pull the andon about 40 times a week, and it takes 25 minutes on average before anyone comes. What will most likely happen next?",
          options: [
            "Pulls will rise as operators get used to it",
            "The team leaders will start to come faster by themselves",
            "The problems will mostly solve themselves over time",
            "Operators stop pulling it and problems hide again",
          ],
          answer: "Operators stop pulling it and problems hide again",
          why: "A signal nobody answers teaches people not to signal. The problems stay; you just stop seeing them.",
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
          q: "An operator pulls the andon. How soon should the team leader be there?",
          options: [
            "By the end of the shift, after the team leader’s round",
            "At the next weekly meeting of the team",
            "Within a minute or two of the pull",
            "Within half an hour of the pull",
          ],
          answer: "Within a minute or two of the pull",
          why: "A slow response teaches operators not to pull, so a working rule is that the team leader comes within a minute or two.",
        },
        {
          q: "The researchers Spear and Bowen described Toyota with four rules on how work runs and gets better. Which rule says how improvement should happen?",
          hint: 'Three of the rules are about how the work runs. Look for the one about changing it: who does it, and how?',
          options: [
            "Work is specified in content, sequence, timing and outcome",
            "Improvement by experiment, with a teacher, at the lowest level",
            "Improvement belongs to the staff, not to the people on the line",
            "A request between people gets a direct yes-or-no answer",
          ],
          answer: "Improvement by experiment, with a teacher, at the lowest level",
          why: "The first three rules design the work; the fourth says how it is improved.",
        },
        {
          q: "A plant sets up a kaizen promotion office that does the improving for the lines. What is the main risk?",
          hint: 'Picture the line a year later, when the office is away for a week. What can the people there do themselves?',
          options: [
            "It improves things for the line, so the line never learns",
            "It costs more each year than all the savings it reports",
            "It reports to the quality manager instead of to production",
            "It runs too few kaizen events in a year to matter",
          ],
          answer: "It improves things for the line, so the line never learns",
          why: "Improvement capability has to sit with the people closest to the work.",
        },
        {
          q: "You must judge how healthy a plant’s improvement system is. Which measure says the most about it?",
          options: [
            "The total savings reported by last year’s kaizen events",
            "The number of kaizen events run in the plant per year",
            "The number of people trained in Lean tools",
            "The number of problems surfaced and solved each week",
          ],
          answer: "The number of problems surfaced and solved each week",
          why: "It shows whether problems become visible and get solved daily, which is what the system is for.",
        },
        {
          q: "At Toyota work is set up so that problems show themselves. What goes with each of these four?",
          kind: "match",
          pairs: [
            ["Built-in test", "A check inside the work that shows at once when something deviates"],
            ["An unanswered request", "A signal that something is wrong"],
            ["A slow andon response", "Teaches operators not to pull"],
            ["Escalation", "Catches what the team cannot solve"],
          ],
          why: "Each idea has its own place: the test shows the deviation, an unanswered request is a signal, a slow response kills signalling and escalation catches the rest.",
        },
        {
          q: "An operator reports a problem by pulling the signal cord (andon). What fits a plant that learns from such calls every day? Select all that apply.",
          kind: "all",
          options: [
            "A quick fix first",
            "Someone is named as owner of the root cause",
            "An engineer from the office solves it for the operators",
            "A small A3 for the bigger problems",
            "The signal waits until the weekly meeting",
          ],
          answers: [
            "A quick fix first",
            "Someone is named as owner of the root cause",
            "A small A3 for the bigger problems",
          ],
          why: "The routine is a quick fix first, an owner for the cause and a small A3 for bigger problems. An engineer solving it for the operators or a signal that waits breaks the idea of the lowest possible level.",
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
