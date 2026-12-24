// Test bank pm.analyse (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  "items": [
    {
      id: 'b1',
      topic: 'cause',
      level: 1,
      source: { lesson: 'pm.analyse.funnel', quote: 'A root cause is the deepest cause you can still act on.' },
      kind: 'gap',
      q: 'Fill in the missing word.',
      text: 'Orders leave late because the scanner cuts out: its battery is flat, because there is no charger at the packing table. The team can get no deeper and can arrange a charger themselves. The missing charger is the ___ cause.',
      accept: ['root'],
      choices: ['root', 'immediate', 'surface', 'visible', 'passing'],
      why: 'The deepest cause you can still act on is the root cause. An immediate or visible cause sits higher up, like the empty battery or the scanner cutting out; the team can still ask why there.',
    },
    {
      "id": "b2",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "At the bottom are the verified causes: for these you showed that the effect follows the cause."
      },
      "kind": "match",
      "q": "When looking for causes you go from many ideas to a few proven causes, and then to an action. Match each step to what it means.",
      "pairs": [
        [
          "Possible cause",
          "Anything the team can think of, without data"
        ],
        [
          "Likely cause",
          "Stays because the data from Measure point at it"
        ],
        [
          "Verified cause",
          "The data show that the effect follows the cause"
        ],
        [
          "Countermeasure",
          "The action against the cause, in Improve"
        ]
      ],
      "why": "The funnel runs from possible to likely to verified; the countermeasure follows in Improve."
    },
    {
      "id": "b3",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "The problem sits in the head of a fish, the possible causes sit on bones, by category."
      },
      "q": "Which tool arranges possible causes by category around the problem?",
      "options": [
        "The SIPOC with the suppliers and customers of the problem",
        "The pareto chart with a cumulative line over the causes",
        "The fishbone diagram of Ishikawa",
        "The 5 why with a chain of questions"
      ],
      "answer": "The fishbone diagram of Ishikawa",
      "why": "The fishbone arranges possible causes per heading. The pareto counts categories, the SIPOC draws boundaries and 5 why follows one chain."
    },
    {
      "id": "b4",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Multiply score by weight and add up per candidate."
      },
      "q": "You give two possible causes of late deliveries points for how strongly they affect two goals: delivery reliability (weight 6) and cost of rework (weight 2). “Late pickup” gets 7 and 2 points, “wrong address” 4 and 9. Which cause ranks first?",
      "options": [
        "Wrong address: 13 points against 9 for late pickup",
        "Late pickup: 46 points against 42 for wrong address",
        "Wrong address: 62 points against 26 for late pickup",
        "Neither: the two totals tie once you weight them"
      ],
      "answer": "Late pickup: 46 points against 42 for wrong address",
      "why": "Multiply each score by its weight and add up: late pickup 7 × 6 + 2 × 2 = 46, wrong address 4 × 6 + 9 × 2 = 42. Adding the raw scores (13 against 9) or swapping the weights turns the order around."
    },
    {
      id: 'b5',
      topic: 'cause',
      level: 2,
      source: { lesson: 'pm.analyse.choose', quote: 'The matrix chooses what you test; it never proves a cause.' },
      q: 'A cause is at the top of your cause-and-effect matrix. In the data it occurs just as often with late orders as with orders on time. What do you do?',
      options: ['Tackle it anyway, because the team gave it the highest score', 'Record the cause as not shown and test the next one on the list', 'Adjust the scores until they match the data and add up the totals again', 'Keep measuring for longer until a difference between the two groups does appear'],
      answer: 'Record the cause as not shown and test the next one on the list',
      why: 'The matrix puts opinions in order and chooses what you test; it proves nothing. If the cause occurs just as often with late and timely orders, it does not explain the difference. Tweaking scores or measuring on until it fits is working towards the answer.',
    },
    {
      "id": "b6",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "If the cause is clear and the fix cheap and reversible, you do a quick fix and measure whether it works."
      },
      "q": "A quarterly overview goes to the customer with a wrong date column. Nobody is harmed by it, the cause is known and the fix is a small, reversible change in the template. What do you choose?",
      "options": [
        "A root-cause study with a fishbone, to rule out recurrence",
        "Set a time-box of three weeks for a thorough analysis",
        "Recall the overviews sent and send them again as containment to the customers",
        "Change the template at once and measure whether the error stays away"
      ],
      "answer": "Change the template at once and measure whether the error stays away",
      "why": "A clear cause with a cheap, reversible fix is a quick fix: do it and measure. A big study or a recall is more than the case asks for."
    },
    {
      id: 'b7',
      topic: 'cause',
      level: 3,
      source: { lesson: 'pm.analyse.delivery', quote: 'if you are designing something entirely new, DMADV (Define, Measure, Analyse, Design, Verify) or a stage-gate fits better than DMAIC.' },
      kind: 'best',
      q: 'A grid operator wants to set up a service that does not exist yet: letting customers sell their own power back. A colleague wants to run it like an ordinary improvement project, with DMAIC. What is the best proposal?',
      options: ['Choose a design approach, such as DMADV or a stage-gate', 'Keep DMAIC, with a light analysis of the risks', 'Keep DMAIC and first look into the current losses', 'Start building at once and skip the analysis'],
      answer: 'Choose a design approach, such as DMADV or a stage-gate',
      close: 'Keep DMAIC, with a light analysis of the risks',
      why: 'With something wholly new the design comes first: DMADV (Define, Measure, Analyse, Design, Verify) or a stage-gate fits better then. DMAIC with a light analysis wins when you only deliver something that exists, such as a bought system.',
    },
    {
      "id": "b8",
      "topic": "cause",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.delivery",
        "quote": "In a fit-gap you lay the new solution next to the requirements and the current process from Measure."
      },
      "kind": "all",
      "q": "A hospital pharmacy gets a new ordering system in three months. Your project has fixed phases: first analyse, then prepare the switch, and watch over it after the start. Which jobs do you already do while analysing? Tick all that apply.",
      "options": [
        "Work out what it costs if the link with the wholesaler is late, and who watches it",
        "Draw what has to be finished before the first order can go through the new system",
        "Check for each of the pharmacists’ requirements whether the system meets it as delivered",
        "Write out hour by hour who does what in the system on the switch day",
        "Test after go-live whether the link with the wholesaler works, and report that"
      ],
      "answers": [
        "Work out what it costs if the link with the wholesaler is late, and who watches it",
        "Draw what has to be finished before the first order can go through the new system",
        "Check for each of the pharmacists’ requirements whether the system meets it as delivered"
      ],
      "why": "While analysing you find out what can block the switch: risks with someone watching them, what depends on what and which demands the system cannot meet. The hourly schedule for the switch day belongs to preparing, testing after the start to watching over it."
    },
    {
      "id": "b9",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "the answer depends on who asks, the chain stops where the asker can act"
      },
      "q": "Two teams separately use 5 whys to find the cause of the same complaint. One ends at a form, the other at the planning. What is the most likely explanation?",
      "options": [
        "Each chain follows who is asking and what they can change",
        "One team stopped too soon, as the answer is only right after five whys",
        "A complaint has one root cause, so one of the two is wrong",
        "The teams should have worded their first question differently"
      ],
      "answer": "Each chain follows who is asking and what they can change",
      "why": "With 5 whys the outcome depends on who asks, the chain stops where that person can act, and causes that work together stay out of sight. So both may play a part. Test them with data."
    },
    {
      "id": "b10",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "Take the evidence to the owner first, in private, with a question: “whose number is this?”."
      },
      "kind": "best",
      "q": "A verified cause lies in the policy of a manager who is a peer of your sponsor. What is the best first step?",
      "options": [
        "Put the cause in the report and let the steering group decide",
        "Ask the sponsor to instruct that manager, since she has the authority",
        "Show the evidence in private to that manager and ask whose number it is",
        "Leave the cause out of the report, since it falls outside the scope"
      ],
      "answer": "Show the evidence in private to that manager and ask whose number it is",
      "close": "Ask the sponsor to instruct that manager, since she has the authority",
      "why": "First the owner in private with the question of whose number it is gives them a chance to correct. The sponsor first is the close alternative and wins if the owner has refused before or the sponsor’s authority is needed."
    },
    {
      "id": "b11",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "The line always ends at 100%."
      },
      "kind": "gap",
      "q": "Fill in the missing number.",
      "text": "A pareto of complaints has a line that adds up the shares. Above the last bar that line stands at ___ percent.",
      "accept": [
        "100",
        "hundred"
      ],
      "choices": [
        "100",
        "80",
        "50",
        "20"
      ],
      "why": "The line adds up the shares of all kinds, and together they are the whole problem. The 80 and 20 come from a rule of thumb about uneven spreads, not from the end of the line."
    },
    {
      "id": "b12",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "Juran called the few categories that cause most of the loss “the vital few” and the rest the trivial many."
      },
      "kind": "match",
      "q": "A pareto shows kinds of error as bars from large to small, with a line that adds them up. Match each term that goes with it to what it means.",
      "pairs": [
        [
          "Vital few",
          "The few categories that make most of the loss"
        ],
        [
          "80/20 rule",
          "A rule of thumb about uneven spreads, not a law"
        ],
        [
          "Bend in the line",
          "The point after which each next bar adds little"
        ],
        [
          "Flat chart",
          "No single kind stands out"
        ]
      ],
      "why": "The vital few are the handful of kinds with most of the loss. 80/20 is a rule of thumb. After the bend another bar pays off little. If the chart is flat, there is no kind to pick out."
    },
    {
      "id": "b13",
      "topic": "pareto",
      "level": 1,
      "variant": "pm.analyse.pareto#r0",
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "Here the line is at 61% after two bars and at 76% after three, after that a bar adds less than 12 percentage points."
      },
      "kind": "mc",
      "q": "A pareto of 50 complaints has bars of 16, 12, 11, 6, 3 and 2. Where does the cumulative line stand at the third bar, in percent?",
      "options": [
        "22%",
        "56%",
        "78%",
        "90%"
      ],
      "answer": "78%",
      "why": "16 + 12 + 11 = 39, and 39 ÷ 50 = 78%. 22% is the third bar on its own, 56% stops at the second bar and 90% includes the fourth bar."
    },
    {
      "id": "b14",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "First fix the categories: each record belongs to exactly one, they do not overlap and “other” stays small."
      },
      "kind": "order",
      "q": "You are building a pareto: a bar chart that shows which kind of error happens most often. Put the steps in the right order.",
      "items": [
        "Fix the kinds of error, so that each error belongs to exactly one kind",
        "Count how often each kind happens, with tallies or from the system",
        "Sort the bars from large to small, with “other” at the end",
        "Work out the running percentage of all errors from left to right",
        "Split the largest bar further, for example by shift or region"
      ],
      "why": "Without fixed kinds there is nothing to count. You sort before you add up percentages, and splitting comes last: you do it on the largest bar."
    },
    {
      "id": "b15",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Stratifying is splitting the data by a factor to see whether the problem piles up in one group."
      },
      "q": "You split the same 50 returns in four ways. Which group is furthest above its share of the orders?",
      "options": [
        "South region: 20 of the returns, 10% of the orders",
        "Night shift crew: 35 of the returns, 60% of the orders",
        "Web shop: 40 of the returns, 80% of the orders",
        "Export: 15 of the returns, 25% of the orders"
      ],
      "answer": "South region: 20 of the returns, 10% of the orders",
      "hint": "Turn the returns into a share of 50 first.",
      "why": "South has 20 / 50 = 40% of the returns from 10% of the orders. The night shift has 70% from 60%, the web shop 80% from 80% and export 30% from 25%. A concentration is measured against the group’s share, not by its count."
    },
    {
      "id": "b16",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Let a second person classify ten records to check that you agree."
      },
      "q": "You built six categories for a pareto from a sample of 30 free-text records. A second person classifies ten records and puts four of them in another category than you did. What do you do next?",
      "options": [
        "Count anyway: ten records are too few to judge the categories",
        "Use the second person’s choices, since a fresh eye is more objective",
        "Put the four disputed records in an “other” bar and carry on",
        "Sharpen the category definitions where you differ, then check again"
      ],
      "answer": "Sharpen the category definitions where you differ, then check again",
      "why": "Four of ten different means the categories are not yet clear enough to count. Sharpen the definitions where you differ and test again on new records. Counting now, taking one person’s view or hiding the disagreement in “other” leaves an unreliable pareto."
    },
    {
      "id": "b17",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "A weighted pareto multiplies the count by the average weight per case, in days or euros."
      },
      "kind": "best",
      "q": "The sponsor wants the team to lose fewer hours to rework. A pareto by number of errors puts “wrong tariff” at the top, a pareto by lost hours “missing site data”. What is the best choice?",
      "options": [
        "Use the pareto by count, because counts are more objective than hours",
        "Use the pareto by hours, because the goal counts hours",
        "Tackle both bars, since both are at the top",
        "Make a third pareto on cost and decide on that"
      ],
      "answer": "Use the pareto by hours, because the goal counts hours",
      "close": "Use the pareto by count, because counts are more objective than hours",
      "why": "The goal counts hours, so you weigh with hours. By count is the close alternative and wins if the goal counts errors or complaints; tackling both spreads the effort and a third pareto answers another question."
    },
    {
      "id": "b18",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "If the “other” bar is above 10%, it hides categories: read the records, name what recurs and count again."
      },
      "kind": "all",
      "q": "Which signals make you doubt a pareto? Tick all that apply.",
      "options": [
        "The other bar is 25%",
        "The categories changed halfway through the period",
        "The chart has no source or period",
        "The first bar of the pareto is the largest",
        "The bars are sorted from large to small"
      ],
      "answers": [
        "The other bar is 25%",
        "The categories changed halfway through the period",
        "The chart has no source or period"
      ],
      "why": "A large other bar, categories that changed halfway and a missing source are reasons for doubt. A largest first bar and a sorted order belong to every pareto."
    },
    {
      "id": "b19",
      "topic": "pareto",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.rescope",
        "quote": "Check the goal against the pareto."
      },
      "q": "You want to cut rework from 60 to 30 hours a week. The biggest cause takes 22% of those hours, the second biggest 14%. What does this mean if you tackle those two?",
      "options": [
        "You reach the goal: the two together are more than half of what you want to save",
        "You reach the goal, provided both causes are gone within the agreed time",
        "You can tell after both causes have been removed and measured again",
        "About 38 hours would remain, more than 30: add causes or change the goal"
      ],
      "answer": "About 38 hours would remain, more than 30: add causes or change the goal",
      "why": "22% and 14% together are 36% of 60 hours, about 22 hours. So even with both causes completely gone, about 38 hours remain. Say so before you start improving, while there is still time to adjust."
    },
    {
      id: 'b20',
      topic: 'pareto',
      level: 4,
      source: { lesson: 'pm.analyse.rescope', quote: 'points at the system: the process as a whole, not at a fault in one place.' },
      q: 'Your analysis finds six causes that each account for 14 to 20% of the loss. None of them stands out. What do you advise the sponsor?',
      options: ['Make six improvement plans, one per cause, so that the teams have their own task', 'Choose the two largest causes, since together they account for 40%', 'Reject the count and measure again how the loss comes about', 'Redesign the whole process, make the goal smaller or stop'],
      answer: 'Redesign the whole process, make the goal smaller or stop',
      why: 'If no cause stands out, the problem is in the process as a whole. Six separate plans stay six repairs, measuring again does not change that, and 40% is too little to narrow down to two causes.',
      variant: 'pm.analyse.rescope#r2',
    },
    {
      "id": "b21",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "In DMAIC, such a cause in Analyse is a hypothesis: a statement you can test, not an outcome."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "A cause is a ___ until data back it.",
      "accept": [
        "hypothesis"
      ],
      "choices": [
        "hypothesis",
        "fact",
        "root cause",
        "countermeasure",
        "conclusion"
      ],
      "why": "Without data a cause is a hypothesis: a proposal you can test. A fact or conclusion follows only from data."
    },
    {
      "id": "b22",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "“Design needs more people” is a solution. “People do not care” is a judgement."
      },
      "kind": "match",
      "q": "You are looking into complaints about wrong deliveries from a warehouse. In a meeting you hear four statements. What kind of statement is each?",
      "pairs": [
        [
          "“We need to hire another order picker”",
          "A solution"
        ],
        [
          "“That night shift just does not care”",
          "A judgement about people"
        ],
        [
          "“Too many parcels are coming back”",
          "An observation without a cause"
        ],
        [
          "“Rush orders go wrong more often than normal orders”",
          "A testable hypothesis"
        ]
      ],
      "why": "A testable hypothesis names a group, a measure and a direction, so that data can prove it wrong. A solution, a judgement and an observation give no cause to check yet."
    },
    {
      "id": "b23",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "a theory repeated three times in a meeting starts to look like a fact."
      },
      "q": "A colleague says for the third time in the meeting that the forms are the cause. What is the danger?",
      "options": [
        "That the theory comes to look like a fact through repetition while nobody has tested it",
        "That the colleague is wrong and the team must therefore drop the form altogether",
        "That the data from Measure grow old through repetition",
        "That the meeting takes too long and the planning overruns"
      ],
      "answer": "That the theory comes to look like a fact through repetition while nobody has tested it",
      "why": "Repetition does not make a theory true but does make it convincing. The colleague may be right; the danger is that it has not been tested."
    },
    {
      "id": "b24",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Put the share of late requests per group side by side, with the same definition of “late”."
      },
      "q": "The day shift handled 300 orders with 30 errors. The night shift handled 80 orders with 12 errors. What does the comparison show?",
      "options": [
        "Night 15% against day 10%: 5 points higher per order",
        "Day is worse: 30 errors against 12 for the night shift",
        "The shifts are equal: both make errors on some of their orders",
        "Night 12% against day 30%: the night makes fewer errors"
      ],
      "answer": "Night 15% against day 10%: 5 points higher per order",
      "why": "Compare rates, not counts: day 30 ÷ 300 = 10%, night 12 ÷ 80 = 15%. Per order handled the night shift makes more errors, although its count is lower because it handles fewer orders."
    },
    {
      "id": "b25",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "The median is the middle number when you put them in order."
      },
      "kind": "order",
      "q": "Put the steps of a before-and-after on a run chart in the right order.",
      "items": [
        "Compute the median of the baseline",
        "Make the change",
        "Plot the weekly values afterwards on a run chart",
        "Check whether six or more points in a row lie on one side of the median"
      ],
      "why": "You fix the median before the change, make the change, plot the new weeks and then test for a shift. Choosing the median afterwards bends the result."
    },
    {
      "id": "b26",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "If the cloud rises from bottom left to top right and lies close around a line, there is a strong positive relation"
      },
      "q": "A scatter plot of 15 shifts shows the overtime hours against the number of errors. The dots rise from bottom left to top right, but in a wide cloud. What do you read?",
      "options": [
        "A strong positive relation",
        "No relation",
        "A weak positive relation",
        "A strong negative relation"
      ],
      "answer": "A weak positive relation",
      "why": "Rising means positive and a wide cloud means weak. Strong would mean the dots lie close to a line, negative would mean falling and no relation a flat cloud."
    },
    {
      "id": "b27",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "The strongest test is to switch the cause on and off, with a prediction beforehand."
      },
      "kind": "best",
      "q": "A new intake form was switched on for three weeks, off for one and on again, with the prediction that returns would fall. Returns went from 20% to 12%, back to 19% in the week off and to 11% again, at equal volume. The form is cheap to change. What is the best conclusion?",
      "options": [
        "Some evidence: repeat the switch once more before you decide anything",
        "Good evidence: returns followed the switch at equal volume; make it standard",
        "No evidence: the planners were not asked whether the form helps them",
        "Not yet evidence: three weeks are too few, so collect a year of data before deciding"
      ],
      "answer": "Good evidence: returns followed the switch at equal volume; make it standard",
      "close": "Some evidence: repeat the switch once more before you decide anything",
      "why": "The effect followed the switch twice, as predicted, at equal volume: that is the strongest simple test. Repeating it is the close alternative and wins when the decision is expensive or hard to undo; a cheap form can become standard while you keep measuring. Opinions or a year of passive data add little."
    },
    {
      "id": "b28",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "Not necessarily: a third factor, the busyness, can push both up."
      },
      "q": "The number of complaints and the number of requests rise together. A colleague says that more requests therefore cause more complaints. Which question helps most?",
      "options": [
        "Is the sample large enough to compute a p-value?",
        "What could make both rise, such as season or a campaign?",
        "Which department supplied the data?",
        "Is the chart made in colour, for readability?"
      ],
      "answer": "What could make both rise, such as season or a campaign?",
      "why": "The question about a third factor reveals false relations. A p-value and the department are side issues, and colour does nothing to the relation."
    },
    {
      "id": "b29",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "At the Analyse tollgate the burden of proof matches the cost of the decision; you show uncertainty honestly and ask the sponsor for five decisions."
      },
      "q": "You want a ten-week test with two temporary planners (€24,300) before the sponsor decides on three permanent planners: €285,000 a year and hard to undo. The sponsor wants to drop the test to save money. What do you answer?",
      "options": [
        "Drop it: €24,300 is a large sum for a project of this size",
        "Run it if your analysis turns out to have hardly any figures so far",
        "Run it: for under a tenth of one year you test a lasting choice",
        "Drop it: a test seldom changes anything once the sponsor wants to hire"
      ],
      "answer": "Run it: for under a tenth of one year you test a lasting choice",
      "why": "The more a decision costs and the harder it is to undo, the more evidence it is worth. €24,300 is less than a tenth of one year of permanent planners. So the test is cheap insurance, even if your analysis already points that way."
    },
    {
      "id": "b30",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "Say what you know (measured, with source), how sure you are, what you do not know and what would change your mind."
      },
      "q": "A pilot of the new intake form ran in one region only, and the returns fell in all six weeks. At the tollgate, which phrasing is best?",
      "options": [
        "“The new intake form lowers returns in the whole department.”",
        "“The form is proven to work, since all six weeks improved.”",
        "“There is a first, small indication that the form might help, but more research is needed.”",
        "“In one region the returns fell in all six weeks; the other regions we have not tested yet.”"
      ],
      "answer": "“In one region the returns fell in all six weeks; the other regions we have not tested yet.”",
      "why": "A count with its limit and what you did not test is honest and usable. “In the whole department” and “proven to work” claim more than one region can show, and “a small indication” says too little for the sponsor to decide."
    },
    {
      "id": "b31",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Necessary but not value-adding: the customer would not pay, but it is required, by law, safety or contract."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "A step the customer would not pay for but that the law requires is ___ but not value-adding.",
      "accept": [
        "necessary"
      ],
      "choices": [
        "necessary",
        "wasteful",
        "optional",
        "redundant",
        "external"
      ],
      "why": "What the law requires is necessary, even if the customer does not pay for it. It would be wasteful or redundant only if the requirement fell away."
    },
    {
      "id": "b32",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "A check that exists because there are errors is waste that you can drop only when the cause of the errors is gone; until then it stays."
      },
      "kind": "match",
      "q": "Match each step to the class it belongs to.",
      "pairs": [
        [
          "Typing the same data again",
          "Waste"
        ],
        [
          "A legal safety check",
          "Necessary but not value-adding"
        ],
        [
          "Designing a connection the customer pays for",
          "Value-adding"
        ]
      ],
      "why": "Overprocessing is waste, a legal requirement is necessary and the work the customer pays for adds value."
    },
    {
      "id": "b33",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "And necessary is not forever: ask whether the owner can change the requirement."
      },
      "kind": "mc",
      "q": "A planner spends two hours each month on a report that an old client contract asks for. So the team calls it necessary. Nobody knows whether the client reads it. What do you do?",
      "options": [
        "Ask the client if they read it, and stop if no answer comes within a month",
        "Keep sending it for now, and ask the client whether this clause can change",
        "Keep sending it, and leave the contract alone for as long as it runs",
        "Ask the client if they read it, and if so, count it as value-adding"
      ],
      "answer": "Keep sending it for now, and ask the client whether this clause can change",
      "why": "Necessary is not forever: the demand is the client’s, and they may be willing to change it. Until then you deliver, because the contract holds. A client reading it does not make it work they want to pay for."
    },
    {
      "id": "b34",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "If requests arrive evenly and design picks them up once a week, a request waits on average half of five working days: 2.5 days, 20 hours."
      },
      "q": "A courier collects parcels from a depot every 3 hours, and parcels arrive evenly. What happens to the average wait for the pickup if the courier comes every 90 minutes instead?",
      "options": [
        "It halves, from 90 to 45 minutes",
        "It stays 90 minutes: the parcels still arrive at the same rate",
        "It drops by 90 minutes, so parcels no longer wait",
        "It doubles, because the courier comes twice as often"
      ],
      "answer": "It halves, from 90 to 45 minutes",
      "why": "With even arrivals a parcel waits on average half the interval: half of 180 minutes is 90, half of 90 is 45. Halving the interval halves the batch wait."
    },
    {
      "id": "b35",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Put the waits per step in a row and rank them from large to small"
      },
      "kind": "order",
      "q": "Requests take a long time and you want to know where they sit still and why. Put the steps in the right order.",
      "items": [
        "Make a map of the process with the work time and waiting time per step",
        "Rank the steps from longest to shortest wait",
        "At the longest wait, check whether work is saved up or people are short",
        "Choose a measure against the largest cause"
      ],
      "why": "The map shows where work waits, ranking shows which wait is largest, and that is where you look for the cause. Only then do you choose a measure."
    },
    {
      "id": "b36",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Work waits for two reasons: it arrives faster than it leaves, or it is held until a batch is full."
      },
      "q": "Work finished at step 1 reaches step 2 only after 2.5 days on average, even in weeks when step 2 has nothing to do. What is the most likely cause?",
      "options": [
        "Step 2 has too few people, so the work ends up standing in a queue there",
        "The people at step 2 take a long time over the pieces of work they get",
        "The work is saved up and passed on in one go, for example once a week",
        "The waiting time was measured carelessly at the start of the project"
      ],
      "answer": "The work is saved up and passed on in one go, for example once a week",
      "why": "If step 2 has nothing to do and work still waits, too few people there is not the reason. Something is holding the work back, often saving it up until there is a pile (a batch)."
    },
    {
      "id": "b37",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "That first factor is 1 at 50%, 4 at 80%, 9 at 90% and 19 at 95%."
      },
      "q": "A planning manager says: “Our people are busy 85% of the time, so the queue cannot be the problem.” Waiting time grows with the factor utilisation ÷ (1 − utilisation). What do you answer?",
      "options": [
        "At 85% the factor is 0.85, so work waits for less time than it is worked on",
        "At 85% the factor is about 5.7, against 1 at 50%: the queue is long",
        "The factor starts to count above 100%, when more comes in than you can handle",
        "At 85% the factor is 15, because you have 15% slack, so the queue is short"
      ],
      "answer": "At 85% the factor is about 5.7, against 1 at 50%: the queue is long",
      "why": "0.85 divided by 0.15 is about 5.7, while at 50% utilisation the factor is 1. So at 85% work already waits many times longer. 15% slack is no reason to rule out the queue."
    },
    {
      "id": "b38",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "Lift it, with Goldratt’s five focusing steps: find it, exploit it, subordinate the rest to it, elevate it, start again."
      },
      "kind": "all",
      "q": "One employee checks all requests, and the work piles up with him: he is the constraint. Which measures get more work through this check? Tick all that apply.",
      "options": [
        "Make sure he has to check fewer requests a second time",
        "Protect his time from meetings and side jobs",
        "Send standard requests along a short, fast route",
        "Have a colleague help out with this check",
        "Send the requests to him faster",
        "Make the step after the check work faster"
      ],
      "answers": [
        "Make sure he has to check fewer requests a second time",
        "Protect his time from meetings and side jobs",
        "Send standard requests along a short, fast route",
        "Have a colleague help out with this check"
      ],
      "why": "Less repeat work, protected time, a fast route for standard requests and extra hands raise what the check delivers. Sending work in faster only makes the pile bigger, and speeding up the next step brings it no extra work."
    },
    {
      "id": "b39",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Update the business case before Improve starts."
      },
      "kind": "best",
      "q": "Your analysis is done and in two weeks the sponsor decides whether the project goes on to improving. The team wants to start a trial with a faster hand-off now. The sponsor knows nothing about it. What is the best next step?",
      "options": [
        "Update the business case with what you found, and start the trial after that decision",
        "Start the trial now, since it costs little and is easy to undo",
        "First work the team’s ideas into a drawing of the new process",
        "Wait for the steering group to decide on the trial, and leave the hand-off alone until then"
      ],
      "answer": "Update the business case with what you found, and start the trial after that decision",
      "close": "Start the trial now, since it costs little and is easy to undo",
      "why": "Update the business case first, so the sponsor decides on the new facts; it costs only two weeks. Starting now wins when the sponsor has already agreed, since the trial is cheap and easy to undo. A new drawing or waiting brings the decision no closer."
    },
    {
      "id": "b40",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Spare capacity costs money and buys lead time."
      },
      "q": "At a utilisation of 90% a step has an average wait of 6 days. The wait grows with the factor utilisation ÷ (1 − utilisation), which is 9 at 90% and 3 at 75%. What do you expect at 75%, for the same work?",
      "options": [
        "About 5 days: utilisation falls by a sixth, so the wait falls too",
        "6 days: below 100% utilisation the wait does not depend on it",
        "About 3 days: the wait halves when utilisation drops 15 points",
        "About 2 days: the factor falls to a third, paid for in idle hours"
      ],
      "answer": "About 2 days: the factor falls to a third, paid for in idle hours",
      "why": "The factor falls from 9 to 3, a third, and the wait with it: 6 ÷ 3 = 2 days. That is what spare capacity buys, at the price of hours that stay unused, so put both to the sponsor."
    }
  ]
};
