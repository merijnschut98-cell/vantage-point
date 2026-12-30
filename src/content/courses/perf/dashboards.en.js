export default {
 "lessons": [
  {
   "id": "perf.dashboards.decide",
   "gist": "A dashboard serves a decision; say in one sentence who decides what, in which meeting and on which number.",
   "title": "Who decides what?",
   "pre": [
    {
     "q": "Every Monday a team leader gets a screen with twelve numbers. She calls it handy, but never does anything differently because of it. What does that tell you?",
     "options": [
      "The screen should be refreshed more often than once a week",
      "There are still too few numbers on it for a good overview",
      "The screen probably does not serve a decision of hers",
      "The numbers should be larger and shown in more colour"
     ],
     "answer": "The screen probably does not serve a decision of hers",
     "why": "A dashboard is there to decide or do something. If nothing changes after looking, it is not clear what it is for."
    }
   ],
   "parts": [
    {
     "id": "purpose",
     "title": "What a dashboard is for",
     "teach": [
      "A dashboard is a screen or sheet with a few numbers that someone looks at again and again, to decide or do something. It is not a collection of everything you measure.\n\nAsk of every screen: what does the reader do differently after looking? If the answer is “nothing”, it serves no decision. Which numbers a team keeps is taught in “Choosing and retiring numbers”; what a good dashboard looks like, in “What makes a good KPI dashboard”."
     ],
     "why": [
      "Without a decision nobody knows which number matters, so everything goes on and nobody reads it."
     ],
     "simpler": [
      "Think of a shopping list. You write it for tonight’s meal, not to name everything that the shop around the corner sells."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "sentence",
     "title": "One sentence per decision",
     "teach": [
      "A decision sentence has four parts: who decides what, in which meeting, on which number. For example at a parts manufacturer: “The shift lead decides in the morning meeting which press gets a mechanic first, on yesterday’s downtime per press.”\n\nOne dashboard can serve a few decisions. Each gets its own sentence. If you cannot fill a part in, go and ask; do not fill it in yourself."
     ],
     "why": [
      "Four fixed places show at once what is missing. A wish such as “more insight” fills none of them."
     ],
     "simpler": [
      "It is like making an appointment: who, what, when and about what. Leave one out and nobody turns up at the right moment."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A planner at a grid operator says: “I want a dashboard of our jobs.” You ask what he decides with it. He answers: on Monday I choose which late jobs get priority this week.\n\nThe decision sentence, part by part.\n• Who: the planner.\n• Decides what: which late job gets priority.\n• Which meeting: the Monday meeting.\n• Which number: days late per job."
     },
     "pictures": [
      {
       "id": "perf.dashboards.decide.sentence",
       "alt": "Table with the four parts of the planner’s decision sentence: who, decides what, which meeting and which number."
      }
     ],
     "ask": [
      "r1",
      "r4",
      "r5"
     ]
    },
    {
     "id": "uses",
     "title": "Watching, finding out, looking up",
     "teach": [
      "People use numbers in three ways.\nWatching: is it going as intended? Short, at a set moment.\nFinding out: why is it going this way? You click through or ask for more data, about one question.\nLooking up: where does this one thing stand? A list or a table.\n\nA dashboard is mainly for watching. Finding out and looking up often need their own screen or report.\n\nOn Monday the planner watches his late jobs. Asking why one is late is finding out. Checking one customer’s appointment is looking up."
     ],
     "model": {
      "id": "perf.dashboards.decide.uses",
      "after": 0
     },
     "why": [
      "Each use needs a different level of detail. Everything on one screen makes watching slow and searching hard."
     ],
     "simpler": [
      "Think of your bank account. A glance at the balance, working out where the money went and finding one payment are three different things."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    }
   ],
   "said": "What you hear at a client: “Just give me a dashboard, we will see what it says.”",
   "recall": [
    {
     "q": "A parts manufacturer has four screens. Which screen clearly serves a decision?",
     "options": [
      "A screen with every reading from every machine, refreshed each minute",
      "A screen the buyer opens every Friday to choose what to reorder",
      "A screen in the hall with the group’s sales since January",
      "A screen the shift goes through each morning and then closes"
     ],
     "answer": "A screen the buyer opens every Friday to choose what to reorder",
     "why": "This screen has a reader, a moment and something he does next. The other three show data without it being clear who decides anything."
    },
    {
     "q": "For a new screen you write down a decision in one sentence. So far you have: “The maintenance team leader decides which machine is serviced first, on its running hours.” You do not know in which meeting he does that. What do you do?",
     "options": [
      "Fill in the weekly meeting, as he is usually there",
      "Leave the sentence, it will become clear once the screen is up",
      "Propose a screen that will suit any meeting he picks",
      "Ask him in which meeting he takes this decision"
     ],
     "answer": "Ask him in which meeting he takes this decision",
     "why": "The meeting settles when the numbers have to be ready and who else is looking. In the sentence, a guess looks just as certain as an answer."
    },
    {
     "kind": "match",
     "q": "You use a dashboard in different ways. Match each question with what you are doing then.",
     "pairs": [
      [
       "Are we on schedule today?",
       "Watching"
      ],
      [
       "What made line 3 fall behind yesterday?",
       "Finding out"
      ],
      [
       "Where is the order for customer Jansen?",
       "Looking up"
      ]
     ],
     "why": "On schedule is a regular glance, the cause asks for digging, and one order is something you look up in a list."
    },
    {
     "q": "A mechanic wants to know which part belongs to fault report 214. What helps her most?",
     "options": [
      "A list of all fault reports and their parts",
      "A list with the number of reports per line this month",
      "One big number with the count of open reports right now",
      "A screen that turns red when there are many faults"
     ],
     "answer": "A list of all fault reports and their parts",
     "why": "She is looking up one thing. A count or a colour is for watching and does not give her the part."
    },
    {
     "q": "For a new screen you ask an office team that handles applications for a decision sentence: one sentence on the decision they take with the screen. Four colleagues write one. Which one is complete?",
     "options": [
      "The team leader shares out the applications in the morning meeting, on the number of days each is open",
      "The team leader looks in the morning meeting at the number of days each application is open",
      "The team leader shares out the applications in the morning meeting, so that everyone has enough to do",
      "The applications are shared out in the morning meeting, on the number of days that each is open"
     ],
     "answer": "The team leader shares out the applications in the morning meeting, on the number of days each is open",
     "why": "This sentence names who, what, which meeting and which number. Looking is not yet a decision, “enough to do” is not a number, and “are shared out” does not say by whom."
    },
    {
     "kind": "all",
     "q": "For a new screen you write a decision sentence with a planner: one sentence on the decision he takes with the screen. Which of his answers belong in that sentence? Choose all that are right.",
     "options": [
      "If needed, I move a mechanic to another job",
      "The screen has to be easy to read on my phone",
      "I do that in the half past seven meeting",
      "We have had the data in the system since last year",
      "I look at the jobs that go past their promised date"
     ],
     "answers": [
      "If needed, I move a mechanic to another job",
      "I do that in the half past seven meeting",
      "I look at the jobs that go past their promised date"
     ],
     "why": "The decision, the meeting and the number belong in the sentence. Phone layout and what sits in the system are wishes for later."
    }
   ],
   "practice": [
    {
     "q": "A warehouse manager says: “I want to see how many pallets there are.” Which question do you ask first?",
     "options": [
      "“Which type of chart would you most like for the pallets?”",
      "“Which system can I pull the pallet counts from for you?”",
      "“How often should the number of pallets be refreshed?”",
      "“What do you do differently if there are many or few?”"
     ],
     "answer": "“What do you do differently if there are many or few?”",
     "why": "That brings the decision to the surface. Chart, source and refresh follow once you know what it is for."
    }
   ],
   "situation": {
    "scene": "Made-up situation. You are at a parts manufacturer. The quality team leader says: “Can you make a dashboard with our quality on it? Then I will look at it in the weekly meeting.”",
    "ask": "What do you say?",
    "model": "Gladly. I already have who and which meeting: you, in the weekly meeting. What do you choose or change there when you see the quality? And which number tells you? Then we write it as one sentence: in the weekly meeting you decide this, on that number. With that sentence we know what the screen needs.",
    "rubric": [
     "Picks up what is already known: who and which meeting",
     "Asks for the decision and for the number",
     "Says that together it becomes one sentence"
    ],
    "pushback": {
     "lines": [
      "I do not know yet what I will decide. I just want to see how it goes.",
      "You are the specialist, you work it out."
     ],
     "model": "Seeing how it goes is a good start. Suppose next week you see it getting worse. What would you do differently from now? That is your decision. I am happy to help with a suggestion, but the decision is yours, so I will not fill it in for you.",
     "rubric": [
      "Takes the uncertainty seriously",
      "Asks what the team leader would do differently",
      "Leaves the decision with the team leader"
     ]
    }
   },
   "sayIt": "Explain in 30 seconds why you ask about the decision before you ask about the screen.",
   "terms": [
    {
     "term": "Dashboard",
     "def": "A screen or sheet with a few numbers that someone looks at again and again to decide or do something."
    },
    {
     "term": "Decision sentence",
     "def": "One sentence: who decides what, in which meeting, on which number."
    },
    {
     "term": "Watching",
     "def": "Briefly seeing at a set moment whether things go as intended."
    },
    {
     "term": "Finding out",
     "def": "Digging to learn why something is going the way it is."
    },
    {
     "term": "Looking up",
     "def": "Finding where one particular thing stands in a list or table."
    }
   ]
  },
  {
   "id": "perf.dashboards.sketch",
   "gist": "Turn “put everything on it” into decisions, then questions and numbers, and test a sketch on paper.",
   "title": "From wish to sketch",
   "pre": [
    {
     "q": "A client says: “Just put everything on it, then I miss nothing.” What do you do?",
     "options": [
      "Build the full overview, the client knows what he needs",
      "Say that a full screen fails and pick five numbers yourself",
      "Ask which decisions he wants to take with the screen",
      "Build a prototype with lots of numbers first and cut later"
     ],
     "answer": "Ask which decisions he wants to take with the screen",
     "why": "His worry about missing something is real. With the decisions you learn what he truly needs, without choosing for him."
    }
   ],
   "parts": [
    {
     "id": "drawout",
     "title": "Drawing out the wish",
     "teach": [
      "“Put everything on it” often comes from fear of missing something. So do not say no straight away. Ask about moments: “When did you last decide something about this work, and what did you want to know then?”\n\nWrite down the decisions that come out. What does not belong is not thrown away: put it on a list for a report."
     ],
     "why": [
      "A real example produces decisions; the question “what do you want to see?” only produces a longer list."
     ],
     "simpler": [
      "If someone wants to pack “everything” in his suitcase, you help by asking what he really used on the last trip."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "question",
     "title": "From decision to question",
     "teach": [
      "Turn each decision into a question in plain words, ending in a question mark. From “I move people when we fall behind” comes: “Which orders are behind their promised date?”\n\nAim for about three questions on one screen. That is a rule of thumb, not a law. If you have eight, check whether two ask the same, or whether one belongs to another reader."
     ],
     "why": [
      "A question shows what an answer has to be. A topic such as “stock” leaves that open."
     ],
     "simpler": [
      "Think of a doctor. “Heart” says nothing, but “is the blood pressure too high?” tells you exactly what to measure."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "number",
     "title": "From question to number",
     "teach": [
      "Only now do you choose numbers: for each question the number that answers it, preferably with something beside it, such as the plan. Start from the numbers the team already chose (“Choosing and retiring numbers”).\n\nIf a number answers none of the questions, it stays off the screen, even if it is easy to get. No number that answers the question? Say so, and do not invent a stand-in."
     ],
     "why": [
      "Starting from the data you have builds a screen that says what the system knows, not what the reader asks."
     ],
     "simpler": [
      "You do not take ingredients out of the cupboard just because they happen to be there. You take what tonight’s dish needs."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "paper",
     "title": "A sketch on paper",
     "teach": [
      "Draw the screen by hand, on paper or a whiteboard. Fill in made-up values and write “made up” at the top. Include a bad week, so the reader has something to react to.\n\nA sketch costs little. You can cross things out without anyone seeing work disappear."
     ],
     "why": [
      "A tidy, built version invites talk about colours. A rough sketch invites talk about the content."
     ],
     "simpler": [
      "A builder first draws on scrap paper where the door goes. Moving it then costs a line, not a wall."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "test",
     "title": "The test with the reader",
     "teach": [
      "Then do the test with the reader: give the sketch to the person who has to work with it and ask: “What would you do now?” Wait for the answer and explain nothing.\n\nIf he says “I don’t know” or “I would ring someone first”, something is missing or there is too much. Change the sketch and ask again. Only when he can name a decision does anyone build. Do not expect the first sketch to be right."
     ],
     "why": [
      "Explaining first tests your explanation instead of the screen. Later nobody stands next to the reader."
     ],
     "simpler": [
      "Think of a road sign. You test it with someone who does not know the way, without standing beside him pointing."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.sketch.steps",
       "alt": "Five steps one under another: decision, question, number, sketch on paper and test with the reader."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. The maintenance team leader at a parts manufacturer wants “everything about the work orders”. You ask about his last decision: which machine gets a mechanic tomorrow?\n• Decision: assign a mechanic.\n• Question: which machines were down longest this week?\n• Number: hours of downtime per machine this week.\n• Sketch on paper: a list of four machines with made-up hours.\n\nTest with the reader: “What would you do now?” He says: “First ask whether there are parts.” You add “parts available: yes or no” next to each machine and ask again. Now he points at a machine."
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear at a client: “Just make it, we will see if it is right once it is there.”",
   "recall": [
    {
     "q": "A planner says: “I really want to see everything about the routes.” Which question gets you furthest?",
     "options": [
      "“Which of the data about the routes do you find most important?”",
      "“When did you last change a route, and what did you want to know then?”",
      "“Shall we start with the route data and see what you use?”",
      "“How many route numbers do you think fit on one screen?”"
     ],
     "answer": "“When did you last change a route, and what did you want to know then?”",
     "why": "A real moment gives you a decision and the question behind it. The other questions keep the talk on the list."
    },
    {
     "q": "A warehouse manager decides every morning how many people will pack. Which question goes with that decision?",
     "options": [
      "How many orders has the warehouse handled this year?",
      "Which employee has packed the most orders?",
      "How many orders still have to leave today?",
      "How satisfied are customers with the packing of orders?"
     ],
     "answer": "How many orders still have to leave today?",
     "why": "That number tells how many hands are needed today. The other questions are about a whole year, about one person or about the customer."
    },
    {
     "kind": "match",
     "q": "Match each decision with the question that goes with it.",
     "pairs": [
      [
       "Put on a second shift",
       "Will we make the week plan with today’s staffing?"
      ],
      [
       "Ring a supplier",
       "Which parts are arriving later than agreed?"
      ],
      [
       "Warn a customer in advance",
       "Which orders will miss the promised date?"
      ]
     ],
     "why": "Each question gives just what the decision needs: capacity, supply or customer."
    },
    {
     "q": "The question is: “Which requests have waited longest?” The system mainly counts numbers per month. What do you do?",
     "options": [
      "Say that those counts do not answer it and ask for the waiting time",
      "Show the monthly counts, since those are already available",
      "Estimate the waiting time from the counts and show that estimate",
      "Change the question so that the monthly counts will fit it"
     ],
     "answer": "Say that those counts do not answer it and ask for the waiting time",
     "why": "Counts do not say how long someone waits. An estimate or an adjusted question hides that the number is missing."
    },
    {
     "q": "Before anything is built, you test a sketch of a new screen with its reader. A colleague fills that sketch with numbers from good weeks, “it looks tidier”. What then goes wrong in the test?",
     "options": [
      "The reader cannot see how much work the building will take",
      "The reader has nothing to decide, so you learn little",
      "The reader will talk about the colours, not about the numbers",
      "The reader cannot use the sketch as a first version"
     ],
     "answer": "The reader has nothing to decide, so you learn little",
     "why": "In a good week “do nothing” is already an answer. Only a bad week shows whether the screen helps him choose."
    },
    {
     "kind": "best",
     "q": "You are testing a sketch of a new screen with the man who will use it. He looks at the sketch and says: “Looks nice.” What is the best next step?",
     "options": [
      "“Good, then I will have it built just as it is here.”",
      "“Do you see this bar going up in week three?”",
      "“What would you do now, with this week in front of you?”",
      "“Did you expect another number to be on it?”"
     ],
     "answer": "“What would you do now, with this week in front of you?”",
     "close": "“Did you expect another number to be on it?”",
     "why": "Nice says nothing about use. Explaining tests your explanation, and asking for missing numbers asks for a list again."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Someone wants a new dashboard. Put the steps from that wish to a tested sketch in order.",
     "items": [
      "Draw the decisions out of the wish",
      "Turn each decision into a question",
      "Choose a number for each question",
      "Draw a sketch with those numbers, using made-up values",
      "Ask the reader, with that sketch, what he would do now"
     ],
     "why": "Each step builds on the one before: no question, no number, and without a sketch there is nothing to test."
    },
    {
     "kind": "all",
     "q": "You are testing a sketch of a new screen and ask the reader what he would do now. He says: “I would ring someone first.” Which steps do you then take? Choose all that are right.",
     "options": [
      "Ask whom he would ring and what he wants to know",
      "Explain how he should have read the sketch",
      "Add what he is missing to the sketch",
      "Have it built already and add that item later",
      "Ask again what he would do now"
     ],
     "answers": [
      "Ask whom he would ring and what he wants to know",
      "Add what he is missing to the sketch",
      "Ask again what he would do now"
     ],
     "why": "Ringing shows that something is missing. You find out what, change the sketch and do the test again. Later nobody will stand next to him to explain it."
    }
   ],
   "situation": {
    "scene": "Made-up situation. The production manager of a parts manufacturer tells you and your project lead: “Put everything about the presses on it. I do not want to miss anything.” Your project lead asks you to answer.",
    "ask": "What do you say?",
    "model": "Not wanting to miss anything is fair. May I go back to last week? What choice did you make about the presses, and what did you wish you knew first? We turn that into a few questions and give each a number. The rest goes on a list for a report, so nothing gets lost.",
    "rubric": [
     "Acknowledges the fear of missing something",
     "Asks about a recent decision",
     "Says what happens to the rest"
    ],
    "pushback": {
     "lines": [
      "Drawing first? Just have it built, that saves time.",
      "I know those lists for later. Nothing ever comes of them."
     ],
     "model": "A sketch costs an hour and a change costs one line. If it is built and still wrong, it can cost weeks. For the list we set a date: then we look together at what you need in the report. Shall we start now with one question?",
     "rubric": [
      "Compares the cost of sketching and building",
      "Gives the list a date",
      "Proposes a small first step"
     ]
    }
   },
   "sayIt": "Explain in 45 seconds how you get from “put everything on it” to a sketch.",
   "terms": [
    {
     "term": "Sketch",
     "def": "A hand-drawn trial version of a screen, with made-up values."
    },
    {
     "term": "Test with the reader",
     "def": "Showing the sketch and asking what the reader would do now, without explaining."
    },
    {
     "term": "Rule of thumb",
     "def": "A guideline from practice that often helps, but is not a law."
    }
   ]
  },
  {
   "id": "perf.dashboards.layers",
   "gist": "Put on the first screen what the decision needs; the rest goes a click deeper, into an alert or into a report.",
   "title": "One screen or drill down?",
   "pre": [
    {
     "q": "A team leader and a regional manager want “the same dashboard”. What decides whether that works?",
     "options": [
      "Whether they take the same decisions, as often and in as much detail",
      "Whether they work at the same site and use the same system",
      "Whether the screen is large enough for the numbers they ask for",
      "Whether the manager allows the team to see his own numbers"
     ],
     "answer": "Whether they take the same decisions, as often and in as much detail",
     "why": "A dashboard follows the decision. If decisions, rhythm or detail differ, one screen serves neither of them well."
    }
   ],
   "parts": [
    {
     "id": "first",
     "title": "What belongs on the first screen",
     "teach": [
      "The first screen holds what the decision of this meeting hangs on, with something to compare it with. Test every item: would the reader decide differently without it? If not, it does not belong there.\n\nEvery extra block makes the rest harder to find. Also say which device the reader uses: a phone holds far less without scrolling."
     ],
     "why": [
      "The reader has only a moment. What does not help the decision takes attention from what does."
     ],
     "simpler": [
      "In a car the speed is right in front of you and the service booklet is in the glove box. Both useful, not needed equally often."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "down",
     "title": "The way down",
     "teach": [
      "You drill down to find something out. A click deeper holds what you need for that: per line, per week, the reasons. For each number, write the next question: if this is off, what do you want to know? Then you design a path, not a pile of screens. A driver tree helps (“A driver tree in one picture”).\n\nA chart with limits also sits a click deeper (“Reading a chart with limits”). Hide nothing that the meeting needs every time."
     ],
     "model": {
      "id": "perf.dashboards.layers.down",
      "after": 0
     },
     "why": [
      "What sits behind a click is seen less easily. So you keep it for the moments when someone really asks further."
     ],
     "simpler": [
      "Think of a map: first the whole country, then the town, then the street. You take each step because you are looking for something."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "kinds",
     "title": "Dashboard, alert or report",
     "teach": [
      "Ask three questions about each number, from top to bottom. At a yes you stop; at a no you go to the next question.\n• Must someone act on this number now? Yes: alert, to one person (“Alerts without alert fatigue”).\n• Does the decision of this meeting hang on it? Yes: first screen.\n• Does anyone use it to find something out? Yes: a click deeper, such as a chart with limits.\n• Three times no: report, to look up later or to record."
     ],
     "why": [
      "An alert interrupts a person, so it is only for what cannot wait. The rest has a calmer place."
     ],
     "simpler": [
      "A fire alarm, the notice board in the hall and a folder in the cupboard: all three inform, but not with the same hurry."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.layers.ladder",
       "alt": "Three questions one under another. Yes gives alert, first screen or a click deeper; no goes to the next question. Three times no gives report."
      }
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "readers",
     "title": "Two readers",
     "teach": [
      "One dashboard for two readers works if they take the same decisions, as often and in as much detail. If that differs, make two views from the same source, with the same definitions.\n\nTwo views cost upkeep: a change has to work on both. One screen for everyone costs more reading. Say that price aloud when you choose."
     ],
     "why": [
      "Two sources give two numbers for one thing. Then the meeting argues about who is right instead of about the work."
     ],
     "simpler": [
      "A railway has one timetable. The traveller sees his own train, the planner the whole network. Same data, different view."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "fresh",
     "title": "How fresh must it be?",
     "teach": [
      "Refresh as often as the next decision needs. If someone can step in every hour, refresh at least every hour. If someone decides each morning, last night’s figures will do. Always show when the data was last updated.\n\nLive sounds attractive, but it costs more to build, and numbers that jump during a meeting start arguments."
     ],
     "why": [
      "Freshness nobody uses costs money and upkeep. Without a time stamp the reader cannot tell he is looking at old news."
     ],
     "simpler": [
      "You do not need next week’s forecast every minute. The rain radar, when you are about to get on your bike, you do."
     ],
     "ask": [
      "r4",
      "c1"
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. The connections team of a grid operator. The team leader shares out mechanics every morning. The regional manager decides once a month about extra staff. The wish list holds: today’s appointments without a mechanic, waiting time per request, the number of requests per month, reasons for delay and the details of one customer.",
      "ask": "What goes where, for whom, and how fresh?",
      "reveal": "• Team leader, first screen: appointments without a mechanic and the longest waiting requests, updated before the morning meeting. A click deeper: reasons for delay. Customer details: look them up in the request system.\n• Regional manager: a monthly view of his own with requests per month and waiting time, from the same source.\nAn alert only makes sense if an appointment today still has no mechanic and someone can fix that now."
     }
    }
   ],
   "said": "What you hear at a client: “Can’t it all just go on one screen, and live?”",
   "recall": [
    {
     "kind": "all",
     "q": "A maintenance planner chooses every morning who goes where. What belongs on his first screen? Choose all that are right.",
     "options": [
      "Today’s jobs that nobody has yet",
      "Waiting time per job over the past few years",
      "Which mechanics are available today",
      "The phone numbers and invoices of the customers"
     ],
     "answers": [
      "Today’s jobs that nobody has yet",
      "Which mechanics are available today"
     ],
     "why": "This morning’s choice hangs on open jobs and available people. Yearly figures do not help him this morning, and a phone number or an invoice he looks up."
    },
    {
     "q": "A team leader’s screen shows yesterday’s scrap per line. What do you put a click deeper?",
     "options": [
      "Scrap by type of fault and by shift, for the line that is off",
      "Yearly scrap for the whole company, over ten years back",
      "Yesterday’s scrap once more, now as a chart instead of a number",
      "Yesterday’s orders and delivery times, per line"
     ],
     "answer": "Scrap by type of fault and by shift, for the line that is off",
     "why": "That is the next question when a line is off. The rest does not hang on that question."
    },
    {
     "kind": "match",
     "q": "A dashboard has a first screen and details one click deeper. Besides that there are reports and alerts on someone’s phone. Where does each case belong?",
     "pairs": [
      [
       "A cooler fails and the stock is at risk now",
       "Alert to the technician on duty"
      ],
      [
       "The orders that the morning meeting shares out",
       "First screen"
      ],
      [
       "The reasons why an order was late",
       "A click deeper"
      ],
      [
       "All of last quarter’s deliveries for the accounts",
       "Report"
      ]
     ],
     "why": "What asks for action now is an alert; what the meeting shares out is up front; the why sits deeper; what you need later is a report."
    },
    {
     "kind": "best",
     "q": "A team leader and a regional manager each have a view from the same source. The manager wants to call an order “late” only after two days, the team leader after one. What is the best proposal?",
     "options": [
      "State on both views how the counting is done there",
      "Choose one definition together and use it on both",
      "Take the manager’s count, as he decides about more",
      "Set up two sources, so that both can count their own way"
     ],
     "answer": "Choose one definition together and use it on both",
     "close": "State on both views how the counting is done there",
     "why": "Otherwise the same word means two things on two screens, and the meeting is about the counting. A note is honest, but does not solve that."
    },
    {
     "q": "The visiting team plans next week’s visits every Friday. The team leader asks for a live screen. What do you say?",
     "options": [
      "Live is better, as the screen is then right at any moment",
      "Live is not possible while the data is still typed in by hand",
      "Thursday evening’s figures will do for the decision on Friday",
      "Once a month is enough, as a plan hardly changes anyway"
     ],
     "answer": "Thursday evening’s figures will do for the decision on Friday",
     "why": "The decision falls on Friday. Refreshing more often adds little, and monthly is too old to plan a week with."
    }
   ],
   "practice": [
    {
     "q": "A manager wants an alert whenever daily output is below target. In practice that happens on half of all days. What do you do?",
     "options": [
      "Build the alert and ask him to filter the messages himself from now on",
      "Send the alert to the whole team, so that someone is sure to respond",
      "Send the alert to his assistant, who can then let him know",
      "Ask what he must do then, and otherwise put the number on the screen"
     ],
     "answer": "Ask what he must do then, and otherwise put the number on the screen",
     "why": "An alert that fires on half of all days and asks for no action gets ignored. On the screen the number stays visible for the meeting."
    },
    {
     "kind": "all",
     "q": "A team looks every morning at a screen that is updated at night. Now it wants a live screen that follows the system all day. Which drawbacks do you mention? Choose all that are right.",
     "options": [
      "It costs more to build and maintain",
      "The screen can no longer be read on a phone",
      "Numbers can jump while the meeting is going on",
      "The reader can no longer see when it was updated"
     ],
     "answers": [
      "It costs more to build and maintain",
      "Numbers can jump while the meeting is going on"
     ],
     "why": "Live costs more and pulls the talk towards the numbers themselves. You can always show a time stamp, and whether it fits a phone depends on what you put on it."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator the regional manager wants to take over the team leader’s daily screen, “so we look at the same thing”. Your project lead sits next to you and lets you make the proposal.",
    "ask": "What do you propose?",
    "model": "The daily screen helps the team leader share out mechanics today. You decide about capacity once a month, which needs trends over weeks. I propose two views from the same source, with the same definitions, so the same word means the same on both. A change then goes into both. Which decision do you take most often?",
    "rubric": [
     "Names the difference in decision and rhythm",
     "Keeps one source and one definition",
     "Asks about the manager’s decision"
    ],
    "pushback": {
     "lines": [
      "Two screens is twice the work. I will just look at the daily one.",
      "So I am not allowed to see what my team sees?"
     ],
     "model": "We do not want to hide anything: both come from the same source. Looking in on the daily screen is something we would like to discuss together with the team leader. It just does not help your monthly decision. Two views do cost a bit more upkeep, that is true. Shall we show you a monthly view on paper first and then choose? Then you weigh it yourself.",
     "rubric": [
      "Hides nothing and involves the team leader",
      "Is honest about the extra upkeep",
      "Proposes a trial with a sketch"
     ]
    }
   },
   "sayIt": "Explain in 45 seconds what goes on the first screen and what goes elsewhere.",
   "terms": [
    {
     "term": "First screen",
     "def": "What the reader sees without clicking or scrolling."
    },
    {
     "term": "Drill down",
     "def": "Going from a number to more detail in order to find something out."
    },
    {
     "term": "Alert",
     "def": "A message to one person who has to do something now."
    },
    {
     "term": "View",
     "def": "A particular look at the same data, for a particular reader."
    }
   ]
  },
  {
   "id": "perf.dashboards.owner",
   "gist": "Ask who becomes visible, who looks after the screen when you leave, and whether a dashboard is the answer at all.",
   "title": "Whose dashboard is it?",
   "pre": [
    {
     "q": "A new screen shows how many requests each employee handles. What does an experienced adviser weigh first?",
     "options": [
      "Whether the chart can be read easily on a phone screen",
      "Who now becomes visible, and what that does to people",
      "Whether the numbers can be refreshed by the hour",
      "Which employees are above and below the average"
     ],
     "answer": "Who now becomes visible, and what that does to people",
     "why": "A screen makes people visible. That touches trust and privacy, and you talk about it before anyone builds."
    }
   ],
   "parts": [
    {
     "id": "seen",
     "title": "Who becomes visible?",
     "teach": [
      "Check visibility: who appears on the screen, who sees it and what can the viewer do with it? Do the people know? Numbers per person quickly put someone on display. People can be recognisable without a name too. A number per team is often enough. Involve the people who appear on it, before you build.\n\nWhen a number becomes a target, people start to game it (part of the module Behaviour and incentives). Team numbers shown to senior management also come up in “Steering with DORA without breaking the measure”.",
      "Where a Dutch company has a works council, the council usually has a right of consent over arrangements for systems that can be used to follow employees’ attendance, behaviour or performance (Works Councils Act, article 27). That counts even if following people is not the aim. If a number is about a recognisable person, privacy rules apply as well. Do not judge this yourself: put it to your project lead before anything is built."
     ],
     "why": [
      "People who feel watched start to protect the number. Then it loses its value and trust is damaged.",
      "A screen that turns out not to be allowed has to go again, and that costs trust among the employees."
     ],
     "simpler": [
      "Imagine your own step counter pinned on the office notice board. You would walk differently, or simply leave it at home.",
      "Before a camera goes up on the shop floor you ask what is allowed. A screen that follows people is no different."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "after",
     "title": "An owner after you",
     "teach": [
      "A dashboard without an owner goes stale. Before building, agree on a dashboard owner: a person at the client who has time for it. That person checks whether it is used, adjusts definitions, removes what no longer serves and switches it off if need be.\n\nHand it over before you leave: where the data comes from, whom to ring when it breaks. If you find nobody, discuss with your project lead whether not to build, or to build with an end date."
     ],
     "why": [
      "You leave, the work stays. Whatever only you can keep up stops on the day you go."
     ],
     "simpler": [
      "A vegetable garden you lay out for someone stays green only if afterwards somebody is there to water and weed it."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "not",
     "title": "When a dashboard will not help",
     "teach": [
      "Sometimes there is enough information and still nothing happens: people are not allowed to step in, there is no capacity, no meeting where the decision falls, or nobody dares to say it. A new screen does not fix that.\n\nTalk over your hunch with your project lead first. Then bring it to the client together, as a question. See also “Which helper are you? Roles per Block and Schein”."
     ],
     "model": {
      "id": "perf.dashboards.owner.not",
      "after": 0
     },
     "why": [
      "A dashboard shows something; it gives nobody time, authority or safety. That calls for a different kind of work."
     ],
     "simpler": [
      "Suppose the office is cold and nobody is allowed to touch the heating. Hanging up a second thermometer will not make it any warmer."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "off",
     "title": "Switching off",
     "teach": [
      "Switch a dashboard off when the decision is gone, the meeting has stopped or another screen shows the same. Ask the readers whether they still use it. If you look in log files to see who opens it, you make people visible too.\n\nAnnounce a date, keep the definitions and agree how it can come back. Retiring numbers is taught in “An inherited board of 46 numbers”."
     ],
     "why": [
      "An abandoned screen keeps showing old numbers. Someone who happens to look may take them for true."
     ],
     "simpler": [
      "You take down a sign with an offer that has expired, or someone turns up at the counter for it."
     ],
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "evidence",
     "title": "Honest about evidence",
     "teach": [
      "Do not promise that a dashboard will improve results. Xie and colleagues (2022) reviewed 11 trials in healthcare, about the use of medicines and the ordering of tests. In 8 the dashboard stood alone, with mixed results. In 3 it was part of a wider package, and all three reported improvement. The authors call the evidence limited. We found no such trials in factories."
     ],
     "why": [
      "Promise too much and you lose credibility the moment the numbers stay put. Say what a screen does: it makes things visible."
     ],
     "simpler": [
      "A map helps you see the way ahead. Whether you actually set off and arrive depends on much more than the map."
     ],
     "ask": [
      "r4"
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. In the invoicing department of a parts manufacturer the manager asks for a screen with the backlog per employee, with names, for the team meeting. The team knows nothing about it. Invoices pile up because two managers have to approve them and rarely do. Nobody has been named as owner.",
      "ask": "What do you advise, and to whom first?",
      "reveal": "Your project lead first. The problem lies mainly in the approval, not in the employees, so names on a screen solve little and can damage trust. Propose: a team number with the waiting time for approval, after talking with the team, and with an owner. Ask whether the works council and privacy come into it."
     }
    }
   ],
   "said": "What you hear at a client: “Put the names on it, then at least everyone knows who is behind.”",
   "recall": [
    {
     "q": "A screen shows downtime per line, without names. Each line has one regular operator. What do you say to your project lead?",
     "options": [
      "“There are no names on it, so privacy plays no part here.”",
      "“It is about machines, so we need not ask anyone.”",
      "“Everyone can still see how one person works. Who should know this?”",
      "“I read up on the law, and as far as I can see it is allowed.”"
     ],
     "answer": "“Everyone can still see how one person works. Who should know this?”",
     "why": "With one regular operator, the line is a person. Then privacy and the works council may come into it. Your project lead discusses with the client who judges that."
    },
    {
     "kind": "all",
     "q": "Before you leave, you want the dashboard to keep working. Which things do you arrange? Choose all that are right.",
     "options": [
      "A person at the client with time to look after it",
      "A password for the dashboard that you keep yourself",
      "A note on the data sources and whom to ring on failure",
      "The agreement that the screen stays up for good"
     ],
     "answers": [
      "A person at the client with time to look after it",
      "A note on the data sources and whom to ring on failure"
     ],
     "why": "An owner and knowledge of source and failure keep it going. Knowledge that only you hold disappears, and a screen should be able to stop."
    },
    {
     "q": "The planners see every day which orders are behind. They then ask the shift leads to move things, who usually say no. What does that mean for your dashboard proposal?",
     "options": [
      "A better screen lets the planners see faster what is behind",
      "A screen with colours makes clear who is causing the backlog",
      "A dashboard with more detail would still give the planners more grip",
      "The bottleneck is authority, and a screen does not fix that"
     ],
     "answer": "The bottleneck is authority, and a screen does not fix that",
     "why": "The information is already there. What is missing is room to act, and someone has to take a decision about that."
    },
    {
     "q": "You want to know whether a dashboard is still used. IT can make a list of who opens it, with names. What do you do?",
     "options": [
      "Ask for the list, as it is about use and not about performance",
      "Leave the list and check with the readers whether it still helps them",
      "Ask for the list and throw it away as soon as you know",
      "Switch the dashboard off unannounced and see who rings"
     ],
     "answer": "Leave the list and check with the readers whether it still helps them",
     "why": "A list with names shows what each person does, even if you are not looking for that. Switching off unannounced hits exactly those who still need it."
    },
    {
     "q": "In a talk with your project lead present, the director asks you: “Is it proven that this dashboard will improve our results?” What do you answer?",
     "options": [
      "“Yes, research in healthcare shows that a dashboard improves results.”",
      "“No, research shows that a dashboard has no effect whatsoever.”",
      "“No. In healthcare, a screen by itself gave mixed results.”",
      "“Surely, as long as we discuss the numbers often enough in meetings.”"
     ],
     "answer": "“No. In healthcare, a screen by itself gave mixed results.”",
     "why": "That says what is known: results in healthcare were mixed, and trials of a wider package reported improvement. We know of no such trials in factories."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "A team leader says: “Put the backlog per person on the screen in the corridor.” What is the best first reply?",
     "options": [
      "“Shall we leave the names off and show the team as a whole?”",
      "“I will not do that, it is not decent towards your people.”",
      "“I will build it and let the works council look at it later.”",
      "“What do you want it to solve, and do your people know?”"
     ],
     "answer": "“What do you want it to solve, and do your people know?”",
     "close": "“Shall we leave the names off and show the team as a whole?”",
     "why": "This way you hear the aim, and whether the people know. Leaving names off is often right, but you do not know yet what he wants to solve. Refusing, or building already, skips the conversation."
    },
    {
     "kind": "order",
     "q": "The decision that a dashboard was made for no longer exists. Put the steps in order.",
     "items": [
      "Ask the readers whether they still use it",
      "Announce a date on which it stops",
      "Switch it off and keep the definitions"
     ],
     "why": "First learn whether anyone misses it, then warn, and only then switch off, with a way back."
    }
   ],
   "situation": {
    "scene": "Made-up situation. The team leader of an applications department wants a screen with the number of applications each employee has handled, with names. Your project lead asks you to take the first talk, and is there.",
    "ask": "What do you say to the team leader?",
    "model": "What do you want to achieve with it: share out help, or speak to someone? For help, the team’s backlog is often enough, with the oldest applications listed. Names on a screen touch trust, and maybe the works council and privacy. Shall we first ask the team what they need, and then choose?",
    "rubric": [
     "Asks about the aim behind the names",
     "Offers a team number as an alternative",
     "Involves the team and names the rules"
    ],
    "pushback": {
     "lines": [
      "Otherwise everyone hides behind the team. I want to see it.",
      "Once this dashboard is up, the numbers will go up, right?"
     ],
     "model": "I understand that you want to see where it gets stuck. That is better raised in a conversation than on a wall. I cannot promise that numbers improve by themselves: in healthcare a screen by itself gave mixed results. What we can do is look at which applications are left lying, and why.",
     "rubric": [
      "Takes the worry about the team seriously",
      "Promises no better results",
      "Offers another way to insight"
     ]
    }
   },
   "sayIt": "Say in 60 seconds which questions you ask before you build a dashboard that makes people visible.",
   "terms": [
    {
     "term": "Dashboard owner",
     "def": "The person at the client who looks after it, adjusts it and switches it off if need be."
    },
    {
     "term": "Visibility",
     "def": "Who can see what about whom through the screen."
    },
    {
     "term": "Right of consent",
     "def": "For certain decisions the employer needs the works council’s consent beforehand."
    }
   ]
  },
  {
   "id": "perf.dashboards.question",
   "gist": "Choose the question first and then the form: a line for movement, bars to compare, a table to look up.",
   "title": "Which question does this chart answer?",
   "pre": [
    {
     "q": "A team leader wants to know whether complaints have gone up over the past six months. She gets a table with six numbers. What does that cost her?",
     "options": [
      "Little, because a table gives the numbers accurately",
      "She can no longer find the numbers for the six months",
      "She has to compare the numbers herself to see the direction",
      "She mostly sees the latest month and misses the earlier ones"
     ],
     "answer": "She has to compare the numbers herself to see the direction",
     "why": "A table is good for looking up one value. How something moves, the reader has to work out alone."
    }
   ],
   "parts": [
    {
     "id": "line",
     "title": "A line for time",
     "teach": [
      "A chart answers a question. Choose the question first, then the form.\n\nDo you want to know how something moves, up, down or flat? Use a line chart. Earlier is on the left, later on the right, and higher means more. The points belong together in time, which is why a line may join them.\n\nNothing runs between separate teams or countries. So do not join team A to team B. A line of its own for each team is fine."
     ],
     "why": [
      "A line makes the eye follow a direction. With separate things in a row you see a direction that does not exist."
     ],
     "simpler": [
      "Think of the trail on a walking map: the dots join because you walked from one to the next. Between two different walks you draw no path."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "bars",
     "title": "Bars for comparing",
     "teach": [
      "Do you want to know which is bigger? Use a bar chart: the longest bar is the biggest. With names, such as teams, the bars are horizontal, so the name fits beside them. With months they stand upright (columns).",
      "Below are the same figures twice: fault reports in two districts, January to June. North has solid dots and filled columns, South has open circles and outlined columns. In the line you see that North climbs, from 14 to 26, while South stays around 22. In the columns you see per month which had more. In April that is North, with 21 against 20."
     ],
     "why": [
      "The eye compares the length of bars that start on the same line very well, even when the difference is small.",
      "With the two forms under each other you see that the same figures answer a different question."
     ],
     "simpler": [
      "Stand two children side by side against a wall and you see at once who is taller. Two bars next to each other work like that.",
      null
     ],
     "pictures": [
      {
       "id": "perf.dashboards.question.forms",
       "alt": "Fault reports from two districts over six months, drawn above as two lines and below as columns side by side."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "table",
     "title": "A table for looking up",
     "teach": [
      "Sometimes you do not want to see how it moves, but to know what it says. How many reports did South have in May? You look that up in a table.\n\nA table is strong on exact values and weak on patterns: the reader has to put the numbers side by side alone. So do not put more in it than someone will really look up."
     ],
     "why": [
      "From a bar or a point you read a value only roughly. Whoever has to use it, for instance to copy an amount, needs the number."
     ],
     "simpler": [
      "A timetable is a table. You do not check whether buses are getting more frequent, you look up the time of your own bus."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A grid operator counts reports per month. North: Jan 14, Feb 16, Mar 19, Apr 21, May 24, Jun 26. South: 22, 21, 23, 20, 22, 21. The table gives both numbers for each month.\n\nThree questions, three forms. Is North rising? The line. Who had more in April? The columns. Exactly how many did South have in May? The table: 22."
     },
     "pictures": [
      {
       "id": "perf.dashboards.question.table",
       "alt": "Table with, for each month from January to June, the number of reports in North and in South."
      }
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "number",
     "title": "One large number",
     "teach": [
      "Sometimes only one number counts, such as the number of faults open right now. Then it may be shown large.\n\nA number on its own says little. Put something next to it to compare with: the plan, last month or an agreed limit. “26 open” is different from “26 open, agreed is at most 20”.\n\nIf you want to see movement or differences between names, one large number is too little."
     ],
     "model": {
      "id": "perf.dashboards.question.number",
      "after": 0
     },
     "why": [
      "The reader sees at a glance whether to act. Without a comparison that is impossible."
     ],
     "simpler": [
      "If the doctor only gives you your blood pressure, you know nothing yet. You also want to hear what is normal. A number on a screen works the same way."
     ],
     "ask": [
      "r2",
      "r4",
      "c0"
     ]
    }
   ],
   "said": "What you hear at the client: “Just make a nice chart of it.”",
   "recall": [
    {
     "q": "An office manager has figures on how long applications wait. Which of his questions do you answer with a line?",
     "options": [
      "Did the waiting time get longer or shorter this year?",
      "Which team had the longest waiting time last month?",
      "How many days did application 88 wait altogether?",
      "Which of the three offices has the most people?"
     ],
     "answer": "Did the waiting time get longer or shorter this year?",
     "why": "Longer or shorter is a question about movement. You compare a team or an office with bars, and you look up a single application."
    },
    {
     "q": "A manager asks which of five depots has the most open jobs right now. Which form do you choose?",
     "options": [
      "One line running from depot to depot",
      "Horizontal bars, with the largest depot at the top",
      "Five lines, one per depot, over the past year",
      "One large number with the total of the five depots"
     ],
     "answer": "Horizontal bars, with the largest depot at the top",
     "why": "The question is which is bigger. A line between depots pretends something runs on, a year of movement answers another question and a total points at no depot."
    },
    {
     "kind": "match",
     "q": "Match each question with the form that suits it best.",
     "pairs": [
      [
       "Is the number of faults rising this year?",
       "A line"
      ],
      [
       "Which area has the most right now?",
       "Bars"
      ],
      [
       "On which day was report 88 made?",
       "A table"
      ],
      [
       "Are more open now than agreed?",
       "A large number with the limit"
      ]
     ],
     "why": "Movement asks for a line, bigger or smaller for bars, looking up for a table, and one state with a limit for a large number."
    },
    {
     "kind": "all",
     "q": "For which questions is a table the handiest form? Choose all that apply.",
     "options": [
      "What amount is still open for customer Jansen, to the euro?",
      "Is the number of open invoices rising this half year?",
      "What delivery date was agreed for order 4711?",
      "Which of four branches has the most open invoices?",
      "How many reports did customer Jansen make on 3 March?"
     ],
     "answers": [
      "What amount is still open for customer Jansen, to the euro?",
      "What delivery date was agreed for order 4711?",
      "How many reports did customer Jansen make on 3 March?"
     ],
     "why": "In those three you look up one exact value. Movement is easier to see in a line and a comparison between branches in bars."
    },
    {
     "q": "A shift leader asks for one large number on his screen. For which information does that suit best?",
     "options": [
      "The faults per month over the whole of the past year",
      "The date and place of the faults that are still open",
      "The faults of today, with the districts side by side",
      "The number of faults open right now, with the limit"
     ],
     "answer": "The number of faults open right now, with the limit",
     "why": "That is one state you can act on directly. The other three are a movement, a list and a comparison."
    }
   ],
   "practice": [
    {
     "chart": "perf.dashboards.question.pick",
     "q": "The manager asks which district had the most fault reports. Which chart answers that?",
     "options": [
      "A",
      "B",
      "C",
      "D"
     ],
     "answer": "B",
     "why": "Only chart B puts the districts side by side. A shows kinds of parts, C and D show months."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A team leader in an administration office says: “Just make a nice chart of our applications, for the monthly meeting.”",
    "ask": "What do you say?",
    "model": "Will do. Which question should the chart answer in that meeting? Whether the number is rising, then I make a line. Which kind of application comes up most, then bars. Do you want to look up single applications, then a table.",
    "rubric": [
     "Asks for the question first",
     "Names the form that goes with a question",
     "Promises no chart that shows everything at once"
    ],
    "pushback": {
     "lines": [
      "It does not matter which, as long as it looks good.",
      "Just put everything in, then everyone can choose."
     ],
     "model": "Looking good helps, but the meeting wants an answer. With everything in one chart, everyone has to search and nobody sees what is going on. Tell me the question you get most often, I start with that and then we look together.",
     "rubric": [
      "Stays friendly",
      "Explains what everything in one chart costs",
      "Proposes a first question to start with"
     ]
    }
   },
   "sayIt": "Explain in 30 seconds when you choose a line, bars or a table.",
   "terms": [
    {
     "term": "Line chart",
     "def": "A chart that joins points in time to show how something moves."
    },
    {
     "term": "Bar chart",
     "def": "A chart with bars or columns whose length shows the value, for comparing."
    },
    {
     "term": "Columns",
     "def": "Bars that stand upright, often used for months or weeks."
    }
   ]
  },
  {
   "id": "perf.dashboards.clean",
   "gist": "Build a chart in five choices: question, form, axis, order and title with labels; bars start at zero.",
   "title": "A chart you read at once",
   "pre": [
    {
     "q": "Two bars show 93 and 96 percent. The axis starts at 90. What is a hurried reader likely to think?",
     "options": [
      "That the two are about the same size",
      "That the first scores better than the second",
      "That the second is far better than the first",
      "That the two bars cannot be compared properly"
     ],
     "answer": "That the second is far better than the first",
     "why": "The reader compares lengths. From 90 the second bar is twice as long as the first, while the gap is 3 points."
    }
   ],
   "parts": [
    {
     "id": "eye",
     "title": "What the eye does well",
     "teach": [
      "People compare positions and lengths along the same line better than angles and areas. That came out of experiments by Cleveland and McGill (1986). With bars on one line you look at where they end. With a pie slice you judge an angle, with circles an area.\n\nSo bars or points on a shared axis are a safe first choice when someone has to see small differences."
     ],
     "model": {
      "id": "perf.dashboards.clean.eye",
      "after": 0
     },
     "why": [
      "Pick a form the eye judges badly and the reader has to read the numbers, so the chart does not help."
     ],
     "simpler": [
      "Two sticks standing on the floor you compare in one glance. Which of two round cakes is bigger is a guess."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "five",
     "title": "Five choices, in order",
     "teach": [
      "Build a chart in five choices. 1, the question. 2, the form that suits it. 3, the axis: where does it start. 4, the order of the bars. 5, the title and the labels.\n\nThis is a working order from practice, not a law. The same list serves to improve an existing chart: walk through the five."
     ],
     "why": [
      "With a fixed list you skip nothing. Start with colours and you find out late that the form does not fit."
     ],
     "simpler": [
      "It is like cooking from a recipe: first know what you make, then pick the pan, and only at the end plate it up."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "zero",
     "title": "Sorting and starting at zero",
     "teach": [
      "Put bars from large to small, unless the names have a fixed order, such as months.\n\nBars start at zero, because the length is the message. With a cut-off axis the length is no longer true.\n\nA line may start higher when the movement is the message. Then the axis values are visible and you say that the axis does not start at zero."
     ],
     "why": [
      "With bars the reader reads length, with a line direction. So the zero rule holds for bars and less strictly for a line."
     ],
     "simpler": [
      "Saw the same piece off the bottom of two planks and the shorter one suddenly looks much shorter. A cut axis does that too."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "labels",
     "title": "Labels and less decoration",
     "teach": [
      "Put the name by the bar or the line and the value close to it. A separate legend makes the reader look back and forth.\n\nRemove what shows no data: 3D, shadows, pictures, heavy lines. 3D adds nothing and in experiments costs a little accuracy. More on this is in “What makes a good KPI dashboard”.\n\nThe title says what the chart is about, or what the message is."
     ],
     "model": {
      "id": "perf.dashboards.clean.labels",
      "after": 0
     },
     "why": [
      "Everything that adds nothing still asks for attention. The reader needs that for the figures."
     ],
     "simpler": [
      "A road sign has the place name and the arrow, no curls around them. That is why you can read it while driving."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "pie",
     "title": "When a pie is fine",
     "teach": [
      "A pie chart can work when it is about a few parts of one whole, for example three kinds of complaint that together make up all complaints.\n\nExperiments disagree here: in one, pies and bars differed little; in another, people read stacked bars better. So a pie with a few slices is a choice, not a mistake.\n\nWith many parts, movement over time or comparing teams, choose bars or a line."
     ],
     "why": [
      "A pie shows at once that the parts together are the whole. Small differences between slices are hard to see."
     ],
     "simpler": [
      "A pizza in three pieces is clear at once. In twelve pieces of about the same size, nobody knows which is largest."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "beforeafter",
     "title": "Before and after",
     "teach": [
      "Below are the same six values, the share of orders on time per product group. First: the groups in no order and the axis from 60. Then: from high to low and from zero.\n\nIn the first chart the bar for shafts is about five times as long as the one for motors. In fact it is 91 against 66 percent."
     ],
     "why": [
      "Whoever sees before and after side by side understands what a choice does. That convinces more than explaining."
     ],
     "simpler": [
      "It is like a room before and after tidying up: exactly the same things are in it, yet now you find what you need within seconds."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A parts manufacturer wants to know which product groups are behind.\n• The question: how do the groups do next to each other?\n• The form: horizontal bars.\n• The axis: from zero.\n• The order: from high to low, so motors with 66 at the bottom.\n• Title and labels: “On time per product group”, with the name and the value by each bar. A legend below it is then not needed."
     },
     "pictures": [
      {
       "id": "perf.dashboards.clean.beforeafter",
       "alt": "Two bar charts of the same six product groups: first in no order with an axis from 60, then sorted from zero."
      }
     ],
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What you hear at the client: “You can see team B is far better, can’t you?”",
   "recall": [
    {
     "q": "A reader has to tell 31 and 34 percent apart. Which form helps him most?",
     "options": [
      "Two bars that start on the same line",
      "Two pies with one coloured slice in them",
      "Two circles that grow with a higher percentage",
      "Two areas that together fill a rectangle"
     ],
     "answer": "Two bars that start on the same line",
     "why": "The eye judges lengths from the same line better than angles or areas."
    },
    {
     "kind": "match",
     "q": "When you make a chart you choose four things. Match each choice with the mistake it prevents.",
     "pairs": [
      [
       "The form",
       "A line runs between separate teams"
      ],
      [
       "The axis",
       "A small difference looks very large"
      ],
      [
       "The order",
       "The reader has to search for the largest"
      ],
      [
       "Title and labels",
       "The reader looks back and forth at a legend"
      ]
     ],
     "why": "Each choice solves its own problem, so you walk through all of them."
    },
    {
     "kind": "all",
     "q": "Which charts may start above zero, as long as it says where the axis starts? Choose all that apply.",
     "options": [
      "Bars with the sick leave of five teams",
      "A line with the delivery time per week",
      "Columns with the sales of six months",
      "A line with the room temperature per hour",
      "Bars where small differences would not stand out"
     ],
     "answers": [
      "A line with the delivery time per week",
      "A line with the room temperature per hour"
     ],
     "why": "With a line the movement is the message. Bars and columns start at zero, even if differences then look small: that is how big they are."
    },
    {
     "q": "A chart has six colours, a shadow and a legend underneath. Which change helps the reader most?",
     "options": [
      "Making the legend larger, so it is easier to read",
      "Putting the names by the bars and removing the shadow",
      "Giving the bars brighter colours from the house style",
      "Adding a short explanation of the colours at the top"
     ],
     "answer": "Putting the names by the bars and removing the shadow",
     "why": "With the name by the bar nobody has to look back and forth, and the shadow showed no data."
    },
    {
     "q": "A colleague would like to use a pie chart. In which case is that easy to defend?",
     "options": [
      "The number of complaints in twelve months in a row",
      "The delivery score of nine branches you want to compare",
      "Three kinds of complaint that make up all complaints",
      "The delivery score of two teams you want to compare"
     ],
     "answer": "Three kinds of complaint that make up all complaints",
     "why": "A pie suits a few parts of one whole. Movement and separate scores are not parts of a whole."
    },
    {
     "kind": "best",
     "q": "A colleague gets an unclear chart and wants to improve it. What is the best first step?",
     "options": [
      "Put the bars from large to small, so the largest stands out",
      "Replace the colours with the house style colours of the client",
      "Add the values in a table underneath the chart",
      "Check which question the reader wants the chart to answer"
     ],
     "answer": "Check which question the reader wants the chart to answer",
     "close": "Put the bars from large to small, so the largest stands out",
     "why": "Without a question you do not know whether the form is right. Sorting helps, but comes after question, form and axis."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "You are making a new chart and have four things to choose. In which order do you answer these questions?",
     "items": [
      "Which question must the chart answer",
      "Which form suits that question",
      "Where does the axis start for that form",
      "Which title and labels finish the chart"
     ],
     "why": "The question decides the form, the form decides how the axis works, and the words come when the rest stands."
    },
    {
     "chart": "perf.dashboards.clean.two",
     "q": "This chart goes to senior management tomorrow. Which change do you make first?",
     "options": [
      "Let both of the bars start at zero",
      "Say below the chart where the axis starts",
      "Put team B at the top, as it is higher",
      "Let the axis run on up to 100 percent"
     ],
     "answer": "Let both of the bars start at zero",
     "why": "Now the bar of team B is three times as long, while it is 86 against 82. From zero the length is true. Sorting is good too, but comes after the axis. With a line below it or an axis up to 100, the bar of B stays three times as long."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A team leader shows a pie chart with the delivery score of eight teams. Each team has its own colour and there is a legend at the bottom. He says: “Looks fresh, doesn’t it? This one goes to the monthly meeting.”",
    "ask": "What do you say?",
    "model": "It looks well cared for. What should the meeting get from it: who is falling behind? Then I would use bars, from high to low, from zero, with the name beside each bar. Small differences are hard to see in a pie, and eight scores do not add up to one whole. Shall I draw it with the same figures? Then we can put them side by side.",
    "rubric": [
     "Asks which question the chart has to answer",
     "Explains why a pie does not fit here",
     "Offers a better version with the same figures"
    ],
    "pushback": {
     "lines": [
      "Bars are so dull, nobody looks at them.",
      "The colours are our house style, they have to be in it."
     ],
     "model": "I see that, it has to catch the eye too. With bars they see in a few seconds who needs help, and then the talk is about that. One colour from your house style is fine. Show both versions to a colleague and ask who is at the bottom.",
     "rubric": [
      "Takes the objection seriously",
      "Gives way where possible, such as on the colour",
      "Proposes a small trial with a reader"
     ]
    }
   },
   "sayIt": "Explain in 45 seconds why bars start at zero and a line does not always.",
   "terms": [
    {
     "term": "Cut-off axis",
     "def": "An axis that does not start at zero."
    },
    {
     "term": "Pie chart",
     "def": "A circle in slices that together make one whole."
    },
    {
     "term": "Legend",
     "def": "A separate list that explains what each colour or shape means."
    }
   ]
  },
  {
   "id": "perf.dashboards.dense",
   "gist": "For little space, choose between a bullet graph, small charts per team and a sparkline, and know what each loses.",
   "title": "Showing a lot in little space",
   "pre": [
    {
     "q": "In an overview with forty numbers the reader wants to see how each number moved over the past months. What is likely to work best?",
     "options": [
      "Forty large line charts under each other, one per number",
      "A gauge for each number with the reading of today",
      "An extra column with the value of one year ago",
      "A line as small as a word next to each number"
     ],
     "answer": "A line as small as a word next to each number",
     "why": "Large charts do not fit. A gauge or one old value does not show how it went in between."
    }
   ],
   "parts": [
    {
     "id": "bullet",
     "title": "The bullet graph",
     "teach": [
      "A bullet graph is a slim bar that shows one number: the value, a mark at the target and bands behind it such as poor, fair and good. Stephen Few designed it to replace the gauge.",
      "Below is one. The bar is actual: 82 percent on time. The upright line is target, 90. Behind them lie three bands: poor up to 75, fair from 75 to 85, good above that. The bar ends in the fair band and does not reach the line. So: fair, and not yet on target."
     ],
     "why": [
      "Value, target and verdict sit on one line. Several numbers under each other then take little room.",
      "With only the target you see that you are not there yet. The bands say how bad that is."
     ],
     "simpler": [
      "Think of a thermometer with a mark at the wanted temperature and coloured zones beside it. You see the reading and at once whether it is fine.",
      null
     ],
     "pictures": [
      {
       "id": "perf.dashboards.dense.target",
       "alt": "Bullet graph: the bar ends at 82 percent, in the fair band (75 to 85), before the target line at 90."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "multiples",
     "title": "The same chart per team",
     "teach": [
      "Small multiples are the same small chart, repeated per team, on the same scale. Below are six teams over twelve weeks, the share that was on time. The axis starts at 60, not at zero.\n\nTeam D has been sliding for weeks, the other five stay at their own level. Exact values are hard to read, and six little charts mean scrolling on a phone."
     ],
     "why": [
      "With the same scale you may compare heights. With six scales of their own every team looks equally dramatic."
     ],
     "simpler": [
      "Six pupils standing next to each other against the same ruler you compare directly. Give each their own ruler and you cannot."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.dense.teams",
       "alt": "Six small line charts, team A to F, twelve weeks on time on the same scale; only team D falls."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "spark",
     "title": "Trend as small as a word",
     "teach": [
      "A sparkline is a tiny line the size of a word, next to a number in a table or a sentence. Edward Tufte made the name known. It has no axis.\n\nThink of the line of team A from the previous part, as tall as these letters, after “Team A 86%”. You see the direction, not the level. How wildly it swings depends on the chosen scale.\n\nTwenty medical students judged complicated test results faster with sparklines than with a table. That proves nothing for companies."
     ],
     "model": {
      "id": "perf.dashboards.dense.spark",
      "after": 0
     },
     "why": [
      "In forty rows every number then gets a direction, without the table getting bigger."
     ],
     "simpler": [
      "It is like a little face after a message: in one second you see the mood, but not what exactly has happened to the person."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "choose",
     "title": "Choosing",
     "teach": [
      "Choose by what the reader has to do. The bullet graph shows now against target, but no movement. Small multiples show movement and compare teams, but hardly exact values. The sparkline shows direction, but no level.\n\nOn a phone two small charts fit side by side, one bullet graph per line and one sparkline in a table row."
     ],
     "why": [
      "Each form saves room by leaving something out. If you do not choose on purpose, the reader misses just what was needed."
     ],
     "simpler": [
      "Packing a small bag for one night: something has to stay at home whatever you do. The only question is what you will miss least on the way."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A maintenance manager at a grid operator wants three things on his phone: this week’s on-time delivery against the target, six areas over twelve weeks, and, in a list of thirty kinds of fault, which way they are heading.",
      "ask": "Which form do you choose for each wish, and what does he lose with it?",
      "reveal": "• This week against target: a bullet graph; he does not see the movement.\n• Six areas: small multiples on the same scale; exact values sit one click deeper.\n• Thirty kinds: a table with a sparkline per row and this week’s number; he does not see the earlier level."
     },
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "gauge",
     "title": "Readers used to gauges",
     "teach": [
      "Some readers are used to a gauge and find little bars strange. A gauge takes a lot of room for one number (“What makes a good KPI dashboard”).\n\nForce nothing. Put the gauge next to the bar for a few weeks, explain the bar in one sentence and let the reader answer his own question. If he still needs the gauge for one number, that is his choice. Do not promise he will read faster."
     ],
     "why": [
      "Someone who suddenly loses a familiar form stops looking. Side by side he can see for himself what he misses."
     ],
     "simpler": [
      "A new bike next to the old one: you try it for a stretch before you get rid of the old."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear at the client: “Just give me dials, everyone understands those.”",
   "recall": [
    {
     "q": "On a bullet graph, actual is at 71 and the target mark at 80. The bands: poor up to 60, fair up to 75, good above that. What do you read?",
     "options": [
      "Fair, and the target is not yet met",
      "Good, but the target is not yet met",
      "Fair, and lower than the week before",
      "Poor, because the target is not met"
     ],
     "answer": "Fair, and the target is not yet met",
     "why": "71 lies in the fair band and to the left of the target mark. Below target is not automatically poor. A bullet graph does not show how last week went."
    },
    {
     "q": "You make six small charts, and each team gets its own axis. What then goes wrong when comparing?",
     "options": [
      "The movement of a team can no longer be seen",
      "The same height no longer means the same value",
      "The weeks are no longer in their order in time",
      "The charts no longer fit on a phone screen"
     ],
     "answer": "The same height no longer means the same value",
     "why": "With axes of their own, a team at 70 can stand as high as another at 90."
    },
    {
     "kind": "all",
     "q": "Next to a team name stands a sparkline: a tiny line with the number over the last weeks, without an axis or figures. What can you get out of it? Choose all that apply.",
     "options": [
      "Whether the line rose or fell in the last weeks",
      "Whether the number moved more than five points",
      "Whether the last week was higher than the first",
      "Whether the team is now above or below the target",
      "How many points the team scores compared with another team"
     ],
     "answers": [
      "Whether the line rose or fell in the last weeks",
      "Whether the last week was higher than the first"
     ],
     "why": "You see direction. How much it moves, where the target lies and how others score, you only see with an axis or a number."
    },
    {
     "kind": "match",
     "q": "For a report you choose a display for each of four wishes. Which form suits which wish?",
     "pairs": [
      [
       "Judge one number against target and limits",
       "A bullet graph: one bar with a mark and shaded zones"
      ],
      [
       "See which of eight depots is slowly sliding",
       "Small multiples: the same small chart, one per group"
      ],
      [
       "Show inside a sentence that sales are rising",
       "Sparklines: tiny lines without axes"
      ],
      [
       "Look up the exact value of one week",
       "A table: rows and columns of figures"
      ]
     ],
     "why": "The bullet graph puts one number against target and limits, but shows no movement. In small charts on the same scale a sliding depot stands out at once. A sparkline fits in a sentence and shows only the direction. A chart gives a value only roughly; a table gives it exactly."
    },
    {
     "kind": "best",
     "q": "In a report you replaced round gauges, like those in a car, with slim bars that carry a target mark. A production manager says: “I don’t get those little bars, give me my gauges back.” What is the best reaction?",
     "options": [
      "“Let me explain how to read such a bar, then you will be fine.”",
      "“Fine, I will put the gauges back and we drop the bars.”",
      "“I will put both up for a few weeks. Tell me what you read.”",
      "“Research shows that gauges do not work, so get used to it.”"
     ],
     "answer": "“I will put both up for a few weeks. Tell me what you read.”",
     "why": "That way he can compare with his own question and choose for himself. Explaining is part of it, but with an explanation alone he loses his gauge without seeing what he gets for it.",
     "close": "“Let me explain how to read such a bar, then you will be fine.”"
    }
   ],
   "practice": [
    {
     "chart": "perf.dashboards.dense.four",
     "q": "Four teams, ten weeks, the axes start at 60. You can visit one team. Which team is sliding steadily?",
     "options": [
      "A",
      "B",
      "C",
      "D"
     ],
     "answer": "C",
     "why": "C falls week after week. B is low but stays level, A goes up and down and D sits high."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A department head wants to see on his phone the on-time delivery of six teams over twelve weeks. He says: “Put all six in one chart, with six colours.”",
    "ask": "What do you say?",
    "model": "On your phone six lines run across each other and you cannot see who is sliding. I suggest six small charts, all on the same scale. Then you still compare the teams, and a fall stands out at once. I put exact values one click deeper.",
    "rubric": [
     "Names the problem on a phone",
     "Proposes small charts on the same scale",
     "Says what gets lost and where it stays"
    ],
    "pushback": {
     "lines": [
      "Then I have to scroll. I want everything at once.",
      "It looks very small like this."
     ],
     "model": "I understand. Scrolling is the price for lines you can read. If you follow only a few teams at a time, we can put the two that change most at the top. Would you try that for a week and then decide?",
     "rubric": [
      "Acknowledges the objection",
      "States the price honestly",
      "Proposes a trial"
     ]
    }
   },
   "sayIt": "Explain in 45 seconds what a sparkline loses compared with a small chart.",
   "terms": [
    {
     "term": "Bullet graph",
     "def": "A slim bar with the value, a target mark and bands for how good it is."
    },
    {
     "term": "Small multiples",
     "def": "The same small chart repeated per group, on the same scale."
    },
    {
     "term": "Sparkline",
     "def": "A tiny line the size of a word, without an axis, showing the shape of a trend."
    }
   ]
  },
  {
   "id": "perf.dashboards.mislead",
   "gist": "In someone else’s chart, check the axis, a second axis, the period and missing groups, and hand back a better version.",
   "title": "Charts that mislead",
   "pre": [
    {
     "q": "A client shows a chart that gives a wrong impression. What do you assume to begin with?",
     "options": [
      "That the client wants to make the figures look nicer on purpose",
      "That it may well be unintended and still needs to change",
      "That a wrong impression is fine when the figures are correct",
      "That the figures underneath it are probably not correct"
     ],
     "answer": "That it may well be unintended and still needs to change",
     "why": "A default setting or a selection is quickly made. The picture is then wrong, even without bad intent."
    }
   ],
   "parts": [
    {
     "id": "axis",
     "title": "The axis",
     "teach": [
      "Here are the same figures twice: two suppliers, 72 and 75 percent on time. Wrong: the axis starts at 70. Right: from zero.\n\nIn the wrong chart the bar of B is about two and a half times as long as that of A. The real gap is 3 points. So with bars, first look where the axis starts."
     ],
     "why": [
      "The length is the message. A cut-off axis changes that message, even when every number is right."
     ],
     "simpler": [
      "Photograph two people of almost the same height and cut the picture off at their shoulders. Suddenly one of them looks a good deal taller than the other."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.mislead.axis",
       "alt": "Two bar charts of 72 and 75 percent: the first with an axis from 70, the second from zero."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "twoaxes",
     "title": "Two axes",
     "teach": [
      "A chart with a second axis on the right lays two numbers on top of each other. The maker picks both scales, and with that whether the lines seem to move together. The next card shows how that works.",
      "At the top, overtime and faults lie on top of each other. The short line above each axis shows which line belongs there: overtime on the left, from 100 to 200, faults on the right, from 29 to 34. The lines seem to climb together.\n\nBelow are the same figures, each from zero. The faults are now almost flat: from 30 to 33, a tenth more. Overtime went from 120 to 180, half as much again. So give each number its own panel, from zero."
     ],
     "why": [
      "In practice people quickly read lines that climb together as cause and effect. The drawing says nothing about that.",
      "The faults are the same figures twice. Only the scale makes the line steep or flat."
     ],
     "simpler": [
      "Lay two maps over each other that are each drawn to a different scale. By making one larger or smaller you can make almost any road line up.",
      null
     ],
     "pictures": [
      {
       "id": "perf.dashboards.mislead.measures",
       "alt": "Three line charts: with two cut-off axes overtime and faults climb almost alike; from zero, overtime clearly rises and the faults are almost flat."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "period",
     "title": "What the chart leaves out",
     "teach": [
      "Every chart shows a selection. Start it at a peak and you see a fall; start it in a dip and you see growth. So ask why the chart starts there and what came before.\n\nAlso check who is missing. When a branch, a shift or a product group has been left out, the total can look very different. Say what is missing and why."
     ],
     "model": {
      "id": "perf.dashboards.mislead.period",
      "after": 0
     },
     "why": [
      "The selection decides what the reader sees, and the reader does not know what is not shown."
     ],
     "simpler": [
      "A holiday photo without the building pit next to the hotel: nothing is faked, and yet the picture is wrong."
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "warning",
     "title": "Why a warning is not enough",
     "teach": [
      "A note saying “the axis does not start at zero” is not enough with bars. In five experiments by Yang and others (2021), people saw a bigger difference in cut-off bars. An explanation beforehand made that effect smaller, but it did not go away.\n\nSo with bars you change the chart itself. For a line the custom is looser: it may start higher, as long as you say so. But there too the difference looks bigger, as experiments by Correll and others (2020) showed. So always give the numbers."
     ],
     "why": [
      "The eye takes in the length before the reader reaches the footnote, and the picture sticks."
     ],
     "simpler": [
      "Put a sign next to an optical illusion saying that it is not true, and you still see it. Only a different drawing helps."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "better",
     "title": "Handing back a better version",
     "teach": [
      "Give the maker a corrected version next to the original, with the same figures and one sentence on what you changed. First ask what he wanted to show: often there is a real message that you can show honestly.\n\nHow to hold that conversation is in “The comparison senior management makes”. If the maker holds on and a decision hangs on it, go to your own project lead."
     ],
     "why": [
      "Criticism without an alternative leaves the maker with a problem. A better version can be used straight away."
     ],
     "simpler": [
      "If you point a colleague at a spelling mistake, he is helped more by the right word next to it than by only a red line underneath."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A quality team leader shows senior management bars of the scrap on three production lines: 4, 5 and 4 percent, with an axis from 3 and the title “Scrap in order”. Line 4, at 12 percent, is not there.",
      "ask": "What do you ask first, and what do you hand back?",
      "reveal": "First ask what he wants to say and why line 4 is missing; there may be a reason. Then hand back four bars, from zero and from high to low, with the same figures. The title could be “Three lines around 4 percent, line 4 at 12”. If there is a good reason to leave line 4 out, that reason goes on the chart."
     },
     "ask": [
      "r4",
      "r5"
     ]
    }
   ],
   "said": "What you hear at the client: “The figures are correct, so what is the problem?”",
   "recall": [
    {
     "q": "A slide has bars of 48 and 52, with the numbers beside them. The axis starts at 45. The maker says: “Everyone can read the numbers, right?” What do you say?",
     "options": [
      "“The numbers are right, but the second bar is over twice as long.”",
      "“Then it is fine, because with the numbers nobody gets it wrong.”",
      "“Then take the numbers off, they distract from the bars.”",
      "“Then nothing is wrong, as the gap really is four points.”"
     ],
     "answer": "“The numbers are right, but the second bar is over twice as long.”",
     "why": "From 45 one bar is 3 long and the other 7. The reader sees the length first. Correct numbers beside it do not make the picture honest."
    },
    {
     "q": "Two lines, each with an axis of its own, seem to move exactly together. What can you conclude from that?",
     "options": [
      "That the one number sets the other one moving",
      "Little, because the maker chose both scales",
      "That both numbers rise in the same proportion",
      "That both numbers come from the same system"
     ],
     "answer": "Little, because the maker chose both scales",
     "why": "With another scale the same data move apart. Matching lines can therefore be a choice of scale."
    },
    {
     "kind": "all",
     "q": "A colleague shows a chart that only starts in March and goes down. Which questions check whether the picture is fair? Choose all that apply.",
     "options": [
      "Why does the chart start in that month in particular?",
      "How do we hold on to this fall for the rest of the year?",
      "What did it look like in the months before?",
      "Which team managed to bring about this fall?",
      "Have any groups or branches been left out?"
     ],
     "answers": [
      "Why does the chart start in that month in particular?",
      "What did it look like in the months before?",
      "Have any groups or branches been left out?"
     ],
     "why": "The start month, what came before and who is missing decide what the reader sees. The other two questions already assume that the fall is real."
    },
    {
     "q": "A colleague leaves his bars on an axis from 60. Before the meeting he explains what such an axis does to the picture. Is that enough?",
     "options": [
      "Yes, after the explanation everyone judges the gap correctly",
      "Yes, as long as he also puts it below the chart",
      "No, the difference will still look too big",
      "No, the explanation makes the gap look even bigger"
     ],
     "answer": "No, the difference will still look too big",
     "why": "In experiments an explanation made the effect smaller, but it did not go away. What the reader sees, you change with another drawing."
    },
    {
     "kind": "best",
     "q": "A manager has made a chart that misleads. What is your best first step?",
     "options": [
      "Explain to him in private why the chart is not right",
      "Show your own version in the meeting itself instead of his",
      "Leave the chart as it is, because the figures themselves are right",
      "Ask what he wants to show and then show a better version"
     ],
     "answer": "Ask what he wants to show and then show a better version",
     "close": "Explain to him in private why the chart is not right",
     "why": "His message is the starting point of a better version. Only naming the mistake leaves him without an alternative."
    },
    {
     "kind": "match",
     "q": "Colleagues send you four charts that give a wrong picture. Match each mistake with the improved version you hand back.",
     "pairs": [
      [
       "Bars with an axis from 70",
       "Bars that start at zero"
      ],
      [
       "Two axes on top of each other",
       "Two panels with one scale each"
      ],
      [
       "A start month on the peak",
       "The whole year in view"
      ],
      [
       "A branch that is missing",
       "The whole company, or a line on who you left out"
      ]
     ],
     "why": "Each mistake has its own repair, with the same figures."
    }
   ],
   "practice": [
    {
     "chart": "perf.dashboards.mislead.year",
     "q": "A colleague wants to show only March to June with the title “Complaints falling”. What do you say, with the whole year in front of you?",
     "options": [
      "“March was a peak. Over the year I see no clear fall.”",
      "“Right, after March it goes down, so that title is fine.”",
      "“Start in January, then the title can stay as it is.”",
      "“Say below it that you start in March, then it is fine.”"
     ],
     "answer": "“March was a peak. Over the year I see no clear fall.”",
     "why": "Apart from March and April the months sit around 21. The fall comes from the chosen start. From January to June there is no fall either: 18 and 19. A note below it does not make the title true."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A maintenance team leader has made a chart with two axes for senior management: overtime from 200 to 260 hours a month, faults from 50 to 52. The lines almost coincide. “There you go,” he says, “overtime causes faults.” Your project lead asks you to talk it over with him first.",
    "ask": "What do you say?",
    "model": "It matters that overtime is climbing: 60 hours a month more. Faults went from 50 to 52. They seem to move together because of the two scales. What do you want senior management to decide? I can put the same figures in two panels, from zero. Then we lay those next to your version.",
    "rubric": [
     "Acknowledges what is right: overtime is climbing",
     "Explains that the two scales make the lines move together",
     "Asks what he wants to achieve and offers a better version"
    ],
    "pushback": {
     "lines": [
      "But then you no longer see the link.",
      "Senior management wants one chart, not two."
     ],
     "model": "There may be a link, but this drawing does not show it. We can check whether busy weeks really had more faults. Two panels fit on one slide. Show it to my project lead as well before the meeting; after that you tell senior management your story about the overtime yourself.",
     "rubric": [
      "Does not rule out the link, but does not call it proven",
      "Involves the project lead before senior management",
      "Leaves the story with the maker"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why a warning under a cut-off chart is not enough.",
   "terms": [
    {
     "term": "Second axis",
     "def": "An extra scale on the right, for a second number in the same chart."
    },
    {
     "term": "Selection",
     "def": "The period and the groups that a chart shows."
    }
   ]
  },
  {
   "id": "perf.dashboards.samelook",
   "gist": "Give actual, plan, last year and forecast one fixed look each, the same on every page.",
   "title": "Plan and actual, always the same",
   "pre": [
    {
     "q": "On page 1 of a report the plan is the dark bar, on page 2 the actual figure is. What is the biggest risk?",
     "options": [
      "The report looks messy and therefore less carefully made",
      "The maker has more work later to change the colours",
      "The reader has to look at the colour a bit longer on page 2",
      "A reader takes the plan for what really happened"
     ],
     "answer": "A reader takes the plan for what really happened",
     "why": "Someone who learned on page 1 what dark means carries it to page 2. Then they read a wish as a result."
    }
   ],
   "parts": [
    {
     "id": "kinds",
     "title": "Four kinds of number",
     "teach": [
      "Reports mostly hold four kinds of number.\n• Actual: what really happened.\n• Plan: what you set out to reach beforehand (sometimes called budget).\n• Last year: what really happened in the same period a year earlier.\n• Forecast: what you now think is going to happen.\n\nActual and last year have been measured. Plan and forecast have not: the plan was thought up beforehand, the forecast is an estimate made now."
     ],
     "why": [
      "A reader weighs a measured number differently from a wish or an estimate. So they need to see at a glance which one is in front of them."
     ],
     "simpler": [
      "Think of a walk. What you have walked, what you meant to walk, what you walked last time and where you think you will end up: four different distances."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "forms",
     "title": "One fixed look per kind",
     "teach": [
      "Agree how each kind looks and keep to it on every page. A common choice: actual is filled, last year is filled faintly (lighter, on white paper), plan is outlined, forecast is hatched (slanted stripes).\n\nName each series too: in a chart of two teams, outlined may simply be team two. Here, quarter three is on the left and is over, quarter four is on the right and still to come. That is why actual appears only on the left and forecast only on the right."
     ],
     "why": [
      "With a fixed look the reader learns the key once. After that they know the kind before they read the words."
     ],
     "simpler": [
      "Think of road signs. A round sign with a red rim means something is forbidden in every street. You do not have to learn it again per street."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.samelook.four",
       "alt": "Columns for quarter three and four: last year faint, plan outlined, actual filled in quarter three, forecast hatched in quarter four."
      }
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "gap",
     "title": "What a variance is",
     "teach": [
      "A variance is the difference between actual and plan. If a warehouse gets 188 orders out while the plan was 200, there is a variance of 12 orders, downwards.\n\nYou only see a variance if both numbers are in the same unit and cover the same period. One week next to a monthly plan says nothing. If you compare with last year instead of with the plan, say so."
     ],
     "why": [
      "“Twelve fewer” means something else against the plan than against last year. Without that addition each reader fills in their own."
     ],
     "simpler": [
      "You meant to be at the office at eight and it was a quarter past. The variance is fifteen minutes, measured against what you had planned."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "pages",
     "title": "Two pages side by side",
     "teach": [
      "Put two pages of a report side by side and look at the looks, even before the numbers. Does plan look the same on both pages? And actual?\n\nIf not, tell the person who makes the report, with both pages. Do not change just one chart yourself: the report would still not be right."
     ],
     "why": [
      "A reader leafs through. What they learned on one page they apply on the next."
     ],
     "simpler": [
      "Suppose red means hot on one tap and cold on the other. At the second tap you trust what you just learned, and you burn your hand."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.samelook.pages",
       "alt": "Two panels with actual and plan per month. On page 1 actual is filled and plan outlined, on page 2 the other way round."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A parts manufacturer has a monthly report. On page 1 (deliveries) actual is filled and plan outlined. On page 2 (repairs) it is the other way round.\n• Step 1: for each page you find which look goes with actual and which with plan.\n• Step 2: you see that they swap.\n• Step 3: you show the maker both pages and ask for the same look on every page: actual filled, plan outlined.\nThe numbers stay as they are."
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “Hang on, which colour was the plan again?”",
   "recall": [
    {
     "kind": "match",
     "q": "Match each sentence with its kind of number.",
     "pairs": [
      [
       "“In March we installed 410 meters.”",
       "Actual"
      ],
      [
       "“In January we agreed on 450 meters for March.”",
       "Plan"
      ],
      [
       "“As things are going, we will reach 430 in April.”",
       "Forecast"
      ],
      [
       "“A year ago, March stood at 390.”",
       "Last year"
      ]
     ],
     "why": "Measured in March is actual, agreed beforehand is plan, the current estimate is forecast and the same month a year earlier is last year."
    },
    {
     "kind": "all",
     "q": "Which of these numbers have been measured? Choose all correct answers.",
     "options": [
      "The number of faults recorded last month",
      "The number of faults agreed as the plan for this year",
      "The number of faults in the same month a year ago",
      "The number of faults the planner estimates for next month"
     ],
     "answers": [
      "The number of faults recorded last month",
      "The number of faults in the same month a year ago"
     ],
     "why": "Last month and a year ago are over and counted. An annual plan is a wish and an estimate is about what is still to come."
    },
    {
     "q": "It is October. A colleague draws November and December as filled bars, “because those numbers are almost certain”. In your report, filled means actual. What is right?",
     "options": [
      "The bars can stay, because almost certain is almost measured",
      "They should be outlined, because these months are not over yet",
      "They should be hatched, because it is an estimate made now",
      "The months before October should be hatched too, as the year is not over"
     ],
     "answer": "They should be hatched, because it is an estimate made now",
     "why": "What you now think will come is a forecast, however certain. Outlined is for the plan: what you set out to reach beforehand. The months before October have been measured and stay filled."
    },
    {
     "q": "A report maker gives the plan a different look on every page, always with a key. Why is that not enough?",
     "options": [
      "The reader has to work out again on each page what they see",
      "Most readers do not know what a key is or where to find it",
      "The key takes up too much room to show the numbers",
      "The key would then also have to sit in the same place on every page"
     ],
     "answer": "The reader has to work out again on each page what they see",
     "why": "A key helps on that one page, but someone leafing through reads by habit. With a fixed look they do not have to search."
    },
    {
     "q": "Plan for the week: 60 inspections. Actual: 52. The report also shows: last year 48. Which sentence is right?",
     "options": [
      "The variance from plan is 4 inspections, upwards",
      "There is no variance, because it is better than last year",
      "The variance from plan is 12 inspections, downwards",
      "The variance from plan is 8 inspections, downwards"
     ],
     "answer": "The variance from plan is 8 inspections, downwards",
     "why": "The variance from plan is actual minus plan: 52 and 60 differ by 8. Last year is a different comparison, and you say that separately."
    },
    {
     "q": "In your reports, actual is a filled bar, plan an outlined one and the forecast a hatched one. Page 1 shows actual filled and plan outlined, page 2 actual filled and forecast hatched, page 3 plan outlined and forecast filled. Which page must the maker change?",
     "options": [
      "Page 1, because the forecast is missing there",
      "Page 2, because the plan is missing there",
      "Pages 1 and 2, because they do not show the same kinds",
      "Page 3, because the forecast looks measured there"
     ],
     "answer": "Page 3, because the forecast looks measured there",
     "why": "On page 3 the forecast has the look of actual, so a reader takes an estimate for a result. A page does not have to show every kind."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "A colleague wants to draw the plan as a filled bar and actual as an outlined one throughout the report. Every page alike. What is the best answer?",
     "options": [
      "“Fine, as long as it is alike throughout, nobody will read it wrong.”",
      "“I would swap them: filled for actual is a widely used agreement.”",
      "“Do it differently per page, then the plan stands out well.”",
      "“Leave the look out and put numbers by the bars.”"
     ],
     "answer": "“I would swap them: filled for actual is a widely used agreement.”",
     "close": "“Fine, as long as it is alike throughout, nobody will read it wrong.”",
     "why": "Keeping it the same matters most. But readers see other reports too, where filled is often actual. With the common choice you keep them from making a mistake."
    },
    {
     "chart": "perf.dashboards.samelook.quiz",
     "q": "Your report uses filled for actual and outlined for plan. What is wrong with this page?",
     "options": [
      "The looks of actual and plan are swapped here",
      "The plan is set to the same number in both months",
      "There is no forecast for the month of July",
      "Actual ends above plan in June, and that cannot be"
     ],
     "answer": "The looks of actual and plan are swapped here",
     "why": "Actual is outlined here and plan filled. Someone who knows the fixed agreement takes 30 as measured, while it is the plan."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a parts manufacturer the controller says: “Every department can pick its own colours for plan and actual. That keeps it fun.” You are there for your project team.",
    "ask": "What do you say?",
    "model": "I see why departments want their own style. But someone who reads two reports then has to work out each time what is plan and what is actual. A mistake there is easily made. Shall we agree one look for the kinds of number, and leave departments free in the rest? I will talk it over with my project lead.",
    "rubric": [
     "Acknowledges the wish of the departments",
     "Explains the risk of confusion",
     "Proposes one look for the kinds and leaves the rest free"
    ],
    "pushback": {
     "lines": [
      "Our people already know their own colours. Why change that?",
      "Put a key on it and done, right?"
     ],
     "model": "Within your own department it often goes well. The trouble starts with people who read several reports, such as senior management. A key helps, but everyone then has to look it up each time. We can start small: the two reports you look at together, and then you decide.",
     "rubric": [
      "Takes seriously that the department knows its colours",
      "Points to readers of several reports",
      "Proposes a small step and leaves the choice to the client"
     ]
    }
   },
   "sayIt": "Explain in 30 seconds why plan and actual should have the same look everywhere.",
   "terms": [
    {
     "term": "Actual",
     "def": "What really happened, measured."
    },
    {
     "term": "Plan",
     "def": "What you set out to reach beforehand; sometimes called budget."
    },
    {
     "term": "Forecast",
     "def": "What you now think is going to happen."
    },
    {
     "term": "Last year",
     "def": "What really happened in the same period a year earlier."
    },
    {
     "term": "Variance",
     "def": "The difference between actual and plan."
    }
   ]
  },
  {
   "id": "perf.dashboards.variance",
   "gist": "Show the gap itself, colour it by good or bad and add the sign and the word.",
   "title": "Showing variances",
   "pre": [
    {
     "q": "In a report every number above plan is green and every number below it red. For which number does that go wrong?",
     "options": [
      "For costs, because above plan is bad there",
      "For sales, because above plan is good there",
      "For units sold, because those show a lot of variation",
      "It does not go wrong, as above plan is a good sign"
     ],
     "answer": "For costs, because above plan is bad there",
     "why": "Costs higher than planned are bad, even though the difference is a plus. Colour belongs to good or bad, not to plus or minus."
    }
   ],
   "parts": [
    {
     "id": "show",
     "title": "Show the gap itself",
     "teach": [
      "With plan and actual next to each other, the reader has to estimate the gap. So add the variance: actual minus plan, in units and in percent. 6 thousand euros above a plan of 50 thousand is 12 percent; you let the software work that out.\n\nThe chart shows plan and actual of the maintenance costs per month.",
      "A variance is not the same as variation. Variance: the gap between actual and plan. Variation: how much a number moves by itself. A variance can fall within the variation (“Reading a chart with limits”)."
     ],
     "model": {
      "id": "perf.dashboards.variance.show",
      "after": 1
     },
     "why": [
      "A number for the gap takes the arithmetic off the reader, who sees at once which month is furthest off.",
      "Someone who mixes up the two words looks for a cause of something that just goes up and down."
     ],
     "simpler": [
      "A receipt also shows your change. You do not have to work out yourself what you get back, and you see at once whether it can be right.",
      "Your journey time differs every day: that is variation. That you were ten minutes later today than you meant to be: that is a variance."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.variance.months",
       "alt": "Maintenance costs per month, January to April: plan outlined at 50, actual filled at 53, 48, 56 and 47."
      }
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "meaning",
     "title": "Good or bad, not plus/minus",
     "teach": [
      "Colour by meaning: green for a favourable variance, red for a bad one. A plus is good for sales and bad for costs. Agree per number which side is good, with whoever owns it.\n\nRed only says: worse than plan. One red week or month is no reason yet to look for a cause. First ask: was an agreed action line crossed, or is there a signal? See “A performance board that steers”.\n\nThe chart shows only the differences, without green and red on purpose. Read the word."
     ],
     "why": [
      "Someone who sees red thinks “wrong”. If red sits on good news, the colour loses its meaning."
     ],
     "simpler": [
      "Ten euros more in your pay is nice, ten euros more on your energy bill is not. The same plus sign, a different verdict."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.variance.diff",
       "alt": "Two panels with the difference per month. Costs: plus is bad. Sales: plus is good. Every month carries the word."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. The maintenance department of a grid operator had a plan of 50 thousand euros for March and spent 56 thousand.\n• Step 1: gap = actual minus plan = 56 minus 50 = plus 6 thousand.\n• Step 2: more cost is bad, so red, with the word “bad”.\n• Step 3: the software adds 12 percent above plan. You do not do that division yourself.\n\nIn February the gap was minus 2: less spent than planned, so “good”. Both words only say how the month stands against the plan. You do not look for a cause yet."
     },
     "ask": [
      "r2",
      "r3",
      "c0"
     ]
    },
    {
     "id": "scale",
     "title": "The same scale",
     "teach": [
      "If you put two charts side by side to compare them, give them the same scale: a bar of the same length then means the same difference. In the chart with costs and sales both run from −10 to +10.\n\nIf the numbers do not fit on one scale, show percentages, or say clearly that the scales differ. More about axes is in “Charts that mislead”."
     ],
     "why": [
      "Software often picks its own scale for each chart. Then a small gap looks as big as a large one."
     ],
     "simpler": [
      "Two photos of two children, one taken close up and the other from far away: from the pictures alone you cannot tell which child is taller."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "notonly",
     "title": "Never colour alone",
     "teach": [
      "Besides the colour, add a sign and a word. Plus or minus gives the direction, “good” or “bad” the verdict. A plus alone is not enough: it is bad for costs and good for sales.\n\nAbout 1 in 12 men of European descent has trouble telling red from green. A black-and-white print or bright sun on a phone takes the colour away too.\n\nTest it: turn the screen grey. Can you still see what is good and what is not?"
     ],
     "model": {
      "id": "perf.dashboards.variance.notonly",
      "after": 0
     },
     "why": [
      "Colour is fast, but not everyone sees it. A word works in any case."
     ],
     "simpler": [
      "In some board games every player has a pawn with its own colour and its own shape. Then someone who cannot tell the colours apart can join in too."
     ],
     "ask": [
      "r5",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “Surely everything that is green is good news?”",
   "recall": [
    {
     "q": "The plan of a warehouse said: 30 complaints at most. There were 34. How do you put that in the report?",
     "options": [
      "Plus 4, good",
      "Minus 4, good",
      "Plus 4, bad",
      "Minus 4, bad"
     ],
     "answer": "Plus 4, bad",
     "why": "Actual minus plan is 34 minus 30, so plus 4. More complaints than planned is bad."
    },
    {
     "q": "The plan is 50 hours of overtime a week. This week it was 52. Weeks of 44 to 57 hours are ordinary here. What do you say?",
     "options": [
      "There is no variance, because 52 is within the ordinary range",
      "There is a variance of 2 hours, within the ordinary variation",
      "The variation is 2 hours, because it is that far above plan",
      "There is a variance of 2 hours, so we look for the cause"
     ],
     "answer": "There is a variance of 2 hours, within the ordinary variation",
     "why": "The variance is the gap with the plan: 2 hours. The variation is how much the number moves by itself, here from 44 to 57. Both are true, and looking for a cause is too early here."
    },
    {
     "kind": "all",
     "q": "In which cases do you colour the variance red? Choose all correct answers.",
     "options": [
      "Scrap is 3 points higher than planned",
      "Sales are 5 percent higher than planned",
      "On-time delivery is 4 points lower than planned",
      "Energy costs are 6 percent lower than planned"
     ],
     "answers": [
      "Scrap is 3 points higher than planned",
      "On-time delivery is 4 points lower than planned"
     ],
     "why": "More scrap and less delivery on time are bad. Higher sales and lower costs are favourable."
    },
    {
     "q": "A warehouse holds 10 percent less stock than planned. The maker of the report asks you which colour that gets. What do you answer?",
     "options": [
      "Green, because less stock means less money tied up",
      "Red, because there is less than planned and that is a shortage",
      "No colour yet, until the owner says which side is good here",
      "Green or red per week, depending on how busy it was"
     ],
     "answer": "No colour yet, until the owner says which side is good here",
     "why": "Less stock can be good (less money tied up) and bad (orders that have to wait). Which side is good, you agree once with the owner of the number, and it stays that way."
    },
    {
     "kind": "best",
     "q": "The director wants to compare the variances of two teams, in two charts side by side. The software gives team A a scale up to 5 and team B up to 50. Both fit on one scale. What is best?",
     "options": [
      "Give both charts the same scale, even if the bars of A become small",
      "Leave the scales and state clearly next to them that they differ",
      "Give the charts a colour of their own, so that they are not mixed up",
      "Print the chart of team B smaller, so that the bars get shorter"
     ],
     "answer": "Give both charts the same scale, even if the bars of A become small",
     "close": "Leave the scales and state clearly next to them that they differ",
     "why": "With their own scales a gap of 4 for team A looks bigger than one of 30 for team B. A sentence is honest, but the eye still compares the lengths."
    },
    {
     "q": "A report shows variances with only red and green bars, without signs. Which improvement helps every reader?",
     "options": [
      "Choose brighter colours that stand out better on a screen",
      "Make the bars thicker, so the colour shows up larger",
      "Add a key that explains what red and green mean",
      "Put the value with plus or minus and “good” or “bad” by each bar"
     ],
     "answer": "Put the value with plus or minus and “good” or “bad” by each bar",
     "why": "Someone who cannot tell the colours apart gains nothing from brighter or larger areas or from a key. A sign and a word work without colour."
    }
   ],
   "practice": [
    {
     "chart": "perf.dashboards.variance.quiz",
     "kind": "all",
     "q": "A press shop shows four counts, each in percent above or below plan. More output is good; more scrap, overtime and complaints are bad. Which rows are bad news? Choose all correct answers.",
     "options": [
      "Scrap",
      "Output",
      "Overtime",
      "Complaints"
     ],
     "answers": [
      "Output",
      "Overtime"
     ],
     "why": "Scrap is 4 percent below plan: good. Output is 6 percent below and overtime 8 percent above: both bad. Fewer complaints is good."
    },
    {
     "q": "A report shows costs and sales with green and red bars, with a plus or minus by each bar. Someone prints it in black and white. Can you still see what is good?",
     "options": [
      "Yes, because the sign shows the direction and so the verdict too",
      "Yes, because red prints darker than green",
      "No, because the sign shows the direction, not the verdict",
      "No, because a plus or minus does not stand out on paper"
     ],
     "answer": "No, because the sign shows the direction, not the verdict",
     "why": "Plus 4 is bad for costs and good for sales. Without colour a word has to be there: good or bad. Whether red prints darker depends on the shades chosen."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A department head at a grid operator says: “Just make everything above plan green, that looks positive.” Your project lead asks you to answer.",
    "ask": "What do you say?",
    "model": "I understand you want to see good news. But for costs and faults, above plan is bad. If those are green, a reader thinks things are going well. Shall we agree per number which side is good, and put the colour on that, with plus or minus and a word next to it?",
    "rubric": [
     "Acknowledges the wish to show positives",
     "Names a number where more is bad",
     "Proposes agreeing the good side per number"
    ],
    "pushback": {
     "lines": [
      "Then my screen will soon be full of red. That is demotivating.",
      "Can’t we keep green and explain in the meeting what is bad?"
     ],
     "model": "A lot of red is unpleasant, but it says something about the plan or about the work, and you want to know that. An explanation in the meeting does not reach someone who only sees the screen. We can start gently: colour only the numbers you decide on, and leave the rest grey.",
     "rubric": [
      "Takes the worry about motivation seriously",
      "Points to readers without the explanation",
      "Proposes a limited first step"
     ]
    }
   },
   "sayIt": "Explain in 45 seconds what a colour in a variance means and how you show it without colour too.",
   "terms": [
    {
     "term": "Variation",
     "def": "How much a number moves up and down by itself; that ordinary movement is also called noise."
    },
    {
     "term": "Favourable variance",
     "def": "A difference from plan that is good, such as lower costs or higher sales."
    },
    {
     "term": "Same scale",
     "def": "The same length means the same difference in both charts."
    }
   ]
  },
  {
   "id": "perf.dashboards.standard",
   "gist": "Choose on purpose: a published standard, a one-page house rule or the tool defaults, and promise no more than is known.",
   "title": "Which standard fits here?",
   "pre": [
    {
     "q": "A company with six departments wants one way of reporting. A manager says: “Take an international standard, then we will read faster at once.” What is right?",
     "options": [
      "That is proven: with a standard everyone reads faster straight away",
      "That cannot be said, because a standard changes nothing about reading",
      "A standard can help, but the evidence for faster reading is thin",
      "A standard is meant for money figures, not for other figures"
     ],
     "answer": "A standard can help, but the evidence for faster reading is thin",
     "why": "We know of two studies, each with clear limits. A fixed meaning is useful, but a promise about speed goes beyond what was measured."
    }
   ],
   "parts": [
    {
     "id": "choices",
     "title": "Three choices",
     "teach": [
      "Broadly there are three choices. A published standard, such as IBCS (International Business Communication Standards), a public agreement on what business reports look like. Since June 2026 there is also an ISO standard, ISO 24896, for notation in business reporting, based on IBCS. A one-page house rule: your own short agreement. Or the tool defaults.",
      "The table shows what each choice gives and costs.\n• Published standard: worked out already, costs learning time.\n• One-page house rule: short and your own, but it takes upkeep: someone must maintain it, and nobody outside the company knows it.\n• Tool defaults: ready at once, but looks differ from chart to chart, because a tool often hands out colours in the order of the series."
     ],
     "why": [
      "Three choices, each with a price, make the talk concrete; “we should standardise something” does not.",
      "Whoever names only the advantages picks a standard that is then left lying."
     ],
     "simpler": [
      "For a recipe you can follow a cookbook, use your own note or just wing it. All three work, with a different risk.",
      "A cookbook is complete but you have to read it; your own note is short but you have to keep it up to date."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.standard.choices",
       "alt": "Table with three choices, published standard, one-page house rule and tool defaults, with what each gives and costs."
      }
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "gain",
     "title": "What a standard gives you",
     "teach": [
      "What you do get: every look has one meaning, and a new colleague can look it up. Little is known about faster reading. In a lab study 90 students did tasks with ordinary reports and with reports designed to IBCS. With IBCS they were faster and made fewer errors. It was written by a consultancy that designs such reports; we only read the summary.",
      "A study with twelve employees of one company compared a dashboard rebuilt to IBCS with the old one. On average they were faster, and right equally often over all tasks together. Looking up a single item was slower, and 6 of the 12 got it right, against 10 of the 12 on the old one. With twelve people such a difference can also be chance. It tested the whole design, not the looks alone."
     ],
     "why": [
      "Someone who sells what they studied has an interest in the result. That does not make it wrong, but it is a reason for care.",
      "An average hides tasks that get worse, such as looking something up in a long list."
     ],
     "simpler": [
      "When a maker says you walk faster in his shoes, you only really believe it once someone without a stake has measured it too.",
      "A new shop layout can be quicker to walk round as a whole and still make it much harder to find that one packet you came for."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "brand",
     "title": "Brand colours against meaning",
     "teach": [
      "Many companies want their brand colours in every chart. That clashes when a brand colour already means something: if the brand is red, red cannot also be “bad”.\n\nA workable split: brand style in the header and logo, numbers in calm tones, and colour for good or bad. Do not decide this yourself; put it to whoever looks after the brand style, together with your project lead."
     ],
     "model": {
      "id": "perf.dashboards.standard.brand",
      "after": 0
     },
     "why": [
      "A reader should learn something from a colour. Colour that mainly shows the brand asks for attention without saying anything."
     ],
     "simpler": [
      "If a company put all its signs in its brand colours, the exit signs too, you would no longer know which sign to follow in a fire."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "phone",
     "title": "The phone version",
     "teach": [
      "A phone fits less. Keep what carries meaning: the fixed look of each kind, plus or minus with good or bad, the names by the series and the period.\n\nWhat may go: gridlines, decoration, older months and a second chart. If something needed for the decision has to go, that screen is not suited to the phone."
     ],
     "model": {
      "id": "perf.dashboards.standard.phone",
      "after": 0
     },
     "why": [
      "Using other looks or colours on the phone makes the reader learn something twice."
     ],
     "simpler": [
      "A pocket-size travel guide leaves out the big photos, but the map, the symbols on it and the explanation of those symbols stay the same."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "choose",
     "title": "Choosing for this client",
     "teach": [
      "Choose on three questions. How many people and departments read the reports, outside the company too? Is there someone who keeps the agreement up to date? And can the tool do what you choose without much manual work?\n\nYou prepare the choice, with pros and cons; the client decides, and your project lead reviews it with you."
     ],
     "why": [
      "A standard that nobody maintains or that the tool cannot do dies after a few months."
     ],
     "simpler": [
      "A shared kitchen for two people needs no more than a note on the door, while a company canteen with many cooks needs a good deal more."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A grid operator with three departments. The reports also go to senior management and a regulator. A controller is willing to maintain them. The tool can do outlined and hatched bars after some setting up. There is no time for a long course. The old plan is coloured differently per department.",
      "ask": "Which choice do you put forward, and at what price?",
      "reveal": "One possible proposal: a one-page house rule that takes over the IBCS looks for actual, plan, last year and forecast, plus good or bad with sign and word. The controller keeps it. The price: you do not follow IBCS fully, so do not call it “to the standard”. If the regulator wants the standard itself, the proposal changes."
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “There is an ISO standard now, isn’t there? Then we just do that.”",
   "recall": [
    {
     "kind": "all",
     "q": "A client wants to put their own chart agreements on one page, a house rule, instead of following an international standard. You explain what that page of their own costs. What do you name? Choose all correct answers.",
     "options": [
      "The employees have to take a course for it",
      "Someone has to update it when something changes",
      "The software picks the colours in the order of the series",
      "Readers from outside still have to learn the looks"
     ],
     "answers": [
      "Someone has to update it when something changes",
      "Readers from outside still have to learn the looks"
     ],
     "why": "Upkeep and being unknown outside the company are the price of your own rule. A course goes rather with a full standard, and colours in series order are what you get when you agree nothing."
    },
    {
     "q": "A small department of eight people uses one report a week, internal only. Plan and actual keep changing looks in it, and that has led to two misunderstandings. Nobody wants a manual. What do you propose?",
     "options": [
      "Introduce the full international standard, with a course for everyone",
      "Leave the tool settings as they are and choose per report",
      "Leave the report as it is until the department grows",
      "A one-page house rule with a fixed look for each kind of number"
     ],
     "answer": "A one-page house rule with a fixed look for each kind of number",
     "why": "With few readers and few reports a short agreement of your own is enough. The standard costs a lot of time, and agreeing nothing lets the looks keep changing."
    },
    {
     "q": "IBCS is a set of fixed agreements on how to draw charts in reports. The director asks: “Will our people read faster with it?” Which answer is honest?",
     "options": [
      "“Yes, a study with 90 students proved that clearly.”",
      "“No, a study with twelve employees shows that it is slower.”",
      "“I do not know for your people; little research has been done on it.”",
      "“Yes, because it is now an ISO standard and those are tested.”"
     ],
     "answer": "“I do not know for your people; little research has been done on it.”",
     "why": "The study with students comes from a consultancy that designs such reports. In the one with twelve employees most were in fact faster, but not when looking something up. A standard is no proof that reading gets faster."
    },
    {
     "q": "In a client’s reports everything that is worse than plan is coloured red. Red is also his brand colour. Now he wants the bars of all actual numbers in red. What do you do?",
     "options": [
      "Draw the red bars, because the brand style comes before the numbers",
      "Pick another brand colour yourself and use it in the reports",
      "Use red and write underneath that here it only stands for the brand",
      "Explain that every number then looks bad, and where the brand can go"
     ],
     "answer": "Explain that every number then looks bad, and where the brand can go",
     "why": "With red bars every number looks worse than plan, a good one too. A sentence underneath does not solve that, because the reader sees the colour first. The brand colour can go in the header and logo. Whoever looks after the brand style decides; you and your project lead put it to them."
    },
    {
     "q": "A shift lead checks on his phone every day whether he has to step in. The chart is too full. What do you drop first?",
     "options": [
      "The plus and minus on the variances, because the colour says enough",
      "The names by the series, because the looks are familiar",
      "The bars from two years ago, because he does not steer by those",
      "The period, because everyone knows which month it is about"
     ],
     "answer": "The bars from two years ago, because he does not steer by those",
     "why": "Without those bars he can take the same decision. A reader needs signs, names and period to read the number properly."
    },
    {
     "kind": "best",
     "q": "A client wants to fix how their charts look. You are torn between a published standard and a house rule of one page. The client has little time and asks you for a proposal. What is the best first step?",
     "options": [
      "Ask who will keep the agreement up to date after you leave",
      "Write the house rule already and send it to the client afterwards",
      "Choose the standard, because it is worked out and needs no upkeep",
      "Set up the tool and let the choice drop"
     ],
     "answer": "Ask who will keep the agreement up to date after you leave",
     "close": "Write the house rule already and send it to the client afterwards",
     "why": "Without a maintainer every choice fades. A house rule can be written later, but first you need to know whether someone will carry it."
    }
   ],
   "practice": [
    {
     "q": "ISO 24896 is an international standard for charts in reports. Your reports follow a few looks from it, written down in your own house rule. A colleague tells the client: “We work to ISO 24896.” What is the problem?",
     "options": [
      "The client does not know it, so naming it tells him nothing",
      "You promise more than what the house rule really does",
      "Naming a standard is a matter for senior management",
      "The house rule is better, so the standard need not be named"
     ],
     "answer": "You promise more than what the house rule really does",
     "why": "Taking over a few looks is not the same as following the standard. Say what you do: your own rule, based on some of those looks."
    },
    {
     "kind": "match",
     "q": "Three clients want to fix how their charts look, for instance how plan and actual are drawn. Match each client with the approach that suits them best.",
     "pairs": [
      [
       "Reports for banks in five countries, with a team that maintains them",
       "A published standard"
      ],
      [
       "Three departments, internal only, with a controller to maintain it",
       "A one-page house rule"
      ],
      [
       "One chart for a one-week trial, after which it goes",
       "The tool defaults"
      ]
     ],
     "why": "Many readers outside the company and a team for it: then a standard others may know too is worth it. Internal only: a short rule of your own. For one week, making agreements is not worth the trouble."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A controller at a grid operator says: “I want that ISO standard. Then we no longer have to argue.” You are there with your project lead.",
    "ask": "What do you say?",
    "model": "A standard can settle the argument about looks, that is an advantage. Then someone has to maintain it and adjust the reports, and the tool must be able to do it. We do not know the ISO text in detail. Shall we first ask who reads the reports and who keeps them, and then put the choices to you with my project lead?",
    "rubric": [
     "Acknowledges the advantage of a standard",
     "Names the costs and what you do not know",
     "Asks questions before the choice and leaves it with the client"
    ],
    "pushback": {
     "lines": [
      "Everyone is moving to ISO anyway. Why invent something yourself?",
      "At least we will read faster then."
     ],
     "model": "Choosing a standard can be very sensible, especially if you share with outsiders. I just would not promise speed with it: I know of only two studies, and they were not about your people. We can look together at how your people read now, using a few real questions, and then again with the new look.",
     "rubric": [
      "Gives the standard a fair place",
      "Promises no speed",
      "Proposes measuring it yourselves"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds which three choices there are and what each one costs.",
   "terms": [
    {
     "term": "IBCS",
     "def": "International Business Communication Standards: published rules for what business reports look like."
    },
    {
     "term": "ISO 24896",
     "def": "ISO standard of June 2026 for notation in business reporting, based on IBCS."
    },
    {
     "term": "House rule",
     "def": "A company’s own short agreement, preferably on one page."
    },
    {
     "term": "Tool defaults",
     "def": "What software does when nobody changes anything."
    }
   ]
  },
  {
   "id": "perf.dashboards.convert",
   "gist": "Convert one department’s reports: start with a used report that has an owner, and promise only what you can deliver.",
   "title": "Converting one department’s reports",
   "pre": [
    {
     "q": "A department wants to draw its twelve reports with the same fixed looks for plan and actual from now on. Your project lead asks which report you would start with. What do you propose?",
     "options": [
      "The biggest report, because there is the most to gain there",
      "A report used weekly whose owner wants the new style",
      "The twelve in one go, so there is soon just one style",
      "The report nobody opens, because nothing can go wrong there"
     ],
     "answer": "A report used weekly whose owner wants the new style",
     "why": "A used report shows quickly what works, and an owner who wants it helps adjust. The biggest one, or all at once, raises the chance of getting stuck."
    }
   ],
   "parts": [
    {
     "id": "first",
     "title": "Which report goes first",
     "teach": [
      "When converting reports, do not start with the biggest one. Pick one that is used every week and has an owner who wants the new style. Then you find out quickly what works and get answers.\n\nKeep to one department. If it works there, you have something to show. Agree the choice with the department head and your project lead; you propose."
     ],
     "why": [
      "A report nobody reads teaches you nothing. A report without an owner is left lying after the trial."
     ],
     "simpler": [
      "If you renovate a house, you start with the room you use every day and where someone wants to think along, not with the attic."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "sidebyside",
     "title": "Old and new side by side",
     "teach": [
      "Deliver old and new side by side for a few weeks, with the same numbers. The chart shows the old report at the top and the new one below it: the old one drew plan filled and actual faint, the new one actual filled and plan outlined.\n\nSay beforehand how long this trial period lasts and who decides then. Without an end date both stay and everyone reads the old one."
     ],
     "why": [
      "Readers can check that nothing has dropped out. That saves distrust. It does cost double work for a while."
     ],
     "simpler": [
      "With a new route you keep the old one in your head the first few times, to check. After a few trips you trust the new one and let the old one go."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.convert.oldnew",
       "alt": "Two panels with the same numbers of team North and South: old with actual faint and plan filled, new with actual filled and plan outlined."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "slower",
     "title": "Readers who find it slower",
     "teach": [
      "If an experienced reader says “I am slower now”, take it seriously. From experience, not from research: let them try it for a few weeks and then look together at real questions.\n\nIn the study with twelve employees, eleven were faster on average on the new screen. The twelfth was slower, probably the most frequent user. All found the new one better suited; the old one was rated easier, and looking up one item was slower. Keep a table for those who look up single items."
     ],
     "why": [
      "“Harder” and “slower” are not the same. Measure it on the tasks they really do, then you know what to adjust."
     ],
     "simpler": [
      "A new keyboard feels awkward the first days. Whether you really type more slowly on it, you only see when you count."
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "exception",
     "title": "Who may allow an exception",
     "teach": [
      "There will be exceptions: a report for a customer, a chart in which the fixed look does not fit. Agree beforehand who may say yes: usually the owner of the house rule, at department level the department head or whoever they appoint. You do not decide yourself.\n\nWrite on the house rule what the exception is, why, who said yes and when you look again."
     ],
     "why": [
      "Without an agreement silent exceptions appear. After a year nobody follows the rule and nobody knows why."
     ],
     "simpler": [
      "Whoever may come home late agrees it with a parent, with a reason and for that one evening. It does not become a new house rule."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "promise",
     "title": "What you can honestly promise",
     "teach": [
      "Promise what is in your own hands: in these reports each kind of number looks the same everywhere, and good and bad show without colour. Do not promise faster or better decisions: there is little research, and it compared whole designs, not just the looks. It did not measure decisions at work.\n\nIf the department head wants to know more, measure it yourselves: a few questions, old and new, with the same readers. That is no proof, but it is a sign."
     ],
     "why": [
      "A promise that does not come true costs trust in the whole change, also in what does work."
     ],
     "simpler": [
      "A plumber promises to replace the leaking tap and that it will stay shut afterwards. He does not promise your water bill will halve."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. The customer requests department of a grid operator.\n• Report A: a thick monthly pack, kept by someone who is leaving.\n• Report B: the weekly overview with open requests, used every Monday, the team leader wants it.\n• Report C: a list in which staff look up a single request.",
      "ask": "Which report do you start with and what do you do with the other two?",
      "reveal": "Start with B: used weekly and an owner who wants it. A waits until there is a new owner. C stays a table: people look up single requests there; take over only the fixed names and signs. Put this to the department head, with your project lead, and say what you do not promise."
     },
     "ask": [
      "r4",
      "r5",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “I used to see it in one go, now I have to search.”",
   "recall": [
    {
     "q": "As a trial you will move one weekly report to fixed looks for plan and actual. Two reports are candidates. The first has the most readers, but its owner sees nothing in the change. The second has fewer, and its owner is keen. What do you propose?",
     "options": [
      "Start with the first, because most people see the difference there",
      "Start with the first, because the owner will come round once it is there",
      "Start with the second, because that owner helps you improve it",
      "Start with both at once, because then you can compare them"
     ],
     "answer": "Start with the second, because that owner helps you improve it",
     "why": "Both are used every week, so you learn from either. The difference is the owner: without their help the report is left lying after the trial."
    },
    {
     "q": "After three weeks of old and new side by side everyone still reads the old one. There was no end date. What do you do?",
     "options": [
      "Take the old report out of the folder without a message",
      "Withdraw the new report, because nobody wants it",
      "Let both stay, because everyone reads what suits them",
      "Agree a decision date with the owner and announce it"
     ],
     "answer": "Agree a decision date with the owner and announce it",
     "why": "Without an end date there is no reason to switch. Removing it quietly breeds distrust, and you do not know enough to withdraw, since nobody really tried."
    },
    {
     "q": "You have renewed a weekly report: the orders are now summed up in bars per week. An experienced planner looks up one order in it every morning and says: “This does not work.” What do you propose?",
     "options": [
      "Add the order list again, next to the bars",
      "Give him a few weeks to get used to the bars",
      "Put the bars in the old colours for him",
      "Put the whole weekly report back in the old form"
     ],
     "answer": "Add the order list again, next to the bars",
     "why": "His order is not in bars per week, so getting used to it does not help here. To look something up he needs a list; the rest of the report can stay new."
    },
    {
     "kind": "all",
     "q": "Charts in your reports have fixed, agreed looks. A team leader wants to draw one chart differently for a customer. What belongs to that? Choose all correct answers.",
     "options": [
      "Ask who may allow an exception and put it to that person",
      "Approve the exception yourself because it is just one chart",
      "Write down what the exception is, why and who said yes",
      "Name a date on which you check whether it is still needed",
      "Change the chart quietly so that no discussion follows"
     ],
     "answers": [
      "Ask who may allow an exception and put it to that person",
      "Write down what the exception is, why and who said yes",
      "Name a date on which you check whether it is still needed"
     ],
     "why": "An exception is possible, but it needs someone who may decide, a reason and a date. Approving it yourself or slipping it in makes the rule worthless."
    },
    {
     "q": "You are considering drawing a department’s reports in a new, fixed style. The department head asks: “What can you promise me if we do that?” What do you say?",
     "options": [
      "“That your people will take decisions in about half the time.”",
      "“That fewer errors will be made when reading the numbers.”",
      "“That plan and actual look the same throughout these reports.”",
      "“That your people will like the new reports better after a month.”"
     ],
     "answer": "“That plan and actual look the same throughout these reports.”",
     "why": "That is in your own hands. Nobody has measured faster decisions, fewer errors or nicer reading with these people."
    },
    {
     "q": "You want to draw reports in a new style from now on: filled for actual, outlined for plan. You want to know whether readers gain anything. What is an honest, small trial?",
     "options": [
      "Ask whether readers find the new style nicer than the old one",
      "Let the same readers answer real questions with old and new",
      "Cite a study by a seller as proof for this department",
      "Count how many fewer pages are now in the pack"
     ],
     "answer": "Let the same readers answer real questions with old and new",
     "why": "That shows what happens to their tasks. Liking it or the number of pages says nothing about reading, and another’s study is not a measurement with them."
    }
   ],
   "practice": [
    {
     "q": "You have drawn a report in a new style, with fixed looks for plan and actual. A reader finds that style “harder”, but answers your test questions with it just as fast and well as with the old one. What do you do?",
     "options": [
      "Set his view aside, since the measurement shows he is just as fast",
      "Repeat the measurement until he finds it easier",
      "Stop the whole conversion because one reader finds it hard",
      "Ask what he finds hard and put that next to the measurement"
     ],
     "answer": "Ask what he finds hard and put that next to the measurement",
     "why": "How it feels and how fast it goes are two things. What he finds hard can be a real point, for instance about something you did not measure."
    },
    {
     "q": "Six readers answered the same questions with old and new. Five were faster with the new report. What do you write to the department head?",
     "options": [
      "“The new style reads faster, we have now measured it ourselves.”",
      "“Five of the six were faster; about other readers we do not know.”",
      "“Six readers are too few, so the trial has given us nothing.”",
      "“With the new style the department will take decisions faster.”"
     ],
     "answer": "“Five of the six were faster; about other readers we do not know.”",
     "why": "You say what you saw, with whom, and where it stops. Six readers are a sign. From reading to deciding is another step, and you did not measure that."
    },
    {
     "kind": "match",
     "q": "Your fixed looks for charts are written on one page, the house rule. When a chart differs from it, you note that there. Three of those notes are not complete. Match each note with what is missing.",
     "pairs": [
      [
       "“Chart 4 differs. The department head said yes. We look again in June.”",
       "The reason"
      ],
      [
       "“Chart 4 differs, the customer reads it this way. We look again in June.”",
       "Who said yes"
      ],
      [
       "“Chart 4 differs, the customer reads it this way. The department head said yes.”",
       "When you look again"
      ]
     ],
     "why": "Without the reason nobody can see later whether it still holds. Without the name nobody knows who decided. Without the date the exception stays for ever."
    }
   ],
   "situation": {
    "scene": "Made-up situation. The team leader of the customer requests department says: “After two weeks I want to go back. Everyone complains that the new report reads more slowly.” Your project lead asks you to respond.",
    "ask": "What do you say?",
    "model": "I want to take that seriously. On which questions is it slower, and for whom? Perhaps a table helps those who look up single requests. Shall we deliver both for two more weeks and then look at a few real questions? After that you decide with the department head, and I will talk it over with my project lead.",
    "rubric": [
     "Takes the complaint seriously and asks about tasks",
     "Offers a table or a trial period with an end date",
     "Leaves the decision with the client and involves the project lead"
    ],
    "pushback": {
     "lines": [
      "Didn’t the study say it was faster?",
      "And if it is still like this after two weeks?"
     ],
     "model": "There was a small study in which most were faster, but looking something up was slower, and they were not your people. That is why we look at your own questions. If it stays slower, we adjust that part or keep the old look there, and we write that down.",
     "rubric": [
      "Gives the study no more weight than it has",
      "Says what happens if it does not improve",
      "Promises no outcome"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you convert one department’s reports and what you do not promise.",
   "terms": [
    {
     "term": "Converting",
     "def": "Putting existing reports into the agreed style, with the same numbers."
    },
    {
     "term": "Exception",
     "def": "A place where the agreement is deliberately not applied, with a reason and an end date."
    },
    {
     "term": "Trial period",
     "def": "An agreed time in which old and new exist side by side."
    }
   ]
  },
  {
   "id": "perf.dashboards.readboard",
   "gist": "Read a team board row by row, safety first: the number, the plan, the trend and then the action.",
   "title": "Reading a team board",
   "pre": [
    {
     "q": "A team board shows only “46 crates” under delivery. What do you need most to know whether that is good?",
     "options": [
      "How many crates the other team sent off",
      "Who in the team got the crates ready",
      "The plan: how many crates were due",
      "A bigger chart with clearer colours"
     ],
     "answer": "The plan: how many crates were due",
     "why": "With nothing agreed beforehand, 46 is just a count. With the plan next to it you see whether something is up."
    }
   ],
   "parts": [
    {
     "id": "hangs",
     "title": "What is on it",
     "teach": [
      "A team board is a board at the workplace where a team keeps track of its own work. It can be a whiteboard or a screen.\n\nEach subject usually has four things: the number (what came out), the plan (what should have come out), the trend (how the last weeks went) and the action (who does what, and when). A name next to an action says who picks it up. It is not a verdict on that person."
     ],
     "why": [
      "A number on its own does not say whether it is good. Plan, direction and action turn it into something a team can work with."
     ],
     "simpler": [
      "Think of being ill: what the thermometer reads, what is normal, whether it has been going up for days and what you do about it."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "rows",
     "title": "The four rows",
     "teach": [
      "On a team board the numbers are often sorted as SQDC (safety, quality, delivery, cost).\n\n• Safety: accidents, near misses, dangerous spots.\n• Quality: is it right first time? Think of rejects and complaints.\n• Delivery: is it on time and enough?\n• Cost: what the work costs, such as overtime or wasted material.",
      "Safety comes first, because someone can get hurt there. A safety event gets its own line and you report it separately, never as an aside to a late order.\n\nSome teams add a row, for example for people. Which numbers go in a row is in “Choosing and retiring numbers”."
     ],
     "why": [
      "With fixed rows everyone knows where to look, and it shows when a team measures only one side of the work.",
      "Inside a sentence about a late load, a reader slides straight past the danger."
     ],
     "simpler": [
      "Think of a car inspection: brakes, exhaust, lights. Each says something different about the same car, and good lights do not make up for bad brakes.",
      null
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "order",
     "title": "The reading order",
     "teach": [
      "Start at the top, with safety. Then read each row in a fixed order: first the number, then the plan, then the trend, then the action. Keep the trend short: rising, falling or steady.\n\nSay it as one short account: this is what came out, this was agreed, this is how the last weeks went, and this is what someone is doing about it.\n\nThis order and these words are habits from practice, not a standard."
     ],
     "why": [
      "That way the listener first knows what is going on. An action without that start sounds like an order out of nowhere."
     ],
     "simpler": [
      "Think of a weather report: first what it is now, then what is normal for the time of year, then the line over the week, and only then whether to take a coat."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.readboard.board",
       "alt": "Table of a team board with the rows safety, quality, delivery and cost, each with number, plan, trend and action."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. The press section of a parts manufacturer. On Tuesday morning the team leader reads Monday’s board aloud, row by row: the status (number, plan, trend) and the action.\n\nSafety, accidents: 0, plan 0, steady. Action: none.\nQuality, rejected parts: 5, plan 2, red, rising. Action: “die shifted, Ali resets it at 10:00”.\nDelivery, crates: 46, plan 50, red, steady. Action: “steel late, Noor calls at 9:00”.\nCost, hours of overtime: 4, plan 6, falling. Action: none.\n\nWith rejects and overtime, lower is better. That is why 5 against a plan of 2 is red, and 4 against a plan of 6 is not. More on this is in “Showing variances”."
     },
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "normal",
     "title": "Normal or not",
     "teach": [
      "On a good board you see at a glance what is normal and what is not. Normal: things run as agreed. Abnormal: the plan was missed, something is missing or something is dangerous.\n\nTeams often colour this green and red. Add a word or a sign, because not everyone can tell those two colours apart.",
      "Red only says it is not according to plan. It does not say why, and not that someone did something wrong.\n\nDanger is separate. If someone could get hurt, you go straight to the supervisor on the floor, even when the whole board is green. What you write at a red is in “A performance board that steers”. The colours of a project are in “Honest status”. The order of a daily start belongs to the module Rhythm and reviews."
     ],
     "why": [
      "A team has little time at the board. What is off has to stand out by itself, so that the talk goes there.",
      "Someone who reads red as blame will rather avoid it than show it."
     ],
     "simpler": [
      "Think of a warning light in a car. You do not have to check every component: what needs attention announces itself.",
      null
     ],
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear on the floor: “That board is there, but what does it actually say?”",
   "recall": [
    {
     "kind": "match",
     "q": "A team board in a warehouse. Match each line to what it is.",
     "pairs": [
      [
       "“180 orders packed yesterday”",
       "The number"
      ],
      [
       "“200 orders a day agreed”",
       "The plan"
      ],
      [
       "“A bit lower three weeks running”",
       "The trend"
      ],
      [
       "“Mo restocks the boxes before 7:00”",
       "The action"
      ]
     ],
     "why": "What came out is the number, what was agreed is the plan, the direction over weeks is the trend, and who does what is the action."
    },
    {
     "q": "A team tracks on its board: orders on time, rejected items and overtime. Which subject that belongs on a team board is missing?",
     "options": [
      "Safety: nothing is about injury or danger",
      "Cost: there is no amount in euros anywhere",
      "Delivery: it does not say how much was ordered",
      "Quality: there is nothing about customers"
     ],
     "answer": "Safety: nothing is about injury or danger",
     "why": "On time is delivery, rejects are quality and overtime is cost. None of the three is about someone getting hurt."
    },
    {
     "kind": "order",
     "q": "At a grid operator you read the delivery row on the team board aloud, about installing meters. Put your sentences in an order that someone without the board can follow.",
     "items": [
      "“31 meters were installed yesterday.”",
      "“That is four fewer than the 35 that had been agreed.”",
      "“That shortfall has been growing a little for three weeks.”",
      "“Because the shortfall is growing, Daan finds out why at 10:00.”"
     ],
     "why": "First the number, then the plan beside it, then the trend of the gap and last the action that follows from it."
    },
    {
     "kind": "all",
     "q": "You walk past a packing table and look for anything that is not as it should be. Which things are abnormal? Choose all that are right.",
     "options": [
      "30 boxes were packed and the plan was 40",
      "40 boxes were packed and the plan was 40",
      "The space for today’s number is empty",
      "The team was busy and met its plan",
      "An open blade is lying on the packing table"
     ],
     "answers": [
      "30 boxes were packed and the plan was 40",
      "The space for today’s number is empty",
      "An open blade is lying on the packing table"
     ],
     "why": "A missed plan, a missing number and something dangerous are abnormal. Meeting the plan is normal, on a busy day too. Someone can get cut by the blade: tell the supervisor on the floor at once."
    }
   ],
   "practice": [
    {
     "q": "A team board has fixed rows, such as safety, delivery and cost. A forklift nearly hit someone, so a load left late. In the delivery row the team leader writes: “load late, near collision”. What do you suggest?",
     "options": [
      "“Leave it like that, the late load came from that event.”",
      "“Put it under cost, because late delivery costs money.”",
      "“Take the collision off, nobody was actually hit.”",
      "“Give the near miss a line of its own under safety.”"
     ],
     "answer": "“Give the near miss a line of its own under safety.”",
     "why": "A near miss belongs under safety and stands on its own. As an aside to a late load it gets too little attention. Do not wait for the board: report it to the supervisor on the floor at once."
    },
    {
     "q": "At the board the team leader starts with: “Noor calls the supplier.” A new colleague asks: “What for?” What should she have said first?",
     "options": [
      "Who in the team had missed the delivery",
      "What came out and what had been agreed",
      "How long Noor’s phone call is going to take",
      "Which actions were still open last month"
     ],
     "answer": "What came out and what had been agreed",
     "why": "With the number and the plan the colleague knows what is going on. Then he understands what the action is for."
    },
    {
     "q": "Every row on the board is green. An operator tells you he nearly got trapped while loading. What do you do?",
     "options": [
      "Write it on the board and mention it at tomorrow’s meeting",
      "Ask him to add it to the board himself when he can",
      "Go with him to the supervisor on the floor right away",
      "Change nothing, as the safety row shows green"
     ],
     "answer": "Go with him to the supervisor on the floor right away",
     "why": "Danger does not wait for the board or the next meeting. A green row says nothing about what has just happened."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a depot of a grid operator a new mechanic stands in front of the team board. “All those boxes,” he says, “what am I supposed to do with them?” The team leader is away for a moment.",
    "ask": "What do you explain?",
    "model": "The board belongs to your team, for the work you are doing now. We start at the top with safety. In each row you see what came out, what was meant to, how the last weeks went and who is doing something about it. Look, under delivery: 18 jobs, 20 planned, and Kim is sorting out the material. What you put on the board is best checked with your team leader.",
    "rubric": [
     "Explains the rows and the reading order in plain words",
     "Shows it on one row of the board",
     "Points to the team leader for what this team has agreed"
    ],
    "pushback": {
     "lines": [
      "That board is for the boss, surely, not for me.",
      "And if something goes red because of me, do I get a telling-off?"
     ],
     "model": "You are the first to know what got in the way, so it is yours too. Red means the plan was not met, not that someone did something wrong. How your team deals with red is for your team leader to say. Shall we ask him together later?",
     "rubric": [
      "Explains why the board is the mechanic’s too",
      "Says what red does and does not mean",
      "Promises nothing for the team leader and suggests asking him"
     ]
    }
   },
   "sayIt": "Explain in 45 seconds how you read a team board.",
   "terms": [
    {
     "term": "Team board",
     "def": "A board at the workplace where a team keeps its own numbers, plan, trend and actions."
    },
    {
     "term": "SQDC",
     "def": "Safety, quality, delivery, cost: four fixed rows on many team boards."
    },
    {
     "term": "Trend",
     "def": "The direction of a number over several weeks."
    },
    {
     "term": "Abnormal",
     "def": "Not as agreed: the plan missed, something missing or something dangerous."
    }
   ]
  },
  {
   "id": "perf.dashboards.board",
   "gist": "A board steers when you see in a minute whether the team is on schedule, and every red has an action or note beside it.",
   "title": "A performance board that steers",
   "pre": [
    {
     "q": "What should a passer-by be able to see on a team’s performance board within about a minute?",
     "options": [
      "The team’s full set of KPIs, for full transparency on the board",
      "The team’s ranking against the other teams in the plant this month",
      "Whether the team is on plan today, and what is being done where it isn’t",
      "The full monthly report, printed and pinned up for anyone to read"
     ],
     "answer": "Whether the team is on plan today, and what is being done where it isn’t",
     "why": "If you see that the team is twelve pieces behind and who will solve that this afternoon, the board works. If everything is on it, nobody can read it in a minute."
    }
   ],
   "parts": [
    {
     "id": "minute",
     "title": "Steering in a minute",
     "teach": [
      "Daily management means keeping the normal work at its standard every day: plan, check, react. Its visible tool is the performance board at the team’s own area, the tier 1 board in a ladder of short daily meetings. That ladder, with escalation between levels, is in Land (Tiered meetings and escalation).\n\nA board steers if a passer-by sees in about a minute whether the team is on plan, where it isn’t, and who is doing what about it. The minute is a rule of thumb.",
      "The board shows plan against actual for each number, often in the rows SQDC: safety, quality, delivery, cost. What is on it and how to read it is in “Reading a team board”. This lesson is about what happens next: putting things right.\n\nA trend of the last weeks and an action list with owner and date belong on it too."
     ],
     "why": [
      "A board that takes long to study gets skipped. Then the reaction comes too late or not at all.",
      "Plan next to actual shows the gap, and the action list shows whether someone is picking it up."
     ],
     "simpler": [
      "Think of the departures board at a station. You glance up and know whether your train is on time and what you need to do.",
      null
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "red",
     "title": "Every red: action or note",
     "teach": [
      "Each day is marked red or green against the target. The rule that makes it work: every red has an action or a note next to it.\n\nAnything serious, such as a safety incident, is always looked into, red or not.\n\nMissed hour or day: write the reason next to it; if it keeps coming back, it becomes an action with an owner. Limits and signals are in “Where do you set the action line?” and “Signals and noise in the review”.",
      "Weekly or monthly KPI:\n• Action line crossed, do what was agreed.\n• Otherwise: is there a signal? Yes: check the count, then find the cause. No: note “within normal variation, no action this week” (or: this month).\n• No chart with limits yet, or fewer than about ten points: “too early to tell”, with who arranges the chart and when you look again.\n• Level not good enough, signal or not: improvement project."
     ],
     "model": {
      "id": "perf.dashboards.board.red",
      "after": 1
     },
     "why": [
      "You still know a reason when it has just happened, and someone can still help. A week later it is guesswork.",
      "One red week can be chance. Whoever still looks for a cause in it changes something that was not broken."
     ],
     "simpler": [
      "Think of a flat tyre: you note that reason at once. A month with slightly higher fuel costs than usual does not need picking apart straight away.",
      null
     ],
     "ask": [
      "r2",
      "r4",
      "c1"
     ]
    },
    {
     "id": "hourly",
     "title": "The hour-by-hour chart",
     "teach": [
      "The hour-by-hour chart shows, for every hour, the planned count, the actual count and, when behind, the reason. David Mann describes it in Creating a Lean Culture as a tool that lets a supervisor react within the hour instead of the next day.",
      "Many practitioners want it filled in by hand at the line: the person who writes the number sees the miss.\n\nThe plan per hour follows from the working minutes and the takt: the time you have per unit to meet demand. Divide the working minutes of that hour, without breaks, by the takt. More is in “Takt, cycle and lead time”."
     ],
     "why": [
      "Looking every hour leaves time to do something the same day. A daily total comes too late for that.",
      "A plan that ignores breaks turns red without anything having gone wrong."
     ],
     "simpler": [
      "Think of a long walk with stops. Check your watch at each stop and you can still speed up. Check it only on arrival and you cannot.",
      null
     ],
     "pictures": [
      {
       "id": "perf.dashboards.board.hours",
       "alt": "Table of three hours with plan, actual and reason: 40 and 38, 40 and 29, 30 and 27."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. An assembly cell works to a takt of 1.5 minutes per unit. Every hour the team leader fills in plan, actual and reason.\n\nHour 7–8, no break: plan 60 / 1.5 = 40, actual 38. Reason: “jig changed”.\nHour 8–9: plan 40, actual 29. Reason: “waiting for housings”, the third time this week. At 8:45 the cell stands still and the team leader calls logistics; at 9:04 the housings arrive.\nHour 9–10, 15-minute break: plan 45 / 1.5 = 30, actual 27. Reason: “started at 9:04”.\n\nThe assembly cell per hour, plan and actual: 40 and 38, 40 and 29, 30 and 27. Together 94 of 110, so 16 behind. At the 10:00 meeting the action list gets: “Housings at the cell by 6:45, check for a week. Owner: logistics lead.”",
      "split": "The assembly cell per hour, plan"
     },
     "ask": [
      "r0",
      "r3"
     ]
    },
    {
     "id": "leaders",
     "title": "Leaders who follow up",
     "teach": [
      "Mann names four elements of lean management: leader standard work, visual controls, daily accountability and leadership discipline. The board is a visual control: it shows normal against abnormal at a glance. On its own it is wallpaper; it works only if leaders look at it at fixed times and follow up the actions.\n\nThe other elements are in Land (Leader standard work and the gemba walk).",
      "In practice it looks like this.\n• Leader standard work: the manager has a fixed round.\n• Daily accountability: whoever has an action says where it stands.\n• Discipline: the round happens when it is busy too.\n\nAt the board the manager asks about the work and the actions, not about who got it wrong."
     ],
     "model": {
      "id": "perf.dashboards.board.leaders",
      "after": 1
     },
     "why": [
      "A team stops writing things down if nothing happens with the reasons. Following up shows that filling in is worth it.",
      "A manager who looks for a culprit at the board gets vague reasons next time."
     ],
     "simpler": [
      "Think of an exercise plan on the fridge. It only helps when someone looks along on fixed days and asks how it went.",
      null
     ],
     "ask": [
      "r5",
      "c2"
     ]
    },
    {
     "id": "wrong",
     "title": "What goes wrong",
     "teach": [
      "What goes wrong:\n• A board updated by an office clerk for visitors\n• Yesterday’s data from the system\n• Twenty-five charts nobody can read from two metres\n• Red days that stay red for weeks without a note.\n\nA ranking with names belongs on this list too: then the board is about people instead of about the work, and nobody is keen to write an honest reason any more. See also “When the scoreboard turns into blame”.",
      "A sharp question to ask at the board: “What changed on the floor because of what was on this board yesterday?”"
     ],
     "why": [
      "In all these cases something is hanging there, but nobody in the team uses it to do anything differently today.",
      "The question is not about how neat the board is, but about what it has set in motion."
     ],
     "simpler": [
      "Think of a plastic plant in a waiting room. From a distance it looks alive, but nobody waters it and nothing grows.",
      null
     ],
     "ask": [
      "r6",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “If you have to explain the board, it isn’t working yet.”",
   "recall": [
    {
     "q": "In a work cell one part has to be ready every 2 minutes to keep up with the customer, the takt. The board shows the planned parts for each hour. From 9:00 to 10:00 there is a 10-minute break. How many parts do you plan for that hour?",
     "number": 25,
     "tolerance": 0.5,
     "unit": "parts",
     "hint": "Take the working minutes in that hour, then divide them by the takt.",
     "why": "60 − 10 = 50 working minutes; 50 / 2 = 25 parts."
    },
    {
     "q": "A crew’s board carries the letters SQDC: four topics it goes through every day, the most important one first. What do the letters stand for?",
     "hint": "Each letter is a row on the board. What does a team look at every day, from top to bottom?",
     "options": [
      "Speed, quality, delivery, cost",
      "Safety, quantity, delivery, cost",
      "Safety, quality, delivery, cost",
      "Safety, quality, downtime, cost"
     ],
     "answer": "Safety, quality, delivery, cost",
     "why": "Safety comes first, because no order is worth an accident. Then comes what the customer notices: is the product good, and is it on time? Quantities and downtime fall under delivery. Cost comes last. So a crew sees at once what takes priority when there is too little time."
    },
    {
     "q": "On a team’s board eight days were red this month: the target was missed then. The box “cause and action” stayed empty. The team leader now wants to lower the target. What do you advise him first?",
     "options": [
      "Wait a month, because the team will make up for a bad one",
      "Lower the target, because eight red days discourage people",
      "Have the figures checked, because so much red cannot be right",
      "Write down for each red day what went wrong and who acts on it"
     ],
     "answer": "Write down for each red day what went wrong and who acts on it",
     "why": "Red means that something went wrong. If nobody asks what, it comes back tomorrow and the board is just paperwork. Whether the target really is too high, you know only once you know the causes. Lower it now, and the board turns green while nothing changes on the floor."
    },
    {
     "q": "A board at the line shows for each hour how many parts were planned and how many were made. A computer could keep track of that too. Why do many factories still have an operator write it down himself?",
     "options": [
      "Auditors want to see a paper list, hour by hour",
      "A handwritten number is more accurate than the count",
      "It is cheaper than buying a screen for the line",
      "He sees at once what is missing and can still adjust"
     ],
     "answer": "He sees at once what is missing and can still adjust",
     "why": "If you write down 34 yourself where 40 was planned, you wonder what caused it. You can still do something about it that hour, or ask for help. A screen fills itself in, and then sometimes nobody looks for a whole shift. The machine does usually count more accurately."
    },
    {
     "q": "On a team board, an hour you missed this morning has the note “normal variation”. The red weekly complaints figure has the note “busy week”. That figure is not unusual, stays under the action line and the level is good enough. What do you tell the team?",
     "options": [
      "“Well done, because both misses have a note next to them.”",
      "“Put an action with an owner next to the weekly figure too.”",
      "“Take both away, as one hour and one week are just chance.”",
      "“Turn it round: a reason for the hour, not for the week.”"
     ],
     "answer": "“Turn it round: a reason for the hour, not for the week.”",
     "why": "The team still knows why it missed an hour, so you write that down. When a weekly figure is not unusual, “busy week” is a guess. The note there is: “within normal variation, no action this week”."
    },
    {
     "q": "A manager comes to the board at a fixed time every morning, reads the reasons, nods and walks on. At first the team wrote down exactly what went wrong. Now it only says “breakdown”. What do you suggest to the manager?",
     "options": [
      "Put up a list of fixed reasons, so that choosing is quicker",
      "Tackle one reason and let the team know what came of it",
      "Ask the team to go back to writing full reasons from now on",
      "Come by twice a day, so that the team feels it is being seen"
     ],
     "answer": "Tackle one reason and let the team know what came of it",
     "why": "The team knew how to do it, but nothing happened with the reasons. A list, a request or one more round does not change that. Seeing that a reason sets something in motion does."
    },
    {
     "kind": "best",
     "q": "A customer service board shows “errors per employee”, with names. The team leader wants to steer more sharply that way. Your project lead asks what you both propose. What is best?",
     "options": [
      "Swap the names for numbers, so that nobody reads them by name",
      "Keep the list and mark the three best ones in green",
      "Track errors by type and discuss someone’s work in private",
      "Keep the list and add that it is not meant as a judgement"
     ],
     "answer": "Track errors by type and discuss someone’s work in private",
     "close": "Swap the names for numbers, so that nobody reads them by name",
     "why": "By type of error the team can steer without putting anyone on show, and the team leader discusses someone’s work with that person alone. With numbers, in a small team it often stays clear who is who."
    }
   ],
   "practice": [
    {
     "q": "A team leader asks whether their board can be read in about a minute. How do you test that?",
     "options": [
      "Have someone from another team tell you where it is behind now",
      "Ask the team itself whether the board is clear enough to them",
      "Count whether there are no more than ten numbers on the board",
      "Check whether today’s boxes have been filled in neatly"
     ],
     "answer": "Have someone from another team tell you where it is behind now",
     "why": "What counts is what a passer-by sees. The team itself already knows what is going on, and few numbers or full boxes do not say whether the gap stands out."
    },
    {
     "kind": "all",
     "q": "A packing team writes a note next to every red box, where a target was missed. No number is over the action line. A signal is an outlier or pattern that chance does not explain. Which notes will do? Choose all that are right.",
     "options": [
      "Hour 9–10 red: “out of tape, Sam gets new rolls at 10:00”",
      "Tuesday: “we should pay more attention next time”",
      "Weekly figure without a signal: “within normal variation, no action this week”",
      "Six weeks of data: “too early to tell; Eva makes the chart, look on 3 May”",
      "Weekly figure with a signal: “seen, we will keep an eye on it”"
     ],
     "answers": [
      "Hour 9–10 red: “out of tape, Sam gets new rolls at 10:00”",
      "Weekly figure without a signal: “within normal variation, no action this week”",
      "Six weeks of data: “too early to tell; Eva makes the chart, look on 3 May”"
     ],
     "why": "A reason for an hour, the fixed note without a signal and “too early” with name and date will do. A good intention is not a reason, and with a signal you look for the cause."
    },
    {
     "kind": "match",
     "q": "Lean also asks something of the way managers lead. This is called lean management and it has four elements. Match what you see in a factory to the element it shows.",
     "pairs": [
      [
       "The manager’s card says: 8:30 line 2, 8:45 warehouse",
       "Leader standard work"
      ],
      [
       "On the tool board an empty spot stands out at once",
       "Visual control"
      ],
      [
       "Ali says the pump has not been ordered yet, and why",
       "Daily accountability"
      ],
      [
       "A customer is visiting, yet the manager is at line 2 at 8:30",
       "Leadership discipline"
      ]
     ],
     "why": "The card with times is the leader’s standard work, the empty spot makes the gap visible, Ali accounts for his action and the manager coming despite a visitor is discipline."
    },
    {
     "kind": "all",
     "q": "Which observations suggest that a board is not steering? Choose all that are right.",
     "options": [
      "The board hangs at the reception, far from the workplace",
      "The team points at it when discussing a problem",
      "Nobody in the team knows what it said yesterday",
      "Next to a red box there is a name and a date",
      "The reasons on the board are in several handwritings"
     ],
     "answers": [
      "The board hangs at the reception, far from the workplace",
      "Nobody in the team knows what it said yesterday"
     ],
     "why": "A board at the reception is there for visitors, and what nobody remembers has set nothing in motion. Pointing, a name with a date and different handwritings show that the team uses it."
    }
   ],
   "situation": {
    "scene": "At a plastics plant, the operations manager proudly shows you a large screen above every line, with 18 charts refreshed every minute from the machine data. You notice the team leaders never look up at it during the start-of-shift meeting; they talk from a paper list.",
    "ask": "What do you propose?",
    "model": "I’d keep the screens, but cut what the team sees to four or five numbers, with plan against actual for today and a trend. I’d ask the team leaders what they use the paper list for and build that in. Then add what the screens lack: a place for the reason and the action next to every red, filled in by the team. Test it on one line for four weeks and ask the team leaders whether it helps.",
    "rubric": [
     "Builds on the investment instead of dismissing it",
     "Cuts the content to what the team steers by and adds reasons and actions",
     "Involves the team leaders and tests on one line"
    ],
    "pushback": {
     "lines": [
      "We spent forty thousand euros on those screens. I’m not going back to paper.",
      "The data is all there. The team leaders just need to use it."
     ],
     "model": "No need to go back to paper; the screens can stay. But a screen with 18 charts shows data, not decisions. Let’s cut it to the five numbers the team acts on and add a field for the reason and the action. If the team leaders start using it, your investment pays off. Can we try it on line 3 for four weeks?",
     "rubric": [
      "Acknowledges the investment and that the data is good",
      "Restates the difference between showing data and steering",
      "Proposes a short trial on one line"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what makes a team’s performance board steer instead of decorate.",
   "terms": [
    {
     "term": "Daily management",
     "def": "Keeping the normal work at its standard every day: plan, check, react, at the team’s board."
    },
    {
     "term": "Performance board",
     "def": "A board at the team’s area showing a few numbers, plan against actual, trends and actions."
    },
    {
     "term": "Takt",
     "def": "The time you have per unit to meet customer demand."
    },
    {
     "term": "Hour-by-hour chart",
     "def": "A chart showing for each hour the planned count, the actual count and the reason for any gap."
    },
    {
     "term": "Visual control",
     "def": "A board, marking or signal that shows normal against abnormal at a glance; one of Mann’s four elements."
    }
   ]
  },
  {
   "id": "perf.dashboards.alive",
   "gist": "Choose wall, screen or phone by who sees it, who writes and how fast; repair or stop a dead board together with the team.",
   "title": "Wall, screen or phone?",
   "pre": [
    {
     "q": "Six mechanics work at customers all day and rarely come to the depot. The team leader wants a board on the wall there. What is your first concern?",
     "options": [
      "A whiteboard looks old-fashioned next to a screen",
      "The mechanics rarely see it, so who will use it?",
      "A wall board can show fewer numbers than a screen",
      "The depot may not have any room left for one"
     ],
     "answer": "The mechanics rarely see it, so who will use it?",
     "why": "A board works for whoever stands in front of it. If the team does not come there, no layout helps."
    }
   ],
   "parts": [
    {
     "id": "three",
     "title": "Three questions for the form",
     "teach": [
      "Wall, screen or phone? Ask three questions first:\n1. Who has to see it, and where are they then?\n2. Who writes on it?\n3. How fast does it have to change?\n\nA team in one place that writes for itself is well served by a wall board. If a number changes every minute from a system, a screen is the obvious choice. If the team is out on the road, the phone becomes an option.",
      "Experts disagree about screens and whiteboards. A screen is current and saves writing. A board the team fills in itself gives ownership. Both come from experience, not from hard evidence. The difference from a management report is in “Shop-floor screen or management report”."
     ],
     "model": {
      "id": "perf.dashboards.alive.three",
      "after": 1
     },
     "why": [
      "The form follows from the use. Start with the device and you find out later that the people cannot get to it.",
      "Make the evidence bigger than it is and you cannot live up to it later with the client."
     ],
     "simpler": [
      "Think of a note for your housemates. On the fridge if they all pass it, in the group chat if they are away, and large on the door if it must be seen at once.",
      null
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "mix",
     "title": "Counting and writing",
     "teach": [
      "You do not have to choose one form: a mixed form is possible too. Let the system count what it counts well, such as numbers and stoppages. Let people add what the system does not know: the reason, who does something and when.\n\nAgree where the reason goes and who fills it in, so that there are never two stories side by side. Why a board and a report can differ is in “What lives where: working tool and system of record”."
     ],
     "why": [
      "A sensor notices that the line has stopped, but not that the right glue had run out. People have that knowledge."
     ],
     "simpler": [
      "Think of a step counter with a diary next to it. The device counts, you write down why you stayed on the sofa today."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "phone",
     "title": "On the phone",
     "teach": [
      "A phone travels with you, but only those who open it see anything. There is no natural moment at which the team looks together, so agree one.\n\nThe screen is small: a few numbers one below the other, the most important at the top, a word next to the colour. Figures per person spread fast in a group chat. So do not put them there. If the client asks for it all the same, go to your project lead first: privacy rules may apply (“Whose dashboard is it?”)."
     ],
     "why": [
      "Without a shared moment each person reads for himself, or not at all. Then nobody picks anything up together."
     ],
     "simpler": [
      "Think of a club newsletter by email against a notice in the canteen. The email gets everywhere, but you do not know who reads it and nobody talks it over."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "dying",
     "title": "A board that is dying",
     "teach": [
      "A board can quietly turn into a dead board. You see it in dates that are old, red boxes without a note, actions without an owner and a meeting in which nobody points at it.\n\nOne old date says little. Look back a few weeks and ask the team what the board gives them now. Do not look for blame in whoever fills it in: often the decision or the moment has gone."
     ],
     "why": [
      "Conclude too early and you take away something the team still uses. Look too late and you let people fill it in for nothing."
     ],
     "simpler": [
      "Think of a vegetable patch. One day without water is nothing. If the plants have drooped for weeks and nobody comes to look, something else is going on."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "repair",
     "title": "Repair or stop",
     "teach": [
      "There are three ways out.\n• Repair: the decision still exists, but a fixed moment or an owner is missing.\n• Shrink: a few numbers are needed, the rest are not.\n• Stop: nobody decides anything with it any more.\n\nYou do not choose that alone. The team and its team leader decide. You bring what you saw, together with your project lead. For a dashboard that can go, see “Whose dashboard is it?”."
     ],
     "model": {
      "id": "perf.dashboards.alive.repair",
      "after": 0
     },
     "why": [
      "They do the work and have to carry on with it. A board removed or done up from outside is once again not theirs."
     ],
     "simpler": [
      "Think of a housemate’s old bike. You can say what you see: get it fixed, just do the lights or get rid of it. He chooses, because he has to ride it."
     ],
     "pictures": [
      {
       "id": "perf.dashboards.alive.dying",
       "alt": "Table of a board showing for each row the date, 2 March, and empty notes or an action without an owner."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A maintenance team of a grid operator, today 24 March. The wall board shows for each row the date and the note or action:\nSafety: 2 March, empty.\nQuality: 2 March, red, no note.\nDelivery: 2 March, “check generator”, no owner.\nStill, every morning the team does share out the work, at the coffee table and without the board.",
      "ask": "Repair, shrink or stop? What do you propose, and to whom?",
      "reveal": "The decision still exists: who goes where today. So propose shrinking and repairing: only what they need to share out the work, plus safety, at the coffee table, with a name at each action. You put this forward with your project lead. Team leader and team choose. Agree to look at it together after four weeks."
     },
     "ask": [
      "r4",
      "c3"
     ]
    }
   ],
   "said": "What you hear at a client: “That board? Nobody has looked at it for weeks.”",
   "recall": [
    {
     "kind": "match",
     "q": "Three teams ask for a board. Match each team to the most obvious form.",
     "pairs": [
      [
       "A crew that notes a tally mark and a reason after each pallet",
       "A board on the wall"
      ],
      [
       "A control room where the number of waiting callers keeps jumping",
       "A screen fed by the system"
      ],
      [
       "Couriers who only see each other again after their rounds",
       "A view on the phone"
      ]
     ],
     "why": "Writing it yourself in one place calls for a wall board, fast-changing system figures for a screen, and people on the road for a phone."
    },
    {
     "q": "At a press the system reports “planned stop”, and the operator wrote “die broken” on the board. What do you agree with the team?",
     "options": [
      "The system’s reason counts, as it is recorded automatically",
      "One place for the reason, filled in by whoever was there",
      "Keep both, so that the reader picks what he finds right",
      "The operator stops writing reasons next to the system"
     ],
     "answer": "One place for the reason, filled in by whoever was there",
     "why": "Whoever was there knows what happened, and one place prevents two stories. Also agree that the system is updated from it, if possible."
    },
    {
     "q": "A mechanics team’s board hung in the depot, where they had coffee on Mondays. Now it is on the phone. Everyone opens it, but the actions are not getting done. What has probably been lost?",
     "options": [
      "The space to show enough numbers and charts on the board",
      "The reminder that makes everyone think of the board",
      "The trust that the numbers on the board are correct",
      "The moment when they decided together who does what"
     ],
     "answer": "The moment when they decided together who does what",
     "why": "Over coffee they looked together and someone took on an action. On the phone everyone reads alone. They do open the board, so a reminder or more numbers will not solve this."
    },
    {
     "kind": "all",
     "q": "You join a team for a morning. Which observations point to a board that is dying? Choose all that are right.",
     "options": [
      "The delivery figure is from three weeks ago",
      "Friday shows red with the reason “out of glue” next to it",
      "“Check press” has been open for five weeks with no name",
      "The team talks from a list of its own, backs to the board",
      "An operator crosses out a wrong number and corrects it"
     ],
     "answers": [
      "The delivery figure is from three weeks ago",
      "“Check press” has been open for five weeks with no name",
      "The team talks from a list of its own, backs to the board"
     ],
     "why": "An old number, a forgotten action and a meeting that goes round the board are warnings. A reason and a correction show someone still works with it."
    },
    {
     "kind": "match",
     "q": "Three team boards no longer work as intended. Match each board to what you and your project lead propose to the team and its team leader.",
     "pairs": [
      [
       "The team still shares out work at the board, but nobody has filled it in since Ria left",
       "Repair"
      ],
      [
       "The delivery row is discussed every day, the six charts below it never",
       "Shrink"
      ],
      [
       "The line has closed and the people now work with the board in hall 2",
       "Stop"
      ]
     ],
     "why": "Where work is still shared out at the board, the decision still exists and an owner is missing. Where only one row is discussed, only part of it is needed. With the closed line nobody decides anything with it any more. The team and its team leader choose."
    }
   ],
   "practice": [
    {
     "q": "A team fills in its board by hand and it works well. The director wants a screen, “that is more modern”. What do you answer?",
     "options": [
      "“Fine, then the numbers appear on it by themselves and without mistakes.”",
      "“Who will still write on it then? I will look at that with the team first.”",
      "“Do not do it, a screen simply does not work on the shop floor.”",
      "“Then we hang the screen next to the board and keep both up.”"
     ],
     "answer": "“Who will still write on it then? I will look at that with the team first.”",
     "why": "The form hangs on who sees it, who writes and how fast. A plain yes, no or both skips those questions. Agree your answer with your project lead afterwards."
    },
    {
     "q": "A screen counts the stoppages. Next to it is a sheet on which the crew writes the reason. After a week half of the sheet is empty. What do you ask first?",
     "options": [
      "Whether the screen cannot get the reason from the data itself",
      "Whether it was agreed who fills in the reason, and at what moment",
      "Which people on the crew left those lines empty this week",
      "Whether the screen can be larger, so the crew sees the stoppages"
     ],
     "answer": "Whether it was agreed who fills in the reason, and at what moment",
     "why": "If it was not agreed, everyone thinks someone else is doing it. A machine often does not know the reason, a larger screen fills no sheet, and asking who left lines empty looks for a culprit."
    },
    {
     "q": "A board has not been updated for three weeks. The manager says: “That team leader is simply sloppy.” What do you tell him?",
     "options": [
      "“I think so too, I will take it up with him today.”",
      "“No, it is the board, which is badly designed.”",
      "“Then someone from the office can fill in the board.”",
      "“I first want to ask what the board still gives the team.”"
     ],
     "answer": "“I first want to ask what the board still gives the team.”",
     "why": "Old dates say something is wrong, not yet what. Picking a culprit or letting someone else fill it in hides the cause."
    },
    {
     "kind": "best",
     "q": "In an office the team discusses two of the eight numbers every Monday. The other six have been blank for weeks. What is the best proposal to team and team leader?",
     "options": [
      "Cut back to what they discuss, and check whether anything is missed",
      "Give the blank rows owners who will start filling them in again",
      "Stop the board, since most of it is not being filled in",
      "Leave the board as it is, as the two numbers already work"
     ],
     "answer": "Cut back to what they discuss, and check whether anything is missed",
     "close": "Give the blank rows owners who will start filling them in again",
     "why": "The Monday decision exists, so stopping goes too far. Blank rows nobody discusses can go, if the team wants. Assigning owners saves numbers without a user."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a parts manufacturer a team board has not been updated for four weeks. The plant manager says to you: “Get rid of that thing, or make sure they fill it in.”",
    "ask": "What do you say?",
    "model": "I can see it has stalled too. Before we do anything, I want to know whether the team still takes a decision with it. I will ask the team leader and his people, together with my project lead. Then they choose what it becomes: repaired, smaller or stopped. Could you be there when they choose?",
    "rubric": [
     "Takes the plant manager’s concern seriously",
     "First asks team and team leader what the board still does",
     "Leaves the choice with them and names the project lead"
    ],
    "pushback": {
     "lines": [
      "I have no time for little chats, you decide.",
      "If this board can go, every team will want rid of theirs."
     ],
     "model": "It takes a quarter of an hour with the team. If I choose, it is not theirs and it will stall again within a month. And stopping is only possible if nobody decides anything with it. Where they do, the board stays. Shall I send you three lines afterwards?",
     "rubric": [
      "Explains why the choice belongs to the team",
      "Says when stopping is and is not possible",
      "Keeps it small and concrete for the manager"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you choose between a board on the wall, a screen and the phone.",
   "terms": [
    {
     "term": "Wall board",
     "def": "A board at the workplace on which the team usually writes by hand itself."
    },
    {
     "term": "Mixed form",
     "def": "A board where the system counts and people add reasons and actions."
    },
    {
     "term": "Dead board",
     "def": "A board that is still up, but with which nobody decides anything any more."
    }
   ]
  },
  {
   "id": "perf.dashboards.story",
   "gist": "For senior management, put the message as a title above one chart, mention what you leave out and ask for what you need.",
   "title": "From board to senior management",
   "pre": [
    {
     "q": "You show senior management the numbers from a team board. They were not there and have little time. What should they hear first?",
     "options": [
      "How the numbers were collected and who did it",
      "Which rows there are on the team board",
      "What the numbers say together, in one sentence",
      "The actions of the past weeks on the team board"
     ],
     "answer": "What the numbers say together, in one sentence",
     "why": "Senior management wants to know what to remember. The rest can follow if they ask."
    }
   ],
   "parts": [
    {
     "id": "message",
     "title": "The message as the title",
     "teach": [
      "Give your page a message title: put above it what senior management should remember, not what the page is about.\n\n“Connections on time per month” is a topic. “On time up from 82 to 89 percent, target 90” is a message.\n\nYou do not present this alone: you do it together with your project lead. Agree who tells which part.",
      "The chart below appears twice, with the same points: first with the topic as its title, then with the message. The level line “target” is the target of 90 percent. The line “on time” starts in January; the axis does not start at zero but at 60."
     ],
     "why": [
      "A topic leaves the reader to work out what is going on, and each may find something else. A message says it.",
      "This shows what the title alone does: the points stay the same, what the reader takes from them changes."
     ],
     "simpler": [
      "Think of a newspaper headline. “Council on the swimming pool” tells you little. “Pool stays open” you get at once.",
      null
     ],
     "pictures": [
      {
       "id": "perf.dashboards.story.titles",
       "alt": "The same line from January to June twice, from 82 to 89 with target 90, with two different titles."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "one",
     "title": "One chart that carries it",
     "teach": [
      "Choose one chart that shows your title, with period, unit and target on it. Other charts go at the back, for whoever asks.\n\nTwo separate points do not show whether something moved gradually or comes from one outlier. A line over the months does. If the chart does not carry the title, change the title or the chart."
     ],
     "why": [
      "With five charts the talk goes all over the place. With one, everyone knows what you are talking about."
     ],
     "simpler": [
      "Think of a photo you show with a story. One good photo of the damage says more than the whole album."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "omit",
     "title": "What you leave out, yet mention",
     "teach": [
      "You leave a lot out, and that is fine. What would change the picture, you do mention. A total that rises while one team drops is such a thing.\n\nName the team, not people, and do not say it works badly if you do not know that. Discuss it with the team leader beforehand, so he does not hear it first in the room. What a number can hide is in “Who owns the definition?”."
     ],
     "why": [
      "If senior management finds out later for themselves, they will stop trusting your other numbers too."
     ],
     "simpler": [
      "Think of selling a car. You need not tell the buyer about every scratch, but you do tell him the air conditioning is broken."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "ask",
     "title": "The question to senior management",
     "teach": [
      "End with what you want from senior management: a decision, help, or only that they know. Say which of the three it is.\n\nFor a decision or help, ask a management question: one that senior management can answer with yes or no. Say what you want, for how long and when you come back. Someone who can free up people or money then has to be in the room. For the paper and the meeting itself: “In front of the board” and “Closing report and presentation”."
     ],
     "why": [
      "Without a question everyone nods, the next slide comes up and the team is left with the same problem."
     ],
     "simpler": [
      "Think of phoning a friend about your move. “It will be a lot of work” gets sympathy. “Can you drive on Saturday?” gets an answer."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A grid operator with three teams. From January to June connections on time went up from 82 to 89 percent for all of them together; the target is 90. Team South, which does about a sixth of the work, dropped from 85 to 74. The team leader of South says a mechanic has been missing since April. North has one to spare for a while.",
      "ask": "What title do you put above it, what do you mention with it and what do you ask?",
      "reveal": "Title: “On time up from 82 to 89 percent, target 90”. Mention: “South dropped from 85 to 74; its team leader has been a mechanic short since April.” Question, if the team leaders and your project lead agree: “May a mechanic from North work in South until September? We will then come back with the figures.” Also say that six months is too few to call the rise, or South’s drop, lasting. The request rests on the mechanic who is missing, not on that one figure."
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "cannot",
     "title": "What your chart does not show",
     "teach": [
      "Say yourself what your chart cannot carry, before a director reads too much into it. Six monthly points are too few to say whether something is lasting (“Signals and noise in the review”). A line that rises does not say why either.\n\nIf you want to correct someone else’s figure, see “The comparison senior management makes”."
     ],
     "model": {
      "id": "perf.dashboards.story.cannot",
      "after": 0
     },
     "why": [
      "A director decides on what he thinks he sees. If nobody names the limit, policy gets built on chance."
     ],
     "simpler": [
      "Think of a photo of a laughing child. You see that it is laughing, not why, and not whether it was cheerful the rest of the day."
     ],
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear at a client: “Just put that whole board on one slide for senior management.”",
   "recall": [
    {
     "q": "At a customer service desk complaints went down from 40 to 25 a week after the queue was changed. Which title do you put above your chart?",
     "options": [
      "Complaints per week at the customer service desk",
      "Complaints went down from 40 to 25 a week",
      "Customer service overview for the first half of the year",
      "New queue solves the complaints problem for good"
     ],
     "answer": "Complaints went down from 40 to 25 a week",
     "why": "The title says what senior management should remember and no more than the numbers carry. Two titles only name the topic, and “for good” promises too much."
    },
    {
     "q": "Your title reads: “Breakdowns halved since January.” Your chart shows 40 breakdowns in January and 31 in June, with a falling line in between. What do you do?",
     "options": [
      "Change the title to “Breakdowns down from 40 to 31 a month”",
      "Keep the title, as the line is falling and the direction is right",
      "Start the axis at 25, so that the drop stands out more clearly",
      "Add a second chart next to it that also shows the drop"
     ],
     "answer": "Change the title to “Breakdowns down from 40 to 31 a month”",
     "why": "Halved would be 20. The chart is sound and does not carry this title, so the title changes. Moving the axis only makes the difference larger to the eye."
    },
    {
     "q": "Your title reads: “Requests handled up from 300 to 340 a month.” In the same months the waiting time went up from 6 to 9 days. What do you do with that waiting time?",
     "options": [
      "Leave it out, as the title and the chart are about the numbers",
      "Put it at the back, in case one of the directors asks about it",
      "Discuss it with the team leader, and otherwise keep it out of the story",
      "Mention it in one sentence, as it changes how people read the rise"
     ],
     "answer": "Mention it in one sentence, as it changes how people read the rise",
     "why": "More requests handled sounds good, until you hear that customers wait longer. One sentence is enough. The team leader hears it first, but then senior management hears it too."
    },
    {
     "q": "A planner from another team is helping with maintenance planning until October. You and your project lead want him to stay longer. Which closing line of your presentation fits that?",
     "options": [
      "“So you can see how much planning work is still waiting.”",
      "“Do we agree that an extra planner is useful here?”",
      "“May the planner stay with this team until December?”",
      "“Would you think about the staffing for next year?”"
     ],
     "answer": "“May the planner stay with this team until December?”",
     "why": "Senior management can say yes or no to this, and it says until when. Everyone can also agree that an extra planner is useful, but then nothing has been arranged."
    },
    {
     "q": "Your chart shows six months. The line has risen since January, a bit faster after March. A director says: “Great, so March’s planning board works.” What do you answer?",
     "options": [
      "“Yes, after March the line clearly goes up faster than it did before.”",
      "“It may, but these six points do not show what the cause is.”",
      "“No, the planning board has had nothing to do with this rise.”",
      "“I would rather not go into that, it was not today’s question.”"
     ],
     "answer": "“It may, but these six points do not show what the cause is.”",
     "why": "The line shows that the figure rose, not why. Yes and no both claim more than you know."
    }
   ],
   "practice": [
    {
     "q": "You are presenting to senior management with one chart that carries your message, and you have made three more. While you rehearse, your project lead asks whether those should go in too, “so they see how hard we worked”. What do you suggest?",
     "options": [
      "The four on one slide, small and side by side, to be complete",
      "Four slides in a row, with the most important one first",
      "The three at the back for questions, and stay with the one up front",
      "Throw the three away, as senior management will not want them"
     ],
     "answer": "The three at the back for questions, and stay with the one up front",
     "why": "One chart keeps the talk on the message, and the rest is there if someone asks further. Throwing them away makes a later question awkward."
    },
    {
     "kind": "all",
     "q": "Your chart shows the total on time per month. Which points do you mention with it, although they are not in it? Choose all that are right.",
     "options": [
      "Team South dropped while the total rose",
      "Which mechanic had the most late jobs",
      "Since April the system counts “on time” differently",
      "On which days of the month a box was red",
      "June’s figures are not yet complete"
     ],
     "answers": [
      "Team South dropped while the total rose",
      "Since April the system counts “on time” differently",
      "June’s figures are not yet complete"
     ],
     "why": "A dropping team, a changed count and incomplete figures change what senior management may conclude. Names and single days do not do that here."
    },
    {
     "kind": "match",
     "q": "You showed only the line of the total. Match each remark by a director to what that line does not show about it.",
     "pairs": [
      [
       "“This will carry on like this.”",
       "Whether it will last"
      ],
      [
       "“Our new planning is doing it.”",
       "Why it rose"
      ],
      [
       "“So each team has improved.”",
       "How each team did"
      ],
      [
       "“Customers must be happy now.”",
       "What the customer thinks"
      ]
     ],
     "why": "Six months do not predict, a line names no cause, a total hides the teams and on time is not yet satisfaction."
    }
   ],
   "situation": {
    "scene": "Made-up situation. In three days you present with your project lead to senior management of a grid operator. The total looks good, team South dropped. The regional manager says: “Leave South out, it only distracts.”",
    "ask": "What do you say?",
    "model": "I understand you want the good news to come across clearly, and the rise stays the title. But South changes the picture: if a team drops from 85 to 74 and they hear it later, they will doubt everything. I suggest one sentence, about the team, with what is going on and what we ask. May I draft it beforehand with South’s team leader and my project lead?",
    "rubric": [
     "Keeps the good message standing",
     "Explains why South is mentioned all the same, without names",
     "Involves the team leader and the project lead beforehand"
    ],
    "pushback": {
     "lines": [
      "If they see South, the whole half hour will go on that.",
      "You were hired to make it look good, weren’t you?"
     ],
     "model": "That is why we bring it briefly and with a proposal, so nobody has to go digging. And looking good, to me, means a picture that still holds later. Let me write the one sentence and the question with my project lead, and you see whether you can stand behind it.",
     "rubric": [
      "Says how the talk will not derail",
      "Keeps mentioning South and explains why",
      "Offers the wording beforehand"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you turn a team board into a page for senior management.",
   "terms": [
    {
     "term": "Message title",
     "def": "A title that says what the reader should remember, not only what the page is about."
    },
    {
     "term": "Management question",
     "def": "The concrete request to senior management for a decision or help, to which they can say yes or no."
    }
   ]
  }
 ]
};
