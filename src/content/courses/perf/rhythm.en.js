export default {
 "lessons": [
  {
   "id": "perf.rhythm.meetings",
   "gist": "Day, week, month and quarter each decide something else; put a problem in the meeting where it can be decided.",
   "title": "Which meeting for what?",
   "pre": [
    {
     "q": "A company discusses everything in one monthly review, including yesterday’s breakdowns. What goes wrong there first?",
     "options": [
      "What is urgent today waits until the month is over",
      "Management hears too few details about the month",
      "The numbers become less accurate through the long wait",
      "The meeting runs so long that the managers stop coming"
     ],
     "answer": "What is urgent today waits until the month is over",
     "why": "A breakdown asks for action the same day. In a monthly review it arrives weeks too late."
    }
   ],
   "parts": [
    {
     "id": "four",
     "title": "Four rhythms",
     "teach": [
      "A plant or service usually meets in four rhythms: by day, by week, by month and by quarter. A quarter is three months.\n\nThe daily meeting is often called the daily start. The monthly and the quarterly meeting are also called the monthly review and the quarterly review.\n\nEach rhythm decides something else. That is a common division from practice, not a rule from research. Companies sometimes split it differently.",
      "This is the core:\n• Day: what has to change today. Example: save this order today.\n• Week: which cause keeps coming back. Example: why parts arrive late.\n• Month: whether the trend over months is good enough. Example: on-time delivery per month.\n• Quarter: bigger choices about money or people. Example: choosing a second supplier.\n\nThe trend is the direction of a number over a longer time."
     ],
     "why": [
      "If everything has to fit in one meeting, the urgent waits too long and the big choice gets no turn.",
      "The further ahead a choice reaches, the more time and data it needs before someone can make it."
     ],
     "simpler": [
      "Think of home: tonight what we eat, this week the shopping, this month the bills, this year a rebuild. Each question has its own moment, and nobody plans a rebuild while cooking.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.meetings.rhythms",
       "alt": "Table of day, week, month and quarter, what each decides and an example."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "decides",
     "title": "What each meeting decides",
     "teach": [
      "Ask one sentence for each meeting: who decides what here? For example: “In the weekly meeting the production chief decides which cause we take on.”\n\nIf nobody can finish that sentence, it is unclear what that meeting is for.",
      "Other methods work with fixed moments too, such as the weekly 4DX session and the OKR check-in. Those are in Goals and targets (Running 4DX with one team and Writing a small OKR set)."
     ],
     "why": [
      "With that sentence everyone knows where to take a question and who makes the decision.",
      "When you meet those words at a client, you know they mean a fixed rhythm."
     ],
     "simpler": [
      "Think of a sports club. The captain swaps players during the match, the coach plans training and the board buys new goals. Ask each of them: what do you decide?",
      null
     ],
     "ask": [
      "r1",
      "r2",
      "c1"
     ]
    },
    {
     "id": "wrong",
     "model": {
      "id": "perf.rhythm.meetings.wrong",
      "after": 1
     },
     "title": "In the wrong meeting",
     "teach": [
      "A problem in the wrong meeting goes wrong in two ways. If today’s shortage only shows up in the monthly review, the order is already late. If a big choice lands at the board, the team talks about something it cannot decide.",
      "Then move it with one sentence: “This is bigger than today. Anja takes it to the weekly meeting on Thursday.” Now there is a name and a moment with it, and it does not get lost."
     ],
     "why": [
      "In both cases the meeting costs people time and the problem still stays where it was.",
      "If you only say that something does not belong here, the question floats. Then it comes back tomorrow."
     ],
     "simpler": [
      "Think of a leaking tap and a new kitchen. You close the tap now. You do not discuss the kitchen while water runs over the floor, but on a quiet evening.",
      null
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "example",
     "title": "An example: late orders",
     "example": {
      "kind": "worked",
      "text": "Made-up example. A maker of pump parts delivers orders late. Four moments, each with its own question.\n\nDay: order 214 has to leave on Friday and a bearing is missing. The shift leader calls the supplier and changes the order of today’s work.\n\nWeek: the bearings have already been late three times. The weekly meeting looks for the reason.\n\nMonth: on-time delivery was below 90 percent for four months. The manager judges that this is not good enough and starts an improvement project.\n\nQuarter: the board chooses whether a second supplier for bearings will come."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear on the floor: “That is not for today. Take it to the weekly meeting, and we will look for the cause there.”",
   "recall": [
    {
     "kind": "match",
     "q": "At a workshop four questions come in. Match each question to the meeting it belongs in.",
     "pairs": [
      [
       "“The welder is ill, who takes over his job?”",
       "Daily meeting"
      ],
      [
       "“Why has the paint now been late three times?”",
       "Weekly meeting"
      ],
      [
       "“Is the reject rate coming down fast enough?”",
       "Monthly review"
      ],
      [
       "“Do we buy a second oven?”",
       "Quarterly review"
      ]
     ],
     "why": "A sick colleague affects today. A cause that keeps returning is for the week. You look at a trend monthly and a big purchase quarterly."
    },
    {
     "q": "In the daily start a fitter asks: “Should we start working with a second shift next year?” What do you say?",
     "options": [
      "“Good question, we vote on it now, so the whole team knows at once.”",
      "“Put it with this week’s numbers, then we will see whether it is needed.”",
      "“Raise that with the chief yourself, it does not belong in any meeting.”",
      "“That is a choice on money and people; put it in the quarterly review.”"
     ],
     "answer": "“That is a choice on money and people; put it in the quarterly review.”",
     "why": "The team cannot decide this at the board, and one week’s number says too little. The quarterly review is the place for choices about money and people."
    },
    {
     "kind": "all",
     "q": "Which points belong in the weekly meeting of a workshop? Choose all the right answers.",
     "options": [
      "Why the same mould has broken three times",
      "Whether we spend a lot of money on a new spray booth",
      "What causes the repeated waiting for paint",
      "Who finds out why labels are often wrong",
      "Who covers for the sick painter today"
     ],
     "answers": [
      "Why the same mould has broken three times",
      "What causes the repeated waiting for paint",
      "Who finds out why labels are often wrong"
     ],
     "why": "The week is for causes that keep coming back. A new booth is a big choice, and the sick painter needs arranging today."
    },
    {
     "q": "The monthly review talks for twenty minutes about one pallet that was missing yesterday. What is mainly wrong?",
     "options": [
      "This should be picked up the same day, not weeks later",
      "The monthly numbers of the department should have been on the screen first",
      "The meeting lacks a second chair for this kind of matter",
      "Twenty minutes is too little to really find the cause"
     ],
     "answer": "This should be picked up the same day, not weeks later",
     "why": "A missing pallet asks for action on the day itself. More time or a second chair does not fix that it comes too late."
    },
    {
     "q": "A delivery to a customer will not make it tomorrow. It is the third time this month that a delivery goes wrong. What do you discuss in which meeting?",
     "options": [
      "Both in the weekly meeting, because there is time for the cause",
      "Both in the daily meeting, because the customer will not wait longer",
      "Tomorrow’s delivery in the daily meeting, the repeat in the weekly one",
      "Report tomorrow to the chief and keep the repeat for the quarterly review"
     ],
     "answer": "Tomorrow’s delivery in the daily meeting, the repeat in the weekly one",
     "why": "There are two questions: save this delivery and find out why it keeps coming back. Each belongs in its own meeting."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "A plant manager says: “All decisions go into my monthly review, so I keep the overview.” What is the best answer?",
     "options": [
      "“Fine, then plan an extra hour a month for the urgent matters.”",
      "“Scrap the monthly review and decide it at the board in the mornings.”",
      "“That is right, with one meeting everyone knows where to take questions.”",
      "“Then today’s work waits for weeks. Which decisions can come sooner?”"
     ],
     "answer": "“Then today’s work waits for weeks. Which decisions can come sooner?”",
     "close": "“Fine, then plan an extra hour a month for the urgent matters.”",
     "why": "An extra hour gives more time, but the urgent still waits for the end of the month. Asking which decisions can come sooner keeps his overview and removes the delay."
    },
    {
     "q": "You ask: “What does the weekly meeting decide?” The chief says: “We talk about quality there.” What do you ask next?",
     "options": [
      "“Which decision about quality is made there, and who makes it?”",
      "“Who writes the minutes of that talk and when?”",
      "“How long does that talk about quality usually take?”",
      "“Which chart about quality does the team usually get to see then?”"
     ],
     "answer": "“Which decision about quality is made there, and who makes it?”",
     "why": "“Talking about quality” does not say what comes out. Asking for the decision and the person gets you the one sentence."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator the manager says: “I want everything in the monthly review, yesterday’s outages too. Then I see the whole picture and miss nothing.”",
    "ask": "What do you say?",
    "model": "I get that, you want to see the whole picture. But an outage from yesterday cannot wait three weeks. Shall we write down for each meeting who decides what? Then yesterday’s outage goes to the morning, and each month you check whether there are getting to be too many.",
    "rubric": [
     "Acknowledges that the manager wants to keep the overview",
     "Says that an outage from yesterday cannot wait for the month",
     "Proposes writing down who decides what in each meeting"
    ],
    "pushback": {
     "lines": [
      "If it is not in my meeting, I will not hear about it.",
      "Even more meetings, I have no time for that."
     ],
     "model": "You will hear it: the team tells you anything serious the same day, and what keeps coming back shows up in the month. And I am not asking for new meetings. First we look at which ones you already have and what gets decided there. Only yesterday’s outage moves to the morning.",
     "rubric": [
      "Shows how the manager still gets to hear it",
      "Says no new meetings are needed to start",
      "Keeps the daily handling of outages"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what the daily, weekly, monthly and quarterly meetings decide, with one example for each.",
   "terms": [
    {
     "term": "Rhythm",
     "def": "How often a meeting comes back, such as each day or each quarter."
    },
    {
     "term": "Quarter",
     "def": "A period of three months."
    },
    {
     "term": "Trend",
     "def": "The direction of a number over a longer time."
    },
    {
     "term": "Cause",
     "def": "What makes a problem start or keep coming back."
    }
   ]
  },
  {
   "id": "perf.rhythm.cadence",
   "gist": "Build a chain of short meetings, daily to monthly, with the same definitions; set the frequency by how often the number can really change.",
   "title": "A rhythm that keeps running",
   "pre": [
    {
     "q": "A consultant set up a weekly meeting about the figures at a client. Half a year after he left, nobody comes any more. What is the most likely cause?",
     "options": [
      "The figures turned out to be the wrong ones when he was gone",
      "The licence for the dashboard software expired and nobody renewed it",
      "No manager at the client felt like the owner of the meeting",
      "The targets were too low, so the team lost interest"
     ],
     "answer": "No manager at the client felt like the owner of the meeting",
     "why": "If the meeting ran on the consultant, there is nobody afterwards to call people together. First it is skipped once, and then every time. So let a line manager lead it while you are still there."
    }
   ],
   "parts": [
    {
     "id": "often",
     "model": {
      "id": "perf.rhythm.cadence.often",
      "after": 0
     },
     "title": "How often?",
     "teach": [
      "Build a review cascade: a chain of short meetings that feed each other.\n• Daily or weekly at team level, about 15 minutes standing at the board\n• Weekly or every two weeks at department level\n• Monthly for management.\nThe same definitions all the way up.\n\nEscalation is how the levels connect: a problem a team can’t solve goes up one level, with a date by which a decision comes back down. The daily ladder in a plant is in Land (Tiered meetings and escalation).",
      "Fit the frequency to the number.\n\nDaily for what changes daily, such as jobs started or breakdowns. Monthly for slow numbers, such as cost per connection or customer satisfaction. Looking at a slow number every day only produces noise and frustration.\n\nA rule of thumb: review a number about as often as it can really change and someone can act on it."
     ],
     "why": [
      "Each level sees different problems. Without a link, a problem stays where nobody can solve it.",
      "A meeting with no news and nothing to do feels like wasted time, and then people drop out."
     ],
     "simpler": [
      "Think of a school: the teacher talks with the class daily, the staff weekly, the head team monthly. What the teacher cannot solve goes up a step and comes back.",
      "Think of stepping on the scales. Weighing every hour tells you nothing, because your weight does not change that fast. Once a week shows something you can act on."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "agenda",
     "title": "Fixed agenda, one action list",
     "teach": [
      "Use a fixed agenda, the same short order every time: actions from last time, the numbers against target, one or two problems in depth, new actions. Same time, same place.\n\nKeep one action list: who does what by when. Make it visible, so anyone walking past sees where the team stands. An action list nobody looks at the next time is how a rhythm dies.",
      "Research on meetings in general names a clear purpose and an agenda in advance as things that help. That a rhythm of meetings improves a plant’s results has not been shown. It is a way of working that is widely used in practice."
     ],
     "why": [
      "A fixed order saves anyone from inventing it each time. Then the time goes to the work and not to the meeting itself.",
      "That way you promise a client no more than you can deliver, and you check for yourself whether the rhythm does anything."
     ],
     "simpler": [
      "Think of cooking with a fixed recipe and a shopping list on the fridge. You know what comes first, and everyone sees what still needs buying.",
      null
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "chair",
     "model": {
      "id": "perf.rhythm.cadence.chair",
      "after": 1
     },
     "title": "Who chairs?",
     "teach": [
      "Design for your exit from day one. A line manager chairs as early as possible, preferably from the first meeting; you open the first few at most. You coach from the side, then step back. That gradual handover to the people who run the work is the real deliverable.\n\nA line manager runs the daily work, such as a production chief. Coaching means watching along and talking afterwards about what can go better.",
      "The data refreshes without you: no spreadsheet only you can update. Leave a one-page description of who, when, which numbers and how problems go up. Check after you leave whether the meetings still happen."
     ],
     "why": [
      "What people lead themselves feels like theirs. What the adviser leads feels like the adviser’s.",
      "Everything that sits in your head or your file disappears on the day your contract ends."
     ],
     "simpler": [
      "Think of learning to ride a bike. The parent does not hold the handlebars, but walks alongside and lets go as soon as possible. Otherwise the child still cannot do it alone a month later.",
      "Think of going on holiday when you always water the plants. You write down which plant needs what, someone else does it, and after a week you give them a call."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example of putting things right. At a parts manufacturer you set up a weekly KPI review. You have chaired it yourself for eight weeks and you update the spreadsheet every Monday morning. That is not how it should be: the production manager should have chaired from the start. He attends and is happy as it is. Your contract ends in four weeks.\n\nYou hand over in steps.\n• Week 1: the production manager chairs and you sit next to him.\n• Week 2: you only attend.\n• Weeks 3 and 4: you stay away and ask afterwards how it went.\n\nBefore you leave you also arrange the data for the KPI review. You move the refresh to an automatic export, or to the planner who owns the source, and test it while you’re still there. You write the one-pager. And you agree with the sponsor on a check four and twelve weeks after you leave. How results are kept up after a project is in Land (Sustaining results).",
      "split": "Before you leave you also"
     },
     "ask": [
      "r0",
      "c2",
      "c4"
     ]
    },
    {
     "id": "stops",
     "model": {
      "id": "perf.rhythm.cadence.stops",
      "after": 0
     },
     "title": "How you see it stopping",
     "teach": [
      "What you see when it fails:\n• Meetings cancelled “just this once” in busy weeks, then for good\n• The same action carried over for six weeks\n• A board kept up by one enthusiast who then goes on holiday.\n\nCount the cost honestly: minutes, people and times a week. The meeting must bring more than that time is worth.\n\nA sharp question for the owner: “If I don’t show up next week, will this meeting happen?”"
     ],
     "why": [
      "These signs come before the real stop. If you see them in time, you can still adjust with the owner."
     ],
     "simpler": [
      "Think of a small sports group. First one person skips once, then half of them, and one day nobody comes. Whoever sees the first skip can still do something."
     ],
     "ask": [
      "r3",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “If this meeting only happens when the consultant is here, we haven’t built anything.”",
   "recall": [
    {
     "q": "Next week a new meeting about the figures starts at your client. You leave in three months. Who do you let chair it from the first time?",
     "options": [
      "Yourself, until the meeting runs smoothly on its own",
      "The department manager, who will keep doing it after you",
      "The most senior person who is able to be there weekly",
      "Whoever in the team has the most time that week"
     ],
     "answer": "The department manager, who will keep doing it after you",
     "why": "If the consultant runs the meeting, it stops when he leaves. A line manager is still there next year and can decide about his own people. So let him chair it himself from week one, and you can still help him while you are there."
    },
    {
     "q": "A grid operator has a short daily meeting and a monthly one. The manager wants four figures in the daily meeting. Which figure do you move to the monthly meeting?",
     "options": [
      "Jobs started today",
      "Breakdowns on the bottleneck in the last shift",
      "Cost per completed connection",
      "People available in the crews tomorrow"
     ],
     "answer": "Cost per completed connection",
     "why": "One expensive connection says nothing yet; over a month you see whether costs are really rising. A breakdown last night or a crew missing tomorrow you need to know about today. After a month there is nothing you can do about it."
    },
    {
     "q": "A team discusses the numbers each week and comes up with new actions. After two months there are thirty actions on the list, and the numbers are still the same. What do you start the next meeting with?",
     "options": [
      "With the actions from last time: have they been done?",
      "With the new numbers: are they better than last week?",
      "With the worst number: what causes it?",
      "With a round: who has an idea for a new action?"
     ],
     "answer": "With the actions from last time: have they been done?",
     "why": "Thirty actions and no change: probably they are not being carried out. If people know you ask about them first, they do them more often. If you start with the numbers, the team adds a few more actions and time runs out."
    },
    {
     "q": "A team holds a 15-minute review every working day, 5 days a week. All 8 team members attend every meeting. How many person-hours per week does the review take?",
     "number": 10,
     "tolerance": 0.1,
     "unit": "person-hours per week",
     "hint": "Work out the minutes per person per week first, then multiply by the people and convert to hours.",
     "why": "15 minutes × 5 days = 75 minutes = 1.25 hours per person; 1.25 × 8 people = 10 person-hours per week."
    }
   ],
   "practice": [
    {
     "q": "A manufacturer looks at unplanned stops only in the monthly review. Stops happen every day and the team can usually do something about them itself. What do you propose?",
     "options": [
      "Keep it in the monthly review, because management sits there",
      "Look at it daily at the board, and at the trend monthly",
      "Once a week in the department meeting, as a middle way",
      "Have the monthly report split the stops out by day"
     ],
     "answer": "Look at it daily at the board, and at the trend monthly",
     "why": "You look at a number about as often as it changes and someone can act on it. Every day the team can do something; the month shows whether it gets better. A fuller report still comes weeks too late."
    },
    {
     "kind": "order",
     "q": "Four lines from a weekly meeting with a fixed agenda. Put them in the order in which they are said.",
     "items": [
      "“Noor’s action from last week is done.”",
      "“Still, lead time is 12 days, and the target is 10.”",
      "“Why does the final check take so long this time?”",
      "“Tom looks at the schedule for the check on Friday.”"
     ],
     "why": "First last time’s actions, then the numbers against target, then one problem in depth and last the new action."
    },
    {
     "kind": "best",
     "q": "The director asks whether you will chair the new weekly meeting for the first three months. What is the best answer?",
     "options": [
      "“Rather not: a chief chairs from the first week and I coach him.”",
      "“Fine, after three months I hand it over to a team chief in one go.”",
      "“Sure, then the quality of the meeting is fixed for the first period.”",
      "“Let us change the chair weekly, then everyone learns it.”"
     ],
     "answer": "“Rather not: a chief chairs from the first week and I coach him.”",
     "close": "“Fine, after three months I hand it over to a team chief in one go.”",
     "why": "Handing over later sounds neat, but by then the rhythm is used to you. A chief who chairs from the start learns while you are still there."
    },
    {
     "kind": "all",
     "q": "A team has fixed meetings about figures and actions. You want to see early whether they are petering out. Which things point to that? Select all that apply.",
     "options": [
      "“Not this week, too busy”, for the third week in a row",
      "The same action has been on the board for six weeks",
      "The meeting was five minutes shorter this week",
      "Kim is the one person who updates the board, and she is going on holiday",
      "The production chief has taken over the chair himself"
     ],
     "answers": [
      "“Not this week, too busy”, for the third week in a row",
      "The same action has been on the board for six weeks",
      "Kim is the one person who updates the board, and she is going on holiday"
     ],
     "why": "Cancelling, carrying over and hanging on one person are the early signs. A short meeting or a chief who chairs are good news."
    },
    {
     "q": "After you leave, the board stands still: the numbers came from a file only you updated. What should you have arranged earlier?",
     "options": [
      "That the file was protected with a strong password",
      "That the manager got the file from you monthly",
      "That the board got fewer numbers than at the start",
      "That someone in the line can refresh the numbers"
     ],
     "answer": "That someone in the line can refresh the numbers",
     "why": "The problem is that only you could do it. A password, a monthly copy or fewer numbers change nothing about that."
    }
   ],
   "situation": {
    "scene": "At a grid operator, the operations director says three months before you leave: “This works well. Once you’re gone we’ll keep doing it. Just send us the monthly analysis from your side, like you do now.”",
    "ask": "What do you answer?",
    "model": "Thank you, good to hear. Only, if the analysis comes from me, the routine depends on me. Could one of your analysts take it over now, while I am still here? We do the next two monthly analyses together, then she does it alone and I review. The department heads keep chairing their own reviews, and you and I check in a month after I leave.",
    "rubric": [
     "Points out the dependency on the consultant",
     "Proposes moving the work to someone in the line while still there",
     "Agrees a check after leaving"
    ],
    "pushback": {
     "lines": [
      "My analysts are fully booked. You know the analysis best, so it’s more efficient if you keep doing it.",
      "Honestly, it sounds like you just don’t want to do the work."
     ],
     "model": "I understand: your analysts are busy, and in the short run it’s quicker if I do it. But then the review stops the day my contract does, and you’ve paid for something that doesn’t last. It takes about four hours a month. Can we pick one analyst now, do the next two months together, and then she runs it on her own?",
     "rubric": [
      "Acknowledges the capacity problem and the short-term efficiency",
      "Restates that the routine must not depend on the consultant",
      "Proposes a concrete handover with one named person and a time frame"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how to set up a review rhythm that keeps running after the consultant has left.",
   "terms": [
    {
     "term": "Review cascade",
     "def": "A chain of short meetings at team, department and management level, each feeding the next."
    },
    {
     "term": "Escalation",
     "def": "Moving a problem a team can’t solve to the next level, with a decision coming back."
    },
    {
     "term": "Fixed agenda",
     "def": "A short fixed list of points for every meeting: last actions, numbers against target, problems, new actions."
    },
    {
     "term": "Action list",
     "def": "One visible list of who does what by when, opened at the start of every review."
    },
    {
     "term": "Handover",
     "def": "Moving ownership of a routine to the line in steps, while the consultant can still coach."
    }
   ]
  },
  {
   "id": "perf.rhythm.followup",
   "gist": "Done is not the same as worked: look back at the number, keep the list short and choose what happens to each action.",
   "title": "Actions that really close",
   "pre": [
    {
     "q": "On an action list nine of the ten actions are marked done. What does that not yet tell you?",
     "options": [
      "Who originally put the actions down on the list",
      "How many minutes the meeting about the action list takes",
      "Whether the problems they served have become smaller",
      "Whether the list is on paper or in a spreadsheet"
     ],
     "answer": "Whether the problems they served have become smaller",
     "why": "Done says the work was carried out. Whether it helped, you only see at the problem itself."
    }
   ],
   "parts": [
    {
     "id": "done",
     "model": {
      "id": "perf.rhythm.followup.done",
      "after": 0
     },
     "title": "Done is not worked",
     "teach": [
      "An action is done when the work is carried out: the instruction is written, the parts are ordered. Worked is something else: the problem you did it for has become smaller.\n\nSo write next to each action which number or complaint should change, and when you will look.",
      "That is the check step of PDCA, an improvement cycle, applied to an action list. The cycle itself is in Engineering problem solving (PDCA: improving as an experiment)."
     ],
     "why": [
      "Otherwise you count work done, while the customer or the team still has the same problem.",
      "Without that step you do not know whether the idea was right, and you learn nothing for the next action."
     ],
     "simpler": [
      "Think of taking medicine. That you finished the course is done. Whether the fever has gone is worked. One says nothing yet about the other.",
      null
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "look",
     "title": "Looking back at the number",
     "teach": [
      "First work out the usual level: what the number mostly did in the weeks before the action. Compare the number after the action with that. Do not compare with the bad week that started the action, because a better one often follows by itself.\n\nWhy that happens is in Variation and decisions (After a bad week comes a better one).",
      "If you cannot tell yet, write “cannot tell yet”, with a name and a date. That is an honest answer. Marking an action done and never looking back is not."
     ],
     "why": [
      "If you measure from the worst week, almost every action looks like a success, even one that did nothing.",
      "Without a date everyone forgets the question, and an action that does not work simply stays."
     ],
     "simpler": [
      "Think of a child who gets one very bad mark. The next test is usually better, with or without punishment. So look at what the child usually gets.",
      null
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "many",
     "title": "Too many open actions",
     "teach": [
      "A list with forty open actions is one nobody uses any more. Nobody knows what comes first, and new actions vanish among the old ones. That is experience from practice, not a research finding.",
      "Checking progress does help people reach a goal, especially when it is written down or reported to others. That comes from an overview of many studies, mostly on personal goals such as health. That it also holds for an action list at work is our own step."
     ],
     "why": [
      "A list should show what counts now. If everything is on it, nothing stands in front.",
      "Then you know what you can promise a client: checking is worthwhile, a fixed result is not."
     ],
     "simpler": [
      "Think of a fridge full of notes. After a while you stop looking, even at the one note about the dentist tomorrow.",
      null
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "choose",
     "model": {
      "id": "perf.rhythm.followup.choose",
      "after": 0
     },
     "title": "Keep, renew, drop or hand over",
     "teach": [
      "Go through the list and choose one of four for each action:\n• Keep: still needed, with an owner and a date.\n• Renew: the problem is still there, but this step does not work. New step, new date.\n• Drop: no longer needed. Write why.\n• Hand over: too big for an action list, so to a project with an owner.",
      "If someone keeps failing to do what was agreed, that is another conversation. How to hold it when the agreement was with you is in the lesson When an agreement was not kept in the module The conversations. Here you judge the list, not the person."
     ],
     "why": [
      "With four fixed choices nothing has to linger because nobody dares to decide about it.",
      "Once it is about the person, everyone gets careful and an honest list no longer reaches the table."
     ],
     "simpler": [
      "Think of a wardrobe. You keep one jumper, have a broken zip replaced, throw out what no longer fits, and plan a rebuild of the wardrobe separately.",
      null
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "hours",
     "model": {
      "id": "perf.rhythm.followup.hours",
      "after": 1
     },
     "title": "How much fits in a week?",
     "teach": [
      "Before you add an action, count how many hours people have for it next to their normal work. Say: five people with two hours a week each. That is ten hours. If actions worth forty hours are already open, those alone take four weeks.",
      "If nothing more fits, say it out loud: “Which of these do we let go or move back?” Then the manager chooses, instead of the list growing quietly."
     ],
     "why": [
      "An action without hours does not get done, however clearly the name stands next to it.",
      "An open choice is better than a promise nobody can keep. The manager may choose what goes first."
     ],
     "simpler": [
      "Think of a weekend. You have ten free hours. If you put forty hours of jobs in it, you are not lazy when it fails. It simply did not fit.",
      null
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A maintenance crew’s action list has twelve open actions. The crew has eight hours a week together. Five of them:\n1. The instruction for replacing filters is up. Stoppages from blocked filters have not been checked.\n2. A new warehouse layout, with building work and dozens of hours, has been open for three months.\n3. A new sticker for a tap that has since been removed.\n4. Weekly greasing, brought in after three breakages. The breakages just go on.\n5. A spare pump has been ordered and arrives in two weeks.\nThe other seven are small or duplicates.",
      "ask": "What do you do with the first five, and what with the other seven?",
      "reveal": "1: the instruction is done, whether it worked you do not know yet: add the stoppages and a date. 2: hand over to a project. 3: drop, the tap is gone. 4: renew: greasing does not help, find the cause. 5: keep, with the delivery date. The seven: merge the duplicates and count whether the rest fits in eight hours a week."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “It is marked done, but who has checked whether the problem is gone?”",
   "recall": [
    {
     "kind": "all",
     "q": "A team reports that an action is finished. Which reports also say something about whether it worked? Choose all the right answers.",
     "options": [
      "“Since 3 May the new instruction hangs at five machines.”",
      "“Rejects from that fault went from eight on average to three a week.”",
      "“The parts came in yesterday and have been put away.”",
      "“That stoppage used to happen weekly, in six weeks now once.”",
      "“Twelve fitters have had the explanation and signed for it.”"
     ],
     "answers": [
      "“Rejects from that fault went from eight on average to three a week.”",
      "“That stoppage used to happen weekly, in six weeks now once.”"
     ],
     "why": "Only those two say something about the problem itself, compared with what was usual. The other three say that the work was done."
    },
    {
     "q": "After the worst week of the year the chief brought in an extra check. The week after went far better. What do you say?",
     "options": [
      "“Great, the check clearly works, so we keep it on for good.”",
      "“Compare it with the worst week of last year, that is fairer.”",
      "“It was surely pure chance, so the check can go again right away.”",
      "“Great, but compare with a normal week, not that worst one.”"
     ],
     "answer": "“Great, but compare with a normal week, not that worst one.”",
     "why": "A very bad week is often followed by recovery on its own. Whether the check did anything only shows next to what was normal. Dropping it is not right yet either, since you do not know that any more."
    },
    {
     "q": "An action list has 43 open actions, some of them a year old. Why is that a problem?",
     "options": [
      "Nobody can see what comes first now, so the list does not help",
      "The oldest actions have by now become the most important ones",
      "The number of actions shows how many problems the department really has",
      "The owners then first have to rewrite their old actions neatly"
     ],
     "answer": "Nobody can see what comes first now, so the list does not help",
     "why": "A list is there to choose what gets attention now. Age or number says nothing about what matters, and rewriting does not shorten the list."
    },
    {
     "kind": "match",
     "q": "A packing department goes through four open actions. What do you do with each?",
     "pairs": [
      [
       "A new hose is ordered and arrives next week",
       "Keep: leave it as it is"
      ],
      [
       "Extra check brought in, the fault happens just as often",
       "Renew: think of a different step"
      ],
      [
       "Job for a packing line that has since closed",
       "Drop: take it off the list"
      ],
      [
       "Lay out the warehouse again, with building work",
       "Hand over: run it as a project"
      ]
     ],
     "why": "What runs and is still needed, you keep. What does not work gets a new step. What no longer matters goes off. What is too big becomes a project."
    },
    {
     "q": "A team has six hours a week for actions and actions worth eighteen hours are open. The manager wants to add one of four hours. What do you say?",
     "options": [
      "“Fine, we add it, the team will see for itself when it gets done.”",
      "“Then something has to go or wait. What do we move aside for this?”",
      "“Then we spread the four hours over the people, nobody will notice.”",
      "“Then we write it down and count the hours at the end of the quarter.”"
     ],
     "answer": "“Then something has to go or wait. What do we move aside for this?”",
     "why": "There are already three weeks of work. Adding more without a choice quietly pushes everything back. The manager may choose what goes first."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Orders often go out too late. The action “bring in a new order form” has been carried out. What is the best thing to do now?",
     "options": [
      "Tick it as done, because the new form is now in use just as was agreed",
      "Drop it and make a second, bigger order form straight away",
      "Leave it open until the form has been used for a full year",
      "Note it as done and check in four weeks whether orders go on time"
     ],
     "answer": "Note it as done and check in four weeks whether orders go on time",
     "close": "Tick it as done, because the new form is now in use just as was agreed",
     "why": "The form is there, so that work is done. The goal was ordering on time, and you check that on a fixed date."
    },
    {
     "q": "An action was carried out two weeks ago, but the fault happens only once a month. What do you write on the list?",
     "options": [
      "It worked, because the team is happy and the fault was not seen",
      "It failed, because after two weeks no difference can be proven",
      "Cannot tell yet, with a name and a date on which you will look",
      "Cannot tell yet, so leave it open until someone brings it up"
     ],
     "answer": "Cannot tell yet, with a name and a date on which you will look",
     "why": "Two weeks show nothing about a monthly fault. A name and a date make sure the question comes back. Leaving it open without a name and date does not come back."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a parts maker the production chief says proudly: “We closed 31 actions this quarter. Our best quarter so far.”",
    "ask": "What do you say?",
    "model": "That is a lot of work, good that it got done. Do you also know for which ones the problem really got smaller? Shall we pick five and see what the number did, compared with the weeks before? Where we do not know yet, we put a date.",
    "rubric": [
     "Acknowledges the work done",
     "Asks whether the problems have become smaller",
     "Proposes a feasible check, with a comparison with what was usual"
    ],
    "pushback": {
     "lines": [
      "Now you are spoiling my nice number.",
      "If we have to check everything, nobody will close anything."
     ],
     "model": "I do not want that, those 31 stay work done. I am not asking to check everything. Five actions that cost the most or annoy the most are enough to see what works. Then you can also show that to your own chief.",
     "rubric": [
      "Takes the worry about the number seriously",
      "Limits the check to a few important actions",
      "Shows what the chief gets out of it"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why a closed action is not yet the same as an action that worked, and what you do with it.",
   "terms": [
    {
     "term": "Done",
     "def": "The agreed work has been carried out."
    },
    {
     "term": "Worked",
     "def": "The problem the work was for has become smaller."
    },
    {
     "term": "Usual level",
     "def": "What a number mostly did in the weeks before."
    }
   ]
  },
  {
   "id": "perf.rhythm.calendar",
   "gist": "Put the client’s month in weeks, find the decision that comes too late and propose one move to whoever decides.",
   "title": "Fitting the company’s calendar",
   "pre": [
    {
     "q": "At a client, extra shifts for a month are only decided once that month is already running. You want that to happen sooner. What do you want to know first?",
     "options": [
      "Which meeting in the whole company takes the longest time at the moment",
      "When it has to be decided at the latest and when the numbers are there",
      "Whether the manager came on time to the last meeting",
      "How many people worked the previous extra shift"
     ],
     "answer": "When it has to be decided at the latest and when the numbers are there",
     "why": "With those two days you see between which dates the decision can be made. The rest helps later, or not at all."
    }
   ],
   "parts": [
    {
     "id": "late",
     "title": "A decision that comes too late",
     "teach": [
      "Sometimes a decision keeps coming after the moment when it could still make a difference. Extra shifts for a month are discussed when that month is already running. Then it costs expensive overtime, or an order slips.",
      "First name the decision in one sentence: what, for when and by whom. This approach comes from practice; research has not tested it."
     ],
     "why": [
      "A decision after the latest moment is no longer a choice. Then people solve it in a hurry.",
      "Without that sentence everyone talks about a vague sense of rush and nobody can move anything."
     ],
     "simpler": [
      "Think of booking a holiday when the suitcases are already packed. The best flights are gone and you pay more. The choice was not bad, it just came too late.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "month",
     "title": "The month on one page",
     "teach": [
      "Draw the client’s month in weeks and put in what returns every time. A made-up example:\n• Week 1: month close, then the monthly review. Now: extra shifts, too late.\n• Week 2: group report.\n• Week 3: order plan for next month, ready on Wednesday. Proposal: decide here.\n• Week 4: roster for next month fixed.",
      "Now the decision is made in week 1, for the month that is already running. At month close the bookkeeping closes the previous month. The group report goes to the parent company.\n\nPut two days next to the decision: the latest day on which it can be made, here Friday in week 3, and the day the numbers are there, here Wednesday in week 3."
     ],
     "why": [
      "On one page you see the order, and where the decision sits now compared with the numbers.",
      "Without those two days you pick a moment too early for numbers or too late for action."
     ],
     "simpler": [
      null,
      "Think of planning a party. You need to know who is coming before you order food, and order before the shop closes. Between those two moments you decide."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.calendar.month",
       "alt": "Table of the four weeks of a month: fixed moments and the decision that moves."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "fixed",
     "title": "What stays fixed",
     "teach": [
      "Some moments you do not move. The month close and the group report follow the schedule of the company or the group. A meeting in which the manager himself decides can often move or take one more point.",
      "Ask of each moment: who sets this, and can it move?\n\nSome companies also have a fixed cycle, usually monthly, to match demand and production, ending in a meeting of senior management. It is called sales and operations planning. That is how the research literature describes it; companies set it up differently."
     ],
     "why": [
      "Whoever pulls at a fixed moment loses time and gets a no from someone he does not know.",
      "That way you find the one point where your client has a say himself."
     ],
     "simpler": [
      "Think of your children’s school times. You do not move those. The hour at which you do the shopping you can, and that is where your room is.",
      null
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "proposal",
     "model": {
      "id": "perf.rhythm.calendar.proposal",
      "after": 0
     },
     "title": "One proposal",
     "teach": [
      "Propose one change, not five. There are two forms:\n• Move a meeting to after the moment the numbers are there.\n• Take the decision in a meeting that already exists, on the right day.\n\nThe second form usually asks the least extra time, so look there first.",
      "Which meetings can go is another question. That is in Formats and meetings (The meeting as governance)."
     ],
     "why": [
      "Someone can try one small change and undo it. Five at once mostly call up resistance.",
      "If you also try to cut meetings straight away, you get an argument about everything and the one decision stays put."
     ],
     "simpler": [
      "Think of a group of friends who cannot do Saturday. You do not plan an extra evening, you put the subject on the drinks that are already there.",
      null
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "agree",
     "title": "Who has to say yes?",
     "teach": [
      "Before you say it aloud, talk with whoever chairs the meeting, whoever delivers the numbers and whoever makes the decision. Ask each what changes for them. This is called pre-wiring, and it is in Formats and meetings (The meeting as governance).",
      "Extra shifts also touch working hours. HR, the personnel department, knows whether rules apply or staff have a say. Ask them, and give no judgement of your own."
     ],
     "why": [
      "Someone who hears it first in the group tends to defend what they had rather than think along.",
      "A wrong answer about working hours can harm people and cost you their trust as an adviser."
     ],
     "simpler": [
      "Think of a change in a shared stairwell. You talk with the neighbours and the manager first, and only then put up the note.",
      null
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A maker of plastic crates decides on extra shifts in the monthly review, in week 1 of the month itself. The order plan for that month is already ready on Wednesday in week 3 of the month before. Every Thursday there is a planning meeting with the manager. The roster is fixed in week 4.",
      "ask": "Which date moves, and whom do you talk with first?",
      "reveal": "The decision moves from week 1 of the month itself to the planning meeting on Thursday in week 3 before. That is after Wednesday, when the numbers are there, and before the roster is fixed. Talk first with the manager, the chair of that meeting and the planner who delivers the order plan, and let HR look at the working hours."
     },
     "ask": [
      "r4",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “By the time we discuss this, the month has already started.”",
   "recall": [
    {
     "q": "You want to make the manager a proposal. Which description of the problem is most useful for that?",
     "options": [
      "“The planning is not going smoothly and people notice it late.”",
      "“The team is tired of overtime and wants something to change.”",
      "“There are too many meetings here, so nothing gets a turn in time.”",
      "“You now decide May’s extra shifts in May; that has to be April.”"
     ],
     "answer": "“You now decide May’s extra shifts in May; that has to be April.”",
     "why": "That sentence names what, for when and how it goes now. You can build a move on it. The other three complain without a decision."
    },
    {
     "q": "You have to decide how many agency staff to take on next month. The sales plan is ready on the 18th, and you can order until the 24th at the latest. When do you make that decision?",
     "options": [
      "Before the 18th, so there is plenty of time left until the last day",
      "Between the 18th and the 24th, in a meeting that already exists",
      "After the 24th, once the month close has the numbers",
      "In the first week of the next month, at the review"
     ],
     "answer": "Between the 18th and the 24th, in a meeting that already exists",
     "why": "Before the 18th you do not have the plan, after the 24th the order is too late. It fits in between."
    },
    {
     "kind": "all",
     "q": "At a client, the manager keeps taking a decision too late. You look at which fixed moments in his month can move. Which can he usually move himself? Select all that apply.",
     "options": [
      "The item on the agenda of the weekly planning meeting",
      "The day of the month close at bookkeeping",
      "The deadline of the group report to the group",
      "The day on which he himself decides on extra shifts"
     ],
     "answers": [
      "The item on the agenda of the weekly planning meeting",
      "The day on which he himself decides on extra shifts"
     ],
     "why": "His own agenda and his own moment of decision belong to the manager. The close and the group report follow someone else’s schedule."
    },
    {
     "kind": "best",
     "q": "Every Thursday, a day after the numbers are ready, there is already a planning meeting with the manager. Still he wants a new weekly meeting for extra shifts. What is the best proposal?",
     "options": [
      "“Start the new meeting on Thursdays, as a three-month trial.”",
      "“Leave that meeting as it is and decide this in the monthly review.”",
      "“Put it as a fixed point in the planning meeting on Thursday.”",
      "“Let the planner decide this on Thursdays.”"
     ],
     "answer": "“Put it as a fixed point in the planning meeting on Thursday.”",
     "close": "“Start the new meeting on Thursdays, as a three-month trial.”",
     "why": "A trial with an end point is neat, but costs extra time every week while a meeting at the right moment already exists. The monthly review does not help: it comes when the month is already running."
    },
    {
     "q": "At a client the decision on extra shifts comes too late. You want it to be taken on the Thursday of the third week of the month. What do you do before you propose that in a meeting?",
     "options": [
      "Talk separately with the chair, the planner and the manager",
      "Already change the Thursday invitation for the whole group",
      "Send senior management an email with the new date as settled fact",
      "First show the proposal at the monthly review"
     ],
     "answer": "Talk separately with the chair, the planner and the manager",
     "why": "Those three have to change something for it. If you hear their objections first, you can still adjust the proposal."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "A client keeps taking a decision too late and asks you to move it to a better moment in the month. Put your steps in order.",
     "items": [
      "Say in one sentence which decision it is and who makes it",
      "Draw the month of that decision, with the day of the numbers and the last day",
      "See in that drawing which moments cannot move",
      "In the room that is left, choose one change",
      "Talk about that change with whoever has to say yes, then propose it"
     ],
     "why": "Without a decision you do not know what you are drawing, without a drawing not what is fixed. Only then can you choose, and after that you get the yes."
    },
    {
     "q": "The manager asks you whether he can simply change working hours for the extra shift. What do you say?",
     "options": [
      "“That is fine, it is one extra shift a month.”",
      "“The team will sort that out itself if you ask nicely.”",
      "“Not without the consent of the staff, so just leave the extra shift.”",
      "“I am not sure about that; ask HR before you fix the hours.”"
     ],
     "answer": "“I am not sure about that; ask HR before you fix the hours.”",
     "why": "Rules on working hours are not your field. A firm yes or no can be wrong; HR knows what applies here."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At an accounting office the temporary help for the busy first week keeps coming too late. The manager says: “We decide that in the monthly review, that is where it belongs.” The review falls in that first week.",
    "ask": "What do you propose?",
    "model": "I get that it is tidy in the review. Only, by then the busy week has started. Shall we put this as a fixed point in the weekly meeting of the week before? By then there is also a forecast of the amount of work. I will first ask the chair and the person who makes the forecast whether that works.",
    "rubric": [
     "Says that the decision is only made once the busy week is running",
     "Proposes one move to an existing meeting",
     "Says whom they talk with first"
    ],
    "pushback": {
     "lines": [
      "Then I decide on a forecast instead of numbers.",
      "One more point, that meeting already overruns."
     ],
     "model": "True, you decide on a forecast. If you wait for hard numbers, the rush is over. And it is one point with a yes or no, which I prepare on half a page. If it still does not fit, we look together at what can go.",
     "rubric": [
      "Admits that it is a forecast",
      "Explains why waiting for numbers is too late",
      "Keeps the point small and offers a way out if time is short"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you put a decision that comes too late into its place in the client’s month.",
   "terms": [
    {
     "term": "Month close",
     "def": "The moment at which the bookkeeping closes the previous month."
    },
    {
     "term": "Group report",
     "def": "The report a company sends to its parent company."
    },
    {
     "term": "Latest day",
     "def": "The last day on which a decision can still make a difference."
    },
    {
     "term": "Pre-wiring",
     "def": "Talking with key people about a proposal beforehand."
    }
   ]
  },
  {
   "id": "perf.rhythm.tenminutes",
   "gist": "A daily start takes ten to fifteen minutes: safety, yesterday, today, help and who does what; solving comes afterwards.",
   "title": "Ten minutes at the board",
   "pre": [
    {
     "q": "A team stands at its board for a moment every morning. What is that short meeting mainly for?",
     "options": [
      "Showing the boss what people did yesterday",
      "Seeing together what is in the way today and who picks it up",
      "Working out and solving yesterday’s problems with the whole group",
      "Going through the month’s figures so that the goal stays clear"
     ],
     "answer": "Seeing together what is in the way today and who picks it up",
     "why": "It is about today’s work. Reporting to the boss, solving at length and monthly figures belong to other moments."
    }
   ],
   "parts": [
    {
     "id": "purpose",
     "title": "Why you stand together",
     "teach": [
      "A daily start is a short meeting of a team at its board, at the start of the day or shift. Everyone stands.\n\nYou are there to see together what is in the way of today’s work, and who will do something about it.\n\nThe daily start is the bottom layer of tiered meetings, where problems can go up a level. That is covered in Land (Tiered meetings and escalation).",
      "A daily start usually takes ten to fifteen minutes. That is habit from practice, not a research finding.\n\nNor has it been shown that a daily start improves a factory’s results. In healthcare there are signs that teams share information better through these meetings, although those studies were not strong."
     ],
     "why": [
      "Whoever hears only in the afternoon that a part is missing has lost half the day. At the start you can still divide the work differently.",
      "Then you do not promise a client more than you can deliver, and you check for yourself whether the start brings anything."
     ],
     "simpler": [
      "Think of a family that checks in at breakfast: who picks up the children, does anyone need the car? A few sentences, and after that nobody gets stuck.",
      "Think of a home remedy that many people use. It may well help, but nobody has really tested it. So you say: many people do this, see if it works for you."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "order",
     "title": "The order",
     "teach": [
      "Keep the same order every day:\n1. Safety: is anything dangerous, or was there a near miss?\n2. Yesterday: first the actions we agreed, then the numbers.\n3. Today: what is planned, and what is missing?\n4. Who needs help?\n5. Who does what, and by when?\n\nAn action is a job someone took on, such as “Samir calls the supplier”.",
      "Why safety first? A danger can hurt someone today, and in a few minutes people are back at work.\n\nA weekly or monthly review usually opens with last time’s actions. There it is about following through over a longer time. At the board, the people about to start come first."
     ],
     "why": [
      "Nobody has to think up a fixed order. Everyone knows when it is their turn, and a skipped step shows at once.",
      "What you discuss first gets full attention and does not drop off when time runs out."
     ],
     "simpler": [
      "Think of setting off in the car. First seat belts, then what went wrong on the last trip, where you are going and who takes what. The same list every time, so nothing is forgotten.",
      "Think of a swimming lesson. The teacher first checks whether anyone is in danger, and only then whether last week’s exercise works. What can hurt now goes first."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.tenminutes.steps",
       "alt": "Flow of the five steps of a daily start with their minutes, from safety to who does what."
      }
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "not",
     "title": "What does not belong",
     "teach": [
      "Three things are best kept out of the daily start. That is a way of working from practice, not a research finding.\n\nSolving: you name the problem and who picks it up. You work it out afterwards, with whoever is needed.\n\nReporting to the boss: the team talks to each other about the work. It is not a round for the boss.\n\nLong stories: what happened last night fits in two sentences.",
      "Researchers watched software teams. A daily meeting like this started to grate when it became reporting to the boss, ran too long or happened too often. People did find sharing and solving problems useful. At a board with the whole crew you still choose to solve afterwards, because otherwise the rest stand waiting. It was not a factory."
     ],
     "why": [
      "Whatever concerns only a few people costs the rest waiting time. If that happens often, people switch off.",
      "So you know what to watch when you stand at the board: who people are talking to, and the clock."
     ],
     "simpler": [
      "Think of half time in a match. The coach says who marks which opponent. He does not spend ten minutes training one player while the rest look on.",
      "Think of a group chat where everyone has to report every day what they did, so that one person can watch. After a while nobody types anything useful."
     ],
     "ask": [
      "r2",
      "c0",
      "c1"
     ]
    },
    {
     "id": "example",
     "title": "A daily start, minute by minute",
     "example": {
      "kind": "worked",
      "text": "Made-up example. A factory making metal brackets, a crew of seven. Shift leader Ans starts at 7:00.\n\nSafety, 1 minute (7:00): there is oil by press 3. Sem cleans it up now.\n\nYesterday, 4 minutes (7:01): first the actions: the new mould has been ordered. Then the numbers: 40 brackets short. Reason on the board: waiting for sheet steel.\n\nToday, 3 minutes (7:05): two rush orders. The sheet steel arrives at ten.\n\nWho needs help, 2 minutes (7:08): Noor cannot set up the new welding clamp.\n\nWho does what, 2 minutes (7:10): Sem helps Noor at 7:15. Ans calls about the steel at 7:30.\n\nDone at 7:12."
     },
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear on the floor: “Good point, but we will sort that out after this. Who needs help today?”",
   "recall": [
    {
     "q": "Every morning at seven your team holds a short meeting about the work, the daily start. A technician asks: “Why does this have to be at seven? We could do it at lunch.” What is the strongest answer?",
     "options": [
      "At seven we can still share out today’s work in another way",
      "At seven the figures from yesterday are worked out most accurately",
      "At seven the boss is still around to hear everyone’s story",
      "At seven people are freshest and listen well to one another"
     ],
     "answer": "At seven we can still share out today’s work in another way",
     "why": "It is about what is in the way today. In the morning you can still move people and jobs; at lunch half the day is gone."
    },
    {
     "kind": "order",
     "q": "You hear these sentences at a daily start. Put them in the order in which they should be said.",
     "items": [
      "“The guard on the saw has come loose.”",
      "“The mould is ordered, and we made 180 of the 200.”",
      "“This afternoon the rush order for the pump housings comes in.”",
      "“I am stuck on the measuring, who will look with me?”",
      "“So Bas looks at it with you at eight.”"
     ],
     "why": "First the danger, then yesterday, then today, then who needs help and finally who does what."
    },
    {
     "kind": "all",
     "q": "Which points belong in the daily start itself? Select all that apply.",
     "options": [
      "Finding out why the milling machine has shaken for a month",
      "That someone nearly fell off a step ladder yesterday",
      "That the welder has to leave at eleven today",
      "A summary for the boss of what people finished",
      "That the sealing material for today is missing"
     ],
     "answers": [
      "That someone nearly fell off a step ladder yesterday",
      "That the welder has to leave at eleven today",
      "That the sealing material for today is missing"
     ],
     "why": "A near miss, a gap in staffing and missing material affect today. Finding the cause of the shaking comes afterwards, and a summary for the boss is reporting."
    },
    {
     "q": "You lead the daily start, the short morning meeting. At 7:06 an operator starts explaining step by step how he tracked down yesterday’s breakdown. You are already on today’s work. What do you do?",
     "options": [
      "Ask him to share it afterwards with those who can use it",
      "Let him finish, because his approach teaches the crew a lot",
      "Say that yesterday’s breakdowns may no longer be mentioned",
      "Go through with the crew whether it could have been prevented"
     ],
     "answer": "Ask him to share it afterwards with those who can use it",
     "why": "His knowledge is useful, but to a few people. Letting him finish or checking together costs the whole crew time, and a ban stops him telling anything."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Every morning your team meets briefly at a board, the daily start. For days it has said: “press 2 misses its hourly target”. What is the best thing to do in that meeting itself?",
     "options": [
      "Have one person check it afterwards, with a date to report back",
      "Note that it is known and move on to the next point",
      "Spend ten minutes with the whole crew hunting for causes",
      "Have the press 2 operator explain himself to the boss"
     ],
     "answer": "Have one person check it afterwards, with a date to report back",
     "close": "Spend ten minutes with the whole crew hunting for causes",
     "why": "Only naming it changes nothing. Searching together seems useful but holds everyone for a job two people can do. One person and a date keep the meeting short and the problem moving."
    },
    {
     "kind": "match",
     "q": "Match each sentence from a daily start to what you do with it.",
     "pairs": [
      [
       "“The emergency stop on line 4 does not work.”",
       "Pick up at once, before anything"
      ],
      [
       "“I was on that motor all night, at first I thought …”",
       "Keep it short, the rest later"
      ],
      [
       "“I am away tomorrow, who does the inspection?”",
       "Agree a name now"
      ],
      [
       "“The boss wants to know who made the most.”",
       "Do not discuss at the board"
      ]
     ],
     "why": "Danger comes first. Long stories and lists for the boss do not belong in the start, someone who is away tomorrow does."
    },
    {
     "q": "A new team leader wants to open the daily start with the action list, “just like the monthly review”. What do you explain?",
     "options": [
      "The action list had better stay out of the daily start altogether",
      "The order does not matter as long as everyone gets a turn",
      "First the numbers, since that is what the team is held to",
      "At the board, today’s dangers go first and then the actions"
     ],
     "answer": "At the board, today’s dangers go first and then the actions",
     "why": "The actions do belong, under “yesterday”. But people are about to start work, so first what can hit them."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator a crew of technicians stands at the board for half an hour every morning. The crew leader first tells what management wants, then every technician tells his whole previous day.",
    "ask": "What do you suggest to the crew leader?",
    "model": "Shall we try a fixed order tomorrow? First safety, then what is still open from yesterday, then today, who needs help and who does what. Whatever two of you can work out, you do afterwards. And in two weeks we ask the crew what they get out of it.",
    "rubric": [
     "Proposes a fixed order with safety first",
     "Takes solving and long stories out of the start, but gives them a place afterwards",
     "Makes it a trial and later asks the crew itself"
    ],
    "pushback": {
     "lines": [
      "If they do not tell me what they did yesterday, I do not know whether any work was done.",
      "That half hour is the only time I see them all."
     ],
     "model": "I get that, you want to know how it is going. But you do not need everyone’s whole day for that: ask what did not get finished and why. And if you want to talk with them longer, plan that separately. Then they are not all waiting for each other.",
     "rubric": [
      "Takes his concern seriously",
      "Gives one short question that still shows him the work",
      "Offers another moment for what does not fit the start"
     ]
    }
   },
   "sayIt": "Explain to a crew leader in 60 seconds what goes into a daily start and what comes after.",
   "terms": [
    {
     "term": "Daily start",
     "def": "The short standing meeting of a team at its board at the start of the day or shift."
    },
    {
     "term": "Action",
     "def": "A job someone takes on in a meeting, with a time by which it is done."
    },
    {
     "term": "Near miss",
     "def": "Something that just ended well but could have hit someone."
    }
   ]
  },
  {
   "id": "perf.rhythm.leadstart",
   "gist": "Start on time, ask one person by name when it is silent, give long stories their own moment and close out loud.",
   "title": "Leading the daily start yourself",
   "pre": [
    {
     "q": "It is seven, the agreed time for the daily start that you lead. Five of the eight people are at the board. What do you do?",
     "options": [
      "Wait a moment until everyone is there, so nobody misses anything",
      "Have two of the people go and fetch the others",
      "Just start now with the five people already standing there",
      "Skip the start and send today’s points round by mail"
     ],
     "answer": "Just start now with the five people already standing there",
     "why": "Starting at the agreed time shows that the time counts. Whoever comes later joins in."
    }
   ],
   "parts": [
    {
     "id": "first",
     "model": {
      "id": "perf.rhythm.leadstart.first",
      "after": 1
     },
     "title": "Your first sentence",
     "teach": [
      "Start at the agreed time, with whoever is there. Whoever comes later joins in. Do not repeat anything for him in the circle.\n\nIf he missed something he needs to know, such as a danger, tell him right after the start.",
      "Have your first sentence ready beforehand. Say the time, what happens now, and ask a question:\n\n“Good morning, it is seven, we start with safety. Is anything dangerous, or did something nearly go wrong?”\n\nLet your voice go down on “we start”, so it does not sound as if you are asking permission. See How you say it (Sentence endings).\n\nThen open each step with one sentence: “Yesterday: which actions are still open?” “Today: what is missing?” “Who needs help?”"
     ],
     "why": [
      "If you wait five minutes today, nobody is on time tomorrow. Those who were there pay for that.",
      "The beginning is the most nerve-racking, because everyone is looking at you. A sentence that is ready does not need searching for."
     ],
     "simpler": [
      "Think of a sports class that starts at eight. If the trainer only begins when the last one is in, the week after everyone arrives a few minutes later.",
      "Think of a talk at school. If you know the first sentence by heart, you are already under way before the nerves can strike."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "silent",
     "model": {
      "id": "perf.rhythm.leadstart.silent",
      "after": 0
     },
     "title": "When it stays silent",
     "teach": [
      "If you ask the group a question and it stays silent, count calmly to five in your head. Often someone starts then.\n\nIf nothing happens, ask one person by name something small about their own work: “Farid, what do you need at the crane today?” Do not ask why something is not finished. If he says “nothing”, thank him and move on. That is an answer too.\n\nMore about waiting is in How you say it (Silence as an instrument)."
     ],
     "why": [
      "With a question to everyone, each waits for the other. A name with a small question is easy to answer."
     ],
     "simpler": [
      "Think of a birthday where you call out: who wants anything else? Nobody reacts. Ask one guest whether he wants coffee and you get an answer at once."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "long",
     "model": {
      "id": "perf.rhythm.leadstart.long",
      "after": 1
     },
     "title": "When someone keeps talking",
     "teach": [
      "If someone talks too long, interrupt at a breath. If none comes, calmly say his name and wait until he looks at you. Do three things in a row:\n• acknowledge it: “Good point.”\n• say where it goes: “Will you and Lotte stay behind after this?”\n• move on: “Who needs help today?”\n\nThis is called parking: the subject gets its own moment with the people it concerns.",
      "Then do what you said: make sure that talk happens.\n\nIf it is urgent or dangerous, it does not wait. Send the people who are needed at once, and finish the start with the rest."
     ],
     "why": [
      "If you only say “keep it short”, the speaker thinks his problem does not count. With names and a time it stays alive.",
      "Parking is a promise. The speaker stops because he counts on his point being dealt with later."
     ],
     "simpler": [
      "Think of a parent saying at the table: nice story about your play, tell me after dinner. The child hears that it matters, and the rest can carry on.",
      "Think of someone who promises to call back and does not. Next time you do not hang up so easily. With a fire you do not call later, you go now."
     ],
     "ask": [
      "r2",
      "c1",
      "c2"
     ]
    },
    {
     "id": "test",
     "title": "When someone tests you",
     "teach": [
      "Sometimes someone says: “You have been here a week. What do you know about this line?” Often that is a test: do you stay calm?\n\nDo not defend yourself and do not snap back. Admit what is true, ask for his knowledge and move on: “True, you know this line better. What should I watch today?”",
      "You do not need to know the work better than the team. You lead the meeting. And later someone from the line, such as the team leader, has to do this without you."
     ],
     "why": [
      "Start defending yourself and it becomes a contest with an audience. With a question you get information and keep the lead.",
      "Play the expert and people start reporting to you instead of talking to each other."
     ],
     "simpler": [
      "Think of a new referee who hears that he does not get it at all. If he argues, the match stops. If he stays calm and keeps refereeing, play goes on.",
      "Think of the chair of a neighbourhood evening. He need not know everything about sewers. He makes sure the people who do get to speak."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "close",
     "model": {
      "id": "perf.rhythm.leadstart.close",
      "after": 1
     },
     "title": "Close out loud",
     "teach": [
      "Close by repeating the actions out loud: who, what, when. “Sem helps Noor at 7:15. Ans calls about the steel at 7:30.”\n\n“We will look into it” is not an action. Then ask: “Who looks, and when do we hear?”",
      "Come back to it the next morning. If something was not done, ask briefly what was in the way and when it can be. If someone often does not keep what he agreed, his team leader takes that up with him separately, not in the circle. If the agreement was with you, see the lesson When an agreement was not kept in the module The conversations."
     ],
     "why": [
      "What everyone has just heard, nobody has to dig out of memory later. A wrong name gets corrected at once.",
      "Lecturing someone in the circle mainly teaches the others not to take anything on."
     ],
     "simpler": [
      "Think of the waiter who repeats your order. If something is wrong you say so now, and not when the wrong plate is in front of you.",
      "Think of a housemate who forgot the bins. You ask briefly when it will work. The big talk about chores you have later, just the two of you."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. At a grid operator you lead a technicians’ start for the first time. At 7:00 six of the seven are there.\n\nYou: “Good morning, seven o’clock, we start with safety. Anything dangerous or nearly gone wrong?”\n\nSilence. You count to five. “Farid, how was the work site on Mill Road yesterday?” Farid: “The fence was open.”\n\nThen Wim starts on the new cable winch and does not stop. You: “Good point, Wim. Can you and Priya look at the winch after this? Who needs help today?”\n\nAt the end: “Priya and Wim look at the winch at 7:15. Farid reports the open fence to the work planner at eight.”"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear on the floor: “Good point. Will you two stay behind after this?”",
   "recall": [
    {
     "q": "Yesterday you waited ten minutes for latecomers. It is seven now and Kevin, who keeps the breakdown figures, is not there. What do you do?",
     "options": [
      "Start, and get his figures from him after the start",
      "Wait for Kevin, because without his figures something is missing",
      "Start, and ask him where he was as he walks in",
      "Start, and simply skip the part about yesterday today"
     ],
     "answer": "Start, and get his figures from him after the start",
     "why": "Starting on time teaches the group that the time counts. Only his figures come later. Challenging him in the circle pulls attention off the work, and yesterday’s actions you can simply discuss."
    },
    {
     "q": "In the daily start that you lead, you ask: “Who needs help today?” It stays silent, even after a count of five. What do you say?",
     "options": [
      "“Come on, there must be something you could use a hand with?”",
      "“Okay, nobody then. Let us move quickly on to the next point.”",
      "“Mila, why is your report from yesterday still not finished, actually?”",
      "“Mila, you start the new calibration. What do you need for it?”"
     ],
     "answer": "“Mila, you start the new calibration. What do you need for it?”",
     "why": "Hearing your name with a small question, you usually answer, and others follow. After the nudge comes silence or grumbling. Moving on quickly teaches that silence is enough. The question about the report puts Mila on the spot, and the rest stay quiet."
    },
    {
     "q": "You lead the daily start, the short morning meeting at the board. Rob has been talking for three minutes about a valve that drips now and then. The others look away. He takes a breath. What do you say?",
     "options": [
      "“Rob, this is taking too long. At the board we keep it to two sentences from now on.”",
      "“Interesting. Tell me, since when has that valve been dripping?”",
      "“Good that you mention it. I will call the supplier myself, then it is sorted.”",
      "“Good that you mention it. Can you and Isa look at that afterwards?”"
     ],
     "answer": "“Good that you mention it. Can you and Isa look at that afterwards?”",
     "why": "Rob feels heard and knows when it continues. After the reproach he says nothing next time. Asking more lengthens the story. If you call yourself, the problem no longer belongs to the team and Rob waits for you."
    },
    {
     "q": "At a client you lead the daily start of an assembly crew as the consultant. Fitter Bert says: “We used not to do this, and that went fine too.” What do you say?",
     "options": [
      "“Your shift leader wants this, Bert, so I count on you.”",
      "“True, it did. What would have to come up here for this to help you?”",
      "“I run this daily start as it is in my assignment. Keep it short.”",
      "“At other clients less went wrong afterwards. I can show you that later.”"
     ],
     "answer": "“True, it did. What would have to come up here for this to help you?”",
     "why": "Bert is right where he is right and gets a question back; there is a good chance he names something. After an appeal to the shift leader he joins in sulking. Saying it is just your assignment agrees with him. Stories from elsewhere start a debate in front of the whole group."
    },
    {
     "kind": "match",
     "q": "Match each sentence at the end of a daily start to what is still missing.",
     "pairs": [
      [
       "“Jeroen will have a look at the pump.”",
       "When it is done"
      ],
      [
       "“Someone calls the customer before ten.”",
       "Who does it"
      ],
      [
       "“Nadia will arrange that by eleven.”",
       "What exactly happens"
      ],
      [
       "“Tom orders the gaskets before twelve.”",
       "Nothing, this is complete"
      ]
     ],
     "why": "An action has a name, a clear job and a time. If one is missing, ask for it at once."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "Which opening sentences work at a daily start? Select all that apply.",
     "options": [
      "“Shall we perhaps start, or do we wait a little longer?”",
      "“Good morning, quarter past six. Safety first: is anything dangerous?”",
      "“Sorry to hold you up, quickly then: is there anything about safety?”",
      "“Good morning, we are starting. Safety first: who has seen something?”",
      "“Morning, everybody. How was the weekend, anything nice?”"
     ],
     "answers": [
      "“Good morning, quarter past six. Safety first: is anything dangerous?”",
      "“Good morning, we are starting. Safety first: who has seen something?”"
     ],
     "why": "A good opening says that you are starting and asks the first question. Hesitating, apologising or opening with the weekend keeps the group waiting."
    },
    {
     "q": "In the daily start, the short morning meeting at the board, you asked Rob and Isa to look at a dripping valve afterwards. Rob says: “No, it is spraying now. Soon everything stops.” What do you answer?",
     "options": [
      "“Then the whole crew talks it through now, until we know.”",
      "“I see, but the rule is the rule: at the board we do not solve things.”",
      "“Then you and Isa go now. We carry on without you.”",
      "“Leave that valve to me, I will make sure someone comes today.”"
     ],
     "answer": "“Then you and Isa go now. We carry on without you.”",
     "why": "Urgent does not wait, but does not need eight people either. Talking with everyone keeps Rob at the board. Standing on the rule makes him angry. If you take it over, nobody goes to look now."
    },
    {
     "kind": "order",
     "q": "You lead the daily start, your team’s short morning meeting. A colleague talks far too long about something that does matter. Put what you do in the right order.",
     "items": [
      "Wait until he takes a breath",
      "Say that what he raises does count",
      "Then give it a place: name who talks it through with him afterwards",
      "Put the next question to the group",
      "Afterwards, check that this talk really happens"
     ],
     "why": "First the moment, then acknowledging, then giving the subject a place and moving on. The promise you keep afterwards."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a parts manufacturer you lead the first few daily starts, until team leader Sara, who is standing there, takes over. Halfway through, Henk, an operator for twenty years, starts at length on the planning that is “never any good”. Others nod along.",
    "ask": "What do you say?",
    "model": "Henk, I hear that the planning is in your way, and I do not want to brush that aside. What goes wrong today because of it? … Okay. The rest is bigger than these ten minutes. Can you, Sara and the planner sit down for it at ten? Now then: who needs help today?",
    "rubric": [
     "Acknowledges the problem and picks out what hits today",
     "Gives the rest its own moment with names",
     "Then moves on to the next question"
    ],
    "pushback": {
     "lines": [
      "I know that parking. After that you never hear of it again.",
      "You are gone again in a few weeks. Who says that talk will happen?"
     ],
     "model": "I understand you think that. That is why I am putting it on the board now: planning, you, Sara and the planner, ten o’clock. Sara hears this and she stays, so it does not hang on me. And tomorrow you hear here what came out, even if the answer is no.",
     "rubric": [
      "Takes his doubt seriously without arguing",
      "Makes the agreement visible and places it with someone who stays",
      "Promises an answer at a fixed time"
     ]
    }
   },
   "sayIt": "Say your opening sentence out loud, and then the sentence with which you interrupt someone who talks too long.",
   "terms": [
    {
     "term": "Parking",
     "def": "Taking a subject out of the meeting and giving it its own moment with the people it concerns."
    },
    {
     "term": "The line",
     "def": "The managers and people who do and run the work every day, not the adviser."
    }
   ]
  },
  {
   "id": "perf.rhythm.triage",
   "gist": "Choose quickly for each problem: fix it now, two people after, one level up or leave it; and read the pattern over weeks.",
   "title": "Fix it now, later or higher up?",
   "pre": [
    {
     "q": "A team discusses the day’s problems every morning. For four weeks not one problem has been passed on to the department head. What do you know then?",
     "options": [
      "That the team solves its problems itself and so runs well",
      "That the team leader keeps problems back from his boss",
      "That the threshold for reporting something was set too high",
      "Little yet: it may be calm, or people no longer report"
     ],
     "answer": "Little yet: it may be calm, or people no longer report",
     "why": "An empty board has more than one possible cause. You have to go and look on the floor before you know which."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Four ways out",
     "teach": [
      "Quickly pick one of four:\n• Fix it now: small, known and safe to do. One person sees to it at once, the start carries on.\n• Afterwards, with two: digging in or more work, which the team can do itself.\n• One level up: another department is needed, or someone higher decides.\n• Leave it: not worth it, say why.\n\nGoing up a level is called escalation. The rule for it is in Land (Tiered meetings and escalation).\n\nThese four ways come from practice; research has not tested them.",
      "Ask the questions in a fixed order.\n• Can someone get hurt? Yes: make it safe first, then go on. No: next question.\n• Someone from outside needed? Yes: one level up. No: next question.\n• Small and known? Yes: fix it now. No: next question.\n• Worth the effort? Yes: afterwards, with two. No: leave it.\n\nSomeone from outside is also needed when the team may not decide on it. Never leave a safety report lying."
     ],
     "why": [
      "Without a choice a problem keeps hanging in the circle: everyone talks about it and nobody takes it. Choosing a way is not yet solving.",
      "The order prevents two mistakes: putting off something dangerous, and trying for weeks what the team cannot decide."
     ],
     "simpler": [
      "Think of the post at home. A leaflet goes in the bin, a bill you pay at once, a question about the holiday you discuss tonight together, and a leaking roof you report to the landlord.",
      "Think of something going wrong in the kitchen. First you check whether anyone can get burned. Only then whether you can fix it or a repairer has to come."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.triage.ways",
       "alt": "Flow of questions one below the other: on a yes the way is in the box, on a no you go down. From safety to leave it."
      }
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "eight",
     "title": "Eight problems in one morning",
     "teach": [
      "In real life problems come mixed up. Choose for each, out loud, and move on. For “afterwards” and “up” put down a name and a time at once. If something hits a customer or someone’s safety today, it does not wait until after the start.\n\nA missed hour or day? Write the reason next to it. One miss starts no hunt. If a reason keeps coming back, it becomes an action with an owner."
     ],
     "why": [
      "While people still know the reason, writing it down costs nothing. Only when something returns is looking for a fixed cause worth it."
     ],
     "simpler": [
      "Think of being late for school. Once because of a flat tyre you note it and done. If every Monday says that the bus was late, you do something about it."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. Daily start of a maintenance crew in a large office. This comes up:\nA. A stair handrail has come loose.\nB. The lamp above the front desk flickers.\nC. The lift company has not reacted for a week.\nD. The complaint about a draught is back for the third time and nobody knows why.\nE. Yesterday one job was left because of a cloudburst.\nF. A tenant wants the crew to move boxes as well.\nG. The fuses have run out.\nH. Someone does not like the new coffee.",
      "ask": "Which way does each problem get?",
      "reveal": "• A: make it safe first: cordon it off, then repair at once.\n• B and G: fix it now, with a name and a time.\n• C and F: one level up, because the team does not decide on the contract and the crew’s tasks.\n• D: afterwards, with two.\n• E: fix it now: plan the job again and note the reason.\n• H: leave it, and say that it does not belong here."
     },
     "ask": [
      "r2",
      "c0",
      "c1"
     ]
    },
    {
     "id": "nothing",
     "title": "When nothing goes up",
     "teach": [
      "Look back after a few weeks. If nothing ever goes up, that is not good news in itself. Maybe there really is little. It can also be that people have given up, or quietly solve it themselves.\n\nLook around and ask: “What do you work around?”",
      "Such a makeshift fix is called a workaround: a bucket under a leak, a private list next to the system. Ask why nobody reports it. If people do not dare, that is a subject of its own."
     ],
     "why": [
      "An empty board looks just like a team without problems. Only on the floor do you see the difference.",
      "A workaround hides a problem that is not solved yet, and the next shift often knows nothing about it."
     ],
     "simpler": [
      "Think of a class where nobody ever asks a question. Maybe everything is clear, maybe nobody dares any more. You only notice when you look in the exercise books.",
      "Think of a door at home that sticks. Everyone has learned to push with a shoulder, so nobody says anything. A guest does find the door shut."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "all",
     "model": {
      "id": "perf.rhythm.triage.all",
      "after": 0
     },
     "title": "When everything goes up",
     "teach": [
      "If almost everything goes up, the team probably may decide too little itself, or does not know what it may.\n\nAgree that with the manager: what does the team decide itself, up to what amount or how much time? Write it on the board.",
      "Both patterns are rules of thumb from practice, not proven by research. See them as a reason to go and look, not as a verdict on the team or the leader."
     ],
     "why": [
      "If every small thing goes upwards, the work waits for answers and the manager’s desk fills up.",
      "A full or empty board can also have an ordinary cause, such as a quiet period or one broken machine."
     ],
     "simpler": [
      "Think of a child who asks with every sandwich whether it is allowed. Agree what it may take itself and only the real questions still reach you.",
      "Think of a fever. The thermometer says you should look further, not what you have. So a full or empty board is a reason to go and ask."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "back",
     "title": "The answer comes back",
     "teach": [
      "Everything that goes up gets an answer on the team board: what was decided, or who is working on it and when you hear more. A no is an answer too, if the reason is with it. Why this matters so much is also in Land (Tiered meetings and escalation).",
      "If there is nothing at the agreed time, say so in the daily start and give a new time. “Not yet” is better than nothing."
     ],
     "why": [
      "Whoever reports and hears nothing back does not report next time. That is how an empty board appears while the problems are still there.",
      "The team then sees it has not been forgotten, and knows what it can count on."
     ],
     "simpler": [
      "Think of a complaint at a shop. Even if the answer is no, you are less angry with an explanation than if you never hear anything again.",
      "Think of a parcel that is late. A message with a new day calms you. If you hear nothing, you start calling yourself or give up."
     ],
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What you hear on the floor: “We are not solving that here. Who takes it up, and when do we hear something?”",
   "recall": [
    {
     "q": "In the daily start, the morning meeting at the board, a welder says: “Logistics swaps the gas cylinders too late again, third time this week.” What do you do with this problem?",
     "options": [
      "Do it yourself now: the welder fetches a full cylinder from the store",
      "Afterwards: two welders find out how to weld more sparingly",
      "To management: another department will have to change something",
      "Leave it: swapping a cylinder is part of the job and takes little"
     ],
     "answer": "To management: another department will have to change something",
     "why": "Fetching a cylinder helps today, but it comes back. The team does not decide how logistics works, so this has to go to management."
    },
    {
     "kind": "all",
     "q": "Which points can the team pick up itself, without anyone from outside? Select all that apply.",
     "options": [
      "An extra colleague added to the team",
      "Worn floor tape along the team’s walking route",
      "Finding out why the team’s mould sometimes sticks",
      "Refilling the team’s empty box of gloves",
      "Moving the team’s work to another supplier"
     ],
     "answers": [
      "Worn floor tape along the team’s walking route",
      "Finding out why the team’s mould sometimes sticks",
      "Refilling the team’s empty box of gloves"
     ],
     "why": "Tape, gloves and a sticking mould the team can handle. Someone else decides about people and suppliers."
    },
    {
     "q": "You lead the daily start, the morning meeting at the board. The packing line made 380 of the 400 boxes yesterday, the first miss in weeks. What do you do in that meeting?",
     "options": [
      "Start a root cause study, because a miss counts",
      "Write the reason next to that day on the board and carry on",
      "Write nothing down, since one day says nothing about the line",
      "Ask the department head for extra people today"
     ],
     "answer": "Write the reason next to that day on the board and carry on",
     "why": "Note the reason while people still know it. A study after one day is too much, and noting nothing makes a repeat invisible."
    },
    {
     "q": "For six weeks a team passed not one problem on to management. On the floor you see tape around a hose and a private Excel file next to the stock system. What do you do first?",
     "options": [
      "Ask what they work around and what stops them reporting",
      "Ask the team leader to report at least one problem weekly",
      "Praise the team leader because his people solve things themselves",
      "Have the boss remove the tape and the Excel file"
     ],
     "answer": "Ask what they work around and what stops them reporting",
     "why": "Tape and a private file are detours: people manage by themselves and report nothing. A compulsory point yields inventions, praise confirms the silence, and removing them leaves the problem."
    },
    {
     "q": "Teams put problems for their manager on a board. In one team almost everything now goes up, down to a broken chair. What do you suggest?",
     "options": [
      "Stop setting any threshold, so that the manager hears more",
      "Put on the board what the team may decide itself",
      "Forbid the team to report small things any more",
      "A second daily meeting for the open points"
     ],
     "answer": "Put on the board what the team may decide itself",
     "why": "The team needs room that it knows about. A ban makes it silent, and more meetings or reporting everything keeps the decision upstairs."
    },
    {
     "q": "On Monday your team took a problem to management, with an answer promised for Wednesday. It is Wednesday and there is nothing. What do you say in the daily start, the morning meeting?",
     "options": [
      "“Nothing heard. I am taking it off the board until there is news.”",
      "“They are working on it upstairs, it will be fine this week.”",
      "“No answer yet. I will chase it and report tomorrow.”",
      "“If it takes this long, just sort it out yourselves.”"
     ],
     "answer": "“No answer yet. I will chase it and report tomorrow.”",
     "why": "The team hears honestly where it stands and when it will know more. Removing it or soothing teaches that reports vanish, and you cannot hand it back if the team does not decide on it."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "In the daily start, the short morning meeting, four problems come up. Match each to what the team does with it.",
     "pairs": [
      [
       "A cupboard door hangs on one screw",
       "Solve it themselves at once"
      ],
      [
       "A printer sometimes gives a vague fault",
       "Dig in afterwards with two people"
      ],
      [
       "The contract does not cover this pump",
       "Take it to management"
      ],
      [
       "Someone would rather have a blue marker",
       "Let it lie"
      ]
     ],
     "why": "Small and known you do at once, digging in you do afterwards, a contract is decided higher up, and the marker is not worth it."
    },
    {
     "kind": "best",
     "q": "At the board it turns out that a customer may get wrong parts today. What is the best step?",
     "options": [
      "Work it out with the whole crew before the start goes on",
      "Have two people look now and say when they report",
      "Put it on the board and come back to it tomorrow morning",
      "Report it by mail to the department head and wait"
     ],
     "answer": "Have two people look now and say when they report",
     "close": "Work it out with the whole crew before the start goes on",
     "why": "It hits a customer today, so it does not wait. The whole crew is also in time, but costs too many people. Tomorrow is too late, and a mail alone arranges nothing."
    },
    {
     "kind": "all",
     "q": "What can suggest that problems are not being reported? Select all that apply.",
     "options": [
      "A private list next to the system",
      "A broken pump with a ticket in the system",
      "A list with a name per action",
      "A piece of cardboard under a wobbly table"
     ],
     "answers": [
      "A private list next to the system",
      "A piece of cardboard under a wobbly table"
     ],
     "why": "A list of one’s own and a piece of cardboard are detours: people manage by themselves instead of reporting. A pump with a ticket in the system has already been reported, and names on actions are simply good record keeping."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator the crew leader says after six weeks of daily starts: “Great, nothing ever goes up with us. We sort it ourselves.” In the shed you see that every technician keeps his own little stock of cable clips in the van.",
    "ask": "What do you say to him?",
    "model": "Good that you solve so much yourselves. I do see that everyone has his own stock of clips. Do you know why? If the store delivers too slowly, the crew cannot change that itself. Shall we ask at the board tomorrow?",
    "rubric": [
     "Values what the team solves itself",
     "Names the workaround as something you saw, without blame",
     "Proposes asking the team and reporting what has to go up"
    ],
    "pushback": {
     "lines": [
      "If I take that up, it looks as if I do not have my crew under control.",
      "They reported often enough in the past. Nothing ever came back."
     ],
     "model": "I get that. But you are not bringing a complaint: you are bringing a fact and a question to the department head. I will first agree with him that he answers within two days, even if it is no. We put that answer on the board.",
     "rubric": [
      "Takes his concern seriously",
      "Makes reporting small and factual",
      "Arranges that an answer comes back"
     ]
    }
   },
   "sayIt": "Explain the four ways to a new team leader in 60 seconds, with one example for each.",
   "terms": [
    {
     "term": "Workaround",
     "def": "A makeshift fix with which people work around a problem instead of reporting it."
    },
    {
     "term": "Owner",
     "def": "The person who is responsible for something; for an action, they also say when it is done."
    }
   ]
  },
  {
   "id": "perf.rhythm.moreteams",
   "gist": "Add a team only when the first daily start really does something and the manager comes himself; otherwise repair first.",
   "title": "Adding a second team",
   "pre": [
    {
     "q": "The daily start of one team has run for six weeks. The manager now wants one everywhere. What do you check first?",
     "options": [
      "Whether the other team leaders know how to lead a daily start",
      "Whether someone can sign daily that the start was held",
      "Whether this team gets something from it and he comes himself",
      "Whether the other teams can keep up the same numbers as this team"
     ],
     "answer": "Whether this team gets something from it and he comes himself",
     "why": "If you copy a start that does nothing, you soon have more empty meetings. Boards, lists and numbers come later."
    }
   ],
   "parts": [
    {
     "id": "condition",
     "title": "The condition first",
     "teach": [
      "One daily start is running and the manager wants more. Then first agree a condition: he comes to this start himself for a while, for example twice a week for four weeks.\n\nHow a manager plans fixed visits like that is in Land (Leader standard work and the gemba walk).",
      "Agree the condition before you begin, in plain words, with a date to look back. This condition, the weeks and the numbers are a way of working from practice, not a research finding."
     ],
     "why": [
      "The team sees from his visits whether the start matters. And he notices himself what a start asks for before he orders more.",
      "Afterwards a condition sounds like obstruction. Beforehand it is an agreement that you can both check."
     ],
     "simpler": [
      "Think of a child that wants a second pet. First it looks after the first for a month. Then everyone knows what it takes and whether the child is serious.",
      "Think of a trial period. You agree beforehand when you look back and at what, so that nobody later says the rules changed."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "which",
     "title": "Which team next?",
     "teach": [
      "Choose the second team together with him. Watch three things:\n• The team leader wants it himself.\n• The team has something to coordinate every day.\n• The manager can come there too, so not at exactly the same time as the first.\n\nRolling out in waves and with a model line is in Land (Yokoten: rolling out to other lines).",
      "The team with the biggest problems seems obvious, but is often not the best choice. It is busy and tense there already. If the start fails there, the rest no longer believe in it."
     ],
     "why": [
      "With a leader who does not want it, you mainly measure his resistance, and learn nothing about whether the start works in another team.",
      "A successful second start makes the third easier. A failed one makes every next one suspect."
     ],
     "simpler": [
      "Think of having a new recipe tried out. You ask a friend who likes cooking and has time, not the one already saying it will come to nothing.",
      "Think of learning to swim. You do not start in a rough sea, because after a bad first time nobody wants to go in again."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "same",
     "model": {
      "id": "perf.rhythm.moreteams.same",
      "after": 0
     },
     "title": "What stays the same",
     "teach": [
      "The same for all teams:\n• for each team a fixed start time, and ten to fifteen minutes;\n• the same order, with safety first;\n• the same way to take a problem up a level.\n\nThe team fills in itself which numbers go on the board, who leads and where the board hangs. Choosing numbers is in the lesson Choosing and retiring numbers.",
      "In the Netherlands the works council sometimes has to agree before an employer introduces or changes a scheme for work meetings. Whether a daily start falls under that is a question for HR. Ask it early. This is not legal advice."
     ],
     "why": [
      "What is the same lets the manager find his way at every board. What is their own makes the team see it as its own meeting.",
      "A meeting that has to be reversed after it started costs more trust than waiting a little for an answer."
     ],
     "simpler": [
      "Think of the teams of one football club. They all play by the same rules, but every coach still picks his own line-up and captain.",
      "Think of doing work in a rented house. You ask the landlord first, because undoing it is much more work than waiting a little."
     ],
     "ask": [
      "r2",
      "c1",
      "c0"
     ]
    },
    {
     "id": "ritual",
     "title": "A daily start for show",
     "teach": [
      "A daily start can carry on without doing anything any more. You can tell a daily start for show by this:\n• nobody asks for help;\n• everyone says “nothing to report”;\n• afterwards nothing changes: no action, no other plan.",
      "One quiet morning says nothing. Watch for a few weeks and count: how often did someone ask for help, and what happened then?\n\nTell the manager what you see, without blaming anyone. Copy this team and you copy the empty form too."
     ],
     "why": [
      "From outside it looks fine: everyone is there, on time and brief. Only what happens afterwards shows whether it does anything.",
      "A verdict after one day can be chance. A count the manager can check himself."
     ],
     "simpler": [
      "Think of a gym card you scan every week without training. On the counter it looks good, but you get no stronger.",
      "Think of the weather. One sunny day does not make a summer. Only after a few weeks can you say what season it is."
     ],
     "ask": [
      "r3",
      "c3"
     ]
    },
    {
     "id": "repair",
     "title": "Repair first",
     "teach": [
      "Repair before you expand. Ask the team what the start gives them and what it does not. Then pick one thing, for example: every request for help gets an answer within two days.\n\nAgree a date on which you look again whether a second team can follow."
     ],
     "why": [
      "People only report again when they see that reporting brings something. A poster with rules does not change that."
     ],
     "simpler": [
      "Think of a leaking bucket. You do not buy a second one of the same kind. First you close the hole, then you see whether you need more buckets."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. At a work preparation office a daily start has run for eight weeks in team Drawings. The manager came the first week and not since. It takes six minutes, nobody asks for help and the action list has been empty for three weeks. Now he asks: “Set one up in Purchasing on Monday too.”",
      "ask": "What do you see, and what do you propose?",
      "reveal": "This is a start for show: no questions, no actions, and the manager does not come. Propose repairing first. Ask team Drawings what would help them. Agree with the manager that he comes twice a week for four weeks and answers within two days. Fix now the date on which you decide about Purchasing, and ask the team leader there whether he wants it."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear in a project: “First make sure this start does something, then we talk about the next team.”",
   "recall": [
    {
     "q": "One team has recently begun a daily start, a short meeting every morning. The manager says: “I am busy, the teams will manage. Just roll it out everywhere.” What do you propose?",
     "options": [
      "Roll it out at once and mail him monthly about the teams",
      "That he first comes to this daily start regularly for four weeks",
      "Have the team leaders sign weekly that it was done",
      "Wait until the teams ask for it and agree nothing until then"
     ],
     "answer": "That he first comes to this daily start regularly for four weeks",
     "why": "His presence is the condition. A mail or a signature shows that something happens, not whether it helps, and waiting without an agreement lets it lie."
    },
    {
     "kind": "best",
     "q": "One team’s daily start, a short morning meeting, works well. The manager wants a second team to begin and can choose from four. Which is the best second team?",
     "options": [
      "The team with the most breakdowns, since there is much to gain",
      "The team that starts at the very same minute as the first",
      "The team at another site that has little to coordinate",
      "The team whose leader wants it and that divides work daily"
     ],
     "answer": "The team whose leader wants it and that divides work daily",
     "close": "The team with the most breakdowns, since there is much to gain",
     "why": "A leader who wants it and work to coordinate give the best chance. A failure at the busiest team hits all the next ones. At the same minute the manager cannot attend both, and without coordinating a meeting has little use."
    },
    {
     "kind": "all",
     "q": "A team holds a short meeting at a board every morning, the daily start. Now a second team begins one. What do you keep the same for both teams? Select all that apply.",
     "options": [
      "The order of the subjects",
      "The numbers that are on the board",
      "The person who leads the meeting",
      "How a problem reaches management",
      "The length and a fixed start time"
     ],
     "answers": [
      "The order of the subjects",
      "How a problem reaches management",
      "The length and a fixed start time"
     ],
     "why": "The subjects, the length and the route to management are the same. The team chooses its numbers and chair itself."
    },
    {
     "q": "You sit in on a team’s daily start, its short morning meeting. It takes a neat eight minutes, everyone is on time and for two weeks each has said “nothing to report”. After it, everyone carries on as usual. What do you say to the manager?",
     "options": [
      "“This daily start runs tight, we can copy it to other teams like this.”",
      "“The team is not motivated. Can you have a word with them?”",
      "“Two quiet weeks is quite normal. Let us just start the second team.”",
      "“I see little happening afterwards. Shall we find out first?”"
     ],
     "answer": "“I see little happening afterwards. Shall we find out first?”",
     "why": "Tight is not the same as useful. Copying spreads a meeting that does nothing, blaming the team makes it quieter, and calling two empty weeks normal skips finding out."
    },
    {
     "q": "A team says: “Whatever we report, we hear nothing about it.” What is your first step?",
     "options": [
      "Agree that every report gets an answer within two days",
      "Put up a poster with the agreed rules for the daily start",
      "Require everyone to bring one point every morning",
      "Stretch the daily start from fifteen to twenty minutes"
     ],
     "answer": "Agree that every report gets an answer within two days",
     "why": "The team misses an answer, so you restore that. Rules, duty and extra time change nothing there."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "One team is starting a daily start, a short meeting every morning. The manager later wants a second team too. Put the steps towards that in a logical order.",
     "items": [
      "Agree on what condition a second team may start, and on which date you look",
      "Watch until that date whether the first daily start does something",
      "If it does, choose together a team whose leader wants it",
      "Agree with that team what is the same and what it fills in itself",
      "Let the second team start"
     ],
     "why": "First the agreement, then see whether the first is worth it, only then choose, set up and begin."
    },
    {
     "kind": "match",
     "q": "One team already holds a daily start, a short meeting every morning. A second team wants one too and proposes something. Match each proposal to your judgement.",
     "pairs": [
      [
       "“We start at half past seven, not at seven.”",
       "Fine, the manager can attend both"
      ],
      [
       "“We put other numbers on our board.”",
       "Fine, the team chooses that"
      ],
      [
       "“We skip safety, we work in an office.”",
       "No, the subjects and their order stay"
      ],
      [
       "“We mail problems to the boss on Friday.”",
       "No, the route to management stays the same"
      ]
     ],
     "why": "Time and numbers may differ. The order of the subjects and the route to management are the same for all teams."
    },
    {
     "q": "At a client you coach the Assembly team’s daily start. Nothing comes out of it any more: nobody asks for help and nothing changes. The Packing team leader asks you to start one with his team too. What do you say?",
     "options": [
      "“Gladly. Come and watch on Monday and then take over the Assembly board and agenda.”",
      "“Rather not. I think a daily start does not suit the way you work here.”",
      "“Gladly, but first I will help Assembly get going again. Shall we look in a month?”",
      "“Fine, if you then take over the Assembly one, because I have no time for two.”"
     ],
     "answer": "“Gladly, but first I will help Assembly get going again. Shall we look in a month?”",
     "why": "You keep the offer open with a time. Taking it over copies a meeting that does nothing, refusing judges too fast and swapping solves nothing."
    },
    {
     "kind": "all",
     "q": "How do you see that a daily start is only for show? Select all that apply.",
     "options": [
      "The meeting is finished after ten minutes",
      "No request for help has come for weeks",
      "Nobody works differently after what was said",
      "The agenda has been the same for weeks"
     ],
     "answers": [
      "No request for help has come for weeks",
      "Nobody works differently after what was said"
     ],
     "why": "No questions and no follow-up point to a meeting that no longer does anything. Short is good, and a fixed agenda is how it should be."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a parts manufacturer the assembly daily start is going well. The operations manager says: “From Monday in all six departments.” He himself has come to watch twice in six weeks.",
    "ask": "What do you say to him?",
    "model": "Good that you want to take it further. With six at once I am afraid we mainly get empty boards. Shall we agree that you stand at assembly twice a week for four weeks? Then we pick one department together whose leader wants it. Friday in four weeks we look.",
    "rubric": [
     "Supports the wish and says honestly what the risk of six at once is",
     "Makes his own presence the condition, concretely",
     "Proposes one next team with a date to decide"
    ],
    "pushback": {
     "lines": [
      "I have already promised the directors six departments.",
      "If I have to go there twice a week, I will not get to my own work."
     ],
     "model": "Then we show the directors how we get there: assembly and a second one now, the rest when those two run well. And those two visits are a quarter of an hour each. If even that does not work out, I would not start with six yet: the teams see from you whether it matters.",
     "rubric": [
      "Takes the promise and the workload seriously",
      "Shows a route the directors can follow",
      "Holds to the condition and explains why"
     ]
    }
   },
   "sayIt": "Explain to a manager in 60 seconds what he has to do himself before a second daily start comes.",
   "terms": [
    {
     "term": "Condition",
     "def": "What has to be in place before you go on, agreed with a date to check it."
    },
    {
     "term": "Daily start for show",
     "def": "A daily start that is still held, but where nobody asks anything and nothing changes because of it."
    },
    {
     "term": "Works council",
     "def": "The elected representation of employees that has to agree first to some schemes."
    }
   ]
  },
  {
   "id": "perf.rhythm.decidemonth",
   "gist": "A monthly review looks at the trend over months and decides about people and money; always read the month and the year to date together.",
   "title": "What a monthly review decides",
   "pre": [
    {
     "q": "A plant already has a daily start and a weekly meeting. What does it still need a monthly meeting for?",
     "options": [
      "To see over months where things are heading and move people or money",
      "To go through the days’ problems once more with the managers",
      "To tell the teams which actions have to happen next week",
      "To collect the daily figures in one report for the archive"
     ],
     "answer": "To see over months where things are heading and move people or money",
     "why": "Days and weeks are about the work now. Whether something is going the right way over months, and whether it needs people or money, only shows in a slower meeting."
    }
   ],
   "parts": [
    {
     "id": "speeds",
     "model": {
      "id": "perf.rhythm.decidemonth.speeds",
      "after": 0
     },
     "title": "Faster and slower",
     "teach": [
      "A daily start and a weekly meeting are fast: they deal with what has to happen today or this week.\n\nSome questions cannot be answered that way. Has the maintenance crew been too small for months? Are completions slowly dropping? You only see that in the trend: the direction of a number over several months.",
      "That is what the monthly review is for: the monthly meeting of the plant manager and the department heads. There they can move people or money, for example a fitter from one crew to another, or money from one budget line to another.\n\nIt stays a matter of moving this year’s people and budget. A big new choice, such as a second supplier, belongs in the quarterly meeting (lesson “Which meeting for what?”).\n\nWhat is urgent today does not wait for it."
     ],
     "why": [
      "A team at the board cannot fetch a colleague from another department by itself. That takes someone who is in charge of both.",
      "A decision about people or money is not easily undone. Then you want to see more than one good or bad week."
     ],
     "simpler": [
      "Think of your own money. In the shop you decide day by day what to buy. Whether your rent is too high only shows when you put a few months side by side.",
      "Think of an athlete. One bad training session is soon forgotten. If it goes downhill for three months, the coach changes the plan."
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "row",
     "title": "Reading one row",
     "teach": [
      "Many plants put the monthly figures on a bowling chart. Each goal gets a row. For each month it shows what the plan was and what the actual figure was. If the month meets the plan, the box is green, otherwise red.\n\nOn your phone the row below is turned on its side: the months stand below each other. It is planned maintenance: the plan is at least 40 jobs done each month. Done: January 42, February 41, March 36, April 37."
     ],
     "why": [
      "With the plan next to the actual, nobody has to remember what was agreed. The gap is simply there."
     ],
     "simpler": [
      "Think of a bowling score sheet. Each turn gets its own box, and at the end of the row you see how it has gone so far."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.decidemonth.row",
       "alt": "Table of planned maintenance from January to April: plan and actual, with the word green or red."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "ytd",
     "title": "Month and year to date",
     "teach": [
      "Next to the months stands the year to date: the total done since January, against the total planned. With counts you simply add up.\n\nIn the table: January 42 of 40, February 83 of 80, March 119 of 120, April 156 of 160. The first two are green, the last two red.",
      "The month and the year can say different things. A green month can sit in a red year, and the other way round. So always say both."
     ],
     "why": [
      "A sum since January shows how much there is left to catch up.",
      "The last month alone shows how it is going now. The year alone shows whether you are still on schedule. A decision needs both."
     ],
     "simpler": [
      "Think of saving for a holiday. This month you put your amount aside, but you are still behind because you skipped it twice in spring.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.decidemonth.ytd",
       "alt": "Table of planned maintenance per month and the year to date, 156 of 160 in April, marked red with a word."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "example",
     "model": {
      "id": "perf.rhythm.decidemonth.example",
      "after": "example"
     },
     "title": "An example",
     "example": {
      "kind": "worked",
      "text": "Made-up example. At a grid operator the head of maintenance reads the row aloud in the monthly review, in this order: what we want, the month, the year to date, what that means.\n\n“Planned maintenance, at least 40 jobs a month. April: 37, red. Since January: 156 of 160, red. We are four jobs behind.”\n\nHe does not say whether March and April are anything special: with four months you don’t know that yet. How to handle it is in “A monthly review that decides”."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "What you hear in projects: “This month is green. And where do we stand since January?”",
   "recall": [
    {
     "q": "A plant manager says: “I already see the figures every week. Why a monthly review as well?” What do you answer?",
     "options": [
      "“In the monthly meeting the figures are tidier, so you needn’t remember the weeks.”",
      "“One week does not show the direction. Months do, and then you can move people or money.”",
      "“Senior management expects a monthly report, and this meeting is what you need for that.”",
      "“Once a month you can calmly go back over the missed days to find their causes.”"
     ],
     "answer": "“One week does not show the direction. Months do, and then you can move people or money.”",
     "why": "The monthly review is for the trend over months and for choices a team cannot make itself. Tidier notes, a report or going through missed days are not its purpose."
    },
    {
     "q": "The monthly review, the meeting about the figures, turns to completed jobs. May had 23 against a plan of 20 (green). January through May had 91 against a plan of 100 (red). What do you say?",
     "options": [
      "“May is green, so what we fell behind earlier this year has been caught up.”",
      "“May was good, but over the year we are nine completions behind.”",
      "“The year is red, so May did not meet the plan either.”",
      "“May is good and the year is red, so the two cancel one another out.”"
     ],
     "answer": "“May was good, but over the year we are nine completions behind.”",
     "why": "91 out of 100 is still nine short. One good month does not change that at once, and you do not set the month off against the year."
    },
    {
     "kind": "match",
     "q": "A factory uses a table of months in its monthly meeting, the bowling chart. Match each piece of it to what it tells you.",
     "pairs": [
      [
       "A whole row",
       "How one goal is doing, month after month"
      ],
      [
       "Plan for June",
       "What we wanted to reach in that month"
      ],
      [
       "Actual for June",
       "What really came out in that month"
      ],
      [
       "Red in June",
       "That the month did not meet the plan"
      ]
     ],
     "why": "A row belongs to one goal. Plan and actual stand side by side for each month. Red only says that the plan was missed, not why."
    },
    {
     "kind": "all",
     "q": "The monthly review shows the number of maintenance jobs. March and April were red. In May: 45 done, plan 40. January through May: 201 done, 200 planned. What is true? Select all that apply.",
     "options": [
      "March and April have now turned green too",
      "May meets the plan for the month",
      "The year now stays green up to December",
      "Over the year the crew is one job ahead",
      "The red months no longer need to be on the overview"
     ],
     "answers": [
      "May meets the plan for the month",
      "Over the year the crew is one job ahead"
     ],
     "why": "A good May does not turn March and April green afterwards and says nothing about later. The year is now 201 against 200."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "In the monthly review, the meeting about the figures, someone reads out: “Requests handled, April, red.” What is the best question to complete the picture?",
     "options": [
      "“Which member of staff handled the fewest requests in April?”",
      "“How many requests were handled in April of last year?”",
      "“How many requests do we expect to come in during May?”",
      "“What was the plan, and where do we stand since January?”"
     ],
     "answer": "“What was the plan, and where do we stand since January?”",
     "close": "“How many requests were handled in April of last year?”",
     "why": "Without the plan and the year to date you don’t know how far off it is. Last year can help later but is not what you need first. Looking for a name does not help."
    },
    {
     "kind": "all",
     "q": "Which questions belong in the monthly review of a fault service? Select all that apply.",
     "options": [
      "Who is driving to the fault in the south this morning?",
      "Has fixing faults taken longer than planned for months now?",
      "Does money move from training to tools for fixing faults?",
      "Do we build a second workshop in the north next year?",
      "Do we move a planner from projects to faults?"
     ],
     "answers": [
      "Has fixing faults taken longer than planned for months now?",
      "Does money move from training to tools for fixing faults?",
      "Do we move a planner from projects to faults?"
     ],
     "why": "The trend over months and moving people or money belong in the month. Who drives this morning is arranged today. A second workshop is a big new choice, for the quarter."
    }
   ],
   "situation": {
    "scene": "Made-up situation. You are helping at a parts manufacturer. The plant manager says: “I’ll skip that monthly meeting from now on. We already have a weekly one.”",
    "ask": "What do you say?",
    "model": "I understand, you already see the figures every week. But one week can’t show you that something has been slipping for months, and nobody at the weekly meeting can free up a fitter from another department. Shall we keep the monthly review short: one row per goal, with the month and the year to date, and only the choices you have to make?",
    "rubric": [
     "Acknowledges that the plant manager already sees the weekly figures",
     "Names the trend over months and choices about people or money",
     "Proposes a short set-up instead of just saying no"
    ],
    "pushback": {
     "lines": [
      "Everything I need to know, I hear during the week.",
      "Another meeting costs my people an hour again."
     ],
     "model": "You certainly hear what is going on this week. The question is whether a week also tells you that something has been getting a little worse for four months. Try it twice with one hour and only the rows that need a choice from you. If nothing needs one, we finish early.",
     "rubric": [
      "Grants what the weekly meeting already does well",
      "Explains what a week cannot show",
      "Proposes a small trial with a way to judge it"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why a plant needs a monthly review next to the weekly meeting, and how you read a row.",
   "terms": [
    {
     "term": "Monthly review",
     "def": "The plant manager’s monthly meeting on the trend of the figures and on people and money."
    },
    {
     "term": "Plant manager",
     "def": "The person in charge of the whole plant, above the department heads."
    }
   ]
  },
  {
   "id": "perf.rhythm.monthly",
   "gist": "The monthly review is about trends and decisions: the year to date shows where you are off course, and you manage by exception.",
   "title": "A monthly review that decides",
   "pre": [
    {
     "q": "In bowling the score sheet has a row per player and a box per turn. In its monthly meeting a plant uses a “bowling chart” that looks just the same. What is on it?",
     "hint": "In bowling you fill in the sheet all game long, turn by turn. What would a company want to track that way?",
     "options": [
      "Per team its place in this month’s ranking",
      "Per machine the biggest loss of the year",
      "Per objective and month the plan and the result",
      "Per day what a shift at the plant produced"
     ],
     "answer": "Per objective and month the plan and the result",
     "why": "A row per objective, a box per month, with green or red in it. So you see at once whether an objective is missed more often, and you do not see that if you look only at this month. A chart of days or losses does not show the plan next to it."
    }
   ],
   "parts": [
    {
     "id": "chart",
     "model": {
      "id": "perf.rhythm.monthly.chart",
      "after": 1
     },
     "title": "The bowling chart in brief",
     "teach": [
      "The monthly performance review is where the plant manager and his department heads look at the slow numbers and the breakthrough objectives, often in 60 to 90 minutes. It deals with trends and with decisions about people and money, not with yesterday.\n\nIn hoshin kanri this is the monthly check on each objective (lesson “Hoshin kanri and catchball”).",
      "The tool is the bowling chart: one row per objective or KPI, twelve monthly columns with plan and actual, red or green.\n\nAdd a column with the year to date: the actual so far this year against the plan so far. One green month can hide a red year. If it is a percentage and each month is about the same size, that is the average of the months."
     ],
     "why": [
      "A monthly meeting on slow numbers looks past the day, so that decisions about people and money have a place.",
      "Plan next to actual per month shows at a glance which objectives are behind, without anyone having to tell a story."
     ],
     "simpler": [
      null,
      "Think of a school report with a mark per term and at the end the average so far. One good mark does not yet make a weak year good."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "exceptions",
     "model": {
      "id": "perf.rhythm.monthly.exceptions",
      "after": 1
     },
     "title": "Only the exceptions",
     "teach": [
      "Management by exception means: discuss the red rows, plus green rows that look too good to be true. Skip the rest.",
      "Why green too? A figure that is suddenly much better, without anyone knowing why, may be counted differently: another definition, a new system or missing cases. Look at the count first."
     ],
     "why": [
      "Time in a monthly meeting is scarce. It goes to what needs a decision, not to what is simply running.",
      "A green row that is wrong hides a problem nobody looks at any more."
     ],
     "simpler": [
      "Think of a car dashboard. You look at the lamp that is lit, and not the whole drive at all the other buttons and dials.",
      "If the fuel gauge suddenly reads full without filling up, the gauge is wrong. You check good news like that first."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "signal",
     "model": {
      "id": "perf.rhythm.monthly.signal",
      "after": 1
     },
     "title": "First: is there a signal?",
     "teach": [
      "Anything serious, such as a safety incident, is always looked into, red or not. That does not wait for this meeting.\n\nFor any other red row:\n1. Is the action line crossed? Do what was agreed.\n2. If not: is there a chart with limits and about ten points? No: “too early to tell”, with who arranges the chart and when you look again.\n3. Is there a signal? Yes: check the count, then find the cause. No: “within normal variation”.\n\nLevel not good enough, signal or not: improvement project.",
      "A bowling chart has at most twelve points, and in spring only a few. So the owner of a red row brings more points than the chart shows: a shorter period per point, or last year as well.\n\nAn action line is the agreed value at which someone acts. How to see a signal is in Variation and decisions (Signals and noise in the review). Single missed days belong in the daily start, not here."
     ],
     "why": [
      "Red says the plan was missed, not that something has changed. Without that question the meeting invents causes for ordinary noise.",
      "A few monthly points show nothing yet, so you need more of them."
     ],
     "simpler": [
      "Think of the bathroom scales. A kilo more today says little. Only a series of readings shows whether something is shifting.",
      null
     ],
     "ask": [
      "r4",
      "c1"
     ]
    },
    {
     "id": "counter",
     "model": {
      "id": "perf.rhythm.monthly.counter",
      "after": 1
     },
     "title": "The one-page countermeasure",
     "teach": [
      "For a red row that needs action the owner brings a countermeasure on one page: the gap, the cause as far as known, the action, the owner, the date and the result expected. Some plants use an A3, a single sheet of A3 paper.\n\nOther red rows get a short note.",
      "What goes wrong: “monitor closely” as an action, green praised and red punished, so that rows turn green by redefinition."
     ],
     "why": [
      "On one page everyone sees what happens and who does it.",
      "A page with an action, an owner and a date can be checked first next month. A promise to watch cannot be checked."
     ],
     "simpler": [
      "Think of a dripping tap. “I’ll keep an eye on it” fixes nothing. “Jan replaces the washer on Saturday” can be checked on Sunday.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. An extrusion plant, scrap plan 3.0% every month, about the same volume each month. Actual: January 3.4% red, February 3.1% red, March 3.6% red, April 2.9% green. Year to date: 3.25% red.\n\nThe production head says: “April is green, we’re back on track. Monitor scrap closely.”\n\nIn the review: the year is red and monitoring is not an action. With four months it is too early to tell whether there is a signal: the planner makes a chart of the weeks before 1 June. The level is not good enough, so it becomes an improvement project: Ruud, a process engineer, starts it before 1 June."
     },
     "pictures": [
      {
       "id": "perf.rhythm.monthly.scrap",
       "alt": "Table of scrap per month, plan and actual, January to March red, April green and the year to date red."
      }
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "before",
     "title": "Two days before",
     "teach": [
      "Send everything two days before, so the meeting is for deciding, not reading. So the owners need to have their rows and pages ready earlier. The meeting itself opens with what was agreed last time. Reading out sixty slides is not part of it.",
      "A red row should already be known from the tier meetings, the short daily meetings at each level; if this is the first place the problem shows up, escalation is broken. See Land (Tiered meetings and escalation). Ask each department head what the teams did about it, and use the same definitions as on the floor (lesson “A number without a definition is an opinion”).\n\nA sharp question: “Which decision do we need to take today that we couldn’t take in a daily meeting?”"
     ],
     "why": [
      "Someone who has read the page need not listen to what is on it. Then there is time to choose.",
      "That way the month surprises nobody and only hears what still needs a decision."
     ],
     "simpler": [
      "Think of a family choosing a holiday. Send the options round first and the talk is about which one to pick, not about everything in the brochure.",
      null
     ],
     "ask": [
      "r2",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “We’re green this month, so let’s move on to the next item.”",
   "recall": [
    {
     "q": "A plant wants to throw away no more than 3.0% of its parts. In January it was 3.4%, in February 3.1%, in March 3.6% and in April 2.9%. It made the same number of parts each month. What percentage is it over these four months together?",
     "hint": "With equal volumes each month, take the plain average of the monthly values.",
     "number": 3.25,
     "tolerance": 0.01,
     "unit": "%",
     "why": "3.4 + 3.1 + 3.6 + 2.9 = 13.0, and 13.0 ÷ 4 = 3.25%. So April was good, but over the year so far the plant is still above 3.0%. That is called year-to-date. You may take the plain average because it made the same number each month."
    },
    {
     "q": "A monthly review has twenty rows on the board and you have forty-five minutes. What does management by exception mean then?",
     "hint": "Work out what each row gets if all twenty are given the same time. Is that enough to decide anything?",
     "options": [
      "Briefly discussing the rows one by one so nothing is missed",
      "Discussing the red rows, and greens that look too good",
      "Discussing the rows the plant manager picks",
      "Handling exceptions once a quarter instead of monthly"
     ],
     "answer": "Discussing the red rows, and greens that look too good",
     "why": "That way your time goes to the lines you can do something about. Also look at green that seems too good, because someone may count differently or leave something out. If you discuss all twenty lines, you have some two minutes for each and solve nothing."
    },
    {
     "q": "A problem comes up in the monthly review that no daily or weekly meeting raised all month. What does that suggest?",
     "options": [
      "The monthly review is doing its job of finding problems",
      "The problem was too small for the daily meetings",
      "Passing problems up the line isn’t working",
      "From now on the plant manager should check this figure weekly"
     ],
     "answer": "Passing problems up the line isn’t working",
     "why": "A crew that can’t solve something itself should pass it on the same day to someone who can. Passing it on is called escalating. If you hear about it only after a month, someone saw it and didn’t report it, or reported it and heard nothing back. Find out where it got stuck."
    },
    {
     "q": "In the monthly review, line 2 is red because too many parts are thrown away. The team thinks about what to do. Which agreement really helps?",
     "hint": "Think of what you can check a few weeks later.",
     "options": [
      "“Ana will change the cleaning rules for the line 2 mould by 15 May”",
      "“We will follow scrap on line 2 extra closely in the coming weeks”",
      "“We will make the operators in the shifts more aware of the scrap”",
      "“We will discuss scrap again next month with the whole team there”"
     ],
     "answer": "“Ana will change the cleaning rules for the line 2 mould by 15 May”",
     "why": "You know what changes, who does it and when it is finished, so you can check whether fewer parts are thrown away afterwards. Following, discussing again and raising awareness sound active, but nothing on the line changes because of them."
    },
    {
     "q": "On-time delivery was red in April for the first time this year. The owner of this figure has four monthly figures. In the monthly review he wants to be able to say whether April is something special, and asks what else to bring. What do you say?",
     "options": [
      "“The cause of April, with an action and a date next to it.”",
      "“The figure for April last year, to compare this one with.”",
      "“Nothing, since four months can’t tell us anything anyway.”",
      "“The weekly figures of the past six months, in time order.”"
     ],
     "answer": "“The weekly figures of the past six months, in time order.”",
     "why": "Four monthly points don’t show whether anything changed; half a year of weeks can. April last year is only one point as well. And you look for a cause only once you see that something really changed."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "On an overview of monthly figures, complaints are suddenly far into the green: from about 20 a month to 2, and nobody knows why. What is the best thing to do?",
     "options": [
      "Compliment the team and spread its way of working to other teams",
      "First check that complaints are still counted the same way and in full",
      "Skip this figure, since you spend no meeting time on a green one",
      "Lower the target to 2 complaints a month straight away, now it can"
     ],
     "answer": "First check that complaints are still counted the same way and in full",
     "close": "Compliment the team and spread its way of working to other teams",
     "why": "A jump like that without an explanation may be a counting fault. Compliments and copying can come later, if the drop proves real. Skipping or lowering the target builds on a number you don’t trust yet."
    },
    {
     "q": "Lead time (how long a job takes from start to finish) has missed the plan all year. The weekly chart with limits shows no signal of change. The owner says: “No signal, so note it and move on.” What do you answer?",
     "options": [
      "“Then let’s find out now why the last month in particular was red.”",
      "“Agreed, without a signal nothing needs to happen with this figure.”",
      "“True for this month. Who will lead a project to improve the level?”",
      "“Have the limits calculated again, then the signal will show up.”"
     ],
     "answer": "“True for this month. Who will lead a project to improve the level?”",
     "why": "Without a signal you don’t look for the cause of one month. But a whole year in the red is not good enough as a level, and that calls for an improvement project with an owner. New limits solve nothing."
    },
    {
     "kind": "all",
     "q": "A figure that is red in the monthly review comes with a short page: “Scrap 3.4% against a plan of 3.0%. Cause unknown. Action: check the dies. Done by: as soon as possible.” What is missing? Select all that apply.",
     "options": [
      "The gap to the plan in figures",
      "An owner who does the action",
      "A chart of the days in the month",
      "A real date for the action",
      "The result you expect from it"
     ],
     "answers": [
      "An owner who does the action",
      "A real date for the action",
      "The result you expect from it"
     ],
     "why": "The gap is already there: 3.4% against 3.0%. “As soon as possible” is not a date, and nobody is named. A daily chart is not needed on this page."
    },
    {
     "kind": "order",
     "q": "For the monthly review, the monthly meeting about the figures, people hand in their material. Put the steps in the right order.",
     "items": [
      "Whoever owns a figure fills it in with a short explanation",
      "Those explanations go round two days before the meeting",
      "Everyone reads what was sent round",
      "After that the meeting takes the decision",
      "A month later you first check whether that decision was carried out"
     ],
     "why": "First fill in, then send and read, only then decide. An agreement you don’t see again first disappears."
    }
   ],
   "situation": {
    "scene": "You help the plant manager of a dairy plant prepare his monthly review. Last month it took three hours: 58 slides, every KPI read out by its owner, and the two decisions he needed were postponed for lack of time.",
    "ask": "What do you propose for next month?",
    "model": "I’d propose one bowling chart with the twelve or so objectives and KPIs and a year-to-date column. An action or a short note for each red row, and a page only where action is needed. Send it two days before. The agenda: last month’s actions, the red rows and the suspicious greens, the two decisions, new actions; ninety minutes. The full slide deck stays available as a pre-read for anyone who wants detail.",
    "rubric": [
     "Replaces the slide deck with one overview with an action or note for each red row",
     "Uses a pre-read and a fixed agenda that puts decisions in",
     "Keeps the detail available without discussing it"
    ],
    "pushback": {
     "lines": [
      "The group wants to see all these numbers. I can’t just drop slides.",
      "If we only discuss red, people will think green doesn’t matter."
     ],
     "model": "The group still gets every number: the deck goes out as the pre-read. The meeting is for what needs your decision. Green matters, and that’s exactly why nobody needs to defend it for ten minutes; we do check greens that look too good. Shall we try it next month and compare the time and the decisions taken?",
     "rubric": [
      "Acknowledges the group’s reporting needs and the value of green",
      "Restates the purpose of the meeting: decisions on red",
      "Proposes a one-month trial with a way to compare"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how a bowling chart and management by exception keep a monthly review short and useful.",
   "terms": [
    {
     "term": "Monthly performance review",
     "def": "The plant manager’s monthly meeting on slow numbers and breakthrough objectives: trends, decisions, resources."
    },
    {
     "term": "Action line",
     "def": "The agreed value at which someone does something, separate from the target."
    },
    {
     "term": "Bowling chart",
     "def": "A table with one row per objective and twelve monthly columns of plan and actual, coloured red or green."
    },
    {
     "term": "Year to date",
     "def": "The total or average from the start of the year up to now, compared with the plan for the same period."
    },
    {
     "term": "Management by exception",
     "def": "Spending meeting time only on what is off track, plus results that look too good."
    },
    {
     "term": "Countermeasure",
     "def": "A one-page response to a red row that needs action: gap, cause, action, owner, date and expected result."
    }
   ]
  },
  {
   "id": "perf.rhythm.adjust",
   "gist": "If a year goal looks out of reach, choose openly: work differently, move people or money, expect less or change the goal.",
   "title": "Correcting halfway through the year",
   "pre": [
    {
     "q": "It is June and a year goal no longer looks within reach. Which response does the most harm in the long run?",
     "options": [
      "Saying openly that you now expect to end below the goal",
      "Trying a second measure next to the first one that falls short",
      "Asking whether people can be lent from other work for a while",
      "Quietly adjusting the goal so that the overview turns green again"
     ],
     "answer": "Quietly adjusting the goal so that the overview turns green again",
     "why": "Whoever later finds out that the goal moved unnoticed will not believe the next figures either. The other three are visible choices you can talk about."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "model": {
      "id": "perf.rhythm.adjust.ways",
      "after": 1
     },
     "title": "Four ways",
     "teach": [
      "June. A grid operator wants to deliver 1200 new connections this year. It has 470. At this pace it won’t make it.\n\nThere are then four ways: work differently (another countermeasure), move people or money, say openly that you expect less, or change the goal.",
      "These can be combined: work differently, add a crew and still say you expect less. Doing nothing and hoping for autumn is not a fifth way: then the decision falls in December, when there is nothing left to choose."
     ],
     "why": [
      "With four named ways someone chooses on purpose instead of hoping.",
      "In June you can still change something. The later you choose, the fewer months a measure has left to work."
     ],
     "simpler": [
      "Think of a long drive where you are going to be late. You can take another route, ask a colleague who is closer, ring to say you’ll be later, or move the appointment. Saying nothing and driving on is worst.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "numbers",
     "title": "Want, expect, give",
     "teach": [
      "Keep three numbers apart.\nWhat we want is the year goal: 1200.\nWhat we expect, the forecast, is an honest estimate of where we end up: at this pace 940.\nWhat we give it, the resources, is people and money: four crews now.\n\nIf you give it more, you estimate again. That does not change the goal.\n\nSome management books advise never to mix them up. That is an idea from practice, not a research result. How you set a goal is in the lesson “Targets people believe”.",
      "The chart adds up from January. The solid line is actual, up to June. The dashed line is the forecast: at this pace you reach 940. The level line is the year goal, 1200. So far about 80 came in a month. The goal needs more than 120 a month from July."
     ],
     "why": [
      "Put the goal down as the forecast and nobody sees the gap any more. Put the forecast down as the goal and the ambition is gone.",
      "With the forecast as a dashed line next to the goal, you see the gap at a glance."
     ],
     "simpler": [
      "Think of a marathon. You want to finish under four hours, halfway you expect four hours ten, and you give what is left in your legs. Three different things.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.adjust.year",
       "alt": "Line chart from January to December: actual up to June, the forecast up to 940 and the year goal at 1200."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "change",
     "model": {
      "id": "perf.rhythm.adjust.change",
      "after": 0
     },
     "title": "When the goal may change",
     "teach": [
      "A goal may change when something it rested on is no longer true: a new rule from the council, a big customer leaving, a supplier going under. Not because it is hard.\n\nAgree that only whoever set the goal, or is in charge of it now, changes it. That is a way of working from practice. It happens openly: the old number stays visible, with the new one next to it, the reason and the date. Quietly adjusting is the expensive way.",
      "You never change a goal yourself. You say what you see, first to your project lead, and together you put it to them.\n\nWhy quiet replanning goes wrong in projects is in Run (Replanning and reserves)."
     ],
     "why": [
      "People who discover a shift for themselves start to distrust every figure. An open change can be explained and checked later.",
      "The goal belongs to whoever set it, so that person needs to know what you see."
     ],
     "simpler": [
      "Think of a promise to paint the house before summer. If a new rule forbids painting the outside, you talk about it. If you quietly let it drop, the other person feels fooled.",
      null
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "shift",
     "model": {
      "id": "perf.rhythm.adjust.shift",
      "after": 0
     },
     "title": "Moving people or money",
     "teach": [
      "Moving something takes it away somewhere else. Have three things ready with each proposal: what it is estimated to bring, what is left undone because of it and until when, and who is in charge of those people or that money.\n\nIn the example: an extra crew from maintenance from August adds about 100 connections, so 1040 instead of 940. Maintenance that crew would have done is put back. The goal of 1200 stays out of reach.\n\nSafety inspections stay. Ask the head of maintenance which ones those are."
     ],
     "why": [
      "If you name only the gain, the other person gets a nasty surprise later about what no longer gets done."
     ],
     "simpler": [
      "Think of a friend who comes to help you move house. Great for you, but that day his own job does not get finished. You agree that beforehand."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "practise",
     "title": "Practice: June",
     "teach": [
      "Bring it together with your project lead, and in a way that lets the other person choose. If you open by asking whether the goal may go down, you get a no before the facts are on the table.\n\nYou only know how much is missing once you count what you can still do yourselves. And that only means something once it is clear where things are heading now."
     ],
     "why": [
      "That way the other person chooses with all the facts on the table, and it does not look as if you have already given up on the goal."
     ],
     "simpler": [
      "Think of the mechanic who says: this is broken, this is what we can do, this is what will remain, what do you want? He does not decide for you."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A parts manufacturer wants to release 24 new parts this year. Up to and including June there are 9. At this pace there will be 18. An extra engineer from July would add an estimated 3.",
      "ask": "What do you put on the table for the June review, with your project lead?",
      "reveal": "Want 24, expect 18, give: possibly one extra engineer, then about 21. Also say which work that engineer leaves undone.\n\nWith 21 there are still 3 missing. You say so openly. Whether the goal of 24 changes is chosen by whoever set it, and only if the reason behind it no longer holds. Otherwise it stays and 21 stands next to it as the forecast."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “We don’t lower the goal. We say honestly what we expect.”",
   "recall": [
    {
     "kind": "match",
     "q": "A warehouse is behind on its year goal. Match each sentence to what the speaker is doing with it.",
     "pairs": [
      [
       "“From now on we put the best-selling items at the front.”",
       "Tackling the work differently"
      ],
      [
       "“Two people from purchasing help out until October.”",
       "Moving people or money"
      ],
      [
       "“Count on 430, not on the 500 we want.”",
       "Openly expecting less"
      ],
      [
       "“Senior management has now made 500 into 430.”",
       "Changing the goal"
      ]
     ],
     "why": "Working differently and moving people change what you do. Expecting less leaves the goal standing; a new goal replaces it, and that is decided by whoever set it."
    },
    {
     "q": "The regional manager says: “Just put the forecast at 1200 too, then the goal stands.” The forecast is 940. What do you answer?",
     "options": [
      "“Then nobody knows what we will really reach. Keep both numbers.”",
      "“Fine, a forecast below the goal just takes the pressure off.”",
      "“Fine, then I’ll say in the notes that 1200 will be tight.”",
      "“Then let’s put the goal at 940, so that both of them agree.”"
     ],
     "answer": "“Then nobody knows what we will really reach. Keep both numbers.”",
     "why": "The goal says what you want, the forecast what you think you will reach. Make them equal, by changing either number, and the gap drops out of sight."
    },
    {
     "kind": "best",
     "q": "A grid operator has a goal for how many homes it will put on the power grid this year. In July it checks whether that goal still holds. In which case is it best defensible to change the goal?",
     "options": [
      "The first half went much worse than anyone had expected",
      "The substation for 400 connections will be ready a year late",
      "The crews find the goal discouraging and give up more often",
      "Another region chose a lower goal and does well with it"
     ],
     "answer": "The substation for 400 connections will be ready a year late",
     "close": "The first half went much worse than anyone had expected",
     "why": "The goal counted on that substation, and it won’t be there this year. A disappointing half year first calls for working differently, moving people or openly expecting less."
    },
    {
     "kind": "all",
     "q": "A grid operator is behind on new connections. You propose that a maintenance crew helps make connections for a while. What goes in your proposal? Select all that apply.",
     "options": [
      "The certainty that this will get the year goal reached",
      "Which maintenance is left undone because of it, and until when",
      "Last year’s result for a different region",
      "How many extra connections it is estimated to bring",
      "Who is in charge of that crew and has to agree"
     ],
     "answers": [
      "Which maintenance is left undone because of it, and until when",
      "How many extra connections it is estimated to bring",
      "Who is in charge of that crew and has to agree"
     ],
     "why": "The other person needs to know what it brings, what it costs and who has to say yes. You cannot promise certainty, and another region says little here."
    },
    {
     "kind": "order",
     "q": "In June you discuss a year goal of 120 completions with the person who set it. Put the sentences of that conversation in the right order.",
     "items": [
      "“Up to June there are 40, at this pace we reach 80.”",
      "“One extra person and another way of working get us to about 95.”",
      "“That still leaves us 25 short of 120.”",
      "“You set the 120: does it stand, with 95 as the forecast?”"
     ],
     "why": "First where you stand and are heading, then what correcting brings, then what remains, and last the choice for whoever set the goal."
    }
   ],
   "practice": [
    {
     "q": "Every month you make a page of figures for a client. It suddenly shows a year goal of 1000 instead of 1200, without explanation. What do you do?",
     "options": [
      "Take over the new number, because the page belongs to the client",
      "Put the old goal back yourself before anyone else sees it",
      "Wait for the quarterly review and raise it there in the room",
      "With your project lead, ask who chose this, and show both numbers"
     ],
     "answer": "With your project lead, ask who chose this, and show both numbers",
     "why": "A goal that shifts quietly makes the figures hard to believe. Taking it over or putting it back yourself keeps that going, and raising it only at the quarterly review, with everyone there, turns it into an accusation."
    },
    {
     "kind": "match",
     "q": "Match each sentence from a monthly review to the kind of number.",
     "pairs": [
      [
       "“500 completions this year.”",
       "What we want"
      ],
      [
       "“At this pace we reach 430.”",
       "What we expect"
      ],
      [
       "“Three crews and the agreed budget.”",
       "What we give it"
      ]
     ],
     "why": "The goal is the wish, the forecast is the honest estimate, and the crews and budget are what you set against it."
    }
   ],
   "situation": {
    "scene": "Made-up situation. It is June. The regional manager of a grid operator says: “Just put 1000 in the report as the year goal. Senior management won’t look back anyway.” You work there together with your project lead.",
    "ask": "What do you answer?",
    "model": "I won’t do that unannounced. If someone sees it later, nobody will believe the other figures any more. I would leave 1200 in place and put 940 next to it as the forecast, with what an extra crew would bring. If you really want to change the goal, I’m glad to put it to senior management together with my project lead, with the reason.",
    "rubric": [
     "Refuses to change the goal quietly and says why",
     "Offers forecast next to goal as an honest picture",
     "Sends the change to whoever set the goal, with the project lead there"
    ],
    "pushback": {
     "lines": [
      "If I show 940, senior management will come down on me.",
      "You were hired to help me, not to make it harder."
     ],
     "model": "I understand that 940 makes for an awkward conversation. That is exactly where I can help: we bring it with what we are doing about it and what we need, so you don’t arrive with just bad news. If it only comes out in December, the conversation is much harder.",
     "rubric": [
      "Acknowledges that the conversation with senior management is awkward",
      "Offers concrete help in bringing the message",
      "Holds on to keeping goal and forecast both visible"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds which four ways there are when a year goal looks out of reach in June.",
   "terms": [
    {
     "term": "Year goal",
     "def": "What you want to reach this year, set by whoever is in charge of it."
    },
    {
     "term": "Forecast",
     "def": "The honest estimate of where you will end up, separate from what you want."
    },
    {
     "term": "Resources",
     "def": "The people and money you make available for a goal."
    }
   ]
  },
  {
   "id": "perf.rhythm.quarter",
   "gist": "A quarterly review looks back at decisions: what we expected, what came out, would we do it again, do the goals hold, what stops?",
   "title": "The quarterly review",
   "pre": [
    {
     "q": "The plant manager already looks at the figures every month in a monthly review, and that goes well. What does a quarterly review mainly add to it?",
     "options": [
      "Going through earlier decisions and choosing what continues and what stops",
      "Adding up the three months, so senior management reads fewer pages",
      "Having the owners explain the red figures of the quarter once more",
      "Setting and dividing next year’s goals per department in advance"
     ],
     "answer": "Going through earlier decisions and choosing what continues and what stops",
     "why": "You already follow the figures each month. Three months later you can see whether a decision did what you expected of it, and learn from that."
    }
   ],
   "parts": [
    {
     "id": "question",
     "title": "A different question",
     "teach": [
      "The monthly review asks: where is the number heading? The quarterly review asks: what did we decide, did it do what we expected, and what do we do now? Big new choices are made in this meeting too (lesson “Which meeting for what?”); this lesson is about looking back.\n\nThe managers chair it and judge their own decisions. You prepare the list, with your project lead looking over it. This way of working comes from practice. That it improves results has not been shown."
     ],
     "why": [
      "Whoever looks only at figures does not learn whether his own choices worked. Then you make the same kind of choice again in the same way."
     ],
     "simpler": [
      "Think of cooking for guests. Afterwards you ask not only whether it tasted good, but whether next time you would choose this recipe and this shop again."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "list",
     "title": "Five boxes per decision",
     "teach": [
      "Make a list of last quarter’s decisions. Each decision is one row of the list, with five boxes: Decision, When and who, Known then, Expected and So far. Under Expected, put the expected result and when it should show.\n\nTake it from the team’s decision log, where each decision is noted at once, and from the minutes. Not from memory. See Run (Getting decisions made).",
      "The table gives an example, with the boxes below each other.\nExtra check on line 3.\n14 April, quality manager.\nKnown then: six complaints in March.\nExpected: three at most in June.\nSo far: six in June.\n\nNo expectation written down? Say so honestly and don’t make one up afterwards. Do write down what you expect for the next decision."
     ],
     "why": [
      "With the same boxes for each decision you can fairly lay them side by side later.",
      "Whoever writes it down from memory afterwards makes the expectation neater than it was."
     ],
     "simpler": [
      "Think of a bet with a friend. If you write down your prediction beforehand, nobody can say later that he knew all along.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.quarter.row",
       "alt": "Table with the five boxes of one decision: extra check on line 3, 14 April, six complaints in March, three at most expected, six in June."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. The minutes of 8 April say: “From May the head of maintenance puts an extra fitter on the night shift. At night machines now wait 50 minutes for help on average. By the end of June that must be under 30.” On 30 June it is 35 minutes.",
      "ask": "Turn this into one decision for the list, box by box. Write it down or say it aloud.",
      "reveal": "Decision: extra fitter on the night shift.\nWhen and who: 8 April, head of maintenance.\nKnown then: 50 minutes’ wait for help at night.\nExpected: under 30 minutes, end of June.\nSo far: 35 minutes on 30 June.\n\nDid you write “nearly there” or “failed”? Take it out. The verdict is up to the managers."
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "again",
     "model": {
      "id": "perf.rhythm.quarter.again",
      "after": 0
     },
     "title": "Would we do it again?",
     "teach": [
      "For each decision the managers ask: would we decide this again like this, with what we knew then? The answers: yes, no, yes but differently, or too early to say, with a date.\n\nA good decision can turn out badly. More about that is in Variation and decisions (Deciding under pressure).",
      "Take the check on line 3. There were as many complaints as before. Still you start in April: what did we know then? Only after that: what do we expect from three more months?\n\nYou and your project lead do not say whether the decision was good. The managers choose: carry on with a date, do it differently or stop."
     ],
     "why": [
      "If you judge only by the outcome, nobody dares to decide anything that could go wrong.",
      "That way the verdict stays with whoever took the decision, and is not a grade from outside."
     ],
     "simpler": [
      "Think of taking an umbrella because rain was forecast. If it then stayed dry all day, taking it with you was still smart.",
      null
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "goals",
     "title": "Do the goals still hold?",
     "teach": [
      "Then go through the goals. Ask for each goal: does the reason we wanted this still hold? A goal that rested on something that has changed is discussed openly, as in “Correcting halfway through the year”.\n\nLooking back at a whole project is a different exercise: Land (Reflecting: hansei and the after-action review)."
     ],
     "why": [
      "A goal that nobody needs any more still costs time and attention every month."
     ],
     "simpler": [
      "Think of saving for a car while you have since moved to a place with a station at the door. The saving goes on, but is the car still what you want?"
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "stop",
     "title": "What stops?",
     "teach": [
      "Close with what stops: a measure that does not bring what was expected, or a project whose reason has gone. Say who tells the people and where their time goes.\n\nWhat has already been put in is no reason to carry on. See Run (Adjust course or stop)."
     ],
     "why": [
      "Without stopping, each quarter only adds work, and nothing gets enough time any more."
     ],
     "simpler": [
      "Think of a full cupboard. If you buy something new each month and never throw anything away, in the end you can’t find anything."
     ],
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Knowing what we knew then, would we do it again?”",
   "recall": [
    {
     "q": "The quarter is ending and there will be a quarterly review with the plant manager. He asks what you will prepare for it. What is most useful?",
     "options": [
      "The monthly pages of the quarter one after another in one bundle",
      "For the red figures of the quarter new measures to choose from",
      "A list of decisions that you yourself advise for the next quarter",
      "Last quarter’s decisions, with what was expected and what came out"
     ],
     "answer": "Last quarter’s decisions, with what was expected and what came out",
     "why": "The quarter looks at whether earlier choices worked. A bundle or new measures repeat the month, and your own choices should not take the place of the managers’."
    },
    {
     "kind": "all",
     "q": "Senior management decided on an extra shift. For the quarterly review you keep a list of such decisions and how they turn out. Which notes go with this decision? Select all that apply.",
     "options": [
      "“Decided on 3 April by the plant manager.”",
      "“Known then: orders above capacity up to and including June.”",
      "“Looking back, this was clearly a mistake.”",
      "“Expected: backlog gone before 1 June.”",
      "“So far: backlog halved, as of 30 June.”",
      "“I would rather not have had that second shift.”"
     ],
     "answers": [
      "“Decided on 3 April by the plant manager.”",
      "“Known then: orders above capacity up to and including June.”",
      "“Expected: backlog gone before 1 June.”",
      "“So far: backlog halved, as of 30 June.”"
     ],
     "why": "Such a list records what was decided, what was known, what was expected and what shows so far. A verdict afterwards or your own preference does not belong in it."
    },
    {
     "kind": "match",
     "q": "The managers go through four decisions. Match each sentence to the answer it gives to “would we do it again?”",
     "pairs": [
      [
       "“The supplier went bankrupt. Nobody could have known that, and it was the best choice at the time.”",
       "Yes"
      ],
      [
       "“In March we already knew that machine was going. We should not have spent anything more on it.”",
       "No"
      ],
      [
       "“An extra planner was right, but we already knew then that things got stuck in purchasing.”",
       "Yes, but differently"
      ],
      [
       "“The new layout has only been running for two weeks. We look on 1 September.”",
       "Too early to say"
      ]
     ],
     "why": "You judge with what was known then. A bad ending does not make a good choice wrong. What you already knew then and did not use does count. And too early to say is fine, with a date."
    },
    {
     "q": "The goal “fewer rush orders” was there because one customer often asked for rush jobs. That customer left in May. What do you propose?",
     "options": [
      "Look at the goal again openly, because the reason behind it is gone",
      "Leave the goal as it is, since you change nothing halfway through a year",
      "Tick the goal off as reached, since rush work now falls by itself",
      "Replace the goal quietly, so that nobody sees it as a failure"
     ],
     "answer": "Look at the goal again openly, because the reason behind it is gone",
     "why": "What the goal rested on is no longer true. Then whoever set it decides, visibly. Leaving, ticking off or quietly replacing it gives a false picture."
    },
    {
     "q": "A new planning board took weeks of work, but since the new system nobody looks at it. The team leader says: “A shame about all that work.” What do you say?",
     "options": [
      "“Keep it up for another quarter, or that work was for nothing.”",
      "“That work is done. What does keeping it up still bring us now?”",
      "“We can stop once someone proves that nobody is going to miss it.”",
      "“Get someone to make it look better, then people will look again.”"
     ],
     "answer": "“That work is done. What does keeping it up still bring us now?”",
     "why": "What has been done does not come back, whatever you choose. The question is what it still brings from now on."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "A team keeps four boxes for every big decision, so that it can look back later. Match each note to the box it belongs in.",
     "pairs": [
      [
       "“Extra planner on requests, from 1 May”",
       "Decision"
      ],
      [
       "“Requests were waiting three weeks”",
       "Known then"
      ],
      [
       "“Waiting time under one week before 1 July”",
       "Expected"
      ],
      [
       "“Two weeks of waiting time on 30 June”",
       "So far"
      ]
     ],
     "why": "What you knew then is separate from what you expected, and what came out is a position with a date."
    },
    {
     "q": "In the quarterly review the managers go through earlier decisions. About one of them someone says: “It’s too early to say whether that was right.” What do you ask then?",
     "options": [
      "“Shall we note it as a good decision until it proves otherwise?”",
      "“On what date do we look again, and what do we want to see then?”",
      "“Can you still say yes or no, so the decision can come off the list?”",
      "“Shall I take it off, so the list stays short and readable?”"
     ],
     "answer": "“On what date do we look again, and what do we want to see then?”",
     "why": "“Too early to say” is fine, but with a date. Without a date the decision never comes back, and a yes or no without evidence is guessing."
    },
    {
     "kind": "all",
     "q": "In the quarterly review the managers also decide what to stop. What do you put on the table for that? Select all that apply.",
     "options": [
      "A measure that after half a year does not bring what was expected",
      "A measure that works, but that the manager has grown tired of",
      "A weekly report for a meeting that no longer exists",
      "A goal that so far lags behind the plan",
      "A project whose customer demand has disappeared"
     ],
     "answers": [
      "A measure that after half a year does not bring what was expected",
      "A weekly report for a meeting that no longer exists",
      "A project whose customer demand has disappeared"
     ],
     "why": "Stopping suits work that brings nothing or no longer has a reason. What works you keep, and a lag calls for correcting."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A department that processes invoices has its quarterly review in a week. The department manager says: “Just show the figures. Digging up old decisions feels like settling scores.”",
    "ask": "What do you propose, and what do you do beforehand?",
    "model": "I understand it must not feel like settling scores. That’s why we look at what we knew and expected then, not at who was wrong, and you judge for yourself. I’ll make a short list of the five biggest decisions, my project lead will look over it, and you see the list before the others. Then three questions: do it again, do the goals hold, what stops?",
    "rubric": [
     "Takes the worry about blame seriously and says how to prevent it",
     "Proposes a list of decisions with expectation and outcome",
     "Lets the managers judge themselves and mentions the project lead"
    ],
    "pushback": {
     "lines": [
      "We didn’t write down what we expected for every decision.",
      "My people will still feel attacked if their decision is on it."
     ],
     "model": "Then we say so honestly for those rows and make nothing up afterwards. From now on we write the expectation down. And the list is about management decisions, with what was known then. If a name is sensitive, I’ll talk it through with you before the meeting.",
     "rubric": [
      "Deals honestly with missing expectations",
      "Makes nothing up afterwards and proposes something for next time",
      "Offers the manager an early look at sensitive points"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what a quarterly review does that a monthly review does not.",
   "terms": [
    {
     "term": "Quarterly review",
     "def": "A meeting every three months about decisions: what was expected, what came out and what we do now."
    },
    {
     "term": "Decision log",
     "def": "A list recording decisions with the date, who decided and why."
    },
    {
     "term": "Expected result",
     "def": "What you thought a decision would bring, and when you would see it."
    }
   ]
  }
 ]
};
