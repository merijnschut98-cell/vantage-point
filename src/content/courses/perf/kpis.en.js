export default {
 "lessons": [
  {
   "id": "perf.kpis.steer",
   "gist": "A KPI is a number someone acts on; leading indicators show what to do, lagging indicators measure the result afterwards.",
   "title": "A few indicators that steer",
   "pre": [
    {
     "q": "A plant director has 46 KPIs (key performance indicators, the numbers a company steers by) on one dashboard and reviews it every month. What is the most likely effect?",
     "options": [
      "Better control, because no important number gets missed",
      "Nobody knows which numbers to act on, so little gets done",
      "Faster decisions, because the numbers sit on one dashboard",
      "Higher results, because departments feel watched"
     ],
     "answer": "Nobody knows which numbers to act on, so little gets done",
     "why": "People can steer by a handful of numbers. With 46, attention spreads so thin that most figures are only read, never acted on."
    }
   ],
   "parts": [
    {
     "id": "steer",
     "title": "Steering or reporting",
     "teach": [
      "A KPI, short for key performance indicator, is a number someone acts on. If nobody would do anything different when it moves, it is a reporting number for that team, not a KPI.\n\nBeing measured daily, or coming out of a big system, does not change that.",
      "A rule of thumb from practice, not a law: a team can steer by about three to seven numbers. A wall of forty is mostly read, and little is done with it.\n\nHow to pick those few from a long list comes at the next level."
     ],
     "why": [
      "Steering means something happens differently after you look. If the work stays as it was, the number is only news.",
      "Attention is limited. With a handful of numbers everyone knows what is going on; with dozens, attention gets spread too thin."
     ],
     "simpler": [
      "Think of a weather app. You see rain and grab a coat: you act on what you read. You only look and your day stays the same: it was just news.",
      "Think of cooking with many pans on the stove. You can watch a few and adjust them. Fill the whole cooker and something burns while you are looking elsewhere."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "leadlag",
     "title": "Leading and lagging, briefly",
     "model": {
      "id": "perf.kpis.steer.leadlag",
      "after": 1
     },
     "teach": [
      "A lagging indicator measures the result after the fact, such as last month’s on-time delivery. A leading indicator moves before that result and shows what you can do now, such as materials ready two days before the start.\n\nLagging tells you whether you won. Leading shows whether you are on course.",
      "At a grid operator, customer minutes lost (minutes without power, added up over all customers) lag behind. Preventive maintenance (servicing before something breaks) done on time leads.\n\nA weekly number you often see is schedule completion: the share of the planned jobs that was finished in that week."
     ],
     "why": [
      "Measuring only afterwards tells you too late how it went. A number that moves earlier still leaves time to do something.",
      "Examples from the work help you see which of the two you are looking at. Being a weekly number does not settle it."
     ],
     "simpler": [
      "Think of losing weight. The scales at the end of the month show what has already happened. How often you exercise this week you can still change today.",
      "Think of a baker. He hears about stale bread only after he has sold it. Whether the oven went on in time he knows early in the morning, while he can still fix it."
     ],
     "ask": [
      "r0",
      "r3",
      "c0"
     ]
    },
    {
     "id": "pair",
     "title": "One number guards another",
     "teach": [
      "One number on its own gets pushed at the cost of what you do not measure. So use paired indicators: two numbers that guard each other, such as output with quality, speed with safety, cost with service.\n\nThat way you see when a gain on one means a loss on the other."
     ],
     "why": [
      "People aim at what gets counted. The second number makes the side effect visible, so it cannot grow unnoticed."
     ],
     "simpler": [
      "Think of a courier judged on speed alone. Parcels land at the wrong door. Count the wrong deliveries as well, and rushing no longer pays."
     ],
     "example": {
      "kind": "worked",
      "text": "A parts manufacturer gets customer complaints about late deliveries. The plant manager wants one KPI on the board: on-time delivery, in % of order lines (one product on one customer order), reported at the monthly meeting.\n\nStep 1: keep on-time delivery as the lagging result and write down when a line counts as late. One owner: the planning lead.\n\nStep 2: next to on-time delivery, put one or two leading numbers the teams can move every week: schedule adherence at the bottleneck (the share of the planned work the slowest machine actually did that day) and the share of orders released with all materials in stock.\n\nStep 3: pair it with first-pass yield (on the floor often called first time right), the share of parts right the first time without rework, so on-time delivery isn’t bought by rushing parts out.",
      "split": "Step 2: next to"
     },
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "views",
     "title": "Four views",
     "model": {
      "id": "perf.kpis.steer.views",
      "after": 1
     },
     "teach": [
      "A company can score well on one point and fall behind on another. So in 1992 Robert Kaplan and David Norton published the balanced scorecard: a small set of numbers that views a business unit from four views, as a pilot needs several dials.\n\nEach view is a question. Customer: how do customers see us? Internal processes: what must we excel at? Learning and growth: can we keep improving and create value? Financial: how do shareholders see us? In 1992 learning and growth was still called innovation and learning.",
      "An example for a parts manufacturer with the goal of delivering reliably. Financial: margin per order. Customer: delivery reliability against the requested date. Internal processes: scrap on the press line, so parts that are thrown away. Learning and growth: the share of operators who can change over on their own, so make the press ready for another product.\n\nThe numbers are not new. The new thing is the question: is there something under every view? A view is a way of looking, not a department: internal processes is not “production”."
     ],
     "why": [
      "One kind of number shows one side. Four questions force you to look at the side that moves slowly, such as skills.",
      "Kaplan and Norton wrote that the scorecard helps you see whether an improvement in one place was bought at the cost of another. You only see that when the places sit side by side."
     ],
     "simpler": [
      "Think of a visit to the family doctor. Measuring only your weight says little. With blood pressure, blood values and fitness added, you see how you are doing.",
      "Think of a school report with a grade for maths only. You would not know how language, sport or teamwork are going. The four views are the subjects on the report."
     ],
     "ask": [
      "r4",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “That’s a lagging number. What can the team move this week that tells us where it’s heading?”",
   "recall": [
    {
     "q": "A plant wants to know whether next month’s orders will be delivered on time. Which number shows you a problem coming, before any order is late?",
     "hint": "Look for the number that moves before anything is late.",
     "options": [
      "On-time delivery in % of order lines, last month",
      "Number of customer complaints about lateness, last quarter",
      "Share of orders that start with all materials in stock",
      "Revenue per month from the orders that were delivered"
     ],
     "answer": "Share of orders that start with all materials in stock",
     "why": "If material is missing at the start, the order will probably be late. So you see it while you can still do something. Such a number is called a leading indicator. The others tell you only afterwards what went wrong."
    },
    {
     "q": "A dashboard shows twenty figures. The manager wants to know which of them are really KPIs. How do you recognise a KPI?",
     "hint": "Think of the difference between a number in a list and a number that steers.",
     "options": [
      "It has been on the management’s dashboard for years",
      "Someone does something when the figure changes",
      "The figure is measured and recorded daily",
      "It comes straight from the system for orders"
     ],
     "answer": "Someone does something when the figure changes",
     "why": "Suppose a figure appears neatly on the dashboard each day, but nobody does anything when it drops. Then it only makes work for you. So ask with each figure: who does what if this changes? If there is no answer, it is information and not a KPI."
    },
    {
     "q": "A production line gets a target for the number of parts per shift. Why do you put the number of rejected parts next to it straight away?",
     "options": [
      "Then there are more figures on the board for the overview",
      "Then you see it when people work faster but less carefully",
      "Then you meet the auditors’ demand: two figures per team",
      "Then the board looks more balanced and calmer"
     ],
     "answer": "Then you see it when people work faster but less carefully",
     "why": "People pay attention to the number you ask about. If only the quantity counts, rushing is smart, even if more goes wrong. With the second number next to it, that shows. So next to a number for how much, always put one for how good."
    },
    {
     "q": "A grid team planned 240 jobs for one week, all fixed on the Monday of that week. By Friday it had completed 180 of those 240 jobs. What was its schedule completion for that week (the share of planned jobs completed in that week), in %?",
     "number": 75,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Divide the jobs completed by the jobs planned for that week.",
     "why": "180 / 240 = 0.75, so 75% of the jobs planned for that week were completed in that week."
    },
    {
     "q": "A parts manufacturer tracks profit per quarter, complaints about deliveries and changeover time on the press. Which view of the scorecard still has nothing under it?",
     "options": [
      "The customer view",
      "The financial view",
      "The view of internal processes",
      "The learning and growth view"
     ],
     "answer": "The learning and growth view",
     "why": "Profit is financial, complaints belong to the customer and changeover time to the internal processes. For learning and growth, such as what people can do, there is no number yet."
    }
   ],
   "practice": [
    {
     "q": "A maintenance crew at a grid operator follows these numbers. Which ones measure a result after the fact? Choose all that apply.",
     "kind": "all",
     "options": [
      "Maintenance visits planned for this week",
      "Outages in the past month",
      "Share of jobs with parts ready before leaving",
      "Customer minutes lost in the last quarter",
      "Safety actions due to be closed this week"
     ],
     "answers": [
      "Outages in the past month",
      "Customer minutes lost in the last quarter"
     ],
     "why": "Outages and customer minutes lost count what has already happened. The other three move earlier and show where the crew can do something this week."
    },
    {
     "q": "A service desk team lead wants a nineteenth number on the team board because a customer asked about it. Nobody in the team knows what they would do differently if it fell. What do you advise?",
     "options": [
      "Put it on the board with a target, so the team sees when it is red",
      "Stop measuring it, since the team will not act on it anyway",
      "Report it to the customer and leave it off the team board",
      "Put it on the board for a month and see who asks about it"
     ],
     "answer": "Report it to the customer and leave it off the team board",
     "why": "The customer wants to know, so report it. But nobody acts on it, so it is not a KPI for the team. A target does not turn a number into something people steer by."
    },
    {
     "q": "A team wants to improve a number. You put a second number beside it, to see whether the gain comes at the cost of something else. Which second number goes with which number?",
     "kind": "match",
     "pairs": [
      [
       "Customer calls handled per hour",
       "Customers who call again within a week"
      ],
      [
       "Jobs finished per technician per day",
       "Unsafe situations reported on those jobs"
      ],
      [
       "Purchase price per part",
       "Deliveries that arrive late or wrong"
      ]
     ],
     "why": "In each pair the second number shows the damage the first can do: customers half helped, unsafe rushing, or cheap parts badly delivered."
    },
    {
     "q": "Match each number of a parts manufacturer to the view of the scorecard.",
     "kind": "match",
     "pairs": [
      [
       "Cost per pressed part",
       "Financial"
      ],
      [
       "Complaints about damaged parts",
       "Customer"
      ],
      [
       "Press stoppages caused by breakdowns",
       "Internal processes"
      ],
      [
       "Improvement ideas from operators put into use",
       "Learning and growth"
      ]
     ],
     "why": "Costs affect what the shareholders see, damaged parts are what the customer notices, breakdowns belong to how the work runs, and operators’ ideas to the ability to keep improving."
    }
   ],
   "situation": {
    "scene": "The regional director of a grid operator asks you to build “one dashboard with all our KPIs”. You count 32 indicators across the monthly reports. His team leads say the monthly meeting is three hours of reading out numbers.",
    "ask": "What do you propose to him?",
    "model": "I’d keep the 32 in the monthly report, since some are required, but propose a separate weekly team board with five numbers: two results, like customer minutes lost, and three leading numbers the teams can move, like jobs started on the planned day. Each with a written definition and one owner. Let’s test it in one team for six weeks and see if meetings get shorter and actions clearer.",
    "rubric": [
     "Separates numbers to report from numbers to steer by",
     "Proposes a small set with leading and lagging indicators, defined and owned",
     "Suggests a short test in one team before rolling out"
    ],
    "pushback": {
     "lines": [
      "All 32 are in our agreements with senior management and the regulator. I can’t just drop numbers.",
      "And my team leads like to see everything. Why would less information be better?"
     ],
     "model": "You’re right, nothing gets dropped: the reported numbers stay in the monthly report. What I’m proposing is a separate weekly board with five numbers the team can act on, so the meeting is about actions, not reading. The full report stays one click away. Can we try it in one team for six weeks and compare meeting length and actions closed?",
     "rubric": [
      "Acknowledges that the reported numbers must stay",
      "Restates the difference between reporting and steering",
      "Proposes a six-week test in one team with a way to judge it"
     ]
    }
   },
   "sayIt": "Explain to a team lead in 60 seconds the difference between a leading and a lagging indicator, with one example from his work.",
   "terms": [
    {
     "term": "KPI",
     "def": "Key performance indicator: a number someone acts on when it moves."
    },
    {
     "term": "Lagging indicator",
     "def": "Measures the result after the fact, like on-time delivery last month."
    },
    {
     "term": "Leading indicator",
     "def": "Moves before the result and points to what to do, like materials ready before the start."
    },
    {
     "term": "Paired indicators",
     "def": "Two numbers that guard each other, such as output and quality, so one can’t be pushed at the cost of the other."
    },
    {
     "term": "Balanced scorecard",
     "def": "Kaplan and Norton’s set of measures in four views: financial, customer, internal process, and learning and growth."
    }
   ]
  },
  {
   "id": "perf.kpis.choose",
   "gist": "Keep the numbers a team can move, that change a decision and that have an owner.",
   "title": "Choosing and retiring numbers",
   "pre": [
    {
     "q": "A team that runs a press in a plant has twelve numbers on its board and the team lead wants to keep five. Which question helps most in choosing?",
     "options": [
      "Which number does management mention most often in meetings?",
      "Which number is the easiest to pull from the systems and show?",
      "For which number does the team act differently when it moves?",
      "Which number has been on the team board the longest?"
     ],
     "answer": "For which number does the team act differently when it moves?",
     "why": "A number steers only when someone acts differently because of it. How often management mentions it, how easy it is to measure and how long it has been there say nothing about that."
    }
   ],
   "parts": [
    {
     "id": "tests",
     "title": "Three tests for each number",
     "model": {
      "id": "perf.kpis.choose.tests",
      "after": 1
     },
     "teach": [
      "At Basis level you learned that a number nobody acts on is a reporting number. Now you choose. A press team at a parts manufacturer has a long list and you pick the few that steer. Use three tests per number. One: can this team move it this week? Two: does a decision change when it rises or falls? Three: does someone with a name answer for it?",
      "If a number passes all three, it is a steering number for this team. If it fails the first test, someone else steers by it and it goes to the report. If it fails the second, nobody would miss it and it can go. If it has no owner, find one first. The second test fits Hubbard’s (2014) idea: a measurement matters because it can change a decision."
     ],
     "why": [
      "Each test covers a different gap. What the team cannot move leaves it helpless, what changes no decision is noise, and what has no owner gets left lying.",
      "This way every number lands where someone can do something with it. No information is lost, it just reaches the person who can act on it."
     ],
     "simpler": [
      "Think of a car dashboard. The driver watches speed and fuel, not the tyre pressure of three years ago. What you can do now, what changes a choice and who is responsible: those are the three questions.",
      "Think of a letter in the wrong mailbox. The information exists, but at the wrong neighbour. You hand it to whoever can act on it, and bin it if nobody wants it."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "twelve",
     "title": "From twelve to five",
     "teach": [
      "Sort a long list into three bins: steer, report and drop. Run each number through the three tests and put it in the bin that fits. Then look at the steer bin. If it holds ten numbers, you were too lenient: a rule of thumb from practice says a team steers by about three to seven numbers. Test those ten again with the question of which really gives a different decision."
     ],
     "why": [
      "A rough sort into three bins is faster than discussing every number separately and forces a choice. A large steer bin shows that the tests were applied too leniently."
     ],
     "simpler": [
      "Think of clearing out a cupboard. You make three piles: keep, attic and bin. If almost everything is still in the keep pile, you were not strict enough and you start again."
     ],
     "example": {
      "kind": "worked",
      "text": "The press team of a parts manufacturer has twelve numbers on its board. Each week a quarter of an hour of the meeting goes on reading them out.\n\nSteer, five numbers: unplanned downtime in minutes per day, first-time-right in percent, the share of jobs that start with material and tooling ready, adherence to the press schedule and changeover time per tool change. The team can move them this week, they change a decision and a shift lead owns each one.\n\nReport, four of the twelve numbers: delivery reliability to the customer, energy use, complaints per quarter and revenue. Planning, facilities and sales steer by these. The team sees them in the report.\n\nDrop, three numbers: total run hours, number of meetings and average hall temperature. Nobody does anything differently when they move.\n\nFive steering numbers sit within the rule of thumb, and the weekly meeting now covers what there is to do.",
      "split": "Report, four of"
     },
     "ask": [
      "r1",
      "r4",
      "c1"
     ]
    },
    {
     "id": "retire",
     "title": "Retiring a number",
     "teach": [
      "There are two ways to take a number off the board. It goes to the report if someone else needs it: management, a customer, a regulator or the department that can move it. It goes altogether if nobody does anything with it. Ask two questions about each number: who reads this, and what do they do differently because of it? No answer means the number goes.",
      "Keep a short list of what leaves, with the date, the reason and the owner’s name. Then anyone who misses a number can find it and knows why it went. Tell the owner before the board changes, not only in the meeting. That way nobody learns the news from an empty slot on the wall."
     ],
     "why": [
      "This way you lose no information that someone really needs and you remove the noise nobody uses. The two questions quickly show which of the two it is.",
      "A list with a date and a reason removes the fear that the number is gone for good. An owner who hears it from you feels included and not bypassed."
     ],
     "simpler": [
      "Think of the drawer of old cables. If a cable fits a device someone uses, it goes in the box with that device. If it fits nothing, it goes in the bin.",
      "Think of moving house. You write down which box holds what, so you know later where the scissors are. And you tell the neighbours beforehand that the van is coming, instead of surprising them."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "no",
     "title": "Who says no, and why",
     "teach": [
      "Say you propose dropping a number and the shift lead says: “It belongs there.” Do not argue about the tests. Ask: “What do you do differently when this number rises or falls?” Usually one of three answers comes. Someone outside asks for it, so it goes to the report. It is there to be safe, so it can leave the board with a way back. Or there is no answer: then it does not steer, and it goes to the report if someone else reads it, or else it goes.",
      "When in doubt, a trial often works well, though it is not the only way: for example six weeks off the board, still in the report, and then see whether anyone misses it. That way the decision is not final. This is about one team’s board and one shift lead. How to clean up a director’s whole board, where owners lose visibility, you learn at Expert level."
     ],
     "why": [
      "A question about what someone else will do moves the talk from taste to behaviour. The answer shows whether a number steers, is asked for or does nothing.",
      "A trial makes the decision small and reversible, and lets the shift lead see for themselves whether they miss the number. Experience convinces more than an argument."
     ],
     "simpler": [
      "Think of a colleague who says the old printer must stay. You do not ask whether it is needed, but who used it last month. A name or an empty spot gives the answer.",
      "Think of a trial subscription. You do not cancel for good, you try a while without and see whether you miss it. If you miss nothing, you cancel. If you miss something, you put it back."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear in the plant: “Somebody once asked for every number on that board. So which one do you want to remove?”",
   "recall": [
    {
     "q": "A team that runs a press in a plant is given the number “delivery reliability to the customer, % per month”. The planning and transport departments determine most of it. What do you do with this number for the team board?",
     "options": [
      "Keep it on the board, because it directly affects the customer",
      "Move it to the report, because the team cannot move it",
      "Drop it, because the team does not own it",
      "Keep it on the board and name planning as owner"
     ],
     "answer": "Move it to the report, because the team cannot move it",
     "why": "The team cannot move this number: planning and transport steer by it. In the report the team still sees it. Leaving it on the board makes the team responsible for something it has no grip on."
    },
    {
     "q": "From twelve numbers on a team board you picked ten as numbers to steer by. That is too many to really follow in a weekly meeting. What is the wisest next step?",
     "options": [
      "Keep the ten, because they came through your first selection",
      "Look for two more numbers that the team can move",
      "Split the board in two, with five numbers per board",
      "Choose more strictly: which number really gives a different decision?"
     ],
     "answer": "Choose more strictly: which number really gives a different decision?",
     "why": "Ten numbers to steer by is a lot for one team: you probably chose too leniently. Looking more strictly at which number really changes someone’s decision sharpens the choice. Splitting hides the problem, and adding more makes it worse."
    },
    {
     "q": "The number “energy use per month” sits on the board of the team that runs the press. The facilities department already reports it to management and the team cannot move it. What do you do with it?",
     "options": [
      "Move it from the board to the report, where management reads it",
      "Remove it from the board and the report, because the team does not miss it",
      "Leave it on the board and name facilities as owner of the number",
      "Leave it on the board, with a target and an owner next to it"
     ],
     "answer": "Move it from the board to the report, where management reads it",
     "why": "Someone else needs this number, so it goes to the report and not away. A target or another owner does not change the fact that the team cannot move it."
    },
    {
     "kind": "best",
     "q": "The shift lead wants to keep the number “meetings per month” on the team board: “It belongs there.” What is the best reaction?",
     "options": [
      "Explain that the number does not meet the demands for the board",
      "Ask what they do differently when the number rises or falls",
      "Take it off the board for six weeks and see whether anyone misses it",
      "Leave the number and drop a different one"
     ],
     "answer": "Ask what they do differently when the number rises or falls",
     "close": "Take it off the board for six weeks and see whether anyone misses it",
     "why": "The question lets them see for themselves whether a decision hangs on this number, without a fight about rules. The six-week trial is almost as good and wins if they hold their ground."
    },
    {
     "q": "A good number for a team: the team can move it this week, a decision hangs on it and someone owns it. The shift lead of the press team is the owner. Which number qualifies?",
     "options": [
      "Unplanned downtime of the press per day",
      "Customer complaints about the plant per quarter",
      "Revenue of the plant in euros per month",
      "Total run hours of the press per month"
     ],
     "answer": "Unplanned downtime of the press per day",
     "why": "The team can move downtime this week, a decision hangs on it and the shift lead owns it. Complaints and revenue are driven by others, and run hours change nothing about what anyone does."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "You check for each number whether it belongs on the team board. Some numbers lack something. What do you do with the number in each situation?",
     "pairs": [
      [
       "The team cannot move it, but another department steers by it",
       "To the report"
      ],
      [
       "Nobody, in or outside the team, decides anything differently because of it",
       "Drop it"
      ],
      [
       "There is no name next to it",
       "Find an owner first"
      ],
      [
       "None of those three things is lacking",
       "Keep it as a steering number"
      ]
     ],
     "why": "If the team cannot move it, someone else steers by it and it goes to the report. If no decision changes, it can go. Without a name nobody looks at it, so find an owner first. When all is in order, the team can steer by it."
    },
    {
     "kind": "all",
     "lintOk": "select-all: each option is judged on its own, the wording differs on purpose",
     "q": "The team that runs a press in a plant is given six more numbers. Which of them can the team itself steer by? Choose all the correct answers.",
     "options": [
      "Share of jobs that start with material ready",
      "Revenue per quarter",
      "Press scrap in percent per shift",
      "Number of customer complaints per year",
      "Average temperature in the hall",
      "Energy use of the plant per month"
     ],
     "answers": [
      "Share of jobs that start with material ready",
      "Press scrap in percent per shift"
     ],
     "why": "The team can move material ready at the start and scrap this week and a decision hangs on both. Revenue, complaints and energy are driven elsewhere, and hall temperature changes no decision."
    },
    {
     "kind": "order",
     "q": "You take a number off the board. Put the steps in the right order.",
     "items": [
      "Ask who reads it and what they do differently because of it",
      "Decide: to the report or gone",
      "Tell the owner before the board changes",
      "Take it off the board and add it to the list of what left"
     ],
     "why": "First you know who uses it, then you choose where it goes, then the owner hears it from you and only then does the board change, with a note so it can be found again."
    }
   ],
   "situation": {
    "scene": "You are at a grid operator, helping the team that plans new connections. The board has fourteen numbers, from number of requests to customer satisfaction per year. The team lead says half of the weekly meeting goes on reading them out.",
    "ask": "How do you get the team to a shorter board?",
    "model": "I go through the fourteen numbers with the team lead using three questions: can the team move it this week, does a decision change and is there a name next to it? What passes stays on the board, I expect five or six. What someone else steers or what is required goes to the report. The rest we remove, with a list of what left and why. First I talk to the owners, then comes the meeting.",
    "rubric": [
     "Uses the three tests to sort into steer, report and drop",
     "Keeps a small number of steering numbers, each with a name next to it",
     "Records what leaves and talks to the owners first"
    ],
    "pushback": {
     "lines": [
      "“The regional manager asks about customer satisfaction. If you take it off, I will get questions about it.”",
      "“The material number belongs to purchasing, not to us. But if it is not on our board, nobody watches it.”"
     ],
     "model": "“Customer satisfaction does not disappear. It goes to the report, because the team can do nothing about it this week, and there you can show it to the regional manager. For the material number I ask purchasing who acts on it, and we still see it in the report. If a shortage hits your week, we agree that this person raises it in the weekly meeting.”",
     "rubric": [
      "Says where the number goes instead of letting it vanish",
      "Ties the choice to what the team can move this week",
      "Gets a name next to the number that someone else steers"
     ]
    }
   },
   "sayIt": "Explain to a shift lead in 60 seconds how you pick, from twelve numbers, the few the team steers by.",
   "terms": [
    {
     "term": "Steering number",
     "def": "A number that passes the three tests: the team can move it, it changes a decision and it has an owner."
    },
    {
     "term": "Reporting number",
     "def": "A number someone else needs or drives; the team sees it in the report but does not steer by it."
    },
    {
     "term": "Three tests",
     "def": "Can the team move it this week, does a decision change, and is there a name next to it?"
    }
   ]
  },
  {
   "id": "perf.kpis.basket",
   "gist": "Decide the set, not one number: give every push number a guard and let the sets per level connect.",
   "title": "A set that guards itself",
   "pre": [
    {
     "q": "A plant director has ten teams that each do very different work. They want all of them to get the same set of five numbers. What is the biggest risk of that choice?",
     "options": [
      "The teams become harder to compare side by side",
      "The sets soon grow back into a long board",
      "Teams start to count a number with the same name differently",
      "Teams steer by numbers they cannot move"
     ],
     "answer": "Teams steer by numbers they cannot move",
     "why": "A standard set does not fit every team, so some of the numbers lie outside what the team can move. Comparing actually gets easier, and growing back and local counting rules are the risks of local sets."
    }
   ],
   "parts": [
    {
     "id": "guard",
     "title": "Every push number a guard",
     "model": {
      "id": "perf.kpis.basket.guard",
      "after": 1
     },
     "teach": [
      "A number a team is steered by is a push number: it pulls the work one way. For each push number ask: how can I improve this number without improving the work? With parts per hour that is working faster with more scrap. The number that shows it is the guard. Standard pairs are output with quality, speed with safety and cost with service. So you choose the guard for the push number, not the other way round.",
      "A guard is more reliable if someone other than the person judged on the push number measures it: let the next step or the quality department count the scrap. Also agree beforehand what red means for the guard: a green push number with a red guard does not count as green. In a project this is called a balancing measure (Projects, Measure). On a team board it stays and has an owner."
     ],
     "why": [
      "A push number can turn green in two ways: by better work or by pushing something aside. The guard shows which of the two it is.",
      "Whoever is judged on the push number has an interest in a good-looking guard. And without an agreement about red, the guard loses to the push number as soon as it gets busy."
     ],
     "simpler": [
      "Think of a pupil who wants to finish a test as fast as possible. Finishing quickly says nothing as long as nobody counts the mistakes. The number of mistakes guards the speed.",
      "Think of a cook who judges whether their own food looks good enough. A guest at the table judges more honestly. And agreeing what happens when the guest complains avoids an argument afterwards."
     ],
     "ask": [
      "r0",
      "r1",
      "c0"
     ]
    },
    {
     "id": "levels",
     "title": "A set per level",
     "teach": [
      "A director, a regional manager and a team each have their own set. The director of a grid operator watches customer minutes lost. The regional manager watches the share of outages restored within the agreed repair time. The team watches what it can move this week. Each set holds different numbers, not the same numbers in a smaller size.",
      "The sets still connect. Each team number explains part of the number above it. The outage crew watches the time to the first technician on site, with repeat outages within thirty days as the guard. Planning watches jobs done on the planned day and the maintenance crew watches preventive maintenance on time. That draws a line from team to director. How goals run along that line is taught in the lesson From plant goal to team goal in the module Goals and targets."
     ],
     "why": [
      "A director decides about the whole region and a team about the coming week. Each level therefore needs numbers that fit its own decisions.",
      "A team number that has nothing to do with the number above it can be green while the goal does not move. Connection shows whether the team’s work counts."
     ],
     "simpler": [
      "Think of a bus with a driver, a road manager and a passenger. The passenger looks at the arrival time, the driver at the road ahead. They need different numbers and still share the same journey.",
      "Think of a relay race. Each runner runs their own stretch, but the stretches add up to the finishing time. A runner who runs somewhere else does not help the team."
     ],
     "pictures": [
      {
       "id": "perf.kpis.basket.levels",
       "alt": "Tree with customer minutes lost at the top and three teams below it, each with their own numbers: outage crew, planning and maintenance crew."
      }
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "standard",
     "title": "Standard or local",
     "model": {
      "id": "perf.kpis.basket.standard",
      "after": 1
     },
     "teach": [
      "A standard set for all teams makes comparing and adding up easy, and you build it only once. The drawback: a team may steer by numbers it cannot move and does not feel them as its own. A local set is owned and movable, but you cannot lay the teams side by side and the sets grow back into a long board. So you choose between comparable and the team’s own.",
      "A common middle way: a small common core of two or three numbers for comparison, plus a few local numbers with their guards. First ask what the board above needs in order to add up and what the team can move itself. What must add up becomes the core. The rest may be local."
     ],
     "why": [
      "The choice is a trade, not right or wrong. Whoever wants more comparability gives up ownership, and the other way round.",
      "A small core gives the director what they need to compare and leaves the teams room for what they really move. You separate the two wishes instead of choosing one."
     ],
     "simpler": [
      "Think of a national test at school. It lets you compare schools, but says little about what a class should learn this week. A teacher also needs their own assignments.",
      "Think of basic kit for hikers: map, water, jacket. On top of that everyone packs what their own route needs. That way the groups are comparable and still prepared."
     ],
     "example": {
      "kind": "faded",
      "text": "A grid operator has three outage teams in three regions. Each region has its own set of eight to twelve numbers. The regional director wants one standard set of five numbers so they can compare the teams. The teams say that three of the five are determined by the grid layout and the customer mix and that they can do nothing about them.",
      "ask": "Which set do you propose, and what do you do about the guards?",
      "reveal": "Propose a core of two that adds up and that the team can influence itself, for example the share of outages within the repair time and the time to the first technician on site. Add two or three local numbers per team that the team can move, each with a guard such as repeat outages. The three numbers that the grid layout determines go to the director’s report. Agree who may change the core and check after a quarter whether the teams do anything with it."
     },
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "test",
     "title": "How to test a set",
     "model": {
      "id": "perf.kpis.basket.test",
      "after": 1
     },
     "teach": [
      "Neely, Gregory and Platts (1995) look at a measurement system on three levels: the single measure, the set as a whole and how that set fits the environment it works in. A list of good single numbers is therefore not yet a good set. Test the set itself. One: can the team turn everything green while the goal above does not move? Then a number is missing. Two: can a push number improve without a guard noticing? Then a guard is missing.",
      "Three: does a decision get worse if you remove a number? If not, it can go. Repeat these tests after a quarter, because teams learn to play a set. How that works belongs to Behaviour and incentives. A test you do only once does not last long."
     ],
     "why": [
      "A set can consist of good numbers and still show the wrong thing. Only the set as a whole answers the question of whether the team is doing the right thing.",
      "Teams quickly learn which numbers count and adjust their work to them. A set that is right today can have gaps in a quarter."
     ],
     "simpler": [
      "Think of a shopping list that has everything you wanted to buy, yet no dinner can come out of it. Every item is fine, but the list as a whole is not. So look at the list, not at each item separately.",
      "Think of a timetable that was right last year. This year the lessons have moved and suddenly there are gaps. So look at it again each season."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear in the meeting: “One set for all teams, then I can lay them side by side.”",
   "recall": [
    {
     "q": "The planning team of a grid operator steers by “jobs done per week” and the team lead wants that number even higher. You want to see whether that comes at a cost. Which second number do you put beside it?",
     "options": [
      "The number of jobs scheduled for next week",
      "The average travel time of the technicians per job",
      "The number of repeat visits for unfinished work",
      "The number of technicians employed"
     ],
     "answer": "The number of repeat visits for unfinished work",
     "why": "Doing more jobs can come at the cost of finished work, and repeat visits show that. Travel time and headcount say nothing about it. Such a second number is called a guard."
    },
    {
     "q": "A press team is judged on parts per hour. As a check number against careless work, scrap stands beside it, the rejected parts in percent. The operators count that scrap themselves. What is the problem here?",
     "hint": "Look at who counts what, and who gains from the result.",
     "options": [
      "Those judged on parts per hour count the check number themselves",
      "Scrap is a number that comes too late to steer with in the same week",
      "A check number must be an average over a shift and not a percentage",
      "Two numbers for one team are too many to follow in a meeting"
     ],
     "answer": "Those judged on parts per hour count the check number themselves",
     "why": "As long as the operators count the scrap themselves, it can look better than the work is. Another counter, such as the quality department, solves that. Such a check number is called a guard, and it is needed."
    },
    {
     "kind": "best",
     "q": "The regional director steers by customer minutes lost: the minutes customers are without power. The outage team wants to take over exactly that one number, so that everyone speaks the same language. Which answer is best?",
     "options": [
      "Take the same number, so team and director speak the same language",
      "Choose a team number that explains customer minutes, with a check",
      "Let the team freely pick whatever number happens to suit it",
      "Split customer minutes per crew and judge the crew leads on it"
     ],
     "answer": "Choose a team number that explains customer minutes, with a check",
     "close": "Take the same number, so team and director speak the same language",
     "why": "Customer minutes depend on weather, grid layout and other crews. A team number such as the time to the first technician on site does move with the team and explains part of it. The shared number wins if the team is small and largely determines customer minutes itself."
    },
    {
     "q": "Four regions of a grid operator each want their own set. The director wants to compare, but the regions differ strongly in grid type and customer mix. Which approach fits best?",
     "options": [
      "One standard set for the regions, because comparing comes first",
      "A set per region; the director compares them afterwards by hand",
      "The same set for the regions for a year and then local numbers",
      "A small core for comparison and a few local numbers per region"
     ],
     "answer": "A small core for comparison and a few local numbers per region",
     "why": "The core gives the director the comparison and the local numbers keep the regions owners of what they can move. A standard set ignores the differences, a fully separate set makes comparing impossible."
    },
    {
     "q": "A team gets green on all its numbers for four weeks in a row, but the region’s goal gets no closer. What is your first conclusion about the team’s numbers?",
     "options": [
      "The team is probably not working hard enough to reach it",
      "The region should get a lower goal for this year",
      "They lack a number that really moves the region’s goal",
      "The limits for green were chosen too strictly for this team"
     ],
     "answer": "They lack a number that really moves the region’s goal",
     "why": "Everything green while the region’s goal stands still means the team measures the wrong things. More effort, a lower goal or other limits do not close that gap."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "A team pushes hard on one number. You choose a second number beside it that shows whether this goes wrong. Put the steps in the right order.",
     "items": [
      "Choose the number the team is going to push",
      "Ask how that number can improve without better work",
      "Choose a second number that would show that",
      "Let someone outside the team measure that second number",
      "Agree with that person when the outcome counts as red"
     ],
     "why": "First the number you push, then the question of how it can improve the wrong way, then the second number that shows it, the guard. After that the independent counter and finally the rule for red."
    },
    {
     "kind": "match",
     "q": "Match each level to a number that fits it.",
     "pairs": [
      [
       "Director of the grid operator",
       "Customer minutes lost per year"
      ],
      [
       "Regional manager",
       "Share of outages within the agreed repair time"
      ],
      [
       "Outage crew",
       "Time to the first technician on site"
      ]
     ],
     "why": "Each level steers by the number that fits its decisions, and each number explains part of the number above it."
    },
    {
     "kind": "all",
     "q": "You are considering a common core: a few numbers that each team measures the same way. Which reasons speak for it? Choose all the correct answers.",
     "options": [
      "Management wants to lay teams side by side",
      "A standard number feels more like the team’s own",
      "The number must be able to add up to the level above",
      "With a core, a team needs no check number of its own",
      "One fixed definition reduces argument about what counts"
     ],
     "answers": [
      "Management wants to lay teams side by side",
      "The number must be able to add up to the level above",
      "One fixed definition reduces argument about what counts"
     ],
     "why": "Comparing, adding up and a shared definition are reasons for a core. Ownership is actually an advantage of local numbers, and a check number stays needed as soon as a team pushes a number."
    }
   ],
   "situation": {
    "scene": "You are an adviser at a parts manufacturer. The presses and the paint line each have their own board. The plant director wants both boards to show the same six numbers so they can compare them. The shift leads say that three of the six are not moved by them.",
    "ask": "What do you propose?",
    "model": "I propose a core of two numbers that both teams can move and the director can add up, such as first-time-right and adherence to the production schedule. On top of that each team gets two or three numbers of its own, each with a guard that someone outside the team measures. The three numbers the teams do not move go to the report. After a quarter we test whether the set still holds.",
    "rubric": [
     "Chooses a small common core for comparison",
     "Gives each push number an independently measured guard",
     "Puts numbers the team does not move in the report and plans a test after a quarter"
    ],
    "pushback": {
     "lines": [
      "“With separate numbers per team I cannot put the presses and the paint line side by side.”",
      "“Having someone else measure costs extra work. Just let the crew count its own scrap.”"
     ],
     "model": "“You can compare on the core: those two numbers are the same for both teams. The local numbers are for steering, not for ranking. A crew that is judged on a number and counts its own guard can make it look better than the work is. The count by someone else can stay small, for example what the next step rejects.”",
     "rubric": [
      "Points to the core as the place to compare",
      "Explains why someone else measures the guard",
      "Keeps the extra work small with a count that is easy to do"
     ]
    }
   },
   "sayIt": "Explain to a plant director in 60 seconds why a team needs two numbers instead of one, and who measures the second.",
   "terms": [
    {
     "term": "Push number",
     "def": "A number a team is steered by and that pulls the work one way."
    },
    {
     "term": "Guard",
     "def": "The number that shows whether a push number was improved at the cost of something else, measured by someone other than whoever is judged on the push number."
    },
    {
     "term": "Common core",
     "def": "A few numbers that all teams share so they are comparable and can be added up; on top of that teams may choose local numbers."
    }
   ]
  },
  {
   "id": "perf.kpis.prune",
   "gist": "Pruning is political: every number has an owner who loses visibility, so start with what happened when it went red.",
   "title": "An inherited board of 46 numbers",
   "pre": [
    {
     "q": "A new manager wants to cut a board of 46 numbers to nine. Where is she most likely to meet resistance?",
     "options": [
      "People feel their own work becomes less visible",
      "The numbers are hard to remove from the system",
      "She has too little data to choose the right nine",
      "Management wants a new dashboard, not a shorter list"
     ],
     "answer": "People feel their own work becomes less visible",
     "why": "A number is also a bit of status for its owner. Resistance is therefore often about visibility and recognition, not about technology."
    }
   ],
   "parts": [
    {
     "id": "grow",
     "title": "Why boards grow",
     "teach": [
      "Boards grow because adding is cheap and removing feels risky. After an incident a number is added, after a new manager another, a new system supplies dozens for free and a regulator demands a few. Each number had a good reason at the moment it arrived. Nobody is given the job of making the whole smaller.",
      "So a senior’s first question about an inherited board is not “what can go?” but “who is in charge of the board as a whole?” Usually the answer is: nobody. First agree who is board manager: one name, who also watches the limit on how many numbers there are. Without that agreement the board grows back after your cleanup."
     ],
     "why": [
      "Adding costs nothing and gives a feeling of control, removing can turn into a missed warning. That difference in risk keeps pushing a board in one direction.",
      "Whoever does not manage the whole cannot remove anything without someone feeling ambushed. A manager with a limit makes a cleanup last."
     ],
     "simpler": [
      "Think of an attic. Putting something up there takes a minute. Taking something down takes an afternoon and the fear that you will need it tomorrow. That is why it fills up.",
      "Think of a shared office fridge. Nobody cleans it because nobody is in charge. Only when someone is given that job does it stay clean."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "question",
     "title": "The question for each number",
     "teach": [
      "Ask the pruning question about every number: “When this number went red last time, what did someone do?” If the owner names an action with a name, the number steers and stays. If they say it was discussed, it is a reporting number: it keeps people informed but steers nothing. If nobody knows, it is a candidate to drop.",
      "A second question helps when the first answer stays vague: “Who would notice if this number were gone tomorrow?” A name means someone uses it and you speak to that person beforehand. No name means it can go. Ask both without judgement: it is about the number, not the owner, and an honest “I don’t know” is a useful answer."
     ],
     "why": [
      "A number that never led to an action has never steered, however often it was looked at. The past is the evidence you can check.",
      "The question of who would miss it shows whom you must talk to and whom not. Without judgement people dare to say that they do not use a number themselves."
     ],
     "simpler": [
      "Think of a smoke alarm that beeps often but that nobody ever reacts to. Then it protects nobody. Ask what happened the last time it went off.",
      "Think of a subscription you cancel. The question of who will miss it names the people you need to call. If it stays quiet, you simply cancel."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "lose",
     "title": "Who loses what",
     "teach": [
      "Behind every number is someone who loses something when it goes. The owner loses visibility: the quality manager’s number is partly the reason quality has a seat at the table. Whoever demands a number, a regulator or a customer, loses certainty. The user loses a signal they trust. For some, dropping a number therefore feels like a verdict on their role, even when you do not mean it that way.",
      "Make a short list per number: who owns it, who demands it, who uses it. Talk to each owner separately beforehand, before the meeting and not in it. Show where the number goes: to the report or to another board, not simply away. Taking it off the board is not the same as stopping the measuring."
     ],
     "why": [
      "A number is also a bit of status. Whoever underestimates that meets resistance that is about the role and not about the number.",
      "An owner who hears the news in a full room has to save face. Hearing it separately gives them time to think along and not feel attacked."
     ],
     "simpler": [
      "Think of a notice board with a sports club’s results. If you take a team off it, the coach feels it as a verdict on their work. It is then not about the board but about recognition.",
      "Think of a colleague you give a poor review. Say it in private and they can think about it for an hour. Say it in the meeting and there is only defence and shame."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "prune",
     "title": "Pruning without a fight",
     "teach": [
      "A workable order. Sort each number with the question and the three tests. Talk to each owner separately. Put the proposal to whoever decides about the board. Move relocated numbers to the report for a while, for example a quarter: one sensible approach, not a rule. Then drop what nobody asked for. Record what left and why, so a number can come back with a reason.",
      "That way you lose nobody on the way. That period is a quarter trial: if nobody asks for it in that time, it was a reporting number without a reader. What a regulator demands stays in the report, however small the board becomes. Make sure those numbers keep the definition and source that belong to them."
     ],
     "why": [
      "Each step removes a reason for resistance: the question gives grounds, the conversation prevents the ambush and the quarter reduces the risk. Together they make the proposal hard to refuse.",
      "The quarter gives use an honest chance to show itself, so the decision rests on behaviour and not on opinions."
     ],
     "simpler": [
      "Think of moving house. You sort first, talk with the housemates about who takes what and put doubtful boxes in the garage for a while. What nobody opens in that time goes.",
      "Think of a trial period for a new system. The old one keeps running for a while. If nobody misses it, it is switched off. If someone misses it, you know why."
     ],
     "example": {
      "kind": "faded",
      "text": "A new regional manager inherits the board of a grid operator with 46 numbers. After sorting with the question and the three tests it turns out: nine numbers steer, fourteen are demanded by a regulator or contract, fifteen are only information and eight nobody can explain. The quality manager owns five numbers and says her field is disappearing from view. The director wants the board to look different next month.",
      "ask": "How do you get from 46 to about nine without a fight?",
      "reveal": "The nine steering numbers stay on the board. The fourteen required numbers go to the report and stay there. The fifteen information numbers go to the report for a quarter and disappear if nobody asks for them. The eight that nobody can explain go, with a note. First you talk separately to each owner, to the quality manager first: two of her five stay steering numbers, the rest are in the report. Then you put the proposal to whoever decides about the board, with the agreement that they also watch the count."
     },
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "back",
     "title": "When management wants them back",
     "teach": [
      "After the cleanup the director says: “I want to be able to see everything again.” Do not defend the decision and do not argue the numbers. Ask which decision they want to take with which number. Often they want to see it, not steer by it, and then it is already in the report, one click away. Show that.",
      "Sometimes they are right and a number comes back. Propose a rule for that: a number comes onto the board with an owner and an action, and only if another number leaves for it, so the count stays within the limit. That keeps the board small and the director taken seriously. The questions that make you credible stay the same: which decision, who is the owner, what does someone do when it is red?"
     ],
     "why": [
      "Whoever defends a decision gets an opponent. Whoever asks about the decision turns the director into a partner who helps shape the choice.",
      "A rule where every return costs a departure keeps the board small, without anyone feeling that nothing may ever be added again."
     ],
     "simpler": [
      "Think of a customer who says they want the old menu back. You ask which dish they miss. Usually it is already on the menu, just in a different place.",
      "Think of a cupboard with a fixed number of shelves. If you want to add something, you take something out. That keeps the cupboard usable and the rule fair."
     ],
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear at a handover: “That board just grew. Every number has its own reason and I don’t dare touch it.”",
   "recall": [
    {
     "q": "In the first meeting the new regional manager asks who manages the board of 46 numbers as a whole and nobody responds. What does that say, and what does it mean for her plan?",
     "options": [
      "The numbers were badly chosen, so she starts a new set",
      "Nobody manages the whole, so she first agrees who will",
      "The board is not used, so she can drop most of it at once",
      "The owners are unsure, so she goes to the director first"
     ],
     "answer": "Nobody manages the whole, so she first agrees who will",
     "why": "A board grows because nobody is in charge of the whole. Without a manager and a limit it comes back after a cleanup. Dropping at once or starting a new set skips the owners and invites resistance."
    },
    {
     "q": "For the number “inspections per month” you ask what happened when it last went red. The owner says: “Then we discuss it in the meeting.” How do you read that answer?",
     "options": [
      "The number steers, because it is discussed in the meeting",
      "The number must go at once, because there is no action",
      "It is a reporting number: it informs but triggers no action",
      "The number is proven useful, because the owner knows the story behind it"
     ],
     "answer": "It is a reporting number: it informs but triggers no action",
     "why": "Discussing is not an action with a name, so the number does not steer. It does keep people informed, so it goes to the report and not straight away."
    },
    {
     "kind": "best",
     "q": "You propose to shorten a board of 46 numbers a lot. The quality manager owns five of them and says this takes quality out of view. What is the best first step?",
     "options": [
      "Leave the five alone and start with the other owners",
      "Ask her which of the five she would drop herself",
      "Put the proposal in the meeting first so the team can think along",
      "Talk to her separately and show where each of the five stays visible"
     ],
     "answer": "Talk to her separately and show where each of the five stays visible",
     "close": "Ask her which of the five she would drop herself",
     "why": "Talking separately and showing that quality stays visible addresses her fear directly. Letting her choose herself is almost as good and wins if she is already open to dropping some."
    },
    {
     "q": "You want to take fifteen numbers that are on a board for information only off it, without anyone losing anything. Which agreement helps most?",
     "options": [
      "Stop measuring them at once so the board is really empty and stays empty",
      "Keep them in the report for a set period and see who asks for them",
      "Leave them until the next change of management and then look again",
      "Move them to a second board that the owners keep up themselves"
     ],
     "answer": "Keep them in the report for a set period and see who asks for them",
     "why": "In the report nobody loses anything and the period, for example a quarter, shows whether anyone uses them. Stopping at once or hiding them on a second board invites resistance or a new dumping ground."
    },
    {
     "kind": "best",
     "q": "The director sees the new board with nine numbers and says: “I want to see everything again.” What is the best reaction?",
     "options": [
      "Ask which decision they want to take and show that the report holds it all",
      "Defend the nine numbers with the results of the three tests and the question",
      "Propose a rule where a number that returns replaces another number",
      "Put the whole board back and judge it again on use after a quarter"
     ],
     "answer": "Ask which decision they want to take and show that the report holds it all",
     "close": "Propose a rule where a number that returns replaces another number",
     "why": "Asking about the decision makes them a partner, and often they only want to be able to look. The swap rule is almost as good and wins as soon as they really want a number to return."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "You are clearing a team board. For each number you ask: what happened the last time it was bad? What do you do with the number for each answer?",
     "pairs": [
      [
       "“I called the shift lead and we fixed it the same day”",
       "Keep it on the board"
      ],
      [
       "“We discussed it, so that everyone was informed”",
       "A quarter in the report, then look again"
      ],
      [
       "“A regulator demands this number”",
       "Stays in the report, with definition and source"
      ],
      [
       "“Nobody remembers”",
       "Candidate to drop"
      ]
     ],
     "why": "An action with a name means the number steers. Only discussing points to a number that mostly informs, and you test that for a quarter in the report. A number demanded from outside stays in the report, and if nobody knows, it can go."
    },
    {
     "kind": "order",
     "q": "You inherit an overfull team board from your predecessor and clean it up. Put the steps in the right order.",
     "items": [
      "Judge each number: does someone steer by it, does it belong in a report or can it go?",
      "Talk through your judgement separately with each owner",
      "Put your proposal, with what the owners said, to whoever decides about the board",
      "Move what may leave the board to the report for a quarter",
      "Drop what nobody asked for there"
     ],
     "why": "First you know what each number does, then each owner hears it separately, then whoever is in charge of the board decides. After that comes the quarter trial and only then the dropping."
    },
    {
     "kind": "all",
     "lintOk": "select-all: each option is judged on its own, the wording differs on purpose",
     "q": "You took a number off the board and the director wants it back. What makes it all right to return it? Choose all the correct answers.",
     "options": [
      "They remember it was once important",
      "There is now a decision that needs it, with an owner",
      "A department feels it is otherwise too little visible",
      "Another number leaves the board in its place",
      "The number is easy to pull from the system"
     ],
     "answers": [
      "There is now a decision that needs it, with an owner",
      "Another number leaves the board in its place"
     ],
     "why": "A number returns with a decision, an owner and a swap. Memory, visibility and convenience are the reasons boards grow."
    }
   ],
   "situation": {
    "scene": "You are an adviser at a department of a grid operator that inherited a board of 38 numbers from two predecessors. The department head wants to keep ten at most and asks you to prepare the proposal for the management team.",
    "ask": "How do you go about it?",
    "model": "I start by asking who is in charge of the board and agree a limit. Then I go through every number with: what did someone do the last time it went red? I talk to each owner separately beforehand and make clear per number where it goes: steering number, report or gone. Required numbers stay in the report with source and definition, information numbers go to the report for a quarter. Only then do I put the proposal to the management team.",
    "rubric": [
     "First agrees who is in charge of the board and a limit on the count",
     "Uses the question about the last time it went red and talks to the owners separately beforehand",
     "Moves numbers to the report with a quarter trial instead of dropping them at once"
    ],
    "pushback": {
     "lines": [
      "“Why a quarter in the report first? I want those numbers gone now.”",
      "“Do not go and see every owner first. It takes weeks and everyone defends their own number.”"
     ],
     "model": "“We can take them off the board right away. I would only stop measuring later: in the report you will notice whether anyone misses the number. The talks can be short. An owner who first hears it in the meeting will fight there, and that takes longer. The talks also show what is required.”",
     "rubric": [
      "Separates taking a number off the board from stopping the measuring",
      "Explains what a separate talk beforehand prevents",
      "Holds on to the aim of a small board"
     ]
    }
   },
   "sayIt": "Explain to a department head in 60 seconds why you talk to each owner separately before you take numbers off a board.",
   "terms": [
    {
     "term": "Pruning question",
     "def": "The question “when this number went red last time, what did someone do?”"
    },
    {
     "term": "Quarter trial",
     "def": "A relocated number stays in the report for a while, for example a quarter; if nobody asks for it, the measuring stops."
    },
    {
     "term": "Board manager",
     "def": "One person in charge of the board as a whole, who guards the limit on how many numbers there are."
    }
   ]
  },
  {
   "id": "perf.kpis.chain",
   "gist": "A chain of input, activity, output and outcome; leading and lagging are a position in that chain.",
   "title": "From input to outcome",
   "pre": [
    {
     "q": "A grid operator reports: “This month our technicians worked on cables at customers’ homes 40 times.” Where in the chain from input to outcome does that number sit?",
     "options": [
      "Input, because it is work the crews put in",
      "Output, because it is something you can count afterwards",
      "Activity, because it counts what the crews do in the field",
      "Outcome, because that work is what the customers asked for"
     ],
     "answer": "Activity, because it counts what the crews do in the field",
     "why": "Working on cables is what people do. Output is what comes out, such as a connection that is live, and outcome is the effect for the customer."
    }
   ],
   "parts": [
    {
     "id": "words",
     "title": "Four words in a chain",
     "model": {
      "id": "perf.kpis.chain.words",
      "after": 1
     },
     "teach": [
      "A grid operator wants customers to get a connection quickly. Between effort and effect there are four steps. Input is what you put in: crews that are scheduled and materials. Activity is what people do: carrying out jobs. Output is what comes out: connections that are live. Outcome is the effect for the customer: customers who are satisfied.",
      "A parts manufacturer has the same chain. Input: raw material and a press line that is booked. Activity: the press runs. Output: good parts, ready to ship. Outcome: the customer gets the order on time and orders again. A full shipping hall is not yet a satisfied customer."
     ],
     "why": [
      "A chain shows where a number sits in the work. Then you know what the number does and does not tell you.",
      "You can largely make output yourself, but outcome also depends on what the customer experiences. That is why the first can be good while the second disappoints."
     ],
     "simpler": [
      "Think of cooking for guests. The groceries are the input, the cooking is the activity and the laid table with food is the output. Whether the guests liked it and come back is the outcome.",
      "Think of a baker who bakes a lot of bread. The bread in the shop is the output. Whether people buy it and come back is the outcome. A full shelf does not yet say the customer is happy."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "place",
     "title": "Leading or lagging is a place",
     "teach": [
      "Leading and lagging are not properties of a number, but a place in the chain. A number leads the number after it and lags the number before it. “Jobs done” leads “connections live”, but lags “crews scheduled”.",
      "That is why people sometimes argue about what is leading. It depends on the number you compare with. So ask of every number: leading for which result? For the result the team wants to improve, you look for a number earlier in the chain."
     ],
     "why": [
      "A number gets its role only from what stands before and after it. On its own it is not leading or lagging.",
      "Without a result to point at, two people talk past each other. One calls a number leading, the other lagging, and both are right."
     ],
     "simpler": [
      "Think of a train with carriages. Each carriage runs behind the one in front and ahead of the one behind. Whether it is at the front or the back depends on which carriage you compare it with.",
      "Think of a queue at the checkout. You stand ahead of the person behind you and behind the person in front. Say “I am ahead”, and the question is at once: ahead of whom?"
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "story",
     "title": "An example from start to end",
     "teach": [
      "Lay out the chain and walk it from input to outcome. Where one number is in order and the next is not, the problem sits between those two. That way the chain points you to the place, instead of you guessing at the end result."
     ],
     "why": [
      "A weak link shows the number before it as good and the number after it as poor. The step between them is where you go and look at the work."
     ],
     "simpler": [
      "Think of a water pipe at home that runs dry. You walk along the pipe and look where the water is still there and where it is gone. Just before the place where it stops, the leak sits."
     ],
     "example": {
      "kind": "worked",
      "text": "You are a junior Lean consultant at a grid operator. The regional manager wants “satisfied customers”. With the planner you lay the chain side by side.\n\nInput: the crews are scheduled, 100% of the week. Activity: the jobs are carried out, 38 of the 40 planned. Output: connections live, but only 22 of the 38. Outcome: customer satisfaction drops.\n\nThe first break is between job done and connection live: the meter is fitted only weeks after the job. Scheduling more crews would have solved nothing."
     },
     "ask": [
      "r2",
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “That number lags, so we cannot do anything with it.” But lagging compared with what?",
   "recall": [
    {
     "q": "A parts manufacturer counts every day how many good parts are ready to ship. Where in the chain from input to outcome does that number sit?",
     "options": [
      "Input, the raw material that is ready",
      "Activity, the press that runs",
      "Output, what the line has produced",
      "Outcome, the customer who orders again"
     ],
     "answer": "Output, what the line has produced",
     "why": "Good parts are what the work produces. Outcome is what the customer experiences with them, and you do not see that in the shipping hall."
    },
    {
     "kind": "best",
     "q": "A team leader calls “jobs done” leading, the manager calls it lagging. What is the best reaction?",
     "options": [
      "The manager is right: a job that is done has happened and so lags",
      "The team leader is right: the job is not yet finished for the customer and so leads",
      "The word does not matter, as long as the team looks at the number",
      "Ask which result they mean: measured against connections live, it leads"
     ],
     "answer": "Ask which result they mean: measured against connections live, it leads",
     "close": "The manager is right: a job that is done has happened and so lags",
     "why": "Both are right for a different result. Asking which result is meant takes the quarrel away. The manager is right only against crews scheduled, and nobody steers by that. That something has already happened does not make it lagging."
    },
    {
     "q": "All crews are scheduled and the jobs are being carried out, but few connections go live. Where do you look first?",
     "options": [
      "At the scheduling, because the chain and so the problem start there",
      "At the step between jobs done and connections that go live",
      "At customer satisfaction, because that is the end result that matters",
      "At the number of crews, because capacity depends on that"
     ],
     "answer": "At the step between jobs done and connections that go live",
     "why": "The number before the break is in order and the number after it is not, so the problem sits between them. More crews do not help if the job itself does not lead to a connection."
    },
    {
     "q": "A factory has its warehouse full of good parts ready, and yet the customer is unhappy with the deliveries. Which explanation fits best?",
     "options": [
      "Output is good, but delivery time and quality on arrival matter to the buyer too",
      "The activity is too low, because too little was produced for the demand",
      "The input is wrong, because the raw material was too cheap to be good",
      "The outcome has already been measured and so can no longer be changed by the work"
     ],
     "answer": "Output is good, but delivery time and quality on arrival matter to the buyer too",
     "why": "Good parts in the warehouse are output. The outcome arises at the customer: if the order arrives late or damaged, it disappoints. Too little activity does not fit a full warehouse."
    }
   ],
   "practice": [
    {
     "q": "Match each step of the chain to the example from a grid operator.",
     "kind": "match",
     "pairs": [
      [
       "Input",
       "Crews and materials that are scheduled"
      ],
      [
       "Activity",
       "Jobs that have been carried out"
      ],
      [
       "Output",
       "Connections that are live"
      ],
      [
       "Outcome",
       "Customers who are satisfied"
      ]
     ],
     "why": "From left to right: what you put in, what people do, what comes out and what the customer notices of it."
    },
    {
     "q": "These numbers of a grid operator follow each other in the work. Put them in the order in which they happen, from first to last.",
     "kind": "order",
     "items": [
      "Crews scheduled",
      "Jobs done",
      "Connections live",
      "Customers satisfied"
     ],
     "why": "First crews are scheduled, then they do jobs, that brings connections into use and only then can a customer be satisfied. Each number leads the number after it."
    },
    {
     "q": "Which of these numbers of a factory are output? Select the correct answers.",
     "kind": "all",
     "options": [
      "Raw material in stock",
      "Good parts ready to ship",
      "Hours the press has run",
      "Orders that are ready to leave",
      "Customers who order again"
     ],
     "answers": [
      "Good parts ready to ship",
      "Orders that are ready to leave"
     ],
     "why": "Output is what the line produces. Raw material is input, running hours are activity and customers who come back are outcome."
    }
   ],
   "situation": {
    "scene": "You are at a parts manufacturer. The plant manager says the core problem is customer satisfaction and wants “more press hours”. The team mostly measures press hours and good parts per day.",
    "ask": "What do you do with the plant manager and the team?",
    "model": "I would put the chain on one A4 sheet with the team: input, activity, output, outcome. Then we look where the numbers fall out of step. If press hours are high and good parts are fine, but the customer complains about late deliveries, the problem sits after the output. More press hours does not solve that.",
    "rubric": [
     "Puts the chain on paper with the four words",
     "Looks for where one number is in order and the next is not",
     "Draws no conclusion about more press hours before that place is known"
    ],
    "pushback": {
     "lines": [
      "“Customer satisfaction is dropping, so we have to produce more. You do not need a diagram for that.”",
      "“Press hours is the one number I get every day. That is what I steer by.”"
     ],
     "model": "“That is right, and those numbers stay. I only want to see whether more press hours reaches the customer. If I lay the chain next to the numbers, we see in an hour where the chain breaks. Without that place you may order extra hours that solve nothing.”",
     "rubric": [
      "Acknowledges that the press hours stay",
      "Explains why finding the break comes first",
      "Proposes a short step, such as an hour with the chain"
     ]
    }
   },
   "sayIt": "Explain to a planner in 60 seconds the four steps from input to outcome, with an example from their own work.",
   "terms": [
    {
     "term": "Input",
     "def": "What you put into the work, such as scheduled crews and materials."
    },
    {
     "term": "Activity",
     "def": "What people do with that input, such as carrying out jobs."
    },
    {
     "term": "Output",
     "def": "What the work produces, such as connections that are live."
    },
    {
     "term": "Outcome",
     "def": "The effect for the customer or the organisation, such as satisfied customers."
    }
   ]
  },
  {
   "id": "perf.kpis.findlead",
   "gist": "Work back from the result, choose a number earlier in the chain that the team can move this week, and write it down.",
   "title": "Finding a leading number",
   "pre": [
    {
     "q": "A grid operator wants fewer complaints about postponed jobs. Which number can a crew best follow every week as a leading number?",
     "options": [
      "Number of complaints about postponed jobs, counted per month by customer service",
      "Share of jobs with materials ready two days before the start",
      "Customer satisfaction with the connection, measured per quarter",
      "Jobs postponed last month, from the monthly report"
     ],
     "answer": "Share of jobs with materials ready two days before the start",
     "why": "Missing material leads to postponed jobs later, and the crew can influence it this week. The other three are results after the fact."
    }
   ],
   "parts": [
    {
     "id": "sort",
     "title": "Sorting a list",
     "teach": [
      "A factory has a list of ten numbers. First put them in the chain: input, activity, output, outcome. That is sorting, not judging. You often see that most numbers sit around the activity and the output, and that little stands before the place where the problem arises.",
      "Example for a press line: raw material ordered in time is input, presses run is activity, good parts ready is output, order delivered on time is outcome. For a leading number for delivery, look to the left of delivery."
     ],
     "why": [
      "Only when the numbers are in a row do you see which ones are missing. A list without an order hides that.",
      "What stands further left you can steer earlier. What stands further right only measures what has already happened."
     ],
     "simpler": [
      "Think of a pile of shopping that you put on the shelf at home. First you sort it by kind, then you see what is missing. Sorting numbers works the same way: first you see what is there.",
      "Think of a river. What happens upstream you can still adjust, what lies downstream is already past. The further left you look, the earlier you can step in."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "back",
     "title": "Working back from the result",
     "teach": [
      "Working back starts with the result that lags, such as late deliveries. Ask: what has to go right earlier in the work before this happens? Name a few. For deliveries: material ready, presses that do not stand still, a schedule that is right. Each answer is a candidate for a leading number.",
      "Three candidates you often meet. Material ready two days before the start. Preventive maintenance done on time: planned maintenance before something breaks. The age of the open backlog: how long requests have been waiting. Whether they work for you, you test later; first you collect candidates."
     ],
     "why": [
      "The question “what must go right earlier” forces you to look at the cause instead of at one more end number.",
      "A candidate is not yet proof. By collecting more than one, you can choose the best later."
     ],
     "simpler": [
      "Think of a flat bicycle tyre. You do not ask how flat the tyre is, but what went wrong earlier: a sharp stone, a poor valve, too little air. Each answer is something to check.",
      "Think of a doctor looking at a fever. The temperature is the result. The doctor looks for what happened earlier: an infection, a wound. That is how you look for what happens earlier in the work."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "week",
     "title": "What the team can move",
     "teach": [
      "A good leading number is influenceable: the team can move it this week. Test each candidate: can we do something about this this week? The planner can raise the share of jobs with material ready this week. Customer satisfaction per quarter, no.",
      "Reading the number stays simple. A crew plans 20 jobs. For 15 the material is ready two days before: that is 75%. Compare this with the week before. Has it risen, stayed level or fallen? You do no more arithmetic; it is about the direction and the reason."
     ],
     "why": [
      "A number a team cannot move is a reporting number. It gives no action this week.",
      "A simple share can be followed by everyone, on a board or a phone. Whoever makes the sum complicated gets a discussion about the sum instead of about the work."
     ],
     "simpler": [
      "Think of a thermostat. You can turn the heating up yourself, but not the weather. A number you can only watch does not help; a number you can steer does.",
      "Think of keeping track of your steps on a watch. You look whether it is more or less than yesterday, not at a formula. You read a leading number the same way: up, level or down."
     ],
     "ask": [
      "r2",
      "r3",
      "c2"
     ]
    },
    {
     "id": "write",
     "title": "Writing down a leading number",
     "teach": [
      "Write the chosen number down in four lines: what it leads, what counts, over which period and who owns it. Example: for delivery reliability, the share of orders released with the material present, per week, owner the planner.",
      "Only then do you ask: what do we do when it drops? The number should come with an action, such as chasing the material. Without an action it is just a number. The KPI card comes later in this module."
     ],
     "why": [
      "Without written rules, two people measure the same number differently. An owner makes sure someone looks at it.",
      "A number that leads to nothing is no longer looked at after a few weeks. The action turns a figure into a steering number."
     ],
     "simpler": [
      "Think of a shopping list you hand to others. If it says “something nice”, everyone comes back with something different. If it says “a pack of coffee”, everyone knows what to fetch.",
      "Think of a smoke alarm. The alarm is only useful if someone knows what to do when it goes off. So a number needs an agreed first step."
     ],
     "example": {
      "kind": "worked",
      "text": "You are a junior Lean consultant at a parts manufacturer. Delivery reliability is 88%, target 95%. With the planner you work back: late orders often had material that arrived late.\n\nCandidate: the share of orders released with the material present. You write down: what it leads, delivery reliability. What counts, per week, orders released with the material present divided by all released orders. Owner: the planner. Action on a drop: reorder the material and call the supplier.\n\nThe team can see this already this week."
     },
     "ask": [
      "r4",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “We already measure the outcome every month. What can we see earlier?”",
   "recall": [
    {
     "q": "A plant delivers late when the press stops. The maintenance manager calls “press breakdown hours per month” leading for delivery reliability and wants the crew to steer by it. What do you say?",
     "options": [
      "No, breakdown hours are a result of the press and so not leading",
      "Yes, and because it leads, it is straight away a good steering number",
      "It leads delivery, but itself follows maintenance; look one step earlier",
      "No, because a leading number must be an input, and this is not one"
     ],
     "answer": "It leads delivery, but itself follows maintenance; look one step earlier",
     "why": "Breakdowns come before the late delivery, so for delivery they lead. But they themselves follow maintenance that was missed, and the crew cannot push them down this week. Preventive maintenance on time sits one step earlier and can be steered. A leading number need not be an input."
    },
    {
     "q": "Late deliveries are your result. Which question helps first to find a leading number?",
     "options": [
      "Who delivered the most orders late last month?",
      "How can we measure delivery reliability more often than monthly?",
      "Which number is highest on the director’s dashboard?",
      "What must go right earlier before an order is ready on time?"
     ],
     "answer": "What must go right earlier before an order is ready on time?",
     "why": "Working back from the result gives candidates that sit earlier in the chain. The other questions stay with the result itself or with someone to blame."
    },
    {
     "q": "A crew plans 20 jobs per week. For 15 the material is ready two days before the start. What share is that, in percent?",
     "number": 75,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Divide the jobs with material ready by the jobs planned.",
     "why": "15 divided by 20 is 0.75, so 75%. Compare that with last week to see whether it rises."
    },
    {
     "kind": "best",
     "q": "A crew wants a leading number for the lead time of its jobs, one it can move this week. Which fits best?",
     "options": [
      "Jobs that start on the planned day, looked at in a monthly report",
      "Customer complaints about postponed jobs, counted per quarter",
      "The age of open jobs, looked at on the board every Monday",
      "Revenue per month from the jobs that were completed"
     ],
     "answer": "The age of open jobs, looked at on the board every Monday",
     "close": "Jobs that start on the planned day, looked at in a monthly report",
     "why": "Both sit before the lead time. The crew sees the age of open jobs every week and can lower it this week. Starting on the planned day is a good number too, but in a monthly report it comes too late to adjust this week; looked at weekly it would do just as well."
    },
    {
     "q": "You write down a leading number. Which description is usable for the team?",
     "options": [
      "Share of jobs with all material ready before the start, per week, owner the planner",
      "A score for how well jobs are prepared, given by the planner at their own discretion",
      "How well the material is available, as the team experiences it at the end of the week",
      "The crew’s satisfaction with the planning, asked briefly on Friday"
     ],
     "answer": "Share of jobs with all material ready before the start, per week, owner the planner",
     "why": "It says what counts, over which period and who owns it. The other descriptions leave room for a personal judgement, so two people measure differently."
    }
   ],
   "practice": [
    {
     "q": "These numbers of a press line follow each other in the work. Put them in the order in which they happen, from first to last.",
     "kind": "order",
     "items": [
      "Raw material ordered in time",
      "Presses run",
      "Good parts ready",
      "Order delivered on time"
     ],
     "why": "Without raw material the presses do not run, running gives good parts and only then can the order leave on time. So each number leads the next."
    },
    {
     "q": "Match each result to a leading number that fits it.",
     "kind": "match",
     "pairs": [
      [
       "Breakdown hours of the press",
       "Maintenance rounds done on time"
      ],
      [
       "Delivery reliability",
       "Orders released with the material present"
      ],
      [
       "Lead time of a connection",
       "Age of the oldest open requests"
      ],
      [
       "Complaints about postponed jobs",
       "Jobs that start on the planned day"
      ]
     ],
     "why": "Each leading number sits earlier in the chain than its result and can be influenced by the team this week."
    },
    {
     "q": "What must a leading number for a team satisfy? Select the correct answers.",
     "kind": "all",
     "options": [
      "The team has reported it in the annual report for years",
      "The team can move it this week",
      "It comes from a quarterly report of the directors",
      "It sits earlier in the chain than the result",
      "The team looks at its development weekly"
     ],
     "answers": [
      "The team can move it this week",
      "It sits earlier in the chain than the result",
      "The team looks at its development weekly"
     ],
     "why": "A leading number sits earlier in the chain, can be moved and is looked at. Whether it has been in a report for years says nothing about that."
    },
    {
     "q": "Put the steps for finding and writing down a leading number in the right order.",
     "kind": "order",
     "items": [
      "Name the result it should lead",
      "Choose a candidate the team can move",
      "Write down what counts and over which period",
      "Name an owner and an action on a drop"
     ],
     "why": "First the result, then the candidate, then the description and finally who looks at it and what happens."
    }
   ],
   "situation": {
    "scene": "You are at a grid operator. Every month the team sees that the lead time of new connections is too long. The team leader asks: “What can we see earlier?”",
    "ask": "What do you do, in which steps?",
    "model": "I work back from the lead time with the team: which step must go right earlier? That gives, for example, the age of open requests and the share of jobs with material ready. From those I choose the number the crew can move this week, I write down what counts and who owns it, and I agree a first action on a drop.",
    "rubric": [
     "Starts with the result and asks what must go right earlier",
     "Chooses a number the team can move this week",
     "Writes down what counts, who owns it and which action follows"
    ],
    "pushback": {
     "lines": [
      "“We already have enough numbers. Why one more?”",
      "“How do we know this number really has something to do with the lead time?”"
     ],
     "model": "“It is a candidate, not a certainty. That is why we start with one number and a test over a few weeks. And we take off a number nobody acts on, so the total stays the same.”",
     "rubric": [
      "Acknowledges that it is still a candidate",
      "Proposes a test over a number of weeks",
      "Keeps the list of numbers short"
     ]
    }
   },
   "sayIt": "Explain to a team leader in 60 seconds how you get from a result that lags to a leading number their team can move this week.",
   "terms": [
    {
     "term": "Working back",
     "def": "Starting from the result and asking what must go right earlier in the work, to find candidates for a leading number."
    },
    {
     "term": "Influenceable",
     "def": "A number the team itself can move this week."
    },
    {
     "term": "Backlog",
     "def": "The work that has been requested and is not yet done; its age says how long something waits."
    }
   ]
  },
  {
   "id": "perf.kpis.predict",
   "gist": "Keep a leading number only if it is in the team’s hands and really moves the result; test that with two lines and a delay.",
   "title": "Does it really predict?",
   "pre": [
    {
     "q": "A planner proposes the number of planning meetings held as a leading number for delivery reliability. The crew fully controls that number. What is the biggest risk?",
     "options": [
      "The count can go up while delivery reliability does not move at all",
      "The meetings cost the crew more time than the number gives back",
      "The number is hard to count, because meetings are often not recorded",
      "The number measures the result too late to still adjust on it"
     ],
     "answer": "The count can go up while delivery reliability does not move at all",
     "why": "What a team can easily move often predicts little. Holding meetings is an activity that can rise without any effect on delivery. Time and recording can be fixed; a number that predicts nothing cannot."
    }
   ],
   "parts": [
    {
     "id": "two",
     "title": "Two requirements for a leading number",
     "model": {
      "id": "perf.kpis.predict.two",
      "after": 1
     },
     "teach": [
      "A leading number must meet two requirements. It is in the team’s hands: they can move it this week. And it is predictive: if it rises, the result follows later. Miss one, and you are left with a board number.",
      "The two requirements pull against each other. What a team can easily move, such as the number of meetings held, often predicts little. What predicts a lot, such as a supplier’s delivery reliability, is not in the team’s hands. So choose the number that sits as close to the result as possible while the team can still move it itself."
     ],
     "why": [
      "A number the team cannot move gives no action. A number that does not move the result gives actions that do nothing.",
      "What is easy to achieve gets achieved. That is why a number that is always green seldom says anything about the result."
     ],
     "simpler": [
      "Think of a steering wheel and an engine. You can move the wheel yourself, but it says nothing about how fast you go. The engine decides the speed, but you do not always have it in hand. You look for both.",
      "Think of the number of pens on your desk. You can easily raise it, but your work does not get better. What is easy to change does not yet predict anything."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "lines",
     "title": "Two lines side by side",
     "teach": [
      "Whether a number really predicts, you test with data that already exists. Put the leading number and the result per week in one chart, one under the other, over at least a quarter. Look: when one line goes up, does the other follow? You calculate nothing, you read.",
      "Read carefully and look at all the weeks, also those in which it went badly. If two lines move together, that is a pointer and not proof: a third cause can drive both. Ask the crew why it would work. If there is no story behind it, you stay sceptical."
     ],
     "why": [
      "The team already has the data, so the test costs no new study. Two lines one under the other can be read in a minute.",
      "Moving together is not the same as cause. A story about how it works turns coincidence into an explanation you can test."
     ],
     "simpler": [
      "Think of ice cream sales and sunburn. Both rise in summer, but the ice cream does not cause the sunburn. The sun stands behind both. That is how a third cause can make two lines run together.",
      "Think of two walkers going the same way. That does not mean one follows the other. You need to know why: do they know each other, or do they happen to take the same route?"
     ],
     "pictures": [
      {
       "id": "perf.kpis.twolines",
       "alt": "Two weekly lines one under the other: the leading number rises first, the result rises a few weeks later in the same shape."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "delay",
     "title": "The delay",
     "teach": [
      "A leading number does not work through at once. Material that is ready on time this week gives better deliveries only after two to three weeks, because the orders still have to go through the factory. In your mind, shift the line by those weeks: does it then match the result? That is how you test the expected delay between two lines.",
      "Estimate the delay first from the process, not from the chart. If you look only at the chart, you will always find a shift that fits, also by chance. Say beforehand: I expect three weeks, and test that."
     ],
     "why": [
      "An order needs time to run through the work. Whoever compares the same week looks at the wrong moment.",
      "Whoever searches until something fits will always find something. An expectation written down beforehand can also prove wrong, and that makes the test fair."
     ],
     "simpler": [
      "Think of sowing a garden. You see the plants only weeks later. Whoever looks at the soil the next day and sees nothing wrongly concludes that sowing does not work.",
      "Think of a bus arriving in a village. You do not look at last week’s arrival time, but at the departure then plus the travel time. The travel time is the delay here."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "apart",
     "title": "Lines that do not agree",
     "teach": [
      "If the lines do not move together, look for the reason before you drop the number. Three known reasons: the delay is much longer than your data. Two causes work at once, the supplier gets worse while the team improves. Or the result stays green because there is a buffer, such as stock.",
      "Then choose deliberately: keep the number and extend the test, adjust the description, or drop it and say why. A number that predicts nothing does not stay just because it once looked good."
     ],
     "why": [
      "A line that does not move with the other does not always say the number does nothing. First rule out what disturbs the test.",
      "A number that stays without a reason costs the team attention and gives false certainty. A decision with a reason you can revisit later."
     ],
     "simpler": [
      "Think of a heating that is on while the house stays cold. Maybe a window is open or the house is very big. You do not remove the heating before you have checked that.",
      "Think of a plant that gets water but does not grow. Is it the water, the light or the pot? First find the reason, then decide whether to keep the watering."
     ],
     "example": {
      "kind": "faded",
      "text": "You are a junior Lean consultant at a grid operator. For twelve weeks the crews have followed the share of jobs with material ready two days before the start. It rose from 60% to 85%. The lead time of connections, on average ten weeks, stayed the same. The team leader wants to drop the number.",
      "ask": "What do you investigate first, and what do you advise?",
      "reveal": "First the delay: a connection takes ten weeks on average, so after twelve weeks only the first weeks of the improvement can have worked through. That is too short for a verdict. Then a second cause: if a connection mainly waits for a permit or grid capacity, material helps little.\n\nAdvice: keep the number, fix a test after twenty weeks, and find out which step really determines the lead time. Dropping it is still possible afterwards."
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “The number is green, but the outcome does not move. Why do we keep it?”",
   "recall": [
    {
     "kind": "best",
     "q": "A crew looks for a leading number for delivery reliability. Candidate one: the number of meetings held, which the crew controls itself. Candidate two: the share of orders released with material present, steered by planner and purchasing together. Which is the best choice?",
     "options": [
      "The number of meetings held, because the crew has it fully in its own hands",
      "Both in one combined number, so the crew does not have to miss an angle",
      "The share of orders with material present, though it is steered jointly",
      "Neither, because leading numbers are too uncertain to steer a crew by"
     ],
     "answer": "The share of orders with material present, though it is steered jointly",
     "close": "The number of meetings held, because the crew has it fully in its own hands",
     "why": "The material number really moves delivery, and steering together can be arranged. The meetings number is easy, but can rise without effect; it wins only if it is proven that meetings improve delivery."
    },
    {
     "q": "A weekly chart over twelve weeks shows the leading number and delivery reliability rising together. The team leader says: “So it works.” What do you say?",
     "options": [
      "It is proven, because both lines have been rising together for twelve weeks",
      "It is a pointer, not proof; I ask why it would work and wait for more weeks",
      "It is coincidence, because twelve weeks is too few to read anything from a chart",
      "It says nothing, because with a chart of two lines you cannot show a cause"
     ],
     "answer": "It is a pointer, not proof; I ask why it would work and wait for more weeks",
     "why": "Moving together is a pointer, not proof, and an explanation makes it testable. Calling it coincidence or rejecting everything goes too far."
    },
    {
     "q": "The lead time of a connection is ten weeks on average. For six weeks you have followed a leading number that improves, but the lead time stayed the same. What do you conclude?",
     "options": [
      "The number does not predict and can come off the board, because the result has not changed",
      "The result is measured wrongly, because after six weeks something should already show",
      "The number is too slow; choose one that moves in the same week",
      "It is too early: the delay is longer than the six weeks you have followed"
     ],
     "answer": "It is too early: the delay is longer than the six weeks you have followed",
     "why": "With an expected delay of ten weeks, six weeks can show nothing. Dropping the number now removes a number that may work. A number that moves in the same week usually sits too close to the result to still adjust."
    },
    {
     "kind": "best",
     "q": "The leading number has been rising for twenty weeks, delivery reliability stays at 95%, the target. The director asks whether the number can go. What is the best answer?",
     "options": [
      "Drop it, because the result is already on target and the number costs attention",
      "First check whether a buffer, such as stock, keeps the result green",
      "Raise the target, so the number says something again",
      "Leave it without looking into it, because a green number needs no attention"
     ],
     "answer": "First check whether a buffer, such as stock, keeps the result green",
     "close": "Drop it, because the result is already on target and the number costs attention",
     "why": "A buffer can hide the result until the stock is gone; then the leading number warns. Dropping is fine if there is no buffer and the number never showed anything."
    },
    {
     "q": "Your team improves the leading number, but at the same time a supplier gets worse. The result line stays flat. Which explanation fits best?",
     "options": [
      "Two causes work at once and cancel each other out",
      "The number does not work and should come off",
      "The team now counts the number differently, so it looks better",
      "The result is measured too coarsely to show anything"
     ],
     "answer": "Two causes work at once and cancel each other out",
     "why": "The team improves, the supplier gets worse and the net effect is flat. So the number need not be failing. First take the second cause into account, before you doubt the number or the measurement."
    }
   ],
   "practice": [
    {
     "q": "A leading number has to really predict the result, and the team has to be able to move it. What is the case for each number?",
     "kind": "match",
     "pairs": [
      [
       "Meetings the crew holds",
       "Easy to move, predicts little"
      ],
      [
       "Supplier reliability",
       "Predicts a lot, but outside the team’s hands"
      ],
      [
       "Material ready before the start",
       "Meets both, after testing"
      ],
      [
       "Satisfaction per quarter",
       "Is a result and comes too late"
      ]
     ],
     "why": "Each number is held against the two requirements: in the team’s hands and really moves the result."
    },
    {
     "q": "You want to know whether a crew’s leading number predicts the result. You do that with two lines in a chart. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Collect both numbers per week",
      "Put them one under the other in one chart",
      "Look whether the lines move together",
      "Ask the crew what could explain the link you found"
     ],
     "why": "Without weekly numbers there is nothing to draw, only in the chart do you see whether they move together, and then you ask for the explanation. That turns a pointer into something you can test."
    },
    {
     "q": "You put a leading number, one that should move before the result does, in one chart with delivery reliability. You expect delivery to follow about two weeks later. What belongs to a fair test? Select all that apply.",
     "kind": "all",
     "options": [
      "You first estimate the delay from how the work runs",
      "You shift the line until it fits and then call that the delay",
      "You say beforehand how many weeks you expect",
      "You also look at weeks in which the result disappointed",
      "A short stretch of three weeks is enough for a certain verdict"
     ],
     "answers": [
      "You first estimate the delay from how the work runs",
      "You say beforehand how many weeks you expect",
      "You also look at weeks in which the result disappointed"
     ],
     "why": "A delay you estimate from the work beforehand can prove wrong, which makes the test fair. Bad weeks belong in it too. Shifting until it fits always finds something, and three weeks is too short."
    }
   ],
   "situation": {
    "scene": "You are at a parts manufacturer. For eight weeks the team has followed the share of orders released with all the material. Delivery reliability has stayed the same. The plant manager says: “This number does nothing.”",
    "ask": "What do you say, and what do you propose?",
    "model": "First I ask which delay we expect: orders take about four weeks to run through, so eight weeks is enough to see a first movement. I put the two lines one under the other per week and look whether one follows the other. If it does not, I look for a second cause, such as a supplier. Only then do I decide whether the number stays.",
    "rubric": [
     "Names the expected delay and tests it beforehand",
     "Puts the two lines side by side",
     "Looks for a second cause before the number is dropped"
    ],
    "pushback": {
     "lines": [
      "“Eight weeks is enough. I have no time for another test.”",
      "“The crew is already doing everything they can. Why another chart?”"
     ],
     "model": "“I understand you want to know quickly whether it works. The chart takes an hour and prevents us dropping a number that may work, or keeping one that does nothing. Then we decide with a reason.”",
     "rubric": [
      "Acknowledges the time pressure",
      "Keeps the test small, an hour",
      "Links the test to a decision with a reason"
     ]
    }
   },
   "sayIt": "Explain to a plant manager in 60 seconds how you test whether a leading number really predicts the result, with two lines and a delay.",
   "terms": [
    {
     "term": "Predictive",
     "def": "A leading number that really moves the result later, and does not just happen to move at the same time."
    },
    {
     "term": "Delay between two lines",
     "def": "The weeks between a movement of the leading number and the result."
    },
    {
     "term": "Board number",
     "def": "A number on the board that misses one of the two requirements: the team cannot move it, or it does not move the result."
    }
   ]
  },
  {
   "id": "perf.kpis.activity",
   "gist": "A counted activity predicts only when it changes the work; be honest about slow outcomes and ask credible questions.",
   "title": "Activity is not yet a predictor",
   "pre": [
    {
     "q": "A company counts the safety toolbox meetings held each month and calls that a leading number for fewer accidents. The count rises, the accidents do not. What is the most likely reason?",
     "options": [
      "Accidents are too rare to be able to say anything about them",
      "The meetings are held too early in the month to work",
      "The number counts what was done, not whether behaviour changes",
      "The number is looked at by too few people to do anything with it"
     ],
     "answer": "The number counts what was done, not whether behaviour changes",
     "why": "Holding a meeting is an activity. Without a change in the work the count can rise and the accidents stay the same."
    }
   ],
   "parts": [
    {
     "id": "count",
     "title": "Counting what was done",
     "teach": [
      "Many “leading” numbers are really activity counters: toolbox meetings held, audits done, training courses completed. They are easy to reach, so people learn to fill them. The number turns green while the work stays the same. An activity predicts only when it changes behaviour or the situation.",
      "Test it with the question: if this number is on target, what is different in the work? If nobody can say, it is an activity counter. This is known as Goodhart’s law. The familiar line “when a measure becomes a target, it ceases to be a good measure” is the anthropologist Marilyn Strathern’s (1997). The economist Charles Goodhart wrote in 1975 that a statistical regularity tends to collapse once you put pressure on it for control. You will come back to this when behaviour is the subject."
     ],
     "why": [
      "What is easy to reach gets reached. So the number mostly measures the effort of filling it and not whether the work is better.",
      "The question about what is different forces you to describe a link between the activity and the result. Without that link the number is no more than a count."
     ],
     "simpler": [
      "Think of a school that counts how much homework has been handed out. The count can keep rising while nobody learns anything. Only when the pupils get better does it say something.",
      "Think of a gym that counts how many members walk in. It can be busy while nobody gets stronger. Walking in is activity, getting stronger is the effect."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "slow",
     "title": "Outcomes that are too slow",
     "model": {
      "id": "perf.kpis.activity.slow",
      "after": 1
     },
     "teach": [
      "Some outcomes come too late to steer by. Safety: a serious accident is rare and comes afterwards. Customer loyalty: you see that only years later. A grid that still holds in ten years: you cannot wait for that. Waiting for the result is then not an option.",
      "Then use two kinds of numbers side by side. The British regulator HSE advises in its guide to process safety (HSG254, 2006) a leading and a lagging number for each key risk control system: dual assurance. The leading one shows whether the control is carried out as intended, such as inspections on time. The lagging one counts where the control failed, near misses included. So you do not wait for the serious accident."
     ],
     "why": [
      "If the result comes too slowly, nothing is left to steer. Then a leading number is the only thing you can see in time.",
      "The number “inspections on time” is itself a count of activity. The lagging number next to it shows whether that activity really catches the failures; together they say more than each alone."
     ],
     "simpler": [
      "Think of the maintenance of a car. You do not wait until the engine breaks down, you check the oil and the tyres in time. That is the leading number. The breakdown itself is the lagging number.",
      "Think of a bridge. You do not wait for it to collapse to know whether it is safe. You inspect it regularly. The inspection says something about the measure, the collapse would be the result."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "honest",
     "title": "Honest about uncertainty",
     "teach": [
      "Be honest about what you do not know. With a leading number, say what you know, what you suspect and what you are testing. For example: “We know that material on time and delivery on time move together. We suspect it is a cause. We are testing that this quarter.” That makes you more credible than a certain story that later proves wrong.",
      "The 4DX method (McChesney, Covey and Huling, 2012) asks the same of a lead measure: predictive and influenceable. See it as practitioner advice. The examples in the book come from the authors’ own client work; when this lesson was written, no independent evaluation was found."
     ],
     "why": [
      "Whoever acts certain and is later proven wrong loses the team’s trust. Whoever names the uncertainty can keep adjusting.",
      "A method that is popular need not be proven. By saying how strong the evidence is, you keep the reader critical."
     ],
     "simpler": [
      "Think of a weather forecast that says: thirty percent chance of rain. That is honest about uncertainty. You take an umbrella or not, and trust the next forecast more than someone who claims it will certainly stay dry.",
      "Think of a book that recommends a diet without research. It may help, but you do not know. If you say so, the reader keeps a judgement of their own."
     ],
     "example": {
      "kind": "faded",
      "text": "You are a junior Lean consultant at a grid operator. The director wants a leading number for “a grid that still works well in ten years”. The department proposes counting the number of inspections carried out per year. That number has been on target for three years.",
      "ask": "What do you say about this number, and what do you say about what you do not know?",
      "reveal": "The number of inspections is an activity. It says that it was done, not whether cables last longer. Ask what is different when it is on target: for example the share of findings resolved in time.\n\nSay honestly: the outcome, a grid that is still good in 2036, we cannot measure now. We follow a leading number, a lagging number next to it, and after a few years we record whether they fit together."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "questions",
     "title": "The questions you ask",
     "teach": [
      "A senior asks a few questions about every leading number. What would have to be true for this to move the result? What does someone do differently when this is red? How can it be reached without the work changing? Which result do we measure next to it to see whether it holds?",
      "The questions are not an attack but an invitation to look together. Ask them calmly, with the owner there, and write down the answers. A number that survives these questions may stay."
     ],
     "why": [
      "Each question tests a different weakness: the missing link, the missing behaviour, the easy filling and the missing check.",
      "An owner who feels attacked starts defending the number. Looking together lets the owner help think about what the number is worth."
     ],
     "simpler": [
      "Think of a mechanic who inspects a car. They go through a list of questions calmly. The car that passes may go on the road. Nobody feels accused.",
      "Think of a colleague who says: explain to me how this works. That is not an attack. By explaining it you notice yourself where the story has gaps."
     ],
     "ask": [
      "r3",
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “We hit the target every month. So why are the accidents not fewer?”",
   "recall": [
    {
     "q": "A department reports that it has carried out the planned audits for a year, but the errors at customers are not falling. Which question do you ask first?",
     "options": [
      "Why do you not do even more audits per month, so that the number goes up?",
      "Who did the last audits, and when?",
      "Can the audits be finished faster, so that more time is left over?",
      "What is different in the work now that the audits are being done?"
     ],
     "answer": "What is different in the work now that the audits are being done?",
     "why": "Without a change in the work the number counts only the activity. More or faster audits does not solve that."
    },
    {
     "q": "A director wants to hold off on a safety decision until there has been a serious accident, to see whether the measures work. What do you say?",
     "options": [
      "That is right: an accident is what shows whether a measure works",
      "Accidents are too rare and too late; add a leading number",
      "Look at inspections, because safety itself cannot be measured",
      "Wait for three accidents, then the picture is reliable"
     ],
     "answer": "Accidents are too rare and too late; add a leading number",
     "why": "Dual assurance: a leading number, such as inspections on time, next to a lagging number that also counts near misses. Waiting for accidents comes too late, and counting inspections alone does not check whether they do anything."
    },
    {
     "q": "At a grid operator you steer by “number of inspections”, as a leading number for a reliable power grid. The director asks whether this keeps the grid in good shape ten years from now. What is the honest answer?",
     "options": [
      "We do not know that yet; we test the link against outage figures",
      "Yes, the inspections have hit the target for three years, a good sign",
      "No, inspections are an activity, and an activity predicts nothing",
      "That can be said once a cable fails; until then we follow the count"
     ],
     "answer": "We do not know that yet; we test the link against outage figures",
     "why": "Being honest about what you do not know, with a plan to test it, is more credible than a certain yes or no. Waiting for a failure removes the test, and inspections can predict something if they change the work."
    },
    {
     "kind": "best",
     "q": "A manager wants to raise the number of toolbox meetings as a leading number for safety. What is the best first reaction?",
     "options": [
      "Agree: more meetings make the team safer by themselves",
      "Reject it, because a meeting is an activity and not a predictor",
      "Ask what is different in the work when the number is on target",
      "Set a higher target for the number of meetings, for motivation"
     ],
     "answer": "Ask what is different in the work when the number is on target",
     "close": "Reject it, because a meeting is an activity and not a predictor",
     "why": "The question tests the link without shooting down the idea. Rejecting is right that it is an activity, but rules out that a meeting changes behaviour; it would win if that were proven."
    },
    {
     "q": "The owner of a leading number defends it fiercely after you asked a critical question. What do you do best?",
     "options": [
      "Keep asking until the owner admits that the number predicts nothing",
      "Take the number off the board straight away and explain later",
      "Put the question to the owner’s manager, so that the owner feels less attacked",
      "Go through the questions together with the owner and write down the answers"
     ],
     "answer": "Go through the questions together with the owner and write down the answers",
     "why": "Looking together lets the owner think along. Pressing or removing the number feels like an attack, and bringing in the manager makes it bigger."
    }
   ],
   "practice": [
    {
     "q": "Which of these numbers are more an activity counter than a predictor? Select the correct answers.",
     "kind": "all",
     "options": [
      "Number of toolbox meetings held",
      "Share of findings from inspections resolved in time",
      "Number of training courses completed",
      "Share of jobs with material ready two days before the start",
      "Number of audits carried out"
     ],
     "answers": [
      "Number of toolbox meetings held",
      "Number of training courses completed",
      "Number of audits carried out"
     ],
     "why": "Counts of things done are easy to fill. Findings that are resolved and material that is ready show that the work changes."
    },
    {
     "q": "You think a number you track now says something about a result that only shows in years. You explain this honestly to management. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Say what you can already see in the figures",
      "Say which cause you suspect behind it",
      "Say how and when you will test that suspicion",
      "After the test period, report what you found"
     ],
     "why": "First what is certain, then the assumption, then the plan to test it and finally what the test showed."
    },
    {
     "q": "Someone proposes a number that should predict a result, but only counts an activity. You ask four questions. Which weakness does each question expose?",
     "kind": "match",
     "pairs": [
      [
       "What would have to be true to move the result?",
       "It may have no link to the result"
      ],
      [
       "What does someone do differently when this is red?",
       "Nobody may act on it"
      ],
      [
       "How do you reach it without the work changing?",
       "It can be met without better work"
      ],
      [
       "Which result do we measure next to it?",
       "A gain here may quietly harm something else"
      ]
     ],
     "why": "Each question exposes something else: whether the result really depends on the number, whether anyone acts on it, whether you can meet it without better work and whether you see what the gain costs elsewhere."
    }
   ],
   "situation": {
    "scene": "You are at a chemical company. The safety team reports every month the number of safety rounds carried out, always on target. The number of near misses is rising. The director asks: “The number is green. What do I do with this?”",
    "ask": "What do you say, and which questions do you ask?",
    "model": "The number says the rounds were done, not that it is getting safer. I ask: what is different in the work when the rounds are on target, and what does someone do differently when the number is red? I propose putting the share of findings resolved in time next to it, and saying honestly that we are still testing the link with accidents.",
    "rubric": [
     "Calls the number an activity and not a predictor",
     "Asks what is different and what someone does at red",
     "Is honest about what is not yet known and proposes a test"
    ],
    "pushback": {
     "lines": [
      "“We hit the target every month. Are you now saying the safety team is doing badly?”",
      "“What do I tell the board if this number is no longer green?”"
     ],
     "model": "“No, the team does what was asked and you see that in the number. I want to put one number next to it that shows whether the rounds have effect. To the board you say: we know the rounds happen, this quarter we test whether they lower the risk.”",
     "rubric": [
      "Defends the team",
      "Proposes a second number that shows effect",
      "Gives the director an honest sentence for the board"
     ]
    }
   },
   "sayIt": "Explain to a director in 60 seconds why a count of activities carried out is not yet a leading number, and which question you ask about it.",
   "terms": [
    {
     "term": "Activity counter",
     "def": "A number that counts what was done, such as meetings held, without showing that the work changes."
    },
    {
     "term": "Dual assurance",
     "def": "Using a leading and a lagging number for a key risk control system, so that they check each other (HSE, HSG254)."
    },
    {
     "term": "Lead measure",
     "def": "In the 4DX method a number that must be predictive and influenceable; practitioner advice with no known independent evaluation."
    }
   ]
  },
  {
   "id": "perf.kpis.drivers",
   "gist": "A driver tree puts a result at the top and asks step by step what it depends on, showing the causes in one picture.",
   "title": "A driver tree in one picture",
   "pre": [
    {
     "q": "A grid operator wants to shorten the lead time of a new connection: the time from the customer’s request to a working connection. Where do you start to see where the time goes?",
     "options": [
      "With a target per crew, so everyone works faster",
      "With the fastest project as the norm for the rest",
      "With the question of what the lead time depends on",
      "With a list of customer complaints about the waiting time"
     ],
     "answer": "With the question of what the lead time depends on",
     "why": "First you need to see what the lead time consists of. A target per crew or the fastest project as a norm does not say where the time goes, and complaints only show that it takes long."
    }
   ],
   "parts": [
    {
     "id": "top",
     "title": "A result at the top",
     "teach": [
      "A result is what you ultimately want to see move, such as the lead time of a new connection: the time from the customer’s request to a working connection. Such a result is big and you cannot act on it directly. “Work faster” tells the crew nothing.\n\nA driver tree makes the result smaller. You put it at the top and ask what sits underneath."
     ],
     "why": [
      "A big result has many causes mixed together. By putting it at the top and pulling it apart step by step, you see which cause you can act on."
     ],
     "simpler": [
      "Think of a shopping basket with a surprisingly high bill. “It is too expensive” does not help. Only when you empty the basket and look at each product do you see where the money goes."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "depends",
     "title": "What does this depend on?",
     "teach": [
      "The question that builds the tree is always the same: “what does this depend on?” For the lead time of a connection there are three answers: the preparation, waiting for a crew and the execution. Each answer is a driver: something the result above it depends on. Each driver is a branch of the tree.\n\nThen you ask the same question for each branch, until you reach something someone can act on.",
      "A good branch meets two requirements. The branches under one point do not overlap, so nobody counts the same time twice. And together they tell the whole story: if a piece is missing, the tree is not complete. When in doubt, write the branches on separate notes and shuffle them."
     ],
     "why": [
      "Asking the same question again and again is enough to build a tree. Each answer becomes a branch, and you do not need to be able to calculate anything.",
      "Overlap makes two teams claim the same time, and a gap means you miss a cause. A tree that is wrong points in the wrong direction."
     ],
     "simpler": [
      "Think of a child who keeps asking “why?”. Each answer leads to a new question. The tree does the same, but with “what does this depend on?”, until you reach something someone can act on.",
      "Think of cutting a cake. Two pieces may not lie on top of each other and together they must be the whole cake. Otherwise there is a fight over a piece, or a piece is missing."
     ],
     "ask": [
      "r1",
      "c1",
      "c2"
     ]
    },
    {
     "id": "read",
     "title": "Reading a tree",
     "model": {
      "id": "perf.kpis.drivers.read",
      "after": "example"
     },
     "teach": [
      "Read a tree from top to bottom with the question “what does this depend on?”, and from bottom to top with “what changes at the top if this gets better?”. The lowest branches are the places where a team can do something. Next you give such a branch an owner and a number per week. Here the point is the shape."
     ],
     "why": [
      "Top to bottom finds the cause, bottom to top shows what an improvement yields. Together they point at where you can start."
     ],
     "simpler": [
      "Think of a route map with the destination at the top. From top to bottom you see which roads lead there, from bottom to top you see which destination a road reaches."
     ],
     "example": {
      "kind": "worked",
      "text": "A grid operator sees that new connections take too long. At the top is the lead time of a new connection. Below it are three branches: preparation, waiting for a crew and execution.\n\nPreparation splits into intake and design and permits. Waiting for a crew splits into too few crews and jobs that are not ready to start. Execution splits into the job itself and fitting the meter.\n\nRead the tree from the bottom up: if more jobs are ready to start, they need to be rescheduled less often. Then waiting for a crew drops and with it the lead time. Whether this is the biggest branch only data can show. That comes at the next level."
     },
     "ask": [
      "r2",
      "r3"
     ]
    }
   ],
   "said": "What you hear in projects: “What does this actually depend on? Let us write it down.”",
   "recall": [
    {
     "q": "Customers wait a long time for a connection. You make a driver tree: one box at the top and below it, branch by branch, what it depends on. What do you put at the top?",
     "options": [
      "The crew that can do the most about the waiting",
      "The result you want to move, such as lead time",
      "The cause you want to tackle first in the field",
      "The target for next year, as one number"
     ],
     "answer": "The result you want to move, such as lead time",
     "why": "The tree starts with what you ultimately want to see move. A crew and a cause belong lower down, and the target is a number for the result, not the result itself."
    },
    {
     "q": "In a tree for the lead time, under “waiting for a crew” sit the branches “too few crews” and “jobs that are not ready to start”. Which question led to these branches?",
     "options": [
      "Who owns waiting for a crew?",
      "How big is waiting for a crew in weeks?",
      "What does waiting for a crew depend on?",
      "What does waiting for a crew cost per year?"
     ],
     "answer": "What does waiting for a crew depend on?",
     "why": "Each branch is an answer to “what does this depend on?”. Owner, size and cost are good follow-up questions, but they do not produce new branches."
    },
    {
     "q": "A tree splits the time for a connection into parts. Under “preparation” are the branches “intake” and “design and permits”. A colleague adds “apply for permits” as a third branch next to them. What is wrong?",
     "hint": "Check under which branch a permit application already falls.",
     "options": [
      "The tree gets too deep to fit on a single page any more",
      "There is no number on the branch, so you cannot test it with data",
      "The branches overlap, so the same time is counted twice",
      "An owner is missing, so nobody can steer the branch"
     ],
     "answer": "The branches overlap, so the same time is counted twice",
     "why": "Permits are already part of “design and permits”, so the time counts twice. Number and owner come later, and depth is not the problem here."
    },
    {
     "kind": "best",
     "q": "You draw a tree: lead time at the top, below it the things it depends on. A team leader asks why: “We just want to work faster.” What is your best answer?",
     "options": [
      "It shows which branch takes the most time and where speed pays off",
      "It shows that the teams together carry a part of the result",
      "It lets me set a target per crew that fits their work",
      "It saves calculating, because the picture says enough"
     ],
     "answer": "It shows which branch takes the most time and where speed pays off",
     "close": "It lets me set a target per crew that fits their work",
     "why": "The tree shows where working faster has an effect, and that speaks to the team leader. Targets per crew are a good follow-up, but come after the tree. That teams carry the result together is true but does not say where to start, and a picture does not replace calculating."
    }
   ],
   "practice": [
    {
     "q": "Each result depends on other things: its drivers. Which driver goes with which result?",
     "kind": "match",
     "pairs": [
      [
       "Lead time of a connection",
       "Time for design and permits"
      ],
      [
       "Cost per good part",
       "Material cost per part"
      ],
      [
       "Duration of a power outage",
       "Travel time of the outage engineer"
      ],
      [
       "Delivery reliability",
       "Material in stock when the order starts"
      ]
     ],
     "why": "Each driver is a part the result above it depends on: design and permits help set the lead time, material cost the cost per good part, travel time the outage duration and stock the delivery."
    },
    {
     "q": "You want to split a result into a tree of things it depends on, a driver tree. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Choose the result and put it at the top",
      "Ask what it depends on",
      "Write the answers as branches below it",
      "Ask the same question for each branch"
     ],
     "why": "You start with the result and then keep asking the same question, branch by branch. Whoever invents branches first builds a tree without a top."
    },
    {
     "q": "In a tree you split a result into branches: the things it depends on. What must the branches under the same box meet? Choose all correct answers.",
     "kind": "all",
     "options": [
      "The branches are about the same size",
      "They do not overlap",
      "There are at most three branches under a point",
      "Together they tell the whole story"
     ],
     "answers": [
      "They do not overlap",
      "Together they tell the whole story"
     ],
     "why": "Without overlap nobody counts the same time twice, and without a gap no cause is missing. Branches may differ a lot in size, and how many sit under a point depends on what the result depends on."
    }
   ],
   "situation": {
    "scene": "You are at a grid operator. The director says: “Connections take too long, make it faster.” A crew leader replies: “We already work as hard as we can.”",
    "ask": "How do you help both to see where the time goes?",
    "model": "I draw a tree with them on the whiteboard. At the top the lead time of a new connection. Then I ask: what does this depend on? That gives three branches: preparation, waiting for a crew and execution. We ask it again for each branch. Then we look together at where most of the time sits, and that is not automatically with the crew.",
    "rubric": [
     "Puts the result at the top and asks what it depends on",
     "Builds branches that do not overlap and cover the whole",
     "Shows that it does not automatically lie with the crew"
    ],
    "pushback": {
     "lines": [
      "“Nice picture, but we knew that already. What do we gain from this?”",
      "“Soon someone will say my branch takes too long, when I can do nothing about it.”"
     ],
     "model": "“The tree does not yet show what the biggest piece is, we do that next with numbers. For now it makes sure we talk about the same pieces. And the tree does not point at someone to blame: it shows where time sits, so we can look together at what you need.”",
     "rubric": [
      "Acknowledges the picture is not yet a solution",
      "Explains that the tree first gives a shared picture",
      "Makes clear this is not about blame"
     ]
    }
   },
   "sayIt": "Explain to a team leader in 60 seconds what a driver tree is and why you start at the top with a result.",
   "terms": [
    {
     "term": "Driver tree",
     "def": "A picture with a result at the top and below it, step by step, what it depends on."
    },
    {
     "term": "Driver",
     "def": "Something the result above it depends on; each driver is a branch of the tree."
    },
    {
     "term": "Branch",
     "def": "A part of the tree below a point; branches under one point do not overlap and together tell the whole story."
    }
   ]
  },
  {
   "id": "perf.kpis.tree",
   "gist": "A KPI tree splits a goal into drivers, until you reach numbers a team can steer by every week.",
   "title": "From strategy to a team’s numbers",
   "pre": [
    {
     "q": "A grid operator’s board goal is “shorter lead times for new connections” (lead time: the calendar time from the customer’s request to a working connection). A field crew asks what that means for them. What is the most useful answer?",
     "options": [
      "Do the jobs faster, so the whole chain speeds up",
      "The board goal, repeated clearly at team meetings",
      "The numbers in their own work that drive lead time",
      "A link to the annual report, where the goal is explained"
     ],
     "answer": "The numbers in their own work that drive lead time",
     "why": "A team can only move what is in its own work. A board goal repeated louder doesn’t tell anyone what to do on Monday."
    }
   ],
   "parts": [
    {
     "id": "kinds",
     "title": "Math tree or logic tree",
     "model": {
      "id": "perf.kpis.tree.kinds",
      "after": 1
     },
     "teach": [
      "A driver tree is also called a KPI tree. Now you build it down to numbers a team can move every week.\n\nThere are two kinds. A math tree adds or multiplies exactly, so the branches recompute the top. A logic tree only lists the main drivers, without a formula, like “customer satisfaction depends on speed, quality and contact”.",
      "Use a formula where it is how the result is made. If the steps of a new connection run one after another, lead time is their sum.\n\nFor customer satisfaction you know no such formula. A logic tree is then the more honest one."
     ],
     "why": [
      "The kind of tree decides what you may read from it. With a formula you know how far the top number moves with the branches.",
      "A formula that does not match how the work runs looks precise and still sends you the wrong way."
     ],
     "simpler": [
      "Think of a till receipt and a good party. You can add up the receipt line by line. Why the party was fun you can list, but you cannot calculate it.",
      "Think of your trip to work: cycling, train and walking, one after another. Add up the three times and you know how long you are on the road."
     ],
     "ask": [
      "r1",
      "c3"
     ]
    },
    {
     "id": "factors",
     "title": "Branches that multiply",
     "teach": [
      "At a parts manufacturer, the weekly good output of a press line = available hours × share of those hours running × parts per running hour × share of good parts.\n\nThe whole tree fits on one page: good output at the top, the four factors below. The last three resemble the three parts of OEE, a measure of how well a machine uses its planned time. More on that in Capacity and flow (OEE and the six big losses).",
      "The result of a multiplication is called a product. In it, what counts is the relative change of a factor: how big the step is compared with where it stands now.\n\nGains build on each other. Set the top at 100 and let the four branches rise 10% one by one: 100 becomes 110, then 121, then just over 133, then just over 146. Together about 46%, not 40%.\n\nThe question to ask: “If this branch improves 10%, what happens at the top?”"
     ],
     "why": [
      "With the four factors listed you see that a bad week can come from different corners, each needing its own fix.",
      "Each factor works on the product of the others. So the same step weighs more on a factor that stands low."
     ],
     "simpler": [
      "Think of a shop: takings depend on how many people walk in, how many buy something and what they spend. If one of these drops, the takings drop with it.",
      "Think of piggy banks. A coin added to a nearly empty one is a big jump. The same coin in a full one you hardly notice."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "owner",
     "title": "An owner for each branch",
     "teach": [
      "In the press-line tree each branch has a natural owner. Available hours, owner: planning. Running share, owner: maintenance. Rate, owner: engineering. Good share, owner: quality.\n\nA branch without an owner is on paper, but nobody works on it.",
      "A team gets a number from its own branch, not a slice of the number at the top. “Cut lead time by 20%” given to every team is a slogan. “Raise jobs started on the planned day from 70% to 85%” is a team number.\n\nTranslating goals from level to level is called cascading; you learn it in the lesson From plant goal to team goal in the module Goals and targets."
     ],
     "why": [
      "A name on the branch says who looks at it this week. Without that name the tree stays a picture for a slide.",
      "A crew influences only a piece of the big result. On its own piece it can see whether its work helps."
     ],
     "simpler": [
      "Think of a chore list on the fridge. With no name next to the bin, everyone assumes someone else will put it out, and it stays where it is.",
      "Think of a football team. “Win the league” tells the goalkeeper little about his training. “Let in fewer balls” is something of his own."
     ],
     "pictures": [
      {
       "id": "perf.kpis.tree.press",
       "alt": "A math tree: weekly good output of a press line, with four factors below and under each factor its owner."
      }
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "stop",
     "title": "Test it, then stop",
     "teach": [
      "Check the tree with data before you trust it. Ask two questions.\n\nWhat makes the top swing? Look for the branch that moves with the top; a branch that hardly varies does not explain the swings.\n\nWhere is most to gain? Look for the branch that is furthest from a realistic level. That can also be a branch that has been equally low for months. Split that one further.\n\nA tree drawn once for a slide and never checked steers nothing.",
      "Stop splitting where a team can act on the number every week. Going deeper adds boxes that nobody uses.\n\nPractitioners disagree about the exact depth; the practical test is whether someone can do something with it this week."
     ],
     "why": [
      "A drawn tree is a guess. With numbers for each branch you see what the result really depends on.",
      "The tree connects the result to the work. Once that link is there, drawing further costs time and adds nothing."
     ],
     "simpler": [
      "Think of a high electricity bill. You do not only look at what uses more one month than another. An old fridge that gulps the same amount every month can also be where there is most to gain.",
      "Think of directions. Street and house number help. Adding which paving stone to step on gets nobody there any sooner."
     ],
     "example": {
      "kind": "worked",
      "text": "A grid operator wants to shorten the time from a customer’s request to a working connection for small users, such as homes and small shops. The average is 26 weeks. The steps run one after another, and the data shows how long each step takes on average: intake 3 weeks, design and permits 9 weeks, waiting for a crew 10 weeks, execution 1 week, meter placement 3 weeks.\n\nStep 1: because the steps run one after another, lead time is their sum: 3 + 9 + 10 + 1 + 3 = 26 weeks. That is a math tree.\n\nStep 2: find the big branches in those 26 weeks: waiting for a crew (10) and design and permits (9). Execution (1) has little to win.\n\nStep 3: break “waiting for a crew” down further: is it crew capacity, or jobs bounced back because they weren’t ready? Give each step one owner and one weekly team number, such as the share of jobs that pass the readiness check, a check that design, permit and materials are in place before a crew is booked.",
      "split": "Step 2: find the big"
     },
     "ask": [
      "r2",
      "c1",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Which branch of the tree are we actually moving with this?”",
   "recall": [
    {
     "q": "Weekly good output of a line = available hours × share of those hours running × parts per running hour × share of good parts. Today the line has 80 available hours, runs 75% of them, makes 200 parts per running hour, and 95% of parts are good. A colleague says: “Raising the good share from 95% to 99% and raising the running share from 75% to 79% are both 4 points, so they are worth the same.” What do you say?",
     "options": [
      "Right: in a product every extra point adds the same, whichever factor it is",
      "No: the good share gains more, as a good part is worth more than an hour",
      "No: the factor that comes first in the formula always counts the most",
      "No: running share gains more, since 4 on 75 is a bigger step than 4 on 95"
     ],
     "answer": "No: running share gains more, since 4 on 75 is a bigger step than 4 on 95",
     "lintOk": "pinned text of old-calc-rewrites.md: the absolute words are the misconceptions themselves",
     "why": "In a product, what counts is the relative change of a factor. Four points on a base of 75 is a bigger step than four points on a base of 95, so the running share gains more. The order of the factors in the formula does not matter."
    },
    {
     "q": "A connection’s lead time is the sum of five steps that run one after another: intake 3, design and permits 9, waiting for a crew 10, execution 1 and meter placement 3 weeks. Waiting for a crew is cut in half and nothing else changes. What happens to the lead time?",
     "options": [
      "It falls by exactly what waiting for a crew loses: half of that step",
      "It halves, because waiting for a crew is the biggest step",
      "It falls by half of the total lead time, so it ends at 13 weeks",
      "It does not change until the other four steps have improved as well"
     ],
     "answer": "It falls by exactly what waiting for a crew loses: half of that step",
     "why": "In a sum tree the top moves by exactly what one branch gains or loses. Half of ten weeks comes off the total, no more and no less. It does not halve, because the other four steps stay as they are."
    },
    {
     "q": "You break a big goal down into ever smaller figures, which together form a KPI tree. When have you gone deep enough?",
     "options": [
      "After exactly three levels, whatever the goal is",
      "When you reach a number a team can act on every week",
      "When the whole tree still fits on one slide",
      "When every department has a branch of its own"
     ],
     "answer": "When you reach a number a team can act on every week",
     "why": "A goal like “lower costs” is too big for a team. You split it until you reach something the team can act on this week, such as wasted material per shift. If you go further, you get numbers nobody does anything with."
    },
    {
     "q": "Management wants a connection to be ready 20% faster, from request to delivery. One field crew gets exactly that as its target. Why does that not work well?",
     "options": [
      "20% is too low to make a field crew change the way it works",
      "The crew has influence on just a small part of that time",
      "Lead time can’t be measured reliably for a single field crew",
      "Field crews should not get targets of their own; the region does"
     ],
     "answer": "The crew has influence on just a small part of that time",
     "why": "The crew digs and connects, but has no say over the request or the permit. If things go wrong there, it misses its target however well it works. Better give it a number from its own work, such as jobs started on the planned day."
    }
   ],
   "practice": [
    {
     "q": "A team wants numbers about its own work, not just a piece of the company goal. Which numbers are those? Choose all that apply.",
     "kind": "all",
     "options": [
      "Plant costs down 5%, on the team board",
      "Minutes of unplanned stops per shift on the team’s own line",
      "Lead time down 20%, for work preparation",
      "Share of jobs with permit and materials ready before planning",
      "Company profit growth as the number for the crews"
     ],
     "answers": [
      "Minutes of unplanned stops per shift on the team’s own line",
      "Share of jobs with permit and materials ready before planning"
     ],
     "why": "Stops on its own line and getting its own jobs ready are things a team can move. The plant’s costs, lead time and profit are just the company goal cut into pieces."
    },
    {
     "q": "Good output = hours × running share × rate × good share. For eight weeks there were 80 hours. The line ran 58 to 76% of them, at 200 parts per running hour, and 97 or 98% were good. Where do you look for the bad weeks?",
     "options": [
      "At the hours, since nothing comes off the line without them",
      "At the running share, since the weeks differ on that one",
      "At the rate, since running faster makes up for a bad week",
      "At the good share, since bad parts are wasted time"
     ],
     "answer": "At the running share, since the weeks differ on that one",
     "why": "The other three hardly move, so they do not make a week good or bad. They still matter: a steady branch that stands low can be a good place to look for gains. That is a different question."
    },
    {
     "q": "You have drawn a tree with a result at the top and the first branches below. Put the next steps in the right order.",
     "kind": "order",
     "items": [
      "Collect the figures of the past weeks for each branch",
      "Find the branch furthest behind what is achievable",
      "Split that branch further",
      "Give the lowest branch an owner and a weekly number"
     ],
     "why": "Without figures you do not know which branch is behind, and only after splitting do you know which lowest branch gets an owner."
    },
    {
     "q": "A warehouse draws two trees: one on monthly costs (wages, rent, transport) and one on why experienced people leave. In a math tree you add or multiply the branches into the number above; in a logic tree the branches are reasons. Which fits where?",
     "options": [
      "A math tree for both, so you know how much the branches weigh",
      "A logic tree for both, since a formula can turn out to be wrong",
      "Costs: a math tree, as the items add up. Leaving: a logic tree",
      "Costs: a logic tree, as the items differ. Leaving: a math tree"
     ],
     "answer": "Costs: a math tree, as the items add up. Leaving: a logic tree",
     "why": "Wages, rent and transport together really are the costs. For leaving you can name reasons, but no sum turns those reasons into a number. A math tree would look more precise there than it is."
    }
   ],
   "situation": {
    "scene": "At a parts manufacturer the strategy slide says “profitable growth”. In your first week, a production team leader tells you: “I have no idea what we contribute to that. We just make parts.”",
    "ask": "How do you help him see his team’s numbers?",
    "model": "I’d draw a simple tree with him on a whiteboard. Profit depends on, among other things, cost per good part. That depends on output per hour and scrap, the parts thrown away because they are out of spec. On his cell, scrap and unplanned stops are what his team moves. So his team’s numbers could be scrap in % per week and minutes of unplanned stop per shift. Then I’d check with last month’s data which of the two has the bigger gap.",
    "rubric": [
     "Builds the link from the strategy to his team step by step",
     "Ends with one or two numbers his team can move",
     "Checks with data which branch matters most"
    ],
    "pushback": {
     "lines": [
      "Nice drawing, but cost per part is set by purchasing and overhead. My scrap is peanuts in that picture.",
      "And if I put scrap on the board, management will just use it to blame my team."
     ],
     "model": "Fair: purchasing and overhead, the shared costs like offices and management, are big branches, and they’re not yours. Scrap may be small in the total, but it’s the branch you control. Let’s check with last month’s data what scrap actually cost. If it’s too small to matter, we pick unplanned stops instead. And the board is for your team’s own review first; we agree that with your manager.",
     "rubric": [
      "Acknowledges that other branches are bigger and not his",
      "Restates why his team should steer by what it controls",
      "Proposes checking the cost with data and agreeing how the board is used"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how a KPI tree links a company goal to the numbers of one team.",
   "terms": [
    {
     "term": "Math tree",
     "def": "A KPI tree whose branches add up or multiply exactly to the top number."
    },
    {
     "term": "Logic tree",
     "def": "A KPI tree that lists the main drivers without an exact formula."
    },
    {
     "term": "Team number",
     "def": "A number from a team’s own branch that it can act on every week."
    }
   ]
  },
  {
   "id": "perf.kpis.shape",
   "gist": "Decide per branch on formula and depth: deep where the gap is big and unclear, shallow where nobody can measure or act.",
   "title": "Choosing the type and depth of a tree",
   "pre": [
    {
     "q": "A parts manufacturer wants to split “customer satisfaction with deliveries” into a tree. A colleague proposes a formula: satisfaction = on-time share × quality share × price rating. What is the best reaction?",
     "options": [
      "Fine: a formula makes the tree exact, and management can redo the sum",
      "Add more factors to the formula until it matches the monthly survey scores",
      "Check whether satisfaction arises that way; if not, list possible causes",
      "Drop the tree: satisfaction is a feeling and cannot be split into drivers"
     ],
     "answer": "Check whether satisfaction arises that way; if not, list possible causes",
     "why": "A formula is only honest when the result really is made that way. Nobody knows that satisfaction multiplies, so a logic tree with the main drivers says what you know and no more."
    }
   ],
   "parts": [
    {
     "id": "fit",
     "title": "When a formula fits",
     "teach": [
      "A math tree adds or multiplies exactly to the top; a logic tree lists the main drivers without a formula. A math tree is only honest when three things hold: the units fit (like is added to like, factors multiply to the unit at the top), the branches do not overlap, and the result really is made that way. The lead time of a connection is the sum of steps one after another. The good output of a line is hours times running share times rate times good share.",
      "When one of the three fails, a formula gives false precision. “Customer satisfaction = on-time share × quality share × price rating” looks exact, but nobody knows that satisfaction works like a product. Steps that run in parallel do not add up to the lead time either: only the longest one counts. A logic tree says “satisfaction depends on speed, quality and contact” and stays honest. Mixing is fine: a formula for the part that a process makes, labels for the part that depends on people."
     ],
     "why": [
      "A formula suggests that a change in a branch moves the top by exactly that much. If that is not true, the board plans on an effect that never comes.",
      "A logic tree is less precise, but it cannot mislead you about how much a branch is worth."
     ],
     "simpler": [
      "Think of a recipe and a dinner party. In a recipe the amounts add up exactly, and you can calculate the cost. Whether the evening is a success depends on the food, the mood and the company, but not by a formula.",
      "Think of cooking with potatoes and sauce on the stove at the same time. You eat when the slowest pan is done. Add the two cooking times together and you get a figure that looks exact and is still wrong."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "push",
     "title": "Branches that push each other",
     "teach": [
      "In a math tree the branches look independent: raise each of four factors by 10 percent and the top rises by about 46 percent, (1.1 × 1.1 × 1.1 × 1.1 is about 1.46). In practice branches often push each other. Running a press faster raises the rate per running hour, but may lower the share of good parts. Planning more jobs for each crew raises its use, but also the share of jobs that are not ready to start.",
      "When you see this interaction between branches, do three things. Mark the pair on the tree. Put a guard next to the push number, as with paired indicators, two numbers that guard each other, such as output with quality. And test with data: compare the weeks with a higher rate with their good share. Do not promise senior management the multiplied gain. Say “at most this, and probably less”."
     ],
     "why": [
      "The multiplication only holds when the other factors stay where they are. When they shift as well, the gain at the top is smaller, or it is gone.",
      "A guard next to the push number shows the side effect in the same meeting, not a quarter later."
     ],
     "simpler": [
      "Think of mopping a floor. Going faster gets the floor wet sooner, but streaks stay behind. A tree that counts only the speed forgets the streaks.",
      "Think of turning up the oven so you can eat sooner. You also look through the little window to see that the crust is not burning. That way you see at once what the hurry costs, not only at the table."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "depth",
     "title": "How deep, per branch",
     "teach": [
      "A common rule: stop where a team can act every week. The depth of a tree is then rarely the same everywhere. Go deeper where a branch is big and its cause unclear. Stay shallow where it is small, or where you already know what to do. Take the duration of a power outage: detecting the fault, travel, finding the cause, repair and switching back. If data show that finding the cause is biggest, split only that branch: information from the control room, remote diagnosis and the crew on site.",
      "Every level costs something: a number that someone must measure every week, and an owner. A level with no data and no owner is a guess drawn as a box. Too shallow gives a slogan nobody can act on, too deep gives forty numbers nobody reads. A check per branch: if I split this, would anyone do something different? If not, stop."
     ],
     "why": [
      "Depth is where the effort goes. Putting it under the biggest branch with the least clarity gives the most for the same work.",
      "A tree that is the same depth everywhere has deep levels where nothing is to be won and a shallow level where the money is."
     ],
     "simpler": [
      "Think of a map. For the stretch you do not know you zoom in on the street plan, and for the motorway you look at the whole country. A map zoomed in everywhere would be too big to read.",
      "Think of plants in your home. Every extra plant needs water and someone who remembers it. Put in too many and you forget half of them. So only add one when somebody is really going to look after it."
     ],
     "pictures": [
      {
       "id": "perf.kpis.shape.depth",
       "alt": "Driver tree for the duration of a power outage: five branches, only finding the cause split further, into control room information, remote diagnosis and the crew on site."
      }
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "audience",
     "title": "One tree, several depths",
     "teach": [
      "One tree is read at different depths. The director sees the top two levels and the red branches, the plant manager three levels. A crew sees only its own branches, with three to seven numbers, because a team steers by only a few at a time. Show each reader the part that fits his decision. A shared branch, such as waiting for a crew, depends on both planning and the field crews. Give one of them the owner role and the other a supporting number, or nobody owns the branch.",
      "The balanced scorecard looks at a business unit from four views (financial, customer, internal processes, learning and growth) and does a different job: it checks whether the board as a whole is in balance. The scorecard says something is off, the tree says where to look. So use the scorecard for the overview and draw a tree under a number that turns red. The trap is a scorecard that holds the numbers of every tree: it is then no longer an overview."
     ],
     "why": [
      "A reader who gets more depth than his decision needs stops reading. A reader who gets less cannot act.",
      "A branch with two half owners has no owner. One owner and one supporting number keeps the question clear."
     ],
     "simpler": [
      "Think of the flight information at an airport. The big board shows all departures, the gate shows only your flight. It is the same information at a different depth for each reader.",
      "Think of a car and a garage. A light on the dashboard says something is wrong. What is wrong, the mechanic looks for under the bonnet. Put every part on the dashboard and nobody can read it any more."
     ],
     "example": {
      "kind": "faded",
      "text": "The management team of a grid operator wants shorter outages. You draw a tree: duration = detecting the fault + travel + finding the cause + repair + switching back, a sum because the steps follow each other. Last year’s average is 96 minutes: 6, 24, 41, 19 and 6. The director wants every box measured weekly, down to five levels. The planning manager says travel is “just traffic”.",
      "ask": "What do you propose about the type of tree and the depth?",
      "reveal": "Keep the math tree at the top, because the steps really follow each other. Check that finding the cause and repair do not overlap.\n\nGo deeper only under finding the cause, the biggest step at 41 minutes. There no formula is known, so make it a logic tree: information from the control room, remote diagnosis and the crew on site. Travel gets one more level at most, such as dispatch time, which a team can move. Detecting and switching back stay as they are.\n\nShow the director the top two levels and the red branch, and the crews their own branches. Put a guard next to a faster diagnosis, such as the share of repairs done right the first time."
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “Can we not put a formula on every box? Then it is exact.”",
   "recall": [
    {
     "q": "A math tree works out the number at the top with a formula. A logic tree only lists possible causes under each other. What is a good reason to choose a logic tree?",
     "hint": "Think of what a math tree needs before you can draw it.",
     "options": [
      "The result depends on several things, and nobody knows how they combine",
      "The branches are about the same size, so a formula would be too simple",
      "The tree has more than three levels and would be hard to read on one page",
      "The top number is a percentage, and formulas do not work on percentages"
     ],
     "answer": "The result depends on several things, and nobody knows how they combine",
     "why": "A math tree needs a formula that is really how the result is made. Without it a logic tree is more honest. Size, depth and the kind of top number do not decide it."
    },
    {
     "q": "Good output = running hours × parts per running hour × good share. A press line starts running 10 percent faster and the share of good parts drops. A colleague says: “So good output goes up 10 percent.” What do you say?",
     "options": [
      "Yes: in such a formula a gain in one factor carries through to the result",
      "It is exact, as long as the rate is measured weekly on the line",
      "The rate does not belong in the formula, because it hurts the good share",
      "No: one gain costs the other, so check the good share in the data"
     ],
     "answer": "No: one gain costs the other, so check the good share in the data",
     "why": "The multiplication only holds when the other factors stay where they are. When one drops along with the rate, the gain is smaller. Data show how much."
    },
    {
     "q": "You split a result into a tree. One branch is small and has no data and no owner. A colleague wants to split it further. What do you do with it?",
     "options": [
      "Split it up, so the tree is complete and no branch is left unexplained",
      "Leave it at this level: going deeper makes boxes nobody can measure or own",
      "Give it to the director, because he sees the whole and can decide on it",
      "Remove the branch, because a small branch does not matter for the result"
     ],
     "answer": "Leave it at this level: going deeper makes boxes nobody can measure or own",
     "why": "Every level costs a number and an owner. A level without them is a guess. Removing the branch makes the tree incomplete, because it still belongs to the result."
    },
    {
     "kind": "best",
     "q": "A tree splits power outages into causes, and those into smaller parts. The director wants every box measured every week, down to five levels. What is your best advice?",
     "options": [
      "Do as he says: a full tree gives the best picture of where time goes",
      "Stop at three levels everywhere, so the tree stays readable for everyone",
      "Go deeper only under the biggest branch, and show him the top levels",
      "Let each team decide how deep it goes, since they know their own work"
     ],
     "answer": "Go deeper only under the biggest branch, and show him the top levels",
     "close": "Stop at three levels everywhere, so the tree stays readable for everyone",
     "why": "Depth belongs where the gap is big and the cause unclear, and each reader needs the depth that fits his decision. The same depth everywhere is too deep for some branches and too shallow for others. A full tree gives forty numbers and teams choosing alone give no shared picture."
    },
    {
     "q": "In a tree “waiting for a crew” is a branch with a number of its own. Both planning and the field crews influence it. Whom do you make the owner of the number?",
     "options": [
      "One team as owner, with the other team following a supporting number",
      "Both teams equally, so both feel responsible",
      "The director, because the branch spans two teams",
      "Nobody, because a shared branch cannot get a number that one team owns"
     ],
     "answer": "One team as owner, with the other team following a supporting number",
     "why": "A number with two half owners has no owner. One owner and a supporting number for the other team keep it clear who acts. The director cannot act weekly, and without a number nobody can steer."
    }
   ],
   "practice": [
    {
     "q": "A math tree works out the top number with a formula; a logic tree names possible causes. Which tree fits which result?",
     "kind": "match",
     "pairs": [
      [
       "Duration of an outage, as steps one after another",
       "Math tree: a sum"
      ],
      [
       "Good output of a line from hours, running share, rate and good share",
       "Math tree: a product"
      ],
      [
       "Customer satisfaction with deliveries",
       "Logic tree: speed, quality and contact"
      ],
      [
       "Willingness of crews to report near misses",
       "Logic tree: trust, ease and feedback"
      ]
     ],
     "why": "The first two are made by a process with a formula that holds. For satisfaction and willingness to report no formula is known, so you list the main drivers and say no more than you know."
    },
    {
     "q": "A tree works out the number at the top with a formula. Sometimes that looks exact, but the sum does not match the work. How can you tell? Pick all that apply.",
     "kind": "all",
     "options": [
      "The units of the branches do not fit the formula",
      "Steps that run in parallel are added up as if in a row",
      "The top number is a percentage, such as an on-time share",
      "Two branches both count the same hours"
     ],
     "answers": [
      "The units of the branches do not fit the formula",
      "Steps that run in parallel are added up as if in a row",
      "Two branches both count the same hours"
     ],
     "why": "Units that do not fit, parallel steps that are added up and double counting each make the formula say something the process does not do. A percentage at the top is no problem."
    },
    {
     "q": "You split a result into a tree and do not want to go equally deep everywhere. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Draw the first level and put the data on it",
      "Find in that data the branch that lags most and is least clear",
      "Split that branch until a team can act on it",
      "Leave the small branches as they are and check that the new, deeper boxes also have data and an owner"
     ],
     "why": "The data decide where to go deeper, so they come first. Only then do you split, and only under the branch that needs it. Last you check that every level can be measured and owned."
    }
   ],
   "situation": {
    "scene": "You are at a parts manufacturer. The plant manager shows a tree of five levels with a formula on every box, for “engagement of the operators and cost per part together”. He is proud: “Every box has a formula and a weekly number.”",
    "ask": "What do you say?",
    "model": "I ask where the formula is true. Cost per good part can be a math tree, because material, scrap and time really add up. Engagement is not a formula: I would make that a logic tree with a few drivers, such as skills, tools and trust, and not make up numbers for it. Then I ask for each branch which decision hangs on it, and keep the depth where the gap is big. The rest I leave shallow.",
    "rubric": [
     "Separates the part where a formula holds from the part where it does not",
     "Proposes a logic tree for the people side without made-up numbers",
     "Links depth to the size of the gap and the decision, not to completeness"
    ],
    "pushback": {
     "lines": [
      "“Without formulas it is just opinion. My board wants numbers.”",
      "“If I leave branches shallow, someone will ask why we do not measure them.”"
     ],
     "model": "“The board gets numbers too: the math tree keeps its numbers, and for the logic tree we pick the one or two measures that tell us whether the driver moves. A made-up formula looks exact but would fall apart at the first question. And a shallow branch is a choice we can explain: it is small, or we cannot measure it yet. If it grows, we go deeper.”",
     "rubric": [
      "Acknowledges that the board wants numbers and keeps them in the math tree",
      "Explains why a made-up formula is worse than a logic tree",
      "Treats shallow as an explained choice that can change"
     ]
    }
   },
   "sayIt": "Explain to a plant manager in 60 seconds when you draw a math tree and when a logic tree, and how you decide how deep to go.",
   "terms": [
    {
     "term": "False precision",
     "def": "A formula or number that looks exact but says more than the process behind it supports."
    },
    {
     "term": "Interaction between branches",
     "def": "Branches that push each other, so a gain in one lowers another; the multiplied gain at the top then does not come."
    },
    {
     "term": "Depth of a tree",
     "def": "How many levels a branch is split; it differs per branch and per reader, and goes deeper only where the gap is big and a team can act."
    },
    {
     "term": "Shared branch",
     "def": "A branch that two teams influence; it gets one owner and one supporting number for the other team."
    }
   ]
  },
  {
   "id": "perf.kpis.strategymap",
   "gist": "A strategy map turns the four views into a chain of cause-and-effect hypotheses; test the arrows, because an arrow is a guess.",
   "title": "Strategy maps and testing the links",
   "pre": [
    {
     "q": "A board draws its strategy as a map with four layers: learning, processes, customers and money, with arrows between them. The financial director wants to drop a training: “It brings in nothing.” What does the map show him?",
     "hint": "Ask yourself: if one objective succeeds, what does that do for the others?",
     "options": [
      "How much the training costs next to what it brings in",
      "Which processes must improve before the training",
      "Which employees need the training the most",
      "Through which steps the training should earn money"
     ],
     "answer": "Through which steps the training should earn money",
     "why": "The arrows run from learning to money: better trained people make fewer mistakes, the customer gets his order on time and buys more often. Whether that really happens here you still have to measure. What the training costs is in the budget. Kaplan and Norton call this a strategy map."
    }
   ],
   "parts": [
    {
     "id": "arrow",
     "title": "An arrow is a bet",
     "model": {
      "id": "perf.kpis.strategymap.arrow",
      "after": 1
     },
     "teach": [
      "In the lesson A few indicators that steer you saw the four views of the balanced scorecard. Kaplan and Norton linked them into a strategy map (a 2000 Harvard Business Review article; their book Strategy Maps, 2004): learning and growth enables better internal processes, which give customers what they value, which drives the financial results.\n\nEach arrow is a cause-and-effect hypothesis: a bet that if the box at the start improves, the box at the end follows.",
      "In 2000 Hanne Nørreklit criticised the balanced scorecard, which the map builds on. In her view many links are logical rather than proven causes, and the time lag is ignored. Our own example: “lower costs give more margin” is true because of the sum, not because of what happens on the floor. And this quarter’s training may show only a year later.\n\nKaplan and Norton themselves wrote in 1996 that a strategy consists of hypotheses about cause and effect, and that you should be able to test them."
     ],
     "why": [
      "Once you call an arrow a bet, you naturally ask when and how you will see whether it pays off.",
      "A picture with arrows persuades quickly. The critique reminds you that drawing something is not the same as showing it."
     ],
     "simpler": [
      "Think of a good resolution: if I get up earlier, I will exercise, and then I will feel fitter. It sounds logical, but whether each step really follows remains to be seen.",
      "Think of the line: spend less and you keep more. On paper that is true. Whether your machines stay in one piece when you spend less on upkeep is another question."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "test",
     "title": "Testing an arrow",
     "teach": [
      "A plant example, as a chain from cause to effect. Learning and growth: operators learn quick changeovers. Internal processes: changeovers get shorter. Customer: smaller batches and shorter lead time. Financial: more special orders with less stock. Quick changeovers let you switch more often and run smaller batches. A small batch keeps the machine busy for less time, so the next order waits less.\n\nEach box gets a measure and an owner. The Customer box says “arrow into this box: not yet tested”. The other arrows have been checked.",
      "How to put two lines side by side, with a lag you state up front, is in the lesson Does it really predict? A map has more arrows than you can test, so you choose. Start with an arrow that carries a lot of money and has little evidence.\n\nIf the effect does not move with it, the arrow is wrong, or something blocks it. Agree beforehand who then decides.\n\nThe question to ask: “Which arrow on this map have we ever checked with data?”"
     ],
     "why": [
      "With the boxes in a row you see which steps you are assuming. A mark shows which of them nobody has checked yet.",
      "A lag you pick afterwards will almost always fit somewhere. By stating it up front, you let the test be able to fail."
     ],
     "simpler": [
      "Think of a row of dominoes. You expect each one to knock over the next. If one stands too far off, the run stops there, however neat the row looks.",
      "Think of a new garden plant you give extra water. You agree with yourself when you expect growth, and then you look whether it is there."
     ],
     "pictures": [
      {
       "id": "perf.kpis.strategymap.map",
       "alt": "A strategy map in four boxes, from learning and growth to financial, with a note on the customer box that this arrow is not yet tested."
      }
     ],
     "ask": [
      "r2",
      "c1",
      "c3"
     ]
    },
    {
     "id": "clean",
     "title": "Cleaning up with the map",
     "teach": [
      "The map is also a cleaning tool. Put the current numbers on it. An orphan measure has no arrow to any strategic objective: move it to the report, or drop it. A duplicate shows up as two measures in one box measuring the same thing.",
      "For a business unit’s scorecard you often hear roughly fifteen to twenty-five measures, usually with a reference to Kaplan and Norton: a rough guide. That is for a management team. A team board needs far fewer, the few that team can move this week."
     ],
     "why": [
      "A number without an arrow says nothing about the strategy, however neatly it is tracked every month.",
      "A management team oversees the whole chain, a team mostly its own piece. That is why the numbers differ."
     ],
     "simpler": [
      "Think of packing for a trip. You hold each thing against what the trip is for. What serves nothing stays at home, and doubles come out.",
      "Think of a map of the whole country and a stroll round the block. The big map shows a lot; the walker needs only a small corner of it."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "gaps",
     "title": "Gaps and boxes of their own",
     "model": {
      "id": "perf.kpis.strategymap.gaps",
      "after": 1
     },
     "teach": [
      "Go through the map the other way round too: start from the objectives instead of the measures. An objective with no measure at all is called a gap.\n\nA gap is harder to notice than an orphan. An orphan comes up in the meeting every month. What is not measured is on no list at all.",
      "What goes wrong: a map made for the annual kick-off and never tested, and every director demanding a box of their own. Build the map from the strategy with the management team, not from the departments. A department can own a box; its other numbers stay in the report."
     ],
     "why": [
      "An objective with no number under it can sit on the map for years without anyone noticing that nothing happens.",
      "Boxes per department give you an organisation chart with arrows. Boxes per objective show what the strategy asks of whom."
     ],
     "simpler": [
      "Think of a shopping list for a recipe. If the main ingredient is missing from it, you only find out when you want to eat.",
      "Think of a wedding where every aunt wants her own course on the menu. Everyone is pleased, and the meal no longer makes sense."
     ],
     "example": {
      "kind": "faded",
      "text": "A cable plant’s management team reviews 31 measures every month. Its strategy: win short-lead-time special orders. You put the measures on a strategy map: 12 financial, 4 customer, 13 process and 2 learning. Nine have no arrow to any strategic objective, and lead time for special orders isn’t measured at all.",
      "ask": "What do you propose to the management team?",
      "reveal": "Move the nine orphans to the monthly report rather than deleting them; some are needed by finance or the law. Fill the gap: lead time for special orders, with its 90th percentile, owned by the planning manager.\n\nAdd one driver per arrow you rely on, such as changeover time on the extruder (the machine that puts the jacket on the cable) and the number of operators trained for quick changeovers. Agree to test the arrow from changeover to lead time after two quarters, with the lag stated up front."
     },
     "ask": [
      "r0",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “That arrow looks logical. Has anyone ever checked whether it’s true here?”",
   "recall": [
    {
     "q": "A strategy map draws a company’s objectives; the scorecard gives each objective a measure, a number. One objective on the map has no measure. What does that tell you?",
     "options": [
      "The objective does not count: move it to the monthly report",
      "Nothing yet: an objective needs a measure once it goes red",
      "A gap: add a measure for it and decide who owns it",
      "A map error: take the objective off until it has a measure"
     ],
     "answer": "A gap: add a measure for it and decide who owns it",
     "why": "An objective without a measure is a gap in the story: nobody sees whether it moves. Orphans are the reverse, measures without an objective."
    },
    {
     "q": "A company drew its strategy with an arrow from “more training” to “more profit”. This year both went up. “You see, the arrow is right,” says the director. What is the strongest objection?",
     "options": [
      "“Training belongs under processes on a map like that.”",
      "“Profit is not a good figure to follow a strategy.”",
      "“A map like that needs more arrows between the goals.”",
      "“The profit may have risen because of something else.”"
     ],
     "answer": "“The profit may have risen because of something else.”",
     "why": "An arrow is an expectation, not proof, and rising together can be chance or the market. Researcher Hanne Nørreklit raised this criticism of such maps. Look at what happens in between: did the trained people really make fewer mistakes?"
    },
    {
     "q": "You expected orders to be finished sooner if you changed over the busiest machine faster. After six months changeovers are a third shorter, but orders still take as long. What do you do first?",
     "options": [
      "Stop measuring the lead time of orders, because it reacts too slowly",
      "Check whether your expectation holds: batches may still be too large",
      "Measure changeover time again, because that data must be wrong",
      "Wait another year, because six months is too short for this"
     ],
     "answer": "Check whether your expectation holds: batches may still be too large",
     "why": "Faster changeovers help an order only if you also run smaller batches because of them. If batches stay large, an order waits just as long for its turn. Your expectation was an assumption. Waiting or measuring differently does not change that."
    },
    {
     "q": "Your client has a scorecard: one sheet with the figures that show whether his strategy is working. One figure on it fits none of the objectives in that strategy. What do you advise him?",
     "options": [
      "Put it with the figures about money, because it belongs there",
      "Follow it in an ordinary report and take it off this sheet",
      "First appoint someone who will keep an eye on this figure",
      "Leave it, because the link will show by itself after a year"
     ],
     "answer": "Follow it in an ordinary report and take it off this sheet",
     "why": "On this sheet you want to see quickly whether the strategy is working, and a loose figure distracts from that. It may be useful for the daily work, so don’t throw it away. If you appoint someone for it, it still belongs to nothing. Such a figure is called an orphan measure."
    }
   ],
   "practice": [
    {
     "q": "Which of these links are true because of the sum itself, so that you need not test them on the floor as causes? Choose all that apply.",
     "kind": "all",
     "options": [
      "More trained operators give less scrap",
      "More hours at the same hourly wage give higher wage costs",
      "A shorter lead time brings more special orders",
      "More units sold at the same price give more revenue",
      "Faster response to outages gives happier customers"
     ],
     "answers": [
      "More hours at the same hourly wage give higher wage costs",
      "More units sold at the same price give more revenue"
     ],
     "why": "Wage costs and revenue follow from how they are calculated. Whether training, speed or response time have the hoped-for effect depends on people and circumstances, and has to be tested."
    },
    {
     "q": "A strategy map has an arrow: shorter changeovers lead to shorter lead time, after about two months. You check in the numbers whether that holds. Which conclusion goes with each picture?",
     "kind": "match",
     "pairs": [
      [
       "Changeover time falls, lead time follows after two months",
       "The arrow gains support"
      ],
      [
       "Changeover time falls, lead time stays put for a long time",
       "Look for what blocks the effect"
      ],
      [
       "Changeover time stays as it was",
       "The arrow has not been put to the test"
      ],
      [
       "Lead time was already falling before changeover time",
       "Something else explains that fall"
      ]
     ],
     "why": "A test needs a change at the start of the arrow first, and then an effect in the expected order. If lead time was already falling, the changeover time cannot have caused that fall."
    },
    {
     "q": "A strategy map draws objectives as boxes, with arrows from cause to effect. The HR director demands a box of their own with “number of appraisal talks held”. No other objective depends on it. What is your best reply?",
     "kind": "best",
     "options": [
      "Add the box, so that HR too recognises itself in the strategy and stays involved",
      "Explain that HR is not a view and send the number to the report",
      "Ask which strategic objective HR supports and choose a measure for that",
      "Put the box under learning and growth, without arrows, until a link shows"
     ],
     "answer": "Ask which strategic objective HR supports and choose a measure for that",
     "close": "Explain that HR is not a view and send the number to the report",
     "why": "Asking about the objective gives HR a place if there is one, with a number that says something. Only pointing to the report is right for this number, but leaves aside what HR does contribute, and is best only if no objective turns up."
    },
    {
     "q": "On a strategy map each arrow is an expected link between two objectives. The management team of a metal company can check one arrow with numbers in the next six months. Which one do you propose?",
     "options": [
      "Lower purchase price to more margin: the figures are ready to use",
      "Shorter delivery time to more orders: confirmed twice last year",
      "Training to less scrap: a large budget, and nobody has checked it",
      "New canteen to lower staff turnover: a small sum, not checked yet"
     ],
     "answer": "Training to less scrap: a large budget, and nobody has checked it",
     "why": "A lot of money hangs on this arrow and there is no evidence for it. The margin follows from the sum, the delivery time is already confirmed, and little is at stake with the canteen."
    }
   ],
   "situation": {
    "scene": "The new managing director of a metal parts group wants a strategy map for the board within two weeks, “with every department on it”. The management team now reviews 38 measures, and nobody can say which ones the new strategy depends on.",
    "ask": "How do you approach the two weeks?",
    "model": "I’d propose two short workshops with the management team. In the first we agree the three or four strategic objectives and draw the arrows between them. In the second we put the 38 measures on the map, mark orphans and gaps, and aim for about twenty. On the board slide we mark which arrows are tested and which are still bets, and we plan to check the two main arrows every quarter.",
    "rubric": [
     "Builds the map from the strategy with the management team, not from the departments",
     "Uses the map to find orphans and gaps in the current measures",
     "Marks arrows as hypotheses and plans to test them"
    ],
    "pushback": {
     "lines": [
      "Every director needs to see his department on the map, or I’ll have a revolt on my hands.",
      "Testing arrows sounds academic. The board just wants a clear picture."
     ],
     "model": "Each director will own boxes on the map; his department’s other numbers stay in the monthly report, so nothing disappears. And the board gets a clear picture, with two arrows marked as the ones we test each quarter. That’s what makes it a strategy and not a poster. Shall I prepare the first workshop for Tuesday?",
     "rubric": [
      "Acknowledges the directors’ need to be visible",
      "Restates why marking and testing the arrows matters",
      "Proposes a concrete next step with a date"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what a strategy map is and why each arrow on it is a hypothesis.",
   "terms": [
    {
     "term": "Strategy map",
     "def": "Kaplan and Norton’s one-page chain of objectives across the four views, from learning and growth to financial results."
    },
    {
     "term": "Cause-and-effect hypothesis",
     "def": "The bet behind an arrow on a strategy map: if the first objective improves, the next one follows."
    },
    {
     "term": "Orphan measure",
     "def": "A measure with no arrow to any strategic objective; it belongs in a report, not on the scorecard."
    },
    {
     "term": "Gap",
     "def": "An objective on the strategy map with no measure at all."
    }
   ]
  },
  {
   "id": "perf.kpis.meaning",
   "gist": "Two honest people can measure the same week and get different numbers; a definition with four questions prevents that.",
   "title": "A number without a definition is an opinion",
   "pre": [
    {
     "q": "Two planners at a grid operator report the share of outages restored within four hours for the same week: one says 92%, the other 81%. Both pull the data from the same system at the same moment and calculate correctly. What is the most likely reason?",
     "options": [
      "Each has a different rule for when the clock stops",
      "One of them worked with data that had not been updated",
      "Chance: such a percentage varies from week to week",
      "The week was unusual, so both numbers are uncertain"
     ],
     "answer": "Each has a different rule for when the clock stops",
     "why": "With the same data and correct sums, the difference lies in the rule: what counts, and when the clock starts and stops. Chance or an unusual week does not explain a steady gap between two people with the same data."
    }
   ],
   "parts": [
    {
     "id": "twopeople",
     "title": "Two people, two numbers",
     "teach": [
      "A grid operator wants to know what share of outages is restored within four hours. Planner Anna reports 92% for week 12. Planner Bas reports 81% for the same week. They use the same system and neither makes a calculation error.\n\nThe difference is not in the sums but in what they count. Anna starts the clock at the call and stops it as soon as the first customers have power again. Bas also starts at the call, but stops only when all customers have power again.",
      "A difference like this turns into an argument in the meeting about who is right, when nobody is wrong. Anna’s number is right for her rule, Bas’s for his.\n\nThat is why a number without an agreed definition is an opinion: it tells you about the rule of the person who calculated it, not about the work. Only when the rule is fixed do you talk about the work."
     ],
     "why": [
      "A number is the result of choices: when the clock starts, when it stops, what counts. If those choices are not fixed, everyone makes their own, and you get two numbers for one week.",
      "An argument about who is right costs time and settles nothing, because both numbers are correct. Only with the same rule does a difference point at the work instead of the sums."
     ],
     "simpler": [
      "Think of two people on a walk together. One measures the distance to the summit, the other until they are back at the car. They walked together, and still they name a different distance, because they took a different end point.",
      "Think of two referees who each use their own offside rule. Both whistle honestly, and still the players argue. Only with one rule does the talk turn to the game itself."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "fourq",
     "title": "Four questions",
     "model": {
      "id": "perf.kpis.meaning.fourq",
      "after": 1
     },
     "teach": [
      "A definition that lets two people arrive at the same number is called an operational definition. It answers four questions. What counts and what does not? How do you count: numbers, hours, a percentage of what? When: which week, and when does the clock start and stop? From which source does the data come?\n\nAnna and Bas were missing the answer to “when”: where does the clock stop?",
      "The test you can use anywhere: give the definition to two people who do not talk to each other and have them calculate the same week. If they get the same number, the definition is done. If not, one of the four answers is still missing.\n\nThe American quality thinker W. Edwards Deming gave this idea a chapter in his book Out of the Crisis (1986)."
     ],
     "why": [
      "Each question closes a place where two people could choose differently. Together they leave little room, so everyone arrives at the same number.",
      "A test with two people shows what you no longer see yourself: things that are obvious to you but are a choice to someone else."
     ],
     "simpler": [
      "Think of a recipe. What, how much, how long and with which tools are all in it, otherwise everyone cooks something different. The four questions are the recipe of a number.",
      "Think of directions you give a friend. Only if they arrive without calling were the directions good. A definition is good when the other person arrives at the same number without asking."
     ],
     "ask": [
      "r1",
      "c0",
      "c2"
     ]
    },
    {
     "id": "late",
     "title": "What “late” means",
     "model": {
      "id": "perf.kpis.meaning.late",
      "after": 1
     },
     "teach": [
      "Many companies measure delivery reliability: the share of orders that arrive on time. “On time” has three possible answers. Against the date the customer asked for? Against the date you first confirmed? Or against the latest new promise, after you had already pushed the order back?\n\nAll three are defensible. But they give very different numbers, and they tell a different story about the customer.",
      "A good choice starts with the decision the number supports. Does senior management want to know whether customers get their parts when they asked for them? Then measure against the requested date. Does planning want to know whether the company keeps its own promise? Then against the first confirmed date. The new promise is mostly a planning figure."
     ],
     "why": [
      "Each of the three answers protects something different: the customer’s wish, the company’s promise or today’s planning. That is why not every company chooses the same one.",
      "The same order can be a success for senior management and a failure for the customer. The decision the number supports therefore decides which date is the right one."
     ],
     "simpler": [
      "Think of a parcel you order. “Late” can mean later than you wanted, later than the web shop first said, or later than the courier’s last message. One delivery, three different answers.",
      "Think of your trip to work. If you want to know whether you were on time for the meeting, you look at when you sat down at the table. If you want to know whether the train ran on time, you look at when it arrived. Which time you take depends on what you want to know."
     ],
     "example": {
      "kind": "worked",
      "text": "A parts manufacturer ships 200 order lines in a week. The number “on time” depends on the date you measure against.\n\nAgainst the date the customer asked for: 150 of the 200 lines on time, so 75%.\nAgainst the first confirmed date: 170 of the 200, so 85%.\nAgainst the latest new promise: 190 of the 200, so 95%.\n\nThe production is the same week in all three cases. Only the rule differs. For the customer, the first number counts most. The third looks best, but whoever promises an order again is no longer held to account in it, while the customer is still waiting. Whatever you choose, write it down with the four questions."
     },
     "ask": [
      "r2",
      "r3",
      "c1"
     ]
    }
   ],
   "said": "What you hear in projects: “Which number is it then? Mine or yours?”",
   "recall": [
    {
     "q": "Two departments report the lead time of a new connection for the same month: 21 and 26 days. Both calculated correctly. What do you ask first?",
     "options": [
      "Which of the two numbers fits this year’s target best?",
      "Which of you last updated the data?",
      "At which moments do you start and stop the clock?",
      "Can you both report the average of the two?"
     ],
     "answer": "At which moments do you start and stop the clock?",
     "why": "With two correct calculations the difference lies in the rule. An average of the two hides that, and who updated the data last does not explain a steady gap."
    },
    {
     "q": "Which four questions does an operational definition of a number answer?",
     "hint": "Think of everything two people who measure could disagree about.",
     "options": [
      "Who calculates it, who checks it, who reports it, who decides on it?",
      "What counts and what not, how do you count, when, and from which source does the data come?",
      "What is the number’s target, who owns it, what is the limit, which action follows?",
      "What does measuring cost, how long does it take, who pays, what does it yield?"
     ],
     "answer": "What counts and what not, how do you count, when, and from which source does the data come?",
     "why": "The definition fixes how the number comes about. Target, owner and limit belong on the KPI card, but they do not make two people arrive at the same number."
    },
    {
     "q": "A manufacturer reports 95% delivery reliability, but customers complain about late orders. Which question do you ask first?",
     "options": [
      "How many customers complained about late orders last month?",
      "Is the number reported weekly or monthly to the whole management team?",
      "Was the number this high last year too, or was it lower?",
      "Against which date does “on time” count: the asked or the promised?"
     ],
     "answer": "Against which date does “on time” count: the asked or the promised?",
     "why": "Against the latest promise the number looks good while the customer is still waiting. The number of complaints and the reporting frequency say nothing about what is being counted."
    },
    {
     "kind": "best",
     "q": "The director wants to know whether customers get their parts when they asked for them. Which date is the best to measure against?",
     "options": [
      "The date the order entered the planning schedule",
      "The latest new date we promised the customer",
      "The date the customer asked for when ordering",
      "The date we first confirmed to the customer"
     ],
     "answer": "The date the customer asked for when ordering",
     "close": "The date we first confirmed to the customer",
     "why": "The question is about what the customer wanted, so the requested date counts. The first confirmed date would win if the director wanted to know whether the company keeps its own promise."
    }
   ],
   "practice": [
    {
     "q": "A grid operator defines “outage restored on time”. Match each question to the choice that belongs to it.",
     "kind": "match",
     "pairs": [
      [
       "What counts?",
       "Outages on medium and low voltage"
      ],
      [
       "How do you count?",
       "The share of outages within four hours"
      ],
      [
       "When?",
       "The clock stops when all customers have power"
      ],
      [
       "From which source?",
       "The outage system, not the crews’ list"
      ]
     ],
     "why": "Each question gets its own answer: what counts, the way of counting, the moment of start and stop, and the source. Together they let two people arrive at the same number."
    },
    {
     "q": "A manufacturer defines “on time”. Which choices determine the number and therefore belong in the definition? Choose all correct answers.",
     "kind": "all",
     "options": [
      "The target senior management wants to reach next year",
      "The date you measure against",
      "Whether you count order lines or whole orders",
      "Who explains the number in the meeting",
      "Whether an order with a part shipment counts as on time"
     ],
     "answers": [
      "The date you measure against",
      "Whether you count order lines or whole orders",
      "Whether an order with a part shipment counts as on time"
     ],
     "why": "Date, counting unit and part shipments change the number itself. The target and the person who explains it belong on the KPI card, but they do not change what is counted."
    },
    {
     "q": "Two departments report a different “delivered on time” percentage for the same week. You want one agreed way of calculating. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Ask both how they calculated it",
      "Set their explanations side by side: what they count, how, when and from which source",
      "Find in that overview the point where they do it differently",
      "Choose one rule for that point together and write it down"
     ],
     "why": "First you bring the ways of calculating to the table, then you find the difference, and only then do you choose. Choosing straight away means arguing about outcomes instead of rules."
    }
   ],
   "situation": {
    "scene": "You are at a parts manufacturer. In the monthly meeting the plant manager reports 95% delivery reliability. The sales lead says customers are complaining more often about late orders. Both look at you.",
    "ask": "What do you say?",
    "model": "I do not take a side, because both numbers can be right. I ask how “on time” is defined and put three numbers side by side: against the requested date, the first confirmed date and the latest promise. Then I propose writing down one rule with the four questions, and holding it for a month.",
    "rubric": [
     "Takes no side and first asks about the definition",
     "Shows different numbers for the same week",
     "Proposes one written rule with the four questions"
    ],
    "pushback": {
     "lines": [
      "“The system just says 95%. There is nothing wrong with that.”",
      "“Sales is looking for an excuse because they are missing their own target.”"
     ],
     "model": "“The system calculates the way someone set it up, and that can be perfectly right. I only want to see which date it measures against. Sales does not need an excuse: if we put three versions side by side, we see straight away where the difference lies.”",
     "rubric": [
      "Accepts that the system number can be right",
      "Asks which date is measured against",
      "Does not take over the accusation and proposes the comparison"
     ]
    }
   },
   "sayIt": "Explain to a colleague in 60 seconds why two honest people can measure the same week and still get a different number.",
   "terms": [
    {
     "term": "Operational definition",
     "def": "A definition so precise that two people measuring the same week arrive at the same number: what counts, how, when and from which source."
    },
    {
     "term": "Requested date",
     "def": "The date on which the customer wanted the order."
    },
    {
     "term": "First confirmed date",
     "def": "The date the company first promised the customer."
    },
    {
     "term": "New promise",
     "def": "The latest date the company promised the customer, after the order had already been pushed back."
    }
   ]
  },
  {
   "id": "perf.kpis.kpicard",
   "gist": "Record every KPI on a KPI card with an operational definition, so two people measuring the same week get the same number.",
   "title": "Defining a KPI so nobody argues",
   "pre": [
    {
     "q": "Two managers report scrap (parts thrown away because they are out of spec) for the same line and the same week: one says 2.1%, the other 3.4%. What is the most likely cause?",
     "options": [
      "One of them made a mistake when adding up the week’s figures",
      "The line had an unusual week, so both figures are uncertain",
      "The data system lost part of the week’s production records",
      "They count different things under one name, such as rework"
     ],
     "answer": "They count different things under one name, such as rework",
     "why": "Most KPI disputes are definition disputes: one counts parts reworked (repaired and passed) as scrap, the other only parts thrown away."
    }
   ],
   "parts": [
    {
     "id": "card",
     "title": "The card, field by field",
     "teach": [
      "An operational definition fixes what counts, how, when and from which source, so that two people get the same number. You put it on a KPI card: one page per KPI.\n\nThe fields: name and decision (what you decide with the number), formula, what is included and excluded, source, frequency, owner, target and action limit, and direction: is higher or lower better?",
      "A rule of thumb from practice: if you can’t fill in the card, the number isn’t ready for the board. The target is where you want to get to. The action limit is the level at which you stop and look for a cause.\n\nThe test: “If I give this card to two people, do they get the same number from the same week?”"
     ],
     "why": [
      "One page forces you to write down every choice that would otherwise stay in someone’s head or in a query.",
      "An empty field is a question that comes back later as an argument in the meeting. Better to settle it now."
     ],
     "simpler": [
      "Think of a recipe. Besides the name it gives the ingredients, the amounts and the oven temperature. Leave something out and everyone bakes a different cake.",
      "Think of a note for a babysitter. If it does not say when to phone you, it is not finished, however neat the rest of it is."
     ],
     "example": {
      "kind": "worked",
      "text": "A parts manufacturer reports 96% on-time delivery, but customers complain about late orders. You read the query behind the number, the instruction the system uses to work it out. Order lines are measured against the last re-promised date, so the date after the delay. And they count as on time as soon as the first part has shipped. With sales and planning you fill in the KPI card for on-time delivery. Each field shows what was filled in.\n\nName and decision: on-time delivery: must planning step in?\nFormula: order lines complete and on time, divided by all order lines that were due\nIncluded: customer order lines, against the first confirmed date\nExcluded: internal orders\nSource: the ERP system\nFrequency: every week\nOwner: the planning lead\nTarget and action limit: target 92%; below 85% we look for the cause\nDirection: higher is better\n\nRecompute last quarter this way and the number will probably come out much lower. That is the honest starting point.",
      "split": "With sales and planning you"
     },
     "pictures": [
      {
       "id": "perf.kpis.kpicard.card",
       "alt": "A filled-in KPI card for on-time delivery, as a table with each field and what was filled in."
      }
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "ratio",
     "title": "Numerator and denominator",
     "teach": [
      "Most KPIs are ratios: a numerator, the count on top, divided by a denominator, the base underneath. What goes into each of the two is written on the card.\n\nTake on-time delivery against the first confirmed date. The numerator holds only the order lines that were on time against that date. A re-promised order line stays late.\n\nThe denominator is a choice too: only what was shipped, or everything that was due? An order line still on the shelf counts only in the second case.",
      "Change the denominator and the number moves while the work stays the same. Say 100 parts are started, 10 thrown away, 90 good. Scrap per part started is 10 out of 100, so 10%. Scrap per good part is 10 against 90, just over 11%.\n\nOEE (overall equipment effectiveness, the share of planned time that became good parts at full speed) is the classic case. Whether changeovers sit inside planned time can move the number by many points. Capacity and flow (Defining OEE honestly, and TEEP) works through those choices."
     ],
     "why": [
      "A ratio packs two counts into one number. Someone who sees only the result does not notice that one of them was counted differently.",
      "A smaller or larger base changes the result without anyone on the line having done anything differently."
     ],
     "simpler": [
      "Think of a school test. Your mark depends on your right answers and on which questions count. Take out a hard question and your mark goes up.",
      "Think of a cake shared among more or fewer guests. The cake stays the same, yet everyone gets a different slice."
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "tail",
     "title": "The average and the tail",
     "teach": [
      "Averages hide spread. An average lead time of 10 days can hide orders that wait 40.\n\nSo put a percentile next to it: a line that a fixed share of the cases stays within. If the 90th percentile is 25 days, then 90% of orders are done within 25 days."
     ],
     "why": [
      "A customer who waits a long time gets nothing from a nice average. The percentile shows how the slow orders are doing."
     ],
     "simpler": [
      "Think of a queue at a counter. On average it is not bad, because most people are served quickly. Whoever stood for an hour does not recognise that average."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "break",
     "title": "A break in the series",
     "model": {
      "id": "perf.kpis.kpicard.break",
      "after": 1
     },
     "teach": [
      "When a definition changes, write the new rule and the date on the card and mark a break in the series on the chart: a note at the point where the rule changed. Then nobody reads the jump as better or worse work. Show both versions for a while.",
      "Something else goes wrong too: nobody can find out who decided what counts. So write on the card who made a choice and when.\n\nWhether to change a definition at all, and how to keep the old series readable, comes at the next level."
     ],
     "why": [
      "Without a note the reader sees only a jump and looks for the explanation in the people doing the work.",
      "When a question about the rule comes up later, you know whom to ask and why it was chosen that way."
     ],
     "simpler": [
      "Think of bathroom scales. If you buy new ones that read differently, you note it in your diary. Otherwise you think you have suddenly put on weight.",
      "Think of an unlabelled jar in the kitchen cupboard. Nobody knows who filled it or when, so nobody dares to say whether it is still good."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear in projects: “Which date are we measuring against: the one the customer asked for, or the one we promised?”",
   "recall": [
    {
     "q": "A plant shipped 400 order lines last month. 340 shipped complete on or before the first confirmed date. Another 44 were late against that date but on time against a re-promised date. What was on-time delivery against the first confirmed date, in %?",
     "number": 85,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Count only the lines on time against the first confirmed date; the re-promised ones don’t count.",
     "why": "340 / 400 = 0.85. The 44 re-promised lines stay late against the first confirmed date."
    },
    {
     "q": "A KPI figure is disputed in every review. So you write down exactly what counts and how you measure it. How can you tell that this description works?",
     "options": [
      "The target can be set before the baseline is measured",
      "The KPI can be calculated automatically in the ERP system",
      "Two people measuring the same week get the same number",
      "Departments can use the version that suits their work"
     ],
     "answer": "Two people measuring the same week get the same number",
     "why": "Such an operational definition fixes what counts, how and from where, so the number no longer depends on who calculates it."
    },
    {
     "q": "An order takes 10 days on average, but some customers wait more than 30. The board now shows only the average. What do you add, so that you see those long waits?",
     "options": [
      "The same average, recalculated daily instead of weekly",
      "Within how many days nine out of ten orders are finished",
      "A second average, worked out per customer instead of per order",
      "The lead time of the fastest order shipped in the week"
     ],
     "answer": "Within how many days nine out of ten orders are finished",
     "why": "Say it shows 28 days: then one in ten orders takes even longer than 28 days. An average does not show you that, however often you work it out. This number is called the 90th percentile."
    },
    {
     "q": "A chart shows OEE each month, the share of planned time in which a machine makes good parts. From March, planned changeover time counts as a loss. What do you do on the chart?",
     "options": [
      "Mark a break in the series and show both versions for a while",
      "Nothing; the trend will settle by itself within a few months",
      "Start a new chart and remove the old history from the board",
      "Leave the old series as it is and explain the new rule at the end of the year"
     ],
     "answer": "Mark a break in the series and show both versions for a while",
     "why": "The drop comes from the definition, not the work. The note keeps people from reading it as worse performance."
    }
   ],
   "practice": [
    {
     "q": "A KPI card records how a number works. The card for “maintenance on time” gives name, formula, what counts, source, frequency, owner and target. What is still missing? Choose all that apply.",
     "kind": "all",
     "options": [
      "The decision the number serves",
      "The chart of the past year",
      "The action limit: the level at which you step in",
      "The list of people who read the number",
      "Whether higher or lower is better"
     ],
     "answers": [
      "The decision the number serves",
      "The action limit: the level at which you step in",
      "Whether higher or lower is better"
     ],
     "why": "Without decision, action limit and direction nobody knows what the number is for, when to step in and which way is good. A chart and a list of readers are not fields of the card."
    },
    {
     "q": "A maintenance crew measures the share of work orders finished on time. Which choices change the denominator of that number? Choose all that apply.",
     "kind": "all",
     "options": [
      "Whether cancelled work orders are counted",
      "On which day the crew discusses the number",
      "Whether unplanned urgent jobs are counted",
      "Whether the chart shows lines or bars",
      "Who pulls the number from the system"
     ],
     "answers": [
      "Whether cancelled work orders are counted",
      "Whether unplanned urgent jobs are counted"
     ],
     "why": "The denominator is the group of work orders over which you work out the share. Cancelled and unplanned jobs are either in it or not. The day, the chart and who pulls it leave the count as it is."
    },
    {
     "q": "Two lines both deliver in 8 days on average. Line A has a 90th percentile of 9 days, line B of 20 days. What does that tell you?",
     "options": [
      "Line B is slower than line A on average, so there is most time to gain there",
      "On line B 90% of orders are not ready until day 20, and on A day 9",
      "Lines A and B do equally well for customers, as the average is the same",
      "On line B some customers have to wait far longer than on line A"
     ],
     "answer": "On line B some customers have to wait far longer than on line A",
     "why": "The percentile is a line that 90% stay within, not the time after which they are ready. On B that line lies much further out, while the average is the same."
    }
   ],
   "situation": {
    "scene": "The team lead of a service desk wants a new number on the board tomorrow: “tickets solved on time, target 90%”. You look at the system with him. “On time” is not described anywhere. A ticket that comes back gets a new number and then counts as a new ticket. And although a ticket is solved in two days on average, some customers wait three weeks.",
    "ask": "What do you propose to him before the number goes on the board?",
    "model": "I’d say it is a useful number and that we first fill in the KPI card together. What do you use it for? What is on time, for example within two working days? Does a ticket that comes back count as not yet solved? Who owns it, and below which level do we look for a cause? Next to the average I’d put the 90th percentile, so you see the long waits. As a test, two colleagues work out last week separately. If they get the same number, it can go on the board.",
    "rubric": [
     "Fills in the open fields of the card, such as decision, on time, owner and action limit",
     "Asks for a choice about tickets that come back",
     "Tests the definition with two people and the same week"
    ],
    "pushback": {
     "lines": [
      "Here we go, another form. Everyone here knows what on time means, right?",
      "And if I count the tickets that come back, I’m in the red straight away."
     ],
     "model": "It takes us half an hour, and it saves arguments in every meeting after that. Ask two people on your team to write down what on time means; if they say the same, you’re nearly done. The number may well come out lower. Then you start from an honest figure, and you pick the target once you know it. Shall we work out last week this afternoon?",
     "rubric": [
      "Acknowledges that it takes time and that red is unpleasant",
      "Holds on to a written definition before the number goes on the board",
      "Proposes a small step with a moment to do it"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why two people can measure the same KPI and get different numbers, and how a KPI card prevents it.",
   "terms": [
    {
     "term": "KPI card",
     "def": "One page that says why you measure a number, how you calculate it, what counts, where it comes from, who owns it and at which value you act."
    },
    {
     "term": "Denominator",
     "def": "The base underneath a ratio, such as parts started or good parts; changing it moves the number without changing the work."
    },
    {
     "term": "Percentile",
     "def": "A line that a fixed share of cases stays within; with the 90th percentile of lead time, 90% of orders are done within that time."
    },
    {
     "term": "Break in the series",
     "def": "A note on a trend chart where a definition changed, so the jump is not read as a change in performance."
    }
   ]
  },
  {
   "id": "perf.kpis.change",
   "gist": "Change a definition only when the old one misleads a decision, and keep the series readable by measuring side by side, restating or restarting.",
   "title": "Changing a definition",
   "pre": [
    {
     "q": "A grid operator changes the rule for “outage restored”: the clock now stops at full restoration instead of partial restoration. The number drops from 94% to 86% in one month, while the work stayed the same. What is the biggest risk?",
     "options": [
      "That crews start rushing their work to push the number back up",
      "That the drop is read as worse work and the target no longer fits",
      "That the new rule is harder to explain to customers and to the regulator",
      "That the system can no longer calculate the number automatically"
     ],
     "answer": "That the drop is read as worse work and the target no longer fits",
     "why": "The work did not change, the rule did. A drop caused by the rule is quickly read as worse work, and a target that belongs to the old rule no longer fits. Behaviour and explaining are smaller risks."
    }
   ],
   "parts": [
    {
     "id": "cost",
     "title": "What a change costs",
     "teach": [
      "Changing a definition looks like a small step, but it costs something. The series of past years belongs to the old rule, so the trend breaks. Targets and action limits were chosen for the old rule and no longer fit. And a drop caused by the new rule is quickly read as worse work.\n\nThe gain has to outweigh that: a number that supports a decision better.",
      "So first ask: which decision goes wrong now because of the old rule? A good reason is a rule that misleads a decision, such as a clock that stops at partial restoration while customers still sit without power. A poor reason is taste, a new manager or a new system that does it differently. If you cannot name a decision, leave the definition alone."
     ],
     "why": [
      "A number is more than a formula: the series, the target and people’s trust hang on it too. Whoever changes the formula touches all three.",
      "A change can only be justified if the number becomes better for a decision. Without such a decision you pay the cost for nothing."
     ],
     "simpler": [
      "Think of replacing a thermometer with a model that measures differently. The new reading may be better, but your old temperature list no longer fits next to it, and you no longer know from when it counts as a fever.",
      "Think of moving house. If you do it because the old home really no longer fits, the effort is worth it. If you move because the neighbours are different, you pay the cost without living better."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "parallel",
     "title": "Two definitions side by side",
     "model": {
      "id": "perf.kpis.change.parallel",
      "after": 1
     },
     "teach": [
      "The safest way is measuring side by side: both definitions, for a while. Calculate the old and the new number every week and put them in one chart. That shows how big the difference is and whether it is stable.\n\nIf the difference is about the same every week, it is a shift and you can translate between old and new. If the difference swings widely, the two rules measure something different and translating is risky.",
      "Keep the parallel period long enough to see the normal swings, for example a few months instead of a few weeks. Set the new target on that data: do not carry over the old target, because it belongs to the old rule.\n\nClose the old series with a date and a note, so nobody keeps updating it later."
     ],
     "why": [
      "Two numbers for the same weeks show the effect of the rule apart from the work. That is how you separate a jump caused by the rule from real change.",
      "A target was chosen with the old rule in mind. Only the parallel data shows which level fits the new rule."
     ],
     "simpler": [
      "Think of a new set of scales that you put next to the old one. If the new one always reads lower by the same amount, you know it is the scales and not you. If it differs by a different amount every day, something is wrong.",
      "Think of a gym that starts scoring an exercise differently. Your old record no longer counts. You first measure again for a while and then set a new target."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "restate",
     "title": "Rewriting history or not",
     "model": {
      "id": "perf.kpis.change.restate",
      "after": 1
     },
     "teach": [
      "There are three ways to keep the series readable. Restating: you recalculate the old years with the new rule, from the raw data. A new series: you start over and say honestly that old and new cannot be compared. Or let both series run until the old target is finished.\n\nYou choose by what you still have and what you want to do with it.",
      "Restating is only possible if the raw data still exists, such as the times of the call and the restoration, and not just the result per week. Never adjust past numbers by hand. Label restated numbers “restated with the new rule” and add the date.\n\nIf the raw data is gone, start a new series and say so."
     ],
     "why": [
      "Each way trades something: restating gives a long series but costs work and needs raw data. Starting anew is honest and cheap, but you lose the trend.",
      "A percentage per week cannot be turned back into another rule, but the individual events can. Manual corrections cannot be traced and damage trust."
     ],
     "simpler": [
      "Think of a photo album at a new size. You can reprint all the old photos, start a new album or keep both albums. It depends on whether you still have the negatives.",
      "Think of a bank account. With all the individual transactions you can recalculate the balance under another rule. With only the balance per month, you cannot."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "plants",
     "title": "Comparing plants",
     "teach": [
      "A group compares three plants on delivery reliability. Plant A measures against the requested date, plant B against the latest promise. Whoever puts the numbers side by side compares two rules, not two plants.\n\nSo first ask each plant the four questions. If the answers are the same, you can compare. If they differ, comparing is a choice with a price.",
      "You have three ways. One rule for everyone: comparable, but the series breaks in at least one plant. Each plant keeps its rule and compares only its own trend: close to the work, but no league table. Or you convert every plant to one rule for the group report, provided the raw data exists, and the plant’s own rule stays for the team."
     ],
     "why": [
      "A comparison is only fair if the plants measure the same thing. Otherwise the difference points at the rule instead of the work.",
      "Comparability and ownership pull in opposite directions: one rule suits the group, a local rule suits the plant’s work. You weigh what the decision needs."
     ],
     "simpler": [
      "Think of two people counting their steps, one with a phone, the other with a watch. One counts cycling, the other does not. Who has the most steps then says nothing about who moves the most.",
      "Think of a company outing. Everyone getting the same menu is easy to compare. Everyone choosing their own suits their taste better. You choose by what the evening needs."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "system",
     "title": "The new system",
     "teach": [
      "Often a definition changes not through a decision but, unnoticed, through a new system: a new ERP, a different planning package or a new dashboard. The system calculates with its own default, and that quietly replaces the rule on your KPI card. The jump then looks like a change in the work.\n\nBefore go-live, go through every KPI: compare the card with what the system calculates, over the same weeks, and have the owner sign for the difference."
     ],
     "why": [
      "A system chooses default rules that nobody designed for your number. Without a comparison beforehand you only notice when the number jumps."
     ],
     "simpler": [
      "Think of a new phone that takes over your diary but counts holidays differently. Only when you put the old and the new diary side by side do you see that a week has shifted."
     ],
     "example": {
      "kind": "faded",
      "text": "A grid operator switches to a new outage system. The KPI “outages restored within four hours” has stood between 93 and 95% for years. In the first month with the new system it stands at 86%. The crews have not worked differently. In the old system the clock stopped at partial restoration, in the new one only at full restoration. The director asks whether something is wrong with the crews.",
      "ask": "What do you say, and what do you propose?",
      "reveal": "First say that the difference lies in the rule, and show it: calculate the past months with both rules, as far as the raw times were kept. Then you see how many points the rule costs and whether that difference is stable.\n\nThen decide which rule serves the decision best. Full restoration is fairer to the customer, so you keep that rule. Restate the history if the times are there; if they are not, start a new series with a date. Either way, set the target again. Keep both numbers in view for a few months, with a note, so the crews are not blamed."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Since the new system we are suddenly red, but we really are not working differently.”",
   "recall": [
    {
     "q": "A new plant manager is used to another rule for scrap from a previous job and wants to change the definition. The current number supports all decisions well. What is your advice?",
     "options": [
      "Introduce the rule, because a new leader has a right to their own numbers",
      "Introduce both rules and let the plants choose themselves",
      "Keep the old rule, because no decision goes wrong because of it",
      "Change the rule once the history is long enough"
     ],
     "answer": "Keep the old rule, because no decision goes wrong because of it",
     "why": "A change costs the series, targets and trust, and is only justified if a decision gets better from it. Taste or habit is not that."
    },
    {
     "q": "You change the rule by which a number is calculated. For three months you work it out both the old and the new way. The new outcome is about four points lower every week. What do you conclude?",
     "options": [
      "The work is four points worse, because the difference does not go away",
      "The new rule is unreliable, because it deviates from the old one",
      "A fixed shift caused by the rule, so old and new can be translated",
      "Three months is too little to say anything about the rule"
     ],
     "answer": "A fixed shift caused by the rule, so old and new can be translated",
     "why": "A difference that is the same every week comes from the rule and not from the work. That lets you convert the target and the old series."
    },
    {
     "kind": "best",
     "q": "You have changed the rule for when a power outage counts as “restored”. The times of the call and the restoration have been kept for three years. The director wants one comparable series in the annual report. What is the best approach?",
     "options": [
      "Restate the three years with the new rule and say so",
      "Start a new series and close the old one with a dated note",
      "Show old and new numbers as one continuous line",
      "Show the new numbers and leave the gap unexplained"
     ],
     "answer": "Restate the three years with the new rule and say so",
     "close": "Start a new series and close the old one with a dated note",
     "why": "With the raw times you can restate the history honestly and keep the trend readable. A new series is right if that data is missing, but here it costs the trend. One continuous line mixes two rules and makes the jump read as different work."
    },
    {
     "q": "Plant A measures delivery reliability against the requested date and plant B against the latest promise. The group wants a league table. What is the first step?",
     "options": [
      "Make the league table and footnote the difference in rules",
      "Recalculate both plants under one rule from the raw order data",
      "Take the average of the two rules as the group rule",
      "Have the plant with the lowest number adjust its rule"
     ],
     "answer": "Recalculate both plants under one rule from the raw order data",
     "why": "A league table on two rules ranks the rules. First one rule on the same raw data, and only then compare."
    },
    {
     "q": "Two weeks before a new planning system goes live, the project lead asks what you, as adviser, still need to do for the KPIs. What do you say?",
     "options": [
      "Check the charts for jumps after go-live and then adjust",
      "Update the KPI cards to the default rules of the new system",
      "Adjust the targets now to fit the new system",
      "First calculate the KPIs for the same weeks in both systems"
     ],
     "answer": "First calculate the KPIs for the same weeks in both systems",
     "why": "Comparing beforehand shows which rules the system quietly changes. Checking after the start is too late, changing the card to fit the system lets the default decide instead of the decision, and a target can only be adjusted once you know the difference."
    }
   ],
   "practice": [
    {
     "q": "Which of these are good reasons to change a definition? Choose all correct answers.",
     "kind": "all",
     "options": [
      "The new manager finds the old rule awkward",
      "The old rule makes a decision turn out wrong",
      "The number has been green for a year",
      "Customers experience something different from what the number says",
      "The new system has a different default rule"
     ],
     "answers": [
      "The old rule makes a decision turn out wrong",
      "Customers experience something different from what the number says"
     ],
     "why": "A good reason is that the number misleads a decision. Taste, a new default of the system and a green number are not reasons in themselves."
    },
    {
     "q": "You are going to change the rule by which a number is calculated, and there is already a series of outcomes and a target. What do you do in each situation?",
     "kind": "match",
     "pairs": [
      [
       "The raw times were kept",
       "Restate the history with the new rule"
      ],
      [
       "Only the weekly outcomes were kept",
       "Start a new series and say so"
      ],
      [
       "The new rule is not yet proven",
       "Measure old and new side by side for a period"
      ],
      [
       "The old target runs for another year",
       "Let both series run until the target is finished"
      ]
     ],
     "why": "What you still have and what you want decides the way: restating needs raw data, a new series fits when data is missing, side by side fits uncertainty, and running both fits a target in progress."
    },
    {
     "q": "A company starts using a new system. How a number is calculated is written on its KPI card, but the system may calculate differently. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Calculate the number over the same weeks in the old and the new system",
      "Put the difference you find next to the KPI card",
      "Let the owner choose: adjust the card or the system",
      "Put a note on the chart at the start date"
     ],
     "why": "First you measure the difference, then you set it against the rule, then the owner decides, and only then do you mark the chart. That way the jump is explained before anyone sees it."
    }
   ],
   "situation": {
    "scene": "You are at a parts manufacturer with three plants. The director of plant 2 wants to define delivery reliability differently: no longer against the requested date, but against the first confirmed one. The number then goes from 78% to 90%. The director wants that in the quarterly report.",
    "ask": "What do you say?",
    "model": "I first ask which decision goes wrong now because of the current rule. If there is none, I keep the current rule. If there is, I propose showing both numbers for two quarters, restating the history from the order data and setting the target again. The 90% is then no gain, but a different measure.",
    "rubric": [
     "Asks which decision goes wrong because of the old rule",
     "Proposes old and new side by side and restating from the order data",
     "Names that the rise comes from the rule and the target must be set again"
    ],
    "pushback": {
     "lines": [
      "“The number is low now and the report is next week. I just want the number that is right.”",
      "“If we show two numbers, nobody will understand it any more.”"
     ],
     "model": "“I understand the report is coming. But if only the new number is shown, someone will ask in a quarter why it is suddenly 12 points higher. One sentence under the chart and both numbers for two quarters show that you changed the rule and not the work.”",
     "rubric": [
      "Acknowledges the time pressure of the report",
      "Names that an unexplained jump raises questions later",
      "Proposes a short note and both numbers"
     ]
    }
   },
   "sayIt": "Explain to a plant manager in 60 seconds why you do not simply change a definition, and how you keep the series readable when you must.",
   "terms": [
    {
     "term": "Measuring side by side",
     "def": "Calculating the old and the new number for the same weeks for a period, to see the effect of the rule."
    },
    {
     "term": "Restating",
     "def": "Recalculating the old years from the raw data with the new rule, so the series continues."
    },
    {
     "term": "New series",
     "def": "Starting over with the new rule and saying that old and new cannot be compared."
    }
   ]
  },
  {
   "id": "perf.kpis.dictionary",
   "gist": "A KPI dictionary records what shared numbers mean and who may change a definition; a local variant gets a name of its own.",
   "title": "Who owns the definition?",
   "pre": [
    {
     "q": "Three plants of a group each report “delivery reliability”, each with a rule of its own. The group wants one dictionary of definitions. Which question do you ask first?",
     "options": [
      "Which software package will hold and maintain the dictionary",
      "How many numbers should the first dictionary hold",
      "Which plant has the highest number at the moment",
      "Who decides when a definition in the dictionary changes"
     ],
     "answer": "Who decides when a definition in the dictionary changes",
     "why": "Without someone who decides on changes, the dictionary is a pile of private rules again after half a year. The package, the size and the highest number come later or do not matter."
    }
   ],
   "parts": [
    {
     "id": "book",
     "title": "A dictionary of numbers",
     "model": {
      "id": "perf.kpis.dictionary.book",
      "after": 1
     },
     "teach": [
      "As soon as a company has several plants, reports and dashboards, the same name gets several meanings. “Delivery reliability” in the report of plant 1 is not that of plant 2, and the monthly management report calculates it in yet another way. A KPI dictionary is one place where every number that goes beyond one team is written down, with its definition.",
      "An entry in the dictionary is the KPI card (name, formula, what counts, source, owner, target and action limit) with three things added: a version number, the date from which it applies, and what changed since the previous version. So the dictionary is the card with a history.\n\nPut in the numbers that are used beyond one team: in the management report, in a comparison between plants or in a target. A dictionary with all four hundred numbers does not get maintained, and an outdated dictionary is worse than none."
     ],
     "why": [
      "One name with several meanings makes every meeting start again with the question which number it is.",
      "The dictionary is only worth something if people can rely on it. That is why you keep it small and up to date."
     ],
     "simpler": [
      "Think of a company abbreviation that means something different in every department. Only when one list says what it means does the fuss in meetings stop.",
      "Think of a train timetable. It does not have to hold every bus in the city, but what it holds must be right and current."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "who",
     "title": "Who may change it",
     "model": {
      "id": "perf.kpis.dictionary.who",
      "after": 1
     },
     "teach": [
      "Two roles often get mixed up. The owner of the number has to make it move, such as the plant manager. The owner of the definition manages what the number means: someone who knows the decision it serves and has no stake in a nicer number. If they are the same person, a disappointing number can be fixed with a softer rule instead of with better work.",
      "A change goes through fixed steps. A proposal names the decision that goes wrong because of the old rule. The owner of the definition has old and new measured side by side. The users of the number are warned before the effective date. The dictionary gets a new version and the old one stays.\n\nWhat is not allowed: a report builder who changes the formula in one report without the dictionary changing. Then two numbers exist under one name."
     ],
     "why": [
      "Someone who gains from an outcome should not be able to change the rule on their own. A second person makes sure a change has a good reason.",
      "A change outside the dictionary is invisible. Only when everything goes through the dictionary can someone see what changed and why."
     ],
     "simpler": [
      "Think of a football match. The rules are not set by the players or the coach of one team, but by a body outside the match. That keeps it fair, also when it gets tense.",
      "Think of a law that can only change through parliament. A town cannot quietly bring in its own version without anyone noticing."
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "local",
     "title": "Group or local",
     "teach": [
      "You know the trade-off between one rule for everyone and a rule per plant from “Comparing plants” in the lesson on changing a definition. Here the question is who decides it and how it is written in the dictionary. The group definition applies to what is compared, added up or shown to senior management. A local variant may exist if a plant needs something different to steer itself.",
      "Three agreements make that workable. One: the same name means the same definition. A plant that counts differently gives its number a name of its own, such as “delivery reliability, confirmed date”, with an entry of its own and a reference to the group number. Two: the group manages the group rule and the plant manages its variant. Three: a variant gets a date on which someone decides whether it may stay."
     ],
     "why": [
      "A plant does not have to give up its own steering, as long as the group number does not run through it under the same name.",
      "The same name with a different rule is worse than a different name, because nobody sees the difference. A name of its own makes it visible."
     ],
     "simpler": [
      "Think of a company outing. The group picks one menu for the shared evening, and whoever wants something else orders it separately under their own name.",
      "Think of two people who are both called Jan. At the office one of them gets a surname added. Then everybody knows who is meant."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "model",
     "title": "One calculation in one place",
     "model": {
      "id": "perf.kpis.dictionary.model",
      "after": 0
     },
     "teach": [
      "An example from Power BI. If every report holds its own calculation of delivery reliability, every plant with its own report has its own number. Better is to put the calculation once as a measure in the semantic model, the layer under the reports. Every report that connects to that model uses the same measure, and a change carries through to them. A change to that measure goes through the owner of the definition.\n\nThe point is the principle, not the package."
     ],
     "why": [
      "A calculation that sits in one place does not have to be maintained in every report. That stops reports drifting apart unnoticed."
     ],
     "simpler": [
      "Think of one family cookbook, against a private version on a loose note for each person. With the cookbook nobody has to hunt for the note."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "check",
     "title": "The check for senior management",
     "teach": [
      "Before a number goes to senior management, you go through five things. Definition: is it in the dictionary, in the current version? Source: where does it come from and when was the data updated? Version: is the rule the same as in the previous report, or is there a break on the chart? Owner: who answers questions? And what it hides, in one sentence.",
      "That last sentence is the hardest and the most useful. An average hides the outliers, a percentage hides the volumes and a group number hides the plant that lags. Write it for senior management in plain words, such as: “This number says nothing about the large orders that are late.” If you cannot, take another look at the number before it leaves."
     ],
     "why": [
      "Senior management decides on a number without the chance to question it. What you do not check is therefore never checked.",
      "The sentence about what the number hides forces you to think about where a director could read it wrongly."
     ],
     "simpler": [
      "Think of a pilot who goes through a list before take-off. It takes two minutes, and it covers what you can no longer fix in the air.",
      "Think of a parcel you send. You check address, contents, date and sender beforehand, because the receiver cannot change them afterwards."
     ],
     "example": {
      "kind": "faded",
      "text": "A group with three plants sends senior management a delivery reliability of 94%. It is the average of the three plants. Plant 2 measures against the first confirmed date, the other two against the requested date. Plant 3 moved to a new planning system last month and has not been checked. The paper goes to senior management tomorrow. You can let it go or look at it first.",
      "ask": "What do you check first, and what do you put in the paper?",
      "reveal": "Go through the five points. Definition: there are two rules under one name, so 94% is not a number that exists. Convert plant 2 to the requested date, or show its number separately under a name of its own. Version and source: ask for plant 3 whether the system changed the rule and over which weeks you can lay them side by side. Owner: name who answers questions.\n\nThen put one sentence under the number, such as: “This is an average of three plants; plant 2 still measures differently, so it is not on the same line.” If there is no time to find out, add that sentence and call the number provisional."
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "What you hear in projects: “Which number is the right one now? The one in the management report or the one in our own dashboard?”",
   "recall": [
    {
     "q": "A KPI card records for a team how a number is measured. A company collects those definitions in a KPI dictionary. What extra does the dictionary hold for each number?",
     "hint": "Think of what you need when a definition changes later.",
     "options": [
      "A target for next year and an action limit for the number",
      "A version number, the effective date and what changed",
      "A chart of the last five years with the trend",
      "The names of the people who look at the number"
     ],
     "answer": "A version number, the effective date and what changed",
     "why": "The dictionary is the card with a history. Target and action limit are already on the card, and a chart or a list of viewers does not belong there."
    },
    {
     "q": "Why is it risky if the owner of a number can also change the definition alone, without a second look?",
     "options": [
      "A bad figure can be fixed with a softer rule, not better work",
      "The owner does not know the rule well enough to write it down",
      "The dictionary fills up because owners add new numbers too often",
      "The owner is not allowed to see the data in the system"
     ],
     "answer": "A bad figure can be fixed with a softer rule, not better work",
     "why": "Someone who gains from the outcome should not be able to change the rule alone. That the owner does not know the rule or lacks access is not the problem here."
    },
    {
     "kind": "best",
     "q": "Of the three plants, plant 2 measures delivery reliability against the first confirmed date and wants to keep it that way. The group reports against the date the customer asked for. What is your best advice?",
     "options": [
      "Give the plant’s number a name of its own and refer to the group number in the dictionary",
      "Let the plant’s number keep the same name, with a footnote in the group report about its other rule",
      "Take the rule of the plant with the highest number as the group rule",
      "Have the plant replace its rule with the average of the other two"
     ],
     "answer": "Give the plant’s number a name of its own and refer to the group number in the dictionary",
     "close": "Let the plant’s number keep the same name, with a footnote in the group report about its other rule",
     "why": "With a name of its own the difference is visible and the plant keeps its number. A footnote under the same name gets missed. Taking the best plant’s rule or an average says nothing about what the decision needs."
    },
    {
     "q": "Three reports of one group each have their own calculation of scrap. What is the best step to clean this up in Power BI?",
     "options": [
      "Add a note with the formula to the reports, so users know which formula is used in that report",
      "Put the calculation once as a measure in the shared model and have the reports connect to it",
      "Merge the three reports into one big report with three tabs",
      "Average the three outcomes in a fourth report for senior management"
     ],
     "answer": "Put the calculation once as a measure in the shared model and have the reports connect to it",
     "why": "If the calculation sits in one place, the reports cannot drift apart. A note or a merge leaves the three formulas in place, and an average adds a fourth."
    },
    {
     "q": "Management is going to decide on a number. You have checked its definition, source, version and owner. What do you add, so that management does not read too much into the number?",
     "options": [
      "A second number that measures the same thing",
      "A chart with the scores of the three plants",
      "One sentence about what the number hides",
      "An approval from the group controller"
     ],
     "answer": "One sentence about what the number hides",
     "why": "A number always leaves something unseen, for example a few large orders that are far too late. One sentence about that prevents a wrong conclusion. A second number, a plant chart or a signature does not."
    }
   ],
   "practice": [
    {
     "q": "Before a number goes to senior management, you look at its source, owner, version and what the number hides. Under which of those four does each finding belong?",
     "kind": "match",
     "pairs": [
      [
       "The data was last updated three weeks ago",
       "Source"
      ],
      [
       "Nobody knows who manages the formula",
       "Owner"
      ],
      [
       "The rule changed and the chart shows no break",
       "Version"
      ],
      [
       "The average hides a few large orders that are far too late",
       "What it hides"
      ]
     ],
     "why": "Old data is a matter of the source, unknown management of the owner, an unmarked change of the version, and outliers that disappear in the average belong to what the number hides."
    },
    {
     "q": "A group records how all its plants count a number, but a plant may have a variant of its own. Which agreements go with that? Pick all that apply.",
     "kind": "all",
     "options": [
      "The same name means the same definition",
      "A plant adjusts the group definition in its own report if the outcome fits better",
      "A local variant gets a name of its own and an entry of its own in the dictionary",
      "A local variant stays on without anyone looking at it any more"
     ],
     "answers": [
      "The same name means the same definition",
      "A local variant gets a name of its own and an entry of its own in the dictionary"
     ],
     "why": "The same name with another rule makes numbers incomparable without anyone seeing it. An adjustment in a plant’s own report goes around the dictionary, and a variant has a date on which someone decides whether it may stay."
    },
    {
     "q": "You change a definition in the dictionary. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "A proposal names the decision that goes wrong",
      "The owner of the definition measures the proposed rule next to the old one",
      "The users hear how big the difference is and from when the rule applies",
      "The announced version goes into the dictionary with its effective date"
     ],
     "why": "First the reason, then measuring the effect, then warning the users, and only then letting the new version start. That way the jump is explained before anyone sees it."
    }
   ],
   "situation": {
    "scene": "You are at a group with three plants. The finance director wants one delivery reliability for senior management every quarter. The plant manager of plant 2 has her own rule and her own Power BI report and says: “My number does not change, it steers my work.”",
    "ask": "What do you propose?",
    "model": "I put the group definition in the dictionary and give plant 2’s number a name of its own, with a reference to the group number, so her board stays as it is. We put the group calculation once in the shared model, so all the reports use the same one. Anyone who wants to change the group definition makes a proposal and gets a new version with a date.",
    "rubric": [
     "Puts a group definition in the dictionary and gives the local variant a name of its own",
     "Lets the local number stand and refers to the group number",
     "Names one calculation in the shared model and a change through a proposal with a new version"
    ],
    "pushback": {
     "lines": [
      "“Now we have two numbers for the same thing. Isn’t that just confusing?”",
      "“Nothing changes for my report, so why should I help with a dictionary?”"
     ],
     "model": "“They are two different numbers, which is why they get two names. What is confusing is when they carry the same name. For your report nothing changes. You only have to let your variant be entered in the dictionary, so nobody mixes up the group number and yours.”",
     "rubric": [
      "Explains that two names are less confusing than one name with two rules",
      "Shows that her own report stays as it is",
      "Asks only for the variant to be entered in the dictionary"
     ]
    }
   },
   "sayIt": "Explain to a finance director in 60 seconds why a KPI dictionary needs an owner and what you check before a number goes to senior management.",
   "terms": [
    {
     "term": "KPI dictionary",
     "def": "One place where every shared number is written down with its definition and version; the KPI card with a history."
    },
    {
     "term": "Owner of the definition",
     "def": "The person who manages what a number means and has no stake in a nicer number."
    },
    {
     "term": "Local variant",
     "def": "A plant’s own rule alongside the group definition, with a name of its own and an entry of its own in the dictionary."
    },
    {
     "term": "What it hides",
     "def": "One sentence with a number for senior management about what that number does not show, such as outliers in an average."
    }
   ]
  }
 ]
};
